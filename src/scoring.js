/* ---------------------------------------------------------------
   PTScore — grades a spoken answer against a card's key concepts.

   Speech-to-text mangles clinical vocabulary constantly, so scoring
   is deliberately forgiving:
     · numerals and number-words are unified ("5" == "five")
     · a small medical homophone table fixes common mis-hearings
     · each keyword is a synonym set; any member scores the point
     · near-misses match by edit distance, so "supraspinatous"
       still counts for "supraspinatus"
----------------------------------------------------------------*/
window.PTScore = (function () {

  /* Words the recogniser reliably mangles in a clinical context.
     Left = what it hears, right = what you meant. */
  const HOMOPHONES = {
    'ilium': 'ileum', 'ileum': 'ileum',
    'psoas': 'psoas', 'so as': 'psoas', 'sowas': 'psoas',
    'perineal': 'peroneal', 'peroneal': 'peroneal', 'fibular': 'peroneal',
    'thoracic': 'thoracic', 'thorassic': 'thoracic',
    'sacroiliac': 'sacroiliac', 'sacral iliac': 'sacroiliac', 's i': 'sacroiliac',
    'a c l': 'acl', 'acl': 'acl', 'anterior cruciate': 'acl',
    'p c l': 'pcl', 'pcl': 'pcl',
    'r o m': 'rom', 'rom': 'rom',
    'm m t': 'mmt',
    'a d l': 'adl', 'adls': 'adl',
    'dorsiflexion': 'dorsiflexion', 'door siflexion': 'dorsiflexion',
    'valgus': 'valgus', 'volgus': 'valgus',
    'varus': 'varus', 'verus': 'varus',
    'genu': 'genu', 'jenu': 'genu',
    'gluteus': 'gluteus', 'glute': 'gluteus', 'glutes': 'gluteus',
    'quadratus': 'quadratus',
    'latissimus': 'latissimus', 'lat': 'latissimus',
    'subscapularis': 'subscapularis',
    'infraspinatus': 'infraspinatus',
    'supraspinatus': 'supraspinatus',
    'teres': 'teres',
    'trendelenburg': 'trendelenburg', 'trendelenberg': 'trendelenburg',
    'proprioception': 'proprioception',
    'eccentric': 'eccentric', 'concentric': 'concentric',
    'isometric': 'isometric',
    'contraindication': 'contraindication',
    'degrees': 'degrees', 'degree': 'degrees'
  };

  const NUMBER_WORDS = {
    zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5',
    six: '6', seven: '7', eight: '8', nine: '9', ten: '10',
    eleven: '11', twelve: '12', fifteen: '15', twenty: '20',
    thirty: '30', forty: '40', fourty: '40', fifty: '50', sixty: '60',
    seventy: '70', eighty: '80', ninety: '90', hundred: '100',
    first: '1', second: '2', third: '3', fourth: '4', fifth: '5'
  };

  /* Filler that shouldn't dilute a match. */
  const STOP = new Set([
    'a','an','the','is','are','was','were','of','to','in','on','at','for','with',
    'and','or','but','it','its','this','that','these','those','be','been','being',
    'um','uh','like','so','well','okay','ok','you','know','i','think','maybe',
    'basically','actually','just','kind','sort'
  ]);

  function normalize(text) {
    let s = String(text || '').toLowerCase();

    s = s.replace(/[’']/g, '')              // don't split contractions
         .replace(/[^a-z0-9\s]/g, ' ')      // punctuation → space
         .replace(/\s+/g, ' ')
         .trim();

    // Multi-word homophone fixes have to run before tokenising — and they
    // must respect word boundaries, or "s i" rewrites the middle of
    // "supraspinatous infraspinatous" into a single mangled token.
    Object.keys(HOMOPHONES).forEach(function (k) {
      if (k.indexOf(' ') === -1) return;
      s = s.replace(new RegExp('\\b' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'g'),
                    HOMOPHONES[k]);
    });

    const tokens = s.split(' ').map(function (w) {
      if (NUMBER_WORDS[w]) return NUMBER_WORDS[w];
      if (HOMOPHONES[w]) return HOMOPHONES[w];
      return w;
    });

    return tokens.join(' ');
  }

  function tokenize(text, keepStopwords) {
    return normalize(text).split(' ').filter(function (w) {
      if (!w) return false;
      if (!keepStopwords && STOP.has(w)) return false;
      return true;
    });
  }

  /* Levenshtein, capped — we only care about "close enough". */
  function editDistance(a, b) {
    if (a === b) return 0;
    if (Math.abs(a.length - b.length) > 3) return 99;

    let prev = [];
    for (let j = 0; j <= b.length; j++) prev[j] = j;

    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      }
      prev = cur;
    }
    return prev[b.length];
  }

  /* Directional terms whose opposite is only a letter or two away.
     "abduction" and "adduction" differ by one character and mean
     opposite things, so edit distance must never bridge them — marking
     a student correct for saying the reverse of the answer is worse
     than not scoring at all.

     Grouping into families lets morphological variants still match
     ("internal" ≈ "internally") while keeping opposites apart. */
  const FAMILIES = {
    int:    ['internal', 'internally'],
    ext:    ['external', 'externally'],
    abd:    ['abduction', 'abduct', 'abducts', 'abducted', 'abducting', 'abductor', 'abductors'],
    add:    ['adduction', 'adduct', 'adducts', 'adducted', 'adducting', 'adductor', 'adductors'],
    inv:    ['inversion', 'invert', 'inverts', 'inverted', 'inverting'],
    eve:    ['eversion', 'evert', 'everts', 'everted', 'everting'],
    flx:    ['flexion', 'flex', 'flexes', 'flexed', 'flexing', 'flexor', 'flexors'],
    exn:    ['extension', 'extend', 'extends', 'extended', 'extending', 'extensor', 'extensors'],
    dfx:    ['dorsiflexion', 'dorsiflex', 'dorsiflexes', 'dorsiflexor', 'dorsiflexors'],
    pfx:    ['plantarflexion', 'plantarflex', 'plantarflexes', 'plantarflexors'],
    sup:    ['supination', 'supinate', 'supinates', 'supinated'],
    pro:    ['pronation', 'pronate', 'pronates', 'pronated'],
    varus:  ['varus'],
    valgus: ['valgus'],
    ccav:   ['concave'],
    ccvx:   ['convex'],
    aff:    ['afferent'],
    eff:    ['efferent'],
    ecc:    ['eccentric', 'eccentrically'],
    con:    ['concentric', 'concentrically'],
    ipsi:   ['ipsilateral', 'ipsilaterally'],
    cont:   ['contralateral', 'contralaterally'],
    prox:   ['proximal', 'proximally'],
    dist:   ['distal', 'distally'],
    med:    ['medial', 'medially'],
    lat:    ['lateral', 'laterally'],
    ant:    ['anterior', 'anteriorly'],
    post:   ['posterior', 'posteriorly'],
    supr:   ['superior', 'superiorly'],
    infr:   ['inferior', 'inferiorly'],
    agon:   ['agonist'],
    antag:  ['antagonist'],
    sys:    ['systolic'],
    dia:    ['diastolic'],
    hyper:  ['hypertonia', 'hypertonic', 'hypertonicity', 'hyperreflexia', 'hyperactive'],
    hypo:   ['hypotonia', 'hypotonic', 'hypotonicity', 'hyporeflexia', 'hypoactive'],
    insp:   ['inspiration', 'inspire', 'inhale', 'inhalation', 'inhales', 'inspiratory'],
    expr:   ['expiration', 'expire', 'exhale', 'exhalation', 'exhales', 'expiratory'],

    /* Anatomy has the same trap: these differ by two or three characters
       and name different muscles and different nerves. */
    supsp:  ['supraspinatus', 'supraspinatous', 'supraspinous'],
    infsp:  ['infraspinatus', 'infraspinatous', 'infraspinous'],
    supsc:  ['suprascapular'],
    subsc:  ['subscapular', 'subscapularis', 'subscapulars'],
    infsc:  ['infrascapular'],
    supcon: ['supracondylar'],
    infcon: ['infracondylar'],
    epicon: ['epicondyle', 'epicondylar', 'epicondylitis']
  };

  const FAMILY_OF = (function () {
    const map = {};
    Object.keys(FAMILIES).forEach(function (fam) {
      FAMILIES[fam].forEach(function (word) { map[word] = fam; });
    });
    return map;
  })();

  /* Tolerance scales with word length: short words must be exact,
     long clinical terms get some slack. */
  function fuzzyEqual(a, b, strict) {
    if (a === b) return true;
    if (strict) return false;

    const fa = FAMILY_OF[a], fb = FAMILY_OF[b];
    if (fa || fb) {
      // Same family → morphological variant, accept. Otherwise these are
      // directional opposites (or one is), so demand an exact match.
      return !!fa && fa === fb;
    }

    const len = Math.min(a.length, b.length);
    if (len < 4) return false;
    const allowed = len <= 6 ? 1 : (len <= 10 ? 2 : 3);
    return editDistance(a, b) <= allowed;
  }

  /* Longest common subsequence length, comparing fuzzily. Order-aware,
     so word sequence distinguishes otherwise-identical options. */
  function lcsLength(a, b) {
    const rows = a.length, cols = b.length;
    let prev = new Array(cols + 1).fill(0);

    for (let i = 1; i <= rows; i++) {
      const cur = [0];
      for (let j = 1; j <= cols; j++) {
        cur[j] = fuzzyEqual(a[i - 1], b[j - 1], false)
          ? prev[j - 1] + 1
          : Math.max(prev[j], cur[j - 1]);
      }
      prev = cur;
    }
    return prev[cols];
  }

  /* Does `said` contain the phrase `phrase`? Words must appear in
     order but not necessarily adjacent — people pad their speech. */
  function containsPhrase(saidTokens, phrase, strict) {
    const want = tokenize(phrase, true).filter(function (w) { return !STOP.has(w); });
    if (!want.length) return false;

    let cursor = 0;
    for (let i = 0; i < want.length; i++) {
      let found = -1;
      for (let j = cursor; j < saidTokens.length; j++) {
        if (fuzzyEqual(saidTokens[j], want[i], strict)) { found = j; break; }
      }
      if (found === -1) return false;
      cursor = found + 1;
    }
    return true;
  }

  /* Token positions where `spec` (a "a|b" synonym set) occurs. */
  function positionsOf(saidTokens, spec, strict) {
    const alts = String(spec).split('|')
      .map(function (s) { return normalize(s).split(' ')[0]; })
      .filter(Boolean);

    const out = [];
    saidTokens.forEach(function (tok, i) {
      const hit = alts.some(function (alt) { return fuzzyEqual(tok, alt, strict); });
      if (hit) out.push(i);
    });
    return out;
  }

  /* Did they recite an ordered list in the right order? Returns
     'ok', 'wrong-order', or 'unknown' when a term is missing and
     ordinary keyword scoring already covers the gap. */
  function checkSequence(saidTokens, seq, strict) {
    const present = seq.every(function (t) {
      return positionsOf(saidTokens, t, strict).length > 0;
    });
    if (!present) return 'unknown';

    let cursor = -1;
    for (let i = 0; i < seq.length; i++) {
      const next = positionsOf(saidTokens, seq[i], strict).filter(function (p) {
        return p > cursor;
      })[0];
      if (next === undefined) return 'wrong-order';
      cursor = next;
    }
    return 'ok';
  }

  /* Did they attach the right attribute to each structure? English puts
     the structure before its action — "subscapularis internally rotates",
     "upper fibres elevate" — so each attribute term is assigned to the
     nearest anchor *preceding* it, and flagged if that is not the anchor
     it belongs to.

     Bare proximity does not work here: in "infraspinatus and teres minor
     externally rotate" the attribute sits four words from its own anchor
     and one word from the previous clause's, which reads as a swap when
     it is nothing of the sort. Requiring the anchor to come first also
     makes the check conservative — an attribute mentioned before any
     anchor is simply not judged. */
  function checkPairs(saidTokens, pairs, strict) {
    /* A position claimed by two different anchors is ambiguous — drop it
       rather than let the last writer win and invent a swap. */
    const claims = {};
    pairs.forEach(function (pair, idx) {
      positionsOf(saidTokens, pair[0], strict).forEach(function (p) {
        if (!claims[p]) claims[p] = [];
        if (claims[p].indexOf(idx) === -1) claims[p].push(idx);
      });
    });

    const anchorAt = {};
    Object.keys(claims).forEach(function (p) {
      if (claims[p].length === 1) anchorAt[p] = claims[p][0];
    });

    const anchors = Object.keys(anchorAt).map(Number).sort(function (a, b) {
      return a - b;
    });

    // With fewer than two structures named there is nothing to confuse.
    if (anchors.length < 2) return [];

    const swapped = [];

    pairs.forEach(function (pair, idx) {
      positionsOf(saidTokens, pair[1], strict).forEach(function (pos) {
        let owner = -1;
        anchors.forEach(function (a) { if (a < pos) owner = a; });
        if (owner === -1) return;             // nothing precedes it — no verdict

        if (anchorAt[owner] !== idx) {
          const name = pairs[anchorAt[owner]][0].split('|')[0];
          if (swapped.indexOf(name) === -1) swapped.push(name);
        }
      });
    });

    return swapped;
  }

  /**
   * Grade a spoken answer.
   * @returns {{score:number, hits:string[], misses:string[], detail:object[],
   *            issue:?string}}
   */
  function grade(said, card, opts) {
    opts = opts || {};
    const strict = !!opts.strict;
    const saidTokens = tokenize(said, true);
    const groups = card.keywords || [];

    if (!groups.length) {
      // No keywords authored — fall back to overlap with the model answer.
      const answerTokens = tokenize(card.answer || '');
      if (!answerTokens.length) return { score: 0, hits: [], misses: [], detail: [] };
      let overlap = 0;
      answerTokens.forEach(function (w) {
        if (saidTokens.some(function (s) { return fuzzyEqual(s, w, strict); })) overlap++;
      });
      return {
        score: Math.min(1, overlap / Math.max(3, answerTokens.length * 0.6)),
        issue: null, hits: [], misses: [], detail: []
      };
    }

    const detail = groups.map(function (group) {
      const matched = group.some(function (variant) {
        return containsPhrase(saidTokens, variant, strict);
      });
      return { label: group[0], hit: matched, required: group[0].charAt(0) === '!' };
    });

    const hits = detail.filter(function (d) { return d.hit; });

    // Keywords marked "!" are the spine of the answer and count double;
    // unmarked ones are enrichment. Without this, a card with one core
    // concept and six supporting details punishes a correct-but-terse
    // answer as hard as a wrong one.
    let earned = 0, possible = 0;
    detail.forEach(function (d) {
      const weight = d.required ? 2 : 1;
      possible += weight;
      if (d.hit) earned += weight;
    });

    let score = possible ? earned / possible : 0;

    // Missing a required concept caps the score however much else was said.
    if (detail.some(function (d) { return d.required && !d.hit; })) {
      score = Math.min(score, 0.75);
    }

    /* Keyword hits alone can't tell whether an ordered list was recited
       backwards, or whether the right attributes were attached to the
       right structures. Cards can declare `sequence` and `pairs` to have
       those checked, and getting them wrong caps the score — saying all
       the right words in the wrong arrangement is not recall. */
    let issue = null;

    if (card.sequence && card.sequence.length) {
      if (checkSequence(saidTokens, card.sequence, strict) === 'wrong-order') {
        issue = 'Right concepts, wrong order.';
        score = Math.min(score, 0.5);
      }
    }

    if (card.pairs && card.pairs.length) {
      const swapped = checkPairs(saidTokens, card.pairs, strict);
      if (swapped.length) {
        issue = 'Check your attributions — that looks swapped around ' +
                swapped.join(' and ') + '.';
        score = Math.min(score, 0.4);
      }
    }

    return {
      score: score,
      issue: issue,
      hits: hits.map(function (d) { return d.label.replace(/^!/, ''); }),
      misses: detail.filter(function (d) { return !d.hit; })
                    .map(function (d) { return d.label.replace(/^!/, ''); }),
      detail: detail.map(function (d) {
        return { label: d.label.replace(/^!/, ''), hit: d.hit };
      })
    };
  }

  /* Which multiple-choice option did they say? Accepts "B",
     "the second one", or the option text itself. */
  function matchChoice(said, choices) {
    const norm = normalize(said);
    const letters = ['a', 'b', 'c', 'd', 'e', 'f'];
    const ordinals = ['1', '2', '3', '4', '5', '6'];

    // "option b", "letter b", "b", "answer is b"
    const letterHit = norm.match(/\b(?:option|letter|answer|choice)?\s*([a-f])\b/);
    if (letterHit && letters.indexOf(letterHit[1]) < choices.length) {
      // Guard against a stray "a" that's just an article.
      if (letterHit[1] !== 'a' || /\b(?:option|letter|answer|choice)\s*a\b|^a$/.test(norm)) {
        return letters.indexOf(letterHit[1]);
      }
    }

    const ordHit = norm.match(/\b([1-6])\b/);
    if (ordHit && ordinals.indexOf(ordHit[1]) < choices.length) {
      return ordinals.indexOf(ordHit[1]);
    }

    // Otherwise match the spoken text against each option's wording.
    // This has to be order-aware: distractors are often the same words
    // in a different sequence ("ER then abduction then IR" vs
    // "IR then abduction then ER"), and a bag-of-words scorer ties.
    const saidTokens = tokenize(said);
    if (!saidTokens.length) return -1;

    let best = -1, bestScore = 0;
    choices.forEach(function (choice, i) {
      const words = tokenize(choice);
      if (!words.length) return;
      const ratio = lcsLength(saidTokens, words) / words.length;
      if (ratio > bestScore) { bestScore = ratio; best = i; }
    });

    return bestScore >= 0.5 ? best : -1;
  }

  function verdictFor(score) {
    if (score >= 0.8) return { label: 'Nailed it', cls: 'good' };
    if (score >= 0.5) return { label: 'Partial recall', cls: 'mid' };
    if (score > 0)    return { label: 'Thin — say more', cls: 'bad' };
    return { label: 'Missed it', cls: 'bad' };
  }

  return {
    grade: grade,
    matchChoice: matchChoice,
    normalize: normalize,
    tokenize: tokenize,
    verdictFor: verdictFor
  };
})();
