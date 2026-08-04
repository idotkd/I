/* ============================================================
   Speech — thin wrappers over the Web Speech API.

   Two independent halves:
     Speech.say()    — text to speech (SpeechSynthesis)
     Speech.listen() — speech to text (SpeechRecognition)

   They must never run at the same time: the microphone will happily
   transcribe the app's own voice. Every caller here waits for speech to
   finish before opening the mic.
   ============================================================ */

const Speech = (function () {

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const synth = window.speechSynthesis;

  const support = {
    recognition: !!SR,
    synthesis: !!synth
  };

  /* ---------------- text to speech ---------------- */

  let voices = [];
  function loadVoices() {
    if (!synth) return [];
    voices = synth.getVoices() || [];
    return voices;
  }
  if (synth) {
    loadVoices();
    if (typeof synth.onvoiceschanged !== 'undefined') {
      synth.onvoiceschanged = loadVoices;
    }
  }
  function getVoices() {
    if (!voices.length) loadVoices();
    return voices.filter(v => /^en/i.test(v.lang));
  }
  function pickVoice() {
    const list = getVoices();
    if (!list.length) return null;
    const wanted = Store.settings.voiceURI;
    return list.find(v => v.voiceURI === wanted) || list[0];
  }

  let speaking = false;

  /* Speak text, resolving when finished (or immediately if TTS is off). */
  function say(text, opts) {
    opts = opts || {};
    return new Promise(resolve => {
      if (!synth || !text || opts.silent) return resolve();
      try { synth.cancel(); } catch (e) {}

      const u = new SpeechSynthesisUtterance(String(text));
      const v = pickVoice();
      if (v) { u.voice = v; u.lang = v.lang; }
      u.rate = opts.rate || Store.settings.rate || 1;
      u.pitch = 1;

      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        speaking = false;
        resolve();
      };
      u.onend = finish;
      u.onerror = finish;

      /* Chrome occasionally drops onend for long utterances. Estimate a
         ceiling from the length and resolve anyway so the loop can't stall. */
      const estimate = Math.min(60000, 1200 + (String(text).length * 70) / u.rate);
      setTimeout(finish, estimate);

      speaking = true;
      synth.speak(u);
    });
  }

  function stopSpeaking() {
    if (synth) { try { synth.cancel(); } catch (e) {} }
    speaking = false;
  }

  /* Mobile browsers only permit speech after a user gesture. Firing a silent
     utterance on the first tap unlocks it for the rest of the session. */
  let unlocked = false;
  function unlock() {
    if (unlocked || !synth) return;
    try {
      const u = new SpeechSynthesisUtterance(' ');
      u.volume = 0;
      synth.speak(u);
      unlocked = true;
    } catch (e) {}
  }

  /* ---------------- speech to text ---------------- */

  function createListener(handlers) {
    if (!SR) return null;

    const rec = new SR();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = 'en-US';
    rec.maxAlternatives = 1;

    let finalText = '';
    let interimText = '';
    let silenceTimer = null;
    let running = false;
    let stopping = false;

    function clearSilence() {
      if (silenceTimer) { clearTimeout(silenceTimer); silenceTimer = null; }
    }

    /* Auto-stop once the speaker has been quiet for a while and we actually
       have something. Reset on every result. */
    function armSilence() {
      clearSilence();
      const ms = Store.settings.silenceMs || 2500;
      silenceTimer = setTimeout(() => {
        if (running && (finalText.trim() || interimText.trim())) stop();
      }, ms);
    }

    rec.onresult = function (event) {
      interimText = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const chunk = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalText += chunk + ' ';
        else interimText += chunk;
      }
      if (handlers.onPartial) handlers.onPartial(finalText, interimText);
      armSilence();
    };

    rec.onerror = function (e) {
      /* 'no-speech' and 'aborted' are routine; surface the rest. */
      if (e.error === 'no-speech' || e.error === 'aborted') return;
      if (handlers.onError) handlers.onError(e.error);
    };

    rec.onend = function () {
      /* Chrome ends the session on its own after a pause. If we didn't ask
         it to stop, restart so continuous mode really is continuous. */
      if (running && !stopping) {
        try { rec.start(); return; } catch (e) { /* fall through to finish */ }
      }
      running = false;
      stopping = false;
      clearSilence();
      if (handlers.onFinal) handlers.onFinal((finalText + ' ' + interimText).trim());
    };

    function start() {
      if (running) return;
      finalText = '';
      interimText = '';
      running = true;
      stopping = false;
      try { rec.start(); }
      catch (e) {
        running = false;
        if (handlers.onError) handlers.onError('start-failed');
        return;
      }
      armSilence();
      if (handlers.onStart) handlers.onStart();
    }

    function stop() {
      if (!running) return;
      stopping = true;
      clearSilence();
      try { rec.stop(); } catch (e) { running = false; }
    }

    function abort() {
      running = false;
      stopping = true;
      clearSilence();
      try { rec.abort(); } catch (e) {}
    }

    return {
      start, stop, abort,
      isRunning: () => running,
      transcript: () => (finalText + ' ' + interimText).trim()
    };
  }

  /* Look for a spoken command inside a transcript. Used by hands-free mode. */
  const COMMANDS = {
    repeat: ['repeat', 'say again', 'again please', 'one more time', 'what was that'],
    skip:   ['skip', 'next', 'next question', 'move on', 'pass'],
    answer: ['answer', 'show answer', 'tell me the answer', 'i don\'t know', 'no idea', 'give me the answer'],
    stop:   ['stop', 'pause', 'stop listening', 'hold on', 'wait']
  };

  function detectCommand(transcript) {
    const t = ' ' + String(transcript || '').toLowerCase().replace(/[^a-z'\s]/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
    /* Only treat it as a command if that's essentially all that was said —
       otherwise "next I would stop the set" would trigger a skip. */
    if (t.trim().split(' ').length > 6) return null;
    for (const name in COMMANDS) {
      if (COMMANDS[name].some(phrase => t.indexOf(' ' + phrase + ' ') !== -1)) return name;
    }
    return null;
  }

  return {
    support, say, stopSpeaking, unlock, getVoices, isSpeaking: () => speaking,
    createListener, detectCommand
  };
})();
