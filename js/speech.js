/* ============================================================
   SPEECH — text-to-speech and speech recognition wrappers
   ============================================================ */

window.Speech = (function () {

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  const state = {
    recognition: null,
    listening: false,
    voice: null,
    rate: 1,
    muted: false,
  };

  /* ---------- capability ---------- */

  function canListen()  { return !!SR; }
  function canSpeak()   { return 'speechSynthesis' in window; }

  /* ---------- voices ---------- */

  function voices() {
    if (!canSpeak()) return [];
    return window.speechSynthesis.getVoices().filter(v => v.lang.startsWith('en'));
  }

  // Voice list loads asynchronously in most browsers.
  function onVoicesReady(cb) {
    if (!canSpeak()) return cb([]);
    const list = voices();
    if (list.length) return cb(list);
    window.speechSynthesis.onvoiceschanged = () => cb(voices());
  }

  function setVoice(uri) {
    state.voice = voices().find(v => v.voiceURI === uri) || null;
  }

  function setRate(r) { state.rate = Number(r) || 1; }
  function setMuted(m) { state.muted = !!m; if (m) stopSpeaking(); }
  function isMuted() { return state.muted; }

  /* ---------- speaking ---------- */

  function stopSpeaking() {
    if (canSpeak()) window.speechSynthesis.cancel();
  }

  /**
   * Speak text aloud. Resolves when finished (or immediately if muted).
   * Always resolves — never rejects — so callers can await without guards.
   */
  function speak(text) {
    return new Promise(resolve => {
      if (!canSpeak() || state.muted || !text) return resolve();

      stopSpeaking();

      const u = new SpeechSynthesisUtterance(String(text));
      u.rate = state.rate;
      u.pitch = 1;
      if (state.voice) u.voice = state.voice;

      let done = false;
      const finish = () => { if (!done) { done = true; resolve(); } };

      u.onend = finish;
      u.onerror = finish;

      // Chrome occasionally drops the `end` event on long utterances.
      // Estimate a ceiling from length and release the promise regardless.
      const ceiling = Math.min(60000, 1200 + (text.length * 90) / state.rate);
      setTimeout(finish, ceiling);

      window.speechSynthesis.speak(u);
    });
  }

  /* ---------- listening ---------- */

  /**
   * Listen for a spoken answer.
   *
   * opts.onPartial(text)  – live interim transcript
   * opts.silenceMs        – stop this long after speech stops (default 2500)
   * opts.maxMs            – hard ceiling (default 30000)
   *
   * Resolves with the final transcript (possibly '').
   */
  function listen(opts = {}) {
    return new Promise((resolve, reject) => {
      if (!SR) return reject(new Error('no-speech-recognition'));
      if (state.listening) stopListening();

      const silenceMs = opts.silenceMs ?? 2500;
      const maxMs     = opts.maxMs ?? 30000;

      const rec = new SR();
      rec.lang = 'en-US';
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 1;

      state.recognition = rec;
      state.listening = true;

      let finalText = '';
      let settled = false;
      let silenceTimer = null;
      let hardTimer = null;

      const cleanup = () => {
        clearTimeout(silenceTimer);
        clearTimeout(hardTimer);
        state.listening = false;
        state.recognition = null;
      };

      const settle = () => {
        if (settled) return;
        settled = true;
        cleanup();
        try { rec.stop(); } catch (_) {}
        resolve(finalText.trim());
      };

      const bumpSilence = () => {
        clearTimeout(silenceTimer);
        silenceTimer = setTimeout(settle, silenceMs);
      };

      rec.onresult = (e) => {
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const r = e.results[i];
          if (r.isFinal) finalText += r[0].transcript + ' ';
          else interim += r[0].transcript;
        }
        if (opts.onPartial) opts.onPartial((finalText + interim).trim());
        bumpSilence();
      };

      rec.onerror = (e) => {
        if (settled) return;
        // 'no-speech' and 'aborted' are normal endings, not failures.
        if (e.error === 'no-speech' || e.error === 'aborted') return settle();
        settled = true;
        cleanup();
        reject(new Error(e.error || 'speech-error'));
      };

      rec.onend = () => { if (!settled) settle(); };

      hardTimer = setTimeout(settle, maxMs);
      bumpSilence();

      try {
        rec.start();
      } catch (err) {
        settled = true;
        cleanup();
        reject(err);
      }
    });
  }

  function stopListening() {
    if (state.recognition) {
      try { state.recognition.stop(); } catch (_) {}
    }
    state.listening = false;
  }

  function isListening() { return state.listening; }

  return {
    canListen, canSpeak,
    voices, onVoicesReady, setVoice, setRate,
    setMuted, isMuted,
    speak, stopSpeaking,
    listen, stopListening, isListening,
  };
})();
