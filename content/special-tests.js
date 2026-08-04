PTV.registerDeck({
  id: 'special',
  title: 'Special Tests',
  category: 'Musculoskeletal',
  cards: [
    { id:'lachman', tags:['knee'],
      q:'Describe the Lachman test — position, what you do, and a positive finding.',
      a:'Knee at 20–30° of flexion. Stabilise the femur with one hand and pull the tibia anteriorly with the other. Positive is excessive anterior translation with a soft or absent end-feel, indicating an ACL tear. It is the most sensitive and specific manual test for the ACL.',
      key:['20|30|20 to 30|slight flexion','anterior translation|pull tibia anterior|anterior glide','soft end feel|absent end point|mushy|no end point','anterior cruciate ligament'] },

    { id:'mcmurray', tags:['knee'],
      q:'How is McMurray\'s test performed and what does a positive mean?',
      a:'Supine with the knee fully flexed. Externally rotate the tibia and extend the knee to test the medial meniscus; internally rotate and extend to test the lateral meniscus. A palpable click or reproduced pain along the joint line is positive.',
      key:['supine','full flexion|fully flexed','external rotation medial|medial external','internal rotation lateral|lateral internal','click|pop|joint line pain'] },

    { id:'valgus-varus', tags:['knee'],
      q:'How do you stress the MCL and LCL, and why test at both 0° and 30° of knee flexion?',
      a:'Valgus stress loads the MCL, varus stress loads the LCL. At 30° the collateral is isolated; laxity at full extension also implicates the cruciates and the posterior capsule, which means a more severe injury.',
      key:['valgus medial collateral ligament|valgus mcl','varus lateral collateral ligament|varus lcl','30 isolate|30 degrees isolat|isolate collateral','0 extension cruciate|full extension capsule|extension more severe|capsule cruciate'] },

    { id:'sag-sign', tags:['knee'],
      q:'What is the posterior sag sign and what does it indicate?',
      a:'Supine with hip at 45° and knee at 90°; the tibial tuberosity drops posteriorly relative to the other side under gravity. It indicates a PCL tear, and it can produce a false positive anterior drawer.',
      key:['supine','90 knee|knee 90|hip 45','drops posteriorly|tibia drops|posterior sag|posterior translation','posterior cruciate ligament'] },

    { id:'neer-hawkins', tags:['shoulder'],
      q:'Contrast Neer\'s test with Hawkins-Kennedy.',
      a:'Neer\'s — the arm is internally rotated and passively forced into full flexion, jamming the greater tuberosity under the acromion. Hawkins-Kennedy — the shoulder is at 90° flexion with the elbow at 90°, then passively internally rotated. Both reproduce pain in subacromial impingement; both are sensitive but not specific.',
      key:['neer internal rotation flexion|forced flexion|passive flexion','hawkins 90|90 flexion internal rotation|internal rotation','subacromial impingement|impingement','sensitive not specific|not specific'] },

    { id:'empty-can', tags:['shoulder'],
      q:'Describe the empty can, or Jobe, test.',
      a:'Arm at 90° of abduction in the scapular plane, internally rotated with the thumb pointing down, then resist downward pressure. Pain or weakness suggests a supraspinatus tear or impingement.',
      key:['90 abduction|90 degrees','scapular plane|scaption','internal rotation|thumb down|thumbs down','resist|downward pressure','supraspinatus'] },

    { id:'drop-arm', tags:['shoulder'],
      q:'What is the drop arm test and what does a positive result tell you?',
      a:'Passively abduct the arm to 90° and ask the patient to lower it slowly. If the arm drops suddenly or they cannot control the descent, it suggests a full-thickness rotator cuff tear, usually supraspinatus. It is specific but not sensitive.',
      key:['abduct 90|90 degrees|passively abduct','lower slowly|control descent|slowly lower','drops|cannot control|falls','full thickness|rotator cuff tear|supraspinatus tear','specific'] },

    { id:'lift-off', tags:['shoulder'],
      q:'What does the lift-off test assess and how is it done?',
      a:'Subscapularis. The dorsum of the hand rests on the low back and the patient lifts it away from the body against resistance; inability to lift off is positive.',
      key:['subscapularis','hand on back|low back|behind back|lumbar','lift away|lift off|off the back'] },

    { id:'apprehension-relocation', tags:['shoulder'],
      q:'Explain the apprehension and relocation tests.',
      a:'Supine, shoulder at 90° abduction, apply external rotation — apprehension or a sense the shoulder will dislodge is positive for anterior instability. Then apply a posterior force to the humeral head; if the apprehension resolves, the relocation test confirms anterior instability.',
      key:['90 abduction|abduct 90','external rotation','apprehension|feeling of dislocation|guarding','posterior force|posterior pressure|push back','anterior instability'] },

    { id:'speeds-yergason', tags:['shoulder'],
      q:'Compare Speed\'s test and Yergason\'s test.',
      a:'Speed\'s — elbow extended and forearm supinated, resist shoulder flexion at about 90°; pain in the bicipital groove is positive. Yergason\'s — elbow at 90°, resist supination and external rotation; pain or tendon subluxation is positive. Both point to biceps long head tendinopathy; Yergason\'s also tests the transverse humeral ligament.',
      key:['speed resist flexion|resisted flexion|elbow extended supinated','yergason resisted supination|resist supination|supination external rotation','bicipital groove|biceps|long head','transverse humeral ligament|transverse ligament'] },

    { id:'faber', tags:['hip'],
      q:'What is the FABER or Patrick test — what does each letter mean, and what does a positive suggest?',
      a:'Flexion, ABduction, External Rotation — the ankle rests on the opposite knee in a figure-four and the tested knee is lowered. Anterior groin pain suggests hip joint pathology; posterior pain suggests the sacroiliac joint.',
      key:['flexion abduction external rotation|flexion abduction lateral rotation','figure four|figure 4|ankle on knee','groin pain hip|anterior hip|hip pathology','posterior sacroiliac joint|si joint|sacroiliac'] },

    { id:'fadir', tags:['hip'],
      q:'What is the FADIR test and what is it screening for?',
      a:'Flexion, ADduction, Internal Rotation of the hip. Reproduction of anterior groin pain is positive for femoroacetabular impingement or a labral tear.',
      key:['flexion adduction internal rotation','groin pain|anterior pain','femoroacetabular impingement|impingement|labral tear|labrum'] },

    { id:'thomas', tags:['hip'],
      q:'What does the Thomas test measure, and how do you tell rectus femoris tightness from iliopsoas tightness?',
      a:'Hip flexor length. Supine at the table edge, hold one knee to the chest and let the other leg hang. If the thigh stays off the table, the iliopsoas is tight. If the thigh lowers but the knee cannot flex past about 45°, the rectus femoris is tight.',
      key:['hip flexor length|hip flexor tightness','supine|knee to chest','thigh off table iliopsoas|thigh raised iliopsoas|iliopsoas','knee extend rectus femoris|knee cannot flex rectus|rectus femoris'] },

    { id:'trendelenburg', tags:['hip'],
      q:'What is a positive Trendelenburg sign, and which muscle is implicated?',
      a:'Standing on one leg, the pelvis drops on the unsupported swing side. It implicates the gluteus medius on the stance side — the weak side is the leg being stood on.',
      key:['single leg stance|standing one leg','pelvis drops|hip drops','opposite side|unsupported side|swing side|contralateral','gluteus medius','stance leg|stance side|weight bearing side'] },

    { id:'ober', tags:['hip'],
      q:'Describe Ober\'s test.',
      a:'Side-lying on the uninvolved side. Abduct and extend the top hip with the knee at 90° or straight, then let it drop. Failure to adduct below horizontal is positive for iliotibial band or tensor fasciae latae tightness.',
      key:['side lying|sidelying','abduct extend|abduction extension','let it drop|lower|adduct','iliotibial band|it band|tensor fasciae latae'] },

    { id:'slr', tags:['spine'],
      q:'How is the straight leg raise performed and what range is considered positive for radicular pain?',
      a:'Supine, raise the straight leg with the ankle relaxed. Reproduction of radiating pain below the knee between roughly 30° and 70° is positive for lumbar nerve root irritation, most often L5 or S1. Below 30° is more likely non-neural; beyond 70° is usually hamstring or joint.',
      key:['supine','straight leg|knee extended','30 to 70|30|70','below the knee|radiating|radicular','nerve root|sciatic|l5|s1'] },

    { id:'slump', tags:['spine'],
      q:'What sequence makes up the slump test?',
      a:'Sitting, slump the thoracolumbar spine, then flex the neck, then extend the knee, then dorsiflex the ankle. Reproduction of the patient\'s radicular symptoms is positive; releasing neck flexion should relieve it, which confirms a neural source.',
      key:['sitting|seated','slump|thoracic flexion|spinal flexion','neck flexion|cervical flexion','knee extension|extend knee','dorsiflexion','release neck|relieved|neural'] },

    { id:'spurling', tags:['spine'],
      q:'Describe Spurling\'s test.',
      a:'Sitting, extend and side-bend the cervical spine toward the involved side, then apply gentle axial compression. Reproduction of radiating arm pain is positive for cervical nerve root compression. It is specific but not very sensitive.',
      key:['extension side bend|extend side bend|lateral flexion extension','toward involved side|same side|ipsilateral','axial compression|overpressure|compress','radiating arm|radicular|nerve root','specific'] },

    { id:'crossed-slr', tags:['spine'],
      q:'What is the crossed straight leg raise and why does it matter?',
      a:'Raising the uninvolved leg reproduces pain in the involved leg. It is highly specific for a large central disc herniation, though not sensitive.',
      key:['uninvolved leg|opposite leg|other leg|well leg','pain in involved|symptomatic side|affected leg','specific','disc herniation|disc|herniation'] },

    { id:'thompson', tags:['ankle'],
      q:'What is the Thompson test?',
      a:'Prone with the foot off the table, squeeze the calf. Absence of plantarflexion is positive for a complete Achilles tendon rupture.',
      key:['prone','squeeze calf|squeeze gastroc|compress calf','no plantarflexion|absent plantarflexion|foot does not move','achilles rupture|achilles tendon rupture'] },

    { id:'ankle-anterior-drawer', tags:['ankle'],
      q:'Which ligament does the ankle anterior drawer test, and how is it positioned?',
      a:'The anterior talofibular ligament. The ankle sits in about 20° of plantarflexion; stabilise the tibia and draw the calcaneus and talus forward. Excess translation or a clunk is positive.',
      key:['anterior talofibular ligament','plantarflexion|20|slight plantarflexion','draw forward|anterior translation|pull calcaneus'] },

    { id:'phalen-tinel', tags:['wrist'],
      q:'Compare Phalen\'s test and Tinel\'s sign at the wrist.',
      a:'Phalen\'s — hold the wrists in full flexion, backs of the hands together, for about 60 seconds; tingling in the median distribution is positive. Tinel\'s — tap over the carpal tunnel; a positive reproduces paraesthesia into the thumb, index, middle, and radial half of the ring finger. Both suggest carpal tunnel syndrome.',
      key:['phalen wrist flexion|full flexion|flexed wrists','60 seconds|one minute|60','tinel tap|tapping|percussion','median nerve|median distribution','carpal tunnel'] },

    { id:'finkelstein', tags:['wrist'],
      q:'What does Finkelstein\'s test identify?',
      a:'De Quervain\'s tenosynovitis. The thumb is tucked into a fist and the wrist is ulnarly deviated; pain over the radial styloid, at the abductor pollicis longus and extensor pollicis brevis tendons, is positive.',
      key:['de quervain|dequervain|tenosynovitis','thumb in fist|tuck thumb|grasp thumb','ulnar deviation','radial styloid|abductor pollicis longus|extensor pollicis brevis'] }
  ]
});
