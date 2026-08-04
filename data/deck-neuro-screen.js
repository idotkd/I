registerDeck({
  id: 'neuro-screen',
  name: 'Neuro Screen — Myotomes, Dermatomes, Reflexes',
  short: 'Neuro Screen',
  cards: [

    { id: 'myo-upper', cue: 'Myotomes | Upper limb',
      q: 'Run through the upper limb myotomes from C1 to T1.',
      a: 'C1 and C2 neck flexion. C3 neck side flexion. C4 shoulder elevation. C5 shoulder abduction. C6 elbow flexion and wrist extension. C7 elbow extension and wrist flexion. C8 thumb extension and finger flexion. T1 finger abduction and adduction.',
      key: ['neck flexion', 'side flexion|lateral flexion', 'shoulder elevation|shrug', 'shoulder abduction', 'elbow flexion', 'wrist extension', 'elbow extension', 'wrist flexion', 'thumb extension|finger flexion', 'finger abduction|intrinsics'],
      teach: 'Teach the upper limb myotomes from C1 down to T1 the way you would to a first-year student.' },

    { id: 'myo-lower', cue: 'Myotomes | Lower limb',
      q: 'Run through the lower limb myotomes from L1 to S2.',
      a: 'L1 and L2 hip flexion. L3 knee extension. L4 ankle dorsiflexion. L5 great toe extension. S1 ankle plantarflexion, eversion, and hip extension. S2 knee flexion.',
      key: ['hip flexion', 'knee extension', 'dorsiflexion', 'great toe extension|big toe extension|hallux', 'plantarflexion', 'eversion|hip extension', 'knee flexion'],
      teach: 'Talk me through the lower limb myotomes and what a weak one at each level would look like functionally.' },

    { id: 'derm-upper', cue: 'Dermatomes | Upper limb',
      q: 'Give the landmark dermatomes for C5 through T1.',
      a: 'C5 the lateral arm over the deltoid. C6 the thumb and lateral forearm. C7 the middle finger. C8 the little finger and medial forearm. T1 the medial arm above the elbow.',
      key: ['lateral arm|deltoid', 'thumb', 'middle finger', 'little finger|small finger', 'medial forearm', 'medial arm'] },

    { id: 'derm-trunk', cue: 'Dermatomes | Trunk',
      q: 'Name the three trunk dermatome landmarks you should always have to hand.',
      a: 'T4 at the nipple line. T6 at the xiphoid process. T10 at the umbilicus. Some also use L1 at the inguinal crease.',
      key: ['T4|nipple', 'T6|xiphoid', 'T10|umbilicus', 'L1|inguinal|groin'] },

    { id: 'derm-lower', cue: 'Dermatomes | Lower limb',
      q: 'Give the landmark dermatomes for L2 through S2.',
      a: 'L2 the anterior thigh. L3 the medial knee. L4 the medial malleolus and medial leg. L5 the dorsum of the foot and the first web space. S1 the lateral foot and heel. S2 the posterior thigh.',
      key: ['anterior thigh', 'medial knee', 'medial malleolus|medial leg', 'dorsum of the foot|first web space', 'lateral foot|heel', 'posterior thigh'] },

    { id: 'reflexes', cue: 'Reflexes | Levels',
      q: 'Name the deep tendon reflexes and their nerve root levels.',
      a: 'Biceps C5 with some C6. Brachioradialis C6. Triceps C7. Patellar L3 and L4. Achilles S1. The medial hamstring reflex covers L5 and S1.',
      key: ['biceps|C5', 'brachioradialis|C6', 'triceps|C7', 'patellar|L3|L4', 'Achilles|S1', 'hamstring|L5'] },

    { id: 'reflex-grades', cue: 'Reflexes | Grading',
      q: 'How do you grade a deep tendon reflex?',
      a: 'Zero is absent. 1+ is diminished or present only with reinforcement. 2+ is normal. 3+ is brisk, which may or may not be pathological. 4+ is very brisk with clonus and is always pathological.',
      key: ['0|absent', '1|diminished|reinforcement', '2|normal', '3|brisk', '4|clonus|pathological'] },

    { id: 'umn-lmn', cue: 'Neuro | Lesion level',
      q: 'Contrast upper and lower motor neuron signs.',
      a: 'Upper motor neuron lesions give hypertonia and spasticity, hyperreflexia, clonus, a positive Babinski, weakness in a pattern rather than a single muscle, and little atrophy beyond disuse. Lower motor neuron lesions give flaccidity and hypotonia, hyporeflexia or areflexia, marked atrophy, and fasciculations.',
      key: ['hypertonia|spasticity', 'hyperreflexia', 'clonus', 'Babinski|plantar response', 'flaccid|hypotonia', 'hyporeflexia|areflexia', 'atrophy|wasting', 'fasciculation'],
      teach: 'Explain the difference between upper and lower motor neuron signs, and how you would tell them apart on examination.' },

    { id: 'babinski', cue: 'Neuro | Pathological reflex',
      q: 'How do you elicit and interpret the Babinski sign?',
      a: 'Stroke the lateral sole from the heel toward the ball of the foot and across the metatarsal heads with a blunt point. Extension of the great toe with fanning of the other toes is a positive Babinski, indicating an upper motor neuron lesion of the corticospinal tract. Flexion is the normal adult response.',
      key: ['lateral sole|plantar surface', 'heel toward the ball|upward stroke', 'great toe extension|dorsiflexion of the hallux', 'fanning', 'upper motor neuron|corticospinal', 'flexion is normal'],
      note: 'Extensor response is normal in infants until roughly 12 to 24 months, before myelination of the corticospinal tract completes.' },

    { id: 'hoffmann', cue: 'Neuro | Pathological reflex',
      q: 'What is Hoffmann’s sign and what does it suggest?',
      a: 'Flick the nail of the middle finger into flexion. Reflex flexion and adduction of the thumb and index finger is positive, suggesting an upper motor neuron lesion above C5 to C6, often cervical myelopathy.',
      key: ['middle finger|flick the nail', 'thumb flexion|index flexion|adduction', 'upper motor neuron', 'cervical myelopathy'] },

    { id: 'myelopathy', cue: 'Red flags | Cervical',
      q: 'What findings would make you suspect cervical myelopathy?',
      a: 'Gait disturbance and loss of balance, clumsy hands with difficulty buttoning or writing, bilateral or diffuse numbness, hyperreflexia below the lesion, positive Hoffmann or Babinski, clonus, and in later stages bowel or bladder change. It warrants urgent medical referral.',
      key: ['gait|balance', 'clumsy hands|fine motor|buttons', 'bilateral|diffuse symptoms', 'hyperreflexia', 'Hoffmann|Babinski|clonus', 'bladder|bowel', 'urgent referral|refer'] },

    { id: 'cauda', cue: 'Red flags | Lumbar',
      q: 'What are the cauda equina red flags, and what do you do?',
      a: 'Saddle anaesthesia, bladder retention or incontinence, faecal incontinence or loss of anal tone, bilateral leg pain or weakness, and progressive neurological deficit. It is a surgical emergency — stop the assessment and arrange immediate emergency referral, not a routine one.',
      key: ['saddle anaesthesia|saddle numbness|perineal', 'bladder|urinary retention|incontinence', 'bowel|faecal|anal tone', 'bilateral|both legs', 'progressive|worsening', 'emergency|immediate referral|surgical emergency'],
      teach: 'A patient reports new numbness in the saddle region and difficulty starting urination. Talk through your reasoning and your exact next steps.' },

    { id: 'radial-palsy', cue: 'Peripheral nerve | Radial',
      q: 'What is the presentation of a radial nerve palsy?',
      a: 'Wrist drop, from loss of the wrist and finger extensors, with sensory loss over the dorsal first web space. Triceps is spared if the lesion is at the spiral groove. Classically caused by humeral shaft fracture or prolonged compression, so-called Saturday night palsy.',
      key: ['wrist drop', 'extensors|wrist and finger extension', 'dorsal first web space|dorsum of the hand', 'spiral groove|humeral shaft', 'triceps spared'] },

    { id: 'ulnar-palsy', cue: 'Peripheral nerve | Ulnar',
      q: 'What is the presentation of an ulnar nerve palsy?',
      a: 'Clawing of the ring and little fingers, wasting of the interossei and hypothenar eminence, weak finger abduction and adduction, a positive Froment’s sign, and sensory loss over the little finger and the ulnar half of the ring finger. Most often compressed at the cubital tunnel.',
      key: ['claw hand|clawing', 'ring and little finger|fourth and fifth', 'interossei|hypothenar|intrinsics', 'finger abduction|adduction', 'Froment', 'cubital tunnel|elbow'] },

    { id: 'median-palsy', cue: 'Peripheral nerve | Median',
      q: 'What is the presentation of a median nerve lesion at the wrist?',
      a: 'Thenar wasting with weak thumb abduction and opposition — the ape hand deformity — plus sensory loss over the palmar thumb, index, middle, and lateral half of the ring finger. This is the end stage of untreated carpal tunnel syndrome.',
      key: ['thenar|wasting', 'thumb abduction|opposition', 'ape hand', 'thumb|index|middle', 'lateral ring finger', 'carpal tunnel'] },

    { id: 'long-thoracic', cue: 'Peripheral nerve | Long thoracic',
      q: 'What does a long thoracic nerve injury cause?',
      a: 'Paralysis of serratus anterior, producing medial scapular winging that is worse on a wall push-up or forward flexion, along with limited overhead elevation because the scapula cannot upwardly rotate and protract.',
      key: ['serratus anterior', 'medial winging|scapular winging', 'wall push up|forward flexion', 'overhead|elevation limited', 'upward rotation'],
      note: 'Medial winging points to serratus and the long thoracic nerve. Lateral winging points to trapezius and the spinal accessory nerve.' },

    { id: 'axillary', cue: 'Peripheral nerve | Axillary',
      q: 'What does an axillary nerve injury cause, and when should you suspect it?',
      a: 'Deltoid and teres minor weakness with loss of shoulder abduction, plus sensory loss over the regimental badge area of the lateral shoulder. Suspect it after anterior shoulder dislocation or a surgical neck of humerus fracture.',
      key: ['deltoid|teres minor', 'abduction weakness', 'regimental badge|lateral shoulder', 'dislocation', 'surgical neck|humerus fracture'] },

    { id: 'fibular', cue: 'Peripheral nerve | Common fibular',
      q: 'What does a common fibular nerve palsy cause?',
      a: 'Foot drop from loss of dorsiflexion and eversion, producing a steppage or high-stepping gait, with sensory loss over the lateral leg and dorsum of the foot. It is vulnerable where it wraps around the fibular neck.',
      key: ['foot drop', 'dorsiflexion|eversion', 'steppage gait|high stepping', 'lateral leg|dorsum of the foot', 'fibular neck|fibular head'] },

    { id: 'femoral-nerve', cue: 'Peripheral nerve | Femoral',
      q: 'What does a femoral nerve lesion cause?',
      a: 'Quadriceps weakness with difficulty extending the knee and buckling in stance, a reduced or absent patellar reflex, and sensory loss over the anterior thigh and, via the saphenous branch, the medial leg.',
      key: ['quadriceps', 'knee extension|buckling|giving way', 'patellar reflex reduced|absent knee jerk', 'anterior thigh', 'saphenous|medial leg'] },

    { id: 'erb-klumpke', cue: 'Brachial plexus',
      q: 'Contrast Erb’s palsy with Klumpke’s palsy.',
      a: 'Erb’s palsy affects the upper trunk at C5 and C6, giving the waiter’s tip position — adducted, internally rotated, extended elbow, pronated forearm — from loss of the deltoid, rotator cuff, biceps, and brachioradialis. Klumpke’s palsy affects the lower trunk at C8 and T1, giving a claw hand from intrinsic paralysis and sometimes Horner’s syndrome.',
      key: ['C5|C6|upper trunk', 'waiters tip', 'adduction|internal rotation|pronation', 'C8|T1|lower trunk', 'claw hand|intrinsics', 'Horner'] },

    { id: 'cranial-nerves', cue: 'Cranial nerves',
      q: 'List the twelve cranial nerves in order.',
      a: 'Olfactory, optic, oculomotor, trochlear, trigeminal, abducens, facial, vestibulocochlear, glossopharyngeal, vagus, accessory, hypoglossal.',
      key: ['olfactory', 'optic', 'oculomotor', 'trochlear', 'trigeminal', 'abducens', 'facial', 'vestibulocochlear', 'glossopharyngeal', 'vagus', 'accessory', 'hypoglossal'],
      teach: 'Name all twelve cranial nerves in order and say what each one does.' },

    { id: 'cn-testing', cue: 'Cranial nerves | Testing',
      q: 'How would you quickly screen cranial nerves 3, 4, and 6 together, and 7 and 8?',
      a: 'Three, four, and six control eye movement, so an H-pattern smooth pursuit plus pupillary response screens them together. Seven is facial expression — raise the eyebrows, screw the eyes shut, smile, puff the cheeks. Eight is hearing and balance — finger rub or whisper test, plus vestibular screening.',
      key: ['eye movement|extraocular', 'H pattern|smooth pursuit', 'pupil|pupillary', 'facial expression|eyebrows|smile|puff cheeks', 'hearing', 'balance|vestibular'] },

    { id: 'bell-vs-stroke', cue: 'Cranial nerves | Facial',
      q: 'How do you distinguish Bell’s palsy from a stroke causing facial weakness?',
      a: 'Bell’s palsy is a lower motor neuron lesion of the facial nerve, so the whole side of the face is affected including the forehead — the patient cannot raise that eyebrow or close the eye. A stroke is an upper motor neuron lesion and spares the forehead because of bilateral cortical innervation to the upper face.',
      key: ['lower motor neuron|LMN', 'whole side|forehead involved', 'cannot raise eyebrow|cannot close the eye', 'upper motor neuron|UMN|stroke', 'forehead spared', 'bilateral innervation'] }

  ]
});
