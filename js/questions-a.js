/* Question bank, part A: Introduction and Units 1–4.
 *
 * Prompts follow the ISSA Corrective Exercise Workbook and Study Guide.
 * Model answers are written from general corrective-exercise, anatomy, and
 * neuroscience knowledge to match those prompts — they are NOT reproduced from
 * the course text. Items flagged `verify: true` involve a number or wording the
 * textbook states specifically; check those against the book and save its
 * version in the app's "your answer" box.
 */

window.UNITS = [
  { id: 0,  short: 'Intro: What Is CE?',      name: 'Introduction: What Is Corrective Exercise?' },
  { id: 1,  short: 'U1 · Skeletal System',    name: 'Unit 1: Skeletal System' },
  { id: 2,  short: 'U2 · Muscle & Fascia',    name: 'Unit 2: Muscle and Fascia' },
  { id: 3,  short: 'U3 · Nervous System',     name: 'Unit 3: The Nervous System' },
  { id: 4,  short: 'U4 · Joint Actions',      name: 'Unit 4: Joint Actions' },
  { id: 5,  short: 'U5 · Movement',           name: 'Unit 5: Movement' },
  { id: 6,  short: 'U6 · Preparing Client',   name: 'Unit 6: Preparing for the Client' },
  { id: 7,  short: 'U7 · Just Right Chal.',   name: 'Unit 7: Create a Just Right Challenge' },
  { id: 8,  short: 'U8 · Single-Joint',       name: 'Unit 8: Perform a Single-Joint Movement Analysis' },
  { id: 9,  short: 'U9 · Upper Body',         name: 'Unit 9: Perform an Upper Body Multi-Joint Movement Analysis' },
  { id: 10, short: 'U10 · Lower Body',        name: 'Unit 10: Perform a Lower Body Multi-Joint Movement Analysis' },
  { id: 11, short: 'U11 · Alignment',         name: 'Unit 11: Restore Structural Alignment and Stability' },
  { id: 12, short: 'U12 · Mobility',          name: 'Unit 12: Restore Mobility through Stability' },
  { id: 13, short: 'U13 · Soft Tissue',       name: 'Unit 13: Soft Tissue Assessments and Correctives' }
];

window.QUESTIONS = window.QUESTIONS || [];

