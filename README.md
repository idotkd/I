# PT Study — Verbal Trainer

A study app for physiotherapy coursework, built around **saying the answer out loud**. It reads
a question to you, listens while you answer, scores what you actually said against the key points,
and tells you which ones you left out.

No install, no build step, no account. Open `index.html` and it runs. Everything is stored in your
browser on your own device — nothing is uploaded anywhere.

## Running it

**Right now:** double-click `index.html`. That's it — it works straight off the filesystem.

**On your phone (recommended):** put it on the web so you can drill on the bus. Any static host
works. With GitHub Pages: repo **Settings → Pages → Source: Deploy from a branch**, pick this
branch and `/ (root)`. A minute later it's at `https://<your-username>.github.io/<repo>/`.
Add it to your home screen and it behaves like an app.

Speech needs Chrome, Edge, or Safari. Speaking works everywhere; **listening** needs one of those
three and a microphone permission. If speech isn't available the app says so and gives you a text
box instead, so nothing is ever a dead end.

## The four modes

| Mode | What it does |
|---|---|
| **Verbal Drill** | Question is read aloud, you answer out loud, you get a score plus hit/miss key terms. |
| **Hands-Free** | The whole loop runs itself — ask, listen, score, speak the feedback, next card. Pocket your phone and talk while you walk. |
| **Teach-Back** | Open-ended prompts ("explain this to a patient"). You talk freely and get a coverage report. |
| **Flashcards** | Flip cards with spaced repetition. Grade by tapping, or just say "again", "hard", "good", "easy". |

Sessions can be filtered to what's **due**, your **weakest** cards, ones you've **never seen**, or
everything, from any combination of decks.

## What's in it

218 cards across nine decks, seeded from standard entry-level PT curriculum:

- Special Tests — Upper Quarter (26)
- Special Tests — Lower Quarter (25)
- Neuro Screen — myotomes, dermatomes, reflexes (23)
- Muscle Anatomy — origin, insertion, action, nerve (28)
- Neurological Conditions & Rehab (25)
- Cardiopulmonary (25)
- Measurement — ROM, MMT, end feels, evidence (22)
- Gait, Posture & Assistive Devices (21)
- Therapeutic Exercise, Healing & Modalities (23)

**This is seed content, not your syllabus.** It's here so the app is useful on day one. Your
workbook didn't come through with the original request — when you add it, put it in as a new deck
and study from that instead of, or alongside, these.

## Adding your own content

One file per deck in `data/`. Copy any existing one, then add a `<script>` line for it near the
bottom of `index.html`.

```js
registerDeck({
  id: 'workbook-ch3',            // unique, and stable — progress is keyed on it
  name: 'Workbook — Chapter 3',
  short: 'Ch 3',                 // label for the deck chips
  cards: [
    {
      id: 'q1',
      cue: 'Shoulder | Impingement',       // small label shown above the question
      q:  'Describe the Neer impingement test.',
      a:  'Stabilise the scapula, internally rotate the arm, then passively elevate it...',
      key: ['passive', 'flexion|elevation', 'internal rotation|IR', 'subacromial', 'pain'],
      teach: 'Teach the Neer test to a first-year student.',      // optional Teach-Back prompt
      note:  'Hawkins is more sensitive; Neer is more specific.'  // optional, shown after scoring
    }
  ]
});
```

### Writing good `key` terms

This is the part that determines whether the scoring feels fair, so it's worth thirty seconds
of thought per card.

- Each entry is **one concept you want to hear yourself say**. The score is simply the fraction
  of entries that showed up in your answer.
- Separate acceptable wordings with `|` — `internal rotation|IR|medially rotated`.
- Keep each entry to the **shortest distinctive phrase**. `subacromial`, not
  `the subacromial space`. Avoid filler words like "the", "of", "by" inside a key — every word
  in the phrase has to be present for it to count.
- Don't bother with inflections. `abduction` already matches "abducted" and "abducting";
  `rotation` matches "rotate", "rotated", "rotator".
- Aim for 5–8 entries. Fewer makes each one worth too much; more makes 100% unreachable.

**Rule of thumb:** your own model answer in `a` should score 100% against your `key`. The test
suite checks exactly this for every card, so run it after you add content.

## Tests

```bash
node test/engine.test.js     # decks, scoring, spaced repetition — no browser needed
node test/ui.test.js         # drives the real UI in Chromium (needs playwright)
```

`engine.test.js` includes two content gates worth knowing about:

- **Self-score gate** — every card's own model answer must score 100% against its own key terms.
  If it doesn't, a key term uses wording the answer never says, and you'd be marked down for an
  answer that was actually correct.
- **Cross-card gate** — an answer from an *unrelated* card must not score well. This catches
  key terms so loose that anything satisfies them. (Currently: 1.8% average, nothing above 70%.)

## How the scoring works

Your speech is normalised (numbers, clinical shorthand like `C5` or `IR`), then each key concept
is matched against it — exact phrase first, then a stemmed comparison, then a proximity match that
allows the words to be reordered or separated by a few filler words. So "stabilising the scapula"
satisfies a key written as `scapula stabilised`, and "Flexion 0 to 180 degrees" satisfies
`flexion 180` — but words scattered across the whole answer don't count.

Bands are ≥70% solid, 40–69% partly there, below that needs review. **Strict scoring** in Settings
raises those to 85% and 55%.

Scores feed the spaced repetition schedule (SM-2), so cards you fumble come back sooner and cards
you nail get pushed further out.

## Settings

Voice and speaking speed, how long a silence ends your turn, whether the correct answer is read
back after scoring, strict scoring, and a microphone test. Progress can be exported to JSON and
imported on another device — that's also how you'd move it to a new phone.

## A note on the content

The seed decks are written to standard entry-level curriculum and are for **study practice, not
clinical reference**. Where your course materials differ, your course is what gets marked — edit
the card. Normal values and thresholds in particular vary between textbooks and jurisdictions.

## Layout

```
index.html          markup, templates, script tags
css/styles.css      all styling, light + dark
js/registry.js      registerDeck()
js/speech.js        text-to-speech + speech-to-text wrappers
js/scoring.js       normalisation, stemming, key-term matching
js/srs.js           spaced repetition + localStorage
js/app.js           views and the drill loops
data/deck-*.js      content
test/               engine + UI tests
```
