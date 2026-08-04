# PT Study

A study app for physical therapy coursework, built around **speaking your answers out loud** rather than flipping cards silently.

You say the answer. It listens, tells you which key points you actually hit and which ones you only *thought* you said, then schedules the card to come back at the right time.

No accounts, no server, no build step, no dependencies. Everything runs in the browser and your progress stays on your device.

---

## Running it

The microphone needs a real origin — opening `index.html` straight from disk won't get you mic access. Serve the folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Anything that serves static files works (`npx serve`, `php -S`, etc.).

**On your phone:** run the server on your computer and visit `http://<your-computer-ip>:8000` on the same Wi-Fi. Note that Chrome and Safari only grant microphone access on `https://` or `localhost`, so for phone use the simplest path is publishing it — see below.

### Publishing it so you can use it anywhere

Push this branch and turn on GitHub Pages (Settings → Pages → deploy from branch). You get an HTTPS URL, which means the mic works, and you can add it to your home screen like an app. Progress is per-device.

---

## The four modes

| Mode | What it's for |
|---|---|
| **Daily review** | Spaced repetition over everything due. Speak the answer, get graded, rate it, move on. This is the one to open every day. |
| **Quiz a topic** | Drill one area hard. Pick topics, pick a length, get a score at the end. |
| **Teach-back** | Explain a topic out loud for a minute or two. It transcribes you and shows which concepts you covered and which you skipped. The Feynman technique, automated. |
| **Listen mode** | Hands-free. Reads the question, leaves a gap for you to answer out loud, then reads the answer. Built for driving, walking and washing up. No mic needed. |

### Answering by voice

Tap the mic (or hit space) and talk. It stops when you pause for a couple of seconds, or when you say *"I'm done"*. If the mic isn't available, the type-instead box does the same job.

**Voice commands** work during a session, so you never have to touch the screen:

- `next` · `continue` — move on
- `repeat` · `say that again` — hear it again
- `skip` · `I don't know` — pass
- `again` / `hard` / `good` / `easy` — rate the card yourself
- `end session`

Keyboard: **space** toggles the mic, **1–4** rate the card, **esc** ends the session.

---

## Adding your workbook

**Add workbook content** on the home screen. Paste text in this format:

```
# Topic: Shoulder special tests

Q: Describe the Hawkins-Kennedy test and what a positive means.
A: Shoulder flexed to 90 degrees with the elbow at 90, examiner
   internally rotates the humerus. Pain suggests subacromial
   impingement of the supraspinatus tendon.
* 90 degrees | ninety degrees
* internal rotation | internally rotates
* impingement
? supraspinatus
source: Workbook p.42
```

| Marker | Meaning |
|---|---|
| `# Topic:` | Starts a topic. Applies to every card below it. |
| `Q:` | The question. Spoken aloud and shown on screen. |
| `A:` | The full answer, read back after you respond. |
| `*` | A key concept the grader listens for. |
| `?` | An optional concept — credit if you say it, no penalty if you don't. |
| `\|` | Separates acceptable wordings. Say **any one** of them and it counts. |
| `source:` | Page or chapter reference, shown on the card. |
| `note:` | An extra line shown under the answer. |
| `teachback` | Marks the card for teach-back mode. |

A blank line ends a card. Long `Q:` and `A:` lines can wrap onto the next line.

**If you don't list any `*` concepts**, the grader falls back to the substantial words in the `A:` line. That works, but hand-picking three or four concepts per card makes the grading much better — pick the things that would earn marks in an exam.

You can also drop in a `.txt`, `.md` or `.json` file. Added content sits alongside the built-in cards and can be removed by topic.

---

## How the grading works

Speech-to-text mangles clinical vocabulary — "supraspinatus" comes back as *"super spinatus"*, "Lachman" as *"lock man"*. Grading against raw transcripts would be useless, so `js/grading.js` does a few things first:

- **Normalizes** case, punctuation and the degree sign
- **Converts spoken numbers** to digits, so *"ninety degrees"* matches `90 degrees`
- **Repairs known mis-transcriptions** through an alias table (add to it freely — it's just a list of regex pairs)
- **Collapses directional adverbs**, so *"pull the tibia forward"* counts as *"translate the tibia anteriorly"*
- **Falls back to edit-distance matching** on long words before calling a concept missed

A concept is a *set of acceptable phrasings*. Saying any one of them counts, because the point is recalling the idea, not reciting the textbook.

**Strict grading** (in Settings) requires every required concept instead of 80%.

## How the scheduling works

`js/srs.js` is SM-2, adapted:

- Four grades — Again / Hard / Good / Easy — instead of SM-2's six
- **Again** drops the card to a 10-minute relearning step so it comes back inside the same session, rather than resetting it to zero. One bad morning shouldn't wipe out a card you've known for a month.
- Ease factor floors at 1.3; intervals cap at 240 days
- Due cards are served hardest-first — previously lapsed, then lowest ease, then most overdue

---

## Project layout

```
index.html              shell + every screen as a <template>
css/app.css             one stylesheet, light and dark
js/
  app.js                routing and the home / settings / import screens
  speech.js             text-to-speech and speech recognition wrappers
  grading.js            answer matching and scoring
  srs.js                spaced repetition scheduler
  deck.js               content loading and the workbook text parser
  voicenav.js           voice command matching
  store.js              localStorage persistence
  ui.js                 small DOM helpers
  modes/
    session.js          review and quiz loop
    teachback.js        explain-it-out-loud mode
    listen.js           hands-free playback
content/*.json          starter decks (see below)
tests/run.mjs           unit tests
```

## Tests

```bash
npm test        # or: node tests/run.mjs
```

81 assertions covering normalization, grading, the workbook parser, voice command matching and the scheduler. No framework and no dependencies — keep it that way.

---

## About the starter content

The repo ships with **99 cards** of general PT board-prep material — special tests, dermatomes and myotomes, MMT and ROM norms, gait deviations and analysis, incomplete cord syndromes, cardiopulmonary parameters, modalities and mobilization grades — so the app is usable before you've typed anything in.

**This is not your course content.** It's standard reference material written to make the app work on day one and to demonstrate the card format. Where it disagrees with your workbook, lecturer or clinical instructor, *they are right and this is wrong* — replace it. Cut-off values and protocols in particular vary between sources and get updated.

To drop the starter decks entirely, empty the `decks` array in `content/index.json`.

## Browser support

| | Speaking | Listening |
|---|---|---|
| Chrome, Edge | ✅ | ✅ |
| Safari (macOS, iOS) | ✅ | ✅ |
| Firefox | ✅ | ❌ — no `SpeechRecognition` |

In Firefox everything still works by typing, and listen mode is unaffected. Settings shows what your current browser supports.

Progress lives in `localStorage`, which means it's per-browser and per-device, and clearing site data erases it. **Settings → Export progress** writes a JSON file you can import on another device or keep as a backup.
