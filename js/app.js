import {
  speak, stopSpeaking, Listener, parseCommand, speechSupport,
  listVoices, setVoice, setRate, loadVoices,
} from './speech.js';
import { scoreAnswer, coverageToGrade, feedbackLine, normalize } from './scoring.js';
import { review, buildQueue, deckStats, cardStatus } from './srs.js';
import {
  getSettings, updateSettings, recordSession, getHistory,
  exportAll, resetProgress, getCustomDecks, deleteCustomDeck, allCardStates,
} from './store.js';
import {
  loadDecks, allCards, parseImport, importDeck, invalidate,
} from './content.js';

const view = document.getElementById('view');
const orb = document.getElementById('mic-orb');

let decks = [];
let settings = getSettings();
let session = null;
let listener = null;
let pendingDeck = null; // parsed but unsaved import

/* ------------------------------------------------------------------ routing */

const routes = {
  home,
  session: renderSession,
  summary,
  stats,
  import: importView,
  settings: settingsView,
};

function go(name) {
  teardownSession(name !== 'session');
  (routes[name] || home)();
  window.scrollTo(0, 0);
}

document.addEventListener('click', (e) => {
  const nav = e.target.closest('[data-nav]');
  if (nav) go(nav.dataset.nav);
});

function tpl(id) {
  const node = document.getElementById(id).content.cloneNode(true);
  view.replaceChildren(node);
  return view;
}

/* --------------------------------------------------------------------- home */

async function home() {
  tpl('tpl-home');
  decks = await loadDecks();

  const warn = document.getElementById('support-warning');
  if (!speechSupport.recognition) {
    warn.hidden = false;
    warn.innerHTML = "This browser can't listen — Chrome, Edge, or Safari can. "
      + 'Everything still works with typed answers, and questions are still read aloud.';
  } else if (location.protocol === 'file:') {
    warn.hidden = false;
    warn.textContent = 'Opened as a local file, so the microphone is blocked. '
      + 'Run a local server (see the README) and load it over http://localhost.';
  }

  const lengthInput = document.getElementById('session-length');
  lengthInput.value = settings.sessionLength;
  lengthInput.addEventListener('change', () => {
    const n = Math.max(5, Math.min(60, Number(lengthInput.value) || 15));
    lengthInput.value = n;
    settings = updateSettings({ sessionLength: n });
  });

  const list = document.getElementById('deck-list');
  list.replaceChildren();
  decks.forEach((deck) => {
    const counts = deckStats(deck.cards);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'deck-card';
    card.innerHTML = `
      <span class="deck-topic">${escapeHTML(deck.topic || 'General')}${deck.custom ? ' · yours' : ''}</span>
      <span class="deck-title">${escapeHTML(deck.title)}</span>
      <span class="deck-counts">
        <em class="c-due">${counts.due} due</em>
        <em class="c-new">${counts.new} new</em>
        <em class="c-mastered">${counts.mastered} solid</em>
      </span>
      <span class="deck-bar"><i style="width:${pct(counts.mastered, deck.cards.length)}%"></i></span>
      <span class="deck-total">${deck.cards.length} cards</span>`;
    card.addEventListener('click', () => startSession(deck.cards, deck.title, deck.id));
    list.append(card);
  });

  if (!decks.length) {
    list.innerHTML = '<p class="muted">No decks loaded yet. Add your own under “Add content”.</p>';
  }

  document.getElementById('start-mixed').addEventListener('click', () => {
    startSession(allCards(decks), 'Mixed review', 'mixed');
  });
}

/* ------------------------------------------------------------------ session */

function startSession(cards, title, deckId) {
  const queue = buildQueue(cards, settings.sessionLength);
  if (!queue.length) {
    alert('Nothing to study in that deck yet.');
    return;
  }
  session = { queue, index: 0, results: [], title, deckId, answered: false };
  go('session');
}

function teardownSession(clearSession) {
  stopSpeaking();
  stopListening();
  if (clearSession) session = null;
}

function currentCard() {
  return session ? session.queue[session.index] : null;
}

function renderSession() {
  if (!session) return home();
  tpl('tpl-session');
  wireSessionControls();
  showCard();
}

