/* =========================================================
   Cosmic Explorer 2.0 — Space Mission Mode (5 STEM Missions)
   Applies Book Concepts: Gravity, Orbits, Mars, Moon Base, Station
   ========================================================= */
window.CosmicMissions = (function () {
  const MISSIONS = [
    {
      id: "mars_rover",
      icon: "🤖",
      title: "Land a Rover on Mars",
      bookRef: "Book 1 & Lab: Gravity & Atmosphere",
      summary: "Mars has thin air (1% of Earth) and 38% gravity. Pick the safe landing sequence!",
      steps: [
        {
          q: "Step 1: Your rover hits Mars's thin atmosphere at 20,000 km/h. What protects it from fiery heat first?",
          options: ["A tough Heat Shield", "Open solar panels", "A paper umbrella"],
          answer: 0,
          explain: "Correct! A heat shield absorbs extreme entry heat before parachutes open."
        },
        {
          q: "Step 2: Mars's air is 100× thinner than Earth's, so a parachute alone isn't enough. What slows the final touchdown?",
          options: ["Retro-rockets / Sky Crane thrusters", "Waiting for wind", "Turning off gravity"],
          answer: 0,
          explain: "Spot on! Powered retro-rockets slow the rover to a gentle touchdown."
        }
      ]
    },
    {
      id: "moon_base",
      icon: "🏙️",
      title: "Build a South Pole Moon Base",
      bookRef: "Book 4: Future Space Cities",
      summary: "Design a base that survives freezing 14-day lunar nights and space radiation.",
      steps: [
        {
          q: "Step 1: Why should we build near the Moon's South Pole craters?",
          options: ["Shadowed craters hold frozen Water Ice near sunlit peaks", "It has sandy beaches", "Gravity is stronger there"],
          answer: 0,
          explain: "Yes! Water ice gives astronauts drinking water, oxygen, and rocket fuel."
        },
        {
          q: "Step 2: Sunlight vanishes for 14 Earth days during Lunar Night. What keeps the base warm?",
          options: ["Compact Nuclear Power / Energy Storage", "Only daytime solar panels", "Opening the windows"],
          answer: 0,
          explain: "Brilliant! Backup nuclear power keeps heaters and life support running all night."
        }
      ]
    },
    {
      id: "launch_sat",
      icon: "🛰️",
      title: "Launch a Weather Satellite",
      bookRef: "Book 1 & Lab: Rockets & Orbits",
      summary: "Get your ISRO satellite past the Kármán Line (100 km) into stable orbit.",
      steps: [
        {
          q: "Step 1: Why does a rocket drop its empty lower fuel tanks (stages) while climbing?",
          options: ["To become lighter and accelerate faster into orbit", "To make loud noises", "Because they melt"],
          answer: 0,
          explain: "Exact rocket science! Dropping empty mass lets the upper stage reach orbital speed."
        },
        {
          q: "Step 2: To stay in orbit instead of falling straight back, the satellite must fly:",
          options: ["Sideways super fast so it curves smoothly around Earth", "Straight up and stop", "Slowly like a balloon"],
          answer: 0,
          explain: "Spot on! Orbit is fast sideways motion balanced by Earth's gravity."
        }
      ]
    },
    {
      id: "rescue_astro",
      icon: "👩‍🚀",
      title: "Rescue a Floating Astronaut",
      bookRef: "Book 1: Microgravity & Physics",
      summary: "An astronaut drifted 10 metres from the Space Station airlock in microgravity!",
      steps: [
        {
          q: "Step 1: In microgravity, there is no air to swim through. How can the SAFER jetpack push the astronaut back?",
          options: ["Puff nitrogen gas AWAY from the station to push forward", "Wave arms fast", "Shout for help without radio"],
          answer: 0,
          explain: "Newton's Third Law! Pushing gas backward pushes the astronaut safely forward."
        },
        {
          q: "Step 2: Why can't the astronaut shout through space to reach the station?",
          options: ["Space is a near-vacuum with no air to carry sound waves", "Helmets are too small", "Sound freezes in space"],
          answer: 0,
          explain: "Correct! Astronauts always use helmet radios to talk in space."
        }
      ]
    },
    {
      id: "space_station",
      icon: "🔗",
      title: "Design a Space Station",
      bookRef: "Book 4: BAS & Life Support",
      summary: "Assemble a modular orbital home like India's Bharatiya Antariksh Station (BAS).",
      steps: [
        {
          q: "Step 1: How do engineers connect separate station rooms launched on different rockets?",
          options: ["Autonomous Space Docking (like ISRO's SpaDeX)", "Tying them with rope", "Gluing them on Earth"],
          answer: 0,
          explain: "Yes! Precision docking snaps modules together airtight in orbit."
        },
        {
          q: "Step 2: How does the station keep fresh water for months without daily Earth deliveries?",
          options: ["Closed-loop life support recycling >95% of water", "Catching rain clouds", "Melting meteors"],
          answer: 0,
          explain: "Awesome engineering! Recycling water makes long-term space living possible."
        }
      ]
    }
  ];

  let activeMissionId = null;
  let stepIdx = 0;

  function open(container, api) {
    activeMissionId = null;
    stepIdx = 0;
    render(container, api);
  }

  function render(container, api) {
    const child = window.CosmicProfiles ? window.CosmicProfiles.getActiveChild() : null;
    const doneMap = (child && child.missionsCompleted) || {};

    if (!activeMissionId) {
      const doneCount = Object.keys(doneMap).length;
      container.innerHTML = `
        <h3 id="missions-title">🚀 Space Mission Control</h3>
        <p class="modal-sub">Apply what you learned in the books to solve 5 real STEM missions! (${doneCount}/${MISSIONS.length} Completed)</p>
        <div class="library-grid">
          ${MISSIONS.map((m) => {
            const done = !!doneMap[m.id];
            return `
              <div class="book-card ${done ? "active-book" : ""}">
                <div>
                  <div class="book-card-cover" style="background: linear-gradient(135deg, ${done ? "#059669" : "#312e81"}, #0f172a);">
                    <span class="book-card-emoji">${m.icon}</span>
                    <div class="book-card-title">${m.title}</div>
                  </div>
                  <p class="book-card-sub" style="margin-top:8px;"><strong>${m.bookRef}</strong><br/>${m.summary}</p>
                </div>
                <div style="margin-top:10px;">
                  <button type="button" class="book-card-action ${done ? "continue-btn" : ""}" data-start-mission="${m.id}">
                    ${done ? "🏅 Replay Mission" : "🚀 Launch Mission"}
                  </button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;

      container.querySelectorAll("[data-start-mission]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeMissionId = btn.dataset.startMission;
          stepIdx = 0;
          if (api) api.sfx("rocket");
          render(container, api);
        });
      });
      return;
    }

    const mission = MISSIONS.find((m) => m.id === activeMissionId);
    const step = mission.steps[stepIdx];

    container.innerHTML = `
      <div style="text-align:left;">
        <button type="button" id="btn-back-missions" class="scene-btn" style="margin-bottom:10px;">◀ All Missions</button>
        <h3>${mission.icon} ${mission.title}</h3>
        <div class="quiz-card">
          <div class="quiz-progress">
            <span>Mission Step ${stepIdx + 1} of ${mission.steps.length}</span>
            <span>${mission.bookRef}</span>
          </div>
          <div class="quiz-q">${step.q}</div>
          <div class="quiz-options" id="mission-opts"></div>
          <div class="quiz-feedback" id="mission-fb">Choose the best engineering solution!</div>
        </div>
      </div>
    `;

    container.querySelector("#btn-back-missions").addEventListener("click", () => {
      activeMissionId = null;
      render(container, api);
    });

    const optsBox = container.querySelector("#mission-opts");
    const fb = container.querySelector("#mission-fb");

    step.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        const all = optsBox.querySelectorAll(".quiz-opt");
        if (i === step.answer) {
          all.forEach((b) => (b.disabled = true));
          btn.classList.add("correct");
          fb.textContent = `✅ ${step.explain}`;
          if (api) {
            api.sfx("correct");
            api.speak(step.explain);
          }
          setTimeout(() => {
            stepIdx++;
            if (stepIdx >= mission.steps.length) {
              const firstTime = !doneMap[mission.id];
              if (window.CosmicProfiles) {
                window.CosmicProfiles.updateActiveChild((c) => {
                  c.missionsCompleted[mission.id] = new Date().toISOString();
                  if (firstTime) c.missionStars = (c.missionStars || 0) + 4;
                });
                window.CosmicProfiles.logActivity("mission", `Completed Mission: ${mission.title}`);
              }
              if (api) {
                api.sfx("fanfare");
                api.mascotCheer(`Mission Accomplished! You completed ${mission.title}!`);
                if (firstTime) api.showToast(`🏅 Mission Complete! +4 Stars for ${mission.title}!`);
                if (typeof api.refreshUI === "function") api.refreshUI();
              }
              activeMissionId = null;
            }
            render(container, api);
          }, 1800);
        } else {
          btn.classList.add("wrong");
          btn.disabled = true;
          fb.textContent = "🛠️ Not quite! Think like a space engineer and try another option!";
          if (api) api.sfx("wrong");
        }
      });
      optsBox.appendChild(btn);
    });
  }

  return { open, MISSIONS };
})();
