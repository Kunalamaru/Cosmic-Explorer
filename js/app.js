/* =========================================================
   Cosmic Explorer: My Big Book of Space — Main Controller
   ========================================================= */
(function () {
  const STORAGE_KEY = "cosmic_explorer_progress_v2";
  const DATA = window.COSMIC_DATA;
  const AUDIO = window.CosmicAudio;
  const MASCOT = window.CosmicMascot;

  // Persistent Explorer State
  const defaultState = {
    name: "Space Explorer",
    currentChapter: 0,
    visited: [0],
    secretsFound: [],
    bestScore: 0,
    rate: 0.92,
    autoRead: false,
    useMp3: true
  };

  let state = loadState();
  let activeScene = null;
  let animFrameId = null;
  let lastTimestamp = 0;
  let toastTimer = null;

  // Quiz Session State
  let quizQuestions = [];
  let quizIndex = 0;
  let quizScore = 0;
  let quizLocked = false;

  // Cached DOM Elements
  const dom = {
    starfield: document.getElementById("starfield-canvas"),
    bookSpread: document.getElementById("book-spread"),
    bookStage: document.getElementById("book-stage"),
    chapterBadge: document.getElementById("chapter-badge"),
    pageNumLeft: document.getElementById("page-num-left"),
    pageNumRight: document.getElementById("page-num-right"),
    chapterTitle: document.getElementById("chapter-title"),
    chapterSubtitle: document.getElementById("chapter-subtitle"),
    storyBody: document.getElementById("story-body"),
    storyScroll: document.getElementById("story-scroll"),
    scaleCard: document.getElementById("scale-card"),
    scaleText: document.getElementById("scale-text"),
    factCard: document.getElementById("fact-card"),
    factText: document.getElementById("fact-text"),
    btnReadFact: document.getElementById("btn-read-fact"),
    glossaryHint: document.getElementById("glossary-hint"),
    btnReadPage: document.getElementById("btn-read-page"),
    readBtnIcon: document.getElementById("read-btn-icon"),
    readBtnLabel: document.getElementById("read-btn-label"),
    speakingWave: document.getElementById("speaking-wave"),
    secretSpot: document.getElementById("secret-spot"),
    interactBadge: document.getElementById("interact-badge"),
    sceneWrapper: document.getElementById("scene-wrapper"),
    sceneCanvas: document.getElementById("scene-canvas"),
    sceneOverlayBadge: document.getElementById("scene-overlay-badge"),
    sceneHint: document.getElementById("scene-hint"),
    sceneControls: document.getElementById("scene-controls"),
    quizWrapper: document.getElementById("quiz-wrapper"),
    quizStage: document.getElementById("quiz-stage"),
    btnPrev: document.getElementById("btn-prev"),
    btnNext: document.getElementById("btn-next"),
    starTrail: document.getElementById("star-trail"),

    // Top Bar Controls
    explorerNameBadge: document.getElementById("explorer-name-badge"),
    secretsCount: document.getElementById("secrets-count"),
    btnToc: document.getElementById("btn-toc"),
    btnProfile: document.getElementById("btn-profile"),
    btnSecrets: document.getElementById("btn-secrets"),
    btnVoiceMenu: document.getElementById("btn-voice-menu"),
    voicePopover: document.getElementById("voice-popover"),
    btnCloseVoice: document.getElementById("btn-close-voice"),
    voiceStatusBadge: document.getElementById("voice-status-badge"),
    voiceSelect: document.getElementById("voice-select"),
    speedSlider: document.getElementById("speed-slider"),
    speedValue: document.getElementById("speed-value"),
    chkMp3Mode: document.getElementById("chk-mp3-mode"),
    btnTestVoice: document.getElementById("btn-test-voice"),
    btnMusic: document.getElementById("btn-music"),
    btnSfx: document.getElementById("btn-sfx"),
    btnAutoRead: document.getElementById("btn-autoread"),

    // Modals & Toast
    glossaryModal: document.getElementById("glossary-modal"),
    glossaryEmoji: document.getElementById("glossary-emoji"),
    glossaryTerm: document.getElementById("glossary-term"),
    glossaryPhonetic: document.getElementById("glossary-phonetic"),
    glossaryDef: document.getElementById("glossary-def"),
    btnSpeakGlossary: document.getElementById("btn-speak-glossary"),
    secretsModal: document.getElementById("secrets-modal"),
    secretsGrid: document.getElementById("secrets-grid"),
    tocModal: document.getElementById("toc-modal"),
    tocGrid: document.getElementById("toc-grid"),
    profileModal: document.getElementById("profile-modal"),
    inputExplorerName: document.getElementById("input-explorer-name"),
    btnSaveProfile: document.getElementById("btn-save-profile"),
    btnResetProgress: document.getElementById("btn-reset-progress"),
    toastBanner: document.getElementById("toast-banner")
  };

  /* -------------------------------------------------------
     Persistence (localStorage)
     ------------------------------------------------------- */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        visited: Array.isArray(parsed.visited) ? parsed.visited : [0],
        secretsFound: Array.isArray(parsed.secretsFound) ? parsed.secretsFound : []
      };
    } catch (_) {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function showToast(msg) {
    dom.toastBanner.textContent = msg;
    dom.toastBanner.classList.remove("hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toastBanner.classList.add("hidden");
    }, 3400);
  }

  /* -------------------------------------------------------
     Live Starfield Background Canvas
     ------------------------------------------------------- */
  function initStarfield() {
    const canvas = dom.starfield;
    const ctx = canvas.getContext("2d");
    let stars = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      stars = Array.from({ length: 130 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.7 + Math.random() * 1.8
      }));
    }

    resize();
    window.addEventListener("resize", resize);

    function loop(ts) {
      const t = ts * 0.001;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        const a = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        ctx.fillStyle = `rgba(255, 248, 220, ${a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* -------------------------------------------------------
     Tap-a-Word Glossary Formatter
     ------------------------------------------------------- */
  const glossaryKeys = Object.keys(DATA.glossary).sort((a, b) => b.length - a.length);
  const glossaryRegex = new RegExp(
    `\\b(${glossaryKeys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(s)?\\b`,
    "gi"
  );

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatSentenceWithGlossary(text) {
    let hasGlossaryWord = false;
    const html = escapeHtml(text).replace(glossaryRegex, (match, baseWord) => {
      const key = baseWord.toLowerCase();
      if (!DATA.glossary[key]) return match;
      hasGlossaryWord = true;
      return `<button type="button" class="glossary-word" data-term="${key}">${match}</button>`;
    });
    return { html, hasGlossaryWord };
  }

  let activeGlossaryItem = null;
  function openGlossaryModal(key) {
    const item = DATA.glossary[key];
    if (!item) return;
    activeGlossaryItem = item;
    dom.glossaryEmoji.textContent = item.emoji;
    dom.glossaryTerm.textContent = item.term;
    dom.glossaryPhonetic.textContent = `Say it: ${item.phonetic}`;
    dom.glossaryDef.textContent = item.def;
    dom.glossaryModal.classList.remove("hidden");
    AUDIO.playSfx("sparkle");
    AUDIO.speakText(`${item.term}. ${item.def}`);
  }

  /* -------------------------------------------------------
     Reading UI & Indian English Speech Synchronization
     ------------------------------------------------------- */
  function setReadingUI(isReading, activeSentenceIndex = -1) {
    dom.btnReadPage.classList.toggle("is-speaking", isReading);
    dom.readBtnIcon.textContent = isReading ? "⏹️" : "🔊";
    dom.readBtnLabel.textContent = isReading ? "Stop Reading" : "Read to Me";
    dom.speakingWave.classList.toggle("hidden", !isReading);
    MASCOT.setTalking(isReading);

    const nodes = dom.storyBody.querySelectorAll(".story-sentence");
    nodes.forEach((node, idx) => {
      node.classList.toggle("speaking", isReading && idx === activeSentenceIndex);
      if (isReading && idx === activeSentenceIndex) {
        node.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }

  function startReadingCurrentChapter() {
    const ch = DATA.chapters[state.currentChapter];
    if (!ch) return;
    setReadingUI(true, 0);
    AUDIO.readChapter(ch.id, ch.sentences, {
      onSentenceStart: (idx) => setReadingUI(true, idx),
      onComplete: () => setReadingUI(false, -1)
    });
  }

  function stopReading() {
    AUDIO.stopSpeech();
    setReadingUI(false, -1);
  }

  /* -------------------------------------------------------
     Interactive Scene Helpers & 60fps Loop
     ------------------------------------------------------- */
  const sceneHelpers = {
    setBadge(text) {
      if (!text) {
        dom.sceneOverlayBadge.classList.add("hidden");
      } else {
        dom.sceneOverlayBadge.textContent = text;
        dom.sceneOverlayBadge.classList.remove("hidden");
      }
    },
    setControls(buttons) {
      dom.sceneControls.innerHTML = "";
      (buttons || []).forEach((btn) => {
        const el = document.createElement("button");
        el.type = "button";
        el.className = "scene-btn" + (btn.active ? " active" : "");
        el.textContent = btn.label;
        el.addEventListener("click", btn.onClick);
        dom.sceneControls.appendChild(el);
      });
    },
    sfx(type) {
      AUDIO.playSfx(type);
    },
    speak(text) {
      AUDIO.speakText(text, {
        onStart: () => MASCOT.setTalking(true),
        onEnd: () => MASCOT.setTalking(false)
      });
    },
    mascotSay(text, mood) {
      if (mood) MASCOT.setMood(mood);
      MASCOT.say(text, 5200);
    },
    mascotCheer(text) {
      MASCOT.cheer(text);
    },
    goNextChapter() {
      goToChapter(state.currentChapter + 1, "next");
    }
  };

  function startSceneLoop() {
    const canvas = dom.sceneCanvas;
    const ctx = canvas.getContext("2d");

    function frame(ts) {
      const dt = Math.min(0.05, (ts - lastTimestamp) / 1000 || 0.016);
      lastTimestamp = ts;

      if (activeScene && !dom.sceneWrapper.classList.contains("hidden")) {
        if (typeof activeScene.update === "function") activeScene.update(dt);
        if (typeof activeScene.draw === "function") {
          activeScene.draw(ctx, canvas.width, canvas.height, ts * 0.001);
        }
      }
      animFrameId = requestAnimationFrame(frame);
    }

    animFrameId = requestAnimationFrame(frame);
  }

  /* -------------------------------------------------------
     Chapter Rendering & 3D Page Turns
     ------------------------------------------------------- */
  function renderStarTrail() {
    dom.starTrail.innerHTML = "";
    DATA.chapters.forEach((ch, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      const isVisited = state.visited.includes(idx);
      dot.className = "star-dot" + (isVisited ? " visited" : "") + (idx === state.currentChapter ? " active" : "");
      dot.title = `${ch.badge}: ${ch.title}`;
      dot.textContent = idx === state.currentChapter ? ch.icon : isVisited ? "★" : "•";
      dot.addEventListener("click", () => {
        goToChapter(idx, idx >= state.currentChapter ? "next" : "prev");
      });
      dom.starTrail.appendChild(dot);
    });
  }

  function renderSecretSpot(chapterId) {
    const secret = DATA.secrets.find((s) => s.chapter === chapterId);
    if (!secret) {
      dom.secretSpot.classList.add("hidden");
      return;
    }

    const alreadyFound = state.secretsFound.includes(chapterId);
    dom.secretSpot.classList.remove("hidden");
    dom.secretSpot.classList.toggle("found", alreadyFound);
    dom.secretSpot.textContent = secret.icon;
    dom.secretSpot.style.top = secret.pos.top || "auto";
    dom.secretSpot.style.bottom = secret.pos.bottom || "auto";
    dom.secretSpot.style.right = secret.pos.right || "16px";
    dom.secretSpot.title = alreadyFound ? `Found: ${secret.name}!` : "Ooh! Tap this hidden Space Secret!";

    dom.secretSpot.onclick = () => {
      if (!state.secretsFound.includes(chapterId)) {
        state.secretsFound.push(chapterId);
        saveState();
        updateHeaderBadges();
        dom.secretSpot.classList.add("found");
        AUDIO.playSfx("secret");
        MASCOT.cheer(`Woof!! You found a Cosmic Secret: ${secret.name}! (${state.secretsFound.length}/11)`);
        showToast(`🔭 Secret Found: ${secret.icon} ${secret.name} (${state.secretsFound.length}/11)`);
      } else {
        AUDIO.playSfx("sparkle");
        showToast(`✨ Already in your Sticker Album: ${secret.icon} ${secret.name}`);
      }
    };
  }

  function renderChapter(index, direction) {
    const ch = DATA.chapters[index];
    if (!ch) return;

    stopReading();

    // Clean up previous scene timers if any
    if (activeScene && typeof activeScene.cleanup === "function") {
      activeScene.cleanup();
    }

    // 3D Page Flip animation
    if (direction) {
      dom.bookSpread.classList.remove("flip-next", "flip-prev");
      void dom.bookSpread.offsetWidth;
      dom.bookSpread.classList.add(direction === "next" ? "flip-next" : "flip-prev");
      AUDIO.playSfx("swoosh");
    }

    // Track visited chapters
    state.currentChapter = index;
    if (!state.visited.includes(index)) {
      state.visited.push(index);
    }
    saveState();

    // Left Page Metadata & Story
    dom.chapterBadge.textContent = `${ch.icon} ${ch.badge}`;
    dom.pageNumLeft.textContent = String(index * 2 + 1);
    dom.pageNumRight.textContent = String(index * 2 + 2);
    dom.chapterTitle.textContent = ch.title;
    dom.chapterSubtitle.textContent = ch.subtitle;
    dom.interactBadge.textContent = ch.interactBadge;
    dom.sceneHint.textContent = ch.hint;
    dom.storyScroll.scrollTop = 0;

    // Render clickable sentences + glowing glossary words
    dom.storyBody.innerHTML = "";
    let anyGlossary = false;
    ch.sentences.forEach((sentence, sIdx) => {
      const p = document.createElement("p");
      p.className = "story-sentence";
      const formatted = formatSentenceWithGlossary(sentence);
      if (formatted.hasGlossaryWord) anyGlossary = true;
      p.innerHTML = formatted.html;

      p.addEventListener("click", (e) => {
        const glossBtn = e.target.closest(".glossary-word");
        if (glossBtn) {
          e.stopPropagation();
          openGlossaryModal(glossBtn.dataset.term);
          return;
        }
        setReadingUI(true, sIdx);
        AUDIO.speakText(sentence, {
          onEnd: () => setReadingUI(false, -1)
        });
      });
      dom.storyBody.appendChild(p);
    });

    dom.glossaryHint.classList.toggle("hidden", !anyGlossary);

    // Fun Scale Comparison Card
    if (ch.scale) {
      dom.scaleCard.classList.remove("hidden");
      dom.scaleText.textContent = ch.scale;
    } else {
      dom.scaleCard.classList.add("hidden");
    }

    // Did You Know Card
    if (ch.fact) {
      dom.factCard.classList.remove("hidden");
      dom.factText.textContent = ch.fact;
    } else {
      dom.factCard.classList.add("hidden");
    }

    // Hidden Space Secret Collectible
    renderSecretSpot(ch.id);

    // Right Page: Interactive Canvas (Chapters 0-10) OR Final Astronaut Quiz (Chapter 11)
    if (ch.id === 11) {
      activeScene = null;
      dom.sceneWrapper.classList.add("hidden");
      dom.quizWrapper.classList.remove("hidden");
      startFreshQuiz();
    } else {
      dom.quizWrapper.classList.add("hidden");
      dom.sceneWrapper.classList.remove("hidden");
      activeScene = window.CosmicScenes[ch.id] || null;
      if (activeScene && typeof activeScene.init === "function") {
        activeScene.init(sceneHelpers);
      }
    }

    // Update Navigation & Mascot
    dom.btnPrev.disabled = index === 0;
    dom.btnNext.disabled = index === DATA.chapters.length - 1;
    renderStarTrail();
    MASCOT.setChapterGuide(ch.mascotMood, ch.mascotTip);

    if (state.autoRead) {
      setTimeout(() => startReadingCurrentChapter(), 380);
    }
  }

  function goToChapter(targetIdx, direction) {
    const clamped = Math.max(0, Math.min(DATA.chapters.length - 1, targetIdx));
    if (clamped === state.currentChapter && direction) return;
    renderChapter(clamped, direction);
  }

  /* -------------------------------------------------------
     20-Question Randomized Quiz & Downloadable PNG Badge
     ------------------------------------------------------- */
  function pickRandomQuiz(count = 6) {
    const pool = DATA.quizBank.slice();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, count);
  }

  function startFreshQuiz() {
    quizQuestions = pickRandomQuiz(6);
    quizIndex = 0;
    quizScore = 0;
    quizLocked = false;
    renderQuizStep();
  }

  function renderQuizStep() {
    if (quizIndex >= quizQuestions.length) {
      renderBadgeCelebration();
      return;
    }
    const item = quizQuestions[quizIndex];
    quizLocked = false;

    dom.quizStage.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-progress">
          <span>Question ${quizIndex + 1} of ${quizQuestions.length}</span>
          <span>⭐ Score: ${quizScore}</span>
        </div>
        <div class="quiz-q">${escapeHtml(item.q)}</div>
        <div class="quiz-options" id="quiz-options"></div>
        <div class="quiz-feedback" id="quiz-feedback">Pick the best cosmic answer!</div>
      </div>
    `;

    const optsBox = document.getElementById("quiz-options");
    const feedback = document.getElementById("quiz-feedback");

    item.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      btn.textContent = optText;
      btn.addEventListener("click", () => {
        if (quizLocked) return;
        quizLocked = true;
        const allBtns = optsBox.querySelectorAll(".quiz-opt");
        allBtns.forEach((b) => (b.disabled = true));

        if (idx === item.answer) {
          quizScore++;
          btn.classList.add("correct");
          feedback.textContent = `🌟 ${item.fact}`;
          AUDIO.playSfx("correct");
          MASCOT.cheer("Woohoo! Super smart Space Explorer!");
          AUDIO.speakText(item.fact);
        } else {
          btn.classList.add("wrong");
          allBtns[item.answer].classList.add("correct");
          feedback.textContent = `Almost! ${item.fact}`;
          AUDIO.playSfx("wrong");
          MASCOT.say("Nice try! Now you know a cool space secret!", 3200);
          AUDIO.speakText(`Good try! ${item.fact}`);
        }

        setTimeout(() => {
          quizIndex++;
          renderQuizStep();
        }, 2500);
      });
      optsBox.appendChild(btn);
    });
  }

  function drawExplorerBadge(canvas, explorerName, score, total, secretsFound) {
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;

    // Deep Cosmic Backdrop
    const bg = ctx.createRadialGradient(cx, cy, 30, cx, cy, 240);
    bg.addColorStop(0, "#243b8a");
    bg.addColorStop(1, "#090f2b");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Twinkling Badge Stars
    ctx.fillStyle = "rgba(255, 244, 185, 0.85)";
    for (let i = 0; i < 42; i++) {
      const sx = ((i * 97) % (w - 24)) + 12;
      const sy = ((i * 53) % (h - 24)) + 12;
      ctx.beginPath();
      ctx.arc(sx, sy, (i % 3) + 1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Golden Medal Outer Ring
    const goldG = ctx.createLinearGradient(40, 40, w - 40, h - 40);
    goldG.addColorStop(0, "#fff2a6");
    goldG.addColorStop(0.5, "#ffb800");
    goldG.addColorStop(1, "#d97706");
    ctx.strokeStyle = goldG;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(cx, cy, 175, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 158, 0, Math.PI * 2);
    ctx.stroke();

    // Indian Tricolour Accent Ribbon at Top
    ctx.fillStyle = "#ff9933";
    ctx.fillRect(cx - 48, 56, 96, 6);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(cx - 48, 62, 96, 6);
    ctx.fillStyle = "#138808";
    ctx.fillRect(cx - 48, 68, 96, 6);

    // Rocket Emblem
    ctx.font = "68px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🚀", cx, 152);

    // Certificate Titles
    ctx.fillStyle = "#ffe066";
    ctx.font = "700 20px Fredoka, sans-serif";
    ctx.fillText("CERTIFIED JUNIOR", cx, 198);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 26px Fredoka, sans-serif";
    ctx.fillText("SPACE EXPLORER", cx, 230);

    // Explorer Name Banner
    ctx.fillStyle = "#ffb800";
    ctx.beginPath();
    ctx.roundRect(56, 250, w - 112, 48, 24);
    ctx.fill();
    ctx.fillStyle = "#1a1100";
    ctx.font = "700 24px Fredoka, sans-serif";
    ctx.fillText(explorerName.slice(0, 18), cx, 282);

    // Score & Secrets Earned
    ctx.fillStyle = "#cbd5ff";
    ctx.font = "700 16px Nunito, sans-serif";
    ctx.fillText(`Quiz Score: ${score}/${total}  •  Secrets: ${secretsFound}/11`, cx, 330);

    // Stars Row
    ctx.font = "24px sans-serif";
    ctx.fillText("⭐ ⭐ ⭐ ⭐ ⭐", cx, 368);
  }

  function renderBadgeCelebration() {
    if (quizScore > state.bestScore) {
      state.bestScore = quizScore;
      saveState();
    }
    AUDIO.playSfx("fanfare");
    MASCOT.cheer(`Hurray, ${state.name}! You scored ${quizScore} out of ${quizQuestions.length}!`);
    AUDIO.speakText(
      `Congratulations, ${state.name}! You scored ${quizScore} out of ${quizQuestions.length} and earned your Certified Junior Space Explorer Badge!`
    );

    dom.quizStage.innerHTML = `
      <div class="quiz-card badge-preview-box">
        <h3>🎉 Mission Accomplished!</h3>
        <p style="font-size:0.9rem;color:#4b587c;">
          You scored <strong>${quizScore}/${quizQuestions.length}</strong> (Best: ${state.bestScore}/6)!
        </p>
        <canvas id="badge-canvas" width="420" height="420"></canvas>
        <div class="scene-controls">
          <button id="btn-download-badge" class="scene-btn active">⬇️ Download Badge PNG</button>
          <button id="btn-replay-quiz" class="scene-btn">🎲 Play New Questions</button>
        </div>
      </div>
    `;

    const badgeCanvas = document.getElementById("badge-canvas");
    drawExplorerBadge(badgeCanvas, state.name, quizScore, quizQuestions.length, state.secretsFound.length);

    document.getElementById("btn-download-badge").addEventListener("click", () => {
      const link = document.createElement("a");
      const safeName = state.name.toLowerCase().replace(/[^a-z0-9]+/g, "_") || "space_explorer";
      link.download = `${safeName}_space_badge.png`;
      link.href = badgeCanvas.toDataURL("image/png");
      link.click();
      AUDIO.playSfx("sparkle");
      showToast("🏅 Your Space Explorer Badge has been downloaded!");
    });

    document.getElementById("btn-replay-quiz").addEventListener("click", () => {
      AUDIO.playSfx("click");
      startFreshQuiz();
    });
  }

  /* -------------------------------------------------------
     Top Bar Badges, Voice Popover & Modals
     ------------------------------------------------------- */
  function updateHeaderBadges() {
    dom.explorerNameBadge.textContent = state.name;
    dom.secretsCount.textContent = `${state.secretsFound.length}/${DATA.secrets.length}`;
    dom.btnAutoRead.classList.toggle("active", state.autoRead);
    dom.btnAutoRead.setAttribute("aria-pressed", String(state.autoRead));
  }

  function populateVoiceMenu(info) {
    dom.voiceSelect.innerHTML = "";

    if (!info.supported) {
      dom.voiceStatusBadge.textContent = "Speech narration is not supported in this browser.";
      dom.voiceStatusBadge.classList.add("warn");
      return;
    }

    if (info.hasIndian) {
      dom.voiceStatusBadge.textContent = `✅ Indian English Ready: ${info.selectedVoice ? info.selectedVoice.name : "en-IN"}`;
      dom.voiceStatusBadge.classList.remove("warn");
    } else {
      dom.voiceStatusBadge.textContent = "⚠️ No Indian voice pack detected — using closest English voice with en-IN tuning.";
      dom.voiceStatusBadge.classList.add("warn");
    }

    if (info.indianVoices.length) {
      const grpIn = document.createElement("optgroup");
      grpIn.label = "🇮🇳 Indian English (en-IN) Voices";
      info.indianVoices.forEach((v) => {
        const opt = document.createElement("option");
        opt.value = v.voiceURI;
        opt.textContent = `${v.name} (${v.lang})`;
        if (info.selectedVoice && v.voiceURI === info.selectedVoice.voiceURI) opt.selected = true;
        grpIn.appendChild(opt);
      });
      dom.voiceSelect.appendChild(grpIn);
    }

    if (info.otherVoices.length) {
      const grpOther = document.createElement("optgroup");
      grpOther.label = "🌍 Other English Voices";
      info.otherVoices.forEach((v) => {
        const opt = document.createElement("option");
        opt.value = v.voiceURI;
        opt.textContent = `${v.name} (${v.lang})`;
        if (info.selectedVoice && v.voiceURI === info.selectedVoice.voiceURI) opt.selected = true;
        grpOther.appendChild(opt);
      });
      dom.voiceSelect.appendChild(grpOther);
    }
  }

  function openSecretsModal() {
    dom.secretsGrid.innerHTML = "";
    DATA.secrets.forEach((sec) => {
      const unlocked = state.secretsFound.includes(sec.chapter);
      const ch = DATA.chapters[sec.chapter];
      const tile = document.createElement("div");
      tile.className = "secret-tile" + (unlocked ? " unlocked" : "");
      tile.innerHTML = `
        <div class="secret-tile-icon">${unlocked ? sec.icon : "❔"}</div>
        <div class="secret-tile-name">${unlocked ? sec.name : "Hidden Secret"}</div>
        <div class="secret-tile-ch">${ch ? ch.badge : ""}</div>
      `;
      dom.secretsGrid.appendChild(tile);
    });
    dom.secretsModal.classList.remove("hidden");
  }

  function openTocModal() {
    dom.tocGrid.innerHTML = "";
    DATA.chapters.forEach((ch, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "toc-item" + (idx === state.currentChapter ? " current" : "");
      const star = state.visited.includes(idx) ? "★" : "";
      btn.innerHTML = `<span>${ch.icon}</span><span>${ch.badge}: ${ch.title} ${star}</span>`;
      btn.addEventListener("click", () => {
        dom.tocModal.classList.add("hidden");
        goToChapter(idx, idx >= state.currentChapter ? "next" : "prev");
      });
      dom.tocGrid.appendChild(btn);
    });
    dom.tocModal.classList.remove("hidden");
  }

  /* -------------------------------------------------------
     Event Wiring (Clicks, Keyboard, Canvas Pointer, Touch Swipe)
     ------------------------------------------------------- */
  function bindEvents() {
    // Page Navigation
    dom.btnPrev.addEventListener("click", () => goToChapter(state.currentChapter - 1, "prev"));
    dom.btnNext.addEventListener("click", () => goToChapter(state.currentChapter + 1, "next"));

    // Keyboard Left/Right Arrows
    window.addEventListener("keydown", (e) => {
      if (document.activeElement && document.activeElement.tagName === "INPUT") return;
      if (e.key === "ArrowRight") goToChapter(state.currentChapter + 1, "next");
      if (e.key === "ArrowLeft") goToChapter(state.currentChapter - 1, "prev");
      if (e.key === "Escape") {
        dom.voicePopover.classList.add("hidden");
        [dom.glossaryModal, dom.secretsModal, dom.tocModal, dom.profileModal].forEach((m) =>
          m.classList.add("hidden")
        );
      }
    });

    // Touch Swipe Left/Right on Book Stage (ignores touches inside interactive canvas)
    let touchStartX = 0;
    let touchStartY = 0;
    let touchInCanvas = false;
    dom.bookStage.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches.length) return;
        touchInCanvas = e.target === dom.sceneCanvas;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    dom.bookStage.addEventListener(
      "touchend",
      (e) => {
        if (touchInCanvas || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) goToChapter(state.currentChapter + 1, "next");
          else goToChapter(state.currentChapter - 1, "prev");
        }
      },
      { passive: true }
    );

    // Canvas Tap / Click Mapping (accurate across any screen size)
    dom.sceneCanvas.addEventListener("pointerdown", (e) => {
      if (!activeScene || typeof activeScene.onPointerDown !== "function") return;
      const rect = dom.sceneCanvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * dom.sceneCanvas.width;
      const y = ((e.clientY - rect.top) / rect.height) * dom.sceneCanvas.height;
      activeScene.onPointerDown(x, y, sceneHelpers);
    });

    // Read-to-Me & Fun Fact Speaker
    dom.btnReadPage.addEventListener("click", () => {
      if (AUDIO.isSpeaking()) {
        stopReading();
      } else {
        startReadingCurrentChapter();
      }
    });

    dom.btnReadFact.addEventListener("click", () => {
      const ch = DATA.chapters[state.currentChapter];
      if (ch && ch.fact) {
        AUDIO.playSfx("sparkle");
        AUDIO.speakText(`Did you know? ${ch.fact}`, {
          onStart: () => MASCOT.setTalking(true),
          onEnd: () => MASCOT.setTalking(false)
        });
      }
    });

    // Voice Popover
    dom.btnVoiceMenu.addEventListener("click", (e) => {
      e.stopPropagation();
      dom.voicePopover.classList.toggle("hidden");
    });
    dom.btnCloseVoice.addEventListener("click", () => dom.voicePopover.classList.add("hidden"));
    document.addEventListener("click", (e) => {
      if (!dom.voicePopover.contains(e.target) && e.target !== dom.btnVoiceMenu) {
        dom.voicePopover.classList.add("hidden");
      }
    });

    dom.voiceSelect.addEventListener("change", () => {
      AUDIO.setVoiceByURI(dom.voiceSelect.value);
      populateVoiceMenu(AUDIO.getVoicesInfo());
      AUDIO.playSfx("click");
    });

    dom.speedSlider.value = String(state.rate);
    dom.speedValue.textContent = `${Number(state.rate).toFixed(2)}x`;
    dom.speedSlider.addEventListener("input", () => {
      state.rate = Number(dom.speedSlider.value);
      AUDIO.setRate(state.rate);
      dom.speedValue.textContent = `${state.rate.toFixed(2)}x`;
      saveState();
    });

    dom.chkMp3Mode.checked = state.useMp3;
    dom.chkMp3Mode.addEventListener("change", () => {
      state.useMp3 = dom.chkMp3Mode.checked;
      AUDIO.setUseMp3(state.useMp3);
      saveState();
    });

    dom.btnTestVoice.addEventListener("click", () => {
      AUDIO.speakText(
        `Namaste ${state.name}! I am your Cosmic Explorer narrator. Let us blast off into space together!`,
        {
          onStart: () => MASCOT.setTalking(true),
          onEnd: () => MASCOT.setTalking(false)
        }
      );
    });

    // Music, SFX & Auto-Read Toggles
    dom.btnMusic.addEventListener("click", () => {
      const playing = AUDIO.toggleMusic();
      dom.btnMusic.classList.toggle("active", playing);
      dom.btnMusic.setAttribute("aria-pressed", String(playing));
    });

    dom.btnSfx.addEventListener("click", () => {
      const next = !AUDIO.isSfxEnabled();
      AUDIO.setSfxEnabled(next);
      dom.btnSfx.classList.toggle("active", next);
      dom.btnSfx.setAttribute("aria-pressed", String(next));
      if (next) AUDIO.playSfx("sparkle");
    });

    dom.btnAutoRead.addEventListener("click", () => {
      state.autoRead = !state.autoRead;
      saveState();
      updateHeaderBadges();
      AUDIO.playSfx("click");
      showToast(state.autoRead ? "📖 Auto-Read ON: Pages will read aloud automatically!" : "📖 Auto-Read OFF");
    });

    // Modals (Glossary, Secrets, TOC, Profile)
    dom.btnSpeakGlossary.addEventListener("click", () => {
      if (activeGlossaryItem) {
        AUDIO.speakText(`${activeGlossaryItem.term}. ${activeGlossaryItem.def}`);
      }
    });

    dom.btnSecrets.addEventListener("click", () => {
      AUDIO.playSfx("click");
      openSecretsModal();
    });

    dom.btnToc.addEventListener("click", () => {
      AUDIO.playSfx("click");
      openTocModal();
    });

    dom.btnProfile.addEventListener("click", () => {
      AUDIO.playSfx("click");
      dom.inputExplorerName.value = state.name;
      dom.profileModal.classList.remove("hidden");
      dom.inputExplorerName.focus();
    });

    dom.btnSaveProfile.addEventListener("click", () => {
      const val = dom.inputExplorerName.value.trim();
      state.name = val || "Space Explorer";
      saveState();
      updateHeaderBadges();
      dom.profileModal.classList.add("hidden");
      AUDIO.playSfx("sparkle");
      MASCOT.cheer(`Welcome aboard, Captain ${state.name}!`);
    });

    dom.btnResetProgress.addEventListener("click", () => {
      if (confirm("Reset all collected stars, secrets, and best quiz score?")) {
        state = { ...defaultState, name: state.name };
        saveState();
        updateHeaderBadges();
        dom.profileModal.classList.add("hidden");
        renderChapter(0);
        showToast("🔄 Progress reset! Ready for a brand-new journey!");
      }
    });

    // Generic Modal Close Buttons + Backdrop Clicks
    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.close);
        if (target) target.classList.add("hidden");
      });
    });

    [dom.glossaryModal, dom.secretsModal, dom.tocModal, dom.profileModal].forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.classList.add("hidden");
      });
    });
  }

  /* -------------------------------------------------------
     Boot Sequence
     ------------------------------------------------------- */
  function init() {
    initStarfield();

    AUDIO.setRate(state.rate);
    AUDIO.setUseMp3(state.useMp3);
    AUDIO.onVoicesReady(populateVoiceMenu);
    AUDIO.init();

    MASCOT.init((tip) => {
      AUDIO.playSfx("pop");
      AUDIO.speakText(tip, {
        onStart: () => MASCOT.setTalking(true),
        onEnd: () => MASCOT.setTalking(false)
      });
    });

    updateHeaderBadges();
    bindEvents();
    startSceneLoop();

    // Open on last saved chapter
    renderChapter(state.currentChapter || 0);
  }

  document.addEventListener("DOMContentLoaded", init);
})();