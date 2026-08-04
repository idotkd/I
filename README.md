# PT Study — say it out loud

A voice-first study app for physical therapy coursework. It reads a question
aloud, listens to your spoken answer, and tells you which key points you hit and
which you missed — then schedules the shaky ones to come back sooner.

Everything runs in the browser. No server, no build step, no account, no API
keys. Your progress and any content you add stay in that browser's local
storage.

## Run it

The microphone will not work from a `file://` URL, so serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Any static host works too — GitHub Pages, Netlify, a folder on your phone's
home screen. It just needs `https://` or `localhost`.

**Browser:** speech recognition needs Chrome, Edge, or Safari. Firefox reads
questions aloud but can't listen; typed answers are scored identically, so
nothing is lost.

## How a session works

1. Pick a deck. The app builds a queue: cards that are due first, then new ones.
2. The question is read aloud and the mic opens on its own.
3. Say your answer, conversationally — full sentences, out of order, whatever.
4. It scores you on **key-point coverage**, not word matching, and reads back
   what you missed.
5. What you missed comes back sooner; what you nailed comes back in days.

### Hands-free voice commands

Usable mid-session without touching anything:

| Say | What happens |
| --- | --- |
| “next” / “continue” | Move on |
| “repeat” / “say that again” | Re-read the question |
| “show answer” / “I don't know” | Reveal and read the model answer |
| “skip” / “pass” | Skip, and mark it for a repeat |
| “stop” / “end session” | End and go to the summary |

Keyboard shortcuts: **Space** toggles the mic, **Enter** submits or advances,
**Cmd/Ctrl+Enter** submits from the typing box.

## Adding your workbook

**Add content** in the top nav takes pasted text in this format:

```
# Shoulder — Week 3
## Topic: Musculoskeletal

Q: Describe the Hawkins-Kennedy test.
A: Shoulder flexed to 90 degrees with the elbow at 90, examiner passively
   internally rotates the humerus; pain suggests subacromial impingement.
* shoulder flexed 90 | flexion 90
* internal rotation
* subacromial impingement

Q: Which grade means full ROM against gravity with no resistance?
- 2/5
- *3/5
- 4/5
A: Grade 3 is full available ROM against gravity only.
```

- `Q:` and `A:` are the only required lines.
- `*` lines are the **key points you have to say out loud** to score the card.
  Alternatives are separated by `|`. Leave them out and they're derived from the
  answer automatically — workable, but hand-written key points grade much better.
- `-` lines make a multiple-choice card; the correct option starts with `*`.

Preview before saving. Imported decks appear on the home screen alongside the
bundled ones and can be deleted from the same page.

### Or edit the JSON directly

Bundled decks live in `content/` and are listed in `content/index.json`. A card
looks like:

```json
{
  "prompt": "Describe the Lachman test.",
  "answer": "Knee flexed 20 to 30 degrees, stabilize the femur and pull the tibia anteriorly...",
  "keyPoints": [
    { "label": "Knee flexed 20-30 degrees", "terms": ["20", "30", "slight flexion"] },
    { "label": "Tests the ACL", "terms": ["acl", "anterior cruciate"] }
  ]
}
```

Each entry in `terms` is treated as a regular expression, so `"impinge\\w*"`
catches *impinge*, *impinged*, and *impingement*. Anything without regex
characters is matched as a phrase, word by word, with fuzzy matching for the
words speech recognition tends to mangle.

## Bundled decks

Starter content, roughly 80 cards, so the app is usable before your own material
goes in:

- **Special Tests — Extremities & Spine**
- **Neuro Exam & Screening**
- **MMT, ROM, Arthrokinematics & Gait**
- **Cardiopulmonary & Vitals**
- **Modalities, Precautions & Safety**
- **Documentation, ICF & Outcome Measures**

These are standard entry-level PT facts, not your course's material. Check them
against your own coursework before trusting them on an exam, and replace
anything your program teaches differently.

## Layout

```
index.html      views as <template> elements
styles.css      light/dark, mobile-first
js/speech.js    Web Speech API wrapper — TTS, recognition, voice commands
js/scoring.js   key-point coverage scoring and fuzzy term matching
js/srs.js       SM-2 spaced repetition and session queue building
js/store.js     localStorage: settings, card schedules, history, custom decks
js/content.js   deck loading and the paste-in importer parser
js/app.js       views, session flow, wiring
content/*.json  decks
```

Export your progress as JSON from the **Progress** page; there's no cloud copy.
