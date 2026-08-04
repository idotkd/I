// Thin wrapper over the Web Speech API: text-to-speech out, speech-to-text in.
// Everything degrades to typed input if the browser has no recognition engine.

const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;

export const speechSupport = {
  synth: typeof window.speechSynthesis !== 'undefined',
  recognition: SR !== null,
};

let voices = [];
let preferredVoiceURI = null;
let rate = 1;

export function loadVoices() {
  if (!speechSupport.synth) return [];
  voices = window.speechSynthesis.getVoices();
  return voices;
}

if (speechSupport.synth) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

export function listVoices() {
  if (!voices.length) loadVoices();
  return voices.filter((v) => v.lang.startsWith('en'));
}

export function setVoice(uri) {
  preferredVoiceURI = uri;
}

export function setRate(r) {
  rate = r;
}

function pickVoice() {
  if (!voices.length) loadVoices();
  if (preferredVoiceURI) {
    const match = voices.find((v) => v.voiceURI === preferredVoiceURI);
    if (match) return match;
  }
  return voices.find((v) => v.lang.startsWith('en')) || null;
}

/**
 * Speak text aloud. Resolves when the utterance finishes (or immediately if
 * synthesis is unavailable), so callers can chain "speak then listen".
 */
export function speak(text, { interrupt = true } = {}) {
  if (!speechSupport.synth || !text) return Promise.resolve();
  return new Promise((resolve) => {
    if (interrupt) window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(stripMarkup(text));
    const voice = pickVoice();
    if (voice) utter.voice = voice;
    utter.rate = rate;
    utter.onend = () => resolve();
    utter.onerror = () => resolve();
    // Chrome drops utterances that are queued while paused.
    window.speechSynthesis.resume();
    window.speechSynthesis.speak(utter);
  });
}

export function stopSpeaking() {
  if (speechSupport.synth) window.speechSynthesis.cancel();
}

function stripMarkup(text) {
  return String(text)
    .replace(/[*_`#]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * A single listening session. Emits interim transcripts as the user talks and
 * resolves with the final transcript when they stop.
 */
export class Listener {
  constructor({ onInterim, onFinal, onError, onEnd, continuous = false } = {}) {
    this.onInterim = onInterim || (() => {});
    this.onFinal = onFinal || (() => {});
    this.onError = onError || (() => {});
    this.onEnd = onEnd || (() => {});
    this.continuous = continuous;
    this.active = false;
    this.recognition = null;
    this.finalText = '';
  }

  start() {
    if (!speechSupport.recognition || this.active) return false;
    const rec = new SR();
    rec.lang = 'en-US';
    rec.continuous = this.continuous;
    rec.interimResults = true;
    rec.maxAlternatives = 3;

    rec.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        // Keep every alternative — medical terms are often the 2nd guess.
        const alternatives = Array.from(result).map((alt) => alt.transcript);
        if (result.isFinal) {
          this.finalText += ` ${alternatives.join(' | ')}`;
        } else {
          interim += alternatives[0];
        }
      }
      if (interim) this.onInterim(interim.trim());
      if (this.finalText.trim()) this.onInterim(this.finalText.trim());
    };

    rec.onerror = (event) => {
      // "no-speech" and "aborted" are normal end-of-turn noise, not failures.
      if (event.error !== 'no-speech' && event.error !== 'aborted') {
        this.onError(event.error);
      }
    };

    rec.onend = () => {
      this.active = false;
      const text = this.finalText.trim();
      this.finalText = '';
      this.onFinal(text);
      this.onEnd();
    };

    this.recognition = rec;
    this.active = true;
    try {
      rec.start();
    } catch (err) {
      this.active = false;
      this.onError(String(err));
      return false;
    }
    return true;
  }

  stop() {
    if (this.recognition && this.active) {
      try {
        this.recognition.stop();
      } catch (_) {
        /* already stopped */
      }
    }
  }

  abort() {
    if (this.recognition) {
      this.finalText = '';
      try {
        this.recognition.abort();
      } catch (_) {
        /* noop */
      }
    }
    this.active = false;
  }
}

const COMMANDS = [
  { name: 'next', patterns: [/^(next|continue|move on|go on)\b/] },
  { name: 'repeat', patterns: [/^(repeat|say (that )?again|what was that)\b/] },
  { name: 'answer', patterns: [/^(show (me )?(the )?answer|tell me|i don'?t know|reveal)\b/] },
  { name: 'skip', patterns: [/^(skip|pass)\b/] },
  { name: 'again', patterns: [/^(try again|retry|let me try again)\b/] },
  { name: 'stop', patterns: [/^(stop|pause|end session|quit)\b/] },
];

/** Detect a hands-free voice command in a transcript. Returns a name or null. */
export function parseCommand(transcript) {
  const text = String(transcript || '')
    .toLowerCase()
    .replace(/[^a-z' ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!text || text.split(' ').length > 5) return null;
  for (const cmd of COMMANDS) {
    if (cmd.patterns.some((p) => p.test(text))) return cmd.name;
  }
  return null;
}
