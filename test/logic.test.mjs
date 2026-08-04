import assert from 'node:assert/strict';
import { parseContent } from '../js/parser.js';
import { gradeAnswer, gradeRecitation, gradeTeachBack } from '../js/grade.js';
import { review, freshState, qualityFromScore, buildQueue } from '../js/srs.js';
import { tokenize, contentTokens, tokensMatch } from '../js/text.js';

let pass = 0, fail = 0;
const t = (name, fn) => { try { fn(); pass++; console.log('  ok  ' + name); }
  catch (e) { fail++; console.log('FAIL  ' + name + '\n      ' + e.message); } };

console.log('\n-- text --');
t('collapses number words', () => assert.deepEqual(tokenize('five reps'), ['5','repetition']));
t('collapses multiword synonym', () => assert.ok(tokenize('the prime mover').includes('agonist')));
t('synonym: overactive/tight', () => {
  assert.deepEqual(contentTokens('tight'), contentTokens('overactive'));
});
t('fuzzy matches ASR slips', () => assert.ok(tokensMatch('hypertrophy','hypertrofy')));
t('rejects unrelated short words', () => assert.ok(!tokensMatch('flex','face')));

console.log('\n-- parser: Q/A --');
t('parses Q/A pairs', () => {
  const { cards, strategy } = parseContent(`Q: What are the 5 phases of the OPT model?
A: Stabilization endurance; strength endurance; hypertrophy; maximal strength; power

Q: What is reciprocal inhibition?
A: The simultaneous relaxation of one muscle to allow the agonist to contract.`);
  assert.equal(cards.length, 2, 'expected 2 cards, got ' + cards.length);
  assert.equal(strategy, 'question-and-answer pairs');
  assert.equal(cards[0].points.length, 5);
});

console.log('\n-- parser: definitions --');
t('parses term: definition lines', () => {
  const { cards } = parseContent(`Concentric: the shortening phase of a muscle action.
Eccentric: the lengthening phase, where the muscle decelerates a load.
Isometric: no visible change in muscle length under tension.`);
  assert.equal(cards.length, 3);
  assert.equal(cards[0].type, 'def');
  assert.equal(cards[0].prompt, 'Concentric');
});

console.log('\n-- parser: headed lists --');
t('turns a headed bullet list into a recall card', () => {
  const { cards } = parseContent(`Planes of Motion
- Sagittal: flexion and extension
- Frontal: abduction and adduction
- Transverse: rotation`);
  const list = cards.find(c => c.type === 'list');
  assert.ok(list, 'expected a list card, got types: ' + cards.map(c=>c.type));
  assert.equal(list.points.length, 3);
  assert.match(list.prompt, /3/);
});

console.log('\n-- parser: fallbacks --');
t('never loses a paste', () => {
  const { cards } = parseContent('Some loose thought about training that has no structure at all.');
  assert.ok(cards.length >= 1);
});
t('handles empty input', () => assert.equal(parseContent('   ').cards.length, 0));

console.log('\n-- grading --');
t('full spoken answer scores high', () => {
  const r = gradeAnswer(
    'Stabilization endurance; strength endurance; hypertrophy; maximal strength; power',
    'stabilization endurance then strength endurance then hypertrophy then maximal strength and power');
  assert.ok(r.percent >= 90, 'got ' + r.percent);
  assert.equal(r.verdict, 'strong');
});
t('partial answer flags what was missed', () => {
  const r = gradeAnswer(
    'Stabilization endurance; strength endurance; hypertrophy; maximal strength; power',
    'stabilization endurance and strength endurance');
  assert.ok(r.percent > 20 && r.percent < 70, 'got ' + r.percent);
  assert.ok(r.missed.length >= 2);
});
t('empty answer scores zero', () => assert.equal(gradeAnswer('anything at all here','').percent, 0));
t('synonyms count as correct', () => {
  const r = gradeAnswer('The agonist is the prime mover.', 'the prime mover does the work');
  assert.ok(r.percent >= 50, 'got ' + r.percent);
});
t('required term caps the score', () => {
  const r = gradeAnswer('Glycolysis breaks down glucose.', 'it breaks down glucose', { required: ['glycolysis'] });
  assert.ok(r.score <= 0.5);
  assert.equal(r.requiredMissing.length, 1);
});

console.log('\n-- recitation --');
t('exact recitation is 100%', () => {
  assert.equal(gradeRecitation('origin is the iliac crest','origin is the iliac crest').percent, 100);
});
t('missing words are reported', () => {
  const r = gradeRecitation('flexion extension rotation abduction', 'flexion extension');
  assert.ok(r.missing.length === 2, 'missing: ' + JSON.stringify(r.missing));
  assert.ok(r.percent < 60);
});

console.log('\n-- teach-back --');
t('detects rambling', () => {
  const r = gradeTeachBack('Glycolysis produces ATP anaerobically from glucose.',
    ('so basically um you know the thing is that when you work out your body kind of does a thing where it ' +
     'makes energy somehow and it is really important for training and stuff like that i think ').repeat(3));
  assert.equal(r.rambling, true);
});
t('covering the material is never rambling', () => {
  const r = gradeTeachBack('Glycolysis produces ATP anaerobically from glucose.',
    ('glycolysis produces atp anaerobically from glucose which is to say it makes energy without oxygen ' +
     'and that matters a great deal when you are training hard for any length of time at all really ').repeat(3));
  assert.ok(r.spokenWordCount > 80);
  assert.equal(r.rambling, false);
});

console.log('\n-- srs --');
t('good answers push the interval out', () => {
  let s = freshState();
  s = review(s, 5); assert.equal(s.interval, 1);
  s = review(s, 5); assert.equal(s.interval, 4);
  s = review(s, 5); assert.ok(s.interval > 4);
});
t('a lapse resets and counts', () => {
  let s = review(review(freshState(), 5), 1);
  assert.equal(s.interval, 0); assert.equal(s.lapses, 1);
});
t('score maps to quality', () => {
  assert.equal(qualityFromScore(1), 5); assert.equal(qualityFromScore(0), 0);
});
t('queue puts overdue before new', () => {
  const cards = [{id:'new'},{id:'overdue'},{id:'future'}];
  const now = Date.now();
  const states = {
    new: freshState(),
    overdue: {...freshState(), reps:3, due: now - 86400000, history:[{at:1,quality:4}]},
    future: {...freshState(), reps:3, due: now + 86400000, history:[{at:1,quality:5}]},
  };
  const q = buildQueue(cards, states, { now });
  assert.equal(q[0].id, 'overdue');
  assert.equal(q[1].id, 'new');
});

console.log(`\n${pass} passed, ${fail} failed\n`);
process.exit(fail ? 1 : 0);
