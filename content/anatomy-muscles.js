/* Muscle anatomy: origin, insertion, action, innervation. */
PTContent.addDeck({
  id: 'anatomy',
  name: 'Muscle Anatomy',
  blurb: 'Origin, insertion, action, innervation — the ones that come up clinically.',
  cards: [

    {
      prompt: 'Name the four rotator cuff muscles and their innervation.',
      answer: 'Supraspinatus and infraspinatus, both suprascapular nerve. Teres minor, axillary nerve. Subscapularis, upper and lower subscapular nerves.',
      keywords: [
        '!supraspinatus', '!infraspinatus', '!teres minor', '!subscapularis',
        '!suprascapular', '!axillary', 'subscapular'
      ],
      teachback: true,
      hint: 'SITS — and three different nerves cover the four.'
    },
    {
      prompt: 'Give the action of each rotator cuff muscle.',
      answer: 'Supraspinatus initiates abduction in the first 15 to 30 degrees. Infraspinatus and teres minor externally rotate. Subscapularis internally rotates. Together they compress and depress the humeral head to keep it centred in the glenoid.',
      keywords: [
        '!supraspinatus', 'abduction|initiates abduction|15|30',
        '!infraspinatus|teres minor', 'external rotation|externally rotate',
        '!subscapularis', 'internal rotation|internally rotate',
        'compress|depress|stabilize|stabilise|centre|center'
      ],
      pairs: [
        ['supraspinatus', 'abduction'],
        ['infraspinatus', 'external'],
        ['subscapularis', 'internal']
      ],
      teachback: true
    },
    {
      prompt: 'Origin, insertion, action, and innervation of the biceps brachii.',
      answer: 'Long head from the supraglenoid tubercle, short head from the coracoid process. It inserts on the radial tuberosity and the bicipital aponeurosis. It flexes the elbow and supinates the forearm, and assists shoulder flexion. Musculocutaneous nerve, C5 and C6.',
      keywords: [
        '!supraglenoid tubercle|supraglenoid', '!coracoid',
        '!radial tuberosity|radial tuberosity|bicipital aponeurosis',
        '!elbow flexion|flexes the elbow|flexion', '!supination|supinates',
        '!musculocutaneous', 'c5|c6'
      ],
      teachback: true
    },
    {
      prompt: 'Which four muscles make up the quadriceps, and which one crosses two joints?',
      answer: 'Rectus femoris, vastus lateralis, vastus medialis, and vastus intermedius. Rectus femoris is the two-joint muscle — it originates on the anterior inferior iliac spine, so it also flexes the hip. All four are innervated by the femoral nerve, L2 to L4.',
      keywords: [
        '!rectus femoris', '!vastus lateralis', '!vastus medialis', '!vastus intermedius',
        '!two joint|biarticular|crosses two|hip and knee',
        '!femoral nerve|femoral', 'anterior inferior iliac spine|aiis|hip flexion', 'l2|l3|l4'
      ],
      teachback: true
    },
    {
      prompt: 'Name the hamstrings, their common origin, and their innervation.',
      answer: 'Biceps femoris, semitendinosus, and semimembranosus. All three share an origin on the ischial tuberosity. The tibial division of the sciatic nerve supplies them, except the short head of biceps femoris, which the common fibular division supplies.',
      keywords: [
        '!biceps femoris', '!semitendinosus', '!semimembranosus',
        '!ischial tuberosity|ischial', '!sciatic|tibial division|tibial',
        'short head|common fibular|peroneal'
      ],
      teachback: true
    },
    {
      prompt: 'Origin, insertion, and action of gluteus medius, and what happens when it is weak.',
      answer: 'It arises from the outer surface of the ilium between the anterior and posterior gluteal lines and inserts on the greater trochanter. It abducts the hip, with the anterior fibres internally rotating and the posterior fibres externally rotating, and it stabilises the pelvis in single-leg stance. Weakness produces a Trendelenburg sign. Superior gluteal nerve, L4 to S1.',
      keywords: [
        '!ilium|iliac', '!greater trochanter',
        '!abduction|abducts', '!stabilize|stabilise|pelvis|single leg',
        '!trendelenburg', '!superior gluteal', 'l5|s1|l4'
      ],
      teachback: true
    },
    {
      prompt: 'Which muscles form the triceps surae, and how do their functions differ?',
      answer: 'Gastrocnemius and soleus, inserting via the Achilles tendon on the calcaneus. Gastrocnemius crosses the knee as well as the ankle, so it plantarflexes and assists knee flexion and is tested with the knee straight. Soleus crosses only the ankle and is tested with the knee bent. Tibial nerve, S1 and S2.',
      keywords: [
        '!gastrocnemius|gastroc', '!soleus', '!achilles|calcaneal tendon', 'calcaneus',
        '!knee|two joint|crosses the knee', '!plantarflexion|plantarflex',
        'knee bent|knee flexed|knee straight', '!tibial nerve|tibial', 's1|s2'
      ],
      teachback: true
    },
    {
      prompt: 'What does the tibialis anterior do, and which nerve supplies it?',
      answer: 'It dorsiflexes and inverts the ankle, originating on the lateral tibia and inserting on the medial cuneiform and first metatarsal base. Deep fibular — deep peroneal — nerve, L4 and L5. Loss produces foot drop.',
      keywords: [
        '!dorsiflexion|dorsiflex', '!inversion|inverts',
        '!deep fibular|deep peroneal', 'l4|l5', 'foot drop',
        'medial cuneiform|first metatarsal|tibia'
      ],
      teachback: true
    },
    {
      prompt: 'Origin, insertion, action, and innervation of latissimus dorsi.',
      answer: 'From the spinous processes of T7 down to the sacrum via the thoracolumbar fascia, the iliac crest, and the lower ribs, inserting into the intertubercular groove of the humerus. It extends, adducts, and internally rotates the shoulder. Thoracodorsal nerve, C6 to C8.',
      keywords: [
        '!thoracolumbar fascia|spinous process|t7|iliac crest',
        '!intertubercular groove|bicipital groove|humerus',
        '!extension|extends', '!adduction|adducts', '!internal rotation|internally rotates',
        '!thoracodorsal', 'c6|c7|c8'
      ],
      teachback: true,
      note: 'The classic mnemonic for its action: it is the "handcuff" muscle — it brings the arm into the position of being handcuffed behind you.'
    },
    {
      prompt: 'What are the actions of the three parts of the trapezius?',
      answer: 'Upper fibres elevate the scapula and assist upward rotation. Middle fibres retract. Lower fibres depress and, importantly, contribute to upward rotation. All are innervated by the spinal accessory nerve, cranial nerve XI.',
      keywords: [
        '!upper', 'elevation|elevate', '!middle', 'retraction|retract|adduct',
        '!lower', 'depression|depress', '!upward rotation',
        '!spinal accessory|cranial nerve 11|cn 11|accessory'
      ],
      pairs: [
        ['upper', 'elevation|elevate'],
        ['middle', 'retraction|retract'],
        ['lower', 'depression|depress']
      ],
      teachback: true
    },
    {
      prompt: 'Which muscle protracts the scapula and holds it against the thorax, and what happens if its nerve is injured?',
      answer: 'Serratus anterior, innervated by the long thoracic nerve, C5 to C7. Injury produces medial scapular winging, most obvious on a wall push-up or forward flexion.',
      keywords: ['!serratus anterior', '!long thoracic', '!winging|scapular winging|wing', 'protraction|protract|upward rotation', 'c5|c6|c7'],
      teachback: true
    },
    {
      prompt: 'Which nerve is injured if a patient cannot extend the wrist and has wrist drop?',
      answer: 'The radial nerve, C5 to T1, which supplies all the extensors of the wrist and fingers in the posterior compartment.',
      keywords: ['!radial', 'wrist drop|extensors|extension', 'posterior compartment|c5|c6|c7|c8|t1'],
      choices: ['Median nerve', 'Ulnar nerve', 'Radial nerve', 'Musculocutaneous nerve'],
      answerIndex: 2
    },
    {
      prompt: 'What deformity results from an ulnar nerve lesion, and why?',
      answer: 'Claw hand — hyperextension at the metacarpophalangeal joints with flexion at the interphalangeal joints of the ring and little fingers. The ulnar nerve supplies the interossei and the medial two lumbricals, which normally flex the MCPs and extend the IPs, so their loss leaves the long extensors and flexors unopposed.',
      keywords: [
        '!claw|claw hand', '!hyperextension|extended', 'metacarpophalangeal|mcp',
        '!flexion|flexed', 'interphalangeal|ip',
        '!interossei|lumbricals', 'ring|little finger|fourth|fifth|medial two'
      ],
      teachback: true
    },
    {
      prompt: 'Which five nerves are the terminal branches of the brachial plexus?',
      answer: 'Musculocutaneous, axillary, radial, median, and ulnar.',
      keywords: ['!musculocutaneous', '!axillary', '!radial', '!median', '!ulnar'],
      hint: 'Five — MARMU.'
    },
    {
      prompt: 'Which muscles make up the deep hip external rotators?',
      answer: 'Piriformis, superior gemellus, obturator internus, inferior gemellus, obturator externus, and quadratus femoris.',
      keywords: [
        '!piriformis', '!gemellus|superior gemellus|inferior gemellus',
        '!obturator internus|obturator', '!quadratus femoris'
      ],
      teachback: true,
      note: 'The sciatic nerve passes beneath — or in some people through — piriformis, which is the basis of piriformis syndrome.'
    }
  ]
});
