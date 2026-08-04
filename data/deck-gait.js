registerDeck({
  id: 'gait',
  name: 'Gait, Posture & Assistive Devices',
  short: 'Gait',
  cards: [

    { id: 'gait-phases', cue: 'Gait cycle | Rancho',
      q: 'Name the eight Rancho Los Amigos phases of the gait cycle in order.',
      a: 'Stance is initial contact, loading response, mid stance, terminal stance, and pre-swing. Swing is initial swing, mid swing, and terminal swing.',
      key: ['initial contact', 'loading response', 'mid stance', 'terminal stance', 'pre swing', 'initial swing', 'mid swing', 'terminal swing'],
      teach: 'Walk me through the whole gait cycle phase by phase, saying what the limb is doing at each point.' },

    { id: 'gait-percentages', cue: 'Gait cycle | Timing',
      q: 'How is the gait cycle divided by time?',
      a: 'Stance is about 60 percent of the cycle and swing about 40 percent. There are two periods of double limb support, each roughly 10 percent, one at the start and one at the end of stance. As speed increases the double support periods shrink, and they disappear entirely in running.',
      key: ['stance 60', 'swing 40', 'double support|double limb support', '10 percent|two periods', 'running|disappears|no double support'] },

    { id: 'step-stride', cue: 'Gait | Terminology',
      q: 'Distinguish step length, stride length, cadence, and velocity, with normal values.',
      a: 'Step length is from heel contact of one foot to heel contact of the other, roughly 70 to 80 centimetres. Stride length is one full cycle, heel contact to the next heel contact of the same foot, so about double the step length, 140 to 160 centimetres. Cadence is steps per minute, normally around 100 to 120. Comfortable walking velocity is about 1.2 to 1.4 metres per second.',
      key: ['step length|opposite foot|one foot to the other', 'stride|same foot|full cycle', 'double|twice the step', 'cadence|steps per minute|100|120', 'velocity|1.2|1.4 metres per second'] },

    { id: 'gait-muscles', cue: 'Gait | Muscle activity',
      q: 'What are the key muscles working at initial contact, loading response, and pre-swing?',
      a: 'At initial contact the dorsiflexors hold the ankle at neutral, the quadriceps prepare for weight acceptance, and the hamstrings decelerate the limb. Through loading response tibialis anterior works eccentrically to control foot lowering, the quadriceps eccentrically control knee flexion, and the hip abductors stabilise the pelvis. At pre-swing the plantarflexors provide push off and the hip flexors initiate swing.',
      key: ['dorsiflexors|tibialis anterior', 'eccentric|controlled lowering', 'quadriceps|weight acceptance', 'hamstrings|decelerate', 'hip abductors|pelvic stability', 'plantarflexors|push off', 'hip flexors|initiate swing'] },

    { id: 'com', cue: 'Gait | Mechanics',
      q: 'Where is the centre of mass, and how does it move in gait?',
      a: 'In standing it sits just anterior to the second sacral vertebra, at roughly 55 percent of body height. In gait it traces a smooth sinusoid, displacing about 5 centimetres vertically and 5 centimetres laterally, peaking vertically at mid stance and lowest at double support. Anything that increases that displacement increases the energy cost of walking.',
      key: ['anterior to S2|second sacral', '55 percent of height', 'sinusoid|smooth', '5 centimetres|2 inches', 'vertical|lateral displacement', 'energy cost'] },

    { id: 'trendelenburg-gait', cue: 'Deviation | Hip',
      q: 'Describe Trendelenburg and compensated Trendelenburg gait.',
      a: 'With weak hip abductors the pelvis drops on the swing side during stance on the weak leg — the uncompensated Trendelenburg. In the compensated form the patient leans their trunk laterally over the stance leg to bring the centre of mass over the hip, reducing the abductor demand. A bilateral pattern gives the waddling gait.',
      key: ['hip abductor weakness|gluteus medius', 'pelvis drops|contralateral drop|swing side', 'lateral trunk lean|lean over the stance leg', 'reduces demand|centre of mass over the hip', 'waddling|bilateral'] },

    { id: 'antalgic', cue: 'Deviation | Pain',
      q: 'What characterises an antalgic gait?',
      a: 'Shortened stance time on the painful limb with a correspondingly shortened step length on the unaffected side, reduced velocity, and often reduced weight acceptance with a flat-footed contact to avoid loading. It is a pain-avoidance strategy, not a weakness pattern.',
      key: ['shortened stance|reduced stance time', 'painful limb|affected side', 'shortened step length', 'reduced velocity|slower', 'pain avoidance'] },

    { id: 'steppage', cue: 'Deviation | Foot drop',
      q: 'Describe steppage gait and its compensations.',
      a: 'With dorsiflexor weakness the foot drops in swing, so the patient exaggerates hip and knee flexion to lift it clear — the high stepping pattern — and often lands foot-flat or toe-first instead of with a heel strike. Alternatives to clear the foot are circumduction, hip hiking, and vaulting on the opposite side.',
      key: ['dorsiflexor weakness|foot drop', 'excessive hip and knee flexion|high stepping', 'foot slap|toe first|no heel strike', 'circumduction', 'hip hike', 'vaulting'] },

    { id: 'hemiplegic-gait', cue: 'Deviation | Neurological',
      q: 'Describe the typical hemiplegic gait.',
      a: 'The affected limb is held in the extension synergy — hip and knee extended, ankle plantarflexed and inverted — so the leg is functionally too long and is circumducted through swing, often with hip hiking. The upper limb is held in flexion against the body with loss of arm swing, and stance time on the affected side is reduced.',
      key: ['extension synergy|extensor pattern', 'plantarflexion|inversion|equinovarus', 'circumduction', 'hip hiking', 'flexed upper limb|loss of arm swing', 'reduced stance time'] },

    { id: 'ataxic-gait', cue: 'Deviation | Neurological',
      q: 'Contrast cerebellar ataxic gait with sensory ataxic gait.',
      a: 'Cerebellar ataxia gives a wide base, irregular staggering steps, and veering, and it is not much improved by looking at the feet. Sensory ataxia from proprioceptive loss also gives a wide base but with high stepping and heavy foot slapping, the patient watching their feet, and marked worsening in the dark or with the eyes closed — which is a positive Romberg.',
      key: ['wide base', 'irregular|staggering|veering', 'cerebellar|not corrected by vision', 'proprioceptive loss|sensory', 'stamping|foot slapping|watching the feet', 'worse in the dark|eyes closed|Romberg'] },

    { id: 'parkinsonian-gait', cue: 'Deviation | Neurological',
      q: 'Describe parkinsonian gait.',
      a: 'A stooped flexed posture, short shuffling steps with reduced foot clearance, reduced or absent arm swing, festination where steps get quicker and shorter as the centre of mass moves ahead of the feet, difficulty initiating and turning — turning en bloc with multiple small steps — and freezing, especially at doorways and in confined spaces.',
      key: ['stooped|flexed posture', 'shuffling|short steps', 'reduced arm swing', 'festination|accelerating', 'difficulty initiating|start hesitation', 'turning en bloc|multiple steps to turn', 'freezing|doorways'] },

    { id: 'scissoring', cue: 'Deviation | Neurological',
      q: 'What causes a scissoring gait?',
      a: 'Adductor spasticity, most often in spastic diplegic cerebral palsy, so the thighs cross over midline in swing, the base of support narrows, and balance is poor. It is usually accompanied by hip and knee flexion and equinus at the ankle from the overall spastic pattern.',
      key: ['adductor spasticity|adductor tone', 'cerebral palsy|diplegia', 'cross midline|legs cross', 'narrow base', 'equinus|toe walking'] },

    { id: 'crutch-fitting', cue: 'Devices | Fitting',
      q: 'How do you fit axillary crutches and a walking stick?',
      a: 'For axillary crutches the tips go about 15 centimetres in front and 15 centimetres lateral to the foot, the axillary pad sits two to three finger widths — about 5 centimetres — below the axilla, and the handgrip is set so the elbow is flexed 20 to 30 degrees. Weight goes through the hands, never the axilla, to avoid radial nerve compression. A walking stick is set to the level of the ulnar styloid or greater trochanter with the arm relaxed, again giving 20 to 30 degrees of elbow flexion, and it is held in the hand opposite the affected leg.',
      key: ['15 centimetres|two inches in front|lateral', '2 to 3 finger widths|below the axilla', '20|30 degrees of elbow flexion', 'weight through the hands|not the axilla', 'radial nerve', 'ulnar styloid|greater trochanter', 'hand opposite the affected leg|opposite side'] },

    { id: 'weight-bearing', cue: 'Devices | Weight bearing',
      q: 'Define the weight-bearing statuses.',
      a: 'Non weight bearing, no contact with the ground at all. Toe touch or touch down weight bearing, the foot rests for balance only, roughly the weight of the limb. Partial weight bearing, a specified proportion of body weight, commonly 25 or 50 percent. Weight bearing as tolerated, the patient regulates by comfort. Full weight bearing, no restriction.',
      key: ['non weight bearing|no contact', 'toe touch|touch down|balance only', 'partial|percentage of body weight|25|50', 'as tolerated|WBAT|comfort', 'full weight bearing'] },

    { id: 'gait-patterns-device', cue: 'Devices | Patterns',
      q: 'Describe the common crutch gait patterns and when each is used.',
      a: 'Four point — one crutch, opposite foot, other crutch, other foot — the most stable, needing both legs to bear weight. Two point is the same sequence with the crutch and opposite foot moving together, faster but less stable. Three point moves both crutches and the affected limb together, for non or partial weight bearing on one side. Swing-to and swing-through move both crutches then swing the legs to or past them, used with bilateral lower limb paralysis.',
      key: ['four point|most stable|slow', 'two point|faster|less stable', 'three point|non weight bearing|one limb', 'swing to|swing through', 'bilateral involvement|paralysis'] },

    { id: 'stairs', cue: 'Devices | Stairs',
      q: 'What is the rule for stairs with an affected limb, and how do crutches fit in?',
      a: 'Up with the good, down with the bad. Going up, the unaffected leg leads, then the affected leg and the crutches follow. Going down, the crutches and the affected leg go first, then the unaffected leg. Where there is a rail, use the rail and hold both crutches in the other hand. The therapist guards below the patient going up and, on the affected side, below them going down.',
      key: ['up with the good|good leg first going up', 'down with the bad|affected leg first going down', 'affected leg and the crutches|crutches with the affected leg', 'rail|both crutches in one hand', 'guard below|therapist position'] },

    { id: 'device-progression', cue: 'Devices | Selection',
      q: 'Rank common walking aids from most to least support, and name one trade-off.',
      a: 'From most to least: standard walking frame, wheeled walker or rollator, axillary crutches, elbow crutches, quad stick, single point stick. Greater support generally means a slower, less energy-efficient gait and less freedom, so the aim is the least restrictive device that keeps the patient safe.',
      key: ['walking frame|zimmer|most support', 'rollator|wheeled walker', 'axillary crutches|elbow crutches', 'quad stick|four point stick', 'single point stick|cane', 'least restrictive|slower|energy cost'] },

    { id: 'posture-plumb', cue: 'Posture | Assessment',
      q: 'Describe the ideal plumb line landmarks in the sagittal plane.',
      a: 'Slightly anterior to the lateral malleolus, just anterior to the midline of the knee, through the greater trochanter, midway through the trunk, through the acromion or the shoulder joint, and through the earlobe or external auditory meatus.',
      key: ['anterior to the lateral malleolus', 'anterior to the knee', 'greater trochanter', 'shoulder|acromion', 'earlobe|external auditory meatus'] },

    { id: 'upper-crossed', cue: 'Posture | Patterns',
      q: 'Describe the upper crossed syndrome.',
      a: 'Janda’s pattern of tight upper trapezius, levator scapulae, and pectoralis major and minor crossed with weak deep neck flexors, lower trapezius, and serratus anterior. It produces forward head posture, increased cervical lordosis, protracted and elevated scapulae, and rounded internally rotated shoulders.',
      key: ['upper trapezius|levator scapulae|tight', 'pectoralis|pec major|pec minor', 'deep neck flexors|weak', 'lower trapezius|serratus anterior', 'forward head', 'protracted scapulae|rounded shoulders'] },

    { id: 'lower-crossed', cue: 'Posture | Patterns',
      q: 'Describe the lower crossed syndrome.',
      a: 'Tight hip flexors and lumbar erector spinae crossed with weak abdominals and gluteals. The result is an anterior pelvic tilt, increased lumbar lordosis, and a relatively flexed hip position, with the gluteals inhibited and the hamstrings and erectors overworking to compensate.',
      key: ['hip flexors|iliopsoas|tight', 'erector spinae|lumbar extensors', 'abdominals|weak', 'gluteals|gluteus maximus|inhibited', 'anterior pelvic tilt', 'increased lordosis'] },

    { id: 'romberg', cue: 'Balance | Testing',
      q: 'How do you perform and interpret the Romberg test?',
      a: 'The patient stands with feet together and arms at their sides, first with eyes open and then with eyes closed, for about 30 seconds. Marked increase in sway or loss of balance only when the eyes close is a positive Romberg, indicating that vision is compensating for a proprioceptive or vestibular deficit. Instability with the eyes open points instead to a cerebellar problem.',
      key: ['feet together', 'eyes open then closed', '30 seconds', 'sway increases|loses balance with eyes closed', 'proprioception|vestibular', 'cerebellar|unsteady with eyes open'] }

  ]
});
