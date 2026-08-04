// localStorage-backed persistence: settings, per-card scheduling state,
// session history, and user-imported decks. No server, no account.

const KEY = 'pt-study-v1';

const DEFAULTS = {
  settings: {
    voiceURI: null,
    rate: 1,
    handsFree: true,
    autoAdvance: true,
    readAnswerAloud: true,
    sessionLength: 15,
  },
  cards: {},      // cardId -> { ease, interval, due, reps, lapses, lastScore }
  history: [],    // { at, deckId, cards, avgScore }
  customDecks: {},// deckId -> deck object
};

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULTS);
    const parsed = JSON.parse(raw);
    return {
      settings: { ...DEFAULTS.settings, ...(parsed.settings || {}) },
      cards: parsed.cards || {},
      history: parsed.history || [],
      customDecks: parsed.customDecks || {},
    };
  } catch (_) {
    return structuredClone(DEFAULTS);
  }
}

let state = read();

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Could not save progress:', err);
  }
}

export function getSettings() {
  return { ...state.settings };
}

export function updateSettings(patch) {
  state.settings = { ...state.settings, ...patch };
  persist();
  return getSettings();
}

export function getCardState(cardId) {
  return state.cards[cardId] || null;
}

export function setCardState(cardId, cardState) {
  state.cards[cardId] = cardState;
  persist();
}

export function allCardStates() {
  return { ...state.cards };
}

export function recordSession(entry) {
  state.history.unshift({ ...entry, at: new Date().toISOString() });
  state.history = state.history.slice(0, 200);
  persist();
}

export function getHistory() {
  return [...state.history];
}

export function getCustomDecks() {
  return Object.values(state.customDecks);
}

export function saveCustomDeck(deck) {
  state.customDecks[deck.id] = deck;
  persist();
}

export function deleteCustomDeck(deckId) {
  delete state.customDecks[deckId];
  persist();
}

export function exportAll() {
  return JSON.stringify(state, null, 2);
}

export function importAll(json) {
  const parsed = JSON.parse(json);
  state = {
    settings: { ...DEFAULTS.settings, ...(parsed.settings || {}) },
    cards: parsed.cards || {},
    history: parsed.history || [],
    customDecks: parsed.customDecks || {},
  };
  persist();
}

export function resetProgress() {
  state.cards = {};
  state.history = [];
  persist();
}
