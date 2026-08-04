PTV.registerDeck({
  id: 'outcomes',
  title: 'Outcome Measures & Cutoffs',
  category: 'Assessment',
  cards: [
    { id:'tug', tags:['balance'],
      q:'How is the Timed Up and Go performed, and what is the fall-risk cutoff?',
      a:'From a standard armchair, stand, walk 3 metres, turn, walk back, and sit — timed, at a comfortable pace, with usual footwear and assistive device. A time of 13.5 seconds or more flags fall risk in community-dwelling older adults; over 30 seconds suggests dependence in mobility.',
      key:['3 meters|3 metres|10 feet','stand walk turn return sit|stand walk turn sit','13.5|13 point 5|14','fall risk','30 seconds|dependent|over 30'] },

    { id:'berg', tags:['balance'],
      q:'What does the Berg Balance Scale measure, what is the score range, and what is the risk cutoff?',
      a:'Fourteen static and dynamic balance tasks, each scored 0 to 4, for a maximum of 56. Under 45 indicates increased fall risk; under 36 is associated with a very high, near-certain risk. It has a ceiling effect in higher-functioning people.',
      key:['14 items|fourteen tasks|14 tasks','0 to 4|scored 0 4','56','45','36|high risk','ceiling effect|ceiling'] },

    { id:'fga', tags:['balance'],
      q:'What is the Functional Gait Assessment, its range, and its cutoff?',
      a:'Ten dynamic gait tasks — including gait with head turns, over obstacles, with a narrow base, and stairs — each 0 to 3, for a maximum of 30. A score of 22 or less predicts falls in older adults.',
      key:['10 items|ten tasks','0 to 3|scored 0 3','30','22|22 out of 30','fall|falls'] },

    { id:'5xsts', tags:['strength'],
      q:'How is the Five Times Sit to Stand performed and what is the cutoff?',
      a:'Arms folded across the chest, stand fully and sit five times as fast as safely possible from a standard chair. Over 12 seconds indicates fall risk in community-dwelling older adults; 15 seconds or more is a common general cutoff. It reflects lower-extremity power and transfer ability.',
      key:['arms crossed|arms folded|across chest','five times|5 times','as fast as possible|quickly','12 seconds|12','15 seconds|15','lower extremity strength|power|transfers'] },

    { id:'functional-reach', tags:['balance'],
      q:'How is the Functional Reach Test done and what are the risk levels?',
      a:'Standing with the arm raised to 90 degrees of flexion, reach forward as far as possible without stepping or losing balance; measure the excursion of the third metacarpal. Under 6 inches means high fall risk, 6 to 10 inches moderate, over 10 inches low.',
      key:['90 degrees|arm at 90|shoulder flexed','reach forward|forward reach','without stepping|feet stay|no step','6 inches|less than 6','10 inches|6 to 10'] },

    { id:'abc', tags:['balance'],
      q:'What does the ABC Scale measure and what score indicates a problem?',
      a:'The Activities-specific Balance Confidence scale — self-reported confidence in maintaining balance across 16 activities, rated 0 to 100 percent. Under 67 percent indicates fall risk; under 50 percent suggests a low level of function, typically homebound.',
      key:['confidence|self report|perceived balance','16 items|sixteen','0 to 100|percent','67|below 67','50|homebound|low function'] },

    { id:'tinetti', tags:['balance'],
      q:'What is the Tinetti POMA and what are its cutoffs?',
      a:'The Performance-Oriented Mobility Assessment — a balance section out of 16 and a gait section out of 12, totalling 28. Under 19 indicates high fall risk, 19 to 24 moderate risk.',
      key:['balance and gait|two sections|balance gait','28','19|below 19|less than 19','19 to 24|moderate'] },

    { id:'6mwt-mcid', tags:['endurance'],
      q:'What is a normal six-minute walk distance for a healthy adult and the MCID in COPD?',
      a:'Healthy adults typically cover 400 to 700 metres depending on age, sex, and height. In COPD the minimal clinically important difference is around 30 metres — often quoted historically as 54 metres but revised downward.',
      key:['400|500|600|700|400 to 700','30 meters|30 metres|30','copd|minimal clinically important'] },

    { id:'10mwt', tags:['gait'],
      q:'How is the Ten Metre Walk Test performed?',
      a:'Time the middle 6 metres of a 10-metre walkway, allowing 2 metres to accelerate and 2 metres to decelerate. Do it at both comfortable and fast pace, averaging several trials. Speed equals distance divided by time.',
      key:['10 meters|10 metres','middle 6|6 meters|central portion','2 meters acceleration|acceleration deceleration|ramp up','comfortable and fast|self selected and fast|two speeds'] },

    { id:'mcid-mdc', tags:['psychometrics'],
      q:'Distinguish MCID from MDC.',
      a:'MDC, minimal detectable change, is the smallest change that exceeds measurement error — a statistical floor. MCID, minimal clinically important difference, is the smallest change the patient perceives as meaningful. MCID should exceed MDC to be trustworthy; a change below the MDC could just be noise.',
      key:['mdc measurement error|beyond error|statistical|error','mcid patient meaningful|clinically meaningful|patient perceives|important to patient','mcid greater than mdc|should exceed|above the mdc'] },

    { id:'sens-spec', tags:['psychometrics'],
      q:'Define sensitivity and specificity, and give the SpPin/SnNout rule.',
      a:'Sensitivity is the proportion of people with the condition who test positive — it rules out. Specificity is the proportion without the condition who test negative — it rules in. SnNout: a highly Sensitive test that is Negative rules the condition Out. SpPin: a highly Specific test that is Positive rules it In.',
      key:['condition test positive|sensitivity true positive|detects disease','specificity true negative|without condition negative','snnout|sensitive negative rules out|rules out','sppin|specific positive rules in|rules in'] },

    { id:'likelihood-ratio', tags:['psychometrics'],
      q:'What does a positive likelihood ratio tell you, and what magnitudes matter?',
      a:'How much a positive result shifts the probability that the patient has the condition. Above 10 produces a large and often conclusive shift, 5 to 10 a moderate shift, 2 to 5 a small one, and near 1 no useful change. For negative likelihood ratios the mirror values are under 0.1, 0.1 to 0.2, and 0.2 to 0.5.',
      key:['shift probability|change in probability|post test probability','10|greater than 10|large','5 to 10|moderate','2 to 5|small','1|no change|useless'] },

    { id:'reliability', tags:['psychometrics'],
      q:'Distinguish intra-rater, inter-rater, and test-retest reliability.',
      a:'Intra-rater — the same examiner repeating the measure gets the same result. Inter-rater — different examiners agree with each other. Test-retest — the instrument gives stable results across time when nothing has changed. ICC values above 0.75 are generally good and above 0.90 excellent.',
      key:['intra same examiner|same rater|same therapist','inter different examiners|between raters|two therapists','test retest over time|stability|across time','0.75|0.9|icc|excellent'] },

    { id:'nprs', tags:['pain'],
      q:'What is the MCID for the Numeric Pain Rating Scale, and what should you record with it?',
      a:'About 2 points, or roughly 30 percent change. Record the pain at rest and with activity, plus best and worst in the last 24 hours, and what makes it better or worse — a single number without context is not very useful.',
      key:['2 points|two points','30 percent|30','rest and activity|at rest|with activity','best and worst|24 hours|aggravating|easing'] },

    { id:'odi', tags:['region-specific'],
      q:'What is the Oswestry Disability Index and its MCID?',
      a:'A ten-item self-report of how low back pain affects daily activities, scored as a percentage of disability from 0 to 100. The minimal clinically important difference is about 10 percentage points; 6 points is often cited as the MDC.',
      key:['low back|back pain','10 items|ten sections','percent|0 to 100|percentage','10 point|10 percent|mcid 10'] },

    { id:'lefs-dash', tags:['region-specific'],
      q:'Contrast the LEFS and the DASH.',
      a:'The Lower Extremity Functional Scale is 20 items scored 0 to 4 for a maximum of 80, where higher is better and the MCID is about 9 points. The DASH covers the upper limb, 30 items converted to a 0 to 100 score where higher means more disability, with an MCID of about 10 points.',
      key:['lefs lower extremity|lower extremity','80|20 items|higher is better','dash upper extremity|upper limb|arm shoulder hand','higher is worse|more disability|0 to 100','9|10|mcid'] },

    { id:'fim', tags:['function'],
      q:'What is the FIM, what is its range, and what does a score of 4 mean?',
      a:'The Functional Independence Measure — 18 items covering motor and cognitive function, each scored 1 to 7, for a total of 18 to 126. A 4 means minimal assistance: the patient performs 75 percent or more of the effort themselves.',
      key:['18 items|eighteen items','1 to 7|scored 1 7','18 to 126|126','minimal assist|4 minimal|minimal assistance','75 percent|75'] },

    { id:'moca', tags:['cognition'],
      q:'What is the MoCA cutoff, and how does it differ from the MMSE?',
      a:'The Montreal Cognitive Assessment is scored out of 30 with a cutoff under 26 suggesting mild cognitive impairment, and one point is added for 12 years of education or less. It is more sensitive to mild impairment and to executive dysfunction than the MMSE, which is scored the same way but has a stronger ceiling effect.',
      key:['30|out of 30','26|below 26|less than 26','education|add a point|12 years','more sensitive|mild cognitive impairment|executive'] },

    { id:'choosing', tags:['clinical'],
      q:'Name three things to consider when choosing an outcome measure for a patient.',
      a:'That it is valid and reliable for that population and condition. That the patient\'s ability sits inside its range so you avoid floor and ceiling effects. That it is responsive enough to detect the change you expect, and practical in time, equipment, and cost. It should also map onto the patient\'s own goals.',
      key:['valid|reliable|psychometric','floor|ceiling|appropriate level|range','responsive|detect change|sensitivity to change','feasible|time|equipment|cost|practical','patient goals|meaningful|relevant'] }
  ]
});
