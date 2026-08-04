# ReciteRx

A study app for PT students that you use **by talking**. It asks a question out
loud, listens to your answer, and scores what you actually said against the key
points — then tells you which ones you missed.

Built for active recall rather than recognition. Reading a flashcard and
thinking "yeah, I knew that" is the weakest form of study; saying the whole
answer out loud and finding out you only got 3 of 5 points is one of the
strongest.

## Running it

No build step, no dependencies, no server required.

```
open index.html
```

That works, but **speech recognition needs a secure context**, so for the full
verbal experience serve it locally:

```
python3 -m http.server 8000
# then visit http://localhost:8000
```

Or push to GitHub Pages (Settings → Pages → deploy from branch) and use it from
your phone, which is where hands-free mode earns its keep.

## Modes

| Mode | What it does |
|---|---|
| **Recite** | The core loop. Question is read aloud, you say the full answer, it's scored against the key points and shows you the misses. |
| **Teach-back** | Longer listening window. Explain the concept as if teaching it — rambling is fine, coverage is what's measured. |
| **Quiz** | Multiple choice generated from the deck. Say the letter or tap. Quick recognition pass when you don't want to talk much. |
| **Cram** | Ignores scheduling, runs the deck weakest-card-first. |

**Hands-free session** chains everything together — speaks, listens, grades,
says what you missed, advances on its own. Usable while walking, driving, or
doing dishes. While it's listening you can say *repeat*, *skip*, *show answer*,
*next*, or *stop*.

Keyboard: `Space` toggles the mic, `Enter` advances.

## Scheduling

Cards are scheduled with an SM-2 style algorithm, driven by your recall score
rather than a self-reported "easy/hard" button. Say 95% of the answer and the
card goes out weeks; mumble through half and it comes back tomorrow. Progress
lives in `localStorage` — export it from the Progress tab to back it up or move
browsers.

## Adding your own material

Settings → *Adding your own material*. Paste blocks like this:

```
Q: Normal end-feel for elbow extension?
A: Hard or bony; the olecranon contacts the olecranon fossa
K: hard|bony; olecranon

Q: What does a grade 3 MMT mean?
A: Full ROM against gravity with no manual resistance
K: full range|full rom; against gravity; no resistance
```

- Blocks are separated by a blank line.
- `K:` is the list of **scored key points**, separated by `;`. If you omit it,
  the `A:` line is split on `;` instead.
- Inside a key point, `|` marks equivalents — `hard|bony` means saying either
  one counts. Use this generously; it's what stops the app marking you wrong
  for saying "lateral rotation" instead of "external rotation".

## Built-in decks

189 cards across 9 decks: ROM norms & goniometry, MMT & strength testing,
special tests, muscle anatomy & innervation, neuro screening & conditions,
cardiopulmonary & exercise prescription, gait/devices/transfers, outcome
measures & cutoffs, and tissue healing & modalities.

These are a starting scaffold built from standard entry-level DPT material —
**check them against your own course content and texts before you rely on
them.** Where a number varies between sources (ROM norms and outcome-measure
cutoffs especially), your program's stated value is the one that will be on
your exam.

To add a deck as a file rather than by pasting, copy any file in `content/`,
change the `id`, and add a `<script>` tag for it in `index.html`.

## How the scoring works

`js/scoring.js` normalises both your speech and the key points before comparing:
number words become digits (`"one eighty"` → `180`), clinical abbreviations
expand (`ER` → external rotation, `ACL` → anterior cruciate ligament), filler
words are dropped, British and American spellings are unified, and words are
stemmed so *flexion / flexed / flexes* all agree. Matching is order-independent
and tolerates small transcription errors — but **never on numbers**, because 40°
and 45° are different answers.

A key point is hit when every content word in one of its alternatives appears
in what you said.

## Tests

```
node test/run.js
```

Covers the scoring engine and the scheduler, then validates every card two ways:
reciting a card's own model answer must score 100% (so the app can never mark a
correct recitation wrong), and an unrelated answer must not reach the pass
threshold. Currently 37 assertions; unrelated answers score 1.3% on average.

Run it after editing any deck — it catches key points whose wording drifted away
from the answer.

## Browser support

Speech **synthesis** works everywhere. Speech **recognition** uses the Web Speech
API, which means Chrome, Edge, and Safari — not Firefox. Where recognition is
missing the app says so on the home screen and falls back to typed answers, which
still grade identically.

## Layout

```
index.html            markup for all five views
css/app.css           styling, light + dark
js/speech.js          Web Speech wrappers (say / listen)
js/scoring.js         normalisation and key-point matching
js/srs.js             SM-2 scheduling
js/store.js           localStorage: settings, progress, user decks
js/app.js             views and the speak→listen→grade→advance loop
content/*.js          decks
test/run.js           test suite
```
