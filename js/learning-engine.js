/* =========================================================
   Cosmic Explorer 2.0 — 6-Step Learning & Adaptive Quiz Engine
   Discover -> Visualise -> Understand -> Experiment -> Test -> Remember
   ========================================================= */
window.CosmicLearning = (function () {
  const STEPS = [
    { id: "discover", icon: "📖", label: "Discover" },
    { id: "visualise", icon: "🎨", label: "Visualise" },
    { id: "understand", icon: "💡", label: "Understand" },
    { id: "experiment", icon: "🧪", label: "Experiment" },
    { id: "test", icon: "📝", label: "Test" },
    { id: "remember", icon: "🧠", label: "Remember" }
  ];

  function renderMethodologyStrip(containerEl, activeStepId) {
    if (!containerEl) return;
    const activeIdx = STEPS.findIndex((s) => s.id === activeStepId);
    containerEl.innerHTML = STEPS.map((step, idx) => {
      const cls =
        idx < activeIdx ? "done" : idx === activeIdx ? "active" : "";
      return `<span class="method-step ${cls}" title="${step.label}">${step.icon} ${step.label}</span>`;
    }).join("");
  }

  function getDifficultyLabel(level) {
    if (level >= 3) return "🌟 Master Explorer";
    if (level === 2) return "🚀 Rising Explorer";
    return "🌱 Cadet Explorer";
  }

  function recordQuizAnswer(bookId, questionText, correct) {
    if (!window.CosmicProfiles) return;
    window.CosmicProfiles.updateActiveChild((child) => {
      child.quizHistory.unshift({
        ts: new Date().toISOString(),
        bookId,
        q: questionText.slice(0, 90),
        correct: !!correct
      });
      if (child.quizHistory.length > 100) child.quizHistory.length = 100;

      // Adaptive difficulty adjustment
      const recent = child.quizHistory.slice(0, 4);
      const recentCorrect = recent.filter((r) => r.correct).length;
      if (recent.length >= 3 && recentCorrect === recent.length) {
        child.difficultyLevel = Math.min(3, (child.difficultyLevel || 1) + 1);
      } else if (!correct) {
        child.difficultyLevel = Math.max(1, (child.difficultyLevel || 1) - 1);
        const topic = questionText.replace(/^[^\w]+/, "").slice(0, 65);
        if (topic && !child.revisionTopics.includes(topic)) {
          child.revisionTopics.unshift(topic);
          if (child.revisionTopics.length > 12) child.revisionTopics.length = 12;
        }
      } else if (correct) {
        const topic = questionText.replace(/^[^\w]+/, "").slice(0, 65);
        child.revisionTopics = child.revisionTopics.filter((t) => t !== topic);
      }
    });
  }

  function getQuizHint(item) {
    if (!item || !item.fact) return "Think about what you saw in the interactive space picture!";
    const clean = item.fact.replace(/^(Spot on!|Yes!|Right!|Correct!|Brilliant!|Awesome!|Super!|Jai Hind!)\s*/i, "");
    const words = clean.split(" ");
    return "💡 Cosmo Hint: " + words.slice(0, Math.min(12, words.length)).join(" ") + "...";
  }

  return {
    STEPS,
    renderMethodologyStrip,
    getDifficultyLabel,
    recordQuizAnswer,
    getQuizHint
  };
})();
