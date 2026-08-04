/* Harness: load the browser modules in node and exercise the scorer. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = require('path').resolve(__dirname, '..');

const sandbox = { window: {}, console, localStorage: null, Date };
sandbox.window.window = sandbox.window;
vm.createContext(sandbox);

const load = (rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), sandbox, { filename: rel });

load('src/content.js');
vm.runInContext('PTContent = window.PTContent;', sandbox);
fs.readdirSync(path.join(ROOT, 'content')).forEach(f => load('content/' + f));
load('src/scoring.js');
vm.runInContext('PTScore = window.PTScore;', sandbox);

const { PTContent, PTScore } = sandbox;

/* ---- inventory ---- */
const decks = PTContent.allDecks();
let total = 0;
console.log('DECKS');
decks.forEach(d => {
  total += d.cards.length;
  const quiz = d.cards.filter(c => c.choices).length;
  const tb = d.cards.filter(c => c.teachback || (c.keywords || []).length >= 5).length;
  console.log(`  ${d.name.padEnd(24)} ${String(d.cards.length).padStart(3)} cards  ${quiz} quiz  ${tb} teachback`);
});
console.log(`  TOTAL ${total}\n`);

/* ---- integrity ---- */
const ids = new Set(); const problems = [];
PTContent.allCards().forEach(c => {
  if (ids.has(c.id)) problems.push('duplicate id ' + c.id);
  ids.add(c.id);
  if (!c.prompt) problems.push(c.id + ' missing prompt');
  if (!c.answer) problems.push(c.id + ' missing answer');
  if (!c.keywords.length) problems.push(c.id + ' has no keywords');
  if (c.choices && typeof c.answerIndex !== 'number') problems.push(c.id + ' choices without answerIndex');
  if (c.choices && (c.answerIndex < 0 || c.answerIndex >= c.choices.length)) problems.push(c.id + ' answerIndex out of range');
  // every card should be reachable by at least one mode's filter
  const rapid = !c.teachback && c.keywords.length <= 4;
  const tb = c.teachback === true || c.keywords.length >= 5;
  if (!rapid && !tb && !c.choices) problems.push(c.id + ' unreachable by rapid/teachback');
});
console.log(problems.length ? 'INTEGRITY PROBLEMS:\n  ' + problems.join('\n  ') : 'INTEGRITY: clean');

/* ---- scoring behaviour ---- */
const find = (frag) => PTContent.allCards().find(c => c.prompt.toLowerCase().includes(frag.toLowerCase()));

const cases = [
  // [prompt fragment, what the student says, expected band]
  ['grade 3 on manual muscle', 'full range of motion against gravity with no resistance, thats fair', 'high'],
  ['grade 3 on manual muscle', 'um its like the muscle works okay', 'zero'],
  ['grade 3 on manual muscle', '', 'zero'],
  ['three normal physiological end-feels',
   'soft is tissue approximation like elbow flexion, firm is capsular or ligamentous stretch like shoulder external rotation, and hard is bone on bone like elbow extension', 'high'],
  ['three normal physiological end-feels', 'soft firm and hard', 'mid'],
  ['Lachman test', 'you flex the knee to twenty or thirty degrees stabilize the femur and pull the tibia anteriorly, a soft end point means an ACL tear, its the most sensitive test', 'high'],
  ['Lachman test', 'i think you pull the shin forward for the ACL', 'low'],
  // fuzzy / mis-heard speech
  ['four rotator cuff muscles', 'supraspinatous infraspinatous teres minor and subscapularis, suprascapular nerve and axillary nerve', 'high'],
  // number-word handling
  ['proportion of the gait cycle is stance', 'stance is sixty percent and swing is forty percent', 'high'],
  ['proportion of the gait cycle is stance', 'stance is 60 and swing is 40', 'high'],
  ['One MET equals', 'three point five milliliters per kilogram per minute', 'high'],
  ['One MET equals', '3.5 mls of oxygen per kg per minute', 'high'],
  // saying the OPPOSITE must not score as correct
  ['capsular pattern of the glenohumeral', 'internal rotation then abduction then external rotation', 'mid'],
  ['capsular pattern of the glenohumeral', 'external rotation then abduction then internal rotation', 'high'],
  ['action of each rotator cuff muscle', 'subscapularis externally rotates and infraspinatus internally rotates', 'low'],
  ['action of each rotator cuff muscle', 'supraspinatus initiates abduction, infraspinatus and teres minor externally rotate, subscapularis internally rotates, and together they compress the humeral head', 'high'],
  ['three phases of tissue healing', 'maturation and remodeling first then proliferative then inflammatory', 'mid'],
  ['three phases of tissue healing', 'inflammatory for about six days, then proliferative or fibroplastic up to three weeks, then maturation and remodeling for a year, and they overlap', 'high'],
  ['upper motor neuron and lower motor neuron', 'upper motor neuron gives flaccidity and lower motor neuron gives spasticity and hypertonia with hyperreflexia and atrophy', 'low'],
  // required-keyword gating
  ['Normal AAOS range for shoulder flexion', 'flexion is 180 and abduction is 180', 'mid'],
  // correct answers with awkward phrasing must NOT be flagged as swapped
  ['upper motor neuron and lower motor neuron', 'upper motor neuron shows hypertonia and spasticity with hyperreflexia clonus and babinski and no atrophy, lower motor neuron shows flaccidity hypotonia hyporeflexia fasciculations and marked atrophy', 'high'],
  ['actions of the three parts of the trapezius', 'upper fibres elevate the scapula, middle fibres retract, and lower fibres depress and help upward rotation, all spinal accessory', 'high'],
  ['Compare open and closed kinetic chain', 'in an open chain the distal segment moves freely like a knee extension, in a closed chain the distal segment is fixed like a squat, closed chain gives more compression and co contraction and less shear', 'high'],
];

const band = (s) => s === 0 ? 'zero' : s >= 0.8 ? 'high' : s >= 0.45 ? 'mid' : 'low';

console.log('\nSCORING');
let fails = 0;
cases.forEach(([frag, said, want]) => {
  const card = find(frag);
  if (!card) { console.log(`  ?? no card matching "${frag}"`); fails++; return; }
  const r = PTScore.grade(said, card, {});
  const got = band(r.score);
  const ok = got === want;
  if (!ok) fails++;
  console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${String(Math.round(r.score * 100)).padStart(3)}%  want=${want.padEnd(4)} got=${got.padEnd(4)} "${said.slice(0, 52)}"`);
  if (!ok) console.log(`         hits: ${r.hits.join(', ')}\n         miss: ${r.misses.join(', ')}`);
});

/* ---- choice matching ---- */
console.log('\nCHOICE MATCH');
const qc = find('capsular pattern of the glenohumeral');
[['b', 1], ['option b', 1], ['the answer is b', 1],
 ['external rotation then abduction then internal rotation', 1],
 ['letter a', 0], ['number two', 1], ['d', 3],
 ['internal rotation then abduction then external rotation', 0]].forEach(([said, want]) => {
  const got = PTScore.matchChoice(said, qc.choices);
  const ok = got === want;
  if (!ok) fails++;
  console.log(`  ${ok ? 'ok  ' : 'FAIL'} "${said}" -> ${got} (want ${want})`);
});

console.log(fails ? `\n${fails} FAILURES` : '\nall scoring cases pass');
