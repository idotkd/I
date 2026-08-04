/* Spaced repetition + progress storage (SM-2, lightly simplified).

   Everything lives in localStorage under 'pt.progress' as:
     { "<deckId>:<cardId>": { ef, reps, interval, due, lastPct, seen, lapses } }
   `due` is an ISO date string (day granularity is plenty here). */

const SRS = (function () {

  const KEY = 'pt.progress';

  function loadAll() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}'); }
    catch (e) { return {}; }
  }

  function saveAll(obj) {
    localStorage.setItem(KEY, JSON.stringify(obj));
  }

  let store = loadAll();

  function get(uid) {
    return store[uid] || null;
  }

  function todayStr() {
    const d = new Date();
    return d.toISOString().slice(0, 10);
  }

  function addDays(days) {
    const d = new Date();
    d.setDate(d.getDate() + Math.round(days));
    return d.toISOString().slice(0, 10);
  }

  function isDue(uid) {
    const rec = store[uid];
    if (!rec) return true;              // never seen counts as due
    return rec.due <= todayStr();
  }

  function isNew(uid) { return !store[uid]; }

  /* record(uid, quality 0-5, pct) */
  function record(uid, quality, pct) {
    const rec = store[uid] || { ef: 2.5, reps: 0, interval: 0, due: todayStr(), lapses: 0, seen: 0 };

    rec.seen = (rec.seen || 0) + 1;
    if (typeof pct === 'number') rec.lastPct = pct;
    rec.lastSeen = todayStr();

    if (quality < 3) {
      // Missed it — restart the ladder but keep the ease penalty modest.
      rec.reps = 0;
      rec.interval = 1;
      rec.lapses = (rec.lapses || 0) + 1;
    } else {
      rec.reps += 1;
      if (rec.reps === 1) rec.interval = 1;
      else if (rec.reps === 2) rec.interval = 4;
      else rec.interval = Math.round(rec.interval * rec.ef);
    }

    rec.ef = rec.ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    if (rec.ef < 1.3) rec.ef = 1.3;
    if (rec.ef > 2.8) rec.ef = 2.8;

    rec.due = addDays(Math.max(1, rec.interval));
    store[uid] = rec;
    saveAll(store);
    return rec;
  }

  /* ---------- selection ---------- */

  function allCards(deckIds) {
    const out = [];
    window.DECKS.forEach(function (d) {
      if (deckIds && deckIds.length && deckIds.indexOf(d.id) === -1) return;
      d.cards.forEach(function (c) { out.push(c); });
    });
    return out;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* select({ deckIds, scope, limit, order }) */
  function select(opts) {
    let pool = allCards(opts.deckIds);

    if (opts.scope === 'due')  pool = pool.filter(function (c) { return isDue(c.uid); });
    if (opts.scope === 'new')  pool = pool.filter(function (c) { return isNew(c.uid); });
    if (opts.scope === 'weak') {
      pool = pool.slice().sort(function (a, b) {
        const ra = store[a.uid], rb = store[b.uid];
        const sa = ra ? (typeof ra.lastPct === 'number' ? ra.lastPct : 50) : 50;
        const sb = rb ? (typeof rb.lastPct === 'number' ? rb.lastPct : 50) : 50;
        if (sa !== sb) return sa - sb;
        return (rb ? rb.lapses || 0 : 0) - (ra ? ra.lapses || 0 : 0);
      });
    }

    if (opts.scope !== 'weak' && opts.order !== 'linear') pool = shuffle(pool);

    if (opts.limit && opts.limit > 0) pool = pool.slice(0, opts.limit);
    return pool;
  }

  function countFor(opts) {
    return select(Object.assign({}, opts, { limit: 0 })).length;
  }

  /* ---------- stats ---------- */

  function deckStats(deck) {
    let seen = 0, strong = 0, due = 0;
    deck.cards.forEach(function (c) {
      const r = store[c.uid];
      if (r) {
        seen++;
        if (r.reps >= 2 && (r.lastPct === undefined || r.lastPct >= 70)) strong++;
        if (r.due <= todayStr()) due++;
      } else {
        due++;
      }
    });
    return { total: deck.cards.length, seen: seen, strong: strong, due: due,
             pct: deck.cards.length ? Math.round(strong / deck.cards.length * 100) : 0 };
  }

  function globalStats() {
    let total = 0, seen = 0, strong = 0, due = 0;
    window.DECKS.forEach(function (d) {
      const s = deckStats(d);
      total += s.total; seen += s.seen; strong += s.strong; due += s.due;
    });
    return { total: total, seen: seen, strong: strong, due: due, streak: streak() };
  }

  /* ---------- streak ---------- */

  function touchStreak() {
    const t = todayStr();
    let s;
    try { s = JSON.parse(localStorage.getItem('pt.streak') || '{}'); } catch (e) { s = {}; }
    if (s.last === t) return s.count || 1;

    const y = new Date(); y.setDate(y.getDate() - 1);
    const yStr = y.toISOString().slice(0, 10);

    s.count = (s.last === yStr) ? (s.count || 0) + 1 : 1;
    s.last = t;
    localStorage.setItem('pt.streak', JSON.stringify(s));
    return s.count;
  }

  function streak() {
    try {
      const s = JSON.parse(localStorage.getItem('pt.streak') || '{}');
      if (!s.last) return 0;
      const y = new Date(); y.setDate(y.getDate() - 1);
      const yStr = y.toISOString().slice(0, 10);
      if (s.last === todayStr() || s.last === yStr) return s.count || 0;
      return 0;
    } catch (e) { return 0; }
  }

  /* ---------- import / export / reset ---------- */

  function exportJSON() {
    return JSON.stringify({
      version: 1,
      exported: new Date().toISOString(),
      progress: store,
      streak: JSON.parse(localStorage.getItem('pt.streak') || '{}'),
      settings: Speech.getSettings()
    }, null, 2);
  }

  function importJSON(text) {
    const data = JSON.parse(text);
    if (!data || typeof data.progress !== 'object') throw new Error('Not a progress file');
    store = data.progress;
    saveAll(store);
    if (data.streak) localStorage.setItem('pt.streak', JSON.stringify(data.streak));
    if (data.settings) Speech.saveSettings(data.settings);
    return Object.keys(store).length;
  }

  function reset() {
    store = {};
    localStorage.removeItem(KEY);
    localStorage.removeItem('pt.streak');
  }

  return {
    get, isDue, isNew, record, select, countFor,
    deckStats, globalStats, touchStreak, streak,
    exportJSON, importJSON, reset, shuffle
  };
})();
