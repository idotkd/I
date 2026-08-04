# PT Verbal Recall

A speak-aloud study trainer for physical therapy coursework. The app reads a
prompt, you answer **out loud**, and it scores what you actually said against
the key concepts — then schedules the card to come back based on how well you
did.

It is built for people who learn by talking. Recognising an answer on a
flashcard is not the same skill as producing it in a practical exam, and this
drills the second one.

---

## Running it

No build step, no install, no dependencies.

**Locally** — double-click `index.html`, or serve the folder:

```bash
npx http-server -p 8000
# then open http://localhost:8000
```

**Hosted** — push to GitHub and turn on Pages (Settings → Pages → deploy from
branch). The whole app is static files.

> Serving over `http://` or `https://` is worth it: some browsers only grant
> microphone access on a served origin, not on `file://`.

### Browser support

| Feature | Chrome | Edge | Safari | Firefox |
|---|---|---|---|---|
| Voice **input** (speech → text) | ✅ | ✅ | ✅ | ❌ |
| Voice **output** (reads prompts) | ✅ | ✅ | ✅ | ✅ |

Firefox has no `SpeechRecognition`. The app detects this, says so, and falls
back to typing — everything else still works. **For the speak-it-out-loud
workflow, use Chrome, Edge, or Safari.**

On first use the browser will ask for microphone permission. If you block it by
accident, re-allow it in the site settings and reload.

---

## How to use it

1. **Pick your topics.** Each deck shows how many cards are due.
2. **Pick a drill mode:**
   - **Verbal recall** — it asks, you answer aloud. The default.
   - **Teach it back** — broad prompts. Talk for 30–60 seconds and get a
     coverage report on what you left out. Best preparation for vivas and
     practicals.
   - **Spoken quiz** — multiple choice read aloud. Say the letter *or* the
     answer itself.
   - **Rapid fire** — short factual recall for numbers, grades, and ranges.
3. **Set the session up.** Length, order, voice, and speaking pace.
   **Hands-free** is on by default: it reads the prompt, listens, detects when
   you stop talking, scores you, reads the answer back, and moves on. You never
   touch the screen.
4. **Answer.** Tap the mic or press <kbd>Space</kbd>. Press <kbd>Enter</kbd> to
   submit or advance. "Type instead" is always there.

### Scoring

Each card carries the concepts a good answer contains. You get credit for the
ones you said, and the chips show plainly which you hit and which you missed.

- Concepts marked as **core** count double. Miss one and you cannot score above
  75%, however much else you said.
- Some cards also check **order** ("right concepts, wrong order" — capsular
  patterns, healing phases) and **attribution** (saying subscapularis
  externally rotates gets flagged, not credited).
- Speech-to-text mangles clinical vocabulary constantly, so matching is
  deliberately forgiving about near-misses — but never between opposites.
  `abduction` will never be accepted for `adduction`, and `infraspinatus` will
  never be accepted for `supraspinatus`.
- **Strict scoring** (in settings) turns the fuzzy matching off entirely.

Scoring is keyword-based, so it will sometimes be wrong. Every card has
**Missed it / Shaky / Nailed it** buttons that override it, and the override is
what gets recorded.

### Spaced repetition

Progress uses an SM-2 scheduler. Score well and the card comes back in
increasing intervals; score badly and it resets. "Smart" card order puts due
cards first.

Progress is stored in your browser's `localStorage`. It survives refreshes and
works offline, but **it does not follow you to another device or another
browser**, and clearing site data will wipe it.

---

## Adding your own content

This is the part that matters — the seven decks here are a starting set, not
your syllabus. See **[CONTENT_GUIDE.md](CONTENT_GUIDE.md)** for the full format.

The short version: copy `content/msk-exam.js`, edit the cards, and add one
`<script>` tag to `index.html`. Cards are plain data.

---

## What's included

| Deck | Cards | Covers |
|---|---:|---|
| MSK Examination | 18 | MMT grades, ROM norms, end-feels, capsular patterns, arthrokinematics |
| Neuro Screen | 15 | Myotomes, dermatomes, reflexes, UMN vs LMN, cauda equina |
| Special Tests | 20 | Shoulder, knee, hip, spine, ankle, wrist |
| Gait & Biomechanics | 16 | Gait cycle, spatiotemporal norms, deviations |
| Cardiopulmonary | 16 | Vitals, RPE, Karvonen, exercise termination criteria |
| Muscle Anatomy | 15 | Origin, insertion, action, innervation |
| Modalities & Exercise Rx | 16 | Tissue healing, modality parameters, training principles |

**116 cards.** Written to standard PT curriculum sources, but *check them
against your own course materials before you rely on them* — conventions differ
between programmes and textbooks, and your examiners mark to yours.

---

## Project layout

```
index.html              markup + script tags
assets/styles.css       all styling (light + dark)
src/content.js          deck registry
src/scoring.js          spoken-answer grading
src/speech.js           Web Speech API wrapper
src/srs.js              spaced repetition + persistence
src/app.js              application controller
content/*.js            the decks themselves
```
