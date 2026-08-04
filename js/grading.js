/* Grading spoken answers.

   The hard part isn't scoring, it's that speech-to-text mangles clinical
   vocabulary. "Supraspinatus" comes back as "super spinatus", "Lachman" as
   "lock man", "FABER" as "Faber" or "fable". So we normalize aggressively,
   keep an alias table for the terms that break most often, and fall back to
   edit-distance matching before we call a concept missed.

   A concept is a set of acceptable phrasings. Say any one of them and it
   counts — the point is recalling the idea, not reciting the textbook. */

const FILLER = new Set([
  'um', 'uh', 'er', 'ah', 'like', 'so', 'okay', 'ok', 'right', 'well',
  'basically', 'actually', 'kind', 'sort', 'just', 'really', 'you', 'know',
  'i', 'think', 'mean', 'guess', 'would', 'say', 'its', 'thats', 'lets',
  'the', 'a', 'an', 'of', 'to', 'and', 'or', 'is', 'are', 'was', 'were',
  'in', 'on', 'at', 'it', 'be', 'for', 'with', 'that', 'this', 'as',
  'during', 'from', 'by', 'while', 'when', 'where', 'which', 'who',
  'they', 'them', 'their', 'these', 'those', 'there', 'then', 'than',
  'also', 'about', 'more', 'most', 'some', 'any', 'each', 'both', 'not',
  'but', 'can', 'will', 'may', 'has', 'have', 'had', 'does', 'did', 'do',
  'been', 'being', 'because', 'into', 'out', 'up', 'down', 'if', 'we',
]);

/* Terms speech recognition reliably gets wrong, mapped to the canonical form.
   Left side is what the engine tends to produce; right side is what we grade
   against. Add to this freely — it is pure gain. */
