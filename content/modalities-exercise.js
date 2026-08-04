/* Modalities, tissue healing, and exercise prescription principles. */
PTContent.addDeck({
  id: 'modalities',
  name: 'Modalities & Exercise Rx',
  blurb: 'Tissue healing phases, modality parameters, training principles.',
  cards: [

    {
      prompt: 'Name the three phases of tissue healing and their approximate timeframes.',
      answer: 'Inflammatory, day zero to about day six. Proliferative or fibroplastic, roughly day three to three weeks. Maturation and remodelling, from about three weeks out to a year or more, with the phases overlapping rather than starting and stopping cleanly.',
      keywords: [
        '!inflammatory|inflammation', '!proliferative|fibroplastic|repair',
        '!maturation|remodeling|remodelling',
        '6|six days|3|three weeks|year', 'overlap'
      ],
      sequence: ['inflammatory', 'proliferative|fibroplastic', 'maturation|remodeling|remodelling'],
      teachback: true
    },
    {
      prompt: 'What are the cardinal signs of inflammation?',
      answer: 'Redness, heat, swelling, pain, and loss of function — rubor, calor, tumor, dolor, and functio laesa.',
      keywords: ['!redness|rubor|erythema', '!heat|calor|warmth', '!swelling|tumor|edema|oedema', '!pain|dolor', '!loss of function|functio laesa'],
      hint: 'Five, and the fifth is often forgotten.'
    },
    {
      prompt: 'What is the physiological rationale for cryotherapy in acute injury, and how long do you apply it?',
      answer: 'Cold causes vasoconstriction and reduces cellular metabolic rate, which limits secondary hypoxic injury, bleeding, and oedema, and it raises the pain threshold while slowing nerve conduction. Apply for roughly 15 to 20 minutes, and never over an area with compromised sensation or circulation.',
      keywords: [
        '!vasoconstriction|vasoconstrict', '!metabolic|metabolism', 'secondary injury|hypoxic|swelling|edema|oedema',
        '!pain|analgesia|nerve conduction', '!15|20|fifteen|twenty', 'minutes',
        'sensation|circulation|contraindication'
      ],
      teachback: true
    },
    {
      prompt: 'List the absolute contraindications to thermotherapy.',
      answer: 'Acute inflammation or recent injury, impaired sensation, impaired circulation or peripheral vascular disease, active bleeding or haemorrhage, malignancy in the area, deep vein thrombosis, infection, and any patient who cannot report discomfort reliably.',
      keywords: [
        '!acute|recent injury|inflammation', '!impaired sensation|sensory loss|decreased sensation',
        '!circulation|vascular|arterial', '!bleeding|hemorrhage|haemorrhage',
        '!malignancy|cancer|tumor', 'dvt|thrombosis', 'infection', 'cognitive|cannot report|communicate'
      ],
      teachback: true
    },
    {
      prompt: 'What does the frequency of therapeutic ultrasound determine, and what are the two common settings?',
      answer: 'Frequency determines depth of penetration. 1 megahertz penetrates deep, roughly 3 to 5 centimetres. 3 megahertz is absorbed superficially, roughly 1 to 2 centimetres. The higher the frequency, the shallower the effect.',
      keywords: [
        '!depth|penetration', '!1|one megahertz|1 mhz', '!3|three megahertz|3 mhz',
        '3 to 5|5 cm|deep', '1 to 2|2 cm|superficial',
        'higher frequency|inverse|shallower'
      ],
      teachback: true,
      hint: 'One number sets depth, and the relationship is inverse.'
    },
    {
      prompt: 'What is the difference between continuous and pulsed ultrasound?',
      answer: 'Continuous delivers energy without interruption, producing thermal effects — increased tissue extensibility, blood flow, and pain modulation. Pulsed uses a duty cycle of 20 percent or less so heat dissipates between pulses, giving non-thermal effects such as cavitation and acoustic streaming for tissue healing in acute conditions.',
      keywords: [
        '!continuous', '!thermal|heat|heating', 'extensibility|blood flow',
        '!pulsed', '!non thermal|nonthermal', '20 percent|duty cycle',
        'cavitation|acoustic streaming|healing|acute'
      ],
      teachback: true
    },
    {
      prompt: 'Explain how conventional high-rate TENS produces analgesia.',
      answer: 'High frequency, low intensity stimulation recruits large diameter A-beta sensory fibres, which activate inhibitory interneurons in the dorsal horn and close the gate on nociceptive input from smaller A-delta and C fibres. Onset is fast but relief lasts only while the unit is on.',
      keywords: [
        '!gate control|gate|gating', '!a beta|large diameter|large fiber|large fibre',
        '!dorsal horn|substantia gelatinosa|spinal cord', 'inhibit|interneuron',
        'high frequency|low intensity', 'fast onset|short duration|while on'
      ],
      teachback: true
    },
    {
      prompt: 'How does low-rate, acupuncture-like TENS differ in mechanism?',
      answer: 'Low frequency at high intensity, strong enough to produce a muscle twitch. It works through the descending opioid system, releasing endorphins and enkephalins, so onset is slow — twenty to thirty minutes — but relief outlasts the treatment by hours.',
      keywords: [
        '!opioid|endorphin|enkephalin|opiate', '!descending|central',
        '!low frequency', '!high intensity|motor|twitch',
        'slow onset|20|30 minutes', 'long lasting|outlasts|hours'
      ],
      teachback: true
    },
    {
      prompt: 'State the SAID principle and what it implies for programme design.',
      answer: 'Specific Adaptation to Imposed Demands — the body adapts specifically to the type of stress placed on it. So training must match the target activity in movement pattern, speed, contraction type, and energy system, or the gains will not transfer.',
      keywords: [
        '!specific adaptation|said|specific', '!imposed demands|demand',
        '!specific|match|mimic|resemble', 'movement pattern|velocity|speed|contraction type|energy system',
        'transfer|carryover|carry over'
      ],
      teachback: true
    },
    {
      prompt: 'What is the overload principle?',
      answer: 'To produce adaptation, the tissue must be stressed beyond the level it is accustomed to. Once it adapts, the stimulus must be increased again, which is progressive overload.',
      keywords: ['!beyond|greater than|exceed|more than accustomed', '!adaptation|adapt|improve', '!progressive|progress|increase'],
      hint: 'One sentence, plus what makes it progressive.'
    },
    {
      prompt: 'Give the rep and intensity ranges for training muscular strength, hypertrophy, and endurance.',
      answer: 'Strength: heavy load, roughly 80 percent or more of one rep max, 1 to 6 reps, long rests of two to five minutes. Hypertrophy: about 67 to 85 percent, 6 to 12 reps, moderate rests. Endurance: under about 67 percent, 15 or more reps, short rests under a minute.',
      keywords: [
        '!strength', '!80|85|heavy', '1 to 6|6 reps|low reps',
        '!hypertrophy', '6 to 12|8 to 12|12 reps',
        '!endurance', '15|high reps|more than 15', 'rest'
      ],
      teachback: true
    },
    {
      prompt: 'Compare open and closed kinetic chain exercise, with a knee example of each.',
      answer: 'In an open chain the distal segment moves freely — a seated knee extension. In a closed chain the distal segment is fixed against a surface — a squat. Closed chain produces more joint compression and co-contraction, which is generally safer for ACL reconstruction; open chain isolates a muscle better but creates more anterior shear at the knee.',
      keywords: [
        '!open', '!distal|distal segment', 'free|moves freely', 'knee extension|leg extension',
        '!closed', 'fixed|weight bearing|planted', 'squat|leg press',
        'compression|co contraction|cocontraction', 'shear|acl|isolate'
      ],
      pairs: [
        ['open', 'free|freely|moves'],
        ['closed', 'fixed|planted|weight']
      ],
      teachback: true
    },
    {
      prompt: 'What causes delayed onset muscle soreness, and when does it peak?',
      answer: 'Microscopic damage to muscle fibres and connective tissue, chiefly from eccentric loading, with the subsequent inflammatory response. It starts around 12 to 24 hours after exercise, peaks at 24 to 72 hours, and resolves within about a week.',
      keywords: [
        '!eccentric', '!microtrauma|microscopic|micro damage|damage|tears',
        'inflammatory|inflammation',
        '!24|72|twenty four|seventy two', 'peak', '12|hours|week'
      ],
      teachback: true
    },
    {
      prompt: 'Define concentric, eccentric, and isometric contraction, and say which generates the most force.',
      answer: 'Concentric shortens the muscle while it produces tension. Eccentric lengthens the muscle under tension, controlling a load. Isometric produces tension with no change in length. Eccentric generates the greatest force for a given level of effort, and also produces the most soreness.',
      keywords: [
        '!concentric', 'shorten|shortening',
        '!eccentric', 'lengthen|lengthening|control',
        '!isometric', 'no change|same length|static',
        '!eccentric|greatest force|most force'
      ],
      pairs: [
        ['concentric', 'shorten|shortening|shortens'],
        ['eccentric', 'lengthen|lengthening|lengthens']
      ],
      teachback: true
    },
    {
      prompt: 'What is the difference between muscle atrophy from disuse and from denervation, in terms of timeline and reversibility?',
      answer: 'Disuse atrophy begins within days of immobilisation, mainly reduces fibre cross-sectional area, and reverses reasonably quickly with resumed loading. Denervation atrophy is more rapid and severe, involves fibrosis and eventual replacement of muscle with fatty and connective tissue, and becomes irreversible if reinnervation does not occur within roughly a year to eighteen months.',
      keywords: [
        '!disuse', 'days|immobilization|immobilisation', 'cross sectional area|size',
        '!reversible|recovers|returns',
        '!denervation', 'rapid|severe|faster', 'fibrosis|fatty|connective tissue',
        '!irreversible|permanent|reinnervation|year'
      ],
      teachback: true
    },
    {
      prompt: 'What does the acronym PRICE stand for in acute injury management?',
      answer: 'Protection, Rest, Ice, Compression, Elevation.',
      keywords: ['!protection|protect', '!rest', '!ice', '!compression|compress', '!elevation|elevate'],
      choices: [
        'Pressure, Rest, Ice, Compression, Exercise',
        'Protection, Rest, Ice, Compression, Elevation',
        'Protection, Rehabilitation, Ice, Care, Elevation',
        'Pain, Rest, Ice, Cold, Elevation'
      ],
      answerIndex: 1,
      note: 'Newer frameworks such as POLICE swap Rest for Optimal Loading, on the evidence that early controlled loading improves tissue remodelling.'
    }
  ]
});
