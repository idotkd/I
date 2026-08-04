/* srs.js — SM-2 style spaced repetition, driven by how well you recited.
 *
 * A card's score (0–1, share of key points hit) maps onto SM-2's 0–5 quality
 * scale, so saying most of the answer schedules the card further out than
 * mumbling through half of it. Anything below the pass threshold resets the
 * interval — you'll see it again this session's tomorrow, not in three weeks.
 */
(function (global) {
  'use strict';

  const DAY = 86400000;

  function blank() {
    return {
      ef: 2.5,        // ease factor
      interval: 0,    // days
      due: 0,         // epoch ms
      reps: 0,
      lapses: 0,
      seen: 0,
      correct: 0,
      last: null,     // last score, 0–1
      history: []     // recent scores, newest last, capped
    };
  }

  /** Map a 0–1 recall score onto SM-2 quality 0–5. */
  function quality(score, passPct) {
    const pass = (passPct == null ? 70 : passPct) / 100;
    if (score >= 0.95) return 5;
    if (score >= Math.max(pass, 0.8)) return 4;
    if (score >= pass) return 3;
    if (score >= pass * 0.6) return 2;
    if (score > 0) return 1;
    return 0;
  }

  /**
   * Fold a result into a card's record.
   * @param {object|null} rec   existing record (null for a new card)
   * @param {number} score      0–1
   * @param {number} passPct    pass threshold, percent
   * @param {number} now        epoch ms
   * @param {number} [forced]   explicit SM-2 quality, when the user overrides
   */
  function review(rec, score, passPct, now, forced) {
    const r = rec ? Object.assign(blank(), rec) : blank();
    const q = forced == null ? quality(score, passPct) : forced;
    const passed = q >= 3;

    if (passed) {
      if (r.reps === 0)      r.interval = 1;
      else if (r.reps === 1) r.interval = 6;
      else                   r.interval = Math.round(r.interval * r.ef);
      r.reps += 1;
    } else {
      r.reps = 0;
      r.interval = 1;
      r.lapses += 1;
    }

    // Standard SM-2 ease update, floored so a card can't become unschedulable.
    r.ef = Math.max(1.3, r.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
    r.interval = Math.min(r.interval, 365);
    r.due = now + r.interval * DAY;

    r.seen += 1;
    if (passed) r.correct += 1;
    r.last = score;
    r.history = r.history.concat([Math.round(score * 100)]).slice(-20);

    return r;
  }

  function isDue(rec, now) {
    if (!rec) return true;              // never seen → always due
    return (rec.due || 0) <= now;
  }

  /** Rough 0–1 sense of how well a card is known, for progress bars. */
  function strength(rec) {
    if (!rec || !rec.seen) return 0;
    const recent = rec.history.slice(-3);
    const avg = recent.reduce((a, b) => a + b, 0) / recent.length / 100;
    const maturity = Math.min(1, (rec.interval || 0) / 21);
    return Math.max(0, Math.min(1, avg * 0.65 + maturity * 0.35));
  }

  global.SRS = { blank, review, isDue, strength, quality, DAY };
})(window);
