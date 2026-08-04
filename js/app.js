/* App shell and routing. */

import { $, render, el, toast, setBack, setTitle, setDuePill, stat, downloadFile, pickFile } from './ui.js';
import * as speech from './speech.js';
import * as srs from './srs.js';
import { settings, stats, custom, progress, exportAll, importAll } from './store.js';
import { loadAll, invalidate, byTopic, shuffle, parseImport } from './deck.js';
import { runSession } from './modes/session.js';
import { runTeachback } from './modes/teachback.js';
import { runListen } from './modes/listen.js';

let allCards = [];

/* ---------- theme ---------- */

function applyTheme() {
  const pref = settings.get('theme');
  const dark = pref === 'dark' || (pref === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
}

$('themeBtn').addEventListener('click', () => {
  const order = ['auto', 'light', 'dark'];
  const next = order[(order.indexOf(settings.get('theme')) + 1) % order.length];
  settings.set('theme', next);
  applyTheme();
  toast(`Theme: ${next}`);
});

matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);

/* Any tap counts as the gesture iOS needs before it will speak. */
document.addEventListener('pointerdown', () => speech.unlockAudio(), { once: true });

/* ---------- home ---------- */

function showHome() {
  render('tpl-home');
  setTitle('PT Study');
  setBack(null);

  const due = srs.dueCards(allCards);
  setDuePill(due.length);

  const today = stats.today();
  const c = srs.counts(allCards);

  $('homeStats').replaceChildren(
    stat(due.length, 'due now'),
    stat(today.answered, 'today'),
    stat(stats.streak(), 'day streak')
  );

  $('reviewBadge').textContent = due.length ? String(due.length) : '';

  // Topic list with mastery bars.
  const groups = byTopic(allCards);
  const list = $('topicList');
  list.replaceChildren();

  for (const [topic, cards] of Array.from(groups).sort((a, b) => a[0].localeCompare(b[0]))) {
    const row = el('button', 'topic');
    row.append(el('span', 'topic-name', topic));

    const bar = el('div', 'topic-bar');
    const fill = el('i');
    fill.style.width = `${Math.round(srs.mastery(cards) * 100)}%`;
    bar.append(fill);
    row.append(bar);

    row.append(el('span', 'topic-count', String(cards.length)));
    row.addEventListener('click', () => startQuiz(cards, topic));
    list.append(row);
  }

  if (!allCards.length) {
    const empty = el('p', 'sub', 'No cards loaded yet. Add your workbook content to get started.');
    list.append(empty);
  }

  /* #view outlives every screen, so this handler is installed once at boot
     rather than per render — re-adding it here would stack a duplicate on
     every trip back to the home screen. */
}

document.getElementById('view').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-mode]');
  if (!btn) return;
  speech.unlockAudio();
  route(btn.dataset.mode);
});

function route(mode) {
  if (mode === 'review') startReview();
  else if (mode === 'quiz') showPicker('quiz');
  else if (mode === 'teachback') showPicker('teachback');
  else if (mode === 'listen') showPicker('listen');
  else if (mode === 'settings') showSettings();
  else if (mode === 'import') showImport();
}

/* ---------- sessions ---------- */

function startReview() {
  const due = srs.dueCards(allCards, { limit: 40 });
  if (!due.length) {
    toast('Nothing due right now — try a topic quiz.');
    return;
  }
  runSession({
    cards: due,
    title: 'Daily review',
    mode: 'review',
    onDone: showSummary,
    onExit: showHome,
  });
}

function startQuiz(cards, title, limit = 20) {
  const picked = limit > 0 ? shuffle(cards).slice(0, limit) : shuffle(cards);
  runSession({
    cards: picked,
    title,
    mode: 'quiz',
    onDone: showSummary,
    onExit: showHome,
  });
}

/* ---------- topic picker ---------- */

