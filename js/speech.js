/* Text-to-speech and speech-to-text wrappers around the Web Speech API. */

const Speech = (function () {

  /* ---------------- settings ---------------- */

  const DEFAULTS = {
    voiceURI: '',
    rate: 1.0,
    silenceSec: 3,
    readAnswer: true,
    strict: false
  };

  function loadSettings() {
    try {
      return Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem('pt.settings') || '{}'));
    } catch (e) {
      return Object.assign({}, DEFAULTS);
    }
  }

  let settings = loadSettings();

  function getSettings() { return settings; }

  function saveSettings(patch) {
    settings = Object.assign({}, settings, patch);
    localStorage.setItem('pt.settings', JSON.stringify(settings));
  }

  /* ---------------- text to speech ---------------- */

  const synth = window.speechSynthesis || null;
  let voices = [];

  function refreshVoices() {
    if (!synth) return;
    voices = synth.getVoices().filter(function (v) { return /^en/i.test(v.lang); });
    if (!voices.length) voices = synth.getVoices();
  }

  if (synth) {
    refreshVoices();
    synth.onvoiceschanged = refreshVoices;
  }

  function getVoices() { return voices; }

  function pickVoice() {
    if (!voices.length) refreshVoices();
    if (settings.voiceURI) {
      const match = voices.find(function (v) { return v.voiceURI === settings.voiceURI; });
      if (match) return match;
    }
    // Prefer a natural-sounding local English voice when the user hasn't chosen.
    return voices.find(function (v) { return /Samantha|Google US English|Microsoft Aria|Natural/i.test(v.name); })
        || voices[0] || null;
  }

  /* Speaking is queued: chained prompts (question, then feedback) must not
     talk over each other, and cancel() must reliably kill everything. */
  let speakToken = 0;

  function cancelSpeech() {
    speakToken++;
    if (synth) { try { synth.cancel(); } catch (e) {} }
  }

  function speak(text, opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      if (!synth || !text) return resolve();
      const myToken = ++speakToken;
      try { synth.cancel(); } catch (e) {}

      const u = new SpeechSynthesisUtterance(String(text));
      const v = pickVoice();
      if (v) { u.voice = v; u.lang = v.lang; }
      u.rate = opts.rate || settings.rate;
      u.pitch = 1;

      let finished = false;
      function done() {
        if (finished) return;
        finished = true;
        if (myToken === speakToken) resolve(); else resolve();
      }
      u.onend = done;
      u.onerror = done;

      // Chrome drops long utterances silently; a watchdog keeps the flow alive.
      const guardMs = Math.max(4000, String(text).length * 90);
      setTimeout(done, guardMs);

      synth.speak(u);
    });
  }

  /* ---------------- speech to text ---------------- */

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const sttSupported = !!SR;
  let rec = null;
  let active = false;
  let forceFinish = null;   // set while a listen() is in flight, so watchdogs can unwind it

  /* Presence of the constructor is not proof the service works. Some builds —
     headless Chromium, offline, locked-down networks — construct a recogniser
     happily and then never fire a single event, so every call below is bounded
     by a timeout rather than trusting the API to call us back. */
  const START_TIMEOUT_MS = 4000;   // onstart must arrive by here or we call it unavailable
  const STOP_TIMEOUT_MS  = 2500;   // onend must arrive by here after we ask it to stop

  function sttAvailable() { return sttSupported; }

  /* listen({ onPartial, onFinal, silenceSec })
     Resolves with the full transcript once the user stops talking, or when
     stopListening() is called. Auto-stops after `silenceSec` of quiet. */
  function listen(opts) {
    opts = opts || {};
    return new Promise(function (resolve, reject) {
      if (!sttSupported) return reject(new Error('unsupported'));
      if (active) stopListening();

      const r = new SR();
      rec = r;
      r.lang = 'en-US';
      r.continuous = true;
      r.interimResults = true;
      r.maxAlternatives = 1;

      let finalText = '';
      let silenceTimer = null, stopTimer = null, startTimer = null;
      let settled = false, started = false;
      const quietMs = (opts.silenceSec || settings.silenceSec) * 1000;

      function clearTimers() {
        clearTimeout(silenceTimer); clearTimeout(stopTimer); clearTimeout(startTimer);
      }

      function armSilence() {
        clearTimeout(silenceTimer);
        silenceTimer = setTimeout(requestStop, quietMs);
      }

      /* Ask the recogniser to stop, but don't take onend for granted. */
      function requestStop() {
        clearTimeout(silenceTimer);
        try { r.stop(); } catch (e) {}
        clearTimeout(stopTimer);
        stopTimer = setTimeout(finish, STOP_TIMEOUT_MS);
      }

      function finish() {
        if (settled) return;
        settled = true;
        active = false;
        forceFinish = null;
        clearTimers();
        rec = null;
        resolve(finalText.trim());
      }

      function abandon(reason) {
        if (settled) return;
        settled = true;
        active = false;
        forceFinish = null;
        clearTimers();
        rec = null;
        try { r.abort(); } catch (e) {}
        reject(new Error(reason));
      }

      forceFinish = requestStop;

      // If the service never even starts, stop waiting on it.
      startTimer = setTimeout(function () {
        if (!started) abandon('unavailable');
      }, START_TIMEOUT_MS);

      r.onstart = function () {
        started = true;
        clearTimeout(startTimer);
        active = true;
        armSilence();
      };

      r.onresult = function (ev) {
        let interim = '';
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const res = ev.results[i];
          if (res.isFinal) finalText += res[0].transcript + ' ';
          else interim += res[0].transcript;
        }
        if (opts.onPartial) opts.onPartial((finalText + interim).trim());
        armSilence();
      };

      r.onerror = function (ev) {
        // 'no-speech' and 'aborted' are normal ways for a turn to end.
        if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') return abandon('denied');
        if (ev.error === 'network' && !finalText) return abandon('unavailable');
        finish();
      };

      r.onend = finish;

      try { r.start(); }
      catch (e) { abandon('unavailable'); }
    });
  }

  function stopListening() {
    // Route through the in-flight listener so its stop watchdog is armed too —
    // calling rec.stop() directly can hang if onend never arrives.
    if (forceFinish) { forceFinish(); return; }
    if (rec) { try { rec.stop(); } catch (e) {} }
    active = false;
  }

  function isListening() { return active; }

  return {
    getSettings, saveSettings, getVoices, refreshVoices,
    speak, cancelSpeech,
    listen, stopListening, isListening, sttAvailable
  };
})();
