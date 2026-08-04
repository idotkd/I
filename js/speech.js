/* Text-to-speech and speech-to-text wrappers around the Web Speech API.
   Recognition is Chrome/Edge/Safari only; everything degrades to typing. */
(function (global) {
  'use strict';

  const synth = global.speechSynthesis || null;
  const SR = global.SpeechRecognition || global.webkitSpeechRecognition || null;

  let voices = [];
  let recog = null;
  let listening = false;
  let stopRequested = false;

  function loadVoices() {
    if (!synth) return [];
    voices = synth.getVoices() || [];
    return voices;
  }
  if (synth) {
    loadVoices();
    synth.addEventListener('voiceschanged', loadVoices);
  }

  function englishVoices() {
    return (voices.length ? voices : loadVoices()).filter((v) => /^en/i.test(v.lang));
  }

  function pickVoice(uri) {
    const list = voices.length ? voices : loadVoices();
    if (uri) {
      const found = list.find((v) => v.voiceURI === uri);
      if (found) return found;
    }
    const en = englishVoices();
    // Prefer a natural-sounding local voice when the platform offers one.
    const preferred = ['Samantha', 'Ava', 'Serena', 'Google US English', 'Microsoft Aria', 'Microsoft Jenny', 'Karen'];
    for (const name of preferred) {
      const hit = en.find((v) => v.name.includes(name));
      if (hit) return hit;
    }
    return en[0] || list[0] || null;
  }

  function cancelSpeech() {
    if (synth) { try { synth.cancel(); } catch (e) { /* already idle */ } }
  }

  /* Speaks `text`, resolving when finished (or immediately if TTS is unavailable). */
  function speak(text, opts) {
    const o = opts || {};
    return new Promise((resolve) => {
      if (!synth || !text) return resolve(false);
      cancelSpeech();
      const u = new SpeechSynthesisUtterance(String(text));
      const v = pickVoice(o.voiceURI);
      if (v) { u.voice = v; u.lang = v.lang; }
      u.rate = o.rate || 1;
      u.pitch = 1;
      let done = false;
      const finish = () => { if (!done) { done = true; resolve(true); } };
      u.onend = finish;
      u.onerror = finish;
      // Chrome silently drops long utterances; this is the escape hatch.
      const guess = Math.min(60000, 2500 + String(text).length * 70 / (u.rate || 1));
      setTimeout(finish, guess);
      try { synth.speak(u); } catch (e) { finish(); }
    });
  }

  const recognitionSupported = !!SR;
  const speechSupported = !!synth;

  /* start({ onPartial, onFinal, onEnd, onError }) */
  function start(handlers) {
    const h = handlers || {};
    if (!SR) { h.onError && h.onError('unsupported'); return false; }
    if (listening) return true;

    stopRequested = false;
    recog = new SR();
    recog.lang = 'en-US';
    recog.continuous = true;
    recog.interimResults = true;
    recog.maxAlternatives = 1;

    let finalText = '';

    recog.onresult = (ev) => {
      let interim = '';
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        const res = ev.results[i];
        if (res.isFinal) finalText += res[0].transcript + ' ';
        else interim += res[0].transcript;
      }
      h.onPartial && h.onPartial((finalText + interim).replace(/\s+/g, ' ').trim());
    };

    recog.onerror = (ev) => {
      if (ev.error === 'no-speech' || ev.error === 'aborted') return;
      h.onError && h.onError(ev.error);
    };

    recog.onend = () => {
      // Chrome ends the stream on its own after a pause; restart unless we asked it to stop.
      if (!stopRequested) {
        try { recog.start(); return; } catch (e) { /* fall through to a real stop */ }
      }
      listening = false;
      h.onFinal && h.onFinal(finalText.replace(/\s+/g, ' ').trim());
      h.onEnd && h.onEnd();
    };

    try {
      recog.start();
      listening = true;
      return true;
    } catch (e) {
      listening = false;
      h.onError && h.onError('start-failed');
      return false;
    }
  }

  function stop() {
    stopRequested = true;
    if (recog && listening) {
      try { recog.stop(); } catch (e) { listening = false; }
    }
  }

  function isListening() { return listening; }

  /* Optional input-level meter so you can see the mic is actually hearing you. */
  let audioCtx = null, meterStream = null, rafId = null;
  async function startMeter(onLevel) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return false;
    try {
      meterStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioCtx = new (global.AudioContext || global.webkitAudioContext)();
      const src = audioCtx.createMediaStreamSource(meterStream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 512;
      src.connect(analyser);
      const buf = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        analyser.getByteTimeDomainData(buf);
        let peak = 0;
        for (let i = 0; i < buf.length; i++) peak = Math.max(peak, Math.abs(buf[i] - 128));
        onLevel(Math.min(100, Math.round((peak / 90) * 100)));
        rafId = requestAnimationFrame(tick);
      };
      tick();
      return true;
    } catch (e) {
      return false;
    }
  }
  function stopMeter() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    if (meterStream) { meterStream.getTracks().forEach((t) => t.stop()); meterStream = null; }
    if (audioCtx) { audioCtx.close().catch(() => {}); audioCtx = null; }
  }

  global.Speech = {
    speak, cancelSpeech, start, stop, isListening,
    englishVoices, loadVoices, pickVoice,
    startMeter, stopMeter,
    recognitionSupported, speechSupported
  };
})(window);
