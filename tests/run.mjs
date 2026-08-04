/* Unit tests for the logic that decides whether you got the answer right and
   when you see the card again. Run with: npm test  (or: node tests/run.mjs)

   No framework — this repo has no dependencies and it should stay that way. */

// store.js reaches for localStorage at import time; stub it for Node.
const mem = new Map();
globalThis.localStorage = {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => mem.set(k, String(v)),
  removeItem: (k) => mem.delete(k),
  clear: () => mem.clear(),
};
globalThis.structuredClone ??= (v) => JSON.parse(JSON.stringify(v));

const { grade, normalize, deriveConcepts, gradeTeachback } = await import('../js/grading.js');
const srs = await import('../js/srs.js');
const { matchCommand, isBareCommand } = await import('../js/voicenav.js');
const { parseWorkbook, parseImport } = await import('../js/deck.js');

let passed = 0;
let failed = 0;
const failures = [];

function check(name, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (ok) passed += 1;
  else {
    failed += 1;
    failures.push(`${name}\n    expected: ${JSON.stringify(expected)}\n    actual:   ${JSON.stringify(actual)}`);
  }
}

function assert(name, condition, detail = '') {
  if (condition) passed += 1;
  else {
    failed += 1;
    failures.push(`${name}${detail ? `\n    ${detail}` : ''}`);
  }
}

/* ============================ normalize ============================ */

check('normalize lowercases and strips punctuation',
  normalize('Hawkins-Kennedy: 90°, internal rotation!'),
  'hawkins kennedy 90 degrees internal rotation');

check('normalize turns spoken numbers into digits',
  normalize('ninety degrees of abduction'),
  '90 degrees of abduct');

check('normalize collapses directional adverbs onto the adjective',
  normalize('translate the tibia anteriorly'),
  'translate the tibia anterior');

check('normalize treats "forward" as anterior',
  normalize('pull the tibia forward'),
  'pull the tibia anterior');

check('normalize repairs a mangled supraspinatus',
  normalize('the super spinatus tendon'),
  'the supraspinatus tendon');

check('normalize repairs "lock man" to lachman',
  normalize('the lock mans test'),
  'the lachman test');

check('normalize expands ACL',
  normalize('the ACL is torn'),
  'the anterior cruciate ligament is torn');

check('normalize treats "gate" as gait',
  normalize('an antalgic gate pattern'),
  'an antalgic gait pattern');

/* ============================= grading ============================= */

const lachman = {
  id: 'test-lachman',
  prompt: 'Describe the Lachman test.',
  answer: 'Knee flexed 20 to 30 degrees, translate the tibia anteriorly, soft end feel indicates an ACL tear.',
  concepts: [
    { label: '20-30 degrees', any: ['20 30 degrees', '20 to 30', '30 degrees'], required: true },
    { label: 'anterior translation', any: ['anterior translation', 'tibia anteriorly'], required: true },
    { label: 'soft end feel', any: ['soft end feel', 'mushy end feel'], required: true },
    { label: 'ACL', any: ['acl', 'anterior cruciate ligament'], required: true },
  ],
};

const full = grade(
  'you flex the knee to about 30 degrees and pull the tibia anteriorly, a soft end feel means the ACL is torn',
  lachman
);
check('a complete spoken answer scores 100', full.percent, 100);
assert('a complete answer is marked correct', full.correct === true);

const partial = grade('flex the knee about 30 degrees and pull the tibia forward', lachman);
check('a half answer scores 50', partial.percent, 50);
assert('a half answer is not correct', partial.correct === false);
check('the missed concepts are identified',
  partial.concepts.filter((c) => !c.hit).map((c) => c.label),
  ['soft end feel', 'ACL']);

const empty = grade('', lachman);
check('an empty answer scores 0', empty.percent, 0);
assert('an empty answer is flagged empty', empty.empty === true);
check('an empty answer suggests Again', empty.suggestedGrade, 0);

/* Speech-to-text robustness — the whole point of the alias table. */
const mangled = grade(
  'flex the knee to ninety degrees no sorry thirty degrees and translate the tibia anteriorly with a soft end feel for an A C L tear',
  lachman
);
check('spoken numbers and spelled-out ACL still score 100', mangled.percent, 100);

const supra = {
  id: 't2',
  prompt: 'q',
  answer: 'supraspinatus',
  concepts: [{ label: 'supraspinatus', any: ['supraspinatus'], required: true }],
};
assert('mangled "super spinatus" is credited', grade('the super spinatus tendon', supra).percent === 100);
assert('fuzzy match catches "supraspinatis"', grade('the supraspinatis is involved', supra).percent === 100);
assert('an unrelated muscle is not credited', grade('the biceps tendon', supra).percent === 0);

