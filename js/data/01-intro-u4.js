/* Introduction + Units 1–4 */
(function () {
const { k, kb } = CES;
const q = CES.q.bind(CES);

/* ===================== INTRODUCTION ===================== */

q(0, 'i-1',
  'What is a risk factor?',
  `A risk factor is any physical, psychological or environmental factor that can increase a person's likelihood of developing an injury or disease. It doesn't guarantee the outcome — it raises the odds.

Risk factors are either modifiable (something you can change: strength, mobility, motor control, body weight, training load, footwear, technique) or non-modifiable (age, sex, previous injury, genetics, bony structure). As a Corrective Exercise Specialist your entire job lives in the modifiable column — you can't change someone's acetabular depth, but you can change how well they control their hip.`,
  [
    k('Increases the probability/likelihood of injury or disease', 'increase|raises|greater|higher|more likely|probability|likelihood|chance|odds'),
    k('It can be physical, psychological or environmental', 'physical|psychological|environmental|mental|emotional|lifestyle'),
    k('It raises the odds — it does not guarantee the outcome', 'not guarantee|doesn\'t guarantee|does not mean|not certain|not a cause|doesn\'t cause|not causation|predisposes'),
    kb('Modifiable vs non-modifiable', 'modifiable|changeable|can change|can\'t change|cannot change|non modifiable'),
  ]);

q(0, 'i-2',
  'List three reasons people are often unprepared for high-intensity exercise.',
  `1. They live sedentary lives. Prolonged sitting at a desk and in a car means the tissues, joints and motor patterns have never been loaded in the ranges that intense exercise demands.

2. They have a history of injury that was never fully resolved. Pain and swelling inhibit muscles, and people go back to activity once the pain stops rather than once the function returns — so the deficit is still there years later.

3. They progress too much, too fast. They jump into a high-intensity program (a bootcamp, a race, a new sport) without building a base of mobility, stability and strength first, so intensity outruns capacity.

Also commonly cited: poor movement quality / motor control they've never been taught, and the fact that most people's day-to-day life places almost no demand on the body, so "normal life" isn't preparation for anything.`,
  [
    k('Sedentary lifestyle / prolonged sitting / desk jobs', 'sedentary|sitting|sit all day|desk|inactive|inactivity|lack of activity|don\'t move'),
    k('Previous or unresolved injury', 'previous injury|prior injury|past injury|old injury|history of injury|unresolved|injury history|re injury|reinjury'),
    k('Too much too soon / poor progression / no base', 'too much too soon|too fast|progress|progression|no base|jump right in|jumping in|not ready|weekend warrior|bootcamp|boot camp'),
    kb('Poor movement quality or motor control', 'movement quality|motor control|poor technique|bad form|movement pattern'),
  ]);

q(0, 'i-3',
  'What are the three potential benefits of corrective exercise?',
  `1. Improve performance — take someone who is already functioning and make them better: more range, better mechanics, more force expressed through a cleaner pattern.

2. Restore performance — take someone who has lost function after injury, surgery or a long layoff and give it back.

3. Reduce injury risk — clean up the modifiable risk factors (mobility restrictions, poor motor control, instability, asymmetry) before they become an injury.`,
  [
    k('Improve performance', 'improve performance|improved performance|improve their performance|enhance performance|better performance'),
    k('Restore performance', 'restore|restoring|regain|return|recover|get back'),
    k('Reduce injury risk', 'reduce injury|reduce the risk|injury risk|lower risk|prevent injury|injury prevention|decrease injury|less likely to get injured'),
  ]);

q(0, 'i-4',
  'Explain the primary difference between a health-care professional and a personal trainer with regard to hands-on interventions.',
  `A health-care professional — a physical therapist, chiropractor, athletic trainer, physician, massage therapist — is licensed to evaluate, diagnose and treat. That licence is what permits hands-on interventions: manual therapy, joint mobilisation and manipulation, soft tissue treatment, and treatment of pain and injury.

A personal trainer (including a Corrective Exercise Specialist) is not licensed to diagnose or treat anything. Your hands-on contact is limited to what supports the exercise: tactile cueing, facilitation, positioning, spotting, guiding a client into a position. You are touching to teach a movement — not to treat a tissue.

Practically: the moment the intervention becomes treatment of a condition rather than instruction of an exercise, you are outside your scope and you refer out.`,
  [
    k('Health-care professionals are licensed / can diagnose and treat', 'licensed|license|licence|diagnose|diagnosis|treat|treatment|credential|scope of practice|legally'),
    k('They may perform manual therapy / hands-on treatment', 'manual therapy|manual|mobilization|mobilisation|manipulation|adjust|soft tissue|massage|hands on treatment'),
    k('Trainers cannot diagnose or treat', 'cannot diagnose|can\'t diagnose|not diagnose|cannot treat|can\'t treat|not treat|out of scope|outside.*scope|not licensed|scope of practice'),
    k('Trainer touch is limited to cueing / facilitation / positioning', 'cue|cueing|tactile|facilitate|facilitation|position|guide|spot|instruct|teach the movement'),
    kb('Refer out when it exceeds your scope', 'refer|referral|send them|send the client'),
  ]);

q(0, 'i-5',
  'What is a motor program, and how long does it typically take to make a permanent change to it?',
  `A motor program is a relatively automatic movement pattern produced by the nervous system — the stored blueprint that tells the right muscles to fire, in the right order, with the right timing and force. Once it exists, the movement runs without you thinking about it.

Permanent change takes MONTHS, not weeks. Waterbury is explicit about this: it takes soft-tissue mobilisations, corrective exercises and reassessments over the course of months to make permanent changes within tissues and motor programs.

The encouraging half of that: you can make a client move better within the very first session. Just don't confuse an immediate improvement with a permanent one — and don't let the client confuse them either. Practising a movement badly writes the program just as effectively as practising it well.`,
  [
    k('A stored set of neural instructions / blueprint for a movement', 'blueprint|template|plan|set of instructions|neural instruction|program stored|stored in|pattern|memory|command'),
    k('Held in the central nervous system / brain', 'central nervous system|cns|brain|nervous system|motor cortex|neural'),
    k('Allows the movement to run automatically without conscious thought', 'automatic|automatically|without thinking|subconscious|unconscious|don\'t have to think|second nature'),
    k('Permanent change takes months', 'month|months|long time|many sessions|not quick|takes a while'),
    kb('But movement can improve within the first session', 'first session|immediately|right away|same day|straight away'),
  ]);

q(0, 'i-6',
  'What is the primary goal of corrective exercise?',
  `To restore or improve the quality of a person's movement so they can do what their life or their sport actually asks of them — efficiently, and without pain.

Note what that is and isn't. The goal isn't "perfect posture," isn't a set of stretches, and isn't chasing every asymmetry you can find. It's better movement in service of a real-world outcome the client cares about. Corrective exercise is a means to their goal, not the goal.`,
  [
    k('Improve or restore the quality of movement', 'quality of movement|movement quality|improve movement|restore movement|better movement|move better|movement pattern|efficient movement'),
    k('So they can meet the demands of their life or sport', 'life|daily life|sport|activity|function|functional|what they need|demands|goals|activities of daily living'),
    k('Without pain / reduced pain', 'pain free|without pain|pain|painless|less pain'),
    kb('It is a means to the client\'s goal, not the goal itself', 'not the goal|means to an end|their goal|client\'s goal|serve the goal'),
  ]);

/* ===================== UNIT 1 — SKELETAL SYSTEM ===================== */

q(1, 'u1-1',
  'Explain the skeletal system\'s primary functions.',
  `1. Support — it's the structural framework that holds the body up and gives it shape.
2. Protection — the skull protects the brain, the ribcage the heart and lungs, the vertebral column the spinal cord, the pelvis the pelvic organs.
3. Movement — bones act as rigid levers that muscles pull on; joints are the fulcrums.
4. Mineral storage — roughly 99% of the body's calcium, plus phosphorus, is stored in bone and released into the blood as needed.
5. Blood cell production (haematopoiesis) — red marrow produces red cells, white cells and platelets.
6. Fat storage — yellow marrow stores triglycerides as an energy reserve.`,
  [
    k('Support / structural framework', 'support|framework|structure|shape|hold.*up|scaffold'),
    k('Protection of organs', 'protect|protection|shield|guard'),
    k('Movement — levers for muscles', 'movement|lever|leverage|attachment|muscles pull|locomotion'),
    k('Mineral storage (calcium, phosphorus)', 'mineral|calcium|phosphorus|storage of mineral'),
    k('Blood cell production in marrow', 'blood cell|hematopoiesis|haematopoiesis|red marrow|marrow.*blood|produce blood|red blood cell'),
    kb('Fat / energy storage in yellow marrow', 'fat|lipid|triglyceride|yellow marrow|energy storage'),
  ]);

q(1, 'u1-2',
  'The human framework can be divided into two skeletons. Name those skeletons and the number of bones in each.',
  `The axial skeleton — 80 bones. The skull, hyoid, auditory ossicles, vertebral column, sternum and ribs: the central column of the body.

The appendicular skeleton — 126 bones. The shoulder girdle, arms and hands, pelvic girdle, legs and feet: the appendages that hang off the axial skeleton.

80 + 126 = 206 bones in the adult skeleton.`,
  [
    k('Axial skeleton — 80 bones', 'axial', '80|eighty'),
    k('Appendicular skeleton — 126 bones', 'appendicular', '126|one hundred twenty six|one hundred and twenty six'),
    kb('206 bones total', '206|two hundred six|two hundred and six'),
  ]);

q(1, 'u1-3',
  'Name the five regions that make up the vertebral (spinal) column and the number of vertebrae in each region.',
  `Cervical — 7
Thoracic — 12
Lumbar — 5
Sacral — 5 (fused into the sacrum)
Coccygeal — 4 (fused into the coccyx)

24 movable vertebrae above the sacrum. The mnemonic most people use is breakfast at 7, lunch at 12, dinner at 5.`,
  [
    k('Cervical — 7', 'cervical', '7|seven'),
    k('Thoracic — 12', 'thoracic', '12|twelve'),
    k('Lumbar — 5', 'lumbar', '5|five'),
    k('Sacral — 5, fused', 'sacral|sacrum|sacred', '5|five'),
    k('Coccygeal — 4, fused', 'coccy|coccyx|coccygeal|tailbone|tail bone', '4|four'),
    kb('The sacral and coccygeal vertebrae are fused', 'fuse|fused|fusion'),
  ]);

q(1, 'u1-4',
  'Movement between two adjacent vertebrae is made possible by what?',
  `The intervertebral disc anteriorly and the two facet (zygapophyseal) joints posteriorly — the three-joint complex of a motion segment.

The disc allows compression, small amounts of translation and rotation between the vertebral bodies; the paired facet joints guide and limit the direction of that motion. The orientation of the facets is what determines how much of each movement a given region gets — which is why the lumbar spine flexes and extends well but barely rotates, while the thoracic spine rotates comparatively freely.`,
  [
    k('The intervertebral disc', 'intervertebral disc|disc|disk'),
    k('The facet (zygapophyseal) joints', 'facet|zygapophyseal|apophyseal|posterior joint'),
    kb('Together they form a three-joint complex / motion segment', 'three joint|3 joint|motion segment|triple joint|joint complex'),
    kb('Facet orientation determines the available motion', 'orientation|direction|guide|limit|determines'),
  ]);

q(1, 'u1-5',
  'What are the functions of bone?',
  `Support of the body's structure. Protection of the internal organs. Movement — bone provides the rigid levers and the attachment sites that let muscles produce motion. Mineral storage and release, principally calcium and phosphorus. Blood cell production in red marrow. Fat and energy storage in yellow marrow.

Bone also plays an endocrine role (it releases hormones such as osteocalcin) and it buffers blood pH.`,
  [
    k('Support', 'support|structure|framework|shape'),
    k('Protection', 'protect|protection'),
    k('Movement / leverage / muscle attachment', 'movement|lever|leverage|attachment|attach'),
    k('Mineral storage — calcium and phosphorus', 'mineral|calcium|phosphorus'),
    k('Blood cell production', 'blood cell|hematopoiesis|haematopoiesis|marrow|red blood'),
    kb('Fat / energy storage', 'fat|energy storage|triglyceride|yellow marrow'),
  ]);

q(1, 'u1-6',
  'What are the two types of bone that give each bone its structure, and what would the disadvantage be if human bone were made entirely out of only one of those?',
  `Cortical (compact) bone — the dense, solid outer shell. Very strong in compression, stiff, heavy.

Trabecular (cancellous or spongy) bone — the porous internal lattice, found at the ends of long bones and inside vertebral bodies. Light, and it absorbs and distributes shock.

The combination is what makes bone strong while staying relatively lightweight.

If bone were made entirely of compact material it would be too heavy for efficient movement — you simply couldn't carry a skeleton that dense around.

If bone were made entirely of spongy material it wouldn't have the strength it needs to tolerate the compressive and bending loads of daily life, let alone training.`,
  [
    k('Cortical / compact bone', 'cortical|compact'),
    k('Trabecular / cancellous / spongy bone', 'trabecular|cancellous|spongy|spongey'),
    k('All-compact would be too heavy for efficient movement', 'heavy|heavier|weight|too dense|too much mass'),
    k('All-spongy would not be strong enough', 'weak|weaker|not strong|too soft|lack strength|couldn\'t support|no strength'),
    kb('The combination gives strength while staying lightweight', 'combination|both|together|lightweight|light|strength and'),
  ]);

q(1, 'u1-7',
  'What are the two purposes of bony protrusions?',
  `1. They strengthen the bone in that region. The extra bone formation reinforces the area precisely where muscles pull hardest on it.

2. They provide a greater contact surface for muscle attachment — more surface area for tendons to anchor to.

Examples: the greater and lesser trochanters of the femur; the greater and lesser tuberosities of the humerus, which serve as the attachment points for the rotator cuff.

They're also useful to you as palpable landmarks during assessment.`,
  [
    k('They increase the strength of the bone in that region', 'strength|strengthen|stronger|reinforce|thicker|support the bone'),
    k('They increase the contact surface area for muscle attachment', 'contact|surface|area|attach|attachment|anchor|insertion'),
    kb('Examples: trochanters of the femur, tuberosities of the humerus', 'trochanter|tuberosity|tuberosities'),
  ]);

q(1, 'u1-8',
  'Can bones relay a pain signal? If so, from which structure?',
  `Yes. The pain comes from the periosteum — the fibrous membrane covering the outer surface of the bone. It is densely innervated with nociceptors, which is why a shin knock or a fracture is so exquisitely painful, and why periosteal pain is often described as deep, boring and hard to localise.

The dense cortical bone itself is relatively poorly innervated; the marrow cavity and the endosteum have some innervation too, but the periosteum is the principal pain-generating structure.`,
  [
    k('Yes, bone can relay pain', 'yes|can|it can|they can|able to'),
    k('Via the periosteum', 'periosteum|periosteal|outer covering|outer membrane|covering of the bone|lining'),
    kb('The periosteum is richly innervated with nociceptors', 'nociceptor|pain receptor|nerve|innervat|sensory'),
  ]);

q(1, 'u1-9',
  'What are the three types of cartilage? And which one is most widespread in the body?',
  `Hyaline cartilage — the most widespread type. It's the articular cartilage covering the ends of bones inside synovial joints, and it also forms the costal cartilage, the nasal septum and the tracheal rings. Smooth, low-friction, avascular.

Fibrocartilage — the toughest type. Located in the intervertebral discs and at the insertions of tendons and ligaments (and, more broadly, the menisci, labrum and pubic symphysis).

Elastic cartilage — high elastin content, so it's flexible and springs back to shape. The external ear, the epiglottis.`,
  [
    k('Hyaline cartilage', 'hyaline|hiling|high line|articular cartilage'),
    k('Fibrocartilage', 'fibrocartilage|fibro cartilage|fibrous cartilage'),
    k('Elastic cartilage', 'elastic'),
    k('Hyaline is the most widespread', 'hyaline|hiling|articular', 'most|widespread|common|abundant|prevalent'),
  ]);

q(1, 'u1-10',
  'What percentage of a ligament is composed of water? List the four functions that ligaments are responsible for providing.',
  `70% water. The remaining 30% is dense, fibrous collagenous tissue — the strength comes primarily from type I collagen fibres, plus a little elastin, the elastic protein that lets connective tissue regain its original shape after deformation.

The four functions:
1. Attaching bone to bone.
2. Passively stabilising and guiding a joint.
3. Resisting excess movement at a joint.
4. Allowing the brain to sense the position of the joint in space (proprioception).`,
  [
    k('70% water', '70|seventy'),
    k('Connect bone to bone', 'bone to bone|connect bone|attach bone|join bone'),
    k('Provide joint stability', 'stability|stabilize|stabilise|stable|hold.*together|support the joint'),
    k('Guide and restrain / limit motion', 'guide|restrain|limit|restrict|check|control motion|prevent excessive|end range'),
    k('Allow the brain to sense joint position — proprioception', 'proprioception|proprioceptive|mechanoreceptor|sensory|feedback|joint position|position sense|position in space'),
    kb('The other 30% is dense fibrous collagen', 'collagen|30|thirty|fibrous|type 1|type one'),
  ]);

q(1, 'u1-11',
  'Explain the difference between creep and laxity in ligaments.',
  `Creep is temporary. It's the gradual, time-dependent elongation of a ligament held under a sustained low load — the tissue slowly deforms while the load is on, and it recovers its original length once the load is removed and it's given time. Sitting in flexion for an hour and then feeling stiff and unstable standing up is creep. It's viscoelastic and reversible.

Laxity is permanent. It's the residual lengthening that remains after a ligament has been stretched beyond its elastic limit — the tissue has been damaged and cannot return to its original length. The joint is now looser than it was, and the ligament will not tighten back up with rest.

The practical distinction: creep resolves, laxity doesn't. Laxity means the joint has permanently lost some passive restraint, so the muscles have to make up the difference — which is where you come in.`,
  [
    k('Creep = gradual deformation under sustained load', 'creep', 'sustained|prolonged|held|constant|over time|time dependent|gradual|slow'),
    k('Creep is temporary / recovers', 'temporary|reversible|recover|returns|comes back|resolves|not permanent'),
    k('Laxity = permanent lengthening', 'laxity|lax', 'permanent|does not return|doesn\'t return|won\'t return|not reversible|irreversible|stays'),
    k('Laxity results from stretching past the elastic limit / damage', 'elastic limit|past.*limit|beyond|damage|injury|tear|plastic|too far|overstretch'),
    kb('Laxity leaves the joint less stable, so muscle must compensate', 'unstable|instability|looser|loose|muscle.*compensate|dynamic stability'),
  ]);

q(1, 'u1-12',
  'Explain three similarities between a joint capsule and a ligament.',
  `1. Same tissue. Both are dense fibrous connective tissue built primarily from type I collagen — the capsular ligaments are thickenings of the capsule itself, so at many joints they're literally continuous with one another.

2. Same metabolic limitation. Both have a limited blood supply and a low metabolism, which is exactly why both heal slowly and incompletely. (Tendons share this — it's the reason loading tissue early is now favoured over rest, since mechanical load raises the metabolism of these tissues.)

3. Same job. Both provide passive, static stability: they span the joint connecting bone to bone, resist excessive movement, and check the joint at end range with no muscular effort required.

Two more if you want them: both are innervated and contribute proprioceptive information, and both are subject to creep and to permanent laxity when overstretched.`,
  [
    k('Both are dense fibrous connective tissue / collagen', 'connective tissue|collagen|fibrous|dense|same tissue'),
    k('Both connect bone to bone across the joint', 'bone to bone|connect bone|span the joint|attach.*bone'),
    k('Both provide passive/static stability and restrain motion', 'stability|stabilize|stabilise|passive|static|restrain|limit|restrict|prevent excessive|resist'),
    k('Both have a limited blood supply and low metabolism — slow healing', 'blood supply|vascular|avascular|metabolism|metabolic|heal slowly|slow.*heal|poor healing'),
    kb('Both contribute proprioceptive information', 'proprioception|proprioceptive|mechanoreceptor|sensory|nerve|position sense'),
    kb('Both are subject to creep and laxity', 'creep|laxity|stretch out|lengthen'),
  ]);

/* ===================== UNIT 2 — MUSCLE AND FASCIA ===================== */

q(2, 'u2-1',
  'Define the three primary types of muscle.',
  `Skeletal muscle — voluntary and striated. It attaches to bone via tendon and moves the skeleton. This is the tissue you train.

Cardiac muscle — involuntary and striated, found only in the heart. It's self-exciting: it generates its own rhythm without neural input, and its cells are joined by intercalated discs so the whole wall contracts as a unit.

Smooth muscle — involuntary and non-striated. It lines the walls of hollow organs and blood vessels: gut, bladder, airways, arteries. It controls things like blood pressure and digestion.`,
  [
    k('Skeletal — voluntary, striated, moves the skeleton', 'skeletal', 'voluntary|striated|bone|conscious control'),
    k('Cardiac — involuntary, striated, heart only', 'cardiac|heart', 'involuntary|striated|automatic|own rhythm'),
    k('Smooth — involuntary, non-striated, organs and vessels', 'smooth', 'involuntary|organ|vessel|non striated|not striated|unstriated|blood vessel|intestine|digestive'),
  ]);

q(2, 'u2-2',
  'How is a muscle\'s origin or insertion defined?',
  `The origin is the more proximal attachment — the end that is relatively fixed or stationary when the muscle contracts. The insertion is the more distal attachment — the end that moves toward the origin.

Two caveats worth knowing. First, "proximal/distal" is a convention that works for the limbs but is described as more/less movable elsewhere. Second, the roles reverse depending on which end is fixed: in a push-up the pec's insertion on the humerus is fixed and the origin on the trunk is what moves. That's the difference between an open-chain and a closed-chain movement, and it's why the same muscle can look like it does two different jobs.`,
  [
    k('Origin = the proximal / fixed / stationary attachment', 'origin', 'proximal|fixed|stationary|stable|doesn\'t move|does not move|immovable'),
    k('Insertion = the distal / movable attachment', 'insertion', 'distal|movable|moveable|moves|mobile'),
    kb('The roles can reverse when the distal end is fixed (closed chain)', 'reverse|switch|closed chain|opposite|flip|depends'),
  ]);

q(2, 'u2-3',
  'What is the function of a tendon? What primary tissue forms a tendon?',
  `A tendon attaches muscle to bone and transmits the force the muscle produces to the skeleton, so that muscular contraction turns into joint movement. It also stores and returns elastic energy — the reason a countermovement jump beats a static one — and it houses the Golgi tendon organ, so it contributes proprioceptive information about tension.

Tendon is dense regular connective tissue, made primarily of type I collagen fibres laid down in tightly packed parallel bundles. That parallel arrangement is what makes tendon enormously strong in tension along its line of pull — and comparatively vulnerable to shear or off-axis load.`,
  [
    k('Attaches muscle to bone', 'muscle to bone|attach.*bone|connect.*bone|anchor'),
    k('Transmits force to produce movement', 'transmit|transfer|force|pull|movement|move the bone'),
    k('Made of dense connective tissue — collagen', 'collagen|connective tissue|dense|fibrous'),
    kb('Stores and returns elastic energy', 'elastic|energy|spring|recoil|store'),
    kb('Contains the Golgi tendon organ — proprioception', 'golgi|gto|proprioception|tension|sensory'),
  ]);

q(2, 'u2-4',
  'What is the outer covering of a muscle called? To what other structure does it connect?',
  `The epimysium — the sheath of connective tissue wrapping the entire muscle belly.

It's continuous with the tendon at each end: the epimysium, perimysium (around each fascicle) and endomysium (around each fibre) all converge and blend into the tendon, which is how force generated by individual fibres gets funnelled to the bone. The epimysium is also continuous with the surrounding deep fascia, which is why force transmits laterally between neighbouring muscles and not just longitudinally down the tendon.`,
  [
    k('The epimysium', 'epimysium|epi mysium|epimiseum'),
    k('It connects to / is continuous with the tendon', 'tendon'),
    kb('And with the surrounding fascia', 'fascia|fascial|deep fascia'),
    kb('Perimysium and endomysium are the deeper layers', 'perimysium|endomysium|fascicle|fibre|fiber'),
  ]);

q(2, 'u2-5',
  'What are the functional units of a muscle that allow it to shorten?',
  `Sarcomeres — the contractile units arranged end to end along each myofibril, running from one Z-line to the next.

Shortening happens by the sliding filament mechanism: myosin heads bind actin, pivot, and pull the thin filaments toward the centre of the sarcomere, drawing the Z-lines closer together. The filaments themselves don't shorten — they slide past one another. Thousands of sarcomeres shortening a tiny amount each, in series, produces the visible shortening of the whole muscle.`,
  [
    k('Sarcomeres', 'sarcomere|sarcamere|sarco mere'),
    kb('Sliding filament mechanism — actin and myosin', 'sliding filament|actin|myosin|filament slide|cross bridge'),
    kb('Bounded by Z-lines / Z-discs', 'z line|z disc|z band'),
  ]);

q(2, 'u2-6',
  'Name and define the three actions a muscle can perform. What type of action occurs when the muscle\'s pulling force is greater than the resistance force?',
  `Concentric — the muscle shortens while producing tension, and the joint moves in the direction of the muscle's pull. This is what happens when the muscle's pulling force is greater than the resistance: standing up out of a squat, curling the weight up.

Eccentric — the muscle lengthens while still under tension, because the resistance force is greater than the muscle's pulling force. The muscle is decelerating and controlling the load, not stopping it: lowering into the squat, lowering the curl. Eccentric actions produce the most force and cause the most muscle damage and soreness.

Isometric — the muscle produces tension with no change in length, because the pulling force and the resistance force are equal. Holding a plank, holding the weight halfway up.

So: pulling force > resistance = concentric.`,
  [
    k('Concentric — muscle shortens', 'concentric', 'shorten|shortening|contract.*shorter|raise|lift'),
    k('Eccentric — muscle lengthens under tension', 'eccentric', 'lengthen|lengthening|longer|lower|control|decelerat'),
    k('Isometric — no change in length', 'isometric', 'no change|same length|doesn\'t change|static|hold|equal'),
    k('Concentric occurs when pulling force exceeds resistance', 'concentric', 'greater|more than|exceed|overcome|bigger|stronger than'),
  ]);

q(2, 'u2-7',
  'What three roles does muscle play? Explain how a force-couple relates to one of those roles and its importance for mobility at the shoulder.',
  `The three roles:
1. Agonist (prime mover) — the muscle primarily responsible for producing the movement.
2. Antagonist — the muscle on the opposite side, which opposes the movement, decelerates it and controls it at end range.
3. Synergist — a muscle that assists the agonist, or that stabilises or neutralises so the agonist's force goes where it's supposed to (this includes stabiliser, neutraliser and fixator roles).

A force-couple is the synergist role in its purest form: two or more muscles pulling in different directions to produce a single rotation that none of them could produce alone.

At the shoulder there are two that matter. Scapular upward rotation is produced by the upper trapezius, lower trapezius and serratus anterior pulling in three different directions on the scapula — that couple is what delivers the roughly 60° of scapular upward rotation required for full overhead elevation. If any one member is weak or inhibited (usually the lower trap or serratus), the scapula doesn't upwardly rotate properly and the arm simply cannot get overhead cleanly.

The second is the deltoid–rotator cuff couple: the deltoid pulls the humerus up, and the cuff simultaneously pulls it down and in, keeping the humeral head centred in the glenoid instead of migrating upward into the acromion. Without it you get impingement.`,
  [
    k('Agonist / prime mover', 'agonist|prime mover'),
    k('Antagonist', 'antagonist|opposing|opposite'),
    k('Synergist / stabiliser', 'synergist|stabilizer|stabiliser|assist|neutralizer|fixator'),
    k('A force-couple = two or more muscles pulling in different directions to produce one rotation', 'different direction|opposite direction|two muscles|multiple muscles|together|combine', 'rotat|turn|movement|motion'),
    k('Scapular upward rotation: upper trap, lower trap, serratus anterior', 'serratus'),
    k('Enables full arm elevation overhead', 'elevat|overhead|arm.*up|raise the arm|full range|180'),
    kb('Deltoid and rotator cuff keep the humeral head centred', 'deltoid|rotator cuff|humeral head|centered|centred|depress'),
  ]);

q(2, 'u2-8',
  'What are the two primary functions of fascia? What other types of connective tissue are similar to fascia?',
  `1. Structure and support — fascia surrounds, separates and compartmentalises muscles, organs, nerves and vessels, holds everything in its proper position, and maintains the body's structural integrity. It's the packaging that keeps things where they belong.

2. Force transmission — fascia transmits mechanical force between muscles and across regions, so tension generated in one place is felt somewhere else. It also allows adjacent structures to glide on one another with minimal friction. And because it's densely innervated, it's a major proprioceptive and pain-sensing organ in its own right.

Similar connective tissues: tendons, ligaments, aponeuroses, joint capsules, the periosteum, and the epimysium/perimysium/endomysium of muscle. All of them are collagen-based dense connective tissue and all are continuous with one another — which is the whole point of thinking fascially in the first place.`,
  [
    k('Provides structure / support / separates and compartmentalises', 'structure|support|separate|compartment|surround|hold.*place|integrity|shape|wrap'),
    k('Transmits force between muscles and regions', 'transmit|transfer|force|tension|distribute|connect.*force'),
    k('Similar tissues: tendons and ligaments', 'tendon', 'ligament'),
    kb('Also aponeuroses, joint capsule, periosteum', 'aponeurosis|aponeuroses|joint capsule|periosteum|epimysium'),
    kb('Allows gliding and provides proprioception', 'glide|gliding|friction|slide|proprioception|sensory|nerve'),
  ]);

/* ===================== UNIT 3 — THE NERVOUS SYSTEM ===================== */

q(3, 'u3-1',
  'What are the nervous system\'s six primary functions?',
  `1. Coordinates movement — it plans, initiates and asserts ongoing control over every move you make.
2. Processes sensory input — smell, vision, taste, hearing, and somatosensory information (pain, warmth, an itch). This is what lets you receive and interpret information from your joints, ligaments, muscles and skin.
3. Initiates and maintains life-sustaining functions — the innate drives to find water, food and a mate.
4. Learns and forms memories — learning and memory being the primary elements of cognition.
5. Experiences emotions — fear, pleasure, attachment, drive.
6. Controls arousal — consciousness and sleep regulation.

Waterbury's framing for the whole unit is worth keeping: the body is hardware, the nervous system is software, and your job as a Corrective Exercise Specialist is to debug the movement software. That's why every corrective in this course is ultimately a neurological intervention, not a tissue one.`,
  [
    k('Coordinates movement', 'coordinat|movement|move|motor|plan|initiate|control.*move'),
    k('Processes sensory input', 'sensory|sensation|process.*input|vision|hearing|smell|taste|somatosensory|feel'),
    k('Initiates and maintains life-sustaining functions', 'life sustaining|life-sustaining|survival|stay alive|food|water|mate|homeostasis|vital'),
    k('Learns and forms memories', 'learn|memory|memories|cognition'),
    k('Experiences emotions', 'emotion|feeling|fear|pleasure|attachment'),
    k('Controls arousal', 'arousal|consciousness|conscious|sleep|awake|alert'),
  ]);

q(3, 'u3-2',
  'What are the two primary systems that compose the entire nervous system? Where is each system contained within the body?',
  `The central nervous system (CNS) — the brain and the spinal cord. It is contained within and protected by bone: the brain inside the skull, the spinal cord inside the vertebral canal. It's also wrapped in three meningeal layers and cushioned by cerebrospinal fluid.

The peripheral nervous system (PNS) — everything else. All the nerve tissue outside the skull and vertebral column: the 12 pairs of cranial nerves, the 31 pairs of spinal nerves, their branches and plexuses, and the peripheral ganglia. It's the wiring that connects the CNS to the rest of the body, and it has essentially no bony protection — which is why peripheral nerves are far more commonly injured.`,
  [
    k('Central nervous system — brain and spinal cord', 'central nervous system|cns', 'brain', 'spinal cord'),
    k('Housed in the skull and vertebral column', 'skull|cranium|vertebral column|spine|vertebrae|bone|protected'),
    k('Peripheral nervous system — nerves outside the CNS', 'peripheral nervous system|pns', 'outside|everything else|rest of the body|beyond|branch'),
    kb('12 cranial and 31 spinal nerve pairs', 'cranial nerve|spinal nerve|31|12'),
  ]);

q(3, 'u3-3',
  'What is the primary role of a neuron? What are the three primary types of neurons? What three components form a typical neuron?',
  `Role: to receive, process and transmit information as electrochemical signals — the neuron is the communication unit of the nervous system.

Three types:
1. Sensory (afferent) neurons — carry information from receptors toward the CNS.
2. Motor (efferent) neurons — carry commands from the CNS out to muscles and glands.
3. Interneurons (association neurons) — sit entirely within the CNS and connect the other two, doing the integrating.

Three components:
1. Cell body (soma) — contains the nucleus, keeps the cell alive.
2. Dendrites — the branched receiving ends that collect incoming signals.
3. Axon — the single long projection that carries the action potential away from the cell body to the next cell.`,
  [
    k('Receives, processes and transmits information / signals', 'transmit|carry|send|conduct|communicate|relay|signal|impulse|information'),
    k('Sensory / afferent neurons', 'sensory|afferent'),
    k('Motor / efferent neurons', 'motor|efferent'),
    k('Interneurons', 'interneuron|inter neuron|association neuron'),
    k('Cell body / soma', 'cell body|soma'),
    k('Dendrites', 'dendrite'),
    k('Axon', 'axon'),
  ]);

q(3, 'u3-4',
  'What is a synapse? What is the name of the synapse between a motor neuron and its muscle, and the neurotransmitter that\'s released?',
  `A synapse is the junction where one neuron communicates with the next cell — another neuron, a muscle fibre or a gland. In a chemical synapse the two cells don't actually touch: the presynaptic terminal releases neurotransmitter into the synaptic cleft, it diffuses across and binds receptors on the postsynaptic membrane, and the signal continues.

The synapse between a motor neuron and its muscle fibre is the neuromuscular junction (also called the motor end plate).

The neurotransmitter released there is acetylcholine.`,
  [
    k('A junction / gap where a signal passes between cells', 'junction|gap|connection|space|cleft|meeting|where.*communicate|interface'),
    k('Signal crosses chemically via neurotransmitter', 'neurotransmitter|chemical|release|diffuse|receptor'),
    k('Neuromuscular junction / motor end plate', 'neuromuscular junction|motor end plate|end plate|nmj'),
    k('Acetylcholine', 'acetylcholine|acetyl choline|ach'),
  ]);

q(3, 'u3-5',
  'What are the roles of glia? What is the primary difference between a neuron and a glial cell?',
  `Glial cells are the support staff of the nervous system. Their roles: structural support and holding neurons in place; nutrition and metabolic support; producing the myelin that insulates axons and speeds conduction (oligodendrocytes in the CNS, Schwann cells in the PNS); immune defence and clearing debris (microglia); maintaining the chemical environment around neurons and forming the blood–brain barrier (astrocytes); and producing cerebrospinal fluid (ependymal cells).

The primary difference: glia don't transmit nerve impulses. They aren't electrically excitable in the way neurons are — they don't generate or propagate action potentials, and they don't form the signalling network. Two secondary differences worth knowing: glia retain the ability to divide throughout life (neurons largely don't, which is why most CNS tumours are glial), and they outnumber neurons substantially.`,
  [
    k('Support and protect neurons', 'support|protect|hold|structure|maintain'),
    k('Provide nutrition / metabolic support', 'nutrition|nourish|nutrient|feed|metabolic|supply'),
    k('Produce myelin / insulate axons', 'myelin|insulat|oligodendrocyte|schwann|sheath|speed'),
    k('Immune defence / remove debris', 'immune|defense|defence|microglia|debris|waste|clean|phagocyt'),
    k('Glia do not transmit nerve impulses', 'do not transmit|don\'t transmit|not transmit|cannot conduct|don\'t conduct|not conduct|no action potential|not excitable|don\'t carry|do not carry|not send signal'),
    kb('Glia can divide / regenerate; neurons largely cannot', 'divide|replicate|regenerate|reproduce|multiply'),
  ]);

q(3, 'u3-6',
  'What are the two subdivisions of the peripheral nervous system? Explain the function of each.',
  `The somatic nervous system — voluntary. It carries sensory information from the skin, muscles and joints into the CNS, and motor commands out to skeletal muscle. This is the division you're consciously driving when you move.

The autonomic nervous system — involuntary. It controls smooth muscle, cardiac muscle and glands, running everything you don't think about. It has two branches that oppose each other:
• Sympathetic — "fight or flight." Raises heart rate, blood pressure and respiration, shunts blood to working muscle, mobilises fuel.
• Parasympathetic — "rest and digest." Slows heart rate, promotes digestion and recovery, conserves energy.

That last point matters for corrective exercise: diaphragmatic breathing is a direct lever on the parasympathetic side, and a client stuck in sympathetic dominance will hold tension and learn motor skills more slowly.`,
  [
    k('Somatic — voluntary, skeletal muscle', 'somatic', 'voluntary|skeletal muscle|conscious'),
    k('Autonomic — involuntary, organs and glands', 'autonomic', 'involuntary|organ|gland|smooth muscle|cardiac|unconscious|automatic'),
    kb('Sympathetic — fight or flight', 'sympathetic', 'fight|flight|arousal|stress|speeds up'),
    kb('Parasympathetic — rest and digest', 'parasympathetic', 'rest|digest|recovery|calm|slows'),
  ]);

q(3, 'u3-7',
  'What are the seven components that compose the central nervous system (CNS)? What are the primary functions of each component?',
  `1. Cerebrum — higher thought, voluntary movement planning and initiation, sensory perception, language, memory.
2. Diencephalon (thalamus and hypothalamus) — the thalamus is the relay station for nearly all sensory information heading to the cortex; the hypothalamus runs homeostasis, autonomic control and the endocrine system via the pituitary.
3. Midbrain — visual and auditory reflexes, eye movement, and motor pathways (substantia nigra, red nucleus).
4. Pons — the bridge between the cerebrum and cerebellum; also contributes to respiration and sleep.
5. Medulla oblongata — the vital autonomic centres: heart rate, blood pressure, respiration, swallowing, vomiting. Also where the corticospinal tracts decussate.
6. Cerebellum — coordination, balance, timing and smoothness of movement, error detection and correction, and a large role in motor learning.
7. Spinal cord — the two-way conduction pathway between brain and body, and an integration centre for reflexes.`,
  [
    k('Cerebrum — higher thought, voluntary movement', 'cerebrum|cerebral cortex'),
    k('Diencephalon / thalamus and hypothalamus', 'diencephalon|thalamus|hypothalamus'),
    k('Midbrain', 'midbrain|mid brain'),
    k('Pons', 'pons|ponds'),
    k('Medulla oblongata', 'medulla'),
    k('Cerebellum — coordination and balance', 'cerebellum'),
    k('Spinal cord', 'spinal cord'),
    kb('Thalamus is the sensory relay station', 'relay|sensory relay|switchboard|routes'),
    kb('Medulla controls heart rate and breathing', 'heart rate|breathing|respiration|blood pressure|vital'),
  ]);

q(3, 'u3-8',
  'Explain the spinal cord\'s structure and function.',
  `Structure: it runs from the foramen magnum (continuous with the medulla) down to roughly L1–L2, where it tapers into the conus medullaris; below that the nerve roots continue as the cauda equina. It's protected by the vertebral canal, three meningeal layers and cerebrospinal fluid.

In cross-section it's the reverse of the brain: grey matter is central, in a butterfly or H shape, and contains the cell bodies; white matter surrounds it and contains the myelinated ascending and descending tracts. The dorsal (posterior) horn receives sensory input; the ventral (anterior) horn contains the motor neuron cell bodies whose axons leave to the muscles. Thirty-one pairs of spinal nerves exit through the intervertebral foramina — dorsal root sensory, ventral root motor.

Function: two things. It's the conduction highway carrying sensory information up to the brain and motor commands down from it. And it's an integration centre in its own right — spinal reflexes are processed entirely at cord level without going to the brain, which is what makes them fast.`,
  [
    k('Runs from the brainstem/medulla to about L1–L2', 'foramen magnum|medulla|brainstem|brain stem|l1|l2|first lumbar|second lumbar'),
    k('Grey matter centrally, white matter outside', 'gray matter|grey matter', 'white matter'),
    k('Dorsal/posterior root sensory, ventral/anterior root motor', 'dorsal|posterior', 'ventral|anterior'),
    k('Carries information both directions between brain and body', 'ascending|descending|up and down|both direction|two way|conduct|carry|highway|pathway|relay'),
    k('Also an integration centre for reflexes', 'reflex'),
    kb('Protected by the vertebral column, meninges and CSF', 'vertebral|meninges|cerebrospinal|csf|protected'),
    kb('31 pairs of spinal nerves exit it', '31|thirty one|spinal nerve'),
  ]);

q(3, 'u3-9',
  'Outline the three types of nerves and the direction in which each type of nerve carries information.',
  `1. Sensory (afferent) nerves — carry information from the periphery inward, toward the CNS. Afferent = arriving.

2. Motor (efferent) nerves — carry commands from the CNS outward, to muscles and glands. Efferent = exiting.

3. Mixed nerves — contain both sensory and motor fibres and carry information in both directions. Almost all of the 31 pairs of spinal nerves are mixed, which is why a nerve root problem typically produces both altered sensation and weakness in the same distribution.`,
  [
    k('Sensory / afferent — toward the CNS', 'sensory|afferent', 'toward|to the brain|to the cns|inward|in to|up|from the periphery|from the body'),
    k('Motor / efferent — away from the CNS', 'motor|efferent', 'away|from the brain|from the cns|outward|out to|down|to the muscle'),
    k('Mixed — both directions', 'mixed', 'both'),
    kb('Most spinal nerves are mixed', 'most|majority|spinal nerve|all'),
  ]);

q(3, 'u3-10',
  'How many pairs of spinal nerves are in the human body? Outline the five regions of spinal nerves along with the number of nerve pairs in each region.',
  `31 pairs.

Cervical — 8
Thoracic — 12
Lumbar — 5
Sacral — 5
Coccygeal — 1

Note the trap: there are 8 cervical nerve pairs but only 7 cervical vertebrae. The first seven cervical nerves exit above their correspondingly numbered vertebra; C8 exits below C7, and from T1 down every nerve exits below its numbered vertebra.`,
  [
    k('31 pairs total', '31|thirty one|thirty-one'),
    k('Cervical — 8', 'cervical', '8|eight'),
    k('Thoracic — 12', 'thoracic', '12|twelve'),
    k('Lumbar — 5', 'lumbar', '5|five'),
    k('Sacral — 5', 'sacral|sacrum', '5|five'),
    k('Coccygeal — 1', 'coccy|coccyx|coccygeal|tailbone', '1|one|single'),
    kb('8 cervical nerves but only 7 cervical vertebrae', '8 cervical|eight cervical', '7 vertebrae|seven vertebrae|only 7|only seven'),
  ]);

q(3, 'u3-11',
  'Explain Henneman\'s size principle.',
  `Motor units are recruited in a fixed order, from smallest to largest, according to the size of their motor neuron.

Small motor neurons have a lower activation threshold, so they fire first. They innervate type I (slow-twitch) fibres — fatigue-resistant, low force. As the force requirement rises, progressively larger motor neurons with higher thresholds are recruited, innervating type IIa and then type IIx (fast-twitch) fibres — high force, fast fatigue.

The order doesn't change: you cannot skip the small ones and go straight to the large. What that means practically is that to recruit the highest-threshold motor units you must demand high force — either heavy load, or maximal intent/acceleration against a lighter load, or enough accumulated fatigue that the low-threshold units can no longer do the job. And it's why a compensating client who never produces force in the correct pattern never recruits the high-threshold units in that pattern.`,
  [
    k('Motor units are recruited in order of size', 'size|order|sequence|smallest to largest|small.*large|orderly|progressive'),
    k('Smallest / lowest-threshold first', 'small|smallest|low threshold|lowest|first|slow twitch|type 1|type one'),
    k('Larger / higher-threshold units recruited as force demand increases', 'large|larger|high threshold|fast twitch|type 2|type ii|more force|greater demand|heavier|increase'),
    kb('Recruitment order cannot be skipped or reversed', 'cannot skip|can\'t skip|always|fixed|never change|can\'t reverse|in order'),
  ]);

q(3, 'u3-12',
  'What is a motor neuron pool? How many spinal segments are involved for the biceps\' motor neuron pool?',
  `A motor neuron pool is a vertical column of cell bodies within the grey matter of the spinal cord that innervate a single muscle. Every muscle has one. Because a muscle's fibres are controlled by many lower motor neurons distributed across more than one spinal level, the pool typically spans several segments.

The biceps brachii motor neuron pool spans three spinal segments: axons from the C5, C6 and C7 spinal nerves merge to form the musculocutaneous nerve, which innervates the biceps.

Why it matters: because one muscle draws from multiple spinal levels, a problem at a single nerve root rarely knocks out a muscle completely — it weakens it. And it means muscle weakness doesn't map cleanly onto one segment.`,
  [
    k('All the motor neurons that innervate a single muscle', 'all the motor neuron|group of motor neuron|collection|every motor neuron|innervate.*muscle|supply.*muscle|one muscle'),
    k('Located in the ventral / anterior horn of the spinal cord', 'ventral horn|anterior horn|spinal cord|horn'),
    k('Biceps pool spans three segments — C5, C6 and C7', '3|three', 'c5|c 5|c6|c 6|c7|c 7|segment'),
    kb('Those axons merge to form the musculocutaneous nerve', 'musculocutaneous|musculo cutaneous'),
  ]);

q(3, 'u3-13',
  'Make a simple drawing of the brain. Label the three components that make up the motor cortex.',
  `Draw the brain in lateral view: the cerebrum with its lobes, the cerebellum tucked underneath at the back, the brainstem descending into the spinal cord. Find the central sulcus — the groove separating the frontal and parietal lobes. The motor cortex sits immediately in front of it, in the posterior frontal lobe.

The three components, running from back to front:
1. Primary motor cortex (M1) — the precentral gyrus, directly anterior to the central sulcus. Executes the movement: it sends the corticospinal output that drives specific muscles. This is where the motor homunculus is mapped, with disproportionately large hand and face representation.
2. Premotor cortex — just anterior to M1. Plans and prepares movement, particularly externally cued movement, and orients the body for it.
3. Supplementary motor area (SMA) — medial and anterior to M1. Plans and sequences complex, internally generated movement, and coordinates the two sides of the body.

Roughly: the SMA and premotor cortex decide what's about to happen, and M1 makes it happen.`,
  [
    k('Primary motor cortex (M1) / precentral gyrus', 'primary motor|m1|precentral|pre central'),
    k('Premotor cortex', 'premotor|pre motor'),
    k('Supplementary motor area', 'supplementary|sma'),
    kb('Located in the frontal lobe, anterior to the central sulcus', 'frontal lobe|central sulcus|anterior|in front'),
    kb('M1 executes; premotor and SMA plan', 'execut|plan|prepare|sequence|initiate'),
  ]);

q(3, 'u3-14',
  'What are the primary functions of the motor cortex (pyramidal) and brainstem (extrapyramidal) tracts?',
  `There are eight descending (motor) tracts, formed by the axons of upper motor neurons, and they split into two groups.

Pyramidal (motor cortex) tracts — three of the eight originate in the motor cortex. They plan, initiate and direct voluntary movement: fine, skilled, discrete movement, preferentially of the distal musculature — hands, fingers, feet. This is the system you use to write, to thread a needle, to perform a precise new movement.

Extrapyramidal (brainstem) tracts — the remaining five originate in the brainstem. They control facial movement and posture, and they are mostly involuntary reflex actions: automatic, subconscious control of posture, balance, muscle tone and gross movement, biased toward the proximal and axial muscles.

The relationship is the point: the extrapyramidal system provides the stable postural background that the pyramidal system's fine movement is performed against. Proximal stability, distal mobility — that principle is written into the wiring. If a client's postural/anticipatory control is poor, their skilled limb movement will be poor too, no matter how much you drill the limb.`,
  [
    k('Pyramidal — voluntary, fine, skilled movement; plans, initiates, directs', 'pyramidal|corticospinal|motor cortex', 'voluntary|fine|skilled|precise|discrete|conscious|plan|initiate|direct'),
    k('Pyramidal biased to distal muscles / hands', 'distal|hand|finger|extremit'),
    k('Extrapyramidal — posture, balance, tone, automatic movement', 'extrapyramidal|extra pyramidal|brainstem|brain stem', 'posture|postural|balance|tone|automatic|subconscious|gross|reflex'),
    k('Extrapyramidal biased to proximal and axial muscles', 'proximal|axial|trunk|core|postural muscle'),
    kb('Eight descending tracts in total — three cortical, five brainstem', '8|eight'),
    kb('Extrapyramidal tracts also control facial movement', 'facial|face'),
  ]);

q(3, 'u3-15',
  'How many ascending (sensory) tracts are in the human body? What types of sensations do these tracts carry, and in what direction?',
  `Five ascending tracts. They all carry sensory information in one direction — up through the spinal cord to the brain (afferent).

Collectively they communicate five sensations: proprioception, touch, pain, pressure and vibration.

Because these tracts are made of myelinated axons, they travel in the white matter of the cord. Note the contrast Waterbury draws: spinal nerves carry both motor and sensory neurons, but a neural tract specialises in one or the other. Ascending tracts are sensory only; the eight descending tracts are motor only.

Proprioception is the one that matters most for your work — information from the muscles and joints reaching the brain through these tracts is what tells a client where their knee is without looking at it.`,
  [
    k('Five ascending tracts', '5|five'),
    k('They carry sensory information upward to the brain', 'up|upward|ascend|to the brain|toward the brain|afferent'),
    k('Proprioception', 'proprioception|proprioceptive|joint position|position sense'),
    k('Touch', 'touch'),
    k('Pain', 'pain'),
    k('Pressure', 'pressure'),
    k('Vibration', 'vibration|vibrat'),
    kb('They run in the white matter', 'white matter|myelin'),
  ]);

q(3, 'u3-16',
  'What is the primary function of interneurons?',
  `Integration. Interneurons sit entirely within the CNS and connect sensory input to motor output — they are the processing layer between what comes in and what goes out.

Concretely they: relay signals between sensory and motor neurons; modulate signals, amplifying or inhibiting them; make reflexes possible (the withdrawal reflex is routed through interneurons at cord level); produce reciprocal inhibition, so that when an agonist is commanded to fire, the antagonist is simultaneously inhibited; and organise the coordinated firing patterns underlying rhythmic movement like gait.

They vastly outnumber sensory and motor neurons — the great majority of neurons in the CNS are interneurons. Most of what the nervous system does is talk to itself.`,
  [
    k('Integration — connect sensory and motor neurons', 'integrat|connect|link|between|relay|communicate|bridge'),
    k('They lie entirely within the CNS', 'central nervous system|cns|spinal cord|brain|within'),
    k('Modulate, inhibit or amplify signals', 'modulate|inhibit|inhibition|amplify|excite|regulate|filter|process'),
    kb('Enable reflexes', 'reflex'),
    kb('Produce reciprocal inhibition', 'reciprocal|antagonist|opposite muscle'),
  ]);

q(3, 'u3-17',
  'Define the structure and function of muscle spindles and Golgi tendon organs. How does a muscle spindle remain the same relative length as that of the muscle?',
  `Muscle spindle — Structure: encapsulated bundles of specialised intrafusal fibres embedded within the muscle belly, lying parallel to the regular extrafusal fibres, wrapped by type Ia and type II sensory afferents. Function: it detects muscle length and, critically, the rate of change of length. Stretch the muscle quickly and the spindle fires, triggering the stretch reflex — the muscle contracts to resist being lengthened. It's a length-and-velocity monitor and the basis of proprioception and of the plyometric stretch-shortening cycle.

Golgi tendon organ — Structure: encapsulated receptors located at the musculotendinous junction, arranged in series with the muscle fibres, innervated by type Ib afferents. Function: it detects tension/force rather than length. When tension rises high enough the GTO produces autogenic inhibition — it inhibits the contracting muscle and facilitates the antagonist, reducing force output. Classically framed as protective, though it's better understood as continuous force monitoring for the CNS.

How the spindle keeps its relative length: through gamma motor neuron innervation of the intrafusal fibres, and alpha–gamma coactivation. Whenever the alpha motor neurons command the extrafusal fibres to shorten, the gamma motor neurons simultaneously command the contractile ends of the intrafusal fibres to shorten by the same proportion. Without this the spindle would go slack the moment the muscle shortened and would be blind at short lengths. Coactivation keeps it taut and sensitive at every muscle length.`,
  [
    k('Spindle lies parallel to muscle fibres, within the belly', 'parallel', 'muscle belly|muscle fiber|muscle fibre|within the muscle|inside the muscle|intrafusal'),
    k('Spindle detects length and rate of change / stretch', 'length|stretch|lengthen|rate of change|velocity|speed'),
    k('Spindle triggers the stretch reflex — muscle contracts', 'stretch reflex|reflex|contract|myotatic'),
    k('GTO is located at the musculotendinous junction, in series', 'tendon|musculotendinous|junction|series'),
    k('GTO detects tension / force', 'tension|force|load'),
    k('GTO causes inhibition / relaxation of the muscle', 'inhibit|inhibition|relax|reduce|shut|autogenic|decrease'),
    k('Gamma motor neurons / alpha–gamma coactivation keep the spindle taut', 'gamma', 'coactivation|co activation|alpha|same time|simultaneous|together|intrafusal'),
  ]);

/* ===================== UNIT 4 — JOINT ACTIONS ===================== */

q(4, 'u4-1',
  'What is the purpose of referencing the body from the anatomical position? Name and define the 12 anatomical terms of location.',
  `Purpose: it's a universal reference standard. Everyone describes position and movement from the same starting point — standing upright, feet forward, arms at the sides, palms facing forward — so that "the arm is flexed" or "medial to the patella" means exactly the same thing to every practitioner regardless of what position the client happens to be in. Without a fixed reference, directional language is ambiguous.

The 12 terms:
1. Anterior (ventral) — toward the front of the body.
2. Posterior (dorsal) — toward the back.
3. Superior (cranial) — toward the head.
4. Inferior (caudal) — toward the feet.
5. Medial — toward the midline.
6. Lateral — away from the midline.
7. Proximal — closer to the trunk or point of attachment.
8. Distal — further from the trunk or point of attachment.
9. Superficial — closer to the surface of the body.
10. Deep — further from the surface.
11. Ipsilateral — on the same side of the body.
12. Contralateral — on the opposite side of the body.`,
  [
    k('Provides a universal / standard reference point', 'universal|standard|common|reference|same|consistent|agree|starting point|baseline'),
    k('So movement and location are described the same way regardless of body position', 'regardless|no matter|whatever position|any position|clear|unambiguous|communicate|everyone'),
    k('Anterior and posterior', 'anterior|ventral', 'posterior|dorsal'),
    k('Superior and inferior', 'superior|cranial', 'inferior|caudal'),
    k('Medial and lateral', 'medial', 'lateral'),
    k('Proximal and distal', 'proximal', 'distal'),
    k('Superficial and deep', 'superficial', 'deep'),
    k('Ipsilateral and contralateral', 'ipsilateral|same side', 'contralateral|opposite side'),
  ]);

q(4, 'u4-2',
  'Describe the three primary planes of movement. Which types of body movements are associated with each plane?',
  `Sagittal plane — divides the body into left and right halves. Movement happens forward and backward. Flexion, extension, hyperextension, dorsiflexion, plantarflexion. Think: squat, deadlift, biceps curl, walking, running.

Frontal (coronal) plane — divides the body into front and back halves. Movement happens side to side. Abduction, adduction, lateral flexion, elevation and depression of the scapula, inversion and eversion, radial and ulnar deviation. Think: lateral raise, side lunge, jumping jack.

Transverse (horizontal) plane — divides the body into upper and lower halves. Movement is rotational. Internal and external rotation, pronation and supination, horizontal abduction and adduction, spinal rotation. Think: cable chop, golf swing, throwing.

The reason this matters clinically: almost everyone trains the sagittal plane and almost every injury involves the frontal and transverse planes. Knee valgus is a frontal-plane failure; a lot of shoulder and low back problems are transverse-plane control failures.`,
  [
    k('Sagittal — divides left and right; flexion and extension', 'sagittal', 'flexion|extension|forward|backward|front to back'),
    k('Frontal/coronal — divides front and back; abduction and adduction', 'frontal|coronal', 'abduction|adduction|side|lateral flexion'),
    k('Transverse/horizontal — divides top and bottom; rotation', 'transverse|horizontal', 'rotation|rotate|internal|external|twist'),
    kb('Sagittal also includes dorsiflexion/plantarflexion', 'dorsiflexion|plantarflexion|plantar flexion'),
    kb('Transverse also includes pronation/supination', 'pronation|supination|horizontal abduction'),
  ]);

q(4, 'u4-3',
  'Explain the relationship between the direction of rotation and the direction of resistance. How does the direction of resistance differ when using free weights versus a cable that is pulling horizontally?',
  `For a muscle to be loaded, the resistance must oppose the direction the joint is rotating. The muscle produces torque in one rotational direction; the resistance has to produce torque in the opposite direction about that same joint axis. Where the resistance is coming from determines which part of the range is actually loaded.

Free weights: resistance is gravity, so it always pulls straight down, no exceptions. The muscle is loaded in proportion to the horizontal distance between the joint axis and the weight — the moment arm. In a barbell curl the biceps are maximally loaded at 90° of elbow flexion, where the forearm is horizontal and the moment arm is longest; at the very bottom and at the very top the moment arm approaches zero and the loading falls off almost completely.

Horizontal cable: resistance pulls horizontally along the cable line, not downward. That shifts the loaded portion of the range entirely. A cable curl set up horizontally loads the biceps hard at full elbow extension — the exact position where the free-weight curl offers nothing — and unloads at 90°.

The practical consequence: gravity can't load every position, so if a client is weak at a specific point in range, choose the tool whose resistance vector opposes rotation at that point. Change the angle, change where the work happens.`,
  [
    k('Resistance must oppose the direction of joint rotation', 'oppose|opposite|against|counter|resist the rotation|other direction'),
    k('Free weights: resistance always acts straight down (gravity)', 'gravity|straight down|downward|vertical|toward the floor|always down'),
    k('Loading depends on the moment arm / lever arm', 'moment arm|lever arm|leverage|distance|torque|perpendicular'),
    k('Free weight loading peaks where the limb is horizontal (e.g. 90°)', '90|ninety|horizontal|parallel to the floor|middle|halfway'),
    k('Cable pulls horizontally, loading a different part of the range', 'horizontal|sideways|line of the cable|different part|different angle|other position|changes'),
    kb('Cable can load positions gravity cannot (e.g. full extension)', 'full extension|bottom|end range|start|lengthened|position gravity can\'t|straight arm'),
  ]);

q(4, 'u4-4',
  'Outline the movements the cervical spine is capable of performing. In which plane does each movement occur?',
  `Flexion — sagittal plane.
Extension — sagittal plane.
Lateral flexion, right and left — frontal plane.
Rotation, right and left — transverse plane.

Two details worth carrying: roughly half of all cervical rotation happens at the atlantoaxial joint (C1–C2) alone, which is why stiff suboccipitals wreck rotation. And the upper cervical spine (occiput–C1–C2) flexes and extends somewhat independently of the lower segments — a proper chin tuck is upper cervical flexion, which is exactly the motion a forward-head posture has lost.`,
  [
    k('Flexion — sagittal', 'flexion', 'sagittal'),
    k('Extension — sagittal', 'extension', 'sagittal'),
    k('Lateral flexion / side bending — frontal', 'lateral flexion|side bend|sidebend', 'frontal|coronal'),
    k('Rotation — transverse', 'rotation|rotate', 'transverse|horizontal'),
    kb('About half of cervical rotation comes from C1–C2', 'c1|c2|atlantoaxial|atlanto|half|50'),
  ]);

q(4, 'u4-5',
  'What components form the shoulder girdle? What is the advantage and disadvantage of the structure of the glenohumeral joint?',
  `Components: the clavicle and the scapula, articulating with the sternum and the thorax — plus the humerus once you're talking about the shoulder complex as a whole. That gives four joints working together: sternoclavicular (SC), acromioclavicular (AC), glenohumeral (GH) and scapulothoracic (ST).

The glenohumeral joint is a ball-and-socket with a very large humeral head sitting on a very small, shallow glenoid fossa — only about a third of the head is in contact at any time — with a loose, redundant capsule.

Advantage: it's the most mobile joint in the body. Motion in all three planes, more total range than anything else you own — which is what lets the hand be placed anywhere in a huge working volume.

Disadvantage: it is correspondingly the least stable joint in the body and the most commonly dislocated. There's almost no bony containment, so stability has to be supplied by soft tissue — the labrum, capsule and glenohumeral ligaments statically, and the rotator cuff dynamically. Any failure of cuff timing or strength and the humeral head stops staying centred, which is the beginning of impingement and instability.`,
  [
    k('Clavicle and scapula', 'clavicle|collarbone', 'scapula|shoulder blade'),
    k('Four joints: SC, AC, GH, ST', 'sternoclavicular|sc joint', 'acromioclavicular|ac joint'),
    k('Advantage: greatest mobility / range of motion in the body', 'mobility|mobile|range of motion|rom|most movement|greatest|freedom'),
    k('Disadvantage: least stable, most easily dislocated', 'least stable|unstable|instability|dislocat|sublux|vulnerable|injury'),
    k('Shallow glenoid, large humeral head', 'shallow|small socket|large head|humeral head|glenoid'),
    kb('Stability must come from soft tissue — labrum, capsule, rotator cuff', 'labrum|capsule|rotator cuff|soft tissue|ligament|muscle'),
  ]);

q(4, 'u4-6',
  'Outline the 12 movements the shoulder complex is capable of performing. In which plane does each movement occur?',
  `At the glenohumeral joint (8):
1. Flexion — sagittal
2. Extension — sagittal
3. Abduction — frontal
4. Adduction — frontal
5. Internal (medial) rotation — transverse
6. External (lateral) rotation — transverse
7. Horizontal abduction — transverse
8. Horizontal adduction — transverse

At the scapulothoracic region (4):
9. Elevation — frontal
10. Depression — frontal
11. Protraction (abduction) — transverse
12. Retraction (adduction) — transverse

Scapular upward and downward rotation occur in the frontal plane as well, and they are the two that matter most for overhead work — those are the motions the upper trap / lower trap / serratus force-couple produces.`,
  [
    k('Flexion and extension — sagittal', 'flexion', 'extension', 'sagittal'),
    k('Abduction and adduction — frontal', 'abduction', 'adduction', 'frontal|coronal'),
    k('Internal and external rotation — transverse', 'internal rotation|medial rotation', 'external rotation|lateral rotation', 'transverse|horizontal'),
    k('Horizontal abduction and adduction — transverse', 'horizontal abduction|horizontal adduction'),
    k('Scapular elevation and depression', 'elevation', 'depression'),
    k('Scapular protraction and retraction', 'protraction|abduction of the scapula', 'retraction|adduction of the scapula'),
    kb('Scapular upward and downward rotation', 'upward rotation', 'downward rotation'),
  ]);

q(4, 'u4-7',
  'Outline the movements the thoracic/lumbar spine is capable of performing. In which plane does each movement occur?',
  `Flexion — sagittal.
Extension — sagittal.
Lateral flexion, right and left — frontal.
Rotation, right and left — transverse.

The regional difference is the useful part. Facet orientation in the thoracic spine permits substantial rotation but limits flexion/extension, and the ribcage restricts it further. Facet orientation in the lumbar spine permits generous flexion and extension but very little rotation — on the order of a couple of degrees per segment.

So when a client "rotates through their low back," they're not accessing lumbar rotation that exists; they're forcing a joint that isn't built for it because the thoracic spine won't give. That's precisely why the quadruped t-spine rotation drill locks down the lumbar spine and pelvis first.`,
  [
    k('Flexion and extension — sagittal', 'flexion', 'extension', 'sagittal'),
    k('Lateral flexion — frontal', 'lateral flexion|side bend|sidebend', 'frontal|coronal'),
    k('Rotation — transverse', 'rotation|rotate', 'transverse|horizontal'),
    kb('Thoracic spine rotates well; lumbar spine rotates very little', 'thoracic.*rotat|lumbar.*little|lumbar.*limited|not much rotation|barely rotate|minimal rotation'),
  ]);

q(4, 'u4-8',
  'What is similar about the structure and function of the glenohumeral joint and hip joint?',
  `Both are ball-and-socket (triaxial) synovial joints: a spherical head on a concave socket, with three degrees of freedom, moving in all three planes — flexion/extension, abduction/adduction, internal/external rotation, and therefore circumduction.

Both have a fibrocartilaginous labrum ringing the socket, which deepens it, increases surface contact and helps seal the joint. Both are enclosed by a joint capsule reinforced by named ligaments. Both are stabilised by a deep layer of muscles that compress and centre the head in the socket — the rotator cuff at the shoulder, the deep external rotators and gluteus medius/minimus at the hip — with larger, more superficial muscles producing the gross movement over the top of them.

And both illustrate the same trade-off between mobility and stability: the more range the socket allows, the more the joint depends on soft tissue and neuromuscular control to stay centred. The difference is just where each sits on that spectrum — the shoulder is built for mobility, the hip is a deeper socket built to bear load, but the governing principle is identical.`,
  [
    k('Both are ball-and-socket joints', 'ball and socket|ball in socket|triaxial|spheroidal'),
    k('Both move in all three planes / three degrees of freedom', 'three plane|all planes|3 plane|three degrees|3 degrees|multiplanar|every direction'),
    k('Both have a labrum deepening the socket', 'labrum|labral'),
    k('Both have a capsule and ligaments', 'capsule', 'ligament'),
    k('Both rely on deep muscles to centre the head in the socket', 'rotator cuff|deep.*muscle|center|centre|compress|stabilize|stabilise|hold.*socket'),
    kb('Both trade off mobility against stability', 'mobility|stability|trade off|tradeoff|compromise'),
  ]);

q(4, 'u4-9',
  'Outline the movements the hip joint is capable of performing. In which plane does each movement occur?',
  `Flexion — sagittal
Extension — sagittal
Abduction — frontal
Adduction — frontal
Internal (medial) rotation — transverse
External (lateral) rotation — transverse

Plus circumduction, which is all of them combined in sequence rather than a movement in its own plane.

Rough normal ranges, useful for assessment: flexion 120°, extension 20°, abduction 45°, adduction 30°, internal rotation 40°, external rotation 45° — though these vary a great deal with acetabular depth and femoral version, which is why you assess the hip in front of you rather than the one in the textbook.`,
  [
    k('Flexion and extension — sagittal', 'flexion', 'extension', 'sagittal'),
    k('Abduction and adduction — frontal', 'abduction', 'adduction', 'frontal|coronal'),
    k('Internal and external rotation — transverse', 'internal rotation|medial rotation', 'external rotation|lateral rotation', 'transverse|horizontal'),
    kb('Circumduction', 'circumduction'),
  ]);

q(4, 'u4-10',
  'Where are the areas of articulation at the knee joint? Outline the movements the knee joint is capable of performing.',
  `Articulations: the tibiofemoral joint (medial and lateral condyles of the femur on the tibial plateau) and the patellofemoral joint (patella gliding in the trochlear groove of the femur). The proximal tibiofibular joint sits alongside but isn't part of the knee joint proper.

Movements:
• Flexion and extension — sagittal plane, the knee's primary job. Roughly 0–135°.
• Internal and external rotation of the tibia — transverse plane, but only available when the knee is flexed. In extension the joint locks and rotation is essentially unavailable.

The screw-home mechanism is worth knowing: in the last 20–30° of extension the tibia externally rotates on the femur (or the femur internally rotates on a fixed tibia), which locks the knee into a close-packed, stable position so you can stand without quad effort. Popliteus unlocks it to initiate flexion. If a client can't achieve full terminal knee extension, this mechanism is often part of the story.`,
  [
    k('Tibiofemoral joint', 'tibiofemoral|tibio femoral|femur.*tibia|tibia.*femur'),
    k('Patellofemoral joint', 'patellofemoral|patello femoral|patella|kneecap|knee cap'),
    k('Flexion and extension — sagittal', 'flexion', 'extension'),
    k('Internal / external tibial rotation when the knee is flexed', 'rotation|rotate', 'flexed|bent|when.*flex'),
    kb('The screw-home mechanism at terminal extension', 'screw home|screw-home|lock|locking|close packed'),
  ]);

q(4, 'u4-11',
  'How many joints form the elbow region? What are the muscles and joint actions at the elbow?',
  `Three joints: the humeroulnar joint, the humeroradial joint, and the proximal radioulnar joint. All three share a single joint capsule.

Actions and muscles:
• Flexion — biceps brachii, brachialis (the workhorse, and the only pure elbow flexor), brachioradialis.
• Extension — triceps brachii, anconeus.
• Supination (palm up) — supinator, and biceps brachii, which is a powerful supinator when the elbow is flexed. This is why a curl finishing in supination loads the biceps more than a hammer curl.
• Pronation (palm down) — pronator teres, pronator quadratus.

Supination and pronation occur at the radioulnar joints, not at the hinge — the radius rotates over the ulna.`,
  [
    k('Three joints', '3|three'),
    k('Humeroulnar', 'humeroulnar|humero ulnar'),
    k('Humeroradial', 'humeroradial|humero radial'),
    k('Proximal radioulnar', 'radioulnar|radio ulnar'),
    k('Flexion — biceps, brachialis, brachioradialis', 'flexion|flex', 'biceps|brachialis|brachioradialis'),
    k('Extension — triceps, anconeus', 'extension|extend', 'triceps|anconeus'),
    k('Supination — supinator and biceps', 'supinat'),
    k('Pronation — pronator teres and pronator quadratus', 'pronat'),
  ]);

q(4, 'u4-12',
  'Outline the primary movements the wrist is capable of performing. In which plane does each movement occur?',
  `Flexion — sagittal plane (~80°)
Extension — sagittal plane (~70°)
Radial deviation (abduction) — frontal plane (~20°)
Ulnar deviation (adduction) — frontal plane (~30°)

Circumduction is the combination of all four.

Note that pronation and supination are commonly said "at the wrist" but they aren't wrist movements at all — they occur at the proximal and distal radioulnar joints, in the transverse plane. The wrist itself is a two-plane joint.`,
  [
    k('Flexion and extension — sagittal', 'flexion', 'extension', 'sagittal'),
    k('Radial deviation / abduction — frontal', 'radial deviation|radial|abduction', 'frontal|coronal'),
    k('Ulnar deviation / adduction — frontal', 'ulnar deviation|ulnar|adduction'),
    kb('Pronation/supination occur at the radioulnar joints, not the wrist', 'radioulnar|not.*wrist|forearm|pronation|supination'),
  ]);

q(4, 'u4-13',
  'Which bones form the ankle joint? Outline the movements the ankle/foot is capable of performing. Which joint actions cause the foot to pronate?',
  `Bones: the ankle (talocrural) joint is formed by the tibia, the fibula and the talus. The tibia and fibula form a mortise; the talus is the tenon that sits inside it.

Movements:
• Dorsiflexion and plantarflexion — sagittal plane, at the talocrural joint. Roughly 20° of dorsiflexion, 50° of plantarflexion.
• Inversion and eversion — frontal plane, at the subtalar joint.
• Abduction and adduction of the forefoot — transverse plane, at the midtarsal/forefoot.

Pronation and supination are the triplanar combinations of the above:
• Pronation = eversion + dorsiflexion + abduction.
• Supination = inversion + plantarflexion + adduction.

Pronation is normal and necessary — it's how the foot unlocks to absorb shock and adapt to the ground during early stance. The problem is only excessive or poorly timed pronation, which drives tibial internal rotation, femoral internal rotation and adduction, and therefore knee valgus. That's the bottom-up chain you'll be untangling in Unit 10.`,
  [
    k('Tibia, fibula and talus', 'tibia', 'fibula', 'talus'),
    k('Dorsiflexion and plantarflexion — sagittal', 'dorsiflexion', 'plantarflexion|plantar flexion'),
    k('Inversion and eversion — frontal, at the subtalar joint', 'inversion', 'eversion'),
    k('Abduction and adduction — transverse', 'abduction', 'adduction'),
    k('Pronation = eversion + dorsiflexion + abduction', 'eversion', 'dorsiflexion', 'abduction'),
    kb('Supination = inversion + plantarflexion + adduction', 'inversion', 'plantarflexion|plantar flexion', 'adduction'),
    kb('Pronation is normal — only excessive pronation is a problem', 'normal|necessary|shock|absorb|not bad|excessive|too much'),
  ]);

})();
