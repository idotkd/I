# Adding your own content

Your workbook is the point. The seven decks that ship with this are a starting
set — here is how to replace or extend them.

## The three steps

1. Copy an existing file in `content/` (start from `content/msk-exam.js`).
2. Edit the deck `id`, `name`, and cards.
3. Add one line to `index.html`, next to the other content scripts:

```html
<script src="content/my-deck.js"></script>
```

That's it. No build, no imports, no JSON to escape.

---

## Deck shape

```js
PTContent.addDeck({
  id: 'week-4-knee',            // unique, no spaces
  name: 'Week 4 — Knee',        // shown on the deck picker
  blurb: 'Ligaments, menisci, patellofemoral.',
  cards: [ /* ... */ ]
});
```

---

## The minimum card

```js
{
  prompt: 'What does a positive Thompson test indicate?',
  answer: 'A complete rupture of the Achilles tendon.',
  keywords: ['achilles', 'rupture']
}
```

- `prompt` — what gets read aloud and shown.
- `answer` — the model answer, shown and read back after you respond.
- `keywords` — the concepts a good spoken answer contains. **This is what gets
  scored.**

Card `id`s are generated automatically. Only set one by hand if you want it
stable across reordering — progress is tracked per `id`, so changing an `id`
resets that card's history.

---

## Writing good keywords

This is where a card is won or lost. Keywords are matched against your
*speech*, so write what you would actually say.

### Synonyms with `|`

Any one of them scores the point:

```js
keywords: ['achilles|calcaneal tendon', 'rupture|tear|torn']
```

Include the abbreviations you use out loud (`acl`, `mmt`, `rom`), British and
American spellings, and the informal word as well as the formal one
(`shin|tibia`).

### Core concepts with `!`

A leading `!` marks a concept as core. Core concepts **count double**, and
missing one caps the score at 75% — you cannot get "Nailed it" without it.

```js
keywords: [
  '!achilles',        // core — the answer is wrong without this
  '!rupture|tear',    // core
  'squeeze|compress', // supporting detail
  'prone'
]
```

Rule of thumb: mark the two or three things that *are* the answer, and leave
the enrichment unmarked. If you mark everything core, nothing is.

### How many?

Three to five for a recall card, six to ten for a teach-back. More keywords
make partial answers score lower, which is why core-weighting exists.

---

## Optional fields

### `hint`
Shown (and read aloud) on demand. Point toward the shape of the answer, don't
give it away.

```js
hint: 'Five phases, starting the moment the foot touches down.'
```

### `note`
Extra context shown under the model answer. Good for exam pointers,
contrasts, and caveats.

```js
note: 'Contrast with a boggy end-feel, which points to effusion.'
```

### `teachback: true`
Forces the card into Teach-it-back mode and gives you a longer silence window
before it decides you've finished. Cards with five or more keywords qualify
automatically.

### `choices` + `answerIndex`
Makes the card available in Spoken quiz mode. `answerIndex` is zero-based.

```js
{
  prompt: 'Which ligament does the ankle anterior drawer test assess?',
  answer: 'The anterior talofibular ligament.',
  keywords: ['!anterior talofibular|atfl'],
  choices: [
    'Calcaneofibular ligament',
    'Deltoid ligament',
    'Anterior talofibular ligament',
    'Posterior talofibular ligament'
  ],
  answerIndex: 2      // → 'Anterior talofibular ligament'
}
```

In quiz mode you can say the letter ("B", "option B") or the answer text.

### `sequence` — when order is the answer

Keywords are an unordered bag, so reciting a capsular pattern backwards would
otherwise score full marks. `sequence` checks the order and flags "right
concepts, wrong order", capping the score at 50%.

```js
{
  prompt: 'What is the capsular pattern of the glenohumeral joint?',
  answer: 'External rotation most limited, then abduction, then internal rotation.',
  keywords: ['!external rotation', '!abduction', '!internal rotation'],
  sequence: ['external', 'abduction', 'internal']
}
```

Use single distinctive words. If any term is missing from the answer, the check
is skipped and ordinary keyword scoring applies.

### `pairs` — when attribution is the answer

Catches a confident answer with the labels swapped. Each pair is
`[structure, its attribute]`.

```js
{
  prompt: 'Give the action of each rotator cuff muscle.',
  // ...
  pairs: [
    ['supraspinatus', 'abduction'],
    ['infraspinatus', 'external'],
    ['subscapularis', 'internal']
  ]
}
```

Saying "subscapularis externally rotates" gets flagged rather than credited.
The check assigns each attribute to the nearest structure named *before* it, so
it needs at least two structures mentioned — and it stays quiet when it can't
tell, rather than guessing.

---

## Scoring behaviour worth knowing

**Numbers are unified.** "sixty percent" and "60%" both match `60`. Write the
digit.

**Near-misses are forgiven.** "supraspinatous" matches `supraspinatus`; speech
recognition mangles clinical terms constantly.

**Opposites never are.** `abduction` will not match `adduction`, `internal`
will not match `external`, `infraspinatus` will not match `supraspinatus`.
These are hard-coded in `src/scoring.js` — if your subject has its own
confusable pair, add it to the `FAMILIES` table there.

**Filler is ignored.** "um", "like", "I think" don't dilute your score.

**Mis-hearings can be corrected.** If the recogniser reliably mangles a term
your course uses, add it to `HOMOPHONES` in `src/scoring.js`.

---

## A worked example

```js
PTContent.addDeck({
  id: 'week-4-knee',
  name: 'Week 4 — Knee',
  blurb: 'Ligaments, menisci, patellofemoral.',
  cards: [
    {
      prompt: 'Describe the pivot shift test and what a positive means.',
      answer: 'Starting in extension, apply a valgus force with internal '
            + 'rotation while flexing the knee. A clunk at about 20 to 40 '
            + 'degrees as the subluxed tibia reduces is positive for an ACL tear.',
      keywords: [
        '!valgus',
        '!internal rotation',
        '!clunk|clunks|reduction|reduces|shift',
        '!acl|anterior cruciate',
        'extension|extended|straight',
        'flexion|flexing|flex',
        '20|40|twenty|forty'
      ],
      teachback: true,
      hint: 'Two forces applied at once, and you move from straight to bent.',
      note: 'Most specific ACL test, but usually needs anaesthesia — guarding '
          + 'masks it in the clinic.'
    }
  ]
});
```

---

## Checking your work

Open the app and study the new deck. Things to look for:

- Answer it perfectly out loud. If you don't score near 100%, your keywords are
  missing a phrasing you actually use — add it as a `|` synonym.
- Answer it badly. If you still score high, your keywords are too generic.
- Watch the chips: they show exactly which concept the scorer thought you
  missed, which tells you precisely what to edit.

If a whole deck fails to appear, open the browser console — a syntax error in
one content file stops that file loading, and the console will name the line.
