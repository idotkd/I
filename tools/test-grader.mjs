import fs from 'node:fs';
const window = {};
global.window = window;
// load browser files into this context
for (const f of ['js/grader.js','content/deck.js','content/answers.js']) {
  new Function('window', fs.readFileSync(f,'utf8'))(window);
}
const G = window.PTGrader, DECK = window.PT_DECK, A = window.PT_ANSWERS;

// 1. every answer id must exist in the deck
const ids = new Set(DECK.units.flatMap(u=>u.questions.map(q=>q.id)));
const orphans = Object.keys(A).filter(k=>!ids.has(k));
console.log('answer ids:', Object.keys(A).length, '| orphans:', orphans.length ? orphans : 'none');

// 2. number-word handling
console.log('\nnumbers:');
[['one hundred thirty five','135'],['one thirty five','135'],['ninety','90'],
 ['seventy percent water','70 percent water'],['seven','7']].forEach(([i,want])=>{
  const got = G.normalize(i);
  console.log(`  ${got===want?'ok  ':'FAIL'} "${i}" -> "${got}" (want "${want}")`);
});

// 3. realistic messy spoken answers
console.log('\ngrading:');
const cases = [
  ['unit-1-q4', 'um bones can grow they can repair themselves and they remodel', 'got'],
  ['unit-1-q4', 'they grow', 'miss'],
  ['unit-1-q2', 'cervical seven thoracic twelve lumbar five sacrum five and coccyx four', 'got'],
  ['unit-1-q3', 'the facet joints', 'got'],
  ['unit-1-q3', 'i think the discs', 'miss'],
  ['unit-1-q9', 'seventy percent water and they attach bone to bone they stabilize and guide the joint they resist excess movement and they let the brain sense joint position', 'got'],
  ['unit-1-q10','creep is temporary and it returns to its original shape laxity is permanent from overstretching and the joint gets loose','got'],
  ['intro-q3', 'improve performance restore performance and reduce injury risk', 'got'],
  ['intro-q3', 'improve performance and uh reduce the risk of injury', 'partial'],
  ['unit-1-q1', 'movement support protection calcium storage and blood cell production', 'got'],
];
let pass=0;
for (const [id, said, want] of cases) {
  const r = G.grade(said, A[id].concepts);
  const ok = r.verdict === want;
  if (ok) pass++;
  console.log(`  ${ok?'ok  ':'FAIL'} ${id} -> ${r.verdict} ${Math.round(r.score*100)}% (want ${want})`);
  if (!ok) console.log('        missed:', r.misses.map(i=>A[id].concepts[i].label).join(' | '));
}
console.log(`\n${pass}/${cases.length} grading cases passed`);

// 4. fuzzy tolerance for mangled medical terms
console.log('\nfuzzy:');
[['periosteum','perry ostium',true],['hyaline','hi a line',false],['facet','faucet',true],['hip','hop',false]]
 .forEach(([a,b])=>console.log(`  "${a}" vs "${b}" ->`, G._fuzzyEq(a,b.replace(/ /g,''))));
