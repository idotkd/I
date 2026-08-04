/* scoring.js — grades a spoken answer against a card's key points.
 *
 * A key point is a string. Alternatives are separated by "|" — any one of them
 * counts as a hit:
 *     "axillary nerve|axillary"
 * An alternative matches when every content word in it appears in what the
 * learner said (order-independent, fuzzy on word endings). Speech recognition
 * is messy, so we normalise hard before comparing.
 */
(function (global) {
  'use strict';

  /* ── number words → digits ─────────────────────────────────────────────
     Speech APIs are wildly inconsistent: "one hundred eighty", "a hundred
     eighty", "180". Normalising to digits makes all of them compare equal. */
  const UNITS = {
    zero:0, one:1, two:2, three:3, four:4, five:5, six:6, seven:7, eight:8,
    nine:9, ten:10, eleven:11, twelve:12, thirteen:13, fourteen:14,
    fifteen:15, sixteen:16, seventeen:17, eighteen:18, nineteen:19
  };
  const TENS = {
    twenty:20, thirty:30, forty:40, fourty:40, fifty:50,
    sixty:60, seventy:70, eighty:80, ninety:90
  };

  function wordsToNumbers(tokens) {
    const out = [];
    let acc = null;          // running total for the current number phrase
    let pending = false;     // have we consumed at least one number word?

    const flush = () => {
      if (pending) { out.push(String(acc)); acc = null; pending = false; }
    };

    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (t in UNITS) {
        // "one eighty" is 180, not 1 then 80 — handled by the TENS branch.
        acc = (acc || 0) + UNITS[t]; pending = true;
      } else if (t in TENS) {
        if (pending && acc < 10) acc = acc * 100 + TENS[t]; // "one eighty" → 180
        else acc = (acc || 0) + TENS[t];
        pending = true;
      } else if (t === 'hundred') {
        acc = (acc || 1) * 100; pending = true;
      } else if (t === 'thousand') {
        acc = (acc || 1) * 1000; pending = true;
      } else if (t === 'and' && pending) {
        // "a hundred and eighty" — swallow, keep accumulating
      } else if ((t === 'a' || t === 'an') && (tokens[i + 1] === 'hundred' || tokens[i + 1] === 'thousand')) {
        acc = 1; pending = true;
      } else {
        flush();
        out.push(t);
      }
    }
    flush();
    return out;
  }

  /* ── domain synonyms ──────────────────────────────────────────────────
     Left side is what might be said; right side is the canonical form used
     on both the transcript and the key point, so either phrasing matches. */
  const SYNONYMS = {
    // planes / directions
    'lateral rotation':'external rotation', 'medial rotation':'internal rotation',
    'er':'external rotation', 'ir':'internal rotation',
    'abd':'abduction', 'add':'adduction',
    'df':'dorsiflexion', 'pf':'plantarflexion', 'plantar flexion':'plantarflexion',
    'inv':'inversion', 'ev':'eversion',
    'flex':'flexion', 'ext':'extension',
    'ant':'anterior', 'post':'posterior', 'sup':'superior', 'inf':'inferior',
    'prox':'proximal', 'dist':'distal',
    'bilat':'bilateral', 'contra':'contralateral', 'ipsi':'ipsilateral',
    // structures
    'acl':'anterior cruciate ligament', 'pcl':'posterior cruciate ligament',
    'mcl':'medial collateral ligament', 'lcl':'lateral collateral ligament',
    'atfl':'anterior talofibular ligament',
    'ac joint':'acromioclavicular joint', 'sc joint':'sternoclavicular joint',
    'gh joint':'glenohumeral joint', 'si joint':'sacroiliac joint',
    'tfcc':'triangular fibrocartilage complex',
    'its':'infraspinatus teres minor subscapularis',
    // measurement / practice
    'rom':'range of motion', 'aarom':'active assisted range of motion',
    'arom':'active range of motion', 'prom':'passive range of motion',
    'mmt':'manual muscle test', 'wb':'weight bearing', 'wbat':'weight bearing as tolerated',
    'nwb':'non weight bearing', 'pwb':'partial weight bearing', 'ttwb':'toe touch weight bearing',
    'ther ex':'therapeutic exercise', 'hep':'home exercise program',
    'adls':'activities of daily living', 'adl':'activities of daily living',
    'dme':'durable medical equipment', 'ot':'occupational therapy',
    'poc':'plan of care', 'd c':'discharge', 'dc':'discharge',
    // cardio / vitals
    'hr':'heart rate', 'bp':'blood pressure', 'rr':'respiratory rate',
    'rpe':'rate of perceived exertion', 'bpm':'beats per minute',
    'spo2':'oxygen saturation', 'sats':'oxygen saturation', 'o2 sat':'oxygen saturation',
    'mets':'metabolic equivalents', 'met':'metabolic equivalent',
    'hrmax':'maximum heart rate', 'max hr':'maximum heart rate',
    'copd':'chronic obstructive pulmonary disease',
    'chf':'congestive heart failure', 'mi':'myocardial infarction',
    'dvt':'deep vein thrombosis', 'pe':'pulmonary embolism',
    // neuro
    'cn':'cranial nerve', 'cns':'central nervous system', 'pns':'peripheral nervous system',
    'sci':'spinal cord injury', 'tbi':'traumatic brain injury', 'cva':'cerebrovascular accident',
    'ms':'multiple sclerosis', 'als':'amyotrophic lateral sclerosis',
    'umn':'upper motor neuron', 'lmn':'lower motor neuron',
    'dtr':'deep tendon reflex', 'dtrs':'deep tendon reflex',
    'loc':'level of consciousness', 'bppv':'benign paroxysmal positional vertigo',
    // outcome measures
    'tug':'timed up and go', 'bbs':'berg balance scale', 'fgа':'functional gait assessment',
    '6mwt':'six minute walk test', '10mwt':'ten meter walk test',
    'mcid':'minimal clinically important difference',
    'mdc':'minimal detectable change', 'fim':'functional independence measure',
    // misc
    'deg':'degrees', 'degree':'degrees', 'secs':'seconds', 'sec':'seconds',
    'mins':'minutes', 'min':'minutes', 'reps':'repetitions', 'rep':'repetitions',
    'x':'times', 'w':'with', 'w/':'with', 'pt':'physical therapy',
    'y o':'year old', 'yo':'year old', 'hx':'history', 'dx':'diagnosis',
    'tx':'treatment', 'rx':'prescription', 'sx':'symptoms', 'fx':'fracture',
    'r':'right', 'l':'left', 'b':'bilateral',
    'rice':'rest ice compression elevation',
    'us':'ultrasound', 'estim':'electrical stimulation', 'e stim':'electrical stimulation',
    'tens':'transcutaneous electrical nerve stimulation',
    'nmes':'neuromuscular electrical stimulation'
  };

  // Words that carry no meaning for matching — dropped from both sides.
  const STOP = new Set([
    'a','an','the','of','to','in','on','at','is','are','was','were','be','been',
    'and','or','it','its','this','that','these','those','as','by','for','from',
    'with','into','you','your','i','we','they','he','she','him','her','them',
    'do','does','did','can','could','would','should','will','shall','may','might',
    'um','uh','er','ah','like','okay','ok','so','well','just','really','basically',
    'kind','sort','maybe','think','know','mean','lets','let','gonna','wanna',
    'about','also','then','there','here','some','any','all','very','more','most'
  ]);

  /* Suffix rules, tried in order — only the FIRST match is applied. Chaining
     them all would over-strip: "extension" would lose "ion" and then "s" and
     land on "exten", which no longer meets "extend". */
  const SUFFIXES = [
    [/(ications|ication)$/, 'ic'],
    [/(ities|ity)$/, 'it'],
    [/(ions|ion)$/, ''],
    [/(ings|ing)$/, ''],
    [/(ers|er|ors|or)$/, ''],
    [/(es|ed)$/, ''],
    [/([^s])s$/, '$1'],     // plural s, but not the double-s of "cross"/"loss"
    [/(al|ic)$/, '']
  ];

  /** Collapse a word to a crude stem so "flexion"/"flexing"/"flexed" all agree.
   *  The trailing-e strip is what makes "rotate" and "rotation" meet in the
   *  middle at "rotat"; the -ly strip does the same for "externally". */
  function stem(w) {
    if (w.length <= 4) return w;
    let s = w;
    if (s.length > 5) s = s.replace(/ly$/, '');
    for (const [re, to] of SUFFIXES) {
      if (re.test(s)) { s = s.replace(re, to); break; }
    }
    s = s.replace(/e$/, '');
    return s.length >= 3 ? s : w;
  }

  function normalize(text) {
    let s = ' ' + String(text || '').toLowerCase() + ' ';

    // British → American spellings, so either side of a comparison matches.
    s = s
      .replace(/oedema/g, 'edema')
      .replace(/haem/g, 'hem')
      .replace(/aemi/g, 'emi')
      .replace(/ischaem/g, 'ischem')
      .replace(/oesophag/g, 'esophag')
      .replace(/paediatr/g, 'pediatr')
      .replace(/anaesthe/g, 'anesthe')
      .replace(/(centi|milli|kilo)?metre/g, '$1meter');

    s = s
      .replace(/[‘’]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/(\d),(\d)/g, '$1$2')   // 20,000 → 20000, before punctuation is stripped
      .replace(/[–—]/g, ' ')      // en/em dash → space
      .replace(/(\d)\s*[-–]\s*(\d)/g, '$1 to $2')
      .replace(/(\d)\s*°/g, '$1 degrees')
      .replace(/(\d)\s*%/g, '$1 percent')
      .replace(/'/g, '')                     // patient's → patients, Tinel's → tinels
      .replace(/[^\w\s/]/g, ' ')
      .replace(/\//g, ' ')
      .replace(/\s+/g, ' ');

    // Multi-word synonyms first (they'd be broken by tokenisation otherwise).
    for (const [from, to] of Object.entries(SYNONYMS)) {
      if (from.includes(' ')) {
        s = s.split(' ' + from + ' ').join(' ' + to + ' ');
      }
    }

    let tokens = s.trim().split(' ').filter(Boolean);
    tokens = tokens.map(t => (SYNONYMS[t] || t));
    tokens = tokens.join(' ').split(' ');       // synonyms may expand to phrases
    tokens = wordsToNumbers(tokens);
    tokens = tokens.filter(t => t && !STOP.has(t));

    return tokens.map(stem).filter(Boolean);
  }

  /** Levenshtein, bailing out early once we exceed `max`. */
  function within(a, b, max) {
    if (a === b) return true;
    if (Math.abs(a.length - b.length) > max) return false;
    const prev = new Array(b.length + 1);
    const cur = new Array(b.length + 1);
    for (let j = 0; j <= b.length; j++) prev[j] = j;
    for (let i = 1; i <= a.length; i++) {
      cur[0] = i;
      let best = i;
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (cur[j] < best) best = cur[j];
      }
      if (best > max) return false;
      for (let j = 0; j <= b.length; j++) prev[j] = cur[j];
    }
    return prev[b.length] <= max;
  }

  /** Is `word` present in `bag`, allowing for small transcription slips? */
  function hasWord(bag, word) {
    if (bag.has(word)) return true;
    // Numbers must match exactly — "40" and "45" are different answers.
    if (/^\d+$/.test(word)) return false;
    const tol = word.length <= 5 ? 0 : word.length <= 8 ? 1 : 2;
    if (!tol) return false;
    for (const w of bag) {
      if (/^\d+$/.test(w)) continue;
      if (within(word, w, tol)) return true;
    }
    return false;
  }

  /**
   * Grade a transcript against a list of key points.
   * @returns {{score:number, hits:boolean[], missed:string[], matched:number, total:number}}
   */
  function grade(transcript, keyPoints) {
    const said = new Set(normalize(transcript));
    const points = (keyPoints || []).filter(Boolean);

    const hits = points.map(point => {
      // Any alternative satisfies the point.
      return point.split('|').some(alt => {
        const need = normalize(alt);
        if (!need.length) return false;
        return need.every(w => hasWord(said, w));
      });
    });

    const matched = hits.filter(Boolean).length;
    const total = points.length;
    const score = total ? matched / total : (said.size ? 1 : 0);

    return {
      score,
      hits,
      matched,
      total,
      missed: points.filter((_, i) => !hits[i])
    };
  }

  /** Did the learner say one of a small set of control words? */
  function matchCommand(transcript, commands) {
    const said = normalize(transcript);
    if (!said.length || said.length > 4) return null;   // long utterance = an answer
    for (const [name, phrases] of Object.entries(commands)) {
      for (const p of phrases) {
        const need = normalize(p);
        if (need.length && need.every(w => said.includes(w))) return name;
      }
    }
    return null;
  }

  global.Scoring = { grade, normalize, matchCommand, stem };
})(window);