function wireSessionControls() {
  document.getElementById('btn-talk').addEventListener('click', toggleListening);
  document.getElementById('btn-submit').addEventListener('click', () => submitAnswer(readTyped()));
  document.getElementById('btn-repeat').addEventListener('click', () => {
    stopListening();
    speakPrompt().then(() => { if (settings.handsFree) startListening(); });
  });
  document.getElementById('btn-reveal').addEventListener('click', revealAnswer);
  document.getElementById('btn-next').addEventListener('click', nextCard);

  document.getElementById('typed').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) submitAnswer(readTyped());
  });

  const hint = document.getElementById('hands-free-hint');
  if (!speechSupport.recognition || micBlocked) {
    document.getElementById('btn-talk').disabled = true;
    hint.textContent = 'Speaking isn\'t available in this browser, so type your answer — '
      + 'it\'s scored against the same key points, and questions are still read aloud.';
  } else {
    hint.textContent = settings.handsFree
      ? 'Hands-free is on — just talk. Say “repeat”, “show answer”, “skip”, or “stop” any time.'
      : 'Hands-free is off — tap the mic when you\'re ready to answer.';
  }
}

function readTyped() {
  return document.getElementById('typed').value.trim();
}

function showCard() {
  const card = currentCard();
  if (!card) return finishSession();
  session.answered = false;

  document.getElementById('card-deck').textContent = card.deckTitle || session.title;
  document.getElementById('card-status').textContent = statusLabel(cardStatus(card.id));
  document.getElementById('card-prompt').textContent = card.prompt;
  document.getElementById('transcript').textContent = '';
  document.getElementById('typed').value = '';
  document.getElementById('feedback').hidden = true;
  document.getElementById('revealed').hidden = true;
  document.getElementById('btn-next').hidden = true;
  document.getElementById('btn-submit').hidden = false;
  document.getElementById('btn-reveal').hidden = false;

  const mc = document.getElementById('mc-choices');
  const answerArea = document.getElementById('answer-area');
  if (card.type === 'mc') {
    mc.hidden = false;
    answerArea.hidden = true;
    mc.replaceChildren();
    card.choices.forEach((choice, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice';
      btn.dataset.index = String(i);
      btn.innerHTML = `<span class="choice-key">${letter(i)}</span><span>${escapeHTML(choice)}</span>`;
      btn.addEventListener('click', () => answerMC(i));
      mc.append(btn);
    });
  } else {
    mc.hidden = true;
    answerArea.hidden = false;
  }

  updateProgress();

  speakPrompt().then(() => {
    if (settings.handsFree && !session.answered) startListening();
  });
}

function speakPrompt() {
  const card = currentCard();
  if (!card) return Promise.resolve();
  let text = card.prompt;
  if (card.type === 'mc') {
    text += `. ${card.choices.map((c, i) => `${letter(i)}: ${c}`).join('. ')}`;
  }
  return speak(text);
}

function updateProgress() {
  const total = session.queue.length;
  document.getElementById('session-count').textContent = `${session.index + 1} / ${total}`;
  document.getElementById('progress-fill').style.width = `${pct(session.index, total)}%`;
}

/* ---------------------------------------------------------------- listening */

function setOrb(active, label) {
  orb.hidden = !active;
  if (label) orb.querySelector('.orb-label').textContent = label;
}

// Set once the browser refuses microphone access, so we stop re-opening the
// mic on every card and fall back to typing.
let micBlocked = false;

const FATAL_MIC_ERRORS = {
  'not-allowed': 'Microphone access is blocked. Allow it in your browser’s site settings, then reload — or just type your answers.',
  'service-not-allowed': 'The speech service is unavailable here. Typed answers are scored the same way.',
  'audio-capture': 'No microphone found. Plug one in and reload, or type your answers.',
};

