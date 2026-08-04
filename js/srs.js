/* srs.js — spaced repetition + progress, persisted to localStorage.
 *
 * SM-2, with the grade coming from how much of a spoken answer actually
 * landed rather than a self-rated button. Everything lives on the device;
 * there is no account and no server.
 */
(function (global) {
  'use strict';

  var KEY = 'pt-ces-progress-v1';
  var DAY = 86400000;

  function today() {
    var d = new Date();
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }

  function load() {
    try {
      return JSON.parse(global.localStorage.getItem(KEY)) || { cards: {}, log: [] };
    } catch (e) {
      return { cards: {}, log: [] };
    }
  }

  var state = load();

  function save() {
    try {
      global.localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) { /* private mode / quota — study still works, just unsaved */ }
  }

  function card(id) {
    if (!state.cards[id]) {
      state.cards[id] = { ef: 2.5, interval: 0, reps: 0, lapses: 0, due: 0, last: null };
    }
    return state.cards[id];
  }

  function isDue(id) {
    var c = state.cards[id];
    return !c || !c.reps || c.due <= today();
  }

  /* quality: 0-5 in SM-2 terms. We derive it from the grader's 0-1 score so
   * "said 3 of 4 key points" schedules differently from "said one". */
  function qualityFromScore(score, usedHint) {
    var q = Math.round(score * 5);
    if (usedHint && q > 3) q = 3;
    return Math.max(0, Math.min(5, q));
  }

  function review(id, quality) {
    var c = card(id);
    c.last = Date.now();

    if (quality < 3) {
      c.reps = 0;
      c.interval = 0;          // due again this session
      c.lapses++;
    } else {
      c.reps++;
      if (c.reps === 1) c.interval = 1;
      else if (c.reps === 2) c.interval = 6;
      else c.interval = Math.round(c.interval * c.ef);

      c.ef = c.ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
      if (c.ef < 1.3) c.ef = 1.3;
    }

    c.due = today() + c.interval * DAY;
    state.log.push({ id: id, q: quality, t: Date.now() });
    if (state.log.length > 2000) state.log = state.log.slice(-2000);
    save();
    return c;
  }

  /* Weakest-first, then never-seen, then due. Keeps a session pointed at the
   * material that isn't sticking instead of marching through in page order. */
  function buildQueue(ids, opts) {
    opts = opts || {};
    var pool = ids.filter(function (id) {
      return opts.all ? true : isDue(id);
    });

    pool.sort(function (a, b) {
      var ca = state.cards[a], cb = state.cards[b];
      var la = ca ? ca.lapses : 0, lb = cb ? cb.lapses : 0;
      if (la !== lb) return lb - la;
      var ra = ca ? ca.reps : -1, rb = cb ? cb.reps : -1;
      if (ra !== rb) return ra - rb;
      return (ca ? ca.due : 0) - (cb ? cb.due : 0);
    });

    if (opts.shuffle) {
      // Shuffle within the front slice so order varies but priority holds.
      var head = pool.slice(0, opts.limit || pool.length);
      for (var i = head.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = head[i]; head[i] = head[j]; head[j] = t;
      }
      pool = head.concat(pool.slice(head.length));
    }
    return opts.limit ? pool.slice(0, opts.limit) : pool;
  }

  function stats(ids) {
    var due = 0, seen = 0, strong = 0;
    ids.forEach(function (id) {
      var c = state.cards[id];
      if (c && c.reps) {
        seen++;
        if (c.reps >= 3 && c.ef >= 2.3) strong++;
      }
      if (isDue(id)) due++;
    });
    return { total: ids.length, due: due, seen: seen, strong: strong };
  }

  function reset() {
    state = { cards: {}, log: [] };
    save();
  }

  global.PTSrs = {
    isDue: isDue,
    review: review,
    qualityFromScore: qualityFromScore,
    buildQueue: buildQueue,
    stats: stats,
    reset: reset,
    card: function (id) { return state.cards[id] || null; },
    raw: function () { return state; },
    importState: function (obj) { state = obj; save(); }
  };
})(window);
