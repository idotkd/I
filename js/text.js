// Text normalization, fuzzy matching, and domain vocabulary.
// Shared by the parser (turning pasted workbook text into cards) and the
// grader (deciding whether a spoken answer hit a key point).

const STOPWORDS = new Set(`
a an the and or but if then than that this these those there here
is are was were be been being am
of in on at to for from with without by as into onto over under
it its it's they them their you your we our i me my
do does did done doing can could should would will shall may might must
have has had having not no nor so such very more most much many
which who whom whose what when where why how
also just only such about between during through both each other any some
`.trim().split(/\s+/));

// Speech recognition returns spelled-out numbers; workbooks use digits.
const NUMBER_WORDS = {
  zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5',
  six: '6', seven: '7', eight: '8', nine: '9', ten: '10',
  eleven: '11', twelve: '12', thirteen: '13', fourteen: '14', fifteen: '15',
  sixteen: '16', seventeen: '17', eighteen: '18', nineteen: '19', twenty: '20',
  thirty: '30', forty: '40', fifty: '50', sixty: '60', seventy: '70',
  eighty: '80', ninety: '90', hundred: '100',
  first: '1', second: '2', third: '3', fourth: '4', fifth: '5',
  sixth: '6', seventh: '7', eighth: '8', ninth: '9', tenth: '10',
};

// Terms that mean the same thing on an exam. Each row is one equivalence
// class; every member normalizes to the first entry.
const SYNONYM_GROUPS = [
  ['concentric', 'shortening'],
  ['eccentric', 'lengthening', 'negative'],
  ['isometric', 'static'],
  ['agonist', 'primemover', 'prime mover'],
  ['antagonist', 'opposing'],
  ['synergist', 'assisting'],
  ['stabilizer', 'fixator'],
  ['frontal', 'coronal'],
  ['transverse', 'horizontal'],
  ['anterior', 'front', 'ventral'],
  ['posterior', 'back', 'dorsal'],
  ['superior', 'above', 'cranial'],
  ['inferior', 'below', 'caudal'],
  ['medial', 'midline'],
  ['proximal', 'near'],
  ['distal', 'far'],
  ['abduction', 'abduct', 'abducts', 'away'],
  ['adduction', 'adduct', 'adducts', 'toward'],
  ['flexion', 'flex', 'flexes', 'bending'],
  ['extension', 'extend', 'extends', 'straightening'],
  ['rotation', 'rotate', 'rotates', 'twisting'],
  ['hypertrophy', 'muscle growth', 'size'],
  ['endurance', 'stabilization'],
  ['repetition', 'rep', 'reps', 'repetitions'],
  ['aerobic', 'oxidative', 'with oxygen'],
  ['anaerobic', 'without oxygen'],
  ['phosphagen', 'atppc', 'atp pc', 'creatine phosphate'],
  ['glycolysis', 'glycolytic', 'glycolytic system'],
  ['kinetic chain', 'kineticchain'],
  ['proprioception', 'proprioceptive', 'body awareness'],
  ['overactive', 'tight', 'shortened', 'facilitated'],
  ['underactive', 'weak', 'lengthened', 'inhibited'],
  ['reciprocal inhibition', 'reciprocalinhibition'],
  ['altered reciprocal inhibition', 'alteredreciprocalinhibition'],
  ['synergistic dominance', 'synergisticdominance'],
  ['muscle imbalance', 'muscleimbalance'],
  ['self myofascial release', 'smr', 'foam rolling', 'foam roll'],
  ['heart rate', 'hr', 'heartrate'],
  ['blood pressure', 'bp', 'bloodpressure'],
  ['maximal', 'max', 'maximum'],
  ['percent', 'percentage'],
  ['increase', 'increases', 'raise', 'raises', 'higher'],
  ['decrease', 'decreases', 'lower', 'lowers', 'reduce', 'reduces'],
];

const SYNONYM_MAP = (() => {
  const map = new Map();
  for (const group of SYNONYM_GROUPS) {
    const canonical = group[0].replace(/\s+/g, '');
    for (const term of group) map.set(term.replace(/\s+/g, ''), canonical);
  }
  return map;
})();

// Longest multi-word synonym, so the tokenizer knows how far ahead to look
// when trying to collapse a phrase like "prime mover" into one token.
const MULTIWORD_SYNONYMS = SYNONYM_GROUPS
  .flat()
  .filter((t) => t.includes(' '))
  .sort((a, b) => b.split(' ').length - a.split(' ').length);
const MAX_PHRASE_WORDS = Math.max(
  2,
  ...MULTIWORD_SYNONYMS.map((t) => t.split(' ').length),
);

