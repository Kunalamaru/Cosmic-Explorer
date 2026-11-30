/* =========================================================
   Cosmic Explorer — Cosmo the Space Pup (Reactive Mascot)
   ========================================================= */
window.CosmicMascot = (function () {
  let elAvatar = null;
  let elBtn = null;
  let elBubble = null;
  let elText = null;
  let bubbleTimer = null;
  let currentMood = "happy";
  let currentTip = "Namaste, Space Explorer! Tap me anytime for a cosmic tip!";

  function buildSvg(mood) {
    const isCool = mood === "cool";
    const isExcited = mood === "excited";
    const isCurious = mood === "curious";
    const isProud = mood === "proud";

    // Eyes change by mood
    let eyesSvg = `
      <circle cx="38" cy="48" r="4.6" fill="#182042" />
      <circle cx="62" cy="48" r="4.6" fill="#182042" />
      <circle cx="39.6" cy="46.4" r="1.7" fill="#ffffff" />
      <circle cx="63.6" cy="46.4" r="1.7" fill="#ffffff" />
    `;

    if (isCool) {
      // Space Sunglasses for The Sun chapter
      eyesSvg = `
        <rect x="27" y="42" width="20" height="12" rx="4" fill="#111833" stroke="#ffb800" stroke-width="2" />
        <rect x="53" y="42" width="20" height="12" rx="4" fill="#111833" stroke="#ffb800" stroke-width="2" />
        <line x1="47" y1="47" x2="53" y2="47" stroke="#ffb800" stroke-width="2.5" />
        <line x1="30" y1="45" x2="36" y2="51" stroke="rgba(255,255,255,0.45)" stroke-width="2" />
        <line x1="56" y1="45" x2="62" y2="51" stroke="rgba(255,255,255,0.45)" stroke-width="2" />
      `;
    } else if (isExcited) {
      // Starry sparkle eyes
      eyesSvg = `
        <circle cx="38" cy="48" r="5.5" fill="#182042" />
        <circle cx="62" cy="48" r="5.5" fill="#182042" />
        <path d="M38 43.5 L39.2 46.8 L42.5 48 L39.2 49.2 L38 52.5 L36.8 49.2 L33.5 48 L36.8 46.8 Z" fill="#ffe066" />
        <path d="M62 43.5 L63.2 46.8 L66.5 48 L63.2 49.2 L62 52.5 L60.8 49.2 L57.5 48 L60.8 46.8 Z" fill="#ffe066" />
      `;
    } else if (isCurious) {
      // One eyebrow raised
      eyesSvg += `
        <path d="M32 39 Q38 35 44 39" fill="none" stroke="#8a5226" stroke-width="2.4" stroke-linecap="round" />
        <path d="M56 37 Q62 32 68 37" fill="none" stroke="#8a5226" stroke-width="2.4" stroke-linecap="round" />
      `;
    }

    // Mouth changes by mood
    let mouthSvg = `<path d="M43 61 Q50 67 57 61" fill="none" stroke="#182042" stroke-width="2.6" stroke-linecap="round" />`;
    if (isExcited || isProud) {
      mouthSvg = `
        <path d="M42 59 Q50 70 58 59 Z" fill="#ff5d7a" stroke="#182042" stroke-width="2" />
        <ellipse cx="50" cy="64" rx="4" ry="2.2" fill="#ff9eb0" />
      `;
    } else if (isCurious) {
      mouthSvg = `<circle cx="50" cy="63" r="3.4" fill="#ff6b8b" stroke="#182042" stroke-width="2" />`;
    }

    // Collar badge (Indian tricolour star when proud / ISRO chapter, golden star otherwise)
    const collarBadge = isProud
      ? `
        <rect x="41" y="79" width="18" height="4" rx="1" fill="#ff9933" />
        <rect x="41" y="83" width="18" height="4" rx="1" fill="#ffffff" />
        <rect x="41" y="87" width="18" height="4" rx="1" fill="#138808" />
        <circle cx="50" cy="85" r="1.6" fill="#1e3a8a" />
      `
      : `<circle cx="50" cy="85" r="5" fill="#ffb800" stroke="#fff3c4" stroke-width="1.6" />`;

    return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="helmetGlass" cx="35%" cy="28%" r="70%">
            <stop offset="0%" stop-color="rgba(255,255,255,0.42)" />
            <stop offset="65%" stop-color="rgba(130,190,255,0.14)" />
            <stop offset="100%" stop-color="rgba(80,140,255,0.34)" />
          </radialGradient>
        </defs>

        <!-- Antenna -->
        <line x1="50" y1="8" x2="50" y2="17" stroke="#ffd54f" stroke-width="3" stroke-linecap="round" />
        <circle cx="50" cy="7" r="4" fill="#00e5d1" />

        <!-- Spacesuit Shoulders -->
        <path d="M22 92 Q24 76 50 76 Q76 76 78 92 Z" fill="#f4f7ff" stroke="#4f46e5" stroke-width="2.5" />
        ${collarBadge}

        <!-- Floppy Pup Ears -->
        <ellipse cx="22" cy="49" rx="9" ry="16" transform="rotate(14 22 49)" fill="#c97b3b" stroke="#8a5226" stroke-width="2" />
        <ellipse cx="78" cy="49" rx="9" ry="16" transform="rotate(-14 78 49)" fill="#c97b3b" stroke="#8a5226" stroke-width="2" />

        <!-- Pup Head -->
        <circle cx="50" cy="51" r="24" fill="#f2b26e" stroke="#b97233" stroke-width="2" />

        <!-- Cute Forehead Patch -->
        <ellipse cx="38" cy="44" rx="10" ry="8" fill="#d98b44" opacity="0.55" />

        <!-- Snout -->
        <ellipse cx="50" cy="59" rx="12" ry="9" fill="#fff4e0" />
        <ellipse cx="50" cy="55" rx="4.5" ry="3.2" fill="#24223a" />

        <!-- Rosy Cheeks -->
        <circle cx="31" cy="56" r="3.6" fill="#ff8fa3" opacity="0.55" />
        <circle cx="69" cy="56" r="3.6" fill="#ff8fa3" opacity="0.55" />

        ${eyesSvg}
        ${mouthSvg}

        <!-- Glass Astronaut Helmet Dome -->
        <circle cx="50" cy="50" r="34" fill="url(#helmetGlass)" stroke="#c7d8ff" stroke-width="3" />
        <path d="M27 33 Q34 23 47 22" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="3.2" stroke-linecap="round" />
        <circle cx="24" cy="40" r="2.2" fill="rgba(255,255,255,0.75)" />
      </svg>
    `;
  }

  function render() {
    if (elAvatar) {
      elAvatar.innerHTML = buildSvg(currentMood);
    }
  }

  function say(text, durationMs = 5200) {
    if (!elBubble || !elText) return;
    elText.textContent = text;
    elBubble.classList.remove("hidden");
    if (bubbleTimer) clearTimeout(bubbleTimer);
    if (durationMs > 0) {
      bubbleTimer = setTimeout(() => {
        elBubble.classList.add("hidden");
      }, durationMs);
    }
  }

  function hideBubble() {
    if (bubbleTimer) clearTimeout(bubbleTimer);
    if (elBubble) elBubble.classList.add("hidden");
  }

  function setMood(mood) {
    currentMood = mood || "happy";
    render();
  }

  function setChapterGuide(mood, tipText) {
    currentMood = mood || "happy";
    currentTip = tipText || currentTip;
    render();
    say(currentTip, 5500);
  }

  function setTalking(active) {
    if (!elBtn) return;
    elBtn.classList.toggle("talking", !!active);
  }

  function cheer(message) {
    if (!elBtn) return;
    const prevMood = currentMood;
    setMood("excited");
    elBtn.classList.remove("cheering");
    void elBtn.offsetWidth; // restart CSS animation
    elBtn.classList.add("cheering");
    if (message) say(message, 4600);
    setTimeout(() => {
      elBtn.classList.remove("cheering");
      setMood(prevMood);
    }, 1500);
  }

  function init(onTap) {
    elAvatar = document.getElementById("mascot-avatar");
    elBtn = document.getElementById("mascot-btn");
    elBubble = document.getElementById("mascot-bubble");
    elText = document.getElementById("mascot-text");
    render();

    if (elBtn) {
      elBtn.addEventListener("click", () => {
        say(currentTip, 6000);
        if (typeof onTap === "function") onTap(currentTip);
      });
    }
  }

  return {
    init,
    setMood,
    setChapterGuide,
    say,
    hideBubble,
    setTalking,
    cheer
  };
})();