const ALIASES = [
  [/\bsuper\s*spin(atus|ous)\b/g, 'supraspinatus'],
  [/\bsupra\s*spin(atus|ous)\b/g, 'supraspinatus'],
  [/\binfra\s*spin(atus|ous)\b/g, 'infraspinatus'],
  [/\bsub\s*scapular(is)?\b/g, 'subscapularis'],
  [/\bteres\s*(minor|major)\b/g, 'teres$1'],
  [/\block\s*man('?s)?\b/g, 'lachman'],
  [/\block\s*mans\b/g, 'lachman'],
  [/\bfable\b/g, 'faber'],
  [/\bfay\s*ber\b/g, 'faber'],
  [/\bfa\s*dir\b/g, 'fadir'],
  [/\bmc\s*murray('?s)?\b/g, 'mcmurray'],
  [/\bo'?\s*brien('?s)?\b/g, 'obrien'],
  [/\bspurling('?s)?\b/g, 'spurling'],
  [/\btrend\s*el\s*en\s*burg\b/g, 'trendelenburg'],
  [/\btrendelen\s*burg\b/g, 'trendelenburg'],
  [/\bglen\s*o?\s*humeral\b/g, 'glenohumeral'],
  [/\bacromio\s*clavicular\b/g, 'acromioclavicular'],
  [/\bsterno\s*clavicular\b/g, 'sternoclavicular'],
  [/\bscapulo\s*thoracic\b/g, 'scapulothoracic'],
  [/\bgastroc\s*nemius\b/g, 'gastrocnemius'],
  [/\bgastroc\b/g, 'gastrocnemius'],
  [/\bquad(ricep)?s?\b/g, 'quadriceps'],
  [/\bglute(us)?\s*(max|maximus)\b/g, 'gluteus maximus'],
  [/\bglute(us)?\s*(med|medius)\b/g, 'gluteus medius'],
  [/\bglute(us)?\s*(min|minimus)\b/g, 'gluteus minimus'],
  [/\bhip\s*abductors?\b/g, 'hip abductor'],
  [/\bilio\s*psoas\b/g, 'iliopsoas'],
  [/\bilio\s*tibial\b/g, 'iliotibial'],
  [/\bi\.?\s*t\.?\s*band\b/g, 'iliotibial band'],
  [/\bA\s*C\s*L\b/gi, 'anterior cruciate ligament'],
  [/\bP\s*C\s*L\b/gi, 'posterior cruciate ligament'],
  [/\bM\s*C\s*L\b/gi, 'medial collateral ligament'],
  [/\bL\s*C\s*L\b/gi, 'lateral collateral ligament'],
  [/\bA\s*T\s*F\s*L\b/gi, 'anterior talofibular ligament'],
  [/\btalo\s*fibular\b/g, 'talofibular'],
  [/\bcalcaneo\s*fibular\b/g, 'calcaneofibular'],
  [/\bdorsi\s*flex(ion|ed|es)?\b/g, 'dorsiflexion'],
  [/\bplantar\s*flex(ion|ed|es)?\b/g, 'plantarflexion'],
  [/\beversion\b/g, 'evert'],
  [/\binversion\b/g, 'invert'],
  [/\bab\s*duct(ion|s|ed)?\b/g, 'abduct'],
  [/\bad\s*duct(ion|s|ed)?\b/g, 'adduct'],
  [/\bmedial\s*rotation\b/g, 'internal rotation'],
  [/\blateral\s*rotation\b/g, 'external rotation'],
  [/\binternally\s*rotat(e|es|ed|ing)\b/g, 'internal rotation'],
  [/\bexternally\s*rotat(e|es|ed|ing)\b/g, 'external rotation'],
  [/\bimpinge(ment|d|s)?\b/g, 'impingement'],
  [/\bradicular\b/g, 'radiculopathy'],
  [/\bderma\s*tome\b/g, 'dermatome'],
  [/\bmyo\s*tome\b/g, 'myotome'],
  [/\bcontra\s*indicated?\b/g, 'contraindication'],
  [/\bproprio\s*ception\b/g, 'proprioception'],
  [/\bneuro\s*muscular\b/g, 'neuromuscular'],
  [/\bcardio\s*vascular\b/g, 'cardiovascular'],
  [/\bwee\s*bee\b/g, 'weight bearing'],
  [/\bweight\s*baring\b/g, 'weight bearing'],
  [/\bnon\s*wee\s*bee\b/g, 'non weight bearing'],
  [/\bgate\b/g, 'gait'],          // "gait" is almost always what was meant here
  [/\bknee\s*jerk\b/g, 'patellar reflex'],
  [/\bsee\s*(\d)\b/g, 'c$1'],     // "see five" → c5
  [/\bel\s*(\d)\b/g, 'l$1'],      // "el four" → l4
  [/\bess\s*(\d)\b/g, 's$1'],
  [/\btee\s*(\d)\b/g, 't$1'],

  /* Directional vocabulary. Students say "pull the tibia forward" where the
     book says "translate the tibia anteriorly" — same answer, and the grader
     has to know that. Adverbs collapse onto their adjective so "anteriorly"
     and "anterior" are one token. */
  [/\bforwards?\b/g, 'anterior'],
  [/\bbackwards?\b/g, 'posterior'],
  [/\banteriorly\b/g, 'anterior'],
  [/\bposteriorly\b/g, 'posterior'],
  [/\bmedially\b/g, 'medial'],
  [/\blaterally\b/g, 'lateral'],
  [/\bsuperiorly\b/g, 'superior'],
  [/\binferiorly\b/g, 'inferior'],
  [/\bproximally\b/g, 'proximal'],
  [/\bdistally\b/g, 'distal'],
  [/\bbilaterally\b/g, 'bilateral'],
  [/\bipsilaterally\b/g, 'ipsilateral'],
  [/\bcontralaterally\b/g, 'contralateral'],
  [/\bpassively\b/g, 'passive'],
  [/\bactively\b/g, 'active'],
];

const NUMBER_WORDS = {
  zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5',
  six: '6', seven: '7', eight: '8', nine: '9', ten: '10',
  eleven: '11', twelve: '12', fifteen: '15', twenty: '20', thirty: '30',
  forty: '40', fifty: '50', sixty: '60', seventy: '70', eighty: '80',
  ninety: '90', hundred: '100', 'one-twenty': '120',
};

/* Turn raw text into a comparable form. */
export function normalize(text) {
  if (!text) return '';
  let out = ` ${String(text).toLowerCase()} `;

  // The degree sign is written but never spoken — spell it out so "90°" and
  // "ninety degrees" end up as the same tokens.
  out = out.replace(/\s*°/g, ' degrees ');

  // Strip punctuation early so the alias patterns see clean word boundaries.
  out = out.replace(/[.,;:!?()[\]{}"'`]/g, ' ').replace(/[-–—_/]/g, ' ');

  // Spelled-out numbers → digits, so "ninety degrees" matches "90 degrees".
  out = out.replace(/\b([a-z]+)\b/g, (m) => NUMBER_WORDS[m] ?? m);

  for (const [pattern, replacement] of ALIASES) {
    out = out.replace(pattern, replacement);
  }

  return out.replace(/\s+/g, ' ').trim();
}

/* Content words only — used for the keyword fallback and coverage stats. */
export function contentWords(text) {
  return normalize(text)
    .split(' ')
    .map(stem)
    .filter((w) => w.length > 2 && !FILLER.has(w));
}

/* Very light stemmer. Enough to match "rotates"/"rotation"/"rotated"
   without pulling in a real stemming library. */
function stem(word) {
  return word
    .replace(/(ing|ted|ies|ed|es|s)$/, (m, _p, offset) => (offset > 3 ? '' : m))
    .replace(/(ion|ions)$/, (m, _p, offset) => (offset > 3 ? '' : m));
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  const curr = new Array(b.length + 1);

  for (let i = 1; i <= a.length; i += 1) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    prev = curr.slice();
  }
  return prev[b.length];
}

function similar(a, b) {
  const longest = Math.max(a.length, b.length);
  if (!longest) return 1;
  return 1 - levenshtein(a, b) / longest;
}

/* Does `haystack` contain something close enough to `phrase`? */
function phraseMatches(haystack, haystackTokens, phrase) {
  const target = normalize(phrase);
  if (!target) return false;

  // Cheapest check first: exact substring.
  if (haystack.includes(target)) return true;

  const targetTokens = target.split(' ').filter(Boolean);

  if (targetTokens.length === 1) {
    const t = targetTokens[0];
    if (haystackTokens.includes(t)) return true;
    // Fuzzy only for words long enough that a near-match is meaningful.
    if (t.length >= 6) {
      return haystackTokens.some((w) => Math.abs(w.length - t.length) <= 3 && similar(w, t) >= 0.82);
    }
    const stemmed = stem(t);
    return haystackTokens.some((w) => stem(w) === stemmed);
  }

  /* Multi-word phrase: every token must appear somewhere (order-free), which
     tolerates the filler words speech drops in mid-phrase. */
  return targetTokens.every((t) => {
    if (haystackTokens.includes(t)) return true;
    const stemmed = stem(t);
    if (haystackTokens.some((w) => stem(w) === stemmed)) return true;
    if (t.length >= 6) {
      return haystackTokens.some((w) => Math.abs(w.length - t.length) <= 3 && similar(w, t) >= 0.84);
    }
    return false;
  });
}

/* Cards without hand-written concepts still need something to grade against.
   Pull the distinctive words out of the model answer and treat the most
   substantial ones as the key ideas. */
export function deriveConcepts(answer, limit = 6) {
  const seen = new Set();
  const words = [];
  for (const w of contentWords(answer)) {
    if (seen.has(w)) continue;
    seen.add(w);
    words.push(w);
  }
  return words
    .sort((a, b) => b.length - a.length)
    .slice(0, limit)
    .map((w, i) => ({ id: `auto${i}`, label: w, any: [w], required: true, derived: true }));
}

/* Grade a spoken (or typed) response against a card.

   Returns a per-concept breakdown plus a 0–1 score over the required
   concepts. Bonus concepts are reported but never lower the score. */
export function grade(response, card, { strict = false } = {}) {
  const haystack = normalize(response);
  const haystackTokens = haystack.split(' ').map(stem).filter(Boolean);

  let concepts = card.concepts?.length ? card.concepts : deriveConcepts(card.answer);
  concepts = concepts.map((c, i) => ({
    id: c.id ?? `c${i}`,
    label: c.label ?? c.any?.[0] ?? '',
    any: c.any?.length ? c.any : [c.label],
    required: c.required !== false,
    derived: Boolean(c.derived),
  }));

  const results = concepts.map((c) => ({
    ...c,
    hit: c.any.some((phrase) => phraseMatches(haystack, haystackTokens, phrase)),
  }));

  const required = results.filter((r) => r.required);
  const requiredHits = required.filter((r) => r.hit).length;
  const bonusHits = results.filter((r) => !r.required && r.hit).length;

  const spoke = haystackTokens.length > 0;
  let score = required.length ? requiredHits / required.length : (spoke ? 1 : 0);

  // A little credit for extras, capped so bonus alone can't carry a blank answer.
  if (bonusHits && score > 0) score = Math.min(1, score + bonusHits * 0.05);
  if (!spoke) score = 0;

  const threshold = strict ? 1 : 0.8;

  return {
    score,
    percent: Math.round(score * 100),
    correct: score >= threshold,
    concepts: results,
    hits: requiredHits,
    total: required.length,
    bonusHits,
    transcript: String(response || '').trim(),
    empty: !spoke,
    suggestedGrade: suggestGrade(score, spoke),
  };
}

/* Map a score onto the SRS button the user would most likely press, so the
   hands-free path can self-rate without them saying anything. */
function suggestGrade(score, spoke) {
  if (!spoke) return 0;      // Again
  if (score >= 0.95) return 3; // Easy
  if (score >= 0.8) return 2;  // Good
  if (score >= 0.45) return 1; // Hard
  return 0;                    // Again
}

/* Teach-back scoring: same matcher, but everything counts and there's no
   pass/fail — it's a coverage report. */
export function gradeTeachback(transcript, card) {
  const result = grade(transcript, card, { strict: false });
  const words = contentWords(transcript).length;
  return {
    ...result,
    wordCount: words,
    covered: result.concepts.filter((c) => c.hit).length,
    totalConcepts: result.concepts.length,
  };
}
