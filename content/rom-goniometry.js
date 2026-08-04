PTV.registerDeck({
  id: 'rom',
  title: 'ROM Norms & Goniometry',
  category: 'Musculoskeletal',
  cards: [
    { id:'sh-flex', tags:['shoulder'],
      q:'Normal AAOS range for shoulder flexion, and where do the goniometer arms go?',
      a:'0–180°. Axis at the acromion process; stationary arm along the midaxillary line of the trunk; moving arm along the lateral midline of the humerus toward the lateral epicondyle.',
      key:['180','acromion','midaxillary|trunk|lateral midline of trunk','humerus|lateral epicondyle'] },

    { id:'sh-abd', tags:['shoulder'],
      q:'Normal range for shoulder abduction, and what must happen at the humerus to reach full range?',
      a:'0–180°. The humerus must externally rotate so the greater tubercle clears the acromion.',
      key:['180','external rotation','greater tubercle','clear|acromion'] },

    { id:'sh-rot', tags:['shoulder'],
      q:'Normal shoulder external and internal rotation, measured at 90° of abduction?',
      a:'External rotation 0–90°, internal rotation 0–70°.',
      key:['external rotation 90|90 external','internal rotation 70|70 internal'] },

    { id:'sh-ext', tags:['shoulder'],
      q:'Normal shoulder extension?',
      a:'0–60°.',
      key:['60'] },

    { id:'elbow', tags:['elbow'],
      q:'Normal elbow flexion range and its normal end-feel?',
      a:'0–150° of flexion. End-feel is soft — tissue approximation of the forearm and biceps.',
      key:['150','soft','tissue approximation|muscle bulk|biceps'] },

    { id:'elbow-ext-endfeel', tags:['elbow','end-feel'],
      q:'What is the normal end-feel for elbow extension, and why?',
      a:'Hard, or bony — the olecranon process contacts the olecranon fossa.',
      key:['hard|bony|bone on bone','olecranon'] },

    { id:'forearm', tags:['forearm'],
      q:'Normal forearm pronation and supination?',
      a:'Pronation is 0–80° and supination is 0–80°.',
      key:['pronation 80|80 pronation','supination 80|80 supination'] },

    { id:'wrist', tags:['wrist'],
      q:'Normal wrist flexion, extension, radial deviation, and ulnar deviation?',
      a:'Flexion 0–80°, extension 0–70°, radial deviation 0–20°, ulnar deviation 0–30°.',
      key:['flexion 80','extension 70','radial 20','ulnar 30'] },

    { id:'hip-sagittal', tags:['hip'],
      q:'Normal hip flexion and extension?',
      a:'Flexion 0–120° with the knee bent, extension 0–30°.',
      key:['flexion 120','extension 30','knee flexed|knee bent'] },

    { id:'hip-frontal', tags:['hip'],
      q:'Normal hip abduction, adduction, and both rotations?',
      a:'Abduction 0–45°, adduction 0–30°, internal rotation 0–45°, external rotation 0–45°.',
      key:['abduction 45','adduction 30','rotation 45'] },

    { id:'knee', tags:['knee'],
      q:'Normal knee flexion range, and what limits it?',
      a:'0–135°. It is limited by soft-tissue approximation between the calf and the posterior thigh — a soft end-feel.',
      key:['135','soft','tissue approximation|calf|posterior thigh'] },

    { id:'ankle', tags:['ankle'],
      q:'Normal ankle dorsiflexion and plantarflexion, and how does knee position change dorsiflexion?',
      a:'Dorsiflexion 0–20°, plantarflexion 0–50°. Dorsiflexion is greater with the knee flexed because that slackens the gastrocnemius.',
      key:['dorsiflexion 20','plantarflexion 50','knee flexed|knee bent','gastrocnemius|gastroc'] },

    { id:'subtalar', tags:['ankle'],
      q:'Normal subtalar inversion and eversion?',
      a:'Inversion 0–35°, eversion 0–15°.',
      key:['inversion 35','eversion 15'] },

    { id:'cervical', tags:['spine'],
      q:'Normal cervical flexion, extension, side-bending, and rotation?',
      a:'Flexion 0–45°, extension 0–45°, side-bending 0–45°, rotation 0–60°.',
      key:['flexion 45','extension 45','side bending 45|lateral flexion 45','rotation 60'] },

    { id:'lumbar', tags:['spine'],
      q:'Normal thoracolumbar flexion, extension, side-bending, and rotation?',
      a:'Flexion 0–80°, extension 0–25°, side-bending 0–35°, rotation 0–45°.',
      key:['flexion 80','extension 25','side bending 35|lateral flexion 35','rotation 45'] },

    { id:'endfeel-normal', tags:['end-feel'],
      q:'Name the three normal (physiologic) end-feels and give an example of each.',
      a:'Soft — tissue approximation, like knee flexion. Firm — capsular or muscular stretch, like shoulder external rotation or a hamstring stretch. Hard — bone on bone, like elbow extension.',
      key:['soft','tissue approximation','firm','capsular|muscular stretch|capsule','hard|bony','bone on bone|elbow extension'] },

    { id:'endfeel-abnormal', tags:['end-feel'],
      q:'Name four abnormal (pathologic) end-feels and what each suggests.',
      a:'Empty — the patient stops you from pain before any resistance, suggests acute inflammation, a fracture, or a tumour. Springy block — a rebound, suggests a meniscal or labral tear. Boggy — a soft mushy stop, suggests joint effusion. Muscle spasm — a sudden guarded stop, suggests instability or acute injury.',
      key:['empty','pain|inflammation|fracture|tumor','springy block|springy','meniscus|meniscal|labral|loose body','boggy|mushy','effusion|edema|swelling','spasm','guarding|instability|acute'] },

    { id:'capsular-shoulder', tags:['shoulder','capsular'],
      q:'What is the capsular pattern of the glenohumeral joint?',
      a:'External rotation is lost most, then abduction, then internal rotation.',
      key:['external rotation','abduction','internal rotation'] },

    { id:'capsular-hip-knee', tags:['hip','knee','capsular'],
      q:'What are the capsular patterns of the hip and the knee?',
      a:'Hip — internal rotation, flexion, abduction, and extension are limited most (internal rotation is the classic first loss). Knee — flexion is lost far more than extension.',
      key:['hip internal rotation|internal rotation','flexion','knee flexion','more than extension|greater than extension|flexion over extension'] },

    { id:'arom-vs-prom', tags:['exam'],
      q:'AROM is painful and limited but PROM is full and pain-free. What does that pattern point to?',
      a:'A contractile problem — muscle or tendon — rather than a joint or capsular restriction. The inert structures are fine because passive motion is clean.',
      key:['contractile','muscle|tendon','inert structures|not joint|not capsular|inert'] },

    { id:'goniometer-error', tags:['exam'],
      q:'Name three ways to improve the reliability of a goniometric measurement.',
      a:'Use the same therapist across sessions, use consistent bony landmarks and patient positioning, and stabilise the proximal segment to prevent substitution.',
      key:['same therapist|same tester|same examiner','landmark|position|consistent positioning','stabiliz|stabilis|prevent substitution'] },

    { id:'oa-vs-strain', tags:['exam'],
      q:'What does it mean when both AROM and PROM are limited in the same direction by the same amount?',
      a:'It points to an inert or joint restriction — capsular tightness, arthritis, or effusion — rather than a muscle problem.',
      key:['inert|joint|capsular','arthritis|capsule|effusion|adhesion'] }
  ]
});