function showPicker(mode) {
  render('tpl-picker');
  setBack(showHome);

  const titles = {
    quiz: 'Quiz a topic',
    teachback: 'Teach-back',
    listen: 'Listen mode',
  };
  setTitle(titles[mode]);
  $('pickTitle').textContent = titles[mode];

  // Length only makes sense for quizzes; the other modes run until you stop.
  $('lenRow').hidden = mode !== 'quiz';

  const groups = byTopic(allCards);
  const list = $('pickList');
  list.replaceChildren();

  const selected = new Set();

  const allRow = el('button', 'topic selected');
  allRow.append(el('span', 'topic-name', 'Everything'));
  allRow.append(el('span', 'topic-count', String(allCards.length)));
  allRow.addEventListener('click', () => {
    selected.clear();
    for (const node of list.children) node.classList.remove('selected');
    allRow.classList.add('selected');
  });
  list.append(allRow);

  for (const [topic, cards] of Array.from(groups).sort((a, b) => a[0].localeCompare(b[0]))) {
    const row = el('button', 'topic');
    row.append(el('span', 'topic-name', topic));
    row.append(el('span', 'topic-count', String(cards.length)));
    row.addEventListener('click', () => {
      allRow.classList.remove('selected');
      if (selected.has(topic)) {
        selected.delete(topic);
        row.classList.remove('selected');
      } else {
        selected.add(topic);
        row.classList.add('selected');
      }
      if (!selected.size) allRow.classList.add('selected');
    });
    list.append(row);
  }

  $('pickStart').addEventListener('click', () => {
    speech.unlockAudio();
    const chosen = selected.size
      ? allCards.filter((c) => selected.has(c.topic))
      : allCards;
    const label = selected.size === 1 ? Array.from(selected)[0] : titles[mode];

    if (mode === 'quiz') startQuiz(chosen, label, Number($('pickLen').value));
    else if (mode === 'teachback') runTeachback({ cards: chosen, title: label, onExit: showHome });
    else runListen({ cards: chosen, title: label, onExit: showHome });
  });
}

/* ---------- summary ---------- */

function showSummary(results) {
  render('tpl-summary');
  setTitle('Session complete');
  setBack(showHome);

  const answered = results.filter((r) => !r.result.skipped);
  const correct = answered.filter((r) => r.result.correct).length;
  const avg = answered.length
    ? Math.round(answered.reduce((sum, r) => sum + (r.result.percent || 0), 0) / answered.length)
    : 0;
  // Relearned cards appear more than once in results; count distinct cards.
  const distinct = new Set(results.map((r) => r.card.id)).size;

  $('sumStats').replaceChildren(
    stat(distinct, 'cards'),
    stat(`${correct}/${answered.length || 0}`, 'solid'),
    stat(`${avg}%`, 'avg recall')
  );

  const weak = results.filter((r) => !r.result.correct);
  const list = $('sumWeak');
  list.replaceChildren();

  if (!weak.length) {
    list.append(el('li', null, 'Clean sweep. Nothing needs another look.'));
    $('sumAgain').hidden = true;
  } else {
    // De-duplicate: a relearned card can appear more than once.
    const seen = new Set();
    for (const r of weak) {
      if (seen.has(r.card.id)) continue;
      seen.add(r.card.id);
      const li = el('li');
      li.append(el('span', 'q', r.card.prompt));
      li.append(el('span', 'a', r.card.answer));
      list.append(li);
    }
    $('sumAgain').hidden = false;
    $('sumAgain').addEventListener('click', () => {
      const cards = Array.from(seen).map((id) => allCards.find((c) => c.id === id)).filter(Boolean);
      runSession({ cards, title: 'Misses', mode: 'quiz', onDone: showSummary, onExit: showHome });
    });
  }

  $('sumHome').addEventListener('click', showHome);
}

/* ---------- settings ---------- */

function showSettings() {
  render('tpl-settings');
  setTitle('Settings');
  setBack(showHome);

  const cfg = settings.all();

  // Voices arrive asynchronously in most browsers.
  const voiceSel = $('voiceSel');
  const fillVoices = () => {
    const list = speech.listVoices();
    voiceSel.replaceChildren();
    if (!list.length) {
      voiceSel.append(new Option('System default', ''));
      return;
    }
    voiceSel.append(new Option('System default', ''));
    for (const v of list) {
      const opt = new Option(`${v.name} — ${v.lang}`, v.voiceURI);
      voiceSel.append(opt);
    }
    voiceSel.value = cfg.voiceURI || '';
  };
  fillVoices();
  if ('speechSynthesis' in window) {
    speechSynthesis.addEventListener('voiceschanged', fillVoices, { once: true });
  }

  voiceSel.addEventListener('change', () => settings.set('voiceURI', voiceSel.value));
  $('testVoice').addEventListener('click', () => {
    speech.unlockAudio();
    speech.speak('Describe the Lachman test and what a positive result indicates.');
  });

  const rate = $('setRate');
  rate.value = cfg.rate;
  $('setRateVal').textContent = `${Number(cfg.rate).toFixed(2)}×`;
  rate.addEventListener('input', () => {
    $('setRateVal').textContent = `${Number(rate.value).toFixed(2)}×`;
    settings.set('rate', Number(rate.value));
  });

  const toggles = {
    setTTS: 'speakPrompts',
    setAutoMic: 'autoMic',
    setVoiceNav: 'voiceNav',
    setSpeakAnswer: 'speakAnswer',
    setStrict: 'strict',
  };
  for (const [id, key] of Object.entries(toggles)) {
    const box = $(id);
    box.checked = Boolean(cfg[key]);
    box.addEventListener('change', () => settings.set(key, box.checked));
  }

  $('exportBtn').addEventListener('click', () => {
    downloadFile(`pt-study-progress-${new Date().toISOString().slice(0, 10)}.json`, exportAll());
    toast('Progress exported.');
  });

  $('importProgBtn').addEventListener('click', async () => {
    const file = await pickFile('.json');
    if (!file) return;
    try {
      importAll(file.text);
      invalidate();
      allCards = await loadAll({ force: true });
      toast('Progress restored.');
      showHome();
    } catch (err) {
      toast(`Couldn't read that file: ${err.message}`);
    }
  });

  $('resetBtn').addEventListener('click', () => {
    if (!confirm('Erase all review history and streaks? Your added cards stay.')) return;
    progress.reset();
    toast('Progress cleared.');
    showHome();
  });

  // Be honest about what this browser can and can't do.
  const compat = $('compat');
  const lines = [];
  lines.push(`<b>Speaking:</b> ${speech.support.tts ? 'supported' : 'not supported in this browser'}`);
  lines.push(`<b>Listening:</b> ${speech.support.stt ? 'supported' : 'not supported — Chrome, Edge or Safari needed'}`);
  if (!speech.support.stt) {
    lines.push('Firefox has no speech recognition. Everything still works by typing, and listen mode is unaffected.');
  }
  if (location.protocol === 'file:') {
    lines.push('<b>Heads up:</b> opened as a local file. The microphone needs a real server — see the README for the one-line command.');
  }
  compat.innerHTML = lines.map((l) => `<p>${l}</p>`).join('');
}

