/* store.js — settings, per-card progress, and user-made decks, in localStorage. */
(function (global) {
  'use strict';

  const K_PROGRESS = 'reciterx:progress:v1';
  const K_SETTINGS = 'reciterx:settings:v1';
  const K_DECKS    = 'reciterx:userdecks:v1';

  const DEFAULTS = {
    tts: true,
    ttsFeedback: true,
    voiceURI: '',
    rate: 1,
    autoMic: true,
    silence: 2.5,        // seconds of quiet before we stop listening
    autoNext: true,
    advance: 2,          // seconds to sit on the feedback before moving on
    pass: 70,            // percent of key points needed to count as correct
    length: 20,          // cards per session, 0 = whole deck
    mode: 'recite'
  };

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.warn('store: could not read', key, e);
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn('store: could not write', key, e);
      return false;
    }
  }

  let settings = Object.assign({}, DEFAULTS, read(K_SETTINGS, {}));
  let progress = read(K_PROGRESS, {});
  let userDecks = read(K_DECKS, []);

  const Store = {
    /* ── settings ── */
    get settings() { return settings; },
    set(key, value) {
      settings[key] = value;
      write(K_SETTINGS, settings);
    },

    /* ── per-card progress ──
       Record shape: {ef, interval, due, reps, lapses, seen, correct, last, history[]} */
    card(id) {
      return progress[id] || null;
    },
    saveCard(id, record) {
      progress[id] = record;
      write(K_PROGRESS, progress);
    },
    allProgress() { return progress; },

    /* ── user-authored decks ── */
    userDecks() { return userDecks; },
    addUserDeck(deck) {
      userDecks = userDecks.filter(d => d.id !== deck.id).concat([deck]);
      write(K_DECKS, userDecks);
    },
    removeUserDeck(id) {
      userDecks = userDecks.filter(d => d.id !== id);
      write(K_DECKS, userDecks);
    },

    /* ── bulk ── */
    export() {
      return JSON.stringify({ version: 1, settings, progress, userDecks }, null, 2);
    },
    import(json) {
      const data = JSON.parse(json);
      if (data.settings) { settings = Object.assign({}, DEFAULTS, data.settings); write(K_SETTINGS, settings); }
      if (data.progress) { progress = data.progress; write(K_PROGRESS, progress); }
      if (data.userDecks) { userDecks = data.userDecks; write(K_DECKS, userDecks); }
    },
    resetProgress() {
      progress = {};
      write(K_PROGRESS, progress);
    }
  };

  global.Store = Store;
})(window);
