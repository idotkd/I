/* Musculoskeletal examination: MMT, ROM norms, end-feels, capsular patterns. */
PTContent.addDeck({
  id: 'msk-exam',
  name: 'MSK Examination',
  blurb: 'Manual muscle testing, goniometry norms, end-feels, capsular patterns.',
  cards: [

    {
      prompt: 'Describe a grade 3 on manual muscle testing.',
      answer: 'Full available range of motion against gravity, with no resistance tolerated. Graded "Fair".',
      keywords: ['!full range|full rom|complete range', '!against gravity|antigravity', 'no resistance|without resistance', 'fair'],
      hint: 'Think about what gravity is doing, and how much resistance they can take.'
    },
    {
      prompt: 'What distinguishes a grade 2 from a grade 3 on MMT?',
      answer: 'Grade 2 is full range with gravity eliminated — the limb is supported in a horizontal plane. Grade 3 is full range against gravity. The dividing line is whether they can move the segment against gravity at all.',
      keywords: ['!gravity eliminated|gravity minimized|gravity lessened', '!against gravity', 'full range|full rom', 'supported|horizontal plane|side lying'],
      hint: 'Position is the whole answer.'
    },
    {
      prompt: 'What does a grade 1 look like, and how do you confirm it?',
      answer: 'Trace. You see or palpate a contraction in the muscle belly or tendon, but it produces no joint movement in any position.',
      keywords: ['!trace', '!palpable|palpate|visible|see', 'contraction', 'no movement|no motion|no joint movement'],
      hint: 'Your hands do the detecting, not your eyes on the limb.'
    },
    {
      prompt: 'Walk through the difference between grades 4 and 5.',
      answer: 'Both take full range against gravity. Grade 4 (Good) holds against moderate resistance; grade 5 (Normal) holds against maximal resistance, compared to the uninvolved side.',
      keywords: ['full range|full rom', 'against gravity', '!moderate resistance', '!maximal resistance|maximum resistance|max resistance', 'good', 'normal', 'compare|uninvolved|contralateral'],
      teachback: true
    },
    {
      prompt: 'Name the three normal physiological end-feels and give an example of each.',
      answer: 'Soft — tissue approximation, like knee or elbow flexion. Firm — capsular or ligamentous stretch, like shoulder external rotation. Hard — bone on bone, like elbow extension.',
      keywords: [
        '!soft', 'tissue approximation|soft tissue', 'knee flexion|elbow flexion',
        '!firm', 'capsular|ligamentous|capsule', 'external rotation|shoulder',
        '!hard|bony', 'bone on bone|bone to bone', 'elbow extension'
      ],
      teachback: true,
      hint: 'Soft, firm, hard — and one example each.'
    },
    {
      prompt: 'A knee has a springy block end-feel. What does that suggest?',
      answer: 'A meniscal tear — a displaced fragment mechanically blocks the motion and rebounds when you push into it.',
      keywords: ['!meniscus|meniscal', 'tear', 'block|mechanical block', 'rebound|springy|bounce'],
      note: 'Contrast with a boggy or mushy end-feel, which points to joint effusion.'
    },
    {
      prompt: 'What does an empty end-feel tell you, and why does it matter clinically?',
      answer: 'The patient stops you because of pain before you reach any tissue resistance. It is a red flag — think acute inflammation, fracture, or neoplasm — and warrants referral rather than aggressive mobilisation.',
      keywords: ['!pain', 'no resistance|before resistance|stops', '!red flag|refer|referral|serious', 'inflammation|fracture|neoplasm|tumor|infection'],
      teachback: true
    },
    {
      prompt: 'Normal AAOS range for shoulder flexion, abduction, and external rotation.',
      answer: 'Flexion 0 to 180 degrees, abduction 0 to 180 degrees, external rotation 0 to 90 degrees.',
      keywords: ['!180', '!90', 'flexion', 'abduction', 'external rotation'],
      mode: 'recall'
    },
    {
      prompt: 'Normal range for hip flexion, and for knee flexion.',
      answer: 'Hip flexion 0 to 120 degrees with the knee flexed. Knee flexion 0 to 135 degrees.',
      keywords: ['!120', '!135', 'hip', 'knee'],
      hint: 'Both are three-digit numbers.'
    },
    {
      prompt: 'Normal ankle dorsiflexion and plantarflexion range.',
      answer: 'Dorsiflexion 0 to 20 degrees, plantarflexion 0 to 50 degrees.',
      keywords: ['!20', '!50', 'dorsiflexion', 'plantarflexion'],
      note: 'You need at least 10 degrees of dorsiflexion for normal gait, and closer to 20 for stairs and squatting.'
    },
    {
      prompt: 'What is the capsular pattern of the glenohumeral joint?',
      answer: 'External rotation is most limited, then abduction, then internal rotation.',
      keywords: ['!external rotation', '!abduction', '!internal rotation', 'most limited|greatest'],
      sequence: ['external', 'abduction', 'internal'],
      choices: [
        'Internal rotation, then abduction, then external rotation',
        'External rotation, then abduction, then internal rotation',
        'Abduction, then flexion, then external rotation',
        'Flexion, then extension, then rotation'
      ],
      answerIndex: 1
    },
    {
      prompt: 'Capsular pattern of the knee.',
      answer: 'Flexion is limited much more than extension.',
      keywords: ['!flexion', '!extension', 'more limited|greater|more than'],
      sequence: ['flexion', 'extension'],
      choices: [
        'Extension limited more than flexion',
        'Flexion limited more than extension',
        'Rotation limited more than flexion',
        'Flexion and extension equally limited'
      ],
      answerIndex: 1
    },
    {
      prompt: 'Capsular pattern of the hip.',
      answer: 'Internal rotation, flexion, and abduction are the most restricted; extension somewhat, external rotation least.',
      keywords: ['!internal rotation', 'flexion', 'abduction', 'external rotation|least'],
      sequence: ['internal', 'flexion', 'abduction'],
      hint: 'Rotation inward leads.'
    },
    {
      prompt: 'Explain the difference between a capsular and a non-capsular pattern of restriction.',
      answer: 'A capsular pattern is a predictable proportional loss across the joint\'s motions, caused by the whole capsule — arthritis, capsulitis, or prolonged immobilisation. A non-capsular pattern restricts motion in a way that does not fit that ratio, pointing to something local: internal derangement, a loose body, ligament adhesion, or extra-articular restriction.',
      keywords: [
        '!capsular', 'predictable|proportional|specific ratio|characteristic',
        'whole capsule|entire capsule|arthritis|capsulitis|immobilization',
        '!non capsular|noncapsular', 'internal derangement|loose body|adhesion|extra articular|ligament'
      ],
      teachback: true
    },
    {
      prompt: 'Your patient has pain that comes on with both active and passive motion in the same direction. What structure is implicated?',
      answer: 'A non-contractile, inert structure — capsule, ligament, bursa, or joint surface. Contractile lesions hurt on active motion and on resisted testing, but passive motion in the same direction relaxes the muscle and is comparatively pain-free.',
      keywords: ['!inert|non contractile|noncontractile', 'capsule|ligament|bursa|joint', 'contractile|muscle|tendon', 'resisted'],
      teachback: true,
      hint: 'Cyriax selective tissue tension.'
    },
    {
      prompt: 'What is the open-packed (loose-packed) position of the glenohumeral joint, and why do you use it?',
      answer: 'About 55 degrees of abduction with 30 degrees of horizontal adduction — the scapular plane. The capsule is at its most lax with the greatest joint play, so it is the position of choice for joint mobilisation and the most comfortable position when the joint is irritable.',
      keywords: ['!55|fifty five', '!30|thirty', 'abduction', 'horizontal adduction|scapular plane', '!lax|loose|slack|maximum joint play', 'mobilization|mobilisation|comfortable'],
      teachback: true
    },
    {
      prompt: 'What does the concave-convex rule predict for glenohumeral abduction?',
      answer: 'The convex humeral head moves on a concave glenoid, so the roll and the glide go in opposite directions: the head rolls superiorly and glides inferiorly. To gain abduction you mobilise with an inferior glide.',
      keywords: ['!convex', 'humeral head|humerus', 'concave|glenoid', '!opposite', 'roll superior|rolls up|superiorly', '!inferior glide|glides inferiorly|caudal glide'],
      teachback: true
    },
    {
      prompt: 'Define arthrokinematics versus osteokinematics.',
      answer: 'Osteokinematics is the gross movement of bones through cardinal planes — flexion, abduction, rotation — what you measure with a goniometer. Arthrokinematics is the accessory motion happening at the joint surfaces: roll, glide, and spin, which you cannot perform voluntarily.',
      keywords: [
        '!osteokinematic', 'bone|gross|cardinal plane|goniometer|flexion abduction',
        '!arthrokinematic', 'roll', 'glide|slide', 'spin', 'accessory|joint surface|involuntary'
      ],
      teachback: true
    }
  ]
});
