// Scores a spoken answer against a card's key points.
//
// Each key point carries a list of accepted `terms` (treated as regular
// expressions). A key point counts as covered when any term matches the
// normalised transcript, either exactly or via a fuzzy word match that
// tolerates the mangling speech recognition does to clinical vocabulary.

const STOPWORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'is', 'are', 'was', 'were',
  'be', 'been', 'being', 'with', 'for', 'on', 'at', 'by', 'from', 'as', 'that',
  'this', 'these', 'those', 'it', 'its', 'you', 'your', 'they', 'them', 'their',
  'we', 'our', 'i', 'my', 'me', 'if', 'then', 'than', 'so', 'but', 'not', 'no',
  'can', 'will', 'would', 'should', 'could', 'may', 'might', 'do', 'does', 'did',
  'have', 'has', 'had', 'what', 'when', 'where', 'which', 'who', 'how', 'why',
  'about', 'into', 'over', 'under', 'more', 'most', 'also', 'there', 'test',
  'patient', 'used', 'use', 'using', 'while', 'during', 'each', 'any', 'all',
]);

const NUMBER_WORDS = {
  zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5', six: '6',
  seven: '7', eight: '8', nine: '9', ten: '10', eleven: '11', twelve: '12',
  fifteen: '15', twenty: '20', thirty: '30', forty: '40', fifty: '50',
  sixty: '60', seventy: '70', eighty: '80', ninety: '90', hundred: '100',
};

export function normalize(text) {
  let out = String(text || '').toLowerCase();
  out = out.replace(/[°º]/g, ' degrees ');
  // Hyphens are written but never spoken — "pre-swing" and "pre swing" are the
  // same answer, so collapse them before anything else.
  out = out.replace(/[-–—]/g, ' ');
  out = out.replace(/[^a-z0-9\s/+]/g, ' ');
  out = out.replace(/\s+/g, ' ').trim();
  // Spoken numbers ("ninety degrees") should match written ones ("90 degrees").
  out = out
    .split(' ')
    .map((w) => NUMBER_WORDS[w] || w)
    .join(' ');
  return out;
}

function words(text) {
  return normalize(text).split(' ').filter(Boolean);
}

/** Crude but effective stemmer for clinical vocabulary. */
function stem(word) {
  return word
    .replace(/(ations|ation|ing|ed|es|s)$/, '')
    .replace(/(ion)$/, '');
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const cur = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      cur[j] = Math.min(cur[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    prev = cur;
  }
  return prev[b.length];
}

/** Tolerance scales with word length: "scapula" may come back as "scapular". */
function fuzzyWordMatch(target, spokenWords) {
  const t = stem(target);
  if (t.length < 4) return spokenWords.some((w) => stem(w) === t);
  const budget = t.length >= 9 ? 2 : 1;
  return spokenWords.some((w) => {
    const s = stem(w);
    if (s === t) return true;
    if (Math.abs(s.length - t.length) > budget) return false;
    return levenshtein(s, t) <= budget;
  });
}

/**
 * A term matches if its regex hits the transcript, or — for plain multi-word
 * phrases — if every content word in it is present (in any order, fuzzily).
 */
function termMatches(term, transcript, transcriptWords) {
  const raw = String(term || '').trim();
  if (!raw) return false;

  const isRegexy = /[\\|()[\]{}*+?^$]/.test(raw);
  if (isRegexy) {
    try {
      if (new RegExp(raw, 'i').test(transcript)) return true;
    } catch (_) {
      /* fall through to word matching */
    }
  }

  const normTerm = normalize(raw);
  if (!normTerm) return false;
  if (transcript.includes(normTerm)) return true;

  const parts = normTerm.split(' ').filter((w) => w && !STOPWORDS.has(w));
  if (!parts.length) return false;
  return parts.every((p) => fuzzyWordMatch(p, transcriptWords));
}

/**
 * Score a spoken answer.
 * @returns {{score:number, covered:Array, missed:Array, transcript:string}}
 *   score is 0..1 coverage of key points.
 */
export function scoreAnswer(transcriptRaw, keyPoints) {
  const transcript = normalize(transcriptRaw);
  const transcriptWords = words(transcriptRaw);
  const points = Array.isArray(keyPoints) ? keyPoints : [];

  const covered = [];
  const missed = [];

  points.forEach((kp) => {
    const terms = kp.terms && kp.terms.length ? kp.terms : [kp.label];
    const hit = terms.some((t) => termMatches(t, transcript, transcriptWords));
    (hit ? covered : missed).push(kp);
  });

  const total = points.length || 1;
  return {
    score: covered.length / total,
    covered,
    missed,
    transcript: transcriptRaw,
    saidSomething: transcriptWords.length > 0,
  };
}

/** Map coverage (0..1) onto the 0-5 grade the scheduler expects. */
export function coverageToGrade(score, saidSomething) {
  if (!saidSomething) return 0;
  if (score >= 0.95) return 5;
  if (score >= 0.8) return 4;
  if (score >= 0.6) return 3;
  if (score >= 0.35) return 2;
  if (score > 0) return 1;
  return 0;
}

export function feedbackLine(result) {
  const total = result.covered.length + result.missed.length;
  if (!result.saidSomething) return "I didn't catch anything. Want to try again?";
  if (!result.missed.length) return `Nailed it — all ${total} key points.`;
  const missed = result.missed.map((m) => m.label).join(', ');
  return `You got ${result.covered.length} of ${total}. Missing: ${missed}.`;
}

/**
 * Build key points automatically from a plain answer string. Used by the
 * importer so pasted Q/A pairs are gradeable without hand-tagging every card.
 */
export function deriveKeyPoints(answer, max = 5) {
  const clauses = String(answer || '')
    .split(/[.;]|\band\b|\bthen\b|,/i)
    .map((c) => c.trim())
    .filter((c) => c.length > 3);

  const seen = new Set();
  const points = [];

  clauses.forEach((clause) => {
    const content = words(clause)
      .filter((w) => w.length >= 4 && !STOPWORDS.has(w))
      .sort((a, b) => b.length - a.length);
    const anchor = content[0];
    if (!anchor || seen.has(stem(anchor))) return;
    seen.add(stem(anchor));
    points.push({
      label: clause.length > 60 ? `${clause.slice(0, 57)}...` : clause,
      terms: content.slice(0, 2),
    });
  });

  if (!points.length) {
    const content = words(answer).filter((w) => w.length >= 4 && !STOPWORDS.has(w));
    return content.slice(0, max).map((w) => ({ label: w, terms: [w] }));
  }
  return points.slice(0, max);
}
