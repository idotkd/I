/* ---------------------------------------------------------------
   PTSpeech — thin wrapper over the Web Speech APIs.

   Recognition (speech → text) is Chrome/Edge/Safari only; the app
   degrades to typing everywhere else. Synthesis (text → speech) is
   near-universal.
----------------------------------------------------------------*/
window.PTSpeech = (function () {

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const synth = window.speechSynthesis || null;

  let recognition = null;
  let listening = false;
  let voices = [];
  let chosenVoiceURI = null;
  let rate = 1;

  /* ---------------- synthesis ---------------- */

  function loadVoices() {
    if (!synth) return [];
    voices = synth.getVoices().filter(function (v) {
      return v.lang && v.lang.toLowerCase().indexOf('en') === 0;
    });
    return voices;
  }

  function onVoicesReady(cb) {
    if (!synth) { cb([]); return; }
    const ready = loadVoices();
    if (ready.length) { cb(ready); return; }
    // Chrome populates the list asynchronously.
    synth.addEventListener('voiceschanged', function handler() {
      synth.removeEventListener('voiceschanged', handler);
      cb(loadVoices());
    });
    // Safety net: some browsers never fire the event.
    setTimeout(function () { cb(loadVoices()); }, 1200);
  }

  function setVoice(uri) { chosenVoiceURI = uri; }
  function setRate(r) { rate = Number(r) || 1; }

  /**
   * Speak text, resolving when finished (or immediately if muted).
   * Always resolves — never rejects — so callers can chain safely.
   */
  function speak(text, opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      if (!synth || !text || opts.mute) { resolve(); return; }

      synth.cancel();

      const utter = new SpeechSynthesisUtterance(String(text));
      utter.rate = opts.rate || rate;
      utter.pitch = opts.pitch || 1;

      const voice = voices.filter(function (v) { return v.voiceURI === chosenVoiceURI; })[0];
      if (voice) { utter.voice = voice; utter.lang = voice.lang; }

      let done = false;
      const finish = function () { if (!done) { done = true; resolve(); } };

      utter.onend = finish;
      utter.onerror = finish;

      // Chrome silently drops long utterances; cap the wait so a
      // hands-free session can never wedge.
      const ms = Math.min(30000, 1400 + String(text).length * 78);
      setTimeout(finish, ms);

      synth.speak(utter);
    });
  }

  function stopSpeaking() { if (synth) synth.cancel(); }

  /* ---------------- recognition ---------------- */

  function supported() { return !!SR; }

  function ensureRecognition() {
    if (recognition || !SR) return recognition;

    recognition = new SR();
    recognition.continuous = true;      // let them think mid-sentence
    recognition.interimResults = true;  // live transcript feels responsive
    recognition.lang = 'en-US';
    recognition.maxAlternatives = 1;

    return recognition;
  }

  /**
   * Start listening.
   * @param {object} handlers  {onInterim, onFinal, onEnd, onError}
   */
  function listen(handlers) {
    handlers = handlers || {};
    const rec = ensureRecognition();
    if (!rec) { if (handlers.onError) handlers.onError('unsupported'); return; }

    if (listening) stop();

    let finalText = '';

    rec.onresult = function (event) {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const text = result[0].transcript;
        if (result.isFinal) finalText += text + ' ';
        else interim += text;
      }
      if (handlers.onInterim) handlers.onInterim(finalText.trim(), interim.trim());
    };

    rec.onerror = function (event) {
      // "no-speech" and "aborted" are routine; don't alarm the user.
      if (event.error === 'no-speech' || event.error === 'aborted') return;
      if (handlers.onError) handlers.onError(event.error);
    };

    rec.onend = function () {
      listening = false;
      if (handlers.onFinal) handlers.onFinal(finalText.trim());
      if (handlers.onEnd) handlers.onEnd(finalText.trim());
    };

    try {
      rec.start();
      listening = true;
    } catch (err) {
      // start() throws if already running — treat as already-listening.
      listening = true;
    }
  }

  function stop() {
    if (recognition && listening) {
      try { recognition.stop(); } catch (err) { /* already stopped */ }
    }
    listening = false;
  }

  function abort() {
    if (recognition) {
      try { recognition.abort(); } catch (err) { /* nothing to abort */ }
    }
    listening = false;
  }

  function isListening() { return listening; }

  return {
    supported: supported,
    listen: listen,
    stop: stop,
    abort: abort,
    isListening: isListening,
    speak: speak,
    stopSpeaking: stopSpeaking,
    onVoicesReady: onVoicesReady,
    setVoice: setVoice,
    setRate: setRate,
    hasSynthesis: function () { return !!synth; }
  };
})();
