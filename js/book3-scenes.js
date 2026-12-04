/* =========================================================
   Cosmic Explorer — Book 3 Interactive Canvas Scenes (Ch 0–6)
   (Backtested & Corrected Edition)
   ========================================================= */
window.COSMIC_BOOK_SCENES = window.COSMIC_BOOK_SCENES || {};

window.COSMIC_BOOK_SCENES.book3 = (function () {
  function makeStars(count, w = 600, h = 440) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.7 + 0.5,
        phase: Math.random() * Math.PI * 2,
        speed: 1.3 + Math.random() * 2.5
      });
    }
    return arr;
  }

  function drawStarryBg(ctx, w, h, t, stars, topColor = "#05061a", bottomColor = "#170e38") {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, topColor);
    bg.addColorStop(1, bottomColor);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    for (const s of stars) {
      const a = 0.32 + 0.68 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      ctx.fillStyle = `rgba(255, 248, 232, ${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawHexagon(ctx, cx, cy, r) {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const ang = (Math.PI / 3) * i - Math.PI / 6;
      const hx = cx + Math.cos(ang) * r;
      const hy = cy + Math.sin(ang) * r;
      if (i === 0) ctx.moveTo(hx, hy);
      else ctx.lineTo(hx, hy);
    }
    ctx.closePath();
  }

  const scenes = {};

  /* =========================================================
     SCENE 0: BOOK 3 ANIMATED COVER (Deep Space Nebula Portal)
     ========================================================= */
  scenes[0] = (function () {
    const stars = makeStars(110);
    let bursts = [];

    function spawnBurst(x, y) {
      const palette = ["#c084fc", "#38bdf8", "#f472b6", "#ffe066", "#34d399"];
      const col = palette[Math.floor(Math.random() * palette.length)];
      bursts.push({ x, y, r: 12, color: col, life: 1 });
      for (let i = 0; i < 10; i++) {
        const ang = (Math.PI * 2 * i) / 10 + Math.random() * 0.3;
        bursts.push({
          x,
          y,
          vx: Math.cos(ang) * (55 + Math.random() * 75),
          vy: Math.sin(ang) * (55 + Math.random() * 75),
          isSpark: true,
          color: col,
          life: 1
        });
      }
    }

    return {
      init(helpers) {
        bursts = [];
        helpers.setBadge("🌌 Tap anywhere to spark glowing Nebula Clouds!");
        helpers.setControls([
          {
            label: "✨ Spark Baby Stars",
            onClick: () => {
              spawnBurst(140 + Math.random() * 320, 90 + Math.random() * 240);
              helpers.sfx("sparkle");
            }
          },
          {
            label: "🌠 Start Book 3 →",
            active: true,
            onClick: () => helpers.goNextChapter()
          }
        ]);
      },
      update(dt) {
        bursts.forEach((b) => {
          if (b.isSpark) {
            b.x += b.vx * dt;
            b.y += b.vy * dt;
            b.life -= dt * 1.1;
          } else {
            b.r += dt * 75;
            b.life -= dt * 0.7;
          }
        });
        bursts = bursts.filter((b) => b.life > 0);
      },
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#050414", "#1b0d3d");

        const clouds = [
          { x: 165, y: 170, r: 165, c: "rgba(168, 85, 247, 0.32)" },
          { x: 435, y: 270, r: 185, c: "rgba(56, 189, 248, 0.28)" },
          { x: 315, y: 140, r: 145, c: "rgba(244, 114, 182, 0.25)" }
        ];
        for (const cl of clouds) {
          const g = ctx.createRadialGradient(
            cl.x + Math.sin(t * 0.7) * 14,
            cl.y + Math.cos(t * 0.6) * 10,
            10,
            cl.x,
            cl.y,
            cl.r
          );
          g.addColorStop(0, cl.c);
          g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        }

        ctx.save();
        ctx.translate(300, 220);
        ctx.rotate(t * 0.22);
        for (let arm = 0; arm < 3; arm++) {
          const baseAng = (Math.PI * 2 * arm) / 3;
          for (let i = 0; i < 42; i++) {
            const frac = i / 42;
            const ang = baseAng + frac * 3.1;
            const dist = 10 + frac * 128;
            const px = Math.cos(ang) * dist;
            const py = Math.sin(ang) * dist * 0.64;
            ctx.fillStyle =
              i % 3 === 0
                ? `rgba(192, 132, 252, ${1 - frac * 0.75})`
                : `rgba(125, 211, 252, ${1 - frac * 0.75})`;
            ctx.beginPath();
            ctx.arc(px, py, 3.2 - frac * 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        const core = ctx.createRadialGradient(0, 0, 2, 0, 0, 42);
        core.addColorStop(0, "#fffbe6");
        core.addColorStop(0.5, "rgba(255, 200, 120, 0.65)");
        core.addColorStop(1, "rgba(168, 85, 247, 0)");
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.arc(0, 0, 42, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        for (const b of bursts) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, b.life);
          if (b.isSpark) {
            ctx.fillStyle = b.color;
            ctx.beginPath();
            ctx.arc(b.x, b.y, 3.4, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.strokeStyle = b.color;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
        }
      },
      onPointerDown(x, y, helpers) {
        spawnBurst(x, y);
        helpers.sfx("sparkle");
      }
    };
  })();

  /* =========================================================
     SCENE 1: BIRTH & LIFE OF A STAR (Sun Path vs. Supernova!)
     ========================================================= */
  scenes[1] = (function () {
    const stars = makeStars(85);
    const paths = {
      sun: [
        { name: "1. Stellar Nebula", desc: "Gravity squeezes glowing gas & dust together!" },
        { name: "2. Yellow Star (Like Our Sun)", desc: "Shines steadily for ~10 billion calm years!" },
        { name: "3. Giant Red Giant", desc: "Puffs up huge and glows bright orange-red!" },
        { name: "4. Sparkling White Dwarf", desc: "Outer cloud drifts away, leaving a tiny glowing core!" }
      ],
      massive: [
        { name: "1. Giant Nebula", desc: "A huge dense cosmic cloud collapses rapidly!" },
        { name: "2. Blazing Blue Supergiant", desc: "Burns super hot, bright blue, and fast!" },
        { name: "3. Colossal Red Supergiant", desc: "Swells hundreds of times wider than our Sun!" },
        { name: "4. BOOM! SUPERNOVA!", desc: "Titanic explosion scattering gold, iron & oxygen across space!" }
      ]
    };

    let pathType = "sun";
    let stage = 0;
    let blastParticles = [];

    function spawnSupernova() {
      blastParticles = [];
      const colors = ["#fffbe6", "#ffe066", "#ff7b00", "#f472b6", "#38bdf8", "#c084fc"];
      for (let i = 0; i < 65; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 40 + Math.random() * 195;
        blastParticles.push({
          x: 300,
          y: 205,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: 2.5 + Math.random() * 4.5,
          color: colors[i % colors.length],
          life: 1
        });
      }
    }

    return {
      init(helpers) {
        pathType = "sun";
        stage = 0;
        blastParticles = [];

        const renderBtns = () => {
          const cur = paths[pathType][stage];
          helpers.setBadge(`⭐ ${cur.name}`);
          helpers.setControls([
            {
              label: "☀️ Sun-Sized Star",
              active: pathType === "sun",
              onClick: () => {
                pathType = "sun";
                stage = 0;
                blastParticles = [];
                helpers.sfx("click");
                renderBtns();
              }
            },
            {
              label: "💥 Super-Heavy Star",
              active: pathType === "massive",
              onClick: () => {
                pathType = "massive";
                stage = 0;
                blastParticles = [];
                helpers.sfx("click");
                renderBtns();
              }
            },
            {
              label: stage < 3 ? "⏩ Next Life Stage" : "🔄 Reborn From Nebula",
              active: true,
              onClick: () => {
                stage = (stage + 1) % 4;
                if (pathType === "massive" && stage === 3) {
                  spawnSupernova();
                  helpers.sfx("rocket");
                  helpers.mascotCheer("KABOOM!! That Supernova just made brand-new gold and iron for future planets!");
                } else {
                  helpers.sfx("sparkle");
                }
                renderBtns();
              }
            }
          ]);
        };

        renderBtns();
        this._renderBtns = renderBtns;
      },
      update(dt) {
        blastParticles.forEach((p) => {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vx *= 0.985;
          p.vy *= 0.985;
          p.life -= dt * 0.28;
        });
        blastParticles = blastParticles.filter((p) => p.life > 0);
        if (pathType === "massive" && stage === 3 && blastParticles.length < 8) {
          spawnSupernova();
        }
      },
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#050618", "#180f36");
        const cx = 300;
        const cy = 205;

        if (stage === 0) {
          for (let i = 0; i < 6; i++) {
            const ang = t * 0.6 + i * 1.05;
            const ox = Math.cos(ang) * 42;
            const oy = Math.sin(ang) * 28;
            const ng = ctx.createRadialGradient(cx + ox, cy + oy, 6, cx + ox, cy + oy, 85);
            ng.addColorStop(0, i % 2 === 0 ? "rgba(192, 132, 252, 0.55)" : "rgba(56, 189, 248, 0.5)");
            ng.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = ng;
            ctx.beginPath();
            ctx.arc(cx + ox, cy + oy, 85, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = "#fff9c4";
          ctx.beginPath();
          ctx.arc(cx, cy, 12 + Math.sin(t * 6) * 3, 0, Math.PI * 2);
          ctx.fill();
        } else if (stage === 1) {
          const isMassive = pathType === "massive";
          const r = isMassive ? 78 : 54;
          const halo = ctx.createRadialGradient(cx, cy, r * 0.7, cx, cy, r * 1.9);
          halo.addColorStop(0, isMassive ? "rgba(96, 165, 250, 0.7)" : "rgba(255, 200, 60, 0.65)");
          halo.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(cx, cy, r * 1.9, 0, Math.PI * 2);
          ctx.fill();

          const g = ctx.createRadialGradient(cx - 18, cy - 18, 6, cx, cy, r);
          if (isMassive) {
            g.addColorStop(0, "#ffffff");
            g.addColorStop(0.5, "#60a5fa");
            g.addColorStop(1, "#1d4ed8");
          } else {
            g.addColorStop(0, "#fffde0");
            g.addColorStop(0.55, "#ffd43b");
            g.addColorStop(1, "#ff8800");
          }
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(cx, cy, r + Math.sin(t * 4) * 2, 0, Math.PI * 2);
          ctx.fill();
        } else if (stage === 2) {
          const r = pathType === "massive" ? 132 : 106;
          const halo = ctx.createRadialGradient(cx, cy, r * 0.75, cx, cy, r * 1.45);
          halo.addColorStop(0, "rgba(239, 68, 68, 0.6)");
          halo.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(cx, cy, r * 1.45, 0, Math.PI * 2);
          ctx.fill();

          const g = ctx.createRadialGradient(cx - 28, cy - 28, 10, cx, cy, r);
          g.addColorStop(0, "#fde047");
          g.addColorStop(0.45, "#f97316");
          g.addColorStop(1, "#b91c1c");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(cx, cy, r + Math.sin(t * 2.5) * 4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          if (pathType === "sun") {
            const ringR = 92 + Math.sin(t * 1.6) * 8;
            ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
            ctx.lineWidth = 22;
            ctx.beginPath();
            ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
            ctx.stroke();

            ctx.strokeStyle = "rgba(244, 114, 182, 0.45)";
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.arc(cx, cy, ringR - 14, 0, Math.PI * 2);
            ctx.stroke();

            const wd = ctx.createRadialGradient(cx, cy, 2, cx, cy, 34);
            wd.addColorStop(0, "#ffffff");
            wd.addColorStop(0.45, "#bae6fd");
            wd.addColorStop(1, "rgba(186, 230, 253, 0)");
            ctx.fillStyle = wd;
            ctx.beginPath();
            ctx.arc(cx, cy, 34, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(cx, cy, 10, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const flash = ctx.createRadialGradient(cx, cy, 8, cx, cy, 130 + Math.sin(t * 8) * 14);
            flash.addColorStop(0, "#ffffff");
            flash.addColorStop(0.3, "rgba(255, 224, 102, 0.85)");
            flash.addColorStop(0.65, "rgba(244, 114, 182, 0.4)");
            flash.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = flash;
            ctx.beginPath();
            ctx.arc(cx, cy, 145, 0, Math.PI * 2);
            ctx.fill();

            for (const p of blastParticles) {
              ctx.globalAlpha = Math.max(0, p.life);
              ctx.fillStyle = p.color;
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.globalAlpha = 1;
          }
        }

        const cur = paths[pathType][stage];
        ctx.fillStyle = "rgba(8, 12, 36, 0.88)";
        ctx.fillRect(18, h - 50, w - 36, 36);
        ctx.strokeStyle = "rgba(192, 132, 252, 0.55)";
        ctx.strokeRect(18, h - 50, w - 36, 36);
        ctx.fillStyle = "#ffffff";
        ctx.font = "700 13px Nunito, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`${cur.name}: ${cur.desc}`, w / 2, h - 27);
      },
      onPointerDown(x, y, helpers) {
        stage = (stage + 1) % 4;
        if (pathType === "massive" && stage === 3) {
          spawnSupernova();
          helpers.sfx("rocket");
        } else {
          helpers.sfx("sparkle");
        }
        if (this._renderBtns) this._renderBtns();
      }
    };
  })();

  /* =========================================================
     SCENE 2: OUR MILKY WAY & GALAXIES (4-Level Cosmic Zoom)
     ========================================================= */
  scenes[2] = (function () {
    const stars = makeStars(110);
    const levels = [
      { label: "🌍 1. Earth", badge: "🌍 Level 1: Our Home Planet Earth (12,742 km wide)" },
      { label: "🪐 2. Solar System", badge: "🪐 Level 2: Our Sun & 8 Planets (Our Neighbourhood)" },
      { label: "🌀 3. Milky Way", badge: "🌀 Level 3: Milky Way Galaxy (100+ Billion Stars!)" },
      { label: "🌌 4. Galaxies", badge: "🌌 Level 4: Deep Universe — Milky Way & Andromeda!" }
    ];
    let level = 2;

    const distantGalaxies = [
      { x: 110, y: 115, rx: 32, ry: 12, rot: 0.4, c: "#c084fc" },
      { x: 485, y: 120, rx: 52, ry: 18, rot: -0.35, c: "#93c5fd", name: "Andromeda (2.5M light-years)" },
      { x: 165, y: 315, rx: 46, ry: 16, rot: 0.25, c: "#fde047", name: "Our Milky Way!" },
      { x: 470, y: 325, rx: 28, ry: 11, rot: 0.8, c: "#f472b6" },
      { x: 310, y: 90, rx: 22, ry: 9, rot: -0.5, c: "#67e8f9" },
      { x: 335, y: 265, rx: 25, ry: 10, rot: 0.1, c: "#a78bfa" }
    ];

    return {
      init(helpers) {
        level = 2;
        const renderBtns = () => {
          helpers.setBadge(levels[level].badge);
          helpers.setControls(
            levels.map((lv, idx) => ({
              label: lv.label,
              active: level === idx,
              onClick: () => {
                level = idx;
                helpers.sfx("swoosh");
                renderBtns();
              }
            }))
          );
        };
        renderBtns();
        this._renderBtns = renderBtns;
      },
      update() {},
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#040516", "#101438");
        const cx = w / 2;
        const cy = h / 2;

        if (level === 0) {
          const g = ctx.createRadialGradient(cx - 32, cy - 28, 12, cx, cy, 110);
          g.addColorStop(0, "#4cc9ff");
          g.addColorStop(1, "#1e40af");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(cx, cy, 108, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#3dd67d";
          ctx.beginPath();
          ctx.ellipse(cx - 25, cy - 18, 36, 42, 0.2, 0, Math.PI * 2);
          ctx.ellipse(cx + 42, cy + 20, 32, 24, -0.3, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#ffe066";
          ctx.font = "700 16px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("Home Sweet Earth! Tap '2. Solar System' to zoom out →", cx, h - 26);
        } else if (level === 1) {
          ctx.fillStyle = "#ffd43b";
          ctx.beginPath();
          ctx.arc(cx, cy, 22, 0, Math.PI * 2);
          ctx.fill();
          const radii = [45, 68, 92, 118, 148, 178, 204, 228];
          const cols = ["#b7b2a6", "#f3c97b", "#38bdf8", "#ef6c47", "#e6b07a", "#f4d793", "#7de2f2", "#436bf5"];
          radii.forEach((rad, i) => {
            ctx.strokeStyle = "rgba(180,200,255,0.22)";
            ctx.beginPath();
            ctx.ellipse(cx, cy, rad, rad * 0.62, 0, 0, Math.PI * 2);
            ctx.stroke();
            const a = -t * (1.2 / (i * 0.4 + 1)) + i * 1.1;
            ctx.fillStyle = cols[i];
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad * 0.62, i === 4 ? 10 : 6, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.fillStyle = "#ffe066";
          ctx.font = "700 15px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("Our Solar System is just ONE tiny star family!", cx, h - 24);
        } else if (level === 2) {
          ctx.save();
          ctx.translate(cx, cy);
          const rot = t * 0.14;
          ctx.rotate(rot);

          for (let arm = 0; arm < 4; arm++) {
            const base = (Math.PI * 2 * arm) / 4;
            for (let i = 0; i < 65; i++) {
              const f = i / 65;
              const ang = base + f * 3.4;
              const dist = 12 + f * 170;
              const px = Math.cos(ang) * dist;
              const py = Math.sin(ang) * dist * 0.68;
              ctx.fillStyle =
                i % 4 === 0
                  ? `rgba(244, 114, 182, ${0.9 - f * 0.65})`
                  : `rgba(147, 197, 253, ${0.95 - f * 0.65})`;
              ctx.beginPath();
              ctx.arc(px, py, 3.2 - f * 1.9, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          const cg = ctx.createRadialGradient(0, 0, 4, 0, 0, 56);
          cg.addColorStop(0, "#ffffff");
          cg.addColorStop(0.45, "rgba(255, 224, 140, 0.85)");
          cg.addColorStop(1, "rgba(124, 58, 237, 0)");
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.arc(0, 0, 56, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          const sx = cx + Math.cos(rot + 1.15) * 102;
          const sy = cy + Math.sin(rot + 1.15) * 68;
          ctx.strokeStyle = "#ffe066";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(sx, sy, 10 + Math.sin(t * 7) * 2.5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "#ffe066";
          ctx.beginPath();
          ctx.arc(sx, sy, 4, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#ffe066";
          ctx.font = "700 13px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("📍 Our Sun Is Here!", sx, sy - 16);
        } else {
          for (const g of distantGalaxies) {
            ctx.save();
            ctx.translate(g.x, g.y);
            ctx.rotate(g.rot + Math.sin(t * 0.3) * 0.05);
            const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, g.rx);
            grad.addColorStop(0, "#ffffff");
            grad.addColorStop(0.4, g.c);
            grad.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, 0, g.rx, g.ry, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            if (g.name) {
              ctx.fillStyle = "#ffe066";
              ctx.font = "700 12px Fredoka, sans-serif";
              ctx.textAlign = "center";
              ctx.fillText(g.name, g.x, g.y + g.ry + 18);
            }
          }
          ctx.fillStyle = "#cbd5ff";
          ctx.font = "700 14px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("Hundreds of Billions of Galaxies Fill the Universe!", cx, h - 22);
        }
      },
      onPointerDown(x, y, helpers) {
        level = (level + 1) % levels.length;
        helpers.sfx("swoosh");
        if (this._renderBtns) this._renderBtns();
      }
    };
  })();

  /* =========================================================
     SCENE 3: PLUTO & THE DWARF PLANETS (New Horizons Flyby!)
     ========================================================= */
  scenes[3] = (function () {
    const stars = makeStars(95);
    let probeX = -50;
    let flying = false;
    let photoFlash = 0;
    let showRules = false;

    return {
      init(helpers) {
        probeX = -50;
        flying = false;
        photoFlash = 0;
        showRules = false;

        const renderBtns = () => {
          helpers.setControls([
            {
              label: "🛰️ Fly New Horizons Past Pluto!",
              active: !showRules,
              onClick: () => {
                showRules = false;
                probeX = -40;
                flying = true;
                photoFlash = 0;
                helpers.sfx("swoosh");
                helpers.setBadge("🛰️ New Horizons zooming past icy Pluto!");
                renderBtns();
              }
            },
            {
              label: showRules ? "❄️ Back to Pluto" : "📋 Check 3 Planet Rules",
              active: showRules,
              onClick: () => {
                showRules = !showRules;
                helpers.sfx("pop");
                helpers.setBadge(
                  showRules
                    ? "📋 Pluto passes 2 rules—making it a Superstar Dwarf Planet!"
                    : "🤍 Pluto's giant heart is made of frozen nitrogen ice!"
                );
                renderBtns();
              }
            }
          ]);
        };

        helpers.setBadge("🤍 Tap 'Fly New Horizons Past Pluto!' to snap its frozen heart!");
        renderBtns();
        this._renderBtns = renderBtns;
        this._helpers = helpers;
      },
      update(dt) {
        if (flying) {
          probeX += dt * 195;
          if (probeX >= 285 && probeX - dt * 195 < 285) {
            photoFlash = 1;
            if (this._helpers) {
              this._helpers.sfx("sparkle");
              this._helpers.setBadge("📸 SNAP! New Horizons discovered Pluto's giant Ice Heart!");
              this._helpers.mascotCheer("Aww!! Look at Pluto's giant bright frozen heart!");
            }
          }
          if (probeX > 660) flying = false;
        }
        if (photoFlash > 0) photoFlash = Math.max(0, photoFlash - dt * 2.2);
      },
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#04071a", "#14183d");

        for (let i = 0; i < 14; i++) {
          const ang = t * 0.25 + i * 0.45;
          const rx = 300 + Math.cos(ang) * (165 + (i % 3) * 38);
          const ry = 215 + Math.sin(ang) * (115 + (i % 2) * 28);
          ctx.fillStyle = "rgba(186, 230, 253, 0.52)";
          ctx.beginPath();
          ctx.arc(rx, ry, 3 + (i % 3), 0, Math.PI * 2);
          ctx.fill();
        }

        const cx = 300;
        const cy = 215;
        const R = 98;
        const pGrad = ctx.createRadialGradient(cx - 28, cy - 28, 12, cx, cy, R);
        pGrad.addColorStop(0, "#f5dec9");
        pGrad.addColorStop(0.55, "#c99a7b");
        pGrad.addColorStop(1, "#6b4433");
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.fill();

        // Pluto's Famous Bright Nitrogen-Ice Heart (Tombaugh Regio)
        ctx.save();
        ctx.translate(cx + 12, cy + 8);
        ctx.rotate(-0.12);
        ctx.fillStyle = "#fff5ea";
        ctx.beginPath();
        ctx.moveTo(0, 34);
        ctx.bezierCurveTo(-48, 8, -46, -34, -18, -34);
        ctx.bezierCurveTo(-4, -34, 0, -18, 0, -14);
        ctx.bezierCurveTo(0, -18, 4, -34, 18, -34);
        ctx.bezierCurveTo(46, -34, 48, 8, 0, 34);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Pluto's Big Moon Charon
        const chX = 468 + Math.cos(t * 0.8) * 16;
        const chY = 108 + Math.sin(t * 0.8) * 10;
        ctx.fillStyle = "#b8c0cc";
        ctx.beginPath();
        ctx.arc(chX, chY, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#cbd5ff";
        ctx.font = "700 11px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Charon (Moon)", chX, chY + 38);

        if (flying) {
          const py = 115 + Math.sin(probeX * 0.015) * 12;
          ctx.save();
          ctx.translate(probeX, py);
          ctx.fillStyle = "#f8fafc";
          ctx.beginPath();
          ctx.ellipse(0, -10, 22, 9, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#f59e0b";
          ctx.fillRect(-14, -4, 28, 16);
          ctx.fillStyle = "#475569";
          ctx.fillRect(-34, 0, 20, 6);
          ctx.restore();
        }

        if (photoFlash > 0) {
          ctx.fillStyle = `rgba(255, 255, 255, ${photoFlash * 0.55})`;
          ctx.fillRect(0, 0, w, h);
        }

        if (showRules) {
          ctx.fillStyle = "rgba(8, 13, 38, 0.92)";
          ctx.beginPath();
          ctx.roundRect(70, 88, 460, 248, 18);
          ctx.fill();
          ctx.strokeStyle = "#ffe066";
          ctx.lineWidth = 2.5;
          ctx.stroke();

          ctx.fillStyle = "#ffe066";
          ctx.font = "700 19px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("📋 The 3 Planet Rules for Pluto", w / 2, 128);

          ctx.textAlign = "left";
          ctx.font = "700 15px Nunito, sans-serif";
          ctx.fillStyle = "#4ade80";
          ctx.fillText("✅ 1. Orbits around our Sun — YES!", 102, 174);
          ctx.fillText("✅ 2. Big enough to be round like a ball — YES!", 102, 214);
          ctx.fillStyle = "#fb923c";
          ctx.fillText("❌ 3. Sweeps its space lane clear of other rocks — NO!", 102, 254);

          ctx.fillStyle = "#e0e7ff";
          ctx.font = "700 14px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("Result: Pluto is the King of the Dwarf Planets! 👑❄️", w / 2, 304);
        }
      },
      onPointerDown(x, y, helpers) {
        if (showRules) {
          showRules = false;
          helpers.setBadge("🤍 Pluto's giant heart is made of frozen nitrogen ice!");
          helpers.sfx("click");
        } else {
          probeX = -40;
          flying = true;
          photoFlash = 0;
          helpers.setBadge("🛰️ New Horizons zooming past icy Pluto!");
          helpers.sfx("swoosh");
        }
        if (this._renderBtns) this._renderBtns();
      }
    };
  })();

  /* =========================================================
     SCENE 4: WEIRD EXOPLANETS (4 Real Alien Worlds!)
     ========================================================= */
  scenes[4] = (function () {
    const stars = makeStars(85);
    const worlds = [
      {
        id: "kepler16b",
        btn: "🌅 Kepler-16b (2 Suns)",
        badge: "🌅 Kepler-16b System: Two Suns = TWO Shadows at Once!",
        caption: "From a moon orbiting gas giant Kepler-16b, twin suns cast TWO shadows!"
      },
      {
        id: "cancri",
        btn: "🌋 55 Cancri e (Lava)",
        badge: "🌋 55 Cancri e: Sizzling Ocean of Glowing Melted Lava!",
        caption: "Orbits so close to its star that one whole year lasts only 18 hours!"
      },
      {
        id: "glass",
        btn: "💎 HD 189733b (Glass Wind)",
        badge: "💎 HD 189733b: Deep-Blue Winds Whipping Tiny Glass Grains!",
        caption: "Looks pretty blue like Earth, but fierce storms blow faster than jets!"
      },
      {
        id: "trappist",
        btn: "🌟 TRAPPIST-1 (7 Worlds)",
        badge: "🌟 TRAPPIST-1: Seven Earth-Sized Planets Around 1 Tiny Red Star!",
        caption: "Neighbouring planets would look bigger than our Full Moon in the sky!"
      }
    ];
    let idx = 0;

    return {
      init(helpers) {
        idx = 0;
        const renderBtns = () => {
          helpers.setBadge(worlds[idx].badge);
          helpers.setControls(
            worlds.map((wd, i) => ({
              label: wd.btn,
              active: idx === i,
              onClick: () => {
                idx = i;
                helpers.sfx("sparkle");
                helpers.mascotSay(wd.caption, "curious");
                renderBtns();
              }
            }))
          );
        };
        renderBtns();
        this._renderBtns = renderBtns;
      },
      update() {},
      draw(ctx, w, h, t) {
        const cur = worlds[idx];

        if (cur.id === "kepler16b") {
          const sky = ctx.createLinearGradient(0, 0, 0, 310);
          sky.addColorStop(0, "#1c1242");
          sky.addColorStop(0.6, "#8a366b");
          sky.addColorStop(1, "#ff9955");
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, w, h);

          ctx.fillStyle = "#ffd43b";
          ctx.beginPath();
          ctx.arc(225, 165, 48, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#ff6b35";
          ctx.beginPath();
          ctx.arc(365, 190, 28, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#3b244a";
          ctx.fillRect(0, 300, w, 140);

          ctx.fillStyle = "rgba(10, 5, 22, 0.55)";
          ctx.beginPath();
          ctx.moveTo(300, 336);
          ctx.lineTo(368, 376);
          ctx.lineTo(342, 382);
          ctx.closePath();
          ctx.fill();

          ctx.beginPath();
          ctx.moveTo(300, 336);
          ctx.lineTo(232, 376);
          ctx.lineTo(256, 382);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = "#e2e8f0";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(300, 336);
          ctx.lineTo(300, 274);
          ctx.stroke();
          ctx.fillStyle = "#38bdf8";
          ctx.fillRect(300, 274, 28, 16);
        } else if (cur.id === "cancri") {
          drawStarryBg(ctx, w, h, t, stars, "#1a0505", "#4a120a");
          const sg = ctx.createRadialGradient(100, 120, 10, 100, 120, 130);
          sg.addColorStop(0, "#fffbe0");
          sg.addColorStop(0.5, "#ff7b00");
          sg.addColorStop(1, "rgba(255,60,0,0)");
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(100, 120, 130, 0, Math.PI * 2);
          ctx.fill();

          const px = 340;
          const py = 218;
          const R = 104;
          const pg = ctx.createRadialGradient(px - 35, py - 25, 10, px, py, R);
          pg.addColorStop(0, "#fde047");
          pg.addColorStop(0.45, "#f97316");
          pg.addColorStop(0.8, "#7f1d1d");
          pg.addColorStop(1, "#2a0808");
          ctx.fillStyle = pg;
          ctx.beginPath();
          ctx.arc(px, py, R, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = `rgba(255, 235, 110, ${0.65 + 0.3 * Math.sin(t * 5)})`;
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(px - 70, py - 20);
          ctx.quadraticCurveTo(px - 10, py + 10, px + 55, py - 35);
          ctx.moveTo(px - 50, py + 40);
          ctx.quadraticCurveTo(px + 10, py + 12, px + 65, py + 45);
          ctx.stroke();
        } else if (cur.id === "glass") {
          drawStarryBg(ctx, w, h, t, stars, "#030b24", "#0a1e4d");
          const px = 300;
          const py = 212;
          const R = 104;
          const pg = ctx.createRadialGradient(px - 28, py - 28, 12, px, py, R);
          pg.addColorStop(0, "#60a5fa");
          pg.addColorStop(0.6, "#1d4ed8");
          pg.addColorStop(1, "#0f172a");
          ctx.fillStyle = pg;
          ctx.beginPath();
          ctx.arc(px, py, R, 0, Math.PI * 2);
          ctx.fill();

          ctx.save();
          ctx.beginPath();
          ctx.arc(px, py, R, 0, Math.PI * 2);
          ctx.clip();
          for (let i = 0; i < 16; i++) {
            const sy = py - 84 + i * 11;
            const sx = px - 130 + ((t * 240 + i * 47) % 260);
            ctx.strokeStyle = i % 2 === 0 ? "rgba(186, 230, 253, 0.8)" : "rgba(255, 255, 255, 0.9)";
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx + 38, sy - 4);
            ctx.stroke();
          }
          ctx.restore();
        } else {
          drawStarryBg(ctx, w, h, t, stars, "#090414", "#240a1d");
          const cx = 300;
          const cy = 208;
          const sg = ctx.createRadialGradient(cx, cy, 4, cx, cy, 32);
          sg.addColorStop(0, "#fed7aa");
          sg.addColorStop(0.55, "#ef4444");
          sg.addColorStop(1, "rgba(239,68,68,0)");
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(cx, cy, 32, 0, Math.PI * 2);
          ctx.fill();

          const pCols = ["#f59e0b", "#fb923c", "#34d399", "#38bdf8", "#60a5fa", "#a78bfa", "#cbd5e1"];
          const names = ["b", "c", "d", "e", "f", "g", "h"];
          for (let i = 0; i < 7; i++) {
            const rx = 52 + i * 28;
            const ry = rx * 0.58;
            ctx.strokeStyle = i >= 3 && i <= 5 ? "rgba(52, 211, 153, 0.35)" : "rgba(255, 200, 200, 0.18)";
            ctx.lineWidth = i >= 3 && i <= 5 ? 2 : 1;
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
            ctx.stroke();

            const ang = -t * (1.4 - i * 0.14) + i * 1.1;
            const px = cx + Math.cos(ang) * rx;
            const py = cy + Math.sin(ang) * ry;
            ctx.fillStyle = pCols[i];
            ctx.beginPath();
            ctx.arc(px, py, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#ffffff";
            ctx.font = "700 10px Fredoka, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(names[i], px, py - 10);
          }
        }

        ctx.fillStyle = "rgba(8, 12, 36, 0.88)";
        ctx.fillRect(18, h - 48, w - 36, 34);
        ctx.strokeStyle = "rgba(255, 216, 89, 0.45)";
        ctx.strokeRect(18, h - 48, w - 36, 34);
        ctx.fillStyle = "#ffffff";
        ctx.font = "700 13px Nunito, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(cur.caption, w / 2, h - 26);
      },
      onPointerDown(x, y, helpers) {
        idx = (idx + 1) % worlds.length;
        helpers.sfx("sparkle");
        if (this._renderBtns) this._renderBtns();
      }
    };
  })();

  /* =========================================================
     SCENE 5: JAMES WEBB SPACE TELESCOPE (18 Gold Hexagons + IR!)
     ========================================================= */
  scenes[5] = (function () {
    const stars = makeStars(85);
    let unfoldTarget = 0;
    let unfoldProgress = 0;
    let infraredMode = false;

    const hexR = 20;
    const dx = hexR * Math.sqrt(3);
    const dy = hexR * 1.5;
    const axialCoords = [
      [1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1],
      [2, 0], [2, -1], [2, -2], [1, -2], [0, -2], [-1, -1],
      [-2, 0], [-2, 1], [-2, 2], [-1, 2], [0, 2], [1, 1]
    ];

    const hiddenBabyStars = [
      { x: 145, y: 125, r: 9, c: "#ffe066" },
      { x: 245, y: 165, r: 12, c: "#ff9955" },
      { x: 355, y: 135, r: 10, c: "#67e8f9" },
      { x: 455, y: 195, r: 11, c: "#f472b6" },
      { x: 295, y: 255, r: 14, c: "#fde047" },
      { x: 185, y: 280, r: 8, c: "#38bdf8" }
    ];

    return {
      init(helpers) {
        unfoldTarget = 0;
        unfoldProgress = 0;
        infraredMode = false;

        const renderBtns = () => {
          helpers.setControls([
            {
              label: unfoldTarget === 1 ? "📦 Fold Back for Rocket" : "⬡ Unfold 18 Golden Mirrors!",
              active: !infraredMode,
              onClick: () => {
                infraredMode = false;
                unfoldTarget = unfoldTarget === 1 ? 0 : 1;
                helpers.sfx("sparkle");
                helpers.setBadge(
                  unfoldTarget === 1
                    ? "⬡ All 18 Golden Mirrors Unfolded! Now try Infrared Vision!"
                    : "📦 Folded neatly to fit inside its launch rocket!"
                );
                if (unfoldTarget === 1) {
                  helpers.mascotCheer("Cosmic origami!! All 18 gold-coated hexagons locked into place!");
                }
                renderBtns();
              }
            },
            {
              label: infraredMode ? "👁️ Back to Telescope View" : "🌡️ Peek With Infrared Vision!",
              active: infraredMode,
              onClick: () => {
                infraredMode = !infraredMode;
                helpers.sfx("swoosh");
                helpers.setBadge(
                  infraredMode
                    ? "🌡️ INFRARED ON! Seeing straight through cosmic dust to hidden baby stars!"
                    : unfoldTarget === 1
                    ? "⬡ James Webb Space Telescope (18 Golden Hexagons)"
                    : "📦 Folded Inside Rocket — Tap to Unfold!"
                );
                renderBtns();
              }
            }
          ]);
        };

        helpers.setBadge("📦 Tap 'Unfold 18 Golden Mirrors!' to open James Webb!");
        renderBtns();
        this._renderBtns = renderBtns;
      },
      update(dt) {
        unfoldProgress += (unfoldTarget - unfoldProgress) * Math.min(1, dt * 4.5);
      },
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#040617", "#14143a");

        if (!infraredMode) {
          const cx = 300;
          const cy = 195;

          const shieldScale = 0.35 + unfoldProgress * 0.65;
          for (let layer = 4; layer >= 0; layer--) {
            ctx.fillStyle = layer === 0 ? "#cbd5e1" : `rgba(192, 132, 252, ${0.22 + layer * 0.1})`;
            ctx.strokeStyle = "rgba(255,255,255,0.45)";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(cx, cy + 70 + layer * 6);
            ctx.lineTo(cx + 210 * shieldScale, cy + 128 + layer * 6);
            ctx.lineTo(cx, cy + 165 + layer * 6);
            ctx.lineTo(cx - 210 * shieldScale, cy + 128 + layer * 6);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }

          for (const [q, r] of axialCoords) {
            const fullX = dx * (q + r / 2);
            const fullY = dy * r;
            const isWing = Math.abs(fullX) > dx * 1.1;
            const foldX = isWing ? fullX * (0.28 + 0.72 * unfoldProgress) : fullX;
            const scaleX = isWing ? 0.35 + 0.65 * unfoldProgress : 1;

            ctx.save();
            ctx.translate(cx + foldX, cy + fullY);
            ctx.scale(scaleX, 1);

            const gold = ctx.createLinearGradient(-hexR, -hexR, hexR, hexR);
            gold.addColorStop(0, "#fff5b8");
            gold.addColorStop(0.5, "#f59e0b");
            gold.addColorStop(1, "#b45309");
            drawHexagon(ctx, 0, 0, hexR - 1.5);
            ctx.fillStyle = gold;
            ctx.fill();
            ctx.strokeStyle = "#451a03";
            ctx.lineWidth = 1.8;
            ctx.stroke();
            ctx.restore();
          }

          drawHexagon(ctx, cx, cy, hexR - 2);
          ctx.fillStyle = "#0f172a";
          ctx.fill();
          ctx.strokeStyle = "#94a3b8";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(cx, cy - 88);
          ctx.lineTo(cx, cy);
          ctx.moveTo(cx - 58, cy + 75);
          ctx.lineTo(cx, cy);
          ctx.moveTo(cx + 58, cy + 75);
          ctx.lineTo(cx, cy);
          ctx.stroke();

          ctx.fillStyle = "#ffe066";
          ctx.font = "700 13px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(
            unfoldProgress > 0.85
              ? "✨ 18 Gold Hexagons + Tennis-Court Silver Sunshield Ready!"
              : "📦 Folded Inside Rocket — Tap to Unfold!",
            cx,
            h - 18
          );
        } else {
          for (const st of hiddenBabyStars) {
            const g = ctx.createRadialGradient(st.x, st.y, 1, st.x, st.y, st.r * 3.5);
            g.addColorStop(0, "#ffffff");
            g.addColorStop(0.4, st.c);
            g.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(st.x, st.y, st.r * 3.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = "rgba(255, 250, 220, 0.85)";
            ctx.lineWidth = 1.8;
            for (let k = 0; k < 3; k++) {
              const ang = (Math.PI / 3) * k;
              ctx.beginPath();
              ctx.moveTo(st.x - Math.cos(ang) * st.r * 2.4, st.y - Math.sin(ang) * st.r * 2.4);
              ctx.lineTo(st.x + Math.cos(ang) * st.r * 2.4, st.y + Math.sin(ang) * st.r * 2.4);
              ctx.stroke();
            }
          }

          for (let i = 0; i < 6; i++) {
            const gx = 120 + i * 76;
            const gy = 210 + Math.sin(t + i) * 18;
            const cg = ctx.createRadialGradient(gx, gy, 10, gx, gy, 95);
            cg.addColorStop(0, "rgba(251, 146, 60, 0.24)");
            cg.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = cg;
            ctx.beginPath();
            ctx.arc(gx, gy, 95, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = "rgba(10, 14, 38, 0.86)";
          ctx.fillRect(24, h - 48, w - 48, 34);
          ctx.fillStyle = "#ffe066";
          ctx.font = "700 13px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("🌡️ Infrared Light Peeks Through Thick Dust to Reveal Hidden Baby Stars!", w / 2, h - 26);
        }
      },
      onPointerDown(x, y, helpers) {
        if (infraredMode) {
          infraredMode = false;
          helpers.setBadge(
            unfoldTarget === 1
              ? "⬡ James Webb Space Telescope (18 Golden Hexagons)"
              : "📦 Folded Inside Rocket — Tap to Unfold!"
          );
        } else {
          unfoldTarget = unfoldTarget === 1 ? 0 : 1;
          helpers.setBadge(
            unfoldTarget === 1
              ? "⬡ All 18 Golden Mirrors Unfolded! Now try Infrared Vision!"
              : "📦 Folded neatly to fit inside its launch rocket!"
          );
        }
        helpers.sfx("sparkle");
        if (this._renderBtns) this._renderBtns();
      }
    };
  })();

  /* =========================================================
     SCENE 6: THE DINOSAUR ASTEROID (3-Stage Timeline!)
     ========================================================= */
  scenes[6] = (function () {
    const stars = makeStars(75);
    let era = 0;
    let asteroidProg = 0;
    let dustAlpha = 0;

    return {
      init(helpers) {
        era = 0;
        asteroidProg = 0;
        dustAlpha = 0;

        const renderBtns = () => {
          const labels = [
            "🦖 1. 66M Years Ago",
            "☄️ 2. Asteroid Impact!",
            "🦜 3. Today: Living Dinos!"
          ];
          const badges = [
            "🦖 66 Million Years Ago: Giant Dinosaurs Ruled Warm Forests!",
            "☄️ Chicxulub Asteroid Impact! Giant Dust Clouds Blocked Sunlight!",
            "🦜 Surprise! Small Feathered Dinosaurs Survived & Became Birds!"
          ];
          helpers.setBadge(badges[era]);
          helpers.setControls(
            labels.map((lbl, idx) => ({
              label: lbl,
              active: era === idx,
              onClick: () => {
                era = idx;
                if (era === 1) {
                  asteroidProg = 0;
                  dustAlpha = 0;
                  helpers.sfx("rocket");
                } else if (era === 2) {
                  helpers.sfx("fanfare");
                  helpers.mascotCheer("Tweet tweet!! Every parrot, peacock, and pigeon is a living feathered dinosaur!");
                } else {
                  helpers.sfx("pop");
                }
                renderBtns();
              }
            }))
          );
        };

        renderBtns();
        this._renderBtns = renderBtns;
        this._helpers = helpers;
      },
      update(dt) {
        if (era === 1) {
          asteroidProg = Math.min(1, asteroidProg + dt * 0.72);
          if (asteroidProg >= 0.95) {
            dustAlpha = Math.min(0.82, dustAlpha + dt * 0.65);
          }
        }
      },
      draw(ctx, w, h, t) {
        if (era === 0) {
          const sky = ctx.createLinearGradient(0, 0, 0, 320);
          sky.addColorStop(0, "#38bdf8");
          sky.addColorStop(1, "#bae6fd");
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, w, h);

          ctx.fillStyle = "#fde047";
          ctx.beginPath();
          ctx.arc(495, 86, 38, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#4d7c0f";
          ctx.beginPath();
          ctx.moveTo(0, 320);
          ctx.quadraticCurveTo(180, 260, 340, 315);
          ctx.quadraticCurveTo(480, 270, 600, 310);
          ctx.lineTo(600, 440);
          ctx.lineTo(0, 440);
          ctx.closePath();
          ctx.fill();

          [110, 470].forEach((tx) => {
            ctx.fillStyle = "#78350f";
            ctx.fillRect(tx - 6, 225, 12, 95);
            ctx.fillStyle = "#16a34a";
            for (let f = -2; f <= 2; f++) {
              ctx.beginPath();
              ctx.ellipse(tx + f * 18, 222 + Math.abs(f) * 5, 22, 7, f * 0.35, 0, Math.PI * 2);
              ctx.fill();
            }
          });

          const bob = Math.sin(t * 3) * 4;
          ctx.font = "86px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("🦖", 230, 336 + bob);
          ctx.font = "76px sans-serif";
          ctx.fillText("🦕", 375, 332 - bob);

          ctx.fillStyle = "rgba(15, 23, 42, 0.82)";
          ctx.fillRect(28, h - 46, w - 56, 32);
          ctx.fillStyle = "#ffe066";
          ctx.font = "700 13px Fredoka, sans-serif";
          ctx.fillText("Lush Green Earth — 66 Million Years Ago! Tap '2. Asteroid Impact!' →", w / 2, h - 25);
        } else if (era === 1) {
          drawStarryBg(ctx, w, h, t, stars, "#0b071c", "#2d1221");

          const earthG = ctx.createRadialGradient(300, 560, 80, 300, 560, 340);
          earthG.addColorStop(0, "#38bdf8");
          earthG.addColorStop(0.7, "#1d4ed8");
          earthG.addColorStop(1, "#0f172a");
          ctx.fillStyle = earthG;
          ctx.beginPath();
          ctx.arc(300, 560, 300, Math.PI, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#22c55e";
          ctx.beginPath();
          ctx.ellipse(340, 292, 65, 26, 0.1, 0, Math.PI * 2);
          ctx.fill();

          const ax = 75 + asteroidProg * 265;
          const ay = 48 + asteroidProg * 238;
          if (asteroidProg < 0.96) {
            const tail = ctx.createLinearGradient(ax, ay, ax - 90, ay - 80);
            tail.addColorStop(0, "#fffbe0");
            tail.addColorStop(0.45, "#ff7b00");
            tail.addColorStop(1, "rgba(255, 60, 0, 0)");
            ctx.strokeStyle = tail;
            ctx.lineWidth = 22;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(ax - 90, ay - 80);
            ctx.stroke();

            ctx.fillStyle = "#78716c";
            ctx.beginPath();
            ctx.arc(ax, ay, 16, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const imp = ctx.createRadialGradient(340, 286, 6, 340, 286, 95);
            imp.addColorStop(0, "#ffffff");
            imp.addColorStop(0.4, "rgba(255, 165, 0, 0.9)");
            imp.addColorStop(1, "rgba(255, 60, 0, 0)");
            ctx.fillStyle = imp;
            ctx.beginPath();
            ctx.arc(340, 286, 95, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = `rgba(51, 65, 85, ${dustAlpha})`;
            ctx.beginPath();
            ctx.ellipse(315, 265, 220 * dustAlpha + 40, 62 * dustAlpha + 18, 0, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = "rgba(8, 12, 34, 0.88)";
          ctx.fillRect(20, h - 46, w - 40, 32);
          ctx.fillStyle = "#ffe066";
          ctx.font = "700 13px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(
            asteroidProg < 0.96
              ? "☄️ 10 km Asteroid Diving Toward Earth..."
              : "🌑 Dust Blocked Sunlight for Months — Now Tap '3. Today!' →",
            w / 2,
            h - 25
          );
        } else {
          const sky = ctx.createLinearGradient(0, 0, 0, h);
          sky.addColorStop(0, "#38bdf8");
          sky.addColorStop(1, "#dcfce7");
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, w, h);

          ctx.strokeStyle = "#78350f";
          ctx.lineWidth = 14;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(70, 320);
          ctx.quadraticCurveTo(300, 280, 530, 315);
          ctx.stroke();

          const hop = Math.abs(Math.sin(t * 4)) * -10;
          ctx.font = "76px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("🦜", 215, 282 + hop);
          ctx.fillText("🦚", 385, 290);
          ctx.font = "44px sans-serif";
          ctx.fillText("🐦", 300 + Math.sin(t * 2.4) * 75, 130 + Math.cos(t * 3.2) * 18);

          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#10b981";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.roundRect(100, 336, 400, 62, 16);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#065f46";
          ctx.font = "700 15px Fredoka, sans-serif";
          ctx.fillText("🦖 Small Feathered Dinosaurs  ➜  🦜 Modern Birds!", w / 2, 364);
          ctx.font = "700 12px Nunito, sans-serif";
          ctx.fillStyle = "#334155";
          ctx.fillText("Next time you spot a parrot or peacock, wave to a living dinosaur!", w / 2, 386);
        }
      },
      onPointerDown(x, y, helpers) {
        era = (era + 1) % 3;
        if (era === 1) {
          asteroidProg = 0;
          dustAlpha = 0;
          helpers.sfx("rocket");
        } else if (era === 2) {
          helpers.sfx("fanfare");
        } else {
          helpers.sfx("pop");
        }
        if (this._renderBtns) this._renderBtns();
      }
    };
  })();

  return scenes;
})();