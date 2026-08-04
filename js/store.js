/* Progress + spaced repetition, persisted to localStorage.
   Nothing leaves the device. */
(function (global) {
  'use strict';

  const KEY = 'sayitback.v1';
  const DAY = 86400000;

  const DEFAULTS = {
    settings: {
      speakQuestion: true,
      autoMic: true,
      speakAnswer: false,
      autoAdvance: false,
      voiceURI: '',
      rate: 1,
      strictness: 'normal'
    },
    cards: {},          // id -> { ease, interval, due, reps, lapses, lastPct, seen }
    notes: {},          // id -> textbook answer typed by the user
    history: [],        // { t, id, pct, rating }
    sessions: 0,
    lastStudied: null,
    streak: 0
  };

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return structuredClone(DEFAULTS);
      const parsed = JSON.parse(raw);
      return Object.assign(structuredClone(DEFAULTS), parsed, {
        settings: Object.assign({}, DEFAULTS.settings, parsed.settings || {})
      });
    } catch (e) {
      console.warn('Could not read saved progress; starting fresh.', e);
      return structuredClone(DEFAULTS);
    }
  }

  let saveTimer = null;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try {
        localStorage.setItem(KEY, JSON.stringify(state));
      } catch (e) {
        console.warn('Could not save progress (storage may be full or blocked).', e);
      }
    }, 120);
  }

  function settings() { return state.settings; }
  function setSetting(k, v) { state.settings[k] = v; save(); }

  function card(id) {
    return state.cards[id] || { ease: 2.4, interval: 0, due: 0, reps: 0, lapses: 0, lastPct: null, seen: 0 };
  }
  function note(id) { return state.notes[id] || ''; }
  function setNote(id, text) {
    if (text && text.trim()) state.notes[id] = text.trim();
    else delete state.notes[id];
    save();
  }

  /* SM-2, loosened a little: this is exam prep on a deadline, not a decade of
     vocabulary, so intervals are capped so nothing disappears for months. */
  function review(id, rating, pct) {
    const c = card(id);
    const now = Date.now();

    if (rating <= 1) {
      c.lapses += 1;
      c.reps = 0;
      c.interval = 0;                 // same session
      c.ease = Math.max(1.4, c.ease - 0.25);
    } else if (rating === 2) {
      c.reps += 1;
      c.interval = c.interval ? Math.max(1, Math.round(c.interval * 1.25)) : 1;
      c.ease = Math.max(1.4, c.ease - 0.12);
    } else {
      c.reps += 1;
      if (c.reps === 1) c.interval = rating === 4 ? 3 : 1;
      else if (c.reps === 2) c.interval = rating === 4 ? 7 : 4;
      else c.interval = Math.round(c.interval * c.ease * (rating === 4 ? 1.25 : 1));
      if (rating === 4) c.ease = Math.min(3.0, c.ease + 0.1);
    }

    c.interval = Math.min(c.interval, 45);
    c.due = now + c.interval * DAY;
    c.seen += 1;
    if (typeof pct === 'number') c.lastPct = pct;
    state.cards[id] = c;

    state.history.push({ t: now, id, pct: typeof pct === 'number' ? pct : null, rating });
    if (state.history.length > 4000) state.history = state.history.slice(-3000);

    touchStreak();
    save();
    return c;
  }

  function touchStreak() {
    const today = new Date().toDateString();
    const last = state.lastStudied;
    if (last === today) return;
    const yesterday = new Date(Date.now() - DAY).toDateString();
    state.streak = last === yesterday ? state.streak + 1 : 1;
    state.lastStudied = today;
  }

  function isDue(id) {
    const c = state.cards[id];
    if (!c || !c.seen) return false;
    return c.due <= Date.now();
  }
  function isNew(id) { return !state.cards[id] || !state.cards[id].seen; }

  function dueCount(ids) { return ids.filter(isDue).length; }

  /* Lower = pick me first. */
  function weakness(id) {
    const c = state.cards[id];
    if (!c || !c.seen) return 0.45;                    // unseen sits mid-pack
    const acc = c.lastPct === null ? 50 : c.lastPct;
    const overdue = Math.max(0, Date.now() - c.due) / DAY;
    return (acc / 100) * 0.8 + Math.max(0, 1 - overdue / 14) * 0.2 - c.lapses * 0.05;
  }

  function unitStats(unitId, allQuestions) {
    const qs = allQuestions.filter((q) => q.unit === unitId);
    let seen = 0, sum = 0, strong = 0;
    qs.forEach((q) => {
      const c = state.cards[q.id];
      if (c && c.seen) {
        seen += 1;
        const p = c.lastPct === null ? 0 : c.lastPct;
        sum += p;
        if (p >= 70 && c.reps >= 2) strong += 1;
      }
    });
    return {
      total: qs.length,
      seen,
      strong,
      avg: seen ? Math.round(sum / seen) : 0,
      mastery: qs.length ? Math.round((strong / qs.length) * 100) : 0
    };
  }

  function overall(allQuestions) {
    const ids = allQuestions.map((q) => q.id);
    const seen = ids.filter((id) => !isNew(id)).length;
    const due = dueCount(ids);
    const answered = state.history.length;
    const scored = state.history.filter((h) => typeof h.pct === 'number');
    const avg = scored.length
      ? Math.round(scored.reduce((a, h) => a + h.pct, 0) / scored.length)
      : 0;
    const recent = scored.slice(-30);
    const recentAvg = recent.length
      ? Math.round(recent.reduce((a, h) => a + h.pct, 0) / recent.length)
      : 0;
    return { total: ids.length, seen, due, answered, avg, recentAvg, streak: state.streak, sessions: state.sessions };
  }

  function bumpSessions() { state.sessions += 1; save(); }

  function exportJSON() { return JSON.stringify(state, null, 2); }
  function importJSON(text) {
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object' || !('cards' in parsed)) {
      throw new Error('That file does not look like a Say It Back export.');
    }
    state = Object.assign(structuredClone(DEFAULTS), parsed, {
      settings: Object.assign({}, DEFAULTS.settings, parsed.settings || {})
    });
    save();
  }
  function reset() {
    state = structuredClone(DEFAULTS);
    try { localStorage.removeItem(KEY); } catch (e) { /* nothing to do */ }
  }

  global.Store = {
    settings, setSetting, card, note, setNote, review,
    isDue, isNew, dueCount, weakness, unitStats, overall,
    bumpSessions, exportJSON, importJSON, reset
  };
})(window);
