/* Question bank, part B: Units 5–9.
   See questions-a.js for provenance notes on the model answers. */

window.QUESTIONS = window.QUESTIONS || [];

window.QUESTIONS.push(

/* ============================ UNIT 5: MOVEMENT ============================ */
{
  id: 'u5-1', unit: 5, page: 23,
  q: 'How does the human body maintain balance? What happens when a weight is held in front of a person?',
  answer: 'Balance is keeping the centre of mass over the base of support. The body does it continuously and mostly subconsciously: sensory information streams in from the visual, vestibular, and somatosensory systems, the CNS integrates it, and postural muscles fire to correct any drift — using an ankle strategy for small perturbations, a hip strategy for larger ones, and a stepping strategy when the centre of mass leaves the base entirely. Some of this is reactive, correcting after the fact; much is anticipatory, with the postural muscles firing fractionally before the movement that would otherwise unbalance you. When a weight is held out in front, the combined centre of mass shifts forward, toward or past the front edge of the base of support. To stay balanced the body counterbalances by shifting the trunk and hips backward, increasing posterior chain and spinal erector activity, and often adding lumbar extension. That is precisely why a goblet squat lets someone squat deeper than a back squat — the front load acts as a counterweight.',
  concepts: [
    { label: 'Keeping the centre of mass over the base of support', any: ['center of mass', 'centre of mass', 'center of gravity', 'centre of gravity', 'base of support', 'over the feet'] },
    { label: 'Continuous sensory input — visual, vestibular, somatosensory', any: ['visual', 'vestibular', 'somatosensory', 'proprioception', 'sensory', 'eyes', 'inner ear'] },
    { label: 'CNS integrates and fires postural muscles to correct', any: ['integrat', 'central nervous', 'brain', 'postural muscle', 'correct', 'adjust', 'output'] },
    { label: 'Anticipatory and reactive postural adjustments; ankle/hip/stepping strategies', any: ['anticipatory', 'reactive', 'ankle strategy', 'hip strategy', 'step', 'before the movement', 'in advance'] },
    { label: 'A front-held weight shifts the centre of mass forward', any: ['shift forward', 'moves forward', 'forward', 'in front', 'anterior'] },
    { label: 'The body counterbalances — leans back, more posterior chain activity', any: ['lean back', 'counterbalance', 'counter balance', 'backward', 'posterior', 'behind', 'offset'] }
  ]
},
{
  id: 'u5-2', unit: 5, page: 23,
  q: 'Name the three systems that maintain a person\'s sense of balance. Explain the input, integration, and output for each system.',
  answer: 'The visual system: input is the eyes detecting the position and motion of the head relative to the environment and the horizon. The vestibular system: input comes from the semicircular canals, which detect angular acceleration of the head, and the otolith organs — the utricle and saccule — which detect linear acceleration and head position relative to gravity. The somatosensory or proprioceptive system: input comes from mechanoreceptors in muscles, tendons, joints, and skin, especially the pressure receptors in the soles of the feet, reporting body position and where load is going through the base of support. All three feed into the same integration: the brainstem vestibular nuclei and the cerebellum compare the three streams and weight them by reliability — which is why balance degrades when you close your eyes or stand on foam, removing one input. Output is motor commands to the postural muscles to correct position, and to the eye muscles via the vestibulo-ocular reflex so the gaze stays stable while the head moves.',
  concepts: [
    { label: 'Visual system — eyes detect position relative to the environment', any: ['visual', 'vision', 'eyes', 'see'] },
    { label: 'Vestibular system — semicircular canals and otoliths in the inner ear', any: ['vestibular', 'inner ear', 'semicircular', 'otolith', 'utricle', 'saccule'] },
    { label: 'Somatosensory / proprioceptive — receptors in muscles, joints, skin, feet', any: ['somatosensory', 'proprioceptive', 'proprioception', 'mechanoreceptor', 'feet', 'joint receptor', 'skin'] },
    { label: 'Integration in the brainstem and cerebellum, weighted by reliability', any: ['integrat', 'brainstem', 'cerebellum', 'compare', 'weigh', 'central nervous', 'brain'] },
    { label: 'Output: postural muscle correction and eye movement (VOR)', any: ['output', 'postural muscle', 'correct', 'muscle contraction', 'eye movement', 'vestibulo ocular', 'gaze'] },
    { label: 'Removing one input (eyes closed, unstable surface) degrades balance', any: ['close your eyes', 'eyes closed', 'foam', 'unstable surface', 'remove', 'take away', 'harder'] }
  ]
},
{
  id: 'u5-3', unit: 5, page: 23,
  q: 'What is a motor program? Why is it important to practice a movement correctly?',
  answer: 'A motor program is the stored set of neural instructions in the CNS that lets a practiced movement run largely automatically, without conscious attention to each component. Practising correctly matters because the nervous system encodes whatever you repeat — it does not distinguish good repetitions from bad ones. Every repetition strengthens the synapses in the pattern being used, through long-term potentiation. So repeating a compensation makes that compensation faster, more automatic, and progressively harder to change. You do not just fail to improve; you actively get better at moving badly. That is the whole argument for correcting the pattern before adding load, speed, or volume.',
  concepts: [
    { label: 'Stored neural instructions / blueprint for a movement', any: ['neural instruction', 'blueprint', 'stored', 'pattern', 'set of instruction', 'plan'] },
    { label: 'Lets the movement run automatically without conscious attention', any: ['automatic', 'without thinking', 'subconscious', 'unconscious', 'conscious'] },
    { label: 'The nervous system encodes whatever you repeat — good or bad', any: ['whatever you', 'good or bad', 'doesn\'t know', 'does not know', 'no difference', 'either way', 'encode', 'reinforce'] },
    { label: 'Repetition strengthens the synapses of the pattern used', any: ['synapse', 'strengthen', 'repetition', 'long term potentiation', 'ltp', 'stronger'] },
    { label: 'Practising a compensation makes it more automatic and harder to undo', any: ['harder to change', 'hard to fix', 'ingrain', 'groove', 'reinforce the compensation', 'better at doing it wrong', 'more automatic'] }
  ]
},
{
  id: 'u5-4', unit: 5, page: 23,
  q: 'What are the three goals of motor learning? Explain the two types of motor control necessary for motor learning.',
  answer: 'The three goals: improve the accuracy and consistency of the movement; make it automatic, so it requires less conscious attention and less cognitive load; and make it retained and transferable, so it persists over time and generalises to the client\'s life and sport rather than only appearing in the gym. The two types of motor control are closed-loop and open-loop. Closed-loop control uses sensory feedback during the movement: the movement is compared against the intended pattern, errors are detected, and corrections are made in real time. It is accurate but slow, and it is how new or slow movements are controlled. Open-loop control sends the entire movement as a pre-programmed command before it begins and uses no feedback during execution. It is fast but uncorrectable mid-movement, and it is how rapid, well-learned movements run. Motor learning needs both: you learn the pattern under closed-loop control at slow speed, then, with enough correct repetition, it becomes a program that can run open-loop at speed.',
  concepts: [
    { label: 'Improve accuracy and consistency of the movement', any: ['accuracy', 'accurate', 'consistent', 'consistency', 'precise', 'correct'] },
    { label: 'Make the movement automatic — less conscious attention', any: ['automatic', 'without thinking', 'less attention', 'subconscious', 'effortless', 'cognitive'] },
    { label: 'Retention and transfer to other contexts', any: ['retention', 'retain', 'transfer', 'generalize', 'generalise', 'carry over', 'lasts', 'permanent'] },
    { label: 'Closed-loop — uses sensory feedback during the movement, slow', any: ['closed loop', 'closed-loop'] },
    { label: 'Open-loop — pre-programmed, no feedback during, fast', any: ['open loop', 'open-loop'] }
  ]
},
{
  id: 'u5-5', unit: 5, page: 24,
  q: 'Explain how sensory feedback is managed.',
  answer: 'Sensory information floods in continuously — from muscle spindles, Golgi tendon organs, joint and skin mechanoreceptors, the vestibular system, and vision — and travels up the ascending tracts. The CNS cannot consciously process all of it, so most is handled subconsciously: the spinocerebellar tracts deliver proprioceptive information straight to the cerebellum, which compares the actual movement against the intended movement, using an internal model or efference copy of the command that was sent. Any mismatch generates an error signal that drives a correction. Irrelevant or predictable input is gated and filtered out so attention is not overwhelmed — which is why you stop noticing your clothes, and why a novel or unexpected sensation, like a coach\'s hand on your ribs, gets through and captures attention. That filtering is exactly what tactile cueing exploits.',
  concepts: [
    { label: 'Continuous input from spindles, GTOs, joint and skin receptors, vision, vestibular', any: ['spindle', 'golgi', 'mechanoreceptor', 'receptor', 'vision', 'vestibular', 'joint', 'skin'] },
    { label: 'Travels up the ascending tracts to the CNS', any: ['ascending', 'up to the brain', 'spinal cord', 'tract', 'afferent'] },
    { label: 'The cerebellum compares actual movement against intended movement', any: ['cerebellum', 'compare', 'intended', 'expected', 'error', 'mismatch', 'internal model', 'efference'] },
    { label: 'Most is processed subconsciously, not consciously', any: ['subconscious', 'unconscious', 'not conscious', 'without awareness', 'automatic', 'background'] },
    { label: 'Irrelevant input is filtered/gated so attention is not overloaded', any: ['filter', 'gate', 'ignore', 'tune out', 'overload', 'too much', 'discard', 'suppress'] }
  ]
},
{
  id: 'u5-6', unit: 5, page: 24,
  q: 'Explain the four steps of closed-loop motor control. Draw a diagram of closed-loop motor control and label each step.',
  answer: 'Step one: a reference of correctness is set — the CNS establishes the intended movement, the target the actual movement will be judged against. Step two: the movement is executed and sensory receptors detect what is actually happening — muscle length, tension, joint position, pressure, what you can see. Step three: that feedback is fed back to the comparator, where actual is measured against intended and any error is detected. Step four: a correction is issued — motor output is adjusted to reduce the error — and the loop runs again continuously for the duration of the movement. Drawn as a diagram it is a circle: intended movement → execution → sensory feedback → comparison and error detection → corrected motor output → back to execution.',
  concepts: [
    { label: '1. A reference of correctness / intended movement is set', any: ['reference', 'intended', 'desired', 'goal', 'target', 'plan', 'what it should'] },
    { label: '2. The movement is executed and sensory receptors detect the actual state', any: ['execut', 'perform', 'sensory', 'receptor', 'detect', 'actual', 'feedback is gathered'] },
    { label: '3. Feedback is compared to the reference and error is detected', any: ['compare', 'comparison', 'error', 'difference', 'mismatch', 'match'] },
    { label: '4. A correction is made and the loop repeats', any: ['correct', 'adjust', 'change', 'fix', 'repeat', 'loop', 'continuous'] }
  ]
},
{
  id: 'u5-7', unit: 5, page: 24, short: true,
  q: 'What two mechanisms are believed to increase synaptic strength?',
  answer: 'An increase in the amount of neurotransmitter released by the presynaptic neuron, and an increase in the number and sensitivity of receptors on the postsynaptic membrane. Together — more signal sent, more signal received — they make the postsynaptic neuron easier to fire, which is the cellular basis of long-term potentiation and therefore of motor learning.',
  concepts: [
    { label: 'More neurotransmitter released presynaptically', any: ['neurotransmitter', 'release', 'presynaptic', 'more chemical', 'sending'] },
    { label: 'More or more sensitive receptors postsynaptically', any: ['receptor', 'postsynaptic', 'sensitiv', 'receiving'] },
    { label: 'The result is easier firing — long-term potentiation', any: ['long term potentiation', 'ltp', 'easier to fire', 'stronger', 'more excitable', 'efficient'] }
  ]
},
{
  id: 'u5-8', unit: 5, page: 25,
  q: 'Describe open-loop motor control. Why does it produce movements more quickly than closed-loop motor control does?',
  answer: 'In open-loop control the entire movement is pre-programmed and sent as a single command before it starts, and it runs to completion without using sensory feedback during execution. It is faster because it removes the delay inherent in the feedback loop — closed-loop control has to wait for sensory information to travel to the CNS, be compared against the intended movement, and have a correction generated and sent back out, which takes time the movement does not have. Open-loop skips all of it. That is why rapid, ballistic movements — a throw, a sprint stride, a punch, an Olympic lift — must run open-loop. The cost is that you cannot correct mid-movement: if the program is wrong, the error executes in full. That is exactly why the pattern must be correct before you add speed.',
  concepts: [
    { label: 'The whole movement is pre-programmed before it begins', any: ['pre program', 'preprogram', 'planned in advance', 'before it start', 'ahead of time', 'in advance', 'sent as one'] },
    { label: 'No sensory feedback is used during execution', any: ['no feedback', 'without feedback', 'doesn\'t use feedback', 'does not use feedback', 'no correction'] },
    { label: 'Faster because it eliminates the feedback-loop delay', any: ['delay', 'wait', 'time', 'faster', 'quicker', 'no loop', 'skip'] },
    { label: 'Used for rapid or ballistic movements', any: ['ballistic', 'rapid', 'fast movement', 'throw', 'sprint', 'jump', 'olympic'] },
    { label: 'Cannot be corrected mid-movement — errors run to completion', any: ['cannot correct', 'can not correct', 'can\'t correct', 'no correction', 'too late', 'runs to completion', 'error'] }
  ]
},
{
  id: 'u5-9', unit: 5, page: 25,
  q: 'What are the two reasons knee valgus can be detrimental to a person? Name three exercises in the gym, and three movements in daily life, during which a client might experience knee valgus.',
  answer: 'First, injury risk: valgus loads the medial structures of the knee and puts the ACL and MCL under strain — dynamic valgus combined with rotation is a primary non-contact ACL injury mechanism — while also stressing the medial meniscus and pushing the patella laterally, which contributes to patellofemoral pain. Second, performance: valgus is a force leak. If the knee is collapsing inward, the glutes are not producing the hip extension and external rotation they should, so force that ought to go into the floor is lost, and the movement is inefficient. In the gym you will see it in the squat, the lunge or step-up, and on landing from a jump or box jump — also on the leg press and heavy deadlifts. In daily life: rising from a chair, going up or down stairs, getting out of a car, walking or running, and squatting down to pick something off the floor.',
  concepts: [
    { label: 'Injury risk — ACL, MCL, meniscus, patellofemoral stress', any: ['acl', 'mcl', 'ligament', 'meniscus', 'patellofemoral', 'knee pain', 'medial', 'injury'] },
    { label: 'Performance — a force leak; glutes not doing their job', any: ['force leak', 'leak', 'inefficient', 'lose force', 'performance', 'glute', 'weaker', 'power'] },
    { label: 'Gym: squat', any: ['squat'] },
    { label: 'Gym: lunge or step-up', any: ['lunge', 'step up', 'step-up'] },
    { label: 'Gym: jumping or landing', any: ['jump', 'landing', 'land', 'box jump', 'plyometric'] },
    { label: 'Daily life: stairs', any: ['stair', 'steps'] },
    { label: 'Daily life: rising from a chair or getting out of a car', any: ['chair', 'sit to stand', 'standing up', 'car', 'seat', 'couch'] },
    { label: 'Daily life: walking, running, or picking something off the floor', any: ['walk', 'run', 'pick', 'floor', 'bend down', 'lifting'] }
  ]
},
{
  id: 'u5-10', unit: 5, page: 25,
  q: 'Explain the importance of long-term potentiation for motor learning.',
  answer: 'Long-term potentiation is the persistent strengthening of a synapse that follows repeated activation — more neurotransmitter released, more receptors available, so the postsynaptic neuron fires more readily the next time. It is the cellular mechanism of learning and memory, and therefore of motor learning: each correct repetition potentiates the synapses of that pattern, and the pattern becomes progressively easier to run until it is automatic. Three things follow from that. It takes many repetitions and time — which is why permanent motor program change takes months, not sessions. It requires correct repetitions, because LTP has no quality filter and will just as happily potentiate a compensation. And it explains why consistent, distributed practice beats one heroic session: potentiation has to be repeatedly reinforced to consolidate.',
  concepts: [
    { label: 'Persistent strengthening of a synapse after repeated activation', any: ['strengthen', 'synapse', 'repeated', 'persistent', 'lasting', 'stronger connection'] },
    { label: 'It is the cellular basis of learning and memory', any: ['learning', 'memory', 'cellular', 'basis', 'mechanism', 'how we learn'] },
    { label: 'Repetition makes the pattern easier to run — more automatic', any: ['repetition', 'easier', 'automatic', 'efficient', 'faster', 'less effort'] },
    { label: 'Requires many correct repetitions over time — hence months for permanent change', any: ['time', 'months', 'many repetition', 'consistent', 'takes a while', 'permanent'] },
    { label: 'It potentiates the wrong pattern just as readily as the right one', any: ['wrong', 'bad', 'compensation', 'no filter', 'doesn\'t care', 'does not care', 'either way'] }
  ]
},
{
  id: 'u5-11', unit: 5, page: 25,
  q: 'Outline the three factors that limit movement. Explain how each limitation can negatively affect the squat.',
  answer: 'Mobility — the available range at a joint, limited by soft-tissue extensibility, capsule, or bony structure. In a squat, restricted ankle dorsiflexion forces the heels up or the torso to pitch forward; restricted hip flexion produces a posterior pelvic tilt at the bottom, the "butt wink". Stability and strength — the capacity to produce and control force. If the glutes and trunk cannot hold position, the knees fall into valgus, the chest collapses forward, or the spine loses neutral as depth or load increases. Motor control — the ability to coordinate and sequence a movement you have the range and strength to perform. Here the client has the mobility and the strength but still cannot organise it: the knees drift, weight shifts onto one leg, the hips and knees fail to move in the right order. The distinction matters because each has a different fix. Stretching a motor control problem, or cueing a mobility problem, will not work.',
  concepts: [
    { label: 'Mobility — available range of motion', any: ['mobility', 'range of motion', 'rom', 'flexibility', 'tightness', 'restricted'] },
    { label: 'Mobility example: limited ankle dorsiflexion or hip flexion', any: ['dorsiflexion', 'ankle', 'hip flexion', 'heels', 'forward lean', 'butt wink', 'posterior tilt'] },
    { label: 'Stability / strength — capacity to produce and control force', any: ['stability', 'strength', 'weak', 'force', 'capacity', 'stabilize'] },
    { label: 'Strength example: valgus, chest collapse, losing neutral spine under load', any: ['valgus', 'collapse', 'round', 'neutral', 'knees cave', 'trunk'] },
    { label: 'Motor control — coordinating and sequencing the movement', any: ['motor control', 'coordination', 'coordinate', 'sequence', 'timing', 'pattern'] },
    { label: 'Motor control example: knees drift, weight shift, poor sequencing', any: ['shift', 'drift', 'one side', 'asymmetr', 'sequence', 'order', 'timing'] }
  ]
},

/* ============================ UNIT 6: PREPARING FOR THE CLIENT ============================ */
{
  id: 'u6-1', unit: 6, page: 27,
  q: 'What are the two possible scenarios for a client meeting with you? Define and give an example of each scenario.',
  answer: 'Scenario one: the client has no current pain or injury. They want to perform better, look better, or move better, and corrective exercise is used proactively — improving movement quality and reducing future injury risk. Example: a 45-year-old office worker starting strength training who cannot squat to parallel without the heels lifting; nothing hurts, but the pattern needs work before load is added. Scenario two: the client has current or previous pain or injury. Here you must screen first. If red flags or medical pain are present, they are referred to a health-care professional. If they have been evaluated and cleared, you can work with them within your scope, around the pain. Example: a client six months post physical-therapy discharge for a shoulder impingement, cleared to train, who still cannot press overhead without shrugging and flaring the ribcage.',
  concepts: [
    { label: 'Scenario 1: no pain or injury — proactive performance and risk reduction', any: ['no pain', 'without pain', 'pain free', 'healthy', 'no injury', 'performance', 'prevent'] },
    { label: 'Scenario 2: current or previous pain or injury', any: ['pain', 'injury', 'injured', 'hurt', 'previous', 'current'] },
    { label: 'Scenario 2 requires screening for red flags first', any: ['screen', 'red flag', 'assess', 'question', 'intake', 'history'] },
    { label: 'Refer out if not cleared; work within scope if cleared', any: ['refer', 'clear', 'cleared', 'scope', 'medical professional', 'doctor', 'physical therap'] },
    { label: 'An example given for each scenario', any: ['example', 'for instance', 'client who', 'someone who', 'say a'] }
  ]
},
{
  id: 'u6-2', unit: 6, page: 27, verify: true,
  q: 'Outline the five red flags and give a brief explanation of why each might require a referral to a medical professional.',
  answer: 'Unexplained weight loss — unintended loss without a change in diet or activity can signal systemic disease, including malignancy. Night pain or constant pain unaffected by position — mechanical problems change with movement and position; pain that does not, and that wakes the client, suggests a non-mechanical, possibly systemic or inflammatory cause. A history of cancer — prior malignancy raises the possibility of metastasis, particularly with new unexplained skeletal pain. Neurological signs — numbness, tingling, progressive weakness, loss of coordination, and especially bowel or bladder changes or saddle numbness, which is a cauda equina emergency. And recent significant trauma, fever, or infection signs — raising the possibility of fracture or infection. Each requires referral because each falls outside a trainer\'s scope and can be serious; exercise is not the answer and delay causes harm.',
  concepts: [
    { label: 'Unexplained weight loss', any: ['weight loss', 'losing weight', 'unexplained weight'] },
    { label: 'Night pain / constant pain unaffected by position or movement', any: ['night pain', 'at night', 'constant', 'unrelenting', 'doesn\'t change', 'does not change', 'regardless of position', 'wakes'] },
    { label: 'History of cancer', any: ['cancer', 'malignan', 'tumor', 'tumour'] },
    { label: 'Neurological signs — numbness, tingling, weakness, bowel/bladder changes', any: ['numbness', 'tingling', 'weakness', 'bowel', 'bladder', 'neurological', 'nerve', 'saddle'] },
    { label: 'Recent trauma, fever, or signs of infection', any: ['trauma', 'fever', 'infection', 'accident', 'fracture', 'fall'] },
    { label: 'Each is outside a trainer\'s scope and could be serious', any: ['scope', 'outside', 'serious', 'refer', 'not qualified', 'medical'] }
  ]
},
{
  id: 'u6-3', unit: 6, page: 27,
  q: 'Explain the difference between medical pain and movement pain. Give an example of each.',
  answer: 'Medical pain arises from pathology or a medical condition. It is typically present at rest, does not change predictably with position or movement, may be constant or wake the client at night, and often comes with other systemic symptoms. It is outside a trainer\'s scope and requires referral. An example is a client with constant, deep shoulder and upper back pain that is unchanged whether they sit, stand, or lie down, worse at night, with recent unexplained weight loss. Movement pain — mechanical pain — is provoked by a specific movement, position, or load and relieved by changing it. It is predictable and reproducible: the same movement produces it every time. An example is a client with no shoulder pain at rest and none pressing to eye level, but a consistent pinch above 90 degrees of elevation that disappears when they reduce the range or fix the ribcage position. That is workable — it tells you exactly which critical event is failing.',
  concepts: [
    { label: 'Medical pain comes from pathology or a medical condition', any: ['patholog', 'medical condition', 'disease', 'illness', 'systemic', 'underlying'] },
    { label: 'Medical pain is present at rest and unchanged by movement or position', any: ['at rest', 'constant', 'doesn\'t change', 'does not change', 'regardless', 'no matter', 'unrelated to movement', 'night'] },
    { label: 'Movement pain is provoked by a specific movement, position, or load', any: ['specific movement', 'certain movement', 'particular', 'position', 'when they', 'provoked', 'brought on'] },
    { label: 'Movement pain is predictable, reproducible, and relieved by changing position', any: ['predictable', 'reproduc', 'consistent', 'goes away', 'relieved', 'stops when', 'every time'] },
    { label: 'Medical pain requires referral; movement pain is within scope to work with', any: ['refer', 'scope', 'work with', 'can help', 'send them'] }
  ]
},
{
  id: 'u6-4', unit: 6, page: 27, short: true,
  q: 'What are the two benefits of referring a potential or current client to a medical professional?',
  answer: 'It protects the client — serious pathology gets identified and treated by someone qualified to do it, they receive appropriate care, and you avoid making something worse by training through a problem that needed diagnosis. And it protects and elevates you — you stay within your scope of practice, reducing your liability, while demonstrating professionalism. That builds enormous trust: clients respect a trainer who says "this is beyond me," and the medical professionals you refer to start referring clients back to you, which becomes a genuine source of business.',
  concepts: [
    { label: 'Protects the client — they get proper diagnosis and care', any: ['protect the client', 'client safety', 'proper care', 'right care', 'diagnos', 'treat', 'best interest', 'help them'] },
    { label: 'Avoids making the problem worse', any: ['worse', 'harm', 'damage', 'aggravate', 'injure'] },
    { label: 'Protects you — stays within scope, reduces liability', any: ['scope', 'liability', 'legal', 'protect yourself', 'cover'] },
    { label: 'Builds trust and a two-way professional referral network', any: ['trust', 'credibility', 'professional', 'reputation', 'refer back', 'network', 'relationship', 'business'] }
  ]
},
{
  id: 'u6-5', unit: 6, page: 28,
  q: 'What is an outcome goal? Why is it important to know what your client\'s outcome goal is as early as possible?',
  answer: 'An outcome goal is the meaningful end result the client actually wants — the reason they hired you. Not "improve hip mobility" but "play a full round of golf without back pain," "pick up my granddaughter," "get back on the basketball court." Knowing it early matters for several reasons. It determines what you program and what you leave out — the goal dictates which movements and capacities are relevant. It lets you set expectations and a realistic timeline before disappointment sets in. It drives motivation and buy-in, because the client can see how each corrective connects to something they care about. And it tells you which outcome measures and performance goals to select, so you can prove progress in terms that matter to them. Without it you are programming in the dark and guessing at what success even looks like.',
  concepts: [
    { label: 'The meaningful end result the client wants', any: ['meaningful', 'end result', 'what they want', 'why they', 'goal they care', 'ultimate', 'big picture', 'life', 'sport'] },
    { label: 'Determines what you program and prioritise', any: ['program', 'design', 'prioriti', 'plan', 'what to include', 'relevant', 'direct'] },
    { label: 'Lets you set realistic expectations and a timeline early', any: ['expectation', 'realistic', 'timeline', 'time frame', 'how long', 'manage'] },
    { label: 'Drives motivation, buy-in, and adherence', any: ['motivat', 'buy in', 'buy-in', 'adherence', 'stick with', 'invest', 'care'] },
    { label: 'Determines which outcome measures and performance goals to use', any: ['outcome measure', 'performance goal', 'measure', 'test', 'track', 'assess'] }
  ]
},
{
  id: 'u6-6', unit: 6, page: 28,
  q: 'Define a performance goal. Explain how it differs from an outcome goal.',
  answer: 'A performance goal is a specific, measurable physical capability that has to be achieved on the way to the outcome — a milestone under your direct control. "Achieve 20 degrees of ankle dorsiflexion." "Perform ten full-depth bodyweight squats with no knee valgus." "Hold a hard-style plank for 45 seconds." The difference is one of level. The outcome goal is the meaningful life or sport result the client is after and it may depend on factors outside your control — healing time, other people, their schedule. The performance goal is a concrete physical stepping stone that you and the client can directly influence, measure, and tick off. Performance goals are the route; the outcome goal is the destination. Stacking the right performance goals is what actually delivers the outcome goal, and hitting them gives the client visible wins along a long road.',
  concepts: [
    { label: 'A specific, measurable physical capability or milestone', any: ['specific', 'measurable', 'measure', 'milestone', 'benchmark', 'physical', 'capability', 'number'] },
    { label: 'It is a step on the way to the outcome goal', any: ['step', 'stepping stone', 'toward', 'on the way', 'lead to', 'get to the outcome', 'build'] },
    { label: 'The outcome goal is the meaningful end result the client wants', any: ['outcome goal', 'end result', 'meaningful', 'what they want', 'destination', 'big'] },
    { label: 'Performance goals are within your control; outcomes may not be', any: ['control', 'directly', 'influence', 'depends on', 'outside'] },
    { label: 'Performance goals give visible, trackable wins along the way', any: ['track', 'win', 'progress', 'motivat', 'show', 'prove'] }
  ]
},
{
  id: 'u6-7', unit: 6, page: 28, verify: true,
  q: 'What is an outcome measure? What is the benefit of using the PIM scale with clients? Give an example of using a test, outcome measure, and performance goal for a client with knee pain.',
  answer: 'An outcome measure is a standardised, reliable, and valid tool that quantifies a client\'s status so you can measure change over time — a questionnaire like the LEFS, or a pain rating. The benefit of a pain intensity measure, a simple 0 to 10 scale, is that it converts an entirely subjective experience into a number you can track. It takes seconds, requires no equipment, the client understands it immediately, and it lets you compare today against last week and know whether an intervention actually helped rather than relying on "it feels a bit better, I think." A worked example for knee pain: the test is a single-leg step-down from a 20 cm box, watching for knee valgus and asking for a pain rating during it. The outcome measure is the LEFS score plus the pain rating recorded during stair descent. The performance goal is to descend a full flight of stairs at a pain rating of 2 or less, and perform ten step-downs per side with no visible valgus. The outcome goal behind all of it might be hiking with friends again.',
  concepts: [
    { label: 'A standardised, reliable, valid tool that quantifies status and change', any: ['standardized', 'standardised', 'reliable', 'valid', 'quantif', 'measure change', 'objective', 'track'] },
    { label: 'A pain intensity measure is a simple 0–10 scale', any: ['0 to 10', 'zero to ten', 'scale', 'rate', 'rating', 'number', '10'] },
    { label: 'It turns a subjective experience into a trackable number', any: ['subjective', 'objective', 'number', 'track', 'compare', 'quantif'] },
    { label: 'It is fast, free, and easily understood by the client', any: ['quick', 'fast', 'simple', 'easy', 'no equipment', 'understand'] },
    { label: 'Example test — single-leg squat or step-down watching for valgus', any: ['step down', 'single leg', 'squat', 'valgus', 'stairs', 'test'] },
    { label: 'Example outcome measure — LEFS plus a pain rating', any: ['lefs', 'lower extremity functional', 'pain rating', 'pain scale', 'questionnaire'] },
    { label: 'Example performance goal — a specific measurable knee target', any: ['performance goal', 'without pain', 'no valgus', 'reps', 'stairs', 'flight'] }
  ]
},
{
  id: 'u6-8', unit: 6, page: 28,
  q: 'What\'s the difference between acute pain and chronic pain? What factors make chronic pain especially difficult when working with a client?',
  answer: 'Acute pain is recent, tied to identifiable tissue damage or a specific event, roughly proportional to that damage, and it resolves as the tissue heals — generally within the normal healing window of days to a few weeks. Chronic pain persists beyond the expected healing time, conventionally beyond about three months, and by then it often no longer correlates with tissue damage at all. What makes chronic pain difficult: central sensitisation means the nervous system has become amplified, so a normal stimulus produces pain and the pain may be widespread, unpredictable, and not tied to a specific movement — which strips you of the clean provocation test you would normally use. Fear-avoidance and kinesiophobia set in, so the client avoids movement, deconditions, and gets worse. Progress is nonlinear, with flare-ups that feel like failure and destroy motivation. There are usually psychosocial factors — poor sleep, stress, depression, catastrophising — that you cannot address directly. And the timeline is long, which means expectation management becomes as important as the programming.',
  concepts: [
    { label: 'Acute is recent, tied to tissue damage, resolves as tissue heals', any: ['recent', 'tissue damage', 'heal', 'short', 'new', 'injury', 'resolves'] },
    { label: 'Chronic persists beyond normal healing time — around three months', any: ['three month', '3 month', 'beyond', 'persist', 'long', 'longer than', 'past healing'] },
    { label: 'Chronic pain often no longer matches tissue damage', any: ['no longer', 'doesn\'t match', 'does not match', 'not related to', 'no damage', 'nothing wrong', 'unrelated'] },
    { label: 'Central sensitisation — the nervous system amplifies the signal', any: ['central sensitization', 'sensitisation', 'sensitized', 'nervous system', 'amplif', 'heightened', 'brain'] },
    { label: 'Fear-avoidance, kinesiophobia, deconditioning', any: ['fear', 'avoid', 'kinesiophobia', 'afraid', 'scared', 'decondition', 'stop moving'] },
    { label: 'Unpredictable, nonlinear progress with flare-ups', any: ['unpredictable', 'flare', 'up and down', 'nonlinear', 'not linear', 'setback', 'inconsistent'] },
    { label: 'Psychosocial factors — stress, sleep, mood, catastrophising', any: ['stress', 'sleep', 'depress', 'anxiety', 'psychosocial', 'mental', 'emotion', 'catastroph'] }
  ]
},
{
  id: 'u6-9', unit: 6, page: 29,
  q: 'A client has been cleared to exercise but has suffered from shoulder pain while exercising over the last three months. He tells you that he expects the pain to be gone within two weeks. Explain whether that\'s a realistic goal and what steps you\'ll take to influence your client, if any are necessary.',
  answer: 'It is not realistic, and saying so early is part of the job. Three months puts this at the chronic end, where the nervous system has had time to sensitise and the movement fault driving it was likely years in the making. Permanent motor program change takes months of correct repetition; connective tissue adapts over weeks to months; and you cannot outrun either. Promising two weeks sets up a client who quits in week three convinced it did not work. The steps. First, confirm the clearance is genuine and rescreen for red flags — three months of pain deserves that. Second, educate without discouraging: explain what has to change and roughly how long each piece takes, and reframe the two weeks as the point at which we will have measurable evidence of the right direction, not the finish line. Third, establish baselines immediately — UEFI, a pain rating on the provocative movement, and pain-free elevation range — so progress is visible rather than felt. Fourth, set short-term performance goals that will genuinely be met inside two weeks, such as an increase in pain-free elevation range or a drop of a point or two on the pain rating, so his first fortnight produces a real win. Fifth, re-test frequently and show him the numbers. And be explicit that if things worsen or fail to change at all, he goes back to the medical professional.',
  concepts: [
    { label: 'No — two weeks is not realistic', any: ['not realistic', 'unrealistic', 'no', 'not likely', 'unlikely', 'too short', 'too soon'] },
    { label: 'Three months means it is chronic, with sensitisation involved', any: ['chronic', 'three month', '3 month', 'sensitiz', 'sensitis', 'long standing', 'persistent'] },
    { label: 'Motor program and tissue change take months, not weeks', any: ['motor program', 'months', 'tissue', 'take time', 'adaptation', 'long'] },
    { label: 'Educate and reset expectations without killing motivation', any: ['educat', 'explain', 'expectation', 'honest', 'realistic timeline', 'reframe', 'discourag'] },
    { label: 'Establish baseline outcome measures immediately', any: ['baseline', 'outcome measure', 'uefi', 'pain scale', 'rating', 'measure', 'test'] },
    { label: 'Set short-term performance goals that produce a visible win in two weeks', any: ['short term', 'performance goal', 'small win', 'two week', 'milestone', 'achievable'] },
    { label: 'Re-test regularly and show progress; refer back if it worsens', any: ['retest', 're test', 'show', 'progress', 'refer', 'worse', 'back to the doctor'] }
  ]
},
{
  id: 'u6-10', unit: 6, page: 29, verify: true,
  q: 'Explain how the two evidence-based performance measures, the LEFS and UEFI, are scored. What general types of movements do these measures assess? How do you know that a positive change has been made? Why is it important that a performance measure has been shown to be reliable and valid?',
  answer: 'Both are self-reported questionnaires with 20 items, each rated 0 to 4, where 0 is extreme difficulty or inability and 4 is no difficulty — giving a maximum of 80 points, and a higher score means better function. The LEFS, the Lower Extremity Functional Scale, asks about everyday lower-body tasks: walking, stairs, squatting, standing, running, getting in and out of a car, putting on shoes. The UEFI, the Upper Extremity Functional Index, asks about everyday upper-body tasks: reaching, lifting, carrying, overhead work, dressing, household chores, sleeping on that side. You know a positive change is real when the score improves by more than the minimal detectable change — for the LEFS this is commonly cited as about 9 points. Anything smaller could just be measurement noise or how the client happened to feel that morning. Reliability and validity matter because reliability means the tool gives consistent results when nothing has actually changed, and validity means it measures what it claims to. Without both, you cannot distinguish real improvement from error, you cannot justify your programming decisions, and you cannot communicate credibly with the medical professionals you want referrals from.',
  concepts: [
    { label: '20 items, each scored 0–4, maximum 80 points', any: ['20', 'twenty', '0 to 4', '80', 'eighty', 'four point'] },
    { label: 'Higher score means better function', any: ['higher', 'more is better', 'better function', 'maximum', 'greater'] },
    { label: 'LEFS assesses everyday lower-extremity tasks', any: ['lower extremity', 'lower body', 'lefs', 'walk', 'stair', 'squat', 'leg'] },
    { label: 'UEFI assesses everyday upper-extremity tasks', any: ['upper extremity', 'upper body', 'uefi', 'reach', 'lift', 'carry', 'overhead', 'arm'] },
    { label: 'Both assess functional daily activities, not isolated strength', any: ['functional', 'daily', 'everyday', 'activities', 'real life', 'tasks'] },
    { label: 'A real change exceeds the minimal detectable change (~9 points for LEFS)', any: ['minimal detectable', 'mdc', 'mcid', '9 point', 'nine point', 'threshold', 'meaningful change'] },
    { label: 'Reliable = consistent results; valid = measures what it claims', any: ['consistent', 'repeatable', 'same result', 'measures what', 'actually measur', 'accurate'] },
    { label: 'Without both you cannot separate real progress from measurement error', any: ['error', 'noise', 'can\'t tell', 'cannot tell', 'meaningless', 'trust', 'confiden'] }
  ]
},

/* ============================ UNIT 7: JUST RIGHT CHALLENGE ============================ */
{
  id: 'u7-1', unit: 7, page: 31,
  q: 'What three factors are necessary for a client to have a meaningful experience during a corrective exercise session? What three factors are necessary to create a Just Right Challenge?',
  answer: 'For a meaningful experience, the client needs autonomy, belonging, and competence — a sense of control over what they are doing, a feeling of connection to you and the environment, and the experience of being capable and improving. Those are the three psychological needs that make someone want to come back. For a Just Right Challenge, you need motivation, feedback, and capacity. Motivation supplies the reason to engage; feedback tells the client and you whether the movement is right and lets the pattern be refined; capacity means the exercise is matched to what the client can currently do — hard enough to demand real effort and produce adaptation, easy enough that they succeed most of the time. Too easy and they disengage; too hard and they compensate, fail, and lose confidence.',
  concepts: [
    { label: 'Autonomy', any: ['autonomy', 'autonomous', 'control', 'choice'] },
    { label: 'Belonging', any: ['belonging', 'belong', 'connect', 'relatedness', 'community', 'part of'] },
    { label: 'Competence', any: ['competence', 'competent', 'capable', 'mastery', 'improving'] },
    { label: 'Motivation', any: ['motivation', 'motivat'] },
    { label: 'Feedback', any: ['feedback'] },
    { label: 'Capacity', any: ['capacity', 'ability', 'what they can do', 'appropriate level'] }
  ]
},
{
  id: 'u7-2', unit: 7, page: 31,
  q: 'What are the three psychological factors necessary to motivate a client? Define and give a real-world example of each.',
  answer: 'Autonomy is the sense of having control and choice over what you do — people are far more committed to a plan they helped shape than one imposed on them. In practice: offer a choice between two equally appropriate variations, ask which of two correctives they would rather start with, or let them pick the order. Belonging is feeling connected to and valued by others — that you are part of something and that someone cares whether you show up. In practice: remember the details of their life, greet them by name, run small group sessions, check in between sessions, create a gym culture where regulars know each other. Competence is the feeling of being capable and getting better — the sense that effort is producing progress. In practice: regress an exercise until they can succeed at it, then show them a measured improvement — an extra 5 degrees of dorsiflexion, three more clean reps, a pain rating that dropped from 6 to 3. Competence is why re-testing matters as much for motivation as for programming.',
  concepts: [
    { label: 'Autonomy — a sense of control and choice', any: ['autonomy', 'control', 'choice', 'choose', 'their own', 'say in'] },
    { label: 'Autonomy example — offer options or let the client choose', any: ['offer', 'option', 'let them', 'give them a choice', 'ask them', 'pick'] },
    { label: 'Belonging — feeling connected and valued', any: ['belonging', 'belong', 'connect', 'valued', 'cared', 'relationship', 'part of'] },
    { label: 'Belonging example — group setting, remembering details, checking in', any: ['group', 'community', 'remember', 'name', 'check in', 'culture', 'social'] },
    { label: 'Competence — feeling capable and improving', any: ['competence', 'capable', 'able', 'improving', 'progress', 'succeed', 'mastery'] },
    { label: 'Competence example — regress to success, then show measured progress', any: ['regress', 'easier', 'success', 'show them', 'measure', 'retest', 'progress', 'win'] }
  ]
},
{
  id: 'u7-3', unit: 7, page: 31,
  q: 'Explain the difference between an internal cue and an external cue. Which one has research shown to be more effective and for what type of movement? Explain how you would provide an external cue for a client who has problems achieving full hip extension at the top of a deadlift.',
  answer: 'An internal cue directs the client\'s attention to their own body — "squeeze your glutes," "tuck your pelvis," "engage your core." An external cue directs attention to the effect of the movement or something in the environment — "push the floor away," "drive the bar into your hips," "stand tall like the wall behind you." Research consistently favours the external focus, particularly for complex, multi-joint, whole-body movement, and for performance, retention, and transfer. The explanation is the constrained action hypothesis: consciously monitoring your own body parts interferes with the automatic control processes that already run the movement well, whereas focusing on the intended effect lets the system self-organise. Internal cues still have a place for isolating a specific muscle or teaching a brand-new segment position, but they should not be your default. For a client who cannot finish hip extension at the top of a deadlift: stand a foam roller or your hand just in front of the hips and cue "drive the bar into my hand." Or place a resistance band around the hips pulling backward, and cue "push the band forward until it stops." Or simply "push the floor away and finish tall against the wall behind you." All three point at an external target rather than at the glutes.',
  concepts: [
    { label: 'Internal cue directs attention to the body itself', any: ['internal', 'body', 'muscle', 'their own', 'squeeze your', 'body part'] },
    { label: 'External cue directs attention to the effect or the environment', any: ['external', 'effect', 'environment', 'outside', 'object', 'outcome', 'result'] },
    { label: 'External is more effective — especially for complex, whole-body movement', any: ['external', 'more effective', 'better', 'research', 'complex', 'multi joint', 'whole body', 'compound'] },
    { label: 'It preserves automatic control — the constrained action hypothesis', any: ['constrained action', 'automatic', 'interfere', 'disrupt', 'self organ', 'conscious'] },
    { label: 'Deadlift example — an external target at the hips (hand, band, bar)', any: ['drive the bar', 'into my hand', 'band', 'push the floor', 'stand tall', 'wall behind', 'hips into', 'target'] }
  ]
},
{
  id: 'u7-4', unit: 7, page: 32, verify: true,
  q: 'How often should you provide feedback? At what point during a workout?',
  answer: 'Less often than most trainers think. Feedback after every single repetition creates dependency — the client stops attending to their own intrinsic feedback and starts waiting to be told, which undermines the very self-correction motor learning requires. The better approach is faded feedback: frequent early, while the pattern is new and they cannot yet self-evaluate, then progressively less as competence grows. Summary feedback after a set, or bandwidth feedback given only when the error exceeds a threshold, both work well. Timing within the set matters too: give it after the set rather than during, so you are not interrupting the movement, and leave a short pause first so the client has a chance to self-assess before you overwrite their impression with yours. Within the workout, do the corrective work and the heaviest feedback early, while the client is fresh, attention is highest, and fatigue has not yet degraded the pattern you are trying to build.',
  concepts: [
    { label: 'Not after every repetition — that creates dependency', any: ['not every', 'every rep', 'dependen', 'rely on', 'too much', 'constant'] },
    { label: 'Faded feedback — more early while learning, less as they improve', any: ['fade', 'faded', 'more at first', 'early', 'decrease', 'less over time', 'wean', 'reduce'] },
    { label: 'Summary or bandwidth feedback after a set, not during', any: ['after the set', 'summary', 'bandwidth', 'not during', 'between set', 'end of the set'] },
    { label: 'Pause first so the client can self-evaluate', any: ['pause', 'wait', 'delay', 'self assess', 'self evaluat', 'ask them', 'their own'] },
    { label: 'Do it early in the workout, while the client is fresh', any: ['early', 'beginning', 'start of', 'fresh', 'not fatigued', 'before they tire'] }
  ]
},
{
  id: 'u7-5', unit: 7, page: 32,
  q: 'Give an example of how you would know whether the exercise you selected is appropriate for your client.',
  answer: 'The test is whether the client can hit the critical events, for all the prescribed reps, without compensating and without pain, while still breathing normally — and then repeat that on the next set. Concretely: I prescribe a goblet squat, three sets of eight. If reps one through eight are all at depth with a neutral spine and no valgus, and it clearly required real effort, the selection is right. If the pattern is clean for four reps and then the knees start drifting in and the chest drops on reps five to eight, it is too hard — the exercise has exceeded their capacity and every rep after the breakdown is teaching the compensation. Regress it: reduce the load, reduce the depth, elevate the heels, or hold a counterweight. If all twenty-four reps are effortless and identical, it is too easy and no adaptation is being driven — progress it. That is what "Just Right" means in practice: succeeding most of the time, with genuine effort, at the edge of current capacity.',
  concepts: [
    { label: 'They can achieve the critical events without compensating', any: ['critical event', 'compensat', 'correct', 'proper form', 'technique', 'breakdown'] },
    { label: 'For all the prescribed reps, and repeatable on the next set', any: ['all the rep', 'every rep', 'prescribed', 'next set', 'repeat', 'consistent'] },
    { label: 'Without pain, and still able to breathe normally', any: ['pain', 'breath', 'painless', 'no pain'] },
    { label: 'If form breaks down partway, it is too hard — regress it', any: ['too hard', 'regress', 'break down', 'easier', 'reduce', 'back off'] },
    { label: 'If it is effortless, it is too easy — progress it', any: ['too easy', 'progress', 'harder', 'increase', 'advance', 'effortless'] }
  ]
},
{
  id: 'u7-6', unit: 7, page: 32, verify: true,
  q: 'Explain how you should approach loading and movement speed during the initial stages of a corrective exercise program. Which parameter should you progress first and why?',
  answer: 'Both start low. Light load and a slow, controlled tempo, because in the initial stages the client is running the movement under closed-loop control — they need time for sensory feedback to arrive, be compared against the intended pattern, and produce a correction. Load or speed added too early forces them back into the compensation, because the old motor program is still the fastest one available. Progress load first, keeping speed controlled. The reason is that load can be increased while the movement remains slow enough to stay under closed-loop control, so the client can still feel and correct errors, and you can still see and cue them. Speed is the parameter that removes that safety net: as the movement gets fast it shifts to open-loop control, pre-programmed with no feedback during execution, so any error runs to completion uncorrected. Speed should only be added once the pattern is genuinely automatic — otherwise you are pushing the client to execute the old faulty program faster.',
  concepts: [
    { label: 'Begin with light load and slow, controlled tempo', any: ['light', 'low load', 'slow', 'controlled', 'tempo', 'bodyweight', 'minimal'] },
    { label: 'Slow speed keeps the movement under closed-loop control', any: ['closed loop', 'feedback', 'correct', 'feel', 'sense', 'adjust'] },
    { label: 'Progress load first', any: ['load first', 'weight first', 'increase load', 'add weight', 'load before'] },
    { label: 'Because load can rise while the movement stays correctable', any: ['still correct', 'still slow', 'control', 'feedback', 'safe', 'see the error'] },
    { label: 'Speed shifts the movement to open-loop, where errors cannot be corrected', any: ['open loop', 'no feedback', 'cannot correct', 'can not correct', 'can\'t correct', 'too fast', 'runs to completion'] },
    { label: 'Add speed only once the pattern is automatic', any: ['automatic', 'mastered', 'once they', 'after', 'last', 'grooved'] }
  ]
},
{
  id: 'u7-7', unit: 7, page: 32, verify: true,
  q: 'What is an outcome measure? What is the benefit of using the PIM scale with clients? Give an example of using a test, outcome measure, and performance goal in a client with knee pain.',
  answer: 'An outcome measure is a standardised, reliable, and valid tool for quantifying a client\'s status so change can be tracked objectively over time — the LEFS and UEFI questionnaires, a pain rating, or a repeatable functional test. A pain intensity measure — a simple 0 to 10 rating — is valuable because it turns something purely subjective into a trackable number, in seconds, with no equipment and no explanation needed. It lets you compare this week to last week and know whether an intervention worked instead of relying on vague impressions. For a client with knee pain: the test is a single-leg step-down from a 20 cm box, observing for knee valgus and taking a pain rating during it. The outcome measure is the LEFS score together with the pain rating on stair descent, recorded at baseline and re-tested every few weeks. The performance goal is ten clean step-downs per side with no valgus, and descending a flight of stairs at a pain rating of 2 or less — which serves the outcome goal of getting back to hiking.',
  concepts: [
    { label: 'A standardised, reliable, valid tool for tracking change', any: ['standardized', 'standardised', 'reliable', 'valid', 'track', 'objective', 'quantif', 'measure change'] },
    { label: 'A pain intensity measure is a simple 0–10 rating', any: ['0 to 10', 'zero to ten', 'scale', 'rating', 'rate their pain', '10'] },
    { label: 'It makes a subjective experience objective and trackable', any: ['subjective', 'objective', 'number', 'track', 'compare', 'quantif'] },
    { label: 'Fast, free, easy for the client to understand', any: ['quick', 'fast', 'simple', 'easy', 'no equipment', 'understand'] },
    { label: 'Example: step-down or single-leg squat test for valgus', any: ['step down', 'single leg', 'squat', 'valgus', 'test'] },
    { label: 'Example: LEFS plus pain rating as the outcome measure', any: ['lefs', 'lower extremity', 'pain rating', 'pain scale', 'questionnaire'] },
    { label: 'Example: a specific measurable performance goal', any: ['performance goal', 'reps', 'stairs', 'no valgus', 'pain free', 'without pain'] }
  ]
},
{
  id: 'u7-8', unit: 7, page: 33,
  q: 'Which is generally better for motor learning, two sets of 15 reps or five sets of 6 reps? Why?',
  answer: 'Five sets of six. The total volume is similar — 30 reps against 30 — but the distribution is completely different. Five short sets is distributed practice; two long sets is massed practice. In a set of 15, fatigue accumulates and the last third of the reps degrade: the client drifts back into the compensation exactly when they are too tired to notice, and since the nervous system encodes whatever is repeated, those fatigued reps are teaching the fault you are trying to remove. Six reps finishes before quality falls off, so nearly every repetition is a correct one. The extra rest between sets also gives more opportunities to reset the position, re-cue, and deliver feedback, and it keeps attention high — motor learning is attention-dependent, and attention fades within a long set. In the early stages of learning a pattern, quality of repetition beats quantity, and short sets protect quality.',
  concepts: [
    { label: 'Five sets of six is better', any: ['five set', '5 set', 'six rep', '6 rep', 'shorter set', 'more set'] },
    { label: 'Distributed practice rather than massed practice', any: ['distributed', 'massed', 'spread out', 'spaced', 'broken up'] },
    { label: 'Less fatigue, so more of the reps are performed correctly', any: ['fatigue', 'tired', 'quality', 'correct rep', 'break down', 'degrade', 'form'] },
    { label: 'Fatigued reps encode the compensation you are trying to remove', any: ['compensat', 'reinforce', 'wrong', 'bad rep', 'practice it wrong', 'ingrain'] },
    { label: 'More rest means more chances to reset, re-cue, and give feedback', any: ['rest', 'reset', 'cue', 'feedback', 'opportunit', 'between set'] },
    { label: 'Attention stays high — motor learning depends on it', any: ['attention', 'focus', 'concentrat', 'engaged'] }
  ]
},
{
  id: 'u7-9', unit: 7, page: 33, verify: true,
  q: 'How does stress affect motor learning? Which two neurotransmitters are increased during stress?',
  answer: 'The relationship is an inverted U. A moderate amount of acute stress or arousal actually helps — it sharpens attention and can aid consolidation of what was learned. But high or chronic stress impairs motor learning substantially: it consumes attention and working memory, disrupts prefrontal and hippocampal function, interferes with the consolidation and retention that turn practice into a lasting motor program, and raises protective muscle tone so the client moves more guardedly and with less range. Practically, a client who arrives stressed, underslept, and distracted will not learn a new pattern well no matter how good your cueing is — which is a reason to reduce the complexity of the session rather than push through it. The two neurotransmitters increased during stress are norepinephrine, also called noradrenaline, and dopamine.',
  concepts: [
    { label: 'Moderate acute stress can help; high or chronic stress impairs learning', any: ['moderate', 'some stress', 'acute', 'too much', 'high stress', 'chronic', 'inverted u', 'depends'] },
    { label: 'It consumes attention and working memory', any: ['attention', 'focus', 'working memory', 'distract', 'concentrat', 'cognitive'] },
    { label: 'It disrupts consolidation and retention of the new pattern', any: ['consolidat', 'retention', 'retain', 'remember', 'store', 'stick'] },
    { label: 'It increases protective muscle tone and guarding', any: ['tone', 'tension', 'guard', 'protective', 'tight', 'brace'] },
    { label: 'Norepinephrine / noradrenaline', any: ['norepinephrine', 'noradrenaline', 'nor epinephrine'] },
    { label: 'Dopamine', any: ['dopamine'] }
  ]
},

/* ============================ UNIT 8: SINGLE-JOINT ANALYSIS ============================ */
{
  id: 'u8-1', unit: 8, page: 35,
  q: 'When a client\'s primary training goal is to get in better shape, explain why it\'s important for that client to do the fewest corrective exercises possible.',
  answer: 'Because correctives are not what they came for. Every minute spent on correctives is a minute not spent on the training that actually produces the result they want, and if the session becomes twenty minutes of floor work before anything happens, adherence collapses — it stops feeling like training and starts feeling like rehab. There is also a diagnostic reason: if you prescribe six correctives and the client improves, you have no idea which one did it, and you have no efficient way to progress. And a practical one: nobody does a long home program. Two exercises get done; eight do not. So identify the primary driver, pick the one or two highest-yield correctives that address it, fold them into the warm-up where they cost almost nothing, re-test, and get on with the training the client is paying for.',
  concepts: [
    { label: 'Correctives are not the client\'s actual goal — time is taken from training', any: ['not their goal', 'came for', 'time', 'takes away', 'instead of', 'want to train', 'not why'] },
    { label: 'Too many correctives destroy adherence and motivation', any: ['adherence', 'motivat', 'boring', 'quit', 'stop coming', 'buy in', 'feels like rehab', 'compliance'] },
    { label: 'You cannot tell which corrective worked if you prescribe many', any: ['which one', 'don\'t know', 'do not know', 'can\'t tell', 'cannot tell', 'worked', 'attribute', 'isolate'] },
    { label: 'Clients will not perform a long home program', any: ['home program', 'won\'t do', 'will not do', 'too many', 'realistic', 'compliance'] },
    { label: 'Pick the one or two highest-yield ones and put them in the warm-up', any: ['one or two', 'few', 'highest', 'biggest', 'warm up', 'integrate', 'primary'] }
  ]
},
{
  id: 'u8-2', unit: 8, page: 35,
  q: 'What are the three questions that a movement analysis seeks to answer? Explain what each question means to you given your target population.',
  answer: 'First: is the movement being performed correctly — are the critical events achieved, through full range, in both phases? This is the yes-or-no gate. Second: if not, what exactly is going wrong — which specific compensation, at which joint, during which phase? Not "the squat looks bad" but "the left knee moves into valgus during the first third of the concentric phase." Third: why is it happening — is the cause mobility, stability and strength, or motor control? This is the question that determines the intervention, and it is the one most often skipped. Getting question three wrong means stretching a client who needed strength, or cueing a client who genuinely lacks the range. For most general-population clients — desk workers, recreational lifters, older adults returning to training — the answer to question three lands on mobility restrictions from prolonged sitting and on motor control, far more often than on true strength deficits.',
  concepts: [
    { label: 'Is the movement being performed correctly? (critical events achieved)', any: ['correctly', 'properly', 'critical event', 'right', 'is it correct', 'achieved'] },
    { label: 'What specifically is going wrong — which compensation, where, which phase?', any: ['what', 'compensat', 'wrong', 'where', 'which joint', 'phase', 'specific'] },
    { label: 'Why is it happening — mobility, stability/strength, or motor control?', any: ['why', 'cause', 'mobility', 'stability', 'strength', 'motor control', 'reason'] },
    { label: 'The "why" determines the intervention', any: ['intervention', 'determines', 'drives', 'what to do', 'fix', 'treatment', 'corrective'] }
  ]
},
{
  id: 'u8-3', unit: 8, page: 35,
  q: 'What is the first step of a movement analysis? List three different exercises that might not fit perfectly into this first step.',
  answer: 'Step one is to divide the exercise into its concentric and eccentric phases, so you know which phase you are observing and can assign each critical event to the right one. Three exercises that do not divide neatly: an isometric hold such as a plank, wall sit, or loaded carry, which has no concentric or eccentric phase at all — it is one sustained position, so the critical events apply throughout rather than to a phase. A continuous cyclical movement such as running, cycling, rowing, or swimming, where phases blend into one another without a clear start and stop, and the standard analysis is by gait or stroke phase instead. And a ballistic or Olympic-style movement such as a kettlebell swing, box jump, or clean, where the phases are blurred by momentum, a flight phase, or a rapid transition — and where the whole movement runs open-loop and too fast to observe live without filming it.',
  concepts: [
    { label: 'Divide the exercise into concentric and eccentric phases', any: ['concentric', 'eccentric', 'phase', 'divide', 'separate', 'break'] },
    { label: 'Isometric holds — plank, wall sit, carry — have no phases', any: ['isometric', 'plank', 'wall sit', 'carry', 'hold', 'static'] },
    { label: 'Continuous cyclical movements — running, cycling, rowing, swimming', any: ['run', 'cycling', 'bike', 'row', 'swim', 'gait', 'continuous', 'cyclical'] },
    { label: 'Ballistic or Olympic lifts — swing, jump, clean, snatch', any: ['ballistic', 'olympic', 'swing', 'jump', 'clean', 'snatch', 'plyometric', 'explosive'] }
  ]
},
{
  id: 'u8-4', unit: 8, page: 36,
  q: 'Choose a single-joint exercise, other than a standing barbell curl, and list the critical events for it. Which critical event applies to every exercise? With regard to the critical events, what two factors must be achieved to determine that an exercise is being performed correctly?',
  answer: 'Take the standing dumbbell lateral raise. Concentric critical events: the trunk stays vertical with the ribcage down and the lumbar spine neutral; the humerus elevates in the scapular plane rather than straight out to the side; the scapula stays quiet for roughly the first 30 degrees and then upwardly rotates smoothly; the shoulder does not shrug into elevation; and the arm stops at shoulder height with the thumb no lower than the little finger. Eccentric critical events: the same trunk position is maintained, the descent is controlled rather than dropped, and the scapula downwardly rotates back to its resting position. The critical event that applies to every exercise is trunk stability — maintaining a stable, neutral lumbopelvic position and ribcage throughout, because the trunk is the base every other segment moves on. The two factors: the critical events must be achieved through the client\'s full available range of motion, and they must be achieved in both the concentric and the eccentric phase — every repetition, not just the first one.',
  concepts: [
    { label: 'A specific single-joint exercise is chosen and its events listed by phase', any: ['lateral raise', 'triceps', 'pressdown', 'leg extension', 'curl', 'calf raise', 'fly', 'concentric', 'eccentric'] },
    { label: 'Trunk stability is the critical event common to every exercise', any: ['trunk', 'core', 'lumbopelvic', 'spine', 'neutral', 'stable'] },
    { label: 'The critical events must be achieved through full available range', any: ['full range', 'full rom', 'entire range', 'complete range', 'available range', 'throughout'] },
    { label: 'They must be achieved in both the concentric and eccentric phases', any: ['both phase', 'concentric and eccentric', 'up and down', 'lowering', 'all the way'] }
  ]
},
{
  id: 'u8-5', unit: 8, page: 36, verify: true,
  q: 'From which movement planes should you view the client during a movement analysis? What will you do if you can\'t see the exercise directly from the transverse plane? How many reps should your client perform during a movement analysis?',
  answer: 'View from all three: the sagittal plane, standing to the side; the frontal plane, standing in front and behind; and the transverse plane, looking down from above the segment. Each plane hides different faults — you will never see a forward weight shift from the front, and you will never see knee valgus from the side. When you cannot get a direct transverse view, which is usually the case for a standing client, you infer rotation from the other two views using landmarks: watch the patella relative to the toes, the ASIS relative to each other, the sternum, the position of the hands and elbows. You can also look down from above at the shoulders or hips, film it from an elevated angle, or have the client perform the movement seated or lying so the transverse plane becomes visible. Reps: enough to see a consistent, repeatable pattern rather than a one-off — on the order of five to ten reps per view, watching one thing at a time rather than trying to see everything at once.',
  concepts: [
    { label: 'Sagittal plane — viewed from the side', any: ['sagittal', 'side', 'lateral view'] },
    { label: 'Frontal plane — viewed from the front and back', any: ['frontal', 'front', 'behind', 'back', 'anterior', 'posterior'] },
    { label: 'Transverse plane — viewed from above', any: ['transverse', 'above', 'overhead', 'top', 'looking down'] },
    { label: 'Infer rotation from landmarks in the other views', any: ['landmark', 'infer', 'patella', 'knee cap', 'toes', 'asic', 'asis', 'sternum', 'watch for', 'deduce'] },
    { label: 'Film it, change your angle, or change the client\'s position', any: ['film', 'video', 'record', 'camera', 'angle', 'seated', 'lying', 'position'] },
    { label: 'Enough reps to see a consistent pattern — roughly 5 to 10', any: ['5', 'five', '10', 'ten', 'consistent', 'pattern', 'several', 'multiple'] }
  ]
},
{
  id: 'u8-6', unit: 8, page: 36,
  q: 'Choose a standing single-joint exercise, other than the standing barbell curl, and list the compensations you have typically seen with previous clients.',
  answer: 'Standing dumbbell lateral raise — the compensations show up in a predictable order. Shrugging: excessive upper trapezius activity elevating the scapula instead of upwardly rotating it, usually the first thing to appear and usually because the load is too heavy or the serratus and lower trap are not contributing. Trunk lean away from the working arm, using side-bend to lift the weight rather than the deltoid. Lumbar extension and rib flare, arching to create momentum. Using the legs — a small dip and drive to start each rep. Internally rotating the shoulder so the thumbs point down, which closes the subacromial space. Raising above shoulder height with a big early upward rotation. Losing control of the eccentric and simply dropping the weight. Marked asymmetry between the two sides. And holding the breath through the set.',
  concepts: [
    { label: 'A specific standing single-joint exercise is chosen', any: ['lateral raise', 'triceps', 'pressdown', 'front raise', 'calf raise', 'curl', 'extension', 'kickback'] },
    { label: 'Shrugging / excessive scapular elevation or upper trap dominance', any: ['shrug', 'elevation', 'upper trap', 'trapezius', 'shoulder rise', 'ears'] },
    { label: 'Trunk lean or lateral flexion to help lift the load', any: ['lean', 'side bend', 'lateral flexion', 'trunk', 'tilt'] },
    { label: 'Lumbar extension, rib flare, or arching the back', any: ['lumbar', 'extension', 'arch', 'rib', 'low back', 'back'] },
    { label: 'Using momentum or the legs to start the rep', any: ['momentum', 'swing', 'legs', 'bounce', 'dip', 'jerk', 'cheat'] },
    { label: 'Losing control of the eccentric phase', any: ['eccentric', 'drop', 'control', 'lower', 'fast on the way down'] },
    { label: 'Asymmetry between sides, or breath-holding', any: ['asymmetr', 'one side', 'difference between', 'breath', 'holding'] }
  ]
},
{
  id: 'u8-7', unit: 8, page: 37, short: true,
  q: 'What are two reasons it\'s beneficial to perform high-quality documentation?',
  answer: 'First, it creates an objective record so you can compare a re-test against a baseline and demonstrate real change — to the client, whose memory of how bad it was three months ago is unreliable, and to the medical professionals whose referrals you want. Without documentation you are relying on impressions. Second, it protects you professionally: a written record of what you assessed, what you found, what you prescribed, and why, demonstrates that you worked within your scope, obtained consent, and reasoned soundly — which matters if anything is ever questioned. It also means another professional can pick up the work, and that you yourself can remember exactly what you saw six sessions ago.',
  concepts: [
    { label: 'An objective record lets you compare re-tests and prove change', any: ['objective', 'record', 'compare', 'baseline', 'retest', 'progress', 'prove', 'track', 'show'] },
    { label: 'Communicates credibly with the client and other professionals', any: ['client', 'medical', 'professional', 'referral', 'communicate', 'share', 'doctor'] },
    { label: 'Protects you professionally and legally — scope, consent, reasoning', any: ['legal', 'liability', 'protect', 'scope', 'consent', 'cover', 'document'] },
    { label: 'Lets someone else continue the work, and jogs your own memory', any: ['someone else', 'another', 'continue', 'remember', 'forget', 'memory', 'hand off'] }
  ]
},
{
  id: 'u8-8', unit: 8, page: 37,
  q: 'What are three reasons your client can\'t perform an exercise correctly? List a specific example of each reason using an exercise not covered in the textbook.',
  answer: 'Mobility — the required range is not physically available. Example: in a standing landmine press the client cannot finish with the arm alongside the ear, because limited thoracic extension and shoulder flexion mean the range simply is not there. No amount of cueing produces range that does not exist. Strength or capacity — the range is available but they cannot produce or control enough force through it. Example: on a standing cable pull-through the client holds a neutral spine for four reps and then the lumbar spine begins to round as the glutes and hamstrings fatigue; reduce the load and the pattern returns immediately. Motor control — they have both the range and the strength but cannot organise or sequence the movement. Example: on a standing band pull-apart the client has full shoulder range and plenty of strength, yet shrugs and extends the lumbar spine every rep because they cannot dissociate scapular retraction from trunk extension; a single tactile cue at the ribcage fixes it instantly, which is the giveaway that it was never a mobility or strength problem.',
  concepts: [
    { label: 'Mobility — the range of motion is not available', any: ['mobility', 'range of motion', 'rom', 'tight', 'restrict', 'flexibility', 'stiff'] },
    { label: 'Strength or capacity — cannot produce or control enough force', any: ['strength', 'weak', 'capacity', 'force', 'fatigue', 'not strong'] },
    { label: 'Motor control — cannot coordinate or sequence the movement', any: ['motor control', 'coordinat', 'sequence', 'timing', 'organiz', 'organis', 'pattern'] },
    { label: 'A specific worked example is given for each', any: ['example', 'for instance', 'such as', 'client who', 'press', 'pull', 'hinge', 'row'] },
    { label: 'Motor control faults improve immediately with a cue', any: ['cue', 'immediately', 'right away', 'tactile', 'instantly', 'straight away'] }
  ]
},
{
  id: 'u8-9', unit: 8, page: 37,
  q: 'A client is performing a standing triceps pressdown, and his left elbow flares outward during the concentric portion. Explain how you will give the client an external focus (i.e., external cue) to correct the problem.',
  answer: 'The cue has to point at something outside the body rather than at the elbow itself. Give him a physical target to keep contact with: tuck a rolled towel or a foam pad between the upper arm and the ribcage and cue "keep the towel pinned the whole way down" — the towel falling gives instant feedback with no coaching. Or loop a light band around both upper arms and cue "keep the band the same width from start to finish," so the flare shows up as a change he can feel. Or place your hand just lateral to the elbow and cue "drive the bar down without touching my hand." Or make it about the path of the implement rather than the joint: "push the bar straight down the line in front of you," or "press the handle down toward the front of your shoes." Every one of those directs attention to an external object or effect. The version to avoid is "keep your elbow in" or "squeeze your lat" — those are internal cues, and they consistently perform worse for retention and transfer.',
  concepts: [
    { label: 'Use an external target the client keeps contact with — towel, pad, band', any: ['towel', 'pad', 'band', 'foam', 'object', 'hold', 'pin', 'squeeze the'] },
    { label: 'Or a hand or barrier placed for them not to touch', any: ['my hand', 'your hand', 'barrier', 'don\'t touch', 'do not touch', 'without touching', 'wall'] },
    { label: 'Or direct attention to the path of the bar or handle', any: ['bar', 'handle', 'path', 'straight down', 'line', 'toward'] },
    { label: 'The cue points outside the body, not at the elbow or muscle', any: ['external', 'outside', 'not the elbow', 'effect', 'environment', 'object'] },
    { label: 'Avoid internal cues like "keep your elbow in" or "squeeze your lat"', any: ['internal', 'avoid', 'not say', 'don\'t say', 'do not say', 'keep your elbow', 'squeeze your'] }
  ]
},
{
  id: 'u8-10', unit: 8, page: 37,
  q: 'Explain how you will determine whether a client\'s movement problem is caused by poor motor control vs. poor strength vs. poor mobility.',
  answer: 'Test them in order, starting with the one that rules out the most. First mobility: passively move the joint through the range the exercise requires while the client stays relaxed. If the passive range is not there, it is a mobility problem and nothing else needs testing — you cannot cue or strengthen range that does not exist. If the passive range is available, test strength: can they produce force in that position? Use manual resistance, an isolated version, or simply drop the load substantially. The signature of a strength problem is that the compensation appears as load or reps accumulate and disappears when you reduce load — clean for four reps, breaking down by rep eight, fine again at half the weight. If they have the passive range and can produce force, and the fault is still there, it is motor control. The confirming test is responsiveness: a motor control problem changes immediately with a cue, a tactile prompt, a mirror, or a regression, because nothing physical was missing — only the organisation. Mobility and strength problems do not respond that fast. In practice the sequence is: passive range, then load, then cue — and the one that changes the movement tells you what it was.',
  concepts: [
    { label: 'Test passive range first — if the range is absent, it is mobility', any: ['passive', 'relax', 'move them', 'passively', 'range of motion', 'mobility first'] },
    { label: 'If the range is available, test force production in that range', any: ['strength', 'force', 'resistance', 'manual', 'test their strength', 'produce'] },
    { label: 'A strength fault appears as load or reps rise, and vanishes when load drops', any: ['load', 'weight', 'fatigue', 'reps', 'reduce', 'lighter', 'heavier', 'as they tire'] },
    { label: 'If range and strength are present, it is motor control', any: ['motor control', 'coordinat', 'organiz', 'organis', 'sequence', 'by elimination'] },
    { label: 'Motor control faults change immediately with a cue or regression', any: ['cue', 'immediately', 'instantly', 'right away', 'tactile', 'mirror', 'regress', 'responds'] }
  ]
},

/* ============================ UNIT 9: UPPER BODY MULTI-JOINT ============================ */
{
  id: 'u9-1', unit: 9, page: 39,
  q: 'What are the three qualities of a functional exercise? What types of training equipment allow an exercise to be functional?',
  answer: 'A functional exercise is meaningful — it transfers to a task the client actually performs in life or sport, rather than existing only in the gym. It is multi-joint and multi-planar, requiring several segments to coordinate and stabilise together the way real tasks do. And it requires the body to control its own degrees of freedom: the client is upright and weight-bearing, and nothing external dictates the path of the movement, so stabilising is part of the work. Equipment that allows this: free weights — dumbbells, barbells, kettlebells — cables, resistance bands, suspension trainers, medicine balls, sandbags, and bodyweight. What they share is that they leave the movement path to the client. A fixed-path machine that supports the trunk and dictates the arc removes exactly the stabilising demand that made the exercise functional; it may still build a muscle, but it is not training the pattern.',
  concepts: [
    { label: 'Meaningful — it transfers to the client\'s real life or sport task', any: ['meaningful', 'transfer', 'carry over', 'real life', 'daily', 'sport', 'relevant', 'task'] },
    { label: 'Multi-joint and multi-planar', any: ['multi joint', 'multiple joint', 'multi plan', 'more than one plane', 'several joint', 'compound'] },
    { label: 'The client must control their own degrees of freedom / stabilise', any: ['degrees of freedom', 'stabiliz', 'stabilis', 'control', 'balance', 'unsupported', 'free'] },
    { label: 'Free weights, cables, bands, suspension trainers, bodyweight', any: ['free weight', 'dumbbell', 'barbell', 'kettlebell', 'cable', 'band', 'suspension', 'body weight', 'bodyweight', 'medicine ball'] },
    { label: 'Fixed-path machines are not functional in this sense', any: ['machine', 'fixed', 'not functional', 'dictate', 'guided', 'supported'] }
  ]
},
{
  id: 'u9-2', unit: 9, page: 39, verify: true,
  q: 'What\'s the difference between an objective and a critical event? What are the four objectives of arm elevation?',
  answer: 'An objective is what the movement has to accomplish overall — the underlying requirement that must be met for the movement to be possible at all. A critical event is a specific, observable checkpoint within a phase of a particular exercise: something you can actually see happen or fail to happen, which tells you whether the objective is being met. Objectives are the requirements; critical events are how you verify them on a given exercise. The four objectives of arm elevation are glenohumeral mobility, glenohumeral stability, scapulothoracic mobility, and scapulothoracic stability — with trunk stability underpinning all of them by giving the scapula a stable base to work on. Each pair is a mobility and a stability demand at the same region simultaneously, which is exactly what makes overhead work hard.',
  concepts: [
    { label: 'An objective is what the movement must accomplish — the requirement', any: ['objective', 'requirement', 'accomplish', 'goal', 'must happen', 'overall', 'needs to'] },
    { label: 'A critical event is a specific observable checkpoint within a phase', any: ['critical event', 'observ', 'specific', 'checkpoint', 'see', 'during the phase', 'watch for'] },
    { label: 'Glenohumeral mobility', any: ['glenohumeral mobility', 'gh mobility', 'shoulder mobility'] },
    { label: 'Glenohumeral stability', any: ['glenohumeral stability', 'gh stability', 'shoulder stability'] },
    { label: 'Scapulothoracic mobility', any: ['scapulothoracic mobility', 'st mobility', 'scapular mobility'] },
    { label: 'Scapulothoracic stability', any: ['scapulothoracic stability', 'st stability', 'scapular stability'] },
    { label: 'Trunk stability underpins all four', any: ['trunk', 'core', 'lumbopelvic', 'base'] }
  ]
},
{
  id: 'u9-3', unit: 9, page: 39,
  q: 'Explain why the scapulothoracic region isn\'t a truly physiological joint. What challenge does that create during arm elevation?',
  answer: 'Because it lacks everything that defines a true synovial joint. There is no joint capsule, no articular cartilage, no synovial membrane, and no ligaments binding the scapula to the ribs. The scapula simply floats on the posterior thorax, separated by muscle and bursae, held in place and moved entirely by muscular attachment. The challenge during arm elevation is that there is no passive backup. At every other joint, ligaments and capsule provide restraint and guidance even when the muscles are imperfect. Here, the position, timing, and control of the scapula depend one hundred percent on the strength, endurance, and coordination of the scapular muscles — serratus anterior, the three parts of trapezius, rhomboids, levator scapulae, pec minor. If any of them is weak, inhibited, or badly timed, nothing else catches it: the scapula fails to upwardly rotate and posteriorly tilt as the arm rises, scapulohumeral rhythm breaks down, the subacromial space narrows, and the glenohumeral joint loses the stable, congruent base it needs. That is why so much shoulder corrective work is scapular work.',
  concepts: [
    { label: 'No capsule, no articular cartilage, no ligaments binding it', any: ['no capsule', 'no cartilage', 'no ligament', 'not synovial', 'lacks', 'without a capsule', 'no articular'] },
    { label: 'The scapula floats on the thorax, held only by muscle', any: ['float', 'muscle', 'held by', 'rests on', 'sits on', 'attached only', 'soft tissue'] },
    { label: 'There is no passive restraint — control is entirely active', any: ['passive', 'active', 'entirely muscle', 'only muscle', 'no backup', 'nothing else', 'depends on muscle'] },
    { label: 'So scapular position depends on muscle strength, timing, and coordination', any: ['strength', 'timing', 'coordinat', 'control', 'weak', 'inhibit'] },
    { label: 'Failure breaks scapulohumeral rhythm and narrows the subacromial space', any: ['scapulohumeral', 'rhythm', 'subacromial', 'impinge', 'upward rotation', 'winging'] }
  ]
},
{
  id: 'u9-4', unit: 9, page: 40,
  q: 'What three benefits does normal scapulohumeral rhythm provide during arm elevation?',
  answer: 'First, it preserves the length–tension relationship of the deltoid and rotator cuff. As the humerus elevates, the scapula rotating underneath it keeps those muscles at a working length where they can still generate force, instead of shortening into a position where they cannot. Second, it maintains the subacromial space. Scapular upward rotation and posterior tilt lift the acromion out of the path of the supraspinatus tendon and bursa; without it, those tissues are compressed with every rep, which is the mechanism behind impingement. Third, it keeps the glenoid oriented underneath the humeral head, so the joint stays congruent and centred and the head is supported throughout the range rather than being asked to hang off a socket that has not moved with it. And there is a fourth consequence worth adding: full elevation to roughly 180 degrees is only possible because the scapula contributes around 60 degrees of it. The glenohumeral joint alone cannot get the arm overhead.',
  concepts: [
    { label: 'Preserves the length–tension relationship of deltoid and rotator cuff', any: ['length tension', 'length-tension', 'optimal length', 'force', 'deltoid', 'rotator cuff', 'produce force'] },
    { label: 'Maintains the subacromial space, preventing impingement', any: ['subacromial', 'impinge', 'space', 'acromion', 'pinch', 'supraspinatus', 'bursa'] },
    { label: 'Keeps the glenoid congruent and centred under the humeral head', any: ['glenoid', 'congruen', 'center', 'centre', 'stable base', 'aligned', 'humeral head'] },
    { label: 'Allows full elevation — the scapula contributes roughly 60 of 180 degrees', any: ['180', '60', 'full elevation', 'full range', 'overhead', '2 to 1', '2:1'] }
  ]
},
{
  id: 'u9-5', unit: 9, page: 40,
  q: 'How are stability and mobility of the glenohumeral joint achieved?',
  answer: 'Mobility comes from the structure: a large humeral head on a small, shallow glenoid, with only about a third of the head in contact at any moment, plus a lax inferior capsule that permits elevation. It also depends on correct arthrokinematics — as the humerus rolls upward it must simultaneously glide inferiorly, keeping the head centred rather than migrating up into the acromion. Stability comes in two layers. Static, passive stability is provided by the labrum deepening the socket, the joint capsule, the glenohumeral ligaments, and negative intra-articular pressure holding the head in. Dynamic, active stability comes from the rotator cuff — supraspinatus, infraspinatus, teres minor, subscapularis — which compresses the head into the glenoid and, critically, depresses it to counteract the deltoid\'s upward pull, forming a force couple with the deltoid. The long head of biceps contributes, and the scapular muscles matter too, because a stable, correctly oriented scapula is what the whole thing sits on.',
  concepts: [
    { label: 'Mobility from a large head on a shallow glenoid, plus a lax capsule', any: ['shallow', 'large head', 'small socket', 'glenoid', 'lax', 'loose', 'ball and socket'] },
    { label: 'Correct roll-and-glide arthrokinematics keep the head centred', any: ['roll', 'glide', 'arthrokinematic', 'inferior', 'center', 'centre', 'slide'] },
    { label: 'Static stability: labrum, capsule, glenohumeral ligaments, negative pressure', any: ['labrum', 'capsule', 'ligament', 'static', 'passive', 'pressure'] },
    { label: 'Dynamic stability: the rotator cuff compresses and depresses the head', any: ['rotator cuff', 'supraspinatus', 'infraspinatus', 'teres minor', 'subscapularis', 'compress', 'depress', 'dynamic'] },
    { label: 'The cuff forms a force couple with the deltoid', any: ['force couple', 'deltoid', 'counteract', 'opposes', 'balance'] }
  ]
},
{
  id: 'u9-6', unit: 9, page: 40,
  q: 'How are stability and mobility of the scapulothoracic region achieved?',
  answer: 'Entirely by muscle — that is the whole point of the region. Mobility is produced actively: serratus anterior protracts and, with upper and lower trapezius, upwardly rotates the scapula and posteriorly tilts it; rhomboids and middle trapezius retract; levator scapulae and upper trapezius elevate; lower trapezius and pectoralis minor depress; and downward rotation comes from rhomboids, levator, and pec minor. Stability is produced by the same muscles working as force couples and by serratus anterior holding the medial border and inferior angle flat against the ribcage — when it fails, the scapula wings. Since there are no ligaments or capsule to fall back on, both stability and mobility here are fully active and therefore fully trainable, and fully losable. That is why scapular control work responds so well and so quickly to targeted corrective exercise.',
  concepts: [
    { label: 'Achieved entirely by muscle — no ligaments or capsule involved', any: ['muscle', 'entirely', 'only', 'no ligament', 'no capsule', 'active', 'muscular'] },
    { label: 'Serratus anterior protracts and holds the scapula against the ribcage', any: ['serratus', 'protract', 'against the rib', 'flat', 'wing'] },
    { label: 'Trapezius — upper, middle, lower — with serratus produces upward rotation', any: ['trapezius', 'trap', 'upward rotation', 'upper', 'lower', 'middle'] },
    { label: 'Rhomboids, levator scapulae, and pec minor retract, elevate, downwardly rotate', any: ['rhomboid', 'levator', 'pec minor', 'pectoralis minor', 'retract', 'elevate', 'downward'] },
    { label: 'They work as force couples to both move and stabilise the scapula', any: ['force couple', 'together', 'coordinat', 'stabiliz', 'stabilis', 'both'] }
  ]
},
{
  id: 'u9-7', unit: 9, page: 40, verify: true,
  q: 'What benefits does trunk stability provide during arm elevation? What three physiological actions can be impaired with a person who demonstrates poor posture?',
  answer: 'Trunk stability gives the scapula a stable, correctly oriented base to move on — the scapula sits on the ribcage, so if the ribcage is flared, depressed, or collapsed, the scapula starts from the wrong position and cannot rotate properly no matter how strong its muscles are. Trunk stability also prevents the lumbar spine from substituting: when the shoulder cannot supply the last 20 degrees of elevation, the lumbar spine extends to make up the difference, and a stable trunk stops that theft. And it allows force to transfer between the lower body and the arm rather than leaking through the middle. Three physiological actions impaired by poor posture: breathing, because a depressed or flared ribcage puts the diaphragm at a mechanical disadvantage and drives shallow, accessory-muscle-dominant respiration; arm elevation, because a slumped thoracic spine measurably reduces available overhead range; and cervical position and head control, because a forward head loads the deep neck flexors and suboccipitals abnormally. Circulation and digestion are also commonly cited as compromised by a chronically collapsed trunk position.',
  concepts: [
    { label: 'Gives the scapula a stable, correctly positioned base to move on', any: ['base', 'foundation', 'scapula', 'ribcage', 'rib cage', 'platform', 'stable'] },
    { label: 'Prevents the lumbar spine from compensating for missing shoulder range', any: ['lumbar', 'low back', 'compensat', 'extend', 'arch', 'substitut'] },
    { label: 'Allows force transfer between lower body and arm', any: ['force transfer', 'transfer', 'through the', 'leak', 'connect', 'kinetic chain'] },
    { label: 'Impaired: breathing / diaphragm mechanics', any: ['breath', 'respirat', 'diaphragm', 'lung', 'air'] },
    { label: 'Impaired: arm elevation / overhead range of motion', any: ['arm elevation', 'overhead', 'range', 'reach', 'shoulder motion', 'raise'] },
    { label: 'Impaired: cervical position and head control', any: ['cervical', 'neck', 'head', 'forward head'] }
  ]
},
{
  id: 'u9-8', unit: 9, page: 41,
  q: 'Describe three reasons lifting the arms overhead is one of the most challenging and complex upper body movements.',
  answer: 'First, it requires four articulations to cooperate in a precise sequence: the glenohumeral joint, the acromioclavicular joint, the sternoclavicular joint, and the scapulothoracic region, all contributing in a timed rhythm. Failure at any one of them shows up as a compensation somewhere else. Second, it demands very large mobility and high stability simultaneously, at a joint built for mobility at the direct expense of stability — roughly 120 degrees from the glenohumeral joint plus 60 degrees of scapular upward rotation, plus available thoracic extension and correct ribcage position, all while the rotator cuff keeps the humeral head centred. Mobility and stability demands that high, at the same instant, is unusual. Third, it depends on everything underneath it. The scapula needs a stable ribcage; the ribcage needs lumbopelvic control; and the load sits at the end of a long lever far from the base of support, so a deficit anywhere in the chain — ankle, hip, trunk, thoracic spine — surfaces as a fault at the shoulder. Add that most clients spend their days seated in the exact posture that shortens the tissue and inhibits the muscles this movement needs, and it becomes the movement most likely to look wrong.',
  concepts: [
    { label: 'Four articulations must coordinate in a precise rhythm', any: ['four', '4', 'articulation', 'joint', 'glenohumeral', 'acromioclavicular', 'sternoclavicular', 'scapulothoracic', 'rhythm'] },
    { label: 'It demands large mobility and high stability at the same time', any: ['mobility and stability', 'both', 'same time', 'simultaneous', 'at once', 'competing'] },
    { label: 'Large range required — roughly 120° GH plus 60° scapular rotation', any: ['120', '60', '180', 'degrees', 'large range', 'full range'] },
    { label: 'It depends on the trunk, ribcage, and thoracic spine underneath it', any: ['trunk', 'ribcage', 'rib cage', 'thoracic', 'core', 'lumbopelvic', 'underneath', 'below'] },
    { label: 'Long lever far from the base of support magnifies any deficit', any: ['lever', 'long', 'far from', 'base of support', 'overhead', 'distance', 'magnif'] },
    { label: 'Most clients sit all day in the posture that restricts exactly this', any: ['sit', 'sedentary', 'desk', 'posture', 'slump', 'daily life'] }
  ]
},
{
  id: 'u9-9', unit: 9, page: 41, verify: true,
  q: 'What is the difference between a static and dynamic stabilizer muscle?',
  answer: 'A static stabiliser holds a segment in position without producing movement — it contracts essentially isometrically to prevent motion that should not happen, so something else can move on a stable base. The trunk musculature holding a neutral spine and ribcage while the arms press overhead is acting as a static stabiliser; so is the rotator cuff holding the humeral head centred in the glenoid. A dynamic stabiliser stabilises while the joint is moving, and typically contributes to producing or controlling that movement at the same time. Serratus anterior is the clearest example: during arm elevation it holds the scapula flat against the ribcage — a stabilising job — while simultaneously upwardly rotating and posteriorly tilting it, which is a movement job. Note that some texts use these terms differently, reserving "static stabiliser" for the non-contractile structures — labrum, capsule, ligaments — and "dynamic stabiliser" for muscle in general. Worth checking which sense your textbook uses.',
  concepts: [
    { label: 'Static stabiliser holds position without producing movement (isometric)', any: ['static', 'hold', 'isometric', 'no movement', 'without moving', 'prevent motion', 'position'] },
    { label: 'Dynamic stabiliser stabilises while the joint is moving', any: ['dynamic', 'while moving', 'during movement', 'as it moves', 'moving joint'] },
    { label: 'A dynamic stabiliser also helps produce or control the movement', any: ['produce', 'control', 'contribute', 'also move', 'creates the movement', 'both'] },
    { label: 'Examples — trunk holding neutral vs serratus anterior during elevation', any: ['serratus', 'trunk', 'core', 'rotator cuff', 'example', 'scapula'] }
  ]
},
{
  id: 'u9-10', unit: 9, page: 41,
  q: 'Explain how the critical events of an overhead press would change if the elbow started and ended at the same level as the shoulder during the movement.',
  answer: 'Starting and finishing with the elbow at shoulder height removes the bottom portion of the movement — roughly the first 90 degrees of arm elevation — so every critical event tied to that range disappears. There is no longer a checkpoint for the humerus leaving the side, none for the scapula staying quiet through the early degrees before upward rotation begins, and none for the initial roll-and-glide of the humeral head. What replaces them is a start-position critical event: the client must arrive at and maintain elbow at shoulder height, humerus in the scapular plane, ribcage down and lumbar spine neutral before the press begins — and it becomes an eccentric endpoint too, since they stop there rather than lowering to the side. The demands at the top are unchanged: the scapula must still upwardly rotate and posteriorly tilt, the trunk must still hold, and full lockout still requires the same overhead range. So the total glenohumeral range required falls, the movement gets easier to stabilise and stays under continuous tension, but the hardest part — the top — keeps every one of its critical events.',
  concepts: [
    { label: 'The bottom portion — the first ~90° of elevation — is removed', any: ['bottom', 'first', '90', 'lower portion', 'beginning', 'initial', 'from the side', 'removes'] },
    { label: 'Critical events tied to early elevation and scapular setting disappear', any: ['no longer', 'disappear', 'removed', 'eliminate', 'early', 'initial', 'setting', '30 degree'] },
    { label: 'The start position itself becomes a critical event', any: ['start position', 'starting', 'set up', 'setup', 'becomes', 'new critical event', 'begin'] },
    { label: 'It also becomes the eccentric endpoint — they stop at shoulder height', any: ['eccentric', 'endpoint', 'stop', 'lowering', 'end of the', 'bottom position'] },
    { label: 'The demands at the top — upward rotation, trunk position — are unchanged', any: ['top', 'unchanged', 'same', 'still', 'lockout', 'upward rotation', 'overhead'] },
    { label: 'Total glenohumeral range required decreases', any: ['less range', 'reduced', 'decrease', 'shorter', 'smaller', 'not as much'] }
  ]
},
{
  id: 'u9-11', unit: 9, page: 41, verify: true,
  q: 'What is the maximum amount of trunk shift allowed in the sagittal and frontal planes during an overhead press? What risks could be associated with a greater trunk shift?',
  answer: 'Only a minimal shift is acceptable in either plane — the trunk should stay essentially stacked, with any deviation small enough that it does not change the movement. Your textbook gives specific figures for both planes; confirm those and record them, because this is exactly the sort of number an exam asks for. The risks of exceeding them. In the sagittal plane, an excessive backward lean means the lumbar spine is extending to supply range the shoulder and thoracic spine could not: that loads the facet joints, increases compression and shear on the lumbar spine, drives the ribcage into flare and the open scissors position, and lets the client keep pressing while the actual shoulder restriction goes unaddressed. In the frontal plane, a lateral shift creates asymmetric loading — the spine side-bends under load, stressing the quadratus lumborum and the lumbar facets and discs unevenly — and it masks a one-sided mobility or stability deficit, so the client compensates around it rep after rep and the underlying asymmetry gets worse rather than better.',
  concepts: [
    { label: 'Only a minimal shift is acceptable in either plane', any: ['minimal', 'small', 'little', 'barely', 'slight', 'inch', 'few', 'shouldn\'t'] },
    { label: 'Sagittal excess means the lumbar spine is extending to supply the range', any: ['lumbar', 'low back', 'extend', 'arch', 'lean back', 'hyperextension'] },
    { label: 'Risk: lumbar compression, shear, and facet loading', any: ['compression', 'shear', 'facet', 'disc', 'load the spine', 'stress'] },
    { label: 'Frontal excess creates asymmetric loading and side-bending under load', any: ['asymmetr', 'lateral', 'side bend', 'one side', 'uneven', 'quadratus'] },
    { label: 'It masks the underlying mobility or stability deficit', any: ['mask', 'hide', 'cover', 'goes unaddressed', 'compensat', 'avoid'] }
  ]
},
{
  id: 'u9-12', unit: 9, page: 42,
  q: 'What is the open scissors syndrome? Why is it detrimental to performance?',
  answer: 'Open scissors describes the posture where the ribcage flares and lifts in front while the pelvis tips anteriorly — the two structures rotating away from each other like the blades of an opening pair of scissors, so the ribcage and pelvis are no longer stacked over one another. It is detrimental for several linked reasons. The diaphragm and pelvic floor lose their opposed, parallel alignment, so intra-abdominal pressure cannot be generated properly and breathing mechanics suffer — the client loses the pressurised cylinder that stabilises the trunk. The abdominals sit in a lengthened, mechanically disadvantaged position and cannot do their stabilising job, so the trunk is soft in the middle. The lumbar spine sits in extension, absorbing compressive and shear load it should not be carrying. And the scapula is now trying to operate on a badly oriented thorax, so shoulder mechanics degrade too. The performance consequence is force leakage: power generated by the lower body cannot transfer through an unstable middle to the upper body, so the client is weaker than their muscles are, and the compensation shows up somewhere further along the chain.',
  concepts: [
    { label: 'Ribcage flares and lifts while the pelvis tips anteriorly', any: ['rib', 'flare', 'pelvis', 'anterior tilt', 'tip', 'open', 'apart'] },
    { label: 'The ribcage and pelvis are no longer stacked over each other', any: ['stack', 'aligned', 'over', 'not lined up', 'misalign', 'position'] },
    { label: 'Diaphragm and pelvic floor lose opposition — pressure and breathing suffer', any: ['diaphragm', 'pelvic floor', 'pressure', 'intra abdominal', 'breath', 'canister', 'cylinder'] },
    { label: 'Abdominals are lengthened and cannot stabilise effectively', any: ['abdominal', 'lengthen', 'stretched', 'weak', 'disadvantage', 'can\'t stabilize', 'cannot stabilize'] },
    { label: 'The lumbar spine sits in extension, taking compression and shear', any: ['lumbar', 'extension', 'low back', 'compression', 'shear', 'arch'] },
    { label: 'Force cannot transfer through an unstable middle — a force leak', any: ['force', 'transfer', 'leak', 'power', 'weaker', 'energy', 'through the'] }
  ]
},
{
  id: 'u9-13', unit: 9, page: 42, short: true,
  q: 'What are two reasons a person will laterally shift the trunk during an overhead press?',
  answer: 'One: a one-sided mobility restriction. If the client lacks shoulder flexion, thoracic extension, or lat and pec length on one side, the arm on that side cannot reach vertical, so they side-bend away from it to get the arm overhead — borrowing the range from the spine instead. Two: a strength or stability asymmetry. One side is weaker, or the trunk and hip stabilisers on that side cannot hold position under load, so the client shifts to find a more advantageous line of pull and let the stronger side take over. Pain avoidance is a third common driver — people shift away from a position that pinches — and simple habitual motor pattern from handedness is a fourth.',
  concepts: [
    { label: 'A unilateral mobility restriction on one side', any: ['mobility', 'restrict', 'tight', 'one side', 'unilateral', 'range', 'lat', 'thoracic', 'shoulder flexion'] },
    { label: 'A strength or stability asymmetry between sides', any: ['strength', 'weak', 'stability', 'asymmetr', 'imbalance', 'one side stronger', 'stabilizer'] },
    { label: 'They shift to borrow range or find a better line of pull', any: ['borrow', 'compensat', 'line of pull', 'advantage', 'make up for', 'get the arm up'] },
    { label: 'Pain avoidance or a habitual pattern from handedness', any: ['pain', 'avoid', 'habit', 'dominant', 'handed', 'used to'] }
  ]
},
{
  id: 'u9-14', unit: 9, page: 42, short: true, verify: true,
  q: 'With regard to the joints, what is meant by the term "degrees of freedom"? How many degrees of freedom do the glenohumeral joint and elbow have?',
  answer: 'Degrees of freedom is the number of independent directions — axes or planes — in which a joint can move. It tells you how much the nervous system has to control at that joint: more degrees of freedom means more possible movement, and more ways for the movement to go wrong, which is why learning a new skill often starts with the nervous system stiffening up and freezing out degrees of freedom before gradually releasing them. The glenohumeral joint has three: flexion and extension, abduction and adduction, and internal and external rotation. The elbow region has two — flexion and extension at the humeroulnar and humeroradial joints, plus pronation and supination at the radioulnar joints — although if you count the humeroulnar joint strictly on its own it is a single-degree hinge. Worth confirming which convention your text uses.',
  concepts: [
    { label: 'The number of independent planes or axes a joint can move in', any: ['independent', 'plane', 'axis', 'axes', 'direction', 'number of', 'ways it can move'] },
    { label: 'More degrees of freedom means more for the nervous system to control', any: ['control', 'nervous system', 'harder', 'complex', 'more to', 'manage'] },
    { label: 'Glenohumeral joint — three degrees of freedom', all: ['glenohumeral', '3'] },
    { label: 'Elbow — two (flexion/extension plus pronation/supination)', any: ['elbow', 'two', '2', 'pronation', 'supination'] }
  ]
},
{
  id: 'u9-15', unit: 9, page: 42,
  q: 'Is thoracic extension necessary during an overhead press? If not, explain when thoracic extension is necessary.',
  answer: 'Not in the sense of actively extending or arching to complete the lift — that is a compensation, not a requirement. During a standing overhead press the thoracic spine and ribcage should stay essentially neutral and stacked over the pelvis, and the range should come from the glenohumeral joint and scapular upward rotation. A client driving into thoracic and lumbar extension to finish the press is stealing range from the spine because the shoulder cannot supply it. What is necessary is that adequate thoracic extension be available. A client stuck in thoracic flexion cannot get the ribcage into a neutral position, so the scapula starts from a poor orientation, upward rotation is limited, and full elevation becomes impossible without compensating elsewhere. So: available, yes; actively used to complete the press, no. Thoracic extension is genuinely required when the arms go to true full elevation — an overhead squat, a snatch or jerk lockout, a handstand, reaching high overhead — and it is required in the corrective sense for anyone habitually slumped, where restoring it is the prerequisite for everything else at the shoulder.',
  concepts: [
    { label: 'No — you should not actively extend to complete the press', any: ['no', 'not necessary', 'shouldn\'t', 'should not', 'not required', 'avoid', 'compensation'] },
    { label: 'The thoracic spine and ribcage should stay neutral and stacked', any: ['neutral', 'stack', 'ribcage down', 'position', 'stay'] },
    { label: 'Extending to finish is stealing range the shoulder should supply', any: ['steal', 'borrow', 'compensat', 'make up', 'substitut', 'instead of the shoulder'] },
    { label: 'But adequate thoracic extension must be available, not restricted', any: ['available', 'enough', 'adequate', 'access', 'not stuck', 'if they lack', 'restricted'] },
    { label: 'It is necessary at true full elevation — overhead squat, snatch, handstand', any: ['full elevation', 'overhead squat', 'snatch', 'jerk', 'handstand', '180', 'all the way', 'reach'] }
  ]
}

);
