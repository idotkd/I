registerDeck({
  id: 'ther-ex',
  name: 'Therapeutic Exercise, Healing & Modalities',
  short: 'Ther Ex',
  cards: [

    { id: 'healing-phases', cue: 'Tissue healing',
      q: 'Describe the three phases of tissue healing with their timeframes.',
      a: 'Inflammatory phase, from injury to about day 6 — vasodilation, exudate, phagocytosis, and the cardinal signs of heat, redness, swelling, pain and loss of function; treatment is protection and relative rest with pain-free movement. Proliferative or fibroblastic phase, from about day 3 to 3 weeks — fibroblasts lay down disorganised type three collagen and new capillaries form; treatment introduces controlled loading and range. Remodelling or maturation phase, from about 3 weeks to a year or more — collagen converts to type one and aligns along lines of stress; treatment progressively loads and returns the patient to function.',
      key: ['inflammatory|0 to 6 days', 'vasodilation|exudate|phagocytosis', 'proliferative|fibroblastic|3 days to 3 weeks', 'fibroblast|type 3 collagen|disorganised', 'remodelling|maturation|3 weeks to a year', 'type 1 collagen|aligns along lines of stress', 'progressive loading'],
      teach: 'Explain the phases of tissue healing and how your treatment would change at each stage.' },

    { id: 'peace-love', cue: 'Acute injury',
      q: 'What do PEACE and LOVE stand for in acute soft tissue injury management?',
      a: 'PEACE for the first days — Protection, Elevation, Avoid anti-inflammatories, Compression, Education. Then LOVE — Load, Optimism, Vascularisation, and Exercise. It replaces RICE, reflecting that early optimal loading beats prolonged rest and that routinely suppressing inflammation may impair healing.',
      key: ['protection', 'elevation', 'avoid anti inflammatories|avoid NSAIDs|avoid ice', 'compression', 'education', 'load|optimal loading', 'optimism', 'vascularisation', 'exercise', 'replaces RICE'] },

    { id: 'said', cue: 'Principles',
      q: 'Explain the SAID principle and the other core training principles.',
      a: 'SAID is Specific Adaptation to Imposed Demands — the body adapts specifically to the demand placed on it, so training must resemble the target task in muscle group, speed, range, and energy system. Alongside it: overload, that adaptation needs a demand above habitual levels; progression, that the demand must keep rising; reversibility, that gains are lost when training stops; individuality; and specificity of the training effect.',
      key: ['specific adaptation to imposed demands', 'specificity', 'overload|above habitual', 'progression', 'reversibility|detraining', 'individuality'] },

    { id: 'contraction-types', cue: 'Principles',
      q: 'Define the types of muscle contraction and state which produces most force.',
      a: 'Isometric, tension without a change in length. Concentric, the muscle shortens while producing tension. Eccentric, the muscle lengthens under tension while controlling a load. Isokinetic, movement at a constant angular velocity requiring a dynamometer. Eccentric produces the greatest force for a given effort and the least oxygen cost, but also causes the most delayed onset muscle soreness.',
      key: ['isometric|no change in length', 'concentric|shortening', 'eccentric|lengthening|controlling', 'isokinetic|constant velocity', 'eccentric greatest force', 'delayed onset muscle soreness|DOMS'] },

    { id: 'rep-ranges', cue: 'Prescription',
      q: 'Give the loading parameters for strength, hypertrophy, power, and endurance.',
      a: 'Strength, roughly 85 percent or more of one repetition maximum for 1 to 6 reps and 2 to 6 sets with long rests of 2 to 5 minutes. Hypertrophy, 67 to 85 percent for 6 to 12 reps with 3 to 5 sets and shorter rests of 30 to 90 seconds. Power, low load at 30 to 60 percent moved fast for 3 to 6 reps. Endurance, under 67 percent for 12 or more reps with short rests under 30 seconds.',
      key: ['strength|85 percent|1 to 6 reps|long rest', 'hypertrophy|6 to 12 reps|67 to 85', 'power|fast|low load|30 to 60 percent', 'endurance|12 or more reps|short rest'] },

    { id: 'doms', cue: 'Prescription',
      q: 'What is DOMS, when does it peak, and how do you counsel a patient about it?',
      a: 'Delayed onset muscle soreness follows unaccustomed, particularly eccentric, exercise. It comes from microtrauma and the subsequent inflammatory response, not lactic acid. Onset is 12 to 24 hours, peak at 24 to 72 hours, and resolution within about 5 to 7 days. Reassure the patient it is normal and self-limiting, advise light active recovery, and progress load gradually — the repeated bout effect means it lessens markedly the next time.',
      key: ['unaccustomed|eccentric exercise', 'microtrauma|not lactic acid', '12 to 24 hours onset', '24 to 72 hours peak', '5 to 7 days|resolves', 'light activity|active recovery', 'repeated bout effect'] },

    { id: 'okc-ckc', cue: 'Prescription',
      q: 'Compare open and closed kinetic chain exercise, using the ACL as an example.',
      a: 'Open chain has the distal segment free, isolates a muscle group, and generates more shear — a seated knee extension between about 0 and 45 degrees loads the ACL most. Closed chain fixes the distal segment, produces co-contraction and joint compression, is more functional and generally safer for the ACL — a squat loads it least in the deeper part of the range. Modern protocols use both, with open chain introduced in a controlled range rather than avoided.',
      key: ['distal segment free|open chain', 'isolates|single muscle group', 'shear', 'closed chain|distal segment fixed', 'co contraction|compression', 'more functional', 'ACL|0 to 45 degrees|squat'] },

    { id: 'stretch-types', cue: 'Flexibility',
      q: 'Compare static, dynamic, ballistic, and PNF stretching, including timing around activity.',
      a: 'Static holds an end position, typically 30 seconds, and is best after activity or in a separate session, since long static stretching immediately before power activity can transiently reduce force output. Dynamic stretching moves through range in a controlled way and is the appropriate pre-activity choice as part of a warm-up. Ballistic uses bouncing at end range and carries a higher injury risk. PNF uses contraction and relaxation cycles, such as hold-relax, and generally produces the greatest acute range gains.',
      key: ['static|30 seconds|hold', 'reduces force|before power activity', 'dynamic|controlled movement|warm up', 'ballistic|bouncing|higher risk', 'PNF|hold relax|contract relax', 'greatest gains'] },

    { id: 'pnf-techniques', cue: 'PNF',
      q: 'Describe hold-relax, contract-relax, and rhythmic initiation.',
      a: 'Hold-relax takes the limb to the point of limitation, has the patient perform an isometric contraction of the tight muscle against resistance for several seconds, then relax while you move further into range — using autogenic inhibition. Contract-relax is the same but the resisted contraction is isotonic through rotation. Rhythmic initiation progresses passive, then active-assisted, then active, then resisted movement through the same pattern, and is used for patients who struggle to initiate movement, such as in Parkinson’s.',
      key: ['point of limitation|end of range', 'isometric contraction|resisted', 'relax|move further', 'autogenic inhibition', 'isotonic|rotation|contract relax', 'passive to active to resisted|rhythmic initiation', 'difficulty initiating|Parkinson'] },

    { id: 'mobs-grades', cue: 'Manual therapy',
      q: 'Describe Maitland’s mobilisation grades and their indications.',
      a: 'Grade one is a small amplitude oscillation at the beginning of range and grade two a large amplitude within range but not into resistance — both are primarily for pain. Grade three is a large amplitude into resistance and grade four a small amplitude at end range into resistance — both are for stiffness. Grade five is a high velocity low amplitude thrust at end range, a manipulation.',
      key: ['grade 1|small amplitude|beginning of range', 'grade 2|large amplitude|within range', 'pain', 'grade 3|large amplitude into resistance', 'grade 4|small amplitude at end range', 'stiffness', 'grade 5|high velocity low amplitude|thrust|manipulation'] },

    { id: 'convex-concave', cue: 'Manual therapy',
      q: 'State the convex-concave rule and apply it to the shoulder and the knee.',
      a: 'If a convex surface moves on a fixed concave one, the roll and the glide go in opposite directions. If a concave surface moves on a fixed convex one, roll and glide go in the same direction. At the shoulder the convex humeral head moves on the concave glenoid, so to gain abduction you glide inferiorly. At the knee in open chain, the concave tibia moves on the convex femur, so to gain extension you glide the tibia anteriorly.',
      key: ['convex on concave|opposite directions', 'concave on convex|same direction', 'humeral head|convex|glenoid', 'inferior glide|abduction', 'tibia concave|femur convex', 'anterior glide|extension'] },

    { id: 'cryo', cue: 'Modalities | Cold',
      q: 'What are the effects, dosage, and contraindications of cryotherapy?',
      a: 'Vasoconstriction reducing blood flow and oedema formation, reduced nerve conduction velocity and pain, reduced metabolic rate limiting secondary hypoxic injury, and reduced muscle spasm. Apply for about 10 to 20 minutes with a damp towel barrier. Contraindications include cold hypersensitivity or urticaria, cryoglobulinaemia, Raynaud’s phenomenon, peripheral vascular disease, impaired sensation or cognition, and application over a regenerating peripheral nerve or an open wound.',
      key: ['vasoconstriction', 'reduces oedema|swelling', 'nerve conduction|analgesia|pain', 'metabolic rate|secondary injury', '10 to 20 minutes', 'barrier|damp towel', 'Raynaud', 'peripheral vascular disease', 'impaired sensation|cognition', 'cold hypersensitivity|urticaria|cryoglobulinaemia'] },

    { id: 'thermo', cue: 'Modalities | Heat',
      q: 'What are the effects and contraindications of superficial heat?',
      a: 'Vasodilation with increased blood flow, increased tissue extensibility making it a useful precursor to stretching, reduced pain and muscle spasm, and increased metabolic rate. Typically 15 to 20 minutes. Contraindications include acute inflammation or recent injury, active bleeding or haemorrhage risk, malignancy in the area, impaired sensation or circulation, deep vein thrombosis, infection, and the inability to report discomfort.',
      key: ['vasodilation|increased blood flow', 'tissue extensibility|before stretching', 'pain|muscle spasm', '15 to 20 minutes', 'acute inflammation|recent injury', 'haemorrhage|bleeding', 'malignancy', 'impaired sensation|circulation', 'DVT|infection'] },

    { id: 'tens', cue: 'Modalities | TENS',
      q: 'Contrast conventional and acupuncture-like TENS.',
      a: 'Conventional or high-rate TENS uses high frequency around 80 to 120 hertz at low intensity with a short pulse width, giving a comfortable tingling. It works through the gate control mechanism via large A-beta fibres, with fast onset and short-lasting relief. Acupuncture-like or low-rate TENS uses low frequency around 2 to 5 hertz at higher intensity producing visible muscle twitching, works via endogenous opioid release, and has slower onset but longer-lasting relief.',
      key: ['conventional|high frequency|80 to 120 hertz', 'low intensity|tingling|paraesthesia', 'gate control|A beta', 'fast onset|short lasting', 'acupuncture like|low frequency|2 to 5 hertz', 'high intensity|muscle twitch', 'endogenous opioid|endorphin', 'slower onset|longer lasting'] },

    { id: 'tens-contra', cue: 'Modalities | TENS',
      q: 'What are the contraindications for TENS?',
      a: 'Over or near a demand-type cardiac pacemaker or implanted electronic device, over the anterior neck and carotid sinus, over the eyes, transcerebrally, over the abdomen or low back in pregnancy except in labour under supervision, over active malignancy, over broken or infected skin, in areas of significantly impaired sensation, and with patients who cannot understand or report their response.',
      key: ['pacemaker|implanted device', 'carotid sinus|anterior neck', 'eyes', 'pregnancy|abdomen', 'malignancy', 'broken skin|infection', 'impaired sensation', 'cannot report|cognition'] },

    { id: 'gate-control', cue: 'Pain science',
      q: 'Explain the gate control theory of pain.',
      a: 'Melzack and Wall proposed that in the substantia gelatinosa of the dorsal horn, input from large diameter A-beta fibres carrying touch, pressure, and vibration activates inhibitory interneurons that close the gate to nociceptive input from small A-delta and C fibres. Descending influences from the brain also modulate the gate. It explains why rubbing an injury, TENS, and manual therapy reduce pain.',
      key: ['dorsal horn|substantia gelatinosa', 'A beta|large diameter|touch|vibration', 'inhibitory interneuron|closes the gate', 'A delta|C fibres|nociception', 'descending|central modulation', 'rubbing|TENS|massage'] },

    { id: 'central-sens', cue: 'Pain science',
      q: 'What is central sensitisation and how would you recognise it?',
      a: 'An amplification of neural signalling within the central nervous system that produces pain hypersensitivity out of proportion to any tissue pathology. Recognise it by widespread and non-anatomical distribution, allodynia and hyperalgesia, disproportionate and unpredictable responses to movement or handling, sensitivity to light, sound, stress and temperature, poor sleep, and high scores on the Central Sensitisation Inventory.',
      key: ['amplification|increased responsiveness', 'central nervous system', 'disproportionate|out of proportion to pathology', 'allodynia', 'hyperalgesia', 'widespread|non anatomical', 'sensitivity to light|sound|stress', 'Central Sensitisation Inventory'],
      teach: 'Explain central sensitisation to a patient who has been told their scan is normal and is worried nobody believes them.' },

    { id: 'ultrasound', cue: 'Modalities | Ultrasound',
      q: 'What do the main ultrasound parameters control?',
      a: 'Frequency sets depth — 1 megahertz penetrates to about 3 to 5 centimetres for deeper tissue and 3 megahertz to about 1 to 2 centimetres for superficial. Duty cycle sets thermal versus non-thermal effect: continuous or 100 percent for heating, pulsed at 20 percent for non-thermal effects such as stimulating cell membrane permeability and fibroblast activity. Intensity in watts per square centimetre sets the dose, and the treatment area should not exceed about two to three times the effective radiating area of the head.',
      key: ['frequency|depth', '1 megahertz|deep|3 to 5 centimetres', '3 megahertz|superficial|1 to 2 centimetres', 'duty cycle|continuous|pulsed', 'thermal|non thermal', '20 percent|pulsed', 'intensity|watts per square centimetre', 'effective radiating area|treatment area'] },

    { id: 'traction', cue: 'Modalities | Traction',
      q: 'What are the proposed effects and contraindications of spinal traction?',
      a: 'Proposed effects are separation of the vertebral bodies and widening of the intervertebral foramen, reduced disc pressure, stretching of soft tissue and muscle relaxation, and mobilisation of the facet joints. Contraindications include spinal malignancy or infection, osteoporosis, spinal instability, recent fracture or surgery, cauda equina syndrome, vertebrobasilar insufficiency for cervical traction, uncontrolled hypertension, and pregnancy for lumbar traction.',
      key: ['separation|distraction of vertebrae', 'intervertebral foramen|widens', 'disc pressure', 'muscle relaxation|soft tissue stretch', 'malignancy|infection', 'osteoporosis|instability', 'fracture|recent surgery', 'cauda equina', 'vertebrobasilar insufficiency'] },

    { id: 'estim-params', cue: 'Modalities | E-stim',
      q: 'What parameters would you set for neuromuscular electrical stimulation to strengthen a muscle?',
      a: 'Frequency of about 35 to 80 hertz to achieve a fused tetanic contraction, a pulse width around 200 to 400 microseconds for larger muscles, intensity as high as the patient can tolerate since the strengthening effect is intensity-dependent, an on-off ratio of about 1 to 5 initially to limit fatigue, and a ramp to make onset comfortable. Combine it with a voluntary contraction and a functional task wherever possible.',
      key: ['35 to 80 hertz|tetanic', 'pulse width|200 to 400 microseconds', 'intensity as tolerated|high intensity', 'on off ratio|1 to 5|duty cycle', 'ramp', 'combine with voluntary contraction|functional'] },

    { id: 'balance-training', cue: 'Prescription | Balance',
      q: 'What makes a balance programme effective for falls prevention in older adults?',
      a: 'It must be highly challenging — reducing the base of support, minimising upper limb support, and moving the centre of mass — delivered at a dose of at least three hours a week over a sustained period, progressed as the person improves, and combined with progressive resistance training for the lower limbs. Walking programmes alone do not reduce falls, and unsupervised programmes lose most of the effect.',
      key: ['challenging|highly challenging', 'reduce the base of support', 'minimise upper limb support|without hand support', 'move the centre of mass', 'three hours a week|dose', 'progression', 'resistance training|strength training', 'walking programmes alone|walking alone is not enough'] },

    { id: 'aquatic', cue: 'Modalities | Hydrotherapy',
      q: 'What properties of water make aquatic therapy useful, and what are the immersion depths?',
      a: 'Buoyancy unloads joints, hydrostatic pressure reduces oedema and improves proprioceptive input, viscosity provides graded resistance proportional to speed, and warmth reduces pain and tone. Weight bearing is about 75 percent reduced at neck depth, 50 percent at chest or xiphoid depth, and 25 percent at waist or ASIS depth.',
      key: ['buoyancy|unloading', 'hydrostatic pressure|oedema', 'viscosity|resistance|speed', 'warmth|temperature|tone', 'neck|75 percent unloaded|25 percent weight', 'xiphoid|chest|50 percent', 'waist|ASIS|25 to 30 percent'] },

    { id: 'exercise-adherence', cue: 'Behaviour change',
      q: 'What actually improves adherence to a home exercise programme?',
      a: 'Fewer exercises rather than more — commonly two to four. Linking each one to a goal the patient cares about. Shared decision making and negotiating the programme rather than issuing it. Anchoring exercise to an existing daily habit. Written or video reminders they helped choose. Early follow-up and self-monitoring such as a diary. Addressing the patient’s beliefs about whether it will help and their confidence that they can do it — self-efficacy is one of the strongest predictors.',
      key: ['fewer exercises|two to four', 'link to goals|meaningful', 'shared decision|negotiate', 'habit|routine|existing activity', 'written|video|reminders', 'follow up|monitoring|diary', 'beliefs|self efficacy|confidence'] }

  ]
});
