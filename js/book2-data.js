/* =========================================================
   Cosmic Explorer — Book 2: Sky Shows & Earth's Secrets
   (Backtested & Fact-Checked Edition)
   ========================================================= */
window.COSMIC_BOOKS = window.COSMIC_BOOKS || {};

window.COSMIC_BOOKS.book2 = {
  id: "book2",
  title: "Sky Shows & Earth's Secrets",
  shortTitle: "Book 2: Sky Shows",
  subtitle: "Seasons, Eclipses, Tides, Auroras & India's Night Sky",
  coverIcon: "🌌",
  themeColor: "#00b8a9",
  badgeTitle: "CERTIFIED SKY WATCHER",
  badgeIcon: "🔭",
  quizChapterId: 7,

  // Tap-a-Word Kid Glossary for Book 2
  glossary: {
    "axis": {
      term: "Earth's Axis",
      phonetic: "AK-sis",
      emoji: "🌍",
      def: "An imaginary straight line running through Earth from the North Pole to the South Pole—Earth spins around it like a tilted spinning top!"
    },
    "seasons": {
      term: "Seasons",
      phonetic: "SEE-zunz",
      emoji: "🌦️",
      def: "Summer, winter, spring, and autumn—caused by Earth's tilted axis changing how directly sunlight hits our part of the planet."
    },
    "solar eclipse": {
      term: "Solar Eclipse",
      phonetic: "SO-lar ih-KLIPS",
      emoji: "🌑",
      def: "When the Moon moves right between the Sun and Earth during daytime, blocking sunlight and casting a shadow on Earth."
    },
    "lunar eclipse": {
      term: "Lunar Eclipse",
      phonetic: "LOO-nar ih-KLIPS",
      emoji: "🩸",
      def: "When Earth moves right between the Sun and the Moon at night, casting Earth's shadow across the Full Moon and often turning it coppery red."
    },
    "tides": {
      term: "Ocean Tides",
      phonetic: "TYDZ",
      emoji: "🌊",
      def: "The steady daily rising and falling of ocean water along beaches, mainly caused by the pull of the Moon's gravity."
    },
    "aurora": {
      term: "Aurora",
      phonetic: "aw-ROAR-uh",
      emoji: "🌌",
      def: "Glowing curtains of green, pink, and purple light dancing high in the night sky when tiny particles from the Sun hit Earth's upper air."
    },
    "solar wind": {
      term: "Solar Wind",
      phonetic: "SO-lar WIND",
      emoji: "💨",
      def: "A fast, invisible stream of tiny charged particles blowing outward from the Sun in all directions through space."
    },
    "magnetic field": {
      term: "Magnetic Field",
      phonetic: "mag-NET-ik FEELD",
      emoji: "🧲",
      def: "An invisible superhero shield around Earth created by swirling liquid iron deep inside our planet's core."
    },
    "meteor": {
      term: "Meteor",
      phonetic: "MEE-tee-or",
      emoji: "🌠",
      def: "A bright streak of light—nicknamed a shooting star—made when a tiny speck of space dust zips into Earth's air and burns up."
    },
    "meteorite": {
      term: "Meteorite",
      phonetic: "MEE-tee-or-ite",
      emoji: "🪨",
      def: "A space rock big enough to survive its fiery trip through Earth's atmosphere and land right on the ground!"
    },
    "pole star": {
      term: "Pole Star (Dhruva Tara)",
      phonetic: "POHL STAR",
      emoji: "⭐",
      def: "A bright star sitting almost straight above Earth's North Pole, so it stays in the exact same northern spot all night long."
    },
    "gravity": {
      term: "Gravity",
      phonetic: "GRAV-ih-tee",
      emoji: "🍎",
      def: "An invisible pulling force that holds us on Earth and lets the Moon tug on our planet's oceans."
    },
    "atmosphere": {
      term: "Atmosphere",
      phonetic: "AT-mus-feer",
      emoji: "🌤️",
      def: "The protective blanket of air wrapped around Earth that lets us breathe and burns up tiny space dust before it hits the ground."
    },
    "orbit": {
      term: "Orbit",
      phonetic: "OR-bit",
      emoji: "🔄",
      def: "The invisible curved track that Earth follows around the Sun, and the Moon follows around Earth."
    }
  },

  // 7 Hidden Space Secrets (1 per chapter 0–6)
  secrets: [
    { chapter: 0, icon: "🔭", name: "Golden Sky Spyglass", pos: { bottom: "16px", right: "18px" } },
    { chapter: 1, icon: "🌻", name: "Tilted Sun Compass", pos: { top: "54px", right: "18px" } },
    { chapter: 2, icon: "🕶️", name: "Certified Eclipse Shades", pos: { bottom: "66px", right: "16px" } },
    { chapter: 3, icon: "🐚", name: "High-Tide Seashell", pos: { top: "56px", right: "22px" } },
    { chapter: 4, icon: "✨", name: "Ladakh Aurora Spark", pos: { bottom: "68px", right: "18px" } },
    { chapter: 5, icon: "🪨", name: "Lonar Crater Pebble", pos: { top: "52px", right: "20px" } },
    { chapter: 6, icon: "🧭", name: "Dhruva Star Compass", pos: { bottom: "66px", right: "16px" } }
  ],

  // 8 Chapters (Cover + 6 Interactive Sky Labs + Final Sky Watcher Quiz)
  chapters: [
    {
      id: 0,
      badge: "Book 2 Cover",
      icon: "🌌",
      title: "Sky Shows & Earth's Secrets",
      subtitle: "Amazing Space Magic You Can See From Home!",
      interactBadge: "✨ Magic Sky Cover",
      hint: "Tap anywhere in the night sky to paint glowing aurora ribbons and shooting stars!",
      sentences: [
        "Welcome back, Space Explorer! You mastered Book 1, so Cosmo has unlocked a brand-new adventure!",
        "Space is not just far away—it puts on dazzling shows right above your rooftop every single week.",
        "In this book, you will tilt Earth to change seasons, line up shadows for an eclipse, pull giant ocean tides, and spot real planets from India's night sky!",
        "Ready to become a Certified Sky Watcher? Turn the page and let the sky show begin!"
      ],
      scale: null,
      fact: "Every single night, millions of tiny space pebbles smaller than a grain of sand flash brightly high in Earth's sky!",
      mascotMood: "excited",
      mascotTip: "Woof! Welcome to Book 2! Tap the dark sky on the right to paint shimmering sky lights!"
    },
    {
      id: 1,
      badge: "Chapter 1",
      icon: "🌦️",
      title: "Why We Have Seasons",
      subtitle: "Earth's Clever 23.5-Degree Tilt!",
      interactBadge: "🌍 Tilt & Seasons Lab",
      hint: "Switch between June, September, December, and March to see how Earth's tilt changes sunlight on India!",
      sentences: [
        "Have you ever wondered why May feels super hot in India while December feels cool and cozy?",
        "Many people guess Earth moves closer to the Sun in summer—but surprise! Seasons happen because Earth leans sideways on a tilted axis!",
        "When the northern half of Earth tilts toward the Sun in June, sunlight shines straight down and days are longer, giving us warm summer.",
        "Six months later in December, our half tilts away from the Sun, so sunlight spreads out gently at a slant and brings cool winter!"
      ],
      scale: "🤯 Mind-Blowing Fact: Earth is actually slightly CLOSER to the Sun in early January—right in the middle of India's winter!",
      fact: "Because Earth is tilted, while kids in India wear sweaters in December, kids in Australia on the southern half are enjoying sunny summer beaches!",
      mascotMood: "curious",
      mascotTip: "Tap the 4 season buttons to move Earth around the Sun—watch how Earth's tilt stays pointed the same way!"
    },
    {
      id: 2,
      badge: "Chapter 2",
      icon: "🌑",
      title: "Solar & Lunar Eclipses",
      subtitle: "A Giant Cosmic Game of Hide-and-Seek!",
      interactBadge: "🌓 Eclipse Simulator",
      hint: "Move the Moon into position to trigger a Daytime Solar Eclipse or a Red Lunar Eclipse!",
      sentences: [
        "Sometimes the Sun, Earth, and Moon line up in a neat straight row and play a giant game of shadow tag!",
        "During a solar eclipse, the Moon slides right between the Sun and Earth, turning bright daytime sky into twilight for a few magical minutes.",
        "During a lunar eclipse, Earth steps right between the Sun and the Full Moon, casting Earth's huge shadow across the Moon.",
        "Earth's atmosphere bends warm red sunset light onto the shadowed Moon, making it glow like a coppery Blood Moon!"
      ],
      scale: "🕶️ Super Safety Rule: A Lunar Eclipse is 100% safe to watch with bare eyes, but NEVER look directly at a Solar Eclipse without certified eclipse glasses!",
      fact: "The Sun is about 400 times wider than the Moon—and also about 400 times farther away! That lucky match lets the tiny Moon cover the giant Sun almost perfectly!",
      mascotMood: "cool",
      mascotTip: "Try both buttons! Watch the dark shadow cross Earth during a Solar Eclipse, then make a glowing red Blood Moon!"
    },
    {
      id: 3,
      badge: "Chapter 3",
      icon: "🌊",
      title: "Ocean Tides",
      subtitle: "How the Moon Hugs Earth's Seas!",
      interactBadge: "🌊 Tidal Pull Lab",
      hint: "Orbit the Moon around Earth or line up the Sun to see High Tide and Low Tide at the beach!",
      sentences: [
        "If you build a sandcastle on a beach in the morning, the ocean waves might creep up and wash it away by afternoon!",
        "That gentle rise and fall of sea water is called tides, and the Moon's invisible gravity is the boss behind it.",
        "As the Moon circles us, its pull stretches Earth's oceans into two big watery bulges—one facing the Moon, and another on the exact opposite side of Earth!",
        "As Earth spins once each day, most beaches pass through two high tides and two low tides every single day."
      ],
      scale: "🌊 Extra-Strong Spring Tides: When the Sun and Moon line up on Full Moon or New Moon days, they pull together to make extra-high tides!",
      fact: "Even though the Sun is millions of times heavier than the Moon, the Moon is so much closer that it pulls Earth's ocean tides more than twice as strongly!",
      mascotMood: "happy",
      mascotTip: "Watch the little beach house on Earth spin in and out of the blue ocean bulges!"
    },
    {
      id: 4,
      badge: "Chapter 4",
      icon: "🌌",
      title: "Dancing Auroras",
      subtitle: "Nature's Giant Neon Light Show!",
      interactBadge: "✨ Aurora Painter",
      hint: "Launch a gust of Solar Wind at Earth's magnetic shield—or tap the sky to ripple the glowing aurora curtains!",
      sentences: [
        "Near the icy North and South Poles, the dark night sky sometimes lights up with glowing curtains of green, pink, and violet called an aurora!",
        "The show starts on the Sun, which constantly blows a breezy stream of tiny charged particles called the solar wind.",
        "Earth's invisible magnetic field acts like a superhero shield, steering those speeding particles safely toward the poles.",
        "High in Earth's atmosphere, the particles gently bump into oxygen and nitrogen gas, making the sky glow just like a giant neon sign!"
      ],
      scale: "🇮🇳 Cool India Fact: During rare, super-strong solar storms, shimmering red auroras have even been photographed high up in Ladakh!",
      fact: "Bumping into oxygen gas makes green or red auroras, while bumping into nitrogen gas paints electric purple and blue!",
      mascotMood: "excited",
      mascotTip: "Tap 'Send Solar Storm!' to watch Earth's magnetic shield guide golden particles into glowing green curtains!"
    },
    {
      id: 5,
      badge: "Chapter 5",
      icon: "🌠",
      title: "Shooting Stars & Meteors",
      subtitle: "Fiery Space Dust & Crater Lakes!",
      interactBadge: "☄️ Meteor Shower Sky",
      hint: "Tap anywhere in the night sky to zoom space dust through Earth's atmosphere—or trigger a full Meteor Shower!",
      sentences: [
        "Have you ever seen a bright streak zip across the night sky and heard someone shout, 'Make a wish on a shooting star!'?",
        "A shooting star is not really a star falling—it is a meteor, usually a tiny crumb of comet dust no bigger than a grain of sand!",
        "When that tiny speck dives into Earth's atmosphere at super speed, it squishes and heats the air in front of it until it flashes brightly and vanishes.",
        "Once in a long while, a bigger space rock survives the fiery ride and lands on the ground—then scientists call it a meteorite!"
      ],
      scale: "🇮🇳 Maharashtra Space Treasure: Lonar Crater Lake in Maharashtra was carved tens of thousands of years ago when a giant meteorite slammed into solid rock!",
      fact: "A meteor zips into Earth's sky up to 70 kilometres every second—nearly 80 times faster than a speeding bullet!",
      mascotMood: "excited",
      mascotTip: "Tap the sky to launch meteors, or press 'Meteor Shower!' for a dazzling starry fireworks show!"
    },
    {
      id: 6,
      badge: "Chapter 6",
      icon: "🧭",
      title: "India's Balcony Sky Guide",
      subtitle: "Real Treasures You Can Spot Tonight!",
      interactBadge: "🔭 Balcony Starfinder",
      hint: "Tap glowing objects in the Indian night sky to learn how to spot Venus, Jupiter, Orion, and Dhruva Tara!",
      sentences: [
        "You do not need a giant telescope to be a real astronomer—just step onto a terrace or park after sunset and look up!",
        "How do you tell a star from a planet? Stars twinkle rapidly like tiny fairy lights, while bright planets shine with a calm, steady glow!",
        "Look west right after sunset or east before sunrise to spot super-bright Venus, or look higher for creamy-white Jupiter.",
        "If you spot the seven spoon-shaped stars of Saptarishi in the northern sky, trace a straight line from its two front stars to find the Pole Star—Dhruva Tara!"
      ],
      scale: "🧭 Traveller's Secret: Because Dhruva Tara stays right above the North Pole, sailors and travellers across India used it as a free sky compass for thousands of years!",
      fact: "Venus shines so brightly in our twilight sky that it is the brightest natural object at night right after our Moon!",
      mascotMood: "proud",
      mascotTip: "Tap Venus, Jupiter, Saptarishi, and Dhruva Tara in the night sky to learn how to find them from home!"
    },
    {
      id: 7,
      badge: "Final Mission",
      icon: "🏆",
      title: "Sky Watcher Challenge",
      subtitle: "Earn Your Official Sky Watcher Badge!",
      interactBadge: "🔭 Sky Badge Mission",
      hint: "Answer 6 randomized Sky Show questions to unlock and download your Book 2 Sky Watcher Badge!",
      isQuiz: true,
      sentences: [
        "Bravo, Space Explorer! You have discovered the secret behind Earth's seasons, eclipses, ocean tides, glowing auroras, and shooting stars.",
        "Now it is time for your Book 2 Final Mission: a fun 6-question Sky Watcher Challenge!",
        "Every replay picks fresh surprise questions from our 18-question Sky Science Bank.",
        "Complete the mission to unlock your personalized, downloadable Certified Sky Watcher Badge!"
      ],
      scale: null,
      fact: "Many famous discoveries—including brand-new comets—were first spotted by amateur backyard stargazers using simple binoculars!",
      mascotMood: "proud",
      mascotTip: "Ready to earn your Sky Watcher Badge? Let's ace this mission together!"
    }
  ],

  // 18-Question Fact-Checked Quiz Bank for Book 2 (6 picked fresh each game)
  quizBank: [
    {
      q: "🌦️ What is the REAL reason Earth has summer and winter seasons?",
      options: ["Earth's axis is tilted at 23.5 degrees", "The Sun turns its heat down", "Earth gets much closer in summer", "The Moon blocks the wind"],
      answer: 0,
      fact: "Spot on! Earth's 23.5-degree tilt changes how directly sunlight hits our hemisphere."
    },
    {
      q: "❄️ True or Surprise: When is Earth actually slightly CLOSER to the Sun?",
      options: ["In May during summer", "In early January during India's winter!", "Never—distance never changes", "Only during a solar eclipse"],
      answer: 1,
      fact: "Amazing memory! Earth is closest to the Sun in early January—proving tilt causes seasons, not distance!"
    },
    {
      q: "🌑 What lines up in the MIDDLE during a Solar Eclipse?",
      options: ["Earth", "Mars", "The Moon", "Jupiter"],
      answer: 2,
      fact: "Correct! The Moon moves between the Sun and Earth, casting a daytime shadow on us."
    },
    {
      q: "🩸 What lines up in the MIDDLE during a Lunar Eclipse (Blood Moon)?",
      options: ["Earth", "The Moon", "Venus", "A comet"],
      answer: 0,
      fact: "Yes! Earth sits between the Sun and the Full Moon, casting a reddish shadow on the Moon."
    },
    {
      q: "🕶️ Which safety rule is a MUST during a Solar Eclipse?",
      options: ["Wear winter gloves", "Never look directly at the Sun without certified eclipse glasses", "Stand in a puddle", "Close your ears"],
      answer: 1,
      fact: "Super safe! Even a partly covered Sun can hurt your eyes without certified eclipse glasses."
    },
    {
      q: "🌊 What is the MAIN cause of ocean high tides and low tides on Earth?",
      options: ["Giant whales swimming", "The pull of the Moon's gravity", "Boats making waves", "Rain falling in the sea"],
      answer: 1,
      fact: "Right! The Moon's gravity pulls Earth's oceans into two giant tidal bulges."
    },
    {
      q: "🏖️ About how many high tides does a beach usually get in one day?",
      options: ["Two high tides", "Ten high tides", "Zero high tides", "One high tide a month"],
      answer: 0,
      fact: "Brilliant! Earth spins through both ocean bulges, giving most coasts two high tides every day."
    },
    {
      q: "🌌 What starts the glowing Northern and Southern Lights (Auroras)?",
      options: ["City street lamps", "Charged solar wind particles hitting Earth's upper atmosphere", "Giant fireflies", "Icebergs reflecting streetlights"],
      answer: 1,
      fact: "Yes! Earth's magnetic field funnels solar wind particles toward the poles, making sky gases glow!"
    },
    {
      q: "💚 Which gas in Earth's upper sky glows bright GREEN during an aurora?",
      options: ["Oxygen", "Helium", "Steam", "Carbon"],
      answer: 0,
      fact: "Awesome! Excited oxygen atoms high in the sky create the famous glowing green auroras."
    },
    {
      q: "🇮🇳 In which high-altitude Indian region have rare red auroras been photographed during big solar storms?",
      options: ["Goa", "Ladakh", "Kerala", "Thar Desert"],
      answer: 1,
      fact: "Cool, right? Clear dark skies at Hanle in Ladakh have captured rare red auroras!"
    },
    {
      q: "🌠 What is a 'shooting star' (meteor) usually made of?",
      options: ["A giant falling sun", "A tiny grain of space dust burning up in Earth's air", "A piece of the Moon", "A glowing cloud"],
      answer: 1,
      fact: "Spot on! Most shooting stars are tiny comet dust specks no bigger than a grain of sand."
    },
    {
      q: "🪨 What do scientists call a space rock that survives the sky and actually lands on the ground?",
      options: ["A meteorite", "An aurora", "A tide", "A nebula"],
      answer: 0,
      fact: "Yes! In the sky it is a meteor; once it lands on Earth, it becomes a meteorite!"
    },
    {
      q: "🇮🇳 Which famous lake in Maharashtra was carved by a giant meteorite impact long ago?",
      options: ["Dal Lake", "Lonar Crater Lake", "Chilika Lake", "Vembanad Lake"],
      answer: 1,
      fact: "Awesome local science! Lonar Crater Lake in Maharashtra is one of Earth's rare meteorite craters in basalt rock."
    },
    {
      q: "✨ How can you easily tell a bright planet from a star from your balcony at night?",
      options: ["Planets shine with a steady glow, while stars twinkle", "Planets flash red and green", "Stars move faster than planes", "Planets only appear at noon"],
      answer: 0,
      fact: "Great stargazing skill! Stars are tiny pinpoints shaken by air, so they twinkle; planets shine steady!"
    },
    {
      q: "🧭 Which star stays steady in the Northern sky and helped travellers find direction?",
      options: ["The Sun", "Dhruva Tara (the Pole Star)", "Venus", "Mars"],
      answer: 1,
      fact: "Brilliant! Dhruva Tara sits almost directly above Earth's North Pole."
    },
    {
      q: "🥄 Which famous 7-star Indian sky pattern helps you point straight to Dhruva Tara?",
      options: ["Orion's Belt", "Saptarishi (Big Dipper)", "The Southern Cross", "Saturn's Rings"],
      answer: 1,
      fact: "Yes! Follow the two front pointer stars of Saptarishi straight to Dhruva Tara!"
    },
    {
      q: "🌟 Which planet shines as the brightest planet in our evening or morning sky?",
      options: ["Mercury", "Neptune", "Venus", "Uranus"],
      answer: 2,
      fact: "Spot on! Venus's bright reflective clouds make it dazzle right after sunset or before sunrise."
    },
    {
      q: "🌊 When do Earth's oceans experience extra-strong 'Spring Tides'?",
      options: ["When the Sun, Earth, and Moon line up (Full or New Moon)", "Only during winter snow", "Only at midnight", "When there are no clouds"],
      answer: 0,
      fact: "Super! When the Sun and Moon line up, their gravity pulls together to make extra-high tides."
    }
  ]
};