/* Bonus concepts lift the score but can't carry a blank answer. */
const withBonus = {
  id: 't3',
  prompt: 'q',
  answer: 'a',
  concepts: [
    { label: 'required one', any: ['impingement'], required: true },
    { label: 'required two', any: ['painful arc'], required: true },
    { label: 'bonus one', any: ['supraspinatus'], required: false },
  ],
};
assert('bonus alone does not pass', grade('supraspinatus', withBonus).percent === 0);
assert('a bonus concept lifts a partial score',
  grade('impingement of the supraspinatus', withBonus).percent >
  grade('impingement', withBonus).percent);
assert('a bonus concept cannot push past 100',
  grade('impingement with a painful arc of the supraspinatus', withBonus).percent === 100);

/* Strict mode demands everything. */
assert('strict mode fails a 3-of-4 answer',
  grade('30 degrees, tibia anteriorly, soft end feel', lachman, { strict: true }).correct === false);
assert('non-strict passes the same 3-of-4 answer',
  grade('30 degrees, tibia anteriorly, soft end feel, acl', lachman, { strict: false }).correct === true);

/* Cards with no hand-written concepts still grade against something. */
const auto = deriveConcepts('The gluteus medius stabilizes the pelvis during single limb stance.');
assert('concepts are derived when none are supplied', auto.length > 0, `got ${auto.length}`);
assert('derived concepts skip filler words',
  auto.every((c) => !['the', 'during'].includes(c.label)));

const noConcepts = { id: 't4', prompt: 'q', answer: 'The gluteus medius stabilizes the pelvis.', concepts: [] };
assert('an answer matching the model text scores well',
  grade('the gluteus medius stabilizes the pelvis', noConcepts).percent >= 80);

/* Grade suggestions map onto the four buttons sensibly. */
check('a perfect answer suggests Easy', grade(
  '30 degrees, tibia anteriorly, soft end feel, acl tear', lachman).suggestedGrade, 3);
check('a half answer suggests Hard', partial.suggestedGrade, 1);

/* Teach-back reports coverage rather than pass/fail. */
const tb = gradeTeachback('I would flex the knee about 30 degrees and pull the tibia anteriorly', lachman);
check('teach-back reports concepts covered', tb.covered, 2);
check('teach-back reports the total', tb.totalConcepts, 4);
assert('teach-back counts words', tb.wordCount > 5, `got ${tb.wordCount}`);

/* ============================ voice nav ============================ */

check('"next" is recognised', matchCommand('next'), 'next');
check('"go on" is recognised as next', matchCommand('go on'), 'next');
check('"say that again" is repeat, not grade-again', matchCommand('say that again'), 'repeat');
check('"repeat" is repeat', matchCommand('repeat that'), 'repeat');
check('"I don\'t know" is skip', matchCommand("i don't know"), 'skip');
check('"easy" is a grade', matchCommand('that was easy'), 'grade-easy');
check('"got it" is grade-good', matchCommand('got it'), 'grade-good');
check('unrelated speech matches nothing', matchCommand('the supraspinatus tendon inserts on the greater tubercle'), null);

assert('a bare "next" is treated as a command', isBareCommand('next') === true);
assert('a long answer containing "right" is not a command',
  isBareCommand('the right shoulder shows a positive hawkins test') === false);
assert('empty input is not a command', isBareCommand('') === false);

/* ========================== workbook parser ========================== */

const wb = parseWorkbook(`# Topic: Knee

Q: What makes up the unhappy triad?
A: The ACL, the MCL and the medial meniscus.
* anterior cruciate | ACL
* medial collateral | MCL
* medial meniscus
? valgus force
source: Workbook p.88

Q: Name the quadriceps muscles.
A: Rectus femoris, vastus lateralis, vastus medialis, vastus intermedius.
teachback
`);

check('the parser finds both cards', wb.cards.length, 2);
check('the parser reports no errors', wb.errors.length, 0);
check('the topic header is applied', wb.cards[0].topic, 'Knee');
check('required and optional concepts are separated',
  wb.cards[0].concepts.map((c) => c.required), [true, true, true, false]);
check('pipe-separated wordings become alternatives',
  wb.cards[0].concepts[0].any, ['anterior cruciate', 'ACL']);
check('the source line is captured', wb.cards[0].source, 'Workbook p.88');
check('the teachback marker sets the card type', wb.cards[1].type, 'teachback');

