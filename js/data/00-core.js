/* ============================================================
   Curriculum core — helpers + unit metadata
   Source: "Corrective Exercise Workbook and Study Guide" (Edition 1),
   study companion for the ISSA Corrective Exercise Specialist Program,
   Chad Waterbury, DPT. Questions are transcribed from the workbook.

   IMPORTANT: the model answers in this app were written to accompany the
   workbook questions using standard anatomy / kinesiology / corrective
   exercise references. They are NOT extracted from the ISSA textbook.
   Anything that depends on a number, list length or term specific to the
   textbook is tagged `verify: true` and surfaced in the UI so you can
   confirm it against the main text.
   ============================================================ */

window.CES = {
  units: [],
  questions: [],

  /* Define a unit. */
  unit(n, title, topics) {
    this.units.push({ n, title, topics: topics || [] });
  },

  /* Build a key point.
     k('Cervical — 7 vertebrae', 'cervical', '7|seven')
     Each argument after the label is a group of '|'-separated alternatives.
     The point is earned only if EVERY group has at least one alternative
     present in the spoken answer. */
  k(label, ...groups) {
    return { label, groups: groups.map(g => g.split('|').map(s => s.trim()).filter(Boolean)) };
  },

  /* Same as k(), but the point is a bonus: it counts toward credit when hit
     and is not held against you when missed. Used for extra detail that is
     good to know but not the core of the answer. */
  kb(label, ...groups) {
    const p = CES.k(label, ...groups);
    p.bonus = true;
    return p;
  },

  /* Register a question. */
  q(unit, id, question, answer, keys, opts) {
    this.questions.push(Object.assign({
      unit, id, question, answer, keys: keys || []
    }, opts || {}));
  },

  unitTitle(n) {
    const u = this.units.find(u => u.n === n);
    return u ? u.title : ('Unit ' + n);
  },
  unitLabel(n) {
    return (n === 0 ? 'Introduction' : 'Unit ' + n) + ' · ' + this.unitTitle(n);
  },
  byUnit(n) {
    return this.questions.filter(q => q.unit === n);
  }
};

/* ---- Units, in workbook order ---- */
CES.unit(0,  'What Is Corrective Exercise?', [
  'Plato Was Right', 'Benefits of Corrective Exercise', 'Target Audience', 'Corrective Exercise Defined'
]);
CES.unit(1,  'Skeletal System', [
  'The Human Skeleton', 'Skeletal Function & Structure', 'Bone Function & Structure',
  'Ligament Structure and Function', 'Creep, Laxity and Tears', 'Joint Capsule', 'Joints'
]);
CES.unit(2,  'Muscle and Fascia', [
  'The Muscular System', 'Muscle Attachments', 'Muscle Actions', 'The Roles of Muscle',
  'Skeletal Muscle Groups', 'Fascia'
]);
CES.unit(3,  'The Nervous System', [
  'Functions & Components', 'Nervous System Cells', 'PNS', 'CNS', 'Nerves',
  'Sensory Feedback', 'Interneurons', 'Basal Ganglia and Cerebellum', 'Neuroplasticity'
]);
CES.unit(4,  'Joint Actions', [
  'Anatomical Position', 'Anatomical Terms of Location', 'Planes of Movement',
  'Cervical Spine', 'Shoulder Girdle', 'Thoracic & Lumbar Spine', 'Hip', 'Knee',
  'Elbow', 'Wrist', 'Ankle/Foot'
]);
CES.unit(5,  'Movement', [
  'Balance', 'Sense of Balance', 'Motor Program', 'Motor Learning',
  'Closed-Loop Motor Control', 'Synaptic Plasticity', 'Open-Loop Motor Control'
]);
CES.unit(6,  'Preparing for the Client', [
  'Is Corrective Exercise Appropriate?', 'Red Flags', 'Medical vs Movement Pain',
  'Outcome Goal', 'Performance Goals', 'Quantifiable Functional Data'
]);
CES.unit(7,  'Create a Just Right Challenge', [
  'Make It Meaningful', 'Motivation', 'Autonomy', 'Belonging', 'Competence',
  'Feedback', 'How to Cue a Client', 'Capacity', 'Exercise Selection',
  'Loading and Movement Speed', 'Sets, Reps and Rest'
]);
CES.unit(8,  'Perform a Single-Joint Movement Analysis', [
  'Why Fewer Corrective Exercises Is Better', 'Concentric and Eccentric Phases',
  'Critical Events', 'Make a List of What You Saw', 'Develop a Hypothesis', 'Provide the Intervention'
]);
CES.unit(9,  'Perform an Upper Body Multi-Joint Movement Analysis', [
  'What Is "Functional"?', 'Arm Elevation', 'Scapulohumeral Rhythm', 'GH Stability and Mobility',
  'ST Stability and Mobility', 'Trunk Stability', 'Overhead Press Analysis'
]);
CES.unit(10, 'Perform a Lower Body Multi-Joint Movement Analysis', [
  'Complexities of Analyzing the Squat', 'Individualize the Squat', 'Critical Events',
  'Make a List of What You Saw', 'Develop a Hypothesis', 'Provide the Intervention'
]);
CES.unit(11, 'Restore Structural Alignment and Stability', [
  'Correct Breathing and Ribcage Alignment', 'Teach Your Client to Bear Down',
  'Align the Pelvis', 'Facilitate Trunk Stability', 'Facilitate Postural Stability'
]);
CES.unit(12, 'Restore Mobility Through Stability', [
  'Every Exercise Is a Test', 'Mobility / Stability Interplay', 'Proximal Stability, Distal Mobility',
  'Activation Exercises', 'Trunk and Pelvis', 'Hips/Pelvis', 'Feet', 'Scapular Activation',
  'Home Exercise Program', 'Customized Warm-Up'
]);
CES.unit(13, 'Soft Tissue Assessments and Correctives', [
  'Postural Assessment/Correction', 'Neck Correctives', 'Upper Body Correctives',
  'Lower Body Correctives', 'Anterior Hip Mobility', 'Overuse Injury'
]);
CES.unit(14, 'Key Terms', [
  'Glossary terms defined throughout the course textbook'
]);
