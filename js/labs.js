/* =========================================================
   Cosmic Explorer — Priority 2: Space Discovery Lab
   (1. Planet Weight & Age  2. Rocket Builder  3. What-If Deck)
   (Backtested & Corrected Edition)
   ========================================================= */
window.CosmicLabs = (function () {
  let activeTab = "weight"; // weight | rocket | whatif
  let containerEl = null;
  let appApi = null;

  const LAB_STORE_KEY = "cosmic_explorer_labs_v1";
  let labSaved = loadLabSaved();

  function loadLabSaved() {
    try {
      const raw = localStorage.getItem(LAB_STORE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          age: Number(p.age) || 7,
          weightKg: Number(p.weightKg) || 24,
          selectedWorld: p.selectedWorld || "moon",
          earned: p.earned || {},
          readCards: Array.isArray(p.readCards) ? p.readCards : []
        };
      }
    } catch (_) {}
    return {
      age: 7,
      weightKg: 24,
      selectedWorld: "moon",
      earned: {},
      readCards: []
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

  /* -------------------------------------------------------
     LAB 1 DATA: Scientifically Accurate Gravity & Orbital Years
     ------------------------------------------------------- */
  const WORLDS = [
    {
      id: "moon",
      name: "The Moon",
      icon: "🌙",
      gravity: 0.165,
      orbitYears: 1.0,
      solid: true,
      note: "The Moon orbits the Sun together with Earth, so your age is the same—about 1/6th gravity makes you bounce like a superhero!"
    },
    {
      id: "mercury",
      name: "Mercury",
      icon: "🪨",
      gravity: 0.38,
      orbitYears: 0.2408,
      solid: true,
      note: "Mercury zips around the Sun in just 88 Earth days—so you get over FOUR birthdays every Earth year!"
    },
    {
      id: "venus",
      name: "Venus",
      icon: "🟡",
      gravity: 0.90,
      orbitYears: 0.6152,
      solid: true,
      note: "Venus's gravity feels almost like Earth's, and a year there is only 225 Earth days long."
    },
    {
      id: "mars",
      name: "Mars",
      icon: "🔴",
      gravity: 0.38,
      orbitYears: 1.8808,
      solid: true,
      note: "On Mars you would feel less than half your Earth weight, and you'd be almost half as old in Martian years!"
    },
    {
      id: "jupiter",
      name: "Jupiter",
      icon: "🟠",
      gravity: 2.53,
      orbitYears: 11.862,
      solid: false,
      note: "Jupiter has no solid ground—if a giant balloon platform floated in its upper clouds, its huge gravity would make you feel 2.5 times heavier!"
    },
    {
      id: "saturn",
      name: "Saturn",
      icon: "🪐",
      gravity: 1.07,
      orbitYears: 29.457,
      solid: false,
      note: "Even though Saturn is huge, it is super light and fluffy—at its cloud tops you'd weigh almost the same as on Earth!"
    },
    {
      id: "uranus",
      name: "Uranus",
      icon: "🩵",
      gravity: 0.89,
      orbitYears: 84.02,
      solid: false,
      note: "An icy giant! One Uranus year lasts 84 Earth years—almost nobody would celebrate even one birthday there!"
    },
    {
      id: "neptune",
      name: "Neptune",
      icon: "🔵",
      gravity: 1.14,
      orbitYears: 164.79,
      solid: false,
      note: "Neptune is so far from the Sun that one single year takes nearly 165 Earth years!"
    },
    {
      id: "pluto",
      name: "Pluto (Dwarf)",
      icon: "❄️",
      gravity: 0.063,
      orbitYears: 247.94,
      solid: true,
      note: "Tiny icy Pluto has super gentle gravity—you would feel lighter than a school backpack!"
    }
  ];

  /* -------------------------------------------------------
     LAB 2 DATA: Build-a-Rocket Workshop Parts
     ------------------------------------------------------- */
  const ROCKET_PARTS = {
    nose: [
      { id: "pointy", label: "🔺 Sleek Arrow", drag: 1, mass: 1, color: "#ff5e62", desc: "Slices cleanly through air!" },
      { id: "round", label: "🥚 Crew Dome", drag: 2, mass: 2, color: "#ffb800", desc: "Cozy cabin for astronauts!" },
      { id: "wide", label: "📦 Cargo Fairing", drag: 3, mass: 3, color: "#38bdf8", desc: "Holds huge space telescopes!" }
    ],
    fuel: [
      { id: "small", label: "⛽ Mini Tank", fuel: 35, mass: 1, h: 48, color: "#cbd5e1" },
      { id: "medium", label: "⛽ Standard Tank", fuel: 65, mass: 2, h: 66, color: "#f8fafc" },
      { id: "mega", label: "⛽ Mega Tank", fuel: 95, mass: 3, h: 82, color: "#ff9933" }
    ],
    boosters: [
      { id: "none", label: "No Side Boosters", thrust: 45, count: 0 },
      { id: "twin", label: "🔥 Twin Boosters", thrust: 82, count: 2 },
      { id: "heavy", label: "🔥🔥 Heavy Triple Core", thrust: 112, count: 4 }
    ],
    payload: [
      { id: "sat", label: "🛰️ Weather Satellite", reqPower: 115, emoji: "🛰️", goal: "Low Earth Orbit (100+ km)" },
      { id: "crew", label: "🧑‍🚀 Gaganyaan Crew Pod", reqPower: 150, emoji: "🧑‍🚀", goal: "Space Station Orbit (400 km)" },
      { id: "rover", label: "🤖 Moon Rover Mission", reqPower: 185, emoji: "🤖", goal: "Deep Lunar Transfer!" }
    ]
  };

  let rocketConfig = {
    nose: "pointy",
    fuel: "medium",
    boosters: "twin",
    payload: "sat"
  };

  let rocketAnimId = null;
  let rocketSim = null;

  /* -------------------------------------------------------
     LAB 3 DATA: 15 Fact-Checked "Ask Cosmo: What If?" Cards
     ------------------------------------------------------- */
  const WHAT_IF_CARDS = [
    {
      emoji: "🗣️",
      q: "What if you shouted as loud as you could in outer space?",
      a: "Complete silence! Sound travels by shaking air molecules, and space has almost no air. That is why astronauts talk to each other using radio waves inside their helmets!"
    },
    {
      emoji: "☀️",
      q: "What if the Sun suddenly switched off like a lightbulb?",
      a: "We wouldn't even notice for 8 minutes and 20 seconds! Light is the fastest thing in the universe, yet it still takes over 8 minutes to race from the Sun to Earth."
    },
    {
      emoji: "🟠",
      q: "What if you tried to stand on Jupiter?",
      a: "You couldn't! Jupiter is a gas giant with no solid ground. You would sink deeper and deeper into swirling, super-thick storm clouds."
    },
    {
      emoji: "🌙",
      q: "What if Earth had no Moon at all?",
      a: "Nights would be much darker, ocean tides would shrink to about one-third their size, and over millions of years Earth's tilt would wobble wildly, causing crazy weather!"
    },
    {
      emoji: "✈️",
      q: "What if you threw a paper airplane on Mars?",
      a: "It would nose-dive quickly! Mars's air is about 100 times thinner than Earth's, so paper wings barely get any lift. That is why NASA's Ingenuity Mars helicopter had to spin its blades super fast!"
    },
    {
      emoji: "😢",
      q: "What if an astronaut cried in space?",
      a: "Tears still come out, but in microgravity they do not drip down your cheeks! Instead, they cling right around your eyes like a shiny, wiggly floating water bubble."
    },
    {
      emoji: "🔥",
      q: "What if you visited Venus without a super-armoured robot probe?",
      a: "Venus's surface is about 465 degrees Celsius—hot enough to melt lead—and its heavy air squeezes 90 times harder than Earth's, like diving 900 metres deep in the ocean!"
    },
    {
      emoji: "👣",
      q: "What if you left a footprint on the Moon today?",
      a: "Because the Moon has no wind, no rain, and no flowing rivers, your boot print could stay preserved in the dusty lunar soil for millions of years!"
    },
    {
      emoji: "☄️",
      q: "What if you did a big jump on a small asteroid?",
      a: "A tiny 1-kilometre asteroid has such weak gravity that one strong jump could launch you straight off into outer space!"
    },
    {
      emoji: "🤧",
      q: "What if an astronaut needs to sneeze inside a spacesuit?",
      a: "They tilt their head down toward the chest so they don't splash the glass visor—because you cannot reach your hand inside a sealed helmet to wipe it!"
    },
    {
      emoji: "⏰",
      q: "What if you waited from one sunrise to the next on Venus?",
      a: "Pack lots of snacks! Venus spins backward so slowly that one full spin takes 243 Earth days—longer than its 225-day year! Waiting from one sunrise to the next still takes 117 Earth days!"
    },
    {
      emoji: "👃",
      q: "What does outer space actually smell like?",
      a: "Of course you can't take off your helmet to sniff space—but after spacewalks, astronauts report a funny faint smell like burnt toast or hot metal clinging to their suits!"
    },
    {
      emoji: "⭐",
      q: "What if we flew a rocket to the next nearest star after our Sun?",
      a: "The closest star, Proxima Centauri, is over 4 light-years away. Even our fastest spacecraft today would take tens of thousands of years to arrive!"
    },
    {
      emoji: "🌍",
      q: "What if Earth spun twice as fast as it does today?",
      a: "Every full day and night would last only 12 hours—just 6 hours of daylight and 6 hours of night—and global winds would blow much faster!"
    },
    {
      emoji: "🥬",
      q: "What if astronauts tried growing a garden in space?",
      a: "It really works! Astronauts on the Space Station have already grown red lettuce, bright orange zinnia flowers, and even spicy chilli peppers using glowing LED lights!"
    }
  ];

  let whatIfIdx = 0;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stopRocketLoop() {
    if (rocketAnimId) {
      cancelAnimationFrame(rocketAnimId);
      rocketAnimId = null;
    }
  }

  /* -------------------------------------------------------
     Master Shell Renderer inside #lab-container
     ------------------------------------------------------- */
  function renderShell() {
    stopRocketLoop();
    if (!containerEl) return;

    containerEl.innerHTML = `
      <h3 id="lab-title">🧪 Space Discovery Lab</h3>
      <div class="lab-tabs" role="tablist">
        <button type="button" class="lab-tab ${activeTab === "weight" ? "active" : ""}" data-tab="weight">⚖️ Weight &amp; Age</button>
        <button type="button" class="lab-tab ${activeTab === "rocket" ? "active" : ""}" data-tab="rocket">🚀 Build a Rocket</button>
        <button type="button" class="lab-tab ${activeTab === "whatif" ? "active" : ""}" data-tab="whatif">🤔 Ask Cosmo: What If?</button>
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
    else renderWhatIfLab(body);
  }

  /* =======================================================
     TAB 1: PLANET WEIGHT & BIRTHDAY MACHINE (Smooth Sliders)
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
        const msg = `On ${world.name}, you would feel like ${pWeight} kilograms, and your age would be ${pAge} years! ${world.note}`;
        if (appApi) appApi.speak(msg);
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
     TAB 2: BUILD-A-ROCKET WORKSHOP (Live Canvas Physics!)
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
                .map(
                  (p) => `<button type="button" class="part-btn ${rocketConfig.payload === p.id ? "active" : ""}" data-part="payload" data-val="${p.id}">${p.label}</button>`
                )
                .join("")}
            </div>
          </div>

          <div class="part-group">
            <label>2. Nose Cone</label>
            <div class="part-row">
              ${ROCKET_PARTS.nose
                .map(
                  (n) => `<button type="button" class="part-btn ${rocketConfig.nose === n.id ? "active" : ""}" data-part="nose" data-val="${n.id}">${n.label}</button>`
                )
                .join("")}
            </div>
          </div>

          <div class="part-group">
            <label>3. Fuel Tank Size</label>
            <div class="part-row">
              ${ROCKET_PARTS.fuel
                .map(
                  (f) => `<button type="button" class="part-btn ${rocketConfig.fuel === f.id ? "active" : ""}" data-part="fuel" data-val="${f.id}">${f.label}</button>`
                )
                .join("")}
            </div>
          </div>

          <div class="part-group">
            <label>4. Side Boosters</label>
            <div class="part-row">
              ${ROCKET_PARTS.boosters
                .map(
                  (b) => `<button type="button" class="part-btn ${rocketConfig.boosters === b.id ? "active" : ""}" data-part="boosters" data-val="${b.id}">${b.label}</button>`
                )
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
      state: "ready", // ready | flying | success | parachute
      altitude: 0,
      maxAlt: willReachSpace ? 100 : Math.max(28, Math.min(78, Math.round((totalPower / payload.reqPower) * 82))),
      vy: 0,
      payloadDeployed: false,
      smoke: []
    };

    root.querySelector("#btn-test-launch").addEventListener("click", () => {
      if (rocketSim.state === "flying") return;
      rocketSim.state = "flying";
      rocketSim.altitude = 0;
      rocketSim.payloadDeployed = false;
      rocketSim.smoke = [];
      statusEl.textContent = "🔥 3... 2... 1... Ignition! Climbing through the sky!";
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

    startRocketCanvasLoop(canvas, statusEl, nose, fuel, boosters, payload, willReachSpace);
  }

  function startRocketCanvasLoop(canvas, statusEl, nose, fuel, boosters, payload, willReachSpace) {
    stopRocketLoop();
    const ctx = canvas.getContext("2d");
    const stars = Array.from({ length: 65 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5
    }));
    let lastTs = performance.now();

    function frame(ts) {
      if (!document.body.contains(canvas)) {
        stopRocketLoop();
        return;
      }
      const labModal = document.getElementById("lab-modal");
      if (labModal && labModal.classList.contains("hidden")) {
        stopRocketLoop();
        return;
      }

      const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016);
      lastTs = ts;
      const t = ts * 0.001;

      if (rocketSim.state === "flying") {
        rocketSim.altitude += dt * 34;
        rocketSim.smoke.push({
          x: 160 + (Math.random() - 0.5) * 26,
          y: 292,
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
            statusEl.textContent = "🪂 Ran out of fuel! Safe parachute landing—try a bigger Fuel Tank or Boosters!";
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

      // Draw Sky -> Space Transition
      const w = canvas.width;
      const h = canvas.height;
      const spaceMix = Math.min(1, rocketSim.altitude / 72);
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, spaceMix > 0.45 ? "#050920" : "#1d6fe2");
      sky.addColorStop(1, spaceMix > 0.72 ? "#111b48" : "#87cefa");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      if (spaceMix > 0.15) {
        ctx.save();
        ctx.globalAlpha = spaceMix;
        ctx.fillStyle = "#ffffff";
        for (const s of stars) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Ground Pad scrolls down
      const gOff = rocketSim.altitude * 4.5;
      if (gOff < 220) {
        ctx.fillStyle = "#2b7a4b";
        ctx.fillRect(0, 325 + gOff, w, 90);
        ctx.fillStyle = "#64748b";
        ctx.fillRect(95, 316 + gOff, 130, 18);
      }

      // Smoke puffs
      for (const p of rocketSim.smoke) {
        ctx.fillStyle = `rgba(245, 245, 250, ${p.life * 0.8})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rocket Drawing
      const shake = rocketSim.state === "flying" ? (Math.random() - 0.5) * 3.5 : 0;
      const ry = 250 - Math.min(70, rocketSim.altitude * 0.85);
      const bodyH = fuel.h;
      const topY = 52 - bodyH;

      ctx.save();
      ctx.translate(160 + shake, ry);

      // Parachute anchored cleanly to rocket top across all tank sizes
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

      // Engine Flames when flying
      if (rocketSim.state === "flying") {
        const fl = 42 + Math.sin(t * 32) * 10;
        ctx.fillStyle = "#ff5e00";
        ctx.beginPath();
        ctx.moveTo(-14, 52);
        ctx.lineTo(14, 52);
        ctx.lineTo(0, 52 + fl);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#ffe066";
        ctx.beginPath();
        ctx.moveTo(-8, 52);
        ctx.lineTo(8, 52);
        ctx.lineTo(0, 52 + fl * 0.6);
        ctx.closePath();
        ctx.fill();
      }

      // Side Boosters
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

      // Core Fuel Tank
      ctx.fillStyle = fuel.color;
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-18, topY, 36, bodyH, 6);
      ctx.fill();
      ctx.stroke();

      // Tricolour stripe
      ctx.fillStyle = "#ff9933";
      ctx.fillRect(-17, topY + 10, 34, 4);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-17, topY + 14, 34, 4);
      ctx.fillStyle = "#138808";
      ctx.fillRect(-17, topY + 18, 34, 4);

      // Nose Cone Style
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

      // Deployed Payload floating happily above rocket on success!
      if (rocketSim.payloadDeployed) {
        ctx.font = "34px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(payload.emoji, Math.sin(t * 2.5) * 18, topY - 58 + Math.cos(t * 3) * 6);
      }

      ctx.restore();

      // Altitude HUD
      ctx.fillStyle = "rgba(8, 15, 42, 0.82)";
      ctx.fillRect(10, 10, 165, 28);
      ctx.fillStyle = "#ffe066";
      ctx.font = "700 13px Fredoka, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(`Altitude: ${Math.round(rocketSim.altitude)} km`, 20, 29);

      rocketAnimId = requestAnimationFrame(frame);
    }

    rocketAnimId = requestAnimationFrame(frame);
  }

  /* =======================================================
     TAB 3: ASK COSMO "WHAT IF?" CURIOSITY DECK (15 Cards)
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
    const revealBtn = root.querySelector("#btn-reveal-whatif");

    revealBtn.addEventListener("click", () => {
      ansBox.classList.remove("hidden");
      if (!labSaved.readCards.includes(whatIfIdx)) {
        labSaved.readCards.push(whatIfIdx);
        saveLabState();
        const expEl = root.querySelector("#whatif-explored");
        if (expEl) expEl.textContent = `🌟 Explored: ${labSaved.readCards.length}/${WHAT_IF_CARDS.length}`;
        if (labSaved.readCards.length >= 5) {
          rewardOnce("whatif_5", 2, "Explored 5 'What If?' Space Cards!");
        }
        if (labSaved.readCards.length >= 15) {
          rewardOnce("whatif_all", 4, "Mastered all 15 'What If?' Cards!");
        }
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

  return {
    open(container, api) {
      containerEl = container;
      appApi = api;
      renderShell();
    },
    reset() {
      try {
        localStorage.removeItem(LAB_STORE_KEY);
      } catch (_) {}
      labSaved = loadLabSaved();
    }
  };
})();