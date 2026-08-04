global.window = global;
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
['00-core','01-intro-u4','02-u5-u8','03-u9-u10','04-u11-u13']
  .forEach(f => require(path.join(ROOT, 'js/data', f + '.js')));
// Store is referenced by scoring only via opts, so a stub is enough
global.Store = { settings: {} };
eval(fs.readFileSync(path.join(ROOT, 'js/scoring.js'), 'utf8') + '\nglobal.Scoring = Scoring;');

let pass = 0, fail = 0;
function t(name, cond, extra) {
  if (cond) { pass++; } else { fail++; console.log('  FAIL:', name, extra === undefined ? '' : extra); }
}
const Q = id => CES.questions.find(q => q.id === id);

// --- a good spoken answer should score high ---
let r = Scoring.score(Q('u1-3'),
  "the five regions are cervical which has seven, thoracic twelve, lumbar five, " +
  "the sacrum has five fused and the coccyx four fused");
t('u1-3 full answer >= 85', r.pct >= 85, r.pct);

// --- partial answer scores partway ---
r = Scoring.score(Q('u1-3'), "cervical seven and thoracic twelve");
t('u1-3 partial between 25 and 70', r.pct > 25 && r.pct < 70, r.pct);

// --- unrelated answer scores near zero ---
r = Scoring.score(Q('u1-3'), "I have absolutely no idea what the answer is here");
t('u1-3 wrong answer = 0', r.pct === 0, r.pct);

// --- digits and number words are interchangeable ---
const a = Scoring.score(Q('u3-10'), "31 pairs, cervical 8, thoracic 12, lumbar 5, sacral 5, coccygeal 1").pct;
const b = Scoring.score(Q('u3-10'), "thirty one pairs, cervical eight, thoracic twelve, lumbar five, sacral five, coccygeal one").pct;
t('digits == words', a === b, a + ' vs ' + b);

// --- AND-of-groups: a point needs BOTH parts ---
r = Scoring.score(Q('u1-2'), "the axial and appendicular skeletons");
t('u1-2 names only, no counts, scores low', r.pct < 50, r.pct);
r = Scoring.score(Q('u1-2'), "axial has 80 bones and appendicular has 126 bones, 206 total");
t('u1-2 names plus counts scores high', r.pct >= 85, r.pct);

// --- speech-recognition spelling variants normalise ---
r = Scoring.score(Q('u9-3'), "the scapula thoracic joint has no capsule or ligaments, the scapula just glides on the ribcage held only by muscle so there is no passive stability and weakness changes position");
t('scapulo-thoracic variant matches', r.pct >= 60, r.pct);

// --- bonus points lift but never penalise ---
const qb = Q('u1-2');
t('u1-2 has a bonus key', qb.keys.some(k => k.bonus));
r = Scoring.score(qb, "axial 80 appendicular 126");
t('missing bonus still reaches 100', r.pct === 100, r.pct);

// --- empty transcript ---
r = Scoring.score(Q('u5-3'), "");
t('empty flagged', r.empty && r.pct === 0);

// --- spoken feedback names what was missed ---
r = Scoring.score(Q('u1-3'), "cervical seven");
const fb = Scoring.speakableFeedback(r);
t('feedback mentions missed points', /missed/i.test(fb), fb.slice(0,90));

// --- British/American spelling ---
const us = Scoring.score(Q('u12-2'), "the nervous system stabilizes the area").pct;
const uk = Scoring.score(Q('u12-2'), "the nervous system stabilises the area").pct;
t('stabilise == stabilize', us === uk, us + ' vs ' + uk);

// --- no key point can ever be unmatchable (bad regex) ---
let broken = [];
CES.questions.forEach(q => q.keys.forEach(k => k.groups.forEach(g => g.forEach(alt => {
  try { new RegExp(alt); } catch (e) { broken.push(q.id + ' :: ' + alt); }
}))));
t('all alternatives are valid regex', broken.length === 0, broken.slice(0,5));

// --- every question's own model answer should score respectably against its keys ---
let weak = [];
CES.questions.forEach(q => {
  const s = Scoring.score(q, q.answer);
  if (s.pct < 60) weak.push(q.id + ' ' + s.pct + '% missing: ' +
    s.misses.filter(m=>!m.bonus).map(m=>m.label).slice(0,3).join(' | '));
});
t('model answers self-score >= 60%', weak.length === 0, '\n   ' + weak.slice(0,12).join('\n   '));

// --- command detection ---
t('detects skip', Speech_detect("skip") === 'skip');
t('detects repeat', Speech_detect("repeat") === 'repeat');
t('long answer is not a command', Speech_detect("next I would stop the set and reduce the load for them") === null);
function Speech_detect(transcript) {
  const COMMANDS = {
    repeat: ['repeat','say again','again please','one more time','what was that'],
    skip:   ['skip','next','next question','move on','pass'],
    answer: ['answer','show answer','tell me the answer',"i don't know",'no idea','give me the answer'],
    stop:   ['stop','pause','stop listening','hold on','wait']
  };
  const t = ' ' + String(transcript||'').toLowerCase().replace(/[^a-z'\s]/g,' ').replace(/\s+/g,' ').trim() + ' ';
  if (t.trim().split(' ').length > 6) return null;
  for (const n in COMMANDS) if (COMMANDS[n].some(p => t.indexOf(' '+p+' ') !== -1)) return n;
  return null;
}

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
