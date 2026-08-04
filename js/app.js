/* app.js — screens, session loop, and the voice interaction.
 *
 * A card is a workbook question. Questions the textbook has been mined for
 * carry `concepts` and get graded automatically; the rest fall back to
 * teach-back with a self-rating, which still feeds the same scheduler.
 */
(function () {
  'use strict';

  var $ = function (sel) { return document.querySelector(sel); };

  // ── data ────────────────────────────────────────────────
  var DECK = window.PT_DECK || { units: [] };
  var ANSWERS = window.PT_ANSWERS || {};

  var cards = [];
  var byId = {};
  DECK.units.forEach(function (u) {
    u.questions.forEach(function (q) {
      var extra = ANSWERS[q.id] || {};
      var card = {
        id: q.id,
        unitId: u.id,
        unitTitle: u.title,
        unitNum: u.unit,
        prompt: q.prompt,
        parts: q.parts || null,
        answer: extra.answer || null,
        concepts: extra.concepts || null
      };
      cards.push(card);
      byId[card.id] = card;
    });
  });

  function unitCards(unitId) {
    return cards.filter(function (c) { return c.unitId === unitId; });
  }
  function isGraded(card) { return !!(card.concepts && card.concepts.length); }

  // ── settings ────────────────────────────────────────────
  var SKEY = 'pt-ces-settings-v1';
  var settings = { tts: true, autolisten: true, rate: 1, voice: null, units: null };
  try {
    var saved = JSON.parse(localStorage.getItem(SKEY));
    if (saved) Object.assign(settings, saved);
  } catch (e) { /* defaults are fine */ }

  function saveSettings() {
    try { localStorage.setItem(SKEY, JSON.stringify(settings)); } catch (e) {}
  }

  var selectedUnits = settings.units && settings.units.length
    ? settings.units.slice()
    : DECK.units.map(function (u) { return u.id; });

  // ── screens ─────────────────────────────────────────────
  function show(name) {
    ['home', 'session', 'settings'].forEach(function (s) {
      $('#screen-' + s).classList.toggle('active', s === name);
    });
    $('#btn-home').classList.toggle('hidden', name === 'home');
    $('#topbar-title').textContent =
      name === 'settings' ? 'Settings' : name === 'session' ? 'Session' : 'CES Study';
    window.scrollTo(0, 0);
  }

  // ── home ────────────────────────────────────────────────
  function renderHome() {
    var all = cards.map(function (c) { return c.id; });
    var s = PTSrs.stats(all);
    $('#overall-stats').innerHTML =
      stat(s.due, 'due now') + stat(s.seen + '/' + s.total, 'seen') +
      stat(s.strong, 'solid');

    var list = $('#unit-list');
    list.innerHTML = '';
    DECK.units.forEach(function (u) {
      var ids = unitCards(u.id).map(function (c) { return c.id; });
      var us = PTSrs.stats(ids);
      var graded = unitCards(u.id).filter(isGraded).length;

      var el = document.createElement('label');
      el.className = 'unit';
      el.innerHTML =
        '<input type="checkbox" ' +
          (selectedUnits.indexOf(u.id) !== -1 ? 'checked' : '') + '>' +
        '<span class="unit-body">' +
          '<span class="unit-title">' + esc(label(u)) + '</span>' +
          '<span class="unit-sub">' + ids.length + ' questions &middot; ' +
            (graded ? graded + ' auto-graded' : 'teach-back') + '</span>' +
        '</span>' +
        '<span class="badge ' + (us.due ? '' : 'zero') + '">' + us.due + '</span>';

      el.querySelector('input').addEventListener('change', function (ev) {
        var i = selectedUnits.indexOf(u.id);
        if (ev.target.checked && i === -1) selectedUnits.push(u.id);
        if (!ev.target.checked && i !== -1) selectedUnits.splice(i, 1);
        settings.units = selectedUnits;
        saveSettings();
        syncAllBox();
      });
      list.appendChild(el);
    });
    syncAllBox();
  }

  function label(u) {
    return u.unit === 0 ? 'Intro — ' + u.title : 'Unit ' + u.unit + ' — ' + titleCase(u.title);
  }
  function titleCase(s) {
    return s.replace(/\w\S*/g, function (w) {
      return w[0].toUpperCase() + w.slice(1).toLowerCase();
    });
  }
  function stat(v, l) {
    return '<div class="stat"><b>' + v + '</b><span>' + l + '</span></div>';
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function syncAllBox() {
    $('#chk-all-units').checked = selectedUnits.length === DECK.units.length;
  }

  // ── session state ───────────────────────────────────────
  var session = null;
  var listener = null;
  var answered = false;

  function startSession(mode) {
    var pool = cards.filter(function (c) {
      return selectedUnits.indexOf(c.unitId) !== -1;
    });
    if (!pool.length) {
      alert('Pick at least one unit first.');
      return;
    }

    var ids = PTSrs.buildQueue(pool.map(function (c) { return c.id; }),
      { shuffle: true, limit: 20 });
    if (!ids.length) {
      // Nothing due — review anyway rather than dead-ending.
      ids = PTSrs.buildQueue(pool.map(function (c) { return c.id; }),
        { all: true, shuffle: true, limit: 20 });
    }

    session = { mode: mode, ids: ids, i: 0 };
    PTSpeech.prime();
    show('session');
    presentCard();
  }

  function currentCard() { return byId[session.ids[session.i]]; }

  function presentCard() {
    stopListening();
    answered = false;
    var c = currentCard();

    $('#progress-fill').style.width =
      (session.i / session.ids.length * 100) + '%';
    $('#session-unit').textContent =
      c.unitNum === 0 ? 'Intro' : 'Unit ' + c.unitNum;
    $('#session-count').textContent = (session.i + 1) + ' / ' + session.ids.length;

    $('#prompt-label').textContent =
      session.mode === 'teachback' ? 'Explain out loud' : 'Question';
    $('#prompt-text').textContent = c.prompt;

    var hint = $('#parts-hint');
    if (c.parts && c.parts.length > 1) {
      hint.innerHTML = '<ol>' + c.parts.map(function (p) {
        return '<li>' + esc(p) + '</li>';
      }).join('') + '</ol>';
      hint.classList.remove('hidden');
    } else {
      hint.classList.add('hidden');
    }

    $('#transcript').textContent = '';
    $('#transcript').classList.remove('has-text');
    $('#feedback').className = 'feedback hidden';
    $('#feedback').innerHTML = '';
    setMic(false);

    if (session.mode === 'handsfree') return runHandsFree(c);

    var spoken = speakPrompt(c);
    if (settings.autolisten && PTSpeech.canListen) {
      spoken.then(function () {
        if (session && currentCard() === c && !answered) startListening();
      });
    }
  }

  function speakPrompt(c) {
    var text = c.prompt;
    if (session.mode === 'teachback') {
      text = 'Explain this in your own words. ' + text;
    }
    return PTSpeech.speak(text, { mute: !settings.tts, rate: settings.rate });
  }

  // ── listening ───────────────────────────────────────────
  var heard = '';

  function setMic(on) {
    var btn = $('#mic-btn');
    btn.classList.toggle('listening', on);
    $('#pulse').classList.toggle('on', on);
    $('#mic-label').textContent = on ? 'Listening — tap when done'
      : PTSpeech.canListen ? 'Tap to answer' : 'Speech not supported here';
    btn.classList.toggle('disabled', !PTSpeech.canListen);
  }

  /* Trailing verbal commands. Requiring them at the END lets a sentence like
   * "…and that's it" close the answer without eating words mid-thought. */
  var COMMANDS = [
    { re: /\b(that'?s it|i'?m done|done)$/i, act: 'submit' },
    { re: /\b(next|next question)$/i, act: 'submit' },
    { re: /\b(repeat|say (that )?again|repeat that)$/i, act: 'repeat' },
    { re: /\b(show (me )?the answer|i don'?t know|no idea|skip)$/i, act: 'reveal' }
  ];

  function detectCommand(text) {
    var t = text.trim().replace(/[.?!,]+$/, '');
    for (var i = 0; i < COMMANDS.length; i++) {
      if (COMMANDS[i].re.test(t)) {
        return { act: COMMANDS[i].act, rest: t.replace(COMMANDS[i].re, '').trim() };
      }
    }
    return null;
  }

  function startListening() {
    if (!PTSpeech.canListen || listener) return;
    heard = '';
    setMic(true);
    listener = PTSpeech.listen({
      onUpdate: function (text, hasFinal) {
        heard = text;
        var t = $('#transcript');
        t.textContent = text;
        t.classList.toggle('has-text', !!text);

        if (!hasFinal) return;
        var cmd = detectCommand(text);
        if (!cmd) return;
        heard = cmd.rest;
        t.textContent = cmd.rest;
        if (cmd.act === 'submit') submitAnswer();
        else if (cmd.act === 'repeat') { stopListening(); repeatPrompt(); }
        else if (cmd.act === 'reveal') { stopListening(); revealAnswer(); }
      },
      onError: function (err) {
        setMic(false);
        listener = null;
        if (err === 'not-allowed' || err === 'service-not-allowed') {
          $('#transcript').textContent =
            'Microphone blocked. Allow mic access, or type/tap through instead.';
        }
      }
    });
    if (!listener.supported) { listener = null; setMic(false); }
  }

  function stopListening() {
    if (listener) { listener.stop(); listener = null; }
    setMic(false);
  }

  // ── answering ───────────────────────────────────────────
  function submitAnswer() {
    if (answered) return;
    answered = true;
    stopListening();

    var c = currentCard();
    var text = heard.trim();

    if (isGraded(c) && session.mode !== 'teachback') {
      var res = PTGrader.grade(text, c.concepts);
      renderGraded(c, res);
      PTSrs.review(c.id, PTSrs.qualityFromScore(res.score, false));
    } else {
      renderSelfScore(c, text);
    }
  }

  function renderGraded(c, res) {
    var fb = $('#feedback');
    fb.className = 'feedback ' + res.verdict;

    var head = { got: 'You covered it.', partial: 'Partly there.',
                 miss: 'Key pieces missing.', silent: "Didn't catch anything." }[res.verdict];

    var items = c.concepts.map(function (concept, i) {
      var hit = res.hits.indexOf(i) !== -1;
      return '<li class="' + (hit ? 'hit' : 'miss') + '">' + esc(concept.label) + '</li>';
    }).join('');

    fb.innerHTML =
      '<p class="verdict">' + head + ' &nbsp;<em>' +
        Math.round(res.score * 100) + '%</em></p>' +
      '<ul class="concept-list">' + items + '</ul>' +
      (c.answer ? modelAnswerHtml(c) : '');

    if (settings.tts && res.misses.length) {
      var missed = res.misses.map(function (i) { return c.concepts[i].label; });
      PTSpeech.speak('You missed: ' + missed.join(', '),
        { rate: settings.rate });
    }
  }

  function renderSelfScore(c, text) {
    var fb = $('#feedback');
    fb.className = 'feedback';
    fb.innerHTML =
      '<p class="verdict">How did that go?</p>' +
      (c.answer ? modelAnswerHtml(c)
                : '<p class="no-answer-note">No model answer loaded for this ' +
                  'question yet — check it against your textbook, then rate ' +
                  'yourself honestly. Your rating still drives when it comes back.</p>') +
      '<div class="selfscore">' +
        '<button data-q="5">Nailed it</button>' +
        '<button data-q="3">Partly</button>' +
        '<button data-q="1">Missed it</button>' +
      '</div>';

    Array.prototype.forEach.call(fb.querySelectorAll('.selfscore button'), function (b) {
      b.addEventListener('click', function () {
        PTSrs.review(c.id, Number(b.dataset.q));
        nextCard();
      });
    });

    if (c.answer && settings.tts) {
      PTSpeech.speak(c.answer, { rate: settings.rate });
    }
  }

  function modelAnswerHtml(c) {
    return '<div class="model-answer"><h4>From the text</h4>' +
      esc(c.answer) + '</div>';
  }

  function revealAnswer() {
    if (answered) return;
    answered = true;
    stopListening();
    var c = currentCard();
    renderSelfScore(c, '');
  }

  function repeatPrompt() {
    var c = currentCard();
    speakPrompt(c).then(function () {
      if (settings.autolisten && !answered) startListening();
    });
  }

  function nextCard() {
    if (!session) return;
    session.i++;
    if (session.i >= session.ids.length) return endSession();
    presentCard();
  }

  function endSession() {
    PTSpeech.stopSpeaking();
    stopListening();
    session = null;
    renderHome();
    show('home');
  }

  // ── hands-free ──────────────────────────────────────────
  /* Eyes-off loop: ask, wait, answer aloud, take a spoken rating, advance.
   * Nothing here requires looking at or touching the screen. */
  function runHandsFree(c) {
    var mine = c;
    var alive = function () { return session && currentCard() === mine; };

    speakPrompt(c)
      .then(function () {
        if (!alive()) return;
        return listenFor(18000);
      })
      .then(function (said) {
        if (!alive()) return;
        heard = said || '';
        $('#transcript').textContent = heard;
        $('#transcript').classList.toggle('has-text', !!heard);

        if (isGraded(c)) {
          var res = PTGrader.grade(heard, c.concepts);
          renderGraded(c, res);
          PTSrs.review(c.id, PTSrs.qualityFromScore(res.score, false));
          return PTSpeech.speak('Next.', { rate: settings.rate })
            .then(function () { if (alive()) nextCard(); });
        }

        var toRead = c.answer
          ? 'Here is the answer. ' + c.answer
          : 'No model answer loaded for this one.';
        return PTSpeech.speak(toRead, { mute: !settings.tts, rate: settings.rate })
          .then(function () {
            if (!alive()) return;
            return PTSpeech.speak('Got it, or missed it?', { rate: settings.rate });
          })
          .then(function () {
            if (!alive()) return;
            return listenFor(7000);
          })
          .then(function (rating) {
            if (!alive()) return;
            var q = /miss|no|nope|didn'?t/i.test(rating || '') ? 1
                  : /got|yes|yeah|nailed/i.test(rating || '') ? 5 : 3;
            PTSrs.review(c.id, q);
            nextCard();
          });
      })
      .catch(function () { /* a dropped mic shouldn't kill the run */ });
  }

  function listenFor(ms) {
    return new Promise(function (resolve) {
      if (!PTSpeech.canListen) return setTimeout(function () { resolve(''); }, ms);
      var settled = false;
      heard = '';
      setMic(true);

      var h = PTSpeech.listen({
        onUpdate: function (text, hasFinal) {
          heard = text;
          $('#transcript').textContent = text;
          $('#transcript').classList.toggle('has-text', !!text);
          if (!hasFinal) return;
          var cmd = detectCommand(text);
          if (cmd && cmd.act === 'submit') { heard = cmd.rest; finish(); }
        },
        onError: function () { finish(); }
      });
      listener = h;

      var timer = setTimeout(finish, ms);
      function finish() {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        stopListening();
        resolve(heard);
      }
    });
  }

  // ── settings screen ─────────────────────────────────────
  function renderSettings() {
    $('#set-tts').checked = settings.tts;
    $('#set-autolisten').checked = settings.autolisten;
    $('#set-rate').value = settings.rate;
    $('#rate-val').textContent = Number(settings.rate).toFixed(1) + '×';

    var sel = $('#set-voice');
    sel.innerHTML = '';
    var voices = PTSpeech.listVoices();
    if (!voices.length) {
      sel.innerHTML = '<option>System default</option>';
    } else {
      voices.forEach(function (v) {
        var o = document.createElement('option');
        o.value = v.voiceURI;
        o.textContent = v.name;
        if (v.voiceURI === settings.voice) o.selected = true;
        sel.appendChild(o);
      });
    }

    var notes = [];
    if (!PTSpeech.canListen) {
      notes.push('This browser can’t do speech recognition. ' +
        'Chrome, Edge, or Safari will let you answer out loud; here you can ' +
        'still tap through and self-rate.');
    }
    if (!PTSpeech.canSpeak) notes.push('This browser can’t read questions aloud.');
    $('#compat-note').textContent = notes.join(' ');
  }

  // ── wiring ──────────────────────────────────────────────
  Array.prototype.forEach.call(document.querySelectorAll('.mode-card'), function (b) {
    b.addEventListener('click', function () { startSession(b.dataset.mode); });
  });

  $('#chk-all-units').addEventListener('change', function (e) {
    selectedUnits = e.target.checked ? DECK.units.map(function (u) { return u.id; }) : [];
    settings.units = selectedUnits;
    saveSettings();
    renderHome();
  });

  $('#mic-btn').addEventListener('click', function () {
    PTSpeech.prime();
    if (answered) return;
    if (listener) submitAnswer();
    else { PTSpeech.stopSpeaking(); startListening(); }
  });

  $('#btn-next').addEventListener('click', function () {
    if (!answered) submitAnswer();
    else nextCard();
  });
  $('#btn-repeat').addEventListener('click', function () {
    PTSpeech.stopSpeaking();
    stopListening();
    repeatPrompt();
  });
  $('#btn-reveal').addEventListener('click', revealAnswer);

  $('#btn-home').addEventListener('click', function () {
    if (session) endSession(); else { renderHome(); show('home'); }
  });
  $('#btn-settings').addEventListener('click', function () {
    renderSettings();
    show('settings');
  });

  $('#set-tts').addEventListener('change', function (e) {
    settings.tts = e.target.checked; saveSettings();
  });
  $('#set-autolisten').addEventListener('change', function (e) {
    settings.autolisten = e.target.checked; saveSettings();
  });
  $('#set-rate').addEventListener('input', function (e) {
    settings.rate = Number(e.target.value);
    $('#rate-val').textContent = settings.rate.toFixed(1) + '×';
    saveSettings();
  });
  $('#set-voice').addEventListener('change', function (e) {
    settings.voice = e.target.value;
    PTSpeech.setVoice(settings.voice);
    saveSettings();
    PTSpeech.speak('This is the voice that will read your questions.',
      { rate: settings.rate });
  });

  $('#btn-reset').addEventListener('click', function () {
    if (confirm('Erase all progress and start over?')) {
      PTSrs.reset();
      renderHome();
    }
  });
  $('#btn-export').addEventListener('click', function () {
    var blob = new Blob([JSON.stringify(PTSrs.raw(), null, 2)],
      { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'ces-study-progress.json';
    a.click();
  });

  document.addEventListener('keydown', function (e) {
    if (!session || e.target.matches('input, select, textarea')) return;
    if (e.code === 'Space') { e.preventDefault(); $('#mic-btn').click(); }
    if (e.code === 'Enter') { e.preventDefault(); $('#btn-next').click(); }
  });

  if (settings.voice) PTSpeech.setVoice(settings.voice);
  renderHome();
  show('home');
})();
