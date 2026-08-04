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
Specialist Program by Chad Waterbury, DPT — 173 questions covering the
Introduction and Units 1–13.

On top of that there's **Unit 14: Key Terms** — 264 definition-recall drills
built from the glossary terms defined throughout the course textbook. Those are
generated from the text rather than hand-written: the key points are the most
distinctive words in each definition, ranked by how rare they are across the
glossary. Blunter than the hand-written units, but very good for fast recall,
and they bring the library to **437 questions**.

This is personal study material for an enrolled student — don't redistribute it.

The **answers are not from ISSA.** The workbook is a fill-in-the-blank guide; it
contains no answers. They live in the main course text, and they were written
here to accompany the questions.

That matters for how much you should trust them, and it varies by question.

The full course textbook was used to check them. Every question below has been
corrected against it, and several of the first drafts were plainly wrong:

- **The five red flags** are screened with six questions, and they are not the
  generic clinical set — they include pain felt *inside the joint*, and weight
  *gain* as well as loss.
- **Load is progressed before speed**, not the other way round. Speed stays
  slow until the loading goal for that phase is reached.
- **Feedback goes at the end of the set**, not early. You deliberately let a
  few faulty reps happen first so the client feels how they naturally move.
- **A movement analysis asks**: what do you expect to see, what do you actually
  see, and what could be causing the difference.
- **The Just Right Challenge** is motivation, feedback and capacity.
- **A functional exercise** mimics a pattern the client's life or sport needs,
  allows unrestricted joint motion, and requires two or more joints at once.
- **Trunk shift** during an overhead press should not exceed about 5° in
  either plane, measured against a stated reference line.
- Plus: the PIM is an 11-point 0–10 scale; LEFS and UEFI run 0–80 across 20
  movements with a 9-point minimal detectable change; normal dorsiflexion is
  20°; the quadruped rock back test finds the *narrowest* usable stance; and
  ligaments are 70% water, permanent motor program change takes months, bony
  protrusions strengthen bone and increase attachment area, and there are five
  ascending tracts.

**105 questions still carry an amber ⚠ note.** Ninety-three of those say the
answer wasn't individually cross-checked — the reasoning is standard and the
material is mainstream, but if a specific number or list matters to you, spot-
check it against the unit. The other twelve name a particular thing to confirm.

One is worth flagging on its own: the workbook asks for **the four stages of an
overuse injury**, and that model could not be found anywhere in the textbook's
text. It may live in a figure or table that didn't extract. The answer given is
the standard clinical progression — check your lectures before relying on it.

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
    01-intro-u4.js    Introduction + Units 1-4
    02-u5-u8.js       Units 5-8
    03-u9-u10.js      Units 9-10
    04-u11-u13.js     Units 11-13
    05-key-terms.js   Unit 14, key term definitions (generated)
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
