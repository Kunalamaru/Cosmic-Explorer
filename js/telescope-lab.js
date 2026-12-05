/* =========================================================
   Cosmic Explorer 2.0 — Tab 8: Orbital Space Telescope Lab
   65 Curated Space Bodies • Floating Hubble/JWST • Offline-Safe
   ========================================================= */
window.CosmicTelescopeLab = (function () {
  const G = window.CosmicGfx || null;
  let animId = null;
  let activeCategory = "all";
  let scopeMode = "hubble"; // hubble (visible) | jwst (infrared)
  let selectedId = "pillars";
  let slewProgress = 1;
  const imgCache = {};

  const CATEGORIES = [
    { id: "all", label: "✨ All (65)" },
    { id: "planets", label: "🪐 Planets & Dwarfs (13)" },
    { id: "moons", label: "🌙 Moons (10)" },
    { id: "nebulae", label: "☁️ Nebulae (12)" },
    { id: "galaxies", label: "🌀 Galaxies (10)" },
    { id: "stars", label: "⭐ Stars & Black Holes (10)" },
    { id: "small", label: "☄️ Comets & Probes (10)" }
  ];

  // 65 Space Bodies (Public Domain / CC BY 4.0 NASA/ESA/CSA/STScI URLs where noted + Procedural Renderer)
  const CATALOG = [
    // --- PLANETS & DWARF WORLDS (13) ---
    { id: "mercury", cat: "planets", icon: "🪨", name: "Mercury", dist: "77M–222M km", type: "Rocky Planet", tex: "mercury", color: "#b7b2a6", fact: "Smallest and fastest planet, racing around the Sun in just 88 Earth days!" },
    { id: "venus", cat: "planets", icon: "🟡", name: "Venus", dist: "38M–261M km", type: "Rocky Planet", tex: "venus", color: "#f3c97b", fact: "Hottest planet in our Solar System under thick, heat-trapping golden clouds." },
    { id: "earth", cat: "planets", icon: "🌍", name: "Earth", dist: "Home!", type: "Ocean Planet", tex: "earth", color: "#38bdf8", fact: "Our Blue Marble home—the only known world with liquid oceans and life." },
    { id: "mars", cat: "planets", icon: "🔴", name: "Mars", dist: "54M–401M km", type: "Red Planet", tex: "mars", color: "#ef6c47", fact: "Home to Olympus Mons, the tallest volcano in the Solar System, and rusty dust." },
    { id: "jupiter", cat: "planets", icon: "🟠", name: "Jupiter", dist: "588M–968M km", type: "Gas Giant", tex: "jupiter", color: "#e6b07a", fact: "King of planets! Its Great Red Spot is a storm wider than Earth." },
    { id: "saturn", cat: "planets", icon: "🪐", name: "Saturn", dist: "1.2B–1.7B km", type: "Ringed Giant", tex: "saturn", color: "#f4d793", fact: "Adorned with dazzling rings made of billions of sparkling ice chunks." },
    { id: "uranus", cat: "planets", icon: "🩵", name: "Uranus", dist: "2.6B–3.2B km", type: "Ice Giant", tex: "uranus", color: "#7de2f2", fact: "Tilted 98 degrees on its side—it rolls around the Sun like a bowling ball!" },
    { id: "neptune", cat: "planets", icon: "🔵", name: "Neptune", dist: "4.3B–4.7B km", type: "Ice Giant", tex: "neptune", color: "#436bf5", fact: "Deep-blue windy world with supersonic storms faster than jet planes." },
    { id: "pluto", cat: "planets", icon: "❄️", name: "Pluto", dist: "5.9B km (avg)", type: "Dwarf Planet", tex: "pluto", color: "#dfc5ac", fact: "Kuiper Belt superstar featuring a giant heart-shaped glacier of frozen nitrogen!" },
    { id: "ceres", cat: "planets", icon: "🌑", name: "Ceres", dist: "414M km", type: "Dwarf Planet", tex: "moon", color: "#94a3b8", fact: "The largest object in the Asteroid Belt between Mars and Jupiter." },
    { id: "eris", cat: "planets", icon: "🧊", name: "Eris", dist: "10B+ km", type: "Dwarf Planet", tex: "pluto", color: "#e2e8f0", fact: "A distant freezing dwarf planet almost the same size as Pluto." },
    { id: "haumea", cat: "planets", icon: "🥚", name: "Haumea", dist: "6.5B km", type: "Dwarf Planet", tex: "pluto", color: "#cbd5e1", fact: "Spins so fast (every 4 hours!) that it stretched into an egg shape!" },
    { id: "makemake", cat: "planets", icon: "🟤", name: "Makemake", dist: "6.8B km", type: "Dwarf Planet", tex: "mars", color: "#c2744a", fact: "A reddish, icy dwarf world orbiting far out in the Kuiper Belt." },

    // --- AMAZING MOONS (10) ---
    { id: "moon", cat: "moons", icon: "🌙", name: "Earth's Moon", dist: "384,400 km", type: "Natural Satellite", tex: "moon", color: "#cbd5e1", fact: "Visited by ISRO's Chandrayaan-3 near its icy South Pole!" },
    { id: "io", cat: "moons", icon: "🌋", name: "Io (Jupiter)", dist: "628M km", type: "Volcanic Moon", tex: "venus", color: "#fde047", fact: "The most volcanically active world in the Solar System with over 400 volcanoes!" },
    { id: "europa", cat: "moons", icon: "🧊", name: "Europa (Jupiter)", dist: "628M km", type: "Ocean Moon", tex: "uranus", color: "#bae6fd", fact: "Hides a giant salty liquid ocean beneath its smooth cracked ice shell." },
    { id: "ganymede", cat: "moons", icon: "🌕", name: "Ganymede (Jupiter)", dist: "628M km", type: "Giant Moon", tex: "moon", color: "#a8a29e", fact: "The largest moon in the Solar System—even bigger than planet Mercury!" },
    { id: "callisto", cat: "moons", icon: "🌑", name: "Callisto (Jupiter)", dist: "628M km", type: "Cratered Moon", tex: "moon", color: "#64748b", fact: "One of the oldest, most heavily cratered icy landscapes in space." },
    { id: "titan", cat: "moons", icon: "🟠", name: "Titan (Saturn)", dist: "1.2B km", type: "Hazy Moon", tex: "venus", color: "#f59e0b", fact: "Has a thick orange atmosphere and real rivers and lakes of liquid methane!" },
    { id: "enceladus", cat: "moons", icon: "💦", name: "Enceladus (Saturn)", dist: "1.2B km", type: "Geyser Moon", tex: "uranus", color: "#e0f2fe", fact: "Shoots giant glittering geysers of water ice straight into space!" },
    { id: "triton", cat: "moons", icon: "❄️", name: "Triton (Neptune)", dist: "4.3B km", type: "Retrograde Moon", tex: "pluto", color: "#93c5fd", fact: "Orbits Neptune backward and blasts dark nitrogen ice geysers!" },
    { id: "phobos", cat: "moons", icon: "🥔", name: "Phobos (Mars)", dist: "225M km", type: "Potato Moon", tex: "moon", color: "#78716c", fact: "A tiny lumpy moon orbiting Mars so fast it rises in the west!" },
    { id: "charon", cat: "moons", icon: "🤍", name: "Charon (Pluto)", dist: "5.9B km", type: "Twin Moon", tex: "moon", color: "#94a3b8", fact: "Half as wide as Pluto—they orbit each other like cosmic dance partners." },

    // --- NEBULAE & STAR NURSERIES (12) ---
    { id: "pillars", cat: "nebulae", icon: "🗼", name: "Pillars of Creation", dist: "6,500 ly", type: "Eagle Nebula (M16)", kind: "nebula", color: "#f59e0b", color2: "#38bdf8", credit: "NASA, ESA, CSA, STScI", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg/640px-Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg", fact: "Towering 4-light-year columns of gas and dust sculpting brand-new stars!" },
    { id: "orion_neb", cat: "nebulae", icon: "🌸", name: "Orion Nebula (M42)", dist: "1,344 ly", type: "Star Nursery", kind: "nebula", color: "#f472b6", color2: "#818cf8", credit: "NASA, ESA, M. Robberto (STScI)", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg/640px-Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg", fact: "Closest massive star nursery to Earth—visible even with simple binoculars!" },
    { id: "carina", cat: "nebulae", icon: "🏔️", name: "Carina Nebula", dist: "7,600 ly", type: "Cosmic Cliffs", kind: "nebula", color: "#fb923c", color2: "#0ea5e9", fact: "Mountain-like ridges of glowing gas carved by fierce radiation from young stars." },
    { id: "crab", cat: "nebulae", icon: "🦀", name: "Crab Nebula (M1)", dist: "6,500 ly", type: "Supernova Remnant", kind: "nebula", color: "#38bdf8", color2: "#f97316", credit: "NASA, ESA, J. Hester (ASU)", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Crab_Nebula.jpg/640px-Crab_Nebula.jpg", fact: "The expanding glowing debris of a giant star explosion seen in the year 1054!" },
    { id: "ring", cat: "nebulae", icon: "💍", name: "Ring Nebula (M57)", dist: "2,570 ly", type: "Planetary Nebula", kind: "ring", color: "#34d399", color2: "#f97316", fact: "A glowing cosmic smoke ring shed by an aging Sun-like star." },
    { id: "helix", cat: "nebulae", icon: "👁️", name: "Helix Nebula", dist: "655 ly", type: "Planetary Nebula", kind: "ring", color: "#38bdf8", color2: "#ef4444", fact: "Nicknamed the 'Eye of God'—a huge glowing shell around a hot white dwarf." },
    { id: "horsehead", cat: "nebulae", icon: "🐴", name: "Horsehead Nebula", dist: "1,375 ly", type: "Dark Nebula", kind: "nebula", color: "#ef4444", color2: "#1e1b4b", fact: "A dark silhouette of thick cosmic dust shaped just like a chess knight!" },
    { id: "lagoon", cat: "nebulae", icon: "🌊", name: "Lagoon Nebula (M8)", dist: "4,100 ly", type: "Emission Nebula", kind: "nebula", color: "#ec4899", color2: "#fbbf24", fact: "A huge glowing pink cloud in Sagittarius packed with newborn star clusters." },
    { id: "butterfly", cat: "nebulae", icon: "🦋", name: "Butterfly Nebula", dist: "3,400 ly", type: "Bipolar Nebula", kind: "nebula", color: "#c084fc", color2: "#fb923c", fact: "Twin glowing wings of super-hot gas stretching over 3 light-years across!" },
    { id: "bubble", cat: "nebulae", icon: "🫧", name: "Bubble Nebula", dist: "7,100 ly", type: "Wind-Blown Bubble", kind: "ring", color: "#67e8f9", color2: "#f472b6", fact: "A 7-light-year bubble blown into space by a super-bright star 45× heavier than our Sun!" },
    { id: "tarantula", cat: "nebulae", icon: "🕷️", name: "Tarantula Nebula", dist: "160,000 ly", type: "Starburst Nursery", kind: "nebula", color: "#fde047", color2: "#38bdf8", fact: "The brightest, busiest star-making factory in our entire Local Group of galaxies!" },
    { id: "catseye", cat: "nebulae", icon: "🐱", name: "Cat's Eye Nebula", dist: "3,300 ly", type: "Planetary Nebula", kind: "ring", color: "#2dd4bf", color2: "#a855f7", fact: "Eleven concentric glowing rings of gas puffed out like cosmic bullseyes." },

    // --- GALAXIES (10) ---
    { id: "milkyway", cat: "galaxies", icon: "🌌", name: "Milky Way", dist: "Home Galaxy", type: "Barred Spiral", kind: "galaxy", color: "#fde047", color2: "#93c5fd", fact: "Our home galaxy of 100+ billion stars—105,700 light-years wide!" },
    { id: "andromeda", cat: "galaxies", icon: "🌀", name: "Andromeda (M31)", dist: "2.5M ly", type: "Spiral Galaxy", kind: "galaxy", color: "#93c5fd", color2: "#c084fc", credit: "NASA / JPL-Caltech", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Andromeda_Galaxy_%28with_h-alpha%29.jpg/640px-Andromeda_Galaxy_%28with_h-alpha%29.jpg", fact: "Closest giant spiral neighbour to the Milky Way, home to ~1 trillion stars!" },
    { id: "whirlpool", cat: "galaxies", icon: "🌪️", name: "Whirlpool (M51)", dist: "31M ly", type: "Grand Spiral", kind: "galaxy", color: "#f472b6", color2: "#38bdf8", credit: "NASA, ESA, STScI", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Messier51_sRGB.jpg/640px-Messier51_sRGB.jpg", fact: "Classic sweeping spiral arms sculpted by gravity from a smaller companion galaxy." },
    { id: "sombrero", cat: "galaxies", icon: "🎩", name: "Sombrero (M104)", dist: "29M ly", type: "Edge-On Galaxy", kind: "galaxy", color: "#fef08a", color2: "#78350f", credit: "NASA & Hubble Heritage Team", url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/M104_ngc4594_sombrero_galaxy_hi-res.jpg/640px-M104_ngc4594_sombrero_galaxy_hi-res.jpg", fact: "Shines with a brilliant white core circled by a sharp dark dust ring!" },
    { id: "pinwheel", cat: "galaxies", icon: "🎡", name: "Pinwheel (M101)", dist: "21M ly", type: "Face-On Spiral", kind: "galaxy", color: "#67e8f9", color2: "#a855f7", fact: "A giant face-on spiral nearly twice as wide as our Milky Way!" },
    { id: "triangulum", cat: "galaxies", icon: "🔺", name: "Triangulum (M33)", dist: "2.7M ly", type: "Spiral Galaxy", kind: "galaxy", color: "#38bdf8", color2: "#f472b6", fact: "The third-largest member of our Local Group of galaxies." },
    { id: "centaurusa", cat: "galaxies", icon: "⚡", name: "Centaurus A", dist: "12M ly", type: "Active Galaxy", kind: "galaxy", color: "#fb923c", color2: "#60a5fa", fact: "Fires giant radio jets from a supermassive black hole at its centre!" },
    { id: "cigar", cat: "galaxies", icon: "🔥", name: "Cigar Galaxy (M82)", dist: "12M ly", type: "Starburst Galaxy", kind: "galaxy", color: "#ef4444", color2: "#fde047", fact: "Making brand-new stars 10 times faster than our entire Milky Way!" },
    { id: "antennae", cat: "galaxies", icon: "🦗", name: "Antennae Galaxies", dist: "45M ly", type: "Colliding Pair", kind: "galaxy", color: "#e879f9", color2: "#38bdf8", fact: "Two spiral galaxies slowly merging, flinging long starry tails into space!" },
    { id: "stephan", cat: "galaxies", icon: "✨", name: "Stephan's Quintet", dist: "290M ly", type: "Galaxy Group", kind: "galaxy", color: "#fde047", color2: "#c084fc", fact: "A famous compact dance of five galaxies photographed in crisp detail by JWST!" },

    // --- STARS, CLUSTERS & BLACK HOLES (10) ---
    { id: "sun", cat: "stars", icon: "☀️", name: "The Sun", dist: "150M km", type: "G-Type Star", kind: "sun", color: "#ffb703", fact: "Our home star—109 Earths wide and 4.6 billion years old!" },
    { id: "proxima", cat: "stars", icon: "🔴", name: "Proxima Centauri", dist: "4.24 ly", type: "Red Dwarf", kind: "star", color: "#ef4444", fact: "The closest known star to our Sun, orbited by exoplanet Proxima b!" },
    { id: "sirius", cat: "stars", icon: "💎", name: "Sirius", dist: "8.6 ly", type: "Brightest Star", kind: "star", color: "#bae6fd", fact: "The brightest star in Earth's night sky—twice as massive as our Sun." },
    { id: "betelgeuse", cat: "stars", icon: "🟠", name: "Betelgeuse", dist: "550 ly", type: "Red Supergiant", kind: "star", color: "#f97316", fact: "Orion's orange shoulder star—so huge it would swallow Mars's orbit!" },
    { id: "rigel", cat: "stars", icon: "🔵", name: "Rigel", dist: "860 ly", type: "Blue Supergiant", kind: "star", color: "#60a5fa", fact: "Orion's blazing blue foot star, shining ~120,000 times brighter than our Sun!" },
    { id: "polaris", cat: "stars", icon: "🧭", name: "Dhruva Tara (Polaris)", dist: "433 ly", type: "North Pole Star", kind: "star", color: "#fef08a", fact: "Stays steady above Earth's North Pole—India's ancient sky compass!" },
    { id: "pleiades", cat: "stars", icon: "✨", name: "Pleiades (Krittika)", dist: "444 ly", type: "Open Cluster", kind: "cluster", color: "#93c5fd", fact: "Seven bright blue sister stars wrapped in wispy stardust—known as Krittika in India!" },
    { id: "omega", cat: "stars", icon: "🌟", name: "Omega Centauri", dist: "17,000 ly", type: "Globular Cluster", kind: "cluster", color: "#fde047", fact: "A dazzling ancient sphere packed with 10 million tightly orbiting stars!" },
    { id: "sgra", cat: "stars", icon: "🕳️", name: "Sagittarius A*", dist: "26,670 ly", type: "Black Hole", kind: "blackhole", color: "#fb923c", fact: "The 4-million-solar-mass supermassive black hole at the heart of our Milky Way!" },
    { id: "m87", cat: "stars", icon: "🍩", name: "M87* Black Hole", dist: "53M ly", type: "Black Hole", kind: "blackhole", color: "#f97316", fact: "The very first black hole ever photographed—6.5 billion times our Sun's mass!" },

    // --- COMETS, ASTEROIDS & SPACECRAFT (10) ---
    { id: "halley", cat: "small", icon: "☄️", name: "Halley's Comet", dist: "Returns 2061", type: "Periodic Comet", kind: "comet", color: "#67e8f9", fact: "Visits the inner Solar System every ~76 years with a bright glowing tail!" },
    { id: "halebopp", cat: "small", icon: "🌠", name: "Comet Hale-Bopp", dist: "Outer System", type: "Great Comet", kind: "comet", color: "#bae6fd", fact: "One of the brightest comets of the 20th century with twin blue & gold tails." },
    { id: "bennu", cat: "small", icon: "🪨", name: "Asteroid Bennu", dist: "Near-Earth", type: "Rubble Asteroid", tex: "moon", color: "#78716c", fact: "NASA's OSIRIS-REx scooped real dust samples from Bennu and brought them to Earth!" },
    { id: "vesta", cat: "small", icon: "🥔", name: "Asteroid Vesta", dist: "Asteroid Belt", type: "Protoplanet", tex: "moon", color: "#94a3b8", fact: "Second-largest asteroid, featuring a giant mountain twice as tall as Everest!" },
    { id: "iss", cat: "small", icon: "🛰️", name: "Intl. Space Station", dist: "400 km up", type: "Orbital Lab", kind: "craft", color: "#38bdf8", fact: "Zooms around Earth every 90 minutes with astronauts living onboard 24/7!" },
    { id: "hubble", cat: "small", icon: "🔭", name: "Hubble Telescope", dist: "540 km up", type: "Space Telescope", kind: "craft", color: "#cbd5e1", fact: "Has snapped over 1.5 million breathtaking space photos since 1990!" },
    { id: "jwst", cat: "small", icon: "⬡", name: "James Webb (JWST)", dist: "1.5M km (L2)", type: "Infrared Telescope", kind: "craft", color: "#fbbf24", fact: "Unfolded 18 golden hexagon mirrors to see the earliest galaxies ever born!" },
    { id: "voyager1", cat: "small", icon: "📡", name: "Voyager 1", dist: "24B+ km", type: "Interstellar Probe", kind: "craft", color: "#fde047", fact: "The farthest human-made spacecraft—now cruising through interstellar space!" },
    { id: "ch3", cat: "small", icon: "🇮🇳", name: "Chandrayaan-3", dist: "Moon South Pole", type: "ISRO Lander/Rover", kind: "isro", color: "#ff9933", fact: "India's historic 2023 lunar South Pole touchdown with Vikram & Pragyan!" },
    { id: "aditya", cat: "small", icon: "☀️", name: "Aditya-L1", dist: "1.5M km (L1)", type: "ISRO Solar Probe", kind: "craft", color: "#f97316", fact: "India's dedicated solar observatory watching the Sun's corona non-stop!" }
  ];

  function getImg(obj) {
    if (!obj.url) return null;
    if (imgCache[obj.id]) return imgCache[obj.id];
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = obj.url;
    imgCache[obj.id] = img;
    return img;
  }

  function stopAnim() {
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }
  }

  function markObserved(id, api) {
    if (!window.CosmicProfiles) return;
    let count = 0;
    window.CosmicProfiles.updateActiveChild((child) => {
      if (!child.labState) child.labState = {};
      if (!Array.isArray(child.labState.observedBodies)) child.labState.observedBodies = [];
      if (!child.labState.observedBodies.includes(id)) {
        child.labState.observedBodies.push(id);
      }
      count = child.labState.observedBodies.length;
    });
    if (api && typeof api.addLabStars === "function") {
      const child = window.CosmicProfiles.getActiveChild();
      const earned = (child.labState && child.labState.earned) || {};
      if (count >= 10 && !earned.scope_10) {
        child.labState.earned.scope_10 = true;
        window.CosmicProfiles.persist();
        api.addLabStars(2, "Observed 10 Space Bodies in the Orbital Telescope!");
      } else if (count >= 25 && !earned.scope_25) {
        child.labState.earned.scope_25 = true;
        window.CosmicProfiles.persist();
        api.addLabStars(3, "Observed 25 Space Bodies in the Orbital Telescope!");
      } else if (count >= 50 && !earned.scope_50) {
        child.labState.earned.scope_50 = true;
        window.CosmicProfiles.persist();
        api.addLabStars(5, "Master Astronomer: Observed 50 Space Bodies!");
      }
    }
  }

  function getObservedList() {
    if (!window.CosmicProfiles) return [];
    const child = window.CosmicProfiles.getActiveChild();
    return (child && child.labState && Array.isArray(child.labState.observedBodies))
      ? child.labState.observedBodies
      : [];
  }

  function drawFloatingTelescope(ctx, x, y, t) {
    ctx.save();
    ctx.translate(x, y + Math.sin(t * 2) * 4);
    ctx.rotate(-0.32);
    if (scopeMode === "hubble") {
      // Cylindrical silver Hubble tube + twin solar wings
      if (G) {
        G.drawSolarPanel(ctx, -18, -36, 36, 12, 4, 1);
        G.drawSolarPanel(ctx, -18, 24, 36, 12, 4, 1);
      }
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(-26, -12, 52, 24);
      ctx.fillStyle = "#475569";
      ctx.fillRect(22, -10, 8, 20);
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.arc(30, 0, 4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Golden JWST hexagon + silver sunshield
      ctx.fillStyle = "#c084fc";
      ctx.beginPath();
      ctx.moveTo(-26, 8);
      ctx.lineTo(0, 18);
      ctx.lineTo(26, 8);
      ctx.lineTo(0, -2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fbbf24";
      ctx.beginPath();
      ctx.arc(0, -10, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#78350f";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawTargetBody(ctx, obj, cx, cy, t) {
    const img = getImg(obj);
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, 86, 0, Math.PI * 2);
      ctx.clip();
      const scale = Math.max(172 / img.naturalWidth, 172 / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh);
      if (scopeMode === "jwst") {
        ctx.fillStyle = "rgba(249, 115, 22, 0.18)";
        ctx.fillRect(cx - 86, cy - 86, 172, 172);
      }
      ctx.restore();
      return;
    }

    // Procedural high-detail renderer (works 100% offline for all 65 bodies)
    if (obj.tex && G) {
      G.drawPlanetNASA(ctx, obj.tex, cx, cy, 56, t);
    } else if (obj.kind === "sun" && G) {
      G.drawSunSDO(ctx, cx, cy, 56, t, { coronaScale: 2.1 });
    } else if (obj.kind === "isro" && G) {
      G.drawVikramLander(ctx, cx, cy - 6, 0.9, { ramp: true, t });
    } else if (obj.kind === "blackhole") {
      const g = ctx.createRadialGradient(cx, cy, 24, cx, cy, 82);
      g.addColorStop(0, "#fff5cc");
      g.addColorStop(0.4, obj.color || "#f97316");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 82, 28, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#000000";
      ctx.beginPath();
      ctx.arc(cx, cy, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2;
      ctx.stroke();
    } else if (obj.kind === "galaxy") {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.25);
      for (let arm = 0; arm < 2; arm++) {
        for (let i = 0; i < 42; i++) {
          const f = i / 42;
          const a = arm * Math.PI + f * 3.4;
          const d = 6 + f * 68;
          ctx.fillStyle = i % 2 === 0 ? obj.color : obj.color2 || "#93c5fd";
          ctx.globalAlpha = 0.85 - f * 0.55;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * d, Math.sin(a) * d * 0.58, 3.2 - f * 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      const core = ctx.createRadialGradient(0, 0, 2, 0, 0, 24);
      core.addColorStop(0, "#ffffff");
      core.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(0, 0, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (obj.kind === "nebula" || obj.kind === "ring") {
      for (let i = 0; i < 6; i++) {
        const a = t * 0.3 + i * 1.05;
        const ox = Math.cos(a) * (obj.kind === "ring" ? 36 : 24);
        const oy = Math.sin(a) * (obj.kind === "ring" ? 30 : 20);
        const g = ctx.createRadialGradient(cx + ox, cy + oy, 4, cx + ox, cy + oy, 54);
        g.addColorStop(0, i % 2 === 0 ? obj.color : obj.color2 || "#38bdf8");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = 0.55;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx + ox, cy + oy, 54, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (G) G.drawLensFlare(ctx, cx, cy, 26, "#ffffff");
    } else if (obj.kind === "cluster") {
      for (let i = 0; i < 28; i++) {
        const a = i * 2.399;
        const d = Math.sqrt(i) * 11;
        ctx.fillStyle = i % 3 === 0 ? "#ffffff" : obj.color;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2.2 + (i % 3) * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (obj.kind === "comet") {
      const tail = ctx.createLinearGradient(cx, cy, cx - 80, cy - 40);
      tail.addColorStop(0, "#ffffff");
      tail.addColorStop(0.4, obj.color);
      tail.addColorStop(1, "rgba(0,0,0,0)");
      ctx.strokeStyle = tail;
      ctx.lineWidth = 14;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx - 80, cy - 40);
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Star or Spacecraft
      if (G) G.drawLensFlare(ctx, cx, cy, 52, obj.color || "#fde047");
      ctx.font = "44px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(obj.icon, cx, cy);
      ctx.textBaseline = "alphabetic";
    }
  }

  function render(root, api) {
    stopAnim();
    const observed = getObservedList();
    const filtered = activeCategory === "all" ? CATALOG : CATALOG.filter((o) => o.cat === activeCategory);
    const activeObj = CATALOG.find((o) => o.id === selectedId) || CATALOG[0];
    markObserved(activeObj.id, api);
    const obsCount = getObservedList().length;

    root.innerHTML = `
      <div class="scope-header-row">
        <div class="part-row">
          ${CATEGORIES.map(
            (c) => `<button type="button" class="part-btn ${activeCategory === c.id ? "active" : ""}" data-scat="${c.id}">${c.label}</button>`
          ).join("")}
        </div>
        <div class="rocket-action-row" style="margin-top:8px;">
          <button type="button" id="btn-scope-hubble" class="scene-btn ${scopeMode === "hubble" ? "active" : ""}">🔭 Hubble (Visible)</button>
          <button type="button" id="btn-scope-jwst" class="scene-btn ${scopeMode === "jwst" ? "active" : ""}">⬡ JWST (Infrared)</button>
          <button type="button" id="btn-scope-rand" class="scene-btn">🎲 Surprise Target</button>
          <span class="stat-chip done">📖 Observed: ${obsCount}/${CATALOG.length}</span>
        </div>
      </div>

      <div class="scope-layout">
        <div class="scope-viewport-col">
          <canvas id="telescope-lab-canvas" width="440" height="290" style="width:100%;height:auto;border-radius:16px;border:2px solid #38bdf8;"></canvas>
          <div class="world-result-card" style="margin-top:8px;padding:12px;">
            <div class="world-result-head" style="margin-bottom:6px;">
              <span class="world-big-icon" style="font-size:1.8rem;">${activeObj.icon}</span>
              <div>
                <h4 style="font-size:1.1rem;">${activeObj.name}</h4>
                <p>${activeObj.type} • Distance: ${activeObj.dist}${activeObj.credit ? ` • Credit: ${activeObj.credit}` : ""}</p>
              </div>
              <button type="button" id="btn-speak-scope" class="scene-btn">🔊 Hear</button>
            </div>
            <p class="world-note" style="font-size:0.86rem;">${activeObj.fact}</p>
          </div>
        </div>

        <div class="scope-list-col">
          <div class="scope-list">
            ${filtered
              .map((o) => {
                const isSel = o.id === activeObj.id;
                const isSeen = observed.includes(o.id) || o.id === activeObj.id;
                return `<button type="button" class="scope-item ${isSel ? "active" : ""}" data-sid="${o.id}">
                  <span>${o.icon} ${o.name}</span>
                  <span style="font-size:0.72rem;opacity:0.8;">${isSeen ? "✓" : ""}</span>
                </button>`;
              })
              .join("")}
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll("[data-scat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.scat;
        if (api) api.sfx("click");
        render(root, api);
      });
    });

    root.querySelectorAll("[data-sid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedId = btn.dataset.sid;
        slewProgress = 0;
        if (api) api.sfx("sparkle");
        render(root, api);
      });
    });

    root.querySelector("#btn-scope-hubble").addEventListener("click", () => {
      scopeMode = "hubble";
      if (api) api.sfx("click");
      render(root, api);
    });

    root.querySelector("#btn-scope-jwst").addEventListener("click", () => {
      scopeMode = "jwst";
      if (api) api.sfx("swoosh");
      render(root, api);
    });

    root.querySelector("#btn-scope-rand").addEventListener("click", () => {
      const pick = CATALOG[Math.floor(Math.random() * CATALOG.length)];
      selectedId = pick.id;
      slewProgress = 0;
      if (api) api.sfx("sparkle");
      render(root, api);
    });

    root.querySelector("#btn-speak-scope").addEventListener("click", () => {
      if (api) api.speak(`${activeObj.name}. ${activeObj.type}. ${activeObj.fact}`);
    });

    const canvas = root.querySelector("#telescope-lab-canvas");
    const ctx = canvas.getContext("2d");
    const stars = G ? G.makeSpectralStars(85, canvas.width, canvas.height, 808) : [];

    function frame(ts) {
      if (!document.body.contains(canvas) || document.getElementById("lab-modal")?.classList.contains("hidden")) {
        stopAnim();
        return;
      }
      const t = ts * 0.001;
      slewProgress = Math.min(1, slewProgress + 0.06);

      if (G) {
        G.drawDeepSpace(ctx, canvas.width, canvas.height, t, stars, {
          top: scopeMode === "jwst" ? "#0b0414" : "#02040d",
          mid: scopeMode === "jwst" ? "#1a0a1f" : "#060e24",
          bottom: "#0b1633"
        });
      } else {
        ctx.fillStyle = "#04081a";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // Floating Space Telescope on the left slewing toward the eyepiece view
      drawFloatingTelescope(ctx, 64, 218, t);

      // Scanning beam from telescope to eyepiece
      ctx.strokeStyle = scopeMode === "jwst" ? "rgba(251, 191, 36, 0.35)" : "rgba(56, 189, 248, 0.35)";
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(86, 206);
      ctx.lineTo(160, 145);
      ctx.stroke();
      ctx.setLineDash([]);

      // Circular Telescope Eyepiece on right-center
      const ex = 260;
      const ey = 145;
      ctx.save();
      ctx.beginPath();
      ctx.arc(ex, ey, 90, 0, Math.PI * 2);
      ctx.fillStyle = "#020512";
      ctx.fill();
      ctx.clip();

      const offset = (1 - slewProgress) * 90;
      drawTargetBody(ctx, activeObj, ex + offset, ey, t);
      ctx.restore();

      // Eyepiece Rim & Reticle Crosshairs
      ctx.strokeStyle = scopeMode === "jwst" ? "#fbbf24" : "#38bdf8";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(ex, ey, 90, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(ex - 96, ey);
      ctx.lineTo(ex - 68, ey);
      ctx.moveTo(ex + 68, ey);
      ctx.lineTo(ex + 96, ey);
      ctx.moveTo(ex, ey - 96);
      ctx.lineTo(ex, ey - 68);
      ctx.moveTo(ex, ey + 68);
      ctx.lineTo(ex, ey + 96);
      ctx.stroke();

      ctx.fillStyle = "#fde047";
      ctx.font = "700 11px Fredoka, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(scopeMode === "jwst" ? "⬡ JWST INFRARED" : "🔭 HUBBLE VISIBLE", 14, 22);
      ctx.textAlign = "right";
      ctx.fillStyle = "#93c5fd";
      ctx.fillText(`LOCKED: ${activeObj.name.toUpperCase()}`, canvas.width - 14, 22);

      animId = requestAnimationFrame(frame);
    }

    animId = requestAnimationFrame(frame);
  }

  return { render, stopAnim, CATALOG };
})();
