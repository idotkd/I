PTV.registerDeck({
  id: 'neuro',
  title: 'Neuro — Screening & Conditions',
  category: 'Neurology',
  cards: [
    { id:'myo-cerv', tags:['myotomes'],
      q:'Run the cervical myotomes from C5 to T1.',
      a:'C5 shoulder abduction. C6 elbow flexion and wrist extension. C7 elbow extension and wrist flexion. C8 thumb extension and finger flexion. T1 finger abduction and adduction.',
      key:['c5 shoulder abduction|shoulder abduction','c6 elbow flexion|elbow flexion wrist extension','c7 elbow extension|elbow extension wrist flexion','c8 thumb extension|finger flexion','t1 finger abduction|finger abduction'] },

    { id:'myo-lumb', tags:['myotomes'],
      q:'Run the lumbosacral myotomes from L2 to S2.',
      a:'L2 hip flexion. L3 knee extension. L4 ankle dorsiflexion. L5 great toe extension. S1 ankle plantarflexion and eversion. S2 knee flexion.',
      key:['l2 hip flexion|hip flexion','l3 knee extension|knee extension','l4 dorsiflexion|ankle dorsiflexion','l5 great toe extension|big toe extension|toe extension','s1 plantarflexion|plantarflexion eversion','s2 knee flexion|knee flexion'] },

    { id:'derm-upper', tags:['dermatomes'],
      q:'Give the classic dermatome landmarks for C5, C6, C7, C8, and T1.',
      a:'C5 lateral arm over the deltoid. C6 the thumb. C7 the middle finger. C8 the little finger. T1 the medial forearm.',
      key:['c5 lateral arm|deltoid|lateral arm','c6 thumb|thumb','c7 middle finger|middle finger','c8 little finger|small finger|pinky','t1 medial forearm|medial forearm|inner forearm'] },

    { id:'derm-trunk', tags:['dermatomes'],
      q:'Which dermatomes mark the nipple line, the xiphoid, and the umbilicus?',
      a:'T4 at the nipple line, T7 at the xiphoid process, T10 at the umbilicus.',
      key:['t4 nipple|nipple','t7 xiphoid|xiphoid','t10 umbilicus|umbilicus|navel|belly button'] },

    { id:'derm-lower', tags:['dermatomes'],
      q:'Give the dermatome landmarks for L4, L5, and S1.',
      a:'L4 the medial malleolus and medial leg. L5 the dorsum of the foot, particularly the web space between the first and second toes. S1 the lateral heel and lateral border of the foot.',
      key:['l4 medial malleolus|medial malleolus|medial leg','l5 dorsum|dorsum of foot|web space','s1 lateral heel|lateral foot|lateral border'] },

    { id:'reflexes', tags:['reflexes'],
      q:'Give the nerve root level for the biceps, brachioradialis, triceps, patellar, and Achilles reflexes.',
      a:'Biceps C5–C6. Brachioradialis C5–C6. Triceps C7. Patellar L3–L4. Achilles S1–S2.',
      key:['biceps c5|c5 c6 biceps','brachioradialis c5|c6 brachioradialis','triceps c7|c7','patellar l3|l4 patellar|l3 l4','achilles s1|s1 s2'] },

    { id:'reflex-grades', tags:['reflexes'],
      q:'Give the deep tendon reflex grading scale, 0 through 4+.',
      a:'0 absent. 1+ diminished or present only with reinforcement. 2+ normal. 3+ brisk or exaggerated but without clonus. 4+ very brisk with sustained clonus.',
      key:['0 absent|absent','1 diminished|diminished|hyporeflexi','2 normal|normal','3 brisk|brisk|exaggerated','4 clonus|clonus|sustained'] },

    { id:'umn-lmn', tags:['screening'],
      q:'Contrast upper motor neuron and lower motor neuron signs.',
      a:'Upper motor neuron — hypertonia and spasticity, hyperreflexia, clonus, a positive Babinski, and little atrophy beyond disuse. Lower motor neuron — flaccidity and hypotonia, hyporeflexia or areflexia, marked atrophy, and fasciculations.',
      key:['upper spasticity|hypertonia|spasticity','hyperreflexia','babinski|clonus','lower flaccid|flaccid|hypotonia','hyporeflexia|areflexia','atrophy','fasciculation'] },

    { id:'ashworth', tags:['tone'],
      q:'Give the Modified Ashworth Scale.',
      a:'0 no increase in tone. 1 slight increase with a catch and release, or minimal resistance at the end of range. 1+ slight increase with a catch followed by minimal resistance through less than half the range. 2 more marked increase through most of the range but the part moves easily. 3 considerable increase, passive movement difficult. 4 the part is rigid in flexion or extension.',
      key:['0 no increase|no increase','1 catch|catch and release|slight','1 plus half|less than half|minimal resistance','2 most of range|marked','3 difficult|considerable','4 rigid|rigid'] },

    { id:'babinski', tags:['reflexes'],
      q:'How do you elicit the Babinski response and what is a positive result?',
      a:'Stroke the lateral sole of the foot from the heel toward the ball, then across the metatarsal heads. Positive is extension of the great toe with fanning of the other toes, and it indicates an upper motor neuron lesion. It is normal in infants under about one year.',
      key:['lateral sole|lateral plantar|sole of foot','heel toward toes|heel to ball|upward','great toe extension|big toe extension|dorsiflexion of toe','fanning|other toes spread','upper motor neuron','infant|normal under one|baby|1 year'] },

    { id:'cn-quick', tags:['cranial nerves'],
      q:'Name cranial nerves 1 through 6 and one function of each.',
      a:'One olfactory — smell. Two optic — vision. Three oculomotor — most eye movement, pupillary constriction, and eyelid elevation. Four trochlear — superior oblique, moving the eye down and in. Five trigeminal — facial sensation and the muscles of mastication. Six abducens — lateral rectus, eye abduction.',
      key:['olfactory smell|smell','optic vision|vision','oculomotor','trochlear superior oblique|superior oblique','trigeminal facial sensation|mastication|facial sensation','abducens lateral rectus|lateral rectus|abduction'] },

    { id:'cn-712', tags:['cranial nerves'],
      q:'Name cranial nerves 7 through 12 and one function of each.',
      a:'Seven facial — facial expression and taste on the front two-thirds of the tongue. Eight vestibulocochlear — hearing and balance. Nine glossopharyngeal — swallowing and the gag reflex. Ten vagus — palate, larynx, and parasympathetic supply to the viscera. Eleven accessory — sternocleidomastoid and upper trapezius. Twelve hypoglossal — tongue movement.',
      key:['facial expression|facial','vestibulocochlear hearing|hearing balance|hearing','glossopharyngeal|gag|swallow','vagus','accessory sternocleidomastoid|trapezius|sternocleidomastoid','hypoglossal tongue|tongue'] },

    { id:'bell-vs-stroke', tags:['cranial nerves'],
      q:'How do you distinguish Bell\'s palsy from a central facial weakness after a stroke?',
      a:'Bell\'s palsy is a lower motor neuron lesion, so the whole half of the face is affected including the forehead — the patient cannot wrinkle the brow or close the eye. In a central lesion the forehead is spared because the upper face has bilateral cortical innervation.',
      key:['bell lower motor neuron|lower motor neuron','whole face|forehead affected|includes forehead|cannot close eye','central forehead spared|forehead spared|spares forehead','bilateral innervation|bilateral cortical'] },

    { id:'mca', tags:['stroke'],
      q:'Describe the presentation of a middle cerebral artery stroke.',
      a:'Contralateral hemiparesis and sensory loss affecting the face and upper limb more than the leg. A left-sided lesion typically gives aphasia; a right-sided lesion gives neglect and other perceptual deficits. Often a homonymous hemianopsia as well.',
      key:['contralateral','hemiparesis|weakness|sensory loss','face and upper limb|face and arm|upper extremity more','aphasia','neglect','hemianopsia|visual field'] },

    { id:'aca', tags:['stroke'],
      q:'How does an anterior cerebral artery stroke differ from an MCA stroke?',
      a:'The ACA supplies the medial cortex, so the contralateral lower limb is affected more than the arm and face — the reverse of the MCA pattern. It can also produce urinary incontinence, apraxia, and behavioural changes from frontal lobe involvement.',
      key:['lower limb|lower extremity|leg more than arm','contralateral','incontinence|urinary','frontal|behavior|apraxia|personality'] },

    { id:'central-cord', tags:['sci'],
      q:'Describe central cord syndrome — mechanism and presentation.',
      a:'Usually a hyperextension injury in an older adult with cervical stenosis. The upper extremities are weaker than the lower extremities because the arm fibres run more centrally in the corticospinal tract. Sacral sensation is often preserved.',
      key:['hyperextension','cervical|stenosis|older adult','upper extremities weaker|upper extremity worse|arms weaker','sacral sparing|sacral preserved|sacral'] },

    { id:'brown-sequard', tags:['sci'],
      q:'Describe Brown-Séquard syndrome.',
      a:'A hemisection of the cord, classically from a stab wound. Ipsilateral loss of motor function, proprioception, and vibration below the level, with contralateral loss of pain and temperature starting a couple of segments below — because the spinothalamic tract crosses shortly after entering.',
      key:['hemisection|half the cord|one side','ipsilateral motor|same side motor|motor proprioception vibration','contralateral pain temperature|opposite pain and temperature','spinothalamic|crosses|decussat'] },

    { id:'anterior-cord', tags:['sci'],
      q:'Describe anterior cord syndrome.',
      a:'Loss of motor function and of pain and temperature below the level, with preservation of proprioception, vibration, and light touch because the dorsal columns are spared. It carries the poorest prognosis for recovery of the incomplete syndromes.',
      key:['motor loss|loss of motor','pain and temperature loss|pain temperature','proprioception preserved|vibration preserved|dorsal column spared','poorest prognosis|poor prognosis|worst prognosis'] },

    { id:'autonomic-dysreflexia', tags:['sci'],
      q:'What is autonomic dysreflexia, at what level does it occur, and what do you do first?',
      a:'A medical emergency in injuries at T6 and above. A noxious stimulus below the level — most often a blocked catheter or bowel distension — triggers a sympathetic surge with severe hypertension, pounding headache, flushing and sweating above the level, and reflex bradycardia. First action is to sit the patient upright to drop blood pressure, then remove the stimulus and get medical help.',
      key:['t6|t6 and above|above t6','noxious stimulus|bladder|catheter|bowel','hypertension|blood pressure rise|high blood pressure','headache','bradycardia','sit up|upright|sitting','remove stimulus|find the cause|check catheter'] },

    { id:'asia', tags:['sci'],
      q:'Give the ASIA Impairment Scale, A through E.',
      a:'A complete — no motor or sensory function in the sacral segments S4–S5. B sensory incomplete — sensation but no motor below the level, including S4–S5. C motor incomplete — more than half the key muscles below the level are graded under 3. D motor incomplete — at least half the key muscles below the level are graded 3 or more. E normal.',
      key:['a complete|complete no sacral|s4 s5','b sensory incomplete|sensory','c less than 3|below 3|under 3','d 3 or more|grade 3 or greater','e normal'] },

    { id:'romberg', tags:['balance'],
      q:'What does a positive Romberg test indicate, and what does it rule out?',
      a:'Feet together with eyes open and then closed. Marked increase in sway or a loss of balance only when the eyes close points to a proprioceptive or dorsal column problem — the patient was relying on vision. Instability with the eyes already open suggests a cerebellar or vestibular cause instead.',
      key:['feet together','eyes closed|close eyes','sway|loss of balance|instability','proprioception|dorsal column|sensory ataxia','cerebellar|vestibular'] },

    { id:'cerebellar', tags:['cerebellum'],
      q:'Name four classic signs of cerebellar dysfunction.',
      a:'Dysmetria — over or undershooting a target. Dysdiadochokinesia — impaired rapid alternating movement. Intention tremor that worsens as the limb nears the target. Ataxic wide-based gait, plus hypotonia and nystagmus.',
      key:['dysmetria|over shoot|overshoot|undershoot','dysdiadochokinesia|rapid alternating','intention tremor|tremor','ataxi|wide based|wide base gait','hypotonia|nystagmus'] },

    { id:'parkinson-signs', tags:['parkinson'],
      q:'Name the cardinal motor features of Parkinson\'s disease.',
      a:'Resting tremor, often pill-rolling. Cogwheel or lead-pipe rigidity. Bradykinesia. Postural instability, which appears later. Gait becomes shuffling and festinating with reduced arm swing and freezing episodes.',
      key:['resting tremor|pill rolling|tremor','rigidity|cogwheel|lead pipe','bradykinesia|slow movement','postural instability|balance','shuffling|festinating|freezing|reduced arm swing'] },

    { id:'bppv', tags:['vestibular'],
      q:'Which test diagnoses posterior canal BPPV, and which manoeuvre treats it?',
      a:'The Dix-Hallpike test diagnoses it — a positive shows upbeating torsional nystagmus with a latency of a few seconds that fatigues. The Epley manoeuvre, canalith repositioning, treats it.',
      key:['dix hallpike|dix-hallpike|hallpike','nystagmus|torsional|upbeat','latency|fatigue|transient','epley|canalith repositioning'] },

    { id:'gbs-vs-ms', tags:['conditions'],
      q:'Contrast the pattern of Guillain-Barré syndrome with multiple sclerosis.',
      a:'Guillain-Barré is an acute, ascending, symmetrical, lower motor neuron demyelination of peripheral nerves — flaccid weakness that peaks in weeks and usually recovers. Multiple sclerosis is central demyelination, upper motor neuron, scattered in space and time with relapses and remissions, and often includes optic neuritis and heat sensitivity.',
      key:['ascending|symmetric|peripheral','lower motor neuron|flaccid|areflexia','acute|weeks|recovers|monophasic','multiple sclerosis central|central|upper motor neuron','relapsing|remitting|scattered|episodes','heat|uhthoff|optic neuritis'] }
  ]
});
