# Say It Out Loud

A verbal study app for the **ISSA Corrective Exercise Specialist** workbook.

It reads a question aloud, listens while you answer out loud, then scores what
you actually said against the key points you were supposed to hit — and tells
you which ones you left out. Built for people who learn by talking rather than
by re-reading.

No build step, no dependencies, no backend. Open `index.html` and it runs.

---

## Using it

**Locally** — open `index.html` in Chrome, Edge or Safari.

Speech recognition needs to reach the browser vendor's service, so if you open
the file directly and the mic misbehaves, serve it over `http://localhost`
instead:

```
python3 -m http.server 8000
# then visit http://localhost:8000
```

**Hosted** — push to GitHub and turn on Pages (Settings → Pages → deploy from
branch, root folder). It's a static site, so that's all it needs. Hosting it
over HTTPS is worth doing: some browsers only grant microphone access on a
secure origin.

---

## The three modes

**Recite** — the main one. The question appears and is read aloud, you tap the
mic and answer out loud, and the app scores the transcript. You get a
percentage, a tick or cross beside every key point, the model answer, and four
buttons to say how it felt. Those four buttons drive the spaced repetition.

**Hands-free** — no tapping at all. It reads a question, listens, scores you,
speaks the feedback, and moves on by itself. If you score under 50% it reads
you the model answer before continuing. For walking, driving, or washing up.
Say **"repeat"**, **"skip"**, **"answer"** or **"stop"** at any point and it
will do that instead of grading you.

**Browse** — every question and answer, searchable, with a button to read any
answer aloud. For when you want to read rather than be tested.

---

## How the scoring works

Each question carries a list of **key points** — the things a complete answer
has to contain. A key point holds one or more groups of alternatives:

```js
k('Cervical — 7 vertebrae', 'cervical', '7|seven')
```

A group is satisfied if *any* of its alternatives shows up in what you said.
The point is earned only if *every* group is satisfied — so this one needs both
the word "cervical" and the number, in either digit or word form, but doesn't
care how you phrase the rest of the sentence.

Some points are marked as **bonus**. They lift your score when you hit them and
are never held against you when you don't, so extra detail is rewarded without
making a solid answer look like a failure.

Before matching, the transcript is normalised: spoken numbers get digit
equivalents, British and American spellings are unified, and the anatomy terms
speech-to-text reliably mangles are repaired (`scapula thoracic` →
`scapulothoracic`, and similar). Plurals and common verb endings match by
default; **Strict scoring** in settings turns that off if you want to be
harder on yourself.

Run the test suite with `node test/scoring.test.js`. It checks the matcher
behaves — including that every model answer in the curriculum scores at least
60% against its own key points, which is what stops a key point being written
in a way nothing could ever match.

---

## Spaced repetition

Every answer updates a Leitner box for that question, and the box sets the next
review date: **1, 2, 4, 8, 16, 32 days**. "Again" drops it to box 0, "Shaky"
moves it back one, "Good" moves it forward one, "Nailed it" moves it forward
two. In hands-free mode the rating is inferred from the score.

Set **Which questions → Due for review** on the home screen and it will only
serve you what's actually due.

Progress is stored in your browser's localStorage and never leaves the machine.
That also means it's per-browser and per-device — there's an **Export /
Import** pair in settings for moving it or backing it up.

---

## About the content

The **questions** are transcribed from the *Corrective Exercise Workbook and
Study Guide* (Edition 1), the study companion for the ISSA Corrective Exercise
Specialist Program by Chad Waterbury, DPT. 173 questions covering the
Introduction and Units 1–13. This is personal study material for an enrolled
student — don't redistribute it.

The **answers are not from ISSA.** The workbook is a fill-in-the-blank guide; it
contains no answers. They live in the main course text, and they were written
here to accompany the questions.

That matters for how much you should trust them, and it varies by unit:

- **Introduction and Units 1–4** — checked against the course textbook.
  Several drafts were wrong and were corrected against it: ligaments are 70%
  water; permanent motor program change takes *months*, not weeks; bony
  protrusions exist to strengthen the bone and increase attachment surface
  area, not to improve leverage; there are *five* ascending tracts; and the
  nervous system's six functions follow the textbook's own list. Treat these
  as reliable.

- **Units 5–13** — written from standard motor-control, kinesiology and
  corrective-exercise references, because the textbook text available while
  building this stopped partway through Unit 4. The reasoning is sound and the
  material is standard, but anything hinging on a number Waterbury chose, a
  list of a particular length, or a term coined for the course is flagged.
  Questions carrying a flag show an amber **⚠ verify** note under the model
  answer, in both Recite and Browse.

Roughly 117 of the 173 questions carry that note. The ones to check first are
the ones where a specific value *is* the answer: the five red flags, the PIM
scale, the maximum trunk shift during an overhead press, whether the quadruped
rock back test sets the narrowest or widest stance, the normal dorsiflexion
range, whether speed or load is progressed first, and the four stages of an
overuse injury.

**To fix one:** open the relevant file in `js/data/`, correct the `answer`
string and the key point, and delete the `{ verify: ... }` object at the end of
the question. That's the whole edit — there's no build step, so a browser
refresh picks it up.

---

## Layout

```
index.html
css/styles.css
js/
  data/
    00-core.js        helpers, unit list
    01-intro-u4.js    Introduction + Units 1-4   (checked against the text)
    02-u5-u8.js       Units 5-8
    03-u9-u10.js      Units 9-10
    04-u11-u13.js     Units 11-13
  scoring.js          transcript to key point matching
  store.js            progress, spaced repetition, settings
  speech.js           Web Speech API wrappers
  app.js              views and session flow
test/
  scoring.test.js
```

## Browser support

Speech recognition is a Chrome, Edge and Safari feature (`SpeechRecognition` /
`webkitSpeechRecognition`); Firefox doesn't implement it. The app detects this
and falls back to a text box, so everything still works — you just type your
answer instead of speaking it, and the scoring is identical.

Recognition sends audio to the browser vendor's service to be transcribed. If
that's not something you want, use the typed fallback.

## Keyboard

`Space` start/stop the mic · `R` repeat the question · `A` show the answer ·
`N` next question
