/* ============================================================
   SCORING — grade a spoken answer against an item's key points
   ------------------------------------------------------------
   Deliberately generous. Speech-to-text mangles clinical terms,
   and a false "you missed it" is far more discouraging than a
   false "you got it" — the self-grade buttons are the real
   source of truth.
   ============================================================ */

window.Scoring = (function () {

  /* Spoken numbers -> digits, so "one twenty over eighty" can match "120". */
  const NUMBER_WORDS = {
    zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5',
    six: '6', seven: '7', eight: '8', nine: '9', ten: '10',
    eleven: '11', twelve: '12', thirteen: '13', fourteen: '14',
    fifteen: '15', sixteen: '16', seventeen: '17', eighteen: '18',
    nineteen: '19', twenty: '20', thirty: '30', forty: '40', fourty: '40',
    fifty: '50', sixty: '60', seventy: '70', eighty: '80', ninety: '90',
    hundred: '100',
  };

  /* Common speech-to-text mishearings of clinical vocabulary. */
  const CORRECTIONS = [
    [/\bsee (\d)\b/g,            'c$1'],    // "see five"  -> c5
    [/\bel (\d)\b/g,             'l$1'],    // "el four"   -> l4
    [/\bes (\d)\b/g,             's$1'],    // "es one"    -> s1
    [/\bplantar flexion\b/g,     'plantarflexion'],
    [/\bdorsi flexion\b/g,       'dorsiflexion'],
    [/\bglute med\b/g,           'gluteus medius'],
    [/\bquad\b/g,                'quadriceps'],
    [/\blat\b/g,                 'latissimus'],
    [/\bit band\b/g,             'iliotibial band'],
    [/\bay c l\b/g,              'acl'],
    [/\ba c l\b/g,               'acl'],
    [/\bp c l\b/g,               'pcl'],
    [/\bm m t\b/g,               'mmt'],
    [/\br o m\b/g,               'rom'],
    [/\bd t r\b/g,               'dtr'],
  ];

  const TENS = '20|30|40|50|60|70|80|90';

  function normalize(text) {
    let t = ' ' + String(text || '').toLowerCase() + ' ';

    t = t.replace(/[^\w\s.]/g, ' ');          // keep decimals (98.6)
    t = t.replace(/\s+/g, ' ');

    // Word-numbers to digits FIRST, so the corrections below (which look for
    // digits) can fire on "see five" as readily as on "c5".
    t = t.replace(/\b[a-z]+\b/g, w => NUMBER_WORDS[w] || w);

    // Reassemble spoken compound numbers.
    // "one hundred" -> 100.  Runs first so it claims the trailing 100.
    t = t.replace(/\b([1-9]) 100\b/g, (_, d) => String(d * 100));
    // "ninety eight" -> 98. The lookahead stops "sixty, one hundred"
    // ("60 1 100") from collapsing into "61 100".
    t = t.replace(new RegExp(`\\b(${TENS}) ([1-9])\\b(?! ?\\d)`, 'g'),
                  (_, a, b) => String(+a + +b));
    // "ninety eight point six" -> 98.6
    t = t.replace(/\b(\d+) point (\d+)\b/g, '$1.$2');

    for (const [re, sub] of CORRECTIONS) t = t.replace(re, sub);

    // "c 5" -> "c5" so root levels match however they're spoken.
    t = t.replace(/\b([clts]) (\d)/g, '$1$2');

    return ' ' + t.trim() + ' ';
  }

  /* Light stemming so "abducts"/"abduction"/"abduct" collapse together. */
  function stem(word) {
    return word
      .replace(/(ations|ation|ates|ate|ing|ions|ion|es|s)$/, '')
      .replace(/(ted|ded|ed)$/, '');
  }

  function stemPhrase(phrase) {
    return phrase.split(' ').filter(Boolean).map(stem).join(' ');
  }

  /**
   * Does the spoken text contain this phrase?
   * Multi-word phrases match if MOST of their words appear (order-free),
   * because people rarely repeat a definition verbatim.
   */
  function phraseHit(spokenNorm, phrase) {
    const p = normalize(phrase).trim();
    if (!p) return false;

    if (spokenNorm.includes(' ' + p + ' ')) return true;

    const spokenStem = ' ' + stemPhrase(spokenNorm.trim()) + ' ';
    const pStem = stemPhrase(p);
    if (spokenStem.includes(' ' + pStem + ' ')) return true;

    const words = pStem.split(' ').filter(w => w.length > 2);
    if (words.length < 2) {
      // Single short token (like "c5" or "60") must appear as its own word.
      return new RegExp('\\b' + escapeRe(pStem) + '\\b').test(spokenStem);
    }

    const hits = words.filter(w => spokenStem.includes(w)).length;
    return hits / words.length >= 0.7;
  }

  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  /**
   * Grade a spoken answer.
   * Returns { score, hit: [...], missed: [...], total }
   * where hit/missed hold the first (canonical) synonym of each point.
   */
  function grade(spoken, item) {
    const groups = item.points || [];
    if (!groups.length) return { score: null, hit: [], missed: [], total: 0 };

    const norm = normalize(spoken);
    const hit = [], missed = [];

    for (const group of groups) {
      const syns = Array.isArray(group) ? group : [group];
      const got = syns.some(s => phraseHit(norm, s));
      (got ? hit : missed).push(syns[0]);
    }

    return {
      score: groups.length ? hit.length / groups.length : null,
      hit, missed,
      total: groups.length,
    };
  }

  /* Map a 0–1 score to an SM-2 quality rating (0–5). */
  function scoreToQuality(score) {
    if (score == null) return 3;
    if (score >= 0.85) return 5;
    if (score >= 0.70) return 4;
    if (score >= 0.50) return 3;
    if (score >= 0.30) return 2;
    if (score > 0)     return 1;
    return 0;
  }

  function verdict(score) {
    if (score == null) return { label: 'Answered', tone: 'mid' };
    if (score >= 0.85) return { label: 'Strong recall', tone: 'good' };
    if (score >= 0.60) return { label: 'Mostly there', tone: 'mid' };
    if (score >= 0.30) return { label: 'Partial', tone: 'mid' };
    return { label: 'Needs work', tone: 'bad' };
  }

  return { normalize, grade, scoreToQuality, verdict };
})();
