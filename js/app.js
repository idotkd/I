/* ============================================================
   App — views, session flow, recite mode, hands-free mode, browse.
   ============================================================ */

(function () {
'use strict';

const $  = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));

/* ---------------- state ---------------- */

let selectedUnits = Store.getUnits();
let session = [];
let index = 0;
let current = null;
let lastResult = null;
let answered = false;
let sessionLog = [];
let listener = null;
let typedMode = !Speech.support.recognition;

/* ---------------- toast ---------------- */

let toastTimer = null;
function toast(msg, ms) {
  const el = $('#toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, ms || 2600);
}

/* ---------------- views ---------------- */

function showView(name) {
  $$('.view').forEach(v => v.classList.toggle('is-active', v.id === 'view-' + name));
  $$('.tab').forEach(t => t.classList.toggle('is-active', t.dataset.view === name));
  if (name !== 'recite' && name !== 'drive') teardownAudio();
  if (name === 'home')   { renderStats(); renderUnits(); updatePoolHint(); }
  if (name === 'browse') renderBrowse();
  window.scrollTo(0, 0);
}

function teardownAudio() {
  Speech.stopSpeaking();
  if (listener) { listener.abort(); listener = null; }
  drive.running = false;
  setMicLive(false);
}

/* ---------------- home ---------------- */

function renderStats() {
  const all = CES.questions;
  const s = Store.stats(all);
  $('#statsRow').innerHTML = `
    <div class="stat"><b>${s.total}</b><span>Questions</span></div>
    <div class="stat accent"><b>${s.strong}</b><span>Solid</span></div>
    <div class="stat warm"><b>${s.due}</b><span>Due now</span></div>
    <div class="stat"><b>${s.seen ? s.avg + '%' : '—'}</b><span>Recent average</span></div>`;

  const sup = [];
  sup.push(`<div class="support-line"><span class="dot ${Speech.support.recognition ? 'ok' : 'no'}"></span>
    <span>${Speech.support.recognition
      ? 'Speech recognition is available — you can answer out loud.'
      : 'This browser can\'t do speech-to-text. Chrome, Edge or Safari can; everything still works by typing.'}</span></div>`);
  sup.push(`<div class="support-line"><span class="dot ${Speech.support.synthesis ? 'ok' : 'no'}"></span>
    <span>${Speech.support.synthesis
      ? 'Questions can be read aloud.'
      : 'This browser can\'t read text aloud.'}</span></div>`);
  $('#supportPanel').innerHTML = sup.join('');
}

function renderUnits() {
  $('#unitGrid').innerHTML = CES.units.map(u => {
    const p = Store.unitProgress(u.n);
    const on = selectedUnits.indexOf(u.n) !== -1;
    const name = u.n === 0 ? 'Introduction' : 'Unit ' + u.n;
    return `<label class="unit-chip ${on ? 'is-on' : ''}" data-unit="${u.n}">
      <input type="checkbox" ${on ? 'checked' : ''} data-unit="${u.n}">
      <span>
        <span class="u-name">${name} · ${u.title}</span>
        <span class="u-meta">${p.total} questions · ${p.due} due</span>
        <span class="unit-bar"><i style="width:${p.pct}%"></i></span>
      </span>
    </label>`;
  }).join('');

  $$('#unitGrid input[type=checkbox]').forEach(cb => {
    cb.addEventListener('change', () => {
      const n = Number(cb.dataset.unit);
      const at = selectedUnits.indexOf(n);
      if (cb.checked && at === -1) selectedUnits.push(n);
      if (!cb.checked && at !== -1) selectedUnits.splice(at, 1);
      Store.setUnits(selectedUnits);
      cb.closest('.unit-chip').classList.toggle('is-on', cb.checked);
      updatePoolHint();
    });
  });
}

function updatePoolHint() {
  const mode = $('#filterMode').value;
  const n = Store.countPool(selectedUnits, mode);
  const label = { due: 'due for review', all: 'in total', weak: 'available', new: 'not yet attempted' }[mode];
  $('#poolHint').textContent = selectedUnits.length === 0
    ? 'Pick at least one unit to start.'
    : `${n} question${n === 1 ? '' : 's'} ${label} across ${selectedUnits.length} unit${selectedUnits.length === 1 ? '' : 's'}.`;
  const none = selectedUnits.length === 0 || n === 0;
  $('#startRecite').disabled = none;
  $('#startDrive').disabled = none || !Speech.support.recognition;
}

/* ---------------- session ---------------- */

function startSession(view) {
  const mode  = $('#filterMode').value;
  const limit = Number($('#sessionLen').value);
  const shuffle = $('#shuffle').checked;

  session = Store.buildSession(selectedUnits, mode, limit, shuffle);
  if (!session.length) { toast('Nothing matches those filters.'); return; }

  index = 0;
  sessionLog = [];
  Speech.unlock();

  if (view === 'recite') {
    $('#reciteDone').hidden = true;
    $('#reciteCard').hidden = false;
    showView('recite');
    loadQuestion();
  } else {
    showView('drive');
    driveStart();
  }
}

function sessionProgress() {
  $('#reciteProgress').style.width = ((index) / session.length * 100) + '%';
  $('#reciteCounter').textContent = (index + 1) + ' / ' + session.length;
}

/* ---------------- recite mode ---------------- */

function loadQuestion() {
  current = session[index];
  answered = false;
  lastResult = null;

  $('#reciteUnit').textContent = current.unit === 0
    ? 'Introduction'
    : 'Unit ' + current.unit + ' · ' + CES.unitTitle(current.unit);
  $('#reciteQuestion').textContent = current.question;

  $('#result').hidden = true;
  $('#transcript').hidden = true;
  $('#transcriptText').textContent = '';
  $('#typedFallback').hidden = !typedMode;
  $('#typedAnswer').value = '';
  $('#micLabel').textContent = typedMode
    ? 'Speech-to-text is unavailable — type your answer below'
    : 'Tap the mic and answer out loud';
  $('#modelAnswerWrap').open = false;
  setMicLive(false);
  sessionProgress();

  if (Store.settings.speakQuestion) Speech.say(current.question);
}

function setMicLive(live) {
  $('#micBtn').classList.toggle('is-live', live);
  $('#levelMeter').hidden = !live;
  if (live) $('#micLabel').textContent = 'Listening — talk me through it';
}

function startListening() {
  if (typedMode) { $('#typedAnswer').focus(); return; }
  if (listener && listener.isRunning()) { listener.stop(); return; }

  Speech.stopSpeaking();
  Speech.unlock();

  $('#transcript').hidden = false;
  $('#transcriptText').textContent = '';

  listener = Speech.createListener({
    onStart: () => setMicLive(true),
    onPartial: (final, interim) => {
      $('#transcriptText').innerHTML =
        escapeHtml(final) + '<span class="interim">' + escapeHtml(interim) + '</span>';
    },
    onFinal: (text) => {
      setMicLive(false);
      $('#micLabel').textContent = 'Tap the mic to answer again';
      $('#transcriptText').textContent = text;
      if (text.trim()) checkAnswer(text);
    },
    onError: (err) => {
      setMicLive(false);
      if (err === 'not-allowed' || err === 'service-not-allowed') {
        toast('Microphone blocked — allow access, or switch to typing.', 4200);
        typedMode = true;
        $('#typedFallback').hidden = false;
      } else {
        toast('Speech recognition hiccup: ' + err);
      }
    }
  });

  if (!listener) { typedMode = true; $('#typedFallback').hidden = false; return; }
  listener.start();
}

function checkAnswer(text) {
  if (!text) {
    text = typedMode ? $('#typedAnswer').value : $('#transcriptText').textContent;
  }
  if (!text || !text.trim()) { toast('Say or type an answer first.'); return; }

  const result = Scoring.score(current, text, { strict: Store.settings.strict });
  lastResult = result;
  answered = true;
  renderResult(result);

  if (Store.settings.speakFeedback) {
    Speech.say(Scoring.speakableFeedback(result));
  }
  if (Store.settings.autoAdvance) {
    setTimeout(() => { if (answered) rate('good'); }, 5200);
  }
}

function renderResult(result) {
  $('#result').hidden = false;

  const deg = Math.round(result.pct * 3.6);
  const colour = result.pct >= 65 ? 'var(--good)' : result.pct >= 40 ? 'var(--warm)' : 'var(--bad)';
  const ring = $('#scoreRing');
  ring.style.background = `conic-gradient(${colour} ${deg}deg, var(--line) ${deg}deg)`;
  $('#scorePct').textContent = result.pct + '%';
  $('#scoreVerdict').textContent = result.verdict;
  $('#scoreDetail').textContent =
    `${result.coreHit} of ${result.coreTotal} key points` +
    (result.bonusHit ? ` · ${result.bonusHit} bonus` : '');

  $('#keypoints').innerHTML = (current.keys || []).map(p => {
    const hit = result.hits.indexOf(p) !== -1;
    return `<div class="kp ${hit ? 'hit' : 'miss'}">
      <span class="mark">${hit ? '✓' : '✕'}</span>
      <span class="kp-text">${escapeHtml(p.label)}${p.bonus ? '<span class="bonus-tag">bonus</span>' : ''}</span>
    </div>`;
  }).join('');

  $('#modelAnswer').textContent = current.answer;
  const note = $('#verifyNote');
  if (current.verify) { note.hidden = false; note.textContent = '⚠ ' + current.verify; }
  else note.hidden = true;

  $('#result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function revealAnswer() {
  if (!answered) {
    /* Showing the answer without attempting counts as "again". */
    lastResult = Scoring.score(current, '', { strict: Store.settings.strict });
    answered = true;
    renderResult(lastResult);
  }
  $('#modelAnswerWrap').open = true;
  $('#modelAnswerWrap').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function rate(rating) {
  if (!current) return;
  const pct = lastResult ? lastResult.pct : 0;
  Store.record(current.id, pct, rating);
  sessionLog.push({ id: current.id, pct, rating });
  nextQuestion();
}

function nextQuestion() {
  Speech.stopSpeaking();
  if (listener) { listener.abort(); listener = null; }
  index++;
  if (index >= session.length) finishSession();
  else loadQuestion();
}

function finishSession() {
  $('#reciteCard').hidden = true;
  $('#reciteDone').hidden = false;
  $('#reciteProgress').style.width = '100%';
  $('#reciteCounter').textContent = session.length + ' / ' + session.length;

  const scored = sessionLog.filter(e => e.pct > 0);
  const avg = scored.length
    ? Math.round(scored.reduce((a, e) => a + e.pct, 0) / scored.length) : 0;
  const strong = sessionLog.filter(e => e.pct >= 65).length;

  $('#reciteSummary').innerHTML = `
    <div class="stat"><b>${sessionLog.length}</b><span>Answered</span></div>
    <div class="stat accent"><b>${avg}%</b><span>Average</span></div>
    <div class="stat"><b>${strong}</b><span>Scored 65%+</span></div>`;

  renderStats();
  renderUnits();
}

/* ---------------- hands-free mode ---------------- */

const drive = { running: false, awaitingAnswer: false, repeats: 0 };

function driveSetOrb(state)   { $('#driveOrb').dataset.state = state; }
function driveStatus(text)    { $('#driveStatus').textContent = text; }
function driveSay(text)       { $('#driveTranscript').textContent = text; }

function driveStart() {
  drive.running = true;
  $('#driveToggle').textContent = 'Pause';
  driveNext(true);
}

function driveStop() {
  drive.running = false;
  Speech.stopSpeaking();
  if (listener) { listener.abort(); listener = null; }
  driveSetOrb('idle');
  driveStatus('Paused');
  $('#driveToggle').textContent = 'Resume';
}

function driveNext(first) {
  if (!drive.running) return;
  if (!first) index++;
  if (index >= session.length) {
    Speech.say('Session complete. Well done.');
    driveStatus('Done');
    driveSetOrb('idle');
    $('#driveQuestion').textContent = 'Session complete.';
    driveSay('');
    renderStats(); renderUnits();
    drive.running = false;
    $('#driveToggle').textContent = 'Start again';
    return;
  }
  current = session[index];
  drive.repeats = 0;
  $('#driveCounter').textContent = (index + 1) + ' of ' + session.length +
    '  ·  ' + (current.unit === 0 ? 'Introduction' : 'Unit ' + current.unit);
  $('#driveQuestion').textContent = current.question;
  driveSay('');
  driveAsk();
}

function driveAsk() {
  if (!drive.running) return;
  driveSetOrb('speaking');
  driveStatus('Reading the question');
  Speech.say(current.question).then(() => {
    if (drive.running) driveListen();
  });
}

function driveListen() {
  if (!drive.running) return;
  driveSetOrb('listening');
  driveStatus('Listening — answer when ready');

  listener = Speech.createListener({
    onPartial: (final, interim) => driveSay(final + interim),
    onFinal: (text) => {
      listener = null;
      if (!drive.running) return;

      const cmd = Speech.detectCommand(text);
      if (cmd === 'repeat') { driveAsk(); return; }
      if (cmd === 'skip')   { driveNext(); return; }
      if (cmd === 'stop')   { driveStop(); return; }
      if (cmd === 'answer') { driveReveal(); return; }

      if (!text.trim()) {
        /* Heard nothing. Offer one more chance, then move on. */
        drive.repeats++;
        if (drive.repeats >= 2) { driveNext(); return; }
        driveSetOrb('speaking');
        Speech.say("I didn't catch that. Have another go.").then(driveListen);
        return;
      }
      driveGrade(text);
    },
    onError: (err) => {
      listener = null;
      if (err === 'not-allowed' || err === 'service-not-allowed') {
        toast('Microphone blocked — hands-free needs mic access.', 4200);
        driveStop();
      } else if (drive.running) {
        setTimeout(driveListen, 400);
      }
    }
  });

  if (!listener) { driveStop(); return; }
  listener.start();
}

function driveGrade(text) {
  driveSetOrb('thinking');
  driveStatus('Checking');

  const result = Scoring.score(current, text, { strict: Store.settings.strict });
  Store.record(current.id, result.pct, Store.ratingFromScore(result.pct));
  driveSay(result.verdict + ' — ' + result.coreHit + '/' + result.coreTotal + ' key points');

  let spoken = Scoring.speakableFeedback(result);
  /* If they were well short, read the model answer so the loop still teaches. */
  if (result.pct < 50) spoken += ' Here is the answer. ' + current.answer;

  driveSetOrb('speaking');
  Speech.say(spoken).then(() => { if (drive.running) driveNext(); });
}

function driveReveal() {
  driveSetOrb('speaking');
  driveStatus('Reading the answer');
  Store.record(current.id, 0, 'again');
  Speech.say(current.answer).then(() => { if (drive.running) driveNext(); });
}

/* ---------------- browse ---------------- */

function renderBrowse() {
  const sel = $('#browseUnit');
  if (sel.options.length <= 1) {
    CES.units.forEach(u => {
      const o = document.createElement('option');
      o.value = String(u.n);
      o.textContent = (u.n === 0 ? 'Introduction' : 'Unit ' + u.n) + ' · ' + u.title;
      sel.appendChild(o);
    });
  }

  const term = $('#browseSearch').value.trim().toLowerCase();
  const unit = sel.value;

  let list = CES.questions;
  if (unit !== '') list = list.filter(q => q.unit === Number(unit));
  if (term) {
    list = list.filter(q =>
      q.question.toLowerCase().indexOf(term) !== -1 ||
      q.answer.toLowerCase().indexOf(term) !== -1 ||
      q.keys.some(k => k.label.toLowerCase().indexOf(term) !== -1));
  }

  if (!list.length) {
    $('#browseList').innerHTML = '<p class="browse-empty">Nothing matches that search.</p>';
    return;
  }

  let html = '';
  let lastUnit = -1;
  list.forEach(q => {
    if (q.unit !== lastUnit) {
      lastUnit = q.unit;
      html += `<div class="browse-unit-head">${q.unit === 0 ? 'Introduction' : 'Unit ' + q.unit} · ${escapeHtml(CES.unitTitle(q.unit))}</div>`;
    }
    const rec = Store.get(q.id);
    const badge = rec ? ` <span class="u-meta">· last ${rec.last}%</span>` : '';
    html += `<details class="browse-item" data-id="${q.id}">
      <summary>${escapeHtml(q.question)}${badge}</summary>
      <div class="ba">${escapeHtml(q.answer)}</div>
      ${q.verify ? `<p class="verify-note">⚠ ${escapeHtml(q.verify)}</p>` : ''}
      <div class="bk">${q.keys.map(k => `<span>${escapeHtml(k.label)}</span>`).join('')}</div>
      <div class="row-actions">
        <button class="btn btn-ghost btn-sm speak-q" data-id="${q.id}">🔊 Read the answer</button>
      </div>
    </details>`;
  });
  $('#browseList').innerHTML = html;

  $$('.speak-q').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      Speech.unlock();
      const q = CES.questions.find(x => x.id === btn.dataset.id);
      if (q) Speech.say(q.answer);
    });
  });
}

