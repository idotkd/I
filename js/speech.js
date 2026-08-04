/* speech.js — thin wrappers over the browser's built-in speech engines.
 *
 * No API keys, no network, no cost: SpeechSynthesis for the asking,
 * SpeechRecognition for the answering. Recognition is Chrome/Edge/Safari
 * only, so every caller must tolerate `supported === false` and fall back
 * to typing.
 */
(function (global) {
  'use strict';

  var SR = global.SpeechRecognition || global.webkitSpeechRecognition;
  var synth = global.speechSynthesis;

  var voices = [];
  var preferredVoiceURI = null;
  var primed = false;

  function loadVoices() {
    if (!synth) return;
    voices = synth.getVoices() || [];
  }
  loadVoices();
  if (synth && typeof synth.addEventListener === 'function') {
    synth.addEventListener('voiceschanged', loadVoices);
  }

  function listVoices() {
    if (!voices.length) loadVoices();
    return voices.filter(function (v) { return /^en/i.test(v.lang); });
  }

  function pickVoice() {
    var list = listVoices();
    if (!list.length) return null;
    if (preferredVoiceURI) {
      var want = list.filter(function (v) { return v.voiceURI === preferredVoiceURI; })[0];
      if (want) return want;
    }
    // Prefer a natural-sounding local voice when one exists.
    var nice = list.filter(function (v) {
      return /samantha|siri|natural|google us english|aria|jenny/i.test(v.name);
    })[0];
    return nice || list[0];
  }

  /* iOS refuses to speak unless the first utterance rides on a user gesture.
   * Fire a silent one from the first tap so later prompts work. */
  function prime() {
    if (primed || !synth) return;
    primed = true;
    try {
      var u = new SpeechSynthesisUtterance('');
      u.volume = 0;
      synth.speak(u);
    } catch (e) { /* nothing to do */ }
  }

  var speakSeq = 0;

  function speak(text, opts) {
    opts = opts || {};
    var mySeq = ++speakSeq;
    return new Promise(function (resolve) {
      if (!synth || opts.mute || !text) return resolve();
      try { synth.cancel(); } catch (e) { /* ignore */ }

      var u = new SpeechSynthesisUtterance(String(text));
      var v = pickVoice();
      if (v) { u.voice = v; u.lang = v.lang; }
      u.rate = opts.rate || 1;
      u.pitch = opts.pitch || 1;

      var done = false;
      function finish() {
        if (done) return;
        done = true;
        clearInterval(watchdog);
        resolve();
      }
      u.onend = finish;
      u.onerror = finish;

      /* Chrome silently drops long utterances and never fires onend. Poll
       * `speaking` and bail out if a newer utterance superseded this one. */
      var watchdog = setInterval(function () {
        if (mySeq !== speakSeq) return finish();
        if (!synth.speaking) return finish();
      }, 250);

      synth.speak(u);
    });
  }

  function stopSpeaking() {
    speakSeq++;
    if (synth) { try { synth.cancel(); } catch (e) { /* ignore */ } }
  }

  /* listen() returns a handle, not a promise — spoken answers arrive in
   * pieces and the caller wants each one as it lands. */
  function listen(handlers) {
    handlers = handlers || {};
    if (!SR) {
      if (handlers.onError) handlers.onError('unsupported');
      return { stop: function () {}, supported: false };
    }

    var rec = new SR();
    rec.lang = handlers.lang || 'en-US';
    rec.continuous = true;
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    var running = true;   // caller still wants results
    var finalText = '';

    rec.onresult = function (ev) {
      var interim = '';
      for (var i = ev.resultIndex; i < ev.results.length; i++) {
        var chunk = ev.results[i][0].transcript;
        if (ev.results[i].isFinal) finalText += chunk + ' ';
        else interim += chunk;
      }
      if (handlers.onUpdate) {
        handlers.onUpdate((finalText + interim).replace(/\s+/g, ' ').trim(), !!finalText);
      }
    };

    rec.onerror = function (ev) {
      // Silence isn't a failure — the restart in onend covers it.
      if (ev.error === 'no-speech' || ev.error === 'aborted') return;
      running = false;
      if (handlers.onError) handlers.onError(ev.error);
    };

    /* Recognition stops itself after a pause. Restart while the caller
     * still wants to hear, so a thinking pause doesn't end the answer. */
    rec.onend = function () {
      if (running) {
        try { rec.start(); return; } catch (e) { /* fall through */ }
      }
      if (handlers.onEnd) {
        handlers.onEnd(finalText.replace(/\s+/g, ' ').trim());
      }
    };

    try {
      rec.start();
    } catch (e) {
      running = false;
      if (handlers.onError) handlers.onError('start-failed');
    }

    return {
      supported: true,
      stop: function () {
        running = false;
        try { rec.stop(); } catch (e) { /* ignore */ }
      },
      abort: function () {
        running = false;
        try { rec.abort(); } catch (e) { /* ignore */ }
      }
    };
  }

  global.PTSpeech = {
    canListen: !!SR,
    canSpeak: !!synth,
    speak: speak,
    stopSpeaking: stopSpeaking,
    listen: listen,
    prime: prime,
    listVoices: listVoices,
    setVoice: function (uri) { preferredVoiceURI = uri; },
    getVoice: function () { return preferredVoiceURI; }
  };
})(window);
