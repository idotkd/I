PTV.registerDeck({
  id: 'cardio',
  title: 'Cardiopulmonary & Exercise Rx',
  category: 'Cardiopulmonary',
  cards: [
    { id:'vitals', tags:['vitals'],
      q:'Give the normal adult resting values for heart rate, blood pressure, respiratory rate, and oxygen saturation.',
      a:'Heart rate 60–100 beats per minute. Blood pressure under 120 over 80. Respiratory rate 12–20 breaths per minute. Oxygen saturation 95–100 percent.',
      key:['60 to 100|60 100|60','120 over 80|120 80|120','12 to 20|12 20|12','95|95 to 100'] },

    { id:'bp-categories', tags:['vitals'],
      q:'Give the ACC/AHA blood pressure categories for adults.',
      a:'Normal is under 120 over under 80. Elevated is 120 to 129 systolic with diastolic under 80. Stage 1 hypertension is 130 to 139 over 80 to 89. Stage 2 is 140 or over, or 90 or over. Hypertensive crisis is over 180 or over 120.',
      key:['normal 120|under 120','elevated 120 129|120 to 129','stage 1 130|130 to 139|130','stage 2 140|140','crisis 180|180'] },

    { id:'orthostatic', tags:['vitals'],
      q:'Define orthostatic hypotension and say how you screen for it.',
      a:'A drop of at least 20 millimetres of mercury systolic or 10 diastolic within three minutes of moving from lying to standing, often with a compensatory rise in heart rate. Take blood pressure in supine, then sitting, then standing, watching for dizziness at each stage.',
      key:['20 systolic|20','10 diastolic|10','3 minutes|three minutes|within 3','supine sitting standing|position change|lying to standing'] },

    { id:'hrmax-karvonen', tags:['prescription'],
      q:'Give the age-predicted maximum heart rate formula and the Karvonen formula.',
      a:'Age-predicted maximum heart rate is 220 minus age. Karvonen, the heart rate reserve method, is target heart rate equals resting heart rate plus the intensity percentage times maximum heart rate minus resting heart rate.',
      key:['220 minus age|220','heart rate reserve|karvonen|reserve','resting heart rate','maximum heart rate minus resting|max minus resting'] },

    { id:'borg', tags:['prescription'],
      q:'What is the Borg RPE scale range, and which portion corresponds to moderate intensity?',
      a:'The original scale runs 6 to 20, chosen so the value times ten approximates heart rate in a healthy adult. Moderate intensity sits at 12 to 14, described as somewhat hard. The modified scale runs 0 to 10.',
      key:['6 to 20|6 20','12 to 14|12 14|somewhat hard','times 10|x 10|approximates heart rate','0 to 10|modified 0 10'] },

    { id:'fitt', tags:['prescription'],
      q:'What does FITT-VP stand for?',
      a:'Frequency, Intensity, Time, Type, plus Volume and Progression.',
      key:['frequency','intensity','time|duration','type|mode','volume','progression'] },

    { id:'acsm-aerobic', tags:['prescription'],
      q:'Give the ACSM aerobic exercise recommendation for a healthy adult.',
      a:'At least 150 minutes a week of moderate intensity, or 75 minutes of vigorous, or an equivalent combination — commonly spread over 3 to 5 days a week.',
      key:['150 minutes|150','moderate','75 vigorous|75','3 to 5 days|most days|5 days|3 days'] },

    { id:'stop-exercise', tags:['safety'],
      q:'Name five signs that mean you stop an exercise session immediately.',
      a:'New or worsening angina. A drop in systolic blood pressure of more than 10 millimetres despite increasing workload. Excessive rise, generally over 250 systolic or over 115 diastolic. New significant arrhythmia. And signs of poor perfusion — dizziness, pallor, cyanosis, confusion, or ataxia. Also stop if oxygen saturation falls below about 88 percent or the patient asks to stop.',
      key:['angina|chest pain','drop in systolic|systolic falls|blood pressure drops|10 mm','250|115|excessive rise|hypertensive response','arrhythmia|dysrhythmia|irregular','dizziness|pallor|cyanosis|confusion|ataxia','88|desaturation|oxygen saturation drop'] },

    { id:'mets-scale', tags:['mets'],
      q:'What is a MET, and roughly what MET levels correspond to self-care, walking on the flat, and stair climbing?',
      a:'One MET is resting oxygen consumption, about 3.5 millilitres of oxygen per kilogram per minute. Self-care and light activity are about 2 to 3 METs. Walking on level ground at a normal pace is roughly 3 to 4. Climbing a flight of stairs is around 5 to 6.',
      key:['3.5|3 point 5|oxygen consumption|resting metabolic','2 to 3 self care|2 3|self care low','3 to 4 walking|3 4 walk','5 to 6 stairs|5 6|stairs higher'] },

    { id:'crackles-wheezes', tags:['auscultation'],
      q:'Distinguish crackles, wheezes, and rhonchi.',
      a:'Crackles, or rales, are discontinuous popping sounds usually on inspiration, from alveoli reopening — heard in pulmonary oedema, fibrosis, or pneumonia. Wheezes are continuous high-pitched musical sounds, usually on expiration, from narrowed airways — asthma or COPD. Rhonchi are low-pitched, snoring or gurgling, from secretions in the larger airways, and they often clear with a cough.',
      key:['crackles discontinuous|rales|popping|discontinuous','inspiration|inspiratory','fluid|edema|pneumonia|fibrosis|alveoli','wheeze high pitched|high pitch|musical','expiration|expiratory','narrow airway|asthma|bronchoconstriction|copd','rhonchi low|low pitch|snoring','secretion|mucus|clears with cough'] },

    { id:'pursed-lip', tags:['copd'],
      q:'How does pursed-lip breathing help someone with COPD?',
      a:'Exhaling against pursed lips creates back pressure that keeps the airways from collapsing during expiration, so trapped air empties, the respiratory rate slows, and tidal volume improves. Inhale through the nose for about two counts, exhale through pursed lips for about four.',
      key:['back pressure|positive pressure|resistance','prevent airway collapse|keeps airways open|airway collapse','air trapping|trapped air|empties','slows respiratory rate|slow breathing','inhale nose|nose','exhale longer|2 to 4|twice as long|4 counts'] },

    { id:'copd-position', tags:['copd'],
      q:'What position relieves dyspnoea in COPD and why does it work?',
      a:'Forward leaning with the arms supported on the knees or a table — the tripod position. Fixing the shoulder girdle lets the accessory muscles like pectoralis work in reverse to lift the ribcage, and it improves the length-tension of a flattened diaphragm.',
      key:['forward lean|leaning forward|tripod','arms supported|arms on knees|support arms','accessory muscles|pectoralis|accessory','diaphragm|length tension'] },

    { id:'angina-scale', tags:['angina'],
      q:'Give the four-level angina scale and say when you stop.',
      a:'1+ light, barely noticeable. 2+ moderate, bothersome. 3+ severe, very uncomfortable. 4+ most severe pain ever experienced. Stop activity at 3+ — and any new angina in an unstable patient stops the session.',
      key:['1 light|barely noticeable|light','2 moderate|bothersome','3 severe|severe uncomfortable','4 most severe|worst|most pain','stop at 3|3 plus stop|terminate at 3'] },

    { id:'mi-precautions', tags:['cardiac rehab'],
      q:'What are typical inpatient phase 1 cardiac rehab parameters after an MI?',
      a:'Keep intensity low — around 2 to 3 METs, heart rate no more than 20 beats above resting for a post-MI patient, RPE at or under 13, and no drop in systolic blood pressure. Watch for symptoms rather than pushing a target, and progress from bed mobility to ambulation and stairs.',
      key:['2 to 3 mets|low met|2 3','20 beats|20 above resting|resting plus 20','rpe 13|13|11 to 13','no drop in blood pressure|systolic drop|blood pressure'] },

    { id:'sternal', tags:['precautions'],
      q:'What are sternal precautions after a median sternotomy, and how long do they last?',
      a:'No pushing, pulling, or lifting more than about 8 to 10 pounds, no reaching both arms behind the back or overhead beyond 90° early on, and no pushing up through the arms to stand. They typically hold for 6 to 8 weeks while the sternum heals. Splint the chest with a pillow when coughing.',
      key:['no push pull|pushing pulling','8 to 10 pounds|10 pounds|5 to 10 pounds|lifting limit','6 to 8 weeks|8 weeks|6 weeks','pillow|splint|cough'] },

    { id:'anticoag', tags:['safety'],
      q:'What lab value would make you hold or modify exercise in a patient on anticoagulation or with low platelets?',
      a:'With platelets under about 20,000 hold resistive exercise and keep to essential activity only; 20,000 to 50,000 allows light activity without resistance. An INR above about 4 to 5 raises bleeding risk, so avoid resistance and any activity with fall risk.',
      key:['20000|20 thousand|20 k','50000|50 thousand|50 k','light activity|no resistance|avoid resistive','inr|international normalized ratio','bleeding|fall risk'] },

    { id:'dvt', tags:['safety'],
      q:'What are the signs of a lower-limb DVT and what is your action?',
      a:'Unilateral calf pain, swelling, warmth, and redness, sometimes a palpable cord. Do not mobilise and do not massage the limb — notify the physician for imaging. Wells criteria help stratify risk. Anticoagulation usually precedes mobility.',
      key:['unilateral|one leg|calf pain','swelling|edema','warmth|redness|erythema','do not massage|no massage|hold mobility|stop ambulation','notify|physician|medical|report'] },

    { id:'6mwt', tags:['testing'],
      q:'How is the six-minute walk test administered and what does it measure?',
      a:'The patient walks as far as they can in six minutes on a flat 30-metre course, and may slow or rest but the clock keeps running. Standardised encouragement is given each minute. It measures submaximal functional exercise capacity; distance, heart rate, oxygen saturation, and dyspnoea are recorded.',
      key:['6 minutes|six minutes','as far as possible|maximum distance|far as they can','rest allowed|may rest|can stop','30 meter|30 metre|flat course|straight course','submaximal|functional capacity|endurance'] },

    { id:'pulm-secretion', tags:['airway clearance'],
      q:'Name three airway clearance techniques and a contraindication for postural drainage in Trendelenburg.',
      a:'Postural drainage, percussion and vibration, active cycle of breathing, autogenic drainage, and huffing or directed cough. Head-down positioning is contraindicated with raised intracranial pressure, uncontrolled hypertension, recent haemoptysis, unstable cardiac status, or aspiration risk from reflux.',
      key:['postural drainage','percussion|vibration','huff|cough|active cycle|autogenic','intracranial pressure|icp','reflux|aspiration|hemoptysis|hypertension|cardiac'] },

    { id:'oxygen', tags:['safety'],
      q:'What oxygen saturation should prompt you to stop or modify activity, and what should you do first?',
      a:'Generally a fall below 88 to 90 percent. First stop the activity and let the patient rest in a position of comfort, check the probe placement, and reassess. Supplemental oxygen may be titrated if it is within the orders — otherwise contact nursing or the physician.',
      key:['88|90|below 88','stop activity|rest|pause','check probe|reposition probe|verify reading|placement','oxygen|supplemental|titrate|notify'] }
  ]
});
