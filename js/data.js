/* =========================================================
   Cosmic Explorer — Book 3: Wild Wonders of Deep Space
   (Backtested & Fact-Checked Edition)
   ========================================================= */
window.COSMIC_BOOKS = window.COSMIC_BOOKS || {};

window.COSMIC_BOOKS.book3 = {
  id: "book3",
  title: "Wild Wonders of Deep Space",
  shortTitle: "Book 3: Deep Space",
  subtitle: "Star Nurseries, Galaxies, Pluto, Exoplanets, JWST & Dinosaurs",
  coverIcon: "🌠",
  themeColor: "#7c3aed",
  hardcoverClass: "theme-purple",
  badgeTitle: "CERTIFIED DEEP SPACE EXPLORER",
  badgeLine1: "CERTIFIED DEEP SPACE",
  badgeLine2: "EXPLORER",
  badgeIcon: "🌌",
  quizChapterId: 7,

  // Tap-a-Word Kid Glossary for Book 3
  glossary: {
    "nebula": {
      term: "Nebula",
      phonetic: "NEB-yoo-luh",
      emoji: "☁️",
      def: "A gigantic, colourful cloud of gas and space dust where brand-new stars and planets are born—like a cosmic nursery!"
    },
    "red giant": {
      term: "Red Giant",
      phonetic: "RED JY-unt",
      emoji: "🔴",
      def: "An older star that puffs up enormous and glows bright orange-red as it runs low on fuel in its centre."
    },
    "white dwarf": {
      term: "White Dwarf",
      phonetic: "WYT DWORF",
      emoji: "💎",
      def: "The tiny, super-dense, glowing-hot leftover core of a Sun-sized star after it gently sheds its outer clouds."
    },
    "supernova": {
      term: "Supernova",
      phonetic: "SOO-per-NOH-vuh",
      emoji: "💥",
      def: "A colossal explosion at the end of a super-heavy star's life—briefly shining brighter than a whole galaxy of stars!"
    },
    "galaxy": {
      term: "Galaxy",
      phonetic: "GAL-uk-see",
      emoji: "🌀",
      def: "A massive swirling city of billions of stars, planets, and glowing gas clouds held together by gravity."
    },
    "milky way": {
      term: "Milky Way",
      phonetic: "MIL-kee WAY",
      emoji: "🌌",
      def: "Our home spiral galaxy! Every single star you can see individually in the night sky lives inside the Milky Way."
    },
    "light-year": {
      term: "Light-Year",
      phonetic: "LYT-yeer",
      emoji: "⚡",
      def: "A huge space distance—how far a beam of light zooms in one whole year, nearly 9.5 trillion kilometres!"
    },
    "dwarf planet": {
      term: "Dwarf Planet",
      phonetic: "DWORF PLAN-it",
      emoji: "❄️",
      def: "A round world that orbits the Sun just like a planet, but shares its crowded space lane with lots of other icy rocks."
    },
    "kuiper belt": {
      term: "Kuiper Belt",
      phonetic: "KY-per BELT",
      emoji: "🧊",
      def: "A giant, freezing ring of icy worlds and frozen comets circling the Sun way out beyond Neptune."
    },
    "exoplanet": {
      term: "Exoplanet",
      phonetic: "EK-soh-PLAN-it",
      emoji: "🪐",
      def: "A planet that orbits a distant star far outside our own Solar System!"
    },
    "telescope": {
      term: "Space Telescope",
      phonetic: "TEL-ih-skohp",
      emoji: "🔭",
      def: "A giant robot camera with super-curved mirrors that collects faint starlight to take crisp pictures of distant space."
    },
    "infrared": {
      term: "Infrared Light",
      phonetic: "IN-fruh-RED",
      emoji: "🌡️",
      def: "An invisible kind of heat light that our eyes cannot see—but the James Webb Telescope uses it to peek right through thick space dust!"
    },
    "asteroid": {
      term: "Asteroid",
      phonetic: "AS-tuh-royd",
      emoji: "🪨",
      def: "A rocky, lumpy space boulder left over from when our Solar System first formed billions of years ago."
    },
    "extinct": {
      term: "Extinct",
      phonetic: "ek-STINKT",
      emoji: "🦖",
      def: "When an entire group of living creatures disappears forever from Earth—like the giant dinosaurs of long ago."
    },
    "gravity": {
      term: "Gravity",
      phonetic: "GRAV-ih-tee",
      emoji: "🍎",
      def: "The invisible pulling force that gathers cosmic clouds into stars and holds entire galaxies together."
    },
    "orbit": {
      term: "Orbit",
      phonetic: "OR-bit",
      emoji: "🔄",
      def: "The curved space path that planets, telescopes, and even whole stars follow around something bigger."
    }
  },

  // 7 Hidden Space Secrets (1 per chapter 0–6)
  secrets: [
    { chapter: 0, icon: "🌌", name: "Starlight Prism", pos: { bottom: "16px", right: "18px" } },
    { chapter: 1, icon: "✨", name: "Stardust Gold Nugget", pos: { top: "54px", right: "18px" } },
    { chapter: 2, icon: "🌀", name: "Mini Spiral Galaxy", pos: { bottom: "66px", right: "16px" } },
    { chapter: 3, icon: "🤍", name: "Pluto's Ice Heart", pos: { top: "56px", right: "22px" } },
    { chapter: 4, icon: "🌅", name: "Twin-Sun Postcard", pos: { bottom: "68px", right: "18px" } },
    { chapter: 5, icon: "⬡", name: "Golden Mirror Hexagon", pos: { top: "52px", right: "20px" } },
    { chapter: 6, icon: "🪶", name: "Feathered Dino Fossil", pos: { bottom: "66px", right: "16px" } }
  ],

  // 8 Chapters (Cover + 6 Interactive Deep Space Labs + Final Deep Space Quiz)
  chapters: [
    {
      id: 0,
      badge: "Book 3 Cover",
      icon: "🌠",
      title: "Wild Wonders of Deep Space",
      subtitle: "Beyond Our Solar System to the Edge of the Universe!",
      interactBadge: "🌌 Deep Space Portal",
      hint: "Tap anywhere to burst glowing nebula clouds and swirl distant galaxies!",
      sentences: [
        "Whoa, Captain! You conquered our Solar System and mastered Earth's sky shows—now let us zoom way out into Deep Space!",
        "Beyond Neptune lie glowing star nurseries, giant swirling star cities, icy dwarf worlds, and real planets with two suns in the sky!",
        "You will unfold a golden space telescope, watch stars explode into cosmic stardust, and travel back 66 million years to the time of the dinosaurs!",
        "Strap into your hyper-rocket seat and turn the page—the wildest wonders of the universe await!"
      ],
      scale: null,
      fact: "Every single atom of iron in your blood and calcium in your bones was forged inside ancient stars that exploded long before Earth existed!",
      mascotMood: "excited",
      mascotTip: "Woof! Welcome to Book 3! Tap anywhere in the glowing nebula to paint new baby stars!"
    },
    {
      id: 1,
      badge: "Chapter 1",
      icon: "💥",
      title: "Birth & Life of a Star",
      subtitle: "From Dusty Clouds to Giant Supernovas!",
      interactBadge: "⭐ Star Life Lab",
      hint: "Step through a star's life—and compare a Sun-sized star with a Giant Supernova star!",
      sentences: [
        "Did you know stars are not there forever? Just like living things, stars are born, grow old, and shine out!",
        "Every star begins inside a glowing cosmic cloud of gas and dust called a nebula, where gravity squeezes the cloud tightly until its heart ignites!",
        "A medium star like our Sun shines for billions of years, then swells into a Red Giant before shrinking into a tiny sparkling White Dwarf.",
        "Super-heavy stars live fast and end in a titanic explosion called a supernova, scattering brand-new gold, iron, and oxygen across space to build future planets!"
      ],
      scale: "⏳ Sun's Age Check: Our Sun is about 4.6 billion years old—right in the middle of its life, with around 5 billion calm sunny years still to go!",
      fact: "During a supernova explosion, one single exploding star can briefly shine brighter than billions of stars in its whole galaxy combined!",
      mascotMood: "excited",
      mascotTip: "Try both star paths! Watch how a Sun-sized star ends gently while a Giant Star goes BOOM in a Supernova!"
    },
    {
      id: 2,
      badge: "Chapter 2",
      icon: "🌀",
      title: "Our Milky Way & Galaxies",
      subtitle: "A Giant Swirling City of Billions of Stars!",
      interactBadge: "🌌 Cosmic Zoom Lab",
      hint: "Zoom all the way out from Earth → Solar System → Milky Way → Distant Galaxies!",
      sentences: [
        "If Earth is your house and the Solar System is your neighbourhood, then a galaxy is a gigantic swirling city of stars!",
        "Our home galaxy is called the Milky Way—a flat, glowing pinwheel packed with more than 100 billion stars.",
        "Our Sun lives in a quiet outer spiral arm, and it takes our whole Solar System about 230 million years to finish just one orbit around the galaxy's centre!",
        "Far across deep space—about 2.5 million light-years away—waits our closest giant spiral neighbour, the Andromeda galaxy!"
      ],
      scale: "🦖 Galactic Year Fact: The very last time our Sun was at this exact spot in the Milky Way, early dinosaurs were just starting to roam Earth!",
      fact: "Astronomers estimate there are hundreds of billions—perhaps even trillions—of galaxies scattered across the observable universe!",
      mascotMood: "curious",
      mascotTip: "Tap the 4 Zoom buttons to fly from your home planet all the way out to a universe full of swirling galaxies!"
    },
    {
      id: 3,
      badge: "Chapter 3",
      icon: "❄️",
      title: "Pluto & The Dwarf Planets",
      subtitle: "The Little Icy World With a Giant Heart!",
      interactBadge: "🤍 Pluto Flyby Lab",
      hint: "Fly the New Horizons spacecraft past Pluto to snap a photo of its heart—or check the 3 Planet Rules!",
      sentences: [
        "For many years, tiny icy Pluto was counted as the ninth planet—until scientists discovered lots of other icy worlds just like it in the Kuiper Belt!",
        "In 2006, astronomers made a special club called the dwarf planets, and Pluto became its most famous superstar alongside Ceres, Eris, Haumea, and Makemake.",
        "Why is Pluto a dwarf planet? It orbits the Sun and is round, but it is too small to sweep all the other icy rocks out of its crowded orbit!",
        "In 2015, NASA's New Horizons spacecraft zoomed past Pluto and snapped a surprise photo—a huge, bright heart-shaped glacier made of frozen nitrogen!"
      ],
      scale: "🥶 Super Chilly: Pluto is so far from the Sun that its surface drops to around minus 230 degrees Celsius—cold enough to freeze the air we breathe into solid snow!",
      fact: "Pluto is actually smaller than Earth's Moon—it is narrower than the distance from Kashmir to Kanyakumari across India!",
      mascotMood: "happy",
      mascotTip: "Press 'Fly New Horizons Past Pluto!' to snap a close-up photo of Pluto's giant frozen heart!"
    },
    {
      id: 4,
      badge: "Chapter 4",
      icon: "🪐",
      title: "Weird Exoplanets!",
      subtitle: "Two Suns, Lava Oceans & Glass Winds!",
      interactBadge: "🔭 Exoplanet Explorer",
      hint: "Visit 4 real alien worlds discovered by astronomers outside our Solar System!",
      sentences: [
        "Our eight planets are not alone! Astronomers have already found more than 6,000 real exoplanets orbiting distant stars across our galaxy!",
        "On a gas giant called Kepler-16b, two suns shine together in the sky—so if you stood on a moon orbiting it, or floated in its clouds, you would cast TWO shadows at the same time!",
        "A sizzling world named 55 Cancri e orbits so close to its star that scientists believe a glowing ocean of melted lava covers its daytime side.",
        "And on deep-blue HD 189733b, fierce supersonic winds whip tiny scorching glass particles sideways—no wonder Earth feels so cozy!"
      ],
      scale: "🌟 Seven-World Family: Around a tiny cool red star called TRAPPIST-1, seven Earth-sized planets orbit packed closer together than Mercury is to our Sun!",
      fact: "Most exoplanets are so far away that scientists spot them by watching for a tiny dip in starlight when a planet passes in front of its star!",
      mascotMood: "curious",
      mascotTip: "Tap each of the 4 weird real exoplanets to see what their alien skies look like!"
    },
    {
      id: 5,
      badge: "Chapter 5",
      icon: "🔭",
      title: "Giant Space Eyes",
      subtitle: "Hubble & The Golden James Webb Telescope!",
      interactBadge: "⬡ Unfold JWST Lab",
      hint: "Unfold James Webb's 18 golden mirror hexagons, then switch between Telescope and Infrared vision!",
      sentences: [
        "Earth's atmosphere blurs starlight and clouds block our view—so scientists launch giant space telescopes high above the sky!",
        "Since 1990, the Hubble Space Telescope has circled Earth snapping dazzling photographs of galaxies, planets, and colourful nebulae.",
        "In 2021, the even bigger James Webb Space Telescope flew 1.5 million kilometres away and unfolded 18 golden hexagon mirrors like cosmic origami!",
        "Because James Webb sees invisible infrared light, it can peek right through thick cosmic dust clouds to spot baby stars and the earliest galaxies ever born!"
      ],
      scale: "🎾 Giant Sunshade: To keep its cameras freezing cold, James Webb carries a shiny 5-layer silver sunshield as big as an entire tennis court!",
      fact: "A tiny thin coating of real gold covers James Webb's 18 mirrors because gold reflects infrared starlight better than almost any other metal!",
      mascotMood: "proud",
      mascotTip: "Tap 'Unfold 18 Golden Mirrors!' first, then flip on Infrared Vision to see hidden baby stars shining inside the dust!"
    },
    {
      id: 6,
      badge: "Chapter 6",
      icon: "🦖",
      title: "The Dinosaur Asteroid",
      subtitle: "How One Space Rock Changed Earth Forever!",
      interactBadge: "☄️ 66 Million Years Ago",
      hint: "Step through the 3 moments of the Chicxulub asteroid story—and discover which dinosaurs survived!",
      sentences: [
        "About 66 million years ago, giant dinosaurs like T-Rex and Triceratops ruled lush, warm forests all across Earth.",
        "Then one fateful day, a giant asteroid—about 10 kilometres wide, taller than Mount Everest—zoomed out of space and slammed into shallow seas near Mexico!",
        "The giant impact blasted enormous clouds of dust and rock high into Earth's sky, blocking warm sunlight for months so plants withered and big dinosaurs went extinct.",
        "Yet one amazing twist happened: small feathered dinosaurs survived the dark winter—and over millions of years, they evolved into the birds singing outside your window today!"
      ],
      scale: "🛡️ Good News Today: Space agencies like NASA and ISRO track big near-Earth asteroids—and NASA's DART mission even proved we can nudge an asteroid safely off course!",
      fact: "Wait—birds ARE living dinosaurs! Every pigeon, parrot, peacock, and eagle you see is a direct descendant of small feathered dinosaurs!",
      mascotMood: "excited",
      mascotTip: "Step through Before, Impact, and Today—and look closely at the parrot at the end!"
    },
    {
      id: 7,
      badge: "Final Mission",
      icon: "🏆",
      title: "Deep Space Explorer Quiz",
      subtitle: "Earn Your Official Deep Space Explorer Badge!",
      interactBadge: "🌌 Deep Space Badge",
      hint: "Answer 6 randomized Deep Space questions to unlock and download your Book 3 Badge!",
      isQuiz: true,
      sentences: [
        "Incredible work, Captain! You travelled all the way from star nurseries and the Milky Way to Pluto's frozen heart and the golden James Webb Telescope.",
        "Now face your Book 3 Final Mission: a thrilling 6-question Deep Space Challenge!",
        "Every replay deals fresh surprise questions from our 18-question Deep Space Bank.",
        "Finish the challenge to unlock your personalized, downloadable Certified Deep Space Explorer Badge!"
      ],
      scale: null,
      fact: "Light from the farthest galaxies seen by James Webb travelled for over 13 billion years—so looking deep into space is like looking into a real time machine!",
      mascotMood: "proud",
      mascotTip: "All 3 Space Books completed! Let's ace this Deep Space Mission and claim your Badge!"
    }
  ],

  // 18-Question Fact-Checked Quiz Bank for Book 3 (6 picked fresh each game)
  quizBank: [
    {
      q: "☁️ What do astronomers call a giant glowing cloud of gas and dust where new stars are born?",
      options: ["A nebula", "A crater", "An asteroid", "A tide"],
      answer: 0,
      fact: "Spot on! Nebulae are cosmic star nurseries where gravity squeezes gas into baby stars."
    },
    {
      q: "💥 What happens at the end of a SUPER-HEAVY star's life?",
      options: ["It turns into an iceberg", "It explodes in a giant Supernova!", "It becomes a planet", "It floats into Earth's ocean"],
      answer: 1,
      fact: "Boom! A supernova explosion creates and scatters heavy elements like gold and iron across space."
    },
    {
      q: "☀️ After swelling into a Red Giant billions of years from now, what will our medium-sized Sun gently become?",
      options: ["A tiny hot White Dwarf", "A dinosaur", "A comet", "A ringed gas planet"],
      answer: 0,
      fact: "Right! Our Sun is too calm to go supernova—it will become a glowing White Dwarf."
    },
    {
      q: "🌀 What is the name of our home spiral galaxy?",
      options: ["The Candy Way", "The Milky Way", "The Saturn Ring", "The Kuiper Cloud"],
      answer: 1,
      fact: "Yes! Our Solar System lives in a spiral arm of the Milky Way galaxy."
    },
    {
      q: "🌌 What is the name of the closest giant spiral galaxy neighbour to our Milky Way?",
      options: ["Andromeda", "Pluto", "Orion", "Pragyan"],
      answer: 0,
      fact: "Awesome! Andromeda sits about 2.5 million light-years away across deep space."
    },
    {
      q: "⚡ What does a 'Light-Year' measure in astronomy?",
      options: ["How heavy a star is", "A huge distance—how far light travels in 1 year", "How hot the Sun is", "How many moons Saturn has"],
      answer: 1,
      fact: "Brilliant! Even though it has 'year' in the name, a light-year measures vast space distance!"
    },
    {
      q: "❄️ Why was Pluto placed in the special 'Dwarf Planet' club in 2006?",
      options: ["It melted away", "It shares its crowded icy orbit with other Kuiper Belt rocks", "It stopped orbiting the Sun", "It is shaped like a cube"],
      answer: 1,
      fact: "Spot on! Pluto orbits the Sun and is round, but it hasn't cleared its crowded icy orbital lane."
    },
    {
      q: "🤍 What famous shape did NASA's New Horizons spacecraft photograph on Pluto's icy surface in 2015?",
      options: ["A giant bright heart", "A square pyramid", "A smiling face", "A green forest"],
      answer: 0,
      fact: "Aww yes! Pluto has a gigantic bright heart-shaped glacier made of frozen nitrogen!"
    },
    {
      q: "🪐 What is an 'Exoplanet'?",
      options: ["A moon inside Earth's atmosphere", "A planet orbiting a distant star outside our Solar System", "A spaceship engine", "A shooting star"],
      answer: 1,
      fact: "Correct! Astronomers have already discovered more than 6,000 real exoplanets!"
    },
    {
      q: "🌅 What makes the real exoplanet Kepler-16b look like a movie sci-fi world?",
      options: ["It has TWO suns shining in its sky!", "It is made of cheese", "It is shaped like a banana", "Dinosaurs live there"],
      answer: 0,
      fact: "Whoa, right! Kepler-16b orbits a pair of stars, giving it double sunsets and twin shadows!"
    },
    {
      q: "🔥 What covers the scorching daytime surface of the super-close exoplanet 55 Cancri e?",
      options: ["Thick snow", "A glowing ocean of melted lava", "Tropical rainforests", "Cotton candy clouds"],
      answer: 1,
      fact: "Sizzling science! 55 Cancri e hugs its star so closely that its rock melts into a lava ocean."
    },
    {
      q: "🔭 Why do scientists launch telescopes like Hubble and James Webb into outer space?",
      options: ["To avoid Earth's clouds and blurry, twinkling air", "Because they don't fit in a room", "So birds won't sit on them", "To touch the Sun"],
      answer: 0,
      fact: "Smart! Above Earth's atmosphere, space telescopes get crystal-clear views of distant galaxies."
    },
    {
      q: "⬡ How many golden hexagonal mirrors make up the giant honeycomb mirror of the James Webb Space Telescope?",
      options: ["3 mirrors", "18 golden hexagons", "100 square tiles", "1 tiny glass lens"],
      answer: 1,
      fact: "Brilliant! Those 18 gold-coated hexagons folded up inside a rocket and opened in space like origami!"
    },
    {
      q: "🌡️ What special invisible light does the James Webb Telescope use to peek through thick cosmic dust clouds?",
      options: ["Infrared (heat) light", "Sound waves", "Rainbow soap bubbles", "Flashlight beams"],
      answer: 0,
      fact: "Spot on! Infrared light passes straight through dusty nebulae to reveal hidden baby stars."
    },
    {
      q: "🎾 About how big is the James Webb Telescope's 5-layer silver sunshield?",
      options: ["As big as a dinner plate", "As big as a tennis court!", "As big as a school eraser", "As big as the Moon"],
      answer: 1,
      fact: "Whoa, yes! Its tennis-court-sized sunshield keeps the telescope freezing cold in space."
    },
    {
      q: "☄️ About how long ago did the giant Chicxulub asteroid hit Earth near Mexico?",
      options: ["100 years ago", "66 million years ago", "5 thousand years ago", "Last Tuesday"],
      answer: 1,
      fact: "Right! Around 66 million years ago, that giant impact ended the age of giant dinosaurs."
    },
    {
      q: "🌑 After the Chicxulub asteroid hit Earth, what mainly caused the giant dinosaurs to go extinct?",
      options: ["Huge dust clouds blocked sunlight, cooling Earth and killing plants", "The Moon crashed into Earth", "Earth stopped spinning", "Oceans turned into juice"],
      answer: 0,
      fact: "Super understanding! Blocking sunlight stopped plants from growing, breaking the dinosaurs' food chain."
    },
    {
      q: "🦜 Which everyday animals alive today are direct descendants of small feathered dinosaurs?",
      options: ["Goldfish", "Birds!", "Butterflies", "Earthworms"],
      answer: 1,
      fact: "Mind-blowing, right?! Parrots, pigeons, eagles, and peacocks are real living feathered dinosaurs!"
    }
  ]
};