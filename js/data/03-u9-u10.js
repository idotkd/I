/* Units 9–10 — upper and lower body multi-joint movement analysis.
   Authored from standard references; textbook-specific items carry `verify`. */
(function () {
const { k, kb } = CES;
const q = CES.q.bind(CES);

const TX = 'Not individually cross-checked against the course text — the reasoning is standard, but spot-check the specifics against the unit.';

/* ===================== UNIT 9 — UPPER BODY MULTI-JOINT ===================== */

q(9, 'u9-1',
  'What are the three qualities of a functional exercise? What types of training equipment allow an exercise to be functional?',
  `A functional movement (or functional exercise) has three qualities:

1. It closely mimics a movement pattern required for the person's life or sport.
2. It allows unrestricted motion at the joints.
3. It requires simultaneous motion at two or more joints.

Note what quality 1 implies: "functional" is defined relative to a particular client. The same exercise can be functional for one person and not for another, because the standard is whether it reproduces something they actually need to do. There's no universally functional exercise.

Quality 3 is why these are also called multi-joint, compound or complex movements — those three terms are synonymous when describing movement.

Equipment that allows an exercise to be functional: free weights (dumbbells, barbells, kettlebells), cables, resistance bands, suspension trainers, medicine balls, sandbags and body weight. What they share is that they don't dictate the path of motion or support the body — so the joints move freely and the client controls their own stability.

Equipment that generally prevents it: seated, pad-supported, fixed-path machines. A seated chest press restricts joint motion to a single track and supports the trunk, which fails quality 2 — and it rarely resembles anything the client does outside the gym, which fails quality 1.`,
  [
    k('Closely mimics a movement pattern required for the person\'s life or sport', 'mimic|resembl|similar|life|sport|real|daily|need|replicate|copy'),
    k('Allows unrestricted motion at the joints', 'unrestricted|free|not restricted|unrestrained|natural|no fixed path'),
    k('Requires simultaneous motion at two or more joints', 'two or more|multi joint|multiple joint|more than one|simultaneous|several'),
    k('Free weights, cables, bands, suspension trainers, body weight', 'free weight|dumbbell|barbell|kettlebell|cable|band|suspension|medicine ball|body weight|bodyweight'),
    kb('Fixed-path, supported machines are not functional', 'machine|seated|fixed|supported|not functional'),
  ]);

q(9, 'u9-2',
  'What\'s the difference between an objective and critical event? What are the four objectives of arm elevation?',
  `An objective is what the movement must accomplish — the underlying requirement, stated broadly, that applies across the whole movement. It's the "what has to be true for this to work."

A critical event is a specific, observable, measurable checkpoint within a phase of the exercise — the thing you actually watch for and can say yes or no about. It's the "what I look at to know whether the objective was met."

Objectives are the goals; critical events are the evidence. One objective usually produces several critical events, and critical events are phase-specific — the concentric and eccentric phases have different ones.

The four objectives of arm elevation:
1. Glenohumeral mobility — enough range at the GH joint itself to allow the arm to elevate.
2. Glenohumeral stability — the humeral head stays centred in the glenoid throughout, rather than migrating superiorly or anteriorly.
3. Scapulothoracic mobility — the scapula upwardly rotates, posteriorly tilts and externally rotates on the ribcage as the arm rises.
4. Scapulothoracic (and trunk) stability — the scapula is controlled on a stable, well-positioned ribcage, giving the arm something solid to move from.

Note the pattern: mobility and stability at each of the two regions. That's not a coincidence — it's the mobility/stability interplay the whole course is built on, applied to one movement. Lose any one of the four and the arm doesn't get overhead cleanly.`,
  [
    k('An objective is the broad goal / what must be accomplished', 'objective', 'goal|overall|broad|purpose|what.*accomplish|requirement|must happen'),
    k('A critical event is a specific observable checkpoint you look for', 'critical event', 'specific|observ|checkpoint|measurable|what you see|look for|watch'),
    k('Glenohumeral mobility', 'glenohumeral|gh', 'mobility|range'),
    k('Glenohumeral stability', 'glenohumeral|gh|humeral head', 'stability|stable|centered|centred'),
    k('Scapulothoracic mobility — upward rotation and posterior tilt', 'scapulothoracic|scapula thoracic|st|scapula', 'mobility|upward rotation|posterior tilt|rotate'),
    k('Scapulothoracic / trunk stability', 'scapulothoracic|scapula|trunk|st', 'stability|stable|control'),
  ],
  { verify: TX });

q(9, 'u9-3',
  'Explain why the scapulothoracic region isn\'t a truly physiological joint. What challenge does that create during arm elevation?',
  `A true physiological (synovial) joint has bone articulating directly with bone, an enclosing joint capsule, ligaments, articular cartilage on the opposing surfaces, and synovial fluid. The scapulothoracic region has none of it. The scapula simply rests on and glides across the posterior ribcage, separated by muscle and bursae, held in place entirely by muscular attachment. It's a functional articulation, not an anatomical one.

The challenge that creates during arm elevation: there is no passive backup. At every real joint, ligaments and the capsule provide stability without any neural effort — they work while you sleep. At the scapulothoracic region, position and control are 100% dependent on muscle doing its job, on time, every repetition.

Consequences that follow directly:
• Any weakness or inhibition in the scapular muscles immediately changes scapular position and mechanics. There's nothing to take up the slack. Weak or poorly timed serratus anterior or lower trapezius means the scapula won't upwardly rotate and posteriorly tilt properly, so the arm can't elevate fully or safely.
• The scapula's position depends entirely on the shape and position of the surface it sits on. If the ribcage is flared, depressed or kyphotic, the scapula is displaced into anterior tilt, downward rotation and protraction before the movement even begins — which is why you address ribcage position and breathing before you chase the shoulder.
• It's fatigue-sensitive and attention-sensitive in a way real joints aren't. Late in a set, scapular control degrades first.
• And it means scapular problems are a motor control problem far more often than a tissue problem — which is good news, because motor control responds to training.`,
  [
    k('No bone-to-bone articulation / no capsule, ligaments or cartilage', 'no bone|not.*bone to bone|no capsule|no ligament|no cartilage|not synovial|no articulation'),
    k('The scapula glides on the posterior ribcage', 'glide|rest|sits on|ribcage|rib cage|thorax|posterior'),
    k('It is held in position entirely by muscle', 'muscle|muscular|only muscle|entirely.*muscle|held by muscle'),
    k('So there is no passive stability — control depends fully on muscle function', 'no passive|passive|depends|entirely|completely|rely|100|all on the muscle'),
    k('Weakness, inhibition or a poor ribcage position directly impairs elevation', 'weak|inhibit|poor position|ribcage|kypho|flare|posture|impair|limit'),
  ],
  { verify: TX });

q(9, 'u9-4',
  'What three benefits does normal scapulohumeral rhythm provide during arm elevation?',
  `Scapulohumeral rhythm is the coordinated 2:1 contribution of glenohumeral and scapular motion during elevation — roughly 120° from the GH joint and 60° of scapular upward rotation, adding to about 180° overhead.

Three benefits:

1. It delivers full overhead range. Neither region can produce 180° alone. The GH joint runs out of range around 120°; without the scapula's 60° of upward rotation the arm simply stops short. Full elevation is arithmetic — you need both contributions.

2. It preserves the length-tension relationship of the deltoid and rotator cuff. As the humerus elevates, the scapula rotating underneath it keeps the glenoid moving with the humeral head, so the muscles spanning the joint stay near optimal length instead of becoming actively insufficient. That's what allows force production to be maintained all the way through the range rather than collapsing at the top.

3. It preserves the subacromial space and keeps the humeral head centred in the glenoid. Scapular upward rotation and posterior tilt lift the acromion out of the way as the humerus rises. Without it, the humeral head and the acromion converge on the supraspinatus tendon and the subacromial bursa — impingement. It also maintains joint congruity, so the head isn't being levered against the rim of the glenoid or the labrum.

Summarised: rhythm buys you the range, the strength through that range, and the space to use it without damage.`,
  [
    k('It allows full overhead range — about 180°, from 120° GH plus 60° scapular', '180|full range|full elevation|overhead|complete range', '120|60|2 to 1|2:1|two to one|ratio'),
    k('It maintains the length-tension relationship of the deltoid and rotator cuff', 'length tension|length-tension|force|optimal length|deltoid|rotator cuff|produce force|strength'),
    k('It preserves the subacromial space and prevents impingement', 'subacromial|space|impinge|acromion|pinch|clearance'),
    k('It keeps the humeral head centred in the glenoid', 'centered|centred|center|congruit|humeral head|glenoid|position'),
  ],
  { verify: TX });

q(9, 'u9-5',
  'How are stability and mobility of the glenohumeral joint achieved?',
  `Mobility comes from the bony architecture. A large humeral head sits on a small, shallow glenoid fossa — only about a third of the head is in contact at any moment — and the capsule is deliberately loose and redundant, particularly inferiorly, which is what permits the arm to reach overhead. The joint is built for range at the direct expense of bony containment.

Stability is therefore supplied entirely by soft tissue, in two categories:

Static stabilisers — passive, always working, no neural input required:
• The glenoid labrum, which deepens the socket by roughly 50% and increases the contact area.
• The joint capsule.
• The glenohumeral ligaments (superior, middle, inferior) and the coracohumeral ligament, which tighten at end ranges to check motion.
• Negative intra-articular pressure and the adhesion-cohesion of the synovial fluid, which hold the surfaces together.

Dynamic stabilisers — contractile, requiring correct activation and timing:
• The rotator cuff — supraspinatus, infraspinatus, teres minor, subscapularis — which compress and depress the humeral head into the glenoid. This is the primary mechanism.
• The long head of the biceps.
• The deltoid–cuff force couple: as the deltoid pulls the humerus upward, the cuff simultaneously pulls it down and in, so the head rotates in place rather than migrating superiorly.
• And, indirectly, the scapular muscles — because a stable, correctly positioned glenoid is a prerequisite for the humeral head to have anything to stay centred on.

The training implication: static stabilisers can be damaged but not strengthened, so everything you can influence is on the dynamic side. And since the cuff's job is timing as much as strength, it's trained in patterns and positions rather than only in isolation.`,
  [
    k('Mobility comes from a shallow glenoid, large humeral head and lax capsule', 'shallow|small socket|large head|loose capsule|lax|redundant|bony|structure'),
    k('Static stabilisers: labrum, capsule, ligaments', 'static|passive', 'labrum|capsule|ligament'),
    k('Dynamic stabilisers: the rotator cuff', 'dynamic|active|muscle', 'rotator cuff|supraspinatus|infraspinatus|subscapularis|teres minor'),
    k('The cuff compresses and centres the humeral head in the glenoid', 'compress|center|centre|depress|hold.*glenoid|pull.*in|approximate'),
    kb('The deltoid–cuff force couple prevents superior migration', 'force couple|deltoid|superior migration|migrate|counter'),
    kb('The labrum deepens the socket', 'labrum', 'deepen|deeper|increase.*contact|surface area'),
  ],
  { verify: TX });

q(9, 'u9-6',
  'How are stability and mobility of the scapulothoracic region achieved?',
  `Entirely by muscle. There are no ligaments and no capsule holding the scapula to the ribcage, so both mobility and stability are muscular — which is the defining feature of this region and the reason it's so often the problem.

Mobility. The scapular muscles move the scapula on the ribcage through six motions: elevation and depression, protraction and retraction, upward and downward rotation, plus anterior and posterior tilt and internal/external rotation. During arm elevation the three that matter are upward rotation, posterior tilt and external rotation — that combination is what clears the acromion and keeps the glenoid oriented under the humeral head.

Stability. Delivered by force couples — muscles pulling in different directions on the same bone so that it rotates in a controlled way and doesn't simply translate. The critical one is the upward rotation force couple: upper trapezius, lower trapezius and serratus anterior. Upper trap pulls up and in, lower trap pulls down and in, serratus pulls around and forward; the resultant is pure upward rotation with the scapula held flat against the ribcage. Remove one member — most commonly an inhibited lower trap or serratus — and the remaining muscles produce shrug, winging or anterior tilt instead of rotation.

The other contributors are rhomboids and middle trapezius (retraction, and controlling downward rotation), levator scapulae, and pectoralis minor, which anteriorly tilts and downwardly rotates and is very often short.

And it depends on the foundation underneath it. The scapula can only be stabilised well on a ribcage that's in a good position and itself stable — which is exactly why breathing and ribcage alignment come before scapular work in the corrective sequence, and why trunk stability is one of the four objectives of arm elevation.`,
  [
    k('Both mobility and stability are entirely muscular — no ligaments or capsule', 'muscle|muscular|entirely|only|no ligament|no capsule'),
    k('Mobility: upward/downward rotation, elevation/depression, protraction/retraction, tilt', 'upward rotation|downward rotation|elevation|depression|protraction|retraction|tilt'),
    k('Stability comes from force couples', 'force couple|couple|work together|pulling.*direction'),
    k('The upward rotation couple: upper trap, lower trap and serratus anterior', 'serratus', 'trap|trapezius'),
    k('It requires a stable, well-positioned ribcage underneath', 'ribcage|rib cage|thorax|trunk|foundation|base|position'),
    kb('Rhomboids, levator scapulae and pec minor also contribute', 'rhomboid|levator|pec minor|pectoralis minor'),
  ],
  { verify: TX });

q(9, 'u9-7',
  'What benefits does trunk stability provide during arm elevation? What three physiological actions can be impaired with a person who demonstrates poor posture?',
  `Benefits of trunk stability during arm elevation:
• It gives the scapula a stable base to be controlled on — proximal stability creating distal mobility. A scapula sitting on an uncontrolled ribcage cannot be positioned reliably no matter how strong the scapular muscles are.
• It keeps the ribcage in a position that permits full scapular upward rotation and posterior tilt, which is what allows the arm to actually get overhead.
• It allows force to transfer efficiently from the ground through the trunk to the arm, instead of leaking at the midsection.
• It protects the lumbar spine from the compensation of choice — extending the low back to get the arm higher when the shoulder can't do it.
• It keeps the centre of mass controlled as a load moves further from the base of support.

Three physiological actions impaired by poor posture:
1. Breathing. A slumped, kyphotic posture with a depressed ribcage restricts diaphragm excursion and reduces lung volume, pushing the client toward accessory-muscle chest breathing — which then feeds neck and shoulder tension and forward head.
2. Arm elevation / shoulder function. Thoracic kyphosis and a poorly positioned ribcage place the scapula in anterior tilt and downward rotation, blocking upward rotation, narrowing the subacromial space and measurably reducing available overhead range. You can demonstrate this on any client in thirty seconds: have them reach overhead slumped, then reach overhead tall.
3. Cervical motion. A forward head position holds the upper cervical spine in extension, shortens the suboccipitals and limits cervical rotation and flexion.

Digestion and circulation are commonly listed too — a compressed abdominal cavity and a restricted thoracic outlet affect both.`,
  [
    k('Gives the scapula a stable base — proximal stability for distal mobility', 'stable base|foundation|proximal stability|distal mobility|platform|something to work from'),
    k('Allows full scapular upward rotation by keeping the ribcage positioned well', 'ribcage|rib cage|position|upward rotation|scapula|allows'),
    k('Allows efficient force transfer through the body', 'force transfer|transfer|transmit|kinetic chain|efficient|leak'),
    k('Protects the lumbar spine from compensatory extension', 'lumbar|low back|extension|arch|protect|compensat'),
    k('Poor posture impairs breathing', 'breath|respiration|diaphragm|lung|oxygen'),
    k('Poor posture impairs arm elevation / shoulder range', 'arm elevation|shoulder|overhead|reach|range of motion|elevation'),
    k('Poor posture impairs cervical motion', 'cervical|neck|head|rotation'),
    kb('Digestion and circulation can also be affected', 'digest|circulation|blood flow|thoracic outlet'),
  ],
  { verify: TX });

q(9, 'u9-8',
  'Describe three reasons lifting the arms overhead is one of the most challenging and complex upper body movements.',
  `1. It demands the largest range of motion of any upper body movement, and it requires four joints to contribute in a coordinated sequence. The glenohumeral, scapulothoracic, acromioclavicular and sternoclavicular joints all have to move — plus the thoracic spine — and they have to do it in the right proportions and the right order. That's a lot of degrees of freedom to organise simultaneously, and any one of them falling short stops the movement or forces a compensation somewhere else.

2. It has to be performed at the least stable joint in the body. The GH joint has almost no bony containment, so at the same moment the deltoid and other prime movers are producing large forces to lift the arm, the rotator cuff has to be dynamically centring the humeral head in a shallow socket. Mobility and stability are being demanded from the same joint, at the same instant, in a position where the passive restraints offer little help.

3. It loads the whole kinetic chain from a position of maximum mechanical disadvantage. Overhead, the load sits at the end of a long lever, far from the base of support and high above it, so the demand on trunk, lumbopelvic and even lower-limb stability is at its greatest. On top of that, the range depends on a good ribcage and thoracic spine position, which most people — sedentary, kyphotic, sitting all day — don't have. So the movement asks for the most from the region that typically gives the least.

Together these explain why the overhead assessment is such an efficient screen: a movement with this many prerequisites fails visibly whenever any one of them is missing.`,
  [
    k('It requires the greatest range of motion of any upper body movement', 'greatest range|most range|largest|full range|180|maximum'),
    k('Four joints must contribute in a coordinated sequence', 'four joint|4 joint|multiple joint|glenohumeral|scapulothoracic|acromioclavicular|sternoclavicular|coordinate|sequence'),
    k('It occurs at the least stable joint, needing mobility and stability at once', 'least stable|unstable|instability|shallow|mobility and stability|same time|cuff'),
    k('It demands trunk stability with a long lever far from the base of support', 'trunk|core|lever|base of support|far|overhead|stability|kinetic chain'),
    kb('It depends on thoracic spine and ribcage position, which most people lack', 'thoracic|t spine|ribcage|kypho|posture|position'),
  ],
  { verify: TX });

q(9, 'u9-9',
  'What is the difference between a static and dynamic stabilizer muscle?',
  `A static stabiliser provides stability passively, without contracting. These are the non-contractile structures — ligaments, the joint capsule, the labrum, and bony congruity. They work continuously and require no input from the nervous system: they're stabilising your shoulder right now while you sleep. Their limitation is that they can be damaged and stretched into laxity, and once that happens they cannot be restored by training. You can't strengthen a ligament back to its original length.

A dynamic stabiliser provides stability actively, by contracting. These are muscles — the rotator cuff at the GH joint, serratus anterior and the trapezii at the scapula, the deep core at the spine. They only work when the nervous system activates them, and crucially they depend on timing as much as on strength: a rotator cuff that is strong but fires late is functionally not stabilising anything, because the humeral head has already translated by the time it arrives.

The clinically important part is the relationship between the two. When static stabilisers are compromised — a torn labrum, a stretched capsule, ligament laxity after a dislocation — the dynamic stabilisers have to take over their job. That's precisely why rotator cuff and scapular control work matters so much in a client with a shoulder history: you can't repair the passive restraint, but you can train the active one to compensate for it.

And it's why "static" describes the tissue's mode of action, not the exercise. An isometric hold trains dynamic stabilisers.`,
  [
    k('Static stabilisers are passive, non-contractile structures', 'static|passive|non contractile|noncontractile|don\'t contract|not muscle'),
    k('Ligaments, capsule, labrum, bony structure', 'ligament|capsule|labrum|bone|bony|cartilage'),
    k('Dynamic stabilisers are muscles that contract to create stability', 'dynamic|active|muscle|contract'),
    k('Rotator cuff, serratus anterior, deep core as examples', 'rotator cuff|serratus|core|trap|cuff'),
    k('Dynamic stabilisers require activation and correct timing; they can be trained', 'timing|activat|nervous system|train|strengthen|recruit'),
    kb('When static restraints are damaged, dynamic stabilisers must compensate', 'compensate|take over|make up|damaged|lax|torn|rely more'),
  ],
  { verify: TX });

q(9, 'u9-10',
  'Explain how the critical events of an overhead press would change if the elbow started and ended at the same level as the shoulder during the movement.',
  `In a standard overhead press the arm travels from roughly shoulder height to full elevation overhead, so the critical events are dominated by what full elevation requires. Restrict it so the elbow starts and ends level with the shoulder — the humerus stays at about 90° of abduction and the movement becomes elbow flexion and extension in a fixed horizontal plane — and much of that changes.

What disappears:
• Full arm elevation to ~180° is no longer required, so the critical events demanding it go.
• Full scapular upward rotation and posterior tilt through the complete range are no longer needed — only the portion up to about 90°.
• Full elbow lockout overhead disappears as a critical event, along with the requirement to finish with the arms in line with the ears.
• The demand for full thoracic extension and ribcage position drops substantially, because you're not asking the trunk to allow the last 60° of elevation.
• Trunk stability demand falls: the load stays lower and closer to the base of support, so the lever arm is much shorter and the lumbar extension compensation is far less likely.

What appears or becomes more important:
• Maintaining the humerus at a constant shoulder height throughout becomes a critical event in its own right — the arm must not drift up or drop.
• Preventing scapular elevation and anterior tilt becomes central, because the client is now working right in the range where the upper trap most wants to take over.
• Glenohumeral external rotation control becomes critical, since at 90° of abduction with internal rotation you're sitting in the impingement position.
• Keeping the humerus in the scapular plane rather than pure frontal abduction matters more.
• Elbow path control in the horizontal plane becomes the main sagittal-plane event.

The overall shift: this is now closer to a horizontal press pattern than an overhead one, and — the important consequence — the working range is now the 60–120° impingement arc. So the critical events move from "can the client achieve and control full elevation" to "can the client maintain scapular and humeral head control in the most vulnerable part of the range."`,
  [
    k('The range of arm elevation is greatly reduced', 'reduced|less range|shorter|limited|not full|smaller range|only 90'),
    k('Critical events requiring full elevation and full scapular upward rotation drop away', 'full elevation|180|upward rotation|no longer|disappear|removed|not needed|lockout'),
    k('Maintaining the humerus at shoulder height becomes a critical event', 'shoulder height|maintain|constant|stay at|90|level'),
    k('Scapular control and preventing shrug/anterior tilt become central', 'scapula|shrug|elevation|anterior tilt|upper trap|winging|control'),
    k('The work now sits in the impingement range, so humeral head control matters more', 'impinge|60|90|120|painful arc|vulnerable|external rotation|humeral head'),
    kb('Trunk stability demand decreases because the load stays lower and closer', 'trunk|core|less|lower|closer|shorter lever|reduce'),
  ],
  { verify: TX });

q(9, 'u9-11',
  'What is the maximum amount of trunk shift allowed in the sagittal and frontal planes during an overhead press? What risks could be associated with a greater trunk shift?',
  `The trunk should not deviate more than approximately **5°** in either plane — sagittal or frontal.

You judge that against a reference line in each view:
• Frontal plane — a perfectly vertical line running from the navel up through the centre of the sternum.
• Sagittal plane — a vertical line from the base of the neck to the top of the pelvis.

Any deviation beyond about 5° from those lines isn't optimal. A client with sufficient trunk stability and normal mobility through the shoulder complex and elbow will stay inside it. In the frontal plane you'll typically see the trunk laterally flex; in the sagittal plane it usually shifts posteriorly via thoracic and/or lumbar extension as the arm elevates. A phone app that draws lines and measures angles on video makes this easy, but keeping the imaginary reference lines in mind is usually enough to spot an excessive shift.

Risks of a greater trunk shift:

Sagittal plane (leaning back):
• Lumbar hyperextension under load, which sharply increases compressive and shear loading on the facet joints and posterior elements — a common source of low back pain in pressers.
• It converts the movement into an incline press, shifting work off the shoulders and onto the pecs, so the exercise no longer trains what you selected it for.
• It masks a shoulder mobility deficit. The client isn't getting the arm overhead; they're moving the trunk under the arm. So the compensation hides the very problem you're trying to identify.
• Loss of core control and intra-abdominal pressure, and therefore poor force transfer.

Frontal plane (leaning to one side):
• Asymmetric loading of the spine — side bending under a vertical load creates uneven compression and stresses the quadratus lumborum, obliques and lateral structures on one side.
• It indicates and then reinforces an underlying asymmetry in shoulder mobility or strength, so the strong side gets stronger and the deficit persists.
• The bar path is no longer over the base of support, which is a stability and dropped-load risk.
• Repeated one-sided loading is a mechanism for chronic overuse on that side.

Either way, the deeper problem is the same: a trunk shift is the client borrowing range or force from the spine because the shoulder can't supply it. Reduce the load, restore the shoulder, and the shift resolves.`,
  [
    k('No more than about 5° of deviation in either plane', '5|five'),
    k('Judged against a vertical reference line in each view', 'reference|line|vertical|navel|sternum|base of the neck|pelvis|plumb'),
    k('Lumbar hyperextension with increased compressive and shear load', 'lumbar|low back|hyperextension|extend|arch|compress|shear|facet|disc'),
    k('It masks a shoulder mobility deficit — the trunk moves instead of the arm', 'mask|hide|compensat|instead of|shoulder mobility|deficit|substitut'),
    k('Asymmetric / one-sided loading of the spine in the frontal plane', 'asymmetr|one side|uneven|lateral|side bend|quadratus|ql|oblique'),
    k('Loss of core stability and poor force transfer', 'core|stability|force transfer|leak|intra abdominal|pressure|efficient'),
    kb('The bar moves outside the base of support — a control risk', 'base of support|bar path|balance|control|drop'),
  ]);

q(9, 'u9-12',
  'What is the open scissors syndrome? Why is it detrimental to performance?',
  `Open scissors syndrome is the combination of ribcage elevation and anterior pelvic tilt, which alters movement mechanics and reduces intra-abdominal pressure. The name comes from the picture: the ribcage and the pelvis are oriented away from each other like the two blades of a pair of open scissors, instead of being stacked one above the other.

The consequences are structural and immediate:

The diaphragm and pelvic floor are no longer parallel or stacked. They're designed to work as opposing surfaces of a pressurised canister; tilt them apart and that arrangement is lost, so intra-abdominal pressure can't be generated efficiently.

The anterior core is lengthened and mechanically disadvantaged. With the ribcage pulled up and away from the pelvis, the abdominals are held long — locked long — so they can't produce tension effectively and can't hold the ribcage down. The lengthened muscle feels weak because it is weak in that position.

Breathing suffers. A flared ribcage means the diaphragm sits in a poor zone of apposition and can't descend properly, so the client shifts toward accessory chest breathing, which drives neck and shoulder tension.

Why it hurts performance specifically:
• Force transfer between the upper and lower body is lost. The trunk is the link in the kinetic chain, and an unstable, poorly stacked trunk is an energy leak — force generated by the legs doesn't reach the arms.
• Without effective intra-abdominal pressure the spine isn't stiffened, so the client can't express the strength they have and loads the lumbar spine while failing to.
• The lumbar spine sits in extension under load, which is both a pain risk and a position of poor mechanical advantage.
• Scapular mechanics are compromised, because a flared ribcage displaces the scapula — so overhead performance falls too.

The fix is the alignment sequence in Unit 11: restore diaphragmatic breathing and ribcage position, teach the client to bear down, and align the pelvis. Get the ribs down over the pelvis and the canister closes.`,
  [
    k('The ribcage and pelvis are oriented away from each other, like open scissors', 'ribcage|rib cage', 'pelvis', 'away|apart|opposite|diverg|open|scissor'),
    k('Rib flare with the pelvis in anterior tilt', 'rib flare|flare|ribs up', 'anterior tilt|anterior pelvic|tilt'),
    k('The anterior core is lengthened and cannot stabilise', 'core|abdominal|lengthen|locked long|weak|can\'t stabiliz|disadvantage'),
    k('The diaphragm and pelvic floor are no longer stacked, so IAP is lost', 'diaphragm', 'pelvic floor|intra abdominal|pressure|stacked|parallel|canister'),
    k('Force transfer is lost between upper and lower body — an energy leak', 'force transfer|energy leak|leak|transfer|kinetic chain|power|inefficient'),
    kb('The lumbar spine sits in extension under load', 'lumbar|extension|low back|arch|injury'),
  ]);

q(9, 'u9-13',
  'What are two reasons a person will laterally shift the trunk during an overhead press?',
  `1. An asymmetry between the two sides — in shoulder mobility, strength, or both. If the right shoulder lacks the flexion range or the strength to press overhead, the client leans away from that side. Doing so tilts the trunk under the arm, which shortens the distance the arm has to travel and lets gravity work more favourably, so the lift completes. It's a mechanical workaround for a one-sided deficit, and it's usually unconscious. A previous injury on that side, or simple limb dominance, is often behind it.

2. Poor frontal-plane trunk and lumbopelvic stability. The lateral core — obliques, quadratus lumborum, and the hip abductors controlling the pelvis — can't hold the trunk vertical against a heavy or asymmetric load, so the trunk collapses toward one side. Here the shoulders may be perfectly symmetrical; the failure is that nothing is holding the middle still. This is why it shows up more with a single-arm press, and more as the load increases.

How to tell them apart: assess passive shoulder elevation on each side separately, and press unilaterally with a light load. If range or strength is clearly different side to side, it's asymmetry. If both shoulders test the same and the shift only appears as load rises or when pressing one arm at a time, it's trunk stability.

Either way the immediate response is the same — reduce the load until the trunk stays vertical — but the corrective differs completely: restore shoulder mobility on the restricted side, versus train frontal-plane trunk control with things like the modified side plank and offset carries.`,
  [
    k('An asymmetry in shoulder mobility or strength between sides', 'asymmetr|one side|side to side|difference|mobility|strength|weaker|restricted|limited'),
    k('Leaning shortens the distance / creates a mechanical advantage to complete the lift', 'shorten|distance|advantage|easier|help|compensat|get the weight up|lever'),
    k('Poor frontal-plane trunk or lumbopelvic stability', 'trunk stability|core|lumbopelvic|frontal plane|lateral|oblique|quadratus|ql|stability'),
    kb('Assess each side separately to distinguish the two', 'assess|test|separately|each side|unilateral|one arm|compare'),
  ],
  { verify: TX });

q(9, 'u9-14',
  'With regard to the joints, what is meant by the term "degrees of freedom"? How many degrees of freedom do the glenohumeral joint and elbow have?',
  `Degrees of freedom is the number of independent planes, or axes, in which a joint can move. It describes how many separate ways the joint is free to move, and therefore how much has to be controlled.

The glenohumeral joint has 3 degrees of freedom. As a ball-and-socket joint it moves in all three planes: flexion/extension in the sagittal plane, abduction/adduction in the frontal plane, and internal/external rotation in the transverse plane.

The elbow has 1 degree of freedom. The humeroulnar joint is a hinge, permitting only flexion and extension in the sagittal plane. (If you include the proximal radioulnar joint and count pronation/supination, the elbow region as a whole has 2 — worth stating so the distinction is clear.)

Why this matters for movement analysis: degrees of freedom is a measure of control burden. More degrees of freedom means more ways for a movement to go wrong, more for the nervous system to organise simultaneously, and more that you have to observe. It's a large part of why the shoulder is so much more commonly a problem than the elbow — a hinge has essentially one way to be right, whereas a ball-and-socket has to be actively controlled in three planes at once.

It's also why a novice initially stiffens up and "freezes" degrees of freedom to simplify a new task, and gradually releases them as the skill develops — which is a useful thing to recognise when a client looks rigid on a movement they've just learned.`,
  [
    k('The number of independent planes or axes a joint can move in', 'plane|axis|axes|direction|independent|number of ways|move in'),
    k('Glenohumeral joint = 3 degrees of freedom', 'glenohumeral|gh|shoulder', '3|three'),
    k('Elbow = 1 degree of freedom (hinge, flexion/extension)', 'elbow', '1|one', 'hinge|flexion|extension'),
    kb('More degrees of freedom means more to control and more ways to compensate', 'control|complex|harder|more.*wrong|compensat|burden|difficult'),
    kb('The elbow region has 2 if the radioulnar joint is included', 'radioulnar|pronation|supination|2|two'),
  ],
  { verify: TX });

q(9, 'u9-15',
  'Is thoracic extension necessary during an overhead press? If not, explain when thoracic extension is necessary.',
  `Not in the sense most people mean. A properly performed overhead press should be done from a neutral, stacked position — ribs down over the pelvis, thoracic spine neutral — not by actively extending the thoracic spine to help the arms up. Actively extending is the rib flare compensation, and it's usually a substitute for missing shoulder flexion. If a client has full glenohumeral flexion and normal scapular upward rotation, the arms will reach overhead without the t-spine going anywhere.

The important distinction is between needing thoracic extension range available and needing to use thoracic extension during the movement.

What is required is enough thoracic extension to reach neutral. A client stuck in a kyphotic, flexed thoracic spine cannot get to neutral, and from a flexed position the scapula sits in anterior tilt and downward rotation, so full upward rotation and full elevation are mechanically blocked. That client needs thoracic extension mobility work — not so they can extend during the press, but so they can be neutral during it.

When thoracic extension genuinely is necessary:
• At the very end of full 180° arm elevation — the last portion of overhead reach does require a small contribution of thoracic extension. Full overhead reaching in daily life, an overhead squat, or receiving a snatch all involve it.
• Anytime the arms have to be held fully overhead with a load behind the frontal plane of the body — an overhead squat or snatch position.
• Restoring it is necessary for anyone whose resting posture is kyphotic, which is most desk-based clients.

The rule of thumb: available range, yes; active extension as part of the pressing motion, no. If a client needs to arch to press, the press is too heavy, the range isn't there, or both — and the answer is to fix the shoulder rather than let them borrow from the spine.`,
  [
    k('Not necessary as an active movement — the press should be done from neutral', 'not necessary|no|neutral|shouldn\'t|not needed|stacked|ribs down'),
    k('Actively extending is the rib flare compensation for missing shoulder flexion', 'rib flare|compensat|substitut|arch|lumbar|instead of|mask|make up'),
    k('But enough thoracic extension must be available to reach neutral', 'available|enough|reach neutral|get to neutral|need.*range|mobility|kypho'),
    k('A kyphotic thoracic spine blocks scapular upward rotation and elevation', 'kypho|flexed|rounded|block|limit|scapula|upward rotation|anterior tilt'),
    k('True thoracic extension is needed at end-range full overhead elevation', 'end range|full|180|overhead squat|snatch|last|final|complete elevation'),
  ],
  { verify: TX });

/* ===================== UNIT 10 — LOWER BODY MULTI-JOINT ===================== */

q(10, 'u10-1',
  'What is acetabular depth? What are the advantages and disadvantages of having shallow hip sockets?',
  `Acetabular depth is how deep the hip socket is — how much of the femoral head the acetabulum covers. It varies considerably between people, and it's structural: you can't train it, stretch it, or coach it away.

Shallow hip sockets — advantages:
• Substantially greater range of motion at the hip. More flexion, more abduction, more rotation, and a longer runway before bone contacts bone.
• The client can achieve deeper squat positions, wider stances and greater rotational range without the pelvis being forced to compensate.
• It's advantageous in anything demanding hip range — martial arts, gymnastics, dance, goalkeeping, Olympic weightlifting.

Shallow hip sockets — disadvantages:
• Less bony stability. Less of the femoral head is contained, so the joint depends more on the labrum, capsule, ligaments and musculature to stay centred.
• Higher risk of instability, labral injury and, at the extreme (hip dysplasia), subluxation.
• The dynamic stabilisers — deep external rotators, glute medius and minimus — have to work harder, and if they're weak or inhibited the femoral head isn't well controlled.

The contrast is deep sockets, which give you the opposite trade: excellent stability, but bony end range arrives early, so the client hits femoroacetabular impingement sooner and the pelvis is forced to compensate — which is what a butt wink at a modest squat depth often is.

The practical consequence, and the reason the question is asked: there is no universal correct squat. Structure differs, so stance width, foot angle and achievable depth differ. Two clients with identical motivation and identical strength may have genuinely different squats, and trying to coach a deep-socketed client into a range their skeleton doesn't allow just produces lumbar compensation. This is exactly what the quadruped rock back test is for — finding the position this client's structure permits, rather than the one the textbook picture shows.`,
  [
    k('How deep the acetabulum / hip socket is — how much of the femoral head it covers', 'deep|depth|socket|acetabulum|cover|femoral head|how much'),
    k('Shallow gives greater range of motion', 'shallow', 'range of motion|rom|more movement|greater range|mobility|deeper'),
    k('Shallow gives less bony stability', 'shallow|less', 'stability|stable|bony|instability|support'),
    k('Higher risk of labral injury, instability or dislocation', 'labral|labrum|instability|dislocat|sublux|injury|dysplasia'),
    k('Muscles must provide more of the stability', 'muscle|soft tissue|capsule|ligament|dynamic|stabiliz|rely'),
    kb('Structure varies, so there is no universal correct squat position', 'individual|varies|different|no universal|everyone|individualize|individualise|stance'),
  ],
  { verify: TX });

q(10, 'u10-2',
  'Explain how you will determine the amount of knee flexion that is necessary for your client\'s life or sport.',
  `You work backwards from the demands of their actual life and sport — task analysis — rather than assuming everyone needs a full-depth squat.

The process:
1. Ask what they actually need to do. What does a normal day involve, and what does their sport or hobby require? Get specifics: stairs at work, a low sofa, gardening, getting on the floor with a grandchild, a catcher's position, receiving a clean.
2. Identify the most demanding task in that list. That task sets the target, and nothing beyond it is required.
3. Observe or measure it. Watch them do the actual task where possible, or replicate it. Measure the knee flexion they achieve and the flexion the task demands.
4. Compare against their available range, actively and passively, and against the other side.
5. Set the performance goal at what the task requires plus a margin — you want capacity above the demand, not exactly equal to it.

Useful approximate requirements:
• Walking on level ground — about 60°
• Ascending stairs — about 85–95°
• Descending stairs — slightly more, around 90–100°
• Sitting down to and standing up from a standard chair — about 90–100°
• Getting in and out of a car, and rising from a low sofa — around 100–110°
• Squatting to lift from the floor, kneeling, gardening — roughly 110–130°
• Deep squatting, a catcher's position, Olympic lifting, gymnastics — 130–160°

The point of the question: don't chase range for its own sake. A 70-year-old who wants to keep using the stairs and get off the toilet unaided needs about 100°, and pushing them toward a deep squat is not just unnecessary but a poor use of limited session time — and possibly a risk. Equally, don't under-prescribe: a client who wants to return to Olympic lifting needs the full range, and stopping at 110° leaves them short. Match the target to the task.`,
  [
    k('Work backwards from the demands of their life and sport — task analysis', 'task|demand|life|sport|activity|what they need|goal|specific|backwards'),
    k('Ask specifically what tasks they need to perform', 'ask|interview|question|find out|what do you|specific task'),
    k('Observe or measure them performing the actual task', 'observe|watch|measure|assess|test|replicate|perform the task'),
    k('Compare that requirement against their available range', 'compare|available|current|range of motion|measure|deficit|other side'),
    k('Only train the range the task actually requires', 'only|don\'t need|not necessary|match|required|no more|sufficient|enough'),
    kb('Approximate demands: stairs ~90°, chair ~100°, deep squat 130°+', '90|100|110|130|60|degrees'),
  ],
  { verify: TX });

q(10, 'u10-3',
  'Explain the structure of an intervertebral disc. What causes it to herniate? What cues will you use to minimize the risk of disc herniation?',
  `Structure. The disc has three parts:
• The nucleus pulposus — the inner core, a gel-like, highly hydrated proteoglycan matrix, roughly 80% water in a young adult. It behaves hydraulically, distributing compressive load evenly in all directions.
• The annulus fibrosus — the outer ring, made of 15–25 concentric layers (lamellae) of type I collagen, with the fibres of each layer running obliquely at about 60° and alternating direction layer to layer. That cross-ply arrangement resists tension and torsion superbly. The posterolateral corner is the thinnest and least reinforced region — which is where the great majority of herniations occur.
• The vertebral end plates — thin layers of hyaline cartilage above and below, through which the avascular disc receives its nutrition by diffusion.

What causes herniation. Overwhelmingly, repeated lumbar flexion under load — and worse, flexion combined with rotation and compression. Each flexion cycle stresses the posterior annulus; over many cycles, radial fissures form in the lamellae, and the nucleus is progressively driven posteriorly through them until it protrudes. It is usually a fatigue failure accumulated over thousands of repetitions, not a single event — the deadlift that "caused" it was typically the last rep of a long process. Contributing factors: end-range flexion, high compressive load, rotation under load, sustained flexed postures (which also cause creep, temporarily reducing passive support), and morning loading when the discs are maximally hydrated and stiffest.

Cues to minimise the risk:
• "Keep your spine stacked — chest proud, ribs down." Neutral spine as the default under load.
• "Push your hips back toward the wall behind you" — hinge at the hip rather than round the back.
• "Take a breath into your belly and brace like you're about to be poked in the stomach" — bear down before the lift to build intra-abdominal pressure, which stiffens the spine.
• "Keep the load close to your body" — a shorter lever arm means dramatically less compressive load.
• "Turn your whole body, don't twist" — never rotate under load; move the feet instead.
• "Stand tall between reps" to avoid accumulating sustained flexion.
And the coaching decisions around the cues: reduce the load until they can hold neutral, elevate the object so they aren't reaching end-range flexion, and avoid heavy loaded flexion first thing in the morning.

The overriding principle for a client at risk: it's the total number of flexion cycles under load that matters, so eliminating the repeated stimulus matters more than any single perfect rep.`,
  [
    k('Nucleus pulposus — the gel-like, water-rich inner core', 'nucleus|pulposus', 'gel|jelly|fluid|water|inner|center|centre'),
    k('Annulus fibrosus — concentric collagen layers around the outside', 'annulus|annular', 'ring|layer|concentric|collagen|outer|fiber|fibre'),
    k('Herniation is caused by repeated lumbar flexion under load', 'flexion|flexed|rounding|bending|round', 'repeat|repetitive|load|compress|cycle|over time'),
    k('Flexion combined with rotation and compression is the worst combination', 'rotation|twist|rotat', 'flexion|bend|combine|together|with'),
    k('Cue neutral spine and hip hinge rather than lumbar flexion', 'neutral|stack|hinge|hips back|chest|spine|proud'),
    k('Cue bracing / bearing down to build intra-abdominal pressure', 'brace|bear down|intra abdominal|pressure|breath|tighten'),
    k('Cue keeping the load close to the body and not twisting under load', 'close|near|body|don\'t twist|no rotation|turn your feet|lever'),
    kb('Herniation is usually a fatigue failure accumulated over many reps', 'fatigue|accumulate|over time|many|gradual|not one|cumulative'),
  ],
  { verify: TX });

q(10, 'u10-4',
  'Why is the quadruped rock back test used? Does it determine the narrowest or widest stance width that your client can use?',
  `The quadruped rock back test is used to find how much hip flexion the client can achieve before the lumbar spine has to compensate — and, from that, what foot and knee position lets them squat to the depth they need while keeping a neutral spine.

The client is on hands and knees and slowly rocks the hips back toward the heels while you watch the lumbar spine. You're looking for the exact moment the low back begins to flex and the pelvis begins to posteriorly tilt — the butt wink. That point is the end of usable hip flexion in that position. You then vary the knee/thigh width and repeat, because widening usually delays bony contact and buys more hip flexion before the spine gives.

Why it's valuable: it isolates the hip from the ankle and from balance, load and the client's squat habits, so you're testing hip structure and available range directly rather than watching the sum of every possible limitation. It also respects that acetabular depth and femoral version differ between people, so it individualises the squat rather than imposing a template. And it identifies the source of a butt wink — if it appears here, unloaded, in quadruped, it isn't an ankle problem and it isn't a motor control problem.

Narrowest or widest: the narrowest. The procedure makes this explicit — you start with the knees at pelvis width, rock back until the lumbar spine begins to flex, then reverse just until they come out of flexion and measure the knee flexion angle achieved while lordosis is maintained. If that angle is less than the client needs for their life or sport, you widen the knees a few inches and repeat, continuing a few inches at a time until they reach the required angle. The knees should never be wider than necessary to satisfy that.

Once you have the width, measure the inside distance between the knees — that is how far apart your client's heels should be, inner heel to inner heel, during the goblet squat movement analysis.

The test is credited to Prof. Stuart McGill and Dr Shirley Sahrmann, and it's done before the movement analysis so that you're not mistaking a genetic structural limitation for a correctable compensation.`,
  [
    k('It finds how much hip flexion is available before the lumbar spine compensates', 'hip flexion|available|before|lumbar|low back|compensat|butt wink|posterior tilt|flex'),
    k('The client rocks back in quadruped while you watch the lumbar spine', 'quadruped|hands and knees|rock back|all fours|hips.*heels|watch'),
    k('Varying knee/stance width changes how much hip flexion is available', 'width|wider|narrow|stance|knee position|vary|change'),
    k('It determines the narrowest stance width the client can use', 'narrow|narrowest|minimum|smallest|no wider than'),
    kb('Measure the inside distance between the knees to set heel width', 'inside|between the knees|measure|heel|distance'),
  ]);

q(10, 'u10-5',
  'What are some possible musculoskeletal problems a client might have if he or she is unable to achieve full knee extension during a squat or deadlift?',
  `An inability to reach full terminal knee extension at the top is not a minor cosmetic issue — it means the client never reaches the locked, close-packed position where the skeleton supports the load, so the quadriceps stay under continuous tension and the joint is loaded in a mechanically poor position.

Possible causes:

Muscular / soft tissue
• Stiff or overactive hamstrings holding the knee in slight flexion.
• A hamstring-dominant strategy, where the client never learned to finish with the quads and glutes.
• Stiff gastrocnemius — it crosses the knee, so a short gastroc resists terminal extension, especially with the ankle dorsiflexed.
• Hip flexor stiffness preventing full hip extension, so the client can't stand fully tall and the knee stays soft to compensate.
• Posterior capsule tightness restricting the last few degrees.

Neuromuscular
• Weak or inhibited quadriceps, particularly the vastus medialis — terminal extension is the hardest part of the range for the quads and the first thing lost.
• Arthrogenic muscle inhibition: any joint effusion or swelling reflexively shuts down the quadriceps, which is why a swollen knee loses terminal extension almost immediately.
• Loss of the screw-home mechanism — terminal extension requires tibial external rotation, and if popliteus or the rotational mechanics are disturbed the knee won't lock.
• Weak glutes, so the client never achieves full hip extension and the whole top position is short.

Joint / structural
• Knee osteoarthritis with joint-line changes and osteophytes creating a bony block.
• Meniscal tear — a displaced bucket-handle tear can mechanically block extension.
• Joint effusion.
• A residual extension deficit after ACL reconstruction or other knee surgery, which is common and often never fully resolved.
• Post-traumatic or post-immobilisation capsular stiffness, or scar tissue.

Other
• Pain and voluntary guarding — the client avoids the last few degrees because it hurts.
• Simple habit: they've never been cued to finish, so the pattern never included it.

How to work out which: check passive knee extension with the client supine, comparing sides and looking for a hard bony end-feel versus a soft tissue one. Check for swelling. Check hip extension separately. If passive range is full but they don't achieve it actively, it's strength or motor control. If passive range is blocked — and especially if the end-feel is hard or there's a history of trauma or locking — that's a referral, not a corrective.`,
  [
    k('Stiff or overactive hamstrings', 'hamstring'),
    k('Weak or inhibited quadriceps', 'quad|quadricep|vastus'),
    k('Hip flexor stiffness limiting full hip extension', 'hip flexor|psoas|iliopsoas|rectus femoris|hip extension'),
    k('Joint pathology — osteoarthritis, meniscal tear, effusion', 'arthritis|osteoarthritis|meniscus|meniscal|effusion|swelling|joint|cartilage'),
    k('Previous knee surgery or injury leaving an extension deficit', 'surgery|acl|previous|injury|reconstruction|post op|history'),
    k('Capsule or scar tissue restriction', 'capsule|capsular|scar|adhesion|stiff'),
    kb('Swelling reflexively inhibits the quadriceps (arthrogenic inhibition)', 'inhibit|arthrogenic|swelling|effusion|shut down|reflex'),
    kb('Gastrocnemius stiffness — it crosses the knee', 'gastroc|calf'),
  ],
  { verify: TX });

q(10, 'u10-6',
  'Explain the difference between a hip strategy and a knee strategy used when a squat is performed. What are some common problems associated with a knee strategy?',
  `Hip strategy. The client initiates by pushing the hips back — hip flexion leads. The shins stay relatively vertical, the knees travel forward comparatively little, the trunk inclines further forward to keep the centre of mass over the base, and the load is distributed toward the posterior chain: glutes, hamstrings and spinal erectors. It's the strategy that dominates a low-bar squat or a hinge-biased squat.

Knee strategy. The client initiates by pushing the knees forward — knee flexion leads. The shins incline forward substantially, the trunk stays more upright, and the load shifts anteriorly onto the quadriceps and the patellofemoral joint. It's the strategy of a high-bar or front squat.

Neither is inherently wrong — the appropriate strategy depends on the client's structure, their goal and the lift being performed. What matters is whether the client can choose, or whether they only have one.

Common problems associated with a knee strategy:
• Substantially increased patellofemoral joint compressive force. The further the knee travels forward and the deeper the flexion, the greater the compression between patella and femur — a direct route to anterior knee pain and patellofemoral pain syndrome.
• Increased load on the patellar and quadriceps tendons, and therefore tendinopathy risk.
• Greater anterior shear at the knee.
• Under-use of the glutes and posterior chain. If the client always squats knee-dominant, the glutes are never loaded in the pattern, so they stay weak and inhibited — which then reinforces the knee strategy, because the client has no hip strength to squat with.
• It commonly travels with knee valgus, since the client is loading the knee in a position where frontal-plane control is already stressed.
• It's frequently a consequence of something else rather than a choice: limited ankle dorsiflexion pushes some clients into it, and an inability to hip hinge — poor motor control of the hip — leaves the knee as the only available strategy.
• Under heavy load, quadriceps-dominant squatting fatigues sooner because it's using a smaller share of the available musculature.

The corrective question is always why. If the client can hip hinge when cued and simply defaults to knees, it's motor control. If they can't hinge at all in a rock back test, it's hip mobility or a pattern that needs teaching. If dorsiflexion is limited, address the ankle first — cueing a hip strategy into a client who lacks the ankle range just moves the compensation somewhere else.`,
  [
    k('Hip strategy: the hips go back first, hip flexion leads, shins stay vertical', 'hip strategy|hips back|hip flexion|hinge', 'shin|vertical|back first|posterior'),
    k('Hip strategy loads the posterior chain — glutes and hamstrings', 'glute|hamstring|posterior chain|back'),
    k('Knee strategy: the knees travel forward first, trunk stays upright', 'knee strategy|knees forward|knee flexion', 'forward|upright|trunk|vertical torso'),
    k('Knee strategy loads the quadriceps and patellofemoral joint', 'quad|patellofemoral|patella|anterior|front of the knee'),
    k('Problem: increased patellofemoral compression and anterior knee pain', 'patellofemoral|compress|knee pain|anterior knee|patella|pain'),
    k('Problem: the glutes and posterior chain are under-used and stay inhibited', 'glute|posterior chain|underus|under used|inhibit|weak|not used'),
    kb('Often caused by limited dorsiflexion or an inability to hip hinge', 'dorsiflexion|ankle|hinge|motor control|can\'t hinge'),
    kb('Often accompanied by knee valgus', 'valgus'),
  ],
  { verify: TX });

q(10, 'u10-7',
  'What are the three compensations you\'ll commonly observe from the sagittal plane view when your client performs a squat?',
  `Viewing from the side, the three you'll see most often:

1. Excessive forward trunk lean. The torso pitches forward more than the shin angle would predict, so the squat starts to look like a good morning. Causes: limited ankle dorsiflexion (the shin can't travel forward, so the hips must go back further and the trunk must follow), weak quadriceps, weak spinal erectors, or a purely hip-dominant strategy.

2. Lumbar flexion at the bottom — the butt wink. The pelvis posteriorly tilts and the lumbar spine rounds as the client passes a certain depth, which is the point at which they've run out of hip flexion and the spine starts supplying the rest. Causes: hip structure and acetabular depth (bony end range), limited hip flexion range, stiff hamstrings, or poor lumbopelvic motor control. This is the one that matters most for the disc.

3. Heels rising off the floor. The client shifts onto the toes as they descend. Almost always limited ankle dorsiflexion, sometimes accompanied by a knee-dominant strategy, and often masked by the client turning the feet out.

Two more you'll see regularly from the same view: excessive lumbar extension and rib flare — the anterior pelvic tilt, ribs-up pattern held throughout, which is the opposite fault to the butt wink and just as problematic; and the hips shooting up first out of the bottom, turning the ascent into a good morning, which is typically a strength or sequencing issue rather than a mobility one.

Note that the three main ones share a common cause more often than not: assess ankle dorsiflexion first, because limited dorsiflexion can produce forward lean, heel rise and a knee-dominant pattern all at once, and fixing it can resolve several findings with one intervention.`,
  [
    k('Excessive forward trunk lean', 'forward lean|trunk lean|torso|leaning|good morning|pitch'),
    k('Lumbar flexion at the bottom — butt wink / posterior pelvic tilt', 'butt wink|lumbar flexion|rounding|posterior tilt|low back round|tuck'),
    k('Heels rising off the floor', 'heel|toes|rise|lift|off the floor|weight shift forward'),
    kb('Excessive lumbar extension and rib flare', 'extension|arch|rib flare|anterior tilt|hyperextend'),
    kb('Hips shooting up first out of the bottom', 'hips shoot|hips rise first|good morning|hips up'),
    kb('Limited ankle dorsiflexion is a common root cause of several of these', 'dorsiflexion|ankle|root|cause|common'),
  ],
  { verify: TX });

q(10, 'u10-8',
  'Explain the problems at the hips and knees that can be caused by overly pronated feet.',
  `Excessive pronation starts a bottom-up chain reaction, because the foot is the base of the kinetic chain and everything above it has to accommodate whatever the foot does.

The mechanism: pronation is eversion plus dorsiflexion plus abduction. Excessive or poorly controlled pronation collapses the medial arch and everts the calcaneus, which obligates the tibia to internally rotate. Tibial internal rotation drives femoral internal rotation and adduction, and femoral internal rotation plus adduction is knee valgus.

At the knee:
• Knee valgus, with increased tensile strain on the ACL and MCL and compression of the lateral compartment and medial meniscus.
• An increased Q-angle, so the patella is pulled laterally and tracks poorly in the trochlear groove — patellofemoral pain syndrome, and over time cartilage wear on the lateral facet.
• Increased tension through the iliotibial band, contributing to lateral knee pain and ITB syndrome.
• Rotational stress at the knee generally: the knee is a hinge being asked to absorb transverse-plane motion it isn't built for, because the foot below and the femur above are both rotating.

At the hip:
• Femoral internal rotation and adduction place the gluteus medius, minimus and the deep external rotators in a lengthened, mechanically disadvantaged position — locked long. They become weak and inhibited, which means less frontal-plane control, which allows more femoral adduction. The loop reinforces itself.
• The TFL and ITB become overactive, taking over hip abduction from the inhibited glutes — synergistic dominance — which is a large part of why the TFL is so commonly stiff and full of trigger points.
• Reduced hip external rotation range and altered hip joint loading, with a higher risk of anterior hip impingement and labral irritation, since a hip held in internal rotation and adduction sits closer to its impingement position.
• Possible anterior pelvic tilt and a functional leg-length difference, which then transmits upward into asymmetric loading of the lumbar spine.

The clinical point: pronation is normal and necessary — it's how the foot unlocks to absorb shock in early stance. The problem is excessive or poorly timed pronation, or a foot that never re-supinates to become a rigid lever for push-off. And because the chain runs both ways, a client with weak glutes will look like they have a pronation problem, so you have to test both ends rather than assuming the foot is the cause.`,
  [
    k('Pronation drives tibial internal rotation', 'tibia|tibial', 'internal rotation|rotate in|inward'),
    k('Which drives femoral internal rotation and adduction', 'femur|femoral|thigh', 'internal rotation|adduction|rotate in'),
    k('Producing knee valgus', 'valgus|knee.*in|knock knee|caving'),
    k('Increased stress on ACL, MCL, meniscus and the patellofemoral joint', 'acl|mcl|meniscus|patell|ligament|q angle|knee pain|tracking'),
    k('Glute medius and hip external rotators become lengthened, weak and inhibited', 'glute|gluteus medius|external rotator', 'weak|inhibit|lengthen|locked long|disadvantage'),
    k('TFL and ITB become overactive / dominant', 'tfl|tensor fascia|it band|itb|iliotibial', 'overactive|tight|dominant|stiff|take over'),
    kb('The arch collapses and the calcaneus everts', 'arch|collapse|calcaneus|heel|evert|flat'),
    kb('Pronation is normal — only excessive or poorly timed pronation is the problem', 'normal|necessary|shock|excessive|too much|timing'),
  ],
  { verify: TX });

q(10, 'u10-9',
  'What is the normal range of dorsiflexion a person should be able to achieve? What compensations would you see during a squat if the client lacked dorsiflexion?',
  `Normal range: 20°. Concretely, that means the shin can travel 20° forward over the foot during a squat or lunge while the heel stays in contact with the ground.

Some clients need more than 20° — Olympic lifters in particular, because of the depth and torso position their lifts demand. So 20° is the normal standard, not automatically the target; match it to the task, as you would knee flexion.

A restriction can come from stiffness in the gastrocnemius, the soleus, or both. The soleus is often the bigger culprit, which matters because it crosses only the ankle — so it has to be assessed and mobilised with the knee bent.

Compensations you'll see in a squat when dorsiflexion is limited:
• The heels lift off the floor as the client descends, shifting weight onto the toes. The most direct compensation — the shin can't travel forward over a fixed foot, so the foot leaves the floor instead.
• Excessive forward trunk lean. If the shin can't come forward, the hips must travel further back, and the trunk must incline further forward to keep the centre of mass over the base of support.
• The feet turn out. Externally rotating the foot lets the client dorsiflex around the medial arch instead of straight over the second toe — it's borrowing range from the midfoot.
• The arch collapses into pronation. Same trick from a different direction: pronation includes a dorsiflexion component, so the foot rolls in to find range the talocrural joint won't give.
• Knee valgus, following directly from that pronation via tibial and femoral internal rotation.
• Reduced squat depth, or the client simply stops early.
• A weight shift toward the less-restricted side if the limitation is unilateral — visible from the frontal plane as the hips drifting to one side.
• Sometimes a knee-dominant strategy that abruptly stops, or an early butt wink as the client runs out of forward travel and dumps the pelvis instead.

The reason this question matters: limited dorsiflexion can produce four or five separate findings on your movement analysis simultaneously. If you don't test the ankle you'll write down five compensations and start chasing them individually, when one restriction is generating all of them. Test dorsiflexion early, and if it's limited, address it and re-test the squat before concluding anything else.`,
  [
    k('20° of dorsiflexion', '20|twenty'),
    k('The shin travels forward that far while the heel stays down', 'shin|forward|heel|down|contact|ground'),
    kb('Some clients need more — e.g. Olympic lifters', 'more|olympic|sport|depend|task'),
    kb('Restriction comes from the gastrocnemius and/or soleus', 'gastroc|soleus|calf'),
    k('Heels rise off the floor', 'heel|toes|lift|rise|off the floor'),
    k('Excessive forward trunk lean', 'forward lean|trunk|torso|lean forward'),
    k('Feet turn out / externally rotate', 'turn out|toes out|external rotation|duck|flare'),
    k('Arch collapses into pronation', 'pronation|arch|collapse|flat|roll in'),
    k('Knee valgus', 'valgus|knee.*in|caving|knock'),
    kb('Reduced squat depth or a weight shift to the less restricted side', 'depth|shallow|shift|one side|asymmetr'),
  ]);

q(10, 'u10-10',
  'How will you determine whether a client\'s movement problem is due to poor strength or poor motor control?',
  `Remove the load and slow the movement down. That single manipulation separates them most of the time.

If the pattern becomes correct at body weight and a slow tempo, the client had the range and the coordination available — what they lacked was the force to hold the pattern together against the load. That's strength.

If the pattern is still wrong unloaded and slow, it was never about force. Then cue it: add a verbal external cue, a tactile touch, a mini-band, a mirror or a dowel. If it corrects immediately — within a rep or two — that's motor control. Nothing got stronger in three seconds; the client simply wasn't organising what they already had.

Corroborating evidence:

Test the muscle in isolation. Manual muscle testing or an isolated exercise. Strong in isolation but absent from the pattern points to motor control — the capacity exists but isn't being recruited in that context. Genuinely weak in isolation points to strength.

Look at when in the set it fails. Wrong from the very first rep, while fresh, suggests motor control. Clean for the first few reps and progressively deteriorating as fatigue accumulates suggests strength or muscular endurance.

Look at the load-response. Correct at 40% and broken at 80% is strength. Broken at both is control.

And the decisive test: apply the corresponding corrective and re-test. Do an activation or stability drill and re-test the movement — if it improves immediately, it was motor control, because nothing got stronger in five minutes. If only weeks of progressive loading change it, it was strength. Immediate change equals a neural change; slow change equals a tissue or capacity change.

One caution worth carrying: these overlap constantly. A muscle can be inhibited — neurologically switched down rather than genuinely weak — which tests weak but responds like a motor control problem, improving dramatically after an activation drill. That's why the re-test matters more than the initial judgement. And if you're wrong, the re-test tells you within one session rather than six weeks.`,
  [
    k('Remove the load and slow the movement down', 'unload|remove load|light|body weight|reduce|slow|tempo'),
    k('If it corrects at light load but fails under load, it is strength', 'strength', 'load|heavier|fails|degrade|corrects|light'),
    k('If a cue or external feedback corrects it immediately, it is motor control', 'motor control|control', 'cue|immediately|band|touch|mirror|right away|instantly'),
    k('Test the muscle in isolation to compare', 'isolat|manual muscle test|mmt|test the muscle|isolation'),
    k('Note when in the set it breaks down — first rep vs with fatigue', 'first rep|fatigue|as the set|later reps|when it fails|deteriorat'),
    k('Apply the corrective and re-test — immediate change means a neural change', 'retest|re test|reassess|immediate|confirm|neural|activation'),
    kb('Inhibition can look like weakness but responds like a control problem', 'inhibit|inhibition|switched off|not weak|neural|activation'),
  ],
  { verify: TX });

q(10, 'u10-11',
  'Which three areas typically lack motor control during a squat?',
  `1. The knees — frontal-plane control. Knee valgus is the classic finding: the knee drifts medially instead of tracking over the second toe, usually worst on the ascent or as fatigue accumulates. Underneath it is poor control of femoral rotation and adduction by the gluteus medius, minimus and the deep external rotators.

2. The lumbopelvic region / trunk. Loss of neutral spine — either the butt wink at the bottom (posterior pelvic tilt and lumbar flexion) or the opposite fault of excessive lumbar extension and rib flare held throughout. Underneath it is poor bracing and an inability to maintain intra-abdominal pressure and pelvic position under load.

3. The feet and ankles. Loss of the tripod: the arch collapses into pronation, the weight shifts toward the toes or onto the outside edge, the big toe lifts, or the feet turn out. Underneath it is poor intrinsic foot control and poor control of pronation timing — and it matters disproportionately because the foot is the base of the whole chain, so a foot that collapses drives valgus above it.

The connecting theme: all three are failures of the mobility/stability interplay rather than range-of-motion problems. The client generally has the range — they can't organise it. That's why all three respond so quickly to external cues, mini-bands and tactile feedback, and why an immediate improvement after a cue is your confirmation that you diagnosed it correctly.

Also worth noting that they're linked. A collapsing foot produces knee valgus; a lumbopelvic control failure removes the proximal stability the hip needs, which produces knee valgus too. So you frequently address one and see the other two improve — which is precisely why you re-test after every intervention rather than assuming you have three separate problems.`,
  [
    k('The knees — knee valgus / frontal plane control', 'knee', 'valgus|frontal|caving|medial|track'),
    k('The lumbopelvic region / trunk — loss of neutral spine', 'lumbopelvic|trunk|core|lumbar|pelvis|spine|low back'),
    k('The feet and ankles — arch collapse and loss of the tripod', 'foot|feet|ankle|arch|pronation|tripod|toes'),
    kb('All three are control failures, not range-of-motion problems', 'control|not range|organiz|organis|respond to cue|immediate'),
  ],
  { verify: TX });

q(10, 'u10-12',
  'What cues will you use for a client who has right knee valgus?',
  `All external, and preferably ones that give the client something to feel rather than something to think about.

Tactile and object-based, best first:
• Mini-band above the knees: "push out against the band the whole way down and the whole way up." The strongest option — it's a constant external target, it cues on every rep without you speaking, and it simultaneously facilitates the glute medius and external rotators.
• Hand or foam roller placed just outside the right knee: "keep your knee lightly touching my hand the entire rep."
• A dowel or line on the floor running under the second toe: "keep your kneecap pointing along the line."

Verbal external cues:
• "Screw your right foot into the floor" — or "twist your feet outward without moving them," which creates external rotation torque up the chain from the ground.
• "Spread the floor apart with your feet."
• "Make a tripod with your foot — big toe, little toe, heel — and keep all three pressed down." This targets the foot, which is often where the valgus originates.
• "Point your kneecap at your second toe."
• "Push the outside edge of your right foot down."

What I'd avoid: "squeeze your glute," "don't let your knee cave in," "engage your hip." The first is internal, the second names the error (which tends to draw attention to it), and the third is vague. State what to do, externally, once.

And the surrounding decisions matter as much as the words. Reduce the load until the knee tracks correctly — a cue can't fix a load problem. Reduce the range to the depth they can control and rebuild from there. Check ankle dorsiflexion on the right, because if the ankle is restricted the valgus is a downstream symptom and no amount of cueing will resolve it. Then re-test: if a cue eliminates the valgus immediately, you've confirmed it's motor control and you know what to train.`,
  [
    k('Mini-band above the knees — "push out against the band"', 'band|mini band|resistance band', 'push out|press out|against'),
    k('Use a hand, roller or line as an external target for the knee', 'hand|roller|touch|target|line|dowel|marker|keep.*touching'),
    k('"Screw the foot into the floor" / "spread the floor"', 'screw|spread the floor|twist|grip the floor|turn.*foot'),
    k('"Point the kneecap over the second toe"', 'kneecap|knee.*toe|second toe|track|point'),
    k('Cue the foot tripod — big toe, little toe, heel', 'tripod|big toe|three points|arch|foot'),
    k('Use external cues rather than internal ones like "squeeze your glute"', 'external', 'not internal|avoid|rather than|instead of|squeeze your glute'),
    kb('Also reduce load or range, and check ankle dorsiflexion', 'reduce|load|range|depth|dorsiflexion|ankle|regress'),
  ],
  { verify: TX });

q(10, 'u10-13',
  'How will you cue a client with poor lumbopelvic control?',
  `Start by teaching the position before cueing it inside a loaded movement. A client who can't find neutral standing still won't find it under a barbell.

Teach bearing down first: "take a breath down into your belly and your sides — feel it expand all the way around — then brace as though someone's about to poke you in the stomach." Have them feel it with their own hands on the lower ribs. That's step one and two of the alignment sequence, and it's the foundation for everything below.

Then external cues for holding position:
• Dowel along the spine, touching head, upper back and sacrum: "keep all three points on the stick the whole way down." Immediate, unambiguous, self-correcting feedback.
• "Keep your ribs stacked over your pelvis" or simply "ribs down."
• "Point your belt buckle at the wall in front of you" — for a client falling into anterior pelvic tilt.
• "Imagine a glass of water balanced on your belt — don't spill it."
• Band around the ribcage: "don't let the band pull your ribs up."
• Hand on their lower back: "don't let your back push into my hand."
• "Make your torso one solid block from your ribs to your hips."

And regress the demand until the position holds. This is the part people skip. Build the pattern where it can succeed — supine 90/90 breathing, dead bugs, the hard-style plank, the trunk stability roll — then reintroduce load. Reduce the range to the depth they can hold neutral through, use the quadruped rock back test to find where their spine actually starts to move, and stop the set the moment position is lost rather than coaching through it.

One cue at a time. A client given three instructions executes none, and lumbopelvic control is exactly the situation where trainers stack cues.`,
  [
    k('Teach breathing and bearing down / bracing first', 'breath|bear down|brace|intra abdominal|pressure|diaphragm|belly'),
    k('Use a dowel along the spine for tactile feedback', 'dowel|stick|broomstick|three point|contact|pvc'),
    k('"Ribs down" / "stack the ribs over the pelvis"', 'ribs down|rib|stack|over the pelvis|ribcage'),
    k('"Point your belt buckle forward" or a similar pelvic-position cue', 'belt buckle|belt|pelvis|tilt|tuck|point'),
    k('Use external, tactile cues rather than internal ones', 'external|tactile|touch|hand|band|feel|object'),
    k('Regress to dead bugs, planks and the trunk stability roll to build the pattern', 'dead bug|plank|regress|trunk stability|roll|easier|supine|build'),
    kb('Reduce range or load until the position can be held, and stop when it is lost', 'reduce|range|depth|load|stop the set|lose position'),
  ],
  { verify: TX });

q(10, 'u10-14',
  'What are some external cues you could use to improve a client\'s hip extension during a squat or deadlift?',
  `The fault is failing to finish — the client stands up but never reaches full hip extension at the top, so the glutes never complete the movement and the lift is short.

External cues, best first:
• Band or your hand a few inches in front of the hips: "drive your hips forward until you touch it." Concrete, external, verifiable on every rep — and the client feels the contact rather than having to interpret an instruction.
• Resistance band around the hips pulling backward (a hip-thrust style set-up applied to the standing position): "drive forward against the band until it stops you." The band supplies the target and the feedback simultaneously.
• "Stand tall and push the floor away from you."
• "Point your belt buckle at the wall in front of you."
• "Finish like someone's pulling you up by a string on the top of your head."
• "Drive your heels through the floor."
• "Stand up as tall as you can, then a little taller."
• For a deadlift specifically: "pull the bar into your thighs and stand tall" — attention on the bar's relationship to the body rather than on any muscle.

What I'd avoid: "squeeze your glutes at the top," which is the near-universal cue and is internal. Same intent, worse delivery, and it tends to produce a client who clenches without actually extending the hip.

A caveat worth applying before cueing at all: check whether they can achieve full hip extension passively. Run a modified Thomas test. If the hip flexors are genuinely restricting extension, no cue will produce range that isn't there — you mobilise the hip flexors first and then follow immediately with a hip thrust to establish control of the new range, and only then return to cueing the lift.`,
  [
    k('Band or hand in front of the hips as a target to drive into', 'band|hand|touch|target|in front|drive.*forward|reach'),
    k('"Stand tall and push the floor away"', 'stand tall|push the floor|floor away|tall|drive.*floor'),
    k('"Point your belt buckle at the wall in front of you"', 'belt buckle|belt|wall|point'),
    k('"Drive your heels through the floor"', 'heel|drive|through the floor|press'),
    k('External focus — on an object or effect, not on squeezing the glutes', 'external|object|effect|not.*glute|avoid.*internal|instead of'),
    kb('First confirm full hip extension is available (modified Thomas test)', 'thomas|passive|available|hip flexor|check|assess|range'),
  ],
  { verify: TX });

})();
