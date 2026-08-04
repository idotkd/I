const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');

const ctx = { window: {}, console, localStorage: {
  _d: {}, getItem(k){ return this._d[k] ?? null; }, setItem(k,v){ this._d[k]=String(v); },
  removeItem(k){ delete this._d[k]; } } };
ctx.window.localStorage = ctx.localStorage;
vm.createContext(ctx);

function run(f) { vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }); }

run('js/registry.js');
fs.readdirSync(path.join(ROOT, 'data')).sort().forEach(f => run('data/' + f));
run('js/speech.js');       // exercises the settings/localStorage path; no browser APIs at load time
run('js/scoring.js');
run('js/srs.js');

const DECKS = ctx.window.DECKS;
// top-level `const` in a classic script lives in the global lexical scope, not on
// globalThis — reachable from inside the context, so pull the references out by eval.
const [Scoring, SRS, Speech] = vm.runInContext('[Scoring, SRS, Speech]', ctx);

let fail = 0;
function ok(cond, msg) { if (!cond) { console.log('  FAIL ' + msg); fail++; } }

/* ---- 1. deck integrity ---- */
let total = 0;
const uids = new Set();
DECKS.forEach(d => {
  ok(d.name && d.short, d.id + ' has name/short');
  d.cards.forEach(c => {
    total++;
    ok(!uids.has(c.uid), 'unique uid ' + c.uid); uids.add(c.uid);
    ok(!!c.q && !!c.a, c.uid + ' has q and a');
    ok(Array.isArray(c.key) && c.key.length >= 3, c.uid + ' has >=3 key terms');
    (c.key || []).forEach(k => {
      ok(typeof k === 'string' && k.trim().length, c.uid + ' key entry is a non-empty string');
      ok(!/\|\s*\|/.test(k), c.uid + ' key entry has no empty synonym: ' + k);
    });
  });
});
console.log(`decks: ${DECKS.length}, cards: ${total}`);

/* ---- 2. every card's own model answer should score well against its rubric ---- */
/*    (catches key terms that use wording absent from the answer)                 */
const weak = [];
DECKS.forEach(d => d.cards.forEach(c => {
  const r = Scoring.score(c.a + ' ' + (c.note || ''), c);
  if (r.pct < 100) weak.push({ uid: c.uid, pct: r.pct, misses: r.misses });
}));
console.log(`self-score < 100%: ${weak.length} card(s)`);
weak.slice(0, 40).forEach(w => console.log(`  ${w.uid} ${w.pct}% missing: ${w.misses.join(' / ')}`));

/* ---- 3. scoring behaviour ---- */
const neer = DECKS.find(d => d.id === 'st-upper').cards.find(c => c.id === 'neer');

let r = Scoring.score('you passively flex the arm while internally rotating it and stabilising the scapula, pain means subacromial impingement', neer);
ok(r.pct >= 80, 'good spoken answer scores high, got ' + r.pct);
ok(r.band === 'strong', 'good answer band strong, got ' + r.band);

r = Scoring.score('um I think it is something to do with the shoulder', neer);
ok(r.pct <= 20, 'vague answer scores low, got ' + r.pct);
ok(r.band === 'weak', 'vague answer band weak');

// stemming / inflection
const stemCard = { key: ['abduction', 'flexion', 'stabilised'] };
ok(Scoring.score('abducted and flexed while stabilising', stemCard).pct === 100, 'inflections match via stemming');

// synonyms
ok(Scoring.score('IR of the shoulder', { key: ['internal rotation|IR'] }).pct === 100, 'synonym alt matches');
ok(Scoring.score('internally rotated', { key: ['internal rotation|IR'] }).pct === 100, 'synonym primary matches');

// spoken-number normalisation
ok(Scoring.score('about ninety degrees', { key: ['90'] }).pct === 100, 'number words normalise');
ok(Scoring.score('the C5 nerve root', { key: ['C5'] }).pct === 100, 'C5 shorthand matches');
ok(Scoring.score('the c 5 root', { key: ['C5'] }).pct === 100, 'spaced "c 5" normalises to c5');

// no false positive from substring
ok(Scoring.score('the patient is standing', { key: ['stand on one leg'] }).pct === 0, 'partial phrase does not falsely match');

// grade words
ok(Scoring.parseGradeWord('that was easy') === 5, 'parse easy');
ok(Scoring.parseGradeWord('again please') === 1, 'parse again');
ok(Scoring.parseGradeWord('the weather is nice') === null, 'parse unrelated -> null');

