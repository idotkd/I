registerDeck({
  id: 'cardiopulm',
  name: 'Cardiopulmonary',
  short: 'Cardiopulm',
  cards: [

    { id: 'vitals', cue: 'Vitals | Normals',
      q: 'State the normal adult resting vital sign ranges.',
      a: 'Heart rate 60 to 100 beats per minute. Respiratory rate 12 to 20 breaths per minute. Blood pressure below 120 over 80. Oxygen saturation 95 to 100 percent on room air. Temperature about 36.5 to 37.5 degrees Celsius.',
      key: ['60|100|heart rate', '12|20|respiratory rate', '120|80|blood pressure', '95|oxygen saturation|SpO2', '36|37|temperature'] },

    { id: 'bp-categories', cue: 'Vitals | Blood pressure',
      q: 'Give the blood pressure categories used by the American College of Cardiology.',
      a: 'Normal is under 120 and under 80. Elevated is 120 to 129 systolic with diastolic under 80. Stage one hypertension is 130 to 139 systolic or 80 to 89 diastolic. Stage two is 140 or above, or 90 or above. Hypertensive crisis is above 180 over 120 and needs immediate medical attention.',
      key: ['normal|120|80', 'elevated|120 to 129', 'stage 1|130|139|89', 'stage 2|140|90', 'crisis|180|120|emergency'] },

    { id: 'hrmax', cue: 'Exercise | Prescription',
      q: 'How do you estimate maximum heart rate and calculate a target heart rate by the Karvonen method?',
      a: 'Estimated maximum heart rate is 220 minus age, or more accurately 208 minus 0.7 times age by the Tanaka equation. The Karvonen or heart rate reserve method takes maximum heart rate minus resting heart rate to give the reserve, multiplies that by the desired intensity percentage, then adds the resting heart rate back on.',
      key: ['220 minus age', 'Tanaka|208', 'heart rate reserve|Karvonen', 'maximum minus resting|max minus resting', 'multiply by intensity|percentage', 'add resting back'] },

    { id: 'borg', cue: 'Exercise | Monitoring',
      q: 'Describe the Borg scales and the useful anchor points.',
      a: 'The original Borg rating of perceived exertion runs from 6 to 20, roughly tracking heart rate in a healthy adult when multiplied by ten. Twelve to fourteen — somewhat hard — corresponds to moderate intensity. The modified Borg CR10 scale runs from 0 to 10 and is generally used for dyspnoea, where 3 to 4 is a common target in pulmonary rehabilitation.',
      key: ['6 to 20|six to twenty', 'multiplied by ten|times ten', '12|14|somewhat hard|moderate', '0 to 10|modified|CR10', 'dyspnoea|breathlessness'] },

    { id: 'met', cue: 'Exercise | Metabolic',
      q: 'What is a MET, and what MET levels correspond to common activities?',
      a: 'One MET is resting oxygen consumption, 3.5 millilitres of oxygen per kilogram per minute. Light activity is under 3 METs, moderate is 3 to 6, and vigorous is above 6. Roughly, slow walking is about 2 to 3, brisk walking 3 to 4, stair climbing 4 to 5, and sexual activity around 3 to 5.',
      key: ['3.5|oxygen consumption|mL per kg per minute', 'resting', 'light|under 3', 'moderate|3 to 6', 'vigorous|above 6'] },

    { id: 'acsm-fitt', cue: 'Exercise | Guidelines',
      q: 'State the ACSM aerobic and resistance guidelines for healthy adults.',
      a: 'At least 150 minutes a week of moderate intensity aerobic exercise, or 75 minutes of vigorous, or an equivalent combination, spread across most days. Resistance training for all major muscle groups on two to three non-consecutive days a week, two to four sets of eight to twelve repetitions for strength. Plus flexibility work on two or more days and neuromotor or balance training, especially in older adults.',
      key: ['150 minutes|moderate', '75 minutes|vigorous', '2 to 3 days|resistance training', 'major muscle groups', '8 to 12 repetitions', 'flexibility', 'balance|neuromotor'] },

    { id: 'stop-exercise', cue: 'Exercise | Safety',
      q: 'What findings mean you stop an exercise session immediately?',
      a: 'Chest pain or angina, severe or unusual shortness of breath, dizziness, light-headedness or confusion, pallor, cyanosis or cold clammy skin, a drop in systolic blood pressure of more than 10 millimetres of mercury with increasing workload, systolic above 250 or diastolic above 115, new arrhythmia, claudication pain, or the patient asking to stop.',
      key: ['chest pain|angina', 'shortness of breath|dyspnoea', 'dizziness|light headed|confusion', 'pallor|cyanosis|clammy', 'drop in systolic|falling blood pressure', '250|115', 'arrhythmia', 'patient asking to stop|patient requests to stop'],
      teach: 'Talk me through the signs that would make you stop an exercise session on a cardiac patient, and what you would do next.' },

    { id: 'angina-scale', cue: 'Cardiac | Symptoms',
      q: 'Describe the four-point angina scale.',
      a: 'One is light or barely noticeable. Two is moderate and bothersome. Three is severe and very uncomfortable. Four is the most pain ever experienced. Exercise should be stopped at level two, and the patient should never be pushed past that in rehabilitation.',
      key: ['1|light|barely noticeable', '2|moderate|bothersome', '3|severe', '4|most pain ever', 'stop at 2|level two'] },

    { id: 'sternal', cue: 'Cardiac surgery',
      q: 'What are sternal precautions after a median sternotomy, and for how long?',
      a: 'Typically for six to eight weeks — no lifting, pushing or pulling more than about 4 to 5 kilograms, no bilateral shoulder movement above 90 degrees, no pushing up through the arms to rise from a chair or bed, and splinting the chest with a pillow when coughing. Use a log roll to get out of bed. Many centres now use "keep your move in the tube" as a less restrictive, movement-based alternative.',
      key: ['6 to 8 weeks|six weeks', '4 to 5 kilograms|lifting limit|10 pounds', 'no pushing|no pulling', 'shoulder above 90|overhead', 'splint with a pillow|cough support', 'log roll', 'move in the tube'] },

    { id: 'cardiac-rehab', cue: 'Cardiac | Rehab',
      q: 'Outline the phases of cardiac rehabilitation.',
      a: 'Phase one is inpatient — low level mobility, self care, education and risk factor advice, and monitoring the response to activity. Phase two is early outpatient with monitored, progressive exercise. Phase three is intensive outpatient training with less monitoring as independence grows. Phase four is lifelong independent maintenance in the community.',
      key: ['phase 1|inpatient|acute', 'low level activity|self care|education', 'phase 2|outpatient|monitored', 'phase 3|less monitoring|progressive', 'phase 4|maintenance|lifelong|community'] },

    { id: 'nyha', cue: 'Cardiac | Heart failure',
      q: 'Describe the New York Heart Association functional classification.',
      a: 'Class one, no limitation — ordinary activity does not cause symptoms. Class two, slight limitation — comfortable at rest but ordinary activity causes symptoms. Class three, marked limitation — less than ordinary activity causes symptoms. Class four, symptoms at rest and unable to carry out any physical activity without discomfort.',
      key: ['class 1|no limitation', 'class 2|slight|ordinary activity', 'class 3|marked|less than ordinary', 'class 4|at rest|any activity'] },

    { id: 'hf-signs', cue: 'Cardiac | Heart failure',
      q: 'What signs suggest decompensating heart failure during a session?',
      a: 'Rapid weight gain of more than about 1 kilogram a day or 2 kilograms in a week, increasing peripheral oedema, orthopnoea and paroxysmal nocturnal dyspnoea, jugular venous distension, new or worsening crackles at the lung bases, a persistent dry cough, and increasing fatigue at lower workloads.',
      key: ['weight gain|1 kg a day|2 kg a week', 'peripheral oedema|swelling', 'orthopnoea|paroxysmal nocturnal dyspnoea', 'jugular venous distension|JVD', 'crackles|bibasal', 'fatigue|reduced tolerance'] },

    { id: 'breath-sounds', cue: 'Respiratory | Auscultation',
      q: 'Describe the main abnormal breath sounds and what they suggest.',
      a: 'Fine crackles are brief high-pitched popping on inspiration, from alveolar reopening in pulmonary oedema or fibrosis. Coarse crackles are lower pitched and wet, from secretions in the larger airways. Wheeze is a continuous musical sound from narrowed airways, typically expiratory in asthma and COPD. A pleural friction rub is a creaking sound in both phases from inflamed pleura. Bronchial breathing heard peripherally suggests consolidation.',
      key: ['fine crackles|inspiratory|popping', 'oedema|fibrosis', 'coarse crackles|secretions', 'wheeze|musical|narrowed airway|expiratory', 'pleural rub|creaking', 'bronchial breathing|consolidation'] },

    { id: 'pft', cue: 'Respiratory | Function tests',
      q: 'How do you distinguish obstructive from restrictive disease on lung function testing?',
      a: 'Obstructive disease reduces the FEV1 much more than the FVC, so the FEV1 to FVC ratio falls below 0.7, with air trapping and a raised residual volume — asthma, COPD, bronchiectasis, cystic fibrosis. Restrictive disease reduces all volumes including total lung capacity, so the ratio is normal or even high — pulmonary fibrosis, kyphoscoliosis, obesity, neuromuscular weakness.',
      key: ['FEV1 reduced', 'FEV1 FVC ratio|less than 0.7|70 percent', 'air trapping|residual volume increased', 'asthma|COPD', 'volumes reduced|total lung capacity reduced', 'ratio normal|preserved ratio', 'fibrosis|neuromuscular|obesity'] },

    { id: 'copd-breathing', cue: 'Respiratory | COPD',
      q: 'Why does pursed lip breathing help in COPD, and what positions of ease would you teach?',
      a: 'Pursed lip breathing creates back pressure that splints the airways open during expiration, preventing dynamic airway collapse, slowing the respiratory rate, prolonging expiration and reducing air trapping. Positions of ease are forward lean sitting with the arms supported on the knees or a table, forward lean standing with the hands on a rail, and high side lying — all of which fix the shoulder girdle so the accessory muscles can act on the ribs and put the diaphragm at a better length.',
      key: ['back pressure|positive pressure', 'splints the airways|prevents collapse', 'prolonged expiration|slows breathing', 'reduces air trapping', 'forward lean', 'arms supported|fix the shoulder girdle', 'accessory muscles', 'diaphragm'] },

    { id: 'acbt', cue: 'Respiratory | Airway clearance',
      q: 'Describe the active cycle of breathing technique.',
      a: 'Three components cycled flexibly. Breathing control — relaxed tidal breathing at the patient’s own rate to rest between the more demanding parts. Thoracic expansion exercises — three to four deep breaths with an inspiratory hold, sometimes with percussion or vibrations, to get air behind secretions through collateral ventilation. Forced expiration technique — one or two huffs at different lung volumes followed by breathing control, to move secretions proximally without the airway collapse a hard cough causes.',
      key: ['breathing control|relaxed tidal breathing', 'thoracic expansion|deep breaths|inspiratory hold', 'collateral ventilation|air behind secretions', 'forced expiration|huff', 'different lung volumes', 'airway collapse'],
      teach: 'Teach the active cycle of breathing technique to a patient the way you would in clinic.' },

    { id: 'huff-vs-cough', cue: 'Respiratory | Airway clearance',
      q: 'Why teach a huff rather than a cough?',
      a: 'A huff keeps the glottis open, so intrathoracic pressure stays lower and the equal pressure point moves less far into the small airways. That means less dynamic airway collapse, less fatigue, less pain in post-surgical or rib fracture patients, and better secretion clearance for the same effort.',
      key: ['glottis open', 'lower pressure|less intrathoracic pressure', 'equal pressure point', 'less airway collapse', 'less fatigue|less pain'] },

    { id: 'postural-drainage', cue: 'Respiratory | Positioning',
      q: 'What is the principle of postural drainage, and what are the key precautions?',
      a: 'Position the affected bronchopulmonary segment so its bronchus points downward, letting gravity assist secretion movement toward the larger airways. Precautions and contraindications for head-down positions include raised intracranial pressure, recent haemoptysis, uncontrolled hypertension, severe reflux or recent meal, abdominal distension, unstable cardiovascular status, and recent oesophageal or head and neck surgery.',
      key: ['bronchus points downward|segment uppermost', 'gravity', 'intracranial pressure', 'haemoptysis', 'reflux|recent meal|aspiration', 'hypertension|cardiovascular instability'] },

    { id: 'oxygen-devices', cue: 'Respiratory | Oxygen',
      q: 'Compare nasal cannula, simple face mask, and Venturi mask.',
      a: 'Nasal cannula delivers roughly 1 to 6 litres per minute for about 24 to 44 percent oxygen, is comfortable and allows eating and talking, but the actual concentration varies with breathing pattern. A simple face mask runs 5 to 10 litres for about 35 to 60 percent and needs a minimum flow to flush carbon dioxide. A Venturi mask uses fixed colour-coded adaptors to deliver a precise, flow-independent concentration, which is why it is preferred in COPD patients at risk of carbon dioxide retention.',
      key: ['nasal cannula|1 to 6 litres|24|44 percent', 'varies|variable', 'simple mask|5 to 10 litres', 'minimum flow|flush carbon dioxide', 'Venturi|fixed|precise', 'COPD|carbon dioxide retention'] },

    { id: 'spo2-target', cue: 'Respiratory | Oxygen',
      q: 'What oxygen saturation targets do you work to, and why is COPD different?',
      a: 'Generally 94 to 98 percent for most acutely unwell adults. In patients at risk of hypercapnic respiratory failure, typically COPD, the target is 88 to 92 percent, because excess oxygen worsens ventilation-perfusion matching and can suppress the hypoxic drive, raising carbon dioxide. Desaturation of 4 percent or more, or below 88 percent, during exercise is generally a reason to stop and reassess.',
      key: ['94|98 percent', '88|92|COPD', 'hypercapnic|carbon dioxide retention', 'ventilation perfusion|hypoxic drive', 'stop|4 percent drop|below 88'] },

    { id: 'wells-dvt', cue: 'Vascular | DVT',
      q: 'What clinical features raise your suspicion of a deep vein thrombosis?',
      a: 'Unilateral calf or thigh swelling, often with more than 3 centimetres of circumference difference, localised tenderness along the deep venous system, pitting oedema, warmth and redness, dilated superficial veins, and recent immobilisation, surgery, malignancy, or long travel. Use the Wells score and refer for medical assessment and imaging — do not massage or exercise the limb.',
      key: ['unilateral swelling|calf swelling', '3 centimetres|circumference difference', 'tenderness|calf pain', 'warmth|redness|erythema', 'immobilisation|surgery|malignancy', 'Wells score', 'refer|do not massage|stop treatment'] },

    { id: 'pe-signs', cue: 'Vascular | PE',
      q: 'What would make you suspect a pulmonary embolism?',
      a: 'Sudden onset shortness of breath, pleuritic chest pain, tachycardia, tachypnoea, hypoxaemia, anxiety or a sense of doom, haemoptysis, and often a background of DVT risk factors. This is a medical emergency — stop treatment, sit the patient up, give oxygen if available and within your scope, and call for emergency medical help.',
      key: ['sudden shortness of breath|acute dyspnoea', 'pleuritic chest pain', 'tachycardia', 'tachypnoea', 'hypoxaemia|desaturation', 'haemoptysis', 'emergency|call for help|stop treatment'] },

    { id: 'chest-palpation', cue: 'Respiratory | Assessment',
      q: 'What do you gain from chest palpation and percussion?',
      a: 'Palpation assesses chest expansion symmetry, tactile fremitus, surgical emphysema, tenderness, and tracheal position. Percussion gives resonance normally, hyperresonance over trapped air such as a pneumothorax or emphysema, and dullness over consolidation, collapse, or pleural effusion.',
      key: ['expansion|symmetry', 'tactile fremitus', 'tracheal position', 'resonant|normal', 'hyperresonant|pneumothorax|air trapping', 'dull|consolidation|effusion|collapse'] },

    { id: 'ventilation-perfusion', cue: 'Respiratory | Physiology',
      q: 'How does body position affect ventilation and perfusion in an adult, and why does that matter clinically?',
      a: 'In the upright adult both ventilation and perfusion are greater at the bases because of gravity, and perfusion increases more steeply than ventilation, so the ventilation-perfusion ratio is higher at the apices. In side lying the dependent lung gets more perfusion and, in a spontaneously breathing adult, more ventilation too. So positioning the good lung down usually improves oxygenation in unilateral lung disease — the opposite of the rule in infants.',
      key: ['gravity dependent|bases', 'perfusion greater at the base', 'ventilation perfusion ratio', 'dependent lung', 'good lung down', 'opposite in infants|reversed in children'] },

    { id: 'orthostatic', cue: 'Vitals | Mobilisation',
      q: 'How do you identify and manage orthostatic hypotension?',
      a: 'A drop of 20 millimetres of mercury or more in systolic pressure, or 10 or more diastolic, within three minutes of standing, often with dizziness, blurred vision, pallor or syncope. Manage it with a graded change of position, ankle pumps and isometrics before standing, compression garments and an abdominal binder, adequate hydration, tilt table progression, and never leaving the patient unsupported during the transition.',
      key: ['20 systolic|10 diastolic', 'within three minutes|on standing', 'dizziness|light headed|syncope', 'graded|slow position change', 'ankle pumps|isometrics', 'compression|abdominal binder', 'tilt table', 'hydration'] }

  ]
});
