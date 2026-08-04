/* app.js — views, session engine, and the speak/listen/grade loop. */
(function () {
  'use strict';

  const $  = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.prototype.slice.call(document.querySelectorAll(sel));

  const MODE_HINTS = {
    recite:    'You get the question, you say the whole answer out loud. Scored against the key points.',
    teachback: 'Longer listening window. Explain the concept as if teaching it — ramble is fine, coverage is what counts.',
    quiz:      'Multiple choice, built from the deck. Say the letter, or tap. Good for a quick recognition pass.',
    cram:      'Ignores scheduling and runs straight through the deck, weakest cards first.'
  };

  /* ── session state ─────────────────────────────────────────────────── */
  const S = {
    queue: [],
    idx: 0,
    mode: 'recite',
    results: [],
    answered: false,
    listening: false,
    advanceTimer: null,
    lastGrade: null
  };

  /* ── deck access ───────────────────────────────────────────────────── */

  function allDecks() {
    return (window.PTV.decks || []).concat(Store.userDecks());
  }

  function allCards() {
    return allDecks().reduce((acc, d) => acc.concat(d.cards), []);
  }

  function dueCards(cards, now) {
    return cards.filter(c => SRS.isDue(Store.card(c.uid), now));
  }

  function deckStrength(deck) {
    if (!deck.cards.length) return 0;
    const total = deck.cards.reduce((sum, c) => sum + SRS.strength(Store.card(c.uid)), 0);
    return total / deck.cards.length;
  }

  /* ── navigation ────────────────────────────────────────────────────── */

  const VIEWS = ['home', 'session', 'done', 'stats', 'settings'];

  function show(name) {
    VIEWS.forEach(v => { $('#view-' + v).hidden = (v !== name); });
    $$('.navbtn').forEach(b => b.setAttribute('aria-current', String(b.dataset.nav === name)));
    window.scrollTo(0, 0);
    if (name === 'home') renderHome();
    if (name === 'stats') renderStats();
  }

  function leaveSession() {
    clearTimeout(S.advanceTimer);
    Speech.shutUp();
    Speech.stopListening();
    S.listening = false;
  }

  document.addEventListener('click', (e) => {
    const nav = e.target.closest('[data-nav]');
    if (nav) { leaveSession(); show(nav.dataset.nav); }
  });

  /* ── toast ─────────────────────────────────────────────────────────── */

  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  /* ── home ──────────────────────────────────────────────────────────── */

  function renderHome() {
    const now = Date.now();
    const decks = allDecks();
    const grid = $('#deckgrid');

    $('#due-count').textContent = dueCards(allCards(), now).length;

    grid.innerHTML = '';
    decks.forEach(deck => {
      const strength = deckStrength(deck);
      const due = dueCards(deck.cards, now).length;
      const seen = deck.cards.filter(c => Store.card(c.uid)).length;

      const el = document.createElement('button');
      el.className = 'deck';
      el.innerHTML = `
        <div class="deck-top">
          <div>
            <div class="deck-cat">${esc(deck.category || '')}</div>
            <div class="deck-name">${esc(deck.title)}</div>
          </div>
          ${ring(strength)}
        </div>
        <div class="deck-bar"><i style="width:${Math.round(strength * 100)}%"></i></div>
        <div class="deck-top">
          <span class="deck-n">${seen}/${deck.cards.length} seen</span>
          ${due ? `<span class="deck-due">${due} due</span>` : '<span class="deck-n">up to date</span>'}
        </div>`;
      el.addEventListener('click', () => startSession(deck.cards, deck.title));
      grid.appendChild(el);
    });

    if (Store.userDecks().length) {
      const note = document.createElement('p');
      note.className = 'muted';
      note.style.gridColumn = '1/-1';
      note.textContent = 'Your own decks are stored in this browser only — export from Progress to back them up.';
      grid.appendChild(note);
    }
  }

  function ring(pct) {
    const r = 14, c = 2 * Math.PI * r;
    const on = c * Math.max(0, Math.min(1, pct));
    return `<svg class="ring" viewBox="0 0 34 34" aria-hidden="true">
      <circle cx="17" cy="17" r="${r}" fill="none" stroke="var(--bg-3)" stroke-width="4"/>
      <circle cx="17" cy="17" r="${r}" fill="none" stroke="var(--good)" stroke-width="4"
              stroke-linecap="round" stroke-dasharray="${on} ${c}" transform="rotate(-90 17 17)"/>
    </svg>`;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, m =>
      ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[m]));
  }

  /* ── building a session queue ──────────────────────────────────────── */

  function buildQueue(cards) {
    const now = Date.now();
    const limit = Store.settings.length;
    let pool;

    if (S.mode === 'cram') {
      // Weakest first — the point of cramming is to hammer what isn't sticking.
      pool = cards.slice().sort((a, b) =>
        SRS.strength(Store.card(a.uid)) - SRS.strength(Store.card(b.uid)));
    } else {
      const due = dueCards(cards, now);
      const rest = cards.filter(c => !due.includes(c));
      shuffle(due);
      shuffle(rest);
      pool = due.concat(rest);   // due first, then fresh material to fill out
    }

    return limit ? pool.slice(0, limit) : pool;
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function startSession(cards, label) {
    if (!cards || !cards.length) return toast('That deck is empty.');
    S.queue = buildQueue(cards);
    S.idx = 0;
    S.results = [];
    S.label = label || 'Session';
    if (!S.queue.length) return toast('Nothing to study there right now.');
    show('session');
    renderCard();
  }

  /* ── quiz choice generation ────────────────────────────────────────── */

  function shortForm(text, max) {
    const t = String(text).replace(/\s+/g, ' ').trim();
    if (t.length <= max) return t;
    const cut = t.slice(0, max);
    const stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf(', '), cut.lastIndexOf(' '));
    return cut.slice(0, stop > 40 ? stop : max).trim() + '…';
  }

  function makeChoices(card) {
    if (Array.isArray(card.choices) && card.choices.length) {
      return { choices: card.choices.slice(), answer: card.answer || 0 };
    }
    // Fall back to matching the question against answers from the same deck.
    const siblings = allCards().filter(c => c.deckId === card.deckId && c.uid !== card.uid);
    shuffle(siblings);
    const distractors = siblings.slice(0, 3).map(c => shortForm(c.a, 110));
    const correct = shortForm(card.a, 110);
    const choices = shuffle(distractors.concat([correct]));
    return { choices, answer: choices.indexOf(correct) };
  }

  /* ── rendering a card ──────────────────────────────────────────────── */

  function current() { return S.queue[S.idx]; }

  function renderCard() {
    clearTimeout(S.advanceTimer);
    const card = current();
    if (!card) return finishSession();

    S.answered = false;
    S.lastGrade = null;

    $('#sess-count').textContent = `${S.idx + 1} / ${S.queue.length}`;
    $('#sess-progress').style.width = (S.idx / S.queue.length * 100) + '%';
    $('#q-deck').textContent = card.deckTitle || '';
    $('#q-tags').textContent = (card.tags || []).join(' · ');
    $('#q-tags').hidden = !(card.tags && card.tags.length);

    const prompt = S.mode === 'teachback'
      ? `Teach this back: ${card.q}`
      : card.q;
    $('#q-text').textContent = prompt;

    $('#answer-panel').hidden = true;
    $('#transcript').innerHTML = '';
    $('#typebox').hidden = true;
    $('#typed').value = '';
    $('#btn-next').textContent = S.idx === S.queue.length - 1 ? 'Finish →' : 'Next →';

    // Quiz mode swaps the mic for choices, but you can still speak the letter.
    const choicesBox = $('#q-choices');
    if (S.mode === 'quiz') {
      const q = makeChoices(card);
      S.quiz = q;
      choicesBox.hidden = false;
      choicesBox.innerHTML = '';
      q.choices.forEach((text, i) => {
        const b = document.createElement('button');
        b.className = 'choice';
        b.innerHTML = `<b>${'ABCD'[i]}</b><span>${esc(text)}</span>`;
        b.addEventListener('click', () => submitQuiz(i));
        choicesBox.appendChild(b);
      });
    } else {
      S.quiz = null;
      choicesBox.hidden = true;
      choicesBox.innerHTML = '';
    }

    askAloud(prompt);
  }

  async function askAloud(prompt) {
    const st = Store.settings;
    const card = current();

    if (st.tts && Speech.canSpeak) {
      setMic('speaking', 'Reading the question…');
      let toRead = prompt;
      if (S.mode === 'quiz' && S.quiz) {
        toRead += '. ' + S.quiz.choices.map((c, i) => `${'ABCD'[i]}. ${c}`).join('. ');
      }
      await Speech.say(toRead, { rate: st.rate, voiceURI: st.voiceURI });
    }

    if (current() !== card) return;    // user moved on while we were talking

    if (st.autoMic && Speech.canListen) startListening();
    else setMic('idle', Speech.canListen ? 'Tap the mic and say your answer' : 'Type your answer below');
    if (!Speech.canListen) $('#typebox').hidden = false;
  }

  function setMic(state, label) {
    const mic = $('#mic');
    mic.classList.toggle('listening', state === 'listening');
    mic.classList.toggle('speaking', state === 'speaking');
    $('#mic-state').textContent = label || '';
  }

  /* ── listening ─────────────────────────────────────────────────────── */

  const COMMANDS = {
    repeat:   ['repeat', 'say again', 'again please', 'read it again'],
    skip:     ['skip', 'skip it', 'pass', 'next question'],
    reveal:   ['show answer', 'show me the answer', 'give me the answer', 'i dont know', 'no idea'],
    next:     ['next', 'continue', 'move on', 'go on'],
    stop:     ['stop', 'end session', 'quit', 'stop session']
  };

  async function startListening() {
    if (S.listening) return;
    const card = current();
    S.listening = true;

    const isTeach = S.mode === 'teachback';
    setMic('listening', isTeach ? 'Listening — take your time' : 'Listening…');

    const res = await Speech.listen({
      silence: isTeach ? Math.max(4, Store.settings.silence * 1.6) : Store.settings.silence,
      maxMs: isTeach ? 180000 : 60000,
      onInterim: (full, interim) => {
        const settled = full.slice(0, full.length - interim.length);
        $('#transcript').innerHTML =
          esc(settled) + '<span class="interim">' + esc(interim) + '</span>';
      }
    });

    S.listening = false;
    if (current() !== card) return;          // card changed mid-listen
    setMic('idle', '');

    if (res.error === 'not-allowed' || res.error === 'service-not-allowed') {
      setMic('idle', 'Microphone blocked — allow it in your browser, or type below');
      $('#typebox').hidden = false;
      return;
    }
    if (res.error === 'unsupported') {
      $('#typebox').hidden = false;
      return;
    }
    if (res.aborted && !res.transcript) return;

    const text = res.transcript.trim();
    if (!text) {
      setMic('idle', 'Didn\'t catch that — tap the mic to try again');
      return;
    }

    const cmd = Scoring.matchCommand(text, COMMANDS);
    if (cmd) return runCommand(cmd);

    submitAnswer(text);
  }

  function runCommand(cmd) {
    if (cmd === 'repeat')  return askAloud($('#q-text').textContent);
    if (cmd === 'skip')    { record(current(), 0, '(skipped)'); return advance(); }
    if (cmd === 'reveal')  return reveal();
    if (cmd === 'next')    return S.answered ? advance() : reveal();
    if (cmd === 'stop')    { leaveSession(); return finishSession(); }
  }

  /* ── grading ───────────────────────────────────────────────────────── */

  function submitQuiz(picked) {
    if (S.answered) return;
    const card = current();
    const right = picked === S.quiz.answer;

    $$('#q-choices .choice').forEach((el, i) => {
      if (i === S.quiz.answer) el.classList.add('is-right');
      else if (i === picked)   el.classList.add('is-wrong');
      el.disabled = true;
    });

    showFeedback(card, right ? 1 : 0, {
      score: right ? 1 : 0,
      hits: [right],
      matched: right ? 1 : 0,
      total: 1,
      missed: right ? [] : ['The correct answer was ' + 'ABCD'[S.quiz.answer]]
    }, '');
  }

  function submitAnswer(text) {
    if (S.answered) return;
    const card = current();

    if (S.mode === 'quiz' && S.quiz) {
      // Accept "B", "option B", or the text of the choice itself.
      const said = Scoring.normalize(text);
      let picked = -1;
      ['a', 'b', 'c', 'd'].forEach((letter, i) => {
        if (i < S.quiz.choices.length && said.includes(letter) && said.length <= 3) picked = i;
      });
      if (picked < 0) {
        let best = -1, bestScore = 0;
        S.quiz.choices.forEach((c, i) => {
          const g = Scoring.grade(text, [c]);
          if (g.score > bestScore) { bestScore = g.score; best = i; }
        });
        picked = bestScore >= 0.5 ? best : -1;
      }
      if (picked < 0) {
        setMic('idle', 'Say the letter — A, B, C, or D — or tap a choice');
        return;
      }
      return submitQuiz(picked);
    }

    $('#transcript').textContent = text;
    const graded = Scoring.grade(text, card.key);
    showFeedback(card, graded.score, graded, text);
  }

  function reveal() {
    if (S.answered) return;
    const card = current();
    const graded = Scoring.grade('', card.key);
    showFeedback(card, 0, graded, '(revealed)');
  }

  function showFeedback(card, score, graded, transcript) {
    S.answered = true;
    S.lastGrade = { card, score, graded, transcript };

    const pct = Math.round(score * 100);
    const pass = Store.settings.pass;

    const badge = $('#scorebadge');
    badge.textContent = pct + '%';
    badge.className = 'scorebadge ' + (pct >= pass ? 'good' : pct >= pass * 0.6 ? '' : 'bad');

    $('#score-title').textContent =
      pct >= 95 ? 'Nailed it' :
      pct >= pass ? 'Got it' :
      pct >= pass * 0.6 ? 'Partly there' : 'Not yet';
    $('#score-sub').textContent = graded.total
      ? `${graded.matched} of ${graded.total} key points`
      : 'No key points on this card';

    // In quiz mode the grade is a single right/wrong, so the key-point
    // checklist would be meaningless — the model answer carries it instead.
    const list = $('#keylist');
    list.innerHTML = '';
    if (S.mode !== 'quiz') {
      (card.key || []).forEach((point, i) => {
        const li = document.createElement('li');
        li.className = graded.hits[i] ? 'hit' : 'miss';
        li.innerHTML = `<span class="kmark">${graded.hits[i] ? '✓' : '✕'}</span>
                        <span>${esc(point.split('|')[0])}</span>`;
        list.appendChild(li);
      });
    }

    $('#model-answer').textContent = card.a;
    $('#answer-panel').hidden = false;

    record(card, score, transcript);

    const st = Store.settings;
    const missed = graded.missed.map(m => m.split('|')[0]);

    if (st.ttsFeedback && Speech.canSpeak) {
      let line = pct >= pass ? 'Good. ' : '';
      if (missed.length && missed.length <= 3) {
        line += 'You missed: ' + missed.join(', ') + '.';
      } else if (missed.length) {
        line += `You got ${graded.matched} of ${graded.total}. The full answer: ${card.a}`;
      } else if (pct >= 95) {
        line += 'That is all of it.';
      }
      if (line.trim()) Speech.say(line, { rate: st.rate, voiceURI: st.voiceURI });
    }

    if (st.autoNext) {
      const wait = st.advance * 1000 + (missed.length ? 1800 : 0);
      S.advanceTimer = setTimeout(advance, wait);
    }
  }

  function record(card, score, transcript) {
    // Keep the pre-review state so a manual override replaces this result
    // rather than stacking a second review on top of it.
    S.prevRec = Store.card(card.uid);
    const rec = SRS.review(S.prevRec, score, Store.settings.pass, Date.now());
    Store.saveCard(card.uid, rec);
    S.results.push({ card, score, transcript });
  }

  function regrade(quality) {
    if (!S.lastGrade) return;
    const { card } = S.lastGrade;
    const rec = SRS.review(S.prevRec, quality / 5, Store.settings.pass, Date.now(), quality);
    Store.saveCard(card.uid, rec);
    const last = S.results[S.results.length - 1];
    if (last && last.card.uid === card.uid) last.score = quality / 5;
    toast(quality >= 4 ? 'Marked solid' : quality >= 3 ? 'Marked shaky' : 'Marked missed');
  }

  function advance() {
    clearTimeout(S.advanceTimer);
    Speech.stopListening();
    S.idx += 1;
    if (S.idx >= S.queue.length) return finishSession();
    renderCard();
  }

  /* ── end of session ────────────────────────────────────────────────── */

  function finishSession() {
    leaveSession();
    const n = S.results.length;
    const avg = n ? S.results.reduce((s, r) => s + r.score, 0) / n : 0;
    const passed = S.results.filter(r => r.score >= Store.settings.pass / 100).length;

    $('#done-title').textContent = n ? 'Session complete' : 'Session ended';
    $('#done-stats').innerHTML = `
      <div class="dstat"><b>${n}</b><span>cards</span></div>
      <div class="dstat"><b>${Math.round(avg * 100)}%</b><span>average</span></div>
      <div class="dstat"><b>${passed}/${n || 0}</b><span>passed</span></div>`;

    const weak = S.results
      .filter(r => r.score < Store.settings.pass / 100)
      .sort((a, b) => a.score - b.score);

    $('#done-weak').innerHTML = weak.length
      ? weak.map(r => `<li><span>${esc(shortForm(r.card.q, 90))}</span>
                       <span class="wpct">${Math.round(r.score * 100)}%</span></li>`).join('')
      : '<li><span>Nothing under threshold — clean run.</span></li>';

    $('#btn-again').disabled = !weak.length;
    S.weakCards = weak.map(r => r.card);

    if (Store.settings.ttsFeedback && Speech.canSpeak && n) {
      Speech.say(`Session complete. ${passed} of ${n} passed, averaging ${Math.round(avg * 100)} percent.`,
        { rate: Store.settings.rate, voiceURI: Store.settings.voiceURI });
    }

    show('done');
  }

  /* ── stats ─────────────────────────────────────────────────────────── */

  function renderStats() {
    const cards = allCards();
    const now = Date.now();
    const seen = cards.filter(c => Store.card(c.uid));
    const strengths = cards.map(c => SRS.strength(Store.card(c.uid)));
    const avg = strengths.length ? strengths.reduce((a, b) => a + b, 0) / strengths.length : 0;
    const mature = cards.filter(c => (Store.card(c.uid) || {}).interval >= 21).length;
    const reps = seen.reduce((s, c) => s + (Store.card(c.uid).seen || 0), 0);

    $('#statgrid').innerHTML = `
      <div class="statcard"><b>${seen.length}</b><span>cards started</span></div>
      <div class="statcard"><b>${Math.round(avg * 100)}%</b><span>overall strength</span></div>
      <div class="statcard"><b>${mature}</b><span>mature (21d+)</span></div>
      <div class="statcard"><b>${reps}</b><span>total recitations</span></div>
      <div class="statcard"><b>${dueCards(cards, now).length}</b><span>due now</span></div>`;

    $('#deckstats').innerHTML = allDecks().map(d => {
      const s = Math.round(deckStrength(d) * 100);
      const done = d.cards.filter(c => Store.card(c.uid)).length;
      return `<div class="dsrow">
        <span>${esc(d.title)}</span>
        <span class="n">${s}% · ${done}/${d.cards.length}</span>
        <span class="bar"><i style="width:${s}%"></i></span>
      </div>`;
    }).join('');

    const weakest = seen
      .map(c => ({ c, s: SRS.strength(Store.card(c.uid)) }))
      .sort((a, b) => a.s - b.s)
      .slice(0, 12);

    $('#weakest').innerHTML = weakest.length
      ? weakest.map(w => `<li><span>${esc(shortForm(w.c.q, 90))}</span>
                          <span class="wpct">${Math.round(w.s * 100)}%</span></li>`).join('')
      : '<li><span>Study something first and this fills in.</span></li>';
  }

  /* ── settings wiring ───────────────────────────────────────────────── */

  function bindToggle(id, key) {
    const el = $(id);
    el.checked = !!Store.settings[key];
    el.addEventListener('change', () => Store.set(key, el.checked));
  }

  function bindRange(id, key, out, fmt) {
    const el = $(id), o = $(out);
    el.value = Store.settings[key];
    o.textContent = fmt(el.value);
    el.addEventListener('input', () => {
      o.textContent = fmt(el.value);
      Store.set(key, parseFloat(el.value));
    });
  }

  function initSettings() {
    bindToggle('#set-tts', 'tts');
    bindToggle('#set-ttsfeedback', 'ttsFeedback');
    bindToggle('#set-automic', 'autoMic');
    bindToggle('#set-autonext', 'autoNext');

    bindRange('#set-rate', 'rate', '#rate-out', v => (+v).toFixed(2).replace(/0$/, '') + '×');
    bindRange('#set-silence', 'silence', '#sil-out', v => (+v).toFixed(1) + 's');
    bindRange('#set-advance', 'advance', '#adv-out', v => (+v).toFixed(1) + 's');
    bindRange('#set-pass', 'pass', '#pass-out', v => v + '%');

    const len = $('#set-len');
    len.value = String(Store.settings.length);
    len.addEventListener('change', () => Store.set('length', parseInt(len.value, 10)));

    const voiceSel = $('#set-voice');
    function fillVoices() {
      voiceSel.innerHTML = Speech.voices
        .map(v => `<option value="${esc(v.voiceURI)}">${esc(v.name)} (${esc(v.lang)})</option>`)
        .join('') || '<option value="">System default</option>';
      if (Store.settings.voiceURI) voiceSel.value = Store.settings.voiceURI;
    }
    Speech.onVoices = fillVoices;
    fillVoices();
    voiceSel.addEventListener('change', () => Store.set('voiceURI', voiceSel.value));

    $('#btn-testvoice').addEventListener('click', () => {
      Speech.say('Normal range for shoulder flexion is zero to one hundred eighty degrees.',
        { rate: Store.settings.rate, voiceURI: Store.settings.voiceURI });
    });
  }

  /* ── paste-to-deck ─────────────────────────────────────────────────── */

  function parseBlocks(text) {
    const blocks = text.split(/\n\s*\n/).map(b => b.trim()).filter(Boolean);
    const cards = [];

    blocks.forEach((block, i) => {
      const lines = block.split('\n').map(l => l.trim());
      let q = '', a = '', k = '';

      lines.forEach(line => {
        const m = line.match(/^([QAK])\s*[:.\)-]\s*(.*)$/i);
        if (m) {
          const tag = m[1].toUpperCase();
          if (tag === 'Q') q = m[2];
          else if (tag === 'A') a = m[2];
          else k = m[2];
        } else if (a) a += ' ' + line;        // continuation of the answer
        else if (q) q += ' ' + line;
      });

      if (!q || !a) return;
      const keySrc = k || a;
      const key = keySrc.split(';').map(s => s.trim()).filter(Boolean);
      cards.push({ id: 'c' + i, q, a, key: key.length ? key : [a] });
    });

    return cards;
  }

  function initImport() {
    $('#btn-makedeck').addEventListener('click', () => {
      const text = $('#import-text').value;
      const name = $('#import-name').value.trim() || 'My deck';
      const cards = parseBlocks(text);
      const status = $('#import-status');

      if (!cards.length) {
        status.textContent = 'Couldn\'t find any cards. Each block needs a Q: line and an A: line, separated by a blank line.';
        return;
      }

      const deck = window.PTV.stampDeck({
        id: 'user-' + Date.now().toString(36),
        title: name,
        category: 'Mine',
        cards
      });
      Store.addUserDeck(deck);

      status.textContent = `Created “${name}” with ${cards.length} card${cards.length === 1 ? '' : 's'}.`;
      $('#import-text').value = '';
      $('#import-name').value = '';
      toast(`Deck created — ${cards.length} cards`);
    });
  }

  /* ── export / import / reset ───────────────────────────────────────── */

  function initData() {
    $('#btn-export').addEventListener('click', () => {
      const blob = new Blob([Store.export()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'reciterx-progress.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });

    $('#btn-import').addEventListener('click', () => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'application/json,.json';
      input.addEventListener('change', () => {
        const file = input.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            Store.import(reader.result);
            Store.userDecks().forEach(d => window.PTV.stampDeck(d));
            toast('Progress imported');
            renderStats();
          } catch (e) {
            toast('That file could not be read');
          }
        };
        reader.readAsText(file);
      });
      input.click();
    });

    $('#btn-reset').addEventListener('click', () => {
      if (!confirm('Reset all progress? Decks you created stay, but every card goes back to unseen.')) return;
      Store.resetProgress();
      renderStats();
      toast('Progress reset');
    });
  }

  /* ── session controls ──────────────────────────────────────────────── */

  function initSession() {
    $('#mic').addEventListener('click', () => {
      if (S.listening) { Speech.stopListening(); S.listening = false; setMic('idle', ''); return; }
      Speech.shutUp();
      clearTimeout(S.advanceTimer);
      if (!Speech.canListen) {
        $('#typebox').hidden = false;
        $('#typed').focus();
        return toast('This browser has no speech recognition — try Chrome, Edge, or Safari.');
      }
      startListening();
    });

    $('#btn-repeat').addEventListener('click', () => {
      clearTimeout(S.advanceTimer);
      askAloud($('#q-text').textContent);
    });
    $('#btn-reveal').addEventListener('click', () => { clearTimeout(S.advanceTimer); reveal(); });
    $('#btn-next').addEventListener('click', () => {
      if (!S.answered) reveal();
      else advance();
    });
    $('#btn-quit').addEventListener('click', () => { leaveSession(); finishSession(); });
    $('#btn-type').addEventListener('click', () => {
      Speech.stopListening();
      clearTimeout(S.advanceTimer);
      $('#typebox').hidden = false;
      $('#typed').focus();
    });

    $('#typed').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        const v = $('#typed').value.trim();
        if (v) submitAnswer(v);
      }
    });

    $$('[data-grade]').forEach(b =>
      b.addEventListener('click', () => regrade(parseInt(b.dataset.grade, 10))));

    $('#btn-again').addEventListener('click', () => {
      if (S.weakCards && S.weakCards.length) startSession(S.weakCards, 'Redo');
    });

    // Space = start/stop the mic, when you aren't typing.
    document.addEventListener('keydown', (e) => {
      if ($('#view-session').hidden) return;
      const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
      if (typing) return;
      if (e.code === 'Space') { e.preventDefault(); $('#mic').click(); }
      if (e.key === 'Enter')  { e.preventDefault(); $('#btn-next').click(); }
    });
  }

  /* ── mode picker & entry points ────────────────────────────────────── */

  function initModes() {
    S.mode = Store.settings.mode || 'recite';
    $('#mode-hint').textContent = MODE_HINTS[S.mode];
    $$('.chip[data-mode]').forEach(c => {
      c.classList.toggle('chip-on', c.dataset.mode === S.mode);
      c.addEventListener('click', () => {
        S.mode = c.dataset.mode;
        Store.set('mode', S.mode);
        $$('.chip[data-mode]').forEach(x => x.classList.toggle('chip-on', x === c));
        $('#mode-hint').textContent = MODE_HINTS[S.mode];
      });
    });

    $('#btn-due').addEventListener('click', () => {
      const due = dueCards(allCards(), Date.now());
      if (!due.length) return toast('Nothing due — pick a deck to get ahead.');
      startSession(shuffle(due), 'Due review');
    });

    $('#btn-handsfree').addEventListener('click', async () => {
      Store.set('tts', true);
      Store.set('ttsFeedback', true);
      Store.set('autoMic', true);
      Store.set('autoNext', true);
      $('#set-tts').checked = $('#set-ttsfeedback').checked = true;
      $('#set-automic').checked = $('#set-autonext').checked = true;

      const ok = await Speech.warmUp();
      if (!ok) toast('Allow microphone access to run hands-free.');

      const due = dueCards(allCards(), Date.now());
      const pool = due.length ? due : allCards();
      startSession(shuffle(pool.slice()), 'Hands-free');
    });
  }

  /* ── compatibility notice ──────────────────────────────────────────── */

  function checkCompat() {
    const problems = [];
    if (!Speech.canListen) {
      problems.push('This browser can\'t do speech recognition, so answers are typed. Chrome, Edge, or Safari will let you speak them.');
    }
    if (!Speech.secure) {
      problems.push('The microphone needs a secure page — open this over https or on localhost.');
    }
    if (!Speech.canSpeak) {
      problems.push('Text-to-speech isn\'t available here, so questions won\'t be read aloud.');
    }
    if (problems.length) {
      const el = $('#compat-note');
      el.hidden = false;
      el.innerHTML = problems.map(esc).join('<br>');
    }
  }

  /* ── boot ──────────────────────────────────────────────────────────── */

  function boot() {
    // Restore user decks saved in a previous visit.
    Store.userDecks().forEach(d => window.PTV.stampDeck(d));

    initSettings();
    initSession();
    initModes();
    initImport();
    initData();
    checkCompat();
    show('home');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
