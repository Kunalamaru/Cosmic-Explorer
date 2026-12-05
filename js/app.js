/* =========================================================
   Cosmic Explorer: Multi-Book Library & Master Controller
   (Books 1–4 + Trophy Passport + Individual Child Profiles)
   ========================================================= */
(function () {
  // Polyfill ctx.roundRect for older iPads / Android WebViews
  if (window.CanvasRenderingContext2D && !CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, radii) {
      const raw = Array.isArray(radii) ? radii[0] : radii || 0;
      const r = Math.max(0, Math.min(Number(raw) || 0, Math.abs(w) / 2, Math.abs(h) / 2));
      this.moveTo(x + r, y);
      this.arcTo(x + w, y, x + w, y + h, r);
      this.arcTo(x + w, y + h, x, y + h, r);
      this.arcTo(x, y + h, x, y, r);
      this.arcTo(x, y, x + w, y, r);
      this.closePath();
      return this;
    };
  }

  const V2_STORAGE_KEY = "cosmic_explorer_progress_v2";
  const V3_STORAGE_KEY = "cosmic_explorer_progress_v3";
  const STORAGE_KEY = "cosmic_explorer_progress_v4";
  const AUDIO = window.CosmicAudio;
  const MASCOT = window.CosmicMascot;

  const AVATARS = ["🧑‍🚀", "👩‍🚀", "👨‍🚀", "🛸", "🌟", "🪐", "🐶", "🦁"];

  const RANKS = [
    { min: 0, icon: "🌱", title: "Space Cadet" },
    { min: 11, icon: "🚀", title: "Star Pilot" },
    { min: 25, icon: "🌙", title: "Lunar Commander" },
    { min: 40, icon: "🛸", title: "Mission Director" },
    { min: 55, icon: "🌌", title: "Galactic Legend" },
    { min: 75, icon: "🏙️", title: "Cosmic Architect" }
  ];

  /* -------------------------------------------------------
     Unified Book Registry (Book 1 + Book 2 + Book 3 + Book 4+)
     ------------------------------------------------------- */
  function buildBookRegistry() {
    const registry = {};

    if (window.COSMIC_DATA) {
      registry.book1 = {
        id: "book1",
        title: "My Big Book of Space",
        shortTitle: "Book 1: Big Book of Space",
        subtitle: "Sun, Planets, Earth, Moon, Rockets, ISRO & Black Holes",
        coverIcon: "🚀",
        themeColor: "#4f46e5",
        hardcoverClass: "",
        badgeLine1: "CERTIFIED JUNIOR",
        badgeLine2: "SPACE EXPLORER",
        badgeIcon: "🚀",
        quizChapterId: 11,
        glossary: window.COSMIC_DATA.glossary || {},
        secrets: window.COSMIC_DATA.secrets || [],
        chapters: window.COSMIC_DATA.chapters || [],
        quizBank: window.COSMIC_DATA.quizBank || [],
        scenes: window.CosmicScenes || {}
      };
    }

    const extraBooks = window.COSMIC_BOOKS || {};
    const extraScenes = window.COSMIC_BOOK_SCENES || {};

    Object.keys(extraBooks).forEach((id) => {
      const b = extraBooks[id];
      if (!b) return;
      const parts = (b.badgeTitle || "CERTIFIED SPACE EXPLORER").split(" ");
      registry[id] = {
        ...b,
        id,
        hardcoverClass:
          b.hardcoverClass ||
          (id === "book2"
            ? "theme-teal"
            : id === "book3"
            ? "theme-purple"
            : id === "book4"
            ? "theme-emerald"
            : ""),
        badgeLine1: b.badgeLine1 || parts[0] || "CERTIFIED",
        badgeLine2: b.badgeLine2 || parts.slice(1).join(" ") || "EXPLORER",
        badgeIcon: b.badgeIcon || b.coverIcon || "🏆",
        scenes: extraScenes[id] || {}
      };
    });

    return registry;
  }

  const BOOKS = buildBookRegistry();
  const BOOK_IDS = Object.keys(BOOKS).sort();

  /* -------------------------------------------------------
     Multi-Child Profile State + Automatic v2/v3 -> v4 Migration
     ------------------------------------------------------- */
  function defaultBookProgress() {
    return {
      currentChapter: 0,
      visited: [0],
      secretsFound: [],
      bestScore: 0
    };
  }

  function createEmptyBooksMap() {
    const map = {};
    BOOK_IDS.forEach((id) => {
      map[id] = defaultBookProgress();
    });
    return map;
  }

  function normalizeBooksMap(rawBooks) {
    const out = createEmptyBooksMap();
    BOOK_IDS.forEach((id) => {
      const bp = rawBooks && rawBooks[id];
      out[id] = {
        ...defaultBookProgress(),
        ...(bp || {}),
        currentChapter: Number(bp && bp.currentChapter) || 0,
        visited: Array.isArray(bp && bp.visited) && bp.visited.length ? bp.visited : [0],
        secretsFound: Array.isArray(bp && bp.secretsFound) ? bp.secretsFound : [],
        bestScore: Number(bp && bp.bestScore) || 0
      };
    });
    return out;
  }

  function makeChildProfile(name = "Space Explorer", age = 7, avatar = "🧑‍🚀") {
    return {
      id: "child_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6),
      name: String(name || "Space Explorer").trim().slice(0, 24) || "Space Explorer",
      age: Math.max(3, Math.min(18, Number(age) || 7)),
      avatar: avatar || "🧑‍🚀",
      activeBook: BOOK_IDS[0] || "book1",
      labStars: 0,
      books: createEmptyBooksMap()
    };
  }

  function createFreshState() {
    const first = makeChildProfile("Space Explorer", 7, "🧑‍🚀");
    return {
      version: 4,
      activeChildId: first.id,
      rate: 0.92,
      autoRead: false,
      useMp3: false,
      profiles: [first]
    };
  }

  function loadState() {
    const fresh = createFreshState();
    try {
      // 1. Load v4 Multi-Child State
      const rawV4 = localStorage.getItem(STORAGE_KEY);
      if (rawV4) {
        const parsed = JSON.parse(rawV4);
        const list = Array.isArray(parsed.profiles) && parsed.profiles.length
          ? parsed.profiles.map((p) => ({
              id: p.id || "child_" + Math.random().toString(36).slice(2, 7),
              name: String(p.name || "Space Explorer").slice(0, 24),
              age: Math.max(3, Math.min(18, Number(p.age) || 7)),
              avatar: p.avatar || "🧑‍🚀",
              activeBook: BOOKS[p.activeBook] ? p.activeBook : BOOK_IDS[0] || "book1",
              labStars: Number(p.labStars) || 0,
              books: normalizeBooksMap(p.books)
            }))
          : fresh.profiles;

        const activeExists = list.some((p) => p.id === parsed.activeChildId);
        return {
          version: 4,
          activeChildId: activeExists ? parsed.activeChildId : list[0].id,
          rate: typeof parsed.rate === "number" ? parsed.rate : 0.92,
          autoRead: !!parsed.autoRead,
          useMp3: !!parsed.useMp3,
          profiles: list
        };
      }

      // 2. Migrate v3 Single-Explorer State into Child Profile #1
      const rawV3 = localStorage.getItem(V3_STORAGE_KEY);
      if (rawV3) {
        const old = JSON.parse(rawV3);
        const migrated = makeChildProfile(old.name || "Space Explorer", 7, "🧑‍🚀");
        migrated.activeBook = BOOKS[old.activeBook] ? old.activeBook : BOOK_IDS[0] || "book1";
        migrated.labStars = Number(old.labStars) || 0;
        migrated.books = normalizeBooksMap(old.books);
        return {
          version: 4,
          activeChildId: migrated.id,
          rate: typeof old.rate === "number" ? old.rate : 0.92,
          autoRead: !!old.autoRead,
          useMp3: !!old.useMp3,
          profiles: [migrated]
        };
      }

      // 3. Migrate legacy v2 Book 1 State
      const rawV2 = localStorage.getItem(V2_STORAGE_KEY);
      if (rawV2) {
        const old = JSON.parse(rawV2);
        const migrated = makeChildProfile(old.name || "Space Explorer", 7, "🧑‍🚀");
        if (migrated.books.book1) {
          migrated.books.book1 = {
            currentChapter: Number(old.currentChapter) || 0,
            visited: Array.isArray(old.visited) ? old.visited : [0],
            secretsFound: Array.isArray(old.secretsFound) ? old.secretsFound : [],
            bestScore: Number(old.bestScore) || 0
          };
        }
        return {
          version: 4,
          activeChildId: migrated.id,
          rate: typeof old.rate === "number" ? old.rate : 0.92,
          autoRead: !!old.autoRead,
          useMp3: false,
          profiles: [migrated]
        };
      }
    } catch (_) {}
    return fresh;
  }

  let state = loadState();
  let activeScene = null;
  let lastTimestamp = 0;
  let toastTimer = null;
  let currentGlossaryRegex = null;
  let libraryViewMode = "shelf"; // shelf | passport
  let selectedNewAvatar = "👩‍🚀";

  // Quiz Session State
  let quizQuestions = [];
  let quizIndex = 0;
  let quizScore = 0;
  let quizLocked = false;
  let quizTimer = null;

  function clearQuizTimer() {
    if (quizTimer) {
      clearTimeout(quizTimer);
      quizTimer = null;
    }
  }

  // Cached DOM Elements
  const dom = {
    starfield: document.getElementById("starfield-canvas"),
    bookHardcover: document.getElementById("book-hardcover"),
    bookSpread: document.getElementById("book-spread"),
    bookStage: document.getElementById("book-stage"),
    brandIcon: document.getElementById("brand-icon"),
    brandSub: document.getElementById("brand-sub"),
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

    btnLibrary: document.getElementById("btn-library"),
    btnToc: document.getElementById("btn-toc"),
    btnLab: document.getElementById("btn-lab"),
    btnProfile: document.getElementById("btn-profile"),
    explorerNameBadge: document.getElementById("explorer-name-badge"),
    totalStarsPill: document.getElementById("total-stars-pill"),
    btnSecrets: document.getElementById("btn-secrets"),
    secretsCount: document.getElementById("secrets-count"),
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

    libraryModal: document.getElementById("library-modal"),
    rankBanner: document.getElementById("rank-banner"),
    libraryGrid: document.getElementById("library-grid"),
    labModal: document.getElementById("lab-modal"),
    labContainer: document.getElementById("lab-container"),
    glossaryModal: document.getElementById("glossary-modal"),
    glossaryEmoji: document.getElementById("glossary-emoji"),
    glossaryTerm: document.getElementById("glossary-term"),
    glossaryPhonetic: document.getElementById("glossary-phonetic"),
    glossaryDef: document.getElementById("glossary-def"),
    btnSpeakGlossary: document.getElementById("btn-speak-glossary"),
    secretsModal: document.getElementById("secrets-modal"),
    secretsTitle: document.getElementById("secrets-title"),
    secretsSub: document.getElementById("secrets-sub"),
    secretsGrid: document.getElementById("secrets-grid"),
    tocModal: document.getElementById("toc-modal"),
    tocTitle: document.getElementById("toc-title"),
    tocGrid: document.getElementById("toc-grid"),
    profileModal: document.getElementById("profile-modal"),
    profileRankSummary: document.getElementById("profile-rank-summary"),
    inputExplorerName: document.getElementById("input-explorer-name"),
    btnSaveProfile: document.getElementById("btn-save-profile"),
    btnResetProgress: document.getElementById("btn-reset-progress"),
    toastBanner: document.getElementById("toast-banner")
  };

  function getActiveChild() {
    let found = state.profiles.find((p) => p.id === state.activeChildId);
    if (!found) {
      found = state.profiles[0] || makeChildProfile();
      if (!state.profiles.length) state.profiles.push(found);
      state.activeChildId = found.id;
    }
    return found;
  }

  function getActiveBook() {
    const child = getActiveChild();
    return BOOKS[child.activeBook] || BOOKS[BOOK_IDS[0]];
  }

  function getBookProgress(bookId, childOverride) {
    const child = childOverride || getActiveChild();
    const id = bookId || child.activeBook;
    if (!child.books) child.books = createEmptyBooksMap();
    if (!child.books[id]) child.books[id] = defaultBookProgress();
    return child.books[id];
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function computeTotalStars(childOverride) {
    const child = childOverride || getActiveChild();
    let total = Number(child.labStars) || 0;
    BOOK_IDS.forEach((id) => {
      const bp = getBookProgress(id, child);
      total += bp.visited ? bp.visited.length : 0;
      total += bp.secretsFound ? bp.secretsFound.length : 0;
      total += Number(bp.bestScore) || 0;
    });
    return total;
  }

  function getRankInfo(stars) {
    let current = RANKS[0];
    let next = null;
    for (let i = 0; i < RANKS.length; i++) {
      if (stars >= RANKS[i].min) {
        current = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    const pct = next
      ? Math.min(100, Math.round(((stars - current.min) / (next.min - current.min)) * 100))
      : 100;
    return { current, next, pct, stars };
  }

  function showToast(msg) {
    dom.toastBanner.textContent = msg;
    dom.toastBanner.classList.remove("hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toastBanner.classList.add("hidden");
    }, 3600);
  }

  function stopReading() {
    AUDIO.stopSpeech();
    setReadingUI(false, -1);
  }

  function closeModalElement(el) {
    if (!el || el.classList.contains("hidden")) return;
    el.classList.add("hidden");
    stopReading();
  }

  function switchChildProfile(childId) {
    const target = state.profiles.find((p) => p.id === childId);
    if (!target) return;
    stopReading();
    clearQuizTimer();
    state.activeChildId = target.id;
    saveState();

    const book = getActiveBook();
    const bp = getBookProgress(book.id, target);
    rebuildGlossaryRegex(book);

    dom.brandIcon.textContent = book.coverIcon;
    dom.brandSub.textContent = book.shortTitle || book.title;
    dom.bookHardcover.className = "book-hardcover" + (book.hardcoverClass ? " " + book.hardcoverClass : "");

    updateHeaderBadges();
    renderChapter(bp.currentChapter || 0);
    AUDIO.playSfx("sparkle");
    MASCOT.cheer(`Welcome back, ${target.name}!`);
    showToast(`${target.avatar} Switched to ${target.name}'s profile!`);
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
     Per-Book Tap-a-Word Glossary Formatter
     ------------------------------------------------------- */
  const PLURAL_ALIASES = {
    galaxies: "galaxy",
    nebulae: "nebula",
    supernovae: "supernova"
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function rebuildGlossaryRegex(book) {
    const keys = Object.keys(book.glossary || {});
    Object.keys(PLURAL_ALIASES).forEach((pl) => {
      if (book.glossary && book.glossary[PLURAL_ALIASES[pl]]) keys.push(pl);
    });
    keys.sort((a, b) => b.length - a.length);
    if (!keys.length) {
      currentGlossaryRegex = null;
      return;
    }
    currentGlossaryRegex = new RegExp(
      `\\b(${keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(s)?\\b`,
      "gi"
    );
  }

  function formatSentenceWithGlossary(text, book) {
    if (!currentGlossaryRegex) {
      return { html: escapeHtml(text), hasGlossaryWord: false };
    }
    let hasGlossaryWord = false;
    const html = escapeHtml(text).replace(currentGlossaryRegex, (match, baseWord) => {
      const rawKey = baseWord.toLowerCase();
      const key = PLURAL_ALIASES[rawKey] || rawKey;
      if (!book.glossary[key]) return match;
      hasGlossaryWord = true;
      return `<button type="button" class="glossary-word" data-term="${key}">${match}</button>`;
    });
    return { html, hasGlossaryWord };
  }

  let activeGlossaryItem = null;
  function openGlossaryModal(key) {
    const book = getActiveBook();
    const item = book.glossary[key];
    if (!item) return;
    stopReading();
    activeGlossaryItem = item;
    dom.glossaryEmoji.textContent = item.emoji;
    dom.glossaryTerm.textContent = item.term;
    dom.glossaryPhonetic.textContent = `Say it: ${item.phonetic}`;
    dom.glossaryDef.textContent = item.def;
    dom.glossaryModal.classList.remove("hidden");
    AUDIO.playSfx("sparkle");
    AUDIO.speakText(`${item.term}. ${item.def}`, {
      onStart: () => MASCOT.setTalking(true),
      onEnd: () => MASCOT.setTalking(false)
    });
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
    const book = getActiveBook();
    const bp = getBookProgress();
    const ch = book.chapters[bp.currentChapter];
    if (!ch) return;
    setReadingUI(true, 0);
    const audioId = book.id === "book1" ? ch.id : `${book.id}_${ch.id}`;
    AUDIO.readChapter(audioId, ch.sentences, {
      onSentenceStart: (idx) => setReadingUI(true, idx),
      onComplete: () => setReadingUI(false, -1)
    });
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
      const bp = getBookProgress();
      goToChapter(bp.currentChapter + 1, "next");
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
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  /* -------------------------------------------------------
     Cosmic Library Bookshelf & Cross-Book Trophy Passport
     ------------------------------------------------------- */
  function renderPassportGrid(container) {
    const child = getActiveChild();
    container.className = "passport-wrap";
    let totalSecretsFound = 0;
    let totalSecretsAll = 0;
    let earnedBadges = 0;

    const badgeRows = BOOK_IDS.map((id) => {
      const book = BOOKS[id];
      const bp = getBookProgress(id, child);
      totalSecretsFound += bp.secretsFound.length;
      totalSecretsAll += book.secrets.length;
      const unlockedBadge = bp.bestScore >= 4;
      if (unlockedBadge) earnedBadges++;

      return `
        <div class="passport-badge-card ${unlockedBadge ? "unlocked" : ""}">
          <span class="passport-badge-icon">${unlockedBadge ? book.badgeIcon : "🔒"}</span>
          <div>
            <div class="passport-badge-title">${escapeHtml(book.shortTitle || book.title)}</div>
            <div class="passport-badge-sub">${
              unlockedBadge
                ? `🏅 Earned! Best Quiz: ${bp.bestScore}/6`
                : `Score 4+/6 in Final Quiz to unlock (Best: ${bp.bestScore}/6)`
            }</div>
          </div>
          <button type="button" class="scene-btn" data-jump-book="${id}">${unlockedBadge ? "📖 Revisit" : "🚀 Play"}</button>
        </div>
      `;
    }).join("");

    const allSecretTiles = BOOK_IDS.flatMap((id) => {
      const book = BOOKS[id];
      const bp = getBookProgress(id, child);
      return book.secrets.map((sec) => {
        const found = bp.secretsFound.includes(sec.chapter);
        return `
          <div class="secret-tile ${found ? "unlocked" : ""}">
            <div class="secret-tile-icon">${found ? sec.icon : "❔"}</div>
            <div class="secret-tile-name">${found ? escapeHtml(sec.name) : "Hidden Secret"}</div>
            <div class="secret-tile-ch">${escapeHtml(book.shortTitle || id)} • Ch ${sec.chapter}</div>
          </div>
        `;
      });
    }).join("");

    container.innerHTML = `
      <div class="passport-summary">
        <span>${escapeHtml(child.avatar)} <strong>${escapeHtml(child.name)}'s Passport</strong></span>
        <span>🏅 Book Badges: <strong>${earnedBadges}/${BOOK_IDS.length}</strong></span>
        <span>🔭 Total Secrets: <strong>${totalSecretsFound}/${totalSecretsAll}</strong></span>
      </div>
      <div class="passport-badges-grid">${badgeRows}</div>
      <h4 class="passport-section-heading">✨ All Secrets Across Every Book</h4>
      <div class="secrets-grid">${allSecretTiles}</div>
    `;

    container.querySelectorAll("[data-jump-book]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dom.libraryModal.classList.add("hidden");
        switchBook(btn.dataset.jumpBook, 0);
      });
    });
  }

  function openLibraryModal() {
    stopReading();
    const child = getActiveChild();
    const totalStars = computeTotalStars(child);
    const rank = getRankInfo(totalStars);

    const childChips = state.profiles
      .map(
        (p) =>
          `<button type="button" class="child-switch-chip ${p.id === child.id ? "active" : ""}" data-switch-child="${p.id}">${escapeHtml(p.avatar)} ${escapeHtml(p.name)} (★${computeTotalStars(p)})</button>`
      )
      .join("");

    dom.rankBanner.innerHTML = `
      <div class="rank-left">
        <span class="rank-icon">${escapeHtml(child.avatar)}</span>
        <div>
          <div class="rank-title">${escapeHtml(child.name)} • ${rank.current.icon} ${rank.current.title}</div>
          <div class="rank-sub">Total Library Stars Earned: ★ ${totalStars}</div>
        </div>
      </div>
      <div class="rank-progress-wrap">
        <div class="rank-next-label">
          ${rank.next ? `${rank.next.min - totalStars} ★ to ${rank.next.icon} ${rank.next.title}` : "🏆 Highest Cosmic Architect Rank Reached!"}
        </div>
        <div class="rank-bar-track">
          <div class="rank-bar-fill" style="width:${rank.pct}%"></div>
        </div>
      </div>
      <div class="library-mode-switch">
        <button type="button" id="btn-mode-shelf" class="scene-btn ${libraryViewMode === "shelf" ? "active" : ""}">📚 Bookshelf</button>
        <button type="button" id="btn-mode-passport" class="scene-btn ${libraryViewMode === "passport" ? "active" : ""}">🏅 Trophy Passport</button>
      </div>
      <div class="child-switch-strip" style="width:100%;">
        ${childChips}
        <button type="button" id="btn-lib-manage-profiles" class="child-switch-chip">+ Add / Manage Kids</button>
      </div>
    `;

    dom.rankBanner.querySelectorAll("[data-switch-child]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.switchChild === child.id) return;
        switchChildProfile(btn.dataset.switchChild);
        openLibraryModal();
      });
    });

    dom.rankBanner.querySelector("#btn-lib-manage-profiles").addEventListener("click", () => {
      dom.libraryModal.classList.add("hidden");
      renderProfileModalContent();
      dom.profileModal.classList.remove("hidden");
    });

    dom.rankBanner.querySelector("#btn-mode-shelf").addEventListener("click", () => {
      libraryViewMode = "shelf";
      AUDIO.playSfx("click");
      openLibraryModal();
    });

    dom.rankBanner.querySelector("#btn-mode-passport").addEventListener("click", () => {
      libraryViewMode = "passport";
      AUDIO.playSfx("sparkle");
      openLibraryModal();
    });

    if (libraryViewMode === "passport") {
      renderPassportGrid(dom.libraryGrid);
      dom.libraryModal.classList.remove("hidden");
      return;
    }

    dom.libraryGrid.className = "library-grid";
    dom.libraryGrid.innerHTML = "";

    BOOK_IDS.forEach((id) => {
      const book = BOOKS[id];
      const bp = getBookProgress(id, child);
      const totalChapters = book.chapters.length;
      const visitedCount = bp.visited.length;
      const totalSecrets = book.secrets.length;
      const secretsCount = bp.secretsFound.length;
      const isComplete = visitedCount >= totalChapters && bp.bestScore > 0;
      const isCurrent = id === child.activeBook;

      const card = document.createElement("div");
      card.className = "book-card" + (isCurrent ? " active-book" : "");
      card.innerHTML = `
        <div>
          <div class="book-card-cover" style="background: linear-gradient(135deg, ${book.themeColor}, #1b2559);">
            <span class="book-card-emoji">${book.coverIcon}</span>
            <div class="book-card-title">${escapeHtml(book.shortTitle || book.title)}</div>
          </div>
          <p class="book-card-sub" style="margin-top:8px;">${escapeHtml(book.subtitle)}</p>
        </div>
        <div>
          <div class="book-card-stats">
            <span class="stat-chip ${visitedCount >= totalChapters ? "done" : ""}">📖 ${visitedCount}/${totalChapters} Pages</span>
            <span class="stat-chip ${secretsCount >= totalSecrets ? "done" : ""}">🔭 ${secretsCount}/${totalSecrets} Secrets</span>
            <span class="stat-chip ${bp.bestScore > 0 ? "done" : ""}">🏅 Best ${bp.bestScore}/6</span>
          </div>
          <button type="button" class="book-card-action ${isCurrent ? "continue-btn" : ""}" style="margin-top:10px;">
            ${isCurrent ? "📖 Continue Reading" : isComplete ? "⭐ Read Again" : "🚀 Open Book"}
          </button>
        </div>
      `;

      card.querySelector(".book-card-action").addEventListener("click", () => {
        dom.libraryModal.classList.add("hidden");
        switchBook(id);
      });

      dom.libraryGrid.appendChild(card);
    });

    dom.libraryModal.classList.remove("hidden");
  }

  function switchBook(bookId, startChapter = null) {
    if (!BOOKS[bookId]) return;
    stopReading();
    clearQuizTimer();
    const child = getActiveChild();
    child.activeBook = bookId;
    saveState();

    const book = getActiveBook();
    const bp = getBookProgress(bookId, child);
    rebuildGlossaryRegex(book);

    dom.brandIcon.textContent = book.coverIcon;
    dom.brandSub.textContent = book.shortTitle || book.title;
    dom.bookHardcover.className = "book-hardcover" + (book.hardcoverClass ? " " + book.hardcoverClass : "");

    const targetCh = startChapter !== null ? startChapter : bp.currentChapter || 0;
    AUDIO.playSfx("sparkle");
    updateHeaderBadges();
    renderChapter(targetCh, "next");
    showToast(`📚 Opened ${book.shortTitle || book.title}!`);
  }

  /* -------------------------------------------------------
     Chapter Rendering & 3D Page Turns
     ------------------------------------------------------- */
  function renderStarTrail() {
    const book = getActiveBook();
    const bp = getBookProgress();
    dom.starTrail.innerHTML = "";
    book.chapters.forEach((ch, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      const isVisited = bp.visited.includes(idx);
      dot.className = "star-dot" + (isVisited ? " visited" : "") + (idx === bp.currentChapter ? " active" : "");
      dot.title = `${ch.badge}: ${ch.title}`;
      dot.textContent = idx === bp.currentChapter ? ch.icon : isVisited ? "★" : "•";
      dot.addEventListener("click", () => {
        goToChapter(idx, idx >= bp.currentChapter ? "next" : "prev");
      });
      dom.starTrail.appendChild(dot);
    });
  }

  function renderSecretSpot(chapterId) {
    const book = getActiveBook();
    const bp = getBookProgress();
    const secret = book.secrets.find((s) => s.chapter === chapterId);
    if (!secret) {
      dom.secretSpot.classList.add("hidden");
      return;
    }

    const alreadyFound = bp.secretsFound.includes(chapterId);
    dom.secretSpot.classList.remove("hidden");
    dom.secretSpot.classList.toggle("found", alreadyFound);
    dom.secretSpot.textContent = secret.icon;
    dom.secretSpot.style.top = secret.pos.top || "auto";
    dom.secretSpot.style.bottom = secret.pos.bottom || "auto";
    dom.secretSpot.style.right = secret.pos.right || "16px";
    dom.secretSpot.title = alreadyFound ? `Found: ${secret.name}!` : "Ooh! Tap this hidden Space Secret!";

    dom.secretSpot.onclick = () => {
      const child = getActiveChild();
      const prevRank = getRankInfo(computeTotalStars(child)).current.title;
      if (!bp.secretsFound.includes(chapterId)) {
        bp.secretsFound.push(chapterId);
        saveState();
        updateHeaderBadges();
        dom.secretSpot.classList.add("found");
        AUDIO.playSfx("secret");
        const newRank = getRankInfo(computeTotalStars(child)).current;
        if (newRank.title !== prevRank) {
          MASCOT.cheer(`RANK UP, ${child.name}!! You are now a ${newRank.title}!`);
          showToast(`🎖️ Rank Up: ${newRank.icon} ${newRank.title}!`);
        } else {
          MASCOT.cheer(`Woof!! You found a Cosmic Secret: ${secret.name}! (${bp.secretsFound.length}/${book.secrets.length})`);
          showToast(`🔭 Secret Found: ${secret.icon} ${secret.name} (${bp.secretsFound.length}/${book.secrets.length})`);
        }
      } else {
        AUDIO.playSfx("sparkle");
        showToast(`✨ Already in ${child.name}'s Sticker Album: ${secret.icon} ${secret.name}`);
      }
    };
  }

  function renderChapter(index, direction) {
    const child = getActiveChild();
    const book = getActiveBook();
    const bp = getBookProgress(book.id, child);
    const ch = book.chapters[index];
    if (!ch) return;

    stopReading();
    clearQuizTimer();

    if (activeScene && typeof activeScene.cleanup === "function") {
      activeScene.cleanup();
    }

    if (direction) {
      dom.bookSpread.classList.remove("flip-next", "flip-prev");
      void dom.bookSpread.offsetWidth;
      dom.bookSpread.classList.add(direction === "next" ? "flip-next" : "flip-prev");
      AUDIO.playSfx("swoosh");
    }

    const prevRank = getRankInfo(computeTotalStars(child)).current.title;
    bp.currentChapter = index;
    if (!bp.visited.includes(index)) {
      bp.visited.push(index);
    }
    saveState();
    updateHeaderBadges();

    const newRank = getRankInfo(computeTotalStars(child)).current;
    if (newRank.title !== prevRank) {
      setTimeout(() => showToast(`🎖️ Rank Up, ${child.name}! You are now ${newRank.icon} ${newRank.title}!`), 600);
    }

    dom.chapterBadge.textContent = `${ch.icon} ${ch.badge}`;
    dom.pageNumLeft.textContent = String(index * 2 + 1);
    dom.pageNumRight.textContent = String(index * 2 + 2);
    dom.chapterTitle.textContent = ch.title;
    dom.chapterSubtitle.textContent = ch.subtitle;
    dom.interactBadge.textContent = ch.interactBadge;
    dom.sceneHint.textContent = ch.hint;
    dom.storyScroll.scrollTop = 0;

    dom.storyBody.innerHTML = "";
    let anyGlossary = false;
    ch.sentences.forEach((sentence, sIdx) => {
      const p = document.createElement("p");
      p.className = "story-sentence";
      const formatted = formatSentenceWithGlossary(sentence, book);
      if (formatted.hasGlossaryWord) anyGlossary = true;
      p.innerHTML = formatted.html;

      p.addEventListener("click", (e) => {
        const glossBtn = e.target.closest(".glossary-word");
        if (glossBtn) {
          e.stopPropagation();
          openGlossaryModal(glossBtn.dataset.term);
          return;
        }
        stopReading();
        setReadingUI(true, sIdx);
        AUDIO.speakText(sentence, {
          onEnd: () => setReadingUI(false, -1)
        });
      });
      dom.storyBody.appendChild(p);
    });

    dom.glossaryHint.classList.toggle("hidden", !anyGlossary);

    if (ch.scale) {
      dom.scaleCard.classList.remove("hidden");
      dom.scaleText.textContent = ch.scale;
    } else {
      dom.scaleCard.classList.add("hidden");
    }

    if (ch.fact) {
      dom.factCard.classList.remove("hidden");
      dom.factText.textContent = ch.fact;
    } else {
      dom.factCard.classList.add("hidden");
    }

    renderSecretSpot(ch.id);

    const isQuizChapter = !!ch.isQuiz || ch.id === book.quizChapterId;
    if (isQuizChapter) {
      activeScene = null;
      dom.sceneWrapper.classList.add("hidden");
      dom.quizWrapper.classList.remove("hidden");
      startFreshQuiz();
    } else {
      dom.quizWrapper.classList.add("hidden");
      dom.sceneWrapper.classList.remove("hidden");
      activeScene = (book.scenes && book.scenes[ch.id]) || null;
      if (activeScene && typeof activeScene.init === "function") {
        activeScene.init(sceneHelpers);
      } else {
        sceneHelpers.setControls([]);
        sceneHelpers.setBadge("⚠️ Scene script not loaded");
        const ctx = dom.sceneCanvas.getContext("2d");
        ctx.fillStyle = "#0b1230";
        ctx.fillRect(0, 0, dom.sceneCanvas.width, dom.sceneCanvas.height);
        ctx.fillStyle = "#fde047";
        ctx.font = "700 18px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`Scene missing for ${book.shortTitle || book.id}`, dom.sceneCanvas.width / 2, 200);
        ctx.fillStyle = "#cbd5ff";
        ctx.font = "600 14px Nunito, sans-serif";
        const expected =
          book.id === "book1" ? "scenes-part1.js & scenes-part2.js" : `${book.id}-scenes.js`;
        ctx.fillText(`Check that js/${expected} is linked in index.html`, dom.sceneCanvas.width / 2, 232);
      }
    }

    dom.btnPrev.disabled = index === 0;
    dom.btnNext.disabled = index === book.chapters.length - 1;
    renderStarTrail();
    MASCOT.setChapterGuide(ch.mascotMood, ch.mascotTip);

    if (state.autoRead) {
      setTimeout(() => startReadingCurrentChapter(), 380);
    }
  }

  function goToChapter(targetIdx, direction) {
    const book = getActiveBook();
    const bp = getBookProgress();
    const clamped = Math.max(0, Math.min(book.chapters.length - 1, targetIdx));
    if (clamped === bp.currentChapter && direction) return;
    renderChapter(clamped, direction);
  }

  /* -------------------------------------------------------
     Per-Book Randomized Quiz & Downloadable PNG Badge
     ------------------------------------------------------- */
  function pickRandomQuiz(book, count = 6) {
    const pool = (book.quizBank || []).slice();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, Math.min(count, pool.length));
  }

  function startFreshQuiz() {
    clearQuizTimer();
    const book = getActiveBook();
    quizQuestions = pickRandomQuiz(book, 6);
    quizIndex = 0;
    quizScore = 0;
    quizLocked = false;
    renderQuizStep();
  }

  function renderQuizStep() {
    clearQuizTimer();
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

        quizTimer = setTimeout(() => {
          quizTimer = null;
          quizIndex++;
          renderQuizStep();
        }, 2500);
      });
      optsBox.appendChild(btn);
    });
  }

  function drawExplorerBadge(canvas, book, explorerName, score, total, secretsFound) {
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;

    const bg = ctx.createRadialGradient(cx, cy, 30, cx, cy, 240);
    bg.addColorStop(
      0,
      book.id === "book2"
        ? "#0f5968"
        : book.id === "book3"
        ? "#4c1d95"
        : book.id === "book4"
        ? "#065f46"
        : "#243b8a"
    );
    bg.addColorStop(1, "#090f2b");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255, 244, 185, 0.85)";
    for (let i = 0; i < 42; i++) {
      const sx = ((i * 97) % (w - 24)) + 12;
      const sy = ((i * 53) % (h - 24)) + 12;
      ctx.beginPath();
      ctx.arc(sx, sy, (i % 3) + 1, 0, Math.PI * 2);
      ctx.fill();
    }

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

    ctx.fillStyle = "#ff9933";
    ctx.fillRect(cx - 48, 56, 96, 6);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(cx - 48, 62, 96, 6);
    ctx.fillStyle = "#138808";
    ctx.fillRect(cx - 48, 68, 96, 6);

    ctx.font = "66px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(book.badgeIcon || "🚀", cx, 150);

    ctx.fillStyle = "#ffe066";
    ctx.font = "700 19px Fredoka, sans-serif";
    ctx.fillText(book.badgeLine1, cx, 196);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 25px Fredoka, sans-serif";
    ctx.fillText(book.badgeLine2, cx, 228);

    ctx.fillStyle = "#ffb800";
    ctx.beginPath();
    ctx.roundRect(56, 248, w - 112, 48, 24);
    ctx.fill();
    ctx.fillStyle = "#1a1100";
    ctx.font = "700 24px Fredoka, sans-serif";
    ctx.fillText(explorerName.slice(0, 18), cx, 280);

    ctx.fillStyle = "#cbd5ff";
    ctx.font = "700 15px Nunito, sans-serif";
    ctx.fillText(`Quiz: ${score}/${total}  •  Secrets: ${secretsFound}/${book.secrets.length}`, cx, 328);

    ctx.font = "24px sans-serif";
    ctx.fillText("⭐ ⭐ ⭐ ⭐ ⭐", cx, 366);
  }

  function renderBadgeCelebration() {
    const child = getActiveChild();
    const book = getActiveBook();
    const bp = getBookProgress(book.id, child);
    if (quizScore > bp.bestScore) {
      bp.bestScore = quizScore;
      saveState();
      updateHeaderBadges();
    }

    const nextBookIndex = BOOK_IDS.indexOf(book.id) + 1;
    const nextBookId = nextBookIndex < BOOK_IDS.length ? BOOK_IDS[nextBookIndex] : null;
    const nextBook = nextBookId ? BOOKS[nextBookId] : null;

    AUDIO.playSfx("fanfare");
    MASCOT.cheer(`Hurray, ${child.name}! You scored ${quizScore} out of ${quizQuestions.length}!`);
    AUDIO.speakText(
      `Congratulations, ${child.name}! You scored ${quizScore} out of ${quizQuestions.length} and earned your ${book.badgeLine1} ${book.badgeLine2} Badge!`
    );

    dom.quizStage.innerHTML = `
      <div class="quiz-card badge-preview-box">
        <h3>🎉 Mission Accomplished!</h3>
        <p style="font-size:0.9rem;color:#4b587c;">
          <strong>${escapeHtml(child.name)}</strong> scored <strong>${quizScore}/${quizQuestions.length}</strong> (Best: ${bp.bestScore}/${quizQuestions.length})!
        </p>
        <canvas id="badge-canvas" width="420" height="420"></canvas>
        <div class="scene-controls">
          <button id="btn-download-badge" class="scene-btn active">⬇️ Download Badge PNG</button>
          <button id="btn-replay-quiz" class="scene-btn">🎲 New Questions</button>
          ${
            nextBook
              ? `<button id="btn-next-book-cta" class="scene-btn active">📚 Open ${escapeHtml(nextBook.shortTitle)} →</button>`
              : `<button id="btn-open-library-cta" class="scene-btn">📚 Cosmic Library</button>`
          }
        </div>
      </div>
    `;

    const badgeCanvas = document.getElementById("badge-canvas");
    drawExplorerBadge(badgeCanvas, book, child.name, quizScore, quizQuestions.length, bp.secretsFound.length);

    document.getElementById("btn-download-badge").addEventListener("click", () => {
      const link = document.createElement("a");
      const safeName = child.name.toLowerCase().replace(/[^a-z0-9]+/g, "_") || "space_explorer";
      link.download = `${safeName}_${book.id}_badge.png`;
      link.href = badgeCanvas.toDataURL("image/png");
      link.click();
      AUDIO.playSfx("sparkle");
      showToast("🏅 Your Space Badge has been downloaded!");
    });

    document.getElementById("btn-replay-quiz").addEventListener("click", () => {
      AUDIO.playSfx("click");
      startFreshQuiz();
    });

    const nextBookBtn = document.getElementById("btn-next-book-cta");
    if (nextBookBtn && nextBookId) {
      nextBookBtn.addEventListener("click", () => switchBook(nextBookId, 0));
    }
    const libBtn = document.getElementById("btn-open-library-cta");
    if (libBtn) {
      libBtn.addEventListener("click", openLibraryModal);
    }
  }

  /* -------------------------------------------------------
     Top Bar Badges, Voice Popover & Child Profile Switcher
     ------------------------------------------------------- */
  function updateHeaderBadges() {
    const child = getActiveChild();
    const book = getActiveBook();
    const bp = getBookProgress(book.id, child);
    const totalStars = computeTotalStars(child);

    dom.explorerNameBadge.textContent = `${child.avatar} ${child.name}`;
    dom.totalStarsPill.textContent = `★ ${totalStars}`;
    dom.secretsCount.textContent = `${bp.secretsFound.length}/${book.secrets.length}`;
    dom.btnAutoRead.classList.toggle("active", state.autoRead);
    dom.btnAutoRead.setAttribute("aria-pressed", String(state.autoRead));
  }

  function renderProfileModalContent() {
    const child = getActiveChild();
    const r = getRankInfo(computeTotalStars(child));
    selectedNewAvatar = AVATARS.find((a) => a !== child.avatar) || "🧑‍🚀";

    dom.profileRankSummary.textContent = `${child.avatar} ${child.name} • ${r.current.icon} ${r.current.title} • ★ ${r.stars} Stars`;
    dom.inputExplorerName.value = child.name;

    let rosterHost = document.getElementById("child-profiles-panel");
    if (!rosterHost) {
      rosterHost = document.createElement("div");
      rosterHost.id = "child-profiles-panel";
      rosterHost.className = "child-profiles-panel";
      dom.inputExplorerName.insertAdjacentElement("afterend", rosterHost);
    }

    const profileCards = state.profiles
      .map((p) => {
        const isAct = p.id === child.id;
        return `
          <div class="child-profile-row ${isAct ? "active" : ""}">
            <button type="button" class="child-pick-btn" data-pick-child="${p.id}">
              <span>${escapeHtml(p.avatar)}</span>
              <span><strong>${escapeHtml(p.name)}</strong> (${p.age}y) • ★${computeTotalStars(p)}</span>
            </button>
            ${
              state.profiles.length > 1
                ? `<button type="button" class="child-del-btn" data-del-child="${p.id}" title="Remove profile">🗑️</button>`
                : ""
            }
          </div>
        `;
      })
      .join("");

    const avatarChoices = AVATARS.map(
      (av) =>
        `<button type="button" class="avatar-choice-btn ${av === selectedNewAvatar ? "active" : ""}" data-av="${av}">${av}</button>`
    ).join("");

    rosterHost.innerHTML = `
      <div class="child-roster-heading">Switch Explorer Profile</div>
      <div class="child-roster-list">${profileCards}</div>
      <div class="child-create-box">
        <div class="child-roster-heading">Add Another Child Profile</div>
        <div class="avatar-choice-row">${avatarChoices}</div>
        <div class="child-create-inputs">
          <input id="input-new-child-name" class="text-input compact-input" type="text" maxlength="24" placeholder="Child's name (e.g. Tanish)" />
          <input id="input-new-child-age" class="text-input compact-input age-input" type="number" min="3" max="18" value="7" />
          <button type="button" id="btn-add-child-profile" class="scene-btn active">+ Add</button>
        </div>
      </div>
    `;

    rosterHost.querySelectorAll("[data-pick-child]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.pickChild;
        dom.profileModal.classList.add("hidden");
        switchChildProfile(targetId);
      });
    });

    rosterHost.querySelectorAll("[data-del-child]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const delId = btn.dataset.delChild;
        if (state.profiles.length <= 1) return;
        const target = state.profiles.find((p) => p.id === delId);
        if (!confirm(`Remove ${target ? target.name : "this"} profile and their saved stars?`)) return;
        state.profiles = state.profiles.filter((p) => p.id !== delId);
        if (state.activeChildId === delId) {
          state.activeChildId = state.profiles[0].id;
        }
        saveState();
        updateHeaderBadges();
        renderProfileModalContent();
        renderChapter(getBookProgress().currentChapter || 0);
      });
    });

    rosterHost.querySelectorAll("[data-av]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedNewAvatar = btn.dataset.av;
        rosterHost.querySelectorAll("[data-av]").forEach((b) => b.classList.toggle("active", b.dataset.av === selectedNewAvatar));
      });
    });

    rosterHost.querySelector("#btn-add-child-profile").addEventListener("click", () => {
      const nameInput = rosterHost.querySelector("#input-new-child-name");
      const ageInput = rosterHost.querySelector("#input-new-child-age");
      const cleanName = (nameInput.value || "").trim();
      if (!cleanName) {
        showToast("Please enter the child's name first!");
        nameInput.focus();
        return;
      }
      const created = makeChildProfile(cleanName, Number(ageInput.value) || 7, selectedNewAvatar);
      state.profiles.push(created);
      state.activeChildId = created.id;
      saveState();
      dom.profileModal.classList.add("hidden");
      updateHeaderBadges();
      switchBook(BOOK_IDS[0], 0);
      AUDIO.playSfx("fanfare");
      MASCOT.cheer(`Namaste ${created.name}! Your personal Space Explorer profile is ready!`);
    });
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
      dom.voiceStatusBadge.textContent = "⚠️ No en-IN voice installed on this device — using closest English voice.";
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
    stopReading();
    const child = getActiveChild();
    const book = getActiveBook();
    const bp = getBookProgress(book.id, child);
    dom.secretsTitle.textContent = `🔭 ${escapeHtml(child.name)} • ${book.shortTitle || book.title} — Secrets`;
    dom.secretsSub.textContent = `Every chapter hides a secret treasure on the story page. Found ${bp.secretsFound.length} of ${book.secrets.length}!`;
    dom.secretsGrid.innerHTML = "";

    book.secrets.forEach((sec) => {
      const unlocked = bp.secretsFound.includes(sec.chapter);
      const ch = book.chapters[sec.chapter];
      const tile = document.createElement("div");
      tile.className = "secret-tile" + (unlocked ? " unlocked" : "");
      tile.innerHTML = `
        <div class="secret-tile-icon">${unlocked ? sec.icon : "❔"}</div>
        <div class="secret-tile-name">${unlocked ? escapeHtml(sec.name) : "Hidden Secret"}</div>
        <div class="secret-tile-ch">${ch ? ch.badge : ""}</div>
      `;
      dom.secretsGrid.appendChild(tile);
    });
    dom.secretsModal.classList.remove("hidden");
  }

  function openTocModal() {
    stopReading();
    const book = getActiveBook();
    const bp = getBookProgress();
    dom.tocTitle.textContent = `📑 ${book.title}`;
    dom.tocGrid.innerHTML = "";

    book.chapters.forEach((ch, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "toc-item" + (idx === bp.currentChapter ? " current" : "");
      const star = bp.visited.includes(idx) ? "★" : "";
      btn.innerHTML = `<span>${ch.icon}</span><span>${ch.badge}: ${escapeHtml(ch.title)} ${star}</span>`;
      btn.addEventListener("click", () => {
        dom.tocModal.classList.add("hidden");
        goToChapter(idx, idx >= bp.currentChapter ? "next" : "prev");
      });
      dom.tocGrid.appendChild(btn);
    });
    dom.tocModal.classList.remove("hidden");
  }

  function openLabModal() {
    stopReading();
    AUDIO.playSfx("sparkle");
    if (window.CosmicLabs && typeof window.CosmicLabs.open === "function") {
      window.CosmicLabs.open(dom.labContainer, window.CosmicApp);
    }
    dom.labModal.classList.remove("hidden");
  }

  /* -------------------------------------------------------
     Event Wiring
     ------------------------------------------------------- */
  function bindEvents() {
    dom.btnLibrary.addEventListener("click", () => {
      libraryViewMode = "shelf";
      AUDIO.playSfx("click");
      openLibraryModal();
    });

    dom.btnLab.addEventListener("click", openLabModal);

    dom.btnPrev.addEventListener("click", () => {
      const bp = getBookProgress();
      goToChapter(bp.currentChapter - 1, "prev");
    });

    dom.btnNext.addEventListener("click", () => {
      const bp = getBookProgress();
      goToChapter(bp.currentChapter + 1, "next");
    });

    window.addEventListener("keydown", (e) => {
      if (document.activeElement && (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "SELECT")) return;
      const bp = getBookProgress();
      if (e.key === "ArrowRight") goToChapter(bp.currentChapter + 1, "next");
      if (e.key === "ArrowLeft") goToChapter(bp.currentChapter - 1, "prev");
      if (e.key === "Escape") {
        dom.voicePopover.classList.add("hidden");
        [
          dom.libraryModal,
          dom.labModal,
          dom.glossaryModal,
          dom.secretsModal,
          dom.tocModal,
          dom.profileModal
        ].forEach(closeModalElement);
      }
    });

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
        const bp = getBookProgress();
        if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) goToChapter(bp.currentChapter + 1, "next");
          else goToChapter(bp.currentChapter - 1, "prev");
        }
      },
      { passive: true }
    );

    dom.sceneCanvas.addEventListener("pointerdown", (e) => {
      if (!activeScene || typeof activeScene.onPointerDown !== "function") return;
      const rect = dom.sceneCanvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * dom.sceneCanvas.width;
      const y = ((e.clientY - rect.top) / rect.height) * dom.sceneCanvas.height;
      activeScene.onPointerDown(x, y, sceneHelpers);
    });

    dom.btnReadPage.addEventListener("click", () => {
      if (AUDIO.isSpeaking()) stopReading();
      else startReadingCurrentChapter();
    });

    dom.btnReadFact.addEventListener("click", () => {
      const book = getActiveBook();
      const ch = book.chapters[getBookProgress().currentChapter];
      if (ch && ch.fact) {
        stopReading();
        AUDIO.playSfx("sparkle");
        AUDIO.speakText(`Did you know? ${ch.fact}`, {
          onStart: () => MASCOT.setTalking(true),
          onEnd: () => MASCOT.setTalking(false)
        });
      }
    });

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
      const child = getActiveChild();
      AUDIO.speakText(
        `Namaste ${child.name}! I am your Cosmic Explorer narrator. Let us explore space together!`,
        {
          onStart: () => MASCOT.setTalking(true),
          onEnd: () => MASCOT.setTalking(false)
        }
      );
    });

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
      stopReading();
      AUDIO.playSfx("click");
      renderProfileModalContent();
      dom.profileModal.classList.remove("hidden");
      dom.inputExplorerName.focus();
    });

    dom.btnSaveProfile.addEventListener("click", () => {
      const child = getActiveChild();
      const val = dom.inputExplorerName.value.trim();
      child.name = val || "Space Explorer";
      saveState();
      updateHeaderBadges();
      dom.profileModal.classList.add("hidden");
      AUDIO.playSfx("sparkle");
      MASCOT.cheer(`Welcome aboard, Captain ${child.name}!`);
    });

    dom.btnResetProgress.addEventListener("click", () => {
      const child = getActiveChild();
      if (confirm(`Reset ${child.name}'s stars, secrets, lab awards, and best quiz scores?`)) {
        child.labStars = 0;
        child.books = createEmptyBooksMap();
        saveState();
        if (window.CosmicLabs && typeof window.CosmicLabs.reset === "function") {
          window.CosmicLabs.reset();
        }
        try {
          localStorage.removeItem("cosmic_book4_city_wins_v1");
        } catch (_) {}
        updateHeaderBadges();
        dom.profileModal.classList.add("hidden");
        switchBook(BOOK_IDS[0], 0);
        showToast(`🔄 Reset ${child.name}'s progress! Ready for a fresh cosmic journey!`);
      }
    });

    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.close);
        closeModalElement(target);
      });
    });

    [
      dom.libraryModal,
      dom.labModal,
      dom.glossaryModal,
      dom.secretsModal,
      dom.tocModal,
      dom.profileModal
    ].forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModalElement(backdrop);
      });
    });
  }

  /* -------------------------------------------------------
     Public Extension API (used by js/labs.js & Book 4 Game)
     ------------------------------------------------------- */
  window.CosmicApp = {
    getExplorerName: () => getActiveChild().name,
    getActiveChild: () => ({ ...getActiveChild() }),
    getAllChildren: () => state.profiles.map((p) => ({ id: p.id, name: p.name, age: p.age, avatar: p.avatar })),
    getTotalStars: () => computeTotalStars(),
    addLabStars(count = 1, reason = "") {
      const child = getActiveChild();
      const prevRank = getRankInfo(computeTotalStars(child)).current.title;
      child.labStars = (Number(child.labStars) || 0) + count;
      saveState();
      updateHeaderBadges();
      const newRank = getRankInfo(computeTotalStars(child)).current;
      if (newRank.title !== prevRank) {
        showToast(`🎖️ Rank Up for ${child.name}: ${newRank.icon} ${newRank.title}!`);
      } else if (reason) {
        showToast(`⭐ +${count} Lab Star (${child.name}): ${reason}`);
      }
    },
    showToast,
    openLibrary: openLibraryModal,
    speak: (text) =>
      AUDIO.speakText(text, {
        onStart: () => MASCOT.setTalking(true),
        onEnd: () => MASCOT.setTalking(false)
      }),
    stopSpeech: () => stopReading(),
    sfx: (type) => AUDIO.playSfx(type),
    mascotCheer: (msg) => MASCOT.cheer(msg)
  };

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

    const book = getActiveBook();
    rebuildGlossaryRegex(book);
    dom.brandIcon.textContent = book.coverIcon;
    dom.brandSub.textContent = book.shortTitle || book.title;
    dom.bookHardcover.className = "book-hardcover" + (book.hardcoverClass ? " " + book.hardcoverClass : "");

    updateHeaderBadges();
    bindEvents();
    startSceneLoop();

    renderChapter(getBookProgress().currentChapter || 0);
    openLibraryModal();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
