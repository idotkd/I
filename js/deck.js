/* Loading, indexing and parsing content.

   A card looks like this:

   {
     id:       "sh-hawkins",              // stable — SRS progress is keyed on it
     topic:    "Shoulder special tests",
     type:     "recall" | "mcq" | "teachback",
     prompt:   "Describe the Hawkins-Kennedy test…",
     answer:   "Shoulder flexed to 90°…",
     concepts: [{ label, any: [...], required }],
     choices:  ["…"],  correct: 0,        // mcq only
     source:   "Workbook p.42",
     note:     "Sensitive but not specific."
   }

   Only prompt and answer are required. Everything else has a sensible default,
   which is what makes the paste-in-a-text-file import path work. */

import { custom } from './store.js';

let cache = null;

export async function loadAll({ force = false } = {}) {
  if (cache && !force) return cache;

  let builtin = [];
  try {
    const manifest = await fetch('content/index.json').then((r) => {
      if (!r.ok) throw new Error(`content/index.json → ${r.status}`);
      return r.json();
    });

    const files = await Promise.all(
      manifest.decks.map(async (file) => {
        try {
          const res = await fetch(`content/${file}`);
          if (!res.ok) throw new Error(`${file} → ${res.status}`);
          return await res.json();
        } catch (err) {
          console.warn('Skipped deck', file, err);
          return null;
        }
      })
    );

    builtin = files
      .filter(Boolean)
      .flatMap((deck) =>
        (deck.cards || []).map((c) => normalizeCard(c, deck.topic, deck.id))
      );
  } catch (err) {
    console.warn('No built-in content loaded.', err);
  }

  const userCards = custom.all().map((c) => normalizeCard(c, c.topic, 'custom'));

  // User cards win on id collision — their edits should stick.
  const byId = new Map();
  for (const card of builtin) byId.set(card.id, card);
  for (const card of userCards) byId.set(card.id, card);

  cache = Array.from(byId.values());
  return cache;
}

export function invalidate() {
  cache = null;
}

let autoId = 0;

export function normalizeCard(card, fallbackTopic = 'General', deckId = '') {
  const topic = card.topic || fallbackTopic;
  const id = card.id || `${deckId || 'c'}-${slug(card.prompt || '')}-${(autoId += 1)}`;

  return {
    id,
    topic,
    type: card.type || (card.choices?.length ? 'mcq' : 'recall'),
    prompt: card.prompt || '',
    answer: card.answer || '',
    concepts: (card.concepts || []).map((c, i) =>
      typeof c === 'string'
        ? { id: `k${i}`, label: c, any: [c], required: true }
        : {
            id: c.id || `k${i}`,
            label: c.label || c.any?.[0] || '',
            any: c.any?.length ? c.any : [c.label],
            required: c.required !== false,
          }
    ),
    choices: card.choices || null,
    correct: typeof card.correct === 'number' ? card.correct : 0,
    source: card.source || '',
    note: card.note || '',
    custom: deckId === 'custom',
  };
}

function slug(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);
}

export function byTopic(cards) {
  const map = new Map();
  for (const card of cards) {
    if (!map.has(card.topic)) map.set(card.topic, []);
    map.get(card.topic).push(card);
  }
  return map;
}

export function topics(cards) {
  return Array.from(byTopic(cards).keys()).sort();
}

export function shuffle(list, rng = Math.random) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/* ==================== workbook text → cards ====================

   The format is deliberately something you can type on a phone between
   classes:

     # Topic: Shoulder special tests

     Q: Describe the Hawkins-Kennedy test.
     A: Shoulder flexed to 90 degrees, elbow at 90, internally rotate…
     * 90 degrees | ninety degrees
     * internal rotation
     ? supraspinatus
     source: Workbook p.42

   `*` marks a required concept, `?` an optional one, `|` separates
   acceptable wordings. Blank line ends a card. */

export function parseWorkbook(text) {
  const cards = [];
  const errors = [];

  let topic = 'Imported';
  let current = null;
  let field = null; // which multi-line field we're still appending to

  const flush = () => {
    if (!current) return;
    if (!current.prompt || !current.answer) {
      errors.push(`Card near "${(current.prompt || current.answer || '').slice(0, 48)}…" is missing a Q: or an A:`);
    } else {
      cards.push(normalizeCard(current, topic, 'custom'));
    }
    current = null;
    field = null;
  };

  const lines = String(text).replace(/\r\n?/g, '\n').split('\n');

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flush();
      continue;
    }

    const topicMatch = line.match(/^#+\s*(?:topic\s*:\s*)?(.+)$/i);
    if (topicMatch) {
      flush();
      topic = topicMatch[1].trim();
      continue;
    }

    const qMatch = line.match(/^(?:q|question)\s*[:.]\s*(.+)$/i);
    if (qMatch) {
      flush();
      current = { prompt: qMatch[1].trim(), answer: '', concepts: [], choices: null };
      field = 'prompt';
      continue;
    }

    const aMatch = line.match(/^(?:a|answer)\s*[:.]\s*(.+)$/i);
    if (aMatch) {
      if (!current) current = { prompt: '', answer: '', concepts: [], choices: null };
      current.answer = aMatch[1].trim();
      field = 'answer';
      continue;
    }

    if (!current) continue; // stray text before the first Q:

    const conceptMatch = line.match(/^([*?•-])\s+(.+)$/);
    if (conceptMatch) {
      const required = conceptMatch[1] !== '?';
      const variants = conceptMatch[2].split('|').map((s) => s.trim()).filter(Boolean);
      if (variants.length) {
        current.concepts.push({
          label: variants[0],
          any: variants,
          required,
        });
      }
      field = null;
      continue;
    }

    const sourceMatch = line.match(/^source\s*[:.]\s*(.+)$/i);
    if (sourceMatch) {
      current.source = sourceMatch[1].trim();
      field = null;
      continue;
    }

    const noteMatch = line.match(/^note\s*[:.]\s*(.+)$/i);
    if (noteMatch) {
      current.note = noteMatch[1].trim();
      field = null;
      continue;
    }

    if (/^teach\s*-?back$/i.test(line)) {
      current.type = 'teachback';
      field = null;
      continue;
    }

    // A bare continuation line extends whichever field we're inside.
    if (field === 'answer') current.answer += ` ${line}`;
    else if (field === 'prompt') current.prompt += ` ${line}`;
  }

  flush();
  return { cards, errors };
}

/* Accepts either the text format above or a raw JSON deck export. */
export function parseImport(text) {
  const trimmed = String(text).trim();
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const data = JSON.parse(trimmed);
      const raw = Array.isArray(data) ? data : data.cards || [];
      const topic = Array.isArray(data) ? 'Imported' : data.topic || 'Imported';
      return {
        cards: raw.map((c) => normalizeCard(c, topic, 'custom')),
        errors: [],
      };
    } catch (err) {
      return { cards: [], errors: [`That looks like JSON but wouldn't parse: ${err.message}`] };
    }
  }
  return parseWorkbook(trimmed);
}
