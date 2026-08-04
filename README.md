# CES Study — study the workbook out loud

A voice-first study app for the **ISSA Corrective Exercise Specialist** course.
It reads a workbook question aloud, you answer by speaking, and it checks which
key points you actually covered — then schedules the ones you missed to come
back sooner.

All 172 questions from the ISSA *Corrective Exercise Workbook and Study Guide*
(Intro + Units 1–13) are loaded.

## Three ways to study

| Mode | What happens |
| --- | --- |
| **Answer aloud** | It asks, you speak, it scores the concepts you hit and names the ones you missed. |
| **Teach it back** | Explain the whole idea in your own words, then rate yourself against the model answer. |
| **Hands-free drill** | Eyes off, no tapping. Ask → listen → read the answer → spoken "got it / missed it" → next. For walking or driving. |

Everything is stored on your device (`localStorage`). No account, no server,
nothing uploaded.

## ⚠️ The microphone needs HTTPS or localhost

Browsers only grant microphone access on a **secure origin**. Opening the HTML
file directly (`file://`) will let it *read* questions aloud but the mic will be
blocked. Use one of these instead:

```bash
# local: serve the folder, then open http://localhost:8000
python3 -m http.server 8000
```

Or turn on **GitHub Pages** for this repo (Settings → Pages → deploy from
branch) and open the resulting `https://…` URL on your phone.

Speech recognition works in Chrome, Edge, and Safari. Firefox can read
questions aloud but can't listen — the app detects this and falls back to
tap-through with self-rating.

## Layout

```
index.html          shell + screens
css/app.css         styles (light/dark, phone-first)
js/speech.js        SpeechSynthesis + SpeechRecognition wrappers
js/grader.js        scores a spoken answer against key concepts
js/srs.js           SM-2 spaced repetition, localStorage
js/app.js           screens, session loop, voice commands
content/deck.js     all 172 questions (generated — don't hand-edit)
content/answers.js  model answers + gradable concepts (hand-written)
dist/ces-study.html single-file build
```

## Voice commands

Say these at the *end* of an answer and they won't eat your words:

- "…that's it" / "I'm done" / "next" — submit
- "repeat" / "say that again" — re-ask
- "show me the answer" / "I don't know" — reveal

Keyboard: **space** = mic on/off, **enter** = submit / next.

## Content status

The workbook is questions-only — the answers live in the course textbook. So a
question is auto-graded only once its answer has been mined from the text.

| | |
| --- | --- |
| Questions loaded | **172** (Intro + Units 1–13) |
| Auto-graded | **17** (Intro + Unit 1) |
| Teach-back / self-rated | 155 (Units 2–13) |

Units without answers still work — they run as teach-back and feed the same
scheduler. They just can't tell you *which* points you missed.

**Why not all of them:** the textbook PDF is 10.6 MB and the text extractor
stops partway into Unit 4 (around printed page 73 of ~255), so material for
Units 5–13 wasn't available.

### Splitting the textbook

`tools/split-pdf.py` cuts a large PDF into upload-sized parts **without
destroying the text layer** — which is what "Print → Save as PDF" usually does,
leaving a file that looks fine but reads as blank.

```bash
pip install pypdf
python3 tools/split-pdf.py "Corrective Exercise Full Textbook 2.pdf"
```

Parts are sized by megabytes rather than page count, because the photo-heavy
later units are several times denser than the early prose ones. Default target
is 8 MB per part. Upload the resulting files and the remaining units can be
filled in.

### Adding answers

Add an entry to `content/answers.js` keyed by question id (see
`content/deck.js` for ids). It becomes auto-graded immediately:

```js
'unit-2-q1': {
  answer: 'The model answer, in full sentences — this gets read aloud.',
  concepts: [
    { label: 'shown as a ✓/✗ line in feedback',
      any: ['the phrase', 'a synonym', 'another way to say it'] },
    { label: 'nice to mention but not required',
      any: ['bonus point'], optional: true }
  ]
}
```

`any` holds the ways a point can legitimately be *said out loud*. Be generous —
a missing synonym reads as a wrong answer, which is the failure mode that
actually stings. Grading is fuzzy (it forgives "supra spinatus" for
"supraspinatus") and number words are normalized ("one thirty five" → 135).

## Commands

```bash
node tools/test-grader.mjs                       # grader tests
node tools/parse-workbook.mjs content/workbook-source.txt > content/questions.json
node tools/build-single.mjs > dist/ces-study.html # rebuild single-file version
```

Workbook content © International Sports Sciences Association, reproduced here
for personal study.
