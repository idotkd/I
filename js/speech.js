/* speech.js — thin wrappers over the Web Speech API.
 *
 * Two independent halves:
 *   Speech.say(text)   → speaks, resolves when finished
 *   Speech.listen(...)  → captures one utterance, resolves with the transcript
 *
 * Recognition needs a secure context (https or localhost) and is only shipped
 * by Chromium browsers and Safari. Everything degrades to typing when it's
 * missing — Speech.canListen tells the app which.
 */
(function (global) {
  'use strict';

  const SR = global.SpeechRecognition || global.webkitSpeechRecognition || null;
  const synth = global.speechSynthesis || null;

  const Speech = {
    canSpeak: !!synth,
    canListen: !!SR,
    secure: global.isSecureContext !== false,
    voices: [],
    _rec: null,
    _stopping: false
  };

  /* ── voices ─────────────────────────────────────────────────────────── */

  function loadVoices() {
    if (!synth) return;
    const all = synth.getVoices() || [];
    // English voices first — the content is English and mixed-locale voices
    // mangle clinical terms badly.
    Speech.voices = all
      .filter(v => /^en/i.test(v.lang))
      .sort((a, b) => (b.localService - a.localService) || a.name.localeCompare(b.name));
    if (!Speech.voices.length) Speech.voices = all;
    if (Speech.onVoices) Speech.onVoices(Speech.voices);
  }

  if (synth) {
    loadVoices();
    synth.addEventListener?.('voiceschanged', loadVoices);
    // Safari sometimes populates late without firing the event.
    setTimeout(loadVoices, 400);
  }

  function pickVoice(uri) {
    if (!Speech.voices.length) return null;
    return Speech.voices.find(v => v.voiceURI === uri) || Speech.voices[0];
  }

  /* ── speaking ───────────────────────────────────────────────────────── */

  /**
   * Speak text. Resolves when done (or immediately if TTS is unavailable).
   * @param {string} text
   * @param {{rate?:number, voiceURI?:string, pitch?:number}} [opts]
   */
  Speech.say = function (text, opts) {
    opts = opts || {};
    return new Promise(resolve => {
      if (!synth || !text) return resolve();
      try { synth.cancel(); } catch (e) { /* no-op */ }

      const u = new SpeechSynthesisUtterance(speakable(text));
      const v = pickVoice(opts.voiceURI);
      if (v) { u.voice = v; u.lang = v.lang; }
      u.rate = opts.rate || 1;
      u.pitch = opts.pitch == null ? 1 : opts.pitch;

      let settled = false;
      const done = () => { if (!settled) { settled = true; resolve(); } };
      u.onend = done;
      u.onerror = done;

      // Chrome drops long utterances silently; this is the safety net.
      const guard = setTimeout(done, Math.max(4000, speakable(text).length * 90));
      const clear = () => clearTimeout(guard);
      u.addEventListener('end', clear);
      u.addEventListener('error', clear);

      synth.speak(u);
    });
  };

  Speech.shutUp = function () {
    try { synth && synth.cancel(); } catch (e) { /* no-op */ }
  };

  /** Rewrite text so a synthesiser reads it like a clinician would. */
  function speakable(text) {
    return String(text)
      .replace(/(\d)\s*-\s*(\d)/g, '$1 to $2')
      .replace(/°/g, ' degrees')
      .replace(/\bC(\d)\b/g, 'C $1')      // C5 → "C five", not "cee-five"
      .replace(/\bT(\d{1,2})\b/g, 'T $1')
      .replace(/\bL(\d)\b/g, 'L $1')
      .replace(/\bS(\d)\b/g, 'S $1')
      .replace(/\bROM\b/g, 'range of motion')
      .replace(/\bMMT\b/g, 'manual muscle test')
      .replace(/\bAAOS\b/g, 'A A O S')
      .replace(/\//g, ' or ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  Speech.speakable = speakable;

  /* ── listening ──────────────────────────────────────────────────────── */

  /**
   * Listen for a single answer.
   * @param {{silence?:number, maxMs?:number, onInterim?:Function, onStart?:Function}} [opts]
   * @returns {Promise<{transcript:string, aborted:boolean, error?:string}>}
   */
  Speech.listen = function (opts) {
    opts = opts || {};
    const silenceMs = (opts.silence || 2.5) * 1000;
    const maxMs = opts.maxMs || 60000;

    return new Promise(resolve => {
      if (!SR) return resolve({ transcript: '', aborted: true, error: 'unsupported' });

      Speech.stopListening();          // never run two recognisers at once

      const rec = new SR();
      rec.lang = 'en-US';
      rec.continuous = true;           // we decide when silence means "done"
      rec.interimResults = true;
      rec.maxAlternatives = 1;

      Speech._rec = rec;
      Speech._stopping = false;

      let finalText = '';
      let interim = '';
      let silenceTimer = null;
      let settled = false;

      const hardStop = setTimeout(() => finish(false), maxMs);

      function bumpSilence() {
        clearTimeout(silenceTimer);
        silenceTimer = setTimeout(() => finish(false), silenceMs);
      }

      function finish(aborted, error) {
        if (settled) return;
        settled = true;
        clearTimeout(silenceTimer);
        clearTimeout(hardStop);
        Speech._stopping = true;
        try { rec.stop(); } catch (e) { /* already stopped */ }
        if (Speech._rec === rec) Speech._rec = null;
        Speech._cancelCurrent = null;
        const text = (finalText + ' ' + interim).trim();
        resolve({ transcript: text, aborted: !!aborted, error });
      }

      rec.onstart = () => {
        opts.onStart && opts.onStart();
        bumpSilence();
      };

      rec.onresult = (ev) => {
        interim = '';
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const r = ev.results[i];
          if (r.isFinal) finalText += ' ' + r[0].transcript;
          else interim += ' ' + r[0].transcript;
        }
        finalText = finalText.trim();
        interim = interim.trim();
        opts.onInterim && opts.onInterim((finalText + ' ' + interim).trim(), interim);
        bumpSilence();
      };

      rec.onerror = (ev) => {
        const err = ev.error || 'error';
        // "no-speech" and "aborted" are ordinary flow, not failures.
        if (err === 'no-speech') return finish(false);
        if (err === 'aborted') return finish(true, err);
        finish(true, err);
      };

      rec.onend = () => {
        // Chrome ends the stream on its own after a pause; treat as done.
        if (!settled) finish(false);
      };

      try {
        rec.start();
      } catch (e) {
        finish(true, 'start-failed');
      }

      // Expose a cancel handle for the caller.
      Speech._cancelCurrent = () => finish(true, 'cancelled');
    });
  };

  Speech.stopListening = function () {
    if (Speech._cancelCurrent) {
      const c = Speech._cancelCurrent;
      Speech._cancelCurrent = null;
      c();
    }
    if (Speech._rec) {
      try { Speech._rec.abort(); } catch (e) { /* no-op */ }
      Speech._rec = null;
    }
  };

  /** Ask for mic permission up front so the first card isn't a stumble. */
  Speech.warmUp = async function () {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return true;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(t => t.stop());
      return true;
    } catch (e) {
      return false;
    }
  };

  global.Speech = Speech;
})(window);