// quality mapping
ok(Scoring.toQuality(95) === 5 && Scoring.toQuality(0) === 0, 'quality mapping');

/* ---- 4. SRS ---- */
const uid = neer.uid;
ok(SRS.isNew(uid) && SRS.isDue(uid), 'unseen card is new and due');
let rec = SRS.record(uid, 5, 95);
ok(rec.reps === 1 && rec.interval === 1, 'first good rep -> interval 1');
rec = SRS.record(uid, 5, 95);
ok(rec.reps === 2 && rec.interval === 4, 'second good rep -> interval 4');
rec = SRS.record(uid, 5, 95);
ok(rec.interval > 4, 'third rep grows by ease factor, got ' + rec.interval);
ok(!SRS.isDue(uid), 'scheduled card no longer due today');
rec = SRS.record(uid, 1, 10);
ok(rec.interval === 1 && rec.lapses === 1, 'lapse resets interval');
ok(rec.ef >= 1.3, 'ease factor floored at 1.3');

// selection
ok(SRS.select({ deckIds: ['st-upper'], scope: 'all', limit: 5 }).length === 5, 'limit respected');
ok(SRS.select({ deckIds: ['st-upper'], scope: 'all', limit: 0 }).length === DECKS.find(d=>d.id==='st-upper').cards.length, 'limit 0 = all');
ok(SRS.select({ deckIds: ['st-upper'], scope: 'new', limit: 0 }).every(c => c.deckId === 'st-upper'), 'deck filter respected');
ok(SRS.select({ deckIds: [], scope: 'all', limit: 0 }).length === total, 'empty deckIds = every deck');
ok(!SRS.select({ deckIds: ['st-upper'], scope: 'new', limit: 0 }).some(c => c.uid === uid), 'seen card excluded from "new"');
const weakFirst = SRS.select({ deckIds: ['st-upper'], scope: 'weak', limit: 3 });
ok(weakFirst[0].uid === uid, 'weakest-first puts the low-scoring card first');

// stats + export/import round trip
const g = SRS.globalStats();
ok(g.total === total && g.seen === 1, 'global stats count');
const dump = SRS.exportJSON();
SRS.reset();
ok(SRS.globalStats().seen === 0, 'reset clears progress');
ok(SRS.importJSON(dump) === 1, 'import restores 1 record');
ok(SRS.globalStats().seen === 1, 'imported progress visible in stats');

/* ---- 5. strict mode changes banding ---- */
Speech.saveSettings({ strict: false });
const mid = Scoring.score('passive flexion internal rotation', neer);
Speech.saveSettings({ strict: true });
const midStrict = Scoring.score('passive flexion internal rotation', neer);
ok(mid.pct === midStrict.pct, 'strict does not change raw pct');
ok(Scoring.score('x', { key: ['a','b','c','d'] }).band === 'weak', 'strict banding still works');
Speech.saveSettings({ strict: false });

console.log(fail ? `\n${fail} FAILURE(S)` : '\nall assertions passed');

/* ---- 6. false-positive guard: a card's answer must not satisfy OTHER cards' rubrics ---- */
const all = [];
DECKS.forEach(d => d.cards.forEach(c => all.push(c)));
let cross = 0, crossHigh = 0, worst = { pct: -1 };
for (let i = 0; i < all.length; i++) {
  const other = all[(i + 37) % all.length];        // deterministic non-matching pairing
  if (other.uid === all[i].uid) continue;
  const r = Scoring.score(all[i].a, other);
  cross += r.pct;
  if (r.pct >= 70) { crossHigh++; if (r.pct > worst.pct) worst = { pct: r.pct, from: all[i].uid, against: other.uid }; }
}
const avgCross = (cross / all.length).toFixed(1);
console.log(`\ncross-card mean score: ${avgCross}%  (cards scoring >=70% against an unrelated rubric: ${crossHigh})`);
if (crossHigh) console.log('  worst:', JSON.stringify(worst));
ok(avgCross < 15, 'unrelated answers score low on average, got ' + avgCross);
ok(crossHigh === 0, 'no unrelated answer reaches the "strong" band, got ' + crossHigh);

console.log(fail ? `\n${fail} FAILURE(S)` : 'guard assertions passed');
process.exit(fail ? 1 : 0);
