/* ============================================================
   Store — progress, spaced repetition and settings, in localStorage.
   Nothing leaves the browser.
   ============================================================ */

const Store = (function () {

  const KEY_PROGRESS = 'ces.progress.v1';
  const KEY_SETTINGS = 'ces.settings.v1';
  const KEY_UNITS    = 'ces.units.v1';

  /* Leitner-style boxes. Box 0 is "seen but shaky"; each promotion pushes the
     next review further out. Days, not sessions, so a week off doesn't wipe it. */
  const INTERVALS = [0, 1, 2, 4, 8, 16, 32];
  const DAY = 86400000;

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (e) { /* private browsing or quota — carry on without persistence */ }
  }

  let progress = read(KEY_PROGRESS, {});
  let settings = Object.assign({
    voiceURI: null,
    rate: 1,
    silenceMs: 2500,
    speakQuestion: true,
    speakFeedback: true,
    autoAdvance: false,
    strict: false
  }, read(KEY_SETTINGS, {}));

  function save()         { write(KEY_PROGRESS, progress); }
  function saveSettings() { write(KEY_SETTINGS, settings); }

  /* ---- per-question record ---- */
  function get(id) {
    return progress[id] || null;
  }
  function blank() {
    return { box: 0, due: 0, attempts: 0, best: 0, last: 0, lastSeen: 0 };
  }

  /* rating: 'again' | 'hard' | 'good' | 'easy' */
  function record(id, pct, rating) {
    const r = progress[id] || blank();
    r.attempts += 1;
    r.last = pct;
    r.best = Math.max(r.best, pct);
    r.lastSeen = Date.now();

    if (rating === 'again')      r.box = 0;
    else if (rating === 'hard')  r.box = Math.max(0, r.box - 1);
    else if (rating === 'good')  r.box = Math.min(INTERVALS.length - 1, r.box + 1);
    else if (rating === 'easy')  r.box = Math.min(INTERVALS.length - 1, r.box + 2);

    r.due = Date.now() + INTERVALS[r.box] * DAY;
    progress[id] = r;
    save();
    return r;
  }

  /* Rating inferred from the score, for hands-free mode where the client
     isn't tapping anything. */
  function ratingFromScore(pct) {
    if (pct >= 85) return 'easy';
    if (pct >= 65) return 'good';
    if (pct >= 40) return 'hard';
    return 'again';
  }

  function isDue(id) {
    const r = progress[id];
    return !r || r.due <= Date.now();
  }
  function isNew(id) {
    return !progress[id];
  }

  /* ---- stats ---- */
  function stats(questions) {
    let seen = 0, due = 0, strong = 0, totalPct = 0, attempts = 0;
    questions.forEach(q => {
      const r = progress[q.id];
      if (r) {
        seen++;
        attempts += r.attempts;
        totalPct += r.last;
        if (r.box >= 3) strong++;
        if (r.due <= Date.now()) due++;
      } else {
        due++;
      }
    });
    return {
      total: questions.length,
      seen, due, strong, attempts,
      avg: seen ? Math.round(totalPct / seen) : 0,
      untouched: questions.length - seen
    };
  }

  function unitProgress(unitNumber) {
    const qs = CES.byUnit(unitNumber);
    if (!qs.length) return { pct: 0, seen: 0, total: 0 };
    const s = stats(qs);
    return { pct: Math.round((s.strong / s.total) * 100), seen: s.seen, total: s.total, due: s.due };
  }

  /* ---- session building ---- */
  function buildSession(unitNumbers, mode, limit, shuffle) {
    let pool = CES.questions.filter(q => unitNumbers.indexOf(q.unit) !== -1);

    if (mode === 'due')       pool = pool.filter(q => isDue(q.id));
    else if (mode === 'new')  pool = pool.filter(q => isNew(q.id));
    else if (mode === 'weak') {
      pool = pool.slice().sort((a, b) => {
        const ra = progress[a.id], rb = progress[b.id];
        const sa = ra ? ra.last : -1;   // untried sorts first
        const sb = rb ? rb.last : -1;
        return sa - sb;
      });
    }

    if (shuffle && mode !== 'weak') {
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
    }
    if (limit > 0) pool = pool.slice(0, limit);
    return pool;
  }

  function countPool(unitNumbers, mode) {
    let pool = CES.questions.filter(q => unitNumbers.indexOf(q.unit) !== -1);
    if (mode === 'due')      pool = pool.filter(q => isDue(q.id));
    else if (mode === 'new') pool = pool.filter(q => isNew(q.id));
    return pool.length;
  }

  /* ---- selected units persist between visits ---- */
  function getUnits() {
    const saved = read(KEY_UNITS, null);
    return Array.isArray(saved) ? saved : CES.units.map(u => u.n);
  }
  function setUnits(list) { write(KEY_UNITS, list); }

  /* ---- import / export / reset ---- */
  function exportAll() {
    return JSON.stringify({
      version: 1,
      exported: new Date().toISOString(),
      progress, settings, units: getUnits()
    }, null, 2);
  }
  function importAll(json) {
    const data = JSON.parse(json);
    if (!data || typeof data !== 'object') throw new Error('Not a valid backup file');
    if (data.progress) { progress = data.progress; save(); }
    if (data.settings) { settings = Object.assign(settings, data.settings); saveSettings(); }
    if (data.units)    { setUnits(data.units); }
  }
  function reset() {
    progress = {};
    save();
  }

  return {
    get, record, ratingFromScore, isDue, isNew,
    stats, unitProgress, buildSession, countPool,
    getUnits, setUnits,
    exportAll, importAll, reset,
    settings, saveSettings,
    INTERVALS
  };
})();
