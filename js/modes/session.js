/* Review and quiz sessions.

   One card at a time: speak the prompt, listen for the answer, grade it,
   show what was hit and missed, take a rating, schedule the next repetition.

   The whole loop is drivable by voice, which is the point — the user learns
   by speaking, so their hands and eyes should be optional. */

import { $, render, el, toast, setBack, setTitle, sleep } from '../ui.js';
import * as speech from '../speech.js';
import { grade } from '../grading.js';
import * as srs from '../srs.js';
import { settings, stats } from '../store.js';
import { matchCommand, isBareCommand, GRADE_COMMANDS } from '../voicenav.js';

export function runSession({ cards, title, mode, onDone, onExit }) {
  if (!cards.length) {
    toast('Nothing to study here yet.');
    onExit();
    return;
  }

  render('tpl-session');
  setTitle(title);
  setBack(() => end(true));

  const cfg = settings.all();
  const queue = cards.slice();
  const results = [];
  const relearn = [];          // cards rated Again, re-shown before the end
  const totalPlanned = queue.length;

  let index = 0;
  let card = null;
  let phase = 'idle';          // idle | asking | listening | feedback
  let listener = null;
  let alive = true;
  let answered = false;

  /* Bumped every time we move to a new card. Speech callbacks resolve
     asynchronously and can land long after the card they belong to is gone —
     every one of them checks its generation before touching the DOM. */
  let generation = 0;

  /* ---------- element handles ---------- */
  const els = {
    prompt: $('prompt'),
    topic: $('cardTopic'),
    source: $('cardSource'),
    choices: $('choices'),
    listenBlock: $('listenBlock'),
    mic: $('micBtn'),
    micHint: $('micHint'),
    transcript: $('transcript'),
    feedback: $('feedback'),
    scoreNum: $('scoreNum'),
    scoreLabel: $('scoreLabel'),
    conceptList: $('conceptList'),
    fullAnswer: $('fullAnswer'),
    answerNote: $('answerNote'),
    rating: $('rating'),
    progFill: $('progFill'),
    typeInstead: $('typeInstead'),
    typeBlock: $('typeBlock'),
    typedAnswer: $('typedAnswer'),
    submitTyped: $('submitTyped'),
  };

  /* ---------- wiring ---------- */
  els.mic.addEventListener('click', () => {
    speech.unlockAudio();
    if (phase === 'listening') stopListening();
    else if (phase === 'asking') startListening();
  });

  /* Always reveal rather than toggle — a denied mic already opens this box,
     and "Type instead" closing it would be the opposite of what it says. */
  els.typeInstead.addEventListener('click', () => {
    stopListening();
    els.typeBlock.hidden = false;
    els.typedAnswer.focus();
  });

  els.submitTyped.addEventListener('click', () => {
    const text = els.typedAnswer.value.trim();
    if (text) submitAnswer(text);
  });

  els.typedAnswer.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) els.submitTyped.click();
  });

  els.rating.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-grade]');
    if (btn) applyGrade(Number(btn.dataset.grade));
  });

  $('replayBtn').addEventListener('click', () => {
    speech.unlockAudio();
    speech.speak(phase === 'feedback' ? card.answer : card.prompt);
  });
  $('skipBtn').addEventListener('click', () => skip());
  $('endBtn').addEventListener('click', () => end(true));

  const onKey = (e) => {
    if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
    if (e.code === 'Space') { e.preventDefault(); els.mic.click(); }
    if (phase === 'feedback' && e.key >= '1' && e.key <= '4') applyGrade(Number(e.key) - 1);
    if (e.key === 'Escape') end(true);
  };
  document.addEventListener('keydown', onKey);

  /* ---------- card lifecycle ---------- */

  async function nextCard() {
    if (!alive) return;

    stopListening();
    speech.cancelSpeech();

    if (index >= queue.length) {
      // Anything rated Again comes back before we call it a session.
      if (relearn.length) {
        queue.push(...relearn.splice(0));
      } else {
        end(false);
        return;
      }
    }

    card = queue[index];
    answered = false;
    phase = 'asking';
    const gen = ++generation;

    els.progFill.style.width = `${Math.round((index / Math.max(totalPlanned, queue.length)) * 100)}%`;
    els.topic.textContent = card.topic || '';
    els.source.textContent = card.source || '';
    els.prompt.textContent = card.prompt;
    els.transcript.textContent = '';
    els.feedback.hidden = true;
    els.typeBlock.hidden = true;
    els.typedAnswer.value = '';
    els.mic.hidden = false;
    els.typeInstead.hidden = false;
    els.micHint.hidden = false;
    els.micHint.textContent = speech.support.stt
      ? 'Tap the mic, then say your answer'
      : 'This browser has no speech input — type your answer';

    if (card.type === 'mcq' && card.choices?.length) {
      renderChoices();
      els.listenBlock.hidden = true;
      els.choices.hidden = false;
    } else {
      els.choices.hidden = true;
      els.listenBlock.hidden = false;
      els.mic.disabled = !speech.support.stt;
      if (!speech.support.stt) els.typeBlock.hidden = false;
    }

    if (cfg.speakPrompts) {
      await speech.speak(card.prompt);
      if (!alive || gen !== generation || phase !== 'asking') return;
    }

    if (cfg.autoMic && speech.support.stt && card.type !== 'mcq') {
      startListening(gen);
    }
  }

  function renderChoices() {
    els.choices.replaceChildren();
    card.choices.forEach((choice, i) => {
      const btn = el('button', 'choice', choice);
      btn.addEventListener('click', () => {
        if (answered) return;
        const isRight = i === card.correct;
        btn.classList.add(isRight ? 'correct' : 'wrong');
        if (!isRight) {
          const right = els.choices.children[card.correct];
          right?.classList.add('correct');
        }
        showFeedback({
          score: isRight ? 1 : 0,
          percent: isRight ? 100 : 0,
          correct: isRight,
          concepts: [],
          hits: isRight ? 1 : 0,
          total: 1,
          transcript: choice,
          empty: false,
          suggestedGrade: isRight ? 2 : 0,
        });
      });
      els.choices.append(btn);
    });
  }

  /* ---------- listening ---------- */

  function startListening(gen = generation) {
    if (!speech.support.stt || phase !== 'asking' || gen !== generation) return;

    phase = 'listening';
    els.mic.classList.add('listening');
    els.micHint.textContent = 'Listening… pause when you\'re done, or say "I\'m done"';
    els.transcript.textContent = '';

    listener = speech.listenOnce({
      onInterim: (text) => { els.transcript.textContent = text; },
      silenceMs: 2600,
      maxMs: 60000,
    });

    listener.promise.then((result) => {
      if (!alive || gen !== generation) return;
      els.mic.classList.remove('listening');

      if (result && typeof result === 'object' && result.error === 'mic-denied') {
        phase = 'asking';
        els.micHint.textContent = 'Microphone blocked — allow it in your browser, or type instead';
        els.typeBlock.hidden = false;
        toast('Microphone permission denied.');
        return;
      }

      const text = String(result || '').trim();

      // A bare "skip"/"next" is navigation, not a wrong answer.
      if (isBareCommand(text)) {
        const cmd = matchCommand(text);
        phase = 'asking';
        if (cmd === 'repeat') {
          speech.speak(card.prompt).then(() => startListening(gen));
          return;
        }
        if (cmd === 'skip') { skip(); return; }
        if (cmd === 'reveal') { submitAnswer(''); return; }
        if (cmd === 'end') { end(true); return; }
        startListening(gen);
        return;
      }

      if (!text) {
        phase = 'asking';
        els.micHint.textContent = 'Didn\'t catch that. Tap the mic to try again.';
        return;
      }

      submitAnswer(text);
    });
  }

  function stopListening() {
    if (listener) {
      listener.stop();
      listener = null;
    }
    speech.stopListening();
    els.mic.classList.remove('listening');
    if (phase === 'listening') phase = 'asking';
  }

  /* ---------- grading ---------- */

  function submitAnswer(text) {
    if (answered) return;
    stopListening();
    els.transcript.textContent = text || '(no answer)';
    const result = grade(text, card, { strict: cfg.strict });
    showFeedback(result);
  }

  async function showFeedback(result) {
    answered = true;
    phase = 'feedback';
    const gen = generation;

    results.push({ card, result });
    stats.recordAnswer(result.correct);

    /* The answer is in — collapse the input controls so the feedback isn't
       competing with a mic button and a textarea. The transcript stays, since
       seeing what was actually heard is half the value. */
    els.mic.hidden = true;
    els.typeInstead.hidden = true;
    els.typeBlock.hidden = true;
    els.micHint.hidden = true;

    els.scoreNum.textContent = `${result.percent}%`;
    els.scoreNum.className = `score-num ${
      result.percent >= 80 ? 'good' : result.percent >= 45 ? 'partial' : 'miss'
    }`;
    els.scoreLabel.textContent = result.total
      ? `${result.hits} of ${result.total} key points`
      : result.correct ? 'correct' : 'not quite';

    els.conceptList.replaceChildren();
    for (const c of result.concepts) {
      const li = el('li', c.hit ? 'hit' : c.required ? 'miss' : 'bonus');
      li.append(el('span', 'mark', c.hit ? '✓' : c.required ? '✗' : '○'));
      li.append(el('span', null, c.label));
      els.conceptList.append(li);
    }

    els.fullAnswer.textContent = card.answer;
    if (card.note) {
      els.answerNote.textContent = card.note;
      els.answerNote.hidden = false;
    } else {
      els.answerNote.hidden = true;
    }

    els.feedback.hidden = false;
    els.feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    if (cfg.speakAnswer) {
      const lead = result.correct ? 'Good.' : 'Not quite.';
      await speech.speak(`${lead} ${card.answer}`);
      if (!alive || gen !== generation || phase !== 'feedback') return;
    }

    if (cfg.voiceNav && speech.support.stt) {
      awaitGradeByVoice(result.suggestedGrade, gen);
    }
  }

  function awaitGradeByVoice(suggested, gen = generation) {
    listener = speech.listenForCommand({ timeoutMs: 10000 });
    listener.promise.then((raw) => {
      if (!alive || gen !== generation || phase !== 'feedback') return;
      const text = String(raw || '').trim();
      const cmd = matchCommand(text);

      if (cmd && cmd in GRADE_COMMANDS) { applyGrade(GRADE_COMMANDS[cmd]); return; }
      if (cmd === 'next') { applyGrade(suggested); return; }
      if (cmd === 'repeat') {
        speech.speak(card.answer).then(() => awaitGradeByVoice(suggested, gen));
        return;
      }
      if (cmd === 'end') { end(true); return; }
      // Nothing recognised — leave the buttons for them.
    });
  }

  function applyGrade(g) {
    if (phase !== 'feedback') return;
    stopListening();
    speech.cancelSpeech();

    if (mode === 'review' || mode === 'quiz') {
      const state = srs.review(card.id, g);
      if (g === srs.GRADE.AGAIN) relearn.push(card);
      const last = results[results.length - 1];
      if (last) last.nextDue = srs.describeInterval(state.interval);
    }

    index += 1;
    nextCard();
  }

  function skip() {
    if (!card) return;
    stopListening();
    speech.cancelSpeech();
    results.push({ card, result: { percent: 0, correct: false, skipped: true, concepts: [], hits: 0, total: 0 } });
    srs.review(card.id, srs.GRADE.AGAIN);
    relearn.push(card);
    index += 1;
    nextCard();
  }

  /* ---------- teardown ---------- */

  function end(early) {
    if (!alive) return;
    alive = false;
    stopListening();
    speech.cancelSpeech();
    document.removeEventListener('keydown', onKey);
    setBack(null);

    if (early && results.length === 0) onExit();
    else onDone(results);
  }

  nextCard();
}
