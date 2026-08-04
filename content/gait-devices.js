PTV.registerDeck({
  id: 'gait',
  title: 'Gait, Devices & Transfers',
  category: 'Functional Mobility',
  cards: [
    { id:'cycle-phases', tags:['gait cycle'],
      q:'Name the eight Rancho Los Amigos phases of the gait cycle in order.',
      a:'Stance — initial contact, loading response, midstance, terminal stance, pre-swing. Swing — initial swing, midswing, terminal swing.',
      key:['initial contact','loading response','midstance|mid stance','terminal stance','pre swing|preswing','initial swing','midswing|mid swing','terminal swing'] },

    { id:'stance-swing', tags:['gait cycle'],
      q:'What percentage of the gait cycle is stance versus swing, and how much is double support?',
      a:'Stance is about 60 percent, swing about 40 percent. Double limb support takes up roughly 20 percent in two 10 percent periods, and it disappears entirely in running.',
      key:['60 stance|stance 60|60','40 swing|swing 40|40','double support 20|20|10 percent twice','running|disappears|absent in running'] },

    { id:'spatiotemporal', tags:['measurement'],
      q:'Define step length, stride length, and cadence, and give normal adult values.',
      a:'Step length is from initial contact of one foot to initial contact of the other, about 72 centimetres or 28 inches. Stride length is one full cycle, contact to contact of the same foot — about twice step length, 144 centimetres. Cadence is steps per minute, normally 100 to 120. Comfortable gait speed is around 1.2 to 1.4 metres per second.',
      key:['step one foot to other|opposite foot|contralateral','stride same foot|same foot|full cycle','twice|double the step','cadence steps per minute|steps per minute','100 to 120|100 120','1.2|1.4|1.2 to 1.4|meters per second'] },

    { id:'trendelenburg-gait', tags:['deviations'],
      q:'What is a Trendelenburg gait and what compensation usually accompanies it?',
      a:'Weak gluteus medius lets the pelvis drop on the swing side during stance on the weak leg. The common compensation is a compensated Trendelenburg — leaning the trunk laterally over the stance leg to move the centre of mass over the hip and reduce the demand.',
      key:['gluteus medius weak|gluteus medius','pelvis drop|hip drop','opposite side|swing side|contralateral','trunk lean|lateral lean|lean over stance|compensated'] },

    { id:'steppage', tags:['deviations'],
      q:'Describe steppage gait and its cause.',
      a:'Exaggerated hip and knee flexion in swing to clear a foot that will not dorsiflex, usually followed by a foot slap at initial contact. It comes from dorsiflexor weakness — foot drop, classically a common fibular nerve injury or an L4–L5 problem.',
      key:['excessive hip flexion|high step|exaggerated knee flexion|lift leg higher','clear the foot|toe clearance|clearance','foot slap|slap','dorsiflexor weakness|foot drop','common fibular|common peroneal|l4|l5'] },

    { id:'antalgic', tags:['deviations'],
      q:'What defines an antalgic gait?',
      a:'A shortened stance time on the painful limb, so the person spends less time bearing weight on it, and a correspondingly shortened step length on the opposite side. Velocity is usually reduced.',
      key:['shortened stance|decreased stance time|less time','painful|pain|involved limb','shorter step opposite|contralateral step|step length'] },

    { id:'circumduction', tags:['deviations'],
      q:'What is circumduction and why does it occur?',
      a:'The leg swings out in a lateral arc rather than passing straight through. It compensates for a functionally long limb in swing — from an extensor synergy or knee extensor spasticity, weak hip or knee flexors, or an inability to dorsiflex, so the foot cannot clear the ground.',
      key:['lateral arc|semicircle|swings out|circular','functionally long|leg too long|cannot shorten','weak hip flexion|weak knee flexion|extensor tone|spasticity','clearance|clear the ground|clear'] },

    { id:'genu-recurvatum', tags:['deviations'],
      q:'What causes genu recurvatum during stance?',
      a:'Quadriceps weakness with the person locking the knee back for stability, plantarflexion contracture or spasticity driving the knee posteriorly, or proprioceptive loss. It is a stability strategy but it stresses the posterior capsule over time.',
      key:['quadriceps weakness|quad weakness|weak quad','lock the knee|hyperextend for stability|stability','plantarflexion contracture|plantarflexor spasticity|plantarflex','proprioception|sensory loss','posterior capsule|joint stress|damage'] },

    { id:'device-stability', tags:['devices'],
      q:'Rank assistive devices from most to least stable.',
      a:'Parallel bars, then a standard walker, then a rolling walker, then axillary crutches, then forearm crutches, then a quad cane, then a straight cane. Stability trades off against speed and energy efficiency.',
      key:['parallel bars','walker','crutches','quad cane','straight cane|single point cane|cane','stability versus speed|trade off|less stable faster|energy'] },

    { id:'cane-height', tags:['devices'],
      q:'How do you fit a cane, and which side does it go on?',
      a:'Standing with the cane about 6 inches lateral to the foot, the handle should reach the greater trochanter, or the wrist crease with the arm at the side, giving 20 to 30 degrees of elbow flexion. The cane goes in the hand opposite the involved limb, and it advances with the involved limb.',
      key:['greater trochanter|wrist crease|ulnar styloid','20 to 30|20 30|elbow flexion','opposite side|contralateral|other hand','advances with involved|moves with involved|same time as involved'] },

    { id:'crutch-fit', tags:['devices'],
      q:'How do you fit axillary crutches, and what must you warn the patient about?',
      a:'The crutch pad sits 2 to 3 finger widths, about 2 inches, below the axilla with the crutch tips about 6 inches lateral and 2 inches anterior to the foot. Handgrips give 20 to 30 degrees of elbow flexion. Warn them never to lean on the axillary pad — sustained pressure can injure the radial nerve and cause crutch palsy.',
      key:['2 to 3 finger|two to three finger|2 inches below','below the axilla|axilla|armpit','20 to 30|elbow flexion','never lean|do not lean|no pressure in axilla|weight on hands','radial nerve|crutch palsy|nerve damage'] },

    { id:'gait-patterns', tags:['devices'],
      q:'Contrast a two-point, three-point, and four-point gait pattern.',
      a:'Four-point — one device then the opposite foot, four separate points, the most stable and slowest, needs both legs to bear weight. Two-point — device and opposite foot together, faster, still needs bilateral weight bearing. Three-point — both devices and the involved leg advance together, then the sound leg; used when one limb is non-weight-bearing.',
      key:['four point most stable|four point slow|4 point stable','two point together|2 point simultaneous|device and opposite together','three point non weight bearing|3 point nwb|non weight bearing','both crutches and involved|involved leg with devices'] },

    { id:'stairs', tags:['stairs'],
      q:'What is the rule for stairs with an assistive device, and why?',
      a:'Up with the good, down with the bad. Going up, the uninvolved leg leads because it must lift the body; going down, the involved leg and the device go first because the uninvolved leg controls the descent eccentrically.',
      key:['up with the good|good leg first up|uninvolved up','down with the bad|involved down|bad leg down','device with involved|crutches with bad','eccentric|control descent|lower the body|lifts the body'] },

    { id:'wb-status', tags:['precautions'],
      q:'Define the weight-bearing statuses from non-weight-bearing through full.',
      a:'Non-weight-bearing — no contact at all. Toe-touch or touch-down — the foot rests for balance only, no load. Partial — a specified portion, often 25 to 50 percent of body weight. Weight-bearing as tolerated — the patient decides based on pain. Full — no restriction.',
      key:['non weight bearing no contact|no weight|no contact','toe touch balance|touch down|balance only','partial percentage|25|50|percent of body weight','as tolerated patient|tolerated|patient determines','full no restriction|full'] },

    { id:'guarding', tags:['safety'],
      q:'Where do you stand when guarding a patient on stairs and on level ground?',
      a:'On level ground, stand slightly behind and to the involved side with one hand on the gait belt and one at the shoulder. On stairs, stand below the patient — behind them going up, in front of them going down — so you are always on the downhill side.',
      key:['behind and to the side|slightly behind|involved side','gait belt','below the patient|downhill|lower step','behind going up|in front going down'] },

    { id:'transfer-sequence', tags:['transfers'],
      q:'What are the key steps of a stand-pivot transfer to a wheelchair?',
      a:'Lock both brakes, move the footrests out of the way, position the chair at a slight angle toward the stronger side. Bring the patient forward to the edge of the surface with feet under the knees, apply the gait belt, count together, and have them push from the surface rather than pull on you. Pivot toward the stronger side and control the descent.',
      key:['lock brakes|brakes','footrest|leg rests|remove foot','angle|toward stronger side|position chair','scoot forward|edge of surface|forward in seat','feet back|under knees|feet position','gait belt','push from surface|push on armrest|do not pull on therapist','toward stronger|lead with strong'] },

    { id:'wheelchair-measure', tags:['wheelchair'],
      q:'How do you measure wheelchair seat width, depth, and back height?',
      a:'Seat width — widest point of the hips or thighs plus about 2 inches. Seat depth — posterior buttock to the popliteal fossa minus about 2 inches, so the seat does not press behind the knee. Back height — floor of the seat to the axilla minus about 4 inches, for a person who can propel themselves.',
      key:['hips widest plus 2|widest point plus 2|plus 2 inches','popliteal minus 2|buttock to popliteal|minus 2','axilla minus 4|subtract 4|4 inches below axilla'] },

    { id:'log-roll', tags:['precautions'],
      q:'What are lumbar spinal precautions after a fusion, and what technique do you teach for bed mobility?',
      a:'No bending, lifting, or twisting — often stated as no lifting over 8 to 10 pounds and no trunk rotation. Teach log rolling: keep the shoulders and pelvis moving as one unit, roll to the side, then push up with the arms while dropping the legs off the edge.',
      key:['no bending|no lifting|no twisting|bending lifting twisting','8 to 10 pounds|10 pounds|lifting limit','log roll|log rolling','shoulders and hips together|as one unit|shoulders and pelvis'] },

    { id:'hip-precautions', tags:['precautions'],
      q:'What are the precautions after a posterolateral total hip arthroplasty?',
      a:'No hip flexion past 90 degrees, no adduction past midline, and no internal rotation. Practically that means no low chairs or toilets, no crossing the legs, an abduction pillow in bed, and a raised seat with a reacher for dressing.',
      key:['no flexion past 90|90 degrees|flexion beyond 90','no adduction|past midline|crossing legs','no internal rotation|internal rotation','raised seat|abduction pillow|reacher|elevated toilet'] },

    { id:'gait-speed', tags:['measurement'],
      q:'What gait speed thresholds are clinically meaningful in older adults?',
      a:'Below about 0.4 metres per second predicts household ambulation only. Around 0.4 to 0.8 is limited community ambulation. Above 0.8 supports community ambulation, and above about 1.0 to 1.2 is close to normal. Roughly 1.2 metres per second is needed to cross a street in the signal time.',
      key:['0.4 household|household|0.4','0.8 community|limited community|0.8','1.0|1.2|normal','cross a street|crossing the street|crosswalk'] }
  ]
});
