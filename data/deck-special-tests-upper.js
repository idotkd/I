registerDeck({
  id: 'st-upper',
  name: 'Special Tests — Upper Quarter',
  short: 'Tests: Upper',
  cards: [

    { id: 'neer', cue: 'Shoulder | Impingement',
      q: 'Describe the Neer impingement test — position, action, and what a positive means.',
      a: 'Patient sitting. Stabilise the scapula, internally rotate the arm, then passively elevate it into full flexion. Pain in the anterolateral shoulder is positive, suggesting subacromial impingement of supraspinatus and the long head of biceps.',
      key: ['passive', 'flexion|elevation', 'internal rotation', 'scapula stabilised|stabilize the scapula|scapular stabilisation', 'subacromial|impingement', 'pain'] },

    { id: 'hawkins', cue: 'Shoulder | Impingement',
      q: 'Describe the Hawkins-Kennedy test.',
      a: 'Passively flex the shoulder to 90 degrees with the elbow flexed to 90 degrees, then passively internally rotate the shoulder. Pain is positive for subacromial impingement, driving the greater tuberosity under the coracoacromial ligament.',
      key: ['90|ninety', 'flexion|forward flexed', 'elbow', 'internal rotation', 'subacromial|impingement', 'pain'],
      note: 'Hawkins is generally the more sensitive impingement test; Neer is a little more specific. Neither is definitive alone — cluster them.' },

    { id: 'emptycan', cue: 'Shoulder | Supraspinatus',
      q: 'Describe the empty can (Jobe) test.',
      a: 'Abduct the arm to 90 degrees in the scapular plane, internally rotate so the thumb points down, then apply downward resistance. Pain or weakness suggests supraspinatus pathology or suprascapular nerve involvement.',
      key: ['90|ninety', 'abduction', 'scapular plane|scaption', 'internal rotation|thumb down', 'resistance|resisted', 'supraspinatus', 'weakness|pain'] },

    { id: 'fullcan', cue: 'Shoulder | Supraspinatus',
      q: 'How does the full can test differ from the empty can, and why does it matter?',
      a: 'Full can uses external rotation with the thumb up rather than internal rotation with the thumb down, at 90 degrees of scaption against resistance. It tests supraspinatus with less deltoid substitution and less impingement pain, so it is often better tolerated and more specific to true weakness.',
      key: ['external rotation|thumb up', 'scaption|scapular plane', 'supraspinatus', 'less pain|better tolerated|less impingement'] },

    { id: 'droparm', cue: 'Shoulder | Rotator cuff tear',
      q: 'Describe the drop arm test.',
      a: 'Passively abduct the arm to 90 degrees or higher, then ask the patient to lower it slowly to the side. If the arm drops suddenly or they cannot control the descent, the test is positive for a full-thickness rotator cuff tear, usually supraspinatus.',
      key: ['abduction|abducted', '90|ninety', 'lower slowly|controlled descent', 'drops|cannot control', 'full thickness|complete tear', 'supraspinatus|rotator cuff'],
      note: 'High specificity, low sensitivity — a positive is meaningful, a negative rules little out.' },

    { id: 'liftoff', cue: 'Shoulder | Subscapularis',
      q: 'Describe the lift-off test and what it isolates.',
      a: 'Place the dorsum of the hand on the lower back in internal rotation and extension, then ask the patient to lift the hand away from the back. Inability to lift off, or lifting only by extending the elbow or shoulder, is positive for subscapularis.',
      key: ['dorsum|back of hand', 'lumbar|low back', 'internal rotation', 'lift away|lift off', 'subscapularis'] },

    { id: 'bellypress', cue: 'Shoulder | Subscapularis',
      q: 'When would you choose the belly press over the lift-off test?',
      a: 'When the patient lacks the internal rotation and extension range to get the hand behind the back, or it is painful. The patient presses the palm into the abdomen while keeping the elbow forward; the elbow dropping back or the wrist flexing indicates subscapularis weakness.',
      key: ['limited internal rotation|lacks range|painful', 'palm|hand on abdomen|belly', 'elbow forward', 'subscapularis'] },

    { id: 'speeds', cue: 'Shoulder | Biceps',
      q: 'Describe Speed’s test.',
      a: 'With the shoulder flexed to about 90 degrees, elbow extended and forearm supinated, resist further shoulder flexion. Pain in the bicipital groove is positive for long head of biceps tendinopathy, and it may also implicate a SLAP lesion.',
      key: ['90|ninety', 'shoulder flexion', 'elbow extended', 'supination|supinated', 'resisted|resistance', 'bicipital groove|biceps', 'pain'] },

    { id: 'yergason', cue: 'Shoulder | Biceps',
      q: 'Describe Yergason’s test.',
      a: 'With the elbow flexed to 90 degrees and the forearm pronated, resist supination and external rotation as the patient actively supinates. Pain in the bicipital groove suggests long head of biceps tendinopathy; a palpable snap suggests transverse humeral ligament laxity with tendon subluxation.',
      key: ['elbow 90|elbow flexed', 'pronated|pronation', 'resisted supination', 'external rotation', 'bicipital groove|biceps', 'transverse humeral ligament|subluxation'] },

    { id: 'obrien', cue: 'Shoulder | SLAP',
      q: 'Describe O’Brien’s active compression test.',
      a: 'Flex the shoulder to 90 degrees, adduct 10 to 15 degrees, and fully internally rotate so the thumb points down. Resist downward force. Repeat in full supination with the palm up. Deep pain that is worse thumb-down and relieved palm-up is positive for a SLAP lesion; pain localised on top of the shoulder points to the AC joint.',
      key: ['90|ninety', 'adduction|adducted', 'internal rotation|thumb down', 'supination|palm up', 'downward force|resistance', 'SLAP|labral', 'AC joint|acromioclavicular'] },

    { id: 'apprehension', cue: 'Shoulder | Instability',
      q: 'Describe the apprehension and relocation tests.',
      a: 'Supine, abduct the shoulder to 90 degrees and externally rotate. Apprehension, guarding, or a sense the shoulder will dislocate is positive for anterior instability. Then apply a posterior force on the humeral head — if apprehension resolves, the relocation test confirms anterior instability.',
      key: ['supine', '90|ninety', 'abduction', 'external rotation', 'apprehension|guarding', 'anterior instability', 'posterior force|posteriorly directed'] },

    { id: 'sulcus', cue: 'Shoulder | Instability',
      q: 'What does a positive sulcus sign indicate?',
      a: 'With the arm relaxed at the side, apply a downward traction force on the humerus. A visible depression or sulcus below the acromion indicates inferior glenohumeral instability, often part of multidirectional instability.',
      key: ['downward|traction|inferior pull', 'sulcus|depression|indentation', 'acromion', 'inferior instability|multidirectional'] },

    { id: 'crossbody', cue: 'Shoulder | AC joint',
      q: 'Describe the cross-body adduction test.',
      a: 'Flex the shoulder to 90 degrees, then passively adduct the arm horizontally across the chest. Pain localised to the acromioclavicular joint is positive for AC joint pathology.',
      key: ['90|ninety', 'horizontal adduction|across the body|cross body', 'acromioclavicular|AC joint', 'pain'] },

    { id: 'spurling', cue: 'Cervical | Radiculopathy',
      q: 'Describe the Spurling test.',
      a: 'Sitting, side-bend and extend the cervical spine toward the symptomatic side, then apply gentle axial compression through the head. Reproduction of radicular pain, numbness, or tingling down the arm is positive for cervical nerve root compression.',
      key: ['side bend|lateral flexion', 'extension', 'toward the symptomatic|ipsilateral|same side', 'axial compression|overpressure', 'radicular|down the arm|dermatomal', 'nerve root'],
      note: 'Very specific, not sensitive. Stop at the first reproduction of symptoms — do not keep loading.' },

    { id: 'distraction', cue: 'Cervical | Radiculopathy',
      q: 'What does the cervical distraction test tell you?',
      a: 'With the patient supine, grasp under the chin and occiput and apply an upward distraction force of roughly 14 kilograms. Relief of radicular symptoms is positive, supporting nerve root compression as the source.',
      key: ['supine', 'distraction|traction|upward force', 'chin|occiput', 'relief|reduction of symptoms', 'nerve root|radicular'] },

    { id: 'ulnt', cue: 'Cervical | Neurodynamics',
      q: 'What is the upper limb tension test 1 assessing, and what is the sequence?',
      a: 'It biases the median nerve. Sequence is scapular depression, shoulder abduction to about 110 degrees, forearm supination, wrist and finger extension, shoulder external rotation, then elbow extension. Reproduction of the patient’s symptoms that changes with contralateral cervical side-bending indicates neural mechanosensitivity.',
      key: ['median nerve', 'scapular depression', 'abduction', 'supination', 'wrist extension|finger extension', 'external rotation', 'elbow extension', 'side bend|structural differentiation'] },

    { id: 'roos', cue: 'Shoulder | TOS',
      q: 'Describe the Roos test, also called EAST.',
      a: 'Both arms in the 90-90 surrender position, externally rotated, opening and closing the hands for three minutes. Reproduction of heaviness, numbness, or the inability to continue is positive for thoracic outlet syndrome.',
      key: ['90 90|surrender position', 'external rotation', 'open and close|clench', 'three minutes|3 minutes', 'thoracic outlet|TOS', 'heaviness|numbness|fatigue'] },

    { id: 'phalen', cue: 'Wrist | Median nerve',
      q: 'Describe Phalen’s test and its reverse.',
      a: 'Hold maximal wrist flexion with the backs of the hands pressed together for 60 seconds. Tingling or numbness in the median distribution — thumb, index, middle, and lateral half of the ring finger — is positive for carpal tunnel syndrome. Reverse Phalen’s uses sustained wrist extension in a prayer position.',
      key: ['wrist flexion', '60 seconds|one minute', 'tingling|paraesthesia|numbness', 'median', 'thumb|index|middle', 'carpal tunnel'] },

    { id: 'tinel-wrist', cue: 'Wrist | Median nerve',
      q: 'How do you perform Tinel’s sign at the wrist?',
      a: 'Tap lightly over the median nerve at the carpal tunnel, just distal to the wrist crease. Tingling radiating into the median nerve distribution is positive, suggesting nerve irritation or regeneration.',
      key: ['tap|percussion', 'median nerve', 'carpal tunnel|wrist crease', 'tingling|paraesthesia', 'distal|radiating'] },

    { id: 'finkelstein', cue: 'Wrist | Tendinopathy',
      q: 'Describe Finkelstein’s test.',
      a: 'The patient makes a fist with the thumb tucked inside, then the examiner ulnarly deviates the wrist. Sharp pain over the radial styloid is positive for de Quervain’s tenosynovitis, affecting abductor pollicis longus and extensor pollicis brevis.',
      key: ['fist|thumb tucked', 'ulnar deviation', 'radial styloid', 'de Quervain', 'abductor pollicis longus|extensor pollicis brevis'] },

    { id: 'cozen', cue: 'Elbow | Tendinopathy',
      q: 'Describe Cozen’s test.',
      a: 'Stabilise the elbow with the forearm pronated and the wrist in slight extension, then resist wrist extension and radial deviation. Pain over the lateral epicondyle is positive for lateral epicondylalgia, implicating extensor carpi radialis brevis.',
      key: ['resisted wrist extension', 'pronation|pronated', 'radial deviation', 'lateral epicondyle', 'extensor carpi radialis brevis|ECRB'] },

    { id: 'mills', cue: 'Elbow | Tendinopathy',
      q: 'Describe Mills’ test.',
      a: 'With the elbow extended and forearm pronated, passively flex the wrist fully. Pain at the lateral epicondyle is positive for lateral epicondylalgia. It is the passive counterpart to Cozen’s resisted test.',
      key: ['passive', 'wrist flexion', 'elbow extended', 'pronated|pronation', 'lateral epicondyle'] },

    { id: 'valgus-elbow', cue: 'Elbow | Ligament',
      q: 'How do you test the ulnar collateral ligament of the elbow?',
      a: 'Position the elbow in about 20 to 30 degrees of flexion to unlock the olecranon from its fossa, stabilise the humerus, and apply a valgus force at the distal forearm. Increased gaping or pain medially is positive for ulnar collateral ligament laxity.',
      key: ['20|30 degrees|slight flexion', 'unlock olecranon|out of the fossa', 'valgus', 'medial', 'ulnar collateral|UCL', 'laxity|gapping|pain'] },

    { id: 'froment', cue: 'Hand | Ulnar nerve',
      q: 'What does Froment’s sign demonstrate?',
      a: 'Ask the patient to pinch a sheet of paper between the thumb and index finger while you pull it away. Compensatory flexion of the thumb IP joint, driven by flexor pollicis longus, indicates weakness of adductor pollicis and therefore ulnar nerve palsy.',
      key: ['paper|pinch', 'thumb', 'IP flexion|interphalangeal flexion', 'adductor pollicis', 'ulnar nerve', 'flexor pollicis longus'] },

    { id: 'allen', cue: 'Hand | Vascular',
      q: 'Describe the Allen test.',
      a: 'The patient clenches the fist while you occlude both the radial and ulnar arteries. They open the hand — it should look blanched. Release one artery and time refill. Failure to flush within about 5 seconds suggests inadequate supply from that vessel.',
      key: ['occlude|compress', 'radial artery', 'ulnar artery', 'clench|make a fist', 'release one', 'refill|flush|colour returns', '5 seconds|five seconds'] },

    { id: 'scaphoid', cue: 'Wrist | Fracture',
      q: 'Why is anatomical snuffbox tenderness clinically urgent?',
      a: 'It suggests a scaphoid fracture. The scaphoid has a retrograde blood supply entering distally, so a proximal pole fracture risks avascular necrosis and non-union. Initial x-rays are often negative, so a tender snuffbox is immobilised and re-imaged rather than cleared.',
      key: ['scaphoid', 'retrograde|distal blood supply', 'avascular necrosis|AVN', 'non union', 'x-ray negative|imaging normal', 'immobilise|splint|refer'] }

  ]
});
