PTV.registerDeck({
  id: 'healing',
  title: 'Tissue Healing & Modalities',
  category: 'Foundations',
  cards: [
    { id:'phases', tags:['healing'],
      q:'Name the three phases of tissue healing, their rough timelines, and the goal of treatment in each.',
      a:'Inflammatory, day 0 to about day 6 — protect, control swelling and pain, keep motion pain-free. Proliferative or fibroplastic, day 3 to about week 3 — restore range and begin gentle loading to guide collagen. Maturation or remodelling, week 3 out to a year or more — progressive loading, strength, and return to function as collagen realigns along lines of stress.',
      key:['inflammatory|inflammation','0 to 6|first week|days','protect|control swelling|rest ice|pain control','proliferat|fibroplast|repair','3 days to 3 weeks|3 weeks|weeks','restore motion|gentle loading|range of motion','maturation|remodel','collagen align|lines of stress|progressive loading|strengthen'] },

    { id:'cardinal-signs', tags:['healing'],
      q:'Name the five cardinal signs of inflammation.',
      a:'Redness, heat, swelling, pain, and loss of function.',
      key:['redness|rubor|erythema','heat|calor|warmth','swelling|tumor|edema','pain|dolor','loss of function|functio laesa'] },

    { id:'sprain-grades', tags:['injury'],
      q:'Give the three grades of ligament sprain.',
      a:'Grade 1 — microscopic tearing, mild pain, no laxity on stress testing. Grade 2 — partial tear, more pain and swelling, some laxity but with a definite end-feel. Grade 3 — complete rupture, marked laxity with no end-feel, sometimes surprisingly little pain because the nerve endings are torn through.',
      key:['1 microscopic|mild|no laxity','2 partial|partial tear|some laxity|end feel present','3 complete|rupture|no end feel|marked laxity|gross instability'] },

    { id:'bone-healing', tags:['healing'],
      q:'Roughly how long does bone take to heal, and what factors delay it?',
      a:'Six to eight weeks for clinical union in a healthy adult, longer in the lower limb, with remodelling continuing for months. Delay comes from smoking, poor nutrition or protein deficiency, diabetes, NSAIDs and corticosteroids, advanced age, poor blood supply, infection, and inadequate immobilisation or excessive motion at the site.',
      key:['6 to 8 weeks|6 weeks|8 weeks','smoking|nicotine','nutrition|protein|diabetes','age|blood supply|vascular|infection','motion at the site|instability|immobilization|nsaid|steroid'] },

    { id:'cryo-stages', tags:['cryotherapy'],
      q:'What are the four sensory stages of cryotherapy, and how long do you apply ice?',
      a:'Cold, then burning, then aching, then numbness — the CBAN sequence. Numbness usually arrives at 10 to 15 minutes and that is the therapeutic endpoint; typical application is 10 to 20 minutes with a barrier over the skin.',
      key:['cold','burning','aching','numbness|analgesia|numb','10 to 20|15 minutes|10 to 15|20 minutes'] },

    { id:'cryo-effects', tags:['cryotherapy'],
      q:'What are the physiological effects of cryotherapy?',
      a:'Vasoconstriction reducing blood flow and oedema, decreased nerve conduction velocity giving analgesia, decreased metabolic rate limiting secondary hypoxic injury, and reduced muscle spasm. Note that it also temporarily reduces strength and proprioception, so do not send someone straight back onto the field after icing.',
      key:['vasoconstriction|reduces blood flow','edema|swelling','nerve conduction|analgesia|pain relief|numbing','metabolic rate|secondary injury|hypoxic','spasm','decreases strength|proprioception|not before activity'] },

    { id:'cryo-contra', tags:['cryotherapy'],
      q:'Name the contraindications to cryotherapy.',
      a:'Cold urticaria or cold hypersensitivity, Raynaud\'s phenomenon, cryoglobulinaemia, paroxysmal cold haemoglobinuria, impaired circulation or peripheral vascular disease, impaired sensation, and application over a regenerating peripheral nerve or an open wound in some protocols.',
      key:['cold urticaria|cold hypersensitivity|cold allergy','raynaud','cryoglobulinemia|cryoglobulinaemia|cryoglobulin','hemoglobinuria|haemoglobinuria','circulation|peripheral vascular|arterial','sensation|impaired sensation|anesthetic skin','regenerating nerve|peripheral nerve'] },

    { id:'heat-effects', tags:['thermotherapy'],
      q:'What are the effects of superficial heat, and how long do you apply it?',
      a:'Vasodilation and increased blood flow, increased tissue extensibility so it pairs well with stretching, decreased pain and muscle spasm, and increased metabolic rate. Apply for 15 to 20 minutes with layers of towelling; it reaches only about 1 to 2 centimetres deep.',
      key:['vasodilation|increased blood flow','extensibility|tissue elasticity|before stretch|stretching','pain|spasm','metabolic rate','15 to 20|20 minutes','1 to 2 cm|superficial|1 cm|2 centimeters'] },

    { id:'heat-contra', tags:['thermotherapy'],
      q:'When should you not use heat?',
      a:'Over acute inflammation or a fresh injury, over a DVT or thrombophlebitis, over a malignancy, over an area of impaired sensation or poor circulation, over an actively bleeding area, and with a patient who cannot report discomfort. Also avoid it over the abdomen in pregnancy.',
      key:['acute inflammation|acute injury|first 48|fresh injury','deep vein thrombosis|thrombophlebitis','malignancy|cancer|tumor','impaired sensation|poor circulation|arterial','bleeding|hemorrhage','cannot report|cognitive|unable to communicate'] },

    { id:'us-frequency', tags:['ultrasound'],
      q:'How do you choose between 1 MHz and 3 MHz ultrasound?',
      a:'1 megahertz penetrates deeper, roughly 3 to 5 centimetres, for structures like the hip or a thick posterior thigh. 3 megahertz is absorbed more superficially, roughly 1 to 2 centimetres, for tissue like the wrist, ankle, or a superficial tendon. Higher frequency means shallower penetration and faster heating.',
      key:['1 megahertz deep|1 mhz deep|deeper','3 to 5 cm|3 5 centimeters','3 megahertz superficial|3 mhz superficial|shallow','1 to 2 cm|1 2 centimeters','higher frequency less penetration|inverse|faster heating'] },

    { id:'us-duty', tags:['ultrasound'],
      q:'What is the difference between continuous and pulsed ultrasound?',
      a:'Continuous, a 100 percent duty cycle, produces thermal effects — increased tissue temperature and extensibility. Pulsed, typically 20 percent, minimises heat build-up and is used for non-thermal effects such as stimulating tissue repair through acoustic streaming and stable cavitation.',
      key:['continuous 100|100 percent|continuous thermal','thermal|heating|temperature','pulsed 20|20 percent|pulsed','non thermal|nonthermal','cavitation|acoustic streaming|tissue repair|healing'] },

    { id:'us-technique', tags:['ultrasound'],
      q:'Why must the sound head keep moving, and what is the BNR?',
      a:'Moving the head prevents hot spots and standing waves that could damage tissue and cause periosteal pain. BNR is the beam non-uniformity ratio — the peak intensity divided by the average. A lower BNR, ideally under 6 to 1, means a more even beam and less hot-spotting.',
      key:['hot spot|standing wave|uneven heating','periosteal pain|tissue damage|burn','beam non uniformity|bnr|peak to average','lower is better|6|under 6|even beam'] },

    { id:'us-contra', tags:['ultrasound'],
      q:'Name the contraindications to therapeutic ultrasound.',
      a:'Over a malignancy, over the pregnant uterus, over the eyes or reproductive organs, over a pacemaker or other implanted electronic device, over the heart, over a growing epiphyseal plate, over an area of active infection, over thrombophlebitis, and over the cervical ganglia or carotid sinus.',
      key:['malignancy|cancer|tumor','pregnant|pregnancy|uterus','eye|reproductive organ|testes','pacemaker|implanted device','epiphyseal plate|growth plate','thrombo|deep vein thrombosis|infection','carotid|cervical ganglia|heart'] },

    { id:'tens-modes', tags:['estim'],
      q:'Contrast conventional TENS with acupuncture-like TENS.',
      a:'Conventional, or high-rate, TENS uses high frequency around 100 to 150 pulses per second at low intensity with a short pulse duration; it works through gate control, gives fast relief but only while it is on. Acupuncture-like, or low-rate, TENS uses low frequency around 2 to 10 pulses per second at high intensity causing visible twitch; it works through endogenous opioid release, is slower to start but lasts hours.',
      key:['conventional high frequency|high rate|100|150','low intensity|sensory level|comfortable tingle','gate control|gate theory','fast onset short duration|only while on|short lasting','acupuncture low frequency|low rate|2 to 10','high intensity|motor|twitch','opioid|endorphin|opiate','longer lasting|delayed onset|lasts hours'] },

    { id:'nmes', tags:['estim'],
      q:'What is NMES used for and what parameters are typical for strengthening?',
      a:'Neuromuscular electrical stimulation activates innervated muscle to build strength, re-educate a muscle after surgery such as quadriceps after ACL reconstruction, and reduce disuse atrophy. Typical strengthening parameters are 35 to 80 pulses per second, a pulse duration of 150 to 350 microseconds, a 1 to 5 on-off ratio to limit fatigue, and intensity high enough for a strong contraction.',
      key:['strengthening|muscle re education|reeducation|atrophy','innervated|intact nerve','35 to 80|50|pulses per second|frequency','1 to 5|on off ratio|duty cycle|rest between','strong contraction|tolerable maximum|high intensity'] },

    { id:'estim-contra', tags:['estim'],
      q:'Name the contraindications to electrical stimulation.',
      a:'Over a demand pacemaker or implanted defibrillator, over the carotid sinus, transthoracically, over the pregnant uterus, over a malignancy, over active thrombophlebitis or a DVT, over areas of infection, and over the anterior neck or through the head. Care with impaired sensation and over damaged skin.',
      key:['pacemaker|defibrillator|implanted device','carotid sinus|anterior neck|throat','pregnant|uterus|pregnancy','malignancy|cancer','thrombosis|thrombophlebitis|deep vein','across the chest|transthoracic|through the heart|head'] },

    { id:'traction', tags:['traction'],
      q:'What forces are used for lumbar and cervical traction, and what is a key contraindication?',
      a:'Lumbar traction generally needs at least 25 percent of body weight to reduce muscle guarding and about 50 percent to separate the vertebrae. Cervical traction commonly uses 7 to 10 percent of body weight, or around 20 to 30 pounds, with the neck in about 20 to 30 degrees of flexion. It is contraindicated with spinal instability, cord compression, malignancy, acute inflammation, osteoporosis, rheumatoid arthritis with cervical instability, and vertebral artery insufficiency.',
      key:['25 percent|25','50 percent|50|separation','cervical 7|10 percent|20 to 30 pounds|20 pounds','20 to 30 degrees flexion|flexion','instability|cord compression|malignancy|osteoporosis|rheumatoid'] },

    { id:'pressure-injury', tags:['wounds'],
      q:'Stage the four pressure injury stages plus the two that cannot be staged.',
      a:'Stage 1 — intact skin with non-blanchable erythema. Stage 2 — partial-thickness loss of dermis, a shallow open ulcer or intact blister. Stage 3 — full-thickness loss with visible subcutaneous fat but no exposed bone, tendon, or muscle. Stage 4 — full-thickness with exposed bone, tendon, or muscle. Unstageable — the base is obscured by slough or eschar. Deep tissue injury — intact or blistered skin with a persistent deep maroon or purple discolouration.',
      key:['1 non blanchable|nonblanchable erythema|intact skin red','2 partial thickness|shallow|blister|dermis','3 full thickness fat|subcutaneous|adipose','4 bone tendon muscle|exposed bone|muscle','unstageable slough|eschar|obscured','deep tissue injury|maroon|purple|dti'] },

    { id:'wound-dressings', tags:['wounds'],
      q:'Match dressing type to wound: a dry wound, a heavily exuding wound, and one needing autolytic debridement.',
      a:'A dry wound needs moisture — a hydrogel. A heavily exuding wound needs absorption — an alginate or foam. Autolytic debridement needs the wound\'s own enzymes trapped against it — a transparent film or hydrocolloid, which is occlusive and moisture-retentive. The principle throughout is a moist wound bed with dry intact surrounding skin.',
      key:['dry hydrogel|hydrogel','exudate alginate|alginate|foam|absorb','autolytic film|hydrocolloid|transparent film|occlusive','moist wound|moisture balance|moist environment'] },

    { id:'rice-vs-peace', tags:['acute care'],
      q:'What has replaced RICE in current soft-tissue guidance, and why?',
      a:'PEACE and LOVE. PEACE for the first days — Protect, Elevate, Avoid anti-inflammatories, Compress, Educate. Then LOVE — Load, Optimism, Vascularisation, Exercise. The shift is because inflammation is part of healing and blunting it with ice and NSAIDs may slow repair, while early optimal loading improves tissue quality and return to function.',
      key:['peace|love|peace and love','protect|elevate|compress|educate','avoid anti inflammatory|nsaid|anti inflammatories','load|optimism|vascularization|exercise','inflammation is necessary|part of healing|early loading|optimal loading'] }
  ]
});
