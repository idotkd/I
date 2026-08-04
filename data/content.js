/* ============================================================
   PT STUDY CONTENT
   ------------------------------------------------------------
   HOW TO ADD YOUR OWN WORKBOOK MATERIAL
   ------------------------------------------------------------
   Every question is one object in ITEMS below. Copy this shape:

   {
     id:      'unique-string',        // must be unique across the file
     deck:    'kinesiology',          // must match a deck id in DECKS
     prompt:  'Question read aloud to you.',
     answer:  'The full model answer, read aloud after you respond.',
     points:  [                       // the graded key points
       ['elbow flexion', 'flex the elbow'],   // <- synonyms for ONE point
       ['supination', 'supinate'],            // <- another point
     ],
     hint:    'Optional nudge.',      // optional
     tags:    ['upper extremity'],    // optional
   }

   SCORING: each inner array in `points` is one concept you must say.
   List every phrasing you might reasonably speak — speech-to-text is
   imperfect, and more synonyms means fewer false misses. Scoring is
   generous by design; you always get the final say with the
   Got it / Partial / Missed buttons.

   NOTE ON THIS SEED CONTENT: these are standard entry-level PT
   foundations, not your course material. Verify anything that looks
   off against your own workbook and instructors — norms and
   grading scales vary between texts (AAOS vs. Kendall, etc.).
   ============================================================ */

