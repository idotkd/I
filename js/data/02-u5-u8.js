/* Units 5–8
   NOTE: the textbook text available to the author stopped at Unit 4, so the
   model answers below were written from standard motor-control, kinesiology
   and corrective-exercise references rather than from the ISSA text. Items
   that hinge on a textbook-specific number, list length or coined term carry
   a `verify` note that the app surfaces in the UI. */
(function () {
const { k, kb } = CES;
const q = CES.q.bind(CES);

const TX = 'Written from standard references rather than the ISSA text — confirm the specifics against the main text.';

/* ===================== UNIT 5 — MOVEMENT ===================== */

q(5, 'u5-1',
  'How does the human body maintain balance? What happens when a weight is held in front of a person?',
  `Balance is the job of keeping the body's centre of mass over its base of support. The CNS continuously takes in visual, vestibular and somatosensory information, integrates it, compares it against where the body should be, and adjusts muscle activity to correct any deviation — many times a second, entirely below conscious awareness.

Those adjustments come in two flavours. Anticipatory (feedforward) postural adjustments happen before a movement — when you lift your arm, the trunk and hip muscles fire fractionally beforehand to pre-empt the disturbance. Reactive adjustments happen after an unexpected perturbation, using ankle, hip and stepping strategies depending on how big the disturbance is.

Hold a weight out in front of a person and the combined centre of mass of person-plus-weight shifts forward, toward or past the front edge of the base of support. To keep the centre of mass over the base, the body counterbalances: the trunk leans back, the posterior chain — spinal erectors, glutes, hamstrings — increases activity, and body weight shifts back toward the heels. The heavier the weight and the further from the body it's held, the larger the counterbalance required.

This is why a goblet squat lets people squat better than a back squat. The counterweight in front lets them sit back and stay upright, and the anterior load reflexively drives the anterior core to brace.`,
  [
    k('Keeps the centre of mass over the base of support', 'center of mass|centre of mass|center of gravity|centre of gravity|com|cog', 'base of support|bos|feet|over the base'),
    k('The CNS integrates sensory information and adjusts muscle activity', 'integrat|process|nervous system|cns|brain|adjust|correct|constantly|continuous'),
    k('Holding a weight in front shifts the centre of mass forward', 'forward|anterior|in front|shifts|moves'),
    k('The body counterbalances — leans back / posterior chain works harder', 'lean back|counter|compensate|posterior|behind|backward|erector|glute|hamstring|shift back|heel'),
    kb('Anticipatory (feedforward) and reactive adjustments', 'anticipat|feedforward|feed forward|reactive|before|advance'),
  ],
  { verify: TX });

q(5, 'u5-2',
  'Name the three systems that maintain a person\'s sense of balance. Explain the input, integration, and output for each system.',
  `1. Visual system.
Input — light entering the eyes: the horizon, the position and motion of objects, and optic flow, which tells you whether you're moving or the world is.
Integration — visual cortex, with brainstem and cerebellar processing.
Output — postural muscle adjustments to keep you upright relative to what you see, plus gaze stabilisation. Close your eyes on one leg and you'll discover how much of your balance was vision.

2. Vestibular system.
Input — the inner ear: three semicircular canals detecting angular acceleration (head rotation), and the otolith organs, the utricle and saccule, detecting linear acceleration and the head's position relative to gravity.
Integration — vestibular nuclei in the brainstem, and the cerebellum.
Output — the vestibulospinal reflexes driving postural muscle tone, and the vestibulo-ocular reflex, which counter-rotates the eyes so vision stays stable while the head moves.

3. Somatosensory / proprioceptive system.
Input — muscle spindles (length and rate of change), Golgi tendon organs (tension), joint mechanoreceptors, and cutaneous pressure receptors, especially on the soles of the feet, which report the distribution of pressure across the base of support.
Integration — spinal cord, cerebellum and sensorimotor cortex.
Output — reflexive and voluntary muscle activation to correct position.

The practical point: these three are redundant, and the CNS reweights between them. Take one away — bad footwear or neuropathy dulling the feet, poor vision, an inner-ear problem — and the others must carry more. It's also why barefoot and unstable-surface work changes balance: you're forcing a reweighting toward the somatosensory channel.`,
  [
    k('Visual system', 'visual|vision|eyes|sight'),
    k('Vestibular system — inner ear', 'vestibular|inner ear|semicircular|otolith'),
    k('Somatosensory / proprioceptive system', 'somatosensory|proprioceptive|proprioception|sensory.*muscle|joint receptor|spindle|feet|skin'),
    k('Each provides input, is integrated centrally, and produces motor output', 'integrat|process|brain|cerebellum|brainstem|cns|nervous system'),
    k('Output is postural muscle adjustment', 'output|muscle|postural|correct|adjust|contract|response'),
    kb('Semicircular canals detect rotation; otoliths detect linear acceleration/gravity', 'semicircular', 'otolith|utricle|saccule|linear|gravity'),
    kb('The systems are redundant — the CNS reweights when one is impaired', 'redundan|compensate|reweight|rely more|make up|substitute'),
  ],
  { verify: TX });

q(5, 'u5-3',
  'What is a motor program? Why is it important to practice a movement correctly?',
  `A motor program is a relatively automatic movement pattern produced by the nervous system — the stored instruction set that fires the right muscles, in the right order, with the right timing and force, without you having to think it through.

Practising correctly matters because the program encodes whatever you actually repeat. The nervous system is not evaluating whether the pattern is good; it's strengthening whatever pathway you keep activating. Practice makes permanent, not perfect. Every sloppy rep is a rep of something — you're just building the wrong program.

Two consequences follow. First, unlearning is harder than learning: an established faulty program has to be inhibited while a new one is built, so a client with ten years of a bad squat pattern is a harder project than a beginner with none. Second, since permanent change takes months of consistent correct practice, quality has to be non-negotiable from the first rep. This is the entire argument for stopping a set when form degrades, for lower reps with more sets, and for regressing an exercise the client can't do properly — you are protecting the program.`,
  [
    k('A relatively automatic movement pattern produced by the nervous system', 'automatic|pattern|blueprint|template|instruction|stored|program|nervous system'),
    k('It stores the sequence, timing and force of muscle activation', 'sequence|order|timing|which muscle|force|coordination'),
    k('The nervous system encodes whatever you repeat — good or bad', 'whatever|repeat|reinforc|groove|encode|learn.*wrong|reinforces the bad|either way'),
    k('Practice makes permanent, not perfect', 'permanent|not perfect|makes permanent|habit|hardwire|hard wire'),
    kb('Unlearning a faulty pattern is harder than learning a new one', 'unlearn|harder|difficult|undo|break the habit|reverse'),
  ],
  { verify: TX });

q(5, 'u5-4',
  'What are the three goals of motor learning? Explain the two types of motor control necessary for motor learning.',
  `Three goals of motor learning:
1. Acquisition — actually learning the skill, so performance becomes more accurate and more consistent.
2. Retention — the skill persists over time, so it's still there next week without re-teaching. This is the real test: performance during a session is not learning, it's just performance.
3. Transfer (generalisability) — the skill carries over to related tasks and to new contexts. Learning to control the knee in a step-down is only useful if it shows up on the stairs at home.

Two types of motor control:
• Closed-loop — feedback-driven. The movement is executed, sensory feedback comes back, it's compared against the intended movement, and corrections are made mid-movement. Accurate, but slow, because the feedback loop takes time. This is the mode a client is in when learning something new, and it's why early corrective work is slow and deliberate.
• Open-loop — feedforward. The entire motor command is planned in advance and executed without using ongoing feedback. Fast, but uncorrectable once launched. This is the mode used for rapid, ballistic, well-practised movements.

The relationship between them is the point of motor learning: you learn a skill in closed-loop, slowly and with feedback, and with enough correct practice it migrates to open-loop, where it runs fast and automatically. Your job as a coach is to run that migration deliberately — start slow and cued, and progress speed only once the pattern holds.`,
  [
    k('Acquisition / improving the skill', 'acquisition|acquire|learn|improve|skill|accurate|accuracy|consistent'),
    k('Retention over time', 'retention|retain|remember|lasting|persist|permanent|next time|keep'),
    k('Transfer / generalisability to other contexts', 'transfer|generaliz|generalis|carry over|carryover|apply|other|new context|real life'),
    k('Closed-loop — uses sensory feedback to correct during the movement', 'closed loop|closed-loop', 'feedback|correct|compare|adjust|slow'),
    k('Open-loop — pre-planned, no ongoing feedback, fast', 'open loop|open-loop', 'feedforward|feed forward|pre planned|planned in advance|no feedback|fast|quick|ballistic'),
    kb('Skills migrate from closed-loop to open-loop with practice', 'migrat|transition|move from|becomes|progress|shift'),
  ],
  { verify: TX });

q(5, 'u5-5',
  'Explain how sensory feedback is managed.',
  `Receptors detect a stimulus — spindles report muscle length and velocity, GTOs report tension, joint and skin receptors report position and pressure. That information travels up the ascending tracts to the CNS.

There it is compared against the intended movement. The cerebellum holds the reference copy of what was supposed to happen and continuously compares it with what sensory feedback says is actually happening. Any mismatch generates an error signal, and a corrective motor command is issued to close the gap.

The management part is the filtering. Far more sensory information arrives than could ever be consciously processed, so the CNS gates it: relevant, novel or threatening input is prioritised and may reach awareness, while redundant, predictable input is suppressed. You are not aware of your socks. You would be instantly aware of a pebble.

The nervous system also predicts and cancels the sensory consequences of its own movements — which is why you can't tickle yourself. And this filtering is trainable: an external cue works partly because it directs the gate toward the information that matters, and much of what looks like "poor proprioception" in a client is really poor attention to a channel they've stopped listening to.`,
  [
    k('Receptors detect the stimulus and send it to the CNS', 'receptor|spindle|golgi|gto|detect|sensory|afferent|ascending|to the brain|cns'),
    k('It is compared against the intended movement', 'compare|intended|expected|reference|supposed to|goal|desired|match'),
    k('The cerebellum detects the error and drives correction', 'cerebellum|error|mismatch|difference|correct'),
    k('Irrelevant / redundant input is filtered out; only relevant input reaches awareness', 'filter|gate|ignore|suppress|prioritiz|prioritis|not aware|unconscious|relevant|screen'),
    kb('The CNS predicts and cancels the consequences of its own movement', 'predict|cancel|own movement|tickle|anticipate'),
  ],
  { verify: TX });

q(5, 'u5-6',
  'Explain the four steps of closed-loop motor control. Draw a diagram of closed-loop motor control and label each step appropriately.',
  `1. A goal is set and a motor command is issued. The CNS decides on the desired movement and sends the instruction to the muscles.
2. The movement is executed. Muscles contract and the body moves.
3. Sensory feedback returns and is compared. Proprioceptive, visual and vestibular information about what actually happened travels back to the CNS and is compared with the intended movement — error detection.
4. Corrections are made. Any mismatch generates an adjusted motor command, and the loop runs again.

The diagram is a circle, not a line, and that's the whole idea. Draw four boxes clockwise — Desired movement / motor command → Movement executed → Sensory feedback → Comparison and error detection — with an arrow from the last box back to the first, labelled "correction." Mark the return path as the feedback loop.

Two things to take from it. The loop is why closed-loop control is accurate but slow: every correction costs the time of a full circuit. And it's why external feedback from you as the coach is powerful — you're injecting information into the comparison stage that the client's own sensory system isn't supplying.`,
  [
    k('A goal is set / motor command issued', 'goal|desired|intended|plan|command|decide|initiate|want'),
    k('The movement is executed', 'execut|perform|carry out|move|contract|action'),
    k('Sensory feedback returns and is compared with the intention', 'feedback|sensory|compare|error|detect|actual|mismatch'),
    k('Corrections are made and the loop repeats', 'correct|adjust|modify|change|repeat|loop|again'),
    kb('It is a loop / circular — feedback returns to the start', 'loop|circle|circular|cycle|continuous|back to'),
  ],
  { verify: TX });

q(5, 'u5-7',
  'What two mechanisms are believed to increase synaptic strength?',
  `1. An increase in neurotransmitter release from the presynaptic neuron — more neurotransmitter released per impulse, so the signal arriving at the next cell is stronger.

2. An increase in the number and/or sensitivity of receptors on the postsynaptic membrane — the receiving neuron becomes more responsive to the same amount of neurotransmitter.

One is about sending harder, the other about listening better. Together they are the cellular basis of long-term potentiation, and therefore of motor learning: repeated activation of a pathway physically strengthens it, which is what "the movement is becoming automatic" actually means at the level of tissue.`,
  [
    k('Increased neurotransmitter release from the presynaptic neuron', 'neurotransmitter|presynaptic|pre synaptic|release|more.*release|sending'),
    k('More or more sensitive receptors on the postsynaptic neuron', 'receptor|postsynaptic|post synaptic|sensitiv|receiving|more receptors'),
    kb('Together these underlie long-term potentiation', 'long term potentiation|ltp|potentiation'),
  ],
  { verify: TX });

q(5, 'u5-8',
  'Describe open-loop motor control. Why does it produce movements more quickly than closed-loop motor control does?',
  `Open-loop control is feedforward. The entire motor program is planned in advance and sent as a complete package; the movement then runs to completion without using ongoing sensory feedback to steer it. Once launched it can't be corrected mid-flight — you can miss, but you can't adjust.

It's faster because it skips the loop. Closed-loop control has to pay for a full circuit on every correction: receptors detect, signals travel up the ascending tracts, the CNS compares against the intended movement, an error is computed, a corrective command travels back down, and the muscles respond. That takes time — long enough that for a fast movement the correction would arrive after the movement was already over. Open-loop pays none of that cost, because there's nothing to wait for.

The trade-off is accuracy for speed, and it explains why fast movements are only as good as the program driving them. A sprint, a throw, an Olympic lift, a punch — all open-loop. Which is also why you never load or speed up a pattern the client hasn't yet built correctly: at speed there is no opportunity to fix it, so whatever program exists is what gets expressed.`,
  [
    k('Pre-planned / feedforward — the whole command is sent in advance', 'pre planned|preplanned|planned in advance|feedforward|feed forward|advance|programmed|all at once'),
    k('It does not use ongoing sensory feedback', 'no feedback|without feedback|doesn\'t use feedback|not use feedback|no sensory|ignore feedback'),
    k('Faster because there is no delay waiting for feedback and correction', 'faster|quicker|no delay|skip|time|don\'t have to wait|no correction|saves time'),
    k('Cannot be corrected once it has started', 'cannot correct|can\'t correct|no adjust|can\'t change|committed|once started'),
    kb('Used for rapid / ballistic movements — sprinting, throwing, Olympic lifts', 'ballistic|rapid|fast movement|sprint|throw|jump|olympic|punch|explosive'),
  ],
  { verify: TX });

q(5, 'u5-9',
  'What are the two reasons knee valgus can be detrimental to a person? Name three exercises in the gym, and three movements in daily life, during which a client might experience knee valgus.',
  `Two reasons:
1. Injury risk. Valgus loads structures that aren't built for it — tensile strain on the ACL and MCL, compression of the lateral compartment and medial meniscus, and lateral patellar tracking that raises patellofemoral stress. Dynamic valgus on landing is one of the best-established mechanisms of non-contact ACL injury.
2. Lost performance. Valgus is an energy leak. Force that should travel from the ground straight up through the leg instead disperses sideways as the knee collapses, so less of it reaches the bar or the ground. The hip is also in a poor position for the glutes to produce force, so the strongest muscle in the chain is under-used.

Three gym exercises: squat (especially coming out of the bottom), lunge or step-up, and landing from a box jump. Also deadlift, leg press, single-leg RDL.

Three daily-life movements: climbing or descending stairs, standing up from a chair or a low sofa, and squatting down to pick up a child or a bag off the floor. Also stepping off a curb, getting out of a car, walking downhill.`,
  [
    k('Increased injury risk — ACL, MCL, meniscus, patellofemoral', 'injury|acl|mcl|meniscus|ligament|patell|knee pain|damage|tear'),
    k('Reduced performance — energy leak / poor force transfer', 'performance|energy leak|force|power|inefficient|weaker|transfer|leak'),
    k('Gym: squat', 'squat'),
    k('Gym: lunge or step-up', 'lunge|step up|step-up|split squat'),
    k('Gym: jumping or landing', 'jump|land|box|plyo|hop'),
    k('Daily life: stairs', 'stair|steps|climbing'),
    k('Daily life: getting up from a chair', 'chair|sit to stand|standing up|couch|sofa|seat'),
    k('Daily life: squatting to pick something up', 'pick up|picking|bend down|lifting|child|off the floor|ground'),
  ],
  { verify: TX });

q(5, 'u5-10',
  'Explain the importance of long-term potentiation for motor learning.',
  `Long-term potentiation is the persistent strengthening of a synapse that results from repeated, patterned activation of that pathway. Fire a circuit often enough and the connection physically changes: more neurotransmitter released, more and more sensitive receptors on the receiving side, and in time structural change — new synapses and dendritic spines.

It is the cellular mechanism of learning and memory, and therefore of motor learning specifically. When a client's new squat pattern starts to feel natural, that isn't a metaphor — the pathway carrying it has been physically potentiated.

Three practical consequences:
• Repetition is the currency. A pathway strengthens because it's activated repeatedly, so occasional practice doesn't build much. Frequency matters more than heroic single sessions.
• It's blind to quality. LTP strengthens whichever pathway you activate, so repetition of a faulty pattern potentiates the faulty pattern just as efficiently. Quality reps or don't bother.
• It takes time and it's use-dependent. This is the mechanism behind "permanent change takes months," and behind why a client who stops doing their home programme loses the gains — unused pathways weaken again.

The whole reason corrective exercise works at all is that the nervous system is plastic. LTP is what plasticity actually is at the synapse.`,
  [
    k('Persistent strengthening of synapses from repeated activation', 'strengthen|stronger|potentiat|repeated|repetition|persistent|lasting'),
    k('It is the cellular basis of learning and memory', 'learning|memory|cellular|mechanism|basis|how we learn'),
    k('Repeated correct practice makes the movement automatic / easier', 'automatic|easier|natural|less effort|efficient|second nature|without thinking'),
    k('Quality matters — it strengthens whatever is repeated, including faults', 'quality|correct|faulty|wrong|bad pattern|whatever|good or bad'),
    kb('Change is use-dependent — pathways weaken without practice', 'use it or lose|weaken|lose|detrain|stop practicing|fade|regress'),
  ],
  { verify: TX });

q(5, 'u5-11',
  'Outline the three factors that limit movement. Explain how each limitation can negatively affect the squat.',
  `1. Mobility — insufficient range of motion at a joint, whether from soft-tissue restriction, joint capsule stiffness or bony structure.
In the squat: limited ankle dorsiflexion is the classic one — the shin can't travel forward over the foot, so the heels lift, the trunk pitches forward to keep the centre of mass over the base, or the feet turn out and the arch collapses to steal range. Limited hip flexion means the client hits bony end range and the pelvis posteriorly tilts, producing the butt wink and loaded lumbar flexion.

2. Stability / motor control — the client has the range but can't control it. The joint isn't held where it should be during the movement.
In the squat: knee valgus, loss of neutral spine, rib flare, the feet collapsing into pronation, the trunk drifting to one side. Nothing is short and nothing is weak on isolated testing — the pattern just isn't being organised. The tell is that it improves immediately with a cue, a band or a slower tempo.

3. Strength — insufficient force production to complete the task.
In the squat: the client can descend fine but can't stand back up, the hips shoot up out of the bottom so the movement becomes a good morning, depth is lost as the set continues, or the whole pattern falls apart in the last two reps while looking clean in the first two.

The diagnostic value is in separating them, and the method is simple. Take the load off and slow it down. If the pattern is now correct, it was strength. If it's still wrong unloaded but improves the moment you cue it, it's motor control. If the client can't achieve the position even when you passively put them there, it's mobility.`,
  [
    k('Mobility — insufficient range of motion', 'mobility|range of motion|rom|flexibility|tight|restrict|stiff'),
    k('Stability / motor control — cannot control the available range', 'stability|motor control|control|coordination|can\'t control'),
    k('Strength — insufficient force production', 'strength|strong|weak|force|power'),
    k('Mobility limits the squat: heels rise, forward lean, butt wink', 'heel|forward lean|butt wink|lean forward|depth|toes out|ankle'),
    k('Motor control limits the squat: knee valgus, loss of neutral spine', 'valgus|knee.*in|caving|neutral spine|lumbar|rib flare|collapse'),
    k('Strength limits the squat: can\'t stand up, hips shoot up, form fails with fatigue', 'can\'t stand|cannot stand|hips shoot|good morning|fatigue|fails|breaks down|last rep'),
    kb('Unload and slow down to tell them apart', 'unload|remove load|light|slow|body weight|reduce'),
  ],
  { verify: TX });

/* ===================== UNIT 6 — PREPARING FOR THE CLIENT ===================== */

q(6, 'u6-1',
  'What are the two possible scenarios for a client meeting with you? Define and give an example of each scenario.',
  `Scenario 1 — the client has no pain or injury, and wants to move or perform better.
Corrective exercise here is preventive and performance-oriented. You screen, find the limitations, and address them so the client gets more out of training and is less likely to get hurt. Example: a recreational golfer with no symptoms who has lost thoracic rotation and can no longer get into his backswing; or a runner with no pain whose single-leg squat shows obvious hip drop.

Scenario 2 — the client has current or previous pain or injury.
Here your first job isn't corrective exercise at all: it's determining whether corrective exercise is even appropriate. You screen for red flags, distinguish medical pain from movement pain, and decide whether this person needs a referral before they need a programme. Example: a client with three months of shoulder pain during overhead pressing; or someone six months post ACL reconstruction, discharged from physio, who still can't control a step-down.

The distinction matters because it changes the first move. In scenario 1 you assess movement. In scenario 2 you screen for safety, and only then assess movement.`,
  [
    k('Scenario 1: no pain — wants better performance or movement', 'no pain|pain free|without pain|healthy|performance|improve|prevent|asymptomatic'),
    k('Scenario 2: current or previous pain or injury', 'pain|injury|injured|hurt|previous|history|symptom'),
    k('With pain, you must first determine whether corrective exercise is appropriate / screen and refer', 'appropriate|screen|red flag|refer|referral|rule out|safe|first'),
    kb('An example of each', 'for example|example|such as|like a|client who'),
  ],
  { verify: TX });

q(6, 'u6-2',
  'Outline the five red flags and give a brief explanation of why each might require a referral to a medical professional.',
  `1. Unexplained weight loss. Significant weight loss the client can't account for is a systemic sign — potentially malignancy, endocrine disease or infection. Nothing about it is musculoskeletal, and exercise won't touch it.

2. Constant pain, or night pain, unaffected by position or activity. Mechanical pain changes with movement and position; that's what makes it mechanical. Pain that is unremitting, wakes the client at night and doesn't vary with what they do is not coming from a movement problem — it suggests infection, tumour or inflammatory disease.

3. Bowel or bladder changes, or saddle anaesthesia. Loss of bowel or bladder control with numbness in the groin and inner thighs suggests cauda equina syndrome. This is a surgical emergency, not a referral you make next week.

4. Neurological signs — numbness, tingling, or true weakness. Especially in a dermatomal or peripheral nerve distribution, these suggest nerve root or peripheral nerve compromise, which needs a diagnosis before anyone loads it.

5. Recent significant trauma, or a history of cancer. A fall, a collision or an accident raises the possibility of fracture; a cancer history changes the index of suspicion for everything else, particularly with new unexplained bone pain. Fever or feeling systemically unwell belongs here too.

The rule underneath all five: red flags are not your problem to solve, and they are not your problem to diagnose. Recognise, refer, document. You lose nothing by referring someone who turns out to be fine, and you lose a great deal by training someone who isn't.`,
  [
    k('Unexplained weight loss', 'weight loss|losing weight|unexplained weight'),
    k('Constant or night pain, unrelieved by rest or position change', 'night pain|constant|unremitting|rest|doesn\'t change|not affected by position|wakes'),
    k('Bowel or bladder changes / saddle anaesthesia (cauda equina)', 'bowel|bladder|saddle|cauda equina|incontinen'),
    k('Neurological signs — numbness, tingling, weakness', 'numb|tingling|weakness|neurological|nerve|pins and needles|radiat'),
    k('Recent trauma or a history of cancer', 'trauma|accident|fall|fracture|cancer|tumor|tumour|malignan|history of'),
    k('Each requires referral to a medical professional', 'refer|referral|send|medical professional|doctor|physician|physical therapist|out of scope'),
    kb('Fever or feeling systemically unwell', 'fever|infection|unwell|sick|malaise|night sweat'),
  ],
  { verify: 'The specific five red flags are textbook-specific — confirm Waterbury\'s list against the main text.' });

q(6, 'u6-3',
  'Explain the difference between medical pain and movement pain. Give an example of each.',
  `Medical pain comes from a medical condition rather than from a mechanical problem with how the person moves. Its signature is that it does not change predictably with movement or position — it's present at rest, it may be constant or come in waves unrelated to activity, and no movement you test reliably reproduces or relieves it. It requires referral; it is not yours to treat.
Example: flank pain from a kidney stone, left arm and jaw pain of cardiac origin, abdominal pain referred to the back, or the deep unremitting bone pain of a tumour.

Movement pain is mechanical. It's provoked by a specific movement, position or load and it eases when that movement stops. It's reproducible — you can bring it on and take it away by changing what the client does — and it typically changes with position, tempo, load or range. This is the pain corrective exercise is actually for.
Example: shoulder pain that appears at 90° of abduction during an overhead press and disappears at the bottom; anterior knee pain going down stairs but not up; low back pain on loaded lumbar flexion that vanishes when the client hinges instead.

The practical test: if you can reliably change the pain by changing the movement, it's movement pain and you can work with it. If you can't make it better or worse with anything you do, be suspicious and refer.`,
  [
    k('Medical pain comes from a medical condition / pathology, not movement', 'medical condition|pathology|disease|systemic|internal|organ|not mechanical|not movement'),
    k('Medical pain does not change with movement or position; often present at rest', 'doesn\'t change|does not change|constant|at rest|regardless|unaffected|no matter'),
    k('Movement pain is provoked by a specific movement, position or load', 'specific movement|certain movement|position|load|provoke|brought on|during'),
    k('Movement pain eases when the movement stops — it is reproducible', 'stops|goes away|relieved|eases|reproduc|predictable|change it'),
    k('Medical pain requires referral; movement pain is what you work with', 'refer|referral|out of scope|doctor|can work with|our job|scope'),
    kb('An example of each', 'example|such as|for instance|like'),
  ],
  { verify: TX });

q(6, 'u6-4',
  'What are the two benefits of referring a potential or current client to a medical professional?',
  `1. It protects the client — and you. They get an accurate diagnosis and appropriate care for something you are not qualified to identify or treat, which means a serious condition doesn't go missed and doesn't get worse while you train around it. It also keeps you inside your scope of practice, which protects you legally and professionally.

2. It builds your professional credibility and your referral network. Referring appropriately signals to the client that you put their welfare above the session fee, which builds trust rather than losing it. And it starts a relationship with the physician, physical therapist or chiropractor you referred to — professionals who send clients back to trainers they trust. A good referral is one of the most reliable sources of new business a specialist has.

The mindset worth carrying: referring out is not admitting failure or losing a client. It's usually the fastest route to the client actually getting better, and they typically come back.`,
  [
    k('Protects the client — they get a proper diagnosis and appropriate care', 'protect|client|safe|safety|diagnosis|proper care|appropriate|right treatment|best interest'),
    k('Keeps you within your scope and protects you legally', 'scope|scope of practice|legal|liability|qualified|licensed|protect yourself|professional'),
    k('Builds credibility and trust with the client', 'credibility|trust|professional|reputation|respect|confidence'),
    k('Builds a referral relationship with health-care professionals', 'referral network|relationship|refer back|send clients|network|doctor.*send|two way'),
  ],
  { verify: TX });

q(6, 'u6-5',
  'What is an outcome goal? Why is it important to know what your client\'s outcome goal is as early as possible?',
  `An outcome goal is the meaningful, real-world result the client actually wants — what they want to be able to do in their life or their sport. Not a range-of-motion number and not a movement quality score. "I want to play 18 holes without my back seizing up." "I want to pick up my granddaughter." "I want to get back to running the trail loop on Sundays."

Why you need it early:
• It sets the destination. Every exercise you choose should be traceable back to it. Without it you're just collecting findings and fixing asymmetries that may not matter to this person.
• It makes the work meaningful, which drives adherence. Clients do the boring home programme when they can see how it connects to something they care about. That's the "meaning" leg of the Just Right Challenge.
• It tells you which outcome measures and performance goals to use, so you can prove progress in terms the client recognises.
• It lets you set realistic expectations at the start. If someone tells you in session one that they expect three months of shoulder pain to be gone in two weeks, you want to know that in session one — not in week three when they quit because you failed to meet a target you never knew existed.

The last one is the real reason for "as early as possible." Expectations are much easier to shape before the client has committed to them.`,
  [
    k('The real-world result the client wants — what they want to be able to do', 'real world|real-world|meaningful|what they want|be able to|life|sport|activity|function'),
    k('It directs and justifies your exercise selection', 'direct|guide|inform|choose|selection|program|design|relevant|drives'),
    k('It makes the work meaningful and improves adherence/motivation', 'meaningful|motivat|adherence|buy in|buy-in|compliance|stick with|engaged'),
    k('It lets you set realistic expectations early', 'expectation|realistic|timeline|manage|educate|early'),
    kb('It determines which outcome measures to track', 'outcome measure|measure|track|assess|test'),
  ],
  { verify: TX });

q(6, 'u6-6',
  'Define a performance goal. Explain how it differs from an outcome goal.',
  `A performance goal is a specific, measurable, physical benchmark that you and the client work toward directly — a stepping stone on the way to the outcome goal. "Achieve 15° more shoulder external rotation on the right." "Perform 10 step-downs on the left leg with no knee valgus." "Improve the LEFS score by 9 points."

How it differs from an outcome goal:

Outcome goal — the client's big-picture life or sport result. Defined in the client's language. Longer term. Not entirely under your control, since it depends on things beyond the gym.

Performance goal — a physical, measurable component of the capacity required for that outcome. Defined in your language and objectively measured. Short term, so it can be re-tested weekly or even within a session. Directly under your influence, which is exactly what makes it useful.

The relationship: string performance goals together and they add up to the outcome goal. And you need both — performance goals alone leave the client wondering what the point is, and outcome goals alone give you no way to demonstrate progress before the finish line. Hitting a series of small measurable wins is also what builds the sense of competence that keeps a client motivated.`,
  [
    k('A specific, measurable physical benchmark', 'specific|measurable|objective|benchmark|number|quantif|measure'),
    k('It is a stepping stone toward the outcome goal', 'stepping stone|step toward|leads to|builds toward|component|part of|milestone|smaller'),
    k('Outcome goal is the big-picture real-life result', 'outcome|big picture|real life|life|sport|end result|ultimate|what they want'),
    k('Performance goals are shorter term and directly measurable/trackable', 'short term|shorter|weekly|session|track|retest|re test|measure progress'),
    kb('Performance goals are more directly under your control', 'control|influence|you can|directly|within your'),
  ],
  { verify: TX });

q(6, 'u6-7',
  'What is an outcome measure? What is the benefit of using the PIM scale with clients? Give an example of using a test, outcome measure, and performance goal for a client with knee pain.',
  `An outcome measure is a standardised tool used to quantify a client's status and track change over time. Because it's standardised, reliable and valid, the number means the same thing this week as it did last week — so a change in the score reflects a change in the client, not a change in how you happened to measure. LEFS, UEFI, a numeric pain rating and goniometric ROM are all outcome measures.

The PIM scale is a pain intensity measure — the client rates pain, typically 0 to 10, during a specific movement rather than in general. The benefits: it's fast and needs no equipment; it quantifies something otherwise entirely subjective so it can be tracked; it's client-specific, because it's their rating of their pain; and critically, tying the rating to a specific movement makes it sensitive to change. "How's your knee?" gets you "about the same." "Rate the pain going down the stairs, 0 to 10" gets you a 6 that was an 8 last week — which is evidence, and which the client can feel.

Worked example — client with anterior knee pain descending stairs:
• Test: single-leg step-down from a 20 cm step, left leg. You're watching for knee valgus, pelvic drop and trunk shift, and asking for a PIM rating during the movement.
• Outcome measures: LEFS score at baseline, plus PIM during the step-down.
• Performance goal: perform 10 controlled step-downs on the left with the knee tracking over the second toe, no pelvic drop, and PIM of 2 or less — with the LEFS improved by at least 9 points.
• Outcome goal, for context: walk down the two flights of stairs at work without thinking about the knee.

Notice how the four nest inside each other. The test reveals the problem, the outcome measures quantify it, the performance goal defines what "better" looks like this month, and the outcome goal is why the client is in the room at all.`,
  [
    k('A standardised tool that quantifies status and tracks change over time', 'standardized|standardised|tool|quantif|measure|track|change|over time|objective'),
    k('It must be reliable and valid so change is real', 'reliable|valid|consistent|accurate|meaningful|trust'),
    k('PIM = a pain intensity rating during a specific movement', 'pain', 'intensity|rate|rating|scale|0 to 10|zero to ten|number'),
    k('Benefit: quantifies subjective pain so it can be tracked, and is tied to a movement', 'subjective|quantif|track|objective|specific movement|compare|sensitive|monitor'),
    k('Example test: single-leg squat or step-down', 'step down|step-down|single leg|squat|test'),
    k('Example performance goal: controlled reps without valgus / reduced pain score', 'valgus|no pain|pain.*2|reduce|control|without compensation|reps'),
  ],
  { verify: 'PIM is a course-specific term — confirm the exact name, scale and intended use in the main text.' });

q(6, 'u6-8',
  'What\'s the difference between acute pain and chronic pain? What factors make chronic pain especially difficult when working with a client?',
  `Acute pain is recent in onset and corresponds to actual or threatened tissue damage. It's within the normal tissue healing timeframe — roughly up to six weeks — it's protective and useful, it's usually proportional to the injury, and it resolves as the tissue heals.

Chronic pain persists beyond the normal healing time, conventionally more than three months. The key point is that it no longer reliably reflects the state of the tissue. The nervous system has become sensitised: the pain system itself has changed, the threshold has dropped, and pain can be produced by inputs that shouldn't be painful at all.

What makes it difficult:
• Pain is a poor guide to loading. In acute pain, pain roughly tracks tissue damage. In chronic pain it doesn't, so "listen to your body" stops being reliable advice in either direction — you can't use pain as your progression signal.
• Central sensitisation amplifies everything. Small stimuli produce large pain, pain spreads beyond the original area, and flare-ups happen without a mechanical trigger.
• Psychosocial factors are now driving a lot of it. Fear-avoidance, catastrophising, poor sleep, anxiety and depression are commonly present and genuinely modulate pain. They also predict outcome better than imaging does.
• Movement fear and guarding are baked in. The client has spent months avoiding certain movements, so they've lost capacity and confidence, and they hold protective tension that itself limits movement.
• Progress is slow and non-linear. There will be flare-ups that aren't your fault and aren't the client's, and both of you need to expect them or the first one will end the programme.
• Expectations are often unrealistic. Someone in pain for a year frequently wants it gone in a fortnight.

Practically: work with objective outcome measures rather than day-to-day pain, progress by graded exposure, educate the client about why hurt doesn't equal harm, celebrate function returning rather than pain leaving, and refer when a multidisciplinary team is what's actually needed.`,
  [
    k('Acute = recent onset, within normal tissue healing time', 'acute', 'recent|new|short|healing|weeks|days|6 weeks|six weeks'),
    k('Acute pain reflects actual tissue damage and is protective', 'tissue damage|injury|protective|warning|proportional|reflects'),
    k('Chronic = persists beyond normal healing time (>3 months)', 'chronic', '3 month|three month|beyond|longer|persist|months'),
    k('Chronic pain no longer reflects tissue state — central sensitisation', 'sensitiz|sensitis|nervous system|central|not tissue|no longer|amplif|brain'),
    k('Psychosocial factors: fear-avoidance, catastrophising, anxiety, depression', 'fear|avoid|catastroph|anxiety|depress|psycholog|psychosocial|stress|belief'),
    k('Pain is an unreliable guide to loading and progress is non-linear', 'unreliable|poor guide|can\'t use pain|non linear|nonlinear|flare|slow|ups and downs|setback'),
    kb('Guarding and lost confidence in movement', 'guard|protect|afraid to move|confidence|avoid movement|deconditioned'),
  ],
  { verify: TX });

q(6, 'u6-9',
  'A client has been cleared to exercise but has suffered from shoulder pain while exercising over the last three months. He tells you that he expects the pain to be gone within two weeks. Explain whether that\'s a realistic goal and what steps you\'ll take to influence your client, if any are necessary.',
  `No, it isn't realistic, and saying so early is part of the job.

Three months puts this into chronic territory. The tissue has adapted, the motor pattern that provoked it has been rehearsed for twelve weeks, and the nervous system has likely sensitised. Permanent change to tissues and motor programs takes months of mobilisations, correctives and reassessments — not a fortnight. If you let a two-week expectation stand, one of two things happens: he quits at week three convinced you failed, or he pushes too hard chasing a deadline and flares it.

What I'd do:

1. Educate before I train. Explain in plain language why three months of symptoms takes longer than three months of nothing — the pattern has been practised, and the nervous system changes on a scale of months. Reframe the timeline without killing his motivation: "we should have you moving better in the first session; we should have it durably better over months."

2. Re-screen despite the clearance. Medical clearance doesn't tell me what's provoking it. I'd confirm no red flags, and establish whether this is movement pain — can I reproduce and abolish it by changing what he does? If I can't change it with anything, that's a second referral conversation.

3. Set baselines immediately. UEFI at intake, and a PIM rating on the specific movement that hurts, plus an overhead assessment. Without a baseline I have no way to show him progress, and this is a client who will need to see it.

4. Replace the outcome expectation with performance goals. Give him something to hit in two weeks that's genuinely achievable — 15° more pain-free elevation, or overhead pressing to shoulder height with a PIM of 2. He gets the early win and the sense of competence; the timeline gets reset without him feeling he's been told "no."

5. Re-test frequently and show him the numbers. Objective improvement is what makes a longer timeline tolerable.

6. Agree what we're actually chasing. Pain-free function in the movements he cares about is the outcome goal — not zero pain by a calendar date.

The general principle: never simply agree to an unrealistic timeline to keep a client happy, and never just flatly contradict them either. Replace the unrealistic expectation with a realistic one that still gives them something to win in the short term.`,
  [
    k('No — two weeks is not realistic', 'not realistic|unrealistic|no|isn\'t realistic|too soon|too short'),
    k('Three months of symptoms is chronic — change takes months', 'chronic|three month|3 month|months|long|time|nervous system|motor program'),
    k('Educate the client and reset expectations without demotivating them', 'educate|explain|expectation|reset|manage|realistic|communicate|teach'),
    k('Establish baseline outcome measures (UEFI, PIM, overhead assessment)', 'baseline|outcome measure|uefi|pim|pain scale|assess|measure|test'),
    k('Set short-term performance goals so he sees early progress', 'performance goal|short term|small win|early|progress|milestone|achievable'),
    k('Re-test frequently and show objective improvement', 'retest|re test|reassess|show|track|demonstrate|prove|objective'),
    kb('Re-screen for red flags despite the clearance', 'red flag|screen|refer|clearance|rule out'),
  ],
  { verify: TX });

q(6, 'u6-10',
  'Explain how the two evidence-based performance measures, the LEFS and UEFI, are scored. What general types of movements do these measures assess? How do you know that a positive change has been made? Why is it important that a performance measure has been shown to be reliable and valid?',
  `Scoring. Both are self-reported questionnaires with the same structure: 20 items, each rated 0 to 4, where 0 is "extreme difficulty or unable to perform" and 4 is "no difficulty." Maximum score 80 on each. Higher is better — 80 means no reported functional limitation.

What they assess.
LEFS — Lower Extremity Functional Scale: everyday lower-body function. Walking, stairs, squatting, standing, running, getting in and out of a car, putting on shoes, lifting objects from the floor, hopping, rolling over in bed.
UEFI — Upper Extremity Functional Index: everyday upper-body function. Reaching overhead, lifting and carrying, pushing and pulling doors, household and yard work, sleeping on the affected side, dressing, using a keyboard, recreational activities using the arm.

Both deliberately ask about real-life tasks rather than impairments — which is exactly why they map onto outcome goals rather than performance goals.

Knowing a change is real. Compare the change against the measure's minimal detectable change and minimal clinically important difference — for the LEFS, commonly cited as around 9 scale points. Below that threshold the change could be measurement error or the client's mood on the day; at or above it, you can say a genuine, clinically meaningful improvement has occurred. Two points up is noise. Twelve points up is progress.

Why reliability and validity matter. Reliability means the tool gives consistent results on repeat administration when nothing has actually changed — without it, you can't tell whether a different score means a different client or just a different day. Validity means the tool actually measures what it claims to. A measure can be reliable but not valid, giving you the same wrong answer every time.

You need both, for three reasons: so the change you report to the client is real rather than an artefact; so you can make defensible programming decisions rather than chasing noise; and so your documentation means something to the physician or physical therapist you're communicating with. An unreliable measure isn't a weak measure — it's worse than none, because it produces confident conclusions that aren't true.`,
  [
    k('20 items scored 0–4, maximum 80 points', '20|twenty', '0 to 4|zero to four|0-4', '80|eighty'),
    k('Higher score = better function', 'higher|greater|more.*better|80.*best|maximum.*no difficulty'),
    k('LEFS assesses lower body everyday function', 'lefs|lower extremity', 'walk|stair|squat|run|lower body|leg'),
    k('UEFI assesses upper body everyday function', 'uefi|upper extremity', 'reach|lift|carry|overhead|upper body|arm'),
    k('A real change exceeds the minimal detectable / clinically important difference (~9 points)', 'minimal detectable|mcid|mdc|clinically important|9 point|nine point|threshold|meaningful change'),
    k('Reliability = consistent results on repeat testing', 'reliab', 'consistent|repeat|same result|reproduc|test retest'),
    k('Validity = it measures what it claims to measure', 'valid', 'measures what|actually measur|what it claims|supposed to'),
    k('Without both you cannot tell real progress from measurement error', 'error|noise|can\'t tell|meaningless|false|misleading|confidence|trust the'),
  ],
  { verify: TX });

/* ===================== UNIT 7 — CREATE A JUST RIGHT CHALLENGE ===================== */

q(7, 'u7-1',
  'What three factors are necessary for a client to have a meaningful experience during a corrective exercise session? What three factors are necessary to create a Just Right Challenge?',
  `Three factors for a meaningful experience — and the same three create the Just Right Challenge:

1. Meaning. The activity has to matter to this client, and they have to be able to see the line between what you're asking them to do and the outcome they came for. A dead bug is meaningless until it's explained as the reason they'll be able to lift their toddler without their back going.

2. Motivation. The client has to want to do it — driven by the three psychological factors of autonomy, belonging and competence.

3. Capacity. The task has to be matched to what the client can currently do. Hard enough to demand real attention and produce adaptation, easy enough that they can actually succeed at it. Too easy and there's no stimulus and no engagement; too hard and they fail, compensate, and rehearse the wrong pattern while losing confidence.

The Just Right Challenge is the point where all three intersect: meaningful work, at a difficulty the client can just manage, that they're motivated to do. It's "just right" in the Goldilocks sense — the level where the client is stretched but successful, which is where both motor learning and adherence happen.

Practically, capacity is the one you're adjusting rep to rep. You find the Just Right Challenge by regressing until the movement is clean and progressing the moment it's easy.`,
  [
    k('Meaning — the task matters to the client', 'meaning|meaningful|matters|relevant|purpose|why|connect'),
    k('Motivation', 'motivat|want to|desire|drive|engaged'),
    k('Capacity — matched to the client\'s current ability', 'capacity|ability|able|current level|matched|appropriate|can do'),
    k('Hard enough to challenge but easy enough to succeed', 'challeng|hard enough|not too hard|too easy|succeed|success|just right|goldilocks|appropriate level'),
    kb('Too hard causes compensation and lost confidence; too easy provides no stimulus', 'too hard|compensat|fail|too easy|no stimulus|bored|confidence'),
  ],
  { verify: TX });

q(7, 'u7-2',
  'What are the three psychological factors necessary to motivate a client? Define and give a real-world example of each.',
  `1. Autonomy — the sense of having choice and control over what you're doing. People commit to what they've chosen and comply grudgingly with what they've been assigned.
Example: instead of prescribing three correctives, tell the client "these two are non-negotiable, now pick a third from these three options." Or let them choose the order of the session, or whether the home programme happens in the morning or the evening. The clinical content doesn't change; the ownership does.

2. Belonging (relatedness) — feeling connected to, and cared about by, other people. Humans persist at things that connect them to others.
Example: remembering that his daughter's wedding is in June and asking about it; running a small-group class of clients working on similar issues so they know each other's names; a check-in text on the day you know they're doing the home programme alone. It's the reason group training adherence beats solo adherence even when the programming is worse.

3. Competence — feeling capable, and seeing yourself improve. Nothing kills motivation faster than repeatedly failing at something.
Example: choosing a first-session corrective the client can succeed at immediately, then showing them the re-test — "your overhead reach was here at the start, it's here now." Or reporting the LEFS improving 11 points. Give them a visible win in session one, and make progress measurable so the improvement isn't a matter of opinion.

These are the three pillars of self-determination theory, and they're doing more work in your retention rate than your programming is. The client who quits usually hasn't decided the exercises were wrong — they've decided they had no say, no connection, or no evidence they were getting better.`,
  [
    k('Autonomy — choice and control', 'autonomy|autonom', 'choice|control|choose|own|decide|say in'),
    k('Belonging / relatedness — feeling connected and cared about', 'belong|relatedness|connect|part of|community|group|cared|relationship'),
    k('Competence — feeling capable and seeing improvement', 'competence|competent|capable|able|success|improve|progress|mastery'),
    k('A real-world example of each', 'example|for instance|such as|let them|show them'),
    kb('Show measurable progress to build competence', 'retest|re test|show|measure|prove|demonstrate|see.*progress|number'),
  ],
  { verify: TX });

q(7, 'u7-3',
  'Explain the difference between an internal cue and an external cue. Which one has research shown to be more effective and for what type of movement? Explain how you would provide an external cue for a client who has problems achieving full hip extension at the top of a deadlift.',
  `An internal cue directs the client's attention to their own body — a muscle, a joint, a body part. "Squeeze your glutes." "Pull your shoulder blades down and back." "Tighten your abs."

An external cue directs attention to the effect of the movement, or to an object in the environment. "Push the floor away." "Drive your hips to the wall in front of you." "Make the band go slack."

Research consistently favours the external cue — for immediate performance, for retention, and for transfer. The effect is strongest for complex, multi-joint, skilled and whole-body movements, which is most of what you coach. The explanation is the constrained action hypothesis: focusing internally makes the client consciously interfere with motor control processes that run better automatically. Focus on the outcome and the nervous system self-organises the details.

Internal cues aren't useless — they have a place in isolated activation work where the client genuinely can't find a muscle, and in bodybuilding-style hypertrophy work. But for movement quality, default external.

For a client who can't achieve full hip extension at the top of a deadlift:
• Hold your hand, or hang a band, a few inches in front of their hips: "drive your hips forward until you touch my hand."
• "Stand tall and push the floor away from you."
• "Point your belt buckle at the wall in front of you."
• "Finish like someone's pulling you up by a string on the top of your head."
• Put a resistance band around the hips pulling backward: "drive forward against the band until it stops you."

Compare that to "squeeze your glutes at the top," which is what most people say, and which is internal. Same intent, worse delivery. The band version is the best of the set, because it turns the cue into a target the client can feel without you speaking at all.`,
  [
    k('Internal cue directs attention to the body / a muscle', 'internal', 'body|muscle|joint|squeeze|body part|themselves'),
    k('External cue directs attention to the effect or an object in the environment', 'external', 'effect|object|environment|outcome|floor|wall|band|outside'),
    k('External cues are more effective', 'external', 'more effective|better|superior|research|shown|evidence'),
    k('Especially for complex, multi-joint, whole-body movements', 'complex|multi joint|multijoint|whole body|compound|skilled|large'),
    k('Deadlift example: an external target in front of the hips (band, hand, wall)', 'band|hand|wall|touch|target|push the floor|belt buckle|drive.*hips forward'),
    kb('Constrained action hypothesis — internal focus interferes with automatic control', 'constrained action|interfere|conscious|automatic|self organiz|disrupt'),
  ],
  { verify: TX });

q(7, 'u7-4',
  'How often should you provide feedback? At what point during a workout?',
  `Not after every rep. Constant feedback produces better performance in the moment and worse learning — the client becomes dependent on your voice as an external source of correction and never builds their own internal error-detection. Take the coach away and the pattern falls apart, which means it was never actually learned.

So: intermittent and faded. Feed back on roughly every third to fifth rep early on, and deliberately reduce the frequency as the client improves — that's a faded feedback schedule. Summary feedback also works well: let them complete the set, then give one or two points about it. And leave a short delay after the rep rather than talking over it, so the client has a moment to feel what happened and form their own judgement first. Ask before you tell — "how did that one feel?" — because a client who can detect their own error is a client who no longer needs you.

When in the workout: early, while they're fresh. Attention and movement quality are highest at the start of a session and the start of a set, so that's when new information can actually be absorbed and acted on. Once fatigue sets in, the client can't execute what you're telling them, so the cue just becomes noise attached to a rep they performed badly.

Concretely: coach the new pattern early in the session, before the fatiguing work; give feedback in the first half of a set rather than the last; and don't try to fix technique on the final grinding reps — stop the set instead.

Keep the volume of information low too. One cue at a time. A client given three corrections executes none of them.`,
  [
    k('Not after every rep — intermittent rather than constant', 'not every|intermittent|occasional|every third|every 3|every few|periodic|not constant'),
    k('Constant feedback creates dependency and harms retention', 'depend|reliant|rely|crutch|retention|learning|won\'t learn|hurts'),
    k('Reduce / fade the frequency as the client improves', 'fade|reduce|less|decrease|wean|taper|as they improve'),
    k('Give it early in the session/set, while the client is fresh', 'early|beginning|start|fresh|first|before fatigue'),
    k('Avoid feedback on fatigued reps', 'fatigue|tired|end of the set|last rep|worn out'),
    kb('One cue at a time', 'one cue|single|one thing|not too many|limit'),
  ],
  { verify: 'Feedback frequency and timing recommendations are course-specific — confirm the exact guidance in the main text.' });

q(7, 'u7-5',
  'Give an example of how you would know whether the exercise you selected is appropriate for your client.',
  `The exercise is appropriate when the client can hit every critical event, with correct technique, for every prescribed rep, without pain, and without needing to be cued on each repetition. Rep one and rep ten look the same.

Worked example — I prescribe a goblet squat to a box for 3 sets of 8.

Signs it's appropriate: they maintain a neutral spine and ribs-down position throughout; the knees track over the second toes with no valgus; the heels stay planted; the eighth rep looks like the first; they report no pain; and I only need to cue occasionally, not constantly. And when I re-test — overhead reach, or their PIM rating on stairs — it's improved or unchanged, not worse.

Signs it's too hard, so I regress: valgus appears by rep five; the low back rounds at the bottom; the heels lift; they need a cue every single rep to hold position; pain increases; or the last two reps are visibly worse than the first two. I'd regress to a box squat with a higher box, or to a supported squat holding a suspension trainer, or drop to 5 reps per set.

Signs it's too easy, so I progress: it's flawless with zero attention, they report no challenge at all, and there's no change on re-test because nothing was demanded. I'd progress by adding load, adding range, slowing the tempo, or removing the box.

The test-retest is the honest arbiter. If the movement looks good and the re-test improved, the selection was right. If the movement looks good but nothing changed on re-test, it was too easy or it wasn't addressing the limitation.`,
  [
    k('The client can perform it with correct technique for all prescribed reps', 'correct|proper|good technique|form|all the reps|every rep|quality'),
    k('Without compensation and without pain', 'compensat|no pain|pain free|without pain|no valgus|holds position'),
    k('Quality does not degrade from the first rep to the last', 'first.*last|degrade|deteriorate|breaks down|last rep|maintain|consistent|same'),
    k('It does not require constant cueing', 'constant cue|every rep|cue.*every|need cueing|prompt'),
    k('If they compensate or it hurts, regress it; if it is effortless, progress it', 'regress|easier|progress|harder|advance|scale|adjust|change'),
    kb('The re-test confirms it — improvement means the selection was right', 'retest|re test|reassess|test retest|improve|confirm'),
  ],
  { verify: TX });

q(7, 'u7-6',
  'Explain how you should approach loading and movement speed during the initial stages of a corrective exercise program. Which parameter should you progress first and why?',
  `In the initial stages, keep both low: light load and slow, controlled speed.

Light load, because load drives compensation. Add weight to a pattern a client can't yet organise and the nervous system will recruit whatever it can to complete the task — which is the definition of the compensation you're trying to eliminate. Load also biases the client toward the outcome (moving the weight) rather than the pattern.

Slow speed, because slow movement is closed-loop movement. The client has time to receive sensory feedback, compare it against the intention, and correct mid-rep — and time for you to cue. Fast movement is open-loop: pre-programmed, uncorrectable once launched, and it simply expresses whatever program already exists. Early on, that's the faulty one.

Which to progress first: movement speed, before load.

The reasoning. Real life and sport happen at speed — a client who can only control a pattern slowly hasn't finished learning it, they've learned a slow version of it. Progressing speed while the load is still light is also the safer experiment: if the pattern breaks down at speed, you find out under a weight that can't hurt them, and you simply slow back down. Progressing load first does the opposite — it adds the highest-consequence variable to a pattern that hasn't yet been proven at anything other than a crawl, and heavy plus fast is where people get hurt.

There's a motor-learning argument too. The migration from closed-loop to open-loop control is exactly what speed progression trains. Load doesn't drive that transition — speed does.

So the sequence is: light and slow → light and faster → heavier and slow → heavier and faster, re-checking quality at every step and dropping back the moment the critical events stop being met.`,
  [
    k('Start with light load', 'light|low load|minimal|body weight|no weight|reduce load'),
    k('Start with slow, controlled movement speed', 'slow|controlled|deliberate|tempo|steady'),
    k('Slow speed allows sensory feedback and correction (closed-loop)', 'feedback|closed loop|correct|feel|aware|time to|sense'),
    k('Progress speed first', 'speed', 'first|before|prior|initially|start with'),
    k('Because real life and sport happen at speed, and speed exposes faults safely', 'real life|sport|function|daily|safe|light|exposes|find out|before adding weight'),
    kb('Heavy load too early drives compensation', 'compensat|too heavy|load.*compensat|break down|cheat'),
  ],
  { verify: 'Whether the text says progress speed before load is course-specific — confirm the order Waterbury recommends.' });

q(7, 'u7-7',
  'What is an outcome measure? What is the benefit of using the PIM scale with clients? Give an example of using a test, outcome measure, and performance goal in a client with knee pain.',
  `This question repeats from Unit 6 — the workbook asks it twice, which is a fair signal that it's exam material.

An outcome measure is a standardised, reliable and valid tool for quantifying a client's status and tracking change over time: LEFS, UEFI, a pain rating, measured ROM.

The PIM scale is a pain intensity rating — typically 0 to 10 — taken during a specific movement rather than in general. Its benefits: fast, no equipment, client-specific, and it turns something purely subjective into a number you can track. Anchoring it to a specific movement is what makes it sensitive enough to detect change week to week.

Worked example, client with anterior knee pain on stairs:
• Test — single-leg step-down from a 20 cm step, watching for knee valgus, pelvic drop and trunk shift, with a PIM rating taken during the movement.
• Outcome measures — LEFS at baseline and re-measured every few weeks, plus the PIM rating during the step-down.
• Performance goal — 10 controlled step-downs on the affected leg, knee tracking over the second toe, no pelvic drop, PIM of 2 or less; LEFS improved by at least 9 points.
• Outcome goal, sitting above all of it — descend the stairs at work without thinking about the knee.

The test finds the problem, the outcome measures quantify it, the performance goal defines this month's target, and the outcome goal is why the client showed up.`,
  [
    k('A standardised tool that quantifies status and tracks change', 'standardized|standardised|quantif|track|measure|objective|over time|tool'),
    k('PIM = pain intensity rated during a specific movement', 'pain', 'intensity|rate|rating|scale|0 to 10|number'),
    k('Benefit: makes subjective pain trackable and is tied to a movement', 'subjective|track|objective|compare|monitor|specific movement|sensitive'),
    k('Test example: single-leg step-down or squat', 'step down|step-down|single leg|squat|test'),
    k('Performance goal example: controlled reps, no valgus, reduced pain rating', 'valgus|no compensation|control|reps|pain.*2|reduce|lefs|9 point'),
  ],
  { verify: 'PIM is a course-specific term — confirm the exact name, scale and intended use in the main text.' });

q(7, 'u7-8',
  'Which is generally better for motor learning, two sets of 15 reps or five sets of 6 reps? Why?',
  `Five sets of 6. Both give you 30 reps; what differs is the quality of those 30 and how they're distributed.

Why 5×6 wins:

Quality per rep. In a set of 15, the last several reps are performed under accumulating fatigue, and fatigue degrades movement quality — that's when valgus appears, the spine loses neutral, and the shoulder shrugs. Those late reps aren't neutral; they're rehearsal of the compensation. Since the nervous system potentiates whatever pathway you repeat, you're actively practising the fault. With 6 reps you're finishing each set before quality falls off, so all 30 reps are votes for the correct pattern.

Distributed rather than massed practice. Five sets means five separate bouts with rest between, and distributed practice reliably beats massed practice for retention — which is the goal, since retention is what motor learning actually means. The rest also restores attention, and motor learning is attention-dependent.

More opportunities to start well. Five first-reps, each preceded by a chance to reset position and take a cue, versus two.

Better positioned for speed. If you're progressing movement speed before load, short sets let you keep the speed high without fatigue contaminating it.

The general rule: for motor learning, more sets of fewer reps beats fewer sets of more reps. Stop the set while it still looks good. If you want more work, add a set, not reps.

(The exception is when the goal is metabolic conditioning or hypertrophy rather than motor learning — but that's a different goal, and in a corrective context it isn't the one.)`,
  [
    k('Five sets of six is better', 'five sets|5 sets|5x6|five by six|fewer reps|more sets'),
    k('Fatigue degrades quality, so later reps of a long set reinforce compensations', 'fatigue|tired|quality|degrade|breaks down|compensat|sloppy|late reps|last reps'),
    k('Every rep stays high quality', 'quality|good rep|correct|clean|perfect practice|all the reps'),
    k('Distributed practice with rest beats massed practice for retention', 'rest|distributed|spaced|between sets|recover|retention|massed'),
    kb('More opportunities to reset and receive a cue', 'reset|start|cue|opportunit|fresh start'),
  ],
  { verify: TX });

q(7, 'u7-9',
  'How does stress affect motor learning? Which two neurotransmitters are increased during stress?',
  `Stress impairs motor learning — but the relationship isn't linear. A modest amount of arousal helps: it sharpens attention and improves performance. Past an optimum, more arousal makes things worse, which is the inverted-U. High or chronic stress is squarely on the wrong side of it.

How it interferes:
• Attention narrows and fragments. The client can't attend to the cue you gave them, and motor learning is attention-dependent.
• Memory consolidation is disrupted. Practising is not the same as retaining, and consolidation is what turns a session into a lasting change. Stress and the poor sleep that accompanies it both degrade it.
• Baseline muscle tone and guarding rise. A stressed client is stiffer, breathes into their chest rather than the diaphragm, and holds protective tension — which limits the very ranges you're working on.
• Sympathetic dominance biases the whole system toward threat. Pain is amplified, protective patterns are favoured, and recovery is impaired.
• Fatigue and poor sleep travel with stress, and both directly reduce the quality of practice.

Two neurotransmitters increased during stress: norepinephrine (noradrenaline) and dopamine. Both rise in the prefrontal cortex under stress, and at high levels they impair prefrontal function — the executive control you need for deliberate skill acquisition. (Cortisol is also elevated, but it's a hormone, not a neurotransmitter.)

What to do about it: don't try to teach a new pattern to a client who has arrived wound up. Start the session with a few minutes of supine diaphragmatic breathing — it's a direct parasympathetic lever, it's already step one of your alignment sequence, and it makes the rest of the session more productive.`,
  [
    k('Stress impairs motor learning', 'impair|hurt|worse|reduce|negative|interfere|harder|inhibit'),
    k('It narrows attention and disrupts memory consolidation', 'attention|focus|concentrat|memory|consolidat|retention|distract'),
    k('It increases muscle tension, guarding and protective patterns', 'tension|guard|tight|protective|stiff|brace|tone'),
    k('Norepinephrine / noradrenaline', 'norepinephrine|noradrenaline|nor epinephrine'),
    k('Dopamine', 'dopamine'),
    kb('Diaphragmatic breathing downregulates the stress response', 'breathing|diaphragm|parasympathetic|calm|downregulat|relax'),
  ],
  { verify: 'The two neurotransmitters named are course-specific — confirm against the main text (some sources name epinephrine rather than dopamine).' });

/* ===================== UNIT 8 — SINGLE-JOINT MOVEMENT ANALYSIS ===================== */

q(8, 'u8-1',
  'When a client\'s primary training goal is to get in better shape, explain why it\'s important for that client to do the fewest corrective exercises possible.',
  `Because correctives are not what they came for, and every minute spent on them is a minute not spent on the thing that achieves their actual goal.

Four reasons:

1. Their outcome goal is fitness, not correction. Corrective exercise is a means to that end — it earns its place by making the training work better or safer, not by existing. Thirty minutes of correctives inside a sixty-minute session halves the training stimulus that produces the result they're paying for.

2. Adherence collapses. A client who wanted to get in shape and finds themselves doing physio-flavoured floor work stops coming. They don't feel like they trained. Meaningfulness is one of the three requirements for a Just Right Challenge, and endless correctives fail that test hard.

3. Fewer, better-targeted correctives work better than many. If you prescribe eight drills and the client improves, you have no idea which one did it. Two well-chosen correctives aimed at the biggest limitation, re-tested every session, tells you what's working and lets you drop what isn't.

4. Compliance is finite. A client will reliably do two drills at home. They will not do eight. Prescribing eight typically gets you zero.

The practical approach: find the single biggest limitation, address it with the minimum effective dose, fold the correctives into the warm-up rather than carving out separate time, use loaded correctives that double as training where possible, and re-test constantly so you can stop doing anything that isn't producing change. Then get on with training them.`,
  [
    k('Their goal is fitness, not corrective exercise — correctives are a means to the end', 'their goal|what they want|fitness|in shape|means to|not the goal|serves'),
    k('Time spent on correctives is time not spent training toward their goal', 'time|minutes|takes away|less time|instead of|session|training time'),
    k('Adherence and motivation suffer if it feels like rehab', 'adherence|motivat|quit|stop coming|boring|rehab|buy in|compliance|enjoy'),
    k('Fewer, targeted correctives make it clear what is actually working', 'fewer|targeted|which one|know what|identify|effective|biggest|specific'),
    kb('Clients will do two home exercises, not eight', 'home|comply|two|few|won\'t do|realistic'),
  ],
  { verify: TX });

q(8, 'u8-2',
  'What are the three questions that a movement analysis seeks to answer? Explain what each question means to you given your target population.',
  `1. What is the client doing? The purely observational question. What do I actually see — which critical events are not being met, and what compensation is occurring? This has to stay descriptive; the moment you start explaining while you're still watching, you stop seeing.

2. Why is the client doing it? The hypothesis. Is this a mobility restriction, a stability/motor control problem, or a strength deficit? Three candidates, and the answer determines everything downstream.

3. What am I going to do about it? The intervention. Which corrective, cue or regression addresses the cause I've hypothesised — and, crucially, does the re-test confirm I was right?

What each means in practice depends on who you work with:

For general-population and desk-based clients, "what" is usually loss of neutral spine, knee valgus and shoulder compensations. "Why" is most often motor control plus mobility restrictions from prolonged sitting, rather than genuine weakness. "What do I do" is usually restore alignment and stability first, before anything gets stretched.

For older clients, "what" tends to show up as balance and control deficits and reduced range. "Why" leans toward genuine strength loss and joint changes alongside motor control. "What do I do" means regressing further, progressing more slowly, and prioritising what protects independence.

For athletes, "what" is often subtle and only appears at speed, under load or under fatigue — you may need to test in those conditions to see it at all. "Why" is frequently a control problem at one link in a chain rather than anything gross. "What do I do" has to integrate with their training calendar and stay specific to the demands of their sport.

The third question is the one people skip. A hypothesis you don't test is just an opinion — the re-test is what turns the analysis into knowledge.`,
  [
    k('What is the client doing? — observation of the compensation', 'what.*doing|what.*see|observ|identify|compensation|what happen'),
    k('Why is the client doing it? — the cause: mobility, stability/motor control or strength', 'why', 'cause|reason|mobility|stability|motor control|strength|hypothesis'),
    k('What am I going to do about it? — the intervention', 'what.*do about|intervention|correct|fix|address|plan|action'),
    k('The answer is confirmed by re-testing', 'retest|re test|reassess|confirm|verify|check|test retest'),
    kb('Observation must stay descriptive before you interpret', 'describe|descriptive|just what you see|don\'t interpret|objective|list'),
  ],
  { verify: TX });

q(8, 'u8-3',
  'What is the first step of a movement analysis? List three different exercises that might not fit perfectly into this first step.',
  `Step 1 is to divide the exercise into its concentric and eccentric phases. You have to know which phase you're watching before you can identify the critical events within it, because the critical events differ between phases — and so do the compensations.

Three exercises that don't fit neatly:

1. Isometric holds — plank, wall sit, hollow hold, dead hang, side plank. There is no concentric or eccentric phase at all; the muscle produces tension with no change in length. You analyse position and the ability to maintain it over time instead of phases.

2. Ballistic and Olympic lifts — clean, snatch, kettlebell swing, box jump, medicine ball throw. The phases exist but blend into one another through the stretch-shortening cycle, and they happen far too fast to observe in real time. There's also a flight phase belonging to neither. These need video, ideally slowed down.

3. Exercises with a missing or negligible phase — sled push or drag, farmer's carry, battle ropes, prowler work. A sled push is essentially all concentric with no eccentric to speak of; a carry is a loaded isometric with gait layered on top.

You could add loaded carries, crawling patterns and continuous cyclical work like rowing or cycling, where you're looking at a repeating cycle rather than a discrete concentric and eccentric.

None of this breaks the framework — it just means for these you analyse position, phases of the cycle, or slow-motion video rather than a clean up-and-down.`,
  [
    k('Step 1: divide the exercise into concentric and eccentric phases', 'concentric', 'eccentric', 'divide|separate|split|break.*into|phases'),
    k('Isometric holds have no concentric or eccentric phase', 'isometric|plank|wall sit|hold|hang|static'),
    k('Ballistic / Olympic lifts blend the phases and are too fast to observe', 'olympic|clean|snatch|swing|jump|ballistic|explosive|throw|fast'),
    k('Exercises with a missing phase — sled push, carry', 'sled|push|drag|carry|farmer|prowler|rope'),
    kb('These require analysing position or using video instead', 'video|slow motion|position|film|record'),
  ],
  { verify: TX });

q(8, 'u8-4',
  'Choose a single-joint exercise, other than a standing barbell curl, and list the critical events for it. Which critical event applies to every exercise? With regard to the critical events, what two factors must be achieved to determine that an exercise is being performed correctly?',
  `Exercise chosen: the standing dumbbell lateral raise.

Critical events, concentric phase:
1. The trunk stays upright and still — no lateral lean, no backward lean, no momentum from the hips.
2. The scapula upwardly rotates in coordination with humeral elevation — it moves with the arm, it doesn't shrug up into the ear.
3. The shoulder does not elevate — the upper trap doesn't dominate.
4. The humerus elevates to approximately 90°, in or near the scapular plane, with the elbow soft and held at roughly the same height as the hand.
5. The movement is produced by the shoulder, not by extending the trunk or bouncing.

Critical events, eccentric phase:
6. The arm is lowered under control at the same tempo, not dropped.
7. The scapula downwardly rotates in a controlled fashion.
8. The arm returns fully to the starting position at the side.

The critical event that applies to every exercise: returning to (achieving) the starting position — completing the full range and coming back to where you began. Every exercise has it, whatever else differs.

The two factors that must both be achieved for the exercise to be performed correctly:
1. All of the critical events must be achieved — none missing, none compensated.
2. They must be achieved in the correct order/sequence, through the full intended range.

Both matter. A client can hit every critical event in the wrong sequence — shrugging first and then abducting, rather than upwardly rotating and elevating together — and the outcome is a compensation even though nothing on the checklist is technically absent. Correct components in the wrong order is still a faulty pattern.`,
  [
    k('A single-joint exercise other than the barbell curl is chosen', 'lateral raise|triceps|pressdown|leg extension|calf raise|curl.*dumbbell|hamstring curl|fly|shoulder raise'),
    k('Critical events include a stable, upright trunk with no momentum', 'trunk|upright|stable|no momentum|still|posture|no swing|no lean'),
    k('Critical events include controlled joint motion through the intended range', 'control|range|full range|through the range|smooth|tempo'),
    k('The critical event common to every exercise is returning to the starting position', 'starting position|start position|return|back to the start|beginning|where.*started'),
    k('Factor 1: all critical events must be achieved', 'all|every|each|complete|none missing'),
    k('Factor 2: they must occur in the correct order/sequence', 'order|sequence|correct order|right order|timing|proper sequence'),
  ],
  { verify: 'The "critical event common to every exercise" and the two factors are course-specific — confirm against the main text.' });

q(8, 'u8-5',
  'From which movement planes should you view the client during a movement analysis? What will you do if you can\'t see the exercise directly from the transverse plane? How many reps should your client perform during a movement analysis?',
  `View from all three planes — sagittal (from the side), frontal (from the front and from behind), and transverse (from above). Each hides what the others reveal: knee valgus is invisible from the side, forward trunk lean is invisible from the front, and rotation is invisible from both.

If you can't view the transverse plane directly — which is usually, because standing over a client's head isn't practical:
• Infer rotation from the other two views using reference landmarks. Watch the ASISs, the shoulders and the feet relative to a fixed line — a floor seam, a mat edge, a line of tape — and rotation shows up as one landmark advancing relative to the other.
• Use markers. Tape or a dowel across the shoulders and hips makes rotation visible from the front.
• Change your position instead of theirs — view from an oblique angle, or from a mezzanine or elevated position if you have one.
• Video it, including from overhead where you can. A phone propped up is the simplest solution to most of this, and it lets you slow it down and show the client, which is powerful feedback in itself.
• Use a mirror to get a second angle simultaneously.

How many reps: enough to see a consistent, repeatable pattern rather than one odd repetition — around 5 reps per plane is the usual guidance, so roughly 15 total across the three views. A single rep tells you nothing; people produce a one-off that isn't representative, and early reps often differ from later ones. You also want enough reps that fatigue starts to reveal what a fresh rep hides — but not so many that fatigue becomes the thing you're measuring.`,
  [
    k('View from all three planes — sagittal, frontal and transverse', 'sagittal', 'frontal', 'transverse'),
    k('If the transverse view is unavailable, infer rotation from the other views/landmarks', 'infer|landmark|reference|line|tape|from the front|other plane|deduce|watch the'),
    k('Use video / a phone / a mirror to capture the missing angle', 'video|film|record|phone|camera|mirror|slow motion'),
    k('About 5 reps per plane', '5|five'),
    k('Enough reps to see a consistent, repeatable pattern', 'consistent|pattern|repeat|typical|not just one|representative'),
  ],
  { verify: 'The recommended number of reps is course-specific — confirm the figure in the main text.' });

q(8, 'u8-6',
  'Choose a standing single-joint exercise, other than the standing barbell curl, and list the compensations you have typically seen with previous clients.',
  `Exercise chosen: the standing cable triceps pressdown.

Compensations commonly seen:
• Elbow flare — the elbows drift away from the ribcage, turning it into a partial press and shifting work off the triceps. Often asymmetric, worse on one side.
• Elbows drifting forward or backward rather than staying fixed at the side, so the shoulder extends and the lats take over.
• Trunk lean — the client leans forward over the bar and uses body weight to drive it down instead of the triceps. The giveaway is that it appears exactly when the load goes up.
• Shoulder shrug / upper trap dominance, especially in the eccentric as the bar returns.
• Forward head and chin poke.
• Rib flare with lumbar extension — the client extends the low back to counterbalance the forward lean.
• Loss of full elbow extension at the bottom, or hyperextension/locking out aggressively.
• Rushing the eccentric — letting the bar pull the hands back up rather than controlling it.
• Wrist deviation, breaking at the wrist to finish the rep.
• A weight shift onto one leg, or one hand doing more than the other.

(Same exercise for a lower-body option — the standing calf raise: bouncing out of the bottom rather than controlling the eccentric, shortened range at the top or bottom, the ankle rolling out into inversion or collapsing into pronation, knee flexion creeping in to help, and pulling on the machine with the arms.)`,
  [
    k('A standing single-joint exercise is named', 'pressdown|press down|triceps|calf raise|lateral raise|front raise|curl|kickback|extension'),
    k('Trunk compensation — leaning, extending or using momentum', 'lean|trunk|momentum|swing|body english|rock|hips'),
    k('Lumbar extension / rib flare', 'lumbar|low back|arch|rib flare|extend|back'),
    k('Shoulder shrug or elbow drift', 'shrug|trap|elbow|flare|drift|shoulder'),
    k('Loss of full range at one end of the movement', 'range|partial|not full|short|incomplete|cut'),
    kb('Asymmetry between sides', 'asymmetr|one side|left.*right|uneven|shift'),
  ],
  { verify: TX });

q(8, 'u8-7',
  'What are two reasons it\'s beneficial to perform high-quality documentation?',
  `1. It's the objective record that lets you demonstrate progress and make good decisions. Human memory of what a squat looked like six weeks ago is worthless — documented baselines, test-retest results and outcome measure scores let you prove to the client that they're improving, which builds the sense of competence that keeps them motivated. It also lets you see which interventions actually produced change and which didn't, so you can stop wasting sessions. And it means another professional, or you after a three-week gap, can pick up exactly where things left off.

2. It protects you professionally and legally. A clear, contemporaneous record of what you assessed, what you found, what you prescribed, what the client reported, and — critically — when and why you referred out, demonstrates that you worked within your scope and made appropriate decisions. If a client's condition later turns out to be something medical, the documented referral is the difference between a defensible position and an indefensible one. It also builds credibility with the physicians and therapists you're communicating with; a trainer who sends a clear, concise progress note is a trainer who gets referrals back.

The rule of thumb: document the assessment, the findings, the intervention, the response to the intervention, and any referral — every session, at the time, not from memory afterwards.`,
  [
    k('Provides an objective record to track progress over time', 'record|objective|track|progress|history|baseline|compare|over time|remember'),
    k('Shows the client evidence of improvement, which sustains motivation', 'show|client|prove|demonstrate|motivat|competence|evidence|see progress'),
    k('Protects you legally and professionally / demonstrates scope', 'legal|liability|protect|scope|professional|defend|document.*referral|cover'),
    kb('Lets you or another professional continue the programme seamlessly', 'another|continue|hand off|pick up|communicate|other professional|refer'),
    kb('Identifies which interventions actually worked', 'what worked|which|effective|evaluate|decision'),
  ],
  { verify: TX });

q(8, 'u8-8',
  'What are three reasons your client can\'t perform an exercise correctly? List a specific example of each reason using an exercise not covered in the textbook.',
  `1. Poor motor control. The client has the range and the strength, but can't coordinate or organise the pattern. The tell is that it improves immediately with a cue, a tactile touch, a band or a slower tempo.
Example — lateral step-down from a 20 cm box: the client has full hip ROM and tests strong in isolated hip abduction, but the knee dives medially on every rep. Put a mini-band above the knees or cue "push the outside of your foot into the floor" and the valgus disappears on the spot. Nothing got longer or stronger in three seconds — it was organisation.

2. Insufficient strength. The client can't produce the force the task requires. The tell is that it's clean at light load and low reps and degrades as load or fatigue increases.
Example — single-leg Romanian deadlift with a 16 kg kettlebell: reps one and two look good; by rep five the pelvis drops on the unsupported side and the lumbar spine rounds. Drop to body weight and it's clean for ten. Manual testing shows a genuinely weak glute medius. That's capacity, not coordination.

3. Inadequate mobility. A joint or soft-tissue restriction physically blocks the position. The tell is that it's absent even passively — you can't put them in the position, and cueing does nothing.
Example — deep goblet squat to a 25 cm box: the client's heels lift regardless of stance width, load or cueing. Knee-to-wall testing shows 5 cm of ankle dorsiflexion on the right versus 11 cm on the left. No cue will fix that, because the range isn't there to be organised.

The differential is simple and worth having automatic: unload it and slow it down. Fixed? Strength. Still wrong but responds to a cue? Motor control. Can't achieve the position even passively? Mobility.`,
  [
    k('Poor motor control', 'motor control|control|coordination|organiz|organis|pattern'),
    k('Insufficient strength', 'strength|weak|force|capacity'),
    k('Inadequate mobility', 'mobility|range of motion|rom|restrict|stiff|tight|flexib'),
    k('A specific exercise example for each', 'example|for instance|such as|step down|deadlift|squat|lunge|press'),
    k('Motor control improves immediately with a cue', 'cue|immediately|right away|band|touch|instantly|slow down'),
    k('Strength problems appear as load or fatigue increases', 'load|heavier|fatigue|reps|degrade|as the set'),
    k('Mobility problems persist even passively / unloaded', 'passive|unloaded|body weight|can\'t get|even when|regardless|blocked'),
  ],
  { verify: TX });

q(8, 'u8-9',
  'A client is performing a standing triceps pressdown, and his left elbow flares outward during the concentric portion. Explain how you will give the client an external focus (i.e., external cue) to correct the problem.',
  `The fault is a left elbow drifting laterally during the push. The correction has to point the client's attention at an object or an effect — not at their elbow, their triceps or their lat.

Options, best first:

1. Give them something to hold against. Tuck a rolled towel or a foam pad between the left elbow and the ribcage: "keep the towel pinned — don't let it drop." This is the strongest option because it's a target the client can feel on every rep without you saying anything, and it's self-correcting.

2. Use your hand as the target. Place your hand a couple of inches outside the left elbow: "keep your elbow touching my hand the whole way down." Concrete, external, instantly checkable.

3. Cue the path of the object. "Push the bar straight down toward the floor" or "drive the bar down the front of your body, like you're closing a drawer." Attention on the implement's path rather than on the joint.

4. Cue the effect on the cable. "Keep the cable perfectly straight — don't let it drift out to the side." The cable itself becomes the feedback.

5. Use the environment. Stand him beside a wall or an upright so the left elbow lightly grazes it: "stay in contact with the wall."

What I would not say: "keep your elbow tucked," "squeeze your triceps," "don't let your elbow flare." All internal, and the last one names the error, which tends to reinforce it. State what to do, toward an external target, and say it once.

I'd also check whether the flare is even a cueing problem before spending long on it. If load is driving it, reduce the weight; if it persists unloaded and only on the left, look for a mobility or strength asymmetry rather than continuing to cue it.`,
  [
    k('Give an external target — a towel or pad squeezed between elbow and ribs', 'towel|pad|foam|ball|object|squeeze|pin|hold'),
    k('Or use your hand / a wall as a contact target beside the elbow', 'my hand|your hand|wall|touch|contact|against'),
    k('Or cue the path of the bar / the cable', 'bar|cable|push.*down|straight down|floor|path|drawer'),
    k('Attention goes to the object or effect, not the body part', 'external|object|effect|not.*muscle|not.*elbow|environment|outside'),
    kb('Avoid internal cues like "squeeze your triceps" or "tuck your elbow"', 'avoid|not|internal|squeeze your|tuck your|don\'t say'),
  ],
  { verify: TX });

q(8, 'u8-10',
  'Explain how you will determine whether a client\'s movement problem is caused by poor motor control vs. poor strength vs. poor mobility.',
  `Three tests, run in this order, because each one rules something out.

1. Remove the load and slow it down.
If the pattern becomes correct at body weight and a slow tempo, the range and the coordination are both available — the problem was that the client couldn't produce enough force to hold the pattern together under load. That's strength.
If it's still wrong unloaded and slow, load wasn't the issue, and you continue.

2. Cue it, or give tactile or external feedback.
Add a cue, a mini-band, a hand on the target, a mirror, a dowel. If the pattern corrects immediately — within a rep or two — then nothing was short and nothing was weak. The range existed and the force existed; the client just wasn't organising it. That's motor control. Nothing physically lengthens in three seconds.
If cueing changes nothing, continue.

3. Test the position passively and unloaded.
Take the client out of the movement and assess the joint directly: passive ROM, knee-to-wall for dorsiflexion, modified Thomas for hip flexors, supine 90/90 for the pec. If you physically cannot put them into the required position, the range genuinely isn't there. That's mobility. Cueing a range that doesn't exist is futile — this is why you check it before spending six weeks coaching.

Corroborating evidence:
• Isolated manual muscle testing — weak in isolation points to strength; strong in isolation but absent in the pattern points to motor control.
• Where in the set it fails — wrong from rep one suggests control or mobility; fine early and deteriorating by rep eight suggests strength or endurance.
• Symmetry — a unilateral finding raises suspicion of a structural or historical cause; bilateral is more often a global pattern.
• And the decisive one: apply the corresponding corrective and re-test. If a mobility drill produces immediate improvement, it was mobility. If a stability drill does, it was control. The re-test confirms the hypothesis — and if nothing changes, your hypothesis was wrong and you try the next one.

Worth remembering that these overlap. Protective tension makes a stability problem present as a mobility problem, which is exactly why the course restores alignment and stability before stretching anything.`,
  [
    k('Remove the load and slow the movement down first', 'unload|remove load|light|body weight|slow|reduce'),
    k('If it corrects at light load but fails under load, it is strength', 'strength', 'load|heavier|fatigue|degrade|corrects.*light|fine.*light'),
    k('If a cue or tactile/external feedback corrects it immediately, it is motor control', 'motor control|control', 'cue|immediately|band|touch|feedback|right away|instantly'),
    k('If the position cannot be achieved even passively, it is mobility', 'mobility', 'passive|passively|can\'t achieve|cannot get|even.*unloaded|blocked|put them'),
    k('Test range and strength in isolation to corroborate', 'isolat|manual muscle test|passive rom|goniometer|knee to wall|thomas|test the muscle'),
    k('Apply the corrective and re-test to confirm the hypothesis', 'retest|re test|reassess|confirm|test retest|apply.*corrective|verify'),
  ],
  { verify: TX });

})();
