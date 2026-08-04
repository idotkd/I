/* Units 11–13 — restoring alignment, mobility through stability, soft tissue.
   Authored from standard references; textbook-specific items carry `verify`. */
(function () {
const { k, kb } = CES;
const q = CES.q.bind(CES);

const TX = 'Not individually cross-checked against the course text — the reasoning is standard, but spot-check the specifics against the unit.';

/* ============ UNIT 11 — RESTORE STRUCTURAL ALIGNMENT AND STABILITY ============ */

q(11, 'u11-1',
  'Why is it important to try to restore alignment and stability before regressing to stretches or foam roller drills?',
  `Because most of what presents as tightness isn't short tissue — it's protective tension. The nervous system stiffens a muscle to compensate for a region that lacks stability or sits in poor alignment. That tension is doing a job.

If you stretch or foam roll it, you remove the only stability the client had without addressing why it was needed. Three things follow: the tension returns within hours or days because the cause is untouched; the client can end up temporarily looser and less stable, sometimes worse than before; and if the muscle is locked long rather than short — which is common — stretching lengthens something already over-lengthened and makes the postural fault worse.

Restore alignment and stability first and the "tightness" very often disappears on its own, in a single session, without anything being stretched. That's the demonstration worth doing in front of a client: measure a restriction, do three minutes of breathing and bracing work, re-measure. When the range improves without a stretch, they understand what was actually happening.

It's also faster, it lasts, and it fits the mobility-through-stability logic of the whole course: proximal stability creates distal mobility, so the stability work is the mobility intervention.

None of this means stretching and soft tissue work are useless — Unit 13 is full of them. It means they're the regression, used when alignment and stability work doesn't produce the change, not the first thing you reach for.`,
  [
    k('Much apparent tightness is protective tension from instability', 'protective tension|protective|guarding|nervous system|compensat|instability|not actually tight|not short'),
    k('Stretching removes stability the client needed without fixing the cause', 'remove|take away|stability|cause|underlying|doesn\'t address|root'),
    k('The tension returns because the cause is untouched', 'return|come back|temporary|short lived|again|doesn\'t last'),
    k('It can make the client worse — especially a muscle that is locked long', 'worse|locked long|lengthen|already long|weaker|unstable'),
    k('Restoring stability often eliminates the restriction immediately', 'immediate|right away|one session|instantly|resolve|disappear|without stretching'),
  ],
  { verify: TX });

q(11, 'u11-2',
  'How will you determine whether the correctives are causing an improvement for your clients?',
  `Test–retest, every time.

Before the corrective, establish an objective baseline: a movement test such as the overhead assessment or a squat, a measurable range (knee-to-wall, shoulder flexion), and the client's pain rating on the specific movement that provokes it. Write it down.

Apply the corrective.

Immediately re-test the exact same thing, the same way. If the movement looks better, the range increased, or the pain rating dropped — the corrective worked. Keep it. If nothing changed, it was the wrong corrective, or the wrong hypothesis. Change it now rather than prescribing it for six weeks and finding out later.

Then track over longer horizons too: standardised outcome measures (LEFS, UEFI) re-administered every few weeks, with a change beyond the minimal detectable difference — roughly 9 points on the LEFS — confirming a real improvement rather than measurement noise. And ultimately, progress against the client's performance goals and their actual function in life.

Two things this gives you beyond the obvious. It stops you carrying dead weight in the programme — anything not producing change gets dropped, which is how you keep the corrective list short. And an immediate improvement is diagnostic: nothing gets longer or stronger in five minutes, so if a stability drill instantly improves range, the problem was neural, and you've confirmed your hypothesis rather than merely acted on it.`,
  [
    k('Test and re-test around the corrective', 'test.*retest|test retest|re test|reassess|before and after|retest'),
    k('Establish an objective baseline first', 'baseline|before|objective|measure|record|document|starting point'),
    k('Re-test the same thing immediately after applying the corrective', 'immediately|right after|same test|straight after|again'),
    k('If nothing changed, the corrective was wrong — change it', 'no change|didn\'t work|wrong|change it|different|drop it|discard'),
    k('Track outcome measures and function over the longer term', 'outcome measure|lefs|uefi|over time|weeks|function|performance goal|progress'),
    kb('An immediate improvement confirms the problem was neural', 'immediate|neural|nervous system|confirm|hypothesis|nothing.*stronger'),
  ],
  { verify: TX });

q(11, 'u11-3',
  'Explain the mechanisms of diaphragmatic breathing. What benefits can it provide the client?',
  `Mechanism. On inhalation the diaphragm contracts and descends, flattening from its domed resting shape. That increases the vertical dimension of the thoracic cavity and lowers intrathoracic pressure, so air flows in. At the same time the lower ribs expand laterally — the bucket-handle motion — and the abdominal contents are displaced downward and forward, so the belly and the lower ribcage expand in all directions. What you should see is 360° expansion around the lower ribcage and abdomen, not the chest and shoulders rising.

Exhalation at rest is passive: the diaphragm relaxes, and the elastic recoil of the lungs and ribcage expels the air. On a forceful exhale the abdominals assist, drawing the ribs down.

The position that makes this work is the zone of apposition — the region where the diaphragm lies against the inner ribcage. A flared, elevated ribcage reduces that zone, so the diaphragm can't descend effectively and the client defaults to accessory chest breathing.

Benefits:
• More efficient gas exchange with less effort, since the lower lobes hold the greatest blood supply.
• Better ribcage position and thoracic mobility — which directly improves scapular position and overhead range.
• Correct stacking of the diaphragm over the pelvic floor, so intra-abdominal pressure can be generated — the foundation of trunk stability and of bearing down.
• Reduced reliance on the accessory breathing muscles (scalenes, sternocleidomastoid, upper trapezius, pec minor), which reduces chronic neck and shoulder tension and the forward-head pattern that goes with it.
• Parasympathetic activation — vagal tone rises, sympathetic drive falls. That means less protective muscle tone, better recovery, lower pain sensitivity, and better conditions for motor learning, which is impaired by stress.
• At roughly 12–20,000 breaths a day, it's the highest-frequency movement pattern the client has. No other corrective gets that many repetitions.

Which is why it's step one of the alignment sequence: nothing above it works well until the ribcage is positioned and the canister is functioning.`,
  [
    k('The diaphragm contracts and descends on inhalation', 'diaphragm', 'contract|descend|flatten|down|lower'),
    k('This lowers intrathoracic pressure so air flows in', 'pressure|intrathoracic|volume|increase|air.*in|vacuum|expand'),
    k('The lower ribs expand laterally and the abdomen expands — 360° expansion', 'lateral|360|all around|lower rib|belly|abdomen|expand|out to the side'),
    k('Not chest and shoulders rising', 'not.*chest|chest.*rise|shoulder|accessory|apical|upper chest'),
    k('Exhalation is largely passive — elastic recoil', 'passive|recoil|relax|elastic'),
    k('Allows intra-abdominal pressure and trunk stability', 'intra abdominal|pressure|stability|core|brace|pelvic floor|canister'),
    k('Reduces accessory muscle overuse and neck/shoulder tension', 'accessory|scalene|upper trap|neck|shoulder|tension|sternocleidomastoid'),
    k('Downregulates the sympathetic nervous system — calming, aids recovery and learning', 'parasympathetic|sympathetic|calm|relax|stress|vagal|recovery|downregulat'),
    kb('Improves ribcage position and therefore shoulder mechanics', 'ribcage|position|scapula|shoulder|overhead|thoracic'),
  ],
  { verify: TX });

q(11, 'u11-4',
  'Explain the relationship between the position of the ribcage and the position of the shoulder complex.',
  `The ribcage is the scapula's foundation, so ribcage position dictates shoulder position — not the other way round.

The scapulothoracic region isn't a true joint. There's no bony articulation, no capsule and no ligaments; the scapula simply rests on and glides across the posterior ribcage. So the shape and orientation of that surface determines where the scapula sits before a single muscle contracts.

Two common faults, both of which displace the scapula:

A slumped, kyphotic posture with a depressed ribcage rounds the surface the scapula sits on. The scapula is pushed into protraction, anterior tilt, downward rotation and internal rotation. From that starting position, upward rotation and posterior tilt are mechanically limited, the subacromial space is narrowed, and the client loses overhead range and moves toward impingement.

A flared, elevated ribcage — the open scissors pattern — sits in relative extension with the ribs lifted. The anterior core is lengthened and can't hold the ribs down, the scapula is displaced again, and the client compensates by extending the low back to get the arm overhead.

Either way the shoulder is being asked to work off a base that's in the wrong place, and no amount of scapular strengthening fixes a foundation problem.

The practical consequence, and the reason the alignment sequence is ordered the way it is: correct the ribcage first — via diaphragmatic breathing and bearing down — and scapular resting position and mechanics improve immediately, often adding 15–20° of overhead reach in a single session with no shoulder work at all. That's a demonstration worth doing on the client, because feeling it makes the point far better than explaining it does.`,
  [
    k('The scapula rests on and glides across the ribcage — it is the foundation', 'rest|sits on|glide|foundation|base|surface|ribcage|rib cage'),
    k('There is no bony or ligamentous attachment, so position depends on the ribcage', 'no bone|no ligament|no capsule|not a true joint|depends|dictates|determines'),
    k('A slumped/kyphotic ribcage puts the scapula in protraction, anterior tilt and downward rotation', 'slump|kypho|round|depress', 'protract|anterior tilt|downward rotation|internal rotation|forward'),
    k('That limits scapular upward rotation and narrows the subacromial space', 'upward rotation|subacromial|space|impinge|limit|block|reduce'),
    k('A flared ribcage also displaces the scapula and drives lumbar compensation', 'flare|elevated|extension|open scissors|lumbar|arch'),
    k('Correcting ribcage position immediately improves shoulder mechanics', 'correct|fix|improve|immediately|breathing|address.*first|position.*first'),
  ],
  { verify: TX });

q(11, 'u11-5',
  'What position will your client be in when you first assess diaphragmatic breathing? Which type of posture should your client be able to perform diaphragmatic breathing in before retesting an exercise?',
  `First assessment: supine — lying on the back, knees bent, feet flat (hooklying). It's the least demanding position available. Gravity is largely eliminated, the client doesn't have to hold themselves up, the floor gives the low back and ribcage tactile feedback, and it's easy to place one hand on the lower ribs and one on the belly to feel what's actually moving. You're looking for lateral and posterior expansion of the lower ribcage and abdomen with minimal chest and shoulder rise.

Before re-testing an exercise: the client must be able to breathe diaphragmatically in the posture in which that exercise is performed — which for most exercises means an upright, weight-bearing, standing position.

The reason is that breathing competence is position-specific. A client can look flawless supine and lose it completely the moment they stand, because standing adds the demand of holding the ribcage over the pelvis against gravity. If you assess supine, then re-test a standing squat, you've verified breathing in a position that has nothing to do with the movement you're about to load.

So the progression runs: supine → quadruped or seated → half-kneeling → standing → standing with the arms loaded or overhead. Move to the next position only when the current one holds, and match the assessment position to the demand of the exercise you're going to re-test.`,
  [
    k('First assess supine / lying on the back with knees bent', 'supine|lying|on their back|hooklying|floor|knees bent'),
    k('It is the least demanding position — gravity eliminated, easy to feel', 'least demanding|easiest|gravity|support|feel|feedback|simple|no load'),
    k('Before re-testing, they must breathe well in the posture the exercise uses', 'same position|posture.*exercise|position.*exercise|match|standing|upright|weight bearing'),
    k('Usually an upright, standing, weight-bearing posture', 'standing|upright|weight bearing|vertical'),
    kb('Progress supine → quadruped/seated → standing', 'progress|quadruped|seated|half kneeling|sequence|then'),
  ],
  { verify: 'The specific assessment and re-test positions are course-specific — confirm against the main text.' });

q(11, 'u11-6',
  'What are the benefits of being able to bear down correctly? How will you coach a client who is unable to perform it correctly through the right side of the trunk?',
  `Bearing down means co-contracting the diaphragm, the deep abdominals and the pelvic floor to generate intra-abdominal pressure — a 360° brace, not a hollowing and not a breath-hold.

Benefits:
• It stiffens the lumbar spine and pelvis, so the spine can tolerate load without relying on end-range passive structures. This is what protects the discs.
• It creates the proximal stability that permits distal mobility — the trunk becomes a stable base the limbs can move from, so the shoulder and hip can produce and transfer force.
• Force transfers efficiently through the trunk instead of leaking, so the client can actually express the strength they have. Measurable output rises.
• The pelvis and ribcage are held in position, keeping the abdominals, glutes and hip flexors at their optimal length-tension.
• The scapula and hips get a stable foundation, which improves everything built on top of them.

Coaching a client who can't produce it through the right side:

The problem is almost always sensory before it's muscular — they can't feel that side, so they can't recruit it.
• Tactile feedback first. Put their own hand, or yours, on the right lower ribs and lateral abdominal wall: "breathe into my hand — push it out — now keep pushing it out as you brace." Their own hand is better, because they get the feedback when you're not there.
• A band or belt around the lower ribcage: "push the band out all the way around, especially on this side."
• Change the position to unload that side. Side-lying on the left leaves the right side uppermost and free to expand, and gravity stops resisting it. Once they find it there, return to supine, then standing.
• Slow everything down and reduce the effort. Over-efforting recruits the dominant side harder and buries the deficit. Quiet, slow breaths, low intensity, high attention.
• Separate breathing from bracing. Get 360° expansion on the right first — just breathing, no brace. Only add the brace once the expansion is there.
• Use asymmetric loading to demand it: an offset carry or a suitcase carry with the load in the left hand forces the right lateral trunk to work, which sometimes finds the pattern when cueing alone won't.
• Regress until they can, then rebuild the progression.

And check for a reason. A rotated pelvis, an old right-sided injury, a surgical scar or a rib restriction can all produce a genuinely one-sided deficit — if it doesn't respond to sensory work at all, look at alignment before you keep coaching it.`,
  [
    k('It creates intra-abdominal pressure that stiffens and protects the spine', 'intra abdominal|pressure|stiffen|stabilize|stabilise|protect|spine|lumbar|disc'),
    k('It provides proximal stability so the limbs can move — distal mobility', 'proximal|distal|stability|mobility|base|foundation|limbs'),
    k('It allows efficient force transfer and better force output', 'force|transfer|leak|output|strength|power|express'),
    k('Use tactile feedback — their hand or yours on the right lower ribs', 'hand|touch|tactile|feel|ribs|push.*out|feedback'),
    k('Use a band or belt around the ribcage as external feedback', 'band|belt|strap|around'),
    k('Change position — side-lying with the right side up — to unload it', 'side lying|sidelying|position|change|regress|unload|easier'),
    kb('Slow down and reduce effort so the dominant side does not take over', 'slow|reduce|less effort|quiet|gentle|not too hard'),
  ],
  { verify: TX });

q(11, 'u11-7',
  'Explain the benefits of a properly aligned pelvis. Why is resisted hip extension/flexion performed for each hip in each direction?',
  `Benefits of a properly aligned pelvis:
• The pelvis is the base of the trunk and the origin of the hip musculature, so when it's neutral the abdominals, glutes, hamstrings and hip flexors all sit at their optimal length-tension and can actually produce and control force. A tilted or rotated pelvis leaves some muscles locked long and weak and others locked short and overactive, purely as a function of position.
• The lumbar spine sits in a neutral, low-stress position rather than in excessive lordosis or flexion.
• The diaphragm and pelvic floor are stacked, so intra-abdominal pressure can be generated properly — pelvic alignment is a prerequisite for bearing down.
• Both hips get full, symmetric range. A rotated innominate changes the orientation of the acetabulum, so one hip will test tighter or hit impingement earlier — a restriction that is positional, not tissue-based, and won't respond to stretching.
• It removes the apparent leg-length difference and the asymmetric loading that travels up and down the chain from it.

Why resisted hip extension and flexion, each hip, each direction:

This is a muscle energy technique. The innominates are moved by the muscles that attach to them, so contracting the hip flexors and extensors against resistance uses those muscles to pull the pelvis back toward neutral — a self-correction driven by the client's own contraction rather than by you manipulating them, which keeps it inside your scope.

Doing it in all four combinations — right hip flexion, right hip extension, left hip flexion, left hip extension — means you correct the rotation regardless of which direction it's rotated in. You don't have to diagnose whether the left innominate is anteriorly rotated or the right is posteriorly rotated, which is a diagnostic skill outside a trainer's scope and unreliable even in trained hands. Balancing the pull in every direction lets the pelvis settle into neutral on its own.

It's also reciprocal: contracting one side's flexors reciprocally inhibits its extensors, so working both directions on both sides normalises tone all the way around rather than just strengthening one side of a fault. And it's fast — often a minute or two — which is why it sits as step 3 in the sequence, before you spend time on trunk and postural stability that would be built on a crooked base.`,
  [
    k('Muscles sit at optimal length-tension so they can produce force', 'length tension|optimal|position|produce force|work properly|function|efficient'),
    k('The lumbar spine sits in a neutral, low-stress position', 'lumbar|neutral|spine|low back|stress|position'),
    k('The diaphragm and pelvic floor are stacked so IAP can be generated', 'diaphragm|pelvic floor|stack|intra abdominal|pressure|canister'),
    k('Both hips get full, symmetric range', 'hip|range|symmetric|both sides|equal|full'),
    k('Resisted contraction uses the client\'s own muscles to self-correct the pelvis', 'muscle energy|self correct|own muscle|contract|reset|realign|pull.*neutral'),
    k('All four directions are used so you correct it whichever way it is rotated', 'all four|both direction|each|regardless|whichever|don\'t need to know|either way|any rotation'),
    kb('It avoids having to diagnose the direction of rotation — outside your scope', 'diagnose|scope|don\'t have to|without knowing|not qualified'),
  ],
  { verify: TX });

q(11, 'u11-8',
  'What are the common movement errors you\'ll see during the trunk stability roll? How will you cue the client to correct each error?',
  `The trunk stability roll asks the client to roll from supine to prone (and back) using the trunk alone, without pushing off. It exposes whether they can move the ribcage and pelvis as one connected unit.

Common errors and their cues:

Using momentum — throwing the head, arm or leg to generate the roll.
Cue: "Roll slowly — take five seconds to get over." Slowing it down removes momentum as an option and forces the trunk to do the work.

Pushing off the floor with the free hand or foot.
Cue: "Don't let your other hand touch the floor — keep it off the ground the whole time." Or have them hold a light object in the free hand so cheating is obvious.

Losing the neutral spine — the low back arches or the ribcage flares as they roll.
Cue: "Keep your ribs stacked over your pelvis" or "ribs down, belly button in." A hand on their lower ribs gives tactile feedback.

Initiating with the head and neck instead of the trunk.
Cue: "Let your ribcage lead" or "reach the arm across your body and let your body follow the arm" — an external cue that shifts initiation away from the neck.

The limbs disconnecting and lagging behind the trunk.
Cue: "Move like one solid block — imagine your torso is a log" or "keep everything glued together."

Holding the breath.
Cue: "Keep breathing the whole way through — talk to me while you roll." Breath-holding indicates the client is over-bracing to substitute for control.

Jerking or a stop-start quality.
Cue: "Make it smooth — no jerking. Same speed the whole way."

The general principle across all of them: slow it down, remove the cheat, and give an external target. If the client can't perform it at all cleanly, regress — roll from side-lying rather than fully supine, or reduce the range, and build up.`,
  [
    k('Using momentum / throwing a limb or the head', 'momentum|throw|swing|jerk|fling|whip'),
    k('Pushing off the floor with the free hand or foot', 'push|hand|foot|floor|cheat|assist|help'),
    k('Losing neutral spine — arching the low back or flaring the ribs', 'neutral|arch|low back|rib flare|extend|lose position'),
    k('Initiating with the head or neck instead of the trunk', 'head|neck|lead with|initiate|start with'),
    k('Holding the breath', 'breath|hold|breathing'),
    k('Cue: slow it down, keep ribs stacked, no pushing off, move as one unit', 'slow|ribs|stack|don\'t push|one unit|block|smooth|keep breathing'),
  ],
  { verify: TX });

q(11, 'u11-9',
  'Which muscles are activated during the postural stability hold? What are the common compensations you\'ll see during the exercise?',
  `Muscles activated. The postural stability hold is a whole-chain isometric — the point is that everything holds neutral alignment simultaneously:
• Deep trunk stabilisers — transverse abdominis, internal and external obliques, multifidus.
• The diaphragm and pelvic floor, completing the pressure canister.
• Spinal erectors.
• Deep neck flexors (longus colli and capitis) holding the head over the shoulders.
• Scapular stabilisers — serratus anterior, middle and lower trapezius.
• Glutes and the hip stabilisers, holding the pelvis neutral.
• Depending on the version, the quadriceps and the intrinsic foot muscles.

Common compensations:
• Rib flare with lumbar hyperextension — the single most common. The ribs lift, the low back arches, the pelvis tips anteriorly.
• Anterior pelvic tilt.
• Forward head and chin poke — the deep neck flexors give out first.
• Shoulder shrug / upper trapezius dominance.
• Scapular winging, or the scapulae drifting into protraction and anterior tilt.
• Breath-holding — the client substitutes a Valsalva for genuine control.
• Shaking, and progressive loss of position as the hold continues. Note that the position is usually correct at second three and lost by second twenty, which tells you the endurance isn't there yet.
• Weight shifting to one side, or one shoulder sitting higher than the other.

The coaching consequence: hold time is not the metric — time in the correct position is. Stop the hold at the moment alignment is lost rather than letting the client accumulate seconds in a compensated position, because that's simply practising the compensation. Better to do four clean 10-second holds than one degrading 40-second one.`,
  [
    k('Deep trunk stabilisers — transverse abdominis, obliques, multifidus', 'transverse abdominis|tva|oblique|multifidus|deep|core'),
    k('Diaphragm and pelvic floor', 'diaphragm|pelvic floor'),
    k('Scapular stabilisers — serratus anterior, lower and middle trapezius', 'serratus|trapezius|trap|scapular'),
    k('Deep neck flexors', 'neck flexor|deep neck|longus|cervical'),
    k('Glutes and hip stabilisers', 'glute|hip'),
    k('Compensation: rib flare and lumbar extension', 'rib flare|rib|lumbar|arch|extend|low back'),
    k('Compensation: forward head or chin poke', 'forward head|chin|head|neck|poke'),
    k('Compensation: shoulder shrug or scapular winging', 'shrug|winging|wing|scapula|trap'),
    kb('Compensation: holding the breath, shaking, losing position over time', 'breath|hold|shake|shaking|lose position|fatigue|degrade'),
  ],
  { verify: TX });

q(11, 'u11-10',
  'Explain a scenario when steps 3–5 will only be required for a client.',
  `Steps 3–5 are align the pelvis, facilitate trunk stability, and facilitate postural stability. You'd start at step 3 — skipping breathing and bearing down — when the client already demonstrates both of those competently.

Scenario: a 34-year-old recreational lifter, training consistently for six years, who comes in with a left-sided low back ache during squats and a noticeably deeper squat on one side. On assessment, her diaphragmatic breathing is clean — supine and standing, 360° lower-ribcage expansion, no chest rise, ribcage stacked over the pelvis at rest. She can bear down correctly and symmetrically, with intra-abdominal pressure generated evenly through both sides of the trunk. Steps 1 and 2 test clean, so there is nothing to correct there.

But her hip ranges are asymmetric — noticeably more internal rotation on the right — and her squat shows a lateral shift toward the left with loss of lumbopelvic control at depth. That points to a pelvic alignment problem with the trunk and postural stability built on top of it. So you begin at step 3, align the pelvis with the resisted hip flexion/extension work, then move to step 4 and step 5 and re-test.

The second, more common scenario is simply session four with an existing client. They did steps 1 and 2 in earlier sessions and have retained them — you verify quickly, confirm they still test clean, and spend the session's limited time on the steps that still need work.

The general principle: the five steps are a sequence, not a ritual. You assess each step and skip what already tests clean. Screening step 1 on a client who's been breathing well for a month is a waste of session time — and session time is exactly what you're trying to preserve so the client can get on with training.`,
  [
    k('The client already breathes diaphragmatically and can bear down correctly', 'breathing|diaphragm|bear down|already|steps 1|step 2|competent|clean|good'),
    k('So steps 1 and 2 test clean and there is nothing to correct there', 'test clean|nothing to correct|no problem|passes|fine|already good|skip'),
    k('But pelvic alignment and/or trunk and postural stability are still deficient', 'pelvis|pelvic|alignment|trunk|postural|stability|asymmetr|deficit|still'),
    k('An example: a trained client, or a returning client who already learned steps 1–2', 'trained|athlete|experienced|returning|previous session|already learned|session'),
    kb('Assess each step and skip what already tests clean', 'assess|skip|sequence|not a ritual|only.*need|save time'),
  ],
  { verify: TX });

/* ============ UNIT 12 — RESTORE MOBILITY THROUGH STABILITY ============ */

q(12, 'u12-1',
  'Explain what Prof. Janda\'s quote "every exercise is a test" means to you. How does it relate to corrective exercise in general?',
  `It means you are never only training — every repetition is giving you information, and you should be reading it.

What each rep tells you: whether the client can control that position under that load at that speed; where they compensate and at what point in the set; whether the previous corrective actually worked; and whether the exercise you selected is the right difficulty. A set of eight is eight data points about the client's motor control, not just eight reps of work.

What it means in practice:
• Test–retest stops being a separate procedure and becomes continuous. You don't assess on day one and then train for six weeks — you assess on every rep.
• You adjust in real time. If rep four loses position, that's the exercise telling you it's above capacity right now, so you cue, regress, reduce load, or stop the set. You don't push through to finish the prescribed number.
• You watch every set. Counting reps while looking at your phone throws away all of the information.
• Assessment and intervention aren't separate phases — the corrective is the assessment. A drill that stops producing quality reps has just told you to change something.

How it relates to corrective exercise generally: the whole discipline runs on the loop of observe → hypothesise → intervene → re-test. Janda's line is that loop compressed into every set. It's also why the exercise selection question — "is this appropriate for this client?" — is answered by watching, not by deciding in advance. The client's performance is the assessment, and it's available free, continuously, if you're looking.`,
  [
    k('Every repetition gives you information about the client', 'information|tells you|data|feedback|learn|shows|reveals'),
    k('You are constantly assessing, not just training', 'constantly|always|continuous|assess|never stop|every rep|ongoing'),
    k('It shows whether the client can control that position and where they compensate', 'control|position|compensat|breaks down|quality|where'),
    k('You adjust, cue, regress or progress in real time based on what you see', 'adjust|real time|cue|regress|progress|change|respond|immediately'),
    k('Assessment and intervention are the same thing — the corrective is the test', 'same|not separate|assessment.*intervention|corrective is|both|test retest'),
  ],
  { verify: TX });

q(12, 'u12-2',
  'What is protective tension? How can it be beneficial or detrimental?',
  `Protective tension is involuntary muscle stiffness generated by the nervous system to protect a joint or region — either because that region lacks stability, or in response to pain, injury or perceived threat. It isn't the muscle being short. It's the muscle being told to hold on.

Beneficial:
• It's an intelligent short-term strategy. It splints an unstable or injured area and restricts motion into ranges the client can't currently control, which prevents further injury.
• After an acute injury it's genuinely protective — the guarding around a sprained ankle or an irritated disc is doing a job while tissue heals.
• It's information for you: where a client holds tension tells you where they lack stability.

Detrimental, when it persists:
• It restricts mobility, and the restriction feels exactly like tight tissue — so client and trainer alike reach for stretching.
• The guarding muscle is chronically overworked, so it develops trigger points and becomes painful in its own right. This is a large part of why the TFL and upper trap are so reliably sore.
• It alters movement patterns, and other muscles are reciprocally inhibited, so the compensation spreads.
• It won't release with stretching or foam rolling, because the cause is instability, not shortness. You can produce a temporary change, but the nervous system restores the tension within hours.
• Worse, stretching it can make the client less stable and therefore more symptomatic — you've removed the compensation without replacing what it was compensating for.

The clinical rule: don't fight protective tension, remove its reason. Give the nervous system the stability it's asking for — alignment, bracing, proximal control — and the tension releases on its own, often within a single session. That's the entire logic behind restoring alignment and stability before regressing to stretches, and behind the unit title: mobility through stability.`,
  [
    k('Involuntary muscle stiffness created by the nervous system to protect an area', 'nervous system|involuntary|protect|guard|stiffness|tension|brain'),
    k('It arises where there is instability, pain or perceived threat', 'instability|unstable|pain|injury|threat|lack of stability|compensat'),
    k('Beneficial: it splints the area and limits motion the client cannot control', 'splint|protect|limit|restrict|prevent|short term|beneficial|acute|helpful'),
    k('Detrimental: it restricts mobility and creates trigger points and pain', 'restrict|limit mobility|trigger point|pain|sore|overwork|tight'),
    k('It will not release with stretching because the cause is instability', 'won\'t release|not release|stretching won\'t|come back|return|doesn\'t work|cause'),
    k('The fix is to provide the stability the nervous system is asking for', 'stability|stabilize|stabilise|address the cause|give.*stability|provide'),
  ],
  { verify: TX });

q(12, 'u12-3',
  'Explain the relationship between mobility and stability as it relates to the hip.',
  `The hip needs both, and at the hip they're not opposites — each one is a precondition for the other.

Proximal stability permits hip mobility. If the pelvis and lumbopelvic region aren't stable, the nervous system will not allow full hip range, because moving a limb from an uncontrolled base is a threat. It restricts motion by generating protective tension in the hip musculature — TFL, hip flexors, adductors, deep rotators. The client presents with "tight hips," stretches them for a year, and nothing changes, because nothing was ever short. Restore trunk and pelvic stability and hip range often improves within a session, with no stretching at all.

Local stability permits hip mobility too. A hip joint needs the femoral head centred in the acetabulum to move through its full range cleanly — that's the job of the deep external rotators, gluteus medius and minimus. An uncentred femoral head hits impingement earlier, so poor local stability presents as a mobility restriction as well.

And hip mobility permits stability elsewhere. Run it the other way: if the hip genuinely lacks range, the segments above and below make up the difference. The lumbar spine supplies the flexion the hip won't give (butt wink), and the knee absorbs the rotation the hip can't produce. Both of those joints lose stability because the hip lacked mobility.

Which is the joint-by-joint idea in miniature: the hip is meant to be a mobile joint sitting between two segments — the lumbar spine and the knee — that are meant to be stable. When the hip stops being mobile, its neighbours stop being stable.

Practically, this is why you address the pelvis and trunk before stretching a "tight" hip, and why activation work — mini-band drills, glute medius work, deep rotator work — frequently produces more hip range than a stretch does.`,
  [
    k('Proximal / pelvic stability is required for hip mobility to be allowed', 'proximal|pelvis|pelvic|trunk|stability', 'mobility|range|allow|permit'),
    k('Without stability the nervous system creates protective tension that limits range', 'protective tension|guard|nervous system|restrict|limit|tight|stiff'),
    k('Clients present as "tight hips" when the problem is actually stability', 'tight hip|feel tight|present|seem|actually|really|not short'),
    k('The femoral head must be centred by the deep rotators and glutes to move well', 'centered|centred|femoral head|deep rotator|glute|medius|control'),
    k('If the hip lacks mobility, the lumbar spine and knee lose stability compensating', 'lumbar|low back|knee|compensat|make up|above and below|joint by joint'),
    kb('Stability work often produces more hip range than stretching', 'activation|stability work|more range|instead of stretching|band|better than'),
  ],
  { verify: TX });

q(12, 'u12-4',
  'Why is it common for the tensor fascia latae (TFL) to be overactive and have sore trigger points?',
  `Because the TFL is a small muscle that gets recruited to do several larger muscles' jobs, all day, for years.

Its actions are hip flexion, abduction and internal rotation — which means it shares a job description with the gluteus medius and minimus (abduction and frontal-plane pelvic control), with the psoas and iliacus (hip flexion), and with the anterior core and glute max (pelvic stability). Every one of those is commonly weak or inhibited in the modern client.

So what happens:
• The glute medius and minimus are weak or inhibited — extremely common, because prolonged sitting keeps them lengthened and unloaded. The TFL takes over hip abduction and frontal-plane control of the pelvis. That's synergistic dominance: a synergist doing a prime mover's work.
• The deep core and glute max are underactive, so the TFL is recruited to help stabilise the pelvis, a job it isn't built for.
• Sitting holds the hip in flexion all day, so the TFL sits chronically shortened and adaptively stiff.
• Excessive foot pronation drives femoral internal rotation, which the TFL both contributes to and is shortened by — and which further disadvantages the glute medius, reinforcing the loop.
• It's a small muscle with a large mechanical demand placed on it, so it's constantly working near capacity. Chronically overworked muscle develops trigger points.

Consequences worth knowing: because the TFL blends into the iliotibial band, TFL overactivity increases ITB tension and contributes to lateral knee pain, and its internal rotation pull contributes to the femoral internal rotation behind knee valgus.

And the treatment implication — this is the point of the question: releasing the TFL alone doesn't hold. It's stiff because it's doing a job nobody else is doing. Take the tension away without giving the glute medius back its role and the TFL simply resumes duty within days. You release it and then immediately activate the glutes, so the nervous system has something else to use.`,
  [
    k('The TFL flexes, abducts and internally rotates the hip', 'flex', 'abduct', 'internal rotation|internally rotate'),
    k('The gluteus medius and minimus are commonly weak or inhibited', 'glute|gluteus medius|minimus', 'weak|inhibit|underactive|not working'),
    k('So the TFL takes over their job — synergistic dominance', 'take over|synergistic|dominance|compensat|does the job|substitute|instead'),
    k('Prolonged sitting keeps it chronically shortened', 'sitting|sit|shorten|flexed|desk|all day'),
    k('Being small and constantly overworked, it develops trigger points', 'small|overwork|constantly|beyond capacity|trigger point|sore|fatigue'),
    kb('It contributes to ITB tension, lateral knee pain and knee valgus', 'it band|itb|iliotibial|lateral knee|valgus|knee pain'),
    kb('Releasing it without activating the glutes will not hold', 'release|activate|glute|won\'t hold|come back|address the cause|both'),
  ],
  { verify: TX });

q(12, 'u12-5',
  'What are the most common underactive muscles throughout the body? Explain why you think problems in these muscles are so widespread.',
  `Most commonly underactive:
• Gluteus maximus
• Gluteus medius and minimus
• The deep hip external rotators
• The deep core — transverse abdominis, multifidus, pelvic floor, and the diaphragm in its stabilising role
• Lower and middle trapezius
• Serratus anterior
• Deep cervical neck flexors (longus colli and capitis)
• The posterior rotator cuff — infraspinatus and teres minor
• Tibialis posterior and the intrinsic foot muscles

Why so widespread:

Prolonged sitting. Hours a day with the hips flexed keeps the glutes lengthened, unloaded and literally compressed — sat on. The hip flexors sit short at the same time and reciprocally inhibit the glutes. The body downregulates what it doesn't use.

Desk and phone posture. Head forward, shoulders rounded, thoracic spine flexed. That holds the lower and middle trapezius, serratus anterior and deep neck flexors in a lengthened position — locked long — where they're mechanically disadvantaged and progressively inhibited, while the upper trap, levator, pecs and suboccipitals shorten and dominate.

Footwear. Cushioned, supportive, elevated-heel shoes do the arch's job for it, so the intrinsic foot muscles and tibialis posterior stop being recruited. A foot that never has to support itself won't.

The absence of the movements we're built for. We don't squat to rest, walk on uneven ground, carry loads, hang, or get up and down off the floor. These muscles evolved for exactly those tasks and are simply never asked to work.

Pain and injury history. Any joint effusion or pain reflexively inhibits the surrounding musculature — arthrogenic inhibition — and it doesn't switch back on when the pain stops. People return to activity when it stops hurting, not when the muscle is working again, so the inhibition persists for years.

Training habits. Machine-based, seated, supported exercise removes exactly the stabilising demand these muscles exist for, and most people train the muscles they can see.

The connecting theme, and the useful part: nearly all of these are locked long rather than locked short. They feel tight — clients constantly want to stretch their glutes and upper backs — but they're already over-lengthened. They need activation and strengthening in their shortened range, not stretching, and their short overactive antagonists are what needs the soft tissue work.`,
  [
    k('Gluteus maximus, medius and minimus', 'glute|gluteus'),
    k('Deep core — transverse abdominis, multifidus, pelvic floor', 'transverse abdominis|tva|multifidus|pelvic floor|deep core|core'),
    k('Lower and middle trapezius, and serratus anterior', 'lower trap|middle trap|trapezius', 'serratus'),
    k('Deep neck flexors', 'deep neck|neck flexor|longus|cervical'),
    k('Intrinsic foot muscles / tibialis posterior', 'foot|intrinsic|tibialis posterior|arch'),
    k('Prolonged sitting keeps them lengthened and unloaded', 'sitting|sit|desk|sedentary|lengthen|unload|inactive'),
    k('Posture holds them long — locked long, weak and inhibited', 'locked long|lengthen|posture|forward head|rounded|inhibit|disadvantage'),
    k('Injury and pain reflexively inhibit them and it persists', 'injury|pain|inhibit|arthrogenic|swelling|history|shut down'),
    kb('Modern footwear shuts down the foot muscles', 'shoe|footwear|cushion|support|arch'),
    kb('They need activation, not stretching', 'activation|strengthen|not stretch|don\'t stretch|activate'),
  ],
  { verify: TX });

q(12, 'u12-6',
  'How does proximal stability create distal mobility? Give a specific example you have encountered in your career.',
  `Mechanism. A muscle can only move a limb effectively if it has something solid to pull against — muscles work from a fixed proximal attachment. If the proximal segment (core, pelvis, scapula, ribcage) is unstable, two things happen. First, the muscle's origin moves when it contracts, so force is lost and the movement is inefficient. Second, and more importantly, the nervous system will not permit full, fast or forceful movement from an uncontrolled base — it restricts range as a protective strategy and generates protective tension distally. The distal joint then has to create its own stability by stiffening, and stiffness is the opposite of mobility.

Give the proximal segment stability and both problems resolve: the muscle has a firm base to pull from, and the nervous system no longer needs to guard, so it releases the restriction. The range was there the whole time — it was being withheld.

This is also why the ordering of the whole course runs proximal to distal: breathe, brace, align the pelvis, stabilise the trunk, then work on the limbs.

Specific example. A client presenting with limited shoulder flexion — about 150° of overhead reach, with obvious rib flare and lumbar extension to get there — who had been stretching her lats and doing doorway pec stretches for months with no change. Rather than stretching anything, we spent five minutes supine getting 360° diaphragmatic breathing with the ribs down, then added a serratus activation drill to give the scapula a stable base on a properly positioned ribcage. Re-tested her overhead reach immediately: close to 180°, with the ribs staying down. Nothing lengthened in five minutes — the proximal stability simply let the nervous system release the range it had been withholding.

Two other versions of the same thing you'll see constantly: the "tight hamstrings" client who can't touch their toes, who gains several inches immediately after being taught to brace and control the pelvis; and the client whose ankle dorsiflexion improves after glute and pelvic stability work, with no ankle mobilisation at all.

The general tell: if a restriction improves immediately after a stability drill, it was never a tissue restriction. Nothing gets longer in five minutes.`,
  [
    k('Muscles need a stable proximal base to pull against', 'stable base|proximal|fixed|anchor|pull against|foundation|origin|leverage'),
    k('Without stability the nervous system restricts distal range as protection', 'nervous system|restrict|limit|protect|guard|won\'t allow|protective tension'),
    k('Providing proximal stability releases the distal restriction', 'provide|give|restore|release|improve|free|allow'),
    k('A specific example from practice', 'example|client|i had|saw|experience|case'),
    k('Immediate improvement proves it was neural, not tissue length', 'immediate|right away|five minutes|nothing.*longer|neural|not tissue|instantly'),
  ],
  { verify: TX });

q(12, 'u12-7',
  'What adjustment(s) should you make if your client is unable to perform the hard style plank as described?',
  `The hard-style plank is a maximal-tension isometric: neutral spine, ribs down, pelvis slightly posteriorly tilted, glutes and quads and abs braced hard, breathing maintained. It's a short, high-effort hold — quality of position, not duration.

If the client can't hold it as described, regress rather than let them accumulate time in a compensated position:

Change the angle. Elevate the hands onto a bench, box or wall. The more vertical the body, the less load through the trunk. This is the first and best regression because the pattern is unchanged — only the demand drops — and you can progress by lowering the surface a little at a time.

Drop to the knees, keeping identical spinal position, ribs down and full-body tension. Not a soft knee plank — the same intent, less lever.

Shorten the hold. Ten seconds of genuinely maximal tension in a perfect position beats forty seconds of sagging. Then use multiple short sets — five sets of 10 seconds rather than one long one.

Regress out of the plank entirely if position still can't be held. Go to a supine 90/90 dead bug or a supine breathing-and-bracing drill, where the floor gives feedback about the low back and the client can find ribs-down and a neutral pelvis with no load at all. Build the position first, then reintroduce the plank.

Add tactile feedback. A hand on the lower back, or a dowel along the spine, so the client can feel the arch they can't see. Cue "ribs down," "tuck your tailbone slightly," "squeeze your glutes."

Fix the breathing. Many clients fail the hard-style plank because they hold their breath and then run out. If they can't brace and breathe simultaneously, that's the actual deficit — go back to bearing down.

The rule underneath all of it: never let them hold a plank in lumbar extension to hit a time target. Time in a compensated position is practice of the compensation, and the nervous system potentiates whatever it repeats. Stop the hold the moment position is lost.`,
  [
    k('Elevate the hands onto a bench, box or wall to reduce the load', 'elevat|bench|box|wall|incline|raise|hands up|higher'),
    k('Drop to the knees while keeping the same spinal position and tension', 'knee|knees down|from the knees'),
    k('Shorten the hold time and use more short sets', 'shorter|10 second|less time|reduce time|multiple sets|shorter hold|break'),
    k('Regress to a dead bug or supine bracing drill to build the position first', 'dead bug|supine|floor|regress|easier|build|90 90|breathing drill'),
    k('Use tactile feedback and cue ribs down / posterior tilt', 'tactile|hand|dowel|feedback|ribs down|tuck|cue|feel'),
    k('Quality of position matters more than duration — stop when position is lost', 'quality|position|not duration|stop|lose position|rather than time|form'),
  ],
  { verify: TX });

q(12, 'u12-8',
  'What is the purpose of using a mini-band and cueing the client to "pull the elbow toward the hips" during the modified side plank?',
  `Two separate purposes, working on the two ends of the lateral chain simultaneously.

The mini-band — placed around the thighs or above the knees — gives the top leg something to abduct and externally rotate against. That actively recruits the gluteus medius, minimus and the deep external rotators, which are the commonly inhibited frontal-plane hip stabilisers. Without the band, a side plank is largely a passive hold on the down side; with it, the client is producing hip abduction force at the same time as holding the position, so you get pelvic stability being actively trained rather than just endured. It also gives constant external proprioceptive feedback about where the hip should be.

"Pull the elbow toward the hips" — this is an external cue that recruits the latissimus dorsi and the lateral trunk (obliques and QL), and crucially it drives scapular depression and posterior tilt on the supporting side. That activates the serratus anterior and lower trapezius and stops the two faults that ruin a side plank: the shoulder shrugging up toward the ear with upper trap dominance, and the scapula winging or the client sinking down into the shoulder joint. Instead of hanging on a passive shoulder, the client actively packs and supports it.

Together they connect the chain. The band stabilises the pelvis from the hip, the elbow cue stabilises the shoulder girdle from above, and the trunk between them must hold neutral. The client learns to hold the shoulder, trunk and hip as a single connected lateral unit — which is precisely the frontal-plane control that's missing in people with knee valgus, pelvic drop in gait, and lateral trunk shift under load.

Both are also external cues by design: attention goes to the band and to the elbow, not to "squeeze your glute" or "engage your lat."`,
  [
    k('The mini-band resists hip abduction, activating the glute medius and minimus', 'band', 'abduct|glute|medius|minimus|external rotat|hip stabiliz'),
    k('That trains active pelvic/frontal-plane stability rather than a passive hold', 'active|pelvic|frontal plane|stability|rather than passive|not just holding'),
    k('"Pull the elbow toward the hips" activates the lat and lateral trunk', 'lat|latissimus|oblique|lateral trunk|quadratus|ql|side'),
    k('It drives scapular depression and posterior tilt, preventing shrugging or winging', 'scapula|depress|posterior tilt|shrug|winging|serratus|lower trap|packed'),
    k('Together they connect shoulder, trunk and hip as one lateral unit', 'connect|whole chain|one unit|together|shoulder.*hip|lateral chain|integrated'),
  ],
  { verify: 'The specific intent of this drill is course-specific — confirm the rationale in the main text.' });

q(12, 'u12-9',
  'What is the benefit of using a resistance band during a reverse goblet lunge? What compensation would you see that would be improved by squeezing a ball between the elbows?',
  `The resistance band adds an external force the client has to actively resist, which turns a fairly passive lunge into a stability task. Depending on the set-up, the band pulls the client forward or pulls the front knee medially, so they must produce continuous force against it throughout the rep — recruiting the glutes and the frontal- and transverse-plane hip stabilisers rather than just moving up and down in the sagittal plane. It also gives constant proprioceptive feedback about knee position, so knee valgus is both resisted and made obvious to the client, and it gives the nervous system a clear external target to work against, which is a more effective cue than any instruction you could give.

Squeezing a ball between the elbows addresses the compensation of the ribcage flaring and the trunk extending — the elbows drifting apart and out, the shoulders shrugging up, the ribs lifting and the low back arching as the client descends. It's the open-scissors pattern showing up inside the lunge.

Squeezing the ball engages the anterior core and the shoulder adductors (pecs and lats), which pulls the ribs down and pins the elbows in against the body. The trunk stays stacked — ribcage over pelvis — rather than extending, and the goblet load stays close to the body where the lever arm is short. It's a single external cue that fixes rib flare, lumbar extension and shoulder elevation at once, without you having to say any of those words.`,
  [
    k('The band provides an external resistance the client must actively resist', 'band', 'resist|against|external|force|active|pull'),
    k('It increases the demand on the glutes and hip stabilisers', 'glute|hip|stabiliz|abduct|external rotat|frontal plane'),
    k('It gives proprioceptive feedback about knee position and reduces valgus', 'feedback|proprioce|knee position|valgus|track|awareness|cue'),
    k('The ball between the elbows corrects rib flare and trunk extension', 'rib flare|ribs|extension|arch|trunk|lumbar|open scissors'),
    k('It engages the anterior core and keeps the ribcage stacked over the pelvis', 'core|anterior|ribs down|stack|neutral|pull.*down|abdominal'),
    kb('It also stops the shoulders shrugging and keeps the load close', 'shrug|shoulder|elbow|close|tight|lever'),
  ],
  { verify: 'The specific compensation this cue targets is course-specific — confirm against the main text.' });

q(12, 'u12-10',
  'How can a mini-band that\'s placed above the knees help a client who suffers from pain in one or both knees?',
  `The band pulls the knees inward, so the client has to actively push out against it throughout the movement. That does several things at once:

It facilitates the gluteus medius, minimus and the deep hip external rotators — the muscles that control femoral internal rotation and adduction, and the ones most reliably weak or inhibited in clients with knee pain.

Activating them corrects knee valgus. The femur stops rotating in and adducting, so the knee tracks over the second toe instead of drifting medially.

That realignment directly reduces the mechanical causes of the pain:
• The Q-angle decreases, so the patella tracks properly in the trochlear groove instead of being pulled laterally — less patellofemoral compression, less lateral facet loading, less anterior knee pain.
• Tensile strain on the ACL and MCL drops.
• Compression of the medial meniscus and lateral compartment reduces.
• ITB tension falls as the TFL stops having to do the glute medius's job.

It also serves as a constant external cue. The client doesn't have to remember anything — the band reminds them where the knee should be on every single rep, and it's a proprioceptive input rather than an instruction, which makes it far more effective and means the correct pattern is reinforced every repetition rather than only when you speak.

And there's an immediate diagnostic benefit: if the client's knee pain drops as soon as the band goes on, you've confirmed within one rep that the pain is driven by frontal-plane control rather than by tissue pathology — which tells you what to train and gives the client an immediate, convincing demonstration.

Worth noting the caveat: it treats the symptom's mechanism, not the cause. Use the band to get pain-free loading now, while you build the actual glute strength and motor control that eventually make the band unnecessary.`,
  [
    k('The band pulls the knees in, so the client must push out against it', 'push out|press out|against|resist|pull.*in|abduct'),
    k('This activates the gluteus medius, minimus and hip external rotators', 'glute|gluteus medius|minimus|external rotator|hip'),
    k('It corrects knee valgus / femoral internal rotation and adduction', 'valgus|internal rotation|adduction|track|femur|alignment'),
    k('That reduces patellofemoral stress and the Q-angle', 'patellofemoral|patella|q angle|tracking|compress|kneecap'),
    k('It reduces strain on the ACL, MCL and meniscus', 'acl|mcl|meniscus|ligament|strain|stress'),
    k('It acts as a constant external cue reinforcing the pattern every rep', 'cue|external|reminder|feedback|every rep|proprioce|constant'),
  ],
  { verify: TX });

q(12, 'u12-11',
  'Explain how you will know that your client is performing the lateral step or monster walk correctly.',
  `You know it's correct when all of the following hold:

Band tension never goes slack. It stays loaded throughout — both on the step out and on the controlled return. Most clients step out well and then let the trailing leg snap in, which is the half of the rep that actually matters.

The feet stay pointing straight ahead. No toe-out, because turning the feet out lets the client fake abduction by externally rotating the whole leg.

The knees stay over the feet with a visible gap maintained. The knees never dive inward, especially on the trailing leg as it comes across.

The movement is initiated from the hip. You should see hip abduction driving the step — not the trunk leaning away, not the pelvis hiking, and not the leg being swung out by momentum.

The trunk stays upright and quiet. Shoulders level, no side-to-side sway, no rotation. If the client's upper body is swaying, the hips aren't doing the work.

The pelvis stays level. No hip drop on the swing side, no rotation of the pelvis.

The client stays in a slight athletic stance — hips back, knees soft — rather than standing tall. Standing upright takes tension off the glutes and turns it into a walking exercise.

Steps are equal in length in both directions, and equal side to side.

And the confirming subjective check: they should feel it in the side of the hip — the glute medius region. If they report feeling it in the low back, the front of the hip or the TFL, or the outside of the knee, they're compensating and you should regress: lower the band tension, shorten the step, or take them back to a side-lying clam or a supported version until the right muscle is doing the work.

That last check is the most useful one in practice, because a client can look approximately correct and still be entirely TFL-driven — and only they can tell you where they feel it.`,
  [
    k('Band tension stays constant — it never goes slack', 'tension|slack|constant|maintained|loaded|never loose'),
    k('Feet stay pointing straight ahead — no toe-out', 'feet|toes|straight|forward|no turn out|not turned out'),
    k('Knees stay over the feet with a gap — no inward collapse', 'knee|gap|over the feet|don\'t cave|no valgus|track|apart'),
    k('The trunk stays upright and quiet — no leaning or swaying', 'trunk|upright|no lean|no sway|still|quiet|torso'),
    k('The pelvis stays level — no hip hike or drop', 'pelvis|level|hip drop|hike|even|no rotation'),
    k('They stay in a slight athletic squat position, not standing tall', 'athletic|squat|hips back|knees bent|soft|partial|not standing tall'),
    k('They feel it in the side of the hip / glute, not the low back or TFL', 'side of the hip|glute|medius|feel it', 'not.*back|not.*tfl|not.*front|low back|quad'),
  ],
  { verify: TX });

q(12, 'u12-12',
  'During the postural stability hold with head movement, explain how you will cue a client during the most restricted phases of cervical rotation.',
  `The drill asks the client to hold a stable postural position while rotating the head, so the whole point is that the neck moves and nothing else does. In the restricted part of the range, that separation is exactly what breaks down.

How I'd cue it:

Slow down approaching the restriction and pause there. "Come to where it starts to feel tight, stop, and stay." Speed hides restriction; the client rushes past it by recruiting the trunk.

Add a long exhale in the restricted position. "Stay there and breathe out slowly — all the way out." A full exhale reduces protective tone and reliably gains a few degrees, and it stops the breath-holding that accompanies effort.

Isolate the neck explicitly. "Only your head moves — everything from your shoulders down stays completely still." The compensation of choice is rotating the trunk or shifting the shoulders to fake range, so name what must not move.

Let the eyes lead. "Look where you're turning — send your eyes first and let your head follow." This is an external cue and it reliably improves cervical rotation, because the vestibulo-ocular and cervical systems are coupled.

Keep the neck long and the chin level. "Grow tall through the top of your head, then turn." Clients poke the chin forward to gain apparent rotation, which just extends the upper cervical spine and blocks the C1–C2 rotation you're after — remember roughly half of cervical rotation comes from that segment.

Stay within controlled range and repeat. "Only go as far as you can hold everything else still." Don't force past the restriction; work at the edge, return, repeat. The range typically improves over several reps within the same set, and that improvement is your test-retest.

If the restriction doesn't change, that's information: stiff suboccipitals are the usual culprit, and the drill is telling you the client needs the cervical rotation with towel corrective or suboccipital soft tissue work before this will progress.`,
  [
    k('Slow down and pause at the restricted range', 'slow|pause|stop|hold|come to|edge'),
    k('Use a long exhale in the restricted position to gain range', 'exhale|breathe out|breath|breathing'),
    k('Cue that only the head moves — everything else stays still', 'only.*head|nothing else|body still|don\'t rotate.*trunk|isolate|shoulders still'),
    k('Let the eyes lead the movement', 'eyes|look|gaze|vision'),
    k('Keep the neck long and the chin level — no chin poke', 'chin|long neck|tall|neutral|poke|level|grow tall'),
    k('Work only within controlled range and repeat rather than forcing', 'controlled|don\'t force|within|repeat|gradual|not past|only as far'),
  ],
  { verify: TX });

q(12, 'u12-13',
  'What area of the upper body should your client feel working during the wall elbow walk with band? What is the most common compensation you\'ll see at the ribcage?',
  `Where they should feel it: the serratus anterior — the side of the ribcage, under and just below the armpit — and the lower trapezius, between and below the shoulder blades. Those are the scapular upward rotators, and the whole purpose of the drill is to make them do the work of elevating the arms. The band adds resistance to keep the shoulders in some external rotation and abduction, so the posterior cuff will feel it too.

Where they should not feel it: the top of the shoulder and the neck. If the client reports the upper trapezius, they've shrugged and the drill has become the thing you were trying to avoid.

The most common compensation at the ribcage: rib flare. As the arms travel up the wall, the client extends the thoracic and lumbar spine and lets the ribcage lift and flare forward, so the arms get higher without the scapula or shoulder having produced the range. It's the same substitution as in the overhead press — borrowing from the spine because the shoulder can't supply it — and it defeats the purpose entirely, since the drill exists to train the scapula.

Cue it with "ribs down — exhale as you walk the elbows up, and keep them down," and regress the range: the arms only go as high as the client can keep the ribcage stacked over the pelvis. That height is their working range and it'll increase over time.

Other compensations to watch: shrugging into the upper trap, the head poking forward, the band going slack as the elbows drift together, and the low back arching away from the wall.`,
  [
    k('They should feel the serratus anterior — the side of the ribcage', 'serratus', 'side|ribcage|rib cage|under the arm|armpit'),
    k('And the lower trapezius', 'lower trap|lower trapezius|mid trap|between the shoulder blades'),
    k('Not the upper trapezius or the neck', 'not.*upper trap|not.*neck|shouldn\'t feel|upper trap|shrug'),
    k('The most common ribcage compensation is rib flare', 'rib flare|flare|ribs.*up|ribs lift|ribcage'),
    k('Accompanied by thoracic/lumbar extension to get the arms higher', 'extension|arch|low back|extend|thoracic|lumbar|higher'),
    kb('Cue "ribs down" and exhale, and reduce the range', 'ribs down|exhale|reduce|range|only as high|regress'),
  ],
  { verify: 'The intended target and common compensation for this drill are course-specific — confirm against the main text.' });

q(12, 'u12-14',
  'What common scapular dysfunction is improved with the plank roll? How will you know whether your client is performing it correctly?',
  `The dysfunction: scapular winging — the medial border of the scapula lifting off the ribcage — caused by poor serratus anterior function and the loss of scapular protraction and upward rotation control. The plank roll trains the serratus to hold the scapula flat against the ribcage while the trunk is loaded and rotating, which is a much more functional demand than a static hold.

How you know it's being done correctly:

The scapulae stay flat against the ribcage throughout. No winging at any point, including through the rotation — that's the primary criterion, and it's what you're watching for.

The client keeps pushing the floor away. Active protraction is maintained, so the upper back stays slightly rounded rather than the client sinking down between their shoulder blades. Sinking is the failure of exactly the muscle you're training.

The ribcage and pelvis rotate together as one unit. The trunk turns as a block rather than the client twisting segment by segment, and the hips neither sag toward the floor nor pike up.

Neutral spine is maintained. No lumbar arch, no rib flare.

The head stays neutral and in line with the spine — no chin poke, no looking up.

The movement is slow and controlled with no momentum, at an even tempo in both directions and equal on both sides.

The client keeps breathing throughout.

And subjectively: they should feel it around the ribcage and under the armpit — serratus — and in the trunk, not in the top of the shoulder or the low back.

If winging appears, or they sink between the shoulder blades, stop and regress: perform it from the knees, or with the hands elevated on a bench, or shorten the range of rotation until the scapula stays controlled.`,
  [
    k('It addresses scapular winging / poor serratus anterior control', 'winging|wing|serratus', 'scapula|protraction|control'),
    k('The scapula must stay flat against the ribcage throughout', 'flat|against the ribcage|no winging|stay down|controlled'),
    k('The client keeps pushing the floor away — protraction maintained', 'push.*floor|press|protract|round|don\'t sink|upper back'),
    k('The trunk rotates as one unit, hips neither sagging nor piking', 'one unit|together|block|hips|sag|pike|as a whole'),
    k('Neutral spine is maintained with no lumbar arch or rib flare', 'neutral|arch|low back|rib flare|spine'),
    k('It is slow and controlled with no momentum, and they keep breathing', 'slow|controlled|no momentum|breathe|breathing|even'),
  ],
  { verify: 'The specific dysfunction targeted by this drill is course-specific — confirm against the main text.' });

q(12, 'u12-15',
  'What is the purpose of the downward dog exercise? What modification will you make if the client has an injured wrist?',
  `Purpose. Downward dog is an integrative, closed-chain position that demands several things simultaneously — which is exactly why it's used late in a sequence rather than early:
• Shoulder flexion / overhead arm elevation with scapular upward rotation, under load.
• Thoracic extension.
• Hip flexion with the pelvis able to stay in relative anterior tilt / neutral rather than tucking.
• Hamstring length.
• Ankle dorsiflexion and calf lengthening.
• And through all of it, trunk and scapular stability, since it's weight-bearing.

So its real purpose is integration and testing: it takes the mobility you've restored piece by piece with individual correctives and demands the client express it all at once, in a loaded, closed-chain position. It's simultaneously a mobility drill and an assessment — every exercise is a test — and where a client breaks position tells you which link is still the limitation.

Modification for an injured wrist. The problem is wrist extension under load, so remove that:
• Perform it on the forearms — dolphin pose / forearm downward dog. Keeps essentially all of the shoulder, thoracic, hamstring and calf demand and removes the wrist entirely. This is usually the best option.
• Use push-up handles, parallettes or dumbbells so the wrist stays neutral rather than extended, with the load through a closed fist.
• Elevate the hands onto a bench, box or the wall. This reduces both the angle of wrist extension and the proportion of body weight going through the arms. A wall-supported version — hands on the wall, hinging at the hips — removes almost all wrist loading while keeping the shoulder and hip work.
• Place a folded towel or a wedge under the heel of the hand to reduce the extension angle.

And if the wrist injury is acute, undiagnosed or painful at rest, that's a referral before it's a modification.`,
  [
    k('It combines shoulder flexion and scapular upward rotation under load', 'shoulder|overhead|arm elevation|flexion|scapula|upward rotation'),
    k('With thoracic extension', 'thoracic|t spine|extension|upper back'),
    k('With hip flexion, hamstring length and ankle dorsiflexion', 'hip|hamstring|calf|ankle|dorsiflexion'),
    k('It is a closed-chain integration drill and a test of restored mobility', 'closed chain|weight bearing|integrat|test|assess|combine|all together'),
    k('For an injured wrist: perform it on the forearms (dolphin)', 'forearm|elbow|dolphin'),
    k('Or use handles/parallettes to keep the wrist neutral, or elevate the hands', 'handle|parallette|dumbbell|neutral|elevat|bench|wall|box|wedge|towel'),
  ],
  { verify: TX });

q(12, 'u12-16',
  'What is the purpose of performing the Y raise with the client\'s trunk resting on a Swiss ball? What instructions or cues will you use if the client shrugs his or her shoulders?',
  `Purpose. The Y raise trains the lower trapezius — with the middle trap and serratus anterior — which are the scapular upward rotators and depressors, and among the most reliably inhibited muscles in anyone who sits. The "Y" position specifically, with the arms overhead at roughly 120–135° and the thumbs up, is the position that biases the lower trap and minimises the upper trap's contribution.

Why the Swiss ball. It supports the trunk, so the client doesn't have to stabilise their spine against gravity and can devote their full attention to the scapular pattern — which matters because motor learning is attention-dependent and you're teaching a muscle they can't currently find. It also lets the arms hang freely below the trunk so you get full range, and it permits some thoracic extension, unlike lying flat on a bench.

Cues if the client shrugs:
• "Keep your shoulders away from your ears — long neck." Establish the position before the movement.
• "Slide your shoulder blades down into your back pockets first, then lift your arms." Sequencing the depression before the elevation is the single most useful correction here.
• "Lead with your thumbs, not your shoulders."
• "Exhale as you lift and keep your ribs down."

And the adjustments, which matter more than the words:
• Reduce the range. Only lift as high as they can go without shrugging — that height is their working range, and it will increase.
• Remove the load entirely. Most people should do this with no weight at all; even 2 kg is enough to recruit the upper trap in someone whose lower trap doesn't work.
• Slow the tempo, and reduce the reps. Shrugging late in a set is fatigue, so stop at the point quality drops rather than finishing the number.
• Give tactile feedback — a light touch on the upper trap: "don't let this tighten under my fingers."
• If they still can't, regress: prone on the floor or on an incline bench with a shorter range, or an isometric hold in the bottom position to find the pattern before adding movement.

The principle throughout: never let them complete reps by shrugging. A shrugged rep trains the upper trap dominance you're trying to eliminate.`,
  [
    k('It targets the lower trapezius (and mid trap / serratus)', 'lower trap|lower trapezius|mid trap|middle trap|serratus'),
    k('The Y position biases the lower trap and minimises upper trap involvement', 'y position|120|135|thumbs up|overhead|bias|minimize|minimise|upper trap'),
    k('The ball supports the trunk so the client can focus on the scapular pattern', 'support|trunk|ball|focus|attention|don\'t have to stabilize|isolate'),
    k('Cue "shoulders away from your ears" / "shoulder blades down first"', 'away from.*ears|long neck|shoulder blade.*down|back pocket|depress|down first'),
    k('Reduce the range and the load so they can perform it without shrugging', 'reduce|range|only as high|no weight|lighter|less load|regress'),
    kb('Use tactile feedback on the upper trap and slow the tempo', 'tactile|touch|finger|slow|tempo|fewer reps|stop'),
  ],
  { verify: TX });

q(12, 'u12-17',
  'What is the most common compensation you\'ll see in the sphinx with reach exercise? Why is it important to avoid that compensation, and how will you cue the client to correct it?',
  `The most common compensation: lumbar hyperextension with rib flare. Instead of getting the movement from the thoracic spine, the client arches the low back — the belly sags toward the floor, the ribs flare forward, and the pelvis tips into anterior tilt. Secondary versions include shrugging the reaching shoulder and rotating the pelvis to help the reach.

Why it matters:
• The entire point of the drill is thoracic extension and rotation with scapular control. If the motion comes from the lumbar spine, the client gets zero of the intended thoracic mobility — the exercise has been performed with none of its purpose achieved.
• Worse, it actively rehearses the exact substitution you're trying to eliminate. Lumbar extension standing in for thoracic extension is the fault behind rib flare in the overhead press, the open scissors pattern, and lumbar extension in a squat. Every rep done this way potentiates it.
• It loads the lumbar facet joints in end-range extension, repeatedly — a genuine source of low back pain.
• And it gives you false information: the client appears to have gained range when nothing changed at the thoracic spine.

Cues:
• "Pull your belly button up off the floor and keep it there." The single most effective cue for this fault.
• "Ribs down — knit your ribs toward your hips."
• "Squeeze your glutes to keep your pelvis tucked underneath you."
• "The movement happens between your shoulder blades, not in your low back."
• "Reach long, not high — think about reaching away from yourself."

And the adjustments: reduce the range of the reach to whatever the client can do without the low back moving, put a hand on their lower back or a foam roller under the hips so they get tactile feedback about the arch they can't see, and slow it down. Range is worthless if it came from the wrong segment.`,
  [
    k('Lumbar hyperextension / arching the low back', 'lumbar|low back|arch|hyperextension|extend|sag'),
    k('With rib flare and anterior pelvic tilt', 'rib flare|ribs|anterior tilt|pelvis|belly'),
    k('The point is thoracic mobility — lumbar movement means none is achieved', 'thoracic|t spine|upper back|purpose|no benefit|instead of|not getting'),
    k('It rehearses the exact compensation you are trying to eliminate', 'reinforce|rehearse|practice|compensat|habit|worse|same fault'),
    k('It loads the lumbar facets in end-range extension', 'facet|lumbar|end range|stress|load|pain|injury'),
    k('Cue "belly button off the floor", "ribs down", "squeeze the glutes"', 'belly button|ribs down|glute|tuck|off the floor|knit'),
    kb('Reduce the range and use tactile feedback on the low back', 'reduce|range|shorter|tactile|hand|feedback|smaller'),
  ],
  { verify: 'The most common compensation for this drill is course-specific — confirm against the main text.' });

q(12, 'u12-18',
  'What position of arm elevation should be avoided during the scapular activation drill? Why should the exercise be performed at different levels of arm elevation?',
  `Position to avoid: the impingement range — approximately 90° of abduction in the frontal plane with the shoulder internally rotated. That's the classic painful arc, roughly 60–120° of abduction, and it's where the subacromial space is most compressed. Working there, especially with internal rotation, pinches the supraspinatus tendon and the subacromial bursa against the acromion. The combination of abduction in the frontal plane plus internal rotation is the specific thing to avoid; the same elevation in the scapular plane with external rotation is far safer.

Why perform the drill at different levels of arm elevation:

Scapular muscle activation is position-specific. The contributions of serratus anterior, lower trapezius and upper trapezius to upward rotation change substantially across the range — each has different leverage and a different length-tension relationship at 30°, at 90° and at 150°. Training at one angle only trains the pattern at that angle.

Motor learning is specific to the position it's trained in. This is the retention-and-transfer point from Unit 5: a skill learned in one context transfers imperfectly to others. A client can have perfectly good scapular control at 45° and lose it entirely at 120° — and 120° is where their shoulder actually hurts.

Real tasks happen through the whole range. Reaching a shelf, pressing overhead, putting on a jacket, throwing — these occur at every elevation, so control has to exist at every elevation for the improvement to transfer out of the gym.

And it lets you find the specific angle where control is lost. That angle is diagnostic — it tells you exactly where the client's deficit sits, and gives you a precise target and a precise re-test rather than a general one.`,
  [
    k('Avoid roughly 90° of abduction in the frontal plane with internal rotation', '90|ninety', 'internal rotation|internally rotated|frontal plane|abduction'),
    k('That is the impingement / painful arc position', 'impinge|painful arc|pinch|subacromial|60|120'),
    k('Scapular muscle activation and leverage change with the angle of elevation', 'position specific|different|angle|leverage|length tension|vary|change'),
    k('Motor learning is specific to the position trained', 'motor learning|specific|transfer|carry over|position|context'),
    k('Real tasks occur throughout the range, so control is needed at every elevation', 'real|daily|function|whole range|every|throughout|transfer|task'),
    kb('It identifies the specific angle at which control is lost', 'find|identify|where|specific angle|lose control|diagnostic'),
  ],
  { verify: 'The specific position to avoid is course-specific — confirm against the main text.' });

/* ============ UNIT 13 — SOFT TISSUE ASSESSMENTS AND CORRECTIVES ============ */

q(13, 'u13-1',
  'Considering the postural assessment from the sagittal plane view, what are the common compensations you\'ll see when a person has a slumped posture? What would you likely see with a person who has been in the military for many years?',
  `Slumped posture, viewed from the side against a plumb line through the ear, shoulder, greater trochanter and just anterior to the lateral malleolus:
• Forward head — the ear sits well anterior to the plumb line.
• Upper cervical extension with lower cervical flexion (the head has to tip back to keep the eyes level).
• Increased thoracic kyphosis.
• A depressed, internally rotated ribcage.
• Protracted, anteriorly tilted scapulae with internally rotated humeri.
• Posterior pelvic tilt with a flattened lumbar lordosis. (In the sway-back variant the pelvis translates forward and the trunk leans back, with a long kyphosis.)
• Often slightly hyperextended or flexed knees.

Long-term military posture — essentially the opposite pattern, and just as much a fault:
• Chest lifted and pushed out, with the ribcage flared and elevated.
• Excessive thoracic extension, so the normal kyphosis is reduced or flattened.
• Scapulae retracted and depressed, held there.
• Increased lumbar lordosis with anterior pelvic tilt.
• Often a forward head still present, with the upper cervical spine extended.
• Knees frequently hyperextended.

The key point is that "chest up, shoulders back" is not good posture — it's a rigid extension pattern with its own problems. It's the open scissors position held permanently: the ribs are flared away from the pelvis, so the anterior core is lengthened and can't generate intra-abdominal pressure, the diaphragm sits in a poor zone of apposition so breathing suffers, and the lumbar spine lives in extension. These clients are typically stiff into flexion and genuinely struggle to get their ribs down, which makes them harder to correct than slumped clients, not easier — they've been praised for their posture for decades and it feels correct to them.

Both patterns need the same first intervention: restore neutral by stacking the ribcage over the pelvis, via diaphragmatic breathing and bearing down.`,
  [
    k('Slumped: forward head', 'forward head|head forward|anterior|chin'),
    k('Slumped: increased thoracic kyphosis and rounded shoulders', 'kypho|round|thoracic|slouch|hunch'),
    k('Slumped: protracted, anteriorly tilted scapulae with internally rotated arms', 'protract|anterior tilt|scapula|internal rotation|shoulder forward'),
    k('Slumped: posterior pelvic tilt with a flattened lumbar curve', 'posterior tilt|flat|flatten|lumbar|tuck|reduced lordosis'),
    k('Military: ribcage flared and elevated, chest pushed out', 'flare|chest up|chest out|ribs up|elevated'),
    k('Military: excessive thoracic extension / reduced kyphosis', 'extension|extended|flat|reduced kypho|too straight|upright'),
    k('Military: increased lumbar lordosis with anterior pelvic tilt', 'lordosis|anterior tilt|arch|anterior pelvic'),
    kb('Military: scapulae held retracted and depressed', 'retract|depress|pulled back|squeezed'),
    kb('Both are faults — the military pattern is rigid extension, not good posture', 'both|not good|also a fault|problem|open scissors|rigid|stiff'),
  ],
  { verify: TX });

q(13, 'u13-2',
  'What are some common compensations you\'ll see at the feet and shoulders during the frontal plane postural assessment?',
  `At the feet, viewed from the front and behind:
• Excessive pronation with a collapsed medial arch — navicular drop.
• A valgus (everted) calcaneus, best seen from behind. The "too many toes" sign from behind indicates forefoot abduction with pronation.
• Feet turned out / externally rotated.
• Asymmetry — one foot more pronated than the other, which is extremely common and often relates to a pelvic rotation or leg-length difference.
• The opposite pattern: a supinated, high-arched, rigid foot with an inverted calcaneus.
• Hallux valgus / bunions, or clawed toes, both signs of long-standing mechanical fault.
• Loss of the tripod — weight sitting on the inside or outside border rather than distributed between the heel, the base of the first toe and the base of the fifth.

At the shoulders:
• Uneven shoulder heights — one elevated, one depressed. Note that the dominant side is often slightly lower and this can be normal.
• Scapular winging, unilateral or bilateral.
• Asymmetric scapular position — one more protracted, more downwardly rotated, or sitting further from the spine than the other.
• A lateral head tilt or a head shift toward one side.
• Asymmetric arm hang — a visibly different space between the arm and the trunk on each side, and often more of the palm visible on one side, indicating more humeral internal rotation.
• Asymmetric muscle bulk between sides.

Elsewhere in the frontal plane you'd also note lateral pelvic tilt or hip hike, knee valgus or varus, and a general lateral weight shift onto one leg.

The interpretive caution worth carrying: some asymmetry is normal in everyone, and a postural finding is a hypothesis, not a diagnosis. Static posture correlates poorly with pain. What makes a finding meaningful is whether it also shows up in movement — so treat the frontal-plane assessment as generating questions you then answer with the movement analysis, rather than as a list of things to fix.`,
  [
    k('Feet: excessive pronation with a collapsed arch', 'pronation|arch|collapse|flat|roll in|navicular'),
    k('Feet: everted / valgus calcaneus', 'calcaneus|heel|evert|valgus|rearfoot'),
    k('Feet: turned out, or asymmetric between sides', 'turn out|external rotation|toes out|asymmetr|one foot|uneven'),
    k('Shoulders: uneven shoulder heights', 'uneven|shoulder height|one higher|elevated|depressed|asymmetr'),
    k('Shoulders: scapular winging or asymmetric scapular position', 'wing|scapula|protract|asymmetr|position'),
    k('Shoulders: lateral head tilt or asymmetric arm hang', 'head tilt|tilt|arm hang|space|internal rotation|palm'),
    kb('Some asymmetry is normal — a postural finding is a hypothesis, not a diagnosis', 'normal|asymmetr.*normal|hypothesis|not.*diagnosis|confirm|movement'),
  ],
  { verify: TX });

q(13, 'u13-3',
  'Explain the components of ideal posture for a client sitting at a desk.',
  `From the ground up:
• Feet flat on the floor, or on a footrest, with the ankles roughly under the knees.
• Knees at about 90°, level with or slightly below the hips — a slight downward slope of the thigh is better than the knees sitting above the hips, which forces posterior pelvic tilt.
• Hips at roughly 90–100°, sitting on the ischial tuberosities with a neutral pelvis — neither tucked under nor excessively tilted forward.
• The natural lumbar lordosis maintained, supported by the chair's backrest or a small lumbar roll.
• The ribcage stacked over the pelvis — ribs down, not flared, and not slumped.
• Shoulders relaxed and back — neither shrugged toward the ears nor rounded forward.
• Elbows at about 90°, close to the body, with the forearms supported and the wrists in neutral rather than extended.
• Head balanced over the shoulders with the ears in line with the shoulders, cervical spine neutral, chin level — no forward head or chin poke.
• Monitor at roughly arm's length with the top of the screen at or slightly below eye level, so the head doesn't have to tip or crane. Two monitors should be arranged so the client isn't rotated toward one all day.
• Keyboard and mouse positioned so the arms don't have to reach forward or out to the side.
• Phone not cradled between ear and shoulder — that's a reliable route to a one-sided neck problem.

And the most important component, which is easy to underweight: the best posture is the next posture. No static position is good for hours, however well aligned. Prolonged sitting causes creep — the sustained load slowly deforms the connective tissue, which is why standing up after ninety minutes feels stiff and unstable. Sitting well for three hours is still three hours of one position.

So the practical prescription is: set the workstation up properly, then get up and move every 20–30 minutes. Change position, stand, walk to get water. Movement variety beats postural perfection, and for a desk-based client that advice will do more than any corrective you prescribe.`,
  [
    k('Feet flat on the floor', 'feet flat|feet.*floor|footrest|flat on the ground'),
    k('Knees at about 90°, level with or slightly below the hips', 'knee|90|ninety|level|below the hip|hip level'),
    k('Neutral pelvis sitting on the sit bones, with lumbar curve supported', 'neutral pelvis|sit bone|ischial|lumbar|lordosis|support|curve|roll'),
    k('Ribcage stacked over the pelvis, shoulders relaxed and back', 'ribcage|ribs|stack|shoulder|relax|back|not shrugged|not rounded'),
    k('Head over the shoulders, ears in line, chin level — no forward head', 'head|ear|over the shoulder|neutral|chin|forward head|aligned'),
    k('Monitor at arm\'s length with the top at or just below eye level', 'monitor|screen|eye level|arm.*length|height'),
    k('Elbows about 90°, close to the body, wrists neutral', 'elbow|90|wrist|neutral|close|supported'),
    k('The best posture is the next one — get up and move every 20–30 minutes', 'move|change position|get up|20|30|regular|break|next posture|no static'),
  ],
  { verify: TX });

q(13, 'u13-4',
  'Explain which muscles are stiff, and which muscles are weak/inhibited, when a person has the upper crossed syndrome. What will you do if you can\'t cue clients into the correct posture?',
  `Upper crossed syndrome is Janda's pattern: two diagonals crossing at the neck and shoulder region, one of stiff/overactive muscles and one of weak/inhibited muscles.

Stiff and overactive (short):
• Upper trapezius
• Levator scapulae
• Sternocleidomastoid and the scalenes
• Suboccipitals
• Pectoralis major and pectoralis minor
• Latissimus dorsi

Weak and inhibited (long):
• Deep cervical neck flexors — longus colli and longus capitis
• Lower and middle trapezius
• Serratus anterior
• Rhomboids

The diagonals: one line runs from the upper traps and levator through to the pecs; the crossing line runs from the deep neck flexors through to the mid and lower traps. The resulting posture is forward head, increased cervical lordosis, thoracic kyphosis, and protracted, anteriorly tilted, elevated scapulae with internally rotated humeri.

If you can't cue the client into the correct posture:

That failure is diagnostic — it tells you this is a tissue restriction, not a motor control problem. A client who can achieve the position when cued has a control problem; a client who physically cannot has a mobility problem, and no amount of better cueing will fix it. So stop cueing and regress:

1. Address the stiff tissue first. Soft tissue work and mobility for pec major and minor, lats, upper trap, levator and the suboccipitals.
2. Restore thoracic extension — foam roller extensions, quadruped t-spine rotation.
3. Restore ribcage position with diaphragmatic breathing and bearing down, since a flared or depressed ribcage makes the scapular position unachievable regardless of scapular strength.
4. Then reduce the demand and try again: change the position (supine on the floor, or standing against a wall, so the surface gives feedback), reduce the range you're asking for, use tactile cues, and use an external cue rather than an internal one.
5. Once they can achieve the position, activate the inhibited muscles in it — deep neck flexor work, lower trap and serratus activation — so they can hold what you've given them. Mobility gained must be stabilised, or it won't hold.
6. Re-test.

The overall sequence: mobilise what's short, then activate what's long, then re-cue. And note that stretching the weak/inhibited group would make things worse — those muscles are locked long already.`,
  [
    k('Stiff: upper trapezius and levator scapulae', 'upper trap|trapezius', 'levator'),
    k('Stiff: pectoralis major and minor', 'pec|pectoralis'),
    k('Stiff: sternocleidomastoid, scalenes, suboccipitals', 'sternocleidomastoid|scm|scalene|suboccipital'),
    k('Weak: deep cervical neck flexors', 'deep neck|neck flexor|longus|cervical flexor'),
    k('Weak: lower and middle trapezius', 'lower trap|middle trap|mid trap'),
    k('Weak: serratus anterior and rhomboids', 'serratus|rhomboid'),
    k('If they cannot be cued into position, it is a tissue restriction — address that first', 'tissue|mobility|restriction|not motor control|soft tissue|mobiliz|address first|regress'),
    k('Do soft tissue and thoracic mobility work, then re-attempt the cue', 'soft tissue|foam roll|thoracic|t spine|mobility|then|retest|re cue'),
    kb('Reduce the demand — change position, use a wall or floor for feedback', 'wall|floor|supine|position|reduce|feedback|tactile'),
  ],
  { verify: TX });

q(13, 'u13-5',
  'What is the relationship between weak/inhibited deep neck flexors and stiff suboccipital muscles? What limitations occur at the cervical spine when the suboccipitals are stiff?',
  `The relationship is reciprocal and self-perpetuating — a classic tight/weak pairing.

The deep neck flexors (longus colli and longus capitis) flex and stabilise the upper cervical spine and hold the head over the shoulders. When they're weak or inhibited, the head drifts forward. To keep the eyes level and horizontal — a non-negotiable for the visual system — the upper cervical spine has to extend. That places the suboccipitals in a chronically shortened, continuously contracted position, so they become stiff, overactive and full of trigger points.

The loop then closes: stiff suboccipitals hold the upper cervical spine in extension, and via reciprocal inhibition they further inhibit the deep neck flexors, which lets the head drift further forward. Each side of the pattern reinforces the other, which is why neither responds well to being treated alone. You have to release the suboccipitals and activate the deep neck flexors — chin tucks / cervical nods — in the same session, or it re-establishes itself.

Limitations at the cervical spine when the suboccipitals are stiff:
• Loss of upper cervical flexion. The client can't nod or perform a proper chin tuck — they'll flex the whole neck instead of nodding at the occiput-C1 joint, which is the giveaway on assessment.
• Markedly restricted cervical rotation. This is the big one: the atlantoaxial joint (C1–C2) provides roughly half of all cervical rotation — about 45° of the 80–90° available to each side — and the suboccipitals cross it. Stiff suboccipitals block rotation directly at the segment responsible for most of it.
• Reduced side bending.
• Compensatory hypermobility at the lower cervical segments, which have to supply the motion the upper segments won't — a common source of lower cervical degeneration over time.
• Cervicogenic and tension-type headaches. The suboccipitals refer pain over the back and side of the head and behind the eye, and they're one of the most common sources of headache in desk-based clients.
• Possible dizziness or visual disturbance, since the suboccipitals have an exceptionally high density of muscle spindles and contribute heavily to head-position sense.`,
  [
    k('Weak deep neck flexors allow the head to drift forward', 'weak|inhibit', 'forward head|head forward|drift|anterior'),
    k('The upper cervical spine extends to keep the eyes level', 'extend|extension|upper cervical|eyes level|look forward|horizon|tip back'),
    k('That holds the suboccipitals short, so they become stiff and overactive', 'short|shortened|stiff|overactive|tight|contracted|trigger point'),
    k('Reciprocal inhibition — each reinforces the other in a self-perpetuating loop', 'reciprocal|inhibit|loop|cycle|reinforce|perpetuat|each other|vicious'),
    k('Stiff suboccipitals limit cervical rotation — C1–C2 provides about half of it', 'rotation', 'c1|c2|atlantoaxial|half|50|45'),
    k('They also limit upper cervical flexion / the chin tuck', 'flexion|nod|chin tuck|upper cervical'),
    kb('They cause cervicogenic / tension headaches', 'headache|cervicogenic|tension|refer'),
  ],
  { verify: TX });

q(13, 'u13-6',
  'Why is the overhead assessment used to determine whether the shoulder and t-spine correctives are helping your client?',
  `Because it's a single movement that simultaneously demands everything those correctives target, and it's fast, measurable and sensitive to change — which is exactly what a test-retest test needs to be.

What it requires all at once:
• Full glenohumeral flexion.
• Scapular upward rotation and posterior tilt.
• Thoracic extension, or at least enough to reach neutral.
• Ribcage and trunk stability to prevent lumbar compensation.

So if any of those is the limitation, the overhead assessment fails visibly. And if a corrective has genuinely improved any of them, the assessment improves immediately.

Why it works as a test:
• It's quick — a few seconds, so you can run it before and after every corrective without spending session time.
• It's easily and reliably measured: how far the arms get, whether they reach the ears, whether the ribs flare, whether the low back arches, whether both sides are symmetrical. You get an objective, repeatable result without equipment.
• It's sensitive. Small genuine changes show up, which is what you need to distinguish a corrective that worked from one that didn't.
• It's directly functional — reaching overhead is a real task the client actually needs, so improvement means something to them rather than being an abstract number.
• And it's a demonstration. The client feels the difference immediately, which builds the sense of competence that keeps them engaged, and convinces them the work is worth doing.

The logic underneath: if you apply a corrective and the overhead assessment improves right away, the corrective addressed the limitation and you keep it. If nothing changes, your hypothesis was wrong and you pick another one — now, rather than in six weeks. That's the observe → hypothesise → intervene → re-test loop, with the overhead assessment doing the work at both ends.`,
  [
    k('It requires everything the correctives target at once — GH flexion, scapular upward rotation, thoracic extension, trunk stability', 'shoulder flexion|glenohumeral|scapula|upward rotation|thoracic|t spine|trunk|all at once|everything'),
    k('It is fast and needs no equipment', 'quick|fast|seconds|simple|no equipment|easy'),
    k('It is objectively measurable and repeatable', 'measur|objective|repeat|same|reliable|consistent|how far'),
    k('It is sensitive to change, so improvement shows up immediately', 'sensitive|immediate|right away|shows|detect|change'),
    k('If it improves, the corrective worked; if not, change the corrective', 'improve|worked|didn\'t change|wrong|change|keep|discard|hypothesis'),
    kb('It is functional and the client can feel the difference themselves', 'functional|real|client.*feel|demonstrat|convince|motivat'),
  ],
  { verify: TX });

q(13, 'u13-7',
  'For the cervical rotation with towel corrective, why is one end of the towel pulled up while the other end is pulled down?',
  `Because that opposing pull creates a rotational force at a specific cervical segment rather than letting the motion be absorbed by whichever segments are already mobile.

The towel is wrapped around the neck at the level you want to mobilise. Pulling one end up and across while the other end pulls down and across produces two things:

A localised rotational glide at the target segment. The two opposing forces create a shear/rotary force at that level, directing the motion into the restricted segment specifically rather than distributing it along the whole cervical spine.

A stabilising block below the target level. One end of the towel effectively fixes the vertebra below, so the rotation is forced to occur above it. Without that, the client simply rotates through their already-hypermobile lower cervical segments and the stiff segment never moves — which is the default, and why unassisted rotation stretches so often fail to change anything.

Two secondary benefits:
• It's a passive assist. The towel takes up slack and provides part of the force, so the client can reach further into rotation with less muscular effort — and less effort means less guarding and protective tension.
• It gives proprioceptive input at the segment, which itself tends to reduce protective tone.

This matters because of where cervical rotation actually comes from: roughly half of it is at C1–C2. Generic neck stretching does very little for a stiff upper cervical segment, because the mid and lower cervical spine will happily supply the visible range. Localising the force is the whole point of the towel.`,
  [
    k('The opposing pull creates a rotational force at a specific segment', 'opposing|opposite|two direction|rotational|rotary|shear|specific|segment|level'),
    k('It localises the motion to the restricted segment', 'localiz|localis|specific|target|restricted|isolate|that level'),
    k('It stabilises / blocks the segment below so motion happens above it', 'stabiliz|block|fix|hold|below|above|prevent'),
    k('Otherwise the already-mobile segments absorb the movement', 'mobile|hypermobile|absorb|elsewhere|other segment|compensat|take up'),
    kb('It provides a passive assist so less effort and less guarding is needed', 'passive|assist|help|less effort|guard|relax|easier'),
  ],
  { verify: 'The rationale for this specific corrective is course-specific — confirm against the main text.' });

q(13, 'u13-8',
  'How will you determine whether your client has stiffness in the pectoralis major? For the chest opener exercise, what will you do if the client is unable to achieve the recommended position while lying on the floor?',
  `Assessing pec major stiffness. Have the client lie supine on the floor with the knees bent, ribs down and the low back flat — that last part is essential, because a client will happily arch their low back to create the appearance of range. Then:
• Bring the arms into a 90/90 position — shoulders abducted to 90°, elbows flexed to 90° — and see whether the backs of the upper arms, the elbows and the hands rest flat on the floor.
• And take the arms overhead into full flexion, seeing whether they reach the floor with the arms alongside the ears.

Normal length: the arms rest flat with no rib flare and no low back arching. If they can't reach the floor, or can only do so by flaring the ribs and arching the lumbar spine, the pec major is stiff. Compare left to right — asymmetry is common and informative.

(The pec minor version is different and worth knowing: with the client supine, look at how far the front of the shoulder sits off the table. More than about an inch of anterior shoulder elevation suggests a short pec minor.)

If the client can't achieve the chest opener position on the floor:

Reduce the range and the gravity load rather than forcing it —
• Elevate the arms. Place folded towels or a foam pad under the elbows and upper arms so they don't have to reach as far into extension. Reduce the height over subsequent sessions as range improves — a built-in progression with a measurable metric.
• Lower the arm position. Work at 45° of abduction instead of 90°, where the pec is under less stretch, and progress upward.
• Support the head with a pillow if the head can't rest without the chin poking.
• Move to a standing doorway or corner version, where the client controls exactly how much stretch they take and can back off instantly. This is often better for an irritable shoulder.
• Try a supported version over a foam roller placed lengthwise along the spine, which lets the arms drop below the level of the trunk while the ribcage is supported.

And the non-negotiable throughout: keep the ribs down and the low back flat. If the client only achieves the position by arching the lumbar spine and flaring the ribs, they haven't gained pec length — they've borrowed the range from their spine, which is the same substitution as the sphinx and the overhead press. Reduce the range until the position is genuine.`,
  [
    k('Assess supine with knees bent, ribs down and the low back flat', 'supine|lying|on their back|floor|knees bent|low back flat|ribs down'),
    k('Arms into 90/90 abduction and/or overhead, seeing if they rest flat', '90|ninety|overhead|arms out|abduct|flat|reach the floor|touch'),
    k('Stiffness if the arms cannot rest down without rib flare or lumbar arching', 'can\'t|cannot|don\'t reach|rib flare|arch|compensat|stiff|short'),
    k('If they cannot achieve it: elevate the arms on towels or a pad', 'towel|pad|foam|elevat|prop|support|under the elbow'),
    k('Or reduce the arm angle / range and progress over time', 'reduce|range|45|lower|smaller|less|progress|over time'),
    k('Or use a standing doorway or corner version they can control', 'doorway|door|corner|standing|wall|control'),
    kb('Keep the ribs down and the low back flat or the range is not genuine', 'ribs down|low back|flat|arch|genuine|not real|borrow'),
  ],
  { verify: TX });

q(13, 'u13-9',
  'What is the benefit of performing the quadruped t-spine rotation compared with a t-spine rotation drill while seated?',
  `The quadruped position locks down the lumbar spine and pelvis, so the rotation is forced to occur where you want it — at the thoracic spine.

Specifically: in quadruped with the hips flexed and the client sitting back toward the heels, the lumbar spine is taken toward end-range flexion and the pelvis is fixed against the thighs. A lumbar spine already at end-range flexion has very little rotation available, and the pelvis can't rotate because the hips are blocked. So the only place the movement can come from is the thoracic spine.

Seated, the pelvis and lumbar spine are comparatively free. The client will rotate the pelvis on the chair, sway the trunk, and use lumbar rotation — which they have very little of, but will use anyway — so a large portion of the apparent range comes from everywhere except the thoracic spine. Visually the client looks like they're rotating well; segmentally, the t-spine has barely moved. Worse, they're rehearsing the exact substitution — lumbar rotation standing in for thoracic rotation — that causes low back problems in golf, tennis and rotational lifting.

Two additional advantages of quadruped:
• It's weight-bearing, so the supporting arm adds a scapular stability demand — you're training thoracic mobility and scapular control simultaneously.
• The hand-behind-the-head position gives a longer lever and a clear external cue ("point your elbow at the ceiling"), which produces better range with less effort than trying to rotate the trunk directly.

The general principle it illustrates: to mobilise a specific segment, you first block the segments that would otherwise compensate. That's the same logic as the towel for cervical rotation.`,
  [
    k('Quadruped locks down the lumbar spine and pelvis', 'lock|block|fix|lumbar|pelvis|stabiliz|prevent'),
    k('Sitting back toward the heels puts the lumbar spine at end-range flexion', 'heel|sit back|flexion|end range|rock back|hips flexed'),
    k('So the rotation is forced to occur at the thoracic spine', 'thoracic|t spine|forced|isolat|occurs at|specific|targeted'),
    k('Seated allows the pelvis and lumbar spine to substitute', 'seated|pelvis|lumbar|substitut|compensat|sway|rotate|free|cheat'),
    kb('Quadruped also adds a scapular stability demand through the supporting arm', 'weight bearing|scapula|stability|supporting arm|closed chain'),
  ],
  { verify: TX });

q(13, 'u13-10',
  'For the ball wall push with hip hinge, how will you know whether your client\'s arm is elevated too high?',
  `You know the arm is too high the moment the client can no longer hold everything else in position. Specifically, you'll see:

• The shoulder shrugs up toward the ear — upper trapezius takes over.
• The scapula anteriorly tilts or wings off the ribcage instead of staying flat and upwardly rotating.
• The ribs flare and the low back extends, as the client borrows spinal extension to get the arm higher.
• The hip hinge is lost — the client stands up out of the hinge or the spine rounds.
• The head pokes forward.
• The pressure on the ball becomes uneven, or they can't maintain it.

And the subjective check, which is often the most reliable: ask where they feel it. It should be the serratus anterior — the side of the ribcage under the armpit — and the lower trap. If they report the top of the shoulder, the upper trap or the front of the shoulder, they've gone past their controllable range.

The working rule: the arm goes only as high as the client can keep the ribcage down, the spine neutral, the hinge maintained and the scapula flat. That height is their current working range — not a failure, just where they are. Work there, and it will increase over weeks.

The mistake to avoid is chasing arm height as if it were the goal. Height achieved by rib flare and shrugging is worse than no height at all, because it rehearses the compensation you're trying to eliminate. Regress the arm position, earn the range, then raise it.`,
  [
    k('The shoulder shrugs toward the ear — upper trap takes over', 'shrug|upper trap|ear|elevat|shoulder up'),
    k('The scapula anteriorly tilts or wings instead of staying flat', 'scapula|anterior tilt|wing|off the ribcage|not flat|tilt'),
    k('The ribs flare and the low back extends', 'rib flare|ribs|low back|extend|arch|lumbar'),
    k('The hip hinge or neutral spine position is lost', 'hinge|lost|stand up|round|neutral|position'),
    k('They feel it in the upper trap or front of the shoulder rather than the serratus', 'upper trap|front of the shoulder|neck|feel', 'serratus|side|lower trap|should feel'),
    k('The arm only goes as high as they can maintain position', 'only as high|as far as|maintain|control|working range|quality'),
  ],
  { verify: TX });

q(13, 'u13-11',
  'How do you know whether a client has excessive anterior pelvic tilt? What muscle compensations occur when the client has it? Which phase of the cat-camel corrective should your client emphasize?',
  `Identifying it. From the sagittal view, palpate the ASIS and the PSIS on the same side. Normally the ASIS sits slightly below the PSIS — a tilt of roughly 0–15°, commonly cited as about 10° in men and 15° in women. In excessive anterior tilt the ASIS sits noticeably lower than the PSIS and the angle exceeds that range.

Supporting signs:
• Increased lumbar lordosis.
• The belt line visibly angled down at the front.
• The ribcage flared, with the ribs and pelvis diverging — the open scissors pattern.
• Buttocks appearing prominent, and the abdomen protruding even in a lean client.
• Knees often slightly hyperextended.
• A hip flexor restriction on the modified Thomas test, which corroborates it.

Muscle compensations — the classic lower crossed syndrome:
• Short, stiff and overactive: the hip flexors (iliopsoas, rectus femoris, TFL) and the lumbar erectors and quadratus lumborum. These form one diagonal.
• Lengthened, weak and inhibited: the gluteus maximus, the hamstrings, and the deep abdominals — particularly the lower abdominals, transverse abdominis and obliques. These form the crossing diagonal.

Note that the hamstrings here are locked long — lengthened by the anteriorly tilted pelvis pulling the ischial tuberosities upward. They feel tight and the client wants to stretch them, and stretching them makes the problem worse. They need strengthening in the shortened range, and the hip flexors are what need the soft tissue work.

Cat-camel phase to emphasise: the cat — the flexion phase, where the client tucks the tailbone under, posteriorly tilts the pelvis and rounds the low back toward the ceiling. That's the direction opposite the fault, so it's where the corrective value lies: it teaches the client to find posterior tilt, lengthens the lumbar erectors, and recruits the abdominals to pull the ribs down.

Emphasise and hold the cat position; move through the camel (extension) only as far as neutral rather than driving into the range the client already lives in.`,
  [
    k('Compare the ASIS and PSIS — the ASIS sits noticeably lower', 'asis', 'psis', 'lower|below|drop|compare|palpate'),
    k('Increased lumbar lordosis and a flared ribcage', 'lordosis|arch|lumbar|rib flare|ribs|curve'),
    k('Short and overactive: hip flexors and lumbar erectors', 'hip flexor|psoas|iliopsoas|rectus femoris|tfl', 'erector|quadratus|ql|low back'),
    k('Lengthened and weak: glutes, hamstrings and the deep abdominals', 'glute', 'hamstring', 'abdominal|core|tva|oblique'),
    k('This is lower crossed syndrome', 'lower crossed|lower cross'),
    k('Emphasise the cat phase — flexion, posterior tilt, tail tucked', 'cat', 'flex|round|posterior tilt|tuck|opposite'),
    kb('The hamstrings are locked long and should not be stretched', 'locked long|lengthen|don\'t stretch|not stretch|already long|strengthen'),
  ],
  { verify: TX });

q(13, 'u13-12',
  'Explain the compensations that can be identified via the modified Thomas Test.',
  `Set-up: the client sits at the very end of a table, then lies back while pulling one knee to the chest to flatten the lumbar spine and posteriorly tilt the pelvis. The other leg hangs free. You then read the position of the hanging leg.

What each finding indicates:

The thigh doesn't drop to horizontal / table level — the iliopsoas is short. The hip won't reach neutral extension.

The knee doesn't stay at roughly 80–90° of flexion — the shin swings out toward extension — the rectus femoris is short. It crosses both hip and knee, so when it's short the knee is pulled toward extension once the hip is extended.

The thigh drifts out into abduction, often with the knee extending — the TFL and ITB are short. You may also see a visible groove or dimple on the lateral thigh, and pressing the thigh into adduction meets a springy resistance.

The thigh drifts into adduction — the adductors are short.

The hip rotates internally or externally as it hangs — an imbalance between the hip rotators.

The low back arches off the table and the pelvis tips anteriorly, or the client can't hold the opposite knee to the chest without the trunk lifting — significant hip flexor restriction, and/or an inability to maintain posterior pelvic tilt because the anterior core is weak. This is the finding people miss: if the pelvis moves, the test is invalid, because the client is hiding the restriction by tilting.

Asymmetry between sides — compare left and right on every finding above; a one-sided restriction is often more meaningful than a symmetrical one, and it frequently correlates with the pelvic alignment findings.

The value of the test: it separates the anterior hip structures from one another in a single position — psoas, rectus femoris, TFL/ITB and adductors are each identified by a different deviation — so it tells you which tissue to address rather than just "tight hip flexors." Just be sure the lumbar spine stays flat, or none of it is reliable.`,
  [
    k('The thigh not reaching horizontal indicates a short iliopsoas', 'thigh|hip|not.*table|doesn\'t drop|above horizontal|raised', 'psoas|iliopsoas|hip flexor'),
    k('The knee not staying at 80–90° indicates a short rectus femoris', 'knee', 'extend|straighten|swing|80|90', 'rectus femoris'),
    k('The thigh drifting into abduction indicates a short TFL/ITB', 'abduct|drift out|out to the side|lateral', 'tfl|tensor|it band|itb|iliotibial'),
    k('The thigh drifting into adduction indicates short adductors', 'adduct|inward|toward the midline|crosses', 'adductor'),
    k('The low back arching or the pelvis tilting invalidates the test', 'low back|arch|pelvis|tilt|off the table|anterior|invalid|must stay flat'),
    kb('Hip rotation imbalance can also be seen', 'rotat|internal|external|rotator'),
    kb('Compare side to side for asymmetry', 'asymmetr|compare|side to side|left|right|both'),
  ],
  { verify: TX });

q(13, 'u13-13',
  'Which two muscle groups are typically the ones you\'ll want the client to emphasize during the quadriceps foam roll? How will you instruct the client to perform the drill?',
  `The two to emphasise:
1. Rectus femoris — the middle of the anterior thigh. It's the two-joint member of the quadriceps, crossing both hip and knee, so it's the one that shortens with prolonged sitting and the one that pulls the pelvis into anterior tilt. It's also what the modified Thomas test flags most often.
2. Vastus lateralis and the lateral thigh — the outside of the quadriceps, blending into the TFL and ITB region. It's chronically overworked in anyone who is quad-dominant or has knee valgus, and lateral tightness contributes directly to lateral patellar tracking and anterior knee pain.

How to instruct it:
• Lie prone with the forearms on the floor, roller under the front of the thigh, supporting your weight on your forearms so you can regulate the pressure.
• Move slowly. A few inches at a time, working from just above the knee up toward the hip. Don't roll fast back and forth — speed does very little.
• When you find a tender spot, stop on it. Hold for 20–30 seconds, breathing slowly and deliberately. If you're holding your breath or clenching, there's too much pressure — take some weight onto your forearms.
• Then add movement: while holding on the tender spot, slowly bend and straighten the knee several times. This pin-and-stretch works the tissue through its range and is considerably more effective than pressure alone.
• Rotate the thigh slightly inward and outward to shift the pressure between rectus femoris (centre) and vastus lateralis (outside).
• Keep the ribs down and don't let the low back arch — it's easy to sink into lumbar extension in this position, which is the opposite of what you want in a client who already has anterior pelvic tilt.
• About 1–2 minutes per side.

And the crucial follow-up: pair it with activation. Follow the roll immediately with glute work — a hip thrust or bridge — to establish control of the range you just gained. Soft tissue work alone doesn't hold, because the tension will return unless the nervous system has a reason not to produce it.`,
  [
    k('Rectus femoris — the middle/front of the thigh', 'rectus femoris|middle|center|centre|front|anterior|two joint'),
    k('Vastus lateralis / the lateral thigh', 'vastus lateralis|lateral|outside|outer|it band|tfl'),
    k('Move slowly, a few inches at a time, from above the knee to the hip', 'slow|slowly|inch|small|knee.*hip|gradual|not fast'),
    k('Pause and hold on tender spots for 20–30 seconds while breathing', 'tender|sore|hold|pause|stop|20|30|second|breath'),
    k('Add knee flexion and extension while holding on the spot (pin and stretch)', 'bend|straighten|flex|extend|knee|movement|pin and stretch|active'),
    k('Keep the ribs down and don\'t let the low back arch', 'ribs|low back|arch|neutral|don\'t sag|position'),
    kb('Follow it immediately with glute activation so the change holds', 'glute|activation|hip thrust|bridge|after|follow|hold'),
  ],
  { verify: TX });

q(13, 'u13-14',
  'Why is a lacrosse ball not used to mobilize the iliacus and psoas muscles? Why is the hip thrust recommended after mobilizing the hip flexors?',
  `Why not a lacrosse ball. Because of what lies between the surface and those muscles. The psoas and iliacus sit deep in the abdomen and pelvis, behind the abdominal wall and the viscera. To reach them you'd have to press through the intestines, and in that path lie the abdominal aorta and inferior vena cava, the femoral nerve and the lumbar plexus, the ureters and the kidneys.

A small, hard ball concentrates a large force into a very small area — that's exactly why it works on a glute and exactly why it's dangerous here. Compressing a major vessel or nerve with a hard point is a genuine risk of vascular or nerve injury, and it's not a theoretical one.

There's a practical reason too: it hurts enough that the client braces and guards, which increases the very muscle tone you're trying to reduce. You get the risk and no benefit.

Use instead: broad, soft, low-pressure contact — fingertips or a soft ball — applied slowly, with the client's knees bent to relax the abdominal wall, combined with active hip flexion and extension so the tissue moves under the pressure. And often the better answer is not to press at all — address the hip flexors with positional work, breathing, and glute activation instead.

Why the hip thrust afterwards. Because mobility gained must be stabilised, or it won't hold.

Lengthening a muscle without immediately re-establishing control of the new range is temporary — the nervous system restores its previous tension within hours, because nothing has changed about why the tension existed. The hip thrust does three things that make the change stick:
• It drives active hip extension into the range you just opened up, so the client owns the range rather than merely possessing it passively.
• It strongly activates the gluteus maximus, the antagonist of the hip flexors. Via reciprocal inhibition, contracting the glutes inhibits the psoas and rectus femoris — a neurological down-regulation of the tone you just addressed manually.
• It corrects the underlying fault. Stiff hip flexors and inhibited glutes are the two halves of the anterior pelvic tilt pattern; mobilising the flexors addresses one half, and the hip thrust addresses the other. Do only the first and the pattern re-establishes itself, because the reason the flexors were overactive was that the glutes weren't working.

The general principle, which applies to every soft tissue technique in this unit: release, then activate. Never release without activating.`,
  [
    k('Vital structures lie in the way — aorta, vena cava, nerves, intestines, ureters', 'aorta|vena cava|artery|vein|blood vessel|nerve|intestine|organ|viscera|ureter|kidney'),
    k('A small hard ball concentrates too much pressure into a small area', 'small|hard|concentrate|too much pressure|point|deep|dangerous|risk'),
    k('Risk of vascular or nerve injury', 'injur|damage|risk|dangerous|harm|vascular|nerve'),
    k('Use broad, soft, gentle pressure with active movement instead', 'soft|broad|gentle|fingertip|hand|slow|active|light'),
    k('The hip thrust activates the glutes, the antagonist of the hip flexors', 'glute|antagonist|opposite|reciprocal|inhibit|activate'),
    k('It establishes control of the newly gained range so the change holds', 'control|own the range|stabiliz|hold|maintain|keep|lasting|permanent|use it'),
    kb('Release then activate — mobility gained must be stabilised', 'release.*activate|mobility.*stability|gained.*stabiliz|otherwise.*return'),
  ],
  { verify: TX });

q(13, 'u13-15',
  'Explain the difference between a muscle that is "locked long" or "locked short." Which compensation is occurring at the hamstrings when a person has posterior pelvic tilt? Should a muscle that\'s locked long be stretched?',
  `Locked short — a muscle held in a chronically shortened position. It has adapted to that length, it's stiff and overactive, and it feels tight because it is tight. Examples: the hip flexors of someone who sits all day; the pec major of a slumped client; the upper trap and levator in upper crossed syndrome.

Locked long — a muscle held in a chronically lengthened position. This is the one that catches people out. It also feels tight, and the client badly wants to stretch it — but it is already too long. What they're feeling is increased neural tone and protective tension in a lengthened muscle, not shortness. A locked-long muscle is weak, inhibited and mechanically disadvantaged. Examples: the hamstrings of someone with anterior pelvic tilt; the lower and middle traps of a slumped client; the glute medius of someone in chronic femoral adduction.

The tell: assess actual length rather than trusting the sensation. A muscle that tests long on assessment but feels tight to the client is locked long.

The hamstrings with posterior pelvic tilt: locked short. Posterior tilt rotates the ischial tuberosities downward and forward, toward the knees, which brings the hamstring origin closer to its insertion. The hamstrings are genuinely shortened, they're stiff, and they're actively holding the pelvis in posterior tilt. So this client is the one who does need hamstring lengthening — along with hip flexor and lumbar erector strengthening to restore the pelvis.

(Contrast that with anterior pelvic tilt, where the ischial tuberosities are pulled upward and the hamstrings are locked long. Same muscle, same "tight" complaint, opposite problem and opposite treatment — which is precisely why you assess the pelvis before you prescribe a hamstring stretch.)

Should a locked-long muscle be stretched? No.

Stretching it makes it longer, weaker and less able to stabilise, and it worsens the postural fault that created the situation. It also provides temporary relief, which is why clients keep doing it and keep needing to — the sensation returns because nothing was addressed.

What a locked-long muscle needs is activation and strengthening, particularly in its shortened inner range. The soft tissue work belongs on the locked-short antagonist on the other side of the joint. And the alignment problem underneath both needs correcting, or you'll be doing this forever.`,
  [
    k('Locked short = chronically shortened, stiff and overactive', 'locked short|short', 'shorten|stiff|overactive|tight|adapted'),
    k('Locked long = chronically lengthened, weak and inhibited', 'locked long|long', 'lengthen|weak|inhibit|too long|stretched out'),
    k('A locked-long muscle feels tight but is not short — it is protective tension', 'feels tight|feel tight|seems|but|not short|tone|protective|sensation'),
    k('With posterior pelvic tilt the hamstrings are locked short', 'posterior', 'hamstring', 'short|locked short|shortened'),
    k('Because posterior tilt brings the ischial tuberosities toward the knees', 'ischial|sit bone|tuberosit|origin|closer|toward the knee|down'),
    k('No — a locked-long muscle should not be stretched', 'no|should not|shouldn\'t|don\'t stretch|not stretch|avoid'),
    k('It should be activated and strengthened in its shortened range', 'strengthen|activate|shortened range|inner range|train'),
  ],
  { verify: TX });

q(13, 'u13-16',
  'Why is the wall ankle mobilization a corrective your clients will often need? What is the most common compensation that occurs during the drill?',
  `Why it's so often needed. Limited ankle dorsiflexion is both extremely common and disproportionately consequential.

Why it's common:
• Footwear with an elevated heel and a stiff sole holds the ankle in relative plantarflexion and does the foot's work for it.
• Prolonged sitting means the ankle spends the day in a small mid-range and never visits end-range dorsiflexion.
• Previous ankle sprains — and almost everyone has had one — leave the talus with restricted posterior glide and lasting joint stiffness, often long after the pain has gone and usually unaddressed.
• Calf stiffness, particularly gastrocnemius, from a life of walking on flat, hard surfaces in supportive shoes.

Why it matters so much: dorsiflexion is required for nearly every lower-body task — squatting, lunging, descending stairs, walking and running gait, and landing. When it's missing the client compensates, and the compensations travel upward: heels rising, forward trunk lean, feet turning out, arch collapse, and knee valgus. So a single ankle restriction can generate half the findings on a movement analysis, which is why testing it early can save you weeks of chasing symptoms at the knee and hip.

Most common compensation during the drill: the heel lifts off the floor, and/or the foot rolls inward — the arch collapses into pronation so the knee travels medially rather than tracking straight over the second toe.

Both are the client finding range somewhere other than the talocrural joint. Pronation contains a dorsiflexion component, so collapsing the arch produces the appearance of more range without any actual improvement at the ankle joint. Turning the foot out does the same thing.

Cue it: heel stays down and glued to the floor; maintain the foot tripod with the arch up; drive the knee straight forward over the second toe. And measure it honestly — knee-to-wall distance is only meaningful if the heel stayed down and the arch didn't collapse.`,
  [
    k('Limited dorsiflexion is very common', 'common|most|everyone|frequently|often|prevalent'),
    k('Caused by footwear, sitting, previous ankle sprains and calf stiffness', 'shoe|footwear|heel|sitting|sprain|injury|calf|gastroc|history'),
    k('Dorsiflexion is required for squatting, stairs, walking and landing', 'squat|stair|walk|run|lunge|land|gait|everything|daily'),
    k('Without it the client compensates up the chain — valgus, lean, heel rise', 'compensat|valgus|lean|heel|arch|knee|hip|chain|upward'),
    k('Most common compensation: the heel lifts off the floor', 'heel', 'lift|rise|off the floor|comes up'),
    k('And/or the arch collapses into pronation with the knee drifting medially', 'arch|pronat|collapse|roll in|inward|medial|knee.*in'),
    kb('Cue heel down, arch up, knee over the second toe', 'heel down|arch up|tripod|second toe|straight|track'),
  ],
  { verify: TX });

q(13, 'u13-17',
  'Explain why it\'s important to avoid being overly aggressive when stretching into big toe extension during the early phases.',
  `Two reasons — tissue and nervous system.

The tissue reason. The structures at the first MTP joint are frequently already irritated in the clients who need this drill. The plantar fascia originates at the calcaneus and inserts into the base of the toes, so forcing big toe extension puts it directly on stretch via the windlass mechanism — and these are often the same clients who have plantar fasciitis. Also in the firing line: flexor hallucis brevis and longus, the joint capsule, and the sesamoid bones sitting beneath the first metatarsal head. Aggressive end-range extension can inflame or tear the plantar fascia, irritate or injure the sesamoids, and jam the dorsal joint surfaces together — which is particularly bad if the client has hallux limitus or rigidus, where the dorsal joint surface is already compromised, or a bunion, where the joint mechanics are already abnormal. You can straightforwardly make the restriction worse.

The nervous system reason. Pain triggers protective tension. Force the stretch and the nervous system responds by increasing tone and guarding, so the tissue tightens right back down and you lose whatever range you gained — often within minutes. Aggressive stretching produces short-term range and long-term nothing.

And there's a behavioural cost that matters more than either: the client associates the drill with pain and stops doing it. A home exercise programme that hurts doesn't get done, and a foot corrective needs frequent, low-intensity, daily repetition to work.

So in the early phases: stay within a tolerable range, progress gradually over weeks, keep the client breathing and unguarded, and pair the new range with activation — toe splaying, big toe presses, short-foot work — so the range is retained rather than just borrowed for ten minutes.`,
  [
    k('The plantar fascia is put on stretch and can be irritated or torn', 'plantar fascia|plantar fasciitis|fascia|windlass|tear|irritate'),
    k('The sesamoids and joint capsule can be irritated or damaged', 'sesamoid|capsule|joint|damage|irritate|compress|jam'),
    k('The client may already have hallux limitus, a bunion or existing irritation', 'hallux|limitus|rigidus|bunion|arthritis|already|irritated|existing'),
    k('Pain provokes protective tension so the range is lost again', 'pain|protective|guard|tension|tighten|lose|return|nervous system'),
    k('The client will stop doing a drill that hurts', 'stop|won\'t do|avoid|compliance|adherence|associate|home program'),
    kb('Progress gradually and pair the new range with activation', 'gradual|progress|slowly|activate|strengthen|retain'),
  ],
  { verify: TX });

q(13, 'u13-18',
  'Explain the relationship between poor mobility of the peroneals and excessive foot pronation.',
  `The peroneals — fibularis longus and brevis — run down the lateral lower leg and are the primary evertors of the foot. Eversion is one of the three components of pronation, so peroneal length and tone directly affect how much the foot pronates.

The relationship runs both ways, which is the point of the question.

Stiff peroneals cause pronation. If the peroneals are short, stiff and overactive, they hold the foot in relative eversion — pulling the calcaneus into valgus and the arch into collapse — and they restrict the inversion and supination the foot needs to re-form its arch. So the foot sits pronated and can't get out of it.

Pronation causes stiff peroneals. A chronically pronated foot keeps the peroneals in a shortened position, and they're simultaneously overworked, because in a foot with no arch they're constantly firing to try to control and stabilise a collapsing structure. Chronically shortened plus chronically overworked is exactly the recipe for stiffness and trigger points.

So it's a self-reinforcing loop: pronation shortens and overworks the peroneals, and stiff peroneals hold the foot in pronation.

There's a third element. Overactive peroneals reciprocally inhibit and overpower tibialis posterior — the primary dynamic supporter of the medial arch — and the intrinsic foot muscles. So the muscles that should be holding the arch up are inhibited by the ones holding it down.

The practical consequence: peroneal mobility work (foam roller or ball along the lateral lower leg, plus soft tissue work) is usually needed before arch and intrinsic activation drills will take. Try to activate tibialis posterior and the intrinsics while the peroneals are still holding the foot in eversion and you're asking those muscles to work against a restriction. Release the lateral compartment first, then activate the arch — release, then activate, as with everything else in this unit.

Worth remembering the caveat: the peroneus longus also plantarflexes the first ray and is genuinely important for a stable push-off. The goal is normal peroneal mobility and appropriate timing, not weak peroneals.`,
  [
    k('The peroneals are the primary evertors of the foot', 'peroneal|fibularis', 'evert|eversion'),
    k('Eversion is a component of pronation, so stiff peroneals hold the foot pronated', 'eversion|component|part of|pronation|hold|keep|maintain'),
    k('They also restrict inversion/supination, so the arch cannot re-form', 'inversion|supinat|restrict|limit|can\'t|arch|reform'),
    k('A pronated foot keeps them shortened and overworked, so they stiffen', 'shorten|overwork|constantly|stiff|trigger point|tight|working hard'),
    k('It is a self-reinforcing two-way loop', 'both ways|loop|cycle|reinforc|each other|two way|vicious'),
    kb('They inhibit tibialis posterior and the intrinsic foot muscles', 'tibialis posterior|intrinsic|inhibit|overpower|arch support'),
    kb('Release the peroneals before activating the arch', 'release|before|first|then activate|mobiliz.*then'),
  ],
  { verify: TX });

q(13, 'u13-19',
  'What should your client do if he or she is unable to lift the big toe or four smaller toes independently? How should the corrective be performed?',
  `First, recognise what it is. This is a motor control problem, not a strength problem. The client has lost the ability to differentiate those muscles — the nervous system no longer has separate access to them, because in cushioned, supportive shoes they've never had to be used independently. It's a dissociation deficit, and it responds to motor learning principles: high attention, low volume, high frequency.

What to do — assist it:

Manually block the toes that shouldn't move. Have the client press the four small toes down with their own hand while trying to lift only the big toe; then press the big toe down and try to lift the four small toes. Removing the option of moving the wrong toes lets the nervous system find the right ones.

If they still can't, do it passively. Lift the target toe for them and have them try to hold it there, then lower it slowly — an assisted isometric and eccentric. This gives the nervous system the sensory experience of the position, which is often what's missing. Then try again actively.

Use their eyes. Have them watch the foot — visual feedback substantially improves the ability to isolate.

How to perform the corrective:
• Seated first, foot flat on the floor, with the heel and the ball of the foot staying down throughout. The whole foot must not lift.
• Small range. A few millimetres of genuine independent movement beats a big movement done with the whole foot.
• Low reps, high concentration, and frequent practice — several short sessions a day rather than one long one. This is motor learning, so frequency and quality matter far more than volume, and it fatigues quickly.
• Keep the arch active — don't let the foot collapse into pronation to make the toe lift easier.
• Breathe. Clients hold their breath and clench their whole leg trying to do this.

Progression: assisted seated → unassisted seated → standing → during gait. And expect it to take weeks — this is exactly the kind of change that requires months of consistent practice, not a session.

Watch for the cheats: lifting the whole foot, curling the other toes down hard to help, the arch collapsing, or the client extending the ankle instead of the toes.`,
  [
    k('It is a motor control / dissociation problem, not weakness', 'motor control|coordination|dissociat|differentiat|neural|not strength|control'),
    k('Manually hold down the toes that should not move', 'hold|press|hand|block|push down|manually|assist'),
    k('Passively lift the target toe and have them hold it, then lower slowly', 'passive|lift for them|hold it|assist|eccentric|slowly|help them'),
    k('Perform it seated with the heel and ball of the foot staying down', 'seated|sitting|foot flat|heel down|ball of the foot|floor'),
    k('Small range, low reps, high concentration, practised frequently', 'small|range|few reps|concentrat|focus|frequent|often|daily|short sessions'),
    k('Progress from assisted to unassisted, then to standing and gait', 'progress|assisted|unassisted|standing|gait|walking|then'),
    kb('Watch for cheating — lifting the whole foot or collapsing the arch', 'whole foot|cheat|arch|collapse|curl|compensat'),
  ],
  { verify: TX });

q(13, 'u13-20',
  'What are the four stages of an overuse injury? Explain how you\'ll determine which phase your client is currently in.',
  `The four stages, in order of increasing severity:

Stage 1 — Pain after activity only. The client feels nothing during the session and notices it afterwards, often hours later or the next morning. It resolves quickly and performance is unaffected. Most people ignore this stage entirely, which is why most people reach stage 2.

Stage 2 — Pain during activity, not restricting performance. It comes on during the session but they can still train through it, and it often warms up and eases as they go. Performance is essentially unaffected.

Stage 3 — Pain during activity that does restrict performance. The pain now limits what they can do: they modify, reduce load, or stop early. It doesn't warm up and go away; it tends to get worse as the session continues, and it lingers afterwards.

Stage 4 — Chronic, constant pain. Pain is present at rest and during activities of daily living, not just with training. It's there most or all of the time, may disturb sleep, and prevents participation.

How to determine the stage. Almost entirely through specific questioning — and the questions have to be specific, because "does it hurt?" gets you nothing useful:
• When exactly do you feel it — before, during, after, or all the time?
• Does it stop you doing anything, or change how you do it?
• Does it warm up and ease off as you go, or get worse?
• How long does it last afterwards — minutes, hours, the next day?
• Is it there at rest? Does it wake you at night?
• Has it been getting better, worse, or staying the same, and over what timeframe?

Then corroborate: reproduce it with the movement assessment, take a PIM rating on the specific provoking movement, and record an outcome measure (LEFS or UEFI) as a baseline.

What the stage changes:
• The timeline — later stages take considerably longer.
• How conservatively you load, and how much you need to modify the client's training in the meantime.
• The likelihood of referral. Night pain and constant unremitting pain at stage 4 overlap with your red flags, so stages 3 and 4 warrant a medical referral, and stage 4 with night pain requires one.

The most valuable thing to do with this framework is to teach it to the client. Someone who understands that stage 1 is the warning will come to you at stage 1 next time — and a stage 1 problem is a fortnight's work, while a stage 4 problem is months.`,
  [
    k('Stage 1: pain after activity only', '1|one|first', 'after|afterwards|following|later'),
    k('Stage 2: pain during activity that does not restrict performance', '2|two|second', 'during', 'not restrict|doesn\'t limit|can still|no effect|unaffected'),
    k('Stage 3: pain during activity that does restrict performance', '3|three|third', 'restrict|limit|affects|stops|reduce|can\'t'),
    k('Stage 4: chronic constant pain, present at rest and with daily activities', '4|four|fourth', 'constant|chronic|rest|all the time|daily|adl|persistent'),
    k('Determine it by asking specifically when the pain occurs relative to activity', 'ask|question|when|before|during|after|history|interview'),
    k('And whether it limits what they can do', 'limit|restrict|stop|affect|prevent|modify'),
    k('Corroborate with the movement assessment and a pain rating / outcome measure', 'assessment|movement|pim|pain rating|outcome measure|lefs|uefi|test|baseline'),
    kb('Later stages take longer and are more likely to need referral', 'longer|slower|timeline|refer|referral|conservative|medical'),
  ],
  { verify: 'This four-stage model could not be located anywhere in the course textbook text — the workbook asks for it, but the book appears not to state it (it may sit in a figure or table that did not extract). The staging below is the standard clinical progression. Check your course materials and lectures before relying on it.' });

})();
