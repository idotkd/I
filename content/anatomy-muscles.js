PTV.registerDeck({
  id: 'anat',
  title: 'Muscle Anatomy & Innervation',
  category: 'Anatomy',
  cards: [
    { id:'cuff', tags:['shoulder'],
      q:'Name the four rotator cuff muscles and the action of each.',
      a:'Supraspinatus — abduction and it initiates abduction. Infraspinatus — external rotation. Teres minor — external rotation. Subscapularis — internal rotation. Together they compress and depress the humeral head to keep it centred in the glenoid.',
      key:['supraspinatus abduction|supraspinatus','infraspinatus external rotation|infraspinatus','teres minor','subscapularis internal rotation|subscapularis','compress|depress|stabiliz|centre|center'] },

    { id:'supraspinatus', tags:['shoulder'],
      q:'Give the origin, insertion, and innervation of supraspinatus.',
      a:'Origin — supraspinous fossa of the scapula. Insertion — greater tubercle of the humerus, the superior facet. Innervation — suprascapular nerve, C5–C6.',
      key:['supraspinous fossa','greater tubercle|greater tuberosity','suprascapular','c5|c6'] },

    { id:'subscap', tags:['shoulder'],
      q:'Give the origin, insertion, and innervation of subscapularis.',
      a:'Origin — subscapular fossa on the anterior scapula. Insertion — lesser tubercle of the humerus. Innervation — upper and lower subscapular nerves, C5–C6.',
      key:['subscapular fossa|anterior scapula','lesser tubercle|lesser tuberosity','subscapular nerve|upper and lower subscapular','c5|c6'] },

    { id:'deltoid', tags:['shoulder'],
      q:'What are the three parts of the deltoid, their actions, and the innervation?',
      a:'Anterior — flexion and internal rotation. Middle — abduction. Posterior — extension and external rotation. All are supplied by the axillary nerve, C5–C6.',
      key:['anterior flexion|flexion internal rotation','middle abduction|abduction','posterior extension|extension external rotation','axillary','c5|c6'] },

    { id:'serratus', tags:['scapula'],
      q:'What does serratus anterior do, what innervates it, and what happens if that nerve is injured?',
      a:'It protracts and upwardly rotates the scapula and holds it against the thorax. Long thoracic nerve, C5–C7. Injury causes medial scapular winging and loss of overhead reach.',
      key:['protraction|protract','upward rotation|upwardly rotate','long thoracic','c5|c6|c7','winging|wing'] },

    { id:'rhomboids', tags:['scapula'],
      q:'What do the rhomboids do and what innervates them?',
      a:'They retract, elevate, and downwardly rotate the scapula. Dorsal scapular nerve, C4–C5.',
      key:['retraction|retract','downward rotation|downwardly rotate','elevat','dorsal scapular','c4|c5'] },

    { id:'lat', tags:['shoulder'],
      q:'Give the actions and innervation of latissimus dorsi.',
      a:'Extension, adduction, and internal rotation of the shoulder — plus it depresses the shoulder girdle, which is what lets someone lift their body in a transfer. Thoracodorsal nerve, C6–C8.',
      key:['extension','adduction','internal rotation','thoracodorsal','c6|c7|c8'] },

    { id:'biceps', tags:['elbow'],
      q:'Give the origins, actions, and innervation of biceps brachii.',
      a:'Long head from the supraglenoid tubercle, short head from the coracoid process; it inserts on the radial tuberosity. It flexes the elbow and is the primary supinator, and it assists shoulder flexion. Musculocutaneous nerve, C5–C6.',
      key:['supraglenoid tubercle|supraglenoid','coracoid','radial tuberosity','elbow flexion|flexion','supination','musculocutaneous','c5|c6'] },

    { id:'triceps', tags:['elbow'],
      q:'What is the action and innervation of triceps brachii, and why does it matter in a C7 spinal cord injury?',
      a:'Elbow extension, supplied by the radial nerve, C6–C8, primarily C7. C7 is the key level for independent transfers and pressure relief because triceps allows the person to push up and lock the elbow.',
      key:['elbow extension','radial','c7|c6|c8','transfer|push up|pressure relief|independen'] },

    { id:'psoas', tags:['hip'],
      q:'Give the origin, insertion, action, and innervation of psoas major.',
      a:'Origin — the bodies and transverse processes of T12 through L5. Insertion — lesser trochanter of the femur. Action — hip flexion, and it stabilises the lumbar spine. Innervation — the lumbar plexus directly, L1–L3.',
      key:['t12|l1|lumbar vertebrae|transverse process','lesser trochanter','hip flexion','lumbar plexus|l1|l2|l3'] },

    { id:'piriformis', tags:['hip'],
      q:'What does piriformis do, and why does its action change with hip position?',
      a:'From neutral it externally rotates the hip. Past about 60–90° of hip flexion its line of pull shifts and it becomes an internal rotator and abductor. The sciatic nerve runs beneath or through it, which is the basis of piriformis syndrome.',
      key:['external rotation|externally rotate','flexion|60|90|flexed hip','internal rotation abduction|becomes internal rotator|abduction','sciatic'] },

    { id:'hamstrings', tags:['knee'],
      q:'Name the hamstrings, their two actions, and their innervation — including the exception.',
      a:'Semimembranosus, semitendinosus, and biceps femoris. They extend the hip and flex the knee. All are supplied by the tibial division of the sciatic nerve except the short head of biceps femoris, which comes from the common fibular division.',
      key:['semimembranosus','semitendinosus','biceps femoris','hip extension','knee flexion','tibial|sciatic','short head|common fibular|common peroneal'] },

    { id:'quads', tags:['knee'],
      q:'Name the four quadriceps and say which one crosses two joints.',
      a:'Rectus femoris, vastus lateralis, vastus medialis, and vastus intermedius. Rectus femoris is the two-joint muscle — it originates on the anterior inferior iliac spine, so it flexes the hip as well as extending the knee. Femoral nerve, L2–L4.',
      key:['rectus femoris','vastus lateralis','vastus medialis','vastus intermedius','two joint|crosses two|hip and knee|biarticular','anterior inferior iliac spine|aiis','femoral'] },

    { id:'popliteus', tags:['knee'],
      q:'What is the specific role of popliteus?',
      a:'It unlocks the knee from full extension by internally rotating the tibia on the femur — or externally rotating the femur on a fixed tibia — reversing the screw-home mechanism so flexion can begin.',
      key:['unlock','internal rotation tibia|rotate tibia|internally rotate','screw home|screw-home','begin flexion|initiate flexion'] },

    { id:'screw-home', tags:['knee'],
      q:'Describe the screw-home mechanism.',
      a:'In the last 30° of knee extension in an open chain, the tibia externally rotates about 10° on the femur, locking the joint into its close-packed position so it can be held without muscular effort.',
      key:['last 30|final 30|terminal extension','tibia external rotation|externally rotates|lateral rotation','close packed|locked|lock'] },

    { id:'tib-post', tags:['ankle'],
      q:'What does tibialis posterior do, what innervates it, and what happens when it fails?',
      a:'It plantarflexes and inverts the foot and is the primary dynamic support of the medial longitudinal arch. Tibial nerve, L4–L5. Failure produces acquired flatfoot — arch collapse with hindfoot valgus and a "too many toes" sign.',
      key:['plantarflexion|plantarflex','inversion|invert','medial longitudinal arch|arch','tibial nerve','flatfoot|pes planus|arch collapse|too many toes'] },

    { id:'fibularis', tags:['ankle'],
      q:'What do fibularis longus and brevis do, and what nerve supplies them?',
      a:'They evert the foot and assist plantarflexion; fibularis longus also supports the transverse arch. Superficial fibular, or superficial peroneal, nerve, L5–S1.',
      key:['eversion|evert','plantarflexion|assist plantarflex','superficial fibular|superficial peroneal','l5|s1'] },

    { id:'foot-drop', tags:['ankle','nerve'],
      q:'Which nerve injury causes foot drop, and what gait pattern results?',
      a:'Common fibular, or common peroneal, nerve — most often compressed at the fibular head. It denervates the dorsiflexors, producing a steppage gait with exaggerated hip and knee flexion, or a foot slap at initial contact.',
      key:['common fibular|common peroneal','fibular head|fibular neck|head of fibula','dorsiflex','steppage|high stepping|foot slap'] },

    { id:'carpal-tunnel-contents', tags:['wrist','nerve'],
      q:'What passes through the carpal tunnel?',
      a:'The median nerve plus nine flexor tendons — four flexor digitorum superficialis, four flexor digitorum profundus, and flexor pollicis longus. The ulnar nerve does not; it runs through Guyon\'s canal.',
      key:['median nerve','nine tendons|9 tendons|flexor tendons','flexor digitorum superficialis|superficialis','flexor digitorum profundus|profundus','flexor pollicis longus','ulnar not|guyon|not the ulnar'] },

    { id:'erb-klumpke', tags:['nerve'],
      q:'Contrast Erb\'s palsy with Klumpke\'s palsy.',
      a:'Erb\'s involves the upper trunk, C5–C6, from excessive head-shoulder separation; the arm hangs adducted and internally rotated with the forearm pronated — the waiter\'s tip position. Klumpke\'s involves the lower trunk, C8–T1, from traction on an abducted arm, and produces intrinsic hand weakness with a claw hand.',
      key:['erb upper trunk|upper trunk|c5 c6','waiter tip|adducted internally rotated pronated','klumpke lower trunk|lower trunk|c8 t1','hand intrinsic|claw hand|intrinsics'] },

    { id:'lumbrical', tags:['hand'],
      q:'What is the action of the lumbricals, and how are they innervated?',
      a:'They flex the metacarpophalangeal joints and extend the interphalangeal joints. The two radial lumbricals are median-innervated; the two ulnar lumbricals are ulnar-innervated.',
      key:['flex metacarpophalangeal|mcp flexion|flex mcp','extend interphalangeal|ip extension|extend ip','median|radial two|lateral two','ulnar'] },

    { id:'core', tags:['trunk'],
      q:'Which muscles make up the deep local stabilising system of the lumbar spine?',
      a:'Transversus abdominis, the lumbar multifidus, the diaphragm, and the pelvic floor. They co-contract to raise intra-abdominal pressure and stiffen the segment before limb movement begins.',
      key:['transversus abdominis','multifidus','diaphragm','pelvic floor','intra abdominal pressure|feed forward|anticipatory|before movement'] }
  ]
});
