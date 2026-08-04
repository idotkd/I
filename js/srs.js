// Spaced repetition (SM-2, lightly adapted).
//
// Scheduling state lives beside the card so a deck export carries your progress
// with it. Grades come from spoken-answer scores, not self-report, except in
// hands-free flashcards where you grade yourself out loud.

const DAY = 24 * 60 * 60 * 1000;

export function freshState() {
  return { reps: 0, interval: 0, ease: 2.5, due: Date.now(), lapses: 0, history: [] };
}

/** Map a 0..1 answer score onto SM-2's 0..5 quality scale. */
export function qualityFromScore(score) {
  if (score >= 0.9) return 5;
  if (score >= 0.75) return 4;
  if (score >= 0.6) return 3;
  if (score >= 0.35) return 2;
  if (score > 0) return 1;
  return 0;
}

export function review(state, quality, now = Date.now()) {
  const s = { ...freshState(), ...(state || {}) };

  if (quality < 3) {
    // Failed: back to the front of the queue, ease nudged down.
    s.reps = 0;
    s.interval = 0;
    s.lapses += 1;
    s.ease = Math.max(1.3, s.ease - 0.2);
    s.due = now + 10 * 60 * 1000; // try again in ten minutes
  } else {
    s.reps += 1;
    if (s.reps === 1) s.interval = 1;
    else if (s.reps === 2) s.interval = 4;
    else s.interval = Math.round(s.interval * s.ease);
    s.ease = Math.max(
      1.3,
      s.ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)),
    );
    s.due = now + s.interval * DAY;
  }

  s.history = [...s.history, { at: now, quality }].slice(-20);
  return s;
}

export function isDue(state, now = Date.now()) {
  if (!state || !state.due) return true;
  return state.due <= now;
}

/**
 * Order cards for a session: overdue first, then new, then everything else by
 * how soon it comes up. Ties break on ease so shaky cards surface earlier.
 */
export function buildQueue(cards, states, { now = Date.now(), limit = Infinity } = {}) {
  const scored = cards.map((card) => {
    const state = states[card.id] || freshState();
    const isNew = state.reps === 0 && !state.history.length;
    const overdueBy = now - state.due;
    let bucket = 2;
    if (overdueBy >= 0 && !isNew) bucket = 0;
    else if (isNew) bucket = 1;
    return { card, state, bucket, overdueBy, isNew };
  });

  scored.sort((a, b) => {
    if (a.bucket !== b.bucket) return a.bucket - b.bucket;
    if (a.bucket === 0) return b.overdueBy - a.overdueBy;
    if (a.bucket === 2) return a.state.due - b.state.due;
    return a.state.ease - b.state.ease;
  });

  return scored.slice(0, limit).map((s) => s.card);
}

export function dueCount(cards, states, now = Date.now()) {
  return cards.filter((c) => isDue(states[c.id], now)).length;
}
