# Say It

A study app for personal trainer certification that you work through **out loud**.
Paste your workbook material in, then drill it by speaking — the app asks,
listens to your answer, and tells you which key points you missed.

No account, no server, no build step. Everything is stored in your browser.

## Getting started

Open the site, press **Add content**, and paste a chunk of your workbook — a
chapter, a section, a bulleted list, or your own notes. The app turns it into
cards and shows them to you for review before anything is saved. Fix or drop
whatever came out wrong, then hit save.

There's a **Load a sample deck** button on the empty screen if you want to see
how it works before pasting your own material.

### What it understands when you paste

It tries these layouts in order and tells you which one it used:

| You paste | You get |
| --- | --- |
| `Q: …` / `A: …` pairs | Question cards |
| `Term: definition` on one line | Definition cards |
| A heading followed by bullets | "Name the 5 …" recall cards |
| A heading followed by a paragraph | Concept cards for teach-back |
| Plain prose with nothing else to go on | Fill-in-the-blank cards |

Nothing is ever silently dropped — if it can't find structure, the whole passage
becomes one concept card.

## The four ways to study

| Mode | What happens |
| --- | --- |
| **Quiz me** | It asks, you answer out loud, it scores which key points you hit and reads back what you left out. |
| **Teach it back** | You explain a concept freely, as if to a client. It checks coverage against the source and flags talking-in-circles. |
| **Say it back** | Word-for-word recitation for rote material. Checks accuracy *and* order. |
| **Hands-free cards** | Eyes off the screen entirely. It reads the front, you answer, then say "got it" or "again" to grade yourself. |

Voice commands in hands-free mode: **got it**, **again**, **easy**, **repeat**,
**show**, **skip**, **stop**.

## How the grading works

There is no AI model behind this and nothing is sent anywhere. Grading is
key-point coverage: your answer is broken into the terms that make it
identifiable, and the app checks how many survived into what you said. It is
deliberately forgiving in specific ways:

- **Synonyms count.** "Prime mover" and "agonist" are the same answer. So are
  "tight" and "overactive", "shortening" and "concentric".
- **Speech recognition slips are absorbed.** Longer words get more tolerance,
  because that's where the recognizer actually makes mistakes.
- **Numbers match either way.** "Five reps" and "5 reps" are the same.
- **Partial credit is real.** Half a point covered scores half a point.

What it can't do is judge an explanation that's correct in words it has never
seen. If it marks you down unfairly, edit the card's answer to include the
phrasing you'd accept — the key points come straight from that text.

Cards you get wrong come back sooner, on an SM-2 spaced-repetition schedule.

## Browser support

The microphone is the constraint, not the app.

| Browser | Speaks prompts | Hears answers |
| --- | --- | --- |
| Chrome / Edge (desktop) | yes | yes |
| Chrome (Android) | yes | yes |
| Safari (macOS) | yes | usually |
| **Safari (iPhone/iPad)** | yes | **no** |

On iPhone, prompts are read aloud and you type your answers. For the full
spoken experience, use Chrome on a laptop or an Android phone.

There's a **Type instead** link on every study screen, and if the app goes nine
seconds without hearing anything it offers the keyboard on its own — a dead mic
never leaves you stuck.

**The microphone only works over HTTPS or on localhost.** Opening the files
directly from disk won't work.

## Your data

Everything lives in this browser's local storage and nothing is uploaded.
That also means clearing your browser data wipes it — use **Settings → Export
backup** now and then, and **Import** to restore or to move to another device.
Individual decks can be exported from the deck's `⋯` menu.

## Running it

```bash
npm start          # serves at http://localhost:8080
```

Any static file server works; there's nothing to build.

To publish it so you can use it on your phone, push to `main` and enable
GitHub Pages (Settings → Pages → Source: GitHub Actions). The included workflow
runs the tests and deploys.

## Tests

```bash
npm test           # parser, grading, and scheduling logic
npm run test:e2e   # drives the real app in headless Chromium
```

## Layout

```
index.html          screen templates
styles.css
js/
  app.js            routing and screens
  session.js        the study loop shared by all four modes
  speech.js         Web Speech API wrapper (listening and speaking)
  grade.js          key-point scoring
  parser.js         pasted text -> cards
  text.js           normalization, synonyms, fuzzy matching
  srs.js            spaced repetition
  store.js          localStorage persistence
  ui.js             DOM helpers
  modes/            quiz, teachback, recite, flashcards
data/
  starter-cpt.js    the sample deck
```

## A caveat on the sample deck

The starter cards cover general CPT material common to NASM, ACE, and ISSA, but
they were not taken from your course. Check anything you rely on against your
own workbook, and delete the sample deck once your real chapters are in.
