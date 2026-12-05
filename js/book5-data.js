/* =========================================================
   Cosmic Explorer — Book 5: Cosmic Origins & Space Gallery
   (Birth of Stars, Planets & Moons + Copyright-Free Agency Gallery)
   ========================================================= */
window.COSMIC_BOOKS = window.COSMIC_BOOKS || {};

window.COSMIC_BOOKS.book5 = {
  id: "book5",
  title: "Cosmic Origins & Space Gallery",
  shortTitle: "Book 5: Origins & Gallery",
  subtitle: "How Stars, Planets & Moons Are Born + Real NASA/ESA/JWST Photos",
  coverIcon: "🌌",
  themeColor: "#b45309",
  hardcoverClass: "theme-amber",
  badgeTitle: "CERTIFIED COSMIC HISTORIAN",
  badgeLine1: "CERTIFIED COSMIC",
  badgeLine2: "HISTORIAN",
  badgeIcon: "🔭",
  quizChapterId: 3,

  glossary: {
    "nebula": {
      term: "Nebula",
      phonetic: "NEB-yoo-luh",
      emoji: "☁️",
      def: "A gigantic cloud of hydrogen gas and space dust where gravity gathers material to build brand-new stars and planets."
    },
    "protoplanetary disk": {
      term: "Protoplanetary Disk",
      phonetic: "PROH-toh-PLAN-ih-tair-ee DISK",
      emoji: "💿",
      def: "A giant spinning pancake of gas and dust around a baby star where pebbles clump together to form new planets!"
    },
    "accretion": {
      term: "Accretion",
      phonetic: "uh-KREE-shun",
      emoji: "🪨",
      def: "The cosmic snowball effect—when tiny grains of space dust stick together, growing into boulders and eventually whole planets!"
    },
    "protostar": {
      term: "Protostar",
      phonetic: "PROH-toh-star",
      emoji: "🌟",
      def: "A baby star that is still gathering gas and heating up before it starts shining brightly on its own."
    },
    "theia": {
      term: "Theia (Giant Impact)",
      phonetic: "THAY-uh",
      emoji: "💥",
      def: "A Mars-sized ancient world that scientists believe grazed young Earth 4.5 billion years ago, throwing up a ring of rock that formed our Moon!"
    },
    "pillars of creation": {
      term: "Pillars of Creation",
      phonetic: "PIL-erz uv kree-AY-shun",
      emoji: "🗼",
      def: "Towering columns of cool cosmic gas and dust inside the Eagle Nebula where hundreds of baby stars are actively being born."
    },
    "galaxy": {
      term: "Galaxy",
      phonetic: "GAL-uk-see",
      emoji: "🌀",
      def: "A massive swirling city of billions of stars, nebulae, and planets held together by gravity."
    },
    "public domain": {
      term: "Public Domain Space Photos",
      phonetic: "PUB-lik doh-MAYN",
      emoji: "📸",
      def: "Real telescope photographs shared freely with the whole world by public space agencies like NASA, ESA, and CSA so everyone can learn!"
    },
    "gravity": {
      term: "Gravity",
      phonetic: "GRAV-ih-tee",
      emoji: "🍎",
      def: "The invisible pulling force that squeezes nebulae into stars and clumps space dust into planets and moons."
    }
  },

  secrets: [
    { chapter: 0, icon: "✨", name: "Ancient Stardust Vial", pos: { bottom: "16px", right: "18px" } },
    { chapter: 1, icon: "💿", name: "Mini Protoplanetary Disk", pos: { top: "54px", right: "18px" } },
    { chapter: 2, icon: "📸", name: "Golden JWST Snapshot", pos: { bottom: "66px", right: "16px" } }
  ],

  chapters: [
    {
      id: 0,
      badge: "Book 5 Cover",
      icon: "🌌",
      title: "Cosmic Origins & Space Gallery",
      subtitle: "How Worlds Are Born & Real Telescope Photographs!",
      interactBadge: "✨ Origins Portal",
      hint: "Tap space to swirl stardust into a glowing baby star!",
      sentences: [
        "Welcome to Book 5, Space Historian! Have you ever wondered how our Sun, Earth, and Moon were made 4.6 billion years ago?",
        "In this book, you will rewind time to watch a dark cloud of space dust spin into a bright star, rocky planets, and moons!",
        "Then you will step into a Real Cosmic Photo Gallery showcasing genuine, copyright-free photographs captured by NASA's James Webb and Hubble Space Telescopes!",
        "Turn the page to witness the birth of worlds!"
      ],
      scale: null,
      fact: "Our entire Solar System—the Sun, all 8 planets, and every moon—formed from the same giant spinning cloud of cosmic gas and dust!",
      mascotMood: "excited",
      mascotTip: "Woof! Tap the dark space cloud to swirl stardust and ignite a brand-new star!"
    },
    {
      id: 1,
      badge: "Chapter 1",
      icon: "💿",
      title: "Birth of Stars, Planets & Moons",
      subtitle: "From Dusty Cloud to Spinning Worlds!",
      interactBadge: "🌀 Accretion Lab",
      hint: "Step through all 4 stages: Nebula → Protostar Disk → Planet Accretion → Moon Formation!",
      sentences: [
        "Every star and planet begins inside a freezing, giant cloud of gas and dust called a nebula.",
        "When gravity pulls the cloud inward, it spins faster and flattens like pizza dough into a glowing protoplanetary disk with a hot baby protostar in the middle!",
        "Inside that spinning disk, tiny dust grains bump and stick together through accretion—growing into pebbles, boulders, rocky inner planets, and giant gas worlds.",
        "Moons form right beside giant planets—or, like Earth's Moon, when a Mars-sized world named Theia grazed young Earth and tossed glowing rock into orbit!"
      ],
      scale: "⏳ Cosmic Timeline: It took only a few tens of millions of years for dust in our Sun's disk to build full-sized Earth—a blink of an eye in space time!",
      fact: "Close to a young star it is too hot for ice, so rocky planets like Earth and Mars form there; farther out, ice survives to help build giants like Jupiter and Saturn!",
      mascotMood: "curious",
      mascotTip: "Tap the 4 creation stages on the right—and watch how young Earth gained our Moon!"
    },
    {
      id: 2,
      badge: "Chapter 2",
      icon: "📸",
      title: "Real Cosmic Photo Gallery",
      subtitle: "Genuine Agency Photos From Hubble & James Webb!",
      interactBadge: "🔭 Agency Gallery",
      hint: "Browse 5 real copyright-free photographs from NASA, ESA, CSA & STScI!",
      sentences: [
        "Artists love painting space, but nothing beats looking at REAL photographs captured by giant space telescopes!",
        "Public space agencies like NASA, ESA, and CSA share their discoveries in the public domain so students everywhere can inspect the real universe.",
        "Look closely at the Pillars of Creation—towering clouds of dust in the Eagle Nebula that are several light-years tall, hiding newborn stars inside their glowing tips!",
        "Tap through the gallery to inspect the Carina Nebula's Cosmic Cliffs, the Andromeda Galaxy, the Whirlpool Galaxy, and the Sombrero Galaxy!"
      ],
      scale: "📏 Mind-Bending Size: Just ONE of the Pillars of Creation is about 4 to 5 light-years tall—more than 40 trillion kilometres from bottom to top!",
      fact: "Every real photo in this gallery is officially published by NASA, ESA, CSA, and STScI—free for students and families to explore!",
      mascotMood: "proud",
      mascotTip: "Tap each photo button to inspect real Hubble & James Webb images—and try the new 65-object Space Telescope inside Space Lab!"
    },
    {
      id: 3,
      badge: "Final Mission",
      icon: "🏆",
      title: "Cosmic Historian Quiz",
      subtitle: "Earn Your Official Cosmic Historian Badge!",
      interactBadge: "🔭 Historian Badge",
      hint: "Answer 6 randomized questions to unlock and download your Book 5 Badge!",
      isQuiz: true,
      sentences: [
        "Bravo, Cosmic Historian! You witnessed how gravity builds stars, planets, and moons, and explored genuine deep-space photographs from Hubble and James Webb.",
        "Now take on your Book 5 Final Mission: a 6-question Cosmic Origins & Gallery Challenge!",
        "Every replay picks fresh questions from our 12-question Book 5 Bank.",
        "Complete the challenge to unlock your personalized Certified Cosmic Historian Badge!"
      ],
      scale: null,
      fact: "You can explore 65 more real planets, moons, nebulae, and galaxies anytime inside the Space Lab's new Orbital Space Telescope!",
      mascotMood: "proud",
      mascotTip: "Let's ace this Book 5 mission and earn your Cosmic Historian Badge!"
    }
  ],

  quizBank: [
    {
      q: "☁️ Where do brand-new stars and planets begin their lives?",
      options: ["Inside a giant cloud of gas and dust called a nebula", "Inside Earth's oceans", "Inside a volcano", "On the surface of the Moon"],
      answer: 0,
      fact: "Spot on! Gravity squeezes gas and dust inside a nebula to start forming stars and planets."
    },
    {
      q: "💿 What flat, spinning shape does gas and dust form around a baby star?",
      options: ["A square box", "A protoplanetary disk (like spinning pizza dough)", "A straight stick", "A cube"],
      answer: 1,
      fact: "Yes! As a collapsing cloud spins faster, it flattens into a protoplanetary disk."
    },
    {
      q: "🪨 What is the scientific name for dust grains sticking together to grow into planets?",
      options: ["Accretion", "Evaporation", "Hibernation", "Reflection"],
      answer: 0,
      fact: "Brilliant! Accretion is the cosmic snowball process that builds pebbles into planets."
    },
    {
      q: "🌟 What do astronomers call a baby star that is still gathering gas before shining steadily?",
      options: ["A protostar", "A meteorite", "A crater", "An eclipse"],
      answer: 0,
      fact: "Correct! A protostar heats up at the centre of its spinning disk until nuclear fusion ignites."
    },
    {
      q: "💥 How do scientists think Earth's Moon was born 4.5 billion years ago?",
      options: ["A Mars-sized world (Theia) grazed young Earth, throwing rock into orbit", "Astronauts built it", "It floated in from another galaxy", "It froze out of rain clouds"],
      answer: 0,
      fact: "Awesome! The giant impact debris formed a ring around Earth that clumped together into our Moon."
    },
    {
      q: "🔥 Why did rocky planets (Mercury–Mars) form close to the Sun while gas/ice giants formed farther out?",
      options: ["Close to the young Sun it was too hot for ice, leaving rock and metal", "Jupiter pushed Mars away", "Rock only exists near Earth", "Gas cannot move"],
      answer: 0,
      fact: "Super science! Farther from the Sun it was cold enough for ice to help build huge giant planets."
    },
    {
      q: "🗼 What are the famous 'Pillars of Creation' photographed by Hubble and James Webb?",
      options: ["Giant stone statues on Mars", "Towering columns of gas and dust in the Eagle Nebula where baby stars form", "Rings around Saturn", "Icebergs on Pluto"],
      answer: 1,
      fact: "Yes! Those towering columns are several light-years tall and act as star nurseries."
    },
    {
      q: "📸 Which space telescopes captured the real deep-space photographs in our Cosmic Gallery?",
      options: ["Hubble & James Webb Space Telescopes", "Microscopes", "Submarine cameras", "Weather balloons"],
      answer: 0,
      fact: "Spot on! NASA, ESA, CSA, and STScI share Hubble and JWST images freely with the world."
    },
    {
      q: "🌀 Which galaxy is our Milky Way's closest giant spiral neighbour?",
      options: ["Andromeda Galaxy (M31)", "Pluto", "Orion's Belt", "The Moon"],
      answer: 0,
      fact: "Right! Andromeda is about 2.5 million light-years away."
    },
    {
      q: "🎩 Which famous galaxy looks like a wide-brimmed Mexican hat with a bright core and dark dust ring?",
      options: ["The Sombrero Galaxy (M104)", "The Banana Galaxy", "The Moon", "Mercury"],
      answer: 0,
      fact: "Cool, right! Its bright bulge and crisp edge-on dust lane give the Sombrero Galaxy its name."
    },
    {
      q: "🌊 Which galaxy is famous for its textbook spiral arms interacting with a smaller companion galaxy?",
      options: ["The Whirlpool Galaxy (M51)", "Venus", "The Sun", "Ceres"],
      answer: 0,
      fact: "Yes! The Whirlpool Galaxy's spiral arms are sculpted by gravity tugging from its neighbour."
    },
    {
      q: "🍎 Which invisible force is the master builder behind collapsing nebulae, orbiting planets, and swirling galaxies?",
      options: ["Gravity", "Wind", "Magnetism only", "Sound waves"],
      answer: 0,
      fact: "Spot on! Gravity pulls clouds into stars, clumps dust into planets, and holds galaxies together."
    }
  ]
};