/* ---------- import ---------- */

function showImport() {
  render('tpl-import');
  setTitle('Add content');
  setBack(showHome);

  let staged = [];

  const preview = $('importPreview');
  const actions = $('importActions');

  function doParse(text) {
    const { cards, errors } = parseImport(text);
    staged = cards;

    preview.replaceChildren();
    preview.hidden = false;

    if (errors.length) {
      for (const err of errors) preview.append(el('p', 'pv-err', err));
    }

    if (!cards.length) {
      preview.append(el('p', 'pv-err', 'No cards found. Check that each one has a Q: and an A: line.'));
      actions.hidden = true;
      return;
    }

    preview.append(el('p', 'pv-c', `${cards.length} card${cards.length === 1 ? '' : 's'} ready.`));
    for (const card of cards.slice(0, 40)) {
      const box = el('div', 'pv-card');
      box.append(el('div', 'pv-q', card.prompt));
      box.append(el('div', 'pv-a', card.answer));
      const keys = card.concepts.map((c) => c.label).join(' · ');
      box.append(el('div', 'pv-c', keys ? `Key points: ${keys}` : 'Key points: auto-detected from the answer'));
      preview.append(box);
    }
    if (cards.length > 40) preview.append(el('p', 'pv-c', `…and ${cards.length - 40} more.`));

    actions.hidden = false;
  }

  $('importParse').addEventListener('click', () => doParse($('importText').value));

  $('importFile').addEventListener('click', async () => {
    const file = await pickFile('.txt,.md,.json');
    if (!file) return;
    $('importText').value = file.text;
    doParse(file.text);
  });

  $('importSave').addEventListener('click', async () => {
    if (!staged.length) return;
    custom.add(staged);
    invalidate();
    allCards = await loadAll({ force: true });
    toast(`Added ${staged.length} cards.`);
    showHome();
  });

  $('importCancel').addEventListener('click', () => {
    staged = [];
    preview.hidden = true;
    actions.hidden = true;
  });

  // Show what's already been added, with a way to remove it.
  const mine = custom.all();
  const decks = $('customDecks');
  decks.replaceChildren();

  if (!mine.length) {
    decks.append(el('p', 'sub', 'Nothing added yet.'));
  } else {
    const groups = new Map();
    for (const c of mine) groups.set(c.topic, (groups.get(c.topic) || 0) + 1);
    for (const [topic, count] of groups) {
      const row = el('div', 'topic');
      row.append(el('span', 'topic-name', topic));
      row.append(el('span', 'topic-count', String(count)));
      const del = el('button', 'text-btn', 'Remove');
      del.addEventListener('click', async () => {
        if (!confirm(`Remove all ${count} cards in "${topic}"?`)) return;
        custom.removeTopic(topic);
        invalidate();
        allCards = await loadAll({ force: true });
        showImport();
      });
      row.append(del);
      decks.append(row);
    }
  }
}

/* ---------- boot ---------- */

async function boot() {
  applyTheme();
  try {
    allCards = await loadAll();
  } catch (err) {
    console.error(err);
    toast('Could not load the content files.');
    allCards = [];
  }
  showHome();
}

boot();
