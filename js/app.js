// Screens and routing.

import * as store from './store.js';
import { parseContent, makeCard, MODES_FOR_TYPE } from './parser.js';
import { startSession, MODE_LIST, MODES } from './session.js';
import {
  canListen, canSpeak, loadVoices, getVoices, speak, cancelSpeech, COMMAND_HELP,
} from './speech.js';
import { isDue, dueCount } from './srs.js';
import { STARTER_DECK_NAME, STARTER_CARDS } from '../data/starter-cpt.js';
import {
  $, el, template, render, toast, modal, confirmAction, chooseAction,
  relativeTime, dueLabel, download, pickFile, TYPE_LABELS,
} from './ui.js';

// Draft state for the paste -> review -> save flow.
let draft = { deckId: null, deckName: '', text: '', cards: [], strategy: '' };
let activeSession = null;

// --- Router ---------------------------------------------------------------

const routes = {
  home: renderHome,
  deck: renderDeck,
  paste: renderPaste,
  review: renderReview,
  settings: renderSettings,
  stats: renderStats,
};

function go(route, params = {}) {
  if (activeSession && route !== 'study') { activeSession = null; }
  const view = routes[route];
  if (!view) { go('home'); return; }
  const hash = params.deckId ? `#${route}/${params.deckId}` : `#${route}`;
  if (location.hash !== hash) {
    history.pushState({ route, params }, '', hash);
  }
  view(params);
}

