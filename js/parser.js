// Turn pasted workbook text into study cards.
//
// Workbook chapters get pasted in whatever shape they were written, so the
// parser tries several layouts in order of confidence and stops at the first
// that clearly fits. Whatever it produces goes to a review screen before it is
// saved, so a wrong guess costs an edit, not a bad card.

import { splitKeyPoints, contentTokens } from './text.js';

let idCounter = 0;
function makeId() {
  idCounter += 1;
  return `c${Date.now().toString(36)}${idCounter.toString(36)}`;
}

/** Which study modes a card type can drive. */
export const MODES_FOR_TYPE = {
  qa: ['quiz', 'flashcards', 'teachback'],
  def: ['quiz', 'flashcards', 'recite'],
  concept: ['teachback', 'quiz', 'flashcards'],
  list: ['recite', 'quiz', 'flashcards'],
  cloze: ['recite', 'flashcards', 'quiz'],
};

export function makeCard({ type, prompt, answer, points = [], source = '', tags = [] }) {
  return {
    id: makeId(),
    type,
    prompt: prompt.trim(),
    answer: String(answer ?? '').trim(),
    points: points.map((p) => p.trim()).filter(Boolean),
    modes: MODES_FOR_TYPE[type] || ['quiz'],
    tags,
    source,
    created: Date.now(),
  };
}

