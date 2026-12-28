// Every category on the site. "slug" is also the folder name inside /photos.
window.GROUPS = [
  { id: "yoga", page: "yoga.html", title: "Yoga", intro: "Six ways to practise on the mat, from strong and flowing to slow and supported. Pregnancy and after-birth classes are here too.", classes: [
    { slug: "ashtanga-vinyasa", name: "Ashtanga Vinyasa", hindi: "अष्टांग विन्यास", text: "A set sequence of postures joined by breath. Each movement follows an inhale or an exhale, so the practice builds heat, strength and stamina.", points: ["Sun salutations and standing series", "Breath count for each movement", "Learnt step by step, at your pace"] },
    { slug: "hatha-yoga", name: "Hatha Yoga", hindi: "हठ योग", text: "Postures held steadily, with time to understand each one. A good place to begin, and a good place to return to and refine alignment.", points: ["Standing, seated and balancing postures", "Clear alignment guidance", "Suits complete beginners"] },
    { slug: "yin-yoga", name: "Yin Yoga", hindi: "यिन योग", text: "Quiet floor postures held for several minutes with the muscles relaxed. It balances a busy day or a more active practice.", points: ["Long, supported holds", "Cushions and blocks for comfort", "Slow and unhurried"] },
    { slug: "therapeutic-yoga", name: "Therapeutic Yoga", hindi: "योग चिकित्सा", text: "Gentle practice adapted to your body, your history and what you can do comfortably today. It works alongside your medical care and does not replace it.", points: ["Starts with a talk about your needs", "Postures adapted with props", "Best as individual sessions"] },
    { slug: "prenatal-yoga", name: "Prenatal Yoga", hindi: "प्रसवपूर्व योग", text: "Safe, supported movement, breath awareness and rest during pregnancy, adjusted as your body changes.", points: ["Postures adapted to your stage", "Breath and relaxation for birth", "Get your doctor’s approval before you start"] },
    { slug: "postnatal-yoga", name: "Postnatal Yoga", hindi: "प्रसवोत्तर योग", text: "A gradual return to movement after birth, with attention to the core, pelvic floor, back and shoulders, and time to rest.", points: ["Gentle core and pelvic floor work", "Relief for tired shoulders and back", "Begin once your doctor says you are ready"] }
  ]},
  { id: "meditation", page: "meditation.html", title: "Meditation", intro: "Guided practices for settling the body first and the mind after it. No experience is needed.", classes: [
    { slug: "cyclic-meditation", name: "Cyclic Meditation", hindi: "आवर्तन ध्यान", text: "Slow postures alternate with periods of rest, all with eyes closed and full attention. Helpful if sitting still feels difficult.", points: ["Movement, then rest, in cycles", "Standing, sitting and lying down", "Awareness of sensation throughout"] },
    { slug: "deep-relaxation", name: "Deep Relaxation Techniques", hindi: "गहन विश्राम", text: "Practised lying down in Shavasana. You are guided through the body part by part, releasing tension as you go.", points: ["Quick, short and long relaxations", "Tense-and-release and body scan", "Easy to repeat at home"] },
    { slug: "guided-meditation", name: "Guided Meditation", hindi: "निर्देशित ध्यान", text: "A calm voice leads you all the way, with a simple point of focus such as the breath, a sound or an image.", points: ["Seated on a cushion or a chair", "Short sessions to begin with", "Individual or group"] }
  ]},
  { id: "pranayama", page: "pranayama.html", title: "Pranayama", intro: "Traditional breath practices, and simple breathing exercises you can use on any day.", classes: [
    { slug: "pranayama", id: "pranayama-practice", name: "Pranayama Techniques", hindi: "प्राणायाम", text: "Classical breath practices taught in order, starting with posture and natural breathing. Tell your teacher first if you are pregnant or have a heart, lung or blood pressure condition.", points: ["Nadi Shodhana, alternate nostril breath", "Bhramari, humming breath", "Ujjayi and Sheetali"] },
    { slug: "breathing-exercises", name: "Breathing Exercises", hindi: "श्वास अभ्यास", text: "Short, simple exercises for daily life. Try one here: choose a rhythm, press start and follow the circle. Stop if you feel dizzy.", points: ["Belly and full yogic breathing", "Even and longer-exhale rhythms", "Five minutes is enough"], pacer: true }
  ]},
  { id: "philosophy", page: "philosophy.html", title: "Yoga Philosophy", menu: "Philosophy", intro: "Yoga is more than postures. These sessions introduce the ideas behind the practice, and how to use them in daily life.", classes: [
    { slug: "yoga-philosophy", name: "Yoga Philosophy", solo: true, text: "Read and discuss the classic texts in simple language, with time for your questions.", points: ["The Yoga Sutras of Patanjali", "Yoga in the Bhagavad Gita", "The paths of karma, bhakti, jnana and raja yoga"] }
  ]},
  { id: "mantra", page: "mantra-chanting.html", title: "Mantra Chanting", menu: "Mantra Chanting", intro: "Sound, breath and attention brought together. Chant along with your teacher, line by line.", classes: [
    { slug: "mantra-chanting", name: "Mantra Chanting", solo: true, hindi: "मंत्र", text: "Learn the pronunciation, rhythm and meaning of each mantra, then practise it aloud, softly and in silence.", points: ["Om chanting", "Gayatri Mantra and Shanti mantras", "Japa, repetition with a mala"] }
  ]}
];

// Shown on the Our Services page. "fig" is the moving figure used for each one.
window.SERVICES = [
  { fig: "corporate", name: "Corporate Yoga", text: "Sessions at your office or online. Stretches for the neck, back and shoulders, breathing breaks, and practice people can do in work clothes." },
  { fig: "events", name: "Yoga Events and Workshops", text: "Sessions planned for your occasion, such as International Yoga Day, a wellness day, a housing society gathering or a retreat." },
  { fig: "school", name: "School Programmes", text: "Age-appropriate yoga for students, with movement, breathing and focus exercises. Available as one event or a regular class." },
  { fig: "children", name: "Children’s Yoga", text: "Playful postures, balancing games and simple breathing that help children move, concentrate and settle down." },
  { fig: "seniors", name: "Yoga for Seniors", text: "Gentle movement for balance, joints and easy breathing. Chairs and other support are used whenever they help." },
  { fig: "prenatal-yoga", name: "Yoga for New and Expecting Mothers", text: "Supported practice during pregnancy and after birth, once your doctor has given approval.", link: ["yoga.html#prenatal-yoga", "See prenatal and postnatal yoga"] },
  { fig: "weight", name: "Yoga for Weight Management", text: "A regular, active practice combined with breathing and rest, set at a level you can keep up." },
  { fig: "nutrition", name: "Healthy Eating Guidance", text: "Simple, balanced eating habits to go with your practice. For a medical condition, please follow your doctor or dietitian." }
];
