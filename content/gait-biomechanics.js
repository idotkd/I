/* Gait cycle, spatiotemporal parameters, and common deviations. */
PTContent.addDeck({
  id: 'gait',
  name: 'Gait & Biomechanics',
  blurb: 'Gait cycle phases, normal parameters, and what each deviation tells you.',
  cards: [

    {
      prompt: 'What proportion of the gait cycle is stance, and what proportion is swing?',
      answer: 'Stance is roughly 60 percent, swing roughly 40 percent, at comfortable walking speed.',
      keywords: ['!60|sixty', '!40|forty', 'stance', 'swing'],
      note: 'As walking speed increases, stance shortens and the double-support periods disappear entirely once you start running.'
    },
    {
      prompt: 'Name the five phases of stance using Rancho Los Amigos terminology.',
      answer: 'Initial contact, loading response, mid stance, terminal stance, and pre-swing.',
      keywords: ['!initial contact', '!loading response', '!mid stance|midstance', '!terminal stance', '!pre swing|preswing'],
      teachback: true,
      hint: 'Five, in order, from the moment the foot touches down.'
    },
    {
      prompt: 'Name the three phases of swing in Rancho terminology.',
      answer: 'Initial swing, mid swing, and terminal swing.',
      keywords: ['!initial swing', '!mid swing|midswing', '!terminal swing'],
      hint: 'Same pattern as stance, but only three.'
    },
    {
      prompt: 'How much double-limb support is there in a normal gait cycle, and what happens to it as speed increases?',
      answer: 'About 20 to 25 percent of the cycle, split into two periods of roughly 10 to 12 percent each. It shortens as walking speed increases and disappears in running, which is defined by a float phase instead.',
      keywords: ['!20|25|twenty|twenty five', 'percent', 'two periods|twice|both', '!decreases|shortens|reduces', 'running|float|disappears'],
      teachback: true
    },
    {
      prompt: 'Define step length versus stride length.',
      answer: 'Step length is the distance from initial contact of one foot to initial contact of the opposite foot — about 28 inches or 72 centimetres. Stride length is initial contact of one foot to the next initial contact of the same foot, so it equals two step lengths, about 56 inches or 144 centimetres.',
      keywords: [
        '!step length', '!opposite|contralateral|other foot',
        '!stride', '!same foot|same limb',
        'two steps|twice|double', '72|28|144|56'
      ],
      teachback: true
    },
    {
      prompt: 'What is a normal adult cadence?',
      answer: 'About 100 to 120 steps per minute.',
      keywords: ['!100|120|hundred', 'steps per minute|steps|cadence'],
      choices: ['40 to 60 steps per minute', '70 to 90 steps per minute', '100 to 120 steps per minute', '140 to 160 steps per minute'],
      answerIndex: 2
    },
    {
      prompt: 'A patient walks with a lateral trunk lean over the stance limb. What is the deviation and the cause?',
      answer: 'A compensated Trendelenburg or gluteus medius gait. Leaning the trunk over the stance limb moves the centre of mass over the hip, reducing the abductor demand that the weak gluteus medius cannot meet.',
      keywords: ['!trendelenburg|gluteus medius|glute med|abductor', '!lean|lateral lean|trunk lean', 'stance|same side|ipsilateral', 'center of mass|centre of mass|reduce demand|compensat'],
      teachback: true
    },
    {
      prompt: 'A patient excessively lifts the hip and knee during swing and slaps the foot at initial contact. Name the gait and the cause.',
      answer: 'Steppage gait, from dorsiflexor weakness — foot drop. The extra hip and knee flexion clears the toes, and the uncontrolled drop produces the foot slap. Look to the deep fibular nerve or the L5 root.',
      keywords: ['!steppage|high steppage|foot drop', '!dorsiflexor|dorsiflexion|tibialis anterior', '!clear|clearance|toe drag', 'foot slap|slap', 'l5|fibular|peroneal'],
      teachback: true
    },
    {
      prompt: 'Describe an antalgic gait.',
      answer: 'A pain-avoiding pattern: stance time on the painful limb is shortened, step length on the opposite side is reduced, and overall walking speed drops. The patient gets off the sore leg as fast as possible.',
      keywords: ['!pain|painful|antalgic', '!shortened stance|decreased stance|short stance', 'step length|opposite|contralateral', 'decreased speed|slow'],
      teachback: true
    },
    {
      prompt: 'What causes a gluteus maximus gait and what does it look like?',
      answer: 'Weakness of the gluteus maximus. At initial contact the patient lurches the trunk posteriorly to bring the line of gravity behind the hip, locking it into extension so the hip extensors are not needed.',
      keywords: ['!gluteus maximus|glute max|hip extensor', '!posterior|backward|lurch|trunk', 'initial contact|heel strike', 'line of gravity|extension|lock'],
      teachback: true
    },
    {
      prompt: 'A patient swings the leg outward in an arc during swing phase. Name the deviation and two possible causes.',
      answer: 'Circumduction. It compensates for a functional leg length discrepancy — from limited knee flexion, limited dorsiflexion, or a locked knee brace — or from hip flexor weakness that makes advancing the limb difficult.',
      keywords: ['!circumduction', '!leg length|functional lengthening|long leg', 'knee flexion|dorsiflexion|extensor|brace', 'hip flexor weakness|weak hip flexor'],
      teachback: true
    },
    {
      prompt: 'Describe an ataxic gait and where the lesion typically is.',
      answer: 'Wide base of support, irregular and unsteady steps, staggering and poor foot placement, worse with eyes closed if the cause is proprioceptive. The classic lesion is cerebellar; a sensory ataxia from dorsal column loss looks similar but is markedly worse without vision.',
      keywords: ['!wide base|wide bos|broad base', '!unsteady|staggering|irregular|lurching', '!cerebellar|cerebellum', 'proprioception|dorsal column|sensory|eyes closed'],
      teachback: true
    },
    {
      prompt: 'What is a festinating gait and which condition is it associated with?',
      answer: 'Progressively quickening, shortening, shuffling steps with a forward-flexed posture, as the patient chases their own centre of mass. It is characteristic of Parkinson\'s disease.',
      keywords: ['!short|shuffling|shuffle|small steps', '!fast|accelerat|quicken|increasing', '!parkinson', 'forward flexed|stooped|flexed posture|center of mass'],
      teachback: true
    },
    {
      prompt: 'Which muscle group works eccentrically from initial contact through loading response, and why?',
      answer: 'The ankle dorsiflexors — tibialis anterior chiefly. After heel contact they eccentrically control plantarflexion so the forefoot lowers smoothly rather than slapping down.',
      keywords: ['!dorsiflexor|tibialis anterior|anterior tib', '!eccentric', 'control|lower|smooth', 'plantarflexion|foot slap|forefoot'],
      teachback: true
    },
    {
      prompt: 'How much ankle dorsiflexion is needed for normal gait, and when in the cycle is the demand greatest?',
      answer: 'About 10 degrees, and the demand peaks in terminal stance as the tibia advances over the fixed foot before heel off.',
      keywords: ['!10|ten', 'degrees', '!terminal stance|mid stance|midstance', 'tibia advance|tibial progression|heel off'],
      hint: 'A single-digit number of degrees, and the phase just before the heel leaves the ground.'
    },
    {
      prompt: 'What is the base of support width in normal gait?',
      answer: 'Roughly 2 to 4 inches, or 5 to 10 centimetres, measured between the midpoints of each heel.',
      keywords: ['!2|4|two|four', 'inches|centimeters|centimetres|5|10', 'heel|base of support'],
      note: 'A widened base is one of the earliest and most reliable signs of a balance deficit.'
    }
  ]
});
