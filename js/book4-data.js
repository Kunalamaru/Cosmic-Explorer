/* =========================================================
   Cosmic Explorer — Book 4: Future Space Cities
   (Current 2026 Global Developments + City Builder Game)
   ========================================================= */
window.COSMIC_BOOKS = window.COSMIC_BOOKS || {};

window.COSMIC_BOOKS.book4 = {
  id: "book4",
  title: "Future Space Cities",
  shortTitle: "Book 4: Space Cities",
  subtitle: "Moon Bases, Global Space Plans & Build-Your-Own City Game",
  coverIcon: "🏙️",
  themeColor: "#059669",
  hardcoverClass: "theme-emerald",
  badgeTitle: "CERTIFIED SPACE CITY ARCHITECT",
  badgeLine1: "CERTIFIED SPACE CITY",
  badgeLine2: "ARCHITECT",
  badgeIcon: "🏙️",
  quizChapterId: 4,

  // Tap-a-Word Kid Glossary for Book 4
  glossary: {
    "regolith": {
      term: "Regolith (Space Soil)",
      phonetic: "REG-uh-lith",
      emoji: "🧱",
      def: "Loose, powdery dust and crushed rock covering the Moon and Mars—engineers plan to 3D-print it into thick radiation-proof bricks!"
    },
    "hydroponics": {
      term: "Hydroponics",
      phonetic: "hy-droh-PON-iks",
      emoji: "🌱",
      def: "Growing fresh plants using nutrient-rich water and glowing LED lights instead of heavy soil—perfect for space farms!"
    },
    "radiation": {
      term: "Space Radiation",
      phonetic: "ray-dee-AY-shun",
      emoji: "🛡️",
      def: "Invisible high-energy rays from the Sun and deep space that can harm astronauts unless thick shields protect their homes."
    },
    "docking": {
      term: "Space Docking",
      phonetic: "DOK-ing",
      emoji: "🔗",
      def: "Carefully connecting two speeding spacecraft together in orbit—like snapping giant LEGO bricks together to build a space station!"
    },
    "habitat": {
      term: "Space Habitat",
      phonetic: "HAB-ih-tat",
      emoji: "🏠",
      def: "A sealed, pressurized space home filled with warm breathable air so astronauts can live safely without wearing spacesuits indoors."
    },
    "lunar night": {
      term: "Lunar Night",
      phonetic: "LOO-nar NYT",
      emoji: "🌑",
      def: "Nighttime on the Moon lasts about 14 Earth days in a row—so dark and freezing that solar panels stop working and backup power is essential!"
    },
    "pressurized": {
      term: "Pressurized Cabin",
      phonetic: "PRESH-uh-ryzd",
      emoji: "🚐",
      def: "A tightly sealed room or rover pumped full of comfy Earth-like air so astronauts can breathe normally inside."
    },
    "water ice": {
      term: "Lunar Water Ice",
      phonetic: "WAW-ter EYS",
      emoji: "🧊",
      def: "Frozen water trapped inside permanently shadowed craters at the Moon's South Pole—it can be melted for drinking, oxygen, and rocket fuel!"
    },
    "nuclear power": {
      term: "Space Nuclear Power",
      phonetic: "NOO-klee-er POW-er",
      emoji: "⚛️",
      def: "A compact, super-reliable power core that makes steady electricity and warmth day and night—even during dark lunar nights or Mars dust storms!"
    },
    "life support": {
      term: "Life Support System",
      phonetic: "LYF suh-PORT",
      emoji: "💨",
      def: "The clever machines inside a space city that clean the air, recycle water drops, and keep temperatures cozy for astronauts."
    },
    "rover": {
      term: "Pressurized Rover",
      phonetic: "ROH-ver",
      emoji: "🚙",
      def: "A rugged space camper van with giant wheels that lets astronauts explore far away from their main base for weeks."
    },
    "shortfall": {
      term: "Engineering Shortfall",
      phonetic: "SHORT-fawl",
      emoji: "🛠️",
      def: "A missing piece or weak spot discovered during a test—real engineers love finding shortfalls early so they can fix them before astronauts fly!"
    }
  },

  // 4 Hidden Space Secrets (1 per chapter 0–3)
  secrets: [
    { chapter: 0, icon: "🔑", name: "Moon Base Master Key", pos: { bottom: "16px", right: "18px" } },
    { chapter: 1, icon: "🧱", name: "3D-Printed Moon Brick", pos: { top: "54px", right: "18px" } },
    { chapter: 2, icon: "🚐", name: "Mini Lunar Cruiser", pos: { bottom: "66px", right: "16px" } },
    { chapter: 3, icon: "🏆", name: "Golden Architect Blueprint", pos: { top: "56px", right: "22px" } }
  ],

  // 5 Chapters (Cover + Current Tech + Global Countries + Space City Builder Game + Quiz)
  chapters: [
    {
      id: 0,
      badge: "Book 4 Cover",
      icon: "🏙️",
      title: "Future Space Cities",
      subtitle: "How Humans Are Designing Real Homes on the Moon & Mars!",
      interactBadge: "🏙️ Space City Portal",
      hint: "Tap the sky to launch supply shuttles between Earth and a glowing Moon City!",
      sentences: [
        "Welcome, Junior Architect! For decades, astronauts only visited space for a few days or months—now countries around the world are planning permanent space cities!",
        "Building a city on the Moon or Mars is the ultimate engineering puzzle: there is no breathable air, no supermarkets, and no city power grid.",
        "In this book, you will inspect real space-city inventions being tested right now and see what India, the USA, China, Europe, Japan, and the UAE are building.",
        "Best of all, in Chapter 3 you will design, launch, stress-test, and upgrade your very own Space City!"
      ],
      scale: null,
      fact: "Shipping just 1 litre of water from Earth to the Moon costs lakhs of rupees—so future space cities will mine frozen water ice right at the Moon's South Pole!",
      mascotMood: "excited",
      mascotTip: "Woof! Ready to become a Space City Architect? Tap the sky to fly supply rockets to our Moon Base!"
    },
    {
      id: 1,
      badge: "Chapter 1",
      icon: "🔬",
      title: "Today's Space City Tech",
      subtitle: "Real Inventions Being Tested Right Now!",
      interactBadge: "⚙️ Tech Blueprint Lab",
      hint: "Tap each of the 5 breakthroughs to see how engineers solve living in space!",
      sentences: [
        "Before anyone moves into a lunar neighbourhood, scientists are building five clever survival technologies right now.",
        "First, robotic space docking lets rockets snap giant habitat rooms together in orbit—just like India's ISRO proved with its SpaDeX mission!",
        "Instead of hauling heavy bricks from Earth, 3D printers will melt powdery Moon dust called regolith into thick domed roofs that block dangerous space radiation.",
        "Inside those domes, glowing hydroponics farms grow fresh vegetables and oxygen, water ice is recycled drop by drop, and compact nuclear power keeps heaters running through the freezing 14-day lunar night!"
      ],
      scale: "💧 Super Recycling: Modern space life support systems already recycle over 95% of every drop of water—even moisture from astronauts' breath!",
      fact: "A single day and night on the Moon takes nearly 28 Earth days—meaning astronauts face 14 straight days of blistering sunlight followed by 14 freezing dark days!",
      mascotMood: "curious",
      mascotTip: "Tap all 5 tech buttons on the right to unlock the secrets you will need before designing your own Space City!"
    },
    {
      id: 2,
      badge: "Chapter 2",
      icon: "🌍",
      title: "World Space Builders",
      subtitle: "How Different Countries Are Building Space Cities!",
      interactBadge: "🗺️ Global Missions Map",
      hint: "Tap India, USA, China & Russia, Europe, Japan, or UAE to explore their real Space City plans!",
      sentences: [
        "Building humanity's first space cities is a huge team effort—with space agencies across the globe racing and partnering to create different pieces!",
        "India's ISRO is designing the five-module Bharatiya Antariksh Station in Earth orbit—targeting its first module in 2028—as a stepping stone toward Indian lunar exploration by 2047!",
        "The USA's NASA and its Artemis partner nations are focused on building a South Pole Moon Base, while China, Russia, and partner countries are constructing the International Lunar Research Station with lunar soil bricks and nuclear power.",
        "Europe is building Argonaut cargo landers to deliver supplies, Japan and Toyota are building a pressurized Lunar Cruiser camper van, and the UAE's Mars 2117 vision is pioneering space farms and life support!"
      ],
      scale: "🚐 Space Camper Van: Japan's pressurized Lunar Cruiser is roughly the size of two minibuses—letting two astronauts live and drive on the Moon for 30 days without spacesuits!",
      fact: "Both NASA's Artemis Base and the China-Russia ILRS are targeting the Moon's South Pole because sunlit crater peaks give steady solar power right next to shadowed craters filled with water ice!",
      mascotMood: "proud",
      mascotTip: "Tap each country button to inspect India's BAS space station, Japan's Lunar Cruiser, Europe's Argonaut lander, and more!"
    },
    {
      id: 3,
      badge: "Chapter 3 • Game",
      icon: "🎮",
      title: "Build & Launch Your Space City!",
      subtitle: "Design, Test, Spot Shortfalls & Upgrade to 100%!",
      interactBadge: "🏗️ Space City Game",
      hint: "Pick Moon or Mars, add city modules below, press '🚀 Launch & Test City!', then fix every shortfall it finds!",
      sentences: [
        "Now it is YOUR turn to be Chief Space Engineer! Use the building buttons on the right to design your very own Space City on the Moon or Mars.",
        "Start by placing whatever modules you think astronauts need—like a Habitat Dome or Solar Panels—and press 'Launch & Test City!' to run a live survival check!",
        "Watch closely! Your city will face three real space challenges: Daily Life Support, a Dark Lunar Night or Mars Dust Storm, and a Meteoroid & Radiation Alert.",
        "Every time the test spots a shortfall, read the engineering report, integrate the missing system into your city, and re-launch until you build a 100% self-sustaining Space City!"
      ],
      scale: "🛠️ Real Engineering Secret: Even NASA and ISRO never get a complex spacecraft 100% perfect on try one—testing, spotting shortfalls, and integrating fixes is how real rockets succeed!",
      fact: "On Mars, huge dust storms can darken the sky for weeks—so a smart space architect never relies on solar panels alone!",
      mascotMood: "excited",
      mascotTip: "Try launching with just 1 or 2 buildings first so you can see the Shortfall Detector in action—then integrate the fixes!"
    },
    {
      id: 4,
      badge: "Final Mission",
      icon: "🏆",
      title: "Space City Architect Quiz",
      subtitle: "Earn Your Official Space City Architect Badge!",
      interactBadge: "🏙️ Architect Badge",
      hint: "Answer 6 randomized Space City questions to unlock and download your Book 4 Badge!",
      isQuiz: true,
      sentences: [
        "Brilliant engineering, Architect! You explored today's cutting-edge space city inventions, toured global Moon and Mars plans, and stress-tested your own Space City.",
        "Now take on your Book 4 Final Mission: a 6-question Space City Architect Challenge!",
        "Every replay picks fresh questions from our 15-question Future Space Cities Bank.",
        "Complete the challenge to unlock your personalized, downloadable Certified Space City Architect Badge!"
      ],
      scale: null,
      fact: "Many kids in primary school today are the exact right age to become the astronauts, civil engineers, and robotics designers who will build the first real Moon towns!",
      mascotMood: "proud",
      mascotTip: "You built a 100% self-sustaining Space City! Now let's ace this Architect Quiz!"
    }
  ],

  // 15-Question Fact-Checked Quiz Bank for Book 4 (6 picked fresh each game)
  quizBank: [
    {
      q: "🇮🇳 What is the name of the 5-module Indian space station ISRO is developing?",
      options: ["Bharatiya Antariksh Station (BAS)", "Solar Express", "Chandrayaan Hotel", "Galaxy Ring"],
      answer: 0,
      fact: "Jai Hind! ISRO plans to launch the first module of the Bharatiya Antariksh Station (BAS) around 2028."
    },
    {
      q: "🔗 Which ISRO mission proved India's ability to connect two spacecraft together in space (docking)?",
      options: ["SpaDeX", "Voyager", "Apollo 11", "Hubble"],
      answer: 0,
      fact: "Spot on! SpaDeX demonstrated autonomous space docking, a key step for building India's space station."
    },
    {
      q: "🧊 Why are almost all countries targeting the Moon's SOUTH POLE to build their first Moon bases?",
      options: ["It has sandy beaches", "Shadowed craters hold frozen water ice near sunlit peaks!", "It is made of chocolate", "Gravity is stronger there"],
      answer: 1,
      fact: "Smart architecture! Water ice can be turned into drinking water, breathable oxygen, and rocket fuel."
    },
    {
      q: "🌑 Why can't a Moon city survive on Solar Panels alone?",
      options: ["Solar panels melt in space", "Night on the Moon lasts about 14 freezing Earth days in a row!", "The Sun never shines on the Moon", "Moon dust eats wires"],
      answer: 1,
      fact: "Exactly! During the 14-day lunar night, a space city needs backup batteries or compact nuclear power."
    },
    {
      q: "🧱 What local Moon material do engineers plan to 3D-print into radiation-proof roofs?",
      options: ["Moon dust and crushed rock called regolith", "Wooden logs", "Glass marbles", "Ocean sand"],
      answer: 0,
      fact: "Brilliant! Using local regolith saves hauling thousands of tonnes of heavy bricks from Earth."
    },
    {
      q: "🌱 How do hydroponics space farms grow fresh vegetables without heavy soil?",
      options: ["Using nutrient-rich water and glowing LED lights", "Planting seeds in floating clouds", "Using dry moon pebbles", "Freezing lettuce in ice"],
      answer: 0,
      fact: "Yum! Hydroponic bio-farms give astronauts both fresh food and extra breathable oxygen."
    },
    {
      q: "🇯🇵 What exciting vehicle are Japan (JAXA) and Toyota developing for astronauts on the Moon?",
      options: ["A giant Moon submarine", "The pressurized Lunar Cruiser rover", "A wooden sailboat", "A hot-air balloon"],
      answer: 1,
      fact: "Cool, right! Inside the pressurized Lunar Cruiser, two astronauts can live and drive for 30 days without spacesuits."
    },
    {
      q: "🇪🇺 What is the name of Europe's (ESA) lunar cargo lander program designed to deliver supplies to Moon bases?",
      options: ["Argonaut", "Pegasus", "Titanic", "Comet Bus"],
      answer: 0,
      fact: "Spot on! ESA's Argonaut landers will fly on Ariane 6 rockets to deliver supplies, rovers, and power gear."
    },
    {
      q: "🇺🇸 Which NASA program is working with international partners to build a South Pole Moon Base?",
      options: ["Project Mercury", "The Artemis Program", "Project Dino", "Sky Shuttle"],
      answer: 1,
      fact: "Right! NASA's Artemis program is building toward an enduring human outpost at the lunar South Pole."
    },
    {
      q: "🇨🇳🇷🇺 What is the name of the lunar base project led by China, Russia, and partner nations?",
      options: ["International Lunar Research Station (ILRS)", "Red Star Mall", "Saturn City", "Orbit Express"],
      answer: 0,
      fact: "Great memory! ILRS plans a robotic and crewed South Pole base powered by solar and lunar nuclear energy."
    },
    {
      q: "🇦🇪 Which long-term space vision is the UAE running to pioneer food, water, and life support for Mars settlements?",
      options: ["Mars 2117", "Pluto 3000", "Venus Express", "Sun City"],
      answer: 0,
      fact: "Yes! Alongside its Mars Hope Probe, the UAE's Mars 2117 program researches sustainable space living."
    },
    {
      q: "🛡️ What protects astronauts inside a Space City from invisible space radiation and tiny meteoroids?",
      options: ["Paper umbrellas", "Thick 3D-printed regolith shields over the habitat domes", "Open windows", "Bright paint"],
      answer: 1,
      fact: "Safe and smart! Thick regolith shielding absorbs harmful space radiation and blocks tiny space pebbles."
    },
    {
      q: "🌪️ On Mars, what big weather hazard can block solar panels for weeks at a time?",
      options: ["Snow blizzards", "Giant planet-wide dust storms", "Ocean hurricanes", "Hailstorms"],
      answer: 1,
      fact: "Spot on! Fine rusty dust storms can dim sunlight on Mars, making backup nuclear/battery power vital."
    },
    {
      q: "💧 About how much water can modern space life-support systems recycle so astronauts don't run dry?",
      options: ["Over 95% of every drop!", "Only 10%", "None at all", "Only rainwater"],
      answer: 0,
      fact: "Amazing conservation! Space stations recycle almost every drop of moisture in the air and wash water."
    },
    {
      q: "🛠️ In space engineering, what do you do when a launch test reveals a 'shortfall' in your city design?",
      options: ["Give up right away", "Integrate the missing safety or life-support system and test again!", "Hide the test results", "Turn off the computers"],
      answer: 1,
      fact: "True engineer mindset! Finding shortfalls in tests and integrating fixes is how real space missions succeed!"
    }
  ]
};