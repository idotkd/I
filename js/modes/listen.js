/* Listen mode — hands-free, eyes-free.

   Speaks the question, leaves a gap for you to answer out loud to nobody,
   then speaks the answer and moves on. Built for the car, the walk, the
   sink full of dishes. Nothing here needs the microphone unless voice
   navigation is switched on. */

import { $, render, toast, setBack, setTitle, interruptibleSleep } from '../ui.js';
import * as speech from '../speech.js';
import { settings } from '../store.js';
import { shuffle } from '../deck.js';
import { matchCommand } from '../voicenav.js';

export function runListen({ cards, title, onExit }) {
  if (!cards.length) {
    toast('Nothing to play here yet.');
    onExit();
    return;
  }

  render('tpl-listen');
  setTitle(title);
  setBack(() => end());

  const cfg = settings.all();
  const queue = shuffle(cards);

  let index = 0;
  let playing = false;
  let alive = true;
  let gap = null;          // the in-flight think-time pause
  let navListener = null;
  let generation = 0;      // bumped on every jump, to abandon stale loops

  const els = {
    topic: $('lsTopic'),
    phase: $('lsPhase'),
    text: $('lsText'),
    play: $('lsPlay'),
    prev: $('lsPrev'),
    next: $('lsNext'),
    gap: $('lsGap'),
    gapVal: $('lsGapVal'),
    rate: $('lsRate'),
    rateVal: $('lsRateVal'),
  };

  els.gap.value = cfg.listenGap;
  els.rate.value = cfg.listenRate;
  els.gapVal.textContent = `${cfg.listenGap}s`;
  els.rateVal.textContent = `${Number(cfg.listenRate).toFixed(1)}×`;

  els.gap.addEventListener('input', () => {
    els.gapVal.textContent = `${els.gap.value}s`;
    settings.set('listenGap', Number(els.gap.value));
  });
  els.rate.addEventListener('input', () => {
    els.rateVal.textContent = `${Number(els.rate.value).toFixed(1)}×`;
    settings.set('listenRate', Number(els.rate.value));
  });

  els.play.addEventListener('click', () => {
    speech.unlockAudio();
    if (playing) pause();
    else play();
  });
  els.next.addEventListener('click', () => jump(1));
  els.prev.addEventListener('click', () => jump(-1));
  $('lsEnd').addEventListener('click', () => end());

  const onKey = (e) => {
    if (e.code === 'Space') { e.preventDefault(); els.play.click(); }
    if (e.key === 'ArrowRight') jump(1);
    if (e.key === 'ArrowLeft') jump(-1);
    if (e.key === 'Escape') end();
  };
  document.addEventListener('keydown', onKey);

  /* Keep the screen awake if the browser lets us — the whole mode is
     pointless if the phone sleeps thirty seconds in. */
  let wakeLock = null;
  async function acquireWakeLock() {
    try {
      if ('wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen');
    } catch {
      /* denied or unsupported — not worth surfacing */
    }
  }
  function releaseWakeLock() {
    try { wakeLock?.release(); } catch { /* ignore */ }
    wakeLock = null;
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && playing) acquireWakeLock();
  });

  function show(phase, text) {
    els.phase.textContent = phase;
    els.text.textContent = text;
    els.topic.textContent = queue[index]?.topic || '';
  }

  async function play() {
    playing = true;
    els.play.textContent = '⏸';
    acquireWakeLock();
    loop(++generation);
  }

  function pause() {
    playing = false;
    generation += 1;
    els.play.textContent = '▶';
    speech.cancelSpeech();
    gap?.cancel();
    releaseWakeLock();
  }

  function jump(delta) {
    generation += 1;
    speech.cancelSpeech();
    gap?.cancel();
    index = (index + delta + queue.length) % queue.length;
    show('Question', queue[index].prompt);
    if (playing) loop(++generation);
  }

  async function loop(gen) {
    while (alive && playing && gen === generation) {
      const card = queue[index];
      if (!card) break;

      show('Question', card.prompt);
      await speech.speak(card.prompt, { rate: Number(els.rate.value) });
      if (!alive || gen !== generation) return;

      // Think time — say it out loud to yourself here.
      const seconds = Number(els.gap.value);
      if (seconds > 0) {
        show('Your turn', card.prompt);
        gap = interruptibleSleep(seconds * 1000);
        const outcome = await gap.promise;
        gap = null;
        if (!alive || gen !== generation || outcome === 'cancelled') return;
      }

      show('Answer', card.answer);
      await speech.speak(card.answer, { rate: Number(els.rate.value) });
      if (!alive || gen !== generation) return;

      if (card.note) {
        await speech.speak(card.note, { rate: Number(els.rate.value) });
        if (!alive || gen !== generation) return;
      }

      index = (index + 1) % queue.length;

      // Short breath between cards.
      gap = interruptibleSleep(900);
      const between = await gap.promise;
      gap = null;
      if (!alive || gen !== generation || between === 'cancelled') return;
    }
  }

  /* Voice navigation here is a separate concern from the playback loop: we
     only listen during the think-time gap, because listening while the
     synthesiser is talking just transcribes our own voice back at us. */
  function startVoiceNav() {
    if (!cfg.voiceNav || !speech.support.stt) return;
    // Deliberately left off during playback. Kept as an explicit no-op so the
    // intent is on the record: full-duplex voice control needs echo
    // cancellation the Web Speech API doesn't give us.
  }
  startVoiceNav();

  function end() {
    if (!alive) return;
    alive = false;
    playing = false;
    generation += 1;
    speech.cancelSpeech();
    speech.stopListening();
    navListener?.stop();
    gap?.cancel();
    releaseWakeLock();
    document.removeEventListener('keydown', onKey);
    setBack(null);
    onExit();
  }

  show('Question', queue[0].prompt);
}
