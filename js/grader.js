/* Keyword-concept grader.
   Everything runs in the browser: no network, no API key. The trade-off is that
   scoring checks whether you *said the key terms*, not whether your reasoning was
   sound. That's deliberate — exam recall is largely vocabulary — but it's why the
   self-rating, not the score, drives the review schedule. */
(function (global) {
  'use strict';

  const NUM_WORDS = {
    zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5', six: '6',
    seven: '7', eight: '8', nine: '9', ten: '10', eleven: '11', twelve: '12',
    thirteen: '13', fourteen: '14', fifteen: '15', sixteen: '16', seventeen: '17',
    eighteen: '18', nineteen: '19', twenty: '20', thirty: '30', forty: '40',
    fifty: '50', sixty: '60', seventy: '70', eighty: '80', ninety: '90',
    hundred: '100', 'thirty-one': '31', 'thirty one': '31'
  };

  // Speech-to-text mangles anatomy constantly. These are the corrections that
  // actually showed up in testing, not a general-purpose medical dictionary.
  const HOMOPHONES = [
    [/\bsad ?a?g?ital\b|\bsagital\b|\bsagitle\b|\bsadge ?it ?al\b/g, 'sagittal'],
    [/\bglen ?o ?humoral\b|\bglenohumoral\b/g, 'glenohumeral'],
    [/\bscap ?u ?la ?thoracic\b/g, 'scapulothoracic'],
    [/\bscapular? humeral\b/g, 'scapulohumeral'],
    [/\bproprio ?reception\b|\bproprioseption\b/g, 'proprioception'],
    [/\bdorsi ?flection\b|\bdorsiflection\b/g, 'dorsiflexion'],
    [/\bplantar ?flection\b/g, 'plantarflexion'],
    [/\bval ?gus\b|\bvalgas\b|\bvalgis\b/g, 'valgus'],
    [/\bvarus\b|\bvarous\b/g, 'varus'],
    [/\bgolgi tendonorgan\b|\bgoldy tendon\b|\bgolgy tendon\b/g, 'golgi tendon'],
    [/\bhennemans?\b|\bhenneman'?s\b|\bhenimans?\b/g, 'henneman'],
    [/\bilio ?psoas\b|\billiopsoas\b/g, 'iliopsoas'],
    [/\bso ?as\b(?! muscle)/g, 'psoas'],
    [/\btensor fasciae? lat[ae]e?\b|\btensor fascia lot[ae]\b/g, 'tensor fascia latae'],
    [/\bt f l\b|\btee eff ell\b/g, 'tfl'],
    [/\bnew?ro ?plasticity\b/g, 'neuroplasticity'],
    [/\bnew?ron\b/g, 'neuron'],
    [/\bin ?ter ?neuron\b/g, 'interneuron'],
    [/\bacetabula[rl]\b/g, 'acetabular'],
    [/\bsub ?occipitals?\b/g, 'suboccipital'],
    [/\bpectoral ?is\b/g, 'pectoralis'],
    [/\bser ?atus\b|\bserratus? anterior\b/g, 'serratus anterior'],
    [/\bquadru ?ped\b/g, 'quadruped'],
    [/\blumbo ?pelvic\b/g, 'lumbopelvic'],
    [/\bdi ?a ?phrag ?matic\b/g, 'diaphragmatic'],
    [/\bfashia\b|\bfascha\b/g, 'fascia'],
    [/\bcapsul[ea]\b/g, 'capsule'],
    [/\bligamint\b/g, 'ligament'],
    [/\bl e f s\b/g, 'lefs'],
    [/\bu e f i\b/g, 'uefi'],
    [/\bg t o\b/g, 'gto'],
    [/\bl t p\b/g, 'ltp'],
    [/\br o m\b/g, 'rom'],
    [/\bc n s\b/g, 'cns'],
    [/\bp n s\b/g, 'pns'],
    [/\bg h joint\b|\bg h\b/g, 'gh'],
    [/\bs t joint\b/g, 'st'],
    [/\bt spine\b|\bt-spine\b|\bthoracic-spine\b/g, 'thoracic spine']
  ];

  // Cheap suffix stemmer — enough to make "stabilize/stability/stabilizing" agree.
  function stem(w) {
    if (w.length <= 4) return w;
    return w
      .replace(/(ies)$/, 'y')
      .replace(/(sses|shes|ches|xes)$/, '')
      .replace(/([^s])s$/, '$1')
      .replace(/(ically|ically)$/, 'ic')
      .replace(/(ation|ations)$/, 'at')
      .replace(/(ising|izing)$/, 'iz')
      .replace(/(ised|ized)$/, 'iz')
      .replace(/(ing)$/, '')
      .replace(/(ed)$/, '')
      .replace(/(ly)$/, '')
      .replace(/(ity|ities)$/, '')
      .replace(/(ness)$/, '');
  }

  function normalize(text) {
    let t = ' ' + String(text || '').toLowerCase() + ' ';
    t = t.replace(/[‘’“”]/g, "'");
    t = t.replace(/[^a-z0-9'\-\s]/g, ' ');
    t = t.replace(/\s+/g, ' ');
    HOMOPHONES.forEach(([re, to]) => { t = t.replace(re, to); });
    // number words -> digits, so "seven" and "7" both count
    Object.keys(NUM_WORDS).forEach((w) => {
      t = t.replace(new RegExp('\\b' + w + '\\b', 'g'), NUM_WORDS[w]);
    });
    t = t.replace(/\s+/g, ' ');
    return t;
  }

  function stemmed(normText) {
    return ' ' + normText.trim().split(' ').map(stem).join(' ') + ' ';
  }

  /* A phrase matches when every one of its words appears in the answer.
     Word order is ignored on purpose — people say "the spine's thoracic region"
     for "thoracic spine" and shouldn't lose the point for it. */
  function phraseHit(phrase, normText, stemText, strictness) {
    const norm = normalize(phrase).trim();
    if (!norm) return false;
    if (normText.includes(' ' + norm + ' ')) return true;

    const words = norm.split(' ').filter(Boolean);
    if (!words.length) return false;

    if (strictness === 'strict') {
      return words.every((w) => normText.includes(' ' + w + ' '));
    }

    const stems = words.map(stem);
    const everyStem = stems.every((s) => stemText.includes(' ' + s + ' ') || stemText.includes(' ' + s));
    if (everyStem) return true;

    if (strictness === 'loose' && words.length > 1) {
      // credit partial phrases: "long-term potentiation" for "long term potentiation ltp"
      const need = Math.max(1, Math.ceil(words.length * 0.6));
      const got = stems.filter((s) => stemText.includes(s)).length;
      return got >= need;
    }
    return false;
  }

  /* concept = { label, any: [...phrases] }  — hit if ANY phrase matches.
     Optional concept.all = [...] — every phrase must match. */
  function conceptHit(concept, normText, stemText, strictness) {
    if (concept.all && concept.all.length) {
      return concept.all.every((p) => phraseHit(p, normText, stemText, strictness));
    }
    const list = concept.any || [concept.label];
    return list.some((p) => phraseHit(p, normText, stemText, strictness));
  }

  function grade(question, spoken, strictness) {
    const strict = strictness || 'normal';
    const normText = normalize(spoken);
    const stemText = stemmed(normText);
    const words = normText.trim().split(' ').filter(Boolean);
    const concepts = question.concepts || [];

    const results = concepts.map((c) => ({
      label: c.label,
      hit: conceptHit(c, normText, stemText, strict)
    }));

    const hits = results.filter((r) => r.hit).length;
    const total = results.length || 1;
    let pct = Math.round((hits / total) * 100);

    // Guard against an empty or one-word answer scoring on a lucky substring.
    if (words.length < 3) pct = Math.min(pct, words.length === 0 ? 0 : 20);

    let verdict, detail;
    if (words.length === 0) {
      verdict = 'Nothing recorded';
      detail = 'Try the mic again, or switch to typing.';
    } else if (pct >= 85) {
      verdict = 'Nailed it';
      detail = `You hit ${hits} of ${total} key points.`;
    } else if (pct >= 60) {
      verdict = 'Solid, with gaps';
      detail = `${hits} of ${total} key points — the missing ones are below.`;
    } else if (pct >= 30) {
      verdict = 'Partial recall';
      detail = `${hits} of ${total} key points. Read the model answer aloud, then say it back.`;
    } else {
      verdict = 'Needs another pass';
      detail = `${hits} of ${total} key points. Worth re-reading this section.`;
    }

    return { pct, hits, total, results, verdict, detail, wordCount: words.length };
  }

  /* Rating the grader suggests, which the user can override. */
  function suggestedRating(pct) {
    if (pct >= 85) return 4;
    if (pct >= 60) return 3;
    if (pct >= 30) return 2;
    return 1;
  }

  global.Grader = { grade, normalize, suggestedRating };
})(window);
