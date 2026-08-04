/* Speech in and out.

   Two browser APIs, both quirky:
   - speechSynthesis: voice list loads async, and iOS refuses to speak until
     the user has tapped something.
   - SpeechRecognition: Chrome/Safari only (prefixed), single instance at a
     time, and it stops on its own whenever it feels like it.

   Everything below exists to paper over those. Recognition and synthesis are
   never allowed to run at once — otherwise the mic transcribes our own voice. */

import { settings } from './store.js';

const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;

export const support = {
  tts: 'speechSynthesis' in window,
  stt: Boolean(SR),
  /* Firefox has no SpeechRecognition at all; iOS has it but drops the
     connection often enough that we keep the typing fallback prominent. */
  ios: /iP(hone|ad|od)/.test(navigator.userAgent),
};

/* ============================ SPEAKING ============================ */

let voices = [];
let voicesReady = false;
let unlocked = false;

function loadVoices() {
  if (!support.tts) return;
  voices = speechSynthesis.getVoices();
  if (voices.length) voicesReady = true;
}

if (support.tts) {
  loadVoices();
  speechSynthesis.addEventListener('voiceschanged', loadVoices);
}

export function listVoices() {
  if (!voicesReady) loadVoices();
  // English first — this is an English-language study tool.
  return voices
    .slice()
    .sort((a, b) => {
      const aEn = a.lang.startsWith('en') ? 0 : 1;
      const bEn = b.lang.startsWith('en') ? 0 : 1;
      return aEn - bEn || a.name.localeCompare(b.name);
    });
}

function pickVoice() {
  if (!voicesReady) loadVoices();
  const wanted = settings.get('voiceURI');
  if (wanted) {
    const match = voices.find((v) => v.voiceURI === wanted);
    if (match) return match;
  }
  return (
    voices.find((v) => v.lang.startsWith('en') && /natural|enhanced|premium/i.test(v.name)) ||
    voices.find((v) => v.lang.startsWith('en-US')) ||
    voices.find((v) => v.lang.startsWith('en')) ||
    voices[0] ||
    null
  );
}

/* Safari and Chrome-on-iOS silently ignore speak() until it has been called
   once inside a real user gesture. Call this from the first tap. */
export function unlockAudio() {
  if (unlocked || !support.tts) return;
  try {
    const probe = new SpeechSynthesisUtterance('');
    probe.volume = 0;
    speechSynthesis.speak(probe);
    unlocked = true;
  } catch {
    /* nothing to do — speak() will just no-op later */
  }
}

let currentUtterance = null;

export function speak(text, opts = {}) {
  if (!support.tts || !text) return Promise.resolve();

  cancelSpeech();

  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(sanitizeForSpeech(text));
    const voice = pickVoice();
    if (voice) {
      u.voice = voice;
      u.lang = voice.lang;
    }
    u.rate = opts.rate ?? settings.get('rate') ?? 1;
    u.pitch = opts.pitch ?? 1;

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(watchdog);
      currentUtterance = null;
      resolve();
    };

    u.onend = finish;
    u.onerror = finish;

    /* Chrome sometimes drops long utterances without firing onend. Estimate a
       ceiling from the text length and resolve anyway so the session
       never wedges waiting on a callback that isn't coming. */
    const estimateMs = (text.length / 12) * 1000 * (1 / u.rate) + 4000;
    const watchdog = setTimeout(finish, Math.min(estimateMs, 60000));

    currentUtterance = u;
    speechSynthesis.speak(u);
  });
}

export function cancelSpeech() {
  if (!support.tts) return;
  currentUtterance = null;
  try {
    speechSynthesis.cancel();
  } catch {
    /* ignore */
  }
}

export function isSpeaking() {
  return support.tts && speechSynthesis.speaking;
}

/* Written shorthand reads badly out loud. */
function sanitizeForSpeech(text) {
  return String(text)
    .replace(/\bROM\b/g, 'range of motion')
    .replace(/\bMMT\b/g, 'manual muscle test')
    .replace(/\bAROM\b/g, 'active range of motion')
    .replace(/\bPROM\b/g, 'passive range of motion')
    .replace(/\bWB\b/g, 'weight bearing')
    .replace(/\bWBAT\b/g, 'weight bearing as tolerated')
    .replace(/\bDTR\b/g, 'deep tendon reflex')
    .replace(/\bSLR\b/g, 'straight leg raise')
    .replace(/(\d)\s*°/g, '$1 degrees')
    .replace(/\bp\.\s*(\d)/gi, 'page $1')
    .replace(/\s*\/\s*/g, ' or ')
    .replace(/\s+/g, ' ')
    .trim();
}

/* =========================== LISTENING =========================== */

