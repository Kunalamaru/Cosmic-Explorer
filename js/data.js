/* =========================================================
   Cosmic Explorer: My Big Book of Space — Data & Curriculum
   (Book 1 — Scientifically Fact-Checked Edition)
   ========================================================= */
window.COSMIC_DATA = {
  // Tap-a-Word Kid Glossary (auto-highlighted inside story sentences)
  glossary: {
    "solar system": {
      term: "Solar System",
      phonetic: "SO-lar SIS-tem",
      emoji: "🪐",
      def: "The Sun and all the planets, moons, and space rocks that travel around it—like one big space family!"
    },
    "solar flare": {
      term: "Solar Flare",
      phonetic: "SO-lar FLAIR",
      emoji: "⚡",
      def: "A sudden, super-bright flash of energy bursting out from the surface of the Sun."
    },
    "prominence": {
      term: "Solar Prominence",
      phonetic: "SO-lar PROM-ih-nens",
      emoji: "🔥",
      def: "A giant, glowing loop of super-hot gas that arches out from the Sun's surface like a fiery bridge."
    },
    "microgravity": {
      term: "Microgravity",
      phonetic: "MY-kroh-GRAV-ih-tee",
      emoji: "🧑‍🚀",
      def: "The floating feeling astronauts get in orbit! Earth's gravity still pulls on their spaceship, but it zooms sideways so fast that everything falls smoothly around Earth together."
    },
    "zero gravity": {
      term: "Zero-G (Microgravity)",
      phonetic: "ZEE-roh GRAV-ih-tee",
      emoji: "🎈",
      def: "A popular nickname for microgravity—when astronauts and toys float weightlessly inside an orbiting spaceship."
    },
    "black hole": {
      term: "Black Hole",
      phonetic: "BLAK HOHL",
      emoji: "🕳️",
      def: "A super-heavy spot in space with gravity so strong that even a beam of light cannot escape it!"
    },
    "gravity": {
      term: "Gravity",
      phonetic: "GRAV-ih-tee",
      emoji: "🍎",
      def: "An invisible pulling force that keeps your feet on the ground and keeps planets spinning around the Sun."
    },
    "orbit": {
      term: "Orbit",
      phonetic: "OR-bit",
      emoji: "🔄",
      def: "The invisible race-track path that a planet, moon, or satellite follows as it circles around something bigger."
    },
    "atmosphere": {
      term: "Atmosphere",
      phonetic: "AT-mus-feer",
      emoji: "🌤️",
      def: "The invisible blanket of air wrapped around Earth that gives us oxygen to breathe and keeps us cozy."
    },
    "crater": {
      term: "Crater",
      phonetic: "KRAY-ter",
      emoji: "🌕",
      def: "A big bowl-shaped dent on a moon or planet made when a fast space rock bumped into it."
    },
    "phases": {
      term: "Moon Phases",
      phonetic: "MOON FAY-zez",
      emoji: "🌗",
      def: "The different bright shapes of the Moon we see in the night sky—from a thin banana crescent to a big full circle."
    },
    "isro": {
      term: "ISRO",
      phonetic: "IZ-roh",
      emoji: "🇮🇳",
      def: "The Indian Space Research Organisation—India's amazing team of scientists and engineers who build rockets and explore space!"
    },
    "rover": {
      term: "Rover",
      phonetic: "ROH-ver",
      emoji: "🤖",
      def: "A clever robot car with wheels and cameras that drives around on the Moon or Mars to send pictures and science data back to Earth."
    },
    "astronaut": {
      term: "Astronaut",
      phonetic: "AS-truh-nawt",
      emoji: "👩‍🚀",
      def: "A brave, specially trained explorer who flies in a rocket to live, work, and do science in space."
    },
    "constellation": {
      term: "Constellation",
      phonetic: "kon-stuh-LAY-shun",
      emoji: "✨",
      def: "An official region of stars in the night sky that forms a connect-the-dots picture, such as a bear or a hunter."
    },
    "comet": {
      term: "Comet",
      phonetic: "KOM-it",
      emoji: "☄️",
      def: "A giant dirty snowball made of ice and space dust that grows a long, glowing tail when it zips near the Sun."
    },
    "satellite": {
      term: "Satellite",
      phonetic: "SAT-uh-lite",
      emoji: "🛰️",
      def: "An object that travels in orbit around a planet. The Moon is a natural satellite, and we also launch space machines as satellites!"
    }
  },

  // 8 Planets Data (used by Interactive Solar System Scene)
  planets: [
    {
      name: "Mercury",
      color: "#b7b2a6",
      accent: "#8d877a",
      radius: 8,
      orbit: 54,
      speed: 1.9,
      fact: "Mercury is the smallest planet and the closest to the Sun. It zooms around the Sun super fast!"
    },
    {
      name: "Venus",
      color: "#f3c97b",
      accent: "#d99b43",
      radius: 11,
      orbit: 78,
      speed: 1.4,
      fact: "Venus is the hottest planet in our Solar System because thick golden clouds trap heat like a blanket!"
    },
    {
      name: "Earth",
      color: "#38a3ff",
      accent: "#3ccf76",
      radius: 12,
      orbit: 104,
      speed: 1.05,
      fact: "Earth is our home! It is the only planet we know with liquid oceans, green forests, and ice cream."
    },
    {
      name: "Mars",
      color: "#ef6c47",
      accent: "#b53f24",
      radius: 10,
      orbit: 130,
      speed: 0.85,
      fact: "Mars is called the Red Planet because rusty red dust covers its ground. India's Mangalyaan visited Mars!"
    },
    {
      name: "Jupiter",
      color: "#e6b07a",
      accent: "#c96f44",
      radius: 22,
      orbit: 166,
      speed: 0.56,
      fact: "Jupiter is the giant king of planets! It is so huge that over 1,300 Earths could fit inside it."
    },
    {
      name: "Saturn",
      color: "#f4d793",
      accent: "#cfa85b",
      radius: 18,
      orbit: 206,
      speed: 0.42,
      hasRing: true,
      fact: "Saturn wears dazzling rings made of billions of sparkling ice chunks and space pebbles!"
    },
    {
      name: "Uranus",
      color: "#7de2f2",
      accent: "#48b6cc",
      radius: 14,
      orbit: 242,
      speed: 0.3,
      fact: "Uranus is an icy blue-green giant that tilts sideways and rolls around the Sun like a bowling ball!"
    },
    {
      name: "Neptune",
      color: "#436bf5",
      accent: "#2844b8",
      radius: 14,
      orbit: 274,
      speed: 0.22,
      fact: "Neptune is the farthest, windiest planet—its freezing blue storms blow faster than any passenger jet plane, even faster than the speed of sound!"
    }
  ],

  // 11 Hidden Space Secrets (1 per chapter 0–10)
  secrets: [
    { chapter: 0, icon: "🛸", name: "Mini Friendly UFO", pos: { bottom: "16px", right: "18px" } },
    { chapter: 1, icon: "🕶️", name: "Solar Sunglasses", pos: { top: "54px", right: "18px" } },
    { chapter: 2, icon: "🪐", name: "Golden Ring Gem", pos: { bottom: "66px", right: "16px" } },
    { chapter: 3, icon: "🌈", name: "Space Rainbow", pos: { top: "56px", right: "22px" } },
    { chapter: 4, icon: "🧀", name: "Cheesy Moon Slice", pos: { bottom: "68px", right: "18px" } },
    { chapter: 5, icon: "🔥", name: "Turbo Booster Spark", pos: { top: "52px", right: "20px" } },
    { chapter: 6, icon: "🇮🇳", name: "Pragyan Wheel Print", pos: { bottom: "66px", right: "16px" } },
    { chapter: 7, icon: "🍦", name: "Space Ice Cream", pos: { top: "56px", right: "18px" } },
    { chapter: 8, icon: "🧸", name: "Floating Teddy", pos: { bottom: "68px", right: "20px" } },
    { chapter: 9, icon: "🌠", name: "Wishing Star", pos: { top: "54px", right: "18px" } },
    { chapter: 10, icon: "💎", name: "Comet Ice Crystal", pos: { bottom: "66px", right: "18px" } }
  ],

  // 12 Storybook Chapters
  chapters: [
    {
      id: 0,
      badge: "Cover",
      icon: "🚀",
      title: "Cosmic Explorer",
      subtitle: "My Big Animated Book of Space",
      interactBadge: "✨ Magic Cover",
      hint: "Tap anywhere in space to launch twinkling shooting stars!",
      sentences: [
        "Namaste, Space Explorer! Put on your shiny helmet and open this magical book.",
        "Together with Cosmo the Space Pup, we are going to blast off into our Solar System and beyond!",
        "On every page, you can tap glowing words to learn their meaning, play with space machines, and hunt for hidden space secrets.",
        "Are you ready for the greatest adventure in the universe? Turn the page and let us fly!"
      ],
      scale: null,
      fact: "Space begins about 100 kilometres above your head—closer than a drive from Mumbai to Pune!",
      mascotMood: "happy",
      mascotTip: "Woof! Namaste Explorer! Tap 'Read to Me' or tap any star on the cover to make a wish!"
    },
    {
      id: 1,
      badge: "Chapter 1",
      icon: "☀️",
      title: "The Mighty Sun",
      subtitle: "Our Enormous Glowing Star",
      interactBadge: "☀️ Solar Lab",
      hint: "Tap the Sun to trigger a fiery Solar Loop, or compare Earth's size!",
      sentences: [
        "The Sun is not a planet—it is an enormous, blazing star right at the centre of our Solar System!",
        "It is a huge ball of super-hot glowing gas that gives Earth warm sunshine and bright daylight.",
        "Sometimes, bright flashes called a solar flare burst out, along with giant fiery loops called prominences!",
        "The Sun's strong gravity holds all eight planets in neat paths around it so nobody floats away."
      ],
      scale: "🚗 Fun Travel Time: If you drove a car on a highway to the Sun without stopping, it would take about 170 years!",
      fact: "The Sun is SO enormous that 109 Earths lined up side-by-side would just barely stretch across its middle!",
      mascotMood: "cool",
      mascotTip: "Whoa, it's bright here! I put on my space sunglasses. Try pressing 'Compare 109 Earths'!"
    },
    {
      id: 2,
      badge: "Chapter 2",
      icon: "🪐",
      title: "Our Solar System",
      subtitle: "Eight Amazing Planets in Orbit",
      interactBadge: "🪐 Planet Explorer",
      hint: "Tap any orbiting planet to zoom in and hear its secret!",
      sentences: [
        "Eight wonderful planets travel in a big oval orbit around our Sun, just like race cars on invisible tracks.",
        "The first four—Mercury, Venus, Earth, and Mars—are small, rocky worlds you could stand on.",
        "Farther out are the four giants: stormy Jupiter, ringed Saturn, sideways Uranus, and windy blue Neptune!",
        "Each planet takes its own time to finish one full trip—one year—around the Sun."
      ],
      scale: "🧠 Easy Memory Trick: My Very Educated Mother Just Served Us Noodles!",
      fact: "Saturn is so light for its giant size that if you had a bathtub big enough, Saturn would actually float in water!",
      mascotMood: "curious",
      mascotTip: "Tap any planet on the right page—or pause the planets so they are super easy to catch!"
    },
    {
      id: 3,
      badge: "Chapter 3",
      icon: "🌍",
      title: "Wonderful Earth",
      subtitle: "Why We Have Day and Night",
      interactBadge: "🌍 Spin the Earth",
      hint: "Spin Earth or tap Day and Night to switch India from sunny daytime to starry night!",
      sentences: [
        "Earth is our special blue-and-green home, wrapped in a cozy blanket of air called the atmosphere.",
        "Earth spins slowly like a giant top, making one full turn every 24 hours.",
        "When your side of Earth faces the Sun, the sky turns bright blue and it is daytime!",
        "As Earth keeps spinning away from the Sun, your side enters Earth's shadow—and it is bedtime under the stars."
      ],
      scale: "✈️ Super Speed: Even while you sit still reading this book, Earth is spinning you around faster than a race car!",
      fact: "More than two-thirds of Earth is covered in shimmering blue oceans—that is why astronauts call it the Blue Marble.",
      mascotMood: "happy",
      mascotTip: "Watch the little glowing pin on India! Can you spin Earth until it's lunchtime in Mumbai?"
    },
    {
      id: 4,
      badge: "Chapter 4",
      icon: "🌙",
      title: "The Magical Moon",
      subtitle: "Moon Phases & Super Jumps",
      interactBadge: "🌙 Moon Lab",
      hint: "Switch between 5 Moon phases or press 'Moon Jump!' to bounce in low gravity!",
      sentences: [
        "The Moon is Earth's rocky neighbour and our natural satellite, circling Earth about once every month.",
        "The Moon does not make its own light—it glows like a mirror by bouncing sunlight down to us!",
        "As it circles Earth, we see different lit shapes called phases, from a thin crescent smile to a big Full Moon.",
        "Its dusty surface is covered with round bowls called craters, and its gravity is six times weaker than Earth's!"
      ],
      scale: "🚗 Fun Travel Time: Driving a highway car to the Moon would take about 5 months—a fast crewed rocket can get there in 3 days!",
      fact: "Because the Moon has weak gravity, if you jump 1 foot high on Earth, you could leap 6 feet high on the Moon!",
      mascotMood: "excited",
      mascotTip: "Press 'Moon Jump!' to watch our astronaut bounce in super slow-motion!"
    },
    {
      id: 5,
      badge: "Chapter 5",
      icon: "🚀",
      title: "Mighty Space Rockets",
      subtitle: "3... 2... 1... Blast Off!",
      interactBadge: "🚀 Launch Pad",
      hint: "Press the big Launch button to hear the countdown and blast off into space!",
      sentences: [
        "To escape Earth's strong pull of gravity, astronauts ride inside towering, thunderous space rockets!",
        "A rocket burns special fuel that shoots super-hot gas downward, pushing the rocket upward like a giant balloon zooming when you let go.",
        "As the rocket climbs higher, it drops empty lower fuel tanks in stages so the top spacecraft gets lighter and faster.",
        "In just a few minutes, a rocket zooms past the edge of space, and in about ten minutes it reaches orbit!"
      ],
      scale: "🏎️ Rocket Speed: A space rocket flies about 30 times faster than a passenger airplane!",
      fact: "A rocket's engines roar so loudly at lift-off that engineers spray huge waterfalls of water on the launch pad to soak up the sound!",
      mascotMood: "excited",
      mascotTip: "Hold onto your ears! Tap 'Launch Rocket!' and count down with me: 3, 2, 1!"
    },
    {
      id: 6,
      badge: "Chapter 6",
      icon: "🇮🇳",
      title: "India in Space!",
      subtitle: "ISRO, Chandrayaan-3 & Pragyan Rover",
      interactBadge: "🇮🇳 ISRO Mission Control",
      hint: "Land the Vikram lander safely near the Moon's South Pole, then drive the Pragyan rover!",
      sentences: [
        "India's brilliant space agency, ISRO, launches mighty rockets right from Sriharikota island near the sea!",
        "In August 2023, Chandrayaan-3 made world history by becoming the very first mission to land near the Moon's South Pole.",
        "A little six-wheeled solar rover named Pragyan rolled gently down a ramp and discovered sulphur and other minerals in the lunar soil!",
        "ISRO also sent Mangalyaan to Mars, Aditya-L1 to study the Sun, and is preparing Gaganyaan to fly Indian astronauts into space!"
      ],
      scale: "🇮🇳 Pride Fact: Pragyan's rear wheels were specially engraved with India's National Emblem and the ISRO logo to stamp them into the Moon's soil!",
      fact: "Because there is no wind or rain on the Moon, Pragyan's tiny wheel tracks can stay there for millions of years!",
      mascotMood: "proud",
      mascotTip: "Jai Hind, Explorer! Tap 'Soft Land Vikram!' and then drive our Pragyan rover to scan Moon rocks!"
    },
    {
      id: 7,
      badge: "Chapter 7",
      icon: "🍝",
      title: "Astronaut Daily Life",
      subtitle: "How Do They Eat, Sleep & Brush Teeth?",
      interactBadge: "🧑‍🚀 Space Life Sim",
      hint: "Tap Eat, Sleep, Brush Teeth, or Exercise to see funny everyday life on a space station!",
      sentences: [
        "Ever wonder what an astronaut does all day on the International Space Station?",
        "At bedtime, there is no up or down—so astronauts zip themselves into cozy sleeping bags velcroed right onto the wall!",
        "They drink juice through special pouches with clips, eat soft tortillas instead of crumbly bread, and swallow minty toothpaste after brushing.",
        "Every day they also strap themselves to a treadmill for two hours of exercise so their muscles stay super strong!"
      ],
      scale: "🌅 Wild Space Schedule: The space station zooms around Earth so fast that astronauts see 16 sunrises every single day!",
      fact: "Regular bread crumbs are banned in space because floating crumbs could tickle noses or drift into computer buttons!",
      mascotMood: "curious",
      mascotTip: "Imagine sleeping standing up on a wall! Tap the four activity buttons to watch our astronaut!"
    },
    {
      id: 8,
      badge: "Chapter 8",
      icon: "🛸",
      title: "Floating in Microgravity",
      subtitle: "Inside a Weightless Spaceship Cabin",
      interactBadge: "🎈 Microgravity Lab",
      hint: "Tap anywhere in the cabin to gently push floating toys, snacks, and bubbles—or toggle Gravity!",
      sentences: [
        "Up inside a spaceship circling Earth, astronauts feel microgravity—often nicknamed zero gravity!",
        "Earth's gravity still pulls on the spaceship, but it zooms sideways so fast that astronauts and toys fall smoothly around Earth together—making everything float!",
        "A splash of water forms a wiggly, shiny crystal ball in mid-air that astronauts can catch right with their mouths.",
        "Astronauts do slow-motion backflips and zoom from room to room with just one tiny fingertip push against a wall!"
      ],
      scale: "📏 Tall Trick: Without gravity squishing your spine, astronauts actually grow up to 2 inches taller while living in space!",
      fact: "When astronauts come back home to Earth, they sometimes forget gravity pulls things down and accidentally let go of their cups in mid-air!",
      mascotMood: "happy",
      mascotTip: "Tap the floating water drops and space snacks to bounce them around—or flip the Gravity switch!"
    },
    {
      id: 9,
      badge: "Chapter 9",
      icon: "✨",
      title: "Star Pictures: Constellations",
      subtitle: "Connect-the-Dots in the Night Sky",
      interactBadge: "⭐ Star Connector",
      hint: "Tap the glowing numbered stars in order to draw Saptarishi (Big Dipper) or Orion the Hunter!",
      sentences: [
        "Long ago, before television or maps, stargazers looked up and imagined giant pictures connecting bright stars.",
        "These starry connect-the-dots patterns are called constellations, and sailors used them like a compass in the sky!",
        "The Big Dipper looks like a giant soup spoon inside the Great Bear constellation, and in India its seven bright stars are famous as Saptarishi.",
        "Another famous sky picture is Orion the Hunter, easy to spot because of the three bright stars lined up in his belt!"
      ],
      scale: "🔭 Stargazing Tip: Stars look tiny only because they are trillions of kilometres away—many are actually bigger than our Sun!",
      fact: "Astronomers have divided the whole sky into 88 official constellations, including a Lion, a Swan, and a Flying Horse!",
      mascotMood: "curious",
      mascotTip: "Tap star 1, then 2, then 3... Watch the magical sky lines light up!"
    },
    {
      id: 10,
      badge: "Chapter 10",
      icon: "☄️",
      title: "Comets & Black Holes",
      subtitle: "Icy Visitors & Cosmic Gravity Swirls",
      interactBadge: "🕳️ Deep Space Lab",
      hint: "Launch a sparkling icy Comet past the Sun, or toss stardust toward the swirling Black Hole!",
      sentences: [
        "Far beyond the planets live icy travellers called comets—like giant frozen snowballs mixed with sparkling space dust.",
        "When a comet swoops close to the warm Sun, its ice turns straight into glowing gas, painting a bright tail millions of kilometres long!",
        "Way out in deep space are mysterious black holes—places where a giant old star squished down super tightly.",
        "A black hole's gravity is so unbelievably strong that it bends starlight around it like a magic swirl!"
      ],
      scale: "🛡️ Don't Worry: The nearest known black hole is over 1,500 light-years away—Earth is 100% safe and cozy!",
      fact: "A comet's glowing tail always points AWAY from the Sun, blown backward by the Sun's invisible wind!",
      mascotMood: "excited",
      mascotTip: "Tap anywhere in deep space to launch a comet or watch stardust swirl around the Black Hole!"
    },
    {
      id: 11,
      badge: "Final Mission",
      icon: "🏆",
      title: "Junior Astronaut Quiz",
      subtitle: "Earn Your Official Space Explorer Badge!",
      interactBadge: "🏅 Badge Mission",
      hint: "Answer 6 randomized space questions to unlock and download your golden Space Badge!",
      sentences: [
        "Congratulations, Space Explorer! You have travelled from the fiery Sun to ISRO's Moon rover and all the way to distant black holes.",
        "Now it is time for your final mission: a fun 6-question Junior Astronaut Challenge!",
        "Every time you replay, you will get fresh surprise questions from our 20-question Space Bank.",
        "Finish the mission to unlock your personalized, downloadable Certified Junior Space Explorer Badge!"
      ],
      scale: null,
      fact: "Real astronauts train for years, learn robotics, and even practice spacewalks underwater in giant swimming pools!",
      mascotMood: "proud",
      mascotTip: "You've got this, Captain! I'll be cheering for every right answer!"
    }
  ],

  // 20-Question Randomized Space Quiz Bank (6 picked fresh each game)
  quizBank: [
    {
      q: "☀️ What kind of object is our Sun?",
      options: ["An enormous glowing star", "A rocky planet", "A big yellow moon", "An icy comet"],
      answer: 0,
      fact: "Spot on! The Sun is an enormous, medium-sized yellow star made of super-hot glowing gas."
    },
    {
      q: "🪐 Which planet is famous for wearing giant sparkling ice rings?",
      options: ["Mars", "Mercury", "Saturn", "Venus"],
      answer: 2,
      fact: "Yes! Saturn's rings are made of billions of chunks of ice and space rock."
    },
    {
      q: "🌍 Why do we have daytime and nighttime on Earth?",
      options: ["The Sun turns off at night", "Earth spins around like a top", "Clouds hide the Sun", "The Moon eats the Sun"],
      answer: 1,
      fact: "Brilliant! Earth spins once every 24 hours, giving us day and night."
    },
    {
      q: "🇮🇳 What was the name of ISRO's little 6-wheeled Moon rover on Chandrayaan-3?",
      options: ["Pragyan", "Apollo", "Voyager", "Curiosity"],
      answer: 0,
      fact: "Jai Hind! Pragyan rolled off the Vikram lander near the Moon's South Pole!"
    },
    {
      q: "🌙 Why can an astronaut jump 6 times higher on the Moon than on Earth?",
      options: ["Space boots have springs", "The Moon is made of rubber", "The Moon has weaker gravity", "There is wind pushing them"],
      answer: 2,
      fact: "Super! The Moon is smaller than Earth, so its gravity pull is 6 times weaker."
    },
    {
      q: "🔴 Which planet is called the Red Planet because of its rusty dust?",
      options: ["Neptune", "Mars", "Jupiter", "Uranus"],
      answer: 1,
      fact: "Right! Rusty iron dust makes Mars glow orange-red."
    },
    {
      q: "🛌 How do astronauts sleep inside the International Space Station?",
      options: ["In heavy iron beds", "Inside sleeping bags attached to the wall", "On a sofa", "They never sleep"],
      answer: 1,
      fact: "Haha, yes! They strap their sleeping bags to the wall so they don't float away!"
    },
    {
      q: "🥖 Why do astronauts eat soft tortillas instead of regular crumbly bread?",
      options: ["They don't like toast", "Floating crumbs can drift into buttons and eyes", "Bread turns blue in space", "Tortillas are magnetic"],
      answer: 1,
      fact: "Clever! Floating crumbs in microgravity can cause big trouble inside a spaceship."
    },
    {
      q: "🔥 Which planet is the HOTTEST in our Solar System?",
      options: ["Venus", "Mercury", "Mars", "Neptune"],
      answer: 0,
      fact: "Awesome memory! Thick clouds trap heat on Venus, making it hotter than Mercury."
    },
    {
      q: "👑 Which is the BIGGEST planet in our Solar System?",
      options: ["Earth", "Saturn", "Jupiter", "Neptune"],
      answer: 2,
      fact: "Yes! Giant Jupiter could fit more than 1,300 Earths inside it!"
    },
    {
      q: "☄️ What happens when an icy comet flies close to the warm Sun?",
      options: ["It turns into a planet", "Its ice turns straight into glowing gas and a bright tail", "It freezes solid", "It disappears forever"],
      answer: 1,
      fact: "Correct! Heat turns the comet's ice straight into gas and dust, creating a bright glowing tail."
    },
    {
      q: "⭐ What do we call an official star picture in the night sky, like Orion or the Great Bear?",
      options: ["A crater", "A constellation", "An atmosphere", "A solar flare"],
      answer: 1,
      fact: "Starry job! Constellations like Orion and the Great Bear (home to Saptarishi, the Big Dipper) are sky pictures."
    },
    {
      q: "🇮🇳 Which Indian mission flew all the way to study the Sun?",
      options: ["Aditya-L1", "Chandrayaan-1", "Gaganyaan", "Aryabhata"],
      answer: 0,
      fact: "Brilliant! 'Aditya' means Sun in Sanskrit, and Aditya-L1 studies the Sun for ISRO!"
    },
    {
      q: "🥣 What are the big round bowl-shaped dents on the Moon called?",
      options: ["Orbits", "Comets", "Craters", "Galaxies"],
      answer: 2,
      fact: "Spot on! Craters were carved out when space rocks bumped into the Moon."
    },
    {
      q: "🎳 Which icy blue-green planet rolls sideways around the Sun like a bowling ball?",
      options: ["Uranus", "Earth", "Mercury", "Venus"],
      answer: 0,
      fact: "Yes! Uranus is tilted right over on its side!"
    },
    {
      q: "🕳️ What makes a Black Hole so special in deep space?",
      options: ["It is painted black", "Its gravity is so strong even light cannot escape", "It is made of chocolate", "It has 100 rings"],
      answer: 1,
      fact: "Whoa, right! A black hole's super-strong gravity bends light itself."
    },
    {
      q: "💧 What shape does a splash of water make when floating in Microgravity (Zero-G)?",
      options: ["A flat square", "A floating round bubble ball", "A spiky triangle", "It turns into sand"],
      answer: 1,
      fact: "Cool! Water pulls itself into shiny, jiggly floating spheres in orbit."
    },
    {
      q: "🌤️ What is the invisible blanket of air around Earth called?",
      options: ["The Atmosphere", "The Galaxy", "The Orbit", "The Rover"],
      answer: 0,
      fact: "Yes! Our atmosphere gives us air to breathe and shields us from space rocks."
    },
    {
      q: "☀️ About how many Earths lined up side-by-side equal the width of the Sun?",
      options: ["5 Earths", "20 Earths", "109 Earths", "2 Earths"],
      answer: 2,
      fact: "Amazing! 109 Earths side-by-side match the width of our enormous Sun."
    },
    {
      q: "🌅 How many sunrises do astronauts on the Space Station see in a single day?",
      options: ["1 sunrise", "2 sunrises", "16 sunrises", "Zero sunrises"],
      answer: 2,
      fact: "Wow, right! They zoom around Earth every 90 minutes, seeing 16 sunrises each day!"
    }
  ]
};