const wbMulti = parseWorkbook(`Q: A question
that wraps onto a second line
A: An answer that also
wraps onto a second line
`);
check('a wrapped question is joined', wbMulti.cards[0].prompt, 'A question that wraps onto a second line');
check('a wrapped answer is joined', wbMulti.cards[0].answer, 'An answer that also wraps onto a second line');

const wbBad = parseWorkbook('Q: A question with no answer\n');
check('a card missing its answer is reported', wbBad.errors.length, 1);
check('and is not added', wbBad.cards.length, 0);

const asJson = parseImport('{"topic":"From JSON","cards":[{"prompt":"p","answer":"a"}]}');
check('JSON decks import too', asJson.cards.length, 1);
check('the JSON topic is applied', asJson.cards[0].topic, 'From JSON');

/* ============================== SRS ============================== */

const NOW = 1700000000000;
const DAY = 86400000;

mem.clear();
let s = srs.review('c1', srs.GRADE.GOOD, NOW);
check('first Good schedules one day out', s.interval, 1);
s = srs.review('c1', srs.GRADE.GOOD, NOW);
check('second Good schedules four days out', s.interval, 4);
s = srs.review('c1', srs.GRADE.GOOD, NOW);
check('third Good multiplies by the ease factor', s.interval, 10);

mem.clear();
srs.review('c2', srs.GRADE.GOOD, NOW);
srs.review('c2', srs.GRADE.GOOD, NOW);
const beforeLapse = srs.stateFor('c2');
const lapsed = srs.review('c2', srs.GRADE.AGAIN, NOW);
assert('Again drops the interval under a day', lapsed.interval < 1, `got ${lapsed.interval}`);
assert('Again lowers the ease factor', lapsed.ease < beforeLapse.ease);
check('Again records a lapse', lapsed.lapses, 1);
assert('Again brings the card back inside the session',
  lapsed.due - NOW < 60 * 60 * 1000, `due in ${(lapsed.due - NOW) / 60000} min`);

mem.clear();
const easy = srs.review('c3', srs.GRADE.EASY, NOW);
assert('Easy schedules further out than Good', easy.interval > 1, `got ${easy.interval}`);
assert('Easy raises the ease factor', easy.ease > 2.5);

mem.clear();
const hard = srs.review('c4', srs.GRADE.HARD, NOW);
assert('Hard lowers the ease factor', hard.ease < 2.5);

mem.clear();
// Ease should never fall below the floor, no matter how many lapses.
for (let i = 0; i < 30; i += 1) srs.review('c5', srs.GRADE.AGAIN, NOW);
assert('the ease factor has a floor of 1.3', srs.stateFor('c5').ease >= 1.3,
  `got ${srs.stateFor('c5').ease}`);

mem.clear();
// And intervals should never run past the cap.
let capped = null;
for (let i = 0; i < 40; i += 1) capped = srs.review('c6', srs.GRADE.EASY, NOW);
assert('intervals are capped at 240 days', capped.interval <= 240, `got ${capped.interval}`);

/* Due selection */
mem.clear();
const deck = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
check('unseen cards are all due', srs.dueCards(deck, { now: NOW }).length, 3);

srs.review('a', srs.GRADE.GOOD, NOW);   // due in 1 day
srs.review('b', srs.GRADE.AGAIN, NOW);  // due in 10 minutes
const dueNow = srs.dueCards(deck, { now: NOW });
check('a card scheduled a day out is not due now', dueNow.some((c) => c.id === 'a'), false);
check('a lapsed card is due within the hour', srs.dueCards(deck, { now: NOW + 20 * 60000 }).some((c) => c.id === 'b'), true);
check('lapsed cards sort ahead of unseen ones',
  srs.dueCards(deck, { now: NOW + DAY * 2 })[0].id, 'b');

check('the limit is respected', srs.dueCards(deck, { now: NOW + DAY * 2, limit: 2 }).length, 2);

/* Counts and mastery */
mem.clear();
const counts0 = srs.counts(deck, NOW);
check('an untouched deck counts every card as due', counts0.due, 3);
check('and none as seen', counts0.seen, 0);
check('mastery of an untouched deck is zero', srs.mastery(deck), 0);

check('describeInterval renders minutes', srs.describeInterval(10 / 1440), 'in 10 min');
check('describeInterval renders days', srs.describeInterval(4), 'in 4 days');
check('describeInterval renders a single day', srs.describeInterval(1), 'in 1 day');
check('describeInterval renders months', srs.describeInterval(90), 'in 3 months');

/* ============================== report ============================== */

console.log(`\n${passed} passed, ${failed} failed\n`);
if (failures.length) {
  console.log('FAILURES:');
  for (const f of failures) console.log(`  ✗ ${f}`);
  process.exit(1);
}
console.log('All tests passed.');
