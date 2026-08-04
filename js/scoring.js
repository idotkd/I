/* ============================================================
   Scoring — match a spoken answer against a question's key points.

   A key point holds one or more `groups`. Each group is a list of
   alternatives. A group is satisfied if ANY of its alternatives appears in
   the transcript; the point is earned only if EVERY group is satisfied.
   That lets a point require two ideas together ("cervical" AND "seven")
   while staying tolerant about how either one is worded.
   ============================================================ */

const Scoring = (function () {

  /* Words speech recognition renders inconsistently, or that clients say a
     dozen ways. Normalising these first means the curriculum only has to list
     one spelling. */
  const SUBS = [
    [/\bstabilise/g, 'stabilize'], [/\bstabilis/g, 'stabiliz'],
    [/\bmobilise/g, 'mobilize'],   [/\bmobilis/g, 'mobiliz'],
    [/\bcentre/g, 'center'],       [/\bbehaviour/g, 'behavior'],
    [/\bfibre/g, 'fiber'],         [/\banaesthes/g, 'anesthes'],
    [/\bgeneralis/g, 'generaliz'], [/\borganis/g, 'organiz'],
    [/\bcatastrophis/g, 'catastrophiz'],
    /* speech-to-text mangles these anatomy terms fairly predictably */
    [/\bscapula[- ]?thoracic\b/g, 'scapulothoracic'],
    [/\bscapulo[- ]?thoracic\b/g, 'scapulothoracic'],
    [/\bscapula[- ]?humeral\b/g, 'scapulohumeral'],
    [/\bgleno[- ]?humeral\b/g, 'glenohumeral'],
    [/\bpatella[- ]?femoral\b/g, 'patellofemoral'],
    [/\bcortico[- ]?spinal\b/g, 'corticospinal'],
    [/\bintra[- ]?abdominal\b/g, 'intra abdominal'],
    [/\bmid[- ]?brain\b/g, 'midbrain'],
    [/\bgolgi tendon\b/g, 'golgi'],
    [/\bg\.?t\.?o\.?\b/g, 'gto'],
    [/\bt[- ]spine\b/g, 't spine'],
    [/\bi\.?t\.? band\b/g, 'it band'],
    [/\bq[- ]angle\b/g, 'q angle'],
    [/\bl\.?e\.?f\.?s\.?\b/g, 'lefs'],
    [/\bu\.?e\.?f\.?i\.?\b/g, 'uefi'],
  ];

  /* Spoken numbers → digits, so "seven" and "7" both match either form. */
  const NUMBERS = {
    one:1, two:2, three:3, four:4, five:5, six:6, seven:7, eight:8, nine:9,
    ten:10, eleven:11, twelve:12, thirteen:13, fourteen:14, fifteen:15,
    sixteen:16, seventeen:17, eighteen:18, nineteen:19, twenty:20,
    thirty:30, forty:40, fifty:50, sixty:60, seventy:70, eighty:80,
    ninety:90, hundred:100
  };

  function normalize(text) {
    let t = ' ' + String(text || '').toLowerCase() + ' ';
    t = t.replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
    t = t.replace(/[^a-z0-9'\s-]/g, ' ');   // keep apostrophes and hyphens
    t = t.replace(/-/g, ' ');
    SUBS.forEach(([re, to]) => { t = t.replace(re, to); });
    t = t.replace(/\s+/g, ' ');
    /* append digit forms of any spoken numbers so both spellings are present */
    const extra = [];
    Object.keys(NUMBERS).forEach(w => {
      if (new RegExp('\\b' + w + '\\b').test(t)) extra.push(String(NUMBERS[w]));
    });
    return t + (extra.length ? ' ' + extra.join(' ') + ' ' : '');
  }

  function escapeRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /* An alternative may be a plain phrase ("rotator cuff") or contain regex
     metacharacters we deliberately support (".*", "|" is split earlier).
     We treat `.` `*` `\` as intentional regex and escape everything else. */
  function altToRegex(alt, strict) {
    const looksLikeRegex = /[.*\\]/.test(alt);
    const body = looksLikeRegex ? alt : escapeRe(alt);
    /* allow a trailing plural/verb inflection unless strict mode is on */
    const tail = strict ? '' : "(?:s|es|ed|ing|'s)?";
    return new RegExp('(?:^|\\s)' + body + tail + '(?=\\s|$)');
  }

  function groupHit(group, text, strict) {
    return group.some(alt => {
      try { return altToRegex(alt, strict).test(text); }
      catch (e) { return text.indexOf(alt) !== -1; }
    });
  }

  /* Score a transcript against a question.
     Returns { pct, hits, misses, core, coreHit, bonusHit, verdict } */
  function score(question, transcript, opts) {
    opts = opts || {};
    const text = normalize(transcript);
    const hits = [], misses = [];

    (question.keys || []).forEach(point => {
      const got = point.groups.every(g => groupHit(g, text, opts.strict));
      (got ? hits : misses).push(point);
    });

    const core      = (question.keys || []).filter(p => !p.bonus);
    const coreHit   = hits.filter(p => !p.bonus).length;
    const bonusHit  = hits.filter(p => p.bonus).length;

    /* Core points are the denominator. Bonus points can only add — they top
       the score up toward 100 but never drag it down when missed. */
    let pct;
    if (core.length === 0) {
      pct = hits.length ? 100 : 0;
    } else {
      const base  = coreHit / core.length;
      const lift  = bonusHit * (0.5 / core.length);   // each bonus ≈ half a core point
      pct = Math.min(100, Math.round((base + lift) * 100));
    }

    let verdict;
    if (pct >= 85)      verdict = 'Nailed it';
    else if (pct >= 65) verdict = 'Solid';
    else if (pct >= 40) verdict = 'Partway there';
    else if (pct > 0)   verdict = 'Needs another pass';
    else                verdict = 'Not yet';

    return {
      pct, hits, misses, verdict,
      coreTotal: core.length, coreHit, bonusHit,
      empty: text.trim().length < 3
    };
  }

  /* Spoken feedback for hands-free mode — short, because it's read aloud. */
  function speakableFeedback(result) {
    if (result.empty) return "I didn't catch anything.";
    const missedCore = result.misses.filter(p => !p.bonus);
    let out = result.verdict + '. ' + result.coreHit + ' of ' + result.coreTotal + ' key points. ';
    if (missedCore.length === 0) {
      out += 'You covered everything.';
    } else if (missedCore.length <= 3) {
      out += 'You missed: ' + missedCore.map(p => p.label).join('; ') + '.';
    } else {
      out += 'The main things you missed were: ' +
             missedCore.slice(0, 3).map(p => p.label).join('; ') +
             '; and ' + (missedCore.length - 3) + ' more.';
    }
    return out;
  }

  return { score, normalize, speakableFeedback };
})();