/* ---------------- settings ---------------- */

function openDrawer() {
  $('#settingsDrawer').hidden = false;
  $('#drawerBackdrop').hidden = false;
  populateVoices();
}
function closeDrawer() {
  $('#settingsDrawer').hidden = true;
  $('#drawerBackdrop').hidden = true;
}

function populateVoices() {
  const sel = $('#voiceSelect');
  const list = Speech.getVoices();
  sel.innerHTML = '';
  if (!list.length) {
    sel.innerHTML = '<option>No voices available</option>';
    sel.disabled = true;
    return;
  }
  sel.disabled = false;
  list.forEach(v => {
    const o = document.createElement('option');
    o.value = v.voiceURI;
    o.textContent = v.name + ' (' + v.lang + ')';
    if (v.voiceURI === Store.settings.voiceURI) o.selected = true;
    sel.appendChild(o);
  });
}

function bindSettings() {
  $('#rateRange').value = Store.settings.rate;
  $('#rateVal').textContent = Number(Store.settings.rate).toFixed(2).replace(/0$/, '') + '×';
  $('#silenceRange').value = Store.settings.silenceMs / 1000;
  $('#silenceVal').textContent = (Store.settings.silenceMs / 1000) + 's';
  $('#optSpeakQuestion').checked = Store.settings.speakQuestion;
  $('#optSpeakFeedback').checked = Store.settings.speakFeedback;
  $('#optAutoAdvance').checked  = Store.settings.autoAdvance;
  $('#optStrict').checked       = Store.settings.strict;

  $('#voiceSelect').addEventListener('change', e => {
    Store.settings.voiceURI = e.target.value;
    Store.saveSettings();
    Speech.say('This is how I will read your questions.');
  });
  $('#rateRange').addEventListener('input', e => {
    Store.settings.rate = Number(e.target.value);
    $('#rateVal').textContent = Store.settings.rate.toFixed(2).replace(/0$/, '') + '×';
    Store.saveSettings();
  });
  $('#silenceRange').addEventListener('input', e => {
    Store.settings.silenceMs = Number(e.target.value) * 1000;
    $('#silenceVal').textContent = e.target.value + 's';
    Store.saveSettings();
  });
  [['optSpeakQuestion','speakQuestion'], ['optSpeakFeedback','speakFeedback'],
   ['optAutoAdvance','autoAdvance'], ['optStrict','strict']].forEach(([id, key]) => {
    $('#' + id).addEventListener('change', e => {
      Store.settings[key] = e.target.checked;
      Store.saveSettings();
    });
  });

  $('#exportBtn').addEventListener('click', () => {
    const blob = new Blob([Store.exportAll()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'corrective-exercise-progress.json';
    a.click();
    URL.revokeObjectURL(a.href);
  });
  $('#importBtn').addEventListener('click', () => $('#importFile').click());
  $('#importFile').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        Store.importAll(reader.result);
        selectedUnits = Store.getUnits();
        renderStats(); renderUnits(); bindSettings();
        toast('Progress restored.');
      } catch (err) { toast('That file could not be read.'); }
    };
    reader.readAsText(file);
    e.target.value = '';
  });
  $('#resetBtn').addEventListener('click', () => {
    if (confirm('Erase all progress? This cannot be undone.')) {
      Store.reset();
      renderStats(); renderUnits();
      toast('Progress cleared.');
    }
  });

  $('#compatNote').textContent = Speech.support.recognition
    ? 'Speech recognition uses your browser\'s built-in service. Audio may be processed by the browser vendor.'
    : 'Speech recognition is unavailable here. Chrome, Edge and Safari support it.';
}

