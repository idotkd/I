/* Teach-back — the Feynman loop.

   Pick a topic, explain it out loud for a minute or two, then see which key
   ideas actually came out of your mouth and which ones you thought you knew.
   No pass/fail, no scheduling. It's a coverage mirror. */

import { $, render, el, toast, setBack, setTitle } from '../ui.js';
import * as speech from '../speech.js';
import { gradeTeachback } from '../grading.js';
import { settings } from '../store.js';
import { shuffle } from '../deck.js';

export function runTeachback({ cards, title, onExit }) {
  if (!cards.length) {
    toast('No topics available for teach-back.');
    onExit();
    return;
  }

  render('tpl-teachback');
  setTitle(title);
  setBack(() => end());

  const cfg = settings.all();
  const queue = shuffle(cards);
  let index = 0;
  let card = null;
  let listener = null;
  let recording = false;
  let alive = true;
  let startedAt = 0;
  let tick = null;
  let transcript = '';

  const els = {
    topic: $('tbTopic'),
    prompt: $('tbPrompt'),
    mic: $('tbMic'),
    timer: $('tbTimer'),
    hint: $('tbHint'),
    transcript: $('tbTranscript'),
    report: $('tbReport'),
    scoreNum: $('tbScoreNum'),
    concepts: $('tbConcepts'),
    model: $('tbModel'),
    retry: $('tbRetry'),
    next: $('tbNext'),
  };

  els.mic.addEventListener('click', () => {
    speech.unlockAudio();
    if (recording) stopRecording();
    else startRecording();
  });
  els.retry.addEventListener('click', () => loadCard(index));
  els.next.addEventListener('click', () => { index += 1; loadCard(index); });
  $('tbEnd').addEventListener('click', () => end());

  function loadCard(i) {
    if (!alive) return;
    stopRecording();

    if (i >= queue.length) {
      toast('That\'s every topic in this set — starting over.');
      index = 0;
      i = 0;
    }

    card = queue[i];
    transcript = '';
    recording = false;

    els.topic.textContent = card.topic || '';
    els.prompt.textContent = toTeachPrompt(card);
    els.transcript.textContent = '';
    els.timer.textContent = '0:00';
    els.hint.textContent = speech.support.stt
      ? 'Tap to start. Tap again when you\'re done.'
      : 'This browser has no speech input — teach-back needs Chrome, Edge or Safari.';
    els.mic.disabled = !speech.support.stt;
    els.report.hidden = true;

    if (cfg.speakPrompts) speech.speak(els.prompt.textContent);
  }

  /* Recall prompts are phrased as questions; teach-back wants an invitation
     to explain. Reword rather than keeping a second copy of every card. */
  function toTeachPrompt(c) {
    if (c.type === 'teachback') return c.prompt;
    const stripped = c.prompt
      .replace(/^(describe|explain|what is|what are|name|list|how do you|how does|define)\s+/i, '')
      .replace(/\?$/, '');
    return `Explain ${stripped}`;
  }

  function startRecording() {
    if (!speech.support.stt || recording) return;
    speech.cancelSpeech();

    recording = true;
    startedAt = Date.now();
    transcript = '';
    els.mic.classList.add('listening');
    els.hint.textContent = 'Go. Tap the mic again when you\'ve finished.';
    els.report.hidden = true;

    tick = setInterval(() => {
      const secs = Math.floor((Date.now() - startedAt) / 1000);
      els.timer.textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
    }, 250);

    listener = speech.listenContinuous({
      onUpdate: (final, interim) => {
        transcript = final;
        els.transcript.textContent = final;
        if (interim) {
          const span = el('span', 'interim', ` ${interim}`);
          els.transcript.append(span);
        }
      },
      maxMs: 300000,
    });

    listener.promise.then((result) => {
      if (!alive) return;
      if (result && typeof result === 'object' && result.error === 'mic-denied') {
        toast('Microphone permission denied.');
        stopRecording(true);
        return;
      }
      if (recording) finish(String(result || transcript));
    });
  }

  function stopRecording(silent = false) {
    if (tick) { clearInterval(tick); tick = null; }
    els.mic.classList.remove('listening');
    if (!recording) return;
    recording = false;
    const captured = transcript;
    if (listener) { listener.stop(); listener = null; }
    if (!silent) finish(captured);
  }

  function finish(text) {
    recording = false;
    if (tick) { clearInterval(tick); tick = null; }
    els.mic.classList.remove('listening');

    const clean = String(text || '').trim();
    if (!clean) {
      els.hint.textContent = 'Didn\'t catch anything. Tap the mic and try again.';
      return;
    }

    const report = gradeTeachback(clean, card);
    els.transcript.textContent = clean;

    els.scoreNum.textContent = `${report.covered}/${report.totalConcepts}`;
    els.scoreNum.className = `score-num ${
      report.percent >= 80 ? 'good' : report.percent >= 45 ? 'partial' : 'miss'
    }`;

    els.concepts.replaceChildren();
    for (const c of report.concepts) {
      const li = el('li', c.hit ? 'hit' : 'miss');
      li.append(el('span', 'mark', c.hit ? '✓' : '✗'));
      li.append(el('span', null, c.hit ? `You covered ${c.label}` : `You didn't mention ${c.label}`));
      els.concepts.append(li);
    }

    const secs = Math.round((Date.now() - startedAt) / 1000);
    const pace = el('li', 'bonus');
    pace.append(el('span', 'mark', '○'));
    pace.append(el('span', null, `${report.wordCount} words in ${secs}s`));
    els.concepts.append(pace);

    els.model.textContent = card.answer;
    els.report.hidden = false;
    els.hint.textContent = 'Tap the mic to record another pass.';
    els.report.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    if (cfg.speakAnswer) {
      const missed = report.concepts.filter((c) => !c.hit).length;
      const verdict = missed === 0
        ? 'You covered everything.'
        : `You missed ${missed} point${missed === 1 ? '' : 's'}. Here's the full version.`;
      speech.speak(`${verdict} ${card.answer}`);
    }
  }

  function end() {
    if (!alive) return;
    alive = false;
    stopRecording(true);
    speech.cancelSpeech();
    speech.stopListening();
    if (tick) clearInterval(tick);
    setBack(null);
    onExit();
  }

  loadCard(0);
}
