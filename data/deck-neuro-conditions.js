registerDeck({
  id: 'neuro-cond',
  name: 'Neurological Conditions & Rehab',
  short: 'Neuro Rehab',
  cards: [

    { id: 'mca', cue: 'Stroke | Vascular territory',
      q: 'What is the presentation of a middle cerebral artery stroke?',
      a: 'Contralateral hemiparesis and sensory loss affecting the face and arm more than the leg, homonymous hemianopia, and gaze deviation toward the lesion. A dominant hemisphere lesion adds aphasia; a non-dominant lesion adds unilateral neglect and anosognosia.',
      key: ['contralateral', 'hemiparesis|weakness', 'face and arm|upper limb more than lower', 'homonymous hemianopia', 'aphasia', 'neglect'],
      teach: 'Describe how a middle cerebral artery stroke presents and how that shapes your first treatment session.' },

    { id: 'aca', cue: 'Stroke | Vascular territory',
      q: 'What is the presentation of an anterior cerebral artery stroke?',
      a: 'Contralateral weakness and sensory loss affecting the leg more than the arm, because of the medial homunculus. It also produces abulia or apathy, poor initiation, perseveration, and urinary incontinence.',
      key: ['contralateral', 'leg more than arm|lower limb', 'medial|homunculus', 'abulia|apathy|poor initiation', 'incontinence'] },

    { id: 'pca', cue: 'Stroke | Vascular territory',
      q: 'What is the presentation of a posterior cerebral artery stroke?',
      a: 'Contralateral homonymous hemianopia, often with macular sparing, plus visual agnosia, alexia, and memory impairment. Thalamic involvement can produce contralateral sensory loss and central post-stroke pain.',
      key: ['homonymous hemianopia', 'macular sparing', 'visual agnosia|alexia', 'memory', 'thalamic|central pain'] },

    { id: 'brunnstrom', cue: 'Stroke | Recovery',
      q: 'Outline the Brunnstrom stages of motor recovery.',
      a: 'Stage one flaccidity with no voluntary movement. Stage two spasticity begins with the first synergy movements. Stage three synergies are performed voluntarily and spasticity peaks. Stage four movement begins to deviate from synergy and spasticity declines. Stage five more complex movements independent of synergy. Stage six isolated coordinated movement with near-normal tone. Stage seven normal motor function.',
      key: ['flaccidity|flaccid', 'spasticity begins|emerging spasticity', 'synergy voluntary|peak spasticity', 'deviate from synergy|out of synergy', 'isolated movement', 'normal|coordinated'] },

    { id: 'synergies', cue: 'Stroke | Patterns',
      q: 'Describe the typical upper and lower limb flexion and extension synergies after stroke.',
      a: 'The upper limb flexion synergy is scapular retraction and elevation, shoulder abduction and external rotation, elbow flexion, forearm supination, and wrist and finger flexion. The upper limb extension synergy is scapular protraction, shoulder adduction and internal rotation, elbow extension, and forearm pronation. In the lower limb the extension synergy is hip extension, adduction and internal rotation, knee extension, ankle plantarflexion and inversion — which is what you see in the typical hemiplegic gait.',
      key: ['scapular retraction|elevation', 'shoulder abduction|external rotation', 'elbow flexion', 'wrist and finger flexion', 'protraction|adduction|internal rotation', 'elbow extension|pronation', 'hip extension|knee extension', 'plantarflexion|inversion'] },

    { id: 'pusher', cue: 'Stroke | Presentation',
      q: 'What is pusher syndrome and how do you approach it?',
      a: 'The patient actively pushes toward the hemiparetic side with the non-affected limbs and resists correction toward midline, because their internal sense of upright is tilted. Treatment uses visual vertical references such as a door frame or mirror rather than manual correction, and gets the patient to self-explore and self-correct their orientation.',
      key: ['pushes toward|pushing to the affected side', 'resists correction', 'perception of vertical|midline', 'visual reference|vertical cues|door frame', 'active exploration|self correction'] },

    { id: 'asia', cue: 'Spinal cord | Classification',
      q: 'Outline the ASIA impairment scale from A to E.',
      a: 'A is complete, with no motor or sensory function preserved in the sacral segments S4 to S5. B is sensory incomplete, sensation but no motor function below the level including S4 to S5. C is motor incomplete with more than half the key muscles below the level grading less than three. D is motor incomplete with at least half the key muscles grading three or more. E is normal motor and sensory function.',
      key: ['complete|no sacral sparing', 'S4|S5|sacral segments', 'sensory incomplete', 'motor incomplete', 'less than 3|grade 3', 'normal'] },

    { id: 'cord-syndromes', cue: 'Spinal cord | Syndromes',
      q: 'Contrast central cord, anterior cord, and Brown-Séquard syndromes.',
      a: 'Central cord syndrome gives greater weakness in the upper limbs than the lower, typically from a hyperextension injury in an older patient with cervical spondylosis. Anterior cord syndrome loses motor function and pain and temperature while preserving proprioception, vibration, and light touch through the intact dorsal columns. Brown-Séquard is a hemisection giving ipsilateral loss of motor, proprioception and vibration, with contralateral loss of pain and temperature one or two levels below.',
      key: ['upper limbs than the lower|arms worse than legs', 'hyperextension', 'anterior|motor and pain and temperature', 'proprioception preserved|dorsal columns spared', 'hemisection', 'ipsilateral motor', 'contralateral pain and temperature'] },

    { id: 'dysreflexia', cue: 'Spinal cord | Emergency',
      q: 'What is autonomic dysreflexia and how do you manage it?',
      a: 'A medical emergency in lesions at or above T6, triggered by a noxious stimulus below the level of injury — most often a blocked catheter or bowel impaction. It produces a sudden severe rise in blood pressure, a pounding headache, bradycardia, flushing and sweating above the level, and pallor with goosebumps below. Sit the patient upright immediately, loosen tight clothing and abdominal binders, find and remove the trigger, monitor blood pressure, and get medical help.',
      key: ['T6 or above|above T6', 'noxious stimulus below the level', 'bladder|catheter|bowel', 'hypertension|blood pressure rises', 'headache', 'bradycardia', 'sweating|flushing above', 'sit up|upright', 'loosen clothing', 'remove the cause|find the trigger'],
      teach: 'Your T4 complete patient suddenly develops a pounding headache and looks flushed. Talk me through exactly what you do, in order, and why.' },

    { id: 'sci-c6', cue: 'Spinal cord | Function',
      q: 'What functional outcomes would you expect at a complete C6 level?',
      a: 'Key muscles are wrist extensors. The patient can use tenodesis grasp for feeding, grooming, and light dressing, propel a manual wheelchair with adaptations, perform level transfers with a sliding board, drive with hand controls, and assist with their own pressure relief. They will usually need help with lower body dressing and bowel care.',
      key: ['wrist extension|wrist extensors', 'tenodesis', 'manual wheelchair|adapted rims', 'transfers|sliding board', 'hand controls|driving', 'assistance with lower body|help with bowel care'],
      note: 'Never stretch the long finger flexors of a tenodesis-dependent patient into full extension with the wrist extended — you destroy the passive grasp they rely on.' },

    { id: 'parkinsons', cue: 'Parkinson’s',
      q: 'What are the cardinal features of Parkinson’s disease?',
      a: 'Remember TRAP — resting tremor, typically pill-rolling at four to six hertz; rigidity, either cogwheel or lead-pipe; akinesia and bradykinesia; and postural instability. Secondary features include a stooped flexed posture, festinating and shuffling gait, freezing, reduced arm swing, hypomimia, and micrographia.',
      key: ['resting tremor|pill rolling', 'rigidity|cogwheel|lead pipe', 'bradykinesia|akinesia', 'postural instability', 'festinating|shuffling', 'freezing', 'stooped|flexed posture'] },

    { id: 'parkinsons-rx', cue: 'Parkinson’s | Treatment',
      q: 'What are the physiotherapy priorities in Parkinson’s disease?',
      a: 'External cueing to bypass defective internal cueing — auditory metronome, visual floor lines, or rhythmic counting. Large amplitude training such as LSVT BIG. Attentional strategies and cognitive movement sequencing for transfers. Strategies to break freezing, such as weight shifting or stepping over a target. Balance and falls prevention, plus regular high-intensity aerobic exercise, which has the best evidence for slowing functional decline. Schedule sessions during the "on" phase of medication.',
      key: ['cueing|external cues', 'auditory|visual|metronome|floor lines', 'large amplitude|LSVT BIG', 'attentional strategy|movement sequencing', 'freezing strategies|weight shift', 'balance|falls', 'aerobic|high intensity exercise', 'on phase|medication timing'] },

    { id: 'ms-types', cue: 'MS',
      q: 'Describe the main clinical courses of multiple sclerosis.',
      a: 'Relapsing remitting, with discrete attacks and partial or full recovery between them, which is the most common at onset. Secondary progressive, where a relapsing course becomes steadily progressive. Primary progressive, steadily worsening from onset without distinct relapses. Clinically isolated syndrome describes a first demyelinating episode that may or may not go on to meet criteria for MS.',
      key: ['relapsing remitting', 'secondary progressive', 'primary progressive', 'relapse|attack', 'clinically isolated syndrome'] },

    { id: 'uhthoff', cue: 'MS | Management',
      q: 'What is Uhthoff’s phenomenon and how does it change your treatment?',
      a: 'A temporary worsening of neurological symptoms with a rise in core body temperature, because raised temperature slows conduction in demyelinated axons. It is transient and not a true relapse. Manage it with cooling strategies, exercising in a cool environment, shorter bouts with frequent rests, cool drinks, and scheduling sessions at cooler times of day.',
      key: ['heat|temperature rise', 'temporary|transient|reversible', 'not a relapse', 'demyelination|conduction', 'cooling|cool environment', 'frequent rests|rest breaks'] },

    { id: 'cerebellar', cue: 'Cerebellum',
      q: 'What signs indicate cerebellar dysfunction?',
      a: 'Ataxia with a wide-based unsteady gait, dysmetria or past-pointing, dysdiadochokinesia, intention tremor that worsens as the target is approached, nystagmus, scanning or dysarthric speech, and hypotonia. Remember the mnemonic DANISH.',
      key: ['ataxia|wide based gait', 'dysmetria|past pointing', 'dysdiadochokinesia', 'intention tremor', 'nystagmus', 'scanning speech|dysarthria', 'hypotonia'] },

    { id: 'gbs', cue: 'Peripheral | GBS',
      q: 'How does Guillain-Barré syndrome present and what are the rehab cautions?',
      a: 'Rapidly progressive, symmetrical, ascending flaccid weakness with areflexia and often distal sensory changes, usually one to three weeks after a respiratory or gastrointestinal infection. The critical concern is ascending respiratory involvement and autonomic instability. In rehab avoid overwork weakness and eccentric fatigue during the recovery phase — use short, frequent, sub-maximal sessions and monitor vital capacity.',
      key: ['ascending|symmetrical', 'flaccid|lower motor neuron', 'areflexia', 'after infection|post infectious', 'respiratory|vital capacity', 'autonomic instability', 'overwork weakness|avoid fatigue|submaximal'] },

    { id: 'bppv', cue: 'Vestibular',
      q: 'How do you identify and treat posterior canal BPPV?',
      a: 'The Dix-Hallpike test provokes a brief latency of a few seconds followed by upbeating torsional nystagmus toward the affected ear, lasting under a minute and fatiguing on repetition. Treat with the Epley canalith repositioning manoeuvre, which is usually effective in one to three treatments.',
      key: ['Dix Hallpike', 'latency|few seconds delay', 'upbeat|torsional nystagmus', 'under a minute|less than a minute', 'fatigues|habituates', 'Epley|canalith repositioning'] },

    { id: 'vestib-central', cue: 'Vestibular',
      q: 'What features suggest a central rather than peripheral vestibular lesion?',
      a: 'Central lesions give pure vertical or direction-changing nystagmus that does not suppress with visual fixation, severe imbalance out of proportion to the vertigo, and other neurological signs. Peripheral lesions give unidirectional horizontal-torsional nystagmus that suppresses with fixation, more intense vertigo, and a positive head impulse test.',
      key: ['vertical|direction changing nystagmus', 'not suppress with fixation|no fixation suppression', 'other neurological signs', 'unidirectional|horizontal torsional', 'suppresses with fixation', 'head impulse'] },

    { id: 'gcs', cue: 'TBI | Assessment',
      q: 'What are the components and range of the Glasgow Coma Scale?',
      a: 'Eye opening out of four, verbal response out of five, and best motor response out of six, giving a total from three to fifteen. Thirteen to fifteen is mild, nine to twelve moderate, and eight or below severe, which is the threshold for considering airway protection.',
      key: ['eye opening|4', 'verbal|5', 'motor|6', '3|15|three to fifteen', 'mild|13', 'moderate|9|12', 'severe|8 or less'] },

    { id: 'ranchos', cue: 'TBI | Recovery',
      q: 'What does Rancho Los Amigos level four look like, and how do you treat there?',
      a: 'Level four is confused and agitated — heightened activity, bizarre and non-purposeful behaviour, very short attention, aggression, and no reliable new learning. Treat with a quiet low-stimulus environment, consistent staff and routine, short flexible sessions, familiar functional tasks, redirection rather than confrontation, and close attention to safety.',
      key: ['confused|agitated', 'non purposeful|bizarre behaviour', 'short attention|no new learning', 'reduce stimulation|quiet environment', 'consistency|routine|same therapist', 'short sessions|flexible', 'redirect|do not confront', 'safety'] },

    { id: 'spasticity', cue: 'Tone | Management',
      q: 'How is spasticity defined, and what is the Modified Ashworth Scale?',
      a: 'Spasticity is a velocity-dependent increase in resistance to passive stretch, arising from hyperexcitability of the stretch reflex — a feature of upper motor neuron syndrome. The Modified Ashworth Scale grades it from 0 for no increase in tone, through 1, 1+, 2, and 3, to 4 where the limb is rigid in flexion or extension.',
      key: ['velocity dependent', 'resistance to passive stretch', 'stretch reflex|hyperexcitable', 'upper motor neuron', 'Modified Ashworth', '0|4|rigid'] },

    { id: 'berg', cue: 'Outcome measures | Balance',
      q: 'What is the Berg Balance Scale and how do you interpret it?',
      a: 'Fourteen functional balance items, each scored from 0 to 4, for a maximum of 56. Scores below 45 are commonly used as an indicator of increased falls risk, and below 20 generally implies wheelchair dependence. It has a ceiling effect in higher functioning ambulators.',
      key: ['14 items|fourteen', '0 to 4|five point', '56|maximum', '45|falls risk', 'ceiling effect'] },

    { id: 'tug', cue: 'Outcome measures | Mobility',
      q: 'How is the Timed Up and Go performed and interpreted?',
      a: 'The patient rises from a standard chair, walks three metres, turns, walks back, and sits down, timed in seconds with their usual walking aid. Under ten seconds is generally normal; thresholds around twelve to thirteen and a half seconds are widely used to flag increased falls risk in community-dwelling older adults.',
      key: ['stand from a chair|rise', 'three metres|3 metres|10 feet', 'turn', 'sit down', 'seconds|timed', '12|13.5|falls risk'] },

    { id: 'six-min', cue: 'Outcome measures | Endurance',
      q: 'What does the six minute walk test measure and what should you record?',
      a: 'Sub-maximal functional exercise capacity. Record the total distance walked in six minutes over a flat measured course, along with pre and post heart rate, blood pressure, oxygen saturation, and rating of perceived exertion or dyspnoea, plus any rests taken. The minimal clinically important difference is commonly cited in the region of 25 to 50 metres depending on population.',
      key: ['submaximal|functional capacity', 'distance|metres', 'six minutes', 'heart rate', 'oxygen saturation|SpO2', 'perceived exertion|Borg|dyspnoea', 'rests', 'minimal clinically important difference|MCID'] },

    { id: 'motor-learning', cue: 'Motor learning',
      q: 'Contrast blocked and random practice, and knowledge of results with knowledge of performance.',
      a: 'Blocked practice repeats one task and improves performance quickly during the session, but random practice, which interleaves tasks, produces better retention and transfer even though it looks worse at the time. Knowledge of results is feedback about the outcome — did the ball land in the target. Knowledge of performance is feedback about the movement itself — your knee collapsed inward. Faded and summary feedback beats constant feedback for long-term learning.',
      key: ['blocked|repetition of one task', 'random|interleaved|variable', 'retention|transfer', 'performance during practice|acquisition', 'knowledge of results|outcome', 'knowledge of performance|movement quality', 'faded|reduced frequency|summary feedback'],
      teach: 'Explain why a patient who looks worse during a randomised practice session may actually be learning more than one doing blocked practice.' }

  ]
});
