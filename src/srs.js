/* ---------------------------------------------------------------
   PTSrs — spaced repetition (SM-2, lightly adapted).

   Progress lives in localStorage, so it survives refreshes and works
   offline, but it's per-browser — it does not follow you to another
   device. Export/import below covers moving it.
----------------------------------------------------------------*/
window.PTSrs = (function () {

  const KEY = 'pt-verbal-recall.progress.v1';
  const DAY = 86400000;

  let store = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (err) {
      return {};   // private mode / corrupt data — start clean
    }
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); }
    catch (err) { /* quota or private mode — session still works */ }
  }

  function blank() {
    return { ease: 2.5, interval: 0, reps: 0, due: 0, lapses: 0, last: 0, avg: 0, seen: 0 };
  }

  function get(cardId) {
    return store[cardId] ? Object.assign(blank(), store[cardId]) : blank();
  }

  /**
   * Record an answer.
   * @param {string} cardId
   * @param {number} quality 0–5 (SM-2 scale)
   */
  function record(cardId, quality) {
    const s = get(cardId);
    const q = Math.max(0, Math.min(5, Number(quality) || 0));
    const now = Date.now();

    // Rolling average of normalised score, for "weakest first".
    s.seen += 1;
    s.avg = s.avg + ((q / 5) - s.avg) / s.seen;

    if (q < 3) {
      // Lapse: back to the start of the ladder, but keep the history.
      s.reps = 0;
      s.interval = 0;
      s.lapses += 1;
    } else {
      s.reps += 1;
      if (s.reps === 1) s.interval = 1;
      else if (s.reps === 2) s.interval = 3;
      else s.interval = Math.round(s.interval * s.ease);

      s.ease = s.ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
      if (s.ease < 1.3) s.ease = 1.3;
    }

    // A lapsed card comes back in the same session (due immediately).
    s.due = now + s.interval * DAY;
    s.last = now;

    store[cardId] = s;
    save();
    return s;
  }

  function isDue(cardId) {
    const s = store[cardId];
    if (!s) return true;            // never seen → always due
    return (s.due || 0) <= Date.now();
  }

  function dueCount(cards) {
    return cards.filter(function (c) { return isDue(c.id); }).length;
  }

  /** Sort a card list into study order. */
  function order(cards, strategy) {
    const list = cards.slice();

    if (strategy === 'sequential') return list;

    if (strategy === 'random') {
      for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = list[i]; list[i] = list[j]; list[j] = t;
      }
      return list;
    }

    if (strategy === 'weakest') {
      return list.sort(function (a, b) {
        const sa = get(a.id), sb = get(b.id);
        if (sa.seen === 0 && sb.seen === 0) return 0;
        if (sa.seen === 0) return -1;   // unseen counts as weak
        if (sb.seen === 0) return 1;
        return sa.avg - sb.avg;
      });
    }

    // "srs": due cards first, oldest-due leading, then unseen, then the rest.
    const now = Date.now();
    return list.sort(function (a, b) {
      const sa = get(a.id), sb = get(b.id);
      const aDue = sa.due <= now, bDue = sb.due <= now;
      if (aDue !== bDue) return aDue ? -1 : 1;
      if (sa.seen === 0 !== (sb.seen === 0)) return sa.seen === 0 ? -1 : 1;
      return sa.due - sb.due;
    });
  }

  function stats() {
    const ids = Object.keys(store);
    let due = 0, learned = 0;
    ids.forEach(function (id) {
      if (store[id].due <= Date.now()) due++;
      if (store[id].reps >= 3) learned++;
    });
    return { tracked: ids.length, due: due, learned: learned };
  }

  function reset() { store = {}; save(); }

  function exportJson() { return JSON.stringify(store); }

  function importJson(json) {
    try {
      const data = JSON.parse(json);
      if (data && typeof data === 'object') { store = data; save(); return true; }
    } catch (err) { /* fall through */ }
    return false;
  }

  return {
    get: get,
    record: record,
    isDue: isDue,
    dueCount: dueCount,
    order: order,
    stats: stats,
    reset: reset,
    exportJson: exportJson,
    importJson: importJson
  };
})();
