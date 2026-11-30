/* =========================================================
   Cosmic Explorer — Interactive Canvas Scenes (Chapters 0–5)
   ========================================================= */
window.CosmicScenes = window.CosmicScenes || {};

(function () {
  // Shared background stars for canvas scenes
  function makeStars(count, w = 600, h = 440) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.8 + 0.5,
        phase: Math.random() * Math.PI * 2,
        speed: 1.5 + Math.random() * 2.5
      });
    }
    return arr;
  }

  function drawStarryBg(ctx, w, h, t, stars, topColor = "#060b24", bottomColor = "#131c4a") {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, topColor);
    bg.addColorStop(1, bottomColor);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    for (const s of stars) {
      const alpha = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      ctx.fillStyle = `rgba(255, 250, 225, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* =========================================================
     SCENE 0: MAGICAL ANIMATED COVER
     ========================================================= */
  window.CosmicScenes[0] = (function () {
    const stars = makeStars(85);
    let shootingStars = [];
    let sparkles = [];

    function spawnShootingStar(x, y) {
      shootingStars.push({
        x: x ?? Math.random() * 480 + 40,
        y: y ?? Math.random() * 140 + 20,
        vx: 320 + Math.random() * 140,
        vy: 120 + Math.random() * 80,
        life: 1
      });
      for (let i = 0; i < 12; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 40 + Math.random() * 90;
        sparkles.push({
          x: x ?? 300,
          y: y ?? 200,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 1,
          color: ["#ffd859", "#69f0ae", "#ff80ab", "#80d8ff"][i % 4]
        });
      }
    }

    return {
      init(helpers) {
        shootingStars = [];
        sparkles = [];
        helpers.setBadge("✨ Tap Space for Shooting Stars!");
        helpers.setControls([
          {
            label: "🌠 Launch Shooting Star",
            onClick: () => {
              spawnShootingStar(120 + Math.random() * 200, 70 + Math.random() * 120);
              helpers.sfx("sparkle");
            }
          },
          {
            label: "🚀 Start Adventure →",
            active: true,
            onClick: () => helpers.goNextChapter()
          }
        ]);
      },
      update(dt) {
        if (Math.random() < dt * 0.55) {
          spawnShootingStar(Math.random() * 350, Math.random() * 120 + 20);
        }
        shootingStars.forEach((s) => {
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.life -= dt * 0.85;
        });
        shootingStars = shootingStars.filter((s) => s.life > 0);

        sparkles.forEach((p) => {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.life -= dt * 1.4;
        });
        sparkles = sparkles.filter((p) => p.life > 0);
      },
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#060b29", "#1d1b5c");

        // Soft Nebula Glow
        const neb = ctx.createRadialGradient(440, 140, 20, 440, 140, 210);
        neb.addColorStop(0, "rgba(167, 102, 255, 0.34)");
        neb.addColorStop(1, "rgba(167, 102, 255, 0)");
        ctx.fillStyle = neb;
        ctx.fillRect(0, 0, w, h);

        // Ringed Planet in Background
        ctx.save();
        ctx.translate(470, 130);
        ctx.rotate(-0.28);
        ctx.strokeStyle = "rgba(255, 224, 140, 0.72)";
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.ellipse(0, 0, 76, 18, 0, Math.PI, Math.PI * 2);
        ctx.stroke();

        const pGrad = ctx.createRadialGradient(-16, -16, 6, 0, 0, 42);
        pGrad.addColorStop(0, "#ffe49e");
        pGrad.addColorStop(1, "#c97b3d");
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(0, 0, 40, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.ellipse(0, 0, 76, 18, 0, 0, Math.PI);
        ctx.stroke();
        ctx.restore();

        // Cute Earth peeking at bottom-left
        const eGrad = ctx.createRadialGradient(85, 365, 10, 100, 390, 95);
        eGrad.addColorStop(0, "#4ec8ff");
        eGrad.addColorStop(1, "#1b4fd6");
        ctx.fillStyle = eGrad;
        ctx.beginPath();
        ctx.arc(100, 395, 92, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#4cd97b";
        ctx.beginPath();
        ctx.ellipse(72, 360, 28, 18, -0.3, 0, Math.PI * 2);
        ctx.ellipse(130, 385, 24, 14, 0.4, 0, Math.PI * 2);
        ctx.fill();

        // Shooting Stars
        for (const s of shootingStars) {
          ctx.save();
          ctx.strokeStyle = `rgba(255, 236, 145, ${s.life})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.vx * 0.16, s.y - s.vy * 0.16);
          ctx.stroke();
          ctx.fillStyle = `rgba(255,255,255,${s.life})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Sparkles
        for (const p of sparkles) {
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        // Floating Hero Cartoon Rocket
        const bobY = Math.sin(t * 2.4) * 12;
        ctx.save();
        ctx.translate(295, 225 + bobY);
        ctx.rotate(-0.42 + Math.sin(t * 1.6) * 0.05);

        // Exhaust Flame
        const flameLen = 34 + Math.sin(t * 26) * 10;
        ctx.fillStyle = "#ff6b35";
        ctx.beginPath();
        ctx.moveTo(-16, 46);
        ctx.lineTo(16, 46);
        ctx.lineTo(0, 46 + flameLen);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#ffe066";
        ctx.beginPath();
        ctx.moveTo(-9, 46);
        ctx.lineTo(9, 46);
        ctx.lineTo(0, 46 + flameLen * 0.65);
        ctx.closePath();
        ctx.fill();

        // Fins
        ctx.fillStyle = "#ff4b72";
        ctx.beginPath();
        ctx.moveTo(-24, 15);
        ctx.lineTo(-44, 48);
        ctx.lineTo(-20, 42);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(24, 15);
        ctx.lineTo(44, 48);
        ctx.lineTo(20, 42);
        ctx.closePath();
        ctx.fill();

        // Rocket Body
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(0, -68);
        ctx.quadraticCurveTo(32, -22, 24, 46);
        ctx.lineTo(-24, 46);
        ctx.quadraticCurveTo(-32, -22, 0, -68);
        ctx.fill();

        // Nose Cone
        ctx.fillStyle = "#ff4b72";
        ctx.beginPath();
        ctx.moveTo(0, -68);
        ctx.quadraticCurveTo(18, -42, 19, -28);
        ctx.lineTo(-19, -28);
        ctx.quadraticCurveTo(-18, -42, 0, -68);
        ctx.fill();

        // Porthole Window
        ctx.fillStyle = "#38bdf8";
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, -2, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Window Glint
        ctx.fillStyle = "rgba(255,255,255,0.7)";
        ctx.beginPath();
        ctx.arc(-4, -6, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      },
      onPointerDown(x, y, helpers) {
        spawnShootingStar(x, y);
        helpers.sfx("sparkle");
      }
    };
  })();

  /* =========================================================
     SCENE 1: THE MIGHTY SUN (Solar Flares & 109-Earth Compare)
     ========================================================= */
  window.CosmicScenes[1] = (function () {
    const stars = makeStars(70);
    let flares = [];
    let compareMode = false;

    function triggerFlare(angle) {
      flares.push({
        angle: angle ?? Math.random() * Math.PI * 2,
        life: 1,
        maxLen: 75 + Math.random() * 45
      });
    }

    return {
      init(helpers) {
        flares = [];
        compareMode = false;
        const renderBtns = () => {
          helpers.setControls([
            {
              label: "🔥 Trigger Solar Flare!",
              onClick: () => {
                triggerFlare();
                helpers.sfx("sparkle");
                helpers.mascotSay("Whoa! Look at that giant fiery Solar Flare loop!", "cool");
              }
            },
            {
              label: compareMode ? "☀️ Back to Close-Up Sun" : "🌍 Compare 109 Earths",
              active: compareMode,
              onClick: () => {
                compareMode = !compareMode;
                helpers.sfx("pop");
                helpers.setBadge(
                  compareMode
                    ? "🌍 109 tiny Earths fit across the Sun!"
                    : "☀️ Surface Temp: 5,500°C!"
                );
                renderBtns();
              }
            }
          ]);
        };
        helpers.setBadge("☀️ Surface Temp: 5,500°C!");
        renderBtns();
      },
      update(dt) {
        flares.forEach((f) => {
          f.life -= dt * 0.55;
        });
        flares = flares.filter((f) => f.life > 0);
      },
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#0b061d", "#240d1e");

        const cx = w / 2;
        const cy = h / 2;
        const sunR = compareMode ? 148 : 112 + Math.sin(t * 2.6) * 3;

        // Outer Corona Halo
        const halo = ctx.createRadialGradient(cx, cy, sunR * 0.85, cx, cy, sunR * 1.75);
        halo.addColorStop(0, "rgba(255, 166, 0, 0.55)");
        halo.addColorStop(0.55, "rgba(255, 90, 0, 0.18)");
        halo.addColorStop(1, "rgba(255, 60, 0, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, cy, sunR * 1.75, 0, Math.PI * 2);
        ctx.fill();

        // Solar Flare Loops
        for (const f of flares) {
          const p = 1 - f.life;
          const arch = Math.sin(p * Math.PI) * f.maxLen;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(f.angle);
          ctx.strokeStyle = `rgba(255, 200, 60, ${f.life})`;
          ctx.lineWidth = 7 * f.life + 2;
          ctx.beginPath();
          ctx.moveTo(sunR - 6, -18);
          ctx.quadraticCurveTo(sunR + arch, 0, sunR - 6, 18);
          ctx.stroke();

          ctx.strokeStyle = `rgba(255, 255, 200, ${f.life})`;
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.restore();
        }

        // Main Sun Sphere
        const sGrad = ctx.createRadialGradient(cx - 28, cy - 28, 12, cx, cy, sunR);
        sGrad.addColorStop(0, "#fffbe0");
        sGrad.addColorStop(0.45, "#ffd43b");
        sGrad.addColorStop(0.85, "#ff7b00");
        sGrad.addColorStop(1, "#e63900");
        ctx.fillStyle = sGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, sunR, 0, Math.PI * 2);
        ctx.fill();

        // Animated Solar Swirls / Spots
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, sunR, 0, Math.PI * 2);
        ctx.clip();
        for (let i = 0; i < 8; i++) {
          const sx = cx + Math.cos(t * 0.45 + i * 1.1) * (sunR * 0.55);
          const sy = cy + Math.sin(t * 0.35 + i * 1.7) * (sunR * 0.52);
          ctx.fillStyle = "rgba(255, 100, 0, 0.25)";
          ctx.beginPath();
          ctx.arc(sx, sy, 16 + (i % 3) * 8, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Compare Mode: Line of Tiny Earths Across the Sun's Equator
        if (compareMode) {
          const earthDiam = (sunR * 2) / 36; // stylized beads representing 109 Earths
          const startX = cx - sunR + earthDiam / 2;
          for (let i = 0; i < 36; i++) {
            const ex = startX + i * earthDiam;
            ctx.fillStyle = "#38bdf8";
            ctx.beginPath();
            ctx.arc(ex, cy, earthDiam * 0.44, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#4ade80";
            ctx.beginPath();
            ctx.arc(ex - 0.8, cy - 0.5, earthDiam * 0.18, 0, Math.PI * 2);
            ctx.fill();
          }
          // Label Banner
          ctx.fillStyle = "rgba(10, 15, 40, 0.84)";
          ctx.fillRect(110, h - 54, 380, 36);
          ctx.strokeStyle = "#ffd859";
          ctx.lineWidth = 2;
          ctx.strokeRect(110, h - 54, 380, 36);
          ctx.fillStyle = "#ffffff";
          ctx.font = "700 15px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("109 Earths side-by-side = 1 Giant Sun!", cx, h - 31);
        }
      },
      onPointerDown(x, y, helpers) {
        const ang = Math.atan2(y - 220, x - 300);
        triggerFlare(ang);
        helpers.sfx("sparkle");
      }
    };
  })();

  /* =========================================================
     SCENE 2: 8-PLANET SOLAR SYSTEM
     ========================================================= */
  window.CosmicScenes[2] = (function () {
    const stars = makeStars(90);
    let paused = false;
    let simTime = 4.2;
    let selectedIdx = 2; // Earth selected initially
    let planetPositions = [];

    return {
      init(helpers) {
        paused = false;
        selectedIdx = 2;
        const planets = window.COSMIC_DATA.planets;

        const updateButtons = () => {
          helpers.setControls([
            {
              label: paused ? "▶ Resume Orbits" : "⏸ Pause to Tap Easily",
              active: paused,
              onClick: () => {
                paused = !paused;
                helpers.sfx("click");
                updateButtons();
              }
            },
            {
              label: "🔊 Hear Planet Fact",
              onClick: () => {
                const p = planets[selectedIdx];
                if (p) helpers.speak(p.fact);
              }
            }
          ]);
        };

        helpers.setBadge("🪐 Selected: Earth — Tap any planet!");
        updateButtons();
      },
      update(dt) {
        if (!paused) simTime += dt * 0.55;
      },
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#05091e", "#0e1740");
        const cx = w / 2;
        const cy = h / 2 + 4;
        const planets = window.COSMIC_DATA.planets;
        planetPositions = [];

        // Glowing Central Sun
        const sunG = ctx.createRadialGradient(cx, cy, 4, cx, cy, 34);
        sunG.addColorStop(0, "#fff9c4");
        sunG.addColorStop(0.6, "#ffb800");
        sunG.addColorStop(1, "rgba(255, 110, 0, 0)");
        ctx.fillStyle = sunG;
        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.fill();

        // Draw Orbits + Planets (scaled nicely into 600x440 ellipse)
        planets.forEach((p, idx) => {
          const rx = p.orbit * 0.98;
          const ry = p.orbit * 0.66;

          ctx.strokeStyle = idx === selectedIdx ? "rgba(255, 216, 89, 0.65)" : "rgba(180, 200, 255, 0.16)";
          ctx.lineWidth = idx === selectedIdx ? 2 : 1;
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();

          const angle = simTime * p.speed + idx * 1.15;
          const px = cx + Math.cos(angle) * rx;
          const py = cy + Math.sin(angle) * ry;
          const r = p.radius * 0.78;
          planetPositions.push({ idx, x: px, y: py, r });

          // Highlight ring around selected planet
          if (idx === selectedIdx) {
            ctx.strokeStyle = "#ffe066";
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(px, py, r + 7 + Math.sin(t * 6) * 2, 0, Math.PI * 2);
            ctx.stroke();
          }

          // Saturn's Ring
          if (p.hasRing) {
            ctx.save();
            ctx.translate(px, py);
            ctx.rotate(-0.3);
            ctx.strokeStyle = "rgba(255, 232, 165, 0.85)";
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.ellipse(0, 0, r * 1.9, r * 0.55, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }

          // Planet Sphere
          const g = ctx.createRadialGradient(px - r * 0.35, py - r * 0.35, 1, px, py, r);
          g.addColorStop(0, p.color);
          g.addColorStop(1, p.accent);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fill();

          // Planet Name Tag
          ctx.fillStyle = idx === selectedIdx ? "#ffe066" : "rgba(235, 242, 255, 0.82)";
          ctx.font = idx === selectedIdx ? "700 12px Fredoka, sans-serif" : "600 10px Nunito, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(p.name, px, py - r - 6);
        });

        // Selected Planet Fact Strip at Bottom
        const activeP = planets[selectedIdx];
        if (activeP) {
          ctx.fillStyle = "rgba(8, 15, 42, 0.86)";
          ctx.fillRect(14, h - 48, w - 28, 36);
          ctx.strokeStyle = "rgba(255, 216, 89, 0.55)";
          ctx.lineWidth = 1.5;
          ctx.strokeRect(14, h - 48, w - 28, 36);
          ctx.fillStyle = "#fff";
          ctx.font = "700 13px Nunito, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(`${activeP.name}: ${activeP.fact}`, w / 2, h - 25);
        }
      },
      onPointerDown(x, y, helpers) {
        const planets = window.COSMIC_DATA.planets;
        let best = null;
        let bestDist = Infinity;
        for (const p of planetPositions) {
          const d = Math.hypot(x - p.x, y - p.y);
          if (d < Math.max(26, p.r + 16) && d < bestDist) {
            bestDist = d;
            best = p;
          }
        }
        if (best) {
          selectedIdx = best.idx;
          const planet = planets[selectedIdx];
          helpers.sfx("sparkle");
          helpers.setBadge(`🪐 ${planet.name} selected!`);
          helpers.mascotSay(planet.fact, "curious");
          helpers.speak(planet.fact);
        }
      }
    };
  })();

  /* =========================================================
     SCENE 3: WONDERFUL EARTH (Day & Night + Glowing India Pin)
     ========================================================= */
  window.CosmicScenes[3] = (function () {
    const stars = makeStars(80);
    let rotation = 0.2; // Radians: 0 = India facing Sun (Noon)
    let autoSpin = true;

    return {
      init(helpers) {
        rotation = 0.15;
        autoSpin = true;
        const renderBtns = () => {
          helpers.setControls([
            {
              label: autoSpin ? "⏸ Pause Spin" : "▶ Spin Earth",
              active: autoSpin,
              onClick: () => {
                autoSpin = !autoSpin;
                helpers.sfx("click");
                renderBtns();
              }
            },
            {
              label: "☀️ Daytime in India",
              onClick: () => {
                autoSpin = false;
                rotation = -0.55;
                helpers.sfx("sparkle");
                helpers.mascotSay("Good afternoon, India! Our side of Earth is facing the bright Sun!", "happy");
                renderBtns();
              }
            },
            {
              label: "🌙 Nighttime in India",
              onClick: () => {
                autoSpin = false;
                rotation = 2.55;
                helpers.sfx("pop");
                helpers.mascotSay("Shhh! India spun into Earth's starry night shadow. Time for sweet dreams!", "curious");
                renderBtns();
              }
            }
          ]);
        };
        helpers.setBadge("🌍 Watch the glowing pin on India!");
        renderBtns();
      },
      update(dt) {
        if (autoSpin) rotation += dt * 0.65;
      },
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#050a22", "#101c45");

        // Warm Sunlight Beam Coming from the Left
        const sunBeam = ctx.createRadialGradient(0, h / 2, 10, 0, h / 2, 340);
        sunBeam.addColorStop(0, "rgba(255, 224, 102, 0.85)");
        sunBeam.addColorStop(0.35, "rgba(255, 184, 0, 0.22)");
        sunBeam.addColorStop(1, "rgba(255, 184, 0, 0)");
        ctx.fillStyle = sunBeam;
        ctx.fillRect(0, 0, w, h);

        // Glowing Sun Edge on Far Left
        ctx.fillStyle = "#ffd43b";
        ctx.beginPath();
        ctx.arc(-32, h / 2, 74, 0, Math.PI * 2);
        ctx.fill();

        const cx = 340;
        const cy = h / 2;
        const R = 122;

        // Soft Blue Atmosphere Glow
        const atmo = ctx.createRadialGradient(cx, cy, R - 4, cx, cy, R + 22);
        atmo.addColorStop(0, "rgba(78, 200, 255, 0.55)");
        atmo.addColorStop(1, "rgba(78, 200, 255, 0)");
        ctx.fillStyle = atmo;
        ctx.beginPath();
        ctx.arc(cx, cy, R + 22, 0, Math.PI * 2);
        ctx.fill();

        // Earth Ocean Sphere
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.clip();

        const ocean = ctx.createRadialGradient(cx - 48, cy - 35, 12, cx, cy, R * 1.25);
        ocean.addColorStop(0, "#4cc9ff");
        ocean.addColorStop(0.65, "#1d6fe2");
        ocean.addColorStop(1, "#0d2b6b");
        ctx.fillStyle = ocean;
        ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

        // Rotating Continents (stylized bands)
        const continents = [
          { lon: 0, lat: -8, rx: 32, ry: 40, name: "India" },
          { lon: 1.4, lat: -18, rx: 46, ry: 30 },
          { lon: 2.9, lat: 14, rx: 36, ry: 44 },
          { lon: 4.5, lat: -10, rx: 42, ry: 36 }
        ];

        let indiaPin = null;

        for (const c of continents) {
          const ang = rotation + c.lon;
          const xNorm = Math.sin(ang);
          const depth = Math.cos(ang); // > 0 means front-facing hemisphere
          if (depth > -0.25) {
            const px = cx + xNorm * (R * 0.84);
            const py = cy + c.lat;
            const scaleX = Math.max(0.18, Math.cos(ang * 0.5) * 0.5 + 0.5);
            ctx.fillStyle = "#3dd67d";
            ctx.beginPath();
            ctx.ellipse(px, py, c.rx * scaleX, c.ry, 0.15, 0, Math.PI * 2);
            ctx.fill();

            if (c.name === "India" && depth > 0) {
              indiaPin = { x: px, y: py + 6, isDay: px < cx + 10 };
            }
          }
        }

        // Fluffy Drifting Clouds
        ctx.fillStyle = "rgba(255,255,255,0.42)";
        for (let i = 0; i < 4; i++) {
          const cxCloud = cx + Math.sin(rotation * 1.25 + i * 1.6) * (R * 0.8);
          const cyCloud = cy - 55 + i * 36;
          ctx.beginPath();
          ctx.ellipse(cxCloud, cyCloud, 30, 9, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // Nighttime Shadow Terminator on Right Half of Earth
        const nightGrad = ctx.createLinearGradient(cx - 25, cy, cx + R, cy);
        nightGrad.addColorStop(0, "rgba(4, 10, 35, 0)");
        nightGrad.addColorStop(0.32, "rgba(4, 10, 35, 0.72)");
        nightGrad.addColorStop(1, "rgba(2, 6, 22, 0.9)");
        ctx.fillStyle = nightGrad;
        ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

        // Glowing India Pin & Label
        if (indiaPin) {
          ctx.fillStyle = "#ffb800";
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(indiaPin.x, indiaPin.y, 7 + Math.sin(t * 7) * 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#ffe88a";
          ctx.font = "700 13px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(indiaPin.isDay ? "🇮🇳 India (Day!)" : "🇮🇳 India (Night!)", indiaPin.x, indiaPin.y - 13);
        }

        ctx.restore();

        // Day & Night Labels
        ctx.font = "700 16px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "#ffe066";
        ctx.fillText("☀️ DAY", 155, 62);
        ctx.fillStyle = "#93c5fd";
        ctx.fillText("🌙 NIGHT", 505, 62);
      },
      onPointerDown(x, y, helpers) {
        rotation += 0.9;
        helpers.sfx("pop");
      }
    };
  })();

  /* =========================================================
     SCENE 4: THE MAGICAL MOON (5 Phases + Slow-Mo Moon Jump!)
     ========================================================= */
  window.CosmicScenes[4] = (function () {
    const stars = makeStars(80);
    const phases = [
      { name: "New Moon", shift: -1.1 },
      { name: "Crescent Moon", shift: -0.68 },
      { name: "Half Moon", shift: -0.05 },
      { name: "Gibbous Moon", shift: 0.65 },
      { name: "Full Moon", shift: 2.2 }
    ];
    let phaseIdx = 4;
    let jumpMode = false;
    let astroY = 0; // height above lunar ground
    let astroVy = 0;

    return {
      init(helpers) {
        phaseIdx = 4;
        jumpMode = false;
        astroY = 0;
        astroVy = 0;

        const renderBtns = () => {
          helpers.setControls([
            {
              label: `🌗 Phase: ${phases[phaseIdx].name}`,
              active: !jumpMode,
              onClick: () => {
                jumpMode = false;
                phaseIdx = (phaseIdx + 1) % phases.length;
                helpers.sfx("sparkle");
                helpers.setBadge(`🌙 ${phases[phaseIdx].name}`);
                renderBtns();
              }
            },
            {
              label: "🧑‍🚀 Moon Jump! (1/6 Gravity)",
              active: jumpMode,
              onClick: () => {
                jumpMode = true;
                astroVy = 260;
                helpers.sfx("boing");
                helpers.setBadge("🦘 Slow-Motion Low Gravity Jump!");
                helpers.mascotSay("Boing!! On the Moon you can jump 6 times higher than on Earth!", "excited");
                renderBtns();
              }
            }
          ]);
        };
        helpers.setBadge("🌙 Full Moon — Tap to cycle phases!");
        renderBtns();
      },
      update(dt) {
        if (jumpMode) {
          // Gentle Moon gravity (slow-motion hangtime)
          astroY += astroVy * dt;
          astroVy -= 190 * dt;
          if (astroY <= 0) {
            astroY = 0;
            astroVy = 0;
          }
        }
      },
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#05091d", "#141d46");

        if (!jumpMode) {
          // MOON PHASES VIEW
          const cx = w / 2;
          const cy = h / 2 - 8;
          const R = 112;

          // Subtle Moon Glow
          const glow = ctx.createRadialGradient(cx, cy, R * 0.8, cx, cy, R * 1.45);
          glow.addColorStop(0, "rgba(235, 240, 255, 0.25)");
          glow.addColorStop(1, "rgba(235, 240, 255, 0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(cx, cy, R * 1.45, 0, Math.PI * 2);
          ctx.fill();

          ctx.save();
          ctx.beginPath();
          ctx.arc(cx, cy, R, 0, Math.PI * 2);
          ctx.clip();

          // Lit Lunar Disk
          const mGrad = ctx.createRadialGradient(cx - 32, cy - 32, 10, cx, cy, R);
          mGrad.addColorStop(0, "#ffffff");
          mGrad.addColorStop(0.75, "#d8dee9");
          mGrad.addColorStop(1, "#a7b1c4");
          ctx.fillStyle = mGrad;
          ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

          // Lunar Craters
          const craters = [
            [-40, -30, 22], [35, -45, 16], [42, 22, 26],
            [-28, 42, 18], [4, 2, 14], [-60, 15, 13]
          ];
          for (const [dx, dy, cr] of craters) {
            ctx.fillStyle = "rgba(130, 142, 166, 0.42)";
            ctx.beginPath();
            ctx.arc(cx + dx, cy + dy, cr, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }

          // Phase Shadow Mask
          const sh = phases[phaseIdx].shift;
          if (sh < 2) {
            ctx.fillStyle = "rgba(8, 12, 34, 0.92)";
            ctx.beginPath();
            ctx.arc(cx + sh * R * 1.05, cy, R * 1.04, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();

          // Phase Label
          ctx.fillStyle = "#ffe066";
          ctx.font = "700 20px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(phases[phaseIdx].name, cx, h - 34);
        } else {
          // MOON JUMP PLAYGROUND VIEW
          // Small Earth shining in the Moon's sky
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath();
          ctx.arc(490, 92, 34, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#4ade80";
          ctx.beginPath();
          ctx.ellipse(485, 86, 14, 9, -0.3, 0, Math.PI * 2);
          ctx.fill();

          // Dusty Lunar Horizon
          ctx.fillStyle = "#c9d1e0";
          ctx.beginPath();
          ctx.ellipse(w / 2, h + 65, 420, 145, 0, Math.PI, Math.PI * 2);
          ctx.fill();

          // Surface Craters
          ctx.fillStyle = "#a3aec2";
          ctx.beginPath();
          ctx.ellipse(150, 385, 38, 11, 0, 0, Math.PI * 2);
          ctx.ellipse(455, 392, 46, 13, 0, 0, Math.PI * 2);
          ctx.fill();

          // Height Meter on Left
          const feet = ((astroY / 180) * 6).toFixed(1);
          ctx.fillStyle = "rgba(255,255,255,0.22)";
          ctx.fillRect(36, 130, 8, 220);
          const markerY = 350 - Math.min(210, astroY * 1.15);
          ctx.fillStyle = "#ffe066";
          ctx.beginPath();
          ctx.arc(40, markerY, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.font = "700 14px Fredoka, sans-serif";
          ctx.textAlign = "left";
          ctx.fillText(`${feet} ft high!`, 56, markerY + 5);

          // Cute Bouncing Astronaut
          const ax = w / 2;
          const ay = 342 - astroY;

          // Shadow on lunar dust
          const shScale = Math.max(0.35, 1 - astroY / 260);
          ctx.fillStyle = "rgba(30, 40, 70, 0.35)";
          ctx.beginPath();
          ctx.ellipse(ax, 368, 28 * shScale, 7 * shScale, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.save();
          ctx.translate(ax, ay);
          // Backpack
          ctx.fillStyle = "#cbd5e1";
          ctx.fillRect(-20, -24, 40, 26);
          // Suit Body
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.roundRect(-15, -26, 30, 34, 9);
          ctx.fill();
          // Legs
          const legSpread = astroY > 5 ? 7 : 0;
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 8;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-7, 8);
          ctx.lineTo(-10 - legSpread, 24);
          ctx.moveTo(7, 8);
          ctx.lineTo(10 + legSpread, 24);
          ctx.stroke();
          // Helmet
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(0, -40, 17, 0, Math.PI * 2);
          ctx.fill();
          // Gold Visor
          ctx.fillStyle = "#ffb800";
          ctx.beginPath();
          ctx.ellipse(0, -40, 12, 9, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      },
      onPointerDown(x, y, helpers) {
        if (jumpMode) {
          astroVy = 260;
          helpers.sfx("boing");
        } else {
          phaseIdx = (phaseIdx + 1) % phases.length;
          helpers.sfx("sparkle");
          helpers.setBadge(`🌙 ${phases[phaseIdx].name}`);
        }
      }
    };
  })();

  /* =========================================================
     SCENE 5: MIGHTY SPACE ROCKETS (3-2-1 Countdown & Launch!)
     ========================================================= */
  window.CosmicScenes[5] = (function () {
    const stars = makeStars(95);
    let state = "ready"; // ready | countdown | flying | orbit
    let countNum = 3;
    let altitude = 0; // 0 to 100
    let smoke = [];
    let timers = [];

    function clearTimers() {
      timers.forEach((id) => clearTimeout(id));
      timers = [];
    }

    return {
      init(helpers) {
        clearTimers();
        state = "ready";
        altitude = 0;
        smoke = [];
        countNum = 3;

        const startLaunch = () => {
          if (state === "countdown" || state === "flying") return;
          clearTimers();
          state = "countdown";
          altitude = 0;
          smoke = [];
          countNum = 3;
          helpers.setBadge("🔊 Countdown: 3...");
          helpers.speak("Three!");
          helpers.sfx("pop");

          timers.push(setTimeout(() => {
            countNum = 2;
            helpers.setBadge("🔊 Countdown: 2...");
            helpers.speak("Two!");
            helpers.sfx("pop");
          }, 950));

          timers.push(setTimeout(() => {
            countNum = 1;
            helpers.setBadge("🔊 Countdown: 1...");
            helpers.speak("One!");
            helpers.sfx("pop");
          }, 1900));

          timers.push(setTimeout(() => {
            state = "flying";
            helpers.setBadge("🚀 BLAST OFF!!");
            helpers.speak("Blast off into space!");
            helpers.sfx("rocket");
            helpers.mascotCheer("Woohoo!! Look at that mighty rocket roar into space!");
          }, 2850));
        };

        const resetPad = () => {
          clearTimers();
          state = "ready";
          altitude = 0;
          smoke = [];
          helpers.setBadge("🚀 Ready on the Launch Pad!");
          helpers.sfx("click");
        };

        helpers.setBadge("🚀 Ready on the Launch Pad!");
        helpers.setControls([
          { label: "🔥 3-2-1 Launch Rocket!", active: true, onClick: startLaunch },
          { label: "🔄 Back to Launch Pad", onClick: resetPad }
        ]);
      },
      cleanup() {
        clearTimers();
      },
      update(dt) {
        if (state === "flying") {
          altitude = Math.min(100, altitude + dt * 21);
          // Spawn fiery smoke puffs
          for (let i = 0; i < 3; i++) {
            smoke.push({
              x: 300 + (Math.random() - 0.5) * 34,
              y: 320 + Math.random() * 14,
              vx: (Math.random() - 0.5) * 70,
              vy: 90 + Math.random() * 80,
              r: 10 + Math.random() * 16,
              life: 1
            });
          }
          if (altitude >= 100) {
            state = "orbit";
          }
        }
        smoke.forEach((p) => {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.r += dt * 28;
          p.life -= dt * 1.1;
        });
        smoke = smoke.filter((p) => p.life > 0);
      },
      draw(ctx, w, h, t) {
        // Sky transitions smoothly from bright blue to deep starry space!
        const spaceMix = Math.min(1, altitude / 75);
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, spaceMix > 0.45 ? "#050920" : "#1d6fe2");
        sky.addColorStop(1, spaceMix > 0.7 ? "#111b48" : "#87cefa");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        // Stars fade in as rocket climbs high
        if (spaceMix > 0.15) {
          ctx.save();
          ctx.globalAlpha = spaceMix;
          for (const s of stars) {
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // Launch Pad Ground scrolls downward during lift-off
        const groundOffset = altitude * 5.2;
        if (groundOffset < 260) {
          ctx.fillStyle = "#2b7a4b";
          ctx.fillRect(0, 355 + groundOffset, w, 120);
          ctx.fillStyle = "#64748b";
          ctx.fillRect(215, 345 + groundOffset, 170, 22);
          // Launch Tower
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 4;
          ctx.strokeRect(218, 210 + groundOffset, 26, 138);
        }

        // Smoke Clouds
        for (const p of smoke) {
          ctx.fillStyle = `rgba(245, 245, 250, ${p.life * 0.85})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Rocket Position & Vibration
        const shakeX = state === "flying" ? (Math.random() - 0.5) * 4 : 0;
        const rocketY = state === "ready" || state === "countdown" ? 265 : 265 - Math.min(85, altitude * 1.1);

        ctx.save();
        ctx.translate(300 + shakeX, rocketY);

        // Engine Fire during flight
        if (state === "flying" || state === "orbit") {
          const fl = state === "flying" ? 54 + Math.sin(t * 32) * 14 : 24 + Math.sin(t * 16) * 6;
          ctx.fillStyle = "#ff5e00";
          ctx.beginPath();
          ctx.moveTo(-18, 72);
          ctx.lineTo(18, 72);
          ctx.lineTo(0, 72 + fl);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = "#fff176";
          ctx.beginPath();
          ctx.moveTo(-10, 72);
          ctx.lineTo(10, 72);
          ctx.lineTo(0, 72 + fl * 0.65);
          ctx.closePath();
          ctx.fill();
        }

        // Side Boosters (separate cleanly after altitude 55!)
        const sep = altitude > 55 ? (altitude - 55) * 2.2 : 0;
        ctx.fillStyle = "#e2e8f0";
        ctx.fillRect(-36 - sep, 10 + sep * 0.7, 14, 58);
        ctx.fillRect(22 + sep, 10 + sep * 0.7, 14, 58);
        ctx.fillStyle = "#ff7b00";
        ctx.beginPath();
        ctx.moveTo(-29 - sep, -4 + sep * 0.7);
        ctx.lineTo(-22 - sep, 10 + sep * 0.7);
        ctx.lineTo(-36 - sep, 10 + sep * 0.7);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(29 + sep, -4 + sep * 0.7);
        ctx.lineTo(36 + sep, 10 + sep * 0.7);
        ctx.lineTo(22 + sep, 10 + sep * 0.7);
        ctx.fill();

        // Main Rocket Core
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.roundRect(-20, -45, 40, 118, 8);
        ctx.fill();

        // Nose Cone
        ctx.fillStyle = "#ff6b35";
        ctx.beginPath();
        ctx.moveTo(0, -86);
        ctx.quadraticCurveTo(20, -56, 20, -40);
        ctx.lineTo(-20, -40);
        ctx.quadraticCurveTo(-20, -56, 0, -86);
        ctx.fill();

        // Indian Tricolour Band on Rocket
        ctx.fillStyle = "#ff9933";
        ctx.fillRect(-20, -24, 40, 6);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(-20, -18, 40, 6);
        ctx.fillStyle = "#138808";
        ctx.fillRect(-20, -12, 40, 6);

        // Window
        ctx.fillStyle = "#38bdf8";
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 10, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.restore();

        // Big Countdown Number Overlay
        if (state === "countdown") {
          ctx.fillStyle = "#ffe066";
          ctx.font = "700 84px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(String(countNum), 300, 140);
        }

        // Altitude Meter
        ctx.fillStyle = "rgba(8, 15, 42, 0.75)";
        ctx.fillRect(14, h - 42, 178, 28);
        ctx.fillStyle = "#ffe066";
        ctx.font = "700 13px Fredoka, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(`Altitude: ${Math.round(altitude)} km ${altitude >= 100 ? "✨ SPACE!" : ""}`, 24, h - 23);
      },
      onPointerDown(x, y, helpers) {
        if (state === "ready") {
          const btn = document.querySelector("#scene-controls .scene-btn");
          if (btn) btn.click();
        }
      }
    };
  })();
})();