/* ============================================================
   SRS — SM-2 style spaced repetition, persisted to localStorage
   ============================================================ */

window.SRS = (function () {

  const KEY = 'pt-study-progress-v1';
  const DAY = 24 * 60 * 60 * 1000;

  let store = load();

  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || { cards: {}, history: [] };
    } catch (_) {
      return { cards: {}, history: [] };
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(store));
    } catch (_) {
      /* private browsing / quota — progress just won't persist */
    }
  }

  function card(id) {
    if (!store.cards[id]) {
      store.cards[id] = {
        ease: 2.5,
        interval: 0,
        reps: 0,
        lapses: 0,
        due: 0,          // 0 = never studied, always due
        lastScore: null,
        seen: 0,
      };
    }
    return store.cards[id];
  }

  /* SM-2. quality 0–5; below 3 resets the card. */
  function review(id, quality) {
    const c = card(id);
    const now = Date.now();

    c.seen += 1;
    c.lastScore = quality;

    if (quality < 3) {
      c.reps = 0;
      c.interval = 0;
      c.lapses += 1;
      c.due = now + 60 * 1000;        // back within the same session
    } else {
      c.reps += 1;
      if (c.reps === 1)      c.interval = 1;
      else if (c.reps === 2) c.interval = 6;
      else                   c.interval = Math.round(c.interval * c.ease);

      c.ease = Math.max(
        1.3,
        c.ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
      );
      c.due = now + c.interval * DAY;
    }

    store.history.push({ id, quality, at: now });
    if (store.history.length > 2000) store.history = store.history.slice(-2000);

    save();
    return c;
  }

  function isDue(id) {
    const c = store.cards[id];
    return !c || c.due <= Date.now();
  }

  /**
   * Build a study queue.
   * Due cards first (most overdue leading), then unseen, then the rest.
   */
  function queue(items, { dueOnly = false, limit = null } = {}) {
    const now = Date.now();

    const due    = [];
    const unseen = [];
    const future = [];

    for (const it of items) {
      const c = store.cards[it.id];
      if (!c || c.seen === 0) unseen.push(it);
      else if (c.due <= now)  due.push(it);
      else                    future.push(it);
    }

    due.sort((a, b) => (store.cards[a.id].due) - (store.cards[b.id].due));
    shuffle(unseen);

    let out = dueOnly ? [...due, ...unseen] : [...due, ...unseen, ...shuffle(future)];
    if (limit) out = out.slice(0, limit);
    return out;
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function stats(items) {
    const now = Date.now();
    let seen = 0, due = 0, strong = 0, weak = 0;

    for (const it of items) {
      const c = store.cards[it.id];
      if (!c || !c.seen) continue;
      seen++;
      if (c.due <= now) due++;
      if (c.reps >= 3 && c.ease >= 2.3) strong++;
      if (c.lapses >= 2 || (c.lastScore != null && c.lastScore < 3)) weak++;
    }

    return { total: items.length, seen, due: due + (items.length - seen), strong, weak };
  }

  /* Items you keep getting wrong — the drill-this-now list. */
  function weakest(items, n = 10) {
    return items
      .map(it => ({ it, c: store.cards[it.id] }))
      .filter(x => x.c && x.c.seen > 0)
      .sort((a, b) =>
        (b.c.lapses - a.c.lapses) ||
        (a.c.ease - b.c.ease) ||
        ((a.c.lastScore ?? 5) - (b.c.lastScore ?? 5))
      )
      .slice(0, n)
      .map(x => x.it);
  }

  function reset() {
    store = { cards: {}, history: [] };
    save();
  }

  function streak() {
    if (!store.history.length) return 0;
    const days = new Set(
      store.history.map(h => new Date(h.at).toDateString())
    );
    let n = 0;
    const cur = new Date();
    // Today only counts if studied; otherwise start counting from yesterday.
    if (!days.has(cur.toDateString())) cur.setDate(cur.getDate() - 1);
    while (days.has(cur.toDateString())) {
      n++;
      cur.setDate(cur.getDate() - 1);
    }
    return n;
  }

  return { card, review, isDue, queue, stats, weakest, reset, streak };
})();