function startListening() {
  if (!speechSupport.recognition || micBlocked || (listener && listener.active)) return;
  const talkBtn = document.getElementById('btn-talk');
  if (talkBtn) talkBtn.textContent = '⏹ Stop & check';
  setOrb(true, 'Listening…');

  listener = new Listener({
    onInterim: (text) => {
      const el = document.getElementById('transcript');
      if (el) el.textContent = firstAlternative(text);
    },
    onFinal: (text) => {
      setOrb(false);
      if (talkBtn) talkBtn.textContent = '🎙️ Answer out loud';
      handleSpokenInput(text);
    },
    onError: (err) => {
      if (FATAL_MIC_ERRORS[err]) {
        micBlocked = true;
        if (listener) listener.active = false;
        const hint = document.getElementById('hands-free-hint');
        if (hint) hint.textContent = FATAL_MIC_ERRORS[err];
        const talk = document.getElementById('btn-talk');
        if (talk) talk.disabled = true;
      }
      stopListening();
      const el = document.getElementById('transcript');
      if (el) el.textContent = FATAL_MIC_ERRORS[err] || `Mic problem: ${err}. Type your answer instead.`;
    },
  });
  listener.start();
}

function stopListening() {
  if (listener) listener.stop();
  setOrb(false);
  const talkBtn = document.getElementById('btn-talk');
  if (talkBtn) talkBtn.textContent = '🎙️ Answer out loud';
}

function toggleListening() {
  if (listener && listener.active) stopListening();
  else {
    stopSpeaking();
    startListening();
  }
}

/** Auto-advance only makes sense when the user is actually talking to the app;
 *  someone typing needs to read the feedback at their own pace. */
function canAutoAdvance() {
  return settings.autoAdvance && settings.handsFree
    && speechSupport.recognition && !micBlocked;
}

function handleSpokenInput(text) {
  if (!session) return;
  const clean = firstAlternative(text);
  if (!clean) return;

  const command = parseCommand(clean);
  if (command) return runCommand(command);

  const card = currentCard();
  if (!card) return;
  if (card.type === 'mc') return answerMC(matchChoice(clean, card));
  submitAnswer(text);
}

function runCommand(command) {
  switch (command) {
    case 'next':
      return session.answered ? nextCard() : skipCard();
    case 'skip':
      return skipCard();
    case 'repeat':
      return speakPrompt().then(() => { if (settings.handsFree) startListening(); });
    case 'answer':
      return revealAnswer();
    case 'again':
      return startListening();
    case 'stop':
      stopSpeaking();
      return finishSession();
    default:
      return undefined;
  }
}

/* ------------------------------------------------------------------ scoring */

function submitAnswer(rawText) {
  const card = currentCard();
  if (!card || session.answered) return;
  const text = String(rawText || '').trim();
  if (!text) {
    speak('I need to hear an answer first.');
    return;
  }
  session.answered = true;
  stopListening();

  const result = scoreAnswer(text, card.keyPoints);
  const grade = coverageToGrade(result.score, result.saidSomething);
  review(card.id, grade);
  session.results.push({ card, score: result.score, missed: result.missed });

  renderFeedback(result);
  revealAnswer({ silent: true });

  const line = feedbackLine(result);
  const spoken = settings.readAnswerAloud && result.score < 0.8
    ? `${line} The full answer: ${card.answer}`
    : line;
  speak(spoken).then(() => {
    if (canAutoAdvance()) setTimeout(() => nextCard(), 600);
  });
}

function renderFeedback(result) {
  const el = document.getElementById('feedback');
  const pctScore = Math.round(result.score * 100);
  el.hidden = false;
  el.className = `feedback ${pctScore >= 80 ? 'good' : pctScore >= 50 ? 'ok' : 'poor'}`;
  el.innerHTML = `
    <div class="feedback-score">${pctScore}%</div>
    <div class="feedback-body">
      <p class="feedback-line">${escapeHTML(feedbackLine(result))}</p>
      <ul class="kp-list">
        ${result.covered.map((k) => `<li class="hit">✓ ${escapeHTML(k.label)}</li>`).join('')}
        ${result.missed.map((k) => `<li class="miss">✗ ${escapeHTML(k.label)}</li>`).join('')}
      </ul>
      ${result.transcript ? `<p class="heard">Heard: “${escapeHTML(firstAlternative(result.transcript))}”</p>` : ''}
    </div>`;
  document.getElementById('btn-submit').hidden = true;
  document.getElementById('btn-next').hidden = false;
}

