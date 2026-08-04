/* ============================================================
   APP — session flow, modes, and wiring
   ============================================================ */

(function () {
  'use strict';

  const $  = id => document.getElementById(id);
  const CONTENT = window.PT_CONTENT;

  /* ---------------- persisted preferences ---------------- */

  const PREF_KEY = 'pt-study-prefs-v1';

  const prefs = Object.assign({
    mode: 'drill',
    decks: CONTENT.DECKS.map(d => d.id),
    dueOnly: false,
    voiceURI: null,
    rate: 1,
    silence: 2.5,
    readAnswers: true,
    muted: false,
  }, loadPrefs());

  function loadPrefs() {
    try { return JSON.parse(localStorage.getItem(PREF_KEY)) || {}; }
    catch (_) { return {}; }
  }
  function savePrefs() {
    try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (_) {}
  }

  /* ---------------- session state ---------------- */

  const S = {
    queue: [],
    index: 0,
    item: null,
    answered: false,
    results: [],
    graded: false,
    aborted: false,
  };

  /* ---------------- views ---------------- */

  function show(name) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    $('view-' + name).classList.add('active');
    window.scrollTo(0, 0);
  }

  /* ---------------- home ---------------- */

  function itemsForDecks(deckIds) {
    return CONTENT.ITEMS.filter(i => deckIds.includes(i.deck));
  }

  function renderBanner() {
    const b = $('banner');
    const noMic = !window.Speech.canListen();
    const insecure = location.protocol === 'file:';

    if (noMic) {
      b.hidden = false;
      b.innerHTML =
        '<strong>Speech recognition unavailable in this browser</strong>' +
        'Everything still works — you can type answers instead. For the verbal ' +
        'modes, use Chrome, Edge, or Safari.' +
        (insecure ? ' Opening the page over http rather than from a file also helps.' : '');
    } else {
      b.hidden = true;
    }
  }

  function renderStats() {
    const items = itemsForDecks(prefs.decks);
    const st = window.SRS.stats(items);
    const streak = window.SRS.streak();

    $('stat-row').innerHTML = [
      ['Due', st.due],
      ['Learned', st.seen],
      ['Shaky', st.weak],
      ['Day streak', streak],
    ].map(([lbl, n]) =>
      `<div class="stat"><span class="stat-num">${n}</span><span class="stat-lbl">${lbl}</span></div>`
    ).join('');
  }

  function renderDecks() {
    $('deck-list').innerHTML = CONTENT.DECKS.map(d => {
      const n = CONTENT.ITEMS.filter(i => i.deck === d.id).length;
      const on = prefs.decks.includes(d.id);
      return `
        <label class="deck ${on ? 'on' : ''}" data-deck="${d.id}">
          <input type="checkbox" ${on ? 'checked' : ''}>
          <span class="deck-body">
            <span class="deck-name">${d.name}</span>
            <span class="deck-blurb">${d.blurb}</span>
          </span>
          <span class="deck-count">${n}</span>
        </label>`;
    }).join('');

    $('deck-list').querySelectorAll('.deck').forEach(el => {
      el.querySelector('input').addEventListener('change', e => {
        const id = el.dataset.deck;
        if (e.target.checked) {
          if (!prefs.decks.includes(id)) prefs.decks.push(id);
        } else {
          prefs.decks = prefs.decks.filter(x => x !== id);
        }
        el.classList.toggle('on', e.target.checked);
        savePrefs();
        renderStats();
        syncStartButton();
      });
    });
  }

  function renderModes() {
    document.querySelectorAll('.mode-card').forEach(c => {
      c.classList.toggle('selected', c.dataset.mode === prefs.mode);
      c.onclick = () => {
        prefs.mode = c.dataset.mode;
        savePrefs();
        renderModes();
      };
    });
  }

  function syncStartButton() {
    $('start-btn').disabled = prefs.decks.length === 0;
  }

  function renderHome() {
    renderBanner();
    renderStats();
    renderDecks();
    renderModes();
    syncStartButton();
    $('due-only').checked = prefs.dueOnly;
  }

  /* ---------------- session start ---------------- */

  function startSession(customItems) {
    let items = customItems || itemsForDecks(prefs.decks);

    // Teach-back mode prefers the longer, multi-point items.
    if (!customItems && prefs.mode === 'teachback') {
      const deep = items.filter(i =>
        (i.tags || []).includes('teachback') || (i.points || []).length >= 5
      );
      if (deep.length) items = deep;
    }

    if (!items.length) return;

    S.queue   = window.SRS.queue(items, { dueOnly: prefs.dueOnly, limit: 20 });
    S.index   = 0;
    S.results = [];
    S.aborted = false;

    if (!S.queue.length) {
      S.queue = window.SRS.queue(items, { dueOnly: false, limit: 20 });
    }

    show('session');
    loadCard();
  }

  function loadCard() {
    if (S.aborted) return;

    if (S.index >= S.queue.length) return endSession();

    S.item     = S.queue[S.index];
    S.answered = false;
    S.graded   = false;

    const deck = CONTENT.DECKS.find(d => d.id === S.item.deck);
    $('deck-chip').textContent  = deck ? deck.name : S.item.deck;
    $('prompt-text').textContent = S.item.prompt;

    $('transcript-box').hidden = true;
    $('result').hidden         = true;
    $('hint-text').hidden      = true;
    $('next-btn').hidden       = true;
    $('type-row').hidden       = true;
    $('controls').hidden       = false;
    $('mic-btn').hidden        = false;
    document.querySelector('.control-row').hidden = false;
    document.querySelectorAll('.sg').forEach(b => b.classList.remove('on'));

    const pct = (S.index / S.queue.length) * 100;
    $('progress-fill').style.width = pct + '%';
    $('progress-text').textContent = `${S.index + 1}/${S.queue.length}`;

    if (prefs.mode === 'listen')    return runListenMode();
    if (prefs.mode === 'handsfree') return runHandsFree();

    setMicLabel('Tap to answer');
    window.Speech.speak(S.item.prompt);
  }

  function setMicLabel(t) { $('mic-label').textContent = t; }

  /* ---------------- answering ---------------- */

  async function captureAnswer() {
    if (S.answered) return;

    if (!window.Speech.canListen()) return showTypeRow();

    window.Speech.stopSpeaking();

    const mic = $('mic-btn');
    mic.classList.add('live');
    setMicLabel('Listening… speak your answer');
    $('transcript-box').hidden = false;
    $('transcript-text').textContent = '…';

    try {
      const said = await window.Speech.listen({
        silenceMs: prefs.silence * 1000,
        maxMs: prefs.mode === 'teachback' ? 90000 : 40000,
        onPartial: t => { $('transcript-text').textContent = t || '…'; },
      });

      mic.classList.remove('live');

      if (!said) {
        setMicLabel('Did not catch that — tap to retry');
        $('transcript-box').hidden = true;
        return;
      }

      const cmd = voiceCommand(said);
      if (cmd) return handleCommand(cmd);

      submitAnswer(said);

    } catch (err) {
      mic.classList.remove('live');
      setMicLabel('Mic unavailable — type instead');
      showTypeRow();
    }
  }

  function showTypeRow() {
    $('type-row').hidden = false;
    $('type-input').focus();
  }

  /* Short utterances that are commands, not answers. */
  function voiceCommand(text) {
    const t = text.toLowerCase().trim();
    if (t.split(/\s+/).length > 4) return null;
    if (/^(repeat|say again|again)\b/.test(t))            return 'repeat';
    if (/^(hint|give me a hint|help)\b/.test(t))          return 'hint';
    if (/^(skip|pass|next)\b/.test(t))                    return 'skip';
    if (/^(show|reveal)( me)?( the)? answer\b/.test(t))   return 'reveal';
    if (/^(stop|quit|end session|exit)\b/.test(t))        return 'quit';
    return null;
  }

  function handleCommand(cmd) {
    if (cmd === 'repeat') { window.Speech.speak(S.item.prompt); setMicLabel('Tap to answer'); return; }
    if (cmd === 'hint')   { doHint(); setMicLabel('Tap to answer'); return; }
    if (cmd === 'skip')   { S.index++; return loadCard(); }
    if (cmd === 'reveal') { return submitAnswer('', true); }
    if (cmd === 'quit')   { return endSession(); }
  }

  function submitAnswer(said, revealed) {
    if (S.answered) return;
    S.answered = true;

    const result = revealed
      ? { score: 0, hit: [], missed: (S.item.points || []).map(p => Array.isArray(p) ? p[0] : p), total: (S.item.points || []).length }
      : window.Scoring.grade(said, S.item);

    $('transcript-box').hidden = !said;
    if (said) $('transcript-text').textContent = said;

    const v = revealed ? { label: 'Revealed', tone: 'bad' } : window.Scoring.verdict(result.score);
    const vEl = $('verdict');
    vEl.className = 'verdict ' + v.tone;
    vEl.textContent = result.total
      ? `${v.label} — ${result.hit.length} of ${result.total} key points`
      : v.label;

    $('points').innerHTML = [
      ...result.hit.map(p => `<span class="pt hit">${esc(p)}</span>`),
      ...result.missed.map(p => `<span class="pt miss">${esc(p)}</span>`),
    ].join('');

    $('answer-text').textContent = S.item.answer;
    $('result').hidden = false;
    $('next-btn').hidden = false;
    $('mic-btn').hidden = true;
    document.querySelector('.control-row').hidden = true;
    $('type-row').hidden = true;

    const quality = revealed ? 0 : window.Scoring.scoreToQuality(result.score);
    window.SRS.review(S.item.id, quality);
    S.results.push({ item: S.item, score: result.score, missed: result.missed });

    if (prefs.readAnswers) window.Speech.speak(S.item.answer);
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  /* Self-grade overrides the automatic score. */
  function selfGrade(q) {
    if (!S.item) return;
    document.querySelectorAll('.sg').forEach(b => b.classList.toggle('on', +b.dataset.q === q));
    window.SRS.review(S.item.id, q);
    S.graded = true;
    const last = S.results[S.results.length - 1];
    if (last) last.score = q >= 4 ? 1 : q >= 3 ? 0.6 : 0.2;
  }

  function doHint() {
    if (!S.item.hint) {
      $('hint-text').hidden = false;
      $('hint-text').textContent = 'No hint for this one.';
      return;
    }
    $('hint-text').hidden = false;
    $('hint-text').textContent = S.item.hint;
    window.Speech.speak(S.item.hint);
  }

  /* ---------------- passive & hands-free modes ---------------- */

  async function runListenMode() {
    $('controls').hidden = true;
    await window.Speech.speak(S.item.prompt);
    if (S.aborted) return;

    await pause(1200);
    if (S.aborted) return;

    $('answer-text').textContent = S.item.answer;
    $('verdict').className = 'verdict mid';
    $('verdict').textContent = 'Listening mode';
    $('points').innerHTML = '';
    $('result').hidden = false;

    await window.Speech.speak(S.item.answer);
    if (S.aborted) return;

    window.SRS.review(S.item.id, 3);
    // Record it so the summary reflects what a passive session covered.
    S.results.push({ item: S.item, score: null, missed: [] });

    await pause(900);
    if (S.aborted) return;

    S.index++;
    loadCard();
  }

  async function runHandsFree() {
    setMicLabel('Hands-free — just speak');
    await window.Speech.speak(S.item.prompt);
    if (S.aborted) return;

    await pause(400);
    if (S.aborted) return;

    await captureAnswer();
    if (S.aborted) return;

    // captureAnswer may have bailed without answering (silence, command).
    if (!S.answered) return;

    await pause(1400);
    if (S.aborted) return;

    S.index++;
    loadCard();
  }

  function pause(ms) { return new Promise(r => setTimeout(r, ms)); }

  /* ---------------- end of session ---------------- */

  function endSession() {
    S.aborted = true;
    window.Speech.stopSpeaking();
    window.Speech.stopListening();

    const done = S.results.length;
    // Listening mode records cards with a null score — covered, but not graded.
    const scored = S.results.filter(r => r.score != null);
    const avg = scored.length
      ? scored.reduce((a, r) => a + r.score, 0) / scored.length
      : null;
    const shaky = scored.filter(r => r.score < 0.6);

    $('summary-stats').innerHTML = [
      ['Covered', done],
      ['Avg recall', avg == null ? '—' : Math.round(avg * 100) + '%'],
      ['Day streak', window.SRS.streak()],
    ].map(([l, n]) =>
      `<div class="stat"><span class="stat-num">${n}</span><span class="stat-lbl">${l}</span></div>`
    ).join('');

    $('review-list').innerHTML = shaky.length
      ? shaky.map(r => `
          <div class="review-item">
            <div class="review-q">${esc(r.item.prompt)}</div>
            <div class="review-a">Missed: ${r.missed.length ? esc(r.missed.join(', ')) : '—'}</div>
          </div>`).join('')
      : '<p class="empty-note">Nothing shaky this round. Good session.</p>';

    show('summary');
  }

  /* ---------------- settings ---------------- */

  function renderSettings() {
    window.Speech.onVoicesReady(list => {
      $('voice-select').innerHTML = list.length
        ? list.map(v =>
            `<option value="${esc(v.voiceURI)}" ${v.voiceURI === prefs.voiceURI ? 'selected' : ''}>${esc(v.name)}</option>`
          ).join('')
        : '<option>No voices available</option>';
      if (prefs.voiceURI) window.Speech.setVoice(prefs.voiceURI);
    });

    $('rate-range').value = prefs.rate;
    $('rate-val').textContent = Number(prefs.rate).toFixed(1) + '×';
    $('silence-range').value = prefs.silence;
    $('silence-val').textContent = prefs.silence + 's';
    $('read-answers').checked = prefs.readAnswers;
  }

  /* ---------------- wiring ---------------- */

  function bind() {
    $('start-btn').onclick = () => startSession();

    $('due-only').onchange = e => { prefs.dueOnly = e.target.checked; savePrefs(); };

    $('deck-all').onclick = () => {
      prefs.decks = CONTENT.DECKS.map(d => d.id);
      savePrefs(); renderDecks(); renderStats(); syncStartButton();
    };
    $('deck-none').onclick = () => {
      prefs.decks = [];
      savePrefs(); renderDecks(); renderStats(); syncStartButton();
    };

    $('weak-btn').onclick = () => {
      const weak = window.SRS.weakest(itemsForDecks(prefs.decks), 15);
      if (!weak.length) {
        alert('No weak spots yet — study a session first and they will show up here.');
        return;
      }
      startSession(weak);
    };

    $('settings-btn').onclick  = () => { renderSettings(); show('settings'); };
    $('settings-back').onclick = () => { renderHome(); show('home'); };

    $('quit-btn').onclick = () => {
      if (S.results.length) return endSession();
      S.aborted = true;
      window.Speech.stopSpeaking();
      window.Speech.stopListening();
      renderHome();
      show('home');
    };

    $('mute-btn').onclick = () => {
      prefs.muted = !prefs.muted;
      window.Speech.setMuted(prefs.muted);
      $('mute-btn').textContent = prefs.muted ? '🔇' : '🔊';
      savePrefs();
    };

    $('mic-btn').onclick    = captureAnswer;
    $('repeat-btn').onclick = () => window.Speech.speak(S.item.prompt);
    $('hint-btn').onclick   = doHint;
    $('reveal-btn').onclick = () => submitAnswer('', true);
    $('type-btn').onclick   = showTypeRow;

    $('type-submit').onclick = () => {
      const val = $('type-input').value.trim();
      if (!val) return;
      $('type-input').value = '';
      submitAnswer(val);
    };
    $('type-input').addEventListener('keydown', e => {
      if (e.key === 'Enter') $('type-submit').click();
    });

    $('next-btn').onclick = () => { S.index++; loadCard(); };

    document.querySelectorAll('.sg').forEach(b => {
      b.onclick = () => selfGrade(+b.dataset.q);
    });

    $('again-btn').onclick = () => startSession();
    $('home-btn').onclick  = () => { renderHome(); show('home'); };

    $('voice-select').onchange = e => {
      prefs.voiceURI = e.target.value;
      window.Speech.setVoice(e.target.value);
      savePrefs();
      window.Speech.speak('This is how questions will sound.');
    };
    $('rate-range').oninput = e => {
      prefs.rate = +e.target.value;
      $('rate-val').textContent = prefs.rate.toFixed(1) + '×';
      window.Speech.setRate(prefs.rate);
      savePrefs();
    };
    $('silence-range').oninput = e => {
      prefs.silence = +e.target.value;
      $('silence-val').textContent = prefs.silence + 's';
      savePrefs();
    };
    $('read-answers').onchange = e => { prefs.readAnswers = e.target.checked; savePrefs(); };

    $('reset-btn').onclick = () => {
      if (!confirm('Erase all progress, scores, and streaks? This cannot be undone.')) return;
      window.SRS.reset();
      renderHome();
      show('home');
    };

    // Spacebar to answer, Enter for next — keyboard flow for desk study.
    document.addEventListener('keydown', e => {
      if (!$('view-session').classList.contains('active')) return;
      if (e.target.tagName === 'INPUT') return;
      if (e.code === 'Space' && !S.answered) { e.preventDefault(); captureAnswer(); }
      if (e.code === 'Enter' && S.answered)  { e.preventDefault(); $('next-btn').click(); }
    });
  }

  /* ---------------- boot ---------------- */

  window.Speech.setRate(prefs.rate);
  window.Speech.setMuted(prefs.muted);
  if (prefs.voiceURI) window.Speech.onVoicesReady(() => window.Speech.setVoice(prefs.voiceURI));
  $('mute-btn').textContent = prefs.muted ? '🔇' : '🔊';

  bind();
  renderHome();
})();