/* ---------------- helpers ---------------- */

function escapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ---------------- wiring ---------------- */

function init() {
  $$('.tab').forEach(t => t.addEventListener('click', () => showView(t.dataset.view)));

  $('#selectAll').addEventListener('click', () => {
    selectedUnits = CES.units.map(u => u.n);
    Store.setUnits(selectedUnits); renderUnits(); updatePoolHint();
  });
  $('#selectNone').addEventListener('click', () => {
    selectedUnits = [];
    Store.setUnits(selectedUnits); renderUnits(); updatePoolHint();
  });
  $('#filterMode').addEventListener('change', updatePoolHint);

  $('#startRecite').addEventListener('click', () => startSession('recite'));
  $('#startDrive').addEventListener('click', () => startSession('drive'));

  $('#micBtn').addEventListener('click', startListening);
  $('#checkBtn').addEventListener('click', () => checkAnswer());
  $('#revealBtn').addEventListener('click', revealAnswer);
  $('#skipBtn').addEventListener('click', () => { Store.record(current.id, 0, 'again'); nextQuestion(); });
  $('#repeatBtn').addEventListener('click', () => { Speech.unlock(); Speech.say(current.question); });
  $('#speakAnswerBtn').addEventListener('click', e => { e.preventDefault(); Speech.say(current.answer); });
  $$('.btn-rate').forEach(b => b.addEventListener('click', () => rate(b.dataset.rate)));
  $('#quitRecite').addEventListener('click', () => showView('home'));
  $('#againBtn').addEventListener('click', () => startSession('recite'));
  $('#homeBtn').addEventListener('click', () => showView('home'));

  $('#driveToggle').addEventListener('click', () => {
    if (drive.running) driveStop();
    else if (index >= session.length) startSession('drive');
    else { drive.running = true; $('#driveToggle').textContent = 'Pause'; driveAsk(); }
  });
  $('#driveSkip').addEventListener('click', () => { if (listener) listener.abort(); listener = null; driveNext(); });
  $('#driveQuit').addEventListener('click', () => { driveStop(); showView('home'); });

  $('#browseSearch').addEventListener('input', renderBrowse);
  $('#browseUnit').addEventListener('change', renderBrowse);

  $('#openSettings').addEventListener('click', openDrawer);
  $('#closeSettings').addEventListener('click', closeDrawer);
  $('#drawerBackdrop').addEventListener('click', closeDrawer);

  document.addEventListener('keydown', e => {
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (!$('#view-recite').classList.contains('is-active')) return;
    if (e.key === ' ')                       { e.preventDefault(); startListening(); }
    else if (e.key === 'r' || e.key === 'R') { Speech.say(current.question); }
    else if (e.key === 'a' || e.key === 'A') { revealAnswer(); }
    else if (e.key === 'n' || e.key === 'N') { answered ? rate('good') : nextQuestion(); }
  });

  bindSettings();
  renderStats();
  renderUnits();
  updatePoolHint();

  if (Speech.support.synthesis) setTimeout(populateVoices, 300);
}

document.addEventListener('DOMContentLoaded', init);
})();
