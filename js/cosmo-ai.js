/* =========================================================
   Cosmic Explorer 2.0 — Cosmo AI Space Teacher
   Child-Safe, Parent-Controlled, Server-Side Proxy + Offline Engine
   ========================================================= */
window.CosmicAI = (function () {
  const BLOCKED_WORDS = ["password", "address", "phone number", "credit card", "violence", "weapon", "kill", "hate"];

  const OFFLINE_KB = [
    { keys: ["sun", "star", "hot"], ans: "Our Sun is a giant glowing ball of super-hot gas! It is 109 Earths wide and gives us light and warmth." },
    { keys: ["moon", "crater", "jump", "tides"], ans: "The Moon is Earth's rocky neighbour. Its gravity is 6 times weaker than Earth's, so you can jump 6 times higher—and its pull creates ocean tides!" },
    { keys: ["mars", "red", "rover"], ans: "Mars is called the Red Planet because of rusty iron dust. Rovers like Perseverance and India's Mangalyaan orbiter study it!" },
    { keys: ["isro", "chandrayaan", "pragyan", "gaganyaan", "aditya", "india"], ans: "ISRO is India's space agency! Chandrayaan-3 landed Vikram & Pragyan near the Moon's South Pole, Aditya-L1 studies the Sun, and Gaganyaan will fly Indian astronauts!" },
    { keys: ["black hole", "light"], ans: "A black hole is a super-dense spot in space where gravity is so strong that even light cannot escape. Don't worry—the nearest one is over 1,500 light-years away!" },
    { keys: ["gravity", "float", "microgravity"], ans: "Gravity is an invisible pulling force. Astronauts float in microgravity because their spaceship zooms sideways so fast that they fall smoothly around Earth!" },
    { keys: ["saturn", "ring"], ans: "Saturn's dazzling rings are made of billions of sparkling ice chunks and space pebbles!" },
    { keys: ["jupiter", "biggest"], ans: "Jupiter is the largest planet in our Solar System—more than 1,300 Earths could fit inside it!" },
    { keys: ["rocket", "launch", "stage"], ans: "Rockets push hot gas downward to blast upward! They drop empty lower tanks in stages to get lighter and faster." },
    { keys: ["eclipse", "blood moon"], ans: "In a Solar Eclipse, the Moon blocks the Sun (always wear certified eclipse glasses!). In a Lunar Eclipse, Earth's shadow turns the Full Moon coppery red!" },
    { keys: ["season", "summer", "winter", "tilt"], ans: "Earth's 23.5-degree tilt causes seasons! When our hemisphere tilts toward the Sun, we get warm summer; when it tilts away, we get cool winter." },
    { keys: ["jwst", "webb", "telescope", "infrared"], ans: "The James Webb Space Telescope has 18 golden hexagon mirrors and uses invisible infrared light to peek through cosmic dust at baby stars!" },
    { keys: ["pluto", "dwarf"], ans: "Pluto is a famous Dwarf Planet in the icy Kuiper Belt with a giant heart-shaped glacier of frozen nitrogen!" },
    { keys: ["dinosaur", "asteroid", "bird"], ans: "66 million years ago, a 10 km asteroid caused dust clouds that ended giant dinosaurs—but small feathered dinosaurs survived and evolved into modern birds!" }
  ];

  function searchBooksGlossary(qLower) {
    const sources = [];
    if (window.COSMIC_DATA && window.COSMIC_DATA.glossary) sources.push(window.COSMIC_DATA.glossary);
    if (window.COSMIC_BOOKS) {
      Object.values(window.COSMIC_BOOKS).forEach((b) => {
        if (b && b.glossary) sources.push(b.glossary);
      });
    }
    for (const gloss of sources) {
      for (const key of Object.keys(gloss)) {
        if (qLower.includes(key)) {
          const item = gloss[key];
          return `${item.emoji} ${item.term} (${item.phonetic}): ${item.def}`;
        }
      }
    }
    return null;
  }

  function answerOffline(question) {
    const q = String(question || "").toLowerCase().trim();
    if (!q) return "Woof! Ask me anything about planets, rockets, ISRO, stars, or space cities!";

    for (const bad of BLOCKED_WORDS) {
      if (q.includes(bad)) {
        return "🛡️ Cosmo only talks about space, astronomy, and science! Let's ask a fun space question instead!";
      }
    }

    if (q.includes("quiz answer") || q.includes("tell me the answer")) {
      return "💡 I love helping you think! Instead of giving away the answer, try checking the glowing words on the story page—you've got this!";
    }

    const fromGloss = searchBooksGlossary(q);
    if (fromGloss) return fromGloss;

    for (const entry of OFFLINE_KB) {
      if (entry.keys.some((k) => q.includes(k))) {
        return "🐾 " + entry.ans;
      }
    }

    return "🔭 Great curiosity! I'm running in offline Space Library mode right now. Try asking about the Sun, Moon, Mars, ISRO, Gravity, Rockets, Eclipses, Black Holes, Pluto, or James Webb!";
  }

  async function askCosmo(question) {
    const parent = window.CosmicProfiles ? window.CosmicProfiles.getParent() : { aiEnabled: true, aiProxyUrl: "" };
    if (!parent.aiEnabled) {
      return "🔒 Cosmo AI Teacher is currently paused by a parent in the Parent Dashboard.";
    }

    // Never expose API keys in frontend; only call a user-configured secure server-side proxy if present
    if (parent.aiProxyUrl && /^https:\/\//i.test(parent.aiProxyUrl)) {
      try {
        const res = await fetch(parent.aiProxyUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question: String(question || "").slice(0, 240),
            ageGroup: "5-10",
            topic: "space-and-stem"
          })
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.answer) return data.answer;
        }
      } catch (_) {
        // Graceful fallback to offline science engine
      }
    }
    return answerOffline(question);
  }

  function open(container, api) {
    const parent = window.CosmicProfiles ? window.CosmicProfiles.getParent() : { aiEnabled: true };
    container.innerHTML = `
      <h3 id="cosmo-title">🐾 Ask Cosmo — AI Space Teacher</h3>
      <p class="modal-sub">
        ${parent.aiEnabled
          ? "Ask any space or science question! Cosmo uses kid-friendly language and safe offline/server knowledge."
          : "🔒 Cosmo AI is currently turned off in the Parent Dashboard."}
      </p>
      <div id="cosmo-chat-log" class="cosmo-chat-log">
        <div class="cosmo-msg bot">🐾 Namaste! I'm Cosmo, your Space Teacher. Ask me about rockets, ISRO, black holes, seasons, or Moon cities!</div>
      </div>
      <div class="cosmo-input-row">
        <input id="cosmo-input" class="text-input" type="text" maxlength="160" placeholder="Why do astronauts float?" style="margin:0;text-align:left;flex:1;" ${parent.aiEnabled ? "" : "disabled"} />
        <button type="button" id="btn-cosmo-send" class="btn-primary" ${parent.aiEnabled ? "" : "disabled"}>Ask 🚀</button>
      </div>
      <div class="part-row" style="margin-top:10px;justify-content:center;">
        <button type="button" class="scene-btn cosmo-quick" data-q="Why do astronauts float in microgravity?">🎈 Why float?</button>
        <button type="button" class="scene-btn cosmo-quick" data-q="Tell me about ISRO Chandrayaan-3">🇮🇳 ISRO</button>
        <button type="button" class="scene-btn cosmo-quick" data-q="What is a Black Hole?">🕳️ Black Hole</button>
        <button type="button" class="scene-btn cosmo-quick" data-q="Why do we have seasons?">🌦️ Seasons</button>
      </div>
    `;

    const log = container.querySelector("#cosmo-chat-log");
    const input = container.querySelector("#cosmo-input");
    const sendBtn = container.querySelector("#btn-cosmo-send");

    async function handleSend(text) {
      const q = (text || input.value).trim();
      if (!q) return;
      input.value = "";
      const userDiv = document.createElement("div");
      userDiv.className = "cosmo-msg user";
      userDiv.textContent = q;
      log.appendChild(userDiv);

      const ans = await askCosmo(q);
      const botDiv = document.createElement("div");
      botDiv.className = "cosmo-msg bot";
      botDiv.textContent = ans;
      log.appendChild(botDiv);
      log.scrollTop = log.scrollHeight;

      if (window.CosmicProfiles) {
        window.CosmicProfiles.logActivity("cosmo", `Asked Cosmo: ${q.slice(0, 60)}`);
      }
      if (api) {
        api.sfx("sparkle");
        api.speak(ans);
      }
    }

    sendBtn.addEventListener("click", () => handleSend());
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") handleSend();
    });
    container.querySelectorAll(".cosmo-quick").forEach((b) => {
      b.addEventListener("click", () => handleSend(b.dataset.q));
    });
  }

  return { open, askCosmo };
})();
