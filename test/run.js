/* Test suite — run with `node test/run.js` (no dependencies).
 *
 * Three passes:
 *   1. unit tests for the scoring engine
 *   2. self-consistency: reciting a card's own model answer must score 100%
 *   3. discrimination: an unrelated answer must NOT score well
 */
'use strict';

const fs = require('fs');
const path = require('path');

global.window = global;
const ROOT = path.join(__dirname, '..');
require(path.join(ROOT, 'js/scoring.js'));
require(path.join(ROOT, 'js/srs.js'));
require(path.join(ROOT, 'content/_registry.js'));

const contentDir = path.join(ROOT, 'content');
fs.readdirSync(contentDir)
  .filter(f => f.endsWith('.js') && f !== '_registry.js')
  .sort()
  .forEach(f => require(path.join(contentDir, f)));

const { grade, matchCommand } = window.Scoring;
const SRS = window.SRS;

let pass = 0, fail = 0;
function check(name, got, want) {
  if (got === want) { pass++; }
  else { fail++; console.log(`  FAIL  ${name}\n          got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`); }
}

/* ── 1. scoring unit tests ─────────────────────────────────────────── */
console.log('scoring engine');

check('spoken number', grade('one hundred eighty degrees', ['180']).score, 1);
check('elided number', grade('zero to one eighty', ['180']).score, 1);
check('digits', grade('0 to 180 degrees', ['180']).score, 1);
check('near miss rejected', grade('one hundred seventy', ['180']).score, 0);
check('40 is not 45', grade('forty degrees', ['45']).score, 0);
check('comma number', grade('platelets under 20,000', ['20000']).score, 1);

check('abbreviation ER', grade('lateral rotation is lost first', ['external rotation']).score, 1);
check('acronym ACL', grade('the ACL is torn', ['anterior cruciate ligament']).score, 1);
check('acronym ROM', grade('full rom against gravity', ['full range of motion']).score, 1);

check('verb form', grade('the knee is flexed', ['knee flexion']).score, 1);
check('adverb form', grade('externally rotate the tibia', ['external rotation']).score, 1);
check('ion vs verb', grade('they extend the hip', ['hip extension']).score, 1);
check('double-s preserved', grade('needed to cross a street', ['crossing the street']).score, 1);
check('british spelling', grade('reduces oedema', ['edema']).score, 1);
check('possessive', grade("Tinel's sign is a tap", ['tinel tap']).score, 1);

const alt = ['soft|tissue approximation'];
check('alternative A', grade('it feels soft', alt).score, 1);
check('alternative B', grade('tissue approximation of the calf', alt).score, 1);
check('neither alternative', grade('it is hard and bony', alt).score, 0);

const g = grade('supraspinatus does abduction and infraspinatus external rotation',
  ['supraspinatus', 'infraspinatus', 'teres minor', 'subscapularis']);
check('partial credit', g.matched + '/' + g.total, '2/4');
check('missed points reported', g.missed.length, 2);

check('filler scores zero', grade('um so like basically you know', ['axillary nerve']).score, 0);
check('typo tolerated', grade('the supraspinatis tendon', ['supraspinatus']).score, 1);

const messy = grade(
  'um okay so a grade three is full range of motion against gravity but with no resistance at all',
  ['full range|full rom', 'against gravity', 'no resistance|without resistance', 'functional|threshold|antigravity']);
check('messy real answer', messy.matched, 3);

check('command skip', matchCommand('skip', { skip: ['skip'] }), 'skip');
check('command reveal', matchCommand('show me the answer', { reveal: ['show answer'] }), 'reveal');
check('long answer is not a command',
  matchCommand('the supraspinatus originates in the supraspinous fossa', { skip: ['skip'] }), null);

/* ── SRS ───────────────────────────────────────────────────────────── */
console.log('spaced repetition');
const now = Date.now();
let rec = SRS.review(null, 1, 70, now);
check('first pass schedules 1 day', rec.interval, 1);
rec = SRS.review(rec, 1, 70, now);
check('second pass schedules 6 days', rec.interval, 6);
const lapsed = SRS.review(rec, 0.2, 70, now);
check('failure resets interval', lapsed.interval, 1);
check('failure counts a lapse', lapsed.lapses, 1);
check('unseen card is due', SRS.isDue(null, now), true);
check('future card is not due', SRS.isDue({ due: now + 100000 }, now), false);

/* ── 2. content self-consistency ───────────────────────────────────── */
console.log('content');
const cards = window.PTV.decks.reduce((a, d) => a.concat(d.cards), []);
const seenIds = new Set();
let malformed = 0, dupes = 0, inconsistent = [];

cards.forEach(c => {
  if (seenIds.has(c.uid)) dupes++; else seenIds.add(c.uid);
  if (!c.q || !c.a || !Array.isArray(c.key) || !c.key.length) malformed++;
  const self = grade(c.a, c.key);
  if (self.score < 1) inconsistent.push(`${c.uid} (${Math.round(self.score * 100)}%) missing: ${self.missed.join(' / ')}`);
});

check('no duplicate card ids', dupes, 0);
check('no malformed cards', malformed, 0);
if (inconsistent.length) inconsistent.slice(0, 20).forEach(i => console.log('        ' + i));
check('every model answer covers its own key points', inconsistent.length, 0);

/* ── 3. discrimination ─────────────────────────────────────────────── */
let total = 0, falsePasses = 0;
cards.forEach((c, i) => {
  const other = cards[(i + 37) % cards.length];
  const s = grade(other.a, c.key).score;
  total += s;
  if (s >= 0.7) falsePasses++;
});
const meanFP = total / cards.length;
check('unrelated answers score low on average', meanFP < 0.1, true);
check('no unrelated answer reaches the pass threshold', falsePasses, 0);

/* ── summary ───────────────────────────────────────────────────────── */
console.log(`\n${window.PTV.decks.length} decks · ${cards.length} cards`);
console.log(`mean score of an unrelated answer: ${(meanFP * 100).toFixed(1)}%`);
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
