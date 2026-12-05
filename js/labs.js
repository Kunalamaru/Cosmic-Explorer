/* =========================================================
   Cosmic Explorer — Space Discovery Lab (Full 7-Tab STEM Playground)
   (Visual Spacesuit Canvas + Calibrated Physics & Audio)
   ========================================================= */
window.CosmicLabs = (function () {
  const G = window.CosmicGfx || null;
  let activeTab = "weight";
  let containerEl = null;
  let appApi = null;

  const LAB_STORE_KEY = "cosmic_explorer_labs_v2";
  let labSaved = loadLabSaved();

  function loadLabSaved() {
    try {
      const raw = localStorage.getItem(LAB_STORE_KEY) || localStorage.getItem("cosmic_explorer_labs_v1");
      if (raw) {
        const p = JSON.parse(raw);
        return {
          age: Number(p.age) || 8,
          weightKg: Number(p.weightKg) || 25,
          selectedWorld: p.selectedWorld || "moon",
          earned: p.earned || {},
          readCards: Array.isArray(p.readCards) ? p.readCards : [],
          travelDest: p.travelDest || "moon",
          travelVeh: p.travelVeh || "rocket",
          orbitSpeed: Number(p.orbitSpeed) || 54,
          orbitAngle: Number(p.orbitAngle) || 0,
          orbitBody: p.orbitBody || "earth",
          airPct: p.airPct !== undefined ? Number(p.airPct) : 100,
          dopplerDir: p.dopplerDir || "approach",
          signalMsg: p.signalMsg || "NAMASTE",
          suitLayers: p.suitLayers || {
            cool: true,
            pressure: true,
            armor: false,
            visor: false,
            o2: false
          }
        };
      }
    } catch (_) {}
    return {
      age: 8,
      weightKg: 25,
      selectedWorld: "moon",
      earned: {},
      readCards: [],
      travelDest: "moon",
      travelVeh: "rocket",
      orbitSpeed: 54,
      orbitAngle: 0,
      orbitBody: "earth",
      airPct: 100,
      dopplerDir: "approach",
      signalMsg: "NAMASTE",
      suitLayers: {
        cool: true,
        pressure: true,
        armor: false,
        visor: false,
        o2: false
      }
    };
  }

  function saveLabState() {
    try {
      localStorage.setItem(LAB_STORE_KEY, JSON.stringify(labSaved));
    } catch (_) {}
  }

  function rewardOnce(key, stars, message) {
    if (labSaved.earned[key]) return;
    labSaved.earned[key] = true;
    saveLabState();
    if (appApi && typeof appApi.addLabStars === "function") {
      appApi.addLabStars(stars, message);
    }
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* -------------------------------------------------------
     Shared Animation & Audio Probe Cleanup
     ------------------------------------------------------- */
  let labAnimId = null;
  let activeAudioCtx = null;
  let audioCloseTimer = null;

  function stopLabAnim() {
    if (labAnimId) {
      cancelAnimationFrame(labAnimId);
      labAnimId = null;
    }
  }

  function closeAudioProbe() {
    if (audioCloseTimer) {
      clearTimeout(audioCloseTimer);
      audioCloseTimer = null;
    }
    if (activeAudioCtx) {
      try {
        activeAudioCtx.close();
      } catch (_) {}
      activeAudioCtx = null;
    }
  }

  /* -------------------------------------------------------
     TAB 1 DATA: Gravity & Orbital Years
     ------------------------------------------------------- */
  const WORLDS = [
    { id: "moon", name: "The Moon", icon: "🌙", gravity: 0.165, orbitYears: 1.0, solid: true, note: "The Moon travels around the Sun together with Earth, so your age stays the same while 1/6th gravity lets you bounce super high!" },
    { id: "mercury", name: "Mercury", icon: "🪨", gravity: 0.38, orbitYears: 0.2408, solid: true, note: "Mercury zips around the Sun every 88 Earth days—giving you over four birthdays every single Earth year!" },
    { id: "venus", name: "Venus", icon: "🟡", gravity: 0.90, orbitYears: 0.6152, solid: true, note: "Venus's gravity feels close to Earth's, and its orbit around the Sun takes about 225 Earth days." },
    { id: "mars", name: "Mars", icon: "🔴", gravity: 0.38, orbitYears: 1.8808, solid: true, note: "On Mars you feel less than half your Earth weight, and one Martian year takes nearly two Earth years!" },
    { id: "jupiter", name: "Jupiter", icon: "🟠", gravity: 2.53, orbitYears: 11.862, solid: false, note: "Jupiter has no solid surface—at its cloud tops, gravity is 2.53× stronger than Earth's!" },
    { id: "saturn", name: "Saturn", icon: "🪐", gravity: 1.07, orbitYears: 29.457, solid: false, note: "Even though Saturn is giant, its cloud-top gravity is almost the same as Earth's!" },
    { id: "uranus", name: "Uranus", icon: "🩵", gravity: 0.89, orbitYears: 84.02, solid: false, note: "An icy blue-green giant taking 84 Earth years to circle the Sun once!" },
    { id: "neptune", name: "Neptune", icon: "🔵", gravity: 1.14, orbitYears: 164.79, solid: false, note: "Farthest major planet—one Neptune year lasts nearly 165 Earth years!" },
    { id: "pluto", name: "Pluto", icon: "❄️", gravity: 0.063, orbitYears: 247.94, solid: true, note: "Tiny Kuiper Belt dwarf world with super-light gravity!" }
  ];

  /* -------------------------------------------------------
     TAB 2 DATA: Build-a-Rocket Workshop
     ------------------------------------------------------- */
  const ROCKET_PARTS = {
    nose: [
      { id: "pointy", label: "🔺 Sleek Arrow", drag: 1, mass: 1, color: "#ff5e62" },
      { id: "round", label: "🥚 Crew Dome", drag: 2, mass: 2, color: "#ffb800" },
      { id: "wide", label: "📦 Cargo Fairing", drag: 3, mass: 3, color: "#38bdf8" }
    ],
    fuel: [
      { id: "small", label: "⛽ Mini Tank", fuel: 35, mass: 1, h: 48, color: "#cbd5e1" },
      { id: "medium", label: "⛽ Standard Tank", fuel: 65, mass: 2, h: 66, color: "#f8fafc" },
      { id: "mega", label: "⛽ Mega Tank", fuel: 95, mass: 3, h: 82, color: "#ff9933" }
    ],
    boosters: [
      { id: "none", label: "No Side Boosters", thrust: 45, count: 0 },
      { id: "twin", label: "🔥 Twin Boosters", thrust: 82, count: 2 },
      { id: "heavy", label: "🔥🔥 Heavy Quad", thrust: 112, count: 4 }
    ],
    payload: [
      { id: "sat", label: "🛰️ Weather Sat", reqPower: 115, emoji: "🛰️", goal: "Low Earth Orbit (100+ km)" },
      { id: "crew", label: "🧑‍🚀 Gaganyaan Pod", reqPower: 150, emoji: "🧑‍🚀", goal: "Space Station Orbit (400 km)" },
      { id: "rover", label: "🤖 Moon Rover", reqPower: 185, emoji: "🤖", goal: "Deep Lunar Transfer!" }
    ]
  };

  let rocketConfig = { nose: "pointy", fuel: "medium", boosters: "twin", payload: "sat" };
  let rocketSim = null;

  /* -------------------------------------------------------
     TAB 3 DATA: 15 "Ask Cosmo: What If?" Cards
     ------------------------------------------------------- */
  const WHAT_IF_CARDS = [
    { emoji: "🗣️", q: "What if you shouted as loud as you could in outer space?", a: "Complete silence! Sound needs air or matter to travel, and space is nearly a vacuum. Astronauts talk using helmet radios!" },
    { emoji: "☀️", q: "What if the Sun suddenly switched off like a lightbulb?", a: "We wouldn't know for 8 minutes and 20 seconds—that is how long sunlight takes to cross 150 million km to Earth!" },
    { emoji: "🟠", q: "What if you tried to stand on Jupiter?", a: "There is no solid floor to stand on—Jupiter is a giant swirling ball of hydrogen, helium, and deep storm clouds." },
    { emoji: "🌙", q: "What if Earth had no Moon at all?", a: "Tides would shrink to roughly a third, nights would be darker, and over millions of years Earth's tilt could wobble more wildly." },
    { emoji: "✈️", q: "What if you threw a paper airplane on Mars?", a: "Martian air is ~100× thinner than Earth's, so paper gliders drop fast—Ingenuity's rotors had to spin ~2,500 RPM to fly!" },
    { emoji: "😢", q: "What if an astronaut cried in space?", a: "Tears form a shiny floating water bubble around the eyes instead of streaming down the cheeks!" },
    { emoji: "🔥", q: "What if you visited Venus's surface without heavy shielding?", a: "Temperatures near 465 °C and crushing CO₂ pressure (~90× Earth's) would destroy an unprotected visitor instantly." },
    { emoji: "👣", q: "What if you left a footprint on the Moon?", a: "With almost no atmosphere, wind, or liquid water, lunar footprints can stay preserved for millions of years!" },
    { emoji: "☄️", q: "What if you jumped hard on a tiny asteroid?", a: "A small asteroid has tiny gravity, so a strong leap could send you drifting straight off into space!" },
    { emoji: "🤧", q: "What if an astronaut sneezes inside a spacesuit?", a: "They angle their head downward so any spray stays off the helmet visor they cannot reach inside!" },
    { emoji: "⏰", q: "What if you waited from sunrise to sunrise on Venus?", a: "Venus spins backward once every 243 Earth days, while its solar day (sunrise to sunrise) is 117 Earth days!" },
    { emoji: "👃", q: "What does outer space smell like after a spacewalk?", a: "Astronauts often describe a faint metallic or searing/welding scent clinging to spacesuits and airlocks." },
    { emoji: "⭐", q: "What if we flew a rocket to Proxima Centauri, our nearest star?", a: "At over 4.2 light-years away, even fast probes would take tens of thousands of years at current speeds." },
    { emoji: "🌍", q: "What if Earth spun twice as fast?", a: "Each day-night cycle would be 12 hours long, and global winds and Coriolis effects would intensify." },
    { emoji: "🥬", q: "What if astronauts grow gardens in space?", a: "They already do! Lettuce, zinnias, radishes, and chillies have grown aboard the ISS using LED lighting." }
  ];
  let whatIfIdx = 0;

  /* -------------------------------------------------------
     TAB 4 DATA: Cosmic Scale & Travel Time Machine
     ------------------------------------------------------- */
  const DESTINATIONS = [
    { id: "moon", name: "The Moon", icon: "🌙", distKm: 384400, tex: "moon", radiusPx: 14 },
    { id: "mars", name: "Mars (Avg)", icon: "🔴", distKm: 225000000, tex: "mars", radiusPx: 18 },
    { id: "jupiter", name: "Jupiter (Avg)", icon: "🟠", distKm: 778500000, tex: "jupiter", radiusPx: 32 },
    { id: "pluto", name: "Pluto (Avg)", icon: "❄️", distKm: 5900000000, tex: "pluto", radiusPx: 12 },
    { id: "proxima", name: "Proxima Centauri", icon: "🌟", distKm: 40208000000000, tex: "sun", radiusPx: 24 },
    { id: "andromeda", name: "Andromeda Galaxy", icon: "🌌", distKm: 2.365e19, tex: "galaxy", radiusPx: 30 }
  ];

  const VEHICLES = [
    { id: "bike", name: "🚲 Bicycle", speedKmh: 20 },
    { id: "train", name: "🚄 Bullet Train", speedKmh: 300 },
    { id: "plane", name: "✈️ Jet Plane", speedKmh: 900 },
    { id: "rocket", name: "🚀 ISRO Rocket", speedKmh: 40000 },
    { id: "light", name: "⚡ Light Beam", speedKmh: 1079252848.8 }
  ];

  function formatDuration(hours) {
    if (!isFinite(hours) || hours <= 0) return "Instant";
    if (hours < 1 / 60) return `${(hours * 3600).toFixed(1)} seconds`;
    if (hours < 1) return `${(hours * 60).toFixed(1)} minutes`;
    if (hours < 48) return `${hours.toFixed(1)} hours`;
    const days = hours / 24;
    if (days < 365) return `${days.toFixed(1)} days`;
    const years = days / 365.25;
    if (years < 1000000) return `${years.toFixed(1)} years`;
    return `${(years / 1000000).toFixed(2)} million yrs`;
  }

  /* -------------------------------------------------------
     TAB 6 DATA: Morse & Binary Encoder
     ------------------------------------------------------- */
  const MORSE_MAP = {
    A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....",
    I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.",
    Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-",
    Y: "-.--", Z: "--..",
    "0": "-----", "1": ".----", "2": "..---", "3": "...--", "4": "....-",
    "5": ".....", "6": "-....", "7": "--...", "8": "---..", "9": "----."
  };

  function toMorse(str) {
    return str
      .toUpperCase()
      .split("")
      .map((ch) => (ch === " " ? "/" : MORSE_MAP[ch] || ""))
      .filter(Boolean)
      .join(" ");
  }

  function toBinaryByte(str) {
    const clean = (str || "HI").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 3) || "HI";
    return clean
      .split("")
      .map((ch) => ch.charCodeAt(0).toString(2).padStart(8, "0"))
      .join(" ");
  }

  /* -------------------------------------------------------
     TAB 7 DATA: Spacesuit Engineering & Hazard Stress Test
     ------------------------------------------------------- */
  const SUIT_PARTS = [
    { id: "cool", icon: "❄️", name: "Thermal Cooling Suit", desc: "Chilled water tubes + multi-layer insulation for +120 °C sun & -150 °C shade." },
    { id: "pressure", icon: "🎈", name: "Pressurized Bladder", desc: "Holds breathable oxygen pressure around the astronaut's body." },
    { id: "armor", icon: "🛡️", name: "Kevlar & Ripstop Shell", desc: "Blocks tiny high-speed micrometeoroid specks & sharp lunar rocks." },
    { id: "visor", icon: "🕶️", name: "24k Gold Sun Visor", desc: "Reflects blinding solar glare & ultraviolet radiation in direct sunlight." },
    { id: "o2", icon: "🫁", name: "PLSS Life Backpack", desc: "Supplies fresh oxygen, removes CO₂ & powers suit heaters/coolers." }
  ];

  /* -------------------------------------------------------
     Master Shell Renderer
     ------------------------------------------------------- */
  function renderShell() {
    stopLabAnim();
    closeAudioProbe();
    if (appApi && typeof appApi.stopSpeech === "function") {
      appApi.stopSpeech();
    }
    if (!containerEl) return;

    const tabs = [
      { id: "weight", label: "⚖️ Weight & Age" },
      { id: "rocket", label: "🚀 Build a Rocket" },
      { id: "whatif", label: "🤔 Ask Cosmo" },
      { id: "scale", label: "📏 Scale & Travel" },
      { id: "orbit", label: "🛰️ Orbit Slingshot" },
      { id: "signal", label: "📡 Signal & Sound" },
      { id: "suit", label: "👩‍🚀 Suit & Hazards" }
    ];

    containerEl.innerHTML = `
      <h3 id="lab-title">🧪 Space Discovery Lab • 7-Tab STEM Playground</h3>
      <div class="lab-tabs" role="tablist">
        ${tabs
          .map(
            (tb) =>
              `<button type="button" class="lab-tab ${activeTab === tb.id ? "active" : ""}" data-tab="${tb.id}">${tb.label}</button>`
          )
          .join("")}
      </div>
      <div id="lab-body" class="lab-body"></div>
    `;

    containerEl.querySelectorAll(".lab-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        if (appApi) appApi.sfx("click");
        renderShell();
      });
    });

    const body = containerEl.querySelector("#lab-body");
    if (activeTab === "weight") renderWeightLab(body);
    else if (activeTab === "rocket") renderRocketLab(body);
    else if (activeTab === "whatif") renderWhatIfLab(body);
    else if (activeTab === "scale") renderScaleLab(body);
    else if (activeTab === "orbit") renderOrbitLab(body);
    else if (activeTab === "signal") renderSignalLab(body);
    else renderSuitLab(body);
  }

  /* =======================================================
     TAB 1: PLANET WEIGHT & BIRTHDAY MACHINE
     ======================================================= */
  function renderWeightLab(root) {
    root.innerHTML = `
      <div class="lab-sliders-row">
        <div class="lab-slider-box">
          <label for="lab-age">🎂 Your Earth Age: <strong id="lab-age-val">${labSaved.age} years</strong></label>
          <input id="lab-age" type="range" min="4" max="60" step="1" value="${labSaved.age}" />
        </div>
        <div class="lab-slider-box">
          <label for="lab-wt">⚖️ Your Earth Weight: <strong id="lab-wt-val">${labSaved.weightKg} kg</strong></label>
          <input id="lab-wt" type="range" min="12" max="100" step="1" value="${labSaved.weightKg}" />
        </div>
      </div>

      <div class="world-picker-grid" id="world-picker-grid">
        ${WORLDS.map(
          (w) => `
          <button type="button" class="world-chip ${w.id === labSaved.selectedWorld ? "active" : ""}" data-world="${w.id}">
            <span>${w.icon}</span>
            <span>${esc(w.name)}</span>
          </button>
        `
        ).join("")}
      </div>

      <div id="world-result-slot"></div>
    `;

    function updateResult() {
      const world = WORLDS.find((w) => w.id === labSaved.selectedWorld) || WORLDS[0];
      const pWeight = (labSaved.weightKg * world.gravity).toFixed(1);
      const pAge = (labSaved.age / world.orbitYears).toFixed(1);
      const jumpCm = Math.min(480, Math.round(30 / world.gravity));

      root.querySelector("#lab-age-val").textContent = `${labSaved.age} years`;
      root.querySelector("#lab-wt-val").textContent = `${labSaved.weightKg} kg`;
      root.querySelectorAll(".world-chip").forEach((b) => {
        b.classList.toggle("active", b.dataset.world === world.id);
      });

      const slot = root.querySelector("#world-result-slot");
      slot.innerHTML = `
        <div class="world-result-card">
          <div class="world-result-head">
            <span class="world-big-icon">${world.icon}</span>
            <div>
              <h4>${esc(world.name)}</h4>
              <p>${world.solid ? "Solid surface to stand on" : "Gas/Ice giant (measured at cloud tops)"}</p>
            </div>
            <button type="button" id="btn-speak-world" class="scene-btn">🔊 Read Result</button>
          </div>

          <div class="world-metrics-grid">
            <div class="metric-tile">
              <span class="metric-label">You Would Feel Like</span>
              <span class="metric-value">${pWeight} kg</span>
              <span class="metric-sub">${Math.round(world.gravity * 100)}% of Earth gravity</span>
            </div>
            <div class="metric-tile">
              <span class="metric-label">Your Space Age</span>
              <span class="metric-value">${pAge} yrs</span>
              <span class="metric-sub">${world.id === "moon" ? "Same Sun orbit as Earth!" : `1 year = ${world.orbitYears < 1 ? Math.round(world.orbitYears * 365) + " Earth days" : world.orbitYears.toFixed(1) + " Earth yrs"}`}</span>
            </div>
            <div class="metric-tile">
              <span class="metric-label">30 cm Earth Jump =</span>
              <span class="metric-value">${(jumpCm / 100).toFixed(1)} m</span>
              <span class="metric-sub">${world.gravity < 0.5 ? "Super high bounce!" : world.gravity > 1.5 ? "Heavy boots!" : "Almost Earth-like"}</span>
            </div>
          </div>

          <p class="world-note">🌟 ${esc(world.note)}</p>
        </div>
      `;

      slot.querySelector("#btn-speak-world").addEventListener("click", () => {
        if (appApi) {
          appApi.speak(`On ${world.name}, you would feel like ${pWeight} kilograms, and your age would be ${pAge} years! ${world.note}`);
        }
      });
    }

    root.querySelector("#lab-age").addEventListener("input", (e) => {
      labSaved.age = Number(e.target.value);
      saveLabState();
      updateResult();
    });

    root.querySelector("#lab-wt").addEventListener("input", (e) => {
      labSaved.weightKg = Number(e.target.value);
      saveLabState();
      updateResult();
    });

    root.querySelectorAll(".world-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        labSaved.selectedWorld = btn.dataset.world;
        saveLabState();
        if (appApi) appApi.sfx("pop");
        rewardOnce("weight_explorer", 2, "Used the Planet Weight & Age Machine!");
        updateResult();
      });
    });

    updateResult();
  }

  /* =======================================================
     TAB 2: BUILD-A-ROCKET WORKSHOP
     ======================================================= */
  function renderRocketLab(root) {
    const nose = ROCKET_PARTS.nose.find((n) => n.id === rocketConfig.nose);
    const fuel = ROCKET_PARTS.fuel.find((f) => f.id === rocketConfig.fuel);
    const boosters = ROCKET_PARTS.boosters.find((b) => b.id === rocketConfig.boosters);
    const payload = ROCKET_PARTS.payload.find((p) => p.id === rocketConfig.payload);

    const totalPower = boosters.thrust + fuel.fuel - nose.drag * 4 - fuel.mass * 3;
    const willReachSpace = totalPower >= payload.reqPower;

    root.innerHTML = `
      <div class="rocket-lab-layout">
        <div class="rocket-controls-col">
          <div class="part-group">
            <label>1. Mission Payload</label>
            <div class="part-row">
              ${ROCKET_PARTS.payload
                .map((p) => `<button type="button" class="part-btn ${rocketConfig.payload === p.id ? "active" : ""}" data-part="payload" data-val="${p.id}">${p.label}</button>`)
                .join("")}
            </div>
          </div>

          <div class="part-group">
            <label>2. Nose Cone</label>
            <div class="part-row">
              ${ROCKET_PARTS.nose
                .map((n) => `<button type="button" class="part-btn ${rocketConfig.nose === n.id ? "active" : ""}" data-part="nose" data-val="${n.id}">${n.label}</button>`)
                .join("")}
            </div>
          </div>

          <div class="part-group">
            <label>3. Fuel Tank Size</label>
            <div class="part-row">
              ${ROCKET_PARTS.fuel
                .map((f) => `<button type="button" class="part-btn ${rocketConfig.fuel === f.id ? "active" : ""}" data-part="fuel" data-val="${f.id}">${f.label}</button>`)
                .join("")}
            </div>
          </div>

          <div class="part-group">
            <label>4. Side Boosters</label>
            <div class="part-row">
              ${ROCKET_PARTS.boosters
                .map((b) => `<button type="button" class="part-btn ${rocketConfig.boosters === b.id ? "active" : ""}" data-part="boosters" data-val="${b.id}">${b.label}</button>`)
                .join("")}
            </div>
          </div>

          <div class="rocket-stats-strip">
            <span>🎯 Goal: <strong>${esc(payload.goal)}</strong></span>
            <span>⚡ Rocket Power: <strong>${totalPower}</strong> / Need ${payload.reqPower}</span>
          </div>

          <div class="rocket-action-row">
            <button type="button" id="btn-test-launch" class="btn-read">🔥 Test Launch!</button>
            <button type="button" id="btn-reset-rocket" class="scene-btn">🔄 Reset Pad</button>
          </div>
          <p id="rocket-status-msg" class="rocket-status-msg">Customize your rocket parts, then press Test Launch!</p>
        </div>

        <div class="rocket-canvas-col">
          <canvas id="rocket-lab-canvas" width="320" height="390"></canvas>
        </div>
      </div>
    `;

    root.querySelectorAll(".part-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        rocketConfig[btn.dataset.part] = btn.dataset.val;
        if (appApi) appApi.sfx("click");
        renderRocketLab(root);
      });
    });

    const canvas = root.querySelector("#rocket-lab-canvas");
    const statusEl = root.querySelector("#rocket-status-msg");

    rocketSim = {
      state: "ready",
      altitude: 0,
      maxAlt: willReachSpace ? 105 : Math.max(28, Math.min(78, Math.round((totalPower / payload.reqPower) * 82))),
      payloadDeployed: false,
      smoke: []
    };

    root.querySelector("#btn-test-launch").addEventListener("click", () => {
      if (rocketSim.state === "flying") return;
      rocketSim.state = "flying";
      rocketSim.altitude = 0;
      rocketSim.payloadDeployed = false;
      rocketSim.smoke = [];
      statusEl.textContent = "🔥 3... 2... 1... Ignition! Climbing through the atmosphere!";
      if (appApi) {
        appApi.sfx("rocket");
        appApi.speak("Three, two, one, blast off!");
      }
    });

    root.querySelector("#btn-reset-rocket").addEventListener("click", () => {
      rocketSim.state = "ready";
      rocketSim.altitude = 0;
      rocketSim.payloadDeployed = false;
      rocketSim.smoke = [];
      statusEl.textContent = "Back on the launch pad! Try a new design!";
      if (appApi) appApi.sfx("click");
    });

    const ctx = canvas.getContext("2d");
    const stars = G
      ? G.makeSpectralStars(65, canvas.width, canvas.height, 901)
      : Array.from({ length: 65 }, () => ({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: 1.4, rgb: "255,255,255" }));
    let lastTs = performance.now();

    function frame(ts) {
      if (!document.body.contains(canvas) || document.getElementById("lab-modal")?.classList.contains("hidden")) {
        stopLabAnim();
        return;
      }
      const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016);
      lastTs = ts;
      const t = ts * 0.001;

      if (rocketSim.state === "flying") {
        rocketSim.altitude += dt * 34;
        rocketSim.smoke.push({
          x: 160 + (Math.random() - 0.5) * 26,
          y: 294,
          vx: (Math.random() - 0.5) * 45,
          vy: 75 + Math.random() * 55,
          r: 8 + Math.random() * 10,
          life: 1
        });
        if (rocketSim.altitude >= rocketSim.maxAlt) {
          rocketSim.altitude = rocketSim.maxAlt;
          if (willReachSpace) {
            rocketSim.state = "success";
            rocketSim.payloadDeployed = true;
            statusEl.textContent = `🎉 ORBIT REACHED! ${payload.emoji} ${payload.label} deployed safely!`;
            if (appApi) {
              appApi.sfx("fanfare");
              appApi.mascotCheer(`Brilliant rocket engineering! Your ${payload.label} reached space!`);
              appApi.speak(`Mission success! Your rocket reached space and deployed the ${payload.label}!`);
            }
            rewardOnce(`rocket_${payload.id}`, 3, `Launched ${payload.label} into space!`);
          } else {
            rocketSim.state = "parachute";
            statusEl.textContent = "🪂 Ran out of fuel! Safe parachute landing—try Mega Tank or Boosters!";
            if (appApi) {
              appApi.sfx("boing");
              appApi.speak("Safe parachute splashdown! Add a bigger fuel tank or stronger boosters to reach orbit!");
            }
          }
        }
      } else if (rocketSim.state === "parachute") {
        rocketSim.altitude = Math.max(0, rocketSim.altitude - dt * 16);
      }

      rocketSim.smoke.forEach((p) => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.r += dt * 20;
        p.life -= dt * 1.2;
      });
      rocketSim.smoke = rocketSim.smoke.filter((p) => p.life > 0);

      const w = canvas.width;
      const h = canvas.height;
      const spaceMix = Math.min(1, rocketSim.altitude / 72);
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, spaceMix > 0.45 ? "#020512" : "#0e5cc9");
      sky.addColorStop(1, spaceMix > 0.72 ? "#0c183d" : "#87cefa");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      if (spaceMix > 0.15) {
        ctx.save();
        ctx.globalAlpha = spaceMix;
        for (const s of stars) {
          ctx.fillStyle = `rgba(${s.rgb || "255,255,255"}, 0.92)`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        if (G && spaceMix > 0.65) {
          G.drawEarthNASA(ctx, 160, 515, 225, t, { rot: t * 0.05, lightAngle: -Math.PI * 0.72 });
        }
        ctx.restore();
      }

      const gOff = rocketSim.altitude * 4.5;
      if (gOff < 220) {
        ctx.fillStyle = "#166534";
        ctx.fillRect(0, 325 + gOff, w, 90);
        ctx.fillStyle = "#64748b";
        ctx.fillRect(95, 316 + gOff, 130, 18);
      }

      for (const p of rocketSim.smoke) {
        ctx.fillStyle = `rgba(248, 250, 252, ${(p.life * 0.8).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const shake = rocketSim.state === "flying" ? (Math.random() - 0.5) * 3.5 : 0;
      const ry = 250 - Math.min(70, rocketSim.altitude * 0.85);
      const bodyH = fuel.h;
      const topY = 52 - bodyH;

      ctx.save();
      ctx.translate(160 + shake, ry);

      if (rocketSim.state === "parachute") {
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-28, topY - 64);
        ctx.lineTo(-10, topY - 14);
        ctx.moveTo(28, topY - 64);
        ctx.lineTo(10, topY - 14);
        ctx.stroke();
        ctx.fillStyle = "#ff5e62";
        ctx.beginPath();
        ctx.arc(0, topY - 64, 30, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
      }

      if (rocketSim.state === "flying") {
        const fl = 44 + Math.sin(t * 34) * 11;
        ctx.fillStyle = "#ff5e00";
        ctx.beginPath();
        ctx.moveTo(-14, 52);
        ctx.lineTo(14, 52);
        ctx.lineTo(0, 52 + fl);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#fffbe6";
        ctx.beginPath();
        ctx.moveTo(-7, 52);
        ctx.lineTo(7, 52);
        ctx.lineTo(0, 52 + fl * 0.58);
        ctx.closePath();
        ctx.fill();
      }

      if (boosters.count >= 2) {
        const bW = boosters.count === 4 ? 14 : 10;
        ctx.fillStyle = "#e2e8f0";
        ctx.fillRect(-20 - bW, 8, bW, 44);
        ctx.fillRect(20, 8, bW, 44);
        ctx.fillStyle = "#ff7b00";
        ctx.beginPath();
        ctx.moveTo(-20 - bW / 2, -4);
        ctx.lineTo(-20, 8);
        ctx.lineTo(-20 - bW, 8);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(20 + bW / 2, -4);
        ctx.lineTo(20 + bW, 8);
        ctx.lineTo(20, 8);
        ctx.fill();
      }

      ctx.fillStyle = fuel.color;
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-18, topY, 36, bodyH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#ff9933";
      ctx.fillRect(-17, topY + 10, 34, 4);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-17, topY + 14, 34, 4);
      ctx.fillStyle = "#138808";
      ctx.fillRect(-17, topY + 18, 34, 4);

      ctx.fillStyle = nose.color;
      if (nose.id === "pointy") {
        ctx.beginPath();
        ctx.moveTo(0, topY - 40);
        ctx.lineTo(18, topY);
        ctx.lineTo(-18, topY);
        ctx.closePath();
        ctx.fill();
      } else if (nose.id === "round") {
        ctx.beginPath();
        ctx.arc(0, topY, 18, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.roundRect(-22, topY - 30, 44, 32, 10);
        ctx.fill();
      }

      if (rocketSim.payloadDeployed) {
        ctx.font = "34px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(payload.emoji, Math.sin(t * 2.5) * 18, topY - 58 + Math.cos(t * 3) * 6);
      }

      ctx.restore();

      ctx.fillStyle = "rgba(4, 10, 26, 0.84)";
      ctx.fillRect(10, 10, 175, 28);
      ctx.fillStyle = "#fde047";
      ctx.font = "700 13px Fredoka, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(`Altitude: ${Math.round(rocketSim.altitude)} km`, 20, 29);

      labAnimId = requestAnimationFrame(frame);
    }

    labAnimId = requestAnimationFrame(frame);
  }

  /* =======================================================
     TAB 3: ASK COSMO "WHAT IF?" CURIOSITY DECK
     ======================================================= */
  function renderWhatIfLab(root) {
    const card = WHAT_IF_CARDS[whatIfIdx];
    const seenCount = labSaved.readCards.length;

    root.innerHTML = `
      <div class="whatif-card">
        <div class="whatif-meta">
          <span>Card ${whatIfIdx + 1} of ${WHAT_IF_CARDS.length}</span>
          <span id="whatif-explored">🌟 Explored: ${seenCount}/${WHAT_IF_CARDS.length}</span>
        </div>

        <div class="whatif-emoji">${card.emoji}</div>
        <h4 class="whatif-question">${esc(card.q)}</h4>

        <div id="whatif-answer-box" class="whatif-answer hidden">
          <p>${esc(card.a)}</p>
        </div>

        <div class="whatif-actions">
          <button type="button" id="btn-reveal-whatif" class="btn-read">✨ Reveal &amp; Hear Answer</button>
        </div>

        <div class="whatif-nav">
          <button type="button" id="btn-prev-whatif" class="scene-btn">◀ Previous</button>
          <button type="button" id="btn-rand-whatif" class="scene-btn">🎲 Surprise Me!</button>
          <button type="button" id="btn-next-whatif" class="scene-btn active">Next ▶</button>
        </div>
      </div>
    `;

    const ansBox = root.querySelector("#whatif-answer-box");

    root.querySelector("#btn-reveal-whatif").addEventListener("click", () => {
      ansBox.classList.remove("hidden");
      if (!labSaved.readCards.includes(whatIfIdx)) {
        labSaved.readCards.push(whatIfIdx);
        saveLabState();
        const expEl = root.querySelector("#whatif-explored");
        if (expEl) expEl.textContent = `🌟 Explored: ${labSaved.readCards.length}/${WHAT_IF_CARDS.length}`;
        if (labSaved.readCards.length >= 5) rewardOnce("whatif_5", 2, "Explored 5 'What If?' Cards!");
        if (labSaved.readCards.length >= 15) rewardOnce("whatif_all", 4, "Mastered all 15 'What If?' Cards!");
      }
      if (appApi) {
        appApi.sfx("sparkle");
        appApi.speak(`${card.q} ${card.a}`);
      }
    });

    root.querySelector("#btn-prev-whatif").addEventListener("click", () => {
      whatIfIdx = (whatIfIdx - 1 + WHAT_IF_CARDS.length) % WHAT_IF_CARDS.length;
      if (appApi) appApi.sfx("click");
      renderWhatIfLab(root);
    });

    root.querySelector("#btn-next-whatif").addEventListener("click", () => {
      whatIfIdx = (whatIfIdx + 1) % WHAT_IF_CARDS.length;
      if (appApi) appApi.sfx("click");
      renderWhatIfLab(root);
    });

    root.querySelector("#btn-rand-whatif").addEventListener("click", () => {
      let next = Math.floor(Math.random() * WHAT_IF_CARDS.length);
      if (next === whatIfIdx) next = (next + 1) % WHAT_IF_CARDS.length;
      whatIfIdx = next;
      if (appApi) appApi.sfx("pop");
      renderWhatIfLab(root);
    });
  }

  /* =======================================================
     TAB 4: COSMIC SCALE & TRAVEL TIME SIMULATOR
     ======================================================= */
  function renderScaleLab(root) {
    root.innerHTML = `
      <div class="part-group">
        <label>1. Pick Destination</label>
        <div class="world-picker-grid" id="scale-dest-grid">
          ${DESTINATIONS.map(
            (d) => `<button type="button" class="world-chip ${d.id === labSaved.travelDest ? "active" : ""}" data-dest="${d.id}">${d.icon} ${esc(d.name)}</button>`
          ).join("")}
        </div>
      </div>

      <div class="part-group">
        <label>2. Pick Vehicle Speed</label>
        <div class="part-row" id="scale-veh-grid">
          ${VEHICLES.map(
            (v) => `<button type="button" class="part-btn ${v.id === labSaved.travelVeh ? "active" : ""}" data-veh="${v.id}">${v.name}</button>`
          ).join("")}
        </div>
      </div>

      <div id="scale-result-box" class="world-result-card" style="margin-top:12px;"></div>
      <canvas id="scale-lab-canvas" width="580" height="150" style="width:100%;height:auto;border-radius:14px;margin-top:10px;border:1.5px solid #475569;"></canvas>
    `;

    const canvas = root.querySelector("#scale-lab-canvas");
    const ctx = canvas.getContext("2d");
    const stars = G ? G.makeSpectralStars(45, canvas.width, canvas.height, 904) : [];

    function updateTravel() {
      const dest = DESTINATIONS.find((d) => d.id === labSaved.travelDest) || DESTINATIONS[0];
      const veh = VEHICLES.find((v) => v.id === labSaved.travelVeh) || VEHICLES[3];
      const hours = dest.distKm / veh.speedKmh;
      const niceTime = formatDuration(hours);

      root.querySelectorAll("#scale-dest-grid .world-chip").forEach((b) => b.classList.toggle("active", b.dataset.dest === dest.id));
      root.querySelectorAll("#scale-veh-grid .part-btn").forEach((b) => b.classList.toggle("active", b.dataset.veh === veh.id));

      const box = root.querySelector("#scale-result-box");
      box.innerHTML = `
        <div class="world-result-head" style="margin-bottom:8px;">
          <span class="world-big-icon">${dest.icon}</span>
          <div>
            <h4>Earth → ${esc(dest.name)}</h4>
            <p>Distance: ~${dest.distKm.toLocaleString("en-IN")} km • Speed: ${veh.speedKmh.toLocaleString("en-IN")} km/h</p>
          </div>
          <button type="button" id="btn-speak-travel" class="scene-btn">🔊 Hear Time</button>
        </div>
        <div class="metric-tile">
          <span class="metric-label">Estimated Travel Time by ${esc(veh.name)}</span>
          <span class="metric-value">${esc(niceTime)}</span>
        </div>
      `;

      box.querySelector("#btn-speak-travel").addEventListener("click", () => {
        if (appApi) {
          appApi.speak(`Travelling from Earth to ${dest.name} by ${veh.name.replace(/^[^\s]+\s/, "")} would take about ${niceTime}!`);
        }
      });
    }

    function frame(ts) {
      if (!document.body.contains(canvas) || document.getElementById("lab-modal")?.classList.contains("hidden")) {
        stopLabAnim();
        return;
      }
      const t = ts * 0.001;
      const dest = DESTINATIONS.find((d) => d.id === labSaved.travelDest) || DESTINATIONS[0];
      const veh = VEHICLES.find((v) => v.id === labSaved.travelVeh) || VEHICLES[3];

      if (G) {
        G.drawDeepSpace(ctx, canvas.width, canvas.height, t, stars, { top: "#020512", mid: "#061028", bottom: "#0b1a3d", milkyWay: false });
      } else {
        ctx.fillStyle = "#04081a";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.strokeStyle = "rgba(148, 185, 255, 0.28)";
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(116, 74);
      ctx.lineTo(464, 74);
      ctx.stroke();
      ctx.setLineDash([]);

      const speedVisual = veh.id === "light" ? 2.4 : veh.id === "rocket" ? 1.2 : veh.id === "plane" ? 0.65 : 0.35;
      const prog = (t * speedVisual) % 1;
      const vx = 122 + prog * 336;
      ctx.font = "22px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(veh.name.split(" ")[0], vx, 68);

      if (G) {
        G.drawEarthNASA(ctx, 82, 74, 22, t, { rot: t * 0.3, nightShadow: true, cityLights: false });
        if (dest.tex === "sun") {
          G.drawSunSDO(ctx, 496, 74, dest.radiusPx, t, { coronaScale: 1.7, streamers: false });
        } else if (dest.tex === "galaxy") {
          const gg = ctx.createRadialGradient(496, 74, 2, 496, 74, 34);
          gg.addColorStop(0, "#ffffff");
          gg.addColorStop(0.4, "#93c5fd");
          gg.addColorStop(0.75, "rgba(168, 85, 247, 0.35)");
          gg.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = gg;
          ctx.beginPath();
          ctx.ellipse(496, 74, 34, 14, -0.35, 0, Math.PI * 2);
          ctx.fill();
        } else {
          G.drawPlanetNASA(ctx, dest.tex, 496, 74, dest.radiusPx, t);
        }
      } else {
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(82, 74, 20, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#ffffff";
      ctx.font = "700 11px Fredoka, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Earth", 82, 114);
      ctx.fillStyle = "#fde047";
      ctx.fillText(dest.name, 496, 126);

      labAnimId = requestAnimationFrame(frame);
    }

    root.querySelectorAll("#scale-dest-grid .world-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        labSaved.travelDest = btn.dataset.dest;
        saveLabState();
        if (appApi) appApi.sfx("pop");
        rewardOnce("scale_traveler", 2, "Explored Cosmic Distances & Travel Speeds!");
        updateTravel();
      });
    });

    root.querySelectorAll("#scale-veh-grid .part-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        labSaved.travelVeh = btn.dataset.veh;
        saveLabState();
        if (appApi) appApi.sfx("click");
        updateTravel();
      });
    });

    updateTravel();
    labAnimId = requestAnimationFrame(frame);
  }

  /* =======================================================
     TAB 5: ORBIT & GRAVITY SLINGSHOT SIMULATOR
     ======================================================= */
  function renderOrbitLab(root) {
    root.innerHTML = `
      <div class="part-row" style="margin-bottom:10px;">
        <button type="button" class="part-btn ${labSaved.orbitBody === "earth" ? "active" : ""}" data-obody="earth">🌍 Earth Orbit</button>
        <button type="button" class="part-btn ${labSaved.orbitBody === "jupiter" ? "active" : ""}" data-obody="jupiter">🟠 Jupiter Slingshot</button>
      </div>

      <div class="lab-sliders-row">
        <div class="lab-slider-box">
          <label for="orb-spd">🚀 Launch Speed: <strong id="orb-spd-val">${labSaved.orbitSpeed}</strong></label>
          <input id="orb-spd" type="range" min="25" max="105" step="1" value="${labSaved.orbitSpeed}" />
        </div>
        <div class="lab-slider-box">
          <label for="orb-ang">📐 Launch Tilt: <strong id="orb-ang-val">${labSaved.orbitAngle}°</strong></label>
          <input id="orb-ang" type="range" min="-35" max="35" step="1" value="${labSaved.orbitAngle}" />
        </div>
      </div>

      <div class="rocket-action-row" style="margin-bottom:10px;">
        <button type="button" id="btn-fire-probe" class="btn-read">🛰️ Launch Probe!</button>
        <button type="button" id="btn-sweet-orbit" class="scene-btn">✨ Ideal Orbit Preset</button>
        <span id="orb-status" class="rocket-status-msg" style="margin:0;">Aim for the green target ring or slingshot outward!</span>
      </div>

      <canvas id="orbit-lab-canvas" width="580" height="300" style="width:100%;height:auto;border-radius:16px;border:2px solid #334155;"></canvas>
    `;

    const canvas = root.querySelector("#orbit-lab-canvas");
    const ctx = canvas.getContext("2d");
    const statusEl = root.querySelector("#orb-status");
    const stars = G ? G.makeSpectralStars(75, canvas.width, canvas.height, 905) : [];

    const cx = 240;
    const cy = 152;
    const bodyR = labSaved.orbitBody === "jupiter" ? 42 : 34;
    const startR = bodyR + 46;
    const mu = labSaved.orbitBody === "jupiter" ? 1850000 : 1200000;

    let probe = null;
    let trail = [];

    function launchProbe() {
      const tiltRad = (labSaved.orbitAngle * Math.PI) / 180;
      const spd = labSaved.orbitSpeed * 2.25;
      const startX = cx + startR;
      const startY = cy;
      probe = {
        x: startX,
        y: startY,
        vx: Math.sin(tiltRad) * spd,
        vy: -Math.cos(tiltRad) * spd,
        outcome: "flying",
        sweptAngle: 0,
        lastAng: 0
      };
      trail = [{ x: startX, y: startY }];
      statusEl.textContent = "🛰️ Probe in flight — watch gravity bend its path!";
      if (appApi) appApi.sfx("swoosh");
    }

    root.querySelectorAll("[data-obody]").forEach((b) => {
      b.addEventListener("click", () => {
        labSaved.orbitBody = b.dataset.obody;
        saveLabState();
        if (appApi) appApi.sfx("click");
        renderOrbitLab(root);
      });
    });

    root.querySelector("#orb-spd").addEventListener("input", (e) => {
      labSaved.orbitSpeed = Number(e.target.value);
      root.querySelector("#orb-spd-val").textContent = String(labSaved.orbitSpeed);
      saveLabState();
    });

    root.querySelector("#orb-ang").addEventListener("input", (e) => {
      labSaved.orbitAngle = Number(e.target.value);
      root.querySelector("#orb-ang-val").textContent = `${labSaved.orbitAngle}°`;
      saveLabState();
    });

    root.querySelector("#btn-fire-probe").addEventListener("click", launchProbe);

    root.querySelector("#btn-sweet-orbit").addEventListener("click", () => {
      labSaved.orbitSpeed = labSaved.orbitBody === "jupiter" ? 64 : 54;
      labSaved.orbitAngle = 0;
      saveLabState();
      root.querySelector("#orb-spd").value = String(labSaved.orbitSpeed);
      root.querySelector("#orb-ang").value = "0";
      root.querySelector("#orb-spd-val").textContent = String(labSaved.orbitSpeed);
      root.querySelector("#orb-ang-val").textContent = "0°";
      launchProbe();
    });

    launchProbe();

    let lastTs = performance.now();
    function frame(ts) {
      if (!document.body.contains(canvas) || document.getElementById("lab-modal")?.classList.contains("hidden")) {
        stopLabAnim();
        return;
      }
      const dt = Math.min(0.035, (ts - lastTs) / 1000 || 0.016);
      lastTs = ts;
      const t = ts * 0.001;

      if (probe && probe.outcome === "flying") {
        const subDt = dt / 2;
        for (let s = 0; s < 2; s++) {
          const dx = cx - probe.x;
          const dy = cy - probe.y;
          const dist = Math.max(bodyR + 2, Math.hypot(dx, dy));
          const acc = mu / (dist * dist);
          probe.vx += (dx / dist) * acc * subDt;
          probe.vy += (dy / dist) * acc * subDt;
          probe.x += probe.vx * subDt;
          probe.y += probe.vy * subDt;
        }

        const curAng = Math.atan2(probe.y - cy, probe.x - cx);
        let dAng = curAng - probe.lastAng;
        if (dAng > Math.PI) dAng -= Math.PI * 2;
        if (dAng < -Math.PI) dAng += Math.PI * 2;
        probe.sweptAngle += Math.abs(dAng);
        probe.lastAng = curAng;

        trail.push({ x: probe.x, y: probe.y });
        if (trail.length > 260) trail.shift();

        const distNow = Math.hypot(probe.x - cx, probe.y - cy);
        if (distNow <= bodyR + 3) {
          probe.outcome = "crash";
          statusEl.textContent = "💥 Gravity pulled it back! Increase Launch Speed to stay in orbit!";
          if (appApi) appApi.sfx("boing");
        } else if (probe.x > canvas.width + 20 || probe.x < -20 || probe.y > canvas.height + 20 || probe.y < -20) {
          probe.outcome = "slingshot";
          statusEl.textContent = "⚡ GRAVITY SLINGSHOT! Probe escaped into deep space!";
          if (appApi) appApi.sfx("fanfare");
          rewardOnce("orbit_slingshot", 3, "Achieved Orbit or Gravity Slingshot!");
        } else if (probe.sweptAngle >= Math.PI * 1.95) {
          probe.outcome = "orbited";
          statusEl.textContent = "🛰️ FULL ORBIT COMPLETED! Probe circling smoothly!";
          if (appApi) appApi.sfx("sparkle");
          rewardOnce("orbit_slingshot", 3, "Achieved Orbit or Gravity Slingshot!");
        }
      }

      if (G) {
        G.drawDeepSpace(ctx, canvas.width, canvas.height, t, stars, { top: "#020512", mid: "#061028", bottom: "#0b1838" });
      } else {
        ctx.fillStyle = "#04081a";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.strokeStyle = "rgba(52, 211, 153, 0.38)";
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, startR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      if (trail.length > 1) {
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        trail.forEach((pt, i) => {
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();
      }

      if (G) {
        G.drawPlanetNASA(ctx, labSaved.orbitBody, cx, cy, bodyR, t);
      } else {
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(cx, cy, bodyR, 0, Math.PI * 2);
        ctx.fill();
      }

      if (probe && probe.outcome !== "crash") {
        ctx.fillStyle = "#fde047";
        ctx.beginPath();
        ctx.arc(probe.x, probe.y, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      labAnimId = requestAnimationFrame(frame);
    }

    labAnimId = requestAnimationFrame(frame);
  }

  /* =======================================================
     TAB 6: DEEP SPACE SIGNAL & SOUND LAB
     ======================================================= */
  function renderSignalLab(root) {
    root.innerHTML = `
      <div class="world-result-card" style="margin-bottom:12px;">
        <h4>🔊 Experiment A: Air Pressure &amp; Sound in Space</h4>
        <p style="font-size:0.84rem;color:#cbd5ff;margin-bottom:8px;">
          Space has almost no air—so sound waves fade out completely in a vacuum!
        </p>
        <div class="lab-slider-box" style="background:rgba(255,255,255,0.08);color:#fff;border-color:rgba(147,197,253,0.3);margin-bottom:10px;">
          <label for="air-slider">💨 Air Density: <strong id="air-val">${labSaved.airPct}%</strong> <span id="air-tag">${labSaved.airPct < 15 ? "(Near Vacuum!)" : ""}</span></label>
          <input id="air-slider" type="range" min="0" max="100" step="5" value="${labSaved.airPct}" />
        </div>
        <div class="rocket-action-row">
          <button type="button" id="btn-ping-sound" class="btn-read">🔔 Test Sound Wave</button>
          <button type="button" id="btn-doppler-hi" class="scene-btn ${labSaved.dopplerDir === "approach" ? "active" : ""}">🚀 Approaching (Higher Pitch)</button>
          <button type="button" id="btn-doppler-lo" class="scene-btn ${labSaved.dopplerDir === "recede" ? "active" : ""}">🚀 Moving Away (Lower Pitch)</button>
        </div>
      </div>

      <div class="world-result-card">
        <h4>📡 Experiment B: Deep-Space Morse &amp; Binary Encoder</h4>
        <div class="rocket-action-row" style="margin:8px 0;">
          <input id="sig-input" class="text-input" type="text" maxlength="12" value="${esc(labSaved.signalMsg)}" style="margin:0;flex:1;min-width:140px;text-align:left;" />
          <button type="button" id="btn-send-morse" class="btn-read">📶 Transmit Morse</button>
        </div>
        <p style="font-size:0.84rem;color:#fde047;"><strong>Morse:</strong> <span id="morse-out">${esc(toMorse(labSaved.signalMsg))}</span></p>
        <p style="font-size:0.82rem;color:#bae6fd;margin-top:4px;word-break:break-all;"><strong>Binary (first 3 letters):</strong> <span id="bin-out">${esc(toBinaryByte(labSaved.signalMsg))}</span></p>
        <p style="font-size:0.78rem;color:#cbd5ff;margin-top:6px;">
          ⚡ Radio waves travel at light speed: ~1.3s to the Moon • ~4–22 minutes to Mars!
        </p>
      </div>
    `;

    function playTone(freq, gainVol, durationSec) {
      closeAudioProbe();
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC || gainVol <= 0.01) return;
      activeAudioCtx = new AC();
      const osc = activeAudioCtx.createOscillator();
      const g = activeAudioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, activeAudioCtx.currentTime);
      g.gain.setValueAtTime(Math.min(0.22, gainVol), activeAudioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, activeAudioCtx.currentTime + durationSec);
      osc.connect(g).connect(activeAudioCtx.destination);
      osc.start();
      osc.stop(activeAudioCtx.currentTime + durationSec);
      audioCloseTimer = setTimeout(closeAudioProbe, Math.round(durationSec * 1000) + 120);
    }

    root.querySelector("#air-slider").addEventListener("input", (e) => {
      labSaved.airPct = Number(e.target.value);
      saveLabState();
      root.querySelector("#air-val").textContent = `${labSaved.airPct}%`;
      root.querySelector("#air-tag").textContent = labSaved.airPct < 15 ? "(Near Vacuum!)" : "";
    });

    root.querySelector("#btn-ping-sound").addEventListener("click", () => {
      const vol = (labSaved.airPct / 100) * 0.2;
      if (vol <= 0.01) {
        if (appApi) appApi.showToast("🔇 Almost zero air—sound waves cannot travel in a vacuum!");
        return;
      }
      playTone(520, vol, 0.35);
      rewardOnce("signal_lab", 2, "Tested Space Sound & Deep-Space Signals!");
    });

    root.querySelector("#btn-doppler-hi").addEventListener("click", () => {
      labSaved.dopplerDir = "approach";
      saveLabState();
      playTone(680, Math.max(0.07, (labSaved.airPct / 100) * 0.18), 0.35);
      renderSignalLab(root);
    });

    root.querySelector("#btn-doppler-lo").addEventListener("click", () => {
      labSaved.dopplerDir = "recede";
      saveLabState();
      playTone(340, Math.max(0.07, (labSaved.airPct / 100) * 0.18), 0.35);
      renderSignalLab(root);
    });

    const sigInput = root.querySelector("#sig-input");
    sigInput.addEventListener("input", () => {
      labSaved.signalMsg = sigInput.value;
      saveLabState();
      root.querySelector("#morse-out").textContent = toMorse(labSaved.signalMsg) || "(type letters A–Z or 0–9)";
      root.querySelector("#bin-out").textContent = toBinaryByte(labSaved.signalMsg);
    });

    root.querySelector("#btn-send-morse").addEventListener("click", () => {
      const m = toMorse(labSaved.signalMsg);
      if (!m) {
        if (appApi) appApi.showToast("Type letters A–Z or digits 0–9 first!");
        return;
      }
      root.querySelector("#morse-out").textContent = m;
      rewardOnce("signal_lab", 2, "Tested Space Sound & Deep-Space Signals!");
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      closeAudioProbe();
      activeAudioCtx = new AC();
      let t = activeAudioCtx.currentTime + 0.05;
      for (const ch of m) {
        if (ch === "." || ch === "-") {
          const dur = ch === "." ? 0.08 : 0.22;
          const osc = activeAudioCtx.createOscillator();
          const g = activeAudioCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(740, t);
          g.gain.setValueAtTime(0.14, t);
          g.gain.exponentialRampToValueAtTime(0.001, t + dur);
          osc.connect(g).connect(activeAudioCtx.destination);
          osc.start(t);
          osc.stop(t + dur);
          t += dur + 0.07;
        } else {
          t += 0.12;
        }
      }
      const totalMs = Math.round((t - activeAudioCtx.currentTime) * 1000) + 150;
      audioCloseTimer = setTimeout(closeAudioProbe, totalMs);
    });
  }

  /* =======================================================
     TAB 7: SPACESUIT VISUAL BUILDER & HAZARD STRESS TEST
     ======================================================= */
  function renderSuitLab(root) {
    const equippedCount = SUIT_PARTS.filter((sp) => labSaved.suitLayers[sp.id]).length;
    let activeHazard = "none"; // none | sun | cold | rock

    root.innerHTML = `
      <div class="rocket-lab-layout">
        <div class="rocket-controls-col">
          <p class="modal-sub" style="margin:0 0 6px;text-align:left;">
            Toggle spacesuit layers below (${equippedCount}/5 equipped), then test against real space hazards!
          </p>

          <div class="part-row">
            ${SUIT_PARTS.map(
              (sp) =>
                `<button type="button" class="part-btn ${labSaved.suitLayers[sp.id] ? "active" : ""}" data-suit="${sp.id}">${labSaved.suitLayers[sp.id] ? "✅" : "+"} ${sp.icon} ${esc(sp.name)}</button>`
            ).join("")}
          </div>

          <div class="rocket-action-row" style="margin-top:4px;">
            <button type="button" id="btn-test-sun" class="scene-btn">☀️ +120°C Sun</button>
            <button type="button" id="btn-test-cold" class="scene-btn">❄️ -150°C Shade</button>
            <button type="button" id="btn-test-rock" class="scene-btn">☄️ Meteoroids</button>
            <button type="button" id="btn-full-suit" class="btn-read">🛡️ Equip All 5</button>
          </div>

          <div id="suit-report-box" class="world-result-card" style="padding:12px;">
            <h4 style="font-size:1.05rem;">👩‍🚀 Spacesuit Readiness (${equippedCount}/5 Layers)</h4>
            <p id="suit-report-text" class="world-note">Watch the astronaut on the right as you add layers, then run a hazard test!</p>
          </div>
        </div>

        <div class="rocket-canvas-col">
          <canvas id="suit-lab-canvas" width="300" height="360" style="width:100%;max-width:300px;height:auto;border-radius:16px;border:2px solid #334155;"></canvas>
        </div>
      </div>
    `;

    const canvas = root.querySelector("#suit-lab-canvas");
    const ctx = canvas.getContext("2d");
    const stars = G ? G.makeSpectralStars(55, canvas.width, canvas.height, 907) : [];

    function drawSpacesuitVisual(t) {
      const sl = labSaved.suitLayers;
      const w = canvas.width;
      const h = canvas.height;

      if (G) {
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: activeHazard === "sun" ? "#1c1004" : "#020512",
          mid: activeHazard === "sun" ? "#2e1a08" : "#07112b",
          bottom: "#0d1b3d",
          milkyWay: false
        });
      } else {
        ctx.fillStyle = "#04081a";
        ctx.fillRect(0, 0, w, h);
      }

      const cx = 150;
      const cy = 192;

      // 1. PLSS Life-Support Backpack (behind torso)
      if (sl.o2) {
        ctx.fillStyle = "#cbd5e1";
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(cx - 44, cy - 58, 88, 96, 12);
        ctx.fill();
        ctx.stroke();

        // Top antenna & O2 gauge LEDs
        ctx.strokeStyle = "#f8fafc";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx + 32, cy - 58);
        ctx.lineTo(cx + 32, cy - 86);
        ctx.stroke();
        ctx.fillStyle = "#34d399";
        ctx.beginPath();
        ctx.arc(cx + 32, cy - 88, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Base Astronaut Flight Layer (Blue Base Undersuit)
      ctx.fillStyle = "#1e3a8a";
      ctx.beginPath();
      ctx.roundRect(cx - 28, cy - 42, 56, 86, 16);
      ctx.fill();
      // Arms & Legs
      ctx.strokeStyle = sl.armor ? "#f8fafc" : sl.pressure ? "#93c5fd" : "#1e3a8a";
      ctx.lineWidth = sl.armor ? 16 : sl.pressure ? 13 : 10;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx - 26, cy - 28);
      ctx.lineTo(cx - 52, cy + 16);
      ctx.moveTo(cx + 26, cy - 28);
      ctx.lineTo(cx + 52, cy + 16);
      ctx.moveTo(cx - 14, cy + 40);
      ctx.lineTo(cx - 18, cy + 98);
      ctx.moveTo(cx + 14, cy + 40);
      ctx.lineTo(cx + 18, cy + 98);
      ctx.stroke();

      // 2. Pressurized Bladder Layer (Inflated Soft Blue-White Shell)
      if (sl.pressure) {
        ctx.fillStyle = "rgba(186, 230, 253, 0.85)";
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(cx - 33, cy - 46, 66, 92, 20);
        ctx.fill();
        ctx.stroke();
      }

      // 3. LCVG Thermal Cooling Water Tubes (Glowing Cyan Capillary Grid)
      if (sl.cool) {
        ctx.strokeStyle = "#06b6d4";
        ctx.lineWidth = 2.2;
        for (let ty = cy - 32; ty <= cy + 32; ty += 13) {
          ctx.beginPath();
          ctx.moveTo(cx - 24, ty);
          ctx.quadraticCurveTo(cx, ty + Math.sin(t * 4 + ty) * 3, cx + 24, ty);
          ctx.stroke();
        }
      }

      // 4. Outer Kevlar & Ripstop Micrometeoroid Armour Shell
      if (sl.armor) {
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(cx - 35, cy - 48, 70, 96, 18);
        ctx.fill();
        ctx.stroke();

        // Display & Control Module (DCM) + Indian Tricolour Patch
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(cx - 16, cy - 26, 32, 22);
        ctx.fillStyle = "#34d399";
        ctx.fillRect(cx - 11, cy - 20, 8, 5);
        ctx.fillStyle = "#f59e0b";
        ctx.fillRect(cx + 3, cy - 20, 8, 5);

        ctx.fillStyle = "#ff9933";
        ctx.fillRect(cx + 12, cy - 39, 14, 3);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(cx + 12, cy - 36, 14, 3);
        ctx.fillStyle = "#138808";
        ctx.fillRect(cx + 12, cy - 33, 14, 3);
      }

      // Helmet & Head
      ctx.fillStyle = "#f8fafc";
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(cx, cy - 76, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Astronaut Face inside Clear Bubble
      ctx.fillStyle = "#f3be91";
      ctx.beginPath();
      ctx.arc(cx, cy - 75, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(cx - 6, cy - 77, 2.4, 0, Math.PI * 2);
      ctx.arc(cx + 6, cy - 77, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#7c2d12";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy - 71, 5.5, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();

      // 5. 24k Gold Solar Protective Visor (Covers clear bubble when equipped!)
      if (sl.visor) {
        const vg = ctx.createLinearGradient(cx - 20, cy - 92, cx + 20, cy - 58);
        vg.addColorStop(0, "#fff8c4");
        vg.addColorStop(0.45, "#f59e0b");
        vg.addColorStop(1, "#78350f");
        ctx.fillStyle = vg;
        ctx.beginPath();
        ctx.ellipse(cx, cy - 75, 21, 17, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.65)";
        ctx.beginPath();
        ctx.ellipse(cx - 7, cy - 81, 5, 2.5, -0.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Active Hazard Visual Effects
      if (activeHazard === "sun") {
        ctx.strokeStyle = "rgba(253, 224, 71, 0.65)";
        ctx.lineWidth = 3;
        for (let r = 0; r < 5; r++) {
          const sy = 50 + r * 60;
          ctx.beginPath();
          ctx.moveTo(12, sy);
          ctx.lineTo(84, sy + 18);
          ctx.stroke();
        }
      } else if (activeHazard === "cold") {
        ctx.fillStyle = "rgba(186, 230, 253, 0.8)";
        for (let i = 0; i < 18; i++) {
          const fx = (i * 47 + t * 18) % w;
          const fy = (i * 37 + t * 55) % h;
          ctx.beginPath();
          ctx.arc(fx, fy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (activeHazard === "rock") {
        ctx.strokeStyle = "#fb923c";
        ctx.lineWidth = 2.5;
        for (let i = 0; i < 6; i++) {
          const prog = (t * 1.5 + i * 0.25) % 1;
          const rx = w - prog * 260;
          const ry = 40 + i * 48 + prog * 60;
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx + 18, ry - 6);
          ctx.stroke();
        }
      }

      ctx.fillStyle = "rgba(4, 10, 26, 0.85)";
      ctx.fillRect(12, h - 36, w - 24, 24);
      ctx.fillStyle = "#fde047";
      ctx.font = "700 11.5px Fredoka, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`EMU SUIT • ${equippedCount}/5 LAYERS EQUIPPED`, w / 2, h - 20);
    }

    function frame(ts) {
      if (!document.body.contains(canvas) || document.getElementById("lab-modal")?.classList.contains("hidden")) {
        stopLabAnim();
        return;
      }
      drawSpacesuitVisual(ts * 0.001);
      labAnimId = requestAnimationFrame(frame);
    }
    labAnimId = requestAnimationFrame(frame);

    root.querySelectorAll("[data-suit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.suit;
        labSaved.suitLayers[k] = !labSaved.suitLayers[k];
        saveLabState();
        if (appApi) appApi.sfx(labSaved.suitLayers[k] ? "sparkle" : "click");
        renderSuitLab(root);
      });
    });

    root.querySelector("#btn-full-suit").addEventListener("click", () => {
      SUIT_PARTS.forEach((sp) => (labSaved.suitLayers[sp.id] = true));
      saveLabState();
      if (appApi) appApi.sfx("fanfare");
      renderSuitLab(root);
    });

    const repEl = root.querySelector("#suit-report-text");

    function runHazardCheck(hazard) {
      activeHazard = hazard;
      const sl = labSaved.suitLayers;
      const issues = [];
      if (!sl.pressure || !sl.o2) {
        issues.push("Missing Pressurized Bladder or PLSS Oxygen Backpack for breathable air!");
      }
      if (hazard === "sun" && (!sl.cool || !sl.visor)) {
        issues.push("Shortfall in +120 °C Sunlight: Add Thermal Cooling Suit & 24k Gold Sun Visor!");
      }
      if (hazard === "cold" && !sl.cool) {
        issues.push("Shortfall in -150 °C Lunar Shadow: Add Thermal Cooling/Insulation Suit!");
      }
      if (hazard === "rock" && !sl.armor) {
        issues.push("Shortfall in Micrometeoroid Spray: Add Kevlar & Ripstop Shell!");
      }

      if (issues.length === 0) {
        repEl.textContent = "✅ PASSED WITH ZERO SHORTFALLS! Your spacesuit is mission-ready!";
        if (appApi) {
          appApi.sfx("fanfare");
          appApi.speak("All spacesuit checks passed with zero shortfalls!");
        }
        rewardOnce("suit_architect", 3, "Built a Hazard-Ready Spacesuit!");
      } else {
        repEl.textContent = "⚠️ Shortfall Detected: " + issues.join(" ");
        if (appApi) {
          appApi.sfx("boing");
          appApi.speak(issues[0]);
        }
      }
    }

    root.querySelector("#btn-test-sun").addEventListener("click", () => runHazardCheck("sun"));
    root.querySelector("#btn-test-cold").addEventListener("click", () => runHazardCheck("cold"));
    root.querySelector("#btn-test-rock").addEventListener("click", () => runHazardCheck("rock"));
  }

  return {
    open(container, api) {
      containerEl = container;
      appApi = api;
      renderShell();
    },
    reset() {
      stopLabAnim();
      closeAudioProbe();
      try {
        localStorage.removeItem(LAB_STORE_KEY);
        localStorage.removeItem("cosmic_explorer_labs_v1");
      } catch (_) {}
      labSaved = loadLabSaved();
    }
  };
})();