/* ---------------------------------------------------------------
   PT Verbal Recall — application controller.
----------------------------------------------------------------*/
(function () {
  'use strict';

  const $ = function (id) { return document.getElementById(id); };
  const SETTINGS_KEY = 'pt-verbal-recall.settings.v1';

  /* Session modes. `filter` decides which cards qualify. */
  const MODES = [
    {
      id: 'recall',
      name: 'Verbal recall',
      desc: 'It asks, you answer out loud. Scored on the concepts you actually said.',
      filter: function () { return true; }
    },
    {
      id: 'teachback',
      name: 'Teach it back',
      desc: 'Broad prompts. Talk for 30–60s; you get a coverage report on what you missed.',
      filter: function (c) { return c.teachback === true || (c.keywords || []).length >= 5; }
    },
    {
      id: 'quiz',
      name: 'Spoken quiz',
      desc: 'Multiple choice, read aloud. Say the letter or the answer itself.',
      filter: function (c) { return !!c.choices; }
    },
    {
      id: 'rapid',
      name: 'Rapid fire',
      desc: 'Short factual recall, minimal chatter. Good for numbers and grades.',
      filter: function (c) { return !c.teachback && (c.keywords || []).length <= 4; }
    }
  ];

  /* ---------------- state ---------------- */

  const state = {
    decks: [],            // selected deck ids
    mode: 'recall',
    queue: [],
    index: 0,
    results: [],
    answered: false,
    startedAt: 0,
    streak: 0,
    bestStreak: 0,
    typing: false,
    spokenText: '',
    chosenChoice: -1,
    silenceTimer: null,
    advanceTimer: null
  };

  const settings = Object.assign({
    readAloud: true,
    readAnswer: true,
    handsFree: true,
    strict: false,
    rate: 1,
    voiceURI: null,
    length: '20',
    order: 'srs',
    decks: null,
    mode: 'recall'
  }, loadSettings());

  function loadSettings() {
    try { return JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {}; }
    catch (err) { return {}; }
  }

  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); }
    catch (err) { /* non-fatal */ }
  }

  /* ---------------- theme ---------------- */

  function initTheme() {
    const saved = localStorage.getItem('pt-verbal-recall.theme');
    if (saved) document.documentElement.setAttribute('data-theme', saved);

    $('themeBtn').addEventListener('click', function () {
      const cur = document.documentElement.getAttribute('data-theme');
      const sysDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const next = cur ? (cur === 'dark' ? 'light' : 'dark') : (sysDark ? 'light' : 'dark');
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('pt-verbal-recall.theme', next);
    });
  }

  /* ---------------- setup screen ---------------- */

  function renderDecks() {
    const wrap = $('deckList');
    wrap.innerHTML = '';

    PTContent.allDecks().forEach(function (deck) {
      const due = PTSrs.dueCount(deck.cards);
      const on = state.decks.indexOf(deck.id) !== -1;

      const label = document.createElement('label');
      label.className = 'deck' + (on ? ' on' : '');
      label.innerHTML =
        '<input type="checkbox" ' + (on ? 'checked' : '') + '>' +
        '<span>' +
          '<span class="deck-name"></span>' +
          '<span class="deck-sub">' +
            deck.cards.length + ' cards · ' +
            (due ? '<span class="deck-due">' + due + ' due</span>' : 'all caught up') +
          '</span>' +
        '</span>';
      label.querySelector('.deck-name').textContent = deck.name;

      label.querySelector('input').addEventListener('change', function (e) {
        toggleDeck(deck.id, e.target.checked);
        label.classList.toggle('on', e.target.checked);
        updateStartSummary();
      });

      wrap.appendChild(label);
    });
  }

  function toggleDeck(id, on) {
    const i = state.decks.indexOf(id);
    if (on && i === -1) state.decks.push(id);
    if (!on && i !== -1) state.decks.splice(i, 1);
    settings.decks = state.decks.slice();
    saveSettings();
  }

  function renderModes() {
    const wrap = $('modeList');
    wrap.innerHTML = '';

    MODES.forEach(function (mode) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mode' + (state.mode === mode.id ? ' on' : '');
      btn.innerHTML = '<span class="mode-name"></span><span class="mode-desc"></span>';
      btn.querySelector('.mode-name').textContent = mode.name;
      btn.querySelector('.mode-desc').textContent = mode.desc;

      btn.addEventListener('click', function () {
        state.mode = mode.id;
        settings.mode = mode.id;
        saveSettings();
        renderModes();
        updateStartSummary();
      });

      wrap.appendChild(btn);
    });
  }

  function candidateCards() {
    const mode = MODES.filter(function (m) { return m.id === state.mode; })[0] || MODES[0];
    return PTContent.cardsFor(state.decks).filter(mode.filter);
  }

  function updateStartSummary() {
    const cards = candidateCards();
    const due = PTSrs.dueCount(cards);
    const btn = $('startBtn');

    btn.disabled = cards.length === 0;

    if (!state.decks.length) {
      $('startSummary').textContent = 'Pick at least one topic above.';
    } else if (!cards.length) {
      $('startSummary').textContent = 'No cards match that mode in the topics you picked.';
    } else {
      $('startSummary').textContent = cards.length + ' cards available · ' + due + ' due now';
    }

    const total = PTSrs.dueCount(PTContent.allCards());
    const badge = $('dueBadge');
    badge.hidden = total === 0;
    badge.textContent = total + ' due';
  }

  function initSetupHandlers() {
    $('selectAllDecks').addEventListener('click', function () {
      state.decks = PTContent.allDecks().map(function (d) { return d.id; });
      settings.decks = state.decks.slice(); saveSettings();
      renderDecks(); updateStartSummary();
    });

    $('selectNoneDecks').addEventListener('click', function () {
      state.decks = [];
      settings.decks = []; saveSettings();
      renderDecks(); updateStartSummary();
    });

    $('selectDueDecks').addEventListener('click', function () {
      state.decks = PTContent.allDecks()
        .filter(function (d) { return PTSrs.dueCount(d.cards) > 0; })
        .map(function (d) { return d.id; });
      settings.decks = state.decks.slice(); saveSettings();
      renderDecks(); updateStartSummary();
    });

    const bind = function (id, key, prop) {
      const el = $(id);
      el[prop] = settings[key];
      el.addEventListener('change', function () {
        settings[key] = el[prop];
        saveSettings();
        if (prop === 'value') applyVoiceSettings();
      });
    };

    bind('optReadAloud', 'readAloud', 'checked');
    bind('optReadAnswer', 'readAnswer', 'checked');
    bind('optHandsFree', 'handsFree', 'checked');
    bind('optStrict', 'strict', 'checked');
    bind('sessionLength', 'length', 'value');
    bind('cardOrder', 'order', 'value');

    const rate = $('rateRange');
    rate.value = settings.rate;
    $('rateOut').textContent = Number(settings.rate).toFixed(2) + '×';
    rate.addEventListener('input', function () {
      settings.rate = Number(rate.value);
      $('rateOut').textContent = settings.rate.toFixed(2) + '×';
      PTSpeech.setRate(settings.rate);
      saveSettings();
    });

    $('voiceSelect').addEventListener('change', applyVoiceSettings);
    $('startBtn').addEventListener('click', startSession);
  }

  function applyVoiceSettings() {
    settings.voiceURI = $('voiceSelect').value || null;
    PTSpeech.setVoice(settings.voiceURI);
    PTSpeech.setRate(settings.rate);
    saveSettings();
  }

  function initVoices() {
    const sel = $('voiceSelect');

    if (!PTSpeech.hasSynthesis()) {
      sel.innerHTML = '<option>Speech output unavailable</option>';
      sel.disabled = true;
      return;
    }

    PTSpeech.onVoicesReady(function (voices) {
      if (!voices.length) {
        sel.innerHTML = '<option>System default</option>';
        return;
      }
      sel.innerHTML = '';
      voices.forEach(function (v) {
        const opt = document.createElement('option');
        opt.value = v.voiceURI;
        opt.textContent = v.name + ' (' + v.lang + ')';
        sel.appendChild(opt);
      });
      if (settings.voiceURI) sel.value = settings.voiceURI;
      applyVoiceSettings();
    });
  }

  function initMicWarning() {
    if (PTSpeech.supported()) return;
    const box = $('micWarning');
    box.hidden = false;
    box.innerHTML =
      '<strong>Voice input isn\'t available in this browser.</strong> ' +
      'Speech recognition needs Chrome, Edge, or Safari. Everything still works ' +
      'by typing, and prompts will still be read aloud — but for the speak-it-out-loud ' +
      'workflow, open this in one of those browsers.';
  }

  /* ---------------- session ---------------- */

  function startSession() {
    const cards = candidateCards();
    if (!cards.length) return;

    const ordered = PTSrs.order(cards, settings.order);
    const want = parseInt(settings.length, 10);

    let queue;
    if (want === 0) {
      queue = ordered.filter(function (c) { return PTSrs.isDue(c.id); });
      if (!queue.length) queue = ordered.slice(0, 20);
    } else {
      queue = ordered.slice(0, want);
    }

    state.queue = queue;
    state.index = 0;
    state.results = [];
    state.streak = 0;
    state.bestStreak = 0;
    state.startedAt = Date.now();

    showView('studyView');
    renderCard();
  }

  function showView(id) {
    ['setupView', 'studyView', 'resultsView'].forEach(function (v) {
      $(v).hidden = (v !== id);
    });
    window.scrollTo(0, 0);
  }

  function currentCard() { return state.queue[state.index]; }

  function renderCard() {
    clearTimers();
    PTSpeech.abort();
    PTSpeech.stopSpeaking();

    const card = currentCard();
    if (!card) { finishSession(); return; }

    state.answered = false;
    state.spokenText = '';
    state.chosenChoice = -1;
    state.typing = false;

    const modeDef = MODES.filter(function (m) { return m.id === state.mode; })[0];

    $('cardDeck').textContent = card.deckName || '';
    $('cardMode').textContent = modeDef ? modeDef.name : '';
    $('promptText').textContent = card.prompt;

    $('feedback').hidden = true;
    $('submitBtn').hidden = false;
    $('submitBtn').disabled = false;
    $('hintBox').hidden = true;
    $('typeWrap').hidden = true;
    $('typeInput').value = '';
    $('transcript').innerHTML = '';
    $('hintBtn').hidden = !card.hint;

    // Progress
    const pct = (state.index / state.queue.length) * 100;
    $('progressFill').style.width = pct + '%';
    $('progressText').textContent = (state.index + 1) + ' / ' + state.queue.length;

    const chip = $('streakChip');
    chip.hidden = state.streak < 2;
    chip.textContent = '🔥 ' + state.streak + ' in a row';

    // Choices (quiz mode only)
    const showChoices = state.mode === 'quiz' && card.choices;
    const wrap = $('choicesWrap');
    wrap.hidden = !showChoices;
    wrap.innerHTML = '';

    if (showChoices) {
      card.choices.forEach(function (text, i) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice';
        btn.dataset.index = String(i);
        btn.innerHTML = '<span class="choice-key">' + 'ABCDEF'[i] + '</span><span class="choice-text"></span>';
        btn.querySelector('.choice-text').textContent = text;
        btn.addEventListener('click', function () {
          if (state.answered) return;
          state.chosenChoice = i;
          wrap.querySelectorAll('.choice').forEach(function (c) { c.classList.remove('on'); });
          btn.classList.add('on');
        });
        wrap.appendChild(btn);
      });
    }

    updateMicHint();
    readPrompt(card);
  }

  function readPrompt(card) {
    if (!settings.readAloud) {
      if (settings.handsFree) autoListen();
      return;
    }

    let text = card.prompt;
    if (state.mode === 'quiz' && card.choices) {
      text += '. ' + card.choices.map(function (c, i) {
        return 'ABCDEF'[i] + '. ' + c;
      }).join('. ');
    }

    PTSpeech.speak(text, { rate: settings.rate }).then(function () {
      // Guard against the card changing while we were talking.
      if (currentCard() === card && !state.answered && settings.handsFree) autoListen();
    });
  }

  function autoListen() {
    if (!PTSpeech.supported() || state.typing || state.answered) return;
    startListening();
  }

  /* ---------------- microphone ---------------- */

  function updateMicHint() {
    const btn = $('micBtn');
    if (!PTSpeech.supported()) {
      btn.disabled = true;
      $('micHint').textContent = 'Voice input unavailable — use "Type instead" below.';
      return;
    }
    btn.disabled = false;
    $('micHint').textContent = PTSpeech.isListening()
      ? 'Listening… pause when you\'re done'
      : 'Tap the mic (or press Space) and say your answer';
  }

  function startListening() {
    if (state.answered) return;
    PTSpeech.stopSpeaking();

    $('micBtn').classList.add('listening');
    updateMicHint();

    PTSpeech.listen({
      onInterim: function (final, interim) {
        state.spokenText = final;
        const t = $('transcript');
        t.innerHTML = '';
        if (final) t.appendChild(document.createTextNode(final + ' '));
        if (interim) {
          const span = document.createElement('span');
          span.className = 'interim';
          span.textContent = interim;
          t.appendChild(span);
        }
        resetSilenceTimer();
      },
      onFinal: function (text) {
        if (text) state.spokenText = text;
      },
      onEnd: function () {
        $('micBtn').classList.remove('listening');
        clearTimeout(state.silenceTimer);
        updateMicHint();
        // Hands-free: a natural pause submits the answer.
        if (settings.handsFree && !state.answered && state.spokenText) {
          submitAnswer();
        }
      },
      onError: function (err) {
        $('micBtn').classList.remove('listening');
        if (err === 'not-allowed' || err === 'service-not-allowed') {
          $('micHint').textContent =
            'Microphone blocked. Allow mic access in your browser\'s site settings, then reload.';
        } else {
          $('micHint').textContent = 'Voice input hiccuped (' + err + '). Tap to retry or type instead.';
        }
      }
    });
  }

  function resetSilenceTimer() {
    clearTimeout(state.silenceTimer);
    // Teach-back answers are long and have natural pauses; give more room.
    const wait = state.mode === 'teachback' ? 4000 : 2200;
    state.silenceTimer = setTimeout(function () {
      if (PTSpeech.isListening()) PTSpeech.stop();
    }, wait);
  }

  function stopListening() {
    clearTimeout(state.silenceTimer);
    PTSpeech.stop();
    $('micBtn').classList.remove('listening');
  }

  /* ---------------- grading ---------------- */

  function submitAnswer() {
    if (state.answered) return;

    const card = currentCard();
    if (!card) return;

    stopListening();
    state.answered = true;

    const said = state.typing ? $('typeInput').value.trim() : state.spokenText.trim();

    let score, hits = [], misses = [], detail = [], issue = null;

    if (state.mode === 'quiz' && card.choices) {
      let picked = state.chosenChoice;
      if (picked === -1 && said) picked = PTScore.matchChoice(said, card.choices);
      const correct = typeof card.answerIndex === 'number' ? card.answerIndex : 0;
      score = picked === correct ? 1 : 0;

      $('choicesWrap').querySelectorAll('.choice').forEach(function (el, i) {
        el.classList.remove('on');
        if (i === correct) el.classList.add('correct');
        else if (i === picked) el.classList.add('wrong');
      });
    } else {
      const result = PTScore.grade(said, card, { strict: settings.strict });
      score = result.score;
      hits = result.hits;
      misses = result.misses;
      detail = result.detail;
      issue = result.issue;
    }

    if (!said && state.chosenChoice === -1) score = 0;

    showFeedback(card, score, detail, said, issue);
  }

  function showFeedback(card, score, detail, said, issue) {
    const verdict = PTScore.verdictFor(score);

    $('submitBtn').hidden = true;
    $('feedback').hidden = false;

    const vEl = $('scoreVerdict');
    vEl.textContent = verdict.label;
    vEl.className = 'verdict ' + verdict.cls;

    $('scorePct').textContent = Math.round(score * 100) + '%';

    const issueBox = $('scoreIssue');
    issueBox.hidden = !issue;
    if (issue) issueBox.textContent = issue;

    const chips = $('keywordChips');
    chips.innerHTML = '';
    detail.forEach(function (d) {
      const el = document.createElement('span');
      el.className = 'kw ' + (d.hit ? 'hit' : 'miss');
      el.textContent = d.label;
      chips.appendChild(el);
    });

    $('answerText').textContent = card.answer;

    const note = $('answerNote');
    note.hidden = !card.note;
    if (card.note) note.textContent = card.note;

    document.querySelectorAll('.grade').forEach(function (b) { b.classList.remove('on'); });

    // Provisional record — a self-grade below overwrites it.
    commitScore(card, score, said);

    if (settings.readAnswer && state.mode !== 'rapid') {
      PTSpeech.speak(card.answer, { rate: settings.rate }).then(scheduleAutoAdvance);
    } else {
      scheduleAutoAdvance();
    }

    $('nextBtn').focus({ preventScroll: true });
  }

  function scheduleAutoAdvance() {
    if (!settings.handsFree) return;
    clearTimeout(state.advanceTimer);
    state.advanceTimer = setTimeout(function () {
      if (state.answered) nextCard();
    }, 2600);
  }

  function commitScore(card, score, said) {
    const quality = Math.round(score * 5);
    PTSrs.record(card.id, quality);

    const existing = state.results.filter(function (r) { return r.card.id === card.id; })[0];
    if (existing) {
      existing.score = score;
    } else {
      state.results.push({ card: card, score: score, said: said || '' });
    }

    if (score >= 0.8) {
      state.streak++;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    } else {
      state.streak = 0;
    }
  }

  function initGradeButtons() {
    document.querySelectorAll('.grade').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const card = currentCard();
        if (!card || !state.answered) return;

        clearTimeout(state.advanceTimer);   // they're engaging; stop the auto-advance
        const grade = Number(btn.dataset.grade);
        const score = grade / 5;

        document.querySelectorAll('.grade').forEach(function (b) { b.classList.remove('on'); });
        btn.classList.add('on');

        // Undo the provisional streak effect before re-recording.
        const prev = state.results.filter(function (r) { return r.card.id === card.id; })[0];
        if (prev && prev.score >= 0.8 && score < 0.8) state.streak = Math.max(0, state.streak - 1);

        PTSrs.record(card.id, grade);
        if (prev) prev.score = score;

        const verdict = PTScore.verdictFor(score);
        $('scoreVerdict').textContent = verdict.label + ' (self-graded)';
        $('scoreVerdict').className = 'verdict ' + verdict.cls;
        $('scorePct').textContent = Math.round(score * 100) + '%';
      });
    });
  }

  /* ---------------- navigation ---------------- */

  function nextCard() {
    clearTimers();
    state.index++;
    if (state.index >= state.queue.length) finishSession();
    else renderCard();
  }

  function clearTimers() {
    clearTimeout(state.silenceTimer);
    clearTimeout(state.advanceTimer);
  }

  function finishSession() {
    clearTimers();
    PTSpeech.abort();
    PTSpeech.stopSpeaking();

    const results = state.results;
    const avg = results.length
      ? results.reduce(function (a, r) { return a + r.score; }, 0) / results.length
      : 0;

    $('statScore').textContent = Math.round(avg * 100) + '%';
    $('statCount').textContent = String(results.length);
    $('statStreak').textContent = String(state.bestStreak);

    const mins = Math.max(1, Math.round((Date.now() - state.startedAt) / 60000));
    $('statTime').textContent = mins + ' min';

    const weak = results
      .filter(function (r) { return r.score < 0.8; })
      .sort(function (a, b) { return a.score - b.score; })
      .slice(0, 8);

    const list = $('weakList');
    list.innerHTML = '';

    if (!weak.length) {
      const li = document.createElement('li');
      li.innerHTML = '<span class="empty">Nothing shaky — clean run. Come back tomorrow and the spacing will pick the next batch.</span>';
      list.appendChild(li);
      $('againBtn').hidden = true;
    } else {
      $('againBtn').hidden = false;
      weak.forEach(function (r) {
        const li = document.createElement('li');
        const text = document.createElement('span');
        text.textContent = r.card.prompt;
        const pct = document.createElement('span');
        pct.className = 'wl-score ' + (r.score < 0.5 ? 'bad' : 'mid');
        pct.textContent = Math.round(r.score * 100) + '%';
        li.appendChild(text);
        li.appendChild(pct);
        list.appendChild(li);
      });
    }

    state.weakCards = weak.map(function (r) { return r.card; });
    showView('resultsView');
    renderDecks();
    updateStartSummary();
  }

  function initNav() {
    $('nextBtn').addEventListener('click', nextCard);
    $('submitBtn').addEventListener('click', submitAnswer);

    $('skipBtn').addEventListener('click', function () {
      if (state.answered) { nextCard(); return; }
      const card = currentCard();
      state.answered = true;
      stopListening();
      showFeedback(card, 0, (card.keywords || []).map(function (g) {
        return { label: g[0].replace(/^!/, ''), hit: false };
      }), '', null);
    });

    $('hintBtn').addEventListener('click', function () {
      const card = currentCard();
      if (!card || !card.hint) return;
      const box = $('hintBox');
      box.hidden = false;
      box.textContent = card.hint;
      PTSpeech.speak(card.hint, { rate: settings.rate, mute: !settings.readAloud });
    });

    $('typeToggle').addEventListener('click', function () {
      state.typing = !state.typing;
      $('typeWrap').hidden = !state.typing;
      $('typeToggle').textContent = state.typing ? 'Use voice instead' : 'Type instead';
      if (state.typing) { stopListening(); $('typeInput').focus(); }
    });

    $('typeInput').addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submitAnswer(); }
    });

    $('micBtn').addEventListener('click', function () {
      if (PTSpeech.isListening()) stopListening();
      else startListening();
    });

    $('quitBtn').addEventListener('click', function () {
      if (state.results.length) finishSession();
      else { clearTimers(); PTSpeech.abort(); PTSpeech.stopSpeaking(); showView('setupView'); }
    });

    $('homeBtn').addEventListener('click', function () {
      clearTimers(); PTSpeech.abort(); PTSpeech.stopSpeaking();
      renderDecks(); updateStartSummary(); showView('setupView');
    });

    $('homeBtn2').addEventListener('click', function () { showView('setupView'); });

    $('againBtn').addEventListener('click', function () {
      if (!state.weakCards || !state.weakCards.length) return;
      state.queue = state.weakCards.slice();
      state.index = 0;
      state.results = [];
      state.streak = 0;
      state.bestStreak = 0;
      state.startedAt = Date.now();
      showView('studyView');
      renderCard();
    });

    // Keyboard: Space toggles the mic, Enter submits / advances.
    document.addEventListener('keydown', function (e) {
      if ($('studyView').hidden) return;
      const typingInField = document.activeElement &&
        /^(TEXTAREA|INPUT|SELECT)$/.test(document.activeElement.tagName);

      if (e.code === 'Space' && !typingInField) {
        e.preventDefault();
        if (state.answered) return;
        if (PTSpeech.isListening()) stopListening();
        else startListening();
      }

      if (e.key === 'Enter' && !typingInField) {
        e.preventDefault();
        if (state.answered) nextCard();
        else submitAnswer();
      }
    });
  }

  /* ---------------- boot ---------------- */

  function init() {
    initTheme();

    const known = PTContent.allDecks().map(function (d) { return d.id; });
    state.decks = Array.isArray(settings.decks)
      ? settings.decks.filter(function (id) { return known.indexOf(id) !== -1; })
      : known.slice();
    state.mode = settings.mode || 'recall';

    renderDecks();
    renderModes();
    initSetupHandlers();
    initGradeButtons();
    initNav();
    initVoices();
    initMicWarning();
    updateStartSummary();

    PTSpeech.setRate(settings.rate);

    // Don't leave a voice talking to an empty room.
    window.addEventListener('pagehide', function () {
      PTSpeech.abort(); PTSpeech.stopSpeaking();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
