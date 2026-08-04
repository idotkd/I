registerDeck({
  id: 'muscles',
  name: 'Muscle Anatomy — Origin, Insertion, Action, Nerve',
  short: 'Muscles',
  cards: [

    { id: 'supraspinatus', cue: 'Shoulder | Cuff',
      q: 'Supraspinatus — origin, insertion, action, nerve.',
      a: 'Origin the supraspinous fossa of the scapula. Insertion the superior facet of the greater tubercle. Action initiates and assists shoulder abduction and compresses the humeral head into the glenoid. Nerve the suprascapular nerve, C5 and C6.',
      key: ['supraspinous fossa', 'greater tubercle|greater tuberosity', 'abduction', 'compress|stabilise the head|depress the head', 'suprascapular', 'C5|C6'] },

    { id: 'infraspinatus', cue: 'Shoulder | Cuff',
      q: 'Infraspinatus — origin, insertion, action, nerve.',
      a: 'Origin the infraspinous fossa of the scapula. Insertion the middle facet of the greater tubercle. Action external rotation of the shoulder with posterior stabilisation of the humeral head. Nerve the suprascapular nerve, C5 and C6.',
      key: ['infraspinous fossa', 'greater tubercle|greater tuberosity', 'external rotation', 'suprascapular', 'C5|C6'] },

    { id: 'teres-minor', cue: 'Shoulder | Cuff',
      q: 'Teres minor — origin, insertion, action, nerve.',
      a: 'Origin the upper lateral border of the scapula. Insertion the inferior facet of the greater tubercle. Action external rotation and adduction with posterior stabilisation. Nerve the axillary nerve, C5 and C6.',
      key: ['lateral border of the scapula', 'greater tubercle|greater tuberosity', 'external rotation', 'axillary', 'C5|C6'],
      note: 'The only rotator cuff muscle supplied by the axillary nerve — that is why it is often spared in suprascapular nerve entrapment.' },

    { id: 'subscapularis', cue: 'Shoulder | Cuff',
      q: 'Subscapularis — origin, insertion, action, nerve.',
      a: 'Origin the subscapular fossa on the anterior surface of the scapula. Insertion the lesser tubercle. Action internal rotation with anterior stabilisation of the humeral head. Nerve the upper and lower subscapular nerves, C5 and C6.',
      key: ['subscapular fossa', 'lesser tubercle|lesser tuberosity', 'internal rotation', 'subscapular nerve', 'C5|C6'] },

    { id: 'deltoid', cue: 'Shoulder',
      q: 'Deltoid — origin, insertion, action by part, nerve.',
      a: 'Origin the lateral third of the clavicle, the acromion, and the spine of the scapula. Insertion the deltoid tuberosity of the humerus. Anterior fibres flex and internally rotate, middle fibres abduct, posterior fibres extend and externally rotate. Nerve the axillary nerve, C5 and C6.',
      key: ['clavicle|acromion|spine of the scapula', 'deltoid tuberosity', 'abduction', 'flexion|internal rotation', 'extension|external rotation', 'axillary', 'C5|C6'] },

    { id: 'serratus', cue: 'Scapula',
      q: 'Serratus anterior — origin, insertion, action, nerve.',
      a: 'Origin the outer surfaces of ribs one to eight or nine. Insertion the anterior surface of the medial border of the scapula. Action protraction and upward rotation of the scapula, and holding the scapula against the thorax. Nerve the long thoracic nerve, C5 to C7.',
      key: ['ribs|first eight ribs', 'medial border of the scapula|anterior scapula', 'protraction', 'upward rotation', 'long thoracic', 'C5|C6|C7'] },

    { id: 'trapezius', cue: 'Scapula',
      q: 'Trapezius — describe the three parts and the nerve supply.',
      a: 'Upper fibres run from the occiput and ligamentum nuchae to the lateral clavicle and elevate and upwardly rotate the scapula. Middle fibres run from C7 to T3 to the acromion and spine of the scapula and retract. Lower fibres run from T4 to T12 to the medial spine of the scapula and depress and upwardly rotate. Nerve the spinal accessory nerve, cranial nerve eleven.',
      key: ['occiput|ligamentum nuchae', 'elevation', 'retraction', 'depression', 'upward rotation', 'spinal accessory|cranial nerve eleven|CN XI'] },

    { id: 'rhomboids', cue: 'Scapula',
      q: 'Rhomboid major and minor — origin, insertion, action, nerve.',
      a: 'Origin the spinous processes of C7 through T5. Insertion the medial border of the scapula. Action retraction, elevation, and downward rotation of the scapula. Nerve the dorsal scapular nerve, C4 and C5.',
      key: ['spinous processes|C7|T5', 'medial border of the scapula', 'retraction', 'downward rotation', 'dorsal scapular', 'C5'] },

    { id: 'lats', cue: 'Shoulder',
      q: 'Latissimus dorsi — origin, insertion, action, nerve.',
      a: 'Origin the spinous processes of T7 to L5, the thoracolumbar fascia, the iliac crest, the lower three or four ribs, and the inferior angle of the scapula. Insertion the floor of the intertubercular groove of the humerus. Action extension, adduction, and internal rotation of the shoulder. Nerve the thoracodorsal nerve, C6 to C8.',
      key: ['thoracolumbar fascia|spinous processes', 'iliac crest', 'intertubercular groove|bicipital groove', 'extension', 'adduction', 'internal rotation', 'thoracodorsal'] },

    { id: 'pecmajor', cue: 'Shoulder',
      q: 'Pectoralis major — origin, insertion, action, nerve.',
      a: 'Origin the medial clavicle, the sternum, and the upper costal cartilages. Insertion the lateral lip of the intertubercular groove. Action adduction and internal rotation of the shoulder; the clavicular head flexes and the sternal head extends the flexed arm back toward neutral. Nerve the medial and lateral pectoral nerves.',
      key: ['clavicle', 'sternum|costal cartilage', 'intertubercular groove|bicipital groove', 'adduction', 'internal rotation', 'flexion', 'pectoral nerve'] },

    { id: 'biceps', cue: 'Elbow',
      q: 'Biceps brachii — origin, insertion, action, nerve.',
      a: 'The long head arises from the supraglenoid tubercle and the short head from the coracoid process. Insertion the radial tuberosity and, via the bicipital aponeurosis, the deep fascia of the forearm. Action elbow flexion, forearm supination, and weak shoulder flexion. Nerve the musculocutaneous nerve, C5 and C6.',
      key: ['supraglenoid tubercle', 'coracoid', 'radial tuberosity', 'bicipital aponeurosis', 'elbow flexion', 'supination', 'musculocutaneous', 'C5|C6'],
      note: 'Biceps is the strongest supinator when the elbow is at 90 degrees — that is why Yergason’s and Speed’s both position it there.' },

    { id: 'triceps', cue: 'Elbow',
      q: 'Triceps brachii — origins, insertion, action, nerve.',
      a: 'The long head arises from the infraglenoid tubercle, the lateral head from the posterior humerus above the radial groove, and the medial head from below the groove. Insertion the olecranon process of the ulna. Action elbow extension, with the long head also extending and adducting the shoulder. Nerve the radial nerve, C6 to C8.',
      key: ['infraglenoid tubercle', 'posterior humerus|radial groove', 'olecranon', 'elbow extension', 'radial nerve', 'C6|C7|C8'] },

    { id: 'glutmax', cue: 'Hip',
      q: 'Gluteus maximus — origin, insertion, action, nerve.',
      a: 'Origin the posterior ilium behind the posterior gluteal line, the sacrum, the coccyx, and the sacrotuberous ligament. Insertion the iliotibial tract and the gluteal tuberosity of the femur. Action hip extension and external rotation, with the upper fibres assisting abduction. Nerve the inferior gluteal nerve, L5 to S2.',
      key: ['ilium|sacrum|coccyx', 'sacrotuberous', 'iliotibial tract|IT band|gluteal tuberosity', 'hip extension', 'external rotation', 'inferior gluteal', 'L5|S1|S2'] },

    { id: 'glutmed', cue: 'Hip',
      q: 'Gluteus medius — origin, insertion, action, nerve.',
      a: 'Origin the outer surface of the ilium between the anterior and posterior gluteal lines. Insertion the lateral surface of the greater trochanter. Action hip abduction, anterior fibres internally rotate and posterior fibres externally rotate, and critically it stabilises the pelvis in single leg stance. Nerve the superior gluteal nerve, L4 to S1.',
      key: ['outer ilium|gluteal lines', 'greater trochanter', 'abduction', 'pelvic stability|single leg stance|prevents drop', 'superior gluteal', 'L5|S1'],
      note: 'Weakness here is what drives the Trendelenburg sign and contralateral pelvic drop in gait.' },

    { id: 'piriformis', cue: 'Hip',
      q: 'Piriformis — origin, insertion, action, nerve, and why its action changes.',
      a: 'Origin the anterior sacrum. Insertion the superior aspect of the greater trochanter. It externally rotates the hip in neutral, but past about 60 to 90 degrees of hip flexion its line of pull changes and it becomes an abductor and internal rotator. Nerve the nerve to piriformis, S1 and S2.',
      key: ['anterior sacrum', 'greater trochanter', 'external rotation', 'flexion|90 degrees', 'abduction|internal rotation', 'S1|S2'] },

    { id: 'iliopsoas', cue: 'Hip',
      q: 'Iliopsoas — origins, insertion, action, nerve.',
      a: 'Psoas major arises from the bodies and transverse processes of T12 to L5, and iliacus from the iliac fossa. They insert together on the lesser trochanter of the femur. Action hip flexion and external rotation, with psoas also acting on the lumbar spine. Iliacus is supplied by the femoral nerve, L2 to L4, and psoas by the anterior rami of L1 to L3.',
      key: ['T12|L5|lumbar vertebrae', 'iliac fossa', 'lesser trochanter', 'hip flexion', 'femoral nerve', 'L1|L2|L3'] },

    { id: 'quadriceps', cue: 'Knee',
      q: 'Name the four quadriceps muscles, their common insertion, and the nerve.',
      a: 'Rectus femoris, vastus lateralis, vastus medialis, and vastus intermedius. They insert via the quadriceps tendon into the patella and then the tibial tuberosity through the patellar ligament. All extend the knee, and rectus femoris also flexes the hip because it crosses both joints. Nerve the femoral nerve, L2 to L4.',
      key: ['rectus femoris', 'vastus lateralis', 'vastus medialis', 'vastus intermedius', 'patella|tibial tuberosity', 'knee extension', 'hip flexion', 'femoral', 'L2|L3|L4'] },

    { id: 'hamstrings', cue: 'Knee',
      q: 'Name the hamstrings with their attachments and nerve supply.',
      a: 'Biceps femoris long head, semitendinosus, and semimembranosus all arise from the ischial tuberosity; the biceps short head arises from the linea aspera. Biceps femoris inserts on the fibular head, semitendinosus into the pes anserinus, and semimembranosus onto the posteromedial tibial condyle. They flex the knee and extend the hip. Supplied by the tibial division of the sciatic nerve, L5 to S2, except the short head of biceps which takes the common fibular division.',
      key: ['ischial tuberosity', 'biceps femoris|fibular head', 'semitendinosus|pes anserinus', 'semimembranosus|tibial condyle', 'knee flexion', 'hip extension', 'sciatic|tibial division', 'L5|S1|S2'] },

    { id: 'pes-anserine', cue: 'Knee',
      q: 'Which three muscles form the pes anserinus, and what is their combined function?',
      a: 'Sartorius, gracilis, and semitendinosus — remembered as "say grace before tea". They attach to the anteromedial proximal tibia and together flex the knee, internally rotate the tibia, and provide dynamic medial stability, resisting valgus.',
      key: ['sartorius', 'gracilis', 'semitendinosus', 'anteromedial tibia|proximal medial tibia', 'knee flexion', 'internal rotation', 'medial stability|valgus'] },

    { id: 'tfl', cue: 'Hip',
      q: 'Tensor fascia latae — origin, insertion, action, nerve.',
      a: 'Origin the anterior iliac crest and the anterior superior iliac spine. Insertion the iliotibial band, which continues to Gerdy’s tubercle on the lateral tibia. Action hip flexion, abduction, and internal rotation, with lateral knee stabilisation. Nerve the superior gluteal nerve, L4 to S1.',
      key: ['ASIS|iliac crest', 'iliotibial band|IT band|Gerdys tubercle', 'flexion', 'abduction', 'internal rotation', 'superior gluteal'] },

    { id: 'adductors', cue: 'Hip',
      q: 'Name the adductor group, their common action, and their nerve.',
      a: 'Adductor longus, adductor brevis, adductor magnus, gracilis, and pectineus. They arise from the pubis and mostly insert along the linea aspera, with gracilis reaching the pes anserinus. They adduct the hip and assist flexion. Nerve the obturator nerve, L2 to L4, with the hamstring part of adductor magnus taking the sciatic nerve.',
      key: ['adductor longus|brevis|magnus', 'gracilis', 'pectineus', 'pubis', 'linea aspera', 'adduction', 'obturator', 'L2|L3|L4'] },

    { id: 'gastroc-soleus', cue: 'Ankle',
      q: 'Contrast gastrocnemius and soleus.',
      a: 'Gastrocnemius arises from the femoral condyles, so it crosses the knee and both plantarflexes the ankle and flexes the knee — and it is tested with the knee straight. Soleus arises from the posterior tibia and fibula below the knee, so it only plantarflexes and is tested with the knee bent. Both insert into the calcaneus via the Achilles tendon and are supplied by the tibial nerve, S1 and S2.',
      key: ['femoral condyles', 'crosses the knee|two joint', 'knee flexion', 'posterior tibia|fibula|soleal line', 'knee bent|knee flexed', 'plantarflexion', 'calcaneus|Achilles', 'tibial nerve', 'S1|S2'],
      teach: 'Explain how you would differentiate a gastrocnemius restriction from a soleus restriction in a patient with limited dorsiflexion.' },

    { id: 'tib-ant', cue: 'Ankle',
      q: 'Tibialis anterior — origin, insertion, action, nerve.',
      a: 'Origin the lateral condyle and proximal lateral tibia with the interosseous membrane. Insertion the medial cuneiform and the base of the first metatarsal. Action dorsiflexion and inversion, and it controls foot lowering eccentrically at initial contact. Nerve the deep fibular nerve, L4 and L5.',
      key: ['lateral tibia|interosseous membrane', 'medial cuneiform|first metatarsal', 'dorsiflexion', 'inversion', 'deep fibular|deep peroneal', 'L4|L5'] },

    { id: 'tib-post', cue: 'Ankle',
      q: 'Tibialis posterior — origin, insertion, action, nerve, and clinical relevance.',
      a: 'Origin the interosseous membrane and the posterior tibia and fibula. Insertion mainly the navicular tuberosity with slips to the cuneiforms and metatarsal bases. Action plantarflexion and inversion, and it is the primary dynamic support of the medial longitudinal arch. Nerve the tibial nerve, L4 and L5. Its dysfunction is the classic cause of acquired adult flatfoot.',
      key: ['interosseous membrane|posterior tibia', 'navicular', 'plantarflexion', 'inversion', 'medial longitudinal arch', 'tibial nerve', 'flatfoot|pes planus|posterior tibial tendon dysfunction'] },

    { id: 'fibularis', cue: 'Ankle',
      q: 'Fibularis longus and brevis — action and nerve.',
      a: 'Both evert the foot and assist plantarflexion. Fibularis longus also supports the transverse arch as it crosses the sole to the medial cuneiform and first metatarsal base, while brevis inserts on the base of the fifth metatarsal. Nerve the superficial fibular nerve, L5 to S1.',
      key: ['eversion', 'plantarflexion', 'first metatarsal|medial cuneiform', 'fifth metatarsal|base of the 5th', 'superficial fibular|superficial peroneal', 'L5|S1'] },

    { id: 'tva', cue: 'Trunk',
      q: 'Transversus abdominis — attachments, action, and why it matters clinically.',
      a: 'It runs from the thoracolumbar fascia, the iliac crest, the inguinal ligament, and the lower six costal cartilages, coursing horizontally to the linea alba. It compresses the abdomen and increases intra-abdominal pressure, tensioning the thoracolumbar fascia. It normally activates in a feed-forward way before limb movement, and that timing is delayed in people with low back pain.',
      key: ['thoracolumbar fascia', 'iliac crest|inguinal ligament', 'linea alba', 'intra abdominal pressure|compresses the abdomen', 'feed forward|anticipatory', 'delayed|low back pain'] },

    { id: 'multifidus', cue: 'Trunk',
      q: 'What is the role of lumbar multifidus?',
      a: 'It is the deepest segmental extensor, running from the mammillary processes and sacrum to the spinous processes two to four levels above. It provides segmental stiffness and control rather than gross movement, and it atrophies rapidly and segmentally after an episode of low back pain without automatically recovering.',
      key: ['segmental|deep', 'extensor|extension', 'spinous process|mammillary', 'stiffness|stability|control', 'atrophy|wasting', 'low back pain'] },

    { id: 'core-canister', cue: 'Trunk',
      q: 'Name the four walls of the deep core canister.',
      a: 'The diaphragm on top, the pelvic floor below, transversus abdominis around the front and sides, and the lumbar multifidus behind. They co-activate to regulate intra-abdominal pressure and control the spine.',
      key: ['diaphragm', 'pelvic floor', 'transversus abdominis', 'multifidus', 'intra abdominal pressure'] }

  ]
});