function answerMC(index) {
  const card = currentCard();
  if (!card || session.answered) return;
  if (index == null || index < 0) {
    speak('I didn\'t catch which option. Say A, B, C, or D.');
    if (settings.handsFree) startListening();
    return;
  }
  session.answered = true;
  stopListening();

  const correct = index === card.correct;
  review(card.id, correct ? 4 : 1);
  session.results.push({ card, score: correct ? 1 : 0, missed: correct ? [] : [{ label: card.choices[card.correct] }] });

  document.querySelectorAll('.choice').forEach((btn) => {
    const i = Number(btn.dataset.index);
    if (i === card.correct) btn.classList.add('correct');
    else if (i === index) btn.classList.add('wrong');
  });

  const el = document.getElementById('feedback');
  el.hidden = false;
  el.className = `feedback ${correct ? 'good' : 'poor'}`;
  el.innerHTML = `<div class="feedback-score">${correct ? '✓' : '✗'}</div>
    <div class="feedback-body"><p class="feedback-line">${
      correct ? 'Correct.' : `Correct answer: ${escapeHTML(card.choices[card.correct])}`
    }</p>${card.explanation ? `<p>${escapeHTML(card.explanation)}</p>` : ''}</div>`;

  document.getElementById('btn-submit').hidden = true;
  document.getElementById('btn-reveal').hidden = true;
  document.getElementById('btn-next').hidden = false;

  const spoken = correct
    ? `Correct. ${card.explanation || ''}`
    : `Not quite. The answer is ${card.choices[card.correct]}. ${card.explanation || ''}`;
  speak(spoken).then(() => {
    if (canAutoAdvance()) setTimeout(() => nextCard(), 600);
  });
}

/** Match a spoken response to a choice: by letter, by ordinal, or by content. */
function matchChoice(transcript, card) {
  const text = normalize(transcript);
  const letterMatch = text.match(/\b(?:option|letter|answer)?\s*([a-f])\b/);
  if (letterMatch) {
    const i = letterMatch[1].charCodeAt(0) - 97;
    if (i < card.choices.length) return i;
  }
  const ordinals = ['first', 'second', 'third', 'fourth', 'fifth'];
  for (let i = 0; i < ordinals.length; i += 1) {
    if (text.includes(ordinals[i]) && i < card.choices.length) return i;
  }
  let best = -1;
  let bestScore = 0;
  card.choices.forEach((choice, i) => {
    const cw = normalize(choice).split(' ').filter((w) => w.length > 2);
    if (!cw.length) return;
    const hits = cw.filter((w) => text.includes(w)).length / cw.length;
    if (hits > bestScore) {
      bestScore = hits;
      best = i;
    }
  });
  return bestScore >= 0.5 ? best : -1;
}

function revealAnswer({ silent = false } = {}) {
  const card = currentCard();
  if (!card || card.type === 'mc') return;
  const box = document.getElementById('revealed');
  document.getElementById('revealed-text').textContent = card.answer;
  box.hidden = false;
  if (!silent) {
    if (!session.answered) {
      session.answered = true;
      review(card.id, 1);
      session.results.push({ card, score: 0, missed: card.keyPoints });
      document.getElementById('btn-submit').hidden = true;
      document.getElementById('btn-next').hidden = false;
    }
    stopListening();
    if (settings.readAnswerAloud) speak(card.answer);
  }
}

function skipCard() {
  const card = currentCard();
  if (card && !session.answered) {
    session.answered = true;
    review(card.id, 0);
    session.results.push({ card, score: 0, missed: card.keyPoints, skipped: true });
  }
  nextCard();
}

function nextCard() {
  if (!session) return;
  stopListening();
  stopSpeaking();
  session.index += 1;
  if (session.index >= session.queue.length) finishSession();
  else showCard();
}

function finishSession() {
  if (!session) return go('home');
  stopListening();
  const results = session.results;
  const avg = results.length
    ? results.reduce((sum, r) => sum + r.score, 0) / results.length
    : 0;
  recordSession({ deckId: session.deckId, title: session.title, cards: results.length, avgScore: avg });
  session.summary = { avg, results };
  summary();
}

/* ------------------------------------------------------------------ summary */