window.QUESTIONS.push(

/* ============================ INTRODUCTION ============================ */
{
  id: 'i-1', unit: 0, page: 5,
  q: 'What is a risk factor?',
  answer: 'A risk factor is any characteristic, exposure, or trait that increases the likelihood of an injury or a poor outcome. It is associated with injury but is not necessarily the direct cause. Risk factors are either modifiable — strength, mobility, motor control, training load, body weight, technique — or non-modifiable, such as age, sex, genetics, bony structure, and previous injury. Corrective exercise targets the modifiable ones.',
  concepts: [
    { label: 'Increases the likelihood or probability of injury', any: ['increase the likelihood', 'increases the likelihood', 'likelihood', 'probability', 'more likely', 'chance of injury', 'raises the risk', 'predispose'] },
    { label: 'Associated with injury but not necessarily the cause', any: ['not the cause', 'not necessarily the cause', 'does not cause', 'not causation', 'correlated', 'associated with'] },
    { label: 'Modifiable factors — strength, mobility, motor control, load', any: ['modifiable', 'can be changed', 'can change', 'changeable', 'within our control'] },
    { label: 'Non-modifiable factors — age, sex, genetics, previous injury', any: ['non modifiable', 'nonmodifiable', 'cannot be changed', 'can not be changed', 'unmodifiable', 'age', 'genetic', 'previous injury', 'prior injury'] }
  ]
},
{
  id: 'i-2', unit: 0, page: 5,
  q: 'List three reasons people are often unprepared for high-intensity exercise.',
  answer: 'First, a sedentary history — prolonged sitting and desk work leave stiff hips, a poorly positioned ribcage and pelvis, and deconditioned tissue. Second, a previous injury or bout of pain that left lasting compensations and motor-control changes which never fully resolved. Third, doing too much too soon: load, intensity, and volume are added before movement quality, mobility, and tissue capacity can support them. Lack of assessment and poor coaching compound all three.',
  concepts: [
    { label: 'Sedentary lifestyle — prolonged sitting, desk work, deconditioning', any: ['sedentary', 'sitting', 'desk', 'inactive', 'deconditioned', 'lack of activity'] },
    { label: 'Previous injury or pain leaving compensations behind', any: ['previous injury', 'prior injury', 'past injury', 'history of injury', 'old injury', 'pain'] },
    { label: 'Too much too soon — load added before movement quality', any: ['too much too soon', 'too fast', 'too quickly', 'progress too', 'increase load', 'jump right in', 'without preparation'] },
    { label: 'Missing mobility, stability, or motor control foundation', any: ['mobility', 'motor control', 'stability', 'movement quality', 'poor technique', 'poor form'] }
  ]
},
{
  id: 'i-3', unit: 0, page: 5, short: true,
  q: 'What are the three potential benefits of corrective exercise?',
  answer: 'Improve performance, restore performance, and reduce injury risk.',
  concepts: [
    { label: 'Improve performance', any: ['improve performance', 'improves performance', 'improve their performance', 'enhance performance'] },
    { label: 'Restore performance', any: ['restore performance', 'restores performance', 'return to performance', 'regain performance', 'restore'] },
    { label: 'Reduce injury risk', any: ['reduce injury risk', 'reduce the risk of injury', 'reduce risk', 'lower injury risk', 'decrease injury', 'prevent injury'] }
  ]
},
{
  id: 'i-4', unit: 0, page: 5,
  q: 'Explain the primary difference between a health-care professional and a personal trainer in regard to hands-on interventions.',
  answer: 'A licensed health-care professional — physical therapist, chiropractor, athletic trainer, physician, or licensed massage therapist within their scope — may evaluate, diagnose, and treat pathology, and their licence permits hands-on interventions such as manual therapy, joint mobilization or manipulation, and soft-tissue treatment, including with clients who are in pain. A certified personal trainer works within a scope limited to exercise instruction and programming: no diagnosis, no treatment. Hands-on contact is confined to light tactile cueing and spotting for safety, with the client\'s consent. When red flags or medical pain are present, the trainer refers out.',
  concepts: [
    { label: 'Health-care professional is licensed to diagnose and treat', any: ['licensed', 'license', 'diagnose', 'diagnosis', 'treat', 'treatment'] },
    { label: 'They may use manual therapy, joint mobilization, soft-tissue work', any: ['manual therapy', 'mobilization', 'manipulation', 'soft tissue', 'hands on treatment', 'massage'] },
    { label: 'Trainer\'s scope is exercise instruction only — no diagnosis or treatment', any: ['scope of practice', 'scope', 'cannot diagnose', 'can not diagnose', 'not diagnose', 'exercise only', 'not treat'] },
    { label: 'Trainer\'s hands-on limited to tactile cueing and spotting, with consent', any: ['tactile cue', 'tactile', 'light touch', 'cueing', 'spot', 'spotting', 'consent', 'permission'] },
    { label: 'Trainer refers out when pain or red flags appear', any: ['refer', 'referral', 'send them to', 'red flag'] }
  ]
},
{
  id: 'i-5', unit: 0, page: 6, verify: true,
  q: 'What is a motor program, and how long does it typically take to make a permanent change to it?',
  answer: 'A motor program is the stored set of neural instructions — a movement blueprint held in the central nervous system — that lets a practiced movement run largely without conscious attention. Rewriting one permanently takes months of consistent, correct repetition, on the order of three months or more. What you see change inside a single session is a temporary improvement; it becomes permanent only once the new pattern is consolidated through long-term potentiation and repeated correct practice.',
  concepts: [
    { label: 'Stored set of neural instructions / blueprint for a movement', any: ['neural instruction', 'blueprint', 'set of instructions', 'stored', 'plan for movement', 'motor pattern', 'pattern of movement', 'nervous system stores'] },
    { label: 'Runs largely without conscious attention once learned', any: ['without thinking', 'conscious', 'automatic', 'subconscious', 'unconscious', 'no thought'] },
    { label: 'Permanent change takes months of correct repetition (roughly three months)', any: ['three month', '3 month', 'months', '12 week', 'twelve week', 'long time'] },
    { label: 'Requires consistent, correct practice — practising it wrong encodes the fault', any: ['correct repetition', 'correct practice', 'repetition', 'consistent', 'practice correctly', 'reinforce'] }
  ]
},
{
  id: 'i-6', unit: 0, page: 6,
  q: 'What is the primary goal of corrective exercise?',
  answer: 'To restore efficient, pain-free movement. You identify the compensation that is limiting the client, determine whether it is driven by mobility, stability, or motor control, correct that specific fault, and re-establish a quality movement pattern — so the client can train and live with less injury risk and better performance.',
  concepts: [
    { label: 'Restore efficient, quality movement patterns', any: ['efficient movement', 'quality movement', 'restore movement', 'proper movement', 'movement pattern', 'move well', 'move better'] },
    { label: 'Correct the compensation causing the problem', any: ['compensation', 'compensate', 'dysfunction', 'faulty pattern', 'fix the problem', 'correct the'] },
    { label: 'Address the mobility, stability, or motor-control cause', any: ['mobility', 'stability', 'motor control', 'strength'] },
    { label: 'So the client moves without pain and with less injury risk', any: ['pain free', 'without pain', 'reduce injury', 'injury risk', 'less pain'] }
  ]
},

/* ============================ UNIT 1: SKELETAL ============================ */
{
  id: 'u1-1', unit: 1, page: 8,
  q: 'Explain the skeletal system\'s primary functions.',
  answer: 'Support — it provides the rigid framework that gives the body its shape and holds soft tissue up against gravity. Protection — the skull, ribcage, and vertebral column shield the brain, heart, lungs, and spinal cord. Movement — bones act as levers with joints as fulcrums, so muscles pulling on them produce motion. Mineral storage — bone is the body\'s reservoir for calcium and phosphorus. Blood cell production — red marrow performs haematopoiesis. Energy storage — yellow marrow stores fat.',
  concepts: [
    { label: 'Support and structural framework', any: ['support', 'framework', 'structure', 'shape', 'scaffold'] },
    { label: 'Protection of vital organs', any: ['protect', 'protection', 'shield', 'organ'] },
    { label: 'Movement — bones act as levers for muscles', any: ['lever', 'movement', 'attachment for muscle', 'muscles pull', 'locomotion'] },
    { label: 'Mineral storage — calcium and phosphorus', any: ['mineral', 'calcium', 'phosphorus', 'storage'] },
    { label: 'Blood cell production in red marrow', any: ['blood cell', 'marrow', 'hematopoiesis', 'red blood'] },
    { label: 'Fat/energy storage in yellow marrow', any: ['fat', 'yellow marrow', 'energy storage', 'lipid'] }
  ]
},
{
  id: 'u1-2', unit: 1, page: 8, short: true,
  q: 'The human framework can be divided into two skeletons. Name those skeletons and the number of bones in each.',
  answer: 'The axial skeleton — the skull, vertebral column, ribs, and sternum — has 80 bones. The appendicular skeleton — the limbs plus the shoulder and pelvic girdles — has 126 bones. Together they make up the 206 bones of the adult skeleton.',
  concepts: [
    { label: 'Axial skeleton — 80 bones', all: ['axial', '80'] },
    { label: 'Appendicular skeleton — 126 bones', all: ['appendicular', '126'] },
    { label: '206 bones total', any: ['206', 'two hundred and six', 'two hundred six'] }
  ]
},
{
  id: 'u1-3', unit: 1, page: 8, short: true,
  q: 'Name the five regions that make up the vertebral column and the number of vertebrae in each region.',
  answer: 'Cervical — 7. Thoracic — 12. Lumbar — 5. Sacral — 5, fused into the sacrum. Coccygeal — 4, fused into the coccyx. That is 33 vertebrae in total, 24 of them movable.',
  concepts: [
    { label: 'Cervical — 7', all: ['cervical', '7'] },
    { label: 'Thoracic — 12', all: ['thoracic', '12'] },
    { label: 'Lumbar — 5', all: ['lumbar', '5'] },
    { label: 'Sacral — 5 fused', any: ['sacral', 'sacrum'] },
    { label: 'Coccygeal — 4 fused', any: ['coccygeal', 'coccyx', 'tailbone'] }
  ]
},
{
  id: 'u1-4', unit: 1, page: 8,
  q: 'Movement between two adjacent vertebrae is made possible by what?',
  answer: 'By the motion segment — two adjacent vertebrae joined in front by the intervertebral disc and behind by the paired facet (zygapophyseal) joints. The disc allows compression and small amounts of tilt and twist; the orientation of the facet joints determines which motions that segment can perform and how much. Any single segment moves only a few degrees; the range you see is the sum of many segments.',
  concepts: [
    { label: 'Intervertebral disc', any: ['intervertebral disc', 'disc', 'disk'] },
    { label: 'Paired facet (zygapophyseal) joints', any: ['facet', 'zygapophyseal', 'apophyseal'] },
    { label: 'Together they form a motion segment / functional spinal unit', any: ['motion segment', 'spinal unit', 'segment', 'joint'] },
    { label: 'Facet orientation dictates the available motion at that level', any: ['orientation', 'direction of motion', 'determines', 'dictates', 'allows'] }
  ]
},
{
  id: 'u1-5', unit: 1, page: 8,
  q: 'What are the functions of bone?',
  answer: 'Bone supports the body and maintains its shape; protects organs; provides attachment points and levers so muscles can create movement; stores minerals, especially calcium and phosphorus, releasing them as the body needs; houses red marrow for blood cell production; and stores fat as yellow marrow. Bone is living, vascular tissue that remodels in response to the loads placed on it.',
  concepts: [
    { label: 'Support and maintain body shape', any: ['support', 'shape', 'framework', 'structure'] },
    { label: 'Protect organs', any: ['protect', 'protection', 'organ'] },
    { label: 'Provide levers and attachment sites for movement', any: ['lever', 'attachment', 'movement', 'muscle attach'] },
    { label: 'Store minerals — calcium and phosphorus', any: ['mineral', 'calcium', 'phosphorus'] },
    { label: 'Produce blood cells (red marrow)', any: ['blood cell', 'marrow', 'hematopoiesis'] },
    { label: 'Store fat / energy (yellow marrow)', any: ['fat', 'yellow marrow', 'energy'] }
  ]
},
{
  id: 'u1-6', unit: 1, page: 8,
  q: 'What are the two types of bone that give each bone its structure, and what would the disadvantage be if human bone were made entirely out of only one of those?',
  answer: 'Cortical (compact) bone forms the dense outer shell, and cancellous (trabecular or spongy) bone forms the porous internal lattice. If bone were entirely cortical it would be extremely heavy and rigid, brittle under impact because it could not absorb or distribute shock, and it would leave no marrow space for blood cell production. If bone were entirely cancellous it would be light but far too weak, deforming and fracturing under normal loads. The combination gives strength with acceptable weight and shock absorption.',
  concepts: [
    { label: 'Cortical / compact bone — dense outer shell', any: ['cortical', 'compact'] },
    { label: 'Cancellous / trabecular / spongy bone — porous inner lattice', any: ['cancellous', 'trabecular', 'spongy'] },
    { label: 'All compact would be too heavy and rigid', any: ['heavy', 'weight', 'dense', 'rigid'] },
    { label: 'All compact would be brittle — no shock absorption', any: ['brittle', 'shock', 'absorb', 'fracture', 'crack', 'snap'] },
    { label: 'All spongy would be too weak to bear load', any: ['weak', 'too soft', 'not strong', 'collapse', 'deform'] }
  ]
},
{
  id: 'u1-7', unit: 1, page: 9,
  q: 'What are the two purposes of bony protrusions?',
  answer: 'First, they are attachment sites — tendons, ligaments, and fascia anchor to them. Second, they improve mechanical advantage: by holding the tendon further from the joint\'s axis of rotation they lengthen the moment arm, so the muscle produces more torque for the same force. The greater trochanter and the calcaneal tuberosity are good examples.',
  concepts: [
    { label: 'Attachment site for tendons, ligaments, and fascia', any: ['attachment', 'attach', 'anchor', 'tendon', 'ligament'] },
    { label: 'Increase mechanical advantage / leverage', any: ['mechanical advantage', 'leverage', 'lever', 'moment arm', 'torque', 'more force'] },
    { label: 'By moving the line of pull further from the joint axis', any: ['axis', 'further from the joint', 'distance', 'angle of pull', 'away from'] }
  ]
},
{
  id: 'u1-8', unit: 1, page: 9,
  q: 'Can bones relay a pain signal? If so, from which structure?',
  answer: 'Yes. The pain comes from the periosteum, the richly innervated membrane covering the outer surface of the bone. Mineralised bone itself has very little sensory innervation, which is why a bone bruise, a fracture, or a shin splint hurts so sharply — the periosteum is being irritated, stripped, or stretched.',
  concepts: [
    { label: 'Yes — bone can relay pain', any: ['yes', 'they can', 'it can', 'bones can'] },
    { label: 'The periosteum is the pain-sensitive structure', any: ['periosteum', 'perry osteum', 'outer covering', 'outer membrane', 'covering of the bone'] },
    { label: 'It is richly innervated / full of nerve endings', any: ['innervated', 'nerve ending', 'nerve', 'sensory', 'receptor'] },
    { label: 'Bone tissue itself is largely insensitive', any: ['bone itself', 'not the bone', 'inside the bone', 'insensitive', 'no nerves'] }
  ]
},
{
  id: 'u1-9', unit: 1, page: 9, short: true,
  q: 'What are the three types of cartilage, and which one is most widespread in the body?',
  answer: 'Hyaline cartilage, fibrocartilage, and elastic cartilage. Hyaline is the most widespread — it covers the articular surfaces of joints and forms the costal cartilages and much of the airway. Fibrocartilage is the tough, load-bearing type found in the intervertebral discs, the menisci, and the labrum. Elastic cartilage is the springy type in the external ear and epiglottis.',
  concepts: [
    { label: 'Hyaline cartilage — the most widespread', any: ['hyaline'] },
    { label: 'Fibrocartilage — discs, menisci, labrum', any: ['fibrocartilage', 'fibro cartilage'] },
    { label: 'Elastic cartilage — ear, epiglottis', any: ['elastic'] },
    { label: 'Hyaline is the most widespread / covers joint surfaces', any: ['most widespread', 'most common', 'most abundant', 'articular', 'joint surface'] }
  ]
},
{
  id: 'u1-10', unit: 1, page: 9, verify: true,
  q: 'What percentage of a ligament is composed of water? List the four functions that ligaments are responsible for providing.',
  answer: 'Roughly two-thirds of a ligament is water — commonly cited around 60 to 70 percent — with the remaining dry weight mostly type I collagen plus some elastin and ground substance. Their four functions: connect bone to bone; provide passive stability to the joint; guide and limit joint motion, restraining movement beyond the safe range; and supply proprioceptive feedback, because ligaments contain mechanoreceptors that tell the nervous system where the joint is and when it is nearing end range.',
  concepts: [
    { label: 'Roughly two-thirds water (about 60–70%)', any: ['60', '65', '66', '67', '70', 'two third', 'two-third'] },
    { label: 'Connect bone to bone', any: ['bone to bone', 'connect bone', 'attach bone', 'join bone'] },
    { label: 'Provide passive joint stability', any: ['stability', 'stabilize', 'stable', 'support the joint', 'passive'] },
    { label: 'Guide and limit joint motion', any: ['guide', 'limit', 'restrain', 'restrict', 'control motion', 'prevent excessive'] },
    { label: 'Provide proprioceptive feedback', any: ['proprioception', 'proprioceptive', 'feedback', 'sensory', 'mechanoreceptor', 'joint position'] }
  ]
},
{
  id: 'u1-11', unit: 1, page: 9,
  q: 'Explain the difference between creep and laxity in ligaments.',
  answer: 'Creep is a gradual, time-dependent elongation of the ligament under a sustained low load — water is squeezed out and the collagen fibres slowly stretch. It is temporary: given rest and rehydration the tissue returns to its original length. Laxity is permanent lengthening. It follows a load that exceeded the tissue\'s capacity, or repeated creep without adequate recovery, and the ligament no longer returns to length. The result is a joint that has lost passive restraint and is now unstable, so it must rely far more on active muscular control.',
  concepts: [
    { label: 'Creep is gradual elongation under sustained low load', any: ['sustained', 'prolonged', 'over time', 'gradual', 'slow', 'held', 'constant load', 'low load'] },
    { label: 'Creep is temporary and recovers with rest', any: ['temporary', 'recover', 'return to', 'reversible', 'rest', 'rehydrate', 'goes back'] },
    { label: 'Laxity is permanent lengthening', any: ['permanent', 'does not return', 'doesn\'t return', 'stays', 'lasting', 'irreversible'] },
    { label: 'Laxity follows excessive load or repeated creep', any: ['excessive', 'too much load', 'beyond', 'repeated', 'over and over', 'exceed'] },
    { label: 'Laxity leaves the joint unstable / dependent on muscle', any: ['unstable', 'instability', 'loses stability', 'muscle has to', 'rely on muscle'] }
  ]
},
{
  id: 'u1-12', unit: 1, page: 9,
  q: 'Explain three similarities between a joint capsule and a ligament.',
  answer: 'Both are dense connective tissue built mainly from type I collagen. Both attach bone to bone across a joint and provide passive restraint — guiding normal motion and limiting excessive motion. Both are innervated with mechanoreceptors and therefore contribute proprioceptive feedback. And both behave the same way mechanically: they undergo creep under sustained load and can become permanently lax or torn when overloaded. In many joints the capsule and its ligaments are so blended that they are effectively thickenings of the same structure.',
  concepts: [
    { label: 'Both are dense connective tissue, mostly type I collagen', any: ['connective tissue', 'collagen', 'same tissue', 'fibrous'] },
    { label: 'Both attach bone to bone and cross the joint', any: ['bone to bone', 'attach bone', 'cross the joint', 'connect'] },
    { label: 'Both provide passive stability and limit motion', any: ['passive', 'stability', 'stabilize', 'limit', 'restrain', 'restrict', 'guide'] },
    { label: 'Both are innervated and provide proprioception', any: ['proprioception', 'proprioceptive', 'mechanoreceptor', 'sensory', 'nerve', 'feedback'] },
    { label: 'Both can creep, become lax, or tear', any: ['creep', 'lax', 'tear', 'stretch out', 'injured'] }
  ]
},

/* ============================ UNIT 2: MUSCLE & FASCIA ============================ */
{
  id: 'u2-1', unit: 2, page: 11, short: true,
  q: 'Define the three primary types of muscle.',
  answer: 'Skeletal muscle is striated and under voluntary control; it attaches to bone and moves the skeleton. Cardiac muscle is striated but involuntary, found only in the heart, and contracts rhythmically on its own via its intrinsic conduction system. Smooth muscle is non-striated and involuntary, lining blood vessels, the airways, and the hollow organs of the digestive and urinary tracts.',
  concepts: [
    { label: 'Skeletal — striated, voluntary, moves bone', all: ['skeletal', 'voluntary'] },
    { label: 'Cardiac — striated, involuntary, heart only', any: ['cardiac', 'heart'] },
    { label: 'Smooth — non-striated, involuntary, vessels and organs', any: ['smooth'] },
    { label: 'Voluntary versus involuntary control distinguishes them', any: ['involuntary', 'voluntary', 'conscious control', 'automatic'] }
  ]
},
{
  id: 'u2-2', unit: 2, page: 11,
  q: 'How is a muscle\'s origin or insertion defined?',
  answer: 'The origin is the more proximal and more fixed attachment — the end that generally stays put when the muscle contracts. The insertion is the more distal and more movable attachment, the end that travels toward the origin. Those roles are not absolute: in a closed-chain movement the insertion is fixed and the origin moves instead. A push-up is a good example — the hands are anchored, so the pectoralis major moves its origin on the trunk toward its insertion on the humerus.',
  concepts: [
    { label: 'Origin is the proximal, more fixed attachment', any: ['proximal', 'fixed', 'stationary', 'stable end', 'does not move', 'closer to'] },
    { label: 'Insertion is the distal, more movable attachment', any: ['distal', 'movable', 'moveable', 'moves toward', 'farther', 'further'] },
    { label: 'The insertion normally moves toward the origin', any: ['moves toward', 'pulled toward', 'travels toward', 'move to the origin'] },
    { label: 'The roles reverse in a closed-chain movement', any: ['reverse', 'closed chain', 'closed kinetic', 'switch', 'opposite', 'flip'] }
  ]
},
{
  id: 'u2-3', unit: 2, page: 11,
  q: 'What is the function of a tendon? What primary tissue forms a tendon?',
  answer: 'A tendon transmits the force a muscle produces to the bone, so the muscle\'s contraction becomes joint movement. It also stores and returns elastic energy, which is what makes stretch-shortening movements like jumping efficient, and it contains the Golgi tendon organ, which monitors tension. Tendons are made of dense regular connective tissue — primarily type I collagen, laid down in tightly packed parallel bundles, which is what makes them extremely strong in tension along their line of pull.',
  concepts: [
    { label: 'Transmits muscle force to bone to produce movement', any: ['transmit', 'transfer', 'force to the bone', 'pull on the bone', 'attaches muscle to bone', 'muscle to bone'] },
    { label: 'Stores and returns elastic energy', any: ['elastic', 'energy', 'spring', 'recoil', 'stretch shortening'] },
    { label: 'Made of dense regular connective tissue', any: ['dense', 'connective tissue', 'regular'] },
    { label: 'Primarily type I collagen in parallel bundles', any: ['collagen', 'type 1', 'type i', 'parallel'] }
  ]
},
{
  id: 'u2-4', unit: 2, page: 11,
  q: 'What is the outer covering of a muscle called? To what other structure does it connect?',
  answer: 'The epimysium. It is continuous with the perimysium surrounding each fascicle and the endomysium surrounding each fibre, and at the ends of the muscle all three merge to form the tendon. The epimysium is also continuous with the surrounding deep fascia, which is why tension is transmitted between neighbouring muscles and not just along a single muscle\'s line of pull.',
  concepts: [
    { label: 'Epimysium', any: ['epimysium', 'epi mysium'] },
    { label: 'Continuous with perimysium and endomysium', any: ['perimysium', 'endomysium', 'fascicle'] },
    { label: 'Merges to form the tendon', any: ['tendon', 'becomes the tendon', 'forms the tendon'] },
    { label: 'Continuous with the surrounding fascia', any: ['fascia', 'fascial'] }
  ]
},
{
  id: 'u2-5', unit: 2, page: 11, short: true,
  q: 'What are the functional units of a muscle that allow it to shorten?',
  answer: 'Sarcomeres — the repeating contractile units arranged end to end within each myofibril, running from one Z-line to the next. Inside each sarcomere, myosin heads form cross-bridges with actin and pull the thin filaments toward the centre. That is the sliding filament mechanism: the filaments themselves do not shorten, they slide past one another, and the sum of thousands of sarcomeres shortening is the muscle shortening.',
  concepts: [
    { label: 'Sarcomeres', any: ['sarcomere', 'sarcomeres'] },
    { label: 'Contain actin and myosin filaments', any: ['actin', 'myosin', 'filament'] },
    { label: 'Cross-bridges pull the filaments past each other', any: ['cross bridge', 'crossbridge', 'pull', 'slide', 'sliding filament'] },
    { label: 'Arranged within myofibrils, Z-line to Z-line', any: ['myofibril', 'z line', 'z-line', 'end to end'] }
  ]
},
{
  id: 'u2-6', unit: 2, page: 11,
  q: 'Name and define the three actions a muscle can perform. What type of action occurs when the muscle\'s pulling force is greater than the resistance force?',
  answer: 'Concentric — the muscle shortens while producing tension. Eccentric — the muscle lengthens while still producing tension, controlling or decelerating the load. Isometric — the muscle produces tension with no change in length and no joint movement. When the muscle\'s pulling force is greater than the resistance, the action is concentric. When resistance is greater, it is eccentric; when the two are equal, it is isometric.',
  concepts: [
    { label: 'Concentric — muscle shortens under tension', all: ['concentric', 'shorten'] },
    { label: 'Eccentric — muscle lengthens under tension', all: ['eccentric', 'lengthen'] },
    { label: 'Isometric — tension with no change in length', any: ['isometric'] },
    { label: 'Pulling force greater than resistance = concentric', any: ['concentric', 'shortening'] }
  ]
},
{
  id: 'u2-7', unit: 2, page: 12,
  q: 'What three roles does muscle play? Explain how a force-couple relates to one of those roles and its importance for mobility at the shoulder.',
  answer: 'A muscle can act as an agonist or prime mover, producing the movement; as an antagonist, opposing it and controlling the opposite side of the joint; or as a synergist, assisting the prime mover, neutralising unwanted actions, and stabilising the joints the movement crosses. A force couple is a synergist relationship: two or more muscles pulling in different directions produce rotation about a joint that none could produce alone. At the shoulder, the upper trapezius, lower trapezius, and serratus anterior form the force couple that upwardly rotates the scapula. Without it the scapula cannot rotate as the arm rises, scapulohumeral rhythm breaks down, and the subacromial space closes — which is precisely how a client loses overhead range and starts to feel impingement.',
  concepts: [
    { label: 'Agonist / prime mover', any: ['agonist', 'prime mover', 'primary mover'] },
    { label: 'Antagonist', any: ['antagonist', 'opposing', 'opposite muscle'] },
    { label: 'Synergist / stabiliser', any: ['synergist', 'stabilizer', 'stabilise', 'stabilize', 'assist'] },
    { label: 'Force couple = muscles pulling in different directions to create rotation', any: ['different direction', 'opposite direction', 'together', 'rotation', 'rotate', 'two or more muscle'] },
    { label: 'Upper trap, lower trap, serratus anterior upwardly rotate the scapula', any: ['serratus anterior', 'trapezius', 'trap', 'upward rotation', 'upwardly rotate'] },
    { label: 'Required for scapulohumeral rhythm and overhead arm elevation', any: ['scapulohumeral', 'arm elevation', 'overhead', 'raise the arm', 'impingement', 'subacromial'] }
  ]
},
{
  id: 'u2-8', unit: 2, page: 12,
  q: 'What are the two primary functions of fascia? What other types of connective tissue are similar to fascia?',
  answer: 'First, fascia surrounds, separates, and compartmentalises — wrapping every muscle, bone, nerve, vessel, and organ so structures keep their shape and can glide against one another. Second, it connects and transmits force: fascia is continuous throughout the body, so tension generated in one region is distributed to others, and it is richly innervated, contributing to proprioception. Tissues with a similar composition and behaviour include tendons, ligaments, aponeuroses, joint capsules, retinacula, and the periosteum — all dense collagenous connective tissue.',
  concepts: [
    { label: 'Surrounds, separates, and compartmentalises structures', any: ['surround', 'separate', 'compartment', 'wrap', 'encase', 'cover', 'divide'] },
    { label: 'Connects structures and transmits force between them', any: ['transmit', 'transfer', 'connect', 'force', 'tension', 'distribute'] },
    { label: 'Continuous throughout the body; allows glide', any: ['continuous', 'throughout the body', 'head to toe', 'glide', 'slide', 'whole body'] },
    { label: 'Similar tissues: tendon, ligament, aponeurosis, joint capsule, periosteum', any: ['tendon', 'ligament', 'aponeurosis', 'joint capsule', 'periosteum', 'retinaculum'] }
  ]
},

/* ============================ UNIT 3: NERVOUS SYSTEM ============================ */
{
  id: 'u3-1', unit: 3, page: 14, verify: true,
  q: 'What are the nervous system\'s six primary functions?',
  answer: 'Sensory input — detecting change inside and outside the body. Integration — processing and interpreting that information. Motor output — initiating and controlling muscle and gland activity. Homeostasis — regulating heart rate, breathing, temperature, and digestion so the internal environment stays stable. Learning and memory — storing and refining motor programs and information. And higher-level function — thought, emotion, language, and consciousness.',
  concepts: [
    { label: 'Sensory input — detecting change', any: ['sensory', 'sensation', 'input', 'detect', 'receive information', 'stimulus'] },
    { label: 'Integration — processing and interpreting', any: ['integrat', 'process', 'interpret', 'analyze', 'analyse', 'make sense'] },
    { label: 'Motor output — controlling muscles and glands', any: ['motor', 'output', 'muscle contraction', 'movement', 'response'] },
    { label: 'Homeostasis — regulating the internal environment', any: ['homeostasis', 'regulate', 'internal environment', 'heart rate', 'breathing', 'temperature', 'digestion'] },
    { label: 'Learning and memory', any: ['learning', 'memory', 'remember', 'store'] },
    { label: 'Higher function — thought, emotion, consciousness', any: ['thought', 'thinking', 'emotion', 'consciousness', 'cognition', 'language'] }
  ]
},
{
  id: 'u3-2', unit: 3, page: 14, short: true,
  q: 'What are the two primary systems that compose the entire nervous system? Where is each system contained within the body?',
  answer: 'The central nervous system — the brain and the spinal cord — contained within the skull and the vertebral canal. And the peripheral nervous system — the cranial and spinal nerves and their branches, plus the ganglia — everything that lies outside those bony coverings, running out to the muscles, skin, and organs.',
  concepts: [
    { label: 'Central nervous system — brain and spinal cord', any: ['central nervous', 'cns'] },
    { label: 'Housed in the skull and vertebral column', any: ['skull', 'cranium', 'vertebral', 'spinal column', 'spine', 'bone'] },
    { label: 'Peripheral nervous system — nerves outside the CNS', any: ['peripheral', 'pns'] },
    { label: 'Cranial and spinal nerves running to the body', any: ['cranial nerve', 'spinal nerve', 'outside', 'everything else', 'branch', 'periphery'] }
  ]
},
{
  id: 'u3-3', unit: 3, page: 14,
  q: 'What is the primary role of a neuron? What are the three primary types of neurons? What three components form a typical neuron?',
  answer: 'A neuron receives, conducts, and transmits electrochemical signals — it is the communication cell of the nervous system. The three types are sensory (afferent) neurons carrying information toward the CNS, motor (efferent) neurons carrying commands away from the CNS to muscles and glands, and interneurons, which connect neurons to each other inside the CNS. The three components are the cell body or soma, the dendrites that receive incoming signals, and the axon that conducts the impulse away toward its target.',
  concepts: [
    { label: 'Transmits electrochemical signals / information', any: ['transmit', 'conduct', 'signal', 'impulse', 'communicate', 'information', 'electrical'] },
    { label: 'Sensory (afferent) neurons', any: ['sensory', 'afferent'] },
    { label: 'Motor (efferent) neurons', any: ['motor', 'efferent'] },
    { label: 'Interneurons', any: ['interneuron', 'inter neuron'] },
    { label: 'Cell body (soma)', any: ['cell body', 'soma'] },
    { label: 'Dendrites', any: ['dendrite'] },
    { label: 'Axon', any: ['axon'] }
  ]
},
{
  id: 'u3-4', unit: 3, page: 14,
  q: 'What is a synapse? What is the name of the synapse between a motor neuron and its muscle, and the neurotransmitter that is released?',
  answer: 'A synapse is the junction where one neuron communicates with another cell. The electrical impulse arriving at the axon terminal triggers release of a chemical neurotransmitter into the synaptic cleft, which binds receptors on the next cell and either excites or inhibits it. The synapse between a motor neuron and the muscle fibres it supplies is the neuromuscular junction, also called the motor end plate, and the neurotransmitter released there is acetylcholine.',
  concepts: [
    { label: 'Junction where one neuron communicates with another cell', any: ['junction', 'gap', 'connection', 'communicate', 'space between', 'cleft'] },
    { label: 'Neurotransmitter crosses the synaptic cleft', any: ['neurotransmitter', 'chemical', 'released', 'cross'] },
    { label: 'Neuromuscular junction / motor end plate', any: ['neuromuscular junction', 'motor end plate', 'end plate', 'nmj'] },
    { label: 'Acetylcholine', any: ['acetylcholine', 'ach', 'acetyl choline'] }
  ]
},
{
  id: 'u3-5', unit: 3, page: 15,
  q: 'What are the roles of glia? What is the primary difference between a neuron and a glial cell?',
  answer: 'Glia are the support cells of the nervous system. They insulate axons with myelin — oligodendrocytes in the CNS, Schwann cells in the PNS — which dramatically speeds conduction; they nourish neurons and regulate the chemical environment around them; astrocytes help form the blood–brain barrier; microglia act as the immune cells that clear debris and damaged tissue. The primary difference is that glia do not generate or transmit action potentials. They support and maintain; the neuron does the signalling. Glia also vastly outnumber neurons and retain the ability to divide.',
  concepts: [
    { label: 'Support, nourish, and maintain neurons', any: ['support', 'nourish', 'maintain', 'help', 'protect', 'feed'] },
    { label: 'Produce myelin to insulate axons and speed conduction', any: ['myelin', 'insulate', 'oligodendrocyte', 'schwann', 'speed'] },
    { label: 'Immune defence and clearing debris (microglia); blood–brain barrier', any: ['immune', 'microglia', 'debris', 'clean', 'blood brain barrier', 'astrocyte'] },
    { label: 'Glia do not transmit action potentials — neurons do the signalling', any: ['do not transmit', 'don\'t transmit', 'not transmit', 'no action potential', 'do not conduct', 'don\'t conduct', 'cannot send', 'don\'t signal', 'do not signal'] }
  ]
},
{
  id: 'u3-6', unit: 3, page: 15,
  q: 'What are the two subdivisions of the peripheral nervous system? Explain the function of each.',
  answer: 'The somatic nervous system handles voluntary function — it carries sensory information from the skin, muscles, and joints into the CNS, and carries motor commands out to skeletal muscle. That is the division you consciously drive when you train. The autonomic nervous system handles involuntary function, regulating smooth muscle, cardiac muscle, and glands. It splits further into the sympathetic branch, the fight-or-flight response that raises heart rate, blood pressure, and arousal, and the parasympathetic branch, the rest-and-digest state that lowers heart rate and supports recovery and digestion.',
  concepts: [
    { label: 'Somatic — voluntary control of skeletal muscle and sensation', any: ['somatic'] },
    { label: 'Autonomic — involuntary control of organs and glands', any: ['autonomic'] },
    { label: 'Sympathetic — fight or flight', any: ['sympathetic', 'fight or flight'] },
    { label: 'Parasympathetic — rest and digest', any: ['parasympathetic', 'rest and digest'] },
    { label: 'Voluntary versus involuntary distinction', any: ['voluntary', 'involuntary', 'conscious', 'automatic'] }
  ]
},
{
  id: 'u3-7', unit: 3, page: 15,
  q: 'What are the seven components that compose the central nervous system? What are the primary functions of each?',
  answer: 'The cerebrum — conscious thought, sensation, and voluntary movement planning and initiation. The diencephalon, containing the thalamus, which relays nearly all sensory information to the cortex, and the hypothalamus, which governs homeostasis, hormones, hunger, and temperature. The midbrain — visual and auditory reflexes and, via the basal ganglia connections, movement regulation. The pons — a bridge between the cerebrum and cerebellum, plus breathing regulation. The medulla oblongata — the vital autonomic centres for heart rate, blood pressure, and respiration. The cerebellum — coordination, timing, balance, and the accuracy and smoothness of movement. And the spinal cord — the conduction pathway between brain and periphery and the centre for reflexes.',
  concepts: [
    { label: 'Cerebrum — thought, sensation, voluntary movement', any: ['cerebrum', 'cerebral cortex', 'cortex'] },
    { label: 'Diencephalon — thalamus relay, hypothalamus homeostasis', any: ['diencephalon', 'thalamus', 'hypothalamus'] },
    { label: 'Midbrain', any: ['midbrain', 'mid brain'] },
    { label: 'Pons', any: ['pons'] },
    { label: 'Medulla — heart rate, breathing, blood pressure', any: ['medulla'] },
    { label: 'Cerebellum — coordination, timing, balance, accuracy', any: ['cerebellum'] },
    { label: 'Spinal cord — conduction and reflexes', any: ['spinal cord'] }
  ]
},
{
  id: 'u3-8', unit: 3, page: 15,
  q: 'Explain the spinal cord\'s structure and function.',
  answer: 'The spinal cord runs from the foramen magnum at the base of the skull down to roughly the first or second lumbar vertebra, where it tapers into the conus medullaris and continues as the cauda equina — a bundle of nerve roots. In cross-section, grey matter sits centrally in a butterfly or H shape and contains the cell bodies; white matter surrounds it and contains the myelinated ascending and descending tracts. Sensory fibres enter through the dorsal root, motor fibres exit through the ventral root, and they merge into a mixed spinal nerve. Functionally it does two things: it conducts information up to and down from the brain, and it independently mediates reflexes without waiting for the brain.',
  concepts: [
    { label: 'Runs from the brainstem/foramen magnum to about L1–L2', any: ['foramen magnum', 'brainstem', 'l1', 'l2', 'first lumbar', 'second lumbar', 'top of the'] },
    { label: 'Grey matter centrally (cell bodies), white matter outside (tracts)', any: ['gray matter', 'grey matter', 'white matter', 'butterfly', 'h shape'] },
    { label: 'Sensory in through the dorsal root, motor out through the ventral root', any: ['dorsal root', 'ventral root', 'posterior root', 'anterior root', 'sensory in', 'motor out'] },
    { label: 'Conducts ascending and descending information', any: ['ascending', 'descending', 'up and down', 'to the brain', 'conduct', 'pathway', 'highway'] },
    { label: 'Mediates reflexes independently of the brain', any: ['reflex', 'without the brain', 'independent'] }
  ]
},
{
  id: 'u3-9', unit: 3, page: 16, short: true,
  q: 'Outline the three types of nerves and the direction in which each type carries information.',
  answer: 'Sensory or afferent nerves carry information from the periphery — skin, muscles, joints, organs — toward the central nervous system. Motor or efferent nerves carry commands away from the CNS out to muscles and glands. Mixed nerves contain both, carrying information in both directions; most spinal nerves are mixed.',
  concepts: [
    { label: 'Sensory / afferent — periphery toward the CNS', any: ['sensory', 'afferent'] },
    { label: 'Motor / efferent — CNS out to muscles and glands', any: ['motor', 'efferent'] },
    { label: 'Mixed — carries both directions', any: ['mixed', 'both'] },
    { label: 'Direction stated: toward the CNS versus away from it', any: ['toward', 'to the brain', 'away from', 'from the brain', 'up', 'down', 'in and out'] }
  ]
},
{
  id: 'u3-10', unit: 3, page: 16, short: true,
  q: 'How many pairs of spinal nerves are in the human body? Outline the five regions of spinal nerves along with the number of nerve pairs in each region.',
  answer: 'There are 31 pairs of spinal nerves. Cervical — 8 pairs, even though there are only 7 cervical vertebrae. Thoracic — 12. Lumbar — 5. Sacral — 5. Coccygeal — 1.',
  concepts: [
    { label: '31 pairs in total', any: ['31', 'thirty one', 'thirty-one'] },
    { label: 'Cervical — 8 pairs', all: ['cervical', '8'] },
    { label: 'Thoracic — 12 pairs', all: ['thoracic', '12'] },
    { label: 'Lumbar — 5 pairs', all: ['lumbar', '5'] },
    { label: 'Sacral — 5 pairs', any: ['sacral', 'sacrum'] },
    { label: 'Coccygeal — 1 pair', any: ['coccygeal', 'coccyx'] }
  ]
},
{
  id: 'u3-11', unit: 3, page: 16,
  q: 'Explain Henneman\'s size principle.',
  answer: 'Motor units are recruited in a fixed order, from smallest to largest. The small, low-threshold motor neurons that supply slow-twitch type I fibres fire first because they are easiest to depolarise; as the force demand rises, progressively larger, higher-threshold motor units supplying fast-twitch type II fibres are added. They are de-recruited in reverse order as force drops. The practical consequence for corrective exercise: light loads never reach the largest motor units, so if a client needs to recruit high-threshold fibres you must either load them or move fast enough to demand that force — and conversely, low-load corrective work targets the smaller stabilising units first.',
  concepts: [
    { label: 'Motor units recruited in order from smallest to largest', any: ['smallest to largest', 'small to large', 'order', 'sequence', 'smallest first', 'size order'] },
    { label: 'Small, low-threshold, slow-twitch type I units first', any: ['low threshold', 'slow twitch', 'type 1', 'type i', 'small motor'] },
    { label: 'Larger, high-threshold, fast-twitch type II units added as demand rises', any: ['high threshold', 'fast twitch', 'type 2', 'type ii', 'larger motor', 'more force', 'greater demand'] },
    { label: 'De-recruited in reverse order', any: ['reverse', 'opposite order', 'backward'] }
  ]
},
{
  id: 'u3-12', unit: 3, page: 16, verify: true,
  q: 'What is a motor neuron pool? How many spinal segments are involved for the biceps\' motor neuron pool?',
  answer: 'A motor neuron pool is the entire group of alpha motor neurons that innervate one particular muscle. Those neurons are not confined to a single spinal level — they are distributed across several adjacent segments of the cord. The biceps brachii is supplied by the musculocutaneous nerve arising from roughly C5 and C6 — commonly given as C5 to C7 — so its pool spans on the order of two to three spinal segments. That matters clinically: a problem at one nerve root weakens but rarely abolishes a muscle, because the rest of the pool still contributes.',
  concepts: [
    { label: 'All the motor neurons innervating a single muscle', any: ['all the motor neuron', 'group of motor neuron', 'motor neurons that innervate', 'supply one muscle', 'same muscle', 'collection'] },
    { label: 'Spread across several adjacent spinal segments, not just one', any: ['several segment', 'multiple segment', 'more than one', 'spread', 'span', 'adjacent', 'different level'] },
    { label: 'Biceps pool spans roughly C5–C7 — about two to three segments', any: ['c5', 'c6', 'c7', 'two to three', '2 to 3', '3 segment', '2 segment'] },
    { label: 'Musculocutaneous nerve supplies the biceps', any: ['musculocutaneous', 'musculo cutaneous'] }
  ]
},
{
  id: 'u3-13', unit: 3, page: 16, short: true,
  q: 'Make a simple drawing of the brain. Label the three components that make up the motor cortex.',
  answer: 'The three components of the motor cortex, all sitting in the frontal lobe just in front of the central sulcus: the primary motor cortex, which sends the direct commands that execute movement and is somatotopically mapped as the motor homunculus; the premotor cortex, which plans and prepares movement, especially movement guided by external cues; and the supplementary motor area, which sequences and organises complex, internally-generated, and bilateral movements.',
  concepts: [
    { label: 'Primary motor cortex — executes movement', any: ['primary motor'] },
    { label: 'Premotor cortex — plans and prepares movement', any: ['premotor', 'pre motor'] },
    { label: 'Supplementary motor area — sequences complex movement', any: ['supplementary motor', 'supplementary area', 'sma'] },
    { label: 'Located in the frontal lobe, anterior to the central sulcus', any: ['frontal lobe', 'central sulcus', 'front of the brain', 'anterior'] }
  ]
},
{
  id: 'u3-14', unit: 3, page: 17,
  q: 'What are the primary functions of the motor cortex (pyramidal) and brainstem (extrapyramidal) tracts?',
  answer: 'The pyramidal, or corticospinal, tracts run directly from the motor cortex to the spinal cord and drive voluntary, precise, skilled movement — especially fine distal movement of the hands and fingers. They are the conscious, deliberate pathway you use when learning a new pattern. The extrapyramidal tracts originate in the brainstem nuclei and handle everything automatic underneath that: postural tone, balance, anticipatory postural adjustments, and gross, subconscious movement. In corrective exercise you use both — the pyramidal system to consciously learn the new pattern, and repetition to hand it off to the extrapyramidal and subcortical systems so it runs without attention.',
  concepts: [
    { label: 'Pyramidal / corticospinal — voluntary, skilled, precise movement', any: ['voluntary', 'conscious', 'skilled', 'fine', 'precise', 'deliberate'] },
    { label: 'Especially fine distal control — hands and fingers', any: ['distal', 'hand', 'finger', 'fine motor'] },
    { label: 'Extrapyramidal / brainstem — posture, tone, balance', any: ['posture', 'postural', 'tone', 'balance', 'equilibrium'] },
    { label: 'Extrapyramidal is automatic and subconscious, gross movement', any: ['automatic', 'subconscious', 'unconscious', 'involuntary', 'gross', 'without thinking'] }
  ]
},
{
  id: 'u3-15', unit: 3, page: 17, verify: true,
  q: 'How many ascending (sensory) tracts are in the human body? What types of sensations do these tracts carry, and in what direction?',
  answer: 'There are three main ascending sensory systems, and all of them carry information in one direction — upward, from the periphery to the brain. The dorsal column–medial lemniscus pathway carries fine discriminative touch, vibration, pressure, and conscious proprioception. The spinothalamic, or anterolateral, pathway carries pain, temperature, and crude touch. The spinocerebellar tracts carry unconscious proprioception straight to the cerebellum, which is what lets the cerebellum coordinate movement without you having to think about limb position.',
  concepts: [
    { label: 'Three main ascending systems', any: ['3', 'three'] },
    { label: 'Dorsal column — fine touch, vibration, conscious proprioception', any: ['dorsal column', 'medial lemniscus', 'fine touch', 'vibration', 'discriminative'] },
    { label: 'Spinothalamic — pain, temperature, crude touch', any: ['spinothalamic', 'anterolateral', 'pain', 'temperature'] },
    { label: 'Spinocerebellar — unconscious proprioception to the cerebellum', any: ['spinocerebellar', 'cerebellum', 'unconscious proprioception'] },
    { label: 'All travel upward, from periphery to brain', any: ['up', 'upward', 'ascend', 'to the brain', 'toward the brain', 'afferent'] }
  ]
},
{
  id: 'u3-16', unit: 3, page: 17,
  q: 'What is the primary function of interneurons?',
  answer: 'Interneurons connect neurons to one another within the central nervous system — they sit between sensory input and motor output and integrate, relay, and modulate the signal. They are what allows a reflex to run at the level of the spinal cord without the brain, and what produces reciprocal inhibition: when an agonist is told to contract, interneurons simultaneously inhibit its antagonist so the movement is not fought. They are the bulk of the neurons in the CNS.',
  concepts: [
    { label: 'Connect neurons to each other within the CNS', any: ['connect', 'between', 'link', 'communicate', 'within the cns', 'central nervous'] },
    { label: 'Integrate and modulate signals between sensory and motor', any: ['integrat', 'modulate', 'process', 'relay', 'interpret', 'sensory and motor'] },
    { label: 'Enable spinal reflexes without the brain', any: ['reflex', 'without the brain', 'spinal cord'] },
    { label: 'Produce reciprocal inhibition of the antagonist', any: ['reciprocal inhibition', 'inhibit', 'antagonist', 'relax'] }
  ]
},
{
  id: 'u3-17', unit: 3, page: 17,
  q: 'Define the structure and function of muscle spindles and Golgi tendon organs. How does a muscle spindle remain the same relative length as that of the muscle?',
  answer: 'Muscle spindles are intrafusal fibres lying in parallel with the regular extrafusal fibres inside the muscle belly, wrapped by sensory endings. They detect muscle length and, especially, the rate of change in length — a fast stretch triggers the stretch reflex, which contracts the muscle to resist being lengthened. Golgi tendon organs sit at the musculotendinous junction, in series with the fibres, and detect tension rather than length; when tension is high they produce autogenic inhibition, reducing the drive to that muscle. The spindle keeps its relative length through the gamma motor neurons: as the alpha motor neurons shorten the extrafusal fibres, gamma motor neurons simultaneously contract the ends of the intrafusal fibres. That alpha–gamma co-activation keeps the spindle taut and sensitive at every muscle length, instead of going slack and blind whenever the muscle shortens.',
  concepts: [
    { label: 'Spindle: intrafusal fibres in parallel within the muscle belly', any: ['intrafusal', 'parallel', 'in the muscle belly', 'within the muscle'] },
    { label: 'Spindle detects length and rate of change — triggers the stretch reflex', any: ['length', 'rate of change', 'speed', 'stretch reflex', 'how fast'] },
    { label: 'GTO sits at the musculotendinous junction, in series', any: ['musculotendinous', 'tendon', 'in series', 'junction'] },
    { label: 'GTO detects tension/force and causes autogenic inhibition', any: ['tension', 'force', 'autogenic inhibition', 'inhibit', 'relax', 'shut'] },
    { label: 'Gamma motor neurons contract the intrafusal fibres', any: ['gamma'] },
    { label: 'Alpha–gamma co-activation keeps the spindle taut and sensitive', any: ['co activation', 'coactivation', 'alpha', 'same time', 'simultaneous', 'keeps it taut', 'stays tight', 'sensitive'] }
  ]
},

/* ============================ UNIT 4: JOINT ACTIONS ============================ */
{
  id: 'u4-1', unit: 4, page: 19, verify: true,
  q: 'What is the purpose of referencing the body from the anatomical position? Name and define the 12 anatomical terms of location.',
  answer: 'The anatomical position — standing upright, feet forward, arms at the sides with palms forward — is a universal reference. It means a term like "anterior" describes the same surface no matter how the person happens to be standing, lying, or moving, so any two professionals describing a body are describing the same thing. The twelve terms of location: anterior, toward the front; posterior, toward the back; superior, toward the head; inferior, toward the feet; medial, toward the midline; lateral, away from the midline; proximal, closer to the trunk or point of attachment; distal, farther from it; superficial, closer to the surface; deep, farther beneath the surface; ipsilateral, on the same side of the body; and contralateral, on the opposite side.',
  concepts: [
    { label: 'A universal reference so terms mean the same thing every time', any: ['universal', 'standard', 'reference', 'common language', 'same thing', 'consistent', 'regardless of position', 'no matter'] },
    { label: 'Anterior and posterior — front and back', all: ['anterior', 'posterior'] },
    { label: 'Superior and inferior — toward the head and toward the feet', all: ['superior', 'inferior'] },
    { label: 'Medial and lateral — toward and away from the midline', all: ['medial', 'lateral'] },
    { label: 'Proximal and distal — nearer and farther from the attachment', all: ['proximal', 'distal'] },
    { label: 'Superficial and deep', all: ['superficial', 'deep'] },
    { label: 'Ipsilateral and contralateral — same side and opposite side', any: ['ipsilateral', 'contralateral'] }
  ]
},
{
  id: 'u4-2', unit: 4, page: 19,
  q: 'Describe the three primary planes of movement. Which types of body movements are associated with each plane?',
  answer: 'The sagittal plane divides the body into left and right halves; movements in it are flexion and extension, plus dorsiflexion and plantarflexion at the ankle. Walking, squatting, curling, and pressing forward all live here. The frontal, or coronal, plane divides front from back; its movements are abduction and adduction, lateral flexion of the spine, inversion and eversion of the foot, and scapular elevation and depression — side lunges, lateral raises. The transverse plane divides top from bottom; its movements are rotation — internal and external rotation, spinal rotation, pronation and supination, horizontal abduction and adduction. Throwing and swinging are transverse-plane dominant, and it is the plane most often neglected in training.',
  concepts: [
    { label: 'Sagittal — divides left and right', any: ['sagittal'] },
    { label: 'Sagittal movements: flexion, extension, dorsiflexion, plantarflexion', any: ['flexion', 'extension', 'dorsiflexion', 'plantarflexion'] },
    { label: 'Frontal / coronal — divides front and back', any: ['frontal', 'coronal'] },
    { label: 'Frontal movements: abduction, adduction, lateral flexion, inversion/eversion', any: ['abduction', 'adduction', 'lateral flexion', 'side bend', 'inversion', 'eversion'] },
    { label: 'Transverse — divides top and bottom', any: ['transverse', 'horizontal plane'] },
    { label: 'Transverse movements: rotation, pronation/supination, horizontal ab/adduction', any: ['rotation', 'rotate', 'pronation', 'supination', 'twist', 'horizontal'] }
  ]
},
{
  id: 'u4-3', unit: 4, page: 19,
  q: 'Explain the relationship between the direction of rotation and the direction of resistance. How does the direction of resistance differ when using free weights versus a cable that is pulling horizontally?',
  answer: 'A muscle has to produce torque in the direction opposite the way the resistance is trying to rotate the joint. So to identify what a muscle is doing, you look at which way the resistance is turning the joint and know the muscle must be resisting exactly that. With free weights the resistance is gravity, so it always acts straight down. The joint is challenged most where the limb is horizontal — where the moment arm is longest — and there is no resistance at all at the top of many lifts, because the load sits directly over the joint. A horizontally pulling cable applies resistance along the line of the cable instead, so the hardest point of the movement is wherever the limb is perpendicular to that line. That lets you load a joint in directions gravity simply cannot — resisting hip adduction, or shoulder internal and external rotation in the transverse plane while standing.',
  concepts: [
    { label: 'The muscle must produce torque opposite the direction of resistance', any: ['opposite', 'against', 'resist', 'counter', 'oppose'] },
    { label: 'Free weight resistance always acts vertically downward (gravity)', any: ['gravity', 'straight down', 'downward', 'vertical', 'toward the floor'] },
    { label: 'The challenge peaks where the moment arm is longest / limb is horizontal', any: ['moment arm', 'lever arm', 'horizontal', 'hardest', 'most difficult', 'parallel to the floor', 'perpendicular'] },
    { label: 'A cable applies resistance along its own line of pull', any: ['line of pull', 'direction of the cable', 'along the cable', 'horizontal pull', 'toward the machine'] },
    { label: 'Cables load directions gravity cannot — e.g. transverse-plane rotation', any: ['transverse', 'rotation', 'cannot with gravity', 'can not with gravity', 'different angle', 'any direction', 'sideways'] }
  ]
},
{
  id: 'u4-4', unit: 4, page: 19, short: true,
  q: 'Outline the movements the cervical spine is capable of performing. In which plane does each movement occur?',
  answer: 'Flexion and extension in the sagittal plane. Lateral flexion, to each side, in the frontal plane. Rotation, to each side, in the transverse plane. Protraction and retraction — the chin poking forward and drawing back — also occur in the sagittal plane. Roughly half of all cervical rotation happens at a single joint, the atlantoaxial joint between C1 and C2.',
  concepts: [
    { label: 'Flexion and extension — sagittal plane', all: ['flexion', 'sagittal'] },
    { label: 'Lateral flexion — frontal plane', any: ['lateral flexion', 'side bend', 'frontal'] },
    { label: 'Rotation — transverse plane', any: ['rotation', 'transverse', 'rotate'] },
    { label: 'Protraction and retraction — sagittal plane', any: ['protraction', 'retraction', 'chin', 'forward and back'] }
  ]
},
{
  id: 'u4-5', unit: 4, page: 19,
  q: 'What components form the shoulder girdle? What is the advantage and disadvantage of the structure of the glenohumeral joint?',
  answer: 'The shoulder girdle is formed by the clavicle and the scapula, articulating with the sternum and the humerus, and it functions through four articulations: the glenohumeral joint, the acromioclavicular joint, the sternoclavicular joint, and the scapulothoracic region, where the scapula glides on the ribcage. The glenohumeral joint is a ball-and-socket with a very large humeral head sitting on a very shallow, small glenoid fossa — only about a third of the head is in contact at any time. The advantage is mobility: it has the greatest range of motion of any joint in the body, in all three planes. The disadvantage is that it has almost no bony stability, so it depends on the labrum, capsule, ligaments, and above all the rotator cuff and scapular muscles — which makes it the most commonly dislocated joint in the body and highly vulnerable when those stabilisers fail.',
  concepts: [
    { label: 'Clavicle, scapula, humerus, and sternum/ribcage', any: ['clavicle', 'scapula', 'humerus', 'sternum'] },
    { label: 'Four articulations: GH, AC, SC, scapulothoracic', any: ['glenohumeral', 'acromioclavicular', 'sternoclavicular', 'scapulothoracic'] },
    { label: 'Large humeral head on a shallow glenoid — ball and socket', any: ['shallow', 'ball and socket', 'glenoid', 'small socket', 'golf ball'] },
    { label: 'Advantage: greatest range of motion in the body', any: ['range of motion', 'mobility', 'mobile', 'most movement', 'greatest rom', 'move the most'] },
    { label: 'Disadvantage: least stable, most commonly dislocated', any: ['unstable', 'instability', 'least stable', 'dislocat', 'vulnerable', 'injury'] },
    { label: 'Depends on labrum, capsule, ligaments, and rotator cuff for stability', any: ['labrum', 'rotator cuff', 'capsule', 'ligament', 'muscle for stability', 'soft tissue'] }
  ]
},
{
  id: 'u4-6', unit: 4, page: 20,
  q: 'Outline the 12 movements the shoulder complex is capable of performing. In which plane does each movement occur?',
  answer: 'At the glenohumeral joint: flexion and extension in the sagittal plane; abduction and adduction in the frontal plane; internal and external rotation in the transverse plane; and horizontal abduction and horizontal adduction, also transverse. At the scapula: elevation and depression in the frontal plane; protraction (abduction) and retraction (adduction) in the transverse plane; and upward and downward rotation in the frontal plane. Circumduction is the combination of all of them.',
  concepts: [
    { label: 'Flexion and extension — sagittal', all: ['flexion', 'sagittal'] },
    { label: 'Abduction and adduction — frontal', any: ['abduction', 'adduction'] },
    { label: 'Internal and external rotation — transverse', any: ['internal rotation', 'external rotation', 'medial rotation', 'lateral rotation'] },
    { label: 'Horizontal abduction and adduction — transverse', any: ['horizontal abduction', 'horizontal adduction', 'horizontal'] },
    { label: 'Scapular elevation and depression — frontal', any: ['elevation', 'depression', 'shrug'] },
    { label: 'Scapular protraction and retraction — transverse', any: ['protraction', 'retraction'] },
    { label: 'Scapular upward and downward rotation — frontal', any: ['upward rotation', 'downward rotation'] }
  ]
},
{
  id: 'u4-7', unit: 4, page: 20, short: true,
  q: 'Outline the movements the thoracic/lumbar spine is capable of performing. In which plane does each movement occur?',
  answer: 'Flexion and extension in the sagittal plane, lateral flexion to each side in the frontal plane, and rotation to each side in the transverse plane. The distribution matters more than the list: the thoracic spine supplies the great majority of the spine\'s rotation, because of its facet orientation, while the lumbar spine is built mainly for flexion and extension and permits only a few degrees of rotation in total. Asking the lumbar spine to produce rotation it does not have is a common source of low back trouble.',
  concepts: [
    { label: 'Flexion and extension — sagittal plane', all: ['flexion', 'sagittal'] },
    { label: 'Lateral flexion — frontal plane', any: ['lateral flexion', 'side bend', 'frontal'] },
    { label: 'Rotation — transverse plane', any: ['rotation', 'transverse', 'rotate'] },
    { label: 'Thoracic spine provides most of the rotation', any: ['thoracic', 'most rotation', 'more rotation', 't spine'] },
    { label: 'Lumbar spine is built for flexion/extension, very little rotation', any: ['lumbar', 'little rotation', 'limited rotation', 'not much rotation', 'few degrees'] }
  ]
},
{
  id: 'u4-8', unit: 4, page: 20,
  q: 'What is similar about the structure and function of the glenohumeral joint and the hip joint?',
  answer: 'Both are triaxial ball-and-socket synovial joints with three degrees of freedom, so both move in all three planes — flexion and extension, abduction and adduction, internal and external rotation, and circumduction. Both have a fibrocartilaginous labrum deepening the socket, a strong capsule reinforced by ligaments, and a set of deep rotator muscles that compress the head into the socket and provide dynamic stability — the rotator cuff at the shoulder, the deep external rotators at the hip. The difference is the trade-off each one makes: the hip has a deep acetabulum, so it trades range for stability and load-bearing; the shoulder has a shallow glenoid, so it trades stability for range.',
  concepts: [
    { label: 'Both are ball-and-socket synovial joints', any: ['ball and socket', 'ball-and-socket', 'synovial'] },
    { label: 'Both have three degrees of freedom and move in all three planes', any: ['three degrees', '3 degrees', 'all three plane', 'triaxial', 'three plane'] },
    { label: 'Both have a labrum deepening the socket', any: ['labrum', 'labral'] },
    { label: 'Both have a capsule and ligaments', any: ['capsule', 'ligament'] },
    { label: 'Both rely on deep rotators for dynamic stability', any: ['rotator cuff', 'deep rotator', 'external rotator', 'dynamic stabilit', 'muscular stabilit', 'compress'] }
  ]
},
{
  id: 'u4-9', unit: 4, page: 20, short: true,
  q: 'Outline the movements the hip joint is capable of performing. In which plane does each movement occur?',
  answer: 'Flexion and extension in the sagittal plane. Abduction and adduction in the frontal plane. Internal and external rotation in the transverse plane. And circumduction, which combines all three. Because the femur and the pelvis can each move on the other, hip motion can also be produced by tilting the pelvis on a fixed femur — which is exactly what you see when a client "gains" hip flexion in a squat by tucking the pelvis under.',
  concepts: [
    { label: 'Flexion and extension — sagittal plane', all: ['flexion', 'sagittal'] },
    { label: 'Abduction and adduction — frontal plane', any: ['abduction', 'adduction', 'frontal'] },
    { label: 'Internal and external rotation — transverse plane', any: ['internal rotation', 'external rotation', 'transverse'] },
    { label: 'Circumduction combines all three', any: ['circumduction', 'combination', 'all three'] }
  ]
},
{
  id: 'u4-10', unit: 4, page: 21,
  q: 'Where are the areas of articulation at the knee joint? Outline the movements the knee joint is capable of performing.',
  answer: 'The knee has two articulations: the tibiofemoral joint, between the femoral condyles and the tibial plateau, and the patellofemoral joint, where the patella tracks in the trochlear groove of the femur. The proximal tibiofibular joint sits alongside but is not part of the knee proper. Movements: flexion and extension in the sagittal plane, which is the knee\'s main job; plus a small amount of internal and external tibial rotation that is only available when the knee is flexed. At terminal extension the tibia externally rotates on the femur — the screw-home mechanism — which locks the knee for efficient standing, and the popliteus has to unlock it before flexion can begin.',
  concepts: [
    { label: 'Tibiofemoral joint', any: ['tibiofemoral', 'tibio femoral', 'femur and tibia', 'tibia and femur'] },
    { label: 'Patellofemoral joint', any: ['patellofemoral', 'patella femoral', 'kneecap', 'patella'] },
    { label: 'Flexion and extension in the sagittal plane', any: ['flexion', 'extension', 'sagittal'] },
    { label: 'Small internal/external tibial rotation, available only when flexed', any: ['rotation', 'rotate', 'when flexed', 'bent', 'small amount', 'slight'] },
    { label: 'Screw-home mechanism locks the knee at terminal extension', any: ['screw home', 'screw-home', 'lock', 'terminal extension', 'popliteus'] }
  ]
},
{
  id: 'u4-11', unit: 4, page: 21,
  q: 'How many joints form the elbow region? What are the muscles and joint actions at the elbow?',
  answer: 'Three joints share the capsule of the elbow region: the humeroulnar joint, the humeroradial joint, and the proximal radioulnar joint. The actions and their muscles: flexion — biceps brachii, brachialis, and brachioradialis; extension — triceps brachii, assisted by anconeus; supination — supinator and biceps brachii, which is why the biceps is strongest curling with the palm up; and pronation — pronator teres and pronator quadratus. Flexion and extension happen in the sagittal plane at the humeroulnar and humeroradial joints; pronation and supination happen in the transverse plane at the radioulnar joints.',
  concepts: [
    { label: 'Three joints', any: ['3', 'three'] },
    { label: 'Humeroulnar, humeroradial, proximal radioulnar', any: ['humeroulnar', 'humeroradial', 'radioulnar', 'radio ulnar'] },
    { label: 'Flexion — biceps brachii, brachialis, brachioradialis', any: ['biceps', 'brachialis', 'brachioradialis'] },
    { label: 'Extension — triceps brachii and anconeus', any: ['triceps', 'anconeus'] },
    { label: 'Supination — supinator and biceps', any: ['supination', 'supinator'] },
    { label: 'Pronation — pronator teres and pronator quadratus', any: ['pronation', 'pronator'] }
  ]
},
{
  id: 'u4-12', unit: 4, page: 21, short: true,
  q: 'Outline the primary movements the wrist is capable of performing. In which plane does each movement occur?',
  answer: 'Flexion and extension in the sagittal plane. Radial deviation and ulnar deviation in the frontal plane — ulnar deviation has considerably more range than radial. Circumduction combines them. Pronation and supination are often felt as wrist movements but actually occur in the transverse plane at the proximal and distal radioulnar joints of the forearm, not at the wrist itself.',
  concepts: [
    { label: 'Flexion and extension — sagittal plane', all: ['flexion', 'sagittal'] },
    { label: 'Radial and ulnar deviation — frontal plane', any: ['radial deviation', 'ulnar deviation', 'deviation', 'frontal'] },
    { label: 'Pronation/supination occur at the radioulnar joints, not the wrist', any: ['radioulnar', 'forearm', 'not the wrist', 'not at the wrist', 'elbow'] }
  ]
},
{
  id: 'u4-13', unit: 4, page: 21,
  q: 'Which bones form the ankle joint? Outline the movements the ankle/foot is capable of performing. Which joint actions cause the foot to pronate?',
  answer: 'The talocrural joint — the ankle proper — is formed by the distal tibia and fibula creating a mortise around the talus. Movements: dorsiflexion and plantarflexion in the sagittal plane at the talocrural joint; inversion and eversion in the frontal plane, mostly at the subtalar joint; and abduction and adduction of the forefoot in the transverse plane. Pronation and supination are not single-plane movements — they are triplanar combinations. Pronation is eversion plus abduction plus dorsiflexion. Supination is the opposite: inversion plus adduction plus plantarflexion.',
  concepts: [
    { label: 'Tibia, fibula, and talus form the talocrural joint', any: ['tibia', 'fibula', 'talus', 'talocrural'] },
    { label: 'Dorsiflexion and plantarflexion — sagittal plane', any: ['dorsiflexion', 'plantarflexion', 'plantar flexion'] },
    { label: 'Inversion and eversion — frontal plane, at the subtalar joint', any: ['inversion', 'eversion', 'subtalar'] },
    { label: 'Abduction and adduction — transverse plane', any: ['abduction', 'adduction', 'transverse'] },
    { label: 'Pronation = eversion + abduction + dorsiflexion (triplanar)', any: ['eversion', 'abduction', 'dorsiflexion', 'triplanar', 'three plane', 'combination'] }
  ]
}

);
