/* Persistence. Everything lives in localStorage — no account, no server. */

const KEY_PROGRESS = 'ptstudy.progress.v1';
const KEY_SETTINGS = 'ptstudy.settings.v1';
const KEY_CUSTOM   = 'ptstudy.custom.v1';
const KEY_STATS    = 'ptstudy.stats.v1';

const DEFAULT_SETTINGS = {
  theme: 'auto',
  voiceURI: '',
  rate: 1.0,
  speakPrompts: true,
  autoMic: true,
  voiceNav: true,
  speakAnswer: true,
  strict: false,
  listenGap: 6,
  listenRate: 1.0,
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    // Quota or private-mode failure. The session still works, it just won't persist.
    return false;
  }
}

/* ---------- settings ---------- */

export const settings = {
  all() {
    return { ...DEFAULT_SETTINGS, ...read(KEY_SETTINGS, {}) };
  },
  get(name) {
    return this.all()[name];
  },
  set(name, value) {
    const next = this.all();
    next[name] = value;
    write(KEY_SETTINGS, next);
    return value;
  },
};

/* ---------- card progress (SRS state) ---------- */

export const progress = {
  all() {
    return read(KEY_PROGRESS, {});
  },
  get(cardId) {
    return this.all()[cardId] || null;
  },
  set(cardId, state) {
    const all = this.all();
    all[cardId] = state;
    write(KEY_PROGRESS, all);
  },
  bulkSet(entries) {
    const all = this.all();
    for (const [id, state] of Object.entries(entries)) all[id] = state;
    write(KEY_PROGRESS, all);
  },
  reset() {
    localStorage.removeItem(KEY_PROGRESS);
    localStorage.removeItem(KEY_STATS);
  },
};

/* ---------- session history, for the streak and daily counts ---------- */

export const stats = {
  all() {
    return read(KEY_STATS, { days: {}, totalAnswered: 0 });
  },
  recordAnswer(correct) {
    const s = this.all();
    const day = todayKey();
    s.days[day] = s.days[day] || { answered: 0, correct: 0 };
    s.days[day].answered += 1;
    if (correct) s.days[day].correct += 1;
    s.totalAnswered += 1;
    write(KEY_STATS, s);
  },
  today() {
    return this.all().days[todayKey()] || { answered: 0, correct: 0 };
  },
  /* Consecutive days ending today (or yesterday, so an unstarted day doesn't
     look like a broken streak until it's actually missed). */
  streak() {
    const days = this.all().days;
    let count = 0;
    const cursor = new Date();
    if (!days[dayKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
    while (days[dayKey(cursor)]) {
      count += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    return count;
  },
};

function dayKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function todayKey() {
  return dayKey(new Date());
}

/* ---------- user-added cards ---------- */

export const custom = {
  all() {
    return read(KEY_CUSTOM, []);
  },
  add(cards) {
    const existing = this.all();
    const merged = existing.concat(cards);
    write(KEY_CUSTOM, merged);
    return merged.length;
  },
  removeTopic(topic) {
    const kept = this.all().filter((c) => c.topic !== topic);
    write(KEY_CUSTOM, kept);
    return kept;
  },
  clear() {
    localStorage.removeItem(KEY_CUSTOM);
  },
};

/* ---------- export / import the whole lot ---------- */

export function exportAll() {
  return JSON.stringify(
    {
      version: 1,
      exportedAt: new Date().toISOString(),
      progress: progress.all(),
      settings: settings.all(),
      custom: custom.all(),
      stats: stats.all(),
    },
    null,
    2
  );
}

export function importAll(json) {
  const data = typeof json === 'string' ? JSON.parse(json) : json;
  if (!data || typeof data !== 'object') throw new Error('That file is not a progress export.');
  if (data.progress) write(KEY_PROGRESS, data.progress);
  if (data.settings) write(KEY_SETTINGS, data.settings);
  if (data.custom) write(KEY_CUSTOM, data.custom);
  if (data.stats) write(KEY_STATS, data.stats);
}