let activeRecognition = null;

function stopActive() {
  if (!activeRecognition) return;
  const r = activeRecognition;
  activeRecognition = null;
  try {
    r.onend = null;
    r.onresult = null;
    r.onerror = null;
    r.stop();
  } catch {
    /* already stopped */
  }
}

export function stopListening() {
  stopActive();
}

export function isListening() {
  return Boolean(activeRecognition);
}

/* Capture one spoken answer.

   Resolves when the speaker goes quiet for `silenceMs`, when they say a stop
   word, or when stop() is called on the returned handle. Never rejects on a
   normal no-speech timeout — it just resolves with whatever it heard. */
export function listenOnce({ onInterim, silenceMs = 2500, maxMs = 45000 } = {}) {
  if (!support.stt) return { promise: Promise.resolve(''), stop: () => {} };

  stopActive();
  cancelSpeech();

  const rec = new SR();
  rec.continuous = true;
  rec.interimResults = true;
  rec.lang = 'en-US';
  rec.maxAlternatives = 1;

  activeRecognition = rec;

  let finalText = '';
  let settled = false;
  let silenceTimer = null;
  let hardStop = null;
  let resolveFn;

  const promise = new Promise((res) => { resolveFn = res; });

  const finish = () => {
    if (settled) return;
    settled = true;
    clearTimeout(silenceTimer);
    clearTimeout(hardStop);
    stopActive();
    resolveFn(finalText.trim());
  };

  const bumpSilence = () => {
    clearTimeout(silenceTimer);
    silenceTimer = setTimeout(finish, silenceMs);
  };

  rec.onresult = (event) => {
    let interim = '';
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const result = event.results[i];
      if (result.isFinal) finalText += `${result[0].transcript} `;
      else interim += result[0].transcript;
    }

    onInterim?.((finalText + interim).trim(), interim);

    // "I'm done" / "that's it" — let them close the answer verbally.
    if (/\b(i'?m done|that'?s it|that is all|end answer)\b/i.test(finalText)) {
      finalText = finalText.replace(/\b(i'?m done|that'?s it|that is all|end answer)\b/gi, '');
      finish();
      return;
    }

    bumpSilence();
  };

  rec.onerror = (event) => {
    // 'no-speech' and 'aborted' are ordinary, not failures worth surfacing.
    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
      settled = true;
      clearTimeout(silenceTimer);
      clearTimeout(hardStop);
      stopActive();
      resolveFn({ error: 'mic-denied' });
      return;
    }
    if (event.error === 'no-speech') return; // keep waiting
    finish();
  };

  /* The engine ends the stream on its own after a pause. If we still want
     more, restart it; otherwise settle. */
  rec.onend = () => {
    if (settled) return;
    if (activeRecognition !== rec) return;
    try {
      rec.start();
    } catch {
      finish();
    }
  };

  try {
    rec.start();
  } catch {
    finish();
  }

  bumpSilence();
  hardStop = setTimeout(finish, maxMs);

  return { promise, stop: finish };
}

/* Long-form capture for teach-back. Runs until stopped, streaming updates. */
export function listenContinuous({ onUpdate, maxMs = 300000 } = {}) {
  if (!support.stt) return { promise: Promise.resolve(''), stop: () => {} };

  stopActive();
  cancelSpeech();

  const rec = new SR();
  rec.continuous = true;
  rec.interimResults = true;
  rec.lang = 'en-US';

  activeRecognition = rec;

  let finalText = '';
  let settled = false;
  let resolveFn;
  const promise = new Promise((res) => { resolveFn = res; });

  const finish = () => {
    if (settled) return;
    settled = true;
    clearTimeout(hardStop);
    stopActive();
    resolveFn(finalText.trim());
  };

  rec.onresult = (event) => {
    let interim = '';
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const result = event.results[i];
      if (result.isFinal) finalText += `${result[0].transcript} `;
      else interim += result[0].transcript;
    }
    onUpdate?.(finalText.trim(), interim);
  };

  rec.onerror = (event) => {
    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
      settled = true;
      stopActive();
      resolveFn({ error: 'mic-denied' });
    }
    // Everything else: let onend restart us.
  };

  rec.onend = () => {
    if (settled || activeRecognition !== rec) return;
    try {
      rec.start();
    } catch {
      finish();
    }
  };

  try {
    rec.start();
  } catch {
    finish();
  }

  const hardStop = setTimeout(finish, maxMs);
  return { promise, stop: finish };
}

/* Short listen for a single navigation command. */
export function listenForCommand({ onHeard, timeoutMs = 8000 } = {}) {
  return listenOnce({ onInterim: onHeard, silenceMs: 1200, maxMs: timeoutMs });
}