function parseHash() {
  const [, route = 'home', deckId] = location.hash.match(/^#([^/]+)(?:\/(.+))?$/) || [];
  return { route: routes[route] ? route : 'home', params: deckId ? { deckId } : {} };
}

window.addEventListener('popstate', () => {
  cancelSpeech();
  const { route, params } = parseHash();
  routes[route](params);
});

// Global delegated navigation for `data-nav` buttons.
document.addEventListener('click', (event) => {
  const navButton = event.target.closest('[data-nav]');
  if (!navButton) return;
  cancelSpeech();
  go(navButton.dataset.nav);
});

// --- Home -----------------------------------------------------------------

function renderHome() {
  const node = template('tpl-home');
  const decks = store.getDecks();
  const list = node.querySelector('#deck-list');
  const empty = node.querySelector('#empty-state');

  const warning = supportWarning();
  if (warning) node.querySelector('#support-warning').replaceWith(warning);

  if (!decks.length) {
    empty.hidden = false;
  } else {
    const states = store.getStates();
    for (const deck of decks) {
      const cards = store.getCards(deck.id);
      const due = dueCount(cards, states);
      list.append(el('button', {
        class: 'deck-card',
        type: 'button',
        onclick: () => go('deck', { deckId: deck.id }),
      }, [
        el('div', {}, [
          el('h3', { text: deck.name }),
          el('p', {
            class: 'meta',
            text: `${cards.length} card${cards.length === 1 ? '' : 's'} · added ${relativeTime(deck.created)}`,
          }),
        ]),
        el('span', {
          class: due ? 'pill' : 'pill quiet',
          text: due ? `${due} due` : 'all caught up',
        }),
      ]));
    }
  }

  node.querySelector('[data-action="new-deck"]')?.addEventListener('click', () => startPaste(null));
  node.querySelector('[data-action="import"]')?.addEventListener('click', doImport);
  node.querySelector('[data-action="load-starter"]')?.addEventListener('click', loadStarter);

  render(node);
}

function supportWarning() {
  if (canListen && canSpeak) return null;
  if (!canListen && !canSpeak) {
    return el('div', { class: 'notice' }, [
      el('strong', { text: 'This browser has no voice support.' }),
      'Everything still works by typing, but for the spoken modes use Chrome on desktop or Android.',
    ]);
  }
  if (!canListen) {
    return el('div', { class: 'notice' }, [
      el('strong', { text: 'This browser can talk but not listen.' }),
      'Prompts will be read aloud and you can type your answers. For speaking your answers, use Chrome on desktop or Android — iPhone Safari does not support speech recognition.',
    ]);
  }
  return el('div', { class: 'notice' }, [
    el('strong', { text: 'No text-to-speech here.' }),
    'Prompts will show on screen instead of being read aloud.',
  ]);
}

function loadStarter() {
  const deck = store.createDeck(STARTER_DECK_NAME);
  store.addCards(deck.id, STARTER_CARDS.map((c) => makeCard(c)));
  toast(`Loaded ${STARTER_CARDS.length} sample cards.`);
  go('deck', { deckId: deck.id });
}

// --- Deck -----------------------------------------------------------------

function renderDeck({ deckId }) {
  const deck = store.getDeck(deckId);
  if (!deck) { go('home'); return; }

  const node = template('tpl-deck');
  const cards = store.getCards(deckId);
  const states = store.getStates();
  const due = dueCount(cards, states);

  node.querySelector('#deck-title').textContent = deck.name;
  node.querySelector('#deck-summary').textContent = cards.length
    ? `${cards.length} cards · ${due} due now`
    : 'No cards yet — add some content to get started.';
  node.querySelector('#card-count').textContent = cards.length ? `(${cards.length})` : '';

  // Study modes
  const grid = node.querySelector('#mode-grid');
  for (const mode of MODE_LIST) {
    const usable = cards.filter((c) => (c.modes || []).includes(mode.id)).length;
    grid.append(el('button', {
      class: 'mode-card',
      type: 'button',
      disabled: usable === 0,
      onclick: () => launch(deckId, mode.id),
    }, [
      el('span', { class: 'mode-icon', text: mode.icon }),
      el('div', {}, [
        el('h3', { text: mode.name }),
        el('p', { text: usable ? mode.blurb : 'No cards suit this mode yet.' }),
      ]),
    ]));
  }

  // Card list
  const list = node.querySelector('#card-list');
  if (!cards.length) {
    list.append(el('p', { class: 'muted', text: 'Nothing here yet.' }));
  }
  for (const card of cards) {
    list.append(cardRow(card, {
      onChange: () => renderDeck({ deckId }),
      state: states[card.id],
    }));
  }

  node.querySelector('[data-action="add-content"]').addEventListener('click', () => startPaste(deckId));
  node.querySelector('[data-action="deck-menu"]').addEventListener('click', () => deckMenu(deck));

  render(node);
}

async function deckMenu(deck) {
  const action = await chooseAction({
    title: deck.name,
    options: [
      { value: 'rename', label: 'Rename deck' },
      { value: 'reset', label: 'Reset review progress' },
      { value: 'export', label: 'Export this deck' },
      { value: 'delete', label: 'Delete deck', danger: true },
    ],
  });
  if (!action) return;

  if (action === 'rename') {
    const answer = await modal({
      title: 'Rename deck',
      fields: [{ label: 'Deck name', value: deck.name }],
      confirmLabel: 'Save',
    });
    if (answer) {
      store.renameDeck(deck.id, answer[0]);
      renderDeck({ deckId: deck.id });
    }
    return;
  }

  if (action === 'reset') {
    const sure = await confirmAction(
      'Reset progress?',
      `Every card in "${deck.name}" goes back to being unseen. The cards themselves are kept.`,
      { confirmLabel: 'Reset progress' },
    );
    if (sure) {
      store.resetProgress(deck.id);
      toast('Progress reset.');
      renderDeck({ deckId: deck.id });
    }
    return;
  }

  if (action === 'export') {
    const stamp = new Date().toISOString().slice(0, 10);
    const slug = deck.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    download(`${slug || 'deck'}-${stamp}.json`, store.exportDeck(deck.id));
    toast('Deck exported.');
    return;
  }

  const wipe = await confirmAction(
    'Delete this deck?',
    `"${deck.name}" and all its cards and progress will be removed. This cannot be undone.`,
    { confirmLabel: 'Delete deck' },
  );
  if (wipe) {
    store.deleteDeck(deck.id);
    toast('Deck deleted.');
    go('home');
  }
}

function cardRow(card, { onChange, state, editable = true }) {
  const row = el('div', { class: 'study-card' }, [
    el('span', { class: 'type-tag', text: TYPE_LABELS[card.type] || card.type }),
    el('p', { class: 'prompt', text: card.prompt }),
    el('p', { class: 'answer', text: card.answer }),
  ]);

  if (state?.history?.length) {
    row.append(el('p', {
      class: 'score-line muted',
      text: `Seen ${state.history.length}× · ${dueLabel(state.due)}${state.lapses ? ` · ${state.lapses} lapse${state.lapses === 1 ? '' : 's'}` : ''}`,
    }));
  }

  if (!editable) return row;

  const actions = el('div', { class: 'card-actions' }, [
    el('button', {
      class: 'btn btn-ghost btn-sm', type: 'button',
      onclick: () => editCard(card, onChange, row),
    }, ['Edit']),
    el('button', {
      class: 'btn btn-ghost btn-sm', type: 'button',
      onclick: () => { cancelSpeech(); speak(`${card.prompt}. ${card.answer}`, store.getSettings()); },
    }, ['🔊']),
    el('button', {
      class: 'btn btn-ghost btn-sm', type: 'button',
      onclick: async () => {
        if (await confirmAction('Delete this card?', card.prompt, { confirmLabel: 'Delete' })) {
          store.deleteCard(card.id);
          onChange();
        }
      },
    }, ['Delete']),
  ]);
  row.append(actions);
  return row;
}

function editCard(card, onChange, row) {
  const promptInput = el('input', { type: 'text', value: card.prompt });
  const answerInput = el('textarea', { rows: 4 });
  answerInput.value = card.answer;
  const typeSelect = el('select', {}, Object.keys(MODES_FOR_TYPE).map((t) => el('option', {
    value: t, selected: t === card.type,
  }, [TYPE_LABELS[t] || t])));

  const editor = el('div', { class: 'study-card' }, [
    el('span', { class: 'type-tag', text: 'Editing' }),
    typeSelect,
    promptInput,
    answerInput,
    el('div', { class: 'card-actions' }, [
      el('button', {
        class: 'btn btn-primary btn-sm', type: 'button',
        onclick: () => {
          const type = typeSelect.value;
          const answer = answerInput.value.trim();
          const updated = {
            type,
            prompt: promptInput.value.trim(),
            answer,
            modes: MODES_FOR_TYPE[type],
          };
          // Points are derived from the answer; re-derive when it changes.
          if (answer !== card.answer) updated.points = splitPoints(answer);
          store.updateCard(card.id, updated);
          onChange();
        },
      }, ['Save']),
      el('button', {
        class: 'btn btn-ghost btn-sm', type: 'button',
        onclick: () => onChange(),
      }, ['Cancel']),
    ]),
  ]);

  row.replaceWith(editor);
  promptInput.focus();
}

function splitPoints(answer) {
  return parseContent(`Q: x\nA: ${answer}`).cards[0]?.points || [];
}

// --- Paste & review -------------------------------------------------------

function startPaste(deckId) {
  const deck = deckId ? store.getDeck(deckId) : null;
  draft = {
    deckId,
    deckName: deck?.name || '',
    text: '',
    cards: [],
    strategy: '',
  };
  go('paste', deckId ? { deckId } : {});
}

function renderPaste() {
  const node = template('tpl-paste');
  const nameInput = node.querySelector('#paste-deck-name');
  const textInput = node.querySelector('#paste-input');

  nameInput.value = draft.deckName;
  textInput.value = draft.text;
  if (draft.deckId) {
    nameInput.value = draft.deckName;
    nameInput.disabled = true;
  }

  node.querySelector('[data-action="parse"]').addEventListener('click', () => {
    draft.deckName = nameInput.value.trim();
    draft.text = textInput.value;

    if (!draft.text.trim()) {
      toast('Paste something first.', { error: true });
      return;
    }
    if (!draft.deckId && !draft.deckName) {
      draft.deckName = suggestDeckName(draft.text);
    }

    const { cards, strategy } = parseContent(draft.text);
    if (!cards.length) {
      toast("Couldn't find anything to make cards from.", { error: true });
      return;
    }
    draft.cards = cards;
    draft.strategy = strategy;
    go('review', draft.deckId ? { deckId: draft.deckId } : {});
  });

  node.querySelectorAll('[data-action="cancel"]').forEach((b) => b.addEventListener('click', () => {
    if (draft.deckId) go('deck', { deckId: draft.deckId });
    else go('home');
  }));

  render(node);
  textInput.focus();
}

function suggestDeckName(text) {
  const first = text.split('\n').map((l) => l.trim()).find(Boolean) || 'New deck';
  return first.replace(/^#{1,6}\s*/, '').slice(0, 60);
}

function renderReview() {
  const node = template('tpl-review');
  const list = node.querySelector('#review-list');

  const summarize = () => {
    node.querySelector('#review-summary').textContent =
      `${draft.cards.length} cards from your ${draft.strategy}. Edit or drop anything that came out wrong — nothing saves until you press the button.`;
  };
  summarize();

  const redraw = () => {
    list.replaceChildren();
    if (!draft.cards.length) {
      list.append(el('p', { class: 'muted', text: 'No cards left. Go back and try different text.' }));
    }
    draft.cards.forEach((card, i) => {
      list.append(draftRow(card, i, redraw));
    });
    node.querySelector('#review-summary').textContent =
      `${draft.cards.length} cards from your ${draft.strategy}. Edit or drop anything that came out wrong — nothing saves until you press the button.`;
  };
  redraw();

  node.querySelector('[data-action="save"]').addEventListener('click', () => {
    if (!draft.cards.length) { toast('Nothing to save.', { error: true }); return; }
    const deckId = draft.deckId || store.createDeck(draft.deckName).id;
    store.addCards(deckId, draft.cards);
    toast(`Saved ${draft.cards.length} cards.`);
    draft = { deckId: null, deckName: '', text: '', cards: [], strategy: '' };
    go('deck', { deckId });
  });

  node.querySelectorAll('[data-action="back"]').forEach((b) => b.addEventListener('click', () => {
    go('paste', draft.deckId ? { deckId: draft.deckId } : {});
  }));

  render(node);
}

function draftRow(card, index, redraw) {
  const row = cardRow(card, { onChange: redraw, editable: false });

  const typeSelect = el('select', {}, Object.keys(MODES_FOR_TYPE).map((t) => el('option', {
    value: t, selected: t === card.type,
  }, [TYPE_LABELS[t] || t])));
  typeSelect.addEventListener('change', () => {
    card.type = typeSelect.value;
    card.modes = MODES_FOR_TYPE[card.type];
    redraw();
  });

  row.append(el('div', { class: 'card-actions' }, [
    typeSelect,
    el('button', {
      class: 'btn btn-ghost btn-sm', type: 'button',
      onclick: () => { editDraft(card, redraw, row); },
    }, ['Edit']),
    el('button', {
      class: 'btn btn-ghost btn-sm', type: 'button',
      onclick: () => { draft.cards.splice(index, 1); redraw(); },
    }, ['Drop']),
  ]));
  return row;
}

function editDraft(card, redraw, row) {
  const promptInput = el('input', { type: 'text', value: card.prompt });
  const answerInput = el('textarea', { rows: 4 });
  answerInput.value = card.answer;

  const editor = el('div', { class: 'study-card' }, [
    el('span', { class: 'type-tag', text: 'Editing' }),
    promptInput,
    answerInput,
    el('div', { class: 'card-actions' }, [
      el('button', {
        class: 'btn btn-primary btn-sm', type: 'button',
        onclick: () => {
          card.prompt = promptInput.value.trim();
          if (answerInput.value.trim() !== card.answer) {
            card.answer = answerInput.value.trim();
            card.points = splitPoints(card.answer);
          }
          redraw();
        },
      }, ['Done']),
      el('button', { class: 'btn btn-ghost btn-sm', type: 'button', onclick: redraw }, ['Cancel']),
    ]),
  ]);
  row.replaceWith(editor);
  promptInput.focus();
}

// --- Study ----------------------------------------------------------------

function launch(deckId, modeId, cards) {
  cancelSpeech();
  history.pushState({ route: 'study' }, '', `#study/${deckId}`);
  activeSession = startSession({
    deckId,
    modeId,
    cards,
    onFinish: (summary) => { activeSession = null; renderSummary(summary); },
  });
  if (!activeSession) go('deck', { deckId });
}

function renderSummary(summary) {
  const node = template('tpl-summary');
  const percent = Math.round(summary.avgScore * 100);

  node.querySelector('#score-hero').append(
    el('div', { class: 'big', text: summary.answered ? `${percent}%` : '—' }),
    el('div', {
      class: 'sub',
      text: summary.answered
        ? `${summary.answered} of ${summary.total} cards · ${summary.mode.name}`
        : 'Nothing answered this time.',
    }),
  );

  const body = node.querySelector('#summary-body');
  if (summary.answered) {
    const rough = summary.results
      .filter((r) => r.quality < 3)
      .map((r) => store.getCard(r.cardId))
      .filter(Boolean);

    if (rough.length) {
      body.append(
        el('h2', { class: 'section-label', text: `Worth another look (${rough.length})` }),
        el('div', { class: 'card-list' }, rough.map((c) => cardRow(c, {
          onChange: () => {}, editable: false,
        }))),
        el('div', { class: 'row' }, [
          el('button', {
            class: 'btn btn-ghost',
            type: 'button',
            onclick: () => launch(summary.deckId, summary.mode.id, rough),
          }, ['Drill just these']),
        ]),
      );
    } else {
      body.append(el('p', { class: 'muted', text: 'Clean run — nothing flagged.' }));
    }
  }

  node.querySelector('[data-action="again"]').addEventListener('click', () => {
    launch(summary.deckId, summary.mode.id);
  });

  render(node);
}

// --- Settings -------------------------------------------------------------

function renderSettings() {
  const node = template('tpl-settings');
  const settings = store.getSettings();

  // Voices can take a moment to arrive (and on some platforms never do), so
  // the screen renders straight away and the list fills in behind it.
  const voiceSelect = node.querySelector('#set-voice');
  voiceSelect.append(el('option', { value: '' }, ['Loading voices…']));
  voiceSelect.disabled = true;
  voiceSelect.addEventListener('change', () => {
    store.updateSettings({ voiceURI: voiceSelect.value || null });
  });

  loadVoices().then(() => {
    const voices = getVoices().filter((v) => v.lang.startsWith('en'));
    voiceSelect.replaceChildren(el('option', { value: '' }, ['System default']));
    for (const voice of voices) {
      voiceSelect.append(el('option', {
        value: voice.voiceURI,
        selected: voice.voiceURI === store.getSettings().voiceURI,
      }, [`${voice.name} (${voice.lang})`]));
    }
    voiceSelect.disabled = voices.length === 0;
  });

  bindRange(node, '#set-rate', '#set-rate-out', settings.rate,
    (v) => `${v.toFixed(2)}×`, (v) => store.updateSettings({ rate: v }));
  bindRange(node, '#set-silence', '#set-silence-out', settings.silenceMs,
    (v) => `${(v / 1000).toFixed(2)}s`, (v) => store.updateSettings({ silenceMs: v }));
  bindRange(node, '#set-length', '#set-length-out', settings.sessionLength,
    (v) => `${v}`, (v) => store.updateSettings({ sessionLength: v }));

  bindCheck(node, '#set-transcript', settings.showTranscript,
    (v) => store.updateSettings({ showTranscript: v }));
  bindCheck(node, '#set-autospeak', settings.autoSpeak,
    (v) => store.updateSettings({ autoSpeak: v }));

  node.querySelector('[data-action="test-voice"]').addEventListener('click', () => {
    cancelSpeech();
    speak(
      'Name the five phases of the OPT model.',
      { ...store.getSettings(), voiceURI: store.getSettings().voiceURI },
    );
  });

  node.querySelector('[data-action="export"]').addEventListener('click', () => {
    const stamp = new Date().toISOString().slice(0, 10);
    download(`say-it-backup-${stamp}.json`, store.exportData());
    toast('Backup downloaded.');
  });
  node.querySelector('[data-action="import"]').addEventListener('click', doImport);
  node.querySelector('[data-action="wipe"]').addEventListener('click', async () => {
    const sure = await confirmAction(
      'Delete everything?',
      'Every deck, card, and bit of progress on this device. Export a backup first if you might want it back.',
      { confirmLabel: 'Delete everything' },
    );
    if (sure) { store.clearAll(); toast('All data cleared.'); go('home'); }
  });

  if (canListen) {
    node.querySelector('.stack').append(
      el('h2', { class: 'section-label', text: 'Voice commands (hands-free mode)' }),
      el('div', { class: 'card-list' }, COMMAND_HELP.map((c) => el('div', { class: 'study-card' }, [
        el('p', { class: 'prompt', text: c.say }),
        el('p', { class: 'answer', text: c.does }),
      ]))),
    );
  }

  render(node);
}

function bindRange(root, inputSel, outputSel, value, format, onChange) {
  const input = root.querySelector(inputSel);
  const output = root.querySelector(outputSel);
  input.value = value;
  output.textContent = format(Number(value));
  input.addEventListener('input', () => {
    output.textContent = format(Number(input.value));
  });
  input.addEventListener('change', () => onChange(Number(input.value)));
}

function bindCheck(root, sel, value, onChange) {
  const input = root.querySelector(sel);
  input.checked = Boolean(value);
  input.addEventListener('change', () => onChange(input.checked));
}

async function doImport() {
  const text = await pickFile();
  if (!text) return;
  try {
    const { decks, cards } = store.importData(text);
    toast(`Imported ${cards} cards across ${decks} new decks.`);
    go('home');
  } catch (err) {
    toast(err.message || 'That file could not be read.', { error: true });
  }
}

// --- Stats ----------------------------------------------------------------

function renderStats() {
  const node = template('tpl-stats');
  const cards = store.getCards();
  const states = store.getStates();
  const sessions = store.getSessions();

  const seen = cards.filter((c) => states[c.id]?.history?.length).length;
  const due = cards.filter((c) => isDue(states[c.id])).length;
  const recent = sessions.slice(-20);
  const avg = recent.length
    ? Math.round((recent.reduce((s, x) => s + x.avgScore, 0) / recent.length) * 100)
    : 0;

  const stats = [
    [cards.length, 'cards total'],
    [seen, 'cards studied'],
    [due, 'due now'],
    [recent.length ? `${avg}%` : '—', 'recent average'],
  ];
  node.querySelector('#stat-row').append(...stats.map(([value, label]) => el('div', { class: 'stat' }, [
    el('div', { class: 'value', text: String(value) }),
    el('div', { class: 'label', text: label }),
  ])));

  const weakList = node.querySelector('#weak-list');
  const weak = store.weakCards(null, 8);
  if (!weak.length) {
    weakList.append(el('p', { class: 'muted', text: 'Nothing flagged yet — study a bit and the shaky cards collect here.' }));
  } else {
    for (const { card } of weak) {
      weakList.append(cardRow(card, { onChange: renderStats, state: states[card.id], editable: false }));
    }
  }

  const sessionList = node.querySelector('#session-list');
  if (!sessions.length) {
    sessionList.append(el('p', { class: 'muted', text: 'No sessions yet.' }));
  } else {
    for (const s of [...sessions].reverse().slice(0, 15)) {
      const mode = MODES[s.mode]?.meta;
      sessionList.append(el('div', { class: 'session' }, [
        el('span', { text: `${mode?.icon || ''} ${mode?.name || s.mode} · ${s.answered} cards` }),
        el('span', { class: 'when', text: `${Math.round(s.avgScore * 100)}% · ${relativeTime(s.at)}` }),
      ]));
    }
  }

  render(node);
}

// --- Boot -----------------------------------------------------------------

loadVoices();
// A study session can't be restored from a URL, so parseHash() resolves any
// unknown route (including #study/...) to home.
const initial = parseHash();
routes[initial.route](initial.params);
