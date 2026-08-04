PTV.registerDeck({
  id: 'mmt',
  title: 'MMT & Strength Testing',
  category: 'Musculoskeletal',
  cards: [
    { id:'g5', tags:['grades'],
      q:'Describe a manual muscle test grade of 5, or Normal.',
      a:'Full available range against gravity, holding against maximal resistance.',
      key:['full range|full rom|complete range','against gravity','maximal resistance|maximum resistance|max resistance'] },

    { id:'g4', tags:['grades'],
      q:'Describe a grade 4, or Good.',
      a:'Full range against gravity, holding against moderate resistance.',
      key:['full range|full rom','against gravity','moderate resistance'] },

    { id:'g3', tags:['grades'],
      q:'Describe a grade 3, or Fair — and why is it the pivotal grade?',
      a:'Full range against gravity with no manual resistance. It is pivotal because it is the threshold for functional antigravity movement, and it decides whether you test the next muscle in a gravity-resisted or gravity-minimised position.',
      key:['full range|full rom','against gravity','no resistance|without resistance','functional|threshold|antigravity'] },

    { id:'g2', tags:['grades'],
      q:'Describe a grade 2, or Poor.',
      a:'Full range in a gravity-minimised position — the plane of movement is horizontal so gravity does not oppose it.',
      key:['full range|full rom','gravity minimiz|gravity minimis|gravity eliminat|horizontal plane'] },

    { id:'g1-0', tags:['grades'],
      q:'What separates a grade 1 from a grade 0?',
      a:'Grade 1 (Trace) is a palpable or visible contraction with no joint movement. Grade 0 is no detectable contraction at all.',
      key:['1 palpable|trace palpable|palpable|visible','no movement|no motion','0 no contraction|no contraction|nothing'] },

    { id:'plus-minus', tags:['grades'],
      q:'What do the plus and minus modifiers mean — for example 3− and 2+?',
      a:'A minus means the muscle moves through less than full range in that grade\'s position: 3− is partial range against gravity. A plus means it exceeds the grade: 2+ is full range gravity-minimised plus some resistance, or it initiates motion against gravity.',
      key:['minus partial|partial range|less than full','plus','some resistance|slight resistance|initiat'] },

    { id:'break-test', tags:['technique'],
      q:'What is a break test, and where is resistance applied?',
      a:'The patient holds the end-range position while the therapist applies gradually increasing force until the hold breaks. Resistance goes at the distal end of the segment the muscle moves, perpendicular to the limb, never across a second joint.',
      key:['hold|isometric|end range','gradually increasing|increasing force|until break','distal','perpendicular'] },

    { id:'stabilization', tags:['technique'],
      q:'Why is stabilisation of the proximal segment essential during MMT?',
      a:'Without it the patient substitutes with other muscles or uses momentum, so you measure a movement pattern rather than the target muscle, and the grade is falsely high.',
      key:['substitut|compensat','momentum|other muscles|synergist','false|inaccurate|overestimate|too high'] },

    { id:'deltoid-mid', tags:['shoulder'],
      q:'How do you test the middle deltoid at grades 3 and above, and what is its innervation?',
      a:'Patient sitting, shoulder abducted to 90° with the elbow flexed; resist just above the elbow into adduction. Innervated by the axillary nerve, C5–C6.',
      key:['sitting|seated','abduct 90|90 abduction|90 degrees','axillary','c5|c5 c6|five six'] },

    { id:'gluteus-medius', tags:['hip'],
      q:'How is gluteus medius tested, and what is its innervation?',
      a:'Side-lying on the opposite side, test leg abducted and slightly extended with slight external rotation; resist at the distal lateral thigh. Superior gluteal nerve, L4–S1.',
      key:['side lying|sidelying','abduct','slight extension|extended|behind','superior gluteal','l4|l5|s1'] },

    { id:'glute-max', tags:['hip'],
      q:'How is gluteus maximus tested against gravity, and what is its innervation?',
      a:'Prone with the knee flexed to about 90° to shorten the hamstrings, then extend the hip; resist at the distal posterior thigh. Inferior gluteal nerve, L5–S2.',
      key:['prone','knee flexed|knee bent|90','hip extension|extend hip','inferior gluteal','l5|s1|s2'] },

    { id:'quads', tags:['knee'],
      q:'How is the quadriceps tested at grade 3 and above, and what is its innervation?',
      a:'Sitting with the knee at 90° over the edge of the table, extend the knee; resist at the distal anterior leg just above the ankle. Femoral nerve, L2–L4.',
      key:['sitting|seated','knee extension|extend knee','femoral','l2|l3|l4'] },

    { id:'tib-ant', tags:['ankle'],
      q:'How do you test tibialis anterior, and what is its innervation?',
      a:'Sitting or supine, ask for dorsiflexion with inversion while keeping the toes relaxed; resist on the dorsomedial foot. Deep fibular (peroneal) nerve, L4–L5.',
      key:['dorsiflexion','inversion','deep fibular|deep peroneal','l4|l5'] },

    { id:'gastroc', tags:['ankle'],
      q:'What is the grade 5 test for the plantarflexors, and why can\'t you grade them by hand?',
      a:'Standing single-limb heel raises through full range — commonly 25 repetitions for a 5, fewer for lower grades. Manual resistance cannot match the strength of the calf against body weight, so a hand-applied break test would overgrade it.',
      key:['heel raise|calf raise|toe raise','standing|single leg|single limb','repetition|25|reps','too strong|body weight|cannot resist|overgrade'] },

    { id:'grav-min-position', tags:['technique'],
      q:'What is the gravity-minimised position for shoulder abduction and for hip abduction?',
      a:'Shoulder abduction — supine, moving the arm across the table in the horizontal plane. Hip abduction — supine, sliding the leg out on a powdered board or low-friction surface.',
      key:['supine','horizontal|across the table|on the table','supine hip|sliding|powder board|friction'] },

    { id:'mmt-limits', tags:['clinical'],
      q:'Name three situations where MMT is not the right strength measure.',
      a:'When there is upper motor neuron involvement with spasticity, because tone confounds the grade. When pain limits effort, because you measure willingness not strength. And at the high end in athletes, where grade 5 ceilings out and dynamometry or functional testing discriminates better.',
      key:['upper motor neuron|spasticity|tone','pain','ceiling|athlete|5 ceiling|not sensitive|dynamometr'] },

    { id:'myotome-vs-mmt', tags:['clinical'],
      q:'How does a myotome screen differ from a manual muscle test?',
      a:'A myotome screen is a quick isometric hold, usually about 5 seconds, of a movement representing one nerve root, looking for fatigable weakness. MMT isolates a single muscle through its range and grades it precisely.',
      key:['isometric|hold','5 seconds|five seconds|brief','nerve root|root level','single muscle|isolat|specific muscle|through range'] },

    { id:'overwork', tags:['clinical'],
      q:'What is overwork weakness and which patients are at risk?',
      a:'A prolonged decrease in strength following excessive resistance exercise in already denervated or diseased muscle. Patients with post-polio syndrome, Guillain-Barré, ALS, and muscular dystrophies are at risk, so strengthening is submaximal and paced.',
      key:['decrease in strength|weakness|loss of strength','excessive|too much|overexertion','post polio|guillain|als|muscular dystrophy|neuromuscular disease','submaximal|low intensity|avoid fatigue'] }
  ]
});
