/* Scores a spoken (or typed) answer against a card's key terms.

   A card's `key` is an array of required concepts. Each entry is a string
   where `|` separates acceptable synonyms:

     key: ["passive", "flexion|elevation", "internal rotation|IR|medially rotated"]

   A concept counts as hit if ANY of its synonyms appears in the answer.
   Multi-word synonyms match as a phrase; single words match on a loose stem
   so "abducted" satisfies "abduction". */

const Scoring = (function () {

  // Speech recognition writes numbers as digits or words inconsistently.
  const NUM_WORDS = {
    zero:'0', one:'1', two:'2', three:'3', four:'4', five:'5', six:'6',
    seven:'7', eight:'8', nine:'9', ten:'10', eleven:'11', twelve:'12',
    thirteen:'13', fourteen:'14', fifteen:'15', twenty:'20', thirty:'30',
    forty:'40', fifty:'50', sixty:'60', seventy:'70', eighty:'80',
    ninety:'90', hundred:'100', first:'1', second:'2', third:'3', fourth:'4',
    fifth:'5', sixth:'6', seventh:'7', eighth:'8', ninth:'9', tenth:'10'
  };

  // Common ways speech-to-text mangles clinical shorthand.
  const REWRITES = [
    [/\bc\s*([1-8])\b/g, 'c$1'],
    [/\bl\s*([1-5])\b/g, 'l$1'],
    [/\bt\s*(1[0-2]|[1-9])\b/g, 't$1'],
    [/\bs\s*([1-4])\b/g, 's$1'],
    [/\bi\s*r\b/g, 'internal rotation'],
    [/\be\s*r\b/g, 'external rotation'],
    [/\brom\b/g, 'range of motion'],
    [/\bmmt\b/g, 'manual muscle test'],
    [/\ba\s*rom\b/g, 'active range of motion'],
    [/\bp\s*rom\b/g, 'passive range of motion'],
    [/\bslr\b/g, 'straight leg raise'],
    [/\bacl\b/g, 'anterior cruciate ligament'],
    [/\bpcl\b/g, 'posterior cruciate ligament'],
    [/\bmcl\b/g, 'medial collateral ligament'],
    [/\blcl\b/g, 'lateral collateral ligament'],
    [/\bwbat\b/g, 'weight bearing as tolerated']
  ];

  function normalize(str) {
    let s = ' ' + String(str || '').toLowerCase() + ' ';
    s = s.replace(/[’']/g, '');
    s = s.replace(/[^a-z0-9]+/g, ' ');
    s = s.replace(/\s+/g, ' ');
    // number words -> digits
    s = s.replace(/\b[a-z]+\b/g, function (w) { return NUM_WORDS[w] || w; });
    REWRITES.forEach(function (r) { s = s.replace(r[0], r[1]); });
    return ' ' + s.trim() + ' ';
  }

  /* Cheap suffix stripper. Not linguistically correct, but it reliably
     collapses the inflections that actually show up in PT answers:
     abduction/abducted/abducting, flexion/flexed/flexing, etc.

     Stripping is applied repeatedly until the word stops changing, because one
     pass is not confluent: "internally" -> "internal" but "internal" -> "intern",
     so a single pass would leave those two forms unequal. */
  /* Pairs the suffix rules below cannot reconcile, but that PT answers use
     constantly — extension/extend, eversion/evert, abduction/abductor. */
  const IRREGULAR = {
    extend: 'extens', extends: 'extens', extended: 'extens', extending: 'extens',
    extension: 'extens', extensions: 'extens', extensor: 'extens', extensors: 'extens',
    flexor: 'flex', flexors: 'flex',
    evert: 'evers', everts: 'evers', everted: 'evers', eversion: 'evers',
    invert: 'invers', inverts: 'invers', inverted: 'invers', inversion: 'invers',
    abductor: 'abduct', abductors: 'abduct',
    adductor: 'adduct', adductors: 'adduct',
    rotator: 'rotat', rotators: 'rotat',
    meniscus: 'menisc', meniscal: 'menisc', menisci: 'menisc'
  };

  /* [suffix, replacement] — applied longest-first, and only while at least 3
     characters of stem remain, so short words are left alone. The replacements
     are what make the family converge: rotation -> rotate -> rotat, which is
     also where rotated, rotates, and rotating land. */
  const RULES = [
    ['ational', 'ate'], ['ization', 'ize'], ['iveness', ''], ['fulness', ''], ['ousness', ''],
    ['ation', 'ate'], ['ities', 'ity'], ['ingly', ''], ['edly', ''],
    ['ness', ''], ['ions', ''], ['ies', ''], ['ied', ''], ['ing', ''], ['ion', ''],
    ['ers', ''], ['ive', ''], ['est', ''], ['ate', 'at'],
    ['ly', ''], ['ed', ''], ['es', ''], ['er', ''], ['al', ''], ['s', ''],
    ['e', ''], ['y', '']
  ];

  function stemOnce(word) {
    for (let i = 0; i < RULES.length; i++) {
      const suffix = RULES[i][0], replacement = RULES[i][1];
      if (word.length <= suffix.length) continue;
      if (word.slice(-suffix.length) !== suffix) continue;
      const base = word.slice(0, -suffix.length);
      if (base.length < 3) continue;
      return base + replacement;
    }
    return word;
  }

  function stem(word) {
    if (IRREGULAR[word]) return IRREGULAR[word];
    let w = word;
    for (let i = 0; i < 6; i++) {
      const next = stemOnce(w);
      if (next === w) break;
      w = next;
      if (IRREGULAR[w]) return IRREGULAR[w];
    }
    return w;
  }

  function tokens(normalized) {
    const t = normalized.trim();
    return t ? t.split(' ') : [];
  }

  /* All words of the phrase appear close together, in any order.

     Spoken answers reorder and interleave: the rubric says "scapula stabilised"
     and the student says "stabilising the scapula"; the rubric says "flexion 180"
     and the answer reads "flexion 0 to 180 degrees". Requiring a contiguous
     phrase would fail both. The proximity window keeps it honest — the words
     have to be part of the same clause, not scattered across a paragraph. */
  function nearbyMatch(hayTokens, synTokens) {
    const positions = [];
    for (let i = 0; i < synTokens.length; i++) {
      const hits = [];
      for (let j = 0; j < hayTokens.length; j++) {
        if (hayTokens[j] === synTokens[i]) hits.push(j);
      }
      if (!hits.length) return false;      // a required word is simply absent
      positions.push(hits);
    }

    // Cheapest sufficient check: does some window contain one hit of every word?
    const window = synTokens.length + 5;
    const first = positions[0];
    for (let a = 0; a < first.length; a++) {
      let lo = first[a], hi = first[a], ok = true;
      for (let i = 1; i < positions.length; i++) {
        // nearest hit of word i to the anchor
        let best = null, bestDist = Infinity;
        for (let k = 0; k < positions[i].length; k++) {
          const d = Math.abs(positions[i][k] - first[a]);
          if (d < bestDist) { bestDist = d; best = positions[i][k]; }
        }
        if (best === null) { ok = false; break; }
        lo = Math.min(lo, best);
        hi = Math.max(hi, best);
      }
      if (ok && (hi - lo) <= window) return true;
    }
    return false;
  }

  function containsSynonym(haystack, hayTokens, hayStemTokens, synonym) {
    const syn = normalize(synonym).trim();
    if (!syn) return false;

    // Exact contiguous phrase first — cheapest and most precise.
    if (haystack.indexOf(' ' + syn + ' ') !== -1) return true;

    const synTokens = tokens(syn);
    if (!synTokens.length) return false;

    // Exact tokens, allowing reordering and small gaps.
    if (nearbyMatch(hayTokens, synTokens)) return true;

    // Same again on stems, so inflections count.
    return nearbyMatch(hayStemTokens, synTokens.map(stem));
  }

  /* score(answerText, card) -> { pct, hits, misses, band } */
  function score(answerText, card) {
    const keys = (card && card.key && card.key.length) ? card.key : [];
    const hay = normalize(answerText);
    const hayTokens = tokens(hay);
    const hayStemTokens = hayTokens.map(stem);

    if (!keys.length) {
      // No rubric on this card — fall back to "did they say anything real".
      const words = hay.trim() ? hay.trim().split(' ').length : 0;
      return { pct: words >= 8 ? 70 : words >= 3 ? 40 : 0, hits: [], misses: [], band: bandFor(words >= 8 ? 70 : 40), unscored: true };
    }

    const hits = [], misses = [];
    keys.forEach(function (entry) {
      const synonyms = String(entry).split('|');
      const got = synonyms.some(function (s) { return containsSynonym(hay, hayTokens, hayStemTokens, s); });
      (got ? hits : misses).push(synonyms[0]);
    });

    const pct = Math.round((hits.length / keys.length) * 100);
    return { pct: pct, hits: hits, misses: misses, band: bandFor(pct) };
  }

  function bandFor(pct) {
    const strict = Speech.getSettings().strict;
    const strongAt = strict ? 85 : 70;
    const partialAt = strict ? 55 : 40;
    if (pct >= strongAt) return 'strong';
    if (pct >= partialAt) return 'partial';
    return 'weak';
  }

  function verdictLabel(band) {
    return band === 'strong' ? 'Solid' : band === 'partial' ? 'Partly there' : 'Needs review';
  }

  /* Map a percentage onto an SM-2 quality value (0–5). */
  function toQuality(pct) {
    if (pct >= 90) return 5;
    if (pct >= 75) return 4;
    if (pct >= 55) return 3;
    if (pct >= 35) return 2;
    if (pct > 0)   return 1;
    return 0;
  }

  /* For flashcard voice grading: pull a grade word out of what was said. */
  function parseGradeWord(text) {
    const t = normalize(text);
    if (/\b(again|no|wrong|forgot|blank)\b/.test(t)) return 1;
    if (/\bhard|barely|struggl|tough\b/.test(t)) return 3;
    if (/\beasy|perfect|instant\b/.test(t)) return 5;
    if (/\bgood|got it|yes|correct|right\b/.test(t)) return 4;
    return null;
  }

  return { score, normalize, verdictLabel, toQuality, parseGradeWord };
})();