function summary() {
  if (!session || !session.summary) return go('home');
  const { avg, results } = session.summary;
  tpl('tpl-summary');

  document.getElementById('summary-score').textContent = `${Math.round(avg * 100)}%`;
  document.getElementById('summary-line').textContent =
    `${results.length} cards in “${session.title}”. Average key-point coverage ${Math.round(avg * 100)}%.`;

  const weak = results.filter((r) => r.score < 0.8);
  const list = document.getElementById('summary-weak');
  list.replaceChildren();
  if (!weak.length) {
    list.innerHTML = '<li class="muted">Nothing shaky — every card was 80% or better.</li>';
  }
  weak.forEach((r) => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${escapeHTML(r.card.prompt)}</strong>
      ${r.missed.length ? `<span class="muted">Missed: ${escapeHTML(r.missed.map((m) => m.label).join(', '))}</span>` : ''}`;
    list.append(li);
  });

  const again = document.getElementById('summary-again');
  if (!weak.length) again.disabled = true;
  again.addEventListener('click', () => {
    startSession(weak.map((r) => r.card), `${session.title} — misses`, session.deckId);
  });

  speak(`Session complete. You averaged ${Math.round(avg * 100)} percent. `
    + (weak.length ? `${weak.length} cards need another pass.` : 'Everything was solid.'));
}

/* -------------------------------------------------------------------- stats */

async function stats() {
  tpl('tpl-stats');
  decks = await loadDecks();
  const cards = allCards(decks);
  const counts = deckStats(cards);
  const states = allCardStates();
  const seen = Object.values(states).filter((s) => s.lastSeen).length;

  document.getElementById('stat-tiles').innerHTML = [
    ['Cards', cards.length],
    ['Studied', seen],
    ['Due now', counts.due],
    ['Solid', counts.mastered],
  ].map(([label, value]) => `<div class="tile"><b>${value}</b><span>${label}</span></div>`).join('');

  document.getElementById('stats-decks').innerHTML = decks.map((d) => {
    const c = deckStats(d.cards);
    return `<div class="stat-row">
      <span>${escapeHTML(d.title)}</span>
      <span class="bar"><i style="width:${pct(c.mastered, d.cards.length)}%"></i></span>
      <span class="muted">${c.mastered}/${d.cards.length}</span>
    </div>`;
  }).join('') || '<p class="muted">No decks yet.</p>';

  const history = getHistory().slice(0, 12);
  document.getElementById('stats-history').innerHTML = history.length
    ? history.map((h) => `<div class="stat-row">
        <span>${escapeHTML(h.title || h.deckId)}</span>
        <span class="muted">${new Date(h.at).toLocaleString()}</span>
        <span><b>${Math.round((h.avgScore || 0) * 100)}%</b> · ${h.cards} cards</span>
      </div>`).join('')
    : '<p class="muted">No sessions logged yet.</p>';

  document.getElementById('export-data').addEventListener('click', () => {
    const blob = new Blob([exportAll()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'pt-study-progress.json';
    a.click();
    URL.revokeObjectURL(a.href);
  });

  document.getElementById('reset-data').addEventListener('click', () => {
    if (confirm('Erase all scheduling and session history? Imported decks are kept.')) {
      resetProgress();
      stats();
    }
  });
}

/* ------------------------------------------------------------------- import */

function importView() {
  tpl('tpl-import');
  const box = document.getElementById('import-text');
  const result = document.getElementById('import-result');

  document.getElementById('import-preview').addEventListener('click', () => {
    pendingDeck = parseImport(box.value);
    result.innerHTML = pendingDeck.cards.length
      ? `<div class="notice">Parsed <b>${pendingDeck.cards.length}</b> cards for “${escapeHTML(pendingDeck.title)}”.</div>
         <ol class="preview-list">${pendingDeck.cards.slice(0, 5).map((c) => `
           <li><strong>${escapeHTML(c.prompt)}</strong>
           <div class="muted">${escapeHTML(c.answer || (c.choices || []).join(' / '))}</div>
           ${c.keyPoints && c.keyPoints.length ? `<div class="kp-preview">${c.keyPoints.map((k) => `<span>${escapeHTML(k.label)}</span>`).join('')}</div>` : ''}
           </li>`).join('')}</ol>`
      : '<div class="warning">Nothing parsed. Every card needs a line starting with <code>Q:</code> and one with <code>A:</code>.</div>';
  });

  document.getElementById('import-save').addEventListener('click', () => {
    const deck = pendingDeck && pendingDeck.cards.length ? pendingDeck : parseImport(box.value);
    if (!deck.cards.length) {
      result.innerHTML = '<div class="warning">Nothing to save yet — preview it first.</div>';
      return;
    }
    importDeck(deck);
    pendingDeck = null;
    box.value = '';
    result.innerHTML = `<div class="notice">Saved “${escapeHTML(deck.title)}” with ${deck.cards.length} cards.</div>`;
    renderCustomDecks();
  });

  renderCustomDecks();
}

function renderCustomDecks() {
  const host = document.getElementById('custom-decks');
  if (!host) return;
  const custom = getCustomDecks();
  if (!custom.length) {
    host.innerHTML = '<p class="muted">None yet.</p>';
    return;
  }
  host.replaceChildren();
  custom.forEach((deck) => {
    const row = document.createElement('div');
    row.className = 'stat-row';
    row.innerHTML = `<span>${escapeHTML(deck.title)}</span>
      <span class="muted">${deck.cards.length} cards</span>`;
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'ghost danger';
    del.textContent = 'Delete';
    del.addEventListener('click', () => {
      if (confirm(`Delete “${deck.title}”?`)) {
        deleteCustomDeck(deck.id);
        invalidate();
        renderCustomDecks();
      }
    });
    row.append(del);
    host.append(row);
  });
}

/* ----------------------------------------------------------------- settings */

function settingsView() {
  tpl('tpl-settings');
  const select = document.getElementById('voice-select');

  const fillVoices = () => {
    const voices = listVoices();
    select.replaceChildren();
    if (!voices.length) {
      select.innerHTML = '<option>System default</option>';
      return;
    }
    voices.forEach((v) => {
      const opt = document.createElement('option');
      opt.value = v.voiceURI;
      opt.textContent = `${v.name} (${v.lang})`;
      if (v.voiceURI === settings.voiceURI) opt.selected = true;
      select.append(opt);
    });
  };
  fillVoices();
  if (speechSupport.synth) window.speechSynthesis.onvoiceschanged = () => { loadVoices(); fillVoices(); };

  select.addEventListener('change', () => {
    settings = updateSettings({ voiceURI: select.value });
    setVoice(select.value);
  });

  const rate = document.getElementById('rate');
  const rateOut = document.getElementById('rate-out');
  rate.value = settings.rate;
  rateOut.textContent = `${Number(settings.rate).toFixed(2)}×`;
  rate.addEventListener('input', () => {
    rateOut.textContent = `${Number(rate.value).toFixed(2)}×`;
    settings = updateSettings({ rate: Number(rate.value) });
    setRate(Number(rate.value));
  });

  bindCheck('hands-free', 'handsFree');
  bindCheck('auto-advance', 'autoAdvance');
  bindCheck('read-answer', 'readAnswerAloud');

  document.getElementById('test-voice').addEventListener('click', () => {
    speak('Describe the Hawkins-Kennedy test: position, action, and positive finding.');
  });
}

function bindCheck(id, key) {
  const el = document.getElementById(id);
  el.checked = Boolean(settings[key]);
  el.addEventListener('change', () => {
    settings = updateSettings({ [key]: el.checked });
  });
}

/* -------------------------------------------------------------------- utils */

function escapeHTML(text) {
  return String(text == null ? '' : text).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[ch]));
}

function pct(part, whole) {
  return whole ? Math.round((part / whole) * 100) : 0;
}

function letter(i) {
  return String.fromCharCode(65 + i);
}

/** Recognition alternatives are joined with " | " — show only the top guess. */
function firstAlternative(text) {
  return String(text || '').split('|')[0].trim();
}

function statusLabel(status) {
  return { new: 'new card', due: 'review', learning: 'learning', mastered: 'solid' }[status] || status;
}

/* --------------------------------------------------------------------- boot */

setRate(settings.rate);
if (settings.voiceURI) setVoice(settings.voiceURI);
window.addEventListener('beforeunload', () => stopSpeaking());
document.addEventListener('keydown', (e) => {
  if (!session || e.target.matches('textarea, input')) return;
  if (e.code === 'Space') { e.preventDefault(); toggleListening(); }
  if (e.key === 'Enter') { e.preventDefault(); session.answered ? nextCard() : submitAnswer(readTyped()); }
});

go('home');