const BULLET = /^([-*•‣–]|\d+[.)])\s+/;
const HEADING = /^(#{1,6}\s+|[A-Z0-9][^a-z\n]{2,}$)/;

// Lowercase in a title without meaning the line isn't a title.
const TITLE_FUNCTION_WORDS = /^(of|the|and|or|a|an|in|on|for|to|with|vs|per|by)$/i;

function isHeading(line) {
  if (/^#{1,6}\s+/.test(line)) return true;
  if (BULLET.test(line)) return false;
  // Title Case or ALL CAPS, no terminal punctuation, short enough to be a
  // header rather than a sentence.
  if (line.length > 70) return false;
  if (/[.;!?]$/.test(line)) return false;
  const words = line.replace(/[:：]\s*$/, '').split(/\s+/).filter(Boolean);
  if (!words.length || words.length > 10) return false;
  // Function words are neutral: they neither confirm nor deny a heading.
  const graded = words.filter((w) => !TITLE_FUNCTION_WORDS.test(w));
  if (!graded.length) return false;
  const capitalized = graded.filter((w) => /^[A-Z0-9]/.test(w)).length;
  return capitalized / graded.length >= 0.7;
}

function stripHeading(line) {
  return line.replace(/^#{1,6}\s+/, '').replace(/[:：]\s*$/, '').trim();
}

// ---------------------------------------------------------------------------
// Layout detectors
// ---------------------------------------------------------------------------

/** `Q: ...` / `A: ...` pairs, the most explicit format. */
function parseQA(lines) {
  const cards = [];
  let question = null;
  let answerLines = [];

  const flush = () => {
    if (question && answerLines.length) {
      const answer = answerLines.join('\n').trim();
      cards.push(makeCard({
        type: 'qa', prompt: question, answer, points: splitKeyPoints(answer),
      }));
    }
    question = null;
    answerLines = [];
  };

  for (const line of lines) {
    const q = line.match(/^(?:Q|Question)\s*[:.)-]\s*(.+)$/i);
    const a = line.match(/^(?:A|Ans|Answer)\s*[:.)-]\s*(.+)$/i);
    if (q) { flush(); question = q[1].trim(); }
    else if (a && question) { answerLines.push(a[1].trim()); }
    else if (question && answerLines.length && line) { answerLines.push(line); }
    else if (question && !answerLines.length && line && !isHeading(line)) {
      answerLines.push(line);
    }
  }
  flush();
  return cards;
}

/** `Term — definition` on a single line. */
function parseDefinitions(lines) {
  const cards = [];
  for (const line of lines) {
    if (BULLET.test(line)) continue;
    const m = line.match(/^\s*\**([A-Za-z][^:—–\n]{1,60}?)\**\s*[:—–]\s+(.{8,})$/);
    if (!m) continue;
    const [, term, definition] = m;
    // Sentences that merely contain a colon are not definitions.
    if (term.split(/\s+/).length > 7) continue;
    if (/^(note|example|tip|remember|caution|warning|see)$/i.test(term.trim())) continue;
    cards.push(makeCard({
      type: 'def',
      prompt: term.trim(),
      answer: definition.trim(),
      points: splitKeyPoints(definition),
    }));
  }
  return cards;
}

/** A heading followed by a bulleted list becomes a recall-the-list card. */
function parseHeadedLists(lines) {
  const cards = [];
  let heading = null;
  let items = [];
  let prose = [];

  const flush = () => {
    if (heading && items.length >= 2) {
      const numbered = items.length >= 3;
      cards.push(makeCard({
        type: 'list',
        prompt: numbered
          ? `Name the ${items.length} ${heading.replace(/^the\s+/i, '')}`
          : `What are the ${heading.replace(/^the\s+/i, '')}?`,
        answer: items.map((it, i) => `${i + 1}. ${it}`).join('\n'),
        points: items,
      }));
    } else if (heading && prose.length) {
      const body = prose.join(' ').trim();
      if (body.length >= 40) {
        cards.push(makeCard({
          type: 'concept',
          prompt: heading,
          answer: body,
          points: splitKeyPoints(body),
        }));
      }
    }
    heading = null;
    items = [];
    prose = [];
  };

  for (const line of lines) {
    if (isHeading(line)) { flush(); heading = stripHeading(line); continue; }
    if (!heading) continue;
    if (BULLET.test(line)) items.push(line.replace(BULLET, '').trim());
    else prose.push(line);
  }
  flush();
  return cards;
}

/**
 * Last resort: build fill-in-the-blank cards from prose by blanking the most
 * distinctive term in each sentence. Only sentences with a clear content word
 * qualify, so filler prose is skipped rather than turned into a bad card.
 */
function parseCloze(lines) {
  const cards = [];
  const prose = lines.filter((l) => !BULLET.test(l) && !isHeading(l)).join(' ');
  for (const sentence of splitKeyPoints(prose)) {
    if (sentence.split(/\s+/).length < 7) continue;

    // Prefer a bolded term; the workbook author already marked what matters.
    const bold = sentence.match(/\*\*(.+?)\*\*/);
    let target = bold ? bold[1] : null;

    if (!target) {
      const candidates = sentence
        .replace(/[*_]/g, '')
        .split(/\s+/)
        .filter((w) => /^[A-Za-z][A-Za-z-]{5,}$/.test(w))
        .filter((w) => contentTokens(w).length > 0);
      if (!candidates.length) continue;
      target = candidates.sort((a, b) => b.length - a.length)[0];
    }

    const clean = sentence.replace(/\*\*/g, '');
    const blanked = clean.replace(
      new RegExp(`\\b${target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`),
      '_____',
    );
    if (blanked === clean) continue;

    cards.push(makeCard({
      type: 'cloze', prompt: blanked, answer: target, points: [target],
    }));
    if (cards.length >= 40) break;
  }
  return cards;
}

// ---------------------------------------------------------------------------

/**
 * Parse pasted text into cards, returning the cards plus which detector fired
 * so the review screen can explain what it did.
 */
export function parseContent(text, { tags = [], source = '' } = {}) {
  const lines = String(text ?? '')
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((l) => l.replace(/\s+$/, ''))
    .filter((l, i, arr) => l.trim() || (arr[i - 1] || '').trim());

  const trimmed = lines.map((l) => l.trim()).filter(Boolean);
  if (!trimmed.length) return { cards: [], strategy: 'empty' };

  const attempts = [
    ['question-and-answer pairs', parseQA(trimmed)],
    ['term/definition lines', parseDefinitions(trimmed)],
    ['headed sections and lists', parseHeadedLists(lines.map((l) => l.trim()))],
  ];

  // Definitions and headed sections often coexist in one chapter; merge them
  // when both find a decent amount rather than discarding the smaller set.
  const defs = attempts[1][1];
  const heads = attempts[2][1];
  if (defs.length >= 2 && heads.length >= 2) {
    const merged = dedupe([...defs, ...heads]);
    return finish(merged, 'definitions + sections', tags, source);
  }

  for (const [strategy, cards] of attempts) {
    if (cards.length >= 2) return finish(cards, strategy, tags, source);
  }

  const anyStructured = attempts.flatMap(([, c]) => c);
  if (anyStructured.length) return finish(anyStructured, 'partial structure', tags, source);

  const cloze = parseCloze(trimmed);
  if (cloze.length) return finish(cloze, 'fill-in-the-blank from prose', tags, source);

  // Nothing detected — hand back the whole passage as one teach-back card so
  // the paste is never silently lost.
  const whole = makeCard({
    type: 'concept',
    prompt: stripHeading(trimmed[0]).slice(0, 80),
    answer: trimmed.join('\n'),
    points: splitKeyPoints(trimmed.join('\n')),
  });
  return finish([whole], 'single passage', tags, source);
}

function dedupe(cards) {
  const seen = new Set();
  return cards.filter((c) => {
    const key = `${c.type}|${c.prompt.toLowerCase()}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function finish(cards, strategy, tags, source) {
  const cleaned = dedupe(cards)
    .filter((c) => c.prompt && c.answer)
    .map((c) => ({ ...c, tags: [...new Set([...c.tags, ...tags])], source }));
  return { cards: cleaned, strategy };
}
