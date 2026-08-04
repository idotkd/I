/* Main controller: view routing + the drill loops. */

(function () {

  const view = document.getElementById('view');
  const title = document.getElementById('topbar-title');

  /* Current session state. `abort` is bumped on every navigation so any
     in-flight hands-free loop knows to stop talking and unwind. */
  let session = null;
  let runToken = 0;

  const MODE_INFO = {
    drill:     { title: 'Verbal Drill',  desc: 'I read the question, you answer out loud. I score what you said against the key points and show you what you left out.' },
    handsfree: { title: 'Hands-Free',    desc: 'Everything runs automatically — question, listening, scoring, next card. Put your phone in your pocket and talk.' },
    teach:     { title: 'Teach-Back',    desc: 'Explain the whole thing the way you would to a patient or an examiner. You get a coverage report at the end of each one.' },
    cards:     { title: 'Flashcards',    desc: 'Flip cards with spaced repetition. Grade yourself by tapping, or just say “again”, “hard”, “good”, or “easy”.' }
  };

  /* ---------------- helpers ---------------- */

  function tpl(id) {
    return document.getElementById(id).content.cloneNode(true);
  }

  function render(node, headline) {
    runToken++;                 // invalidate any running loop
    Speech.cancelSpeech();
    Speech.stopListening();
    view.innerHTML = '';
    view.appendChild(node);
    title.textContent = headline || 'PT Study';
    window.scrollTo(0, 0);
  }

  let toastTimer;
  function toast(msg, ms) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, ms || 2600);
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* ---------------- home ---------------- */

  function showHome() {
    const node = tpl('tpl-home');
    render(node, 'PT Study');

    const g = SRS.globalStats();
    document.getElementById('global-stats').innerHTML = [
      stat(g.due, 'due today'),
      stat(g.strong + '/' + g.total, 'locked in'),
      stat(g.seen, 'cards touched'),
      stat(g.streak + (g.streak === 1 ? ' day' : ' days'), 'streak')
    ].join('');

    document.querySelectorAll('.mode-card').forEach(function (btn) {
      btn.onclick = function () { showSetup(btn.dataset.mode, null); };
    });

    const list = document.getElementById('deck-list');
    list.innerHTML = '';
    window.DECKS.forEach(function (d) {
      const s = SRS.deckStats(d);
      const b = document.createElement('button');
      b.className = 'deck-row';
      b.innerHTML =
        '<span class="dot"></span>' +
        '<span class="dn">' + esc(d.name) + '</span>' +
        '<span class="deck-bar"><i style="width:' + s.pct + '%"></i></span>' +
        '<span class="dm">' + s.due + ' due · ' + s.total + '</span>';
      b.onclick = function () { showSetup('drill', d.id); };
      list.appendChild(b);
    });

    const cta = document.getElementById('review-cta');
    if (g.due > 0) {
      cta.innerHTML = '<div class="banner"><span>' + g.due + ' card' + (g.due === 1 ? '' : 's') +
        ' ready for review.</span><button id="btn-quickstart">Start review</button></div>';
      document.getElementById('btn-quickstart').onclick = function () {
        startSession({ mode: 'drill', deckIds: [], scope: 'due', limit: 20, order: 'shuffle' });
      };
    } else {
      cta.innerHTML = '';
    }

    document.getElementById('btn-import-help').onclick = showImportHelp;
  }

  function stat(big, small) {
    return '<div class="stat"><b>' + esc(big) + '</b><span>' + esc(small) + '</span></div>';
  }

  /* ---------------- setup ---------------- */

  function showSetup(mode, presetDeckId) {
    const node = tpl('tpl-setup');
    render(node, MODE_INFO[mode].title);

    document.getElementById('setup-title').textContent = MODE_INFO[mode].title;
    document.getElementById('setup-desc').textContent = MODE_INFO[mode].desc;

    const chosen = new Set(presetDeckId ? [presetDeckId] : window.DECKS.map(function (d) { return d.id; }));

    const deckWrap = document.getElementById('setup-decks');
    const allBtn = document.createElement('button');
    allBtn.className = 'chip';
    allBtn.textContent = 'All decks';
    allBtn.onclick = function () {
      window.DECKS.forEach(function (d) { chosen.add(d.id); });
      paintDecks(); updateCount();
    };
    deckWrap.appendChild(allBtn);

    window.DECKS.forEach(function (d) {
      const c = document.createElement('button');
      c.className = 'chip';
      c.dataset.deck = d.id;
      c.textContent = d.short || d.name;
      c.onclick = function () {
        if (chosen.has(d.id)) chosen.delete(d.id); else chosen.add(d.id);
        if (!chosen.size) chosen.add(d.id);      // never allow an empty pick
        paintDecks(); updateCount();
      };
      deckWrap.appendChild(c);
    });

    function paintDecks() {
      deckWrap.querySelectorAll('[data-deck]').forEach(function (c) {
        c.classList.toggle('active', chosen.has(c.dataset.deck));
      });
    }
    paintDecks();

    let scope = 'all', limit = 20, order = 'shuffle';
    wireChips('setup-scope', function (v) { scope = v; updateCount(); });
    wireChips('setup-len', function (v) { limit = parseInt(v, 10); updateCount(); });
    wireChips('setup-order', function (v) { order = v; });

    function updateCount() {
      const n = SRS.countFor({ deckIds: Array.from(chosen), scope: scope, order: order });
      const el = document.getElementById('setup-count');
      if (!n) {
        el.textContent = 'Nothing matches that yet — try a different filter.';
      } else {
        const take = limit > 0 ? Math.min(limit, n) : n;
        el.textContent = take + ' card' + (take === 1 ? '' : 's') + ' in this session (' + n + ' available).';
      }
      document.getElementById('btn-start').disabled = !n;
    }
    updateCount();

    document.getElementById('btn-start').onclick = function () {
      startSession({ mode: mode, deckIds: Array.from(chosen), scope: scope, limit: limit, order: order });
    };
  }

  function wireChips(containerId, onPick) {
    const wrap = document.getElementById(containerId);
    if (!wrap) return;
    wrap.querySelectorAll('.chip').forEach(function (c) {
      c.onclick = function () {
        wrap.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('active'); });
        c.classList.add('active');
        onPick(c.dataset.scope || c.dataset.len || c.dataset.order);
      };
    });
  }

  /* ---------------- session ---------------- */

  function startSession(cfg) {
    const cards = SRS.select(cfg);
    if (!cards.length) { toast('No cards match that filter.'); return; }

    session = {
      mode: cfg.mode,
      cfg: cfg,
      cards: cards,
      i: 0,
      results: []          // { card, pct, band, misses }
    };
    SRS.touchStreak();

    if (cfg.mode === 'cards') showCard();
    else showDrill();
  }

  function progress() {
    const p = (session.i / session.cards.length) * 100;
    const el = document.getElementById('prog-fill');
    if (el) el.style.width = p + '%';
    const c = document.getElementById('drill-counter');
    if (c) c.textContent = 'Card ' + (session.i + 1) + ' of ' + session.cards.length;
    const cue = document.getElementById('drill-cue');
    if (cue) cue.textContent = session.cards[session.i].cue || session.cards[session.i].deckName || '';
  }

  /* ---------------- drill / hands-free / teach ---------------- */

  function showDrill() {
    if (session.i >= session.cards.length) return showSummary();

    const node = tpl('tpl-drill');
    render(node, MODE_INFO[session.mode].title);
    const myToken = runToken;

    const card = session.cards[session.i];
    const isTeach = session.mode === 'teach';
    const prompt = isTeach ? (card.teach || card.q) : card.q;

    progress();
    document.getElementById('q-text').textContent = prompt;

    const micBtn = document.getElementById('btn-mic');
    const micLabel = document.getElementById('mic-label');
    const wave = document.getElementById('waveform');
    const transcriptBox = document.getElementById('transcript');
    const transcriptText = document.getElementById('transcript-text');
    const resultBox = document.getElementById('result');
    const nextBtn = document.getElementById('btn-next');

    let answered = false;

    if (!Speech.sttAvailable()) {
      micLabel.textContent = 'Speech input not supported in this browser — tap to type instead.';
    } else if (isTeach) {
      micLabel.textContent = 'Tap, then explain it in your own words';
    }

    document.getElementById('btn-replay').onclick = function () { Speech.speak(prompt); };

    document.getElementById('btn-skip').onclick = function () {
      if (myToken !== runToken) return;
      session.results.push({ card: card, pct: 0, band: 'weak', misses: (card.key || []).map(k => String(k).split('|')[0]), skipped: true });
      SRS.record(card.uid, 0, 0);
      advance();
    };

    document.getElementById('btn-reveal').onclick = function () {
      if (answered) return;
      answered = true;
      showResult({ pct: 0, band: 'weak', hits: [], misses: (card.key || []).map(k => String(k).split('|')[0]) }, card, true);
      SRS.record(card.uid, 1, 0);
      session.results.push({ card: card, pct: 0, band: 'weak', misses: (card.key || []).map(k => String(k).split('|')[0]), revealed: true });
      nextBtn.hidden = false;
    };

    nextBtn.onclick = advance;

    document.getElementById('btn-edit-transcript').onclick = function () {
      openTyping();
    };

    micBtn.onclick = function () {
      if (answered) return;
      if (!Speech.sttAvailable()) return openTyping();
      if (Speech.isListening()) { Speech.stopListening(); return; }
      runListen();
    };

    function setListening(on) {
      micBtn.classList.toggle('live', on);
      wave.hidden = !on;
      micLabel.textContent = on ? 'Listening — tap when you’re done' : 'Tap and answer out loud';
    }

    function runListen() {
      setListening(true);
      transcriptBox.hidden = false;
      transcriptText.textContent = '…';
      Speech.listen({
        silenceSec: isTeach ? Math.max(4, Speech.getSettings().silenceSec + 2) : undefined,
        onPartial: function (t) { transcriptText.textContent = t || '…'; }
      }).then(function (text) {
        if (myToken !== runToken) return;
        setListening(false);
        if (!text) {
          transcriptText.textContent = 'I didn’t catch anything.';
          micLabel.textContent = 'Tap to try again';
          return;
        }
        transcriptText.textContent = text;
        grade(text);
      }).catch(function (err) {
        if (myToken !== runToken) return;
        setListening(false);
        toast(err && err.message === 'denied'
          ? 'Microphone blocked — allow mic access, or type your answer.'
          : 'Speech input isn’t working here — type your answer instead.', 4000);
        micLabel.textContent = 'Speech unavailable — tap to type';
        openTyping();
      });
    }

    function openTyping() {
      transcriptBox.hidden = false;
      transcriptBox.innerHTML =
        '<label>Type your answer</label>' +
        '<textarea id="typed" placeholder="Say it in your head, then write it the same way…"></textarea>' +
        '<button class="primary-btn" id="btn-submit-typed" style="margin-top:8px">Check it</button>';
      const ta = document.getElementById('typed');
      ta.focus();
      document.getElementById('btn-submit-typed').onclick = function () {
        const v = ta.value.trim();
        if (!v) return;
        grade(v);
      };
    }

    function grade(text) {
      if (answered) return;
      answered = true;
      const res = Scoring.score(text, card);
      SRS.record(card.uid, Scoring.toQuality(res.pct), res.pct);
      session.results.push({ card: card, pct: res.pct, band: res.band, misses: res.misses });
      showResult(res, card, false);
      nextBtn.hidden = false;
      if (Speech.getSettings().readAnswer) {
        Speech.speak(feedbackLine(res) + ' ' + card.a);
      }
    }

    function advance() {
      session.i++;
      if (session.i >= session.cards.length) showSummary();
      else if (session.mode === 'handsfree') runHandsFree();
      else showDrill();
    }

    // Drill and teach read the question aloud once on arrival.
    if (session.mode !== 'handsfree') Speech.speak(prompt);
  }

  function feedbackLine(res) {
    if (res.band === 'strong') return 'Good.';
    if (res.band === 'partial') return 'Partly. You missed ' + res.misses.slice(0, 3).join(', ') + '.';
    return 'Let’s go over that one.';
  }

  function showResult(res, card, revealed) {
    const box = document.getElementById('result');
    if (!box) return;
    box.hidden = false;
    box.className = 'result ' + res.band;

    const terms = []
      .concat(res.hits.map(function (h) { return '<span class="term hit">✓ ' + esc(h) + '</span>'; }))
      .concat(res.misses.map(function (m) { return '<span class="term miss">• ' + esc(m) + '</span>'; }))
      .join('');

    box.innerHTML =
      (revealed ? '' :
        '<div class="verdict"><span class="pct">' + res.pct + '%</span>' +
        '<span class="vlabel">' + esc(Scoring.verdictLabel(res.band)) + '</span></div>') +
      (terms ? '<div class="terms">' + terms + '</div>' : '') +
      '<div class="model-answer"><h4>Full answer</h4><p class="a-text">' + esc(card.a) + '</p></div>' +
      (card.note ? '<div class="model-answer"><h4>Remember</h4><p class="a-text">' + esc(card.note) + '</p></div>' : '');
  }

  /* Hands-free: one fully automatic pass over a card, then on to the next. */
  function runHandsFree() {
    if (session.i >= session.cards.length) return showSummary();

    const node = tpl('tpl-drill');
    render(node, 'Hands-Free');
    const myToken = runToken;

    const card = session.cards[session.i];
    progress();
    document.getElementById('q-text').textContent = card.q;
    document.getElementById('btn-reveal').hidden = true;
    document.getElementById('btn-replay').onclick = function () { Speech.speak(card.q); };

    const micBtn = document.getElementById('btn-mic');
    const micLabel = document.getElementById('mic-label');
    const wave = document.getElementById('waveform');
    const transcriptBox = document.getElementById('transcript');
    const transcriptText = document.getElementById('transcript-text');

    micBtn.onclick = function () { Speech.stopListening(); };   // "I'm done talking"
    document.getElementById('btn-skip').onclick = function () {
      Speech.cancelSpeech(); Speech.stopListening();
      session.i++;
      runHandsFree();
    };

    (async function loop() {
      micLabel.textContent = 'Listen…';
      await Speech.speak(card.q);
      if (myToken !== runToken) return;

      await sleep(250);
      if (myToken !== runToken) return;

      micBtn.classList.add('live');
      wave.hidden = false;
      micLabel.textContent = 'Go ahead — tap when you’re done';
      transcriptBox.hidden = false;
      transcriptText.textContent = '…';

      let text = '';
      try {
        text = await Speech.listen({
          onPartial: function (t) { transcriptText.textContent = t || '…'; }
        });
      } catch (err) {
        if (myToken !== runToken) return;
        toast(err && err.message === 'denied'
          ? 'Microphone blocked — hands-free needs mic access.'
          : 'Speech input unavailable on this browser.', 4200);
        return showDrill();     // fall back to the tap-driven flow
      }
      if (myToken !== runToken) return;

      micBtn.classList.remove('live');
      wave.hidden = true;
      transcriptText.textContent = text || '(nothing heard)';

      const res = Scoring.score(text, card);
      SRS.record(card.uid, Scoring.toQuality(res.pct), res.pct);
      session.results.push({ card: card, pct: res.pct, band: res.band, misses: res.misses });
      showResult(res, card, false);

      micLabel.textContent = 'Scoring…';
      await Speech.speak(feedbackLine(res) + ' ' + card.a);
      if (myToken !== runToken) return;

      await sleep(600);
      if (myToken !== runToken) return;

      session.i++;
      runHandsFree();
    })();
  }

  /* ---------------- flashcards ---------------- */

  function showCard() {
    if (session.i >= session.cards.length) return showSummary();

    const node = tpl('tpl-cards');
    render(node, 'Flashcards');
    const myToken = runToken;

    const card = session.cards[session.i];
    progress();

    const flip = document.getElementById('flip-card');
    const gradeRow = document.getElementById('grade-row');
    const gradeHint = document.getElementById('grade-hint');

    document.getElementById('card-front').textContent = card.q;
    document.getElementById('card-back').textContent = card.a + (card.note ? '\n\n' + card.note : '');

    let flipped = false;
    flip.onclick = function () {
      flipped = !flipped;
      flip.classList.toggle('flipped', flipped);
      gradeRow.hidden = !flipped;
      gradeHint.hidden = !flipped || !Speech.sttAvailable();
      if (flipped) {
        if (Speech.getSettings().readAnswer) Speech.speak(card.a);
        if (Speech.sttAvailable()) listenForGrade();
      }
    };

    document.getElementById('btn-speak-card').onclick = function () {
      Speech.speak(flipped ? card.a : card.q);
    };

    gradeRow.querySelectorAll('.grade-btn').forEach(function (b) {
      b.onclick = function () { grade(parseInt(b.dataset.q, 10)); };
    });

    function listenForGrade() {
      Speech.listen({ silenceSec: 6 }).then(function (text) {
        if (myToken !== runToken || !text) return;
        const q = Scoring.parseGradeWord(text);
        if (q !== null) grade(q);
      }).catch(function () { /* mic unavailable — buttons still work */ });
    }

    function grade(q) {
      if (myToken !== runToken) return;
      Speech.cancelSpeech();
      Speech.stopListening();
      SRS.record(card.uid, q, q >= 4 ? 90 : q === 3 ? 60 : 20);
      session.results.push({
        card: card,
        pct: q >= 4 ? 90 : q === 3 ? 60 : 20,
        band: q >= 4 ? 'strong' : q === 3 ? 'partial' : 'weak',
        misses: []
      });
      session.i++;
      showCard();
    }
  }

  /* ---------------- summary ---------------- */

  function showSummary() {
    const node = tpl('tpl-summary');
    render(node, 'Session summary');

    const res = session.results;
    const avg = res.length ? Math.round(res.reduce(function (a, r) { return a + r.pct; }, 0) / res.length) : 0;
    const strong = res.filter(function (r) { return r.band === 'strong'; }).length;
    const weak = res.filter(function (r) { return r.band !== 'strong'; });

    const colour = avg >= 70 ? 'var(--good)' : avg >= 40 ? 'var(--warn)' : 'var(--bad)';
    document.getElementById('score-ring').innerHTML =
      '<div class="ring" style="background:conic-gradient(' + colour + ' ' + (avg * 3.6) + 'deg, var(--card) 0);' +
      'color:' + colour + '">' +
      '<div style="width:118px;height:118px;border-radius:50%;background:var(--bg);display:grid;place-items:center">' +
      avg + '%</div></div>';

    document.getElementById('summary-stats').innerHTML = [
      stat(res.length, 'answered'),
      stat(strong, 'solid'),
      stat(weak.length, 'to revisit'),
      stat(SRS.streak() + (SRS.streak() === 1 ? ' day' : ' days'), 'streak')
    ].join('');

    const list = document.getElementById('miss-list');
    if (!weak.length) {
      list.innerHTML = '<p class="empty">Nothing flagged — you got clean marks on every card.</p>';
      document.getElementById('btn-again').hidden = true;
    } else {
      list.innerHTML = weak.map(function (r) {
        const missed = r.misses && r.misses.length
          ? 'Missed: ' + r.misses.slice(0, 6).map(esc).join(', ')
          : (r.skipped ? 'Skipped' : 'Self-graded low');
        return '<div class="miss-item"><p class="mq">' + esc(r.card.q) + '</p><p class="ms">' + missed + '</p></div>';
      }).join('');

      document.getElementById('btn-again').onclick = function () {
        const cards = weak.map(function (r) { return r.card; });
        session = { mode: session.mode, cfg: session.cfg, cards: SRS.shuffle(cards), i: 0, results: [] };
        if (session.mode === 'cards') showCard();
        else if (session.mode === 'handsfree') runHandsFree();
        else showDrill();
      };
    }

    document.getElementById('btn-done').onclick = showHome;
  }

  /* ---------------- settings ---------------- */

  function showSettings() {
    const node = tpl('tpl-settings');
    render(node, 'Settings');

    const s = Speech.getSettings();

    const sel = document.getElementById('set-voice');
    function fillVoices() {
      const vs = Speech.getVoices();
      sel.innerHTML = '<option value="">Default voice</option>' + vs.map(function (v) {
        return '<option value="' + esc(v.voiceURI) + '"' + (v.voiceURI === s.voiceURI ? ' selected' : '') + '>' +
               esc(v.name) + ' (' + esc(v.lang) + ')</option>';
      }).join('');
    }
    fillVoices();
    if (!Speech.getVoices().length) setTimeout(function () { Speech.refreshVoices(); fillVoices(); }, 400);

    sel.onchange = function () {
      Speech.saveSettings({ voiceURI: sel.value });
      Speech.speak('This is how I will read your questions.');
    };

    const rate = document.getElementById('set-rate');
    const rateVal = document.getElementById('set-rate-val');
    rate.value = s.rate;
    rateVal.textContent = s.rate + '×';
    rate.oninput = function () { rateVal.textContent = (+rate.value).toFixed(2) + '×'; };
    rate.onchange = function () {
      Speech.saveSettings({ rate: +rate.value });
      Speech.speak('Reading at this speed.');
    };

    const sil = document.getElementById('set-silence');
    const silVal = document.getElementById('set-silence-val');
    sil.value = s.silenceSec;
    silVal.textContent = s.silenceSec + 's';
    sil.oninput = function () { silVal.textContent = (+sil.value) + 's'; };
    sil.onchange = function () { Speech.saveSettings({ silenceSec: +sil.value }); };

    const ra = document.getElementById('set-readanswer');
    ra.checked = !!s.readAnswer;
    ra.onchange = function () { Speech.saveSettings({ readAnswer: ra.checked }); };

    const st = document.getElementById('set-strict');
    st.checked = !!s.strict;
    st.onchange = function () { Speech.saveSettings({ strict: st.checked }); };

    const out = document.getElementById('mictest-out');
    document.getElementById('btn-mictest').onclick = function () {
      if (!Speech.sttAvailable()) { out.textContent = 'This browser has no speech recognition. Try Chrome, Edge, or Safari.'; return; }
      out.textContent = 'Listening…';
      Speech.listen({ silenceSec: 3, onPartial: function (t) { out.textContent = t; } })
        .then(function (t) { out.textContent = t ? '“' + t + '” — mic is working.' : 'Nothing heard.'; })
        .catch(function () { out.textContent = 'Microphone blocked. Allow access in your browser settings.'; });
    };

    const g = SRS.globalStats();
    document.getElementById('data-summary').textContent =
      g.seen + ' of ' + g.total + ' cards have progress saved on this device.';

    document.getElementById('btn-export').onclick = function () {
      const blob = new Blob([SRS.exportJSON()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'pt-study-progress.json';
      a.click();
      URL.revokeObjectURL(a.href);
    };

    document.getElementById('btn-import').onclick = function () {
      const inp = document.createElement('input');
      inp.type = 'file';
      inp.accept = 'application/json,.json';
      inp.onchange = function () {
        const f = inp.files[0];
        if (!f) return;
        const fr = new FileReader();
        fr.onload = function () {
          try {
            const n = SRS.importJSON(fr.result);
            toast('Imported progress for ' + n + ' cards.');
            showSettings();
          } catch (e) { toast('That file didn’t look like a progress export.'); }
        };
        fr.readAsText(f);
      };
      inp.click();
    };

    document.getElementById('btn-reset').onclick = function () {
      if (!confirm('Erase all progress, streaks, and review scheduling on this device? This cannot be undone.')) return;
      SRS.reset();
      toast('Progress cleared.');
      showHome();
    };
  }

  /* ---------------- import help ---------------- */

  function showImportHelp() {
    const el = document.createElement('section');
    el.className = 'pane';
    el.innerHTML =
      '<h1 class="pane-h">Adding your own content</h1>' +
      '<p class="sub">Every deck is one file in <code>/data</code>. Copy an existing one, change the contents, ' +
      'and add a <code>&lt;script&gt;</code> line for it in <code>index.html</code>.</p>' +
      '<div class="q-card"><p class="a-text">' + esc(
        "registerDeck({\n" +
        "  id: 'my-workbook-ch3',\n" +
        "  name: 'Workbook — Chapter 3',\n" +
        "  short: 'Ch 3',\n" +
        "  cards: [\n" +
        "    {\n" +
        "      id: 'q1',\n" +
        "      cue: 'Shoulder | Impingement',\n" +
        "      q:  'Describe the Neer impingement test.',\n" +
        "      a:  'Stabilise the scapula, internally rotate the arm, then passively elevate it...',\n" +
        "      key: ['passive', 'flexion|elevation', 'internal rotation|IR', 'scapula stabilised|stabilize scapula', 'subacromial', 'pain'],\n" +
        "      note: 'Optional extra line shown after scoring.'\n" +
        "    }\n" +
        "  ]\n" +
        "});"
      ) + '</p></div>' +
      '<h2 class="section-h">How key terms work</h2>' +
      '<p class="sub">Each entry in <code>key</code> is one concept you want to hear yourself say. Separate acceptable ' +
      'wordings with <code>|</code>. Your score is simply how many of those concepts appeared in what you said, so keep ' +
      'each entry to the shortest distinctive phrase — <code>subacromial</code>, not <code>the subacromial space</code>. ' +
      'Inflections are handled for you (<code>abduction</code> matches “abducted”).</p>' +
      '<div class="drill-actions"><button class="primary-btn" id="ih-back">Back</button></div>';
    render(el, 'Adding content');
    document.getElementById('ih-back').onclick = showHome;
  }

  /* ---------------- boot ---------------- */

  document.getElementById('btn-home').onclick = showHome;
  document.getElementById('btn-settings').onclick = showSettings;

  // Some browsers only unlock speech synthesis after a user gesture.
  window.addEventListener('click', function warm() {
    if (window.speechSynthesis) { try { window.speechSynthesis.resume(); } catch (e) {} }
    window.removeEventListener('click', warm);
  }, { once: true });

  showHome();
})();
