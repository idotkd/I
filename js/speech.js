// Voice in and out, wrapped so the rest of the app never touches the raw
// Web Speech API.
//
// Two rules drive the design:
//   1. Never listen while speaking. The mic hears the synthesized voice and
//      feeds it straight back as an answer.
//   2. Chrome's recognizer stops on its own every few seconds. A session that
//      is meant to stay open has to restart it and stitch the pieces together.

const SpeechRecognitionImpl =
  globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition || null;

export const canListen = Boolean(SpeechRecognitionImpl);
export const canSpeak = typeof globalThis.speechSynthesis !== 'undefined';

// --- Text to speech -------------------------------------------------------

let voicesCache = [];

export function loadVoices() {
  if (!canSpeak) return Promise.resolve([]);
  const existing = speechSynthesis.getVoices();
  if (existing.length) { voicesCache = existing; return Promise.resolve(existing); }
  return new Promise((resolve) => {
    const done = () => {
      voicesCache = speechSynthesis.getVoices();
      resolve(voicesCache);
    };
    speechSynthesis.addEventListener('voiceschanged', done, { once: true });
    // Some browsers never fire the event; don't hang the UI waiting for it.
    setTimeout(done, 1200);
  });
}

export function getVoices() {
  return voicesCache;
}

let speaking = null;

/**
 * Speak text and resolve when it finishes. Resolves rather than rejects on
 * error — a failed utterance should not derail a study session.
 */
export function speak(text, { rate = 1, pitch = 1, voiceURI = null } = {}) {
  if (!canSpeak || !text) return Promise.resolve();
  cancelSpeech();

  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(String(text));
    utterance.rate = rate;
    utterance.pitch = pitch;
    const voice = voicesCache.find((v) => v.voiceURI === voiceURI);
    if (voice) utterance.voice = voice;

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      speaking = null;
      clearInterval(keepAlive);
      resolve();
    };
    utterance.onend = finish;
    utterance.onerror = finish;

    // Chrome silently stops long utterances after ~15s unless nudged.
    const keepAlive = setInterval(() => {
      if (!speechSynthesis.speaking) { finish(); return; }
      speechSynthesis.pause();
      speechSynthesis.resume();
    }, 10000);

    speaking = utterance;
    speechSynthesis.speak(utterance);
  });
}

export function cancelSpeech() {
  if (!canSpeak) return;
  speaking = null;
  speechSynthesis.cancel();
}

// --- Speech to text -------------------------------------------------------

/**
 * A listening session. Emits interim text as you speak, then a single final
 * transcript once you've been quiet for `silenceMs`.
 */
export class Listener {
  constructor({ lang = 'en-US', silenceMs = 2500, continuous = true } = {}) {
    this.lang = lang;
    this.silenceMs = silenceMs;
    this.continuous = continuous;
    this.recognition = null;
    this.finalText = '';
    this.interimText = '';
    this.wantsToRun = false;
    this.silenceTimer = null;
    this.handlers = {};
    this.startedAt = 0;
  }

  on(event, fn) { this.handlers[event] = fn; return this; }

  #emit(event, ...args) { this.handlers[event]?.(...args); }

  #resetSilenceTimer() {
    clearTimeout(this.silenceTimer);
    if (!this.silenceMs) return;
    this.silenceTimer = setTimeout(() => {
      // Ignore silence before the first word: the pause while you think is
      // not the pause that means "I'm finished".
      if (!this.finalText.trim() && !this.interimText.trim()) {
        this.#resetSilenceTimer();
        return;
      }
      this.finish();
    }, this.silenceMs);
  }

  start() {
    if (!canListen) {
      this.#emit('error', new Error('This browser cannot do speech recognition.'));
      return false;
    }
    if (this.wantsToRun) return true;

    this.wantsToRun = true;
    this.finalText = '';
    this.interimText = '';
    this.startedAt = Date.now();
    this.#spawn();
    return true;
  }

  #spawn() {
    const recognition = new SpeechRecognitionImpl();
    recognition.lang = this.lang;
    recognition.continuous = this.continuous;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => this.#emit('start');

    recognition.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        const text = result[0].transcript;
        if (result.isFinal) this.finalText += `${text} `;
        else interim += text;
      }
      this.interimText = interim;
      this.#emit('partial', (this.finalText + interim).trim(), interim);
      this.#resetSilenceTimer();
    };

    recognition.onerror = (event) => {
      if (event.error === 'no-speech' || event.error === 'aborted') return;
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        this.wantsToRun = false;
        this.#emit('error', new Error(
          'Microphone access was blocked. Allow the mic in your browser settings, then try again.',
        ));
        return;
      }
      this.#emit('error', new Error(`Speech recognition problem: ${event.error}`));
    };

    recognition.onend = () => {
      // Chrome ends the stream on its own; restart if we still want to listen.
      if (this.wantsToRun) {
        try { recognition.start(); } catch { this.#spawn(); }
      }
    };

    this.recognition = recognition;
    try {
      recognition.start();
    } catch (err) {
      this.#emit('error', err);
    }
    this.#resetSilenceTimer();
  }

  /** Stop listening and emit whatever was heard. */
  finish() {
    if (!this.wantsToRun) return;
    clearTimeout(this.silenceTimer);
    this.wantsToRun = false;
    try { this.recognition?.stop(); } catch { /* already stopped */ }
    const transcript = (this.finalText + this.interimText).trim();
    this.finalText = '';
    this.interimText = '';
    this.#emit('final', transcript);
  }

  /** Stop listening and throw the transcript away. */
  abort() {
    clearTimeout(this.silenceTimer);
    this.wantsToRun = false;
    try { this.recognition?.abort(); } catch { /* already stopped */ }
    this.finalText = '';
    this.interimText = '';
  }

  get running() { return this.wantsToRun; }
}

// --- Voice commands -------------------------------------------------------

const COMMANDS = [
  ['again', /\b(again|no|missed|wrong|don'?t know|dunno|forgot|nope|hard)\b/],
  ['good', /\b(got it|correct|right|yes|yep|knew (it|that)|good)\b/],
  ['easy', /\b(easy|too easy|obviously)\b/],
  ['repeat', /\b(repeat|say (that )?again|what|pardon|come again)\b/],
  ['skip', /\b(skip|next|pass|move on)\b/],
  ['reveal', /\b(show|reveal|answer|tell me|flip)\b/],
  ['stop', /\b(stop|quit|end|finish|done|exit|pause)\b/],
];

/**
 * Recognize a spoken control word. Returns null for ordinary speech so a real
 * answer that happens to contain "right" isn't swallowed as a command — only
 * short utterances are treated as commands.
 */
export function parseCommand(transcript, { maxWords = 4 } = {}) {
  const text = String(transcript || '').toLowerCase().trim();
  if (!text) return null;
  if (text.split(/\s+/).length > maxWords) return null;
  for (const [name, pattern] of COMMANDS) {
    if (pattern.test(text)) return name;
  }
  return null;
}

/** Read out the commands available in hands-free mode. */
export const COMMAND_HELP = [
  { say: '“got it” / “again”', does: 'grade the card and move on' },
  { say: '“repeat”', does: 'hear the card again' },
  { say: '“show”', does: 'reveal the answer' },
  { say: '“skip”', does: 'move on without grading' },
  { say: '“stop”', does: 'end the session' },
];
