/* Cardiopulmonary: vitals, exercise prescription, termination criteria. */
PTContent.addDeck({
  id: 'cardiopulm',
  name: 'Cardiopulmonary',
  blurb: 'Vital sign norms, RPE, heart rate prescription, when to stop exercise.',
  cards: [

    {
      prompt: 'Give the normal resting adult ranges for heart rate, respiratory rate, and oxygen saturation.',
      answer: 'Heart rate 60 to 100 beats per minute. Respiratory rate 12 to 20 breaths per minute. Oxygen saturation 95 to 100 percent on room air.',
      keywords: ['!60|100|sixty', 'heart rate|beats', '!12|20|twelve|twenty', 'respiratory|breaths', '!95|ninety five', 'saturation|spo2|oxygen'],
      teachback: true
    },
    {
      prompt: 'What blood pressure values define normal, elevated, and stage 1 hypertension?',
      answer: 'Normal is under 120 over under 80. Elevated is 120 to 129 systolic with diastolic still under 80. Stage 1 hypertension is 130 to 139 systolic or 80 to 89 diastolic.',
      keywords: ['!120|80', 'normal', '!129|elevated', '!130|139|89', 'stage 1|stage one|hypertension'],
      teachback: true
    },
    {
      prompt: 'What is the normal blood pressure response to progressive aerobic exercise?',
      answer: 'Systolic pressure rises roughly linearly with workload, about 8 to 12 mmHg per MET. Diastolic pressure stays about the same or falls slightly — a rise of more than 10 mmHg is abnormal.',
      keywords: ['!systolic', '!increase|rise|rises|linear', '8|10|12|per met', '!diastolic', '!unchanged|same|slight decrease|little change|falls'],
      teachback: true
    },
    {
      prompt: 'What does a drop in systolic blood pressure during increasing exercise indicate, and what do you do?',
      answer: 'A fall of more than 10 mmHg below baseline despite rising workload suggests the heart cannot increase cardiac output — possible ischaemia or left ventricular dysfunction. Stop the exercise immediately; it is an absolute indication for termination.',
      keywords: ['!10|ten', '!drop|fall|decrease|below baseline', '!stop|terminate|cease|discontinue', 'cardiac output|ischemia|ischaemia|ventricular dysfunction|outflow'],
      teachback: true
    },
    {
      prompt: 'What is the range of the original Borg RPE scale, and what range do you typically target for moderate aerobic training?',
      answer: 'The original Borg scale runs from 6 to 20. Moderate intensity training sits at roughly 12 to 14, described as somewhat hard.',
      keywords: ['!6|six', '!20|twenty', '!12|14|twelve|fourteen', 'somewhat hard|moderate'],
      note: 'Multiplying the RPE by 10 gives a rough estimate of heart rate in a healthy adult, which is where the 6 to 20 range comes from.'
    },
    {
      prompt: 'How does the modified Borg scale differ from the original, and what is it used for?',
      answer: 'The modified scale runs 0 to 10 and is used chiefly for rating dyspnoea rather than overall exertion.',
      keywords: ['!0|zero', '!10|ten', '!dyspnea|dyspnoea|breathlessness|shortness of breath'],
      choices: ['0 to 10, for dyspnoea', '6 to 20, for dyspnoea', '0 to 10, for pain', '1 to 5, for fatigue'],
      answerIndex: 0
    },
    {
      prompt: 'State the Karvonen formula for target heart rate.',
      answer: 'Target heart rate equals heart rate reserve times the desired intensity, plus resting heart rate. Heart rate reserve is maximum heart rate minus resting heart rate.',
      keywords: ['!heart rate reserve|hrr|max minus rest', '!intensity|percentage|percent', '!plus resting|add resting|resting heart rate', 'maximum|max heart rate'],
      teachback: true,
      hint: 'It is built on heart rate reserve, not on max heart rate alone.'
    },
    {
      prompt: 'Why is Karvonen preferred over a straight percentage of maximum heart rate?',
      answer: 'It accounts for resting heart rate, so it individualises the prescription to the patient\'s fitness. It also tracks percentage of VO2 reserve much more closely, which is what actually determines training stimulus.',
      keywords: ['!resting heart rate|resting hr', '!individual|fitness|personalis|personaliz|accounts for', 'vo2|oxygen uptake|vo2 reserve', 'accurate|closer'],
      teachback: true
    },
    {
      prompt: 'One MET equals how much oxygen consumption?',
      answer: '3.5 millilitres of oxygen per kilogram of body weight per minute.',
      keywords: ['!3.5|three point five|3 5', 'milliliters|millilitres|ml|mls|mils', 'kilogram|kg', 'minute'],
      hint: 'A number with one decimal place.'
    },
    {
      prompt: 'List the absolute indications for terminating an exercise test.',
      answer: 'A drop in systolic pressure of more than 10 mmHg with increasing workload, moderate to severe angina, increasing nervous system symptoms such as ataxia or near syncope, signs of poor perfusion like cyanosis or pallor, technical difficulty monitoring, the patient asking to stop, sustained ventricular tachycardia, and ST elevation in leads without Q waves.',
      keywords: [
        '!systolic|blood pressure', 'drop|fall|10',
        '!angina|chest pain', '!ataxia|dizziness|near syncope|neurologic',
        '!cyanosis|pallor|poor perfusion', '!patient request|asks to stop|wants to stop',
        'ventricular tachycardia|arrhythmia', 'st elevation'
      ],
      teachback: true
    },
    {
      prompt: 'Recite the FITT principle.',
      answer: 'Frequency, Intensity, Time, and Type — the four variables you manipulate in any exercise prescription.',
      keywords: ['!frequency', '!intensity', '!time|duration', '!type|mode'],
      hint: 'Four words, one per letter.'
    },
    {
      prompt: 'What are the ACSM aerobic activity recommendations for a healthy adult?',
      answer: 'At least 150 minutes per week of moderate intensity activity, or 75 minutes per week of vigorous intensity, or an equivalent combination — plus resistance training for all major muscle groups on two or more days per week.',
      keywords: ['!150|hundred fifty', 'moderate', '!75|seventy five', 'vigorous', '!2|two days|twice', 'resistance|strength'],
      teachback: true
    },
    {
      prompt: 'Explain pursed lip breathing — how it is done and why it helps.',
      answer: 'The patient inhales through the nose and exhales slowly through pursed lips, with expiration roughly twice as long as inspiration. The back pressure splints the airways open, preventing the early collapse that traps air in obstructive disease, so it reduces air trapping and eases dyspnoea.',
      keywords: [
        '!inhale|inspire|nose', '!exhale|expire|pursed lips',
        '!twice|2 to 1|longer|prolonged', '!back pressure|splint|keeps airways open|prevents collapse',
        'air trapping|dyspnea|dyspnoea|obstructive|copd'
      ],
      teachback: true
    },
    {
      prompt: 'What is the difference between orthopnoea and paroxysmal nocturnal dyspnoea?',
      answer: 'Orthopnoea is breathlessness on lying flat, relieved by sitting up, and it is usually quantified by how many pillows the patient needs. Paroxysmal nocturnal dyspnoea wakes the patient abruptly from sleep an hour or two in, with severe breathlessness. Both point toward heart failure.',
      keywords: ['!lying flat|supine|lying down|recumbent', '!sitting up|upright|pillows', '!wakes|awakens|from sleep|night', '!heart failure|chf|congestive'],
      teachback: true
    },
    {
      prompt: 'A patient on beta blockers is starting cardiac rehab. Why can you not use a heart rate based prescription, and what do you use instead?',
      answer: 'Beta blockers blunt the heart rate response, so both resting and peak heart rate are suppressed and any predicted maximum is invalid. Use rating of perceived exertion instead, or the talk test, or a heart rate derived from an actual graded exercise test performed while on the medication.',
      keywords: [
        '!blunt|suppress|lower|attenuate|reduce', 'heart rate response|chronotropic',
        '!rpe|perceived exertion|borg', 'talk test',
        'graded exercise test|actual test|on medication|symptom limited'
      ],
      teachback: true
    },
    {
      prompt: 'What is the normal ratio of inspiration to expiration at rest?',
      answer: 'About 1 to 2 — expiration takes roughly twice as long as inspiration.',
      keywords: ['!1|one', '!2|two', 'expiration|exhale|longer|twice'],
      choices: ['1 to 1', '1 to 2', '2 to 1', '1 to 4'],
      answerIndex: 1
    }
  ]
});
