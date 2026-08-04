/* Spaced repetition — SM-2, adapted.

   Grades are 0–3 (Again / Hard / Good / Easy) rather than SM-2's 0–5, which
   is what the four buttons map onto. A miss drops the card back to a short
   relearning step instead of resetting it entirely, so a card you've known
   for weeks doesn't go all the way back to zero over one bad morning. */

import { progress } from './store.js';

const DAY = 86400000;
const MIN_EASE = 1.3;
const START_EASE = 2.5;

export const GRADE = { AGAIN: 0, HARD: 1, GOOD: 2, EASY: 3 };

export function newState() {
  return {
    ease: START_EASE,
    interval: 0,      // days
    reps: 0,
    lapses: 0,
    due: 0,           // epoch ms; 0 means "never seen, due now"
    last: 0,
    streak: 0,
  };
}

export function stateFor(cardId) {
  return progress.get(cardId) || newState();
}

export function isDue(cardId, now = Date.now()) {
  const s = progress.get(cardId);
  if (!s) return true;
  return s.due <= now;
}

/* Apply a review result and persist. Returns the new state. */
export function review(cardId, grade, now = Date.now()) {
  const s = { ...stateFor(cardId) };

  if (grade === GRADE.AGAIN) {
    s.lapses += 1;
    s.streak = 0;
    s.ease = Math.max(MIN_EASE, s.ease - 0.2);
    /* Relearning step: 10 minutes, so it comes back inside this same session.
       Stored as a fraction of a day. */
    s.interval = 10 / 1440;
    s.reps = Math.max(0, s.reps - 1);
  } else {
    s.reps += 1;
    s.streak += 1;

    if (grade === GRADE.HARD) {
      s.ease = Math.max(MIN_EASE, s.ease - 0.15);
      s.interval = s.interval < 1 ? 1 : Math.max(1, s.interval * 1.2);
    } else if (grade === GRADE.GOOD) {
      if (s.reps === 1 || s.interval < 1) s.interval = 1;
      else if (s.reps === 2) s.interval = 4;
      else s.interval = Math.round(s.interval * s.ease);
    } else {
      s.ease = Math.min(3.2, s.ease + 0.1);
      if (s.reps === 1 || s.interval < 1) s.interval = 3;
      else s.interval = Math.round(s.interval * s.ease * 1.25);
    }

    // Don't let anything drift past ~8 months; boards are sooner than that.
    s.interval = Math.min(s.interval, 240);
  }

  s.last = now;
  s.due = now + s.interval * DAY;
  progress.set(cardId, s);
  return s;
}

/* Cards due now, hardest-first so the shakiest material gets the freshest
   attention. Unseen cards come last — review beats new when both are waiting. */
export function dueCards(cards, { now = Date.now(), limit = 0 } = {}) {
  const scored = [];

  for (const card of cards) {
    const s = progress.get(card.id);
    if (!s) {
      scored.push({ card, rank: 2, overdue: 0, ease: START_EASE });
    } else if (s.due <= now) {
      scored.push({
        card,
        rank: s.lapses > 0 ? 0 : 1,
        overdue: now - s.due,
        ease: s.ease,
      });
    }
  }

  scored.sort((a, b) => a.rank - b.rank || a.ease - b.ease || b.overdue - a.overdue);
  const out = scored.map((x) => x.card);
  return limit > 0 ? out.slice(0, limit) : out;
}

export function dueCount(cards, now = Date.now()) {
  return dueCards(cards, { now }).length;
}

/* How well is this set known? Used for the topic progress bars. */
export function mastery(cards) {
  if (!cards.length) return 0;
  let sum = 0;
  for (const card of cards) {
    const s = progress.get(card.id);
    if (!s || !s.reps) continue;
    // A card counts as fully learned once it's holding a 21-day interval.
    sum += Math.min(1, s.interval / 21);
  }
  return sum / cards.length;
}

export function counts(cards, now = Date.now()) {
  let seen = 0;
  let due = 0;
  let learned = 0;
  for (const card of cards) {
    const s = progress.get(card.id);
    if (!s || !s.reps) {
      due += 1;
      continue;
    }
    seen += 1;
    if (s.due <= now) due += 1;
    if (s.interval >= 21) learned += 1;
  }
  return { total: cards.length, seen, due, learned, unseen: cards.length - seen };
}

/* Human-readable next-review gap, for the feedback line. */
export function describeInterval(days) {
  if (days < 1) {
    const mins = Math.round(days * 1440);
    return mins <= 1 ? 'in a moment' : `in ${mins} min`;
  }
  if (days < 30) return `in ${Math.round(days)} day${Math.round(days) === 1 ? '' : 's'}`;
  const months = Math.round(days / 30);
  return `in ${months} month${months === 1 ? '' : 's'}`;
}
