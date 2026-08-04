/* Neurological screening: myotomes, dermatomes, reflexes, UMN vs LMN. */
PTContent.addDeck({
  id: 'neuro-screen',
  name: 'Neuro Screen',
  blurb: 'Myotomes, dermatomes, deep tendon reflexes, upper vs lower motor neuron.',
  cards: [

    {
      prompt: 'Which myotome do you test with shoulder abduction, and which with elbow flexion?',
      answer: 'Shoulder abduction tests C5. Elbow flexion tests C5 and C6, but is used primarily for C6 along with wrist extension.',
      keywords: ['!c5', '!c6', 'shoulder abduction', 'elbow flexion', 'wrist extension'],
      hint: 'Count down the arm from the shoulder.'
    },
    {
      prompt: 'Run the cervical myotomes from C5 down to T1.',
      answer: 'C5 shoulder abduction. C6 elbow flexion and wrist extension. C7 elbow extension and wrist flexion. C8 thumb extension and finger flexion. T1 finger abduction and adduction.',
      keywords: [
        '!c5', 'shoulder abduction',
        '!c6', 'elbow flexion|wrist extension',
        '!c7', 'elbow extension|wrist flexion',
        '!c8', 'thumb extension|finger flexion',
        '!t1', 'finger abduction|finger adduction|intrinsics'
      ],
      teachback: true
    },
    {
      prompt: 'Run the lumbosacral myotomes from L2 to S1.',
      answer: 'L2 hip flexion. L3 knee extension. L4 ankle dorsiflexion. L5 great toe extension. S1 ankle plantarflexion and eversion.',
      keywords: [
        '!l2', 'hip flexion',
        '!l3', 'knee extension',
        '!l4', 'dorsiflexion',
        '!l5', 'great toe extension|big toe|extensor hallucis|toe extension',
        '!s1', 'plantarflexion|eversion'
      ],
      teachback: true,
      hint: 'Start at the hip and walk down to the foot.'
    },
    {
      prompt: 'Which nerve root does the patellar tendon reflex test, and which one the Achilles?',
      answer: 'Patellar reflex is L4 — sometimes given as L3 and L4. Achilles reflex is S1.',
      keywords: ['!l4', '!s1', 'patellar|knee jerk|quadriceps', 'achilles|ankle jerk'],
      choices: ['Patellar L2, Achilles L5', 'Patellar L4, Achilles S1', 'Patellar L5, Achilles S2', 'Patellar L3, Achilles L5'],
      answerIndex: 1
    },
    {
      prompt: 'Name the three upper limb deep tendon reflexes and their nerve roots.',
      answer: 'Biceps C5 to C6. Brachioradialis C6. Triceps C7.',
      keywords: ['!biceps', '!c5|c6', '!brachioradialis', '!triceps', '!c7'],
      teachback: true
    },
    {
      prompt: 'How is a deep tendon reflex graded?',
      answer: '0 absent. 1+ hypoactive or diminished. 2+ normal. 3+ brisk or hyperactive without clonus. 4+ hyperactive with clonus.',
      keywords: ['!0|zero', 'absent', '!1|one', 'diminished|hypoactive', '!2|two', 'normal', '!3|three', 'brisk|hyperactive', '!4|four', 'clonus'],
      teachback: true
    },
    {
      prompt: 'Where do you test the C6, C7, and C8 dermatomes on the hand?',
      answer: 'C6 is the thumb and index finger. C7 is the middle finger. C8 is the ring and little finger, along the ulnar border.',
      keywords: ['!c6', 'thumb|index', '!c7', 'middle finger|long finger', '!c8', 'little finger|small finger|pinky|ring|ulnar'],
      hint: 'Six, seven, eight go thumb, middle, pinky.'
    },
    {
      prompt: 'Give the dermatome landmarks for T4 and T10.',
      answer: 'T4 is the nipple line. T10 is the umbilicus.',
      keywords: ['!t4', '!nipple', '!t10', '!umbilicus|belly button|navel'],
      note: 'A useful pair for locating a thoracic sensory level quickly.'
    },
    {
      prompt: 'Where do you test the L4, L5, and S1 dermatomes on the lower leg and foot?',
      answer: 'L4 is the medial malleolus and medial leg. L5 is the dorsum of the foot, particularly the first web space. S1 is the lateral border of the foot and the heel.',
      keywords: ['!l4', 'medial malleolus|medial', '!l5', 'dorsum|first web space|web space|top of foot', '!s1', 'lateral|heel'],
      teachback: true
    },
    {
      prompt: 'Contrast upper motor neuron and lower motor neuron lesions across tone, reflexes, and muscle bulk.',
      answer: 'Upper motor neuron: hypertonia and spasticity, hyperreflexia, clonus, a positive Babinski, and no true atrophy beyond disuse. Lower motor neuron: flaccidity and hypotonia, hyporeflexia or areflexia, fasciculations, and marked atrophy.',
      keywords: [
        '!hypertonia|spasticity|increased tone|spastic',
        '!hyperreflexia|increased reflexes|brisk',
        'clonus', 'babinski',
        '!flaccid|hypotonia|decreased tone',
        '!hyporeflexia|areflexia|absent reflexes|decreased reflexes',
        '!atrophy', 'fasciculation'
      ],
      pairs: [
        ['upper', 'hypertonia|spasticity|spastic'],
        ['lower', 'flaccid|flaccidity|hypotonia']
      ],
      teachback: true,
      hint: 'Tone, reflexes, bulk, and one special sign each.'
    },
    {
      prompt: 'What is a positive Babinski sign and what does it mean?',
      answer: 'Stroking the lateral plantar surface produces extension of the great toe with fanning of the other toes. In anyone over about two years old it indicates an upper motor neuron lesion of the corticospinal tract.',
      keywords: ['!extension|dorsiflexion|up going|upgoing', '!great toe|big toe|hallux', 'fanning|splaying', '!upper motor neuron|umn|corticospinal', 'lateral plantar|sole|plantar surface'],
      teachback: true
    },
    {
      prompt: 'A patient has weak wrist extension, a diminished brachioradialis reflex, and numbness in the thumb. Which nerve root?',
      answer: 'C6.',
      keywords: ['!c6'],
      choices: ['C5', 'C6', 'C7', 'C8'],
      answerIndex: 1,
      note: 'All three findings — myotome, reflex, dermatome — converge on the same level. That convergence is what makes it a radiculopathy rather than a peripheral nerve lesion.'
    },
    {
      prompt: 'A patient has foot drop and numbness over the dorsum of the foot, but a normal Achilles reflex. Which root, and which peripheral nerve would mimic it?',
      answer: 'L5. A common fibular — peroneal — nerve palsy mimics it. The distinguishing feature is that an L5 radiculopathy also weakens hip abduction, while a fibular nerve lesion spares it.',
      keywords: ['!l5', '!common fibular|peroneal|common peroneal|fibular nerve', 'foot drop|dorsiflexion', 'hip abduction|gluteus medius'],
      teachback: true
    },
    {
      prompt: 'What are the red flag findings of cauda equina syndrome?',
      answer: 'Saddle anaesthesia, bowel or bladder dysfunction — classically urinary retention with overflow incontinence — bilateral lower limb neurological signs, and sexual dysfunction. It is a surgical emergency and needs immediate referral.',
      keywords: [
        '!saddle anesthesia|saddle anaesthesia|saddle',
        '!bowel|bladder|urinary retention|incontinence',
        '!bilateral', 'lower extremity|legs|neurological',
        '!emergency|immediate referral|surgical|refer'
      ],
      teachback: true,
      hint: 'Four findings, and one urgent action.'
    },
    {
      prompt: 'Which cranial nerve is being tested if you ask a patient to shrug their shoulders against resistance?',
      answer: 'Cranial nerve XI, the spinal accessory nerve, which innervates the upper trapezius and sternocleidomastoid.',
      keywords: ['!11|eleven|xi', '!spinal accessory|accessory', 'trapezius|sternocleidomastoid|scm'],
      choices: ['CN VII, facial', 'CN IX, glossopharyngeal', 'CN XI, spinal accessory', 'CN XII, hypoglossal'],
      answerIndex: 2
    }
  ]
});
