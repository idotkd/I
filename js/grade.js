// Grading spoken answers.
//
// Everything runs in the browser with no model call, so scoring is key-point
// coverage: break the expected answer into points, pull the distinctive terms
// out of each, and check how many of those terms survived into the transcript.
// Fuzzy token matching absorbs speech-recognition noise.

import {
  contentTokens, tokenize, tokensMatch, tokenInList, splitKeyPoints, lcsLength, stem,
} from './text.js';

// A point counts as "hit" once this share of its distinctive terms appears.
const HIT_THRESHOLD = 0.6;
// Below this, a point is treated as not mentioned at all rather than partial.
const PARTIAL_FLOOR = 0.3;

/**
 * Terms that make a key point identifiable. Duplicates are dropped so a point
 * that repeats a word doesn't need it said twice.
 */
export function keyTerms(pointText) {
  const seen = new Set();
  const terms = [];
  for (const token of contentTokens(pointText)) {
    if (seen.has(token)) continue;
    seen.add(token);
    terms.push(token);
  }
  return terms;
}

/**
 * Score one key point against a spoken transcript.
 * Returns { text, terms, matched, missing, ratio, status }.
 */
export function gradePoint(pointText, transcriptTokens) {
  const terms = keyTerms(pointText);
  if (!terms.length) {
    return { text: pointText, terms, matched: [], missing: [], ratio: 1, status: 'hit' };
  }
  const matched = [];
  const missing = [];
  for (const term of terms) {
    if (tokenInList(term, transcriptTokens)) matched.push(term);
    else missing.push(term);
  }
  const ratio = matched.length / terms.length;
  let status = 'miss';
  if (ratio >= HIT_THRESHOLD) status = 'hit';
  else if (ratio >= PARTIAL_FLOOR) status = 'partial';
  return { text: pointText, terms, matched, missing, ratio, status };
}

/**
 * Grade a full spoken answer against an expected answer.
 *
 * @param {string} expected  The workbook answer.
 * @param {string} spoken    What the recognizer heard.
 * @param {object} [opts]
 * @param {string[]} [opts.points]   Explicit key points, overriding auto-split.
 * @param {string[]} [opts.required] Terms that must appear regardless of ratio.
 */
export function gradeAnswer(expected, spoken, opts = {}) {
  const transcriptTokens = contentTokens(spoken);
  const points = (opts.points && opts.points.length)
    ? opts.points
    : splitKeyPoints(expected);

  const results = points.map((p) => gradePoint(p, transcriptTokens));

  // Partial credit: a half-covered point is worth half a point, not zero.
  const earned = results.reduce((sum, r) => {
    if (r.status === 'hit') return sum + 1;
    if (r.status === 'partial') return sum + r.ratio;
    return sum;
  }, 0);
  let score = results.length ? earned / results.length : 0;

  // A missing required term caps the score — you can circle the right area and
  // still have not said the thing the examiner is listening for.
  const requiredMissing = (opts.required || []).filter(
    (term) => !tokenInList(stem(term.toLowerCase()), transcriptTokens),
  );
  if (requiredMissing.length) score = Math.min(score, 0.5);

  const spokenWordCount = tokenize(spoken).length;
  if (spokenWordCount === 0) score = 0;

  return {
    score,
    percent: Math.round(score * 100),
    points: results,
    hit: results.filter((r) => r.status === 'hit'),
    partial: results.filter((r) => r.status === 'partial'),
    missed: results.filter((r) => r.status === 'miss'),
    requiredMissing,
    verdict: verdictFor(score),
    spokenWordCount,
  };
}

export function verdictFor(score) {
  if (score >= 0.85) return 'strong';
  if (score >= 0.6) return 'solid';
  if (score >= 0.35) return 'shaky';
  return 'missed';
}

/**
 * Word-level accuracy for say-it-back drilling, where the order and the exact
 * wording matter (origins, insertions, nerve roots, ordered protocols).
 */
export function gradeRecitation(expected, spoken) {
  const expectedTokens = contentTokens(expected);
  const spokenTokens = contentTokens(spoken);
  if (!expectedTokens.length) {
    return { score: 1, percent: 100, missing: [], extra: [], inOrder: true, verdict: 'strong' };
  }

  const matchedInOrder = lcsLength(expectedTokens, spokenTokens);
  const score = matchedInOrder / expectedTokens.length;

  const remaining = [...spokenTokens];
  const missing = [];
  for (const token of expectedTokens) {
    const idx = remaining.findIndex((t) => tokensMatch(token, t));
    if (idx === -1) missing.push(token);
    else remaining.splice(idx, 1);
  }

  return {
    score,
    percent: Math.round(score * 100),
    missing,
    extra: remaining,
    // Order is right if sequencing them cost nothing beyond the words missed.
    inOrder: matchedInOrder === expectedTokens.length - missing.length,
    verdict: verdictFor(score),
    expectedTokens,
    spokenTokens,
  };
}

/**
 * Teach-back: the learner explains freely, so coverage of the source material
 * matters and wording does not. Also flags padding — long explanations that
 * cover little are a real failure mode when you're talking yourself in circles.
 */
export function gradeTeachBack(source, spoken, opts = {}) {
  const result = gradeAnswer(source, spoken, opts);
  const covered = result.hit.length + result.partial.length;
  const coverage = result.points.length ? covered / result.points.length : 0;
  // Points landed per ~25 words spoken. Talking at length is fine; talking at
  // length without landing anything is the failure mode worth naming.
  const density = result.spokenWordCount > 0
    ? covered / Math.max(1, result.spokenWordCount / 25)
    : 0;
  return {
    ...result,
    coverage,
    rambling: result.spokenWordCount > 80 && density < 0.5 && coverage < 0.7,
  };
}
