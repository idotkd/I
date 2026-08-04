// The study loop.
//
// One state machine drives all four modes. The graded modes (quiz, teach-back,
// say-it-back) share a path: ask -> listen -> grade -> feedback -> next.
// Hands-free flashcards diverge after the answer, waiting for a spoken grade
// instead of scoring you.

import {
  speak, cancelSpeech, canListen, canSpeak, Listener, parseCommand,
} from './speech.js';
import { review, buildQueue } from './srs.js';
import * as store from './store.js';
import { $, el, template, render, toast } from './ui.js';

import * as quiz from './modes/quiz.js';
import * as teachback from './modes/teachback.js';
import * as recite from './modes/recite.js';
import * as flashcards from './modes/flashcards.js';

export const MODES = { quiz, teachback, recite, flashcards };
export const MODE_LIST = [quiz, teachback, recite, flashcards].map((m) => m.meta);

const FEEDBACK_PAUSE_MS = 900;
// How long to wait for any speech at all before offering the keyboard.
const NO_SPEECH_MS = 9000;

export function startSession({ deckId, modeId, cards: preselected, onFinish }) {
  const mode = MODES[modeId];
  if (!mode) throw new Error(`Unknown mode: ${modeId}`);

  const settings = store.getSettings();
  const pool = preselected || store.getCardsForMode(deckId, modeId);
  if (!pool.length) {
    toast('No cards in this deck suit that mode yet.', { error: true });
    return null;
  }

  const queue = buildQueue(pool, store.getStates(), { limit: settings.sessionLength });
  const session = new StudySession({ mode, deckId, queue, settings, onFinish });
  session.mount();
  session.next();
  return session;
}

class StudySession {
  constructor({ mode, deckId, queue, settings, onFinish }) {
    this.mode = mode;
    this.deckId = deckId;
    this.queue = queue;
    this.settings = settings;
    this.onFinish = onFinish;

    this.index = -1;
    this.card = null;
    this.phase = 'idle';
    this.results = [];
    this.listener = null;
    this.advanceTimer = null;
    this.noSpeechTimer = null;
    this.finished = false;

    this.voiceOpts = {
      rate: settings.rate,
      pitch: settings.pitch,
      voiceURI: settings.voiceURI,
    };
    this.silenceMs = mode.silenceMs ?? settings.silenceMs;
  }

  // --- Wiring -------------------------------------------------------------