window.PT_CONTENT = {

  DECKS: [
    { id: 'anatomy',    name: 'Musculoskeletal Anatomy', blurb: 'Actions, innervation, attachments' },
    { id: 'kinesiology',name: 'Kinesiology & Biomechanics', blurb: 'Planes, axes, arthrokinematics' },
    { id: 'goniometry', name: 'Goniometry & ROM Norms', blurb: 'Normal ranges, end feels' },
    { id: 'mmt',        name: 'Manual Muscle Testing', blurb: 'Grades and positioning' },
    { id: 'neuro',      name: 'Neuro Screening', blurb: 'Dermatomes, myotomes, reflexes' },
    { id: 'tests',      name: 'Special Tests', blurb: 'What each test implicates' },
    { id: 'gait',       name: 'Gait & Posture', blurb: 'Phases, deviations' },
    { id: 'cardiopulm', name: 'Cardiopulmonary & Vitals', blurb: 'Normal values, exercise response' },
    { id: 'exercise',   name: 'Therapeutic Exercise', blurb: 'Principles, healing, dosage' },
    { id: 'clinical',   name: 'Clinical Practice', blurb: 'Documentation, safety, reasoning' },
  ],

  ITEMS: [

    /* ---------------- ANATOMY ---------------- */
    {
      id: 'an-001', deck: 'anatomy',
      prompt: 'What are the actions of the biceps brachii?',
      answer: 'Elbow flexion, forearm supination, and weak shoulder flexion. It is strongest as a supinator when the elbow is flexed to about 90 degrees.',
      points: [
        ['elbow flexion', 'flexes the elbow', 'flex the elbow'],
        ['supination', 'supinate', 'supinates the forearm'],
        ['shoulder flexion', 'flexes the shoulder'],
      ],
      hint: 'It crosses three joints. Account for all of them.',
      tags: ['upper extremity'],
    },
    {
      id: 'an-002', deck: 'anatomy',
      prompt: 'Name the four rotator cuff muscles and the primary action of each.',
      answer: 'Supraspinatus abducts and initiates abduction. Infraspinatus externally rotates. Teres minor externally rotates. Subscapularis internally rotates. Together they compress and depress the humeral head to stabilize it in the glenoid.',
      points: [
        ['supraspinatus'], ['abduction', 'abducts', 'abduct'],
        ['infraspinatus'], ['teres minor'],
        ['external rotation', 'externally rotates', 'lateral rotation'],
        ['subscapularis'],
        ['internal rotation', 'internally rotates', 'medial rotation'],
      ],
      hint: 'SITS.',
      tags: ['upper extremity', 'shoulder'],
    },
    {
      id: 'an-003', deck: 'anatomy',
      prompt: 'Which nerve innervates the deltoid, and what nerve root levels?',
      answer: 'The axillary nerve, from roots C5 and C6.',
      points: [['axillary'], ['c5'], ['c6']],
      tags: ['upper extremity', 'innervation'],
    },
    {
      id: 'an-004', deck: 'anatomy',
      prompt: 'Which nerve innervates the serratus anterior, and what happens when it is injured?',
      answer: 'The long thoracic nerve, roots C5 through C7. Injury causes scapular winging, because the serratus anterior can no longer hold the medial border of the scapula against the rib cage or upwardly rotate it.',
      points: [
        ['long thoracic'],
        ['c5', 'c six', 'c7'],
        ['winging', 'winged scapula', 'scapular winging'],
      ],
      tags: ['upper extremity', 'innervation'],
    },
    {
      id: 'an-005', deck: 'anatomy',
      prompt: 'What are the four muscles of the quadriceps, and which one crosses two joints?',
      answer: 'Rectus femoris, vastus lateralis, vastus medialis, and vastus intermedius. Rectus femoris is the two-joint muscle, crossing the hip and the knee, so it both flexes the hip and extends the knee.',
      points: [
        ['rectus femoris'], ['vastus lateralis'], ['vastus medialis'], ['vastus intermedius'],
        ['two joint', 'crosses the hip', 'hip and knee', 'biarticular'],
      ],
      tags: ['lower extremity'],
    },
    {
      id: 'an-006', deck: 'anatomy',
      prompt: 'Name the hamstring muscles and their innervation.',
      answer: 'Biceps femoris, semitendinosus, and semimembranosus. All are innervated by the sciatic nerve, roots L5 through S2. The long head of biceps femoris and the medial hamstrings take the tibial division; the short head of biceps femoris takes the common fibular division.',
      points: [
        ['biceps femoris'], ['semitendinosus'], ['semimembranosus'],
        ['sciatic'], ['tibial', 'l5', 's1', 's2'],
      ],
      tags: ['lower extremity', 'innervation'],
    },
    {
      id: 'an-007', deck: 'anatomy',
      prompt: 'What is the origin, insertion, and action of the gluteus medius?',
      answer: 'It originates on the external surface of the ilium between the anterior and posterior gluteal lines, and inserts on the greater trochanter of the femur. It abducts the hip, the anterior fibers internally rotate, the posterior fibers externally rotate, and critically it stabilizes the pelvis in single limb stance. It is innervated by the superior gluteal nerve, L4 to S1.',
      points: [
        ['ilium'], ['greater trochanter'],
        ['abduction', 'abducts', 'abduct'],
        ['pelvis', 'single leg stance', 'single limb stance', 'stabilizes'],
        ['superior gluteal'],
      ],
      hint: 'Think about what fails in a Trendelenburg sign.',
      tags: ['lower extremity'],
    },
    {
      id: 'an-008', deck: 'anatomy',
      prompt: 'What is the difference between the gastrocnemius and the soleus in terms of joints crossed and testing?',
      answer: 'Gastrocnemius crosses both the knee and the ankle, so it plantarflexes the ankle and assists knee flexion. Soleus crosses only the ankle. To bias the soleus, test plantarflexion with the knee flexed, which puts the gastrocnemius on slack. Both are innervated by the tibial nerve, S1 to S2.',
      points: [
        ['knee and ankle', 'two joints', 'crosses the knee'],
        ['plantarflexion', 'plantar flexion', 'plantarflexes'],
        ['knee flexed', 'bent knee', 'knee bent'],
        ['tibial'],
      ],
      tags: ['lower extremity'],
    },
    {
      id: 'an-009', deck: 'anatomy',
      prompt: 'Which nerve innervates the tibialis anterior, and what is the presentation of injury?',
      answer: 'The deep fibular, or deep peroneal, nerve, roots L4 to L5. Injury produces foot drop, so the patient cannot dorsiflex, and you see a steppage or high-stepping gait, or a foot slap at loading response.',
      points: [
        ['deep fibular', 'deep peroneal'],
        ['l4', 'l5'],
        ['foot drop', 'drop foot'],
        ['steppage', 'high steppage', 'foot slap'],
      ],
      tags: ['lower extremity', 'innervation'],
    },
    {
      id: 'an-010', deck: 'anatomy',
      prompt: 'What are the actions of the latissimus dorsi, and what is its innervation?',
      answer: 'Shoulder extension, adduction, and internal rotation. It is innervated by the thoracodorsal nerve, roots C6 to C8. Because it attaches to the pelvis and spine, it also assists in trunk motion and is important for crutch walking and transfers.',
      points: [
        ['extension', 'extends'], ['adduction', 'adducts'],
        ['internal rotation', 'internally rotates', 'medial rotation'],
        ['thoracodorsal'],
      ],
      tags: ['upper extremity', 'innervation'],
    },

    /* ---------------- KINESIOLOGY ---------------- */
    {
      id: 'kin-001', deck: 'kinesiology',
      prompt: 'Name the three cardinal planes and the axis of motion for each.',
      answer: 'Sagittal plane, motion occurs about a frontal or coronal axis, and includes flexion and extension. Frontal or coronal plane, motion occurs about a sagittal axis, and includes abduction and adduction. Transverse plane, motion occurs about a vertical or longitudinal axis, and includes rotation.',
      points: [
        ['sagittal'], ['frontal', 'coronal'], ['transverse', 'horizontal'],
        ['flexion', 'extension'], ['abduction', 'adduction'], ['rotation'],
      ],
      hint: 'The axis is always perpendicular to the plane.',
    },
    {
      id: 'kin-002', deck: 'kinesiology',
      prompt: 'State the convex-concave rule and give an example.',
      answer: 'If a convex surface moves on a fixed concave surface, the roll and the glide occur in opposite directions. If a concave surface moves on a fixed convex surface, the roll and glide occur in the same direction. For example, shoulder abduction moves the convex humeral head on the concave glenoid, so the head rolls superiorly and glides inferiorly. Knee extension in sitting moves the concave tibia on the convex femur, so it rolls and glides anteriorly.',
      points: [
        ['convex'], ['concave'],
        ['opposite'], ['same direction', 'same'],
        ['glide', 'glides'],
      ],
      hint: 'Ask which surface is moving, not which is bigger.',
    },
    {
      id: 'kin-003', deck: 'kinesiology',
      prompt: 'What is scapulohumeral rhythm, and what is the ratio?',
      answer: 'It is the coordinated movement of the glenohumeral joint and the scapulothoracic joint during shoulder elevation, in an approximate two to one ratio. Of 180 degrees of elevation, about 120 degrees comes from the glenohumeral joint and about 60 degrees from scapular upward rotation. The first 30 degrees or so is the setting phase, where the scapula contributes relatively little.',
      points: [
        ['two to one', '2 to 1', '2:1'],
        ['180'], ['120'], ['60'],
        ['upward rotation', 'scapular rotation'],
      ],
    },
    {
      id: 'kin-004', deck: 'kinesiology',
      prompt: 'Define open kinetic chain and closed kinetic chain, and give an exercise example of each.',
      answer: 'In an open chain, the distal segment is free to move, for example a seated knee extension or a bicep curl. In a closed chain, the distal segment is fixed against a surface, for example a squat, a leg press, or a push up. Closed chain tends to produce more joint compression and co-contraction, and is often considered more functional and safer for the healing ACL.',
      points: [
        ['distal segment is free', 'distal is free', 'free to move'],
        ['fixed', 'weight bearing', 'in contact'],
        ['knee extension', 'leg extension', 'bicep curl'],
        ['squat', 'leg press', 'push up'],
      ],
    },
    {
      id: 'kin-005', deck: 'kinesiology',
      prompt: 'What is the difference between concentric, eccentric, and isometric contractions?',
      answer: 'Concentric means the muscle shortens while producing force, and it is the accelerating or lifting phase. Eccentric means the muscle lengthens under load while producing force, controlling or decelerating the motion, and it produces the most force of the three. Isometric means the muscle produces force with no appreciable change in length and no joint motion.',
      points: [
        ['shortens', 'shortening'], ['lengthens', 'lengthening'],
        ['no change in length', 'no motion', 'same length', 'no joint movement'],
        ['most force', 'greatest force', 'strongest'],
      ],
    },
    {
      id: 'kin-006', deck: 'kinesiology',
      prompt: 'Define the close-packed position of a joint and give the close-packed position of the knee.',
      answer: 'The close-packed position is where the joint surfaces are maximally congruent, the ligaments and capsule are taut, and the joint has the greatest stability and least joint play. For the knee it is full extension with external rotation of the tibia.',
      points: [
        ['congruent', 'maximum contact', 'maximal contact'],
        ['taut', 'tight', 'tension'],
        ['stability', 'most stable', 'least joint play'],
        ['full extension', 'extension'],
      ],
    },
    {
      id: 'kin-007', deck: 'kinesiology',
      prompt: 'What is a capsular pattern, and what is the capsular pattern of the glenohumeral joint?',
      answer: 'A capsular pattern is the characteristic proportional pattern of range of motion limitation that occurs when the entire joint capsule is involved, such as in arthritis or capsulitis. For the glenohumeral joint the pattern is external rotation most limited, then abduction, then internal rotation.',
      points: [
        ['capsule', 'whole capsule', 'entire capsule'],
        ['external rotation', 'lateral rotation'],
        ['abduction'],
        ['internal rotation', 'medial rotation'],
      ],
      hint: 'Order matters. ER, ABD, IR.',
    },
    {
      id: 'kin-008', deck: 'kinesiology',
      prompt: 'What is the difference between a first, second, and third class lever? Give a body example of each.',
      answer: 'First class has the axis between the force and the resistance, like the atlanto-occipital joint during head nodding. Second class has the resistance between the axis and the force, like a calf raise up onto the toes. Third class has the force between the axis and the resistance, and it is the most common in the body, like the biceps flexing the elbow.',
      points: [
        ['axis in the middle', 'axis between', 'fulcrum between'],
        ['resistance between', 'resistance in the middle'],
        ['force between', 'effort between', 'most common'],
        ['biceps', 'elbow'],
      ],
    },

    /* ---------------- GONIOMETRY ---------------- */
    {
      id: 'gon-001', deck: 'goniometry',
      prompt: 'Give the normal active range of motion values for the shoulder in all planes.',
      answer: 'Flexion zero to 180 degrees. Extension zero to 60. Abduction zero to 180. Internal rotation zero to 70. External rotation zero to 90.',
      points: [
        ['180'], ['60'], ['70'], ['90'],
        ['flexion'], ['abduction'], ['rotation'],
      ],
      tags: ['upper extremity'],
    },
    {
      id: 'gon-002', deck: 'goniometry',
      prompt: 'Give the normal range of motion for the elbow and forearm.',
      answer: 'Elbow flexion zero to 150 degrees, extension back to zero, though some people have a few degrees of hyperextension. Forearm pronation zero to 80 and supination zero to 80.',
      points: [['150'], ['80'], ['pronation'], ['supination']],
      tags: ['upper extremity'],
    },
    {
      id: 'gon-003', deck: 'goniometry',
      prompt: 'Give the normal range of motion for the hip in all planes.',
      answer: 'Flexion zero to 120 degrees with the knee bent. Extension zero to 30. Abduction zero to 45. Adduction zero to 30. Internal rotation zero to 45 and external rotation zero to 45.',
      points: [['120'], ['30'], ['45'], ['flexion'], ['abduction']],
      tags: ['lower extremity'],
    },
    {
      id: 'gon-004', deck: 'goniometry',
      prompt: 'Give the normal range of motion for the knee and the ankle.',
      answer: 'Knee flexion zero to 135 degrees, extension to zero. Ankle dorsiflexion zero to 20 degrees, plantarflexion zero to 50, inversion zero to 35, and eversion zero to 15.',
      points: [
        ['135'], ['20'], ['50'], ['dorsiflexion'], ['plantarflexion', 'plantar flexion'],
      ],
      tags: ['lower extremity'],
    },
    {
      id: 'gon-005', deck: 'goniometry',
      prompt: 'Name the normal physiologic end feels and give an example of each.',
      answer: 'Soft, which is soft tissue approximation, like knee flexion where the calf meets the thigh. Firm, which is capsular or ligamentous stretch, like shoulder external rotation or ankle dorsiflexion. And hard, which is bone on bone, like elbow extension where the olecranon meets the fossa.',
      points: [
        ['soft'], ['firm'], ['hard', 'bony'],
        ['soft tissue approximation', 'tissue approximation'],
        ['capsular', 'ligament', 'capsule'],
        ['bone on bone', 'bony'],
      ],
    },
    {
      id: 'gon-006', deck: 'goniometry',
      prompt: 'Name the abnormal or pathological end feels and what each suggests.',
      answer: 'Empty end feel, where the patient stops you because of pain before you reach any tissue resistance, suggesting something serious like an acute inflammatory process, a fracture, or a tumor. Springy or springy block, suggesting an internal derangement like a meniscal tear. Muscle spasm, an abrupt hard stop with pain, suggesting acute injury or instability. And boggy or mushy, suggesting joint effusion or swelling.',
      points: [
        ['empty'], ['springy', 'spring', 'springy block'],
        ['spasm', 'muscle spasm'], ['boggy', 'mushy', 'effusion'],
      ],
    },
    {
      id: 'gon-007', deck: 'goniometry',
      prompt: 'What does it mean when active range of motion is limited but passive range of motion is full?',
      answer: 'The problem is contractile or neurological rather than a joint restriction. It suggests muscle weakness, a tendon or muscle tear, pain inhibiting the contraction, or a nerve injury. The joint itself can move, so the restriction is in the ability to generate or transmit force.',
      points: [
        ['weakness', 'weak'],
        ['contractile', 'muscle', 'tendon'],
        ['pain', 'inhibition'],
        ['nerve', 'neurological', 'neurologic'],
      ],
    },

    /* ---------------- MMT ---------------- */
    {
      id: 'mmt-001', deck: 'mmt',
      prompt: 'Describe the manual muscle testing grades from zero to five.',
      answer: 'Zero is no palpable contraction. One, trace, is a palpable or visible contraction with no joint motion. Two, poor, is full range of motion in a gravity eliminated position. Three, fair, is full range of motion against gravity with no resistance. Four, good, is full range against gravity with moderate resistance. Five, normal, is full range against gravity with maximal resistance.',
      points: [
        ['no contraction', 'zero', 'nothing'],
        ['trace', 'palpable', 'visible'],
        ['gravity eliminated', 'gravity minimized', 'without gravity'],
        ['against gravity', 'no resistance'],
        ['moderate resistance', 'some resistance'],
        ['maximal resistance', 'maximum resistance', 'full resistance'],
      ],
      hint: 'The pivot is grade 3. Everything below is gravity eliminated.',
    },
    {
      id: 'mmt-002', deck: 'mmt',
      prompt: 'Why is grade three the critical grade in manual muscle testing?',
      answer: 'Grade three is the dividing line between gravity eliminated and against gravity testing. It is objective, because it is defined purely by completing full range against gravity without any resistance, so it does not depend on the therapist judging how much resistance is moderate versus maximal. Functionally it is the minimum needed to move the limb through space against gravity.',
      points: [
        ['dividing line', 'divides', 'cutoff', 'boundary'],
        ['against gravity'],
        ['gravity eliminated', 'gravity minimized'],
        ['objective', 'no resistance', 'functional'],
      ],
    },
    {
      id: 'mmt-003', deck: 'mmt',
      prompt: 'What are the main sources of error that make manual muscle testing unreliable?',
      answer: 'Therapist strength relative to the patient, especially in strong lower extremity muscles where almost anyone grades out as a five. Substitution by other muscles. Inconsistent hand placement or lever arm length. Inconsistent stabilization. Patient pain or effort variability. And the subjectivity of judging moderate versus maximal resistance between grades four and five.',
      points: [
        ['therapist strength', 'tester strength', 'stronger than'],
        ['substitution', 'substituting'],
        ['hand placement', 'lever arm', 'position'],
        ['stabilization', 'stabilize'],
        ['subjective', 'four and five', '4 and 5'],
      ],
    },

    /* ---------------- NEURO ---------------- */
    {
      id: 'neu-001', deck: 'neuro',
      prompt: 'Give the key dermatome landmarks for the upper extremity, C5 through T1.',
      answer: 'C5 is the lateral upper arm, around the deltoid and lateral antecubital fossa. C6 is the thumb. C7 is the middle finger. C8 is the little finger. T1 is the medial forearm.',
      points: [
        ['lateral', 'deltoid', 'upper arm'],
        ['thumb'], ['middle finger'], ['little finger', 'pinky', 'fifth finger'],
        ['medial forearm', 'medial arm', 'inner forearm'],
      ],
      hint: 'Walk down the hand: thumb, middle, pinky.',
    },
    {
      id: 'neu-002', deck: 'neuro',
      prompt: 'Give the key dermatome landmarks for the lower extremity, L2 through S2.',
      answer: 'L2 is the anterior mid thigh. L3 is the distal anterior thigh and medial femoral condyle. L4 is the medial malleolus and medial leg. L5 is the dorsum of the foot, at the third metatarsophalangeal joint. S1 is the lateral heel and lateral foot. S2 is the popliteal fossa.',
      points: [
        ['anterior thigh', 'mid thigh'],
        ['medial femoral condyle', 'distal thigh', 'knee'],
        ['medial malleolus', 'medial ankle'],
        ['dorsum', 'top of the foot'],
        ['lateral heel', 'lateral foot', 'heel'],
        ['popliteal', 'behind the knee'],
      ],
    },
    {
      id: 'neu-003', deck: 'neuro',
      prompt: 'Give the myotomes for the upper extremity, C5 through T1.',
      answer: 'C5 is shoulder abduction. C6 is elbow flexion and wrist extension. C7 is elbow extension and wrist flexion. C8 is thumb extension and finger flexion. T1 is finger abduction and adduction.',
      points: [
        ['shoulder abduction'],
        ['elbow flexion', 'wrist extension'],
        ['elbow extension', 'wrist flexion'],
        ['thumb extension', 'finger flexion'],
        ['finger abduction', 'finger adduction', 'spread the fingers'],
      ],
    },
    {
      id: 'neu-004', deck: 'neuro',
      prompt: 'Give the myotomes for the lower extremity, L2 through S2.',
      answer: 'L2 is hip flexion. L3 is knee extension. L4 is ankle dorsiflexion. L5 is great toe extension. S1 is ankle plantarflexion and eversion. S2 is knee flexion.',
      points: [
        ['hip flexion'], ['knee extension'], ['dorsiflexion'],
        ['great toe extension', 'big toe extension', 'toe extension'],
        ['plantarflexion', 'plantar flexion', 'eversion'],
        ['knee flexion'],
      ],
      hint: 'Work down the leg from hip to toe, then back to knee flexion.',
    },
    {
      id: 'neu-005', deck: 'neuro',
      prompt: 'Name the major deep tendon reflexes and their nerve root levels.',
      answer: 'Biceps is C5 and C6. Brachioradialis is C6. Triceps is C7. Patellar is L3 and L4. Achilles is S1 and S2.',
      points: [
        ['biceps'], ['c5', 'c6'],
        ['brachioradialis'], ['triceps'], ['c7'],
        ['patellar', 'knee jerk'], ['l3', 'l4'],
        ['achilles', 'ankle jerk'], ['s1', 's2'],
      ],
    },
    {
      id: 'neu-006', deck: 'neuro',
      prompt: 'Describe the deep tendon reflex grading scale.',
      answer: 'Zero is absent, no response. One plus is diminished or hyporeflexive. Two plus is normal. Three plus is brisk or exaggerated, which may or may not be pathological. Four plus is very brisk with clonus, and is pathological.',
      points: [
        ['absent', 'zero', 'no response'],
        ['diminished', 'hypo', 'decreased'],
        ['normal', 'two plus', '2 plus'],
        ['brisk', 'exaggerated', 'hyper'],
        ['clonus'],
      ],
    },
    {
      id: 'neu-007', deck: 'neuro',
      prompt: 'What distinguishes an upper motor neuron lesion from a lower motor neuron lesion?',
      answer: 'An upper motor neuron lesion produces hypertonicity and spasticity, hyperreflexia, clonus, positive pathological reflexes like Babinski, and weakness in a pattern rather than a single muscle, with little atrophy other than disuse. A lower motor neuron lesion produces flaccidity and hypotonicity, hyporeflexia or areflexia, marked atrophy, and fasciculations, with weakness in the specific nerve or root distribution.',
      points: [
        ['spasticity', 'hypertonic', 'hypertonicity', 'increased tone'],
        ['hyperreflexia', 'hyper reflexive', 'increased reflexes'],
        ['babinski', 'pathological reflex', 'clonus'],
        ['flaccid', 'hypotonic', 'decreased tone'],
        ['hyporeflexia', 'areflexia', 'absent reflexes', 'decreased reflexes'],
        ['atrophy'], ['fasciculations', 'fasciculation'],
      ],
      hint: 'Upper is too much. Lower is too little.',
    },
    {
      id: 'neu-008', deck: 'neuro',
      prompt: 'Teach back: explain how you would perform a lower quarter neurological screen and what you are ruling out.',
      answer: 'A lower quarter screen tests three systems by nerve root level to localize a lumbosacral radiculopathy. Sensory: light touch or pinprick over the L2 through S2 dermatomes, comparing side to side. Motor: myotome testing with sustained resistance, L2 hip flexion, L3 knee extension, L4 dorsiflexion, L5 great toe extension, S1 plantarflexion, S2 knee flexion, watching for fatigable weakness. Reflexes: patellar for L3 and L4 and Achilles for S1 and S2, plus Babinski to screen for upper motor neuron involvement. You are looking for a consistent pattern across all three at one level, which localizes the lesion, and you are ruling out cauda equina and upper motor neuron signs as red flags.',
      points: [
        ['sensory', 'dermatome', 'light touch'],
        ['motor', 'myotome'],
        ['reflex', 'reflexes', 'deep tendon'],
        ['compare', 'side to side', 'bilateral'],
        ['pattern', 'level', 'localize'],
        ['radiculopathy', 'nerve root', 'root'],
        ['babinski', 'upper motor neuron', 'cauda equina', 'red flag'],
      ],
      tags: ['teachback'],
    },

    /* ---------------- SPECIAL TESTS ---------------- */
    {
      id: 'tst-001', deck: 'tests',
      prompt: 'Describe the Lachman test and what it assesses.',
      answer: 'The patient is supine with the knee flexed about 20 to 30 degrees. You stabilize the femur with one hand and pull the tibia anteriorly with the other. A positive test is increased anterior translation with a soft or absent end feel compared to the other side. It assesses the anterior cruciate ligament, and it is the most sensitive clinical test for ACL injury.',
      points: [
        ['20', '30', 'twenty', 'thirty'],
        ['anterior', 'anteriorly', 'forward'],
        ['acl', 'anterior cruciate'],
        ['soft end feel', 'no end feel', 'absent end feel', 'end feel'],
        ['sensitive', 'most sensitive'],
      ],
      tags: ['knee'],
    },
    {
      id: 'tst-002', deck: 'tests',
      prompt: 'What does McMurray test assess, and what is a positive finding?',
      answer: 'It assesses for a meniscal tear. The patient is supine, you fully flex the knee and then extend it while applying rotation and a varus or valgus stress. External rotation of the tibia with valgus tests the medial meniscus; internal rotation with varus tests the lateral meniscus. A positive is a palpable or audible click or clunk, with pain reproduced along the joint line.',
      points: [
        ['meniscus', 'meniscal'],
        ['flex', 'flexion', 'extend'],
        ['rotation', 'rotate'],
        ['click', 'clunk', 'pop'],
        ['joint line', 'pain'],
      ],
      tags: ['knee'],
    },
    {
      id: 'tst-003', deck: 'tests',
      prompt: 'Name three tests for subacromial impingement and describe one.',
      answer: 'Neer, Hawkins-Kennedy, and the empty can or Jobe test. In the Neer test you stabilize the scapula and passively force the arm into full flexion with the arm internally rotated, compressing the greater tuberosity against the acromion. Pain is a positive. Hawkins-Kennedy flexes the shoulder and elbow to 90 degrees and then internally rotates. The empty can positions the arm at 90 degrees abduction in the scapular plane with the thumb down, and resists elevation, biasing the supraspinatus.',
      points: [
        ['neer'], ['hawkins', 'hawkins kennedy'],
        ['empty can', 'jobe'],
        ['pain'], ['internal rotation', 'internally rotate'],
      ],
      tags: ['shoulder'],
    },
    {
      id: 'tst-004', deck: 'tests',
      prompt: 'What do Phalen and Tinel tests assess, and how is each performed?',
      answer: 'Both assess median nerve compression at the wrist, that is carpal tunnel syndrome. Phalen holds the wrists in full flexion pressed together for about 60 seconds; a positive is tingling or numbness in the median distribution, the thumb, index, middle, and lateral half of the ring finger. Tinel taps over the carpal tunnel; a positive is tingling radiating distally in the same distribution.',
      points: [
        ['median'], ['carpal tunnel'],
        ['flexion', 'flexed'], ['60 seconds', 'sixty seconds', 'one minute'],
        ['tap', 'tapping', 'percussion'],
        ['tingling', 'numbness', 'paresthesia'],
      ],
      tags: ['wrist'],
    },
    {
      id: 'tst-005', deck: 'tests',
      prompt: 'What does the Thomas test assess, and how do you interpret the result?',
      answer: 'It assesses hip flexor tightness. The patient sits at the edge of the table and rolls back into supine while holding the opposite knee to the chest to flatten the lumbar spine. If the tested thigh rises off the table, the iliopsoas is tight. If the knee extends or cannot maintain 90 degrees of flexion, the rectus femoris is tight. If the thigh abducts, that suggests iliotibial band or tensor fascia lata tightness.',
      points: [
        ['hip flexor', 'iliopsoas', 'psoas'],
        ['thigh rises', 'rises off', 'lifts off', 'off the table'],
        ['rectus femoris'],
        ['knee extends', 'knee straightens'],
        ['it band', 'iliotibial', 'tensor fascia lata', 'tfl'],
      ],
      tags: ['hip'],
    },
    {
      id: 'tst-006', deck: 'tests',
      prompt: 'What is the Trendelenburg sign, and what does a positive result indicate?',
      answer: 'The patient stands on one leg. Normally the gluteus medius on the stance side contracts to keep the pelvis level. A positive Trendelenburg sign is when the pelvis drops on the non-stance, or swing, side, indicating weakness of the gluteus medius on the stance side. In gait this often shows up as a compensated Trendelenburg, where the trunk lurches over the weak stance side.',
      points: [
        ['gluteus medius', 'glute med'],
        ['drops', 'drop', 'dips'],
        ['opposite side', 'non stance', 'other side', 'unsupported side'],
        ['stance', 'stance side', 'weakness'],
      ],
      tags: ['hip', 'gait'],
    },
    {
      id: 'tst-007', deck: 'tests',
      prompt: 'What does the straight leg raise test assess, and what range is considered positive?',
      answer: 'It tests for lumbar radiculopathy or sciatic nerve root irritation, most often L5 or S1. The patient is supine and you passively lift the straight leg. A positive is reproduction of radicular pain going below the knee, typically between 30 and 70 degrees. Below 30 degrees is usually too early for nerve tension, and above 70 degrees the movement is coming from the lumbar spine and hamstrings. Adding ankle dorsiflexion, the Bragard sign, increases neural tension and helps confirm.',
      points: [
        ['radiculopathy', 'sciatic', 'nerve root', 'radicular'],
        ['30', 'thirty'], ['70', 'seventy'],
        ['below the knee', 'down the leg', 'radiating'],
        ['dorsiflexion', 'bragard'],
      ],
      tags: ['lumbar'],
    },
    {
      id: 'tst-008', deck: 'tests',
      prompt: 'What does the Thompson test assess, and how is it performed?',
      answer: 'It assesses for an Achilles tendon rupture. The patient is prone with the feet off the end of the table, and you squeeze the calf. Normally the foot plantarflexes. A positive test is absence of plantarflexion when you squeeze, meaning the tendon is no longer connecting the muscle to the calcaneus.',
      points: [
        ['achilles'], ['rupture', 'tear'],
        ['prone'], ['squeeze', 'squeezing', 'compress'],
        ['no plantarflexion', 'absence', 'absent', 'does not move'],
      ],
      tags: ['ankle'],
    },
    {
      id: 'tst-009', deck: 'tests',
      prompt: 'Explain the difference between sensitivity and specificity, and how you use each clinically.',
      answer: 'Sensitivity is the ability of a test to correctly identify people who have the condition, so a highly sensitive test with a negative result rules the condition out. That is SnNout. Specificity is the ability to correctly identify people who do not have the condition, so a highly specific test with a positive result rules the condition in. That is SpPin. Clinically you screen with sensitive tests and confirm with specific ones.',
      points: [
        ['sensitivity', 'sensitive'],
        ['rules out', 'rule out', 'snout'],
        ['specificity', 'specific'],
        ['rules in', 'rule in', 'sppin'],
        ['negative'], ['positive'],
      ],
      hint: 'SnNout and SpPin.',
    },

    /* ---------------- GAIT ---------------- */
    {
      id: 'gt-001', deck: 'gait',
      prompt: 'What percentage of the gait cycle is stance versus swing, and what is double limb support?',
      answer: 'Stance is about 60 percent of the gait cycle and swing is about 40 percent. Double limb support is the period when both feet are on the ground, which is about 20 to 25 percent of the cycle, split into two periods of about 10 to 12 percent each. Double limb support decreases as walking speed increases and disappears entirely in running.',
      points: [
        ['60', 'sixty'], ['40', 'forty'],
        ['both feet', 'double support', 'both on the ground'],
        ['20', '25', 'twenty', 'decreases', 'running'],
      ],
    },
    {
      id: 'gt-002', deck: 'gait',
      prompt: 'Name the phases of the gait cycle using Rancho Los Amigos terminology.',
      answer: 'Stance has five phases: initial contact, loading response, midstance, terminal stance, and preswing. Swing has three: initial swing, midswing, and terminal swing.',
      points: [
        ['initial contact'], ['loading response'], ['midstance', 'mid stance'],
        ['terminal stance'], ['preswing', 'pre swing'],
        ['initial swing'], ['midswing', 'mid swing'], ['terminal swing'],
      ],
    },
    {
      id: 'gt-003', deck: 'gait',
      prompt: 'What is the difference between step length and stride length, and what is normal cadence?',
      answer: 'Step length is the distance from heel strike of one foot to heel strike of the opposite foot. Stride length is from heel strike of one foot to the next heel strike of the same foot, so one stride equals two steps and is one full gait cycle. Normal adult cadence is roughly 100 to 120 steps per minute.',
      points: [
        ['opposite foot', 'other foot'],
        ['same foot', 'same limb'],
        ['two steps', 'twice', 'full cycle'],
        ['100', '120', 'hundred'],
      ],
    },
    {
      id: 'gt-004', deck: 'gait',
      prompt: 'What causes a steppage gait, and what does it look like?',
      answer: 'It is caused by weakness of the ankle dorsiflexors, usually tibialis anterior, from a deep fibular nerve injury or an L4 to L5 radiculopathy. Because the foot drops, the patient excessively flexes the hip and knee to lift the foot high enough to clear the ground in swing. You may also see a foot slap at loading response as the foot uncontrollably drops to the floor.',
      points: [
        ['dorsiflexor', 'dorsiflexion', 'tibialis anterior'],
        ['weakness', 'weak'],
        ['foot drop', 'drop foot'],
        ['hip', 'knee', 'lift', 'clear'],
        ['foot slap', 'slap'],
      ],
    },
    {
      id: 'gt-005', deck: 'gait',
      prompt: 'What is an antalgic gait?',
      answer: 'An antalgic gait is a pain avoidance pattern. The patient shortens the stance time on the painful limb and lengthens stance on the uninvolved side, producing a limp with a shorter step length on the uninvolved side. Speed and stride length are usually reduced overall.',
      points: [
        ['pain'], ['shortened stance', 'shorter stance', 'less time', 'decreased stance'],
        ['painful limb', 'involved side', 'affected'],
        ['limp'],
      ],
    },

    /* ---------------- CARDIOPULM ---------------- */
    {
      id: 'cp-001', deck: 'cardiopulm',
      prompt: 'Give the normal adult resting vital sign values.',
      answer: 'Heart rate 60 to 100 beats per minute. Respiratory rate 12 to 20 breaths per minute. Blood pressure less than 120 over 80. Oxygen saturation 95 to 100 percent. Temperature about 98.6 degrees Fahrenheit or 37 degrees Celsius.',
      points: [
        ['60', '100'],
        ['12', '20'],
        ['120', '1 20', '80'],
        ['95'],
        ['98.6', '37'],
      ],
    },
    {
      id: 'cp-002', deck: 'cardiopulm',
      prompt: 'What is the normal blood pressure response to aerobic exercise, and what response is abnormal?',
      answer: 'Systolic blood pressure should rise progressively with increasing workload, roughly 8 to 12 millimeters of mercury per MET. Diastolic should stay about the same or change by no more than about 10 millimeters. Abnormal responses include a drop in systolic pressure with increasing workload, which suggests the heart cannot meet demand and is an indication to stop, a failure of systolic to rise at all, or a large rise in diastolic pressure.',
      points: [
        ['systolic'], ['rise', 'rises', 'increase', 'increases'],
        ['diastolic'], ['stays the same', 'unchanged', 'little change', 'no change'],
        ['drop', 'falls', 'decrease', 'decreases'],
        ['stop', 'terminate', 'red flag'],
      ],
    },
    {
      id: 'cp-003', deck: 'cardiopulm',
      prompt: 'What is the Borg rating of perceived exertion scale, and what range do you generally target?',
      answer: 'The original Borg scale runs from 6 to 20, where 6 is no exertion and 20 is maximal exertion. Multiplying the rating by 10 gives a rough estimate of heart rate in a healthy adult. For aerobic conditioning you generally target 12 to 16, described as somewhat hard to hard. There is also a modified scale from 0 to 10.',
      points: [
        ['6', '20', 'six', 'twenty'],
        ['times 10', 'multiply', 'estimate heart rate'],
        ['12', '16', 'somewhat hard'],
        ['0 to 10', 'modified'],
      ],
    },
    {
      id: 'cp-004', deck: 'cardiopulm',
      prompt: 'What is the Karvonen formula, and why is it preferred over a straight percentage of max heart rate?',
      answer: 'Target heart rate equals heart rate reserve times the desired intensity percentage, plus resting heart rate. Heart rate reserve is maximum heart rate minus resting heart rate, and maximum heart rate is estimated as 220 minus age. It is preferred because it accounts for the individual resting heart rate, so it better reflects actual cardiovascular fitness and gives a more accurate training zone than a flat percentage of max.',
      points: [
        ['heart rate reserve', 'reserve'],
        ['max minus resting', 'maximum minus resting'],
        ['plus resting', 'add resting', 'add back'],
        ['220 minus age', '220'],
        ['resting heart rate', 'individual', 'fitness'],
      ],
    },
    {
      id: 'cp-005', deck: 'cardiopulm',
      prompt: 'Name absolute indications to terminate an exercise session.',
      answer: 'A drop in systolic blood pressure of more than 10 millimeters with increasing workload, moderate to severe chest pain or angina, signs of poor perfusion such as cyanosis or pallor, nervous system symptoms like ataxia, dizziness, confusion, or near syncope, serious arrhythmias, the patient requesting to stop, and severe shortness of breath. Also failure of monitoring equipment and any technical inability to monitor the patient.',
      points: [
        ['drop in systolic', 'blood pressure drop', 'systolic falls'],
        ['chest pain', 'angina'],
        ['cyanosis', 'pallor', 'perfusion'],
        ['dizziness', 'ataxia', 'confusion', 'syncope'],
        ['arrhythmia', 'arrhythmias'],
        ['patient requests', 'asks to stop', 'wants to stop'],
        ['shortness of breath', 'dyspnea'],
      ],
      tags: ['safety'],
    },

    /* ---------------- EXERCISE ---------------- */
    {
      id: 'ex-001', deck: 'exercise',
      prompt: 'What is the SAID principle, and how does it guide program design?',
      answer: 'SAID stands for Specific Adaptation to Imposed Demands. The body adapts specifically to the type of stress placed on it. So training must match the demands of the goal activity in terms of muscle group, contraction type, speed, range of motion, and energy system. If you want a patient to return to stair climbing, you eventually have to train eccentric quadriceps control at stair-like speeds and ranges, not just open chain strengthening.',
      points: [
        ['specific adaptation', 'specific'],
        ['imposed demands', 'demands'],
        ['match', 'mimic', 'replicate', 'similar'],
        ['functional', 'goal', 'activity', 'task'],
      ],
    },
    {
      id: 'ex-002', deck: 'exercise',
      prompt: 'Describe the three phases of tissue healing and the general rehab focus of each.',
      answer: 'The inflammatory phase runs roughly day zero to day six. Focus is protection, pain and swelling control, and gentle pain free motion. The proliferative or fibroblastic phase runs roughly day three through week six, overlapping the first, when collagen is laid down but disorganized. Focus is controlled progressive loading and restoring range of motion to guide collagen alignment. The maturation or remodeling phase runs from about week three out to a year or more, as collagen realigns along lines of stress. Focus is progressive strengthening, and return to function.',
      points: [
        ['inflammatory', 'inflammation'],
        ['proliferative', 'fibroblastic', 'repair'],
        ['maturation', 'remodeling'],
        ['protect', 'protection', 'rest', 'control swelling'],
        ['controlled', 'progressive', 'loading', 'motion'],
        ['strengthening', 'return to function', 'lines of stress'],
      ],
      hint: 'They overlap. Do not treat them as strict boundaries.',
    },
    {
      id: 'ex-003', deck: 'exercise',
      prompt: 'What is DOMS, when does it peak, and what causes it?',
      answer: 'Delayed onset muscle soreness. It typically begins 12 to 24 hours after unaccustomed exercise, peaks around 24 to 72 hours, and resolves within about 5 to 7 days. It is caused by microscopic damage to muscle fibers and connective tissue, most associated with eccentric loading, followed by an inflammatory response. It is not caused by lactic acid, which clears within about an hour of exercise.',
      points: [
        ['delayed onset', 'delayed'],
        ['24', '72', 'twenty four', 'seventy two'],
        ['eccentric'],
        ['microtrauma', 'microscopic damage', 'micro damage', 'muscle damage', 'inflammation'],
        ['not lactic acid', 'lactic acid'],
      ],
    },
    {
      id: 'ex-004', deck: 'exercise',
      prompt: 'Compare the dosage parameters for muscular strength, muscular endurance, and hypertrophy.',
      answer: 'For strength, heavy load at roughly 80 percent or more of one rep max, low repetitions of about 1 to 6, higher sets, and long rest of 2 to 5 minutes. For hypertrophy, moderate load around 67 to 85 percent, 6 to 12 repetitions, moderate rest of 30 to 90 seconds, and higher total volume. For endurance, light load below about 67 percent, 15 or more repetitions, and short rest under 30 seconds.',
      points: [
        ['strength'], ['80', 'heavy', 'high load'],
        ['1 to 6', 'low reps', 'few reps'],
        ['hypertrophy'], ['6 to 12', '8 to 12'],
        ['endurance'], ['15', 'high reps', 'light'],
        ['rest'],
      ],
    },
    {
      id: 'ex-005', deck: 'exercise',
      prompt: 'What is the overload principle, and how does it differ from progressive overload?',
      answer: 'The overload principle says that to produce adaptation, a tissue or system must be stressed beyond what it is accustomed to. Progressive overload is the applied version: as the body adapts, the stimulus must be systematically increased over time to keep driving adaptation, by manipulating load, volume, frequency, range, speed, or rest. Without progression you reach a plateau.',
      points: [
        ['beyond', 'greater than', 'more than accustomed', 'above normal'],
        ['adaptation', 'adapt'],
        ['increase', 'increased', 'progressively', 'over time'],
        ['plateau', 'stops improving', 'no further'],
      ],
    },
    {
      id: 'ex-006', deck: 'exercise',
      prompt: 'Teach back: a patient is six weeks post op ACL reconstruction. Explain your reasoning for what you would and would not do.',
      answer: 'At six weeks you are in the proliferative to early maturation phase, and the graft is in the early stages of ligamentization, which is actually a period of relative graft weakness. Goals are full passive extension, which should have been achieved early because an extension deficit is very hard to recover, progressing flexion range, restoring quadriceps activation and control, resolving any extensor lag, and normalizing gait. You would emphasize closed chain work such as squats to about 60 degrees, leg press, and step ups, plus balance and proprioception. You would avoid resisted open chain knee extension in the terminal range from about 45 to zero degrees, because that produces the highest anterior shear and strain on the graft. You would also avoid cutting, pivoting, and plyometrics, which come much later, and you would be guided by the surgeon protocol and by objective criteria rather than by time alone.',
      points: [
        ['extension', 'full extension'],
        ['quad', 'quadriceps', 'activation', 'extensor lag'],
        ['closed chain', 'closed kinetic'],
        ['open chain', 'terminal', 'shear', 'strain'],
        ['gait', 'balance', 'proprioception'],
        ['avoid', 'cutting', 'pivoting', 'plyometric'],
        ['protocol', 'criteria', 'surgeon'],
      ],
      tags: ['teachback'],
    },

    /* ---------------- CLINICAL ---------------- */
    {
      id: 'cl-001', deck: 'clinical',
      prompt: 'What are the four components of a SOAP note, and what belongs in each?',
      answer: 'Subjective is what the patient reports: symptoms, pain description, history, function, and goals. Objective is measurable data you observed or tested: range of motion, strength, special tests, vitals, gait, and what the patient did in the session. Assessment is your clinical interpretation: how the patient is progressing, why, and your justification for skilled care. Plan is what comes next: frequency, interventions, progression, and home program.',
      points: [
        ['subjective'], ['patient reports', 'what the patient says', 'symptoms', 'history'],
        ['objective'], ['measurable', 'measurements', 'data', 'range of motion', 'strength'],
        ['assessment'], ['interpretation', 'clinical judgment', 'progress', 'justification'],
        ['plan'], ['next', 'frequency', 'interventions', 'home program'],
      ],
    },
    {
      id: 'cl-002', deck: 'clinical',
      prompt: 'Name red flags in a musculoskeletal exam that warrant referral rather than treatment.',
      answer: 'Unexplained weight loss, a history of cancer, night pain unrelieved by position change, fever chills or night sweats, bowel or bladder changes or saddle anesthesia which suggests cauda equina, progressive neurological deficit, bilateral symptoms, severe unremitting pain not affected by movement, recent significant trauma with suspected fracture, and pain that does not fit any recognizable mechanical pattern.',
      points: [
        ['weight loss'], ['cancer', 'malignancy', 'history of cancer'],
        ['night pain'], ['fever', 'chills', 'night sweats'],
        ['bowel', 'bladder', 'saddle anesthesia', 'cauda equina'],
        ['progressive', 'neurological deficit', 'worsening'],
        ['trauma', 'fracture'],
        ['non mechanical', 'no pattern', 'does not change'],
      ],
      tags: ['safety'],
    },
    {
      id: 'cl-003', deck: 'clinical',
      prompt: 'What is the difference between impairment, activity limitation, and participation restriction in the ICF model?',
      answer: 'An impairment is a problem in body structure or function, such as reduced knee flexion range or quadriceps weakness. An activity limitation is difficulty performing a task, such as being unable to climb stairs or rise from a chair. A participation restriction is difficulty being involved in a life situation, such as being unable to return to work or to coach a child sports team. The point of the model is that impairments do not map neatly onto disability, and treatment should be aimed at what the patient actually needs to do.',
      points: [
        ['body structure', 'body function', 'impairment'],
        ['task', 'activity', 'stairs', 'walking'],
        ['life situation', 'role', 'work', 'participation'],
        ['context', 'environment', 'personal'],
      ],
    },
    {
      id: 'cl-004', deck: 'clinical',
      prompt: 'Teach back: walk through your clinical reasoning process from a patient walking in to selecting an intervention.',
      answer: 'You begin generating hypotheses from the referral and observation before the patient even speaks. The subjective interview refines them: mechanism of injury, behavior of symptoms, aggravating and easing factors, irritability, and the twenty four hour pattern, while screening for red flags and deciding whether this patient is appropriate for physical therapy at all. That gives you a working hypothesis list and tells you how much testing the patient can tolerate. The objective exam is then a series of tests chosen to confirm or refute those specific hypotheses, not a fixed checklist, moving from least to most provocative. You compare findings against the expected pattern, identify the primary impairments and how they connect to the patient functional limitations and goals. Intervention follows directly from that link, addressing the impairments that actually drive the limitation. Then you reassess, using an asterisk sign or a comparable measure, to test whether your reasoning was right, and you revise if it was not.',
      points: [
        ['hypothesis', 'hypotheses'],
        ['subjective', 'interview', 'history'],
        ['red flag', 'screen', 'screening'],
        ['irritability', 'aggravating', 'easing', 'behavior'],
        ['objective', 'exam', 'tests'],
        ['confirm', 'refute', 'rule in', 'rule out'],
        ['impairment', 'functional', 'goals'],
        ['reassess', 'reassessment', 'asterisk', 'revise'],
      ],
      tags: ['teachback'],
    },
    {
      id: 'cl-005', deck: 'clinical',
      prompt: 'What is irritability, and why does it change how you examine a patient?',
      answer: 'Irritability describes how easily symptoms are provoked, how intense they become, and how long they take to settle. High irritability means minimal activity brings on severe symptoms that take a long time to ease. It matters because it sets the dosage of your examination and treatment. With a highly irritable patient you limit provocative testing, may not reach end range, and treat below the point of symptom reproduction. With low irritability you can examine more aggressively and load into the symptomatic range.',
      points: [
        ['how easily', 'provoked', 'brought on'],
        ['severity', 'intensity', 'how bad'],
        ['how long', 'settle', 'subside', 'ease'],
        ['limit', 'dosage', 'how much', 'aggressive', 'gentle'],
      ],
    },
  ],
};
