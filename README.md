# Say It Back

A speak-aloud study app for the **ISSA Corrective Exercise Specialist** workbook.

You answer each workbook question **out loud**. The app reads the question to you, listens,
transcribes what you said, and scores you on which key concepts you actually hit — then
schedules the question to come back based on how well you knew it.

Built for people who learn by talking. There is no flashcard flipping and no typing required.

---

## Running it

It's a static site. No build step, no dependencies, no server code.

```bash
# any static server works
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly from the filesystem mostly works, but **speech recognition
needs `https://` or `localhost`** — browsers block microphone access on `file://`. Use the
local server.

To host it: push to GitHub Pages, Netlify, or any static host. GitHub Pages gives you HTTPS,
which is all the mic needs.

**Browser support.** Speech *recognition* is Chrome, Edge, and Safari. Firefox doesn't
implement it — the app detects this and falls back to typing, and everything else still
works. Text-to-speech works everywhere.

---

## Modes

**Verbal recall** — the main mode. Question is read aloud, you speak your answer, you get a
score plus a checklist of which key points you hit and which you missed.

**Rapid drill** — short factual recall. Numbers, lists, definitions. Good for the ten minutes
before a session.

**Teach-back** — explain the concept freely with no scoring, then compare against the model
answer. Use this when you want to practise *explaining* rather than *recalling*.

---

## Content

173 workbook questions and 60 quick facts, covering the Introduction and Units 1–13:

| | |
|---|---|
| Intro | What Is Corrective Exercise? |
| 1–4 | Skeletal System · Muscle & Fascia · Nervous System · Joint Actions |
| 5–7 | Movement · Preparing for the Client · Create a Just Right Challenge |
| 8–10 | Single-Joint · Upper Body · Lower Body Movement Analysis |
| 11–13 | Restore Alignment · Restore Mobility · Soft Tissue Assessments |

### About the model answers — read this

The **questions** come from the ISSA workbook. The **answers do not.** They were written
from general corrective-exercise, anatomy, and neuroscience knowledge to match each workbook
prompt. They are accurate as science, but they cannot match the course text's specific
numbers and phrasing.

41 questions are flagged **"Confirm wording in your textbook"** — these involve a figure or a
definition the book states specifically (the percentage of water in a ligament, the maximum
trunk shift during an overhead press, the five red flags, the four stages of an overuse
injury). Check those against the book.

Every question has a **"Your answer from the textbook"** box. Whatever you save there is
stored on your device and shown every time that question comes up again. Where the book
words something differently, the book wins — put its version in the box.

---

## How scoring works

Each question defines a set of key concepts, each with a list of accepted phrasings. Your
spoken answer is normalised — lowercased, number words converted to digits, lightly stemmed
so *stabilise / stability / stabilizing* all agree — and then checked against each concept.
Word order is ignored, so "the spine's thoracic region" counts for "thoracic spine."

There's also a correction layer for the words speech-to-text reliably mangles. *Sagittal*,
*glenohumeral*, *scapulothoracic*, *Henneman*, *valgus*, and about thirty others get repaired
before matching, because otherwise you'd lose points to the transcriber rather than to your
recall.

**What this means in practice.** Scoring rewards saying the actual terminology, which is
largely what the exam tests. It cannot judge whether your reasoning was sound, whether your
example was appropriate, or whether you said something correct that simply wasn't on the
list. That's why your own **Again / Hard / Good / Easy** rating — not the percentage — is what
drives the review schedule. The score is information; the rating is the decision.

Strictness is adjustable in Settings if the matching feels too tight or too loose.

---

## Spaced repetition

An SM-2 variant, tuned for exam prep rather than lifetime retention: intervals are capped at
45 days so nothing vanishes for months. "Again" puts the question back a few slots later in
the same session.

Progress lives in `localStorage` — this browser, this device, nothing uploaded. **Export it
from the Progress tab** if you switch devices or clear your browsing data.

---

## Keyboard

| Key | Action |
|---|---|
| `Space` | Start / stop the mic |
| `Enter` | Score the answer |
| `1` – `4` | Again / Hard / Good / Easy |
| `R` | Re-read the question aloud |

---

## Layout

```
index.html              markup for all views
assets/styles.css       styling, light + dark
js/speech.js            Web Speech API wrappers — TTS, STT, input meter
js/grader.js            normalisation, homophone repair, concept matching
js/store.js             localStorage, SM-2 scheduling, stats
js/app.js               controller — routing, session flow, rendering
js/questions-a..e.js    the question bank, split by unit
js/quickfacts.js        rapid-drill items
```

Adding a question means appending an object to any `questions-*.js` file:

```js
{
  id: 'u4-14', unit: 4, page: 21,
  q: 'The prompt, as the workbook words it.',
  answer: 'The model answer, spoken aloud on request.',
  verify: true,          // optional — shows the "confirm in textbook" chip
  short: true,           // optional — include in Rapid drill
  concepts: [
    { label: 'Shown in the results checklist', any: ['accepted', 'phrasings', 'here'] },
    { label: 'Every phrase must match', all: ['both', 'required'] }
  ]
}
```

---

Not affiliated with or endorsed by ISSA. The workbook prompts belong to the International
Sports Sciences Association; this is a personal study tool built around them.
