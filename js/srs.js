// Spaced repetition scheduling (SM-2, lightly simplified) plus queue building.

import { getCardState, setCardState, allCardStates } from './store.js';

const DAY = 24 * 60 * 60 * 1000;

function freshState() {
  return { ease: 2.5, interval: 0, due: 0, reps: 0, lapses: 0, lastScore: null };
}

/**
 * Update a card's schedule from a 0-5 grade.
 * Grades below 3 reset the interval — you re-see it in the same session.
 */
export function review(cardId, grade) {
  const cur = getCardState(cardId) || freshState();
  const next = { ...cur };

  if (grade < 3) {
    next.reps = 0;
    next.interval = 0;
    next.lapses = cur.lapses + (cur.reps > 0 ? 1 : 0);
    next.ease = Math.max(1.3, cur.ease - 0.2);
    next.due = Date.now();
  } else {
    next.reps = cur.reps + 1;
    if (next.reps === 1) next.interval = 1;
    else if (next.reps === 2) next.interval = 4;
    else next.interval = Math.round(cur.interval * cur.ease) || 4;
    next.ease = Math.max(
      1.3,
      cur.ease + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02)),
    );
    next.due = Date.now() + next.interval * DAY;
  }

  next.lastScore = grade;
  next.lastSeen = Date.now();
  setCardState(cardId, next);
  return next;
}

export function isDue(cardId) {
  const s = getCardState(cardId);
  if (!s) return true; // never seen
  return s.due <= Date.now();
}

export function cardStatus(cardId) {
  const s = getCardState(cardId);
  // A card you got wrong has reps reset to 0 but has still been seen — it is
  // due again, not new.
  if (!s || !s.lastSeen) return 'new';
  if (s.due <= Date.now()) return 'due';
  if (s.interval >= 21) return 'mastered';
  return 'learning';
}

/**
 * Build a session queue: everything due first (oldest due first), then new
 * cards, then — only if we're short — the cards closest to becoming due.
 */
export function buildQueue(cards, limit) {
  const states = allCardStates();
  const due = [];
  const fresh = [];
  const upcoming = [];

  cards.forEach((card) => {
    const s = states[card.id];
    if (!s || !s.lastSeen) fresh.push(card);
    else if (s.due <= Date.now()) due.push({ card, due: s.due });
    else upcoming.push({ card, due: s.due });
  });

  due.sort((a, b) => a.due - b.due);
  upcoming.sort((a, b) => a.due - b.due);

  const queue = [...due.map((d) => d.card), ...fresh];
  if (queue.length < limit) queue.push(...upcoming.map((u) => u.card));
  return queue.slice(0, limit);
}

export function deckStats(cards) {
  const counts = { new: 0, learning: 0, due: 0, mastered: 0 };
  cards.forEach((c) => {
    counts[cardStatus(c.id)] += 1;
  });
  return counts;
}
