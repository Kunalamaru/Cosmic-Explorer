/* =========================================================
   Cosmic Explorer 2.0 — Cosmo AI Space Teacher
   STRICT Space & App-Only Guardrail + Google-Grounded AI Proxy
   ========================================================= */
window.CosmicAI = (function () {
  const BLOCKED_WORDS = ["password", "address", "phone number", "credit card", "violence", "weapon", "kill", "hate", "movie", "cricket", "football", "youtube", "minecraft", "roblox", "gta", "song", "lyrics", "homework", "essay"];

  // Strict topic allowlist: Space, Astronomy, Planetary Science, Space Tech, and Cosmic Explorer App
  const SPACE_AND_APP_KEYWORDS = [
    // App features
    "cosmic explorer", "cosmo", "book", "chapter", "quiz", "badge", "secret", "sticker", "passport",
    "space lab", "mission", "telescope", "glossary", "star trail", "rank", "avatar", "profile",
    // Space & Astronomy
    "space", "universe", "cosmos", "astronomy", "astronomer", "astrophysics", "sky", "night sky",
    "star", "stars", "sun", "solar", "flare", "prominence", "corona", "sunspot", "protostar", "supernova",
    "red giant", "white dwarf", "neutron", "pulsar", "quasar", "black hole", "event horizon", "wormhole",
    "planet", "planets", "mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune",
    "pluto", "dwarf", "ceres", "eris", "haumea", "makemake", "exoplanet", "kepler", "trappist", "cancri",
    "moon", "moons", "lunar", "crater", "craters", "phase", "phases", "eclipse", "blood moon", "tide", "tides",
    "io", "europa", "ganymede", "callisto", "titan", "enceladus", "triton", "phobos", "charon", "theia",
    "galaxy", "galaxies", "milky way", "andromeda", "whirlpool", "sombrero", "pinwheel", "triangulum",
    "nebula", "nebulae", "pillars of creation", "orion", "carina", "crab", "helix", "horsehead", "pleiades",
    "constellation", "saptarishi", "big dipper", "dhruva", "polaris", "pole star", "sirius", "betelgeuse", "rigel", "proxima",
    "comet", "comets", "halley", "asteroid", "asteroids", "bennu", "vesta", "meteor", "meteorite", "shooting star", "lonar", "chicxulub", "dinosaur",
    "kuiper", "oort", "light-year", "light year", "orbit", "gravity", "microgravity", "zero gravity", "zero-g",
    "atmosphere", "season", "seasons", "axis", "tilt", "aurora", "solar wind", "magnetic field", "magnetosphere",
    "accretion", "protoplanetary", "regolith", "hydroponics", "radiation", "docking", "habitat", "lunar night", "life support",
    // Space Agencies, Rockets & Missions
    "rocket", "rockets", "launch", "booster", "stage", "satellite", "spacecraft", "probe", "rover", "lander",
    "astronaut", "astronauts", "cosmonaut", "vyomanaut", "spacesuit", "spacewalk", "iss", "space station",
    "isro", "chandrayaan", "vikram", "pragyan", "mangalyaan", "aditya", "gaganyaan", "spadex", "lvm3", "sriharikota", "bas", "bharatiya",
    "nasa", "esa", "jaxa", "artemis", "apollo", "voyager", "hubble", "jwst", "james webb", "infrared", "new horizons", "argonaut", "lunar cruiser", "ilrs", "dart",
    "vacuum", "morse", "binary", "doppler", "slingshot", "weight", "age on", "jump on", "space city", "moon base", "mars base"
  ];

  const OFF_TOPIC_MSG =
    "🛡️ Woof! I am Cosmo the Space Teacher, so I can ONLY answer questions about Space, Astronomy, Rockets, and the Cosmic Explorer app! Ask me about planets, stars, ISRO, black holes, or how to play!";

  function isSpaceOrAppTopic(question) {
    const q = String(question || "").toLowerCase().trim();
    if (!q) return false;
    for (const bad of BLOCKED_WORDS) {
      if (q.includes(bad)) return false;
    }
    return SPACE_AND_APP_KEYWORDS.some((kw) => q.includes(kw));
  }

  function searchAllContentOffline(question) {
    const q = String(question || "").toLowerCase().trim();
    const stop = new Set(["what", "when", "where", "which", "who", "why", "how", "does", "do", "is", "are", "the", "a", "an", "in", "on", "of", "to", "for", "about", "tell", "me", "can", "you", "space", "please"]);
    const words = q.replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter((w) => w.length > 2 && !stop.has(w));
    if (!words.length) return null;

    let bestScore = 0;
    let bestAnswer = null;

    function scoreText(text) {
      const low = String(text || "").toLowerCase();
      let sc = 0;
      for (const w of words) {
        if (low.includes(w)) sc += w.length >= 5 ? 3 : 2;
      }
      return sc;
    }

    const books = [];
    if (window.COSMIC_DATA) books.push(window.COSMIC_DATA);
    if (window.COSMIC_BOOKS) Object.values(window.COSMIC_BOOKS).forEach((b) => b && books.push(b));

    for (const b of books) {
      if (b.glossary) {
        for (const [k, item] of Object.entries(b.glossary)) {
          const sc = scoreText(k + " " + item.term) * 2 + scoreText(item.def);
          if (sc > bestScore) {
            bestScore = sc;
            bestAnswer = `${item.emoji} ${item.term} (${item.phonetic}): ${item.def}`;
          }
        }
      }
      if (Array.isArray(b.quizBank)) {
        for (const qItem of b.quizBank) {
          const sc = scoreText(qItem.q) * 1.5 + scoreText(qItem.fact);
          if (sc > bestScore) {
            bestScore = sc;
            bestAnswer = `🐾 ${qItem.fact}`;
          }
        }
      }
      if (Array.isArray(b.chapters)) {
        for (const ch of b.chapters) {
          const sc = scoreText(ch.title + " " + ch.subtitle + " " + (ch.fact || ""));
          if (sc > bestScore && ch.fact) {
            bestScore = sc;
            bestAnswer = `📖 From "${ch.title}": ${ch.fact}`;
          }
        }
      }
    }

    if (window.CosmicTelescopeLab && Array.isArray(window.CosmicTelescopeLab.CATALOG)) {
      for (const obj of window.CosmicTelescopeLab.CATALOG) {
        const sc = scoreText(obj.name + " " + obj.type) * 2 + scoreText(obj.fact);
        if (sc > bestScore) {
          bestScore = sc;
          bestAnswer = `${obj.icon} ${obj.name} (${obj.type}, ${obj.dist}): ${obj.fact}`;
        }
      }
    }

    return bestScore >= 3 ? bestAnswer : null;
  }

  function answerOffline(question) {
    const q = String(question || "").toLowerCase().trim();
    if (!q) return { answer: "Woof! Ask me anything about planets, rockets, ISRO, stars, or the Cosmic Explorer app!", sources: [] };

    if (!isSpaceOrAppTopic(q)) {
      return { answer: OFF_TOPIC_MSG, sources: [] };
    }

    if (q.includes("quiz answer") || q.includes("tell me the answer")) {
      return { answer: "💡 I love helping you think! Instead of giving away the answer, try checking the glowing words on the story page—you've got this!", sources: [] };
    }

    const found = searchAllContentOffline(q);
    if (found) return { answer: found, sources: [] };

    return {
      answer: "🔭 Great space question! I couldn't find that exact detail in the offline books yet. Ask a parent to connect Google Search AI in the Parent Dashboard (🔒) for live, accurate Google-grounded space answers!",
      sources: []
    };
  }

  async function askCosmo(question) {
    const parent = window.CosmicProfiles ? window.CosmicProfiles.getParent() : { aiEnabled: true, aiProxyUrl: "" };
    if (!parent.aiEnabled) {
      return { answer: "🔒 Cosmo AI Teacher is currently paused by a parent in the Parent Dashboard.", sources: [] };
    }

    const q = String(question || "").trim();
    // Strict client-side gate: block off-topic questions BEFORE any network call
    if (!isSpaceOrAppTopic(q)) {
      return { answer: OFF_TOPIC_MSG, sources: [] };
    }

    if (parent.aiProxyUrl && /^https:\/\//i.test(parent.aiProxyUrl)) {
      try {
        const res = await fetch(parent.aiProxyUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question: q.slice(0, 260),
            ageGroup: "5-10",
            topic: "space-and-cosmic-explorer-app-only"
          })
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.answer) {
            return {
              answer: data.answer,
              sources: Array.isArray(data.sources) ? data.sources : [],
              liveGoogle: true
            };
          }
        }
      } catch (_) {
        // Graceful fallback to offline 5-book science engine
      }
    }
    return answerOffline(q);
  }

  function open(container, api) {
    const parent = window.CosmicProfiles ? window.CosmicProfiles.getParent() : { aiEnabled: true, aiProxyUrl: "" };
    const isLive = !!(parent.aiProxyUrl && /^https:\/\//i.test(parent.aiProxyUrl));

    container.innerHTML = `
      <h3 id="cosmo-title">🐾 Ask Cosmo — AI Space Teacher</h3>
      <p class="modal-sub">
        ${!parent.aiEnabled
          ? "🔒 Cosmo AI is currently turned off in the Parent Dashboard."
          : isLive
          ? "🌐 Connected to Live Google-Grounded Space AI! (Strictly Space & Cosmic Explorer App questions only)."
          : "📚 Offline Space Library Mode (Strictly Space & App questions only — connect Google AI Proxy in 🔒 Parent Dashboard for live answers)."}
      </p>
      <div id="cosmo-chat-log" class="cosmo-chat-log">
        <div class="cosmo-msg bot">🐾 Namaste! I'm Cosmo, your Space Teacher. Ask me anything about planets, ISRO, black holes, rockets, stars, or how to use Cosmic Explorer!</div>
      </div>
      <div class="cosmo-input-row">
        <input id="cosmo-input" class="text-input" type="text" maxlength="180" placeholder="Ask a space or app question..." style="margin:0;text-align:left;flex:1;" ${parent.aiEnabled ? "" : "disabled"} />
        <button type="button" id="btn-cosmo-send" class="btn-primary" ${parent.aiEnabled ? "" : "disabled"}>Ask 🚀</button>
      </div>
      <div class="part-row" style="margin-top:10px;justify-content:center;">
        <button type="button" class="scene-btn cosmo-quick" data-q="Why do astronauts float in microgravity?">🎈 Why float?</button>
        <button type="button" class="scene-btn cosmo-quick" data-q="Tell me about ISRO Chandrayaan-3">🇮🇳 ISRO</button>
        <button type="button" class="scene-btn cosmo-quick" data-q="How are stars and planets born?">💿 Star Birth</button>
        <button type="button" class="scene-btn cosmo-quick" data-q="What are the Pillars of Creation?">🗼 Pillars</button>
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

      const waitDiv = document.createElement("div");
      waitDiv.className = "cosmo-msg bot";
      waitDiv.textContent = isLive ? "🔭 Searching Google & Space Library..." : "🔭 Checking Space Library...";
      log.appendChild(waitDiv);
      log.scrollTop = log.scrollHeight;

      const result = await askCosmo(q);
      waitDiv.textContent = result.answer;

      if (result.sources && result.sources.length) {
        const srcWrap = document.createElement("div");
        srcWrap.style.cssText = "margin-top:6px;font-size:0.75rem;display:flex;flex-wrap:wrap;gap:6px;";
        result.sources.slice(0, 3).forEach((s) => {
          if (!s.url) return;
          const a = document.createElement("a");
          a.href = s.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = "🔗 " + (s.title || "Source");
          a.style.cssText = "color:#4338ca;font-weight:700;text-decoration:underline;";
          srcWrap.appendChild(a);
        });
        waitDiv.appendChild(srcWrap);
      }

      log.scrollTop = log.scrollHeight;

      if (window.CosmicProfiles) {
        window.CosmicProfiles.logActivity("cosmo", `Asked Cosmo: ${q.slice(0, 60)}`);
      }
      if (api) {
        api.sfx("sparkle");
        api.speak(result.answer);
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

  return { open, askCosmo, isSpaceOrAppTopic };
})();
