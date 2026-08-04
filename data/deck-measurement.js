registerDeck({
  id: 'measurement',
  name: 'Measurement — ROM, MMT, End Feels, Evidence',
  short: 'Measurement',
  cards: [

    { id: 'mmt-grades', cue: 'MMT | Grading',
      q: 'Describe the Oxford manual muscle testing grades from 0 to 5.',
      a: 'Zero, no palpable contraction. One, a flicker or trace of contraction with no movement. Two, full range with gravity eliminated. Three, full range against gravity but no resistance. Four, full range against gravity with some resistance. Five, full range against gravity with maximal resistance — normal.',
      key: ['0|no contraction', '1|flicker|trace', '2|gravity eliminated', '3|against gravity|no resistance', '4|some resistance|moderate', '5|maximal resistance|normal'],
      teach: 'Explain the manual muscle testing grades and how you would position a patient to test grade 2 versus grade 3.' },

    { id: 'mmt-principles', cue: 'MMT | Technique',
      q: 'What principles keep a manual muscle test valid?',
      a: 'Stabilise proximally to prevent substitution, position the patient correctly relative to gravity, place the resistance at the distal end of the moving segment but proximal to the next joint, apply resistance gradually in the opposite direction to the muscle action, compare bilaterally, test through available range only, and avoid testing into pain or through an unhealed structure.',
      key: ['stabilise|stabilisation|prevent substitution', 'gravity position', 'distal|resistance placement', 'opposite to the action', 'gradual|slow build', 'compare sides|bilateral', 'available range', 'pain|contraindication'] },

    { id: 'endfeel-normal', cue: 'End feel | Normal',
      q: 'Name the three normal end feels with an example of each.',
      a: 'Hard or bony, an abrupt stop as in elbow extension where the olecranon meets its fossa. Soft or soft tissue approximation, where tissue meets tissue as in knee flexion. Firm or tissue stretch, a springy leathery resistance as in shoulder external rotation or ankle dorsiflexion.',
      key: ['hard|bony', 'elbow extension|olecranon', 'soft|tissue approximation', 'knee flexion', 'firm|tissue stretch|leathery', 'external rotation|dorsiflexion'] },

    { id: 'endfeel-abnormal', cue: 'End feel | Abnormal',
      q: 'Name the abnormal end feels and what each suggests.',
      a: 'Empty — the patient stops you before any resistance is felt, suggesting acute inflammation, fracture, or serious pathology. Muscle spasm — an abrupt guarded stop, often with pain. Springy block — a rebound short of end range, classically a displaced meniscus. Capsular — a firm stop earlier than expected in a capsular pattern. Boggy — soft and mushy, suggesting joint effusion or synovitis.',
      key: ['empty|no resistance|patient stops you', 'inflammation|serious pathology', 'spasm|guarding', 'springy block|rebound|meniscus', 'capsular', 'boggy|mushy|effusion'] },

    { id: 'capsular-patterns', cue: 'Capsular patterns',
      q: 'Give the capsular patterns for the shoulder, hip, knee, and ankle.',
      a: 'Shoulder — external rotation most limited, then abduction, then internal rotation. Hip — flexion, abduction, and internal rotation limited, with internal rotation usually the most restricted. Knee — flexion limited much more than extension. Talocrural ankle — plantarflexion more limited than dorsiflexion.',
      key: ['external rotation|abduction|internal rotation', 'shoulder', 'hip|internal rotation most', 'knee|flexion more than extension', 'ankle|plantarflexion more than dorsiflexion'],
      note: 'A capsular pattern points to whole-joint involvement — arthritis or capsulitis. A non-capsular pattern points to something local: internal derangement, a loose body, or extra-articular restriction.' },

    { id: 'rom-shoulder', cue: 'ROM norms | Shoulder',
      q: 'State the normal shoulder ranges of motion.',
      a: 'Flexion 0 to 180 degrees. Extension 0 to 60. Abduction 0 to 180. Internal rotation 0 to 70. External rotation 0 to 90.',
      key: ['flexion 180', 'extension 60', 'abduction 180', 'internal rotation 70', 'external rotation 90'] },

    { id: 'rom-elbow-wrist', cue: 'ROM norms | Elbow & wrist',
      q: 'State the normal elbow, forearm, and wrist ranges.',
      a: 'Elbow flexion 0 to 150 degrees with extension to 0. Forearm pronation 0 to 80 and supination 0 to 80. Wrist flexion 0 to 80, extension 0 to 70, radial deviation 0 to 20, ulnar deviation 0 to 30.',
      key: ['elbow flexion 150', 'pronation 80', 'supination 80', 'wrist flexion 80', 'wrist extension 70', 'radial deviation 20', 'ulnar deviation 30'] },

    { id: 'rom-hip-knee', cue: 'ROM norms | Hip & knee',
      q: 'State the normal hip and knee ranges of motion.',
      a: 'Hip flexion 0 to 120 degrees with the knee bent, extension 0 to 30, abduction 0 to 45, adduction 0 to 30, internal rotation 0 to 45 and external rotation 0 to 45. Knee flexion 0 to 135 with extension to 0.',
      key: ['hip flexion 120', 'extension 0 to 30|hip extension 30', 'abduction 45', 'adduction 30', 'internal rotation 45', 'external rotation 45', 'knee flexion 135'] },

    { id: 'rom-ankle-spine', cue: 'ROM norms | Ankle & spine',
      q: 'State the normal ankle and spinal ranges.',
      a: 'Ankle dorsiflexion 0 to 20 degrees, plantarflexion 0 to 50, inversion 0 to 35, eversion 0 to 15. Cervical spine flexion and extension about 45 each, side flexion 45, rotation 60. Lumbar flexion about 60, extension 25, side flexion 25, rotation 30.',
      key: ['dorsiflexion 20', 'plantarflexion 50', 'inversion 35', 'eversion 15', 'rotation 60|cervical rotation 60', 'lumbar flexion 60', 'lumbar extension 25'] },

    { id: 'goniometry', cue: 'Goniometry | Technique',
      q: 'What are the rules for accurate goniometry?',
      a: 'Align the fulcrum with the joint axis, the stationary arm with the proximal segment along a bony landmark, and the moving arm with the distal segment. Take the reading with the joint at the end of available range, use the same position, side, and examiner on retest, stabilise the proximal segment, and record active and passive separately. Reliability is highest within the same tester and drops between testers.',
      key: ['fulcrum|axis', 'stationary arm|proximal segment', 'moving arm|distal segment', 'bony landmarks', 'stabilise', 'same position|same tester|consistency', 'active and passive separately'] },

    { id: 'arom-prom', cue: 'Assessment | Reasoning',
      q: 'What does the relationship between active range, passive range, and resisted testing tell you?',
      a: 'If active is limited but passive is full, the problem is contractile or neurological rather than a joint restriction. If both are equally limited with the same end point, it points to a joint or capsular problem. Pain on resisted testing in a neutral position with full passive range points to the contractile unit — muscle or tendon. Cyriax’s selective tissue tension is essentially this logic.',
      key: ['active limited|passive full', 'contractile|muscle|tendon|neurological', 'both limited|equally restricted', 'joint|capsular|inert', 'resisted testing', 'selective tissue tension|Cyriax'] },

    { id: 'sens-spec', cue: 'Evidence | Diagnostics',
      q: 'Define sensitivity and specificity, and explain SnNout and SpPin.',
      a: 'Sensitivity is the proportion of people with the condition who test positive — it captures true positives. Specificity is the proportion without the condition who test negative. SnNout means a highly sensitive test with a negative result helps rule the condition out. SpPin means a highly specific test with a positive result helps rule it in.',
      key: ['sensitivity|true positive|has the condition', 'specificity|true negative|without the condition', 'SnNout|sensitive negative rules out', 'SpPin|specific positive rules in'],
      teach: 'Explain sensitivity, specificity, SnNout, and SpPin to someone who has never heard the terms.' },

    { id: 'likelihood', cue: 'Evidence | Diagnostics',
      q: 'What are likelihood ratios and how do you interpret them?',
      a: 'A likelihood ratio tells you how much a test result shifts the probability of the condition. Positive likelihood ratios above 10 produce a large and often conclusive increase in probability, 5 to 10 a moderate shift, and 2 to 5 a small one. Negative likelihood ratios below 0.1 produce a large decrease, 0.1 to 0.2 moderate, and 0.5 to 1 almost none.',
      key: ['shift in probability|post test probability', 'positive likelihood ratio|greater than 10|large', '5 to 10|moderate', 'negative likelihood ratio|less than 0.1', 'almost none|no change'] },

    { id: 'mdc-mcid', cue: 'Evidence | Change scores',
      q: 'Distinguish minimal detectable change from minimal clinically important difference.',
      a: 'Minimal detectable change is the smallest change that exceeds measurement error — it is a statistical property of the tool. Minimal clinically important difference is the smallest change the patient perceives as meaningful. A change can exceed the MDC and still not matter to the patient, so a useful improvement should ideally exceed both.',
      key: ['measurement error|beyond error', 'statistical|reliability', 'patient perceives|meaningful to the patient', 'clinically important', 'exceed both'] },

    { id: 'reliability', cue: 'Evidence | Reliability',
      q: 'Distinguish intra-rater from inter-rater reliability, and name the statistics used.',
      a: 'Intra-rater reliability is the consistency of the same examiner repeating a measure; inter-rater is the agreement between different examiners. Continuous data such as goniometry use the intraclass correlation coefficient, where above 0.75 is generally good and above 0.9 is excellent. Categorical data such as a positive or negative test use Cohen’s kappa, where above 0.6 is substantial agreement.',
      key: ['same examiner|intra rater', 'different examiners|inter rater', 'intraclass correlation|ICC', '0.75|0.9', 'kappa', 'categorical|continuous'] },

    { id: 'validity-types', cue: 'Evidence | Validity',
      q: 'Name the main types of validity.',
      a: 'Face validity, whether it looks like it measures the right thing. Content validity, whether it covers the whole construct. Criterion validity, comparison against a gold standard, split into concurrent and predictive. Construct validity, whether it behaves as theory predicts, including convergent and discriminant validity.',
      key: ['face', 'content', 'criterion|gold standard', 'concurrent|predictive', 'construct', 'convergent|discriminant'] },

    { id: 'icf', cue: 'Framework | ICF',
      q: 'Describe the ICF model and give a physiotherapy example across its levels.',
      a: 'The International Classification of Functioning has body structure and function, activity, and participation, all influenced by environmental and personal contextual factors. For a stroke patient — reduced grip strength and shoulder subluxation are body structure and function, inability to dress independently is activity limitation, and no longer attending their choir is participation restriction. Stairs at the front door are an environmental factor; motivation and prior fitness are personal factors.',
      key: ['body structure and function|impairment', 'activity|activity limitation', 'participation|participation restriction', 'environmental factors', 'personal factors'],
      teach: 'Explain the ICF framework using one of your own patients as the example.' },

    { id: 'pain-scales', cue: 'Outcome measures | Pain',
      q: 'Compare the common pain measurement tools.',
      a: 'The visual analogue scale is a 100 millimetre line marked between no pain and worst imaginable pain, giving fine-grained ratio-like data. The numeric rating scale asks for a number from 0 to 10 and is quicker and easier verbally. The McGill questionnaire captures sensory, affective, and evaluative qualities. For non-verbal or cognitively impaired patients use an observational tool such as PAINAD or Abbey. The minimal clinically important difference for the numeric rating scale is around 2 points.',
      key: ['visual analogue|100 millimetre line', 'numeric rating|0 to 10', 'McGill|qualities|sensory affective', 'observational|non verbal|PAINAD|Abbey', '2 points|MCID'] },

    { id: 'goal-setting', cue: 'Practice | Goals',
      q: 'What makes a well-written physiotherapy goal?',
      a: 'It should be SMART — specific, measurable, achievable, relevant, and time-bound — and written in functional, patient-centred terms rather than impairment terms. So not "increase knee flexion", but "Mrs Patel will climb the twelve stairs to her flat using one rail and a step-through pattern, independently, within four weeks."',
      key: ['specific', 'measurable', 'achievable', 'relevant', 'time bound|timed', 'functional|patient centred|meaningful'] },

    { id: 'subjective', cue: 'Practice | Assessment',
      q: 'What are the key components of a subjective examination?',
      a: 'Presenting complaint and body chart, history of the present condition including onset and mechanism, behaviour of symptoms over 24 hours with aggravating and easing factors, irritability and severity, past medical history, drug history, special questions and red flag screening, social history and functional demands, the patient’s own goals and beliefs, and yellow flags.',
      key: ['body chart|presenting complaint', 'history of present condition|onset|mechanism', 'aggravating|easing', '24 hours|24 hour pattern', 'irritability|severity', 'past medical history|drug history', 'red flags|special questions', 'social|function', 'goals|expectations', 'yellow flags'] },

    { id: 'yellow-flags', cue: 'Practice | Psychosocial',
      q: 'What are yellow flags and why do they matter?',
      a: 'Psychosocial factors that predict delayed recovery and the transition to chronic disability — catastrophising, fear avoidance beliefs, a belief that pain means damage, low mood and social withdrawal, passive coping and an expectation that only passive treatment will help, and problems at work or with compensation. They are usually better predictors of outcome in low back pain than the physical findings.',
      key: ['psychosocial', 'catastrophising', 'fear avoidance', 'pain means damage|beliefs about pain', 'low mood|depression', 'passive coping|passive treatment', 'work|compensation', 'predict chronicity|delayed recovery'] },

    { id: 'flag-colours', cue: 'Practice | Flags',
      q: 'Run through the flag system.',
      a: 'Red flags are signs of serious pathology needing medical referral. Orange flags are psychiatric symptoms such as clinical depression or personality disorder. Yellow flags are the patient’s beliefs, emotions and behaviours. Blue flags are their perceptions about work and the workplace. Black flags are objective system and contextual obstacles such as legislation, insurance, or employer policy.',
      key: ['red|serious pathology|medical referral', 'orange|psychiatric', 'yellow|beliefs|behaviour', 'blue|perceptions of work', 'black|system|policy|insurance'] }

  ]
});
