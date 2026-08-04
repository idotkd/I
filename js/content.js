// Loads bundled decks from /content and merges in decks the user imported.

import { getCustomDecks, saveCustomDeck } from './store.js';
import { deriveKeyPoints } from './scoring.js';

let cache = null;

async function fetchJSON(path) {
  const res = await fetch(path, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  return res.json();
}

export async function loadDecks({ force = false } = {}) {
  if (cache && !force) return cache;

  let bundled = [];
  try {
    const manifest = await fetchJSON('content/index.json');
    const results = await Promise.all(
      manifest.decks.map((file) =>
        fetchJSON(`content/${file}`).catch((err) => {
          console.warn('Skipping deck', file, err);
          return null;
        }),
      ),
    );
    bundled = results.filter(Boolean);
  } catch (err) {
    console.warn('No bundled content loaded:', err);
  }

  const custom = getCustomDecks().map((d) => ({ ...d, custom: true }));
  cache = [...bundled, ...custom].map(normalizeDeck);
  return cache;
}

export function invalidate() {
  cache = null;
}

function normalizeDeck(deck) {
  const cards = (deck.cards || []).map((card, i) => {
    const id = card.id || `${deck.id}-${i}`;
    const type = card.type || (card.choices ? 'mc' : 'recall');
    const keyPoints =
      card.keyPoints && card.keyPoints.length
        ? card.keyPoints
        : type === 'recall'
          ? deriveKeyPoints(card.answer)
          : [];
    return { ...card, id, type, keyPoints, deckId: deck.id, deckTitle: deck.title };
  });
  return { ...deck, cards };
}

export function allCards(decks) {
  return decks.flatMap((d) => d.cards);
}

export function findDeck(decks, id) {
  return decks.find((d) => d.id === id) || null;
}

/**
 * Parse the plain-text import format into a deck.
 *
 *   # Deck title
 *   ## Topic: Musculoskeletal
 *
 *   Q: What does the Hawkins-Kennedy test assess?
 *   A: Subacromial impingement.
 *   * shoulder flexed 90 | ninety degrees
 *   * internal rotation
 *
 * `*` lines are key points; alternatives are separated by `|`. When a card has
 * no `*` lines the key points are derived from the answer text.
 *
 * Multiple-choice cards use:
 *   Q: ...
 *   - option one
 *   - *option two   (the asterisk marks the correct choice)
 *   A: explanation
 */
export function parseImport(text, fallbackTitle = 'Imported deck') {
  const lines = String(text || '').split(/\r?\n/);
  let title = fallbackTitle;
  let topic = 'Imported';
  const cards = [];
  let current = null;

  const flush = () => {
    if (!current) return;
    if (current.choices && current.choices.length) {
      current.type = 'mc';
      current.correct = current.correct >= 0 ? current.correct : 0;
      current.explanation = current.answer || '';
      delete current.answer;
    } else {
      current.type = 'recall';
    }
    if (current.prompt && (current.answer || current.choices)) cards.push(current);
    current = null;
  };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) return;

    let m;
    if ((m = line.match(/^#\s*(.+)$/)) && !line.startsWith('##')) {
      title = m[1].trim();
      return;
    }
    if ((m = line.match(/^##\s*topic:\s*(.+)$/i))) {
      topic = m[1].trim();
      return;
    }
    if ((m = line.match(/^q(?:uestion)?\s*[:.)-]\s*(.+)$/i))) {
      flush();
      current = { prompt: m[1].trim(), answer: '', keyPoints: [], choices: null, correct: -1 };
      return;
    }
    if ((m = line.match(/^a(?:nswer)?\s*[:.)-]\s*(.+)$/i))) {
      if (current) current.answer = m[1].trim();
      return;
    }
    if ((m = line.match(/^-\s*(.+)$/))) {
      if (!current) return;
      current.choices = current.choices || [];
      let choice = m[1].trim();
      if (choice.startsWith('*')) {
        current.correct = current.choices.length;
        choice = choice.slice(1).trim();
      }
      current.choices.push(choice);
      return;
    }
    if ((m = line.match(/^\*\s*(.+)$/))) {
      if (!current) return;
      const parts = m[1].split('|').map((p) => p.trim()).filter(Boolean);
      current.keyPoints.push({ label: parts[0], terms: parts });
      return;
    }
    // A bare continuation line extends the answer.
    if (current && current.answer) current.answer += ` ${line}`;
  });
  flush();

  const id = `custom-${slug(title)}-${cards.length}`;
  return {
    id,
    title,
    topic,
    custom: true,
    cards: cards.map((c, i) => ({ ...c, id: `${id}-${i}` })),
  };
}

function slug(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 40) || 'deck';
}

export function importDeck(deck) {
  saveCustomDeck(deck);
  invalidate();
}
