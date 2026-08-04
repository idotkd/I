registerDeck({
  id: 'st-lower',
  name: 'Special Tests — Lower Quarter',
  short: 'Tests: Lower',
  cards: [

    { id: 'lachman', cue: 'Knee | ACL',
      q: 'Describe the Lachman test.',
      a: 'Supine with the knee in 20 to 30 degrees of flexion. Stabilise the femur with one hand and draw the tibia anteriorly with the other. Increased anterior translation with a soft or absent end feel is positive for anterior cruciate ligament injury.',
      key: ['supine', '20|30 degrees|slight flexion', 'stabilise femur|hold the femur', 'anterior translation|tibia forward|anterior glide', 'soft end feel|mushy|absent endpoint', 'ACL|anterior cruciate'],
      note: 'The most sensitive and accurate ACL test in the clinic — better than the anterior drawer, which is easily blunted by hamstring guarding.' },

    { id: 'antdrawer-knee', cue: 'Knee | ACL',
      q: 'Describe the anterior drawer test at the knee, and one limitation.',
      a: 'Supine with the hip flexed to 45 degrees and the knee to 90 degrees, foot stabilised. Draw the tibia anteriorly. Excessive translation is positive for ACL injury. Its main limitation is that hamstring guarding and a torn meniscus wedging the joint can both mask true translation.',
      key: ['90 degrees|knee flexed 90', 'hip 45', 'tibia anterior|draw forward', 'ACL', 'hamstring guarding|muscle guarding|false negative'] },

    { id: 'postdrawer', cue: 'Knee | PCL',
      q: 'How do you test the posterior cruciate ligament?',
      a: 'The posterior drawer with the knee at 90 degrees, pushing the tibia posteriorly, and the posterior sag sign, where in 90-90 the tibial tuberosity drops back compared with the other side. Both indicate PCL insufficiency.',
      key: ['90 degrees', 'posterior|push back', 'sag sign|tibia drops', 'tibial tuberosity', 'PCL|posterior cruciate'] },

    { id: 'valgus-knee', cue: 'Knee | Collaterals',
      q: 'How do you interpret valgus stress testing at 0 and at 30 degrees?',
      a: 'A valgus force at 30 degrees of flexion isolates the medial collateral ligament. Laxity at 0 degrees of full extension means the MCL plus the posterior capsule and often a cruciate are involved, which is a more serious injury.',
      key: ['30 degrees', 'medial collateral|MCL', '0 degrees|full extension', 'posterior capsule', 'cruciate', 'more serious|major instability'] },

    { id: 'mcmurray', cue: 'Knee | Meniscus',
      q: 'Describe the McMurray test.',
      a: 'Supine with the knee fully flexed. For the medial meniscus, externally rotate the tibia and extend the knee; for the lateral meniscus, internally rotate and extend. A palpable or audible click with pain is positive.',
      key: ['supine', 'full flexion|flexed', 'external rotation|medial meniscus', 'internal rotation|lateral meniscus', 'extend|extension', 'click|clunk|pain'] },

    { id: 'thessaly', cue: 'Knee | Meniscus',
      q: 'Describe the Thessaly test.',
      a: 'The patient stands on the affected leg with the knee flexed to 20 degrees, holding the examiner’s hands for balance, then rotates the body and knee internally and externally three times. Joint line discomfort or locking is positive for meniscal tear.',
      key: ['stands on the affected leg|weight bearing', '20 degrees', 'rotate|twist', 'three times', 'joint line', 'locking|catching|meniscus'] },

    { id: 'apley', cue: 'Knee | Meniscus',
      q: 'How does Apley’s test distinguish meniscal from ligamentous problems?',
      a: 'Prone with the knee at 90 degrees. Compression plus rotation that provokes pain suggests a meniscal lesion; distraction plus rotation that provokes pain suggests ligamentous or capsular involvement instead.',
      key: ['prone', '90 degrees', 'compression|grind', 'distraction|traction', 'rotation', 'meniscus', 'ligament|capsular'] },

    { id: 'patellar-app', cue: 'Knee | Patella',
      q: 'Describe the patellar apprehension test.',
      a: 'With the knee in slight flexion around 20 to 30 degrees and the quadriceps relaxed, glide the patella laterally. Apprehension, guarding, or quadriceps contraction to resist is positive for patellar instability or a history of lateral dislocation.',
      key: ['20|30 degrees|slight flexion', 'lateral glide|push laterally', 'apprehension|guarding', 'quadriceps contraction', 'patellar instability|dislocation'] },

    { id: 'ober', cue: 'Hip | IT band',
      q: 'Describe Ober’s test.',
      a: 'Side-lying on the unaffected side. Flex the bottom hip and knee for stability. Abduct and extend the top hip with the knee at 90 degrees, then let it drop toward the table while stabilising the pelvis. Failure to adduct below horizontal is positive for tensor fascia latae and iliotibial band tightness.',
      key: ['side lying|sidelying', 'abduction and extension|abduct extend', 'stabilise pelvis|pelvic stabilisation', 'lower|adduct|drop', 'tensor fascia latae|TFL|iliotibial band|ITB'],
      note: 'Modified Ober keeps the knee extended, which reduces femoral nerve tension and often feels more comfortable.' },

    { id: 'thomas', cue: 'Hip | Flexors',
      q: 'Describe the Thomas test and how you interpret each component.',
      a: 'Supine at the edge of the plinth, the patient hugs one knee to the chest to flatten the lumbar spine. If the opposite thigh lifts off the table, the iliopsoas is tight. If the knee cannot maintain 90 degrees of flexion, rectus femoris is tight. If the thigh abducts, the tensor fascia latae is tight.',
      key: ['supine', 'knee to chest|hug the knee', 'flatten lumbar|posterior pelvic tilt', 'thigh lifts|hip flexion', 'iliopsoas', 'rectus femoris', 'tensor fascia latae|TFL|abduction'] },

    { id: 'ely', cue: 'Hip | Rectus femoris',
      q: 'Describe Ely’s test.',
      a: 'Prone. Passively flex the knee toward the buttock. Spontaneous rise of the ipsilateral hip off the table is positive for rectus femoris tightness.',
      key: ['prone', 'knee flexion|heel to buttock', 'hip rises|buttock lifts', 'rectus femoris'] },

    { id: 'faber', cue: 'Hip | Joint',
      q: 'Describe the FABER or Patrick test.',
      a: 'Supine. Place the foot of the tested leg on the opposite knee, giving flexion, abduction, and external rotation, then apply gentle downward pressure to the knee while stabilising the opposite ASIS. Anterior groin pain suggests hip joint pathology; posterior pain suggests the sacroiliac joint.',
      key: ['flexion', 'abduction', 'external rotation', 'figure four|foot on opposite knee', 'stabilise ASIS|opposite pelvis', 'groin|hip joint', 'sacroiliac|posterior pain'] },

    { id: 'fadir', cue: 'Hip | Impingement',
      q: 'Describe the FADIR test.',
      a: 'Supine. Flex the hip to 90 degrees, then adduct and internally rotate. Sharp anterior groin pain is positive for femoroacetabular impingement or a labral tear.',
      key: ['90 degrees|flexion', 'adduction', 'internal rotation', 'anterior groin', 'femoroacetabular impingement|FAI|labral'] },

    { id: 'trendelenburg', cue: 'Hip | Abductors',
      q: 'What does a positive Trendelenburg sign show?',
      a: 'The patient stands on one leg. If the pelvis drops on the unsupported swing side, the gluteus medius on the stance side is weak. In gait this produces a compensatory lateral lean toward the stance leg, the Trendelenburg gait.',
      key: ['single leg stance|stand on one leg', 'pelvis drops|hip drops', 'opposite side|unsupported side|swing side', 'gluteus medius', 'stance leg|weight bearing side', 'lateral lean|trunk lean'] },

    { id: 'slr', cue: 'Lumbar | Neurodynamics',
      q: 'Describe the straight leg raise test.',
      a: 'Supine. Passively raise the extended leg. Reproduction of radicular pain below the knee between 30 and 70 degrees is positive for lumbosacral nerve root irritation, usually L5 or S1. Adding ankle dorsiflexion or cervical flexion increases neural tension and helps differentiate neural from hamstring tightness.',
      key: ['supine', 'passive|passively raise', 'extended leg|straight leg', '30|70 degrees', 'below the knee|radicular', 'L5|S1|nerve root', 'dorsiflexion|cervical flexion|structural differentiation'] },

    { id: 'crossed-slr', cue: 'Lumbar | Neurodynamics',
      q: 'What is the crossed straight leg raise and why does it matter?',
      a: 'Raising the unaffected leg reproduces symptoms in the affected leg. It is far more specific than the standard SLR and strongly suggests a large, often central or medial disc herniation.',
      key: ['unaffected|opposite leg', 'symptoms in the affected|contralateral pain', 'specific|high specificity', 'disc herniation|large disc'] },

    { id: 'slump', cue: 'Lumbar | Neurodynamics',
      q: 'Describe the slump test sequence.',
      a: 'Seated. Slump the thoracic and lumbar spine, add cervical flexion, extend the knee, then add ankle dorsiflexion. If symptoms are reproduced, release cervical flexion — relief of symptoms confirms a neural rather than a musculoskeletal source.',
      key: ['seated|sitting', 'slump|thoracic and lumbar flexion', 'cervical flexion|neck flexion', 'knee extension', 'dorsiflexion', 'release cervical flexion|release the neck', 'neural'] },

    { id: 'prone-instab', cue: 'Lumbar | Instability',
      q: 'Describe the prone instability test.',
      a: 'The patient lies prone with the trunk on the plinth and feet on the floor. Apply posterior-to-anterior pressure over the symptomatic segment — pain is noted. Then have them lift their legs off the floor to engage the extensors and repeat. If the pain reduces, the test is positive, suggesting the patient will respond to stabilisation exercise.',
      key: ['prone', 'feet on the floor', 'posterior to anterior|PA pressure', 'lift legs|extensors engaged', 'pain reduces|symptoms decrease', 'stabilisation|motor control'] },

    { id: 'si-cluster', cue: 'Pelvis | SIJ',
      q: 'Name the tests in Laslett’s sacroiliac cluster and how you use it.',
      a: 'Distraction, compression, thigh thrust, sacral thrust, and Gaenslen’s. Three or more positive out of five, or two of the first four, points to the sacroiliac joint as the pain source. No single SI test is useful alone.',
      key: ['distraction', 'compression', 'thigh thrust', 'sacral thrust', 'Gaenslen', 'three of five|3 of 5|two of four', 'no single test|cluster'] },

    { id: 'ankle-drawer', cue: 'Ankle | Ligament',
      q: 'Describe the anterior drawer test at the ankle.',
      a: 'With the ankle in about 20 degrees of plantarflexion, stabilise the tibia and draw the calcaneus and talus forward. Excessive anterior translation or a dimple sign indicates anterior talofibular ligament laxity.',
      key: ['20 degrees|plantarflexion', 'stabilise tibia', 'calcaneus|talus forward|anterior translation', 'anterior talofibular|ATFL'] },

    { id: 'talar-tilt', cue: 'Ankle | Ligament',
      q: 'What does the talar tilt test assess?',
      a: 'With the ankle in neutral, invert the calcaneus. Excessive inversion compared with the other side indicates calcaneofibular ligament injury. Testing in plantarflexion biases the anterior talofibular ligament instead.',
      key: ['inversion|invert', 'neutral', 'calcaneofibular|CFL', 'compare|other side', 'plantarflexion|ATFL'] },

    { id: 'thompson', cue: 'Ankle | Tendon',
      q: 'Describe the Thompson test.',
      a: 'Prone with the feet over the end of the plinth. Squeeze the calf. Absence of passive plantarflexion is positive for a complete Achilles tendon rupture.',
      key: ['prone', 'squeeze the calf|compress gastrocnemius', 'absence of plantarflexion|no plantarflexion', 'Achilles', 'rupture'] },

    { id: 'ottawa-ankle', cue: 'Ankle | Screening',
      q: 'State the Ottawa ankle rules.',
      a: 'X-ray is indicated if there is pain in the malleolar zone plus either bone tenderness at the posterior edge or tip of either malleolus, or inability to bear weight for four steps both immediately and in the department. Midfoot pain with tenderness at the base of the fifth metatarsal or the navicular follows the same logic for foot films.',
      key: ['malleolar|malleolus', 'posterior edge|tip', 'unable to weight bear|four steps|4 steps', 'base of the fifth metatarsal|5th metatarsal', 'navicular', 'x-ray|imaging'],
      note: 'Sensitivity approaching 100 percent for clinically significant fracture — designed to safely rule out, not rule in.' },

    { id: 'windlass', cue: 'Foot | Plantar fascia',
      q: 'Describe the windlass test.',
      a: 'With the patient weight bearing on a step, passively extend the great toe at the first MTP joint while the metatarsal heads stay on the step. Reproduction of heel or arch pain is positive for plantar fasciopathy.',
      key: ['weight bearing|standing', 'great toe extension|dorsiflex the hallux', 'first MTP|metatarsophalangeal', 'heel pain|arch pain', 'plantar fasciopathy|plantar fascia'] },

    { id: 'homans', cue: 'Calf | Vascular',
      q: 'What is Homans’ sign, and what is the current view of it?',
      a: 'Passive ankle dorsiflexion with the knee extended provoking calf pain was traditionally used to suggest deep vein thrombosis. It is unreliable — poor sensitivity and specificity — and should not be relied on. Use a validated risk tool such as the Wells criteria and refer for imaging when DVT is suspected.',
      key: ['dorsiflexion', 'calf pain', 'deep vein thrombosis|DVT', 'unreliable|poor sensitivity|not recommended', 'Wells|refer|imaging'] }

  ]
});
