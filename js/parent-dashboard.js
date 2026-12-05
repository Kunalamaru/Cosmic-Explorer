/* =========================================================
   Cosmic Explorer 2.0 — PIN-Protected Parent Dashboard
   Child Management, Learning Analytics, Controls & JSON Backup
   ========================================================= */
window.CosmicParentDashboard = (function () {
  let unlocked = false;

  function formatMinutes(sec) {
    const m = Math.round((Number(sec) || 0) / 60);
    return m < 1 && sec > 0 ? "< 1 min" : `${m} min`;
  }

  function sumLast7Days(byDay) {
    let total = 0;
    const now = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const k = d.toISOString().slice(0, 10);
      total += (byDay && byDay[k]) || 0;
    }
    return total;
  }

  function open(container, api) {
    unlocked = false;
    render(container, api);
  }

  function render(container, api) {
    if (!unlocked) {
      container.innerHTML = `
        <h3 id="parent-title">🔒 Parent Dashboard</h3>
        <p class="modal-sub">Enter your 4-digit Parent PIN to manage child profiles, view learning analytics, and backup progress. (Default PIN: <strong>1234</strong>)</p>
        <input id="parent-pin-input" class="text-input" type="password" inputmode="numeric" maxlength="8" placeholder="Enter PIN..." style="max-width:220px;margin:0 auto 12px;display:block;" />
        <div id="parent-pin-err" style="color:#dc2626;font-size:0.85rem;font-weight:700;margin-bottom:10px;"></div>
        <button type="button" id="btn-unlock-parent" class="btn-primary">🔓 Unlock Dashboard</button>
      `;
      const pinInput = container.querySelector("#parent-pin-input");
      const errEl = container.querySelector("#parent-pin-err");
      const tryUnlock = () => {
        if (window.CosmicProfiles.verifyPin(pinInput.value)) {
          unlocked = true;
          if (api) api.sfx("sparkle");
          render(container, api);
        } else {
          errEl.textContent = "Incorrect PIN. Default is 1234.";
          if (api) api.sfx("wrong");
        }
      };
      container.querySelector("#btn-unlock-parent").addEventListener("click", tryUnlock);
      pinInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") tryUnlock();
      });
      pinInput.focus();
      return;
    }

    const parent = window.CosmicProfiles.getParent();
    const children = window.CosmicProfiles.getChildren();
    const active = window.CosmicProfiles.getActiveChild();
    const todayKey = new Date().toISOString().slice(0, 10);

    const todaySec = (active.learningTimeByDay && active.learningTimeByDay[todayKey]) || 0;
    const weekSec = sumLast7Days(active.learningTimeByDay);
    const totalQuiz = active.quizHistory.length;
    const correctQuiz = active.quizHistory.filter((q) => q.correct).length;
    const accuracy = totalQuiz ? Math.round((correctQuiz / totalQuiz) * 100) : 0;
    const labsDone = Object.keys((active.labState && active.labState.earned) || {}).length;
    const missionsDone = Object.keys(active.missionsCompleted || {}).length;

    container.innerHTML = `
      <div style="text-align:left;">
        <h3 id="parent-title">👨‍👩‍👦 Parent Dashboard &amp; Analytics</h3>

        <div class="parent-section">
          <h4>1. Child Profiles (Completely Isolated)</h4>
          <div class="part-row" style="margin:8px 0;">
            ${children
              .map(
                (c) => `
              <button type="button" class="part-btn ${c.id === active.id ? "active" : ""}" data-switch-child="${c.id}">
                ${c.avatar} ${c.name}
              </button>`
              )
              .join("")}
          </div>
          <div class="rocket-action-row" style="margin-top:8px;">
            <input id="new-child-name" class="text-input" type="text" maxlength="20" placeholder="Add child name..." style="margin:0;max-width:200px;text-align:left;" />
            <button type="button" id="btn-add-child" class="scene-btn active">+ Add Child</button>
            <button type="button" id="btn-reset-child" class="btn-danger-ghost">Reset ${active.name}</button>
            ${children.length > 1 ? `<button type="button" id="btn-del-child" class="btn-danger-ghost">Delete ${active.name}</button>` : ""}
          </div>
        </div>

        <div class="parent-section">
          <h4>2. Learning Analytics for ${active.avatar} ${active.name}</h4>
          <div class="world-metrics-grid" style="margin-top:8px;">
            <div class="metric-tile" style="background:#eef2ff;color:#182042;">
              <span class="metric-label" style="color:#4338ca;">Today / 7-Day Time</span>
              <span class="metric-value" style="color:#182042;font-size:1.15rem;">${formatMinutes(todaySec)} / ${formatMinutes(weekSec)}</span>
            </div>
            <div class="metric-tile" style="background:#ecfdf5;color:#065f46;">
              <span class="metric-label" style="color:#047857;">Quiz Accuracy</span>
              <span class="metric-value" style="color:#065f46;font-size:1.15rem;">${totalQuiz ? accuracy + "%" : "No quizzes yet"}</span>
            </div>
            <div class="metric-tile" style="background:#fffbeb;color:#92400e;">
              <span class="metric-label" style="color:#b45309;">Labs &amp; Missions</span>
              <span class="metric-value" style="color:#92400e;font-size:1.15rem;">${labsDone} Labs • ${missionsDone}/5 Missions</span>
            </div>
            <div class="metric-tile" style="background:#f5f3ff;color:#5b21b6;">
              <span class="metric-label" style="color:#6d28d9;">Vocabulary Learned</span>
              <span class="metric-value" style="color:#5b21b6;font-size:1.15rem;">${active.vocabulary.length} words</span>
            </div>
          </div>

          <p style="font-size:0.84rem;margin-top:8px;">
            <strong>Concepts Requiring Revision:</strong>
            ${active.revisionTopics.length ? active.revisionTopics.slice(0, 4).join(" • ") : "None! Doing great!"}
          </p>
          <p style="font-size:0.84rem;margin-top:4px;">
            <strong>Recent Vocabulary:</strong>
            ${active.vocabulary.length ? active.vocabulary.slice(-8).join(", ") : "Tap glowing words in any book to collect vocabulary."}
          </p>
        </div>

        <div class="parent-section">
          <h4>3. Parental Controls &amp; AI Safety</h4>
          <div class="rocket-action-row" style="margin-top:8px;">
            <label class="checkbox-label" style="color:#182042;">
              <input id="chk-parent-ai" type="checkbox" ${parent.aiEnabled ? "checked" : ""} />
              <span>Enable Cosmo AI Space Teacher</span>
            </label>
            <label style="font-size:0.82rem;font-weight:700;">
              Daily Limit (min):
              <input id="inp-daily-limit" type="number" min="10" max="180" value="${parent.dailyLimitMin || 45}" style="width:64px;padding:4px;border:1px solid #cbd5e1;border-radius:6px;" />
            </label>
            <label style="font-size:0.82rem;font-weight:700;">
              New PIN:
              <input id="inp-new-pin" type="password" maxlength="8" placeholder="4+ digits" style="width:88px;padding:4px;border:1px solid #cbd5e1;border-radius:6px;" />
            </label>
          </div>
          <div class="rocket-action-row" style="margin-top:8px;">
            <label style="font-size:0.82rem;font-weight:700;flex:1;min-width:240px;">
              Google Search AI Proxy URL (Cloudflare Worker):
              <input id="inp-ai-proxy" type="url" value="${parent.aiProxyUrl || ""}" placeholder="https://cosmo-ai.your-name.workers.dev" style="width:100%;padding:6px 8px;border:1px solid #cbd5e1;border-radius:8px;margin-top:4px;" />
            </label>
            <button type="button" id="btn-save-parent" class="scene-btn active" style="align-self:flex-end;">💾 Save Controls</button>
          </div>
        </div>

        <div class="parent-section">
          <h4>4. JSON Backup &amp; Restore</h4>
          <div class="rocket-action-row" style="margin-top:8px;">
            <button type="button" id="btn-export-json" class="btn-primary">⬇️ Download JSON Backup</button>
            <label class="scene-btn" style="cursor:pointer;">
              ⬆️ Restore JSON Backup
              <input id="inp-import-json" type="file" accept="application/json" style="display:none;" />
            </label>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll("[data-switch-child]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.CosmicProfiles.setActiveChild(btn.dataset.switchChild);
        if (api && typeof api.onProfileChanged === "function") api.onProfileChanged();
        render(container, api);
      });
    });

    container.querySelector("#btn-add-child").addEventListener("click", () => {
      const name = container.querySelector("#new-child-name").value.trim();
      if (!name) return;
      const avatars = ["🚀", "👩‍🚀", "🧑‍🚀", "🪐", "🌟"];
      window.CosmicProfiles.addChild(name, avatars[children.length % avatars.length]);
      if (api && typeof api.onProfileChanged === "function") api.onProfileChanged();
      if (api) api.showToast(`👩‍🚀 Added isolated profile for ${name}!`);
      render(container, api);
    });

    container.querySelector("#btn-reset-child").addEventListener("click", () => {
      if (confirm(`Reset progress ONLY for ${active.name}? Other children will NOT be affected.`)) {
        window.CosmicProfiles.resetChild(active.id);
        if (api && typeof api.onProfileChanged === "function") api.onProfileChanged();
        if (api) api.showToast(`🔄 Reset progress for ${active.name}.`);
        render(container, api);
      }
    });

    const delBtn = container.querySelector("#btn-del-child");
    if (delBtn) {
      delBtn.addEventListener("click", () => {
        if (confirm(`Delete child profile "${active.name}"?`)) {
          window.CosmicProfiles.deleteChild(active.id);
          if (api && typeof api.onProfileChanged === "function") api.onProfileChanged();
          render(container, api);
        }
      });
    }

    container.querySelector("#btn-save-parent").addEventListener("click", () => {
      const aiOn = container.querySelector("#chk-parent-ai").checked;
      const limit = Number(container.querySelector("#inp-daily-limit").value) || 45;
      const newPin = container.querySelector("#inp-new-pin").value.trim();
      const proxyUrl = container.querySelector("#inp-ai-proxy").value.trim();
      window.CosmicProfiles.updateParent((p) => {
        p.aiEnabled = aiOn;
        p.dailyLimitMin = Math.max(10, Math.min(180, limit));
        p.aiProxyUrl = proxyUrl;
        if (newPin.length >= 4) p.pin = newPin;
      });
      if (api) api.showToast("✅ Parent controls saved!");
      render(container, api);
    });

    container.querySelector("#btn-export-json").addEventListener("click", () => {
      window.CosmicStorage.exportJSON(window.CosmicProfiles.getRoot());
      if (api) api.showToast("⬇️ Backup JSON downloaded!");
    });

    container.querySelector("#inp-import-json").addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const imported = await window.CosmicStorage.importJSON(file);
        window.CosmicProfiles.replaceRoot(imported);
        if (api && typeof api.onProfileChanged === "function") api.onProfileChanged();
        if (api) api.showToast("✅ Family backup restored successfully!");
        render(container, api);
      } catch (err) {
        if (api) api.showToast("⚠️ " + err.message);
      }
    });
  }

  return { open };
})();
