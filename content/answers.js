/* answers.js — model answers + gradable key concepts, keyed by question id.
 *
 * Sourced from the ISSA Corrective Exercise textbook. A question listed here
 * gets auto-graded on what you actually said; anything absent falls back to
 * teach-back with a self-rating, so partial coverage is fine.
 *
 * `concepts[].any` holds the ways a point can legitimately be said out loud.
 * Add synonyms freely — a missing synonym reads as a wrong answer, which is
 * the one failure mode worth being generous about.
 */
window.PT_ANSWERS = {

  /* ── Introduction ─────────────────────────────────────── */

  'intro-q1': {
    answer:
      'A risk factor is any physical, psychological, or environmental factor ' +
      'that can increase a person’s likelihood of developing an injury or disease.',
    concepts: [
      { label: 'any physical, psychological, or environmental factor',
        any: ['physical', 'psychological', 'environmental'] },
      { label: 'increases likelihood of injury or disease',
        any: ['increase', 'increases', 'likelihood', 'more likely', 'chance', 'risk of'] },
      { label: 'of injury or disease',
        any: ['injury', 'disease', 'illness', 'getting hurt'] }
    ]
  },

  'intro-q2': {
    answer:
      'A lack of fitness, poor movement quality, and inadequate instruction in ' +
      'specific exercises such as the powerlifts and Olympic lifts.',
    concepts: [
      { label: 'lack of fitness',
        any: ['lack of fitness', 'not fit', 'unfit', 'poor fitness', 'low fitness', 'deconditioned'] },
      { label: 'poor movement quality',
        any: ['poor movement quality', 'movement quality', 'poor movement', 'bad mechanics', 'movement dysfunction'] },
      { label: 'inadequate instruction in specific lifts',
        any: ['inadequate instruction', 'poor instruction', 'lack of instruction', 'bad coaching',
              'poor coaching', 'not taught', 'inadequate coaching', 'no instruction'] }
    ]
  },

  'intro-q3': {
    answer:
      'Improve performance, restore performance, and reduce the risk of injury.',
    concepts: [
      { label: 'improve performance', any: ['improve performance', 'improve', 'enhance performance', 'better performance'] },
      { label: 'restore performance', any: ['restore performance', 'restore', 'regain', 'return to previous level', 'get back'] },
      { label: 'reduce injury risk', any: ['reduce injury', 'reduce the risk', 'injury risk', 'lower risk', 'prevent injury', 'less likely to get injured'] }
    ]
  },

  'intro-q4': {
    answer:
      'A health-care professional — such as a chiropractor, physical therapist, ' +
      'or athletic trainer — is licensed and qualified to use a hands-on approach ' +
      'with patients. A certified personal trainer is only qualified to teach ' +
      'exercise, so they should minimize hands-on therapy and limit coaching to ' +
      'verbal cues and minimal tactile feedback. A personal trainer is also not ' +
      'qualified to work with clients who have pain — those clients get referred out.',
    concepts: [
      { label: 'health-care professional is licensed for hands-on work',
        any: ['licensed', 'license', 'qualified', 'hands on', 'hands-on', 'manual therapy', 'touch the patient'] },
      { label: 'examples: chiropractor, PT, athletic trainer',
        any: ['chiropractor', 'physical therapist', 'athletic trainer', 'physiatrist'], optional: true },
      { label: 'trainer teaches exercise only — hands-off',
        any: ['teach exercise', 'only teach', 'hands off', 'hands-off', 'not licensed', 'not qualified', 'minimize'] },
      { label: 'trainer limited to verbal cues / minimal tactile feedback',
        any: ['verbal cues', 'verbal', 'tactile feedback', 'minimal tactile', 'cueing'] },
      { label: 'clients in pain get referred out',
        any: ['refer', 'referral', 'pain', 'send them to'], optional: true }
    ]
  },

  'intro-q5': {
    answer:
      'A motor program is a relatively automatic movement pattern produced by the ' +
      'nervous system. Making a permanent change to one takes months.',
    concepts: [
      { label: 'a relatively automatic movement pattern',
        any: ['automatic', 'relatively automatic', 'subconscious', 'habitual', 'pattern'] },
      { label: 'produced by the nervous system',
        any: ['nervous system', 'brain', 'neural', 'central nervous system'] },
      { label: 'permanent change takes months',
        any: ['months', 'month', 'several months', 'long time'] }
    ]
  },

  'intro-q6': {
    answer:
      'To improve movement in order to enrich a person’s life or sport — ' +
      'identifying the complex factors behind poor movement patterns and ' +
      'correcting them with the simplest methods possible.',
    concepts: [
      { label: 'improve movement',
        any: ['improve movement', 'better movement', 'move better', 'improve how they move'] },
      { label: 'to enrich the person’s life or sport',
        any: ['enrich', 'quality of life', 'life or sport', 'their life', 'sport', 'daily life'] },
      { label: 'correct poor movement patterns with the simplest methods',
        any: ['simplest', 'simple', 'poor movement patterns', 'correct them', 'least complex'], optional: true }
    ]
  },

  /* ── Unit 1 · Skeletal System ─────────────────────────── */

  'unit-1-q1': {
    answer:
      'Five primary functions: movement (bones form joints that allow motion), ' +
      'structure and support, protection of essential organs such as the brain, ' +
      'spinal cord, heart and lungs, calcium storage, and blood cell production ' +
      'in the marrow. Importantly, these functions compete with one another — ' +
      'movement favours a lighter skeleton, while strength and protection favour ' +
      'a heavier one.',
    concepts: [
      { label: 'movement — bones form joints', any: ['movement', 'motion', 'joints', 'move'] },
      { label: 'structure / support', any: ['structure', 'support', 'framework', 'scaffolding'] },
      { label: 'protection of organs', any: ['protection', 'protect', 'organs', 'brain', 'spinal cord', 'heart', 'lungs'] },
      { label: 'calcium storage', any: ['calcium', 'mineral storage', 'minerals', 'storehouse'] },
      { label: 'blood cell production', any: ['blood cell', 'blood cells', 'blood production', 'marrow', 'bone marrow', 'makes blood'] },
      { label: 'these functions compete with each other',
        any: ['compete', 'competing', 'trade off', 'tradeoff', 'against each other', 'conflict'], optional: true }
    ]
  },

  'unit-1-q2': {
    answer:
      'Cervical 7, thoracic 12, lumbar 5, sacrum 5 (fused), and coccyx 4 (fused). ' +
      'That is 33 vertebrae in total, but only 24 move independently.',
    concepts: [
      { label: 'cervical — 7', any: ['cervical 7', 'cervical seven', '7 cervical', 'seven cervical'] },
      { label: 'thoracic — 12', any: ['thoracic 12', 'thoracic twelve', '12 thoracic', 'twelve thoracic'] },
      { label: 'lumbar — 5', any: ['lumbar 5', 'lumbar five', '5 lumbar', 'five lumbar'] },
      { label: 'sacrum — 5, fused', any: ['sacrum 5', 'sacrum five', 'sacral 5', 'sacral five', '5 sacral', 'sacrum'] },
      { label: 'coccyx — 4, fused', any: ['coccyx 4', 'coccyx four', '4 coccyx', 'tailbone', 'coccyx'] },
      { label: '33 total, only 24 move independently',
        any: ['33', '24', 'thirty three', 'twenty four'], optional: true }
    ]
  },

  'unit-1-q3': {
    answer: 'Facet joints — the spaces between the bony protrusions of two adjacent vertebrae.',
    concepts: [
      { label: 'facet joints', any: ['facet joint', 'facet joints', 'facet', 'facets', 'zygapophyseal'] }
    ]
  },

  'unit-1-q4': {
    answer: 'Bone can grow, repair, and remodel.',
    concepts: [
      { label: 'growth', any: ['grow', 'growth', 'growing'] },
      { label: 'repair', any: ['repair', 'heal', 'healing', 'fix itself'] },
      { label: 'remodeling', any: ['remodel', 'remodeling', 'remodelling', 'change shape'] }
    ]
  },

  'unit-1-q5': {
    answer:
      'Compact (cortical) bone — the hard, dense outer layer, about 80% of skeletal ' +
      'mass — and spongy (trabecular or cancellous) bone, the light porous inner ' +
      'layer. If bone were entirely compact it would be too heavy for efficient ' +
      'movement; if it were entirely spongy it would not be strong enough.',
    concepts: [
      { label: 'compact (cortical) bone', any: ['compact', 'cortical'] },
      { label: 'spongy (trabecular / cancellous) bone', any: ['spongy', 'trabecular', 'cancellous'] },
      { label: 'all compact would be too heavy to move efficiently',
        any: ['too heavy', 'heavy', 'weight', 'hard to move'] },
      { label: 'all spongy would not be strong enough',
        any: ['not strong', 'too weak', 'weak', 'lack strength', 'not enough strength'] }
    ]
  },

  'unit-1-q6': {
    answer:
      'They strengthen the bone in that region, and they provide a greater contact ' +
      'surface for muscles to attach.',
    concepts: [
      { label: 'strengthen the bone in that region', any: ['strengthen', 'stronger', 'strength', 'reinforce'] },
      { label: 'greater surface for muscle attachment',
        any: ['attachment', 'attach', 'contact surface', 'surface area', 'muscles attach', 'more area'] }
    ]
  },

  'unit-1-q7': {
    answer:
      'Yes. The periosteum — the outer covering of bone — contains pain-sensitive ' +
      'nerve endings called nociceptors. The endosteum lining the inside contains ' +
      'them as well.',
    concepts: [
      { label: 'yes, bone can signal pain', any: ['yes', 'they can', 'it can', 'bone can'] },
      { label: 'the periosteum', any: ['periosteum', 'periosteal'] },
      { label: 'via nociceptors / pain-sensitive nerve endings',
        any: ['nociceptor', 'nociceptors', 'nerve endings', 'pain sensitive', 'pain receptors'], optional: true }
    ]
  },

  'unit-1-q8': {
    answer:
      'Hyaline, fibrocartilage, and elastic cartilage. Hyaline is the most ' +
      'widespread in the body — it appears as articular cartilage at the ends of ' +
      'bones in freely moving joints.',
    concepts: [
      { label: 'hyaline', any: ['hyaline', 'hyaline cartilage'] },
      { label: 'fibrocartilage', any: ['fibrocartilage', 'fibro cartilage', 'fibrous cartilage'] },
      { label: 'elastic', any: ['elastic', 'elastic cartilage'] },
      { label: 'hyaline is the most widespread', any: ['hyaline is the most', 'most widespread', 'most common'] }
    ]
  },

  'unit-1-q9': {
    answer:
      'Ligaments are 70% water. They attach bone to bone, passively stabilize and ' +
      'guide a joint, resist excess movement at a joint, and allow the brain to ' +
      'sense the position of the joint in space.',
    concepts: [
      { label: '70% water', any: ['70', 'seventy'] },
      { label: 'attach bone to bone', any: ['bone to bone', 'attach bone', 'connect bone', 'attaches bones'] },
      { label: 'passively stabilize and guide the joint',
        any: ['stabilize', 'stabilise', 'stability', 'guide', 'passively', 'passive'] },
      { label: 'resist excess movement at the joint',
        any: ['resist excess', 'resist', 'limit movement', 'restrict', 'prevent excess'] },
      { label: 'let the brain sense joint position (proprioception)',
        any: ['position', 'proprioception', 'proprioceptive', 'sense the joint', 'position in space', 'joint position'] }
    ]
  },

  'unit-1-q10': {
    answer:
      'Creep is a temporary deformation — the ligament stretches and then returns ' +
      'to its original shape, and it is not harmful. Laxity is a permanent ' +
      'deformation caused by repeatedly stretching a tissue at its end-range of ' +
      'elasticity. A lax ligament cannot regain its original shape, so the joint ' +
      'becomes loose and less stable, raising the risk of dislocation and ' +
      'osteoarthritis.',
    concepts: [
      { label: 'creep is temporary', any: ['temporary', 'temporarily', 'short term', 'reversible'] },
      { label: 'creep returns to original shape', any: ['returns', 'return to', 'goes back', 'original shape', 'bounces back', 'recovers'] },
      { label: 'laxity is permanent', any: ['permanent', 'permanently', 'not reversible', 'irreversible'] },
      { label: 'laxity comes from excessive / repeated end-range stretching',
        any: ['excessive', 'repeated', 'over stretched', 'overstretched', 'end range', 'too much stretch'] },
      { label: 'laxity leaves the joint loose / unstable',
        any: ['loose', 'unstable', 'instability', 'less stable', 'dislocation'] }
    ]
  },

  'unit-1-q11': {
    answer:
      'Both are connective tissue; both draw their strength primarily from type I ' +
      'collagen fibers; both resist excess tension and movement at the joint; and ' +
      'both are innervated, so they can trigger protective reflex contractions of ' +
      'the surrounding muscles.',
    concepts: [
      { label: 'both are connective tissue', any: ['connective tissue', 'connective'] },
      { label: 'both get strength from type I collagen',
        any: ['type 1 collagen', 'type one collagen', 'collagen', 'type i collagen'] },
      { label: 'both resist excess tension / movement at the joint',
        any: ['resist', 'excess tension', 'tension', 'limit movement', 'restrict movement'] },
      { label: 'both are innervated and can trigger reflex muscle contraction',
        any: ['innervated', 'nerves', 'nerve', 'reflex', 'reflexive', 'nervous system'] }
    ]
  }
};