  mount() {
    const node = template('tpl-study');
    render(node);

    this.ui = {
      prompt: $('#study-prompt'),
      modeLabel: $('#study-mode-label'),
      counter: $('#study-counter'),
      progress: $('#progress-fill'),
      mic: $('#mic'),
      micHint: $('#mic-hint'),
      transcript: $('#transcript'),
      result: $('#result'),
      bottom: $('#study-bottom'),
      fallback: $('#fallback'),
      typed: $('#typed-answer'),
      typeToggle: $('#type-toggle'),
    };

    this.ui.modeLabel.textContent = this.mode.meta.name;
    this.ui.mic.addEventListener('click', () => this.onMicTap());
    $('[data-action="quit"]').addEventListener('click', () => this.finish('quit'));
    $('[data-action="submit-typed"]').addEventListener('click', () => this.submitTyped());
    this.ui.typed.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); this.submitTyped(); }
    });

    this.ui.typeToggle.addEventListener('click', () => this.showFallback(true));

    if (!canListen) {
      this.showFallback();
      this.ui.mic.hidden = true;
    }

    this.keyHandler = (e) => {
      if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
      if (e.code === 'Space') { e.preventDefault(); this.onMicTap(); }
      if (e.key === 'Escape') this.finish('quit');
    };
    document.addEventListener('keydown', this.keyHandler);
  }

  unmount() {
    document.removeEventListener('keydown', this.keyHandler);
    clearTimeout(this.advanceTimer);
    clearTimeout(this.noSpeechTimer);
    this.listener?.abort();
    cancelSpeech();
  }

  // --- Flow ---------------------------------------------------------------

  async next() {
    clearTimeout(this.advanceTimer);
    this.index += 1;
    if (this.index >= this.queue.length) { this.finish('complete'); return; }

    this.card = this.queue[this.index];
    this.transcript = '';
    this.revealed = false;
    // Identifies this card presentation, so anything resuming after an `await`
    // can tell whether the user has since moved on.
    const token = Symbol('card');
    this.token = token;

    this.ui.result.hidden = true;
    this.ui.result.replaceChildren();
    this.ui.transcript.textContent = '';
    this.ui.transcript.classList.remove('has-text');
    this.ui.typed.value = '';
    this.ui.counter.textContent = `${this.index + 1} / ${this.queue.length}`;
    this.ui.progress.style.width = `${(this.index / this.queue.length) * 100}%`;
    this.ui.bottom.replaceChildren();

    const promptText = this.mode.promptFor(this.card);
    this.ui.prompt.textContent = promptText;

    this.setPhase('asking');
    if (this.settings.autoSpeak && canSpeak) {
      this.setMicState('speaking', 'Listen…');
      await speak(promptText, this.voiceOpts);
      if (this.finished || this.token !== token) return;
    }
    this.beginListening();
  }

  beginListening() {
    if (!canListen) {
      this.setMicState('', 'Type your answer below.');
      this.showFallback(true);
      return;
    }

    this.listener?.abort();
    this.listener = new Listener({ silenceMs: this.silenceMs });

    // Some setups accept the recognizer but never deliver audio — a muted
    // headset, a denied OS-level permission, a browser that just doesn't. Rather
    // than leave you talking at a dead mic, offer the keyboard after a while.
    clearTimeout(this.noSpeechTimer);
    this.noSpeechTimer = setTimeout(() => {
      if (this.ui.fallback.hidden) {
        this.showFallback();
        this.setMicState('listening', "Not hearing anything — you can type it instead.");
      }
    }, NO_SPEECH_MS);

    this.listener
      .on('partial', (text) => {
        clearTimeout(this.noSpeechTimer);
        if (!this.settings.showTranscript) return;
        this.ui.transcript.textContent = text;
        this.ui.transcript.classList.toggle('has-text', Boolean(text));
      })
      .on('final', (text) => { clearTimeout(this.noSpeechTimer); this.onHeard(text); })
      .on('error', (err) => {
        clearTimeout(this.noSpeechTimer);
        this.setMicState('', err.message);
        this.showFallback();
        toast(err.message, { error: true });
      });

    const started = this.listener.start();
    if (started) {
      this.setMicState(
        'listening',
        this.mode.meta.id === 'flashcards' && this.revealed
          ? flashcards.helpLine
          : 'Listening — tap when you\'re done, or just stop talking.',
      );
    }
  }

  onMicTap() {
    if (this.phase === 'grading') return;
    if (this.listener?.running) { this.listener.finish(); return; }
    if (this.phase === 'reviewing') { this.next(); return; }
    cancelSpeech();
    this.beginListening();
  }

  /** Reveal the keyboard fallback. Stays revealed for the rest of the session. */
  showFallback(focus = false) {
    this.ui.fallback.hidden = false;
    this.ui.typeToggle.hidden = true;
    if (focus) this.ui.typed.focus();
  }

  submitTyped() {
    const text = this.ui.typed.value.trim();
    if (!text) return;
    this.listener?.abort();
    clearTimeout(this.noSpeechTimer);
    this.onHeard(text);
  }

  onHeard(transcript) {
    if (this.finished) return;
    this.transcript = transcript;
    this.ui.transcript.textContent = transcript || '(nothing heard)';
    this.ui.transcript.classList.toggle('has-text', Boolean(transcript));

    if (this.mode.meta.id === 'flashcards') this.handleFlashcard(transcript);
    else this.gradeAndShow(transcript);
  }

  // --- Graded modes -------------------------------------------------------

  async gradeAndShow(transcript) {
    this.setPhase('grading');
    this.setMicState('grading', 'Checking…');

    const result = this.mode.grade(this.card, transcript);
    const feedback = this.mode.feedbackFor(this.card, result);

    this.results.push({ cardId: this.card.id, score: result.score, quality: result.quality });
    store.setCardState(this.card.id, review(store.getCardState(this.card.id), result.quality));

    this.showResult(feedback, result);
    this.setPhase('reviewing');
    this.renderReviewControls(result);

    if (this.settings.autoSpeak && canSpeak && feedback.spoken) {
      this.setMicState('speaking', '');
      await speak(feedback.spoken, this.voiceOpts);
    }
    if (this.finished || this.phase !== 'reviewing') return;

    this.setMicState('', 'Tap or press space for the next one.');
    this.advanceTimer = setTimeout(() => this.next(), FEEDBACK_PAUSE_MS);
  }

  showResult(feedback, result) {
    const children = [el('h3', { text: feedback.headline })];
    if (feedback.detail?.length) {
      children.push(el('ul', {}, feedback.detail.map((d) => el('li', { text: d }))));
    }
    if (typeof result.percent === 'number') {
      children.push(el('p', { class: 'score-line', text: `Score ${result.percent}%` }));
    }
    this.ui.result.className = `result ${result.verdict || ''}`;
    this.ui.result.replaceChildren(...children);
    this.ui.result.hidden = false;
  }

  renderReviewControls(result) {
    const buttons = [
      el('button', {
        class: 'btn btn-primary btn-sm',
        type: 'button',
        onclick: () => this.next(),
      }, ['Next →']),
      el('button', {
        class: 'btn btn-ghost btn-sm',
        type: 'button',
        onclick: () => this.retry(),
      }, ['Try again']),
    ];
    if (result && result.percent < 100) {
      buttons.push(el('button', {
        class: 'btn btn-ghost btn-sm',
        type: 'button',
        onclick: () => {
          cancelSpeech();
          speak(this.card.answer, this.voiceOpts);
        },
      }, ['Hear the answer']));
    }
    this.ui.bottom.replaceChildren(...buttons);
  }

  retry() {
    clearTimeout(this.advanceTimer);
    cancelSpeech();
    // Step back so next() re-serves the same card.
    this.index -= 1;
    this.next();
  }

  // --- Hands-free flashcards ---------------------------------------------

  async handleFlashcard(transcript) {
    const token = this.token;
    const stillHere = () => !this.finished && this.token === token;
    const command = parseCommand(transcript);
    const { action, quality } = flashcards.nextAction(
      this.revealed ? 'revealed' : 'asking',
      command,
    );

    if (action === 'end') { this.finish('quit'); return; }

    if (action === 'repeat') {
      const text = this.revealed ? flashcards.answerFor(this.card) : this.mode.promptFor(this.card);
      this.setMicState('speaking', '');
      await speak(text, this.voiceOpts);
      if (stillHere()) this.beginListening();
      return;
    }

    if (action === 'advance') { this.next(); return; }

    if (action === 'reveal') {
      this.revealed = true;
      const answer = flashcards.answerFor(this.card);
      this.ui.result.className = 'result';
      this.ui.result.replaceChildren(
        el('h3', { text: 'Answer' }),
        el('ul', {}, [el('li', { text: answer })]),
      );
      this.ui.result.hidden = false;
      this.renderFlashcardControls();

      this.setMicState('speaking', '');
      await speak(`${answer}. Got it, or again?`, this.voiceOpts);
      if (stillHere()) this.beginListening();
      return;
    }

    if (action === 'grade') { this.gradeFlashcard(quality); return; }

    // Nothing usable — nudge once and keep listening.
    this.setMicState('speaking', flashcards.helpLine);
    await speak('Got it, or again?', this.voiceOpts);
    if (stillHere()) this.beginListening();
  }

  gradeFlashcard(quality) {
    this.results.push({ cardId: this.card.id, score: quality / 5, quality });
    store.setCardState(this.card.id, review(store.getCardState(this.card.id), quality));
    this.next();
  }

  renderFlashcardControls() {
    this.ui.bottom.replaceChildren(
      el('button', {
        class: 'btn btn-ghost btn-sm', type: 'button',
        onclick: () => this.gradeFlashcard(1),
      }, ['Again']),
      el('button', {
        class: 'btn btn-primary btn-sm', type: 'button',
        onclick: () => this.gradeFlashcard(4),
      }, ['Got it']),
      el('button', {
        class: 'btn btn-ghost btn-sm', type: 'button',
        onclick: () => this.gradeFlashcard(5),
      }, ['Easy']),
    );
  }

  // --- Chrome -------------------------------------------------------------

  setPhase(phase) { this.phase = phase; }

  setMicState(state, hint) {
    this.ui.mic.className = `mic ${state}`;
    this.ui.mic.setAttribute(
      'aria-label',
      state === 'listening' ? 'Listening — tap to finish' : 'Tap to answer',
    );
    if (hint != null) this.ui.micHint.textContent = hint;
  }

  finish(reason) {
    if (this.finished) return;
    this.finished = true;
    this.unmount();

    const answered = this.results.length;
    const avgScore = answered
      ? this.results.reduce((sum, r) => sum + r.score, 0) / answered
      : 0;

    if (answered) {
      store.recordSession({
        mode: this.mode.meta.id,
        deckId: this.deckId,
        answered,
        avgScore,
      });
    }

    this.onFinish?.({
      reason,
      answered,
      total: this.queue.length,
      avgScore,
      results: this.results,
      mode: this.mode.meta,
      deckId: this.deckId,
    });
  }
}
