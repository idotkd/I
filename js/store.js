// Persistence. Everything lives in localStorage — no account, no server, and
// nothing leaves the device. Export/import exists so a browser wipe or a new
// phone doesn't cost you a semester of cards.

import { freshState } from './srs.js';
import { toast } from './ui.js';

const KEY = 'ptstudy.v1';

const DEFAULTS = {
  version: 1,
  decks: [],          // { id, name, created }
  cards: [],          // parser.makeCard() shape, plus deckId
  states: {},         // cardId -> SRS state
  sessions: [],       // { at, mode, deckId, answered, avgScore }
  settings: {
    voiceURI: null,
    rate: 1,
    pitch: 1,
    autoSpeak: true,
    silenceMs: 2500,
    sessionLength: 20,
    showTranscript: true,
  },
};

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULTS);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULTS),
      ...parsed,
      settings: { ...DEFAULTS.settings, ...(parsed.settings || {}) },
    };
  } catch (err) {
    console.warn('Could not read saved data, starting fresh.', err);
    return structuredClone(DEFAULTS);
  }
}

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Save failed — storage may be full.', err);
    toast('Could not save — storage may be full. Export a backup and remove an old deck.', { error: true });
  }
}

export function getSettings() {
  return state.settings;
}

export function updateSettings(patch) {
  state.settings = { ...state.settings, ...patch };
  persist();
}

// --- Decks ----------------------------------------------------------------

export function getDecks() {
  return state.decks;
}

export function getDeck(deckId) {
  return state.decks.find((d) => d.id === deckId) || null;
}

export function createDeck(name) {
  const deck = {
    id: `d${Date.now().toString(36)}${Math.floor(Math.random() * 1e4).toString(36)}`,
    name: name.trim() || 'Untitled deck',
    created: Date.now(),
  };
  state.decks.push(deck);
  persist();
  return deck;
}

export function renameDeck(deckId, name) {
  const deck = getDeck(deckId);
  if (deck) { deck.name = name.trim() || deck.name; persist(); }
}

export function deleteDeck(deckId) {
  state.decks = state.decks.filter((d) => d.id !== deckId);
  const removed = state.cards.filter((c) => c.deckId === deckId);
  for (const card of removed) delete state.states[card.id];
  state.cards = state.cards.filter((c) => c.deckId !== deckId);
  persist();
}

// --- Cards ----------------------------------------------------------------

export function getCards(deckId) {
  return deckId ? state.cards.filter((c) => c.deckId === deckId) : state.cards;
}

export function getCard(cardId) {
  return state.cards.find((c) => c.id === cardId) || null;
}

/** Cards in a deck that can drive a given study mode. */
export function getCardsForMode(deckId, mode) {
  return getCards(deckId).filter((c) => (c.modes || []).includes(mode));
}

export function addCards(deckId, cards) {
  const stamped = cards.map((c) => ({ ...c, deckId }));
  state.cards.push(...stamped);
  for (const card of stamped) {
    if (!state.states[card.id]) state.states[card.id] = freshState();
  }
  persist();
  return stamped;
}

export function updateCard(cardId, patch) {
  const card = getCard(cardId);
  if (!card) return null;
  Object.assign(card, patch);
  persist();
  return card;
}

export function deleteCard(cardId) {
  state.cards = state.cards.filter((c) => c.id !== cardId);
  delete state.states[cardId];
  persist();
}

// --- Review state ---------------------------------------------------------

export function getStates() {
  return state.states;
}

export function getCardState(cardId) {
  return state.states[cardId] || freshState();
}

export function setCardState(cardId, next) {
  state.states[cardId] = next;
  persist();
}

export function resetProgress(deckId) {
  for (const card of getCards(deckId)) state.states[card.id] = freshState();
  persist();
}

// --- Sessions -------------------------------------------------------------

export function recordSession(entry) {
  state.sessions.push({ at: Date.now(), ...entry });
  state.sessions = state.sessions.slice(-200);
  persist();
}

export function getSessions() {
  return state.sessions;
}

/** Cards answered poorly most recently — the "what am I bad at" list. */
export function weakCards(deckId, limit = 10) {
  return getCards(deckId)
    .map((card) => ({ card, state: getCardState(card.id) }))
    .filter(({ state: s }) => s.history.length)
    .map(({ card, state: s }) => {
      const recent = s.history.slice(-5);
      const avg = recent.reduce((sum, h) => sum + h.quality, 0) / recent.length;
      return { card, avg, lapses: s.lapses };
    })
    .filter((x) => x.avg < 3.5)
    .sort((a, b) => a.avg - b.avg || b.lapses - a.lapses)
    .slice(0, limit);
}

// --- Backup ---------------------------------------------------------------

/** Export a single deck, so chapters can be shared without the whole library. */
export function exportDeck(deckId) {
  const deck = getDeck(deckId);
  const cards = getCards(deckId);
  const states = Object.fromEntries(
    cards.filter((c) => state.states[c.id]).map((c) => [c.id, state.states[c.id]]),
  );
  return JSON.stringify({
    version: state.version,
    decks: deck ? [deck] : [],
    cards,
    states,
    sessions: [],
    exportedAt: new Date().toISOString(),
  }, null, 2);
}

export function exportData() {
  return JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2);
}

/**
 * Merge an exported file back in. Decks and cards are matched by id, so
 * re-importing your own backup restores progress instead of duplicating it.
 */
export function importData(json, { replace = false } = {}) {
  const incoming = JSON.parse(json);
  if (!incoming || !Array.isArray(incoming.cards)) {
    throw new Error('That file does not look like a study export.');
  }

  if (replace) {
    state = {
      ...structuredClone(DEFAULTS),
      ...incoming,
      settings: { ...DEFAULTS.settings, ...(incoming.settings || {}) },
    };
    persist();
    return { decks: incoming.decks?.length || 0, cards: incoming.cards.length };
  }

  const deckIds = new Set(state.decks.map((d) => d.id));
  let newDecks = 0;
  for (const deck of incoming.decks || []) {
    if (!deckIds.has(deck.id)) { state.decks.push(deck); newDecks += 1; }
  }

  const cardIds = new Set(state.cards.map((c) => c.id));
  let newCards = 0;
  for (const card of incoming.cards) {
    if (cardIds.has(card.id)) continue;
    state.cards.push(card);
    newCards += 1;
  }

  for (const [cardId, incomingState] of Object.entries(incoming.states || {})) {
    const existing = state.states[cardId];
    // Keep whichever record has seen more reviews.
    if (!existing || (incomingState.history?.length || 0) > (existing.history?.length || 0)) {
      state.states[cardId] = incomingState;
    }
  }

  persist();
  return { decks: newDecks, cards: newCards };
}

export function clearAll() {
  state = structuredClone(DEFAULTS);
  persist();
}