/** Lowercase, strip punctuation and accents, collapse whitespace. */
export function normalize(text) {
  return String(text ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9%\s.-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Crude suffix stripper. Not linguistically correct, but it reliably collapses
 * the inflections that actually differ between a workbook answer and a spoken
 * one ("stabilizes" vs "stabilization" vs "stabilizing").
 */
export function stem(word) {
  let w = word;
  if (w.length <= 3) return w;
  const rules = [
    [/ization$/, 'ize'], [/izations$/, 'ize'],
    [/ational$/, 'ate'], [/ations$/, 'ate'], [/ation$/, 'ate'],
    [/iveness$/, 'ive'], [/fulness$/, 'ful'], [/ousness$/, 'ous'],
    [/ically$/, 'ic'], [/ically$/, 'ic'],
    [/ements$/, 'e'], [/ement$/, 'e'],
    [/ingly$/, ''], [/edly$/, ''],
    [/ies$/, 'y'], [/ied$/, 'y'],
    [/sses$/, 'ss'], [/ses$/, 's'],
    [/ing$/, ''], [/ed$/, ''], [/er$/, ''], [/est$/, ''],
    [/ly$/, ''], [/s$/, ''],
  ];
  for (const [pattern, replacement] of rules) {
    if (pattern.test(w)) {
      const candidate = w.replace(pattern, replacement);
      if (candidate.length >= 3) { w = candidate; break; }
    }
  }
  return w;
}

/** Map a single token through the number and synonym tables. */
function canonicalizeToken(token) {
  if (NUMBER_WORDS[token]) return NUMBER_WORDS[token];
  if (SYNONYM_MAP.has(token)) return SYNONYM_MAP.get(token);
  return token;
}

/**
 * Split text into canonical tokens. Multi-word synonyms are collapsed into a
 * single token first, so "prime mover" and "agonist" compare as equal.
 */
export function tokenize(text) {
  // Strip edge punctuation up front — a trailing period on "prime mover."
  // would otherwise stop the phrase lookup from ever matching.
  const words = normalize(text)
    .split(' ')
    .map((w) => w.replace(/^[.-]+|[.-]+$/g, ''))
    .filter(Boolean);
  const out = [];
  for (let i = 0; i < words.length; i += 1) {
    let matched = false;
    for (let span = Math.min(MAX_PHRASE_WORDS, words.length - i); span > 1; span -= 1) {
      const phrase = words.slice(i, i + span).join(' ');
      if (SYNONYM_MAP.has(phrase.replace(/\s+/g, ''))) {
        out.push(SYNONYM_MAP.get(phrase.replace(/\s+/g, '')));
        i += span - 1;
        matched = true;
        break;
      }
    }
    if (!matched) out.push(canonicalizeToken(words[i]));
  }
  return out.filter(Boolean);
}

/** Tokens that carry meaning: stopwords and bare punctuation removed, stemmed. */
export function contentTokens(text) {
  return tokenize(text)
    .filter((t) => !STOPWORDS.has(t) && t.length > 1)
    .map(stem);
}

export function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const row = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(row[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    prev = row;
  }
  return prev[b.length];
}

/**
 * Do two stemmed tokens refer to the same thing? Tolerance scales with word
 * length because speech recognition mangles long clinical words far more often
 * than short ones, and a one-letter slip on a 4-letter word is a real miss.
 */
export function tokensMatch(a, b) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 3) return false;
  const shorter = Math.min(a.length, b.length);
  if (shorter < 4) return false;
  const tolerance = shorter >= 8 ? 2 : 1;
  return levenshtein(a, b) <= tolerance;
}

/** Is `needle` present anywhere in the `haystack` token list? */
export function tokenInList(needle, haystack) {
  return haystack.some((token) => tokensMatch(needle, token));
}

/**
 * Split an answer into the discrete points a grader should look for.
 * Bulleted and numbered lines win; otherwise semicolons, then sentences.
 */
export function splitKeyPoints(text) {
  const raw = String(text ?? '').trim();
  if (!raw) return [];

  const lines = raw.split('\n').map((l) => l.trim()).filter(Boolean);
  const bulleted = lines.filter((l) => /^([-*•‣]|\d+[.)])\s+/.test(l));
  if (bulleted.length >= 2) {
    return bulleted.map((l) => l.replace(/^([-*•‣]|\d+[.)])\s+/, '').trim());
  }
  if (lines.length >= 2) return lines;

  if (raw.includes(';')) {
    const parts = raw.split(';').map((p) => p.trim()).filter(Boolean);
    if (parts.length >= 2) return parts;
  }

  const sentences = raw
    .split(/(?<=[.!?])\s+(?=[A-Z“"(])/)
    .map((s) => s.trim())
    .filter(Boolean);
  return sentences.length ? sentences : [raw];
}

/** Longest common subsequence length — used for word-level recitation scoring. */
export function lcsLength(a, b) {
  const rows = a.length + 1;
  const cols = b.length + 1;
  let prev = new Array(cols).fill(0);
  for (let i = 1; i < rows; i += 1) {
    const row = new Array(cols).fill(0);
    for (let j = 1; j < cols; j += 1) {
      row[j] = tokensMatch(a[i - 1], b[j - 1])
        ? prev[j - 1] + 1
        : Math.max(prev[j], row[j - 1]);
    }
    prev = row;
  }
  return prev[cols - 1];
}
