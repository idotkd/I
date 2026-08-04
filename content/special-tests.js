/* Special tests by region: shoulder, elbow/wrist, hip, knee, ankle, spine. */
PTContent.addDeck({
  id: 'special-tests',
  name: 'Special Tests',
  blurb: 'What each test stresses, how you perform it, and what a positive means.',
  cards: [

    {
      prompt: 'Describe the Lachman test and what a positive finding indicates.',
      answer: 'With the knee at 20 to 30 degrees of flexion, stabilise the femur and draw the tibia anteriorly. Excessive anterior translation with a soft or absent end-point is positive for an anterior cruciate ligament tear. It is the most sensitive and reliable clinical test for the ACL.',
      keywords: [
        '!20|30|twenty|thirty', 'flexion',
        '!anterior|anteriorly|forward', 'tibia|shin', 'femur|stabilize|stabilise',
        '!acl|anterior cruciate', '!soft end point|soft endpoint|no end point|mushy',
        'sensitive|most sensitive|reliable'
      ],
      teachback: true
    },
    {
      prompt: 'Why is the Lachman preferred over the anterior drawer for the ACL?',
      answer: 'At 20 to 30 degrees the hamstrings cannot guard as effectively and the meniscus does not wedge against the femoral condyles, so there is less false negative. At the 90 degrees used for the anterior drawer, hamstring spasm and meniscal blocking mask translation, and it is also more painful acutely.',
      keywords: ['!hamstring', 'guard|spasm|contract', '!meniscus|meniscal', 'wedge|block', '!90|ninety', 'false negative|less sensitive', 'pain|acute'],
      teachback: true
    },
    {
      prompt: 'How do you perform a valgus stress test at the knee, and why do you test at both 0 and 30 degrees?',
      answer: 'Apply a valgus force to the knee while stabilising the ankle. At 30 degrees of flexion the test isolates the medial collateral ligament. At 0 degrees the posterior capsule and cruciates also resist, so laxity in full extension indicates a more serious multi-structure injury.',
      keywords: [
        '!valgus', '!30|thirty', '!medial collateral|mcl',
        '!0|zero|full extension', 'posterior capsule|capsule', 'cruciate|acl|pcl',
        'serious|major|multiple structures'
      ],
      teachback: true
    },
    {
      prompt: 'What does McMurray\'s test assess, and what makes it positive?',
      answer: 'The menisci. Flex the knee fully, then extend while applying rotation and a varus or valgus force. A palpable or audible click with pain along the joint line is positive. External rotation with valgus stresses the medial meniscus; internal rotation with varus stresses the lateral.',
      keywords: ['!meniscus|meniscal|menisci', '!click|clunk|pop', '!joint line', 'pain', 'rotation|rotate', 'flex|extend|extension'],
      teachback: true
    },
    {
      prompt: 'Name two tests for subacromial impingement and describe one.',
      answer: 'Neer and Hawkins-Kennedy. For Neer, stabilise the scapula and passively force the internally rotated arm into full flexion, compressing the supraspinatus under the acromion. For Hawkins-Kennedy, flex the shoulder and elbow to 90 degrees and passively internally rotate.',
      keywords: ['!neer', '!hawkins|hawkins kennedy', '!impingement|subacromial', 'internal rotation|internally rotated', 'flexion|forward flexion', '90|ninety', 'supraspinatus|acromion'],
      teachback: true
    },
    {
      prompt: 'Which rotator cuff muscle does the empty can — Jobe — test isolate, and how do you position the arm?',
      answer: 'Supraspinatus. Abduct to 90 degrees in the scapular plane, about 30 degrees forward of the frontal plane, then internally rotate so the thumb points down, and resist. Pain or weakness is positive.',
      keywords: ['!supraspinatus', '!90|ninety', 'abduction|abduct', 'scapular plane|30|thirty degrees', '!internal rotation|thumb down|thumbs down', 'pain|weakness'],
      teachback: true
    },
    {
      prompt: 'What does a positive lift-off test indicate?',
      answer: 'Subscapularis weakness or tear. The hand is placed behind the back on the lumbar spine and the patient tries to lift it away — inability to do so is positive.',
      keywords: ['!subscapularis', 'weakness|tear', 'behind the back|lumbar|low back', 'lift|lift off'],
      choices: ['Supraspinatus tear', 'Subscapularis tear', 'Infraspinatus tear', 'Long head of biceps rupture'],
      answerIndex: 1
    },
    {
      prompt: 'Describe the apprehension and relocation tests for the shoulder.',
      answer: 'Supine, abduct to 90 degrees and externally rotate. Apprehension — a look of alarm or guarding rather than simply pain — is positive for anterior glenohumeral instability. Then apply a posterior force on the humeral head; if the apprehension resolves, the relocation test confirms it.',
      keywords: [
        '!90|ninety', '!external rotation|externally rotate', 'abduction|abduct', 'supine',
        '!apprehension|guarding|alarm', '!anterior instability|anterior|instability',
        '!posterior force|posterior|relocation', 'resolves|relieved|reduced'
      ],
      teachback: true
    },
    {
      prompt: 'What is the Thomas test and what does it measure?',
      answer: 'Supine at the end of the table, the patient holds one knee to the chest to flatten the lumbar spine. If the opposite thigh rises off the table, the iliopsoas is tight. If the knee extends, rectus femoris is tight. Abduction of that thigh suggests a tight iliotibial band.',
      keywords: ['!hip flexor|iliopsoas|psoas', '!rectus femoris', 'thigh rises|off the table|lifts', 'knee extends|knee extension', 'lumbar|flatten|knee to chest', 'it band|iliotibial'],
      teachback: true
    },
    {
      prompt: 'Describe the Ober test.',
      answer: 'Side-lying on the uninvolved side, the examiner abducts and extends the top hip with the knee at 90 degrees or straight, then lowers the leg toward the table. Failure to adduct below horizontal is positive for iliotibial band or tensor fasciae latae tightness.',
      keywords: ['!side lying|sidelying|side ly', '!iliotibial|it band|tfl|tensor fasciae latae', 'abduct|extend', 'adduct|lower|drop', 'table|horizontal'],
      teachback: true
    },
    {
      prompt: 'What does a positive Trendelenburg sign look like, and which muscle is at fault?',
      answer: 'In single-leg stance the pelvis drops on the unsupported, non-stance side. The fault is in the gluteus medius of the stance leg, innervated by the superior gluteal nerve.',
      keywords: ['!pelvis drops|drop|dips', '!opposite|contralateral|unsupported|non stance|swing side', '!gluteus medius|glute med|hip abductor', 'stance|standing leg', 'superior gluteal'],
      teachback: true,
      hint: 'The side that drops is not the side that is weak.'
    },
    {
      prompt: 'What does the FADIR test screen for?',
      answer: 'Femoroacetabular impingement, particularly anterior or cam-type, and it can also provoke a labral tear. Flexion, adduction, and internal rotation of the hip reproduce groin pain.',
      keywords: ['!femoroacetabular|fai|impingement', 'labral|labrum', '!flexion', '!adduction', '!internal rotation', 'groin'],
      choices: ['Sacroiliac dysfunction', 'Femoroacetabular impingement or labral tear', 'Gluteus medius tendinopathy', 'Hip flexor strain'],
      answerIndex: 1
    },
    {
      prompt: 'Describe the straight leg raise and what a true positive looks like.',
      answer: 'Supine, passively raise the straight leg. Reproduction of radicular pain below the knee between roughly 30 and 70 degrees is positive for lumbar nerve root irritation or disc herniation. Pain only in the hamstring or above the knee is muscular, not neural.',
      keywords: [
        '!30|thirty', '!70|seventy', '!radicular|radiating|below the knee|leg pain',
        '!nerve root|disc|herniation|sciatic', 'supine', 'straight|passive', 'hamstring|tightness'
      ],
      teachback: true
    },
    {
      prompt: 'What does a positive crossed straight leg raise mean, and why is it valuable?',
      answer: 'Raising the uninvolved leg reproduces pain in the involved leg. It is far less sensitive than the standard SLR but highly specific for a disc herniation, so a positive strongly rules the diagnosis in.',
      keywords: ['!uninvolved|opposite|unaffected|other leg', '!involved|affected|symptomatic', '!specific|highly specific|rules in', '!disc herniation|disc|herniation', 'less sensitive'],
      teachback: true
    },
    {
      prompt: 'Describe Spurling\'s test.',
      answer: 'Extend, side-bend, and rotate the cervical spine toward the symptomatic side, then apply axial compression. Reproduction of radicular symptoms down that arm is positive for cervical nerve root compression.',
      keywords: ['!extension|extend', '!side bend|lateral flexion|sidebend', '!rotation|rotate', '!compression|axial|overpressure', '!radicular|radiating|arm', 'cervical|nerve root|radiculopathy', 'same side|ipsilateral|toward'],
      teachback: true
    },
    {
      prompt: 'What is Thompson\'s test?',
      answer: 'Prone with the foot off the table, squeeze the calf. Absence of passive plantarflexion is positive for a complete Achilles tendon rupture.',
      keywords: ['!squeeze|compress', '!calf|gastrocnemius|gastroc', '!plantarflexion|plantar flexion', '!achilles', 'rupture|tear', 'prone', 'absent|no movement'],
      teachback: true
    },
    {
      prompt: 'Which ligament does the anterior drawer test of the ankle assess?',
      answer: 'The anterior talofibular ligament — the most commonly injured ligament in a lateral ankle sprain.',
      keywords: ['!anterior talofibular|atfl', 'lateral|inversion sprain', 'most common|commonly injured'],
      choices: ['Calcaneofibular ligament', 'Deltoid ligament', 'Anterior talofibular ligament', 'Posterior talofibular ligament'],
      answerIndex: 2
    },
    {
      prompt: 'State the Ottawa ankle rules.',
      answer: 'Image the ankle if there is pain in the malleolar zone plus either bony tenderness at the posterior edge or tip of either malleolus, or inability to bear weight for four steps both immediately and in the department. For the foot, the same applies with tenderness at the base of the fifth metatarsal or the navicular.',
      keywords: [
        '!malleolus|malleolar', '!posterior edge|tip|distal 6 cm',
        '!weight bear|bear weight|weightbear', '!4|four steps|four',
        'fifth metatarsal|5th metatarsal|base of the fifth', 'navicular'
      ],
      teachback: true,
      note: 'Highly sensitive, so a negative confidently rules out fracture and avoids unnecessary imaging.'
    },
    {
      prompt: 'Name two tests for carpal tunnel syndrome and what they provoke.',
      answer: 'Phalen\'s — holding the wrists in full flexion for 60 seconds — and Tinel\'s — tapping over the carpal tunnel. Both are positive if they reproduce tingling or paraesthesia in the median nerve distribution: thumb, index, middle, and the radial half of the ring finger.',
      keywords: ['!phalen', '!tinel', '!median', 'flexion|60|sixty seconds', 'tap|percussion|tapping', 'tingling|paresthesia|paraesthesia|numbness', 'thumb|index|middle'],
      teachback: true
    },
    {
      prompt: 'What is Finkelstein\'s test and what condition does it identify?',
      answer: 'The patient makes a fist over the flexed thumb and the examiner deviates the wrist ulnarly. Pain over the radial styloid is positive for de Quervain\'s tenosynovitis, affecting abductor pollicis longus and extensor pollicis brevis.',
      keywords: ['!ulnar deviation|ulnarly|ulnar', '!thumb', 'fist', '!de quervain|dequervain|tenosynovitis', 'radial styloid|radial', 'abductor pollicis longus|extensor pollicis brevis'],
      teachback: true
    }
  ]
});
