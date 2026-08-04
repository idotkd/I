/* Say It Back — app controller. */
(function () {
  'use strict';

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const UNITS = window.UNITS || [];
  const ALL = (window.QUESTIONS || []).slice();
  const FACTS = (window.QUICK_FACTS || []).slice();
  const BY_ID = {};
  ALL.concat(FACTS).forEach((q) => { BY_ID[q.id] = q; });

  const S = {
    mode: 'recall',
    units: new Set(UNITS.map((u) => u.id)),
    queue: [],
    idx: 0,
    current: null,
    answered: [],          // { id, pct, rating }
    scored: false,
    typing: false,
    reciting: false
  };

  /* ---------------- view routing ---------------- */
  function show(view) {
    $$('.view').forEach((v) => { v.hidden = v.id !== 'view-' + view; });
    $$('.navbtn').forEach((b) => b.classList.toggle('is-active', b.dataset.nav === view));
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    if (view === 'stats') renderStats();
    if (view === 'browse') renderBrowse();
  }

  function toast(msg, ms) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.hidden = true; }, ms || 2200);
  }

  /* ---------------- home ---------------- */
  function poolFor(mode, unitSet) {
    const source = mode === 'drill' ? FACTS.concat(ALL.filter((q) => q.short)) : ALL;
    return source.filter((q) => unitSet.has(q.unit));
  }

  function renderUnits() {
    const wrap = $('#unitPicker');
    wrap.innerHTML = '';
    UNITS.forEach((u) => {
      const count = ALL.filter((q) => q.unit === u.id).length;
      const due = Store.dueCount(ALL.filter((q) => q.unit === u.id).map((q) => q.id));
      const btn = document.createElement('button');
      btn.className = 'unitchip' + (S.units.has(u.id) ? ' is-on' : '');
      btn.dataset.unit = String(u.id);
      btn.innerHTML =
        '<span class="tick">✓</span>' +
        '<span class="uname">' + esc(u.short) + '</span>' +
        '<span class="ucount">' + (due ? due + ' due' : count) + '</span>';
      btn.addEventListener('click', () => {
        if (S.units.has(u.id)) S.units.delete(u.id); else S.units.add(u.id);
        btn.classList.toggle('is-on');
        updatePoolHint();
      });
      wrap.appendChild(btn);
    });
    updatePoolHint();
  }

  function updatePoolHint() {
    const pool = poolFor(S.mode, S.units);
    const due = Store.dueCount(pool.map((q) => q.id));
    const fresh = pool.filter((q) => Store.isNew(q.id)).length;
    $('#poolHint').textContent = pool.length
      ? `${pool.length} questions selected · ${due} due for review · ${fresh} not yet attempted`
      : 'Pick at least one unit.';
    $('#startBtn').disabled = pool.length === 0;
  }

  function renderDueBanner() {
    const due = Store.dueCount(ALL.map((q) => q.id));
    const banner = $('#dueBanner');
    if (!due) { banner.hidden = true; return; }
    banner.hidden = false;
    banner.textContent = `${due} question${due === 1 ? '' : 's'} due for review today.`;
  }

  /* ---------------- session build ---------------- */
  function buildQueue() {
    const pool = poolFor(S.mode, S.units);
    const order = $('#orderPick').value;
    let list = pool.slice();

    if (order === 'shuffle') {
      shuffle(list);
    } else if (order === 'weak') {
      list.sort((a, b) => Store.weakness(a.id) - Store.weakness(b.id));
    } else if (order === 'book') {
      list.sort((a, b) => (a.unit - b.unit) || ((a.page || 0) - (b.page || 0)));
    } else {
      const due = shuffle(list.filter((q) => Store.isDue(q.id)));
      const fresh = list.filter((q) => Store.isNew(q.id)).sort((a, b) => (a.unit - b.unit) || ((a.page || 0) - (b.page || 0)));
      const rest = shuffle(list.filter((q) => !Store.isDue(q.id) && !Store.isNew(q.id)));
      list = due.concat(fresh, rest);
    }

    const n = parseInt($('#qCount').value, 10);
    return n > 0 ? list.slice(0, n) : list;
  }

  function startSession(queue) {
    S.queue = queue;
    S.idx = 0;
    S.answered = [];
    Store.bumpSessions();
    show('session');
    loadQuestion();
  }

  function loadQuestion() {
    stopMic();
    S.scored = false;
    S.reciting = false;
    const q = S.queue[S.idx];
    S.current = q;
    if (!q) return endSession();

    const unit = UNITS.find((u) => u.id === q.unit);
    $('#qUnit').textContent = unit ? unit.short : 'Unit ' + q.unit;
    $('#qPage').textContent = q.page ? 'Workbook p.' + q.page : 'Quick fact';
    $('#qVerify').hidden = !q.verify;
    $('#qText').textContent = q.q;

    $('#transcript').value = '';
    $('#transcriptBox').hidden = !S.typing;
    $('#resultCard').hidden = true;
    $('#answerBox').open = S.mode === 'teach';
    $('#noteBox').value = Store.note(q.id);
    $('#scoreBtn').textContent = S.mode === 'teach' ? 'Show the answer' : 'Score my answer';

    const total = S.queue.length;
    $('#progText').textContent = (S.idx + 1) + ' / ' + total;
    $('#progFill').style.width = ((S.idx) / total * 100) + '%';

    setMicIdle();

    const st = Store.settings();
    if (st.speakQuestion && Speech.speechSupported) {
      Speech.speak(q.q, { rate: st.rate, voiceURI: st.voiceURI }).then(() => {
        if (S.current === q && st.autoMic && Speech.recognitionSupported && !S.typing) startMic();
      });
    } else if (st.autoMic && Speech.recognitionSupported && !S.typing) {
      startMic();
    }
  }

  function endSession() {
    stopMic();
    Speech.cancelSpeech();
    renderSummary();
    show('summary');
  }

  /* ---------------- mic ---------------- */
  function setMicIdle() {
    const btn = $('#micBtn');
    btn.classList.remove('is-live');
    btn.querySelector('.mic-icon').textContent = '🎤';
    btn.querySelector('.mic-label').textContent = Speech.recognitionSupported ? 'Tap to answer' : 'Type your answer';
    $('#micMeter').hidden = true;
    $('#micMeter').firstElementChild.style.width = '0%';
  }

  function setMicLive() {
    const btn = $('#micBtn');
    btn.classList.add('is-live');
    btn.querySelector('.mic-icon').textContent = '⏹';
    btn.querySelector('.mic-label').textContent = 'Listening — tap to stop';
    $('#micMeter').hidden = false;
  }

  function startMic() {
    if (!Speech.recognitionSupported) { enableTyping(); return; }
    if (Speech.isListening()) return;
    Speech.cancelSpeech();
    $('#transcriptBox').hidden = false;
    const box = $('#transcript');
    const carry = S.reciting ? '' : box.value.trim();

    const ok = Speech.start({
      onPartial: (text) => { box.value = (carry ? carry + ' ' : '') + text; },
      onFinal: (text) => { if (text) box.value = (carry ? carry + ' ' : '') + text; },
      onEnd: () => { setMicIdle(); Speech.stopMeter(); },
      onError: (err) => {
        setMicIdle();
        Speech.stopMeter();
        if (err === 'not-allowed' || err === 'service-not-allowed') {
          toast('Microphone blocked — allow mic access in your browser, or type instead.', 4200);
          enableTyping();
        } else if (err === 'unsupported') {
          enableTyping();
        } else if (err === 'network') {
          toast('Speech recognition needs a network connection here. Typing still works.', 4200);
        }
      }
    });
    if (ok) {
      setMicLive();
      Speech.startMeter((lvl) => { $('#micMeter').firstElementChild.style.width = lvl + '%'; });
    }
  }

  function stopMic() {
    if (Speech.isListening()) Speech.stop();
    Speech.stopMeter();
    setMicIdle();
  }

  function toggleMic() {
    if (Speech.isListening()) stopMic(); else startMic();
  }

  function enableTyping() {
    S.typing = true;
    $('#transcriptBox').hidden = false;
    $('#micHint').textContent = Speech.recognitionSupported
      ? 'Typing mode. Press Space to go back to the mic.'
      : 'This browser can\'t transcribe speech — say the answer out loud anyway, then type the gist to score it.';
    $('#transcript').focus();
  }

  /* ---------------- scoring ---------------- */
  function scoreAnswer() {
    const q = S.current;
    if (!q) return;
    stopMic();

    const spoken = $('#transcript').value;
    const st = Store.settings();

    if (S.mode === 'teach') {
      $('#resultCard').hidden = false;
      $('#scoreRing').style.setProperty('--pct', 0);
      $('#scoreNum').textContent = '—';
      $('#scoreVerdict').textContent = 'Teach-back';
      $('#scoreDetail').textContent = 'No scoring here. Compare what you said against the key points, then rate yourself honestly.';
      renderConcepts(q.concepts.map((c) => ({ label: c.label, hit: false })), true);
    } else {
      const res = Grader.grade(q, spoken, st.strictness);
      S.lastScore = res.pct;
      $('#resultCard').hidden = false;
      $('#scoreRing').style.setProperty('--pct', res.pct);
      $('#scoreNum').textContent = res.pct + '%';
      $('#scoreVerdict').textContent = res.verdict;
      $('#scoreDetail').textContent = res.detail;
      renderConcepts(res.results, false);
      highlightSuggested(Grader.suggestedRating(res.pct));
    }

    $('#answerText').textContent = q.answer;
    $('#answerBox').open = S.mode === 'teach' || (S.lastScore !== undefined && S.lastScore < 85);
    S.scored = true;

    if (st.speakAnswer && $('#answerBox').open) {
      Speech.speak(q.answer, { rate: st.rate, voiceURI: st.voiceURI });
    }
    $('#resultCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderConcepts(results, neutral) {
    const ul = $('#conceptList');
    ul.innerHTML = '';
    results.forEach((r) => {
      const li = document.createElement('li');
      li.className = neutral ? '' : (r.hit ? 'hit' : 'miss');
      li.innerHTML = '<span class="mark">' + (neutral ? '·' : (r.hit ? '✓' : '○')) + '</span><span>' + esc(r.label) + '</span>';
      ul.appendChild(li);
    });
  }

  function highlightSuggested(rating) {
    $$('.rate').forEach((b) => { b.style.outline = ''; });
    const btn = $('.rate[data-rate="' + rating + '"]');
    if (btn) btn.style.outline = '2px solid var(--accent)';
  }

  function rate(n) {
    const q = S.current;
    if (!q) return;
    if (!S.scored) scoreAnswer();

    const note = $('#noteBox').value;
    Store.setNote(q.id, note);
    const pct = S.mode === 'teach' ? null : S.lastScore;
    Store.review(q.id, n, pct);
    S.answered.push({ id: q.id, pct, rating: n });
    S.lastScore = undefined;

    // "Again" puts the card back a few slots later in this same session.
    if (n === 1 && S.queue.length < 60) {
      const insertAt = Math.min(S.queue.length, S.idx + 4);
      S.queue.splice(insertAt, 0, q);
    }

    S.idx += 1;
    if (S.idx >= S.queue.length) endSession();
    else if (Store.settings().autoAdvance) loadQuestion();
    else loadQuestion();
  }

  /* ---------------- summary ---------------- */
  function renderSummary() {
    const a = S.answered;
    const scored = a.filter((x) => typeof x.pct === 'number');
    const avg = scored.length ? Math.round(scored.reduce((s, x) => s + x.pct, 0) / scored.length) : 0;
    const solid = a.filter((x) => x.rating >= 3).length;

    $('#sumTitle').textContent = a.length ? 'Nice work.' : 'Session ended.';
    $('#sumStats').innerHTML =
      tile(a.length, 'answered') +
      (scored.length ? tile(avg + '%', 'average recall') : '') +
      tile(solid, 'felt solid') +
      tile(Store.overall(ALL).streak, 'day streak');

    const weak = a.filter((x) => x.rating <= 2);
    const seen = new Set();
    const list = $('#sumReview');
    list.innerHTML = '';
    weak.forEach((x) => {
      if (seen.has(x.id)) return;
      seen.add(x.id);
      const q = BY_ID[x.id];
      if (!q) return;
      const unit = UNITS.find((u) => u.id === q.unit);
      const li = document.createElement('li');
      li.innerHTML = esc(q.q) + '<em>' + esc(unit ? unit.name : '') + (q.page ? ' · p.' + q.page : '') + '</em>';
      list.appendChild(li);
    });
    if (!seen.size) {
      list.innerHTML = '<li>Nothing flagged — everything you rated came back at Good or better.</li>';
    }
    $('#againBtn').disabled = seen.size === 0;
    $('#againBtn').dataset.ids = Array.from(seen).join(',');
  }

  function tile(big, label) {
    return '<div class="sumstat"><b>' + esc(String(big)) + '</b><span>' + esc(label) + '</span></div>';
  }

  /* ---------------- browse ---------------- */
  function renderBrowse() {
    const term = $('#searchBox').value.trim().toLowerCase();
    const wrap = $('#browseList');
    wrap.innerHTML = '';

    UNITS.forEach((u) => {
      let qs = ALL.filter((q) => q.unit === u.id);
      if (term) {
        qs = qs.filter((q) =>
          q.q.toLowerCase().includes(term) ||
          q.answer.toLowerCase().includes(term) ||
          q.concepts.some((c) => c.label.toLowerCase().includes(term)));
      }
      if (!qs.length) return;

      const sec = document.createElement('section');
      sec.className = 'browse-unit';
      sec.innerHTML = '<h2>' + esc(u.name) + '</h2>';

      qs.forEach((q) => {
        const d = document.createElement('details');
        d.className = 'bq';
        const note = Store.note(q.id);
        const c = Store.card(q.id);
        const badge = c.seen ? ' <span class="chip chip-quiet">' + (c.lastPct === null ? 'seen' : c.lastPct + '%') + '</span>' : '';
        d.innerHTML =
          '<summary>' + esc(q.q) + badge + '</summary>' +
          '<div class="bq-body">' +
            '<p>' + esc(q.answer) + '</p>' +
            '<ul class="kp">' + q.concepts.map((k) => '<li>' + esc(k.label) + '</li>').join('') + '</ul>' +
            (note ? '<div class="note"><strong>Your textbook answer:</strong> ' + esc(note) + '</div>' : '') +
            '<div class="bq-actions">' +
              '<button class="btn btn-ghost btn-sm" data-speak="' + esc(q.id) + '">🔊 Read aloud</button> ' +
              '<button class="btn btn-ghost btn-sm" data-drillone="' + esc(q.id) + '">🎤 Practise this one</button>' +
            '</div>' +
          '</div>';
        sec.appendChild(d);
      });
      wrap.appendChild(sec);
    });

    if (!wrap.children.length) wrap.innerHTML = '<p class="muted">Nothing matched that search.</p>';
  }

  /* ---------------- stats ---------------- */
  function renderStats() {
    const o = Store.overall(ALL);
    $('#statTiles').innerHTML =
      '<div class="stattile"><b>' + o.seen + '<span style="font-size:.9rem;color:var(--ink-3)">/' + o.total + '</span></b><span>questions attempted</span></div>' +
      '<div class="stattile"><b>' + o.recentAvg + '%</b><span>recent recall (last 30)</span></div>' +
      '<div class="stattile"><b>' + o.due + '</b><span>due for review</span></div>' +
      '<div class="stattile"><b>' + o.streak + '</b><span>day streak</span></div>';

    const bars = $('#unitBars');
    bars.innerHTML = '';
    UNITS.forEach((u) => {
      const s = Store.unitStats(u.id, ALL);
      const div = document.createElement('div');
      div.className = 'ubar';
      div.innerHTML =
        '<div class="ubar-top"><span>' + esc(u.short) + '</span><span>' + s.strong + '/' + s.total + ' solid' + (s.seen ? ' · ' + s.avg + '% avg' : '') + '</span></div>' +
        '<div class="ubar-track"><div class="ubar-fill" style="width:' + s.mastery + '%"></div></div>';
      bars.appendChild(div);
    });
  }

  /* ---------------- settings ---------------- */
  function renderSettings() {
    const st = Store.settings();
    $('#setSpeakQ').checked = st.speakQuestion;
    $('#setAutoMic').checked = st.autoMic;
    $('#setSpeakA').checked = st.speakAnswer;
    $('#setAutoAdvance').checked = st.autoAdvance;
    $('#strictPick').value = st.strictness;
    $('#rateSlider').value = st.rate;
    $('#rateVal').textContent = Number(st.rate).toFixed(2).replace(/0$/, '') + '×';
    populateVoices();
    $('#aboutText').textContent =
      ALL.length + ' workbook questions and ' + FACTS.length + ' quick facts covering the introduction and units 1–13. ' +
      'Model answers were written from general corrective-exercise and anatomy knowledge to match the workbook prompts — ' +
      'they are not reproduced from the ISSA course text. Where the textbook differs, the textbook wins; save its wording ' +
      'in the "your answer" box on any question.';
  }

  function populateVoices() {
    const sel = $('#voicePick');
    const list = Speech.englishVoices();
    const cur = Store.settings().voiceURI;
    sel.innerHTML = '<option value="">System default</option>';
    list.forEach((v) => {
      const o = document.createElement('option');
      o.value = v.voiceURI;
      o.textContent = v.name + ' (' + v.lang + ')';
      if (v.voiceURI === cur) o.selected = true;
      sel.appendChild(o);
    });
    if (!list.length) sel.innerHTML = '<option value="">No voices available in this browser</option>';
  }

  function renderCompat() {
    const card = $('#compatCard');
    const msgs = [];
    if (!Speech.recognitionSupported) {
      msgs.push('This browser can\'t transcribe speech. Everything still works — say your answer out loud, then type the gist to get scored. For full voice input, use Chrome, Edge, or Safari.');
    }
    if (!Speech.speechSupported) {
      msgs.push('This browser can\'t read questions aloud.');
    }
    if (!msgs.length) { card.hidden = true; return; }
    card.hidden = false;
    card.innerHTML = '<h2 class="card-title">Heads up</h2>' + msgs.map((m) => '<p>' + esc(m) + '</p>').join('');
  }

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* ---------------- wiring ---------------- */
  function init() {
    renderUnits();
    renderDueBanner();
    renderSettings();
    renderCompat();

    $$('.navbtn').forEach((b) => b.addEventListener('click', () => {
      if (!$('#view-session').hidden && !confirmLeave()) return;
      show(b.dataset.nav);
    }));
    $('#navHome').addEventListener('click', () => {
      if (!$('#view-session').hidden && !confirmLeave()) return;
      show('home');
    });

    $$('#modePicker .seg').forEach((b) => b.addEventListener('click', () => {
      $$('#modePicker .seg').forEach((x) => x.classList.remove('is-active'));
      b.classList.add('is-active');
      S.mode = b.dataset.mode;
      updatePoolHint();
    }));

    $('#unitAll').addEventListener('click', () => { UNITS.forEach((u) => S.units.add(u.id)); renderUnits(); });
    $('#unitNone').addEventListener('click', () => { S.units.clear(); renderUnits(); });
    $('#unitWeak').addEventListener('click', () => {
      const ranked = UNITS
        .map((u) => ({ u, s: Store.unitStats(u.id, ALL) }))
        .sort((a, b) => (a.s.mastery - b.s.mastery) || (a.s.avg - b.s.avg))
        .slice(0, 3);
      S.units.clear();
      ranked.forEach((r) => S.units.add(r.u.id));
      renderUnits();
      toast('Focusing: ' + ranked.map((r) => r.u.short).join(', '), 2800);
    });

    $('#startBtn').addEventListener('click', () => {
      const q = buildQueue();
      if (!q.length) { toast('No questions match that selection.'); return; }
      startSession(q);
    });

    $('#micBtn').addEventListener('click', toggleMic);
    $('#scoreBtn').addEventListener('click', scoreAnswer);
    $('#typeToggle').addEventListener('click', () => { stopMic(); enableTyping(); });
    $('#skipBtn').addEventListener('click', () => {
      S.idx += 1;
      if (S.idx >= S.queue.length) endSession(); else loadQuestion();
    });
    $('#repeatBtn').addEventListener('click', () => {
      const st = Store.settings();
      stopMic();
      if (S.current) Speech.speak(S.current.q, { rate: st.rate, voiceURI: st.voiceURI });
    });
    $('#quitBtn').addEventListener('click', () => { endSession(); });

    $('#speakAnswer').addEventListener('click', () => {
      const st = Store.settings();
      stopMic();
      if (S.current) Speech.speak(S.current.answer, { rate: st.rate, voiceURI: st.voiceURI });
    });
    $('#reciteBtn').addEventListener('click', () => {
      S.reciting = true;
      $('#transcript').value = '';
      Speech.cancelSpeech();
      startMic();
      toast('Say it back in your own words.', 2000);
    });

    $$('.rate').forEach((b) => b.addEventListener('click', () => rate(parseInt(b.dataset.rate, 10))));

    $('#againBtn').addEventListener('click', () => {
      const ids = ($('#againBtn').dataset.ids || '').split(',').filter(Boolean);
      const qs = ids.map((id) => BY_ID[id]).filter(Boolean);
      if (qs.length) startSession(qs);
    });
    $('#homeBtn').addEventListener('click', () => { renderUnits(); renderDueBanner(); show('home'); });

    $('#searchBox').addEventListener('input', debounce(renderBrowse, 180));
    $('#browseList').addEventListener('click', (e) => {
      const speakId = e.target.getAttribute && e.target.getAttribute('data-speak');
      const drillId = e.target.getAttribute && e.target.getAttribute('data-drillone');
      const st = Store.settings();
      if (speakId && BY_ID[speakId]) {
        const q = BY_ID[speakId];
        Speech.speak(q.q + '. ' + q.answer, { rate: st.rate, voiceURI: st.voiceURI });
      }
      if (drillId && BY_ID[drillId]) startSession([BY_ID[drillId]]);
    });

    // settings
    $('#setSpeakQ').addEventListener('change', (e) => Store.setSetting('speakQuestion', e.target.checked));
    $('#setAutoMic').addEventListener('change', (e) => Store.setSetting('autoMic', e.target.checked));
    $('#setSpeakA').addEventListener('change', (e) => Store.setSetting('speakAnswer', e.target.checked));
    $('#setAutoAdvance').addEventListener('change', (e) => Store.setSetting('autoAdvance', e.target.checked));
    $('#strictPick').addEventListener('change', (e) => Store.setSetting('strictness', e.target.value));
    $('#voicePick').addEventListener('change', (e) => Store.setSetting('voiceURI', e.target.value));
    $('#rateSlider').addEventListener('input', (e) => {
      const v = parseFloat(e.target.value);
      Store.setSetting('rate', v);
      $('#rateVal').textContent = v.toFixed(2).replace(/0$/, '') + '×';
    });
    $('#testVoice').addEventListener('click', () => {
      const st = Store.settings();
      Speech.speak('Name the five regions of the vertebral column and the number of vertebrae in each.', { rate: st.rate, voiceURI: st.voiceURI });
    });
    if (window.speechSynthesis) {
      window.speechSynthesis.addEventListener('voiceschanged', populateVoices);
    }

    // data
    $('#exportBtn').addEventListener('click', () => {
      const blob = new Blob([Store.exportJSON()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'say-it-back-progress.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    $('#importBtn').addEventListener('click', () => $('#importFile').click());
    $('#importFile').addEventListener('change', (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          Store.importJSON(r.result);
          renderSettings(); renderStats(); renderUnits(); renderDueBanner();
          toast('Progress restored.');
        } catch (err) {
          toast(err.message || 'Could not read that file.', 3500);
        }
      };
      r.readAsText(f);
      e.target.value = '';
    });
    $('#resetBtn').addEventListener('click', () => {
      if (!confirm('Erase all progress, ratings, and saved textbook answers on this device? This cannot be undone.')) return;
      Store.reset();
      renderSettings(); renderStats(); renderUnits(); renderDueBanner();
      toast('Everything reset.');
    });

    // keyboard
    document.addEventListener('keydown', (e) => {
      if ($('#view-session').hidden) return;
      const typingInField = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);

      if (e.code === 'Space' && !typingInField) { e.preventDefault(); toggleMic(); return; }
      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); scoreAnswer(); return; }
      if (typingInField) return;
      if (e.key === 'Enter') { e.preventDefault(); scoreAnswer(); return; }
      if (e.key === 'r') { $('#repeatBtn').click(); return; }
      if (['1', '2', '3', '4'].includes(e.key) && !$('#resultCard').hidden) {
        e.preventDefault();
        rate(parseInt(e.key, 10));
      }
    });

    window.addEventListener('beforeunload', (e) => {
      if ($('#view-session').hidden || !S.answered.length) return;
      e.preventDefault();
      e.returnValue = '';
    });

    show('home');
  }

  function confirmLeave() {
    if (!S.answered.length && S.idx === 0) { stopMic(); Speech.cancelSpeech(); return true; }
    const ok = confirm('Leave this session? Answers you\'ve already rated are saved.');
    if (ok) { stopMic(); Speech.cancelSpeech(); }
    return ok;
  }

  function debounce(fn, ms) {
    let t;
    return function () { clearTimeout(t); t = setTimeout(fn, ms); };
  }

  document.addEventListener('DOMContentLoaded', init);
})();
