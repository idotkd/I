/* grader.js — scores a *spoken* answer against a card's key concepts.
 *
 * Speech-to-text output is messy: no punctuation, numbers come through as
 * words, and medical terms get mangled ("supraspinatus" -> "supra spinatus",
 * "sooprah spinatus"). So we never string-compare. Each card lists the
 * concepts that *must* be said; a concept matches if any of its synonyms
 * turns up in the transcript, allowing for fuzz.
 */
(function (global) {
  'use strict';

  var ONES = {
    zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7,
    eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13,
    fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18,
    nineteen: 19
  };
  var TENS = {
    twenty: 20, thirty: 30, forty: 40, fourty: 40, fifty: 50, sixty: 60,
    seventy: 70, eighty: 80, ninety: 90
  };

  /* "one hundred thirty five" -> 135, "ninety" -> 90, "one thirty five" -> 135.
   * The last form is how people actually talk, so it matters. We accumulate a
   * running value and flush it when a non-number token shows up. */
  function expandNumbers(tokens) {
    var out = [];
    var cur = null;      // value being built
    var sawHundred = false;

    function flush() {
      if (cur !== null) out.push(String(cur));
      cur = null;
      sawHundred = false;
    }

    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      if (t === 'hundred') {
        cur = (cur === null ? 1 : cur) * 100;
        sawHundred = true;
      } else if (t === 'thousand') {
        cur = (cur === null ? 1 : cur) * 1000;
        sawHundred = true;
      } else if (TENS[t] !== undefined) {
        // "one thirty five": 1 is really 100 here.
        if (cur !== null && !sawHundred && cur < 10) cur = cur * 100;
        cur = (cur === null ? 0 : cur) + TENS[t];
        sawHundred = true;
      } else if (ONES[t] !== undefined) {
        var v = ONES[t];
        if (cur === null) {
          cur = v;
        } else if (sawHundred && v < 10) {
          cur += v;                 // 130 + 5
        } else if (cur % 10 === 0 && v < 10) {
          cur += v;                 // ninety + five
        } else {
          flush();
          cur = v;
        }
      } else if (t === 'and' && cur !== null) {
        continue;                   // "a hundred and thirty" — ignore filler
      } else {
        flush();
        out.push(t);
      }
    }
    flush();
    return out;
  }

  function normalize(text) {
    if (!text) return '';
    var s = String(text).toLowerCase();
    s = s.replace(/[‘’]/g, "'");
    s = s.replace(/(\d)\s*(?:°|degrees?|deg\b)/g, '$1 degrees');
    s = s.replace(/[^a-z0-9']+/g, ' ');   // keep apostrophes (Speed's, Ober's)
    s = s.replace(/'s\b/g, '');           // then drop possessives entirely
    s = s.replace(/\s+/g, ' ').trim();
    if (!s) return '';
    return expandNumbers(s.split(' ')).join(' ');
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    var prev = new Array(b.length + 1);
    for (var j = 0; j <= b.length; j++) prev[j] = j;
    for (var i = 1; i <= a.length; i++) {
      var cur = [i];
      for (var k = 1; k <= b.length; k++) {
        cur[k] = Math.min(
          prev[k] + 1,
          cur[k - 1] + 1,
          prev[k - 1] + (a.charCodeAt(i - 1) === b.charCodeAt(k - 1) ? 0 : 1)
        );
      }
      prev = cur;
    }
    return prev[b.length];
  }

  // Longer words earn more slack — "supraspinatus" survives two bad letters,
  // "hip" must be exact or it would swallow "hop", "his", "him".
  function tolerance(word) {
    if (word.length <= 4) return 0;
    if (word.length <= 7) return 1;
    if (word.length <= 12) return 2;
    return 3;
  }

  function fuzzyEq(a, b) {
    if (a === b) return true;
    var d = Math.min(tolerance(a), tolerance(b));
    if (d === 0) return false;
    if (Math.abs(a.length - b.length) > d) return false;
    return levenshtein(a, b) <= d;
  }

  /* Does `phrase` appear in `tokens`? Multi-word phrases slide a window over
   * the transcript. We also compare with spaces squeezed out, which is what
   * rescues "supra spinatus" vs "supraspinatus". */
  function phraseIn(tokens, joined, phrase) {
    var p = normalize(phrase);
    if (!p) return false;
    var pt = p.split(' ');

    if (pt.length === 1) {
      for (var i = 0; i < tokens.length; i++) {
        if (fuzzyEq(tokens[i], pt[0])) return true;
      }
      // said as one word what we listed as one word, but STT split it
      return joined.indexOf(pt[0]) !== -1 && pt[0].length > 6;
    }

    for (var s = 0; s + pt.length <= tokens.length; s++) {
      var ok = true;
      for (var k = 0; k < pt.length; k++) {
        if (!fuzzyEq(tokens[s + k], pt[k])) { ok = false; break; }
      }
      if (ok) return true;
    }
    return joined.indexOf(pt.join('')) !== -1;
  }

  /* concepts: [{ label, any:[synonyms], optional?:bool, weight?:number }] */
  function grade(transcript, concepts) {
    concepts = concepts || [];
    var norm = normalize(transcript);
    var tokens = norm ? norm.split(' ') : [];
    var joined = tokens.join('');

    var hits = [], misses = [], gotWeight = 0, totalWeight = 0;

    concepts.forEach(function (c, idx) {
      var syns = c.any || [c.label];
      var found = syns.some(function (s) { return phraseIn(tokens, joined, s); });
      var w = c.weight || 1;
      if (!c.optional) totalWeight += w;
      if (found) {
        hits.push(idx);
        if (!c.optional) gotWeight += w;
      } else if (!c.optional) {
        misses.push(idx);
      }
    });

    var score = totalWeight ? gotWeight / totalWeight : (tokens.length ? 1 : 0);
    var verdict = score >= 0.85 ? 'got' : score >= 0.5 ? 'partial' : 'miss';
    if (!tokens.length) verdict = 'silent';

    return {
      score: score,
      verdict: verdict,
      hits: hits,
      misses: misses,
      wordCount: tokens.length,
      normalized: norm
    };
  }

  global.PTGrader = {
    grade: grade,
    normalize: normalize,
    _fuzzyEq: fuzzyEq,
    _expandNumbers: expandNumbers
  };
})(window);
