/* =========================================================
   Cosmic Explorer 2.0 — Parent Account & Isolated Child Profiles
   ========================================================= */
window.CosmicProfiles = (function () {
  const LEGACY_V3_KEY = "cosmic_explorer_progress_v3";
  const LEGACY_LAB_KEY = "cosmic_explorer_labs_v2";
  const LEGACY_CITY_KEY = "cosmic_book4_city_wins_v1";

  let root = null;
  let bookIds = ["book1", "book2", "book3", "book4", "book5"];
  let sessionStartMs = Date.now();
  let timeTicker = null;

  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function defaultBookProgress() {
    return {
      currentChapter: 0,
      visited: [0],
      completedChapters: [],
      secretsFound: [],
      bestScore: 0
    };
  }

  function defaultLabState() {
    return {
      age: 8,
      weightKg: 25,
      selectedWorld: "moon",
      earned: {},
      readCards: [],
      observedBodies: [],
      travelDest: "moon",
      travelVeh: "rocket",
      orbitSpeed: 54,
      orbitAngle: 0,
      orbitBody: "earth",
      airPct: 100,
      dopplerDir: "approach",
      signalMsg: "NAMASTE",
      suitLayers: { cool: true, pressure: true, armor: false, visor: false, o2: false }
    };
  }

  function createChild(name, avatar = "👩‍🚀") {
    const books = {};
    bookIds.forEach((id) => {
      books[id] = defaultBookProgress();
    });
    return {
      id: "child_" + Date.now() + "_" + Math.floor(Math.random() * 9999),
      name: (name || "Space Explorer").trim().slice(0, 24) || "Space Explorer",
      avatar,
      activeBook: bookIds[0] || "book1",
      rate: 0.92,
      autoRead: false,
      useMp3: false,
      labStars: 0,
      missionStars: 0,
      books,
      labState: defaultLabState(),
      cityWins: {},
      missionsCompleted: {},
      vocabulary: [],
      quizHistory: [],
      revisionTopics: [],
      difficultyLevel: 1, // 1=Easy, 2=Explorer, 3=Master
      learningTimeByDay: {}, // { "YYYY-MM-DD": seconds }
      learningHistory: [] // [{ ts, type, detail }]
    };
  }

  function createDefaultRoot() {
    const first = createChild("Space Explorer", "🚀");
    return {
      parent: {
        pin: "1234",
        dailyLimitMin: 45,
        aiEnabled: true,
        aiProxyUrl: ""
      },
      activeChildId: first.id,
      children: [first]
    };
  }

  function migrateLegacyData(stateRoot) {
    try {
      const rawV3 = localStorage.getItem(LEGACY_V3_KEY);
      if (!rawV3) return;
      const old = JSON.parse(rawV3);
      const child = stateRoot.children[0];
      if (!child) return;

      child.name = old.name || child.name;
      child.activeBook = old.activeBook || child.activeBook;
      child.rate = typeof old.rate === "number" ? old.rate : child.rate;
      child.autoRead = !!old.autoRead;
      child.useMp3 = !!old.useMp3;
      child.labStars = Number(old.labStars) || 0;

      if (old.books) {
        bookIds.forEach((id) => {
          if (old.books[id]) {
            child.books[id] = {
              ...defaultBookProgress(),
              ...old.books[id],
              visited: Array.isArray(old.books[id].visited) ? old.books[id].visited : [0],
              secretsFound: Array.isArray(old.books[id].secretsFound) ? old.books[id].secretsFound : []
            };
          }
        });
      }

      const rawLab = localStorage.getItem(LEGACY_LAB_KEY);
      if (rawLab) {
        const p = JSON.parse(rawLab);
        child.labState = { ...defaultLabState(), ...p };
      }

      const rawCity = localStorage.getItem(LEGACY_CITY_KEY);
      if (rawCity) {
        child.cityWins = JSON.parse(rawCity) || {};
      }
    } catch (_) {}
  }

  function normalizeChild(c) {
    const base = createChild(c.name, c.avatar || "👩‍🚀");
    const merged = {
      ...base,
      ...c,
      books: { ...base.books },
      labState: { ...defaultLabState(), ...(c.labState || {}) },
      cityWins: c.cityWins || {},
      missionsCompleted: c.missionsCompleted || {},
      vocabulary: Array.isArray(c.vocabulary) ? c.vocabulary : [],
      quizHistory: Array.isArray(c.quizHistory) ? c.quizHistory : [],
      revisionTopics: Array.isArray(c.revisionTopics) ? c.revisionTopics : [],
      learningTimeByDay: c.learningTimeByDay || {},
      learningHistory: Array.isArray(c.learningHistory) ? c.learningHistory : []
    };
    bookIds.forEach((id) => {
      const bp = c.books && c.books[id];
      merged.books[id] = {
        ...defaultBookProgress(),
        ...(bp || {}),
        visited: Array.isArray(bp && bp.visited) ? bp.visited : [0],
        completedChapters: Array.isArray(bp && bp.completedChapters) ? bp.completedChapters : [],
        secretsFound: Array.isArray(bp && bp.secretsFound) ? bp.secretsFound : []
      };
    });
    return merged;
  }

  function persist() {
    if (window.CosmicStorage) {
      window.CosmicStorage.save(root);
    }
  }

  function startSessionTimer() {
    if (timeTicker) clearInterval(timeTicker);
    sessionStartMs = Date.now();
    timeTicker = setInterval(() => {
      if (document.hidden) return;
      const child = getActiveChild();
      if (!child) return;
      const key = todayStr();
      child.learningTimeByDay[key] = (child.learningTimeByDay[key] || 0) + 15;
      persist();
    }, 15000);
  }

  function init(registeredBookIds, loadedData) {
    if (Array.isArray(registeredBookIds) && registeredBookIds.length) {
      bookIds = registeredBookIds.slice();
    }
    const existing = loadedData || (window.CosmicStorage && window.CosmicStorage.loadSyncFallback());
    if (existing && Array.isArray(existing.children) && existing.children.length) {
      root = {
        parent: {
          pin: "1234",
          dailyLimitMin: 45,
          aiEnabled: true,
          aiProxyUrl: "",
          ...(existing.parent || {})
        },
        activeChildId: existing.activeChildId || existing.children[0].id,
        children: existing.children.map(normalizeChild)
      };
    } else {
      root = createDefaultRoot();
      migrateLegacyData(root);
      persist();
    }
    if (!root.children.some((c) => c.id === root.activeChildId)) {
      root.activeChildId = root.children[0].id;
    }
    startSessionTimer();
    return root;
  }

  function getRoot() {
    return root;
  }

  function getParent() {
    return root.parent;
  }

  function verifyPin(pin) {
    return String(pin || "").trim() === String(root.parent.pin || "1234");
  }

  function updateParent(fn) {
    fn(root.parent);
    persist();
  }

  function getChildren() {
    return root.children;
  }

  function getActiveChild() {
    return root.children.find((c) => c.id === root.activeChildId) || root.children[0];
  }

  function setActiveChild(childId) {
    if (root.children.some((c) => c.id === childId)) {
      root.activeChildId = childId;
      persist();
      return true;
    }
    return false;
  }

  function addChild(name, avatar) {
    const child = createChild(name, avatar);
    root.children.push(child);
    root.activeChildId = child.id;
    persist();
    return child;
  }

  function resetChild(childId) {
    const idx = root.children.findIndex((c) => c.id === childId);
    if (idx === -1) return false;
    const old = root.children[idx];
    const fresh = createChild(old.name, old.avatar);
    fresh.id = old.id;
    root.children[idx] = fresh;
    persist();
    return true;
  }

  function deleteChild(childId) {
    if (root.children.length <= 1) return false;
    root.children = root.children.filter((c) => c.id !== childId);
    if (root.activeChildId === childId) {
      root.activeChildId = root.children[0].id;
    }
    persist();
    return true;
  }

  function updateActiveChild(fn) {
    const child = getActiveChild();
    if (!child) return;
    fn(child);
    persist();
  }

  function logActivity(type, detail) {
    updateActiveChild((child) => {
      child.learningHistory.unshift({
        ts: new Date().toISOString(),
        type,
        detail
      });
      if (child.learningHistory.length > 80) {
        child.learningHistory.length = 80;
      }
    });
  }

  function recordVocabulary(term) {
    if (!term) return;
    updateActiveChild((child) => {
      if (!child.vocabulary.includes(term)) {
        child.vocabulary.push(term);
        child.learningHistory.unshift({
          ts: new Date().toISOString(),
          type: "vocabulary",
          detail: `Learned word: ${term}`
        });
      }
    });
  }

  function replaceRoot(newRoot) {
    root = {
      parent: {
        pin: "1234",
        dailyLimitMin: 45,
        aiEnabled: true,
        aiProxyUrl: "",
        ...(newRoot.parent || {})
      },
      activeChildId: newRoot.activeChildId || newRoot.children[0].id,
      children: newRoot.children.map(normalizeChild)
    };
    persist();
  }

  return {
    init,
    getRoot,
    getParent,
    verifyPin,
    updateParent,
    getChildren,
    getActiveChild,
    setActiveChild,
    addChild,
    resetChild,
    deleteChild,
    updateActiveChild,
    logActivity,
    recordVocabulary,
    replaceRoot,
    persist
  };
})();
