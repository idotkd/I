# Say It Back

A verbal recall study app for PT school. It speaks a question, you answer out
loud, and it tells you which key points you actually said and which you missed.

Built around speaking because that's how the material sticks — reading a flashcard
and thinking *"yeah, I know that"* is not the same as producing the answer.

## Run it

No build step, no dependencies, no server required.

**Open `index.html` in your browser.** That's it.

To use it on your phone, or to get the most reliable microphone behaviour, serve
it over http instead:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Progress is stored in your browser's local storage, so it persists between
sessions but stays on that device.

### Browser support

Speech recognition needs **Chrome, Edge, or Safari**. Firefox can't do
speech-to-text, but everything else still works and you can type answers.
Text-to-speech (the app reading to you) works everywhere.

The first time you hit the mic, the browser will ask for microphone permission.

## The four modes

| Mode | What it does |
|---|---|
| **Drill** | Question aloud → you answer aloud → scored point by point. The main mode. |
| **Teach-back** | Picks the meatier items and gives you 90 seconds to explain a whole concept. Closest thing to being asked "so walk me through it" on a practical. |
| **Hands-free** | Runs itself, no tapping. For walking, driving, dishes. |
| **Listen** | Passive. Reads questions and answers to you. For when you're too tired to produce anything. |

### Voice commands

In any listening mode, instead of answering you can say: **repeat**, **hint**,
**skip**, **show answer**, or **stop**.

### Keyboard

`Space` to start answering, `Enter` for next.

## Adding your workbook content

This is the part that matters. The app ships with ~66 general PT foundation
questions so it works out of the box, but it becomes genuinely useful when it
holds *your* course material.

Everything lives in **`data/content.js`**. Open it in any text editor.

Each question is one object:

```js
{
  id:     'kin-042',                      // any unique string
  deck:   'kinesiology',                  // must match a deck id in DECKS
  prompt: 'What are the actions of the biceps brachii?',
  answer: 'Elbow flexion, forearm supination, and weak shoulder flexion.',
  points: [
    ['elbow flexion', 'flexes the elbow'],   // one key point + its synonyms
    ['supination', 'supinate'],              // another key point
    ['shoulder flexion'],                    // another
  ],
  hint: 'It crosses three joints.',        // optional
}
```

**`points` is the important bit.** Each inner array is one concept you need to
say out loud. The app checks your spoken answer against each group and shows
you exactly which ones you hit and which you missed.

List every phrasing you might plausibly use. Speech-to-text mangles clinical
vocabulary, and being wrongly told you missed something you actually said is
far more discouraging than the reverse. The scoring is deliberately generous,
and the **Got it / Partial / Missed** buttons always override it — your own
judgement is the real grade.

### Adding a new deck

Add an entry to `DECKS` at the top of the same file:

```js
{ id: 'pathology', name: 'Pathology', blurb: 'Conditions and presentations' },
```

Then use `deck: 'pathology'` on your questions.

## How the scheduling works

Cards you get wrong come back within the same session. Cards you get right come
back after 1 day, then 6 days, then at growing intervals (SM-2 spaced
repetition). **Due & new only** restricts a session to what's actually
scheduled; **Drill my weak spots** pulls the items you keep lapsing on.

## A note on the seed content

The ~66 built-in questions are standard entry-level PT foundations —
goniometric norms, MMT grades, dermatomes and myotomes, special tests, gait
phases, healing timelines. They are **not** from any specific course.

Norms and grading conventions genuinely differ between textbooks (AAOS vs.
Kendall vs. Daniels & Worthingham, among others). Where the built-in content
disagrees with your workbook or your instructor, **your course is right** —
edit `data/content.js` to match it. That's what it's there for.

## Files

```
index.html          markup for all four screens
css/styles.css      styling, light + dark
data/content.js     ← all questions live here
js/speech.js        text-to-speech and speech recognition
js/scoring.js       grades a spoken answer against key points
js/srs.js           spaced repetition + progress, via localStorage
js/app.js           session flow and wiring
```
