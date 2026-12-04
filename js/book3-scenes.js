/* =========================================================
   Cosmic Explorer — Book 3 Interactive Canvas Scenes (Ch 0–6)
   NASA, JWST & Chandra Photorealistic Edition (Requires gfx-engine.js)
   ========================================================= */
window.COSMIC_BOOK_SCENES = window.COSMIC_BOOK_SCENES || {};

window.COSMIC_BOOK_SCENES.book3 = (function () {
  const G = window.CosmicGfx;
  const scenes = {};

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

  // Authentic JWST 6-Point Hexagonal Mirror Diffraction Spikes
  function drawJWSTStar(ctx, x, y, r, color = "#fff6cc", alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    const g = ctx.createRadialGradient(x, y, 0.5, x, y, r * 3.2);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.32, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(255, 252, 235, 0.88)";
    ctx.lineWidth = Math.max(1, r * 0.22);
    for (let k = 0; k < 3; k++) {
      const ang = (Math.PI / 3) * k;
      const len = r * 3.4;
      ctx.beginPath();
      ctx.moveTo(x - Math.cos(ang) * len, y - Math.sin(ang) * len);
      ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      ctx.stroke();
    }
    ctx.restore();
  }

  /* =========================================================
     SCENE 0: BOOK 3 COVER (JWST Deep-Space Nebula & Spiral Galaxy)
     ========================================================= */
  scenes[0] = (function () {
    const stars = G.makeSpectralStars(140, 600, 440, 300);
    let bursts = [];

    function spawnBurst(x, y) {
      const palette = ["#f59e0b", "#38bdf8", "#e879f9", "#fde047", "#34d399"];
      const col = palette[Math.floor(Math.random() * palette.length)];
      bursts.push({ x, y, r: 10, color: col, life: 1 });
      for (let i = 0; i < 12; i++) {
        const ang = (Math.PI * 2 * i) / 12 + Math.random() * 0.25;
        bursts.push({
          x,
          y,
          vx: Math.cos(ang) * (50 + Math.random() * 80),
          vy: Math.sin(ang) * (50 + Math.random() * 80),
          isSpark: true,
          color: col,
          life: 1
        });
      }
    }

    return {
      init(helpers) {
        bursts = [];
        helpers.setBadge("🌌 JWST Deep Space: Tap anywhere to ignite newborn stars!");
        helpers.setControls([
          {
            label: "✨ Spark Baby Stars",
            onClick: () => {
              spawnBurst(130 + Math.random() * 340, 85 + Math.random() * 245);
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
            b.life -= dt * 1.05;
          } else {
            b.r += dt * 78;
            b.life -= dt * 0.68;
          }
        });
        bursts = bursts.filter((b) => b.life > 0);
      },
      draw(ctx, w, h, t) {
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#02020a",
          mid: "#0a071f",
          bottom: "#170b2e",
          nebulaTintA: "rgba(56, 189, 248, 0.14)",
          nebulaTintB: "rgba(192, 132, 252, 0.18)"
        });

        // JWST Carina / Cosmic Cliffs Volumetric Dust Clouds
        const clouds = [
          { x: 135, y: 175, r: 175, c: "rgba(217, 119, 6, 0.26)" },
          { x: 465, y: 265, r: 195, c: "rgba(14, 165, 233, 0.26)" },
          { x: 310, y: 135, r: 155, c: "rgba(168, 85, 247, 0.24)" },
          { x: 245, y: 310, r: 150, c: "rgba(236, 72, 153, 0.18)" }
        ];
        for (const cl of clouds) {
          const ox = Math.sin(t * 0.55 + cl.x * 0.01) * 12;
          const oy = Math.cos(t * 0.45 + cl.y * 0.01) * 10;
          const g = ctx.createRadialGradient(cl.x + ox, cl.y + oy, 10, cl.x, cl.y, cl.r);
          g.addColorStop(0, cl.c);
          g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
        }

        // Photorealistic Tilted Grand-Design Spiral Galaxy in Center
        ctx.save();
        ctx.translate(300, 218);
        ctx.rotate(t * 0.14);
        for (let arm = 0; arm < 2; arm++) {
          const baseAng = arm * Math.PI;
          for (let i = 0; i < 64; i++) {
            const frac = i / 64;
            const ang = baseAng + frac * 3.6;
            const dist = 10 + frac * 134;
            const px = Math.cos(ang) * dist;
            const py = Math.sin(ang) * dist * 0.62;
            ctx.fillStyle =
              i % 5 === 0
                ? `rgba(244, 114, 182, ${(0.88 - frac * 0.6).toFixed(2)})` // Pink H-II nurseries
                : i % 2 === 0
                ? `rgba(147, 197, 253, ${(0.85 - frac * 0.65).toFixed(2)})`
                : `rgba(255, 236, 179, ${(0.75 - frac * 0.58).toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(px, py, 3.6 - frac * 2.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        const core = ctx.createRadialGradient(0, 0, 2, 0, 0, 48);
        core.addColorStop(0, "#ffffff");
        core.addColorStop(0.35, "rgba(255, 236, 170, 0.9)");
        core.addColorStop(0.7, "rgba(192, 132, 252, 0.35)");
        core.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.arc(0, 0, 48, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Foreground JWST 6-Point Diffraction Stars
        drawJWSTStar(ctx, 110, 92, 5.5, "#fde047", 0.9);
        drawJWSTStar(ctx, 505, 115, 6.2, "#93c5fd", 0.92);
        drawJWSTStar(ctx, 475, 345, 4.8, "#f9a8d4", 0.85);

        // User-Sparked Nebula Bursts
        for (const b of bursts) {
          if (b.isSpark) {
            drawJWSTStar(ctx, b.x, b.y, 2.8, b.color, Math.max(0, b.life));
          } else {
            ctx.save();
            ctx.globalAlpha = Math.max(0, b.life);
            ctx.strokeStyle = b.color;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
        }

        G.drawTelemetryHUD(ctx, w, h, {
          tag: "JWST NIRCAM • DEEP SPACE",
          accent: "rgba(192, 132, 252, 0.62)"
        });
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
    const stars = G.makeSpectralStars(115, 600, 440, 301);
    const paths = {
      sun: [
        { name: "1. Stellar Nebula", desc: "Gravity squeezes glowing cosmic gas & dust into a newborn protostar!" },
        { name: "2. Yellow Star (Like Our Sun)", desc: "Fuses hydrogen steadily for ~10 billion calm, bright years!" },
        { name: "3. Swelling Red Giant", desc: "Outer layers puff up enormous and glow deep fiery orange-red!" },
        { name: "4. Planetary Nebula & White Dwarf", desc: "Outer gas drifts into a glowing ring around a diamond-dense core!" }
      ],
      massive: [
        { name: "1. Giant Molecular Cloud", desc: "A colossal dense nebula collapses rapidly under fierce gravity!" },
        { name: "2. Blazing Blue Supergiant", desc: "Burns fiercely hot, dazzling blue-white, and lives super fast!" },
        { name: "3. Colossal Red Supergiant", desc: "Swells hundreds of times wider than our Sun, forging heavy elements!" },
        { name: "4. BOOM! SUPERNOVA REMNANT!", desc: "Titanic blast scattering gold, iron & oxygen across deep space!" }
      ]
    };

    let pathType = "sun";
    let stage = 0;
    let blastParticles = [];

    function spawnSupernova() {
      blastParticles = [];
      const colors = ["#ffffff", "#fde047", "#fb923c", "#f472b6", "#38bdf8", "#c084fc"];
      for (let i = 0; i < 75; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 38 + Math.random() * 205;
        blastParticles.push({
          x: 300,
          y: 204,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: 2 + Math.random() * 4.5,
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
                  helpers.mascotCheer("KABOOM!! That Supernova just forged gold and iron for future planets!");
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
          p.life -= dt * 0.27;
        });
        blastParticles = blastParticles.filter((p) => p.life > 0);
        if (pathType === "massive" && stage === 3 && blastParticles.length < 10) {
          spawnSupernova();
        }
      },
      draw(ctx, w, h, t) {
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#03040f",
          mid: "#0a071d",
          bottom: "#180b2d"
        });
        const cx = 300;
        const cy = 204;

        if (stage === 0) {
          // Protostar Accreting Inside Volumetric Molecular Nebula
          for (let i = 0; i < 8; i++) {
            const ang = t * 0.48 + i * 0.78;
            const ox = Math.cos(ang) * 46;
            const oy = Math.sin(ang) * 30;
            const ng = ctx.createRadialGradient(cx + ox, cy + oy, 6, cx + ox, cy + oy, 92);
            ng.addColorStop(0, i % 2 === 0 ? "rgba(192, 132, 252, 0.45)" : "rgba(56, 189, 248, 0.42)");
            ng.addColorStop(0.55, "rgba(217, 119, 6, 0.16)");
            ng.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = ng;
            ctx.beginPath();
            ctx.arc(cx + ox, cy + oy, 92, 0, Math.PI * 2);
            ctx.fill();
          }
          // Bipolar Protostar Jets (Herbig-Haro style)
          const jet = ctx.createLinearGradient(cx, cy - 115, cx, cy + 115);
          jet.addColorStop(0, "rgba(125, 211, 252, 0)");
          jet.addColorStop(0.5, "rgba(255, 245, 200, 0.65)");
          jet.addColorStop(1, "rgba(125, 211, 252, 0)");
          ctx.strokeStyle = jet;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(cx, cy - 115);
          ctx.lineTo(cx, cy + 115);
          ctx.stroke();

          drawJWSTStar(ctx, cx, cy, 10 + Math.sin(t * 5) * 2, "#fff5b8", 1);
        } else if (stage === 1) {
          if (pathType === "sun") {
            G.drawSunSDO(ctx, cx, cy, 58, t, { coronaScale: 2.15 });
          } else {
            // Blazing O-Type Blue Supergiant
            const r = 82;
            const halo = ctx.createRadialGradient(cx, cy, r * 0.7, cx, cy, r * 2.1);
            halo.addColorStop(0, "rgba(147, 197, 253, 0.85)");
            halo.addColorStop(0.45, "rgba(59, 130, 246, 0.4)");
            halo.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(cx, cy, r * 2.1, 0, Math.PI * 2);
            ctx.fill();

            const g = ctx.createRadialGradient(cx - 20, cy - 20, 8, cx, cy, r);
            g.addColorStop(0, "#ffffff");
            g.addColorStop(0.42, "#93c5fd");
            g.addColorStop(0.78, "#2563eb");
            g.addColorStop(1, "#1e3a8a");
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(cx, cy, r + Math.sin(t * 4) * 2, 0, Math.PI * 2);
            ctx.fill();
            G.drawLensFlare(ctx, cx, cy, 125, "rgba(147, 197, 253, 0.42)");
          }
        } else if (stage === 2) {
          // Swelling Convective Red Giant / Red Supergiant
          const r = pathType === "massive" ? 130 : 104;
          const halo = ctx.createRadialGradient(cx, cy, r * 0.72, cx, cy, r * 1.48);
          halo.addColorStop(0, "rgba(239, 68, 68, 0.62)");
          halo.addColorStop(0.55, "rgba(185, 28, 28, 0.25)");
          halo.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(cx, cy, r * 1.48, 0, Math.PI * 2);
          ctx.fill();

          const g = ctx.createRadialGradient(cx - 26, cy - 26, 12, cx, cy, r);
          g.addColorStop(0, "#fef08a");
          g.addColorStop(0.38, "#f97316");
          g.addColorStop(0.76, "#dc2626");
          g.addColorStop(1, "#7f1d1d");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(cx, cy, r + Math.sin(t * 2.2) * 3.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          if (pathType === "sun") {
            // JWST Southern Ring / Helix Planetary Nebula + Diamond White Dwarf
            const ringR = 96 + Math.sin(t * 1.5) * 6;
            const neb = ctx.createRadialGradient(cx, cy, 14, cx, cy, ringR + 36);
            neb.addColorStop(0, "rgba(56, 189, 248, 0.14)");
            neb.addColorStop(0.56, "rgba(14, 165, 233, 0.48)");
            neb.addColorStop(0.75, "rgba(249, 115, 22, 0.42)");
            neb.addColorStop(0.88, "rgba(244, 114, 182, 0.34)");
            neb.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = neb;
            ctx.beginPath();
            ctx.ellipse(cx, cy, ringR + 36, (ringR + 36) * 0.84, 0.22, 0, Math.PI * 2);
            ctx.fill();

            drawJWSTStar(ctx, cx, cy, 9, "#e0f2fe", 1);
          } else {
            // Chandra / JWST Crab-Style Supernova Remnant Shockwave
            const shockR = 112 + Math.sin(t * 6) * 14;
            const flash = ctx.createRadialGradient(cx, cy, 6, cx, cy, shockR * 1.35);
            flash.addColorStop(0, "#ffffff");
            flash.addColorStop(0.24, "rgba(186, 230, 253, 0.88)");
            flash.addColorStop(0.52, "rgba(249, 115, 22, 0.52)");
            flash.addColorStop(0.78, "rgba(192, 132, 252, 0.32)");
            flash.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = flash;
            ctx.beginPath();
            ctx.arc(cx, cy, shockR * 1.35, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = "rgba(125, 211, 252, 0.45)";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(cx, cy, shockR, 0, Math.PI * 2);
            ctx.stroke();

            for (const p of blastParticles) {
              ctx.globalAlpha = Math.max(0, p.life);
              ctx.fillStyle = p.color;
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.globalAlpha = 1;
            G.drawLensFlare(ctx, cx, cy, 90, "rgba(255, 240, 190, 0.72)");
          }
        }

        const cur = paths[pathType][stage];
        G.drawTelemetryHUD(ctx, w, h, {
          tag: pathType === "sun" ? "STELLAR LIFE • 1 SOLAR MASS" : "HYPERGIANT • 20+ SOLAR MASS",
          accent: "rgba(192, 132, 252, 0.62)",
          caption: `${cur.name}: ${cur.desc}`
        });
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
    const stars = G.makeSpectralStars(140, 600, 440, 302);
    const levels = [
      { label: "🌍 1. Earth", badge: "🌍 Level 1: Blue Marble Earth (12,742 km wide)" },
      { label: "🪐 2. Solar System", badge: "🪐 Level 2: Our Sun & 8 Planets (Our Cosmic Neighbourhood)" },
      { label: "🌀 3. Milky Way", badge: "🌀 Level 3: Barred Spiral Milky Way (100+ Billion Stars!)" },
      { label: "🌌 4. Deep Field", badge: "🌌 Level 4: JWST Deep Universe — Milky Way & Andromeda!" }
    ];
    let level = 2;

    const distantGalaxies = [
      { x: 112, y: 112, rx: 34, ry: 12, rot: 0.42, c: "#c084fc" },
      { x: 472, y: 124, rx: 60, ry: 20, rot: -0.34, c: "#93c5fd", name: "Andromeda M31 (2.5M ly)" },
      { x: 174, y: 304, rx: 52, ry: 18, rot: 0.24, c: "#fde047", name: "Our Milky Way!" },
      { x: 472, y: 320, rx: 32, ry: 12, rot: 0.78, c: "#f472b6" },
      { x: 308, y: 92, rx: 24, ry: 9, rot: -0.48, c: "#67e8f9" },
      { x: 342, y: 254, rx: 28, ry: 11, rot: 0.14, c: "#a78bfa" },
      { x: 116, y: 215, rx: 18, ry: 8, rot: -0.7, c: "#fb923c" }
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
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#02030c",
          mid: "#06081c",
          bottom: "#0d0f2b"
        });
        const cx = w / 2;
        const cy = 212;

        if (level === 0) {
          G.drawEarthNASA(ctx, cx, cy, 114, t, {
            rot: t * 0.16,
            lightAngle: -Math.PI * 0.78,
            nightShadow: true,
            cityLights: true
          });
          G.drawTelemetryHUD(ctx, w, h, {
            tag: "ZOOM 1/4 • PLANET EARTH",
            accent: "rgba(56, 189, 248, 0.6)",
            caption: "Home Sweet Earth! Tap '2. Solar System' to zoom 100 million times farther out!"
          });
        } else if (level === 1) {
          const planets = [
            { name: "mercury", rad: 44, r: 5 },
            { name: "venus", rad: 66, r: 7 },
            { name: "earth", rad: 90, r: 8 },
            { name: "mars", rad: 114, r: 6.5 },
            { name: "jupiter", rad: 146, r: 14 },
            { name: "saturn", rad: 180, r: 11 },
            { name: "uranus", rad: 212, r: 9 },
            { name: "neptune", rad: 240, r: 9 }
          ];
          planets.forEach((p) => {
            ctx.strokeStyle = "rgba(148, 178, 235, 0.2)";
            ctx.beginPath();
            ctx.ellipse(cx, cy, p.rad, p.rad * 0.58, 0, 0, Math.PI * 2);
            ctx.stroke();
          });
          G.drawSunSDO(ctx, cx, cy, 20, t, { coronaScale: 2.2, streamers: false });
          planets.forEach((p, i) => {
            const a = -t * (1.1 / (i * 0.35 + 1)) + i * 1.1;
            const px = cx + Math.cos(a) * p.rad;
            const py = cy + Math.sin(a) * p.rad * 0.58;
            G.drawPlanetNASA(ctx, p.name, px, py, p.r, t);
          });
          G.drawTelemetryHUD(ctx, w, h, {
            tag: "ZOOM 2/4 • SOLAR SYSTEM",
            accent: "rgba(250, 204, 21, 0.6)",
            caption: "Our entire Solar System is just one tiny star family inside the Milky Way!"
          });
        } else if (level === 2) {
          // Photorealistic Barred Spiral Milky Way Galaxy
          ctx.save();
          ctx.translate(cx, cy);
          const rot = t * 0.11;
          ctx.rotate(rot);

          // Soft Galactic Disk Halo
          const halo = ctx.createRadialGradient(0, 0, 12, 0, 0, 195);
          halo.addColorStop(0, "rgba(255, 240, 195, 0.42)");
          halo.addColorStop(0.45, "rgba(96, 165, 250, 0.18)");
          halo.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.ellipse(0, 0, 195, 134, 0, 0, Math.PI * 2);
          ctx.fill();

          // 4 Detailed Logarithmic Spiral Arms with Pink H-II Nebulae & Blue Star Clusters
          for (let arm = 0; arm < 4; arm++) {
            const base = (Math.PI * 2 * arm) / 4;
            for (let i = 0; i < 72; i++) {
              const f = i / 72;
              const ang = base + f * 3.5;
              const dist = 14 + f * 172;
              const px = Math.cos(ang) * dist;
              const py = Math.sin(ang) * dist * 0.68;
              ctx.fillStyle =
                i % 5 === 0
                  ? `rgba(244, 114, 182, ${(0.88 - f * 0.62).toFixed(2)})`
                  : i % 2 === 0
                  ? `rgba(147, 197, 253, ${(0.92 - f * 0.65).toFixed(2)})`
                  : `rgba(255, 236, 185, ${(0.78 - f * 0.58).toFixed(2)})`;
              ctx.beginPath();
              ctx.arc(px, py, 3.4 - f * 2.1, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // Central Galactic Bar & Supermassive Bulge (Sagittarius A* Core)
          ctx.rotate(0.45);
          const bar = ctx.createRadialGradient(0, 0, 4, 0, 0, 62);
          bar.addColorStop(0, "#ffffff");
          bar.addColorStop(0.38, "rgba(255, 232, 165, 0.92)");
          bar.addColorStop(0.72, "rgba(217, 119, 6, 0.32)");
          bar.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = bar;
          ctx.beginPath();
          ctx.ellipse(0, 0, 62, 30, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // Orion Spur Location Marker ("Our Sun Is Here!")
          const sx = cx + Math.cos(rot + 1.15) * 104;
          const sy = cy + Math.sin(rot + 1.15) * 68;
          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(sx, sy, 10 + Math.sin(t * 7) * 2.5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "#fde047";
          ctx.beginPath();
          ctx.arc(sx, sy, 3.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.font = "700 12px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("📍 Our Sun (Orion Arm)", sx, sy - 16);

          G.drawTelemetryHUD(ctx, w, h, {
            tag: "ZOOM 3/4 • 105,700 LY WIDE",
            accent: "rgba(192, 132, 252, 0.6)",
            caption: "Our Solar System takes ~230 million years to orbit the Milky Way once!"
          });
        } else {
          // JWST Ultra Deep Field Galaxies + Gravitational Lensing Arcs
          for (const g of distantGalaxies) {
            ctx.save();
            ctx.translate(g.x, g.y);
            ctx.rotate(g.rot + Math.sin(t * 0.25) * 0.04);
            const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, g.rx);
            grad.addColorStop(0, "#ffffff");
            grad.addColorStop(0.32, g.c);
            grad.addColorStop(0.72, "rgba(99, 102, 241, 0.16)");
            grad.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(0, 0, g.rx, g.ry, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            if (g.name) {
              ctx.fillStyle = "#fde047";
              ctx.font = "700 11.5px Fredoka, sans-serif";
              ctx.textAlign = "center";
              ctx.fillText(g.name, g.x, g.y + g.ry + 18);
            }
          }
          drawJWSTStar(ctx, 252, 165, 5, "#ffe066", 0.9);
          G.drawTelemetryHUD(ctx, w, h, {
            tag: "ZOOM 4/4 • LOCAL GROUP+",
            accent: "rgba(147, 197, 253, 0.6)",
            caption: "Hundreds of billions—possibly trillions—of galaxies fill our observable universe!"
          });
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
     SCENE 3: PLUTO & DWARF PLANETS (NASA New Horizons Flyby!)
     ========================================================= */
  scenes[3] = (function () {
    const stars = G.makeSpectralStars(120, 600, 440, 303);
    let probeX = -55;
    let flying = false;
    let photoFlash = 0;
    let showRules = false;

    function drawNewHorizonsProbe(ctx, x, y) {
      ctx.save();
      ctx.translate(x, y);
      // Black RTG Plutonium Power Boom (left)
      ctx.fillStyle = "#334155";
      ctx.fillRect(-42, -2, 24, 8);
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(-45, -4, 5, 12);
      // Piano-shaped Gold Foil Bus
      G.drawGoldFoil(ctx, -18, -8, 36, 20, 4);
      // Iconic Large White 2.1m High-Gain Parabolic Dish on Top
      ctx.fillStyle = "#f8fafc";
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, -14, 24, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Feed horn mast
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(0, -25);
      ctx.stroke();
      ctx.restore();
    }

    return {
      init(helpers) {
        probeX = -55;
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
                probeX = -45;
                flying = true;
                photoFlash = 0;
                helpers.sfx("swoosh");
                helpers.setBadge("🛰️ New Horizons zooming past Pluto at 50,000 km/h!");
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
                    ? "📋 Pluto passes 2 rules—making it the King of Dwarf Planets!"
                    : "🤍 Tombaugh Regio: Pluto's giant bright nitrogen-ice glacier heart!"
                );
                renderBtns();
              }
            }
          ]);
        };

        helpers.setBadge("🤍 NASA New Horizons: Tap to photograph Pluto's Ice Heart!");
        renderBtns();
        this._renderBtns = renderBtns;
        this._helpers = helpers;
      },
      update(dt) {
        if (flying) {
          probeX += dt * 198;
          if (probeX >= 285 && probeX - dt * 198 < 285) {
            photoFlash = 1;
            if (this._helpers) {
              this._helpers.sfx("sparkle");
              this._helpers.setBadge("📸 LORRI SNAP! Pluto's giant Nitrogen-Ice Heart & Blue Haze!");
              this._helpers.mascotCheer("Aww!! Look at Pluto's giant bright frozen heart and blue icy sky ring!");
            }
          }
          if (probeX > 665) flying = false;
        }
        if (photoFlash > 0) photoFlash = Math.max(0, photoFlash - dt * 2.2);
      },
      draw(ctx, w, h, t) {
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#02040d",
          mid: "#060b20",
          bottom: "#0f1533"
        });

        // Distant Kuiper Belt Icy Boulders Drifting Around Pluto's Orbit
        for (let i = 0; i < 16; i++) {
          const ang = t * 0.22 + i * 0.42;
          const rx = 300 + Math.cos(ang) * (166 + (i % 3) * 36);
          const ry = 208 + Math.sin(ang) * (114 + (i % 2) * 26);
          ctx.fillStyle = "rgba(186, 230, 253, 0.52)";
          ctx.beginPath();
          ctx.arc(rx, ry, 2.6 + (i % 3), 0, Math.PI * 2);
          ctx.fill();
        }

        const cx = 300;
        const cy = 208;
        const R = 98;

        // Authentic New Horizons Blue Nitrogen Atmospheric Haze Ring around Pluto!
        const haze = ctx.createRadialGradient(cx, cy, R * 0.94, cx, cy, R * 1.18);
        haze.addColorStop(0, "rgba(125, 211, 252, 0.58)");
        haze.addColorStop(0.5, "rgba(56, 189, 248, 0.18)");
        haze.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.fillStyle = haze;
        ctx.beginPath();
        ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
        ctx.fill();

        // Photorealistic Pluto Sphere + Dark Red Cthulhu Macula + Bright Tombaugh Regio Heart
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.clip();

        G.drawPlanetNASA(ctx, "pluto", cx, cy, R, t);

        // Dark Reddish-Brown Tholin Equatorial Band (Cthulhu Macula)
        ctx.fillStyle = "rgba(74, 24, 16, 0.62)";
        ctx.beginPath();
        ctx.ellipse(cx - 42, cy + 32, 68, 28, 0.18, 0, Math.PI * 2);
        ctx.fill();

        // Iconic Tombaugh Regio Bright Nitrogen-Ice Heart (Sputnik Planitia)
        ctx.save();
        ctx.translate(cx + 15, cy + 8);
        ctx.rotate(-0.12);
        const hGrad = ctx.createRadialGradient(-8, -6, 4, 0, 0, 44);
        hGrad.addColorStop(0, "#fffaf0");
        hGrad.addColorStop(0.7, "#f5e6d3");
        hGrad.addColorStop(1, "#dfc5ac");
        ctx.fillStyle = hGrad;
        ctx.beginPath();
        ctx.moveTo(0, 36);
        ctx.bezierCurveTo(-48, 8, -46, -34, -18, -34);
        ctx.bezierCurveTo(-4, -34, 0, -18, 0, -14);
        ctx.bezierCurveTo(0, -18, 4, -34, 18, -34);
        ctx.bezierCurveTo(46, -34, 48, 8, 0, 36);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Spherical Limb Shading over Heart
        const shade = ctx.createRadialGradient(cx - 32, cy - 30, 18, cx, cy, R * 1.08);
        shade.addColorStop(0, "rgba(255,255,255,0)");
        shade.addColorStop(0.7, "rgba(0,0,0,0.08)");
        shade.addColorStop(1, "rgba(3, 6, 18, 0.62)");
        ctx.fillStyle = shade;
        ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
        ctx.restore();

        // Pluto's Cratered Giant Moon Charon (with reddish Mordor Macula North Pole!)
        const chX = 474 + Math.cos(t * 0.75) * 14;
        const chY = 104 + Math.sin(t * 0.75) * 9;
        G.drawMoonLRO(ctx, chX, chY, 24, t);
        ctx.save();
        ctx.beginPath();
        ctx.arc(chX, chY, 24, 0, Math.PI * 2);
        ctx.clip();
        ctx.fillStyle = "rgba(124, 45, 32, 0.55)";
        ctx.beginPath();
        ctx.ellipse(chX, chY - 18, 22, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = "#cbd5ff";
        ctx.font = "700 11px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Charon (Moon)", chX, chY + 38);

        // Detailed Gold-Foil New Horizons Spacecraft Flying Past
        if (flying) {
          const py = 108 + Math.sin(probeX * 0.015) * 10;
          drawNewHorizonsProbe(ctx, probeX, py);
        }

        if (photoFlash > 0) {
          ctx.fillStyle = `rgba(255, 255, 255, ${(photoFlash * 0.52).toFixed(2)})`;
          ctx.fillRect(0, 0, w, h);
        }

        if (showRules) {
          ctx.fillStyle = "rgba(5, 9, 28, 0.93)";
          G.roundRectPath(ctx, 68, 84, 464, 248, 18);
          ctx.fill();
          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = 2.4;
          ctx.stroke();

          ctx.fillStyle = "#fde047";
          ctx.font = "700 19px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("📋 The 3 Planet Rules for Pluto", w / 2, 124);

          ctx.textAlign = "left";
          ctx.font = "700 15px Nunito, sans-serif";
          ctx.fillStyle = "#4ade80";
          ctx.fillText("✅ 1. Orbits around our Sun — YES!", 100, 170);
          ctx.fillText("✅ 2. Big enough to be round like a ball — YES!", 100, 210);
          ctx.fillStyle = "#fb923c";
          ctx.fillText("❌ 3. Sweeps its space lane clear of other rocks — NO!", 100, 250);

          ctx.fillStyle = "#e0e7ff";
          ctx.font = "700 14px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("Result: Pluto is the Superstar Dwarf Planet of the Kuiper Belt! ❄️", w / 2, 300);
        }

        G.drawTelemetryHUD(ctx, w, h, {
          tag: "NEW HORIZONS • -230 °C",
          accent: "rgba(125, 211, 252, 0.58)",
          caption: "Pluto's heart is a 1,000-km glacier of frozen nitrogen surrounded by blue sky haze!"
        });
      },
      onPointerDown(x, y, helpers) {
        if (showRules) {
          showRules = false;
          helpers.setBadge("🤍 Tombaugh Regio: Pluto's giant bright nitrogen-ice glacier heart!");
          helpers.sfx("click");
        } else {
          probeX = -45;
          flying = true;
          photoFlash = 0;
          helpers.setBadge("🛰️ New Horizons zooming past Pluto at 50,000 km/h!");
          helpers.sfx("swoosh");
        }
        if (this._renderBtns) this._renderBtns();
      }
    };
  })();

  /* =========================================================
     SCENE 4: WEIRD EXOPLANETS (NASA Exoplanet Travel Bureau)
     ========================================================= */
  scenes[4] = (function () {
    const stars = G.makeSpectralStars(115, 600, 440, 304);
    const worlds = [
      {
        id: "kepler16b",
        btn: "🌅 Kepler-16b (2 Suns)",
        badge: "🌅 Kepler-16b System: Twin Suns Cast TWO Shadows at Once!",
        caption: "From a moon orbiting gas giant Kepler-16b, binary suns paint double sunsets!"
      },
      {
        id: "cancri",
        btn: "🌋 55 Cancri e (Lava)",
        badge: "🌋 55 Cancri e: Scorching Ocean of Glowing Melted Magma!",
        caption: "Orbits so close to its star that one whole year lasts only 18 hours!"
      },
      {
        id: "glass",
        btn: "💎 HD 189733b (Glass Wind)",
        badge: "💎 HD 189733b: Cobalt-Blue Skies Whipping Supersonic Glass Rain!",
        caption: "Looks deep-blue like Earth, but 8,700 km/h storms blow molten silicate glass!"
      },
      {
        id: "trappist",
        btn: "🌟 TRAPPIST-1 (7 Worlds)",
        badge: "🌟 TRAPPIST-1: Seven Earth-Sized Worlds Around 1 Ultra-Cool Red Star!",
        caption: "Planets e, f & g sit inside the green Habitable Zone where water could be liquid!"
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
          // Exoplanet Travel Bureau Binary Sunset from an Exomoon
          const sky = ctx.createLinearGradient(0, 0, 0, 305);
          sky.addColorStop(0, "#0b0824");
          sky.addColorStop(0.55, "#4c1d52");
          sky.addColorStop(0.85, "#b44349");
          sky.addColorStop(1, "#f59e0b");
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, w, h);

          // Giant Gas Giant Kepler-16b Looming in Left Sky
          G.drawPlanetNASA(ctx, "saturn", 104, 152, 46, t, { ringTilt: 0.25 });

          // Binary Pair: K-Dwarf Orange Star + Smaller M-Dwarf Red Star
          G.drawSunSDO(ctx, 245, 168, 40, t, { coronaScale: 2.1, streamers: false });
          G.drawSunSDO(ctx, 378, 194, 23, t, { coronaScale: 2.0, streamers: false });
          G.drawLensFlare(ctx, 245, 168, 65, "rgba(255, 224, 130, 0.45)");

          // Rocky Exomoon Surface
          G.drawSurfaceTerrain(ctx, w, h, "mars", { horizonY: 300 });

          // Twin Diverging Shadows Cast by NASA Surveyor Beacon!
          ctx.fillStyle = "rgba(10, 5, 22, 0.56)";
          ctx.beginPath();
          ctx.moveTo(312, 336);
          ctx.lineTo(394, 378);
          ctx.lineTo(366, 384);
          ctx.closePath();
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(312, 336);
          ctx.lineTo(230, 376);
          ctx.lineTo(254, 384);
          ctx.closePath();
          ctx.fill();

          // Metallic NASA Exomoon Beacon Mast
          ctx.strokeStyle = "#e2e8f0";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(312, 336);
          ctx.lineTo(312, 268);
          ctx.stroke();
          G.drawGoldFoil(ctx, 300, 314, 24, 22, 4);
          G.drawSolarPanel(ctx, 316, 272, 26, 14, 3, 2);
        } else if (cur.id === "cancri") {
          G.drawDeepSpace(ctx, w, h, t, stars, {
            top: "#100304",
            mid: "#2b0806",
            bottom: "#4a120a",
            milkyWay: false
          });
          // Blazing Host Star 55 Cancri A Close By
          G.drawSunSDO(ctx, 88, 118, 56, t, { coronaScale: 2.4 });

          const px = 344;
          const py = 212;
          const R = 104;
          // Superheated Volcanic Glow Halo
          const halo = ctx.createRadialGradient(px, py, R * 0.85, px, py, R * 1.32);
          halo.addColorStop(0, "rgba(249, 115, 22, 0.58)");
          halo.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(px, py, R * 1.32, 0, Math.PI * 2);
          ctx.fill();

          ctx.save();
          ctx.beginPath();
          ctx.arc(px, py, R, 0, Math.PI * 2);
          ctx.clip();
          const pg = ctx.createRadialGradient(px - 42, py - 32, 12, px, py, R);
          pg.addColorStop(0, "#fef08a");
          pg.addColorStop(0.4, "#f97316");
          pg.addColorStop(0.75, "#7f1d1d");
          pg.addColorStop(1, "#1c0505");
          ctx.fillStyle = pg;
          ctx.fillRect(px - R, py - R, R * 2, R * 2);

          // Glowing Crustal Lava Ocean Fissures
          ctx.strokeStyle = `rgba(255, 244, 150, ${(0.72 + 0.25 * Math.sin(t * 4.5)).toFixed(2)})`;
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(px - 75, py - 22);
          ctx.quadraticCurveTo(px - 10, py + 12, px + 58, py - 38);
          ctx.moveTo(px - 54, py + 42);
          ctx.quadraticCurveTo(px + 12, py + 10, px + 70, py + 46);
          ctx.moveTo(px - 22, py - 68);
          ctx.quadraticCurveTo(px + 18, py - 15, px - 8, py + 66);
          ctx.stroke();
          ctx.restore();
        } else if (cur.id === "glass") {
          G.drawDeepSpace(ctx, w, h, t, stars, {
            top: "#020617",
            mid: "#071436",
            bottom: "#0d2359"
          });
          const px = 300;
          const py = 208;
          const R = 104;
          G.drawPlanetNASA(ctx, "neptune", px, py, R, t);

          ctx.save();
          ctx.beginPath();
          ctx.arc(px, py, R, 0, Math.PI * 2);
          ctx.clip();
          for (let i = 0; i < 20; i++) {
            const sy = py - 88 + i * 9.2;
            const sx = px - 140 + ((t * 265 + i * 47) % 280);
            ctx.strokeStyle = i % 2 === 0 ? "rgba(186, 230, 253, 0.82)" : "rgba(255, 255, 255, 0.92)";
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx + 44, sy - 4);
            ctx.stroke();
          }
          ctx.restore();
        } else {
          G.drawDeepSpace(ctx, w, h, t, stars, {
            top: "#080312",
            mid: "#1a0718",
            bottom: "#2b0b1d"
          });
          const cx = 300;
          const cy = 204;

          // Ultra-Cool Crimson Dwarf Star TRAPPIST-1
          const sg = ctx.createRadialGradient(cx, cy, 3, cx, cy, 38);
          sg.addColorStop(0, "#ffedd5");
          sg.addColorStop(0.45, "#ef4444");
          sg.addColorStop(0.75, "rgba(185, 28, 28, 0.45)");
          sg.addColorStop(1, "rgba(239, 68, 68, 0)");
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(cx, cy, 38, 0, Math.PI * 2);
          ctx.fill();

          const names = ["b", "c", "d", "e", "f", "g", "h"];
          const texKeys = ["venus", "mars", "mars", "earth", "earth", "neptune", "pluto"];
          for (let i = 0; i < 7; i++) {
            const rx = 50 + i * 28;
            const ry = rx * 0.58;
            const inHZ = i >= 3 && i <= 5;
            ctx.strokeStyle = inHZ ? "rgba(52, 211, 153, 0.48)" : "rgba(255, 200, 200, 0.18)";
            ctx.lineWidth = inHZ ? 2.2 : 1;
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
            ctx.stroke();

            const ang = -t * (1.35 - i * 0.13) + i * 1.1;
            const px = cx + Math.cos(ang) * rx;
            const py = cy + Math.sin(ang) * ry;
            G.drawPlanetNASA(ctx, texKeys[i], px, py, 7.5, t);
            ctx.fillStyle = inHZ ? "#6ee7b7" : "#ffffff";
            ctx.font = "700 10px Fredoka, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(names[i], px, py - 11);
          }
        }

        G.drawTelemetryHUD(ctx, w, h, {
          tag: "NASA EXOPLANET ARCHIVE • 6,000+",
          accent: "rgba(192, 132, 252, 0.62)",
          caption: cur.caption
        });
      },
      onPointerDown(x, y, helpers) {
        idx = (idx + 1) % worlds.length;
        helpers.sfx("sparkle");
        if (this._renderBtns) this._renderBtns();
      }
    };
  })();

  /* =========================================================
     SCENE 5: JAMES WEBB SPACE TELESCOPE (18 Gold Hexes + IR!)
     ========================================================= */
  scenes[5] = (function () {
    const stars = G.makeSpectralStars(120, 600, 440, 305);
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
      { x: 145, y: 122, r: 8.5, c: "#ffe066" },
      { x: 248, y: 162, r: 11, c: "#fb923c" },
      { x: 356, y: 130, r: 9.5, c: "#67e8f9" },
      { x: 458, y: 192, r: 10.5, c: "#f472b6" },
      { x: 296, y: 252, r: 12.5, c: "#fde047" },
      { x: 184, y: 278, r: 8, c: "#38bdf8" }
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
                    ? "⬡ All 18 Gold Beryllium Hexagons Deployed! Now try Infrared Vision!"
                    : "📦 Folded neatly for Ariane 5 fairing!"
                );
                if (unfoldTarget === 1) {
                  helpers.mascotCheer("Cosmic origami!! All 18 gold-coated mirrors locked into place at L2!");
                }
                renderBtns();
              }
            },
            {
              label: infraredMode ? "👁️ Back to JWST Observatory" : "🌡️ Peek With Infrared Vision!",
              active: infraredMode,
              onClick: () => {
                infraredMode = !infraredMode;
                helpers.sfx("swoosh");
                helpers.setBadge(
                  infraredMode
                    ? "🌡️ JWST NIRCam Infrared ON! Piercing cosmic dust to spot baby stars!"
                    : unfoldTarget === 1
                    ? "⬡ James Webb Space Telescope (18 Gold Hexagons at L2)"
                    : "📦 Folded Inside Rocket — Tap to Unfold!"
                );
                renderBtns();
              }
            }
          ]);
        };

        helpers.setBadge("📦 Tap 'Unfold 18 Golden Mirrors!' to deploy James Webb!");
        renderBtns();
        this._renderBtns = renderBtns;
      },
      update(dt) {
        unfoldProgress += (unfoldTarget - unfoldProgress) * Math.min(1, dt * 4.2);
      },
      draw(ctx, w, h, t) {
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#02040d",
          mid: "#080b22",
          bottom: "#141133"
        });

        if (!infraredMode) {
          const cx = 300;
          const cy = 190;

          // 5-Layer Tensioned Pink-Silver Kapton Tennis-Court Sunshield
          const shieldScale = 0.34 + unfoldProgress * 0.66;
          for (let layer = 4; layer >= 0; layer--) {
            const sg = ctx.createLinearGradient(cx - 210 * shieldScale, cy + 128, cx + 210 * shieldScale, cy + 128);
            sg.addColorStop(0, layer === 0 ? "#94a3b8" : `rgba(192, 132, 252, ${(0.22 + layer * 0.1).toFixed(2)})`);
            sg.addColorStop(0.5, layer === 0 ? "#f1f5f9" : `rgba(244, 180, 232, ${(0.34 + layer * 0.12).toFixed(2)})`);
            sg.addColorStop(1, layer === 0 ? "#64748b" : `rgba(147, 51, 234, ${(0.24 + layer * 0.1).toFixed(2)})`);
            ctx.fillStyle = sg;
            ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(cx, cy + 70 + layer * 6);
            ctx.lineTo(cx + 212 * shieldScale, cy + 126 + layer * 6);
            ctx.lineTo(cx, cy + 162 + layer * 6);
            ctx.lineTo(cx - 212 * shieldScale, cy + 126 + layer * 6);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }

          // 18 Specular Gold-Coated Beryllium Hexagon Mirrors
          const sheenPos = Math.sin(t * 1.4) * 18;
          for (const [q, r] of axialCoords) {
            const fullX = dx * (q + r / 2);
            const fullY = dy * r;
            const isWing = Math.abs(fullX) > dx * 1.1;
            const foldX = isWing ? fullX * (0.28 + 0.72 * unfoldProgress) : fullX;
            const scaleX = isWing ? 0.35 + 0.65 * unfoldProgress : 1;

            ctx.save();
            ctx.translate(cx + foldX, cy + fullY);
            ctx.scale(scaleX, 1);

            const gold = ctx.createLinearGradient(-hexR + sheenPos * 0.3, -hexR, hexR + sheenPos * 0.3, hexR);
            gold.addColorStop(0, "#fff8c9");
            gold.addColorStop(0.35, "#fbbf24");
            gold.addColorStop(0.7, "#d97706");
            gold.addColorStop(1, "#78350f");
            drawHexagon(ctx, 0, 0, hexR - 1.4);
            ctx.fillStyle = gold;
            ctx.fill();
            ctx.strokeStyle = "#451a03";
            ctx.lineWidth = 1.8;
            ctx.stroke();
            ctx.restore();
          }

          // Center Aft Optics Baffle + Carbon-Composite Secondary Mirror Tripod
          drawHexagon(ctx, cx, cy, hexR - 2);
          ctx.fillStyle = "#0b1120";
          ctx.fill();
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(cx, cy - 90);
          ctx.lineTo(cx, cy);
          ctx.moveTo(cx - 60, cy + 74);
          ctx.lineTo(cx, cy);
          ctx.moveTo(cx + 60, cy + 74);
          ctx.lineTo(cx, cy);
          ctx.stroke();

          ctx.fillStyle = "#fde047";
          ctx.beginPath();
          ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
          ctx.fill();

          if (unfoldProgress > 0.85) {
            G.drawLensFlare(ctx, cx - 34, cy - 34, 48, "rgba(255, 236, 153, 0.55)");
          }

          G.drawTelemetryHUD(ctx, w, h, {
            tag: "JWST • L2 ORBIT 1.5M KM",
            accent: "rgba(250, 204, 21, 0.65)",
            caption:
              unfoldProgress > 0.85
                ? "✨ 18 Gold Beryllium Mirrors + 5-Layer Kapton Sunshield Deployed!"
                : "📦 Folded Inside Rocket — Tap anywhere to unfold cosmic origami!"
          });
        } else {
          // JWST NIRCam Infrared Deep-Dust View with Iconic 6-Point Spikes!
          for (let i = 0; i < 7; i++) {
            const gx = 95 + i * 72;
            const gy = 205 + Math.sin(t * 0.7 + i) * 18;
            const cg = ctx.createRadialGradient(gx, gy, 10, gx, gy, 105);
            cg.addColorStop(0, "rgba(234, 88, 12, 0.28)");
            cg.addColorStop(0.55, "rgba(56, 189, 248, 0.14)");
            cg.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = cg;
            ctx.beginPath();
            ctx.arc(gx, gy, 105, 0, Math.PI * 2);
            ctx.fill();
          }

          for (const st of hiddenBabyStars) {
            drawJWSTStar(ctx, st.x, st.y, st.r * 0.85, st.c, 0.96);
          }

          G.drawTelemetryHUD(ctx, w, h, {
            tag: "JWST NIRCAM • INFRARED 4.4 μm",
            accent: "rgba(251, 146, 60, 0.68)",
            caption: "🌡️ Infrared light pierces thick cosmic dust to reveal glowing 6-spike baby stars!"
          });
        }
      },
      onPointerDown(x, y, helpers) {
        if (infraredMode) {
          infraredMode = false;
          helpers.setBadge(
            unfoldTarget === 1
              ? "⬡ James Webb Space Telescope (18 Gold Hexagons at L2)"
              : "📦 Folded Inside Rocket — Tap to Unfold!"
          );
        } else {
          unfoldTarget = unfoldTarget === 1 ? 0 : 1;
          helpers.setBadge(
            unfoldTarget === 1
              ? "⬡ All 18 Gold Beryllium Hexagons Deployed! Now try Infrared Vision!"
              : "📦 Folded neatly for Ariane 5 fairing!"
          );
        }
        helpers.sfx("sparkle");
        if (this._renderBtns) this._renderBtns();
      }
    };
  })();

  /* =========================================================
     SCENE 6: THE DINOSAUR ASTEROID (3-Era Chicxulub Timeline!)
     ========================================================= */
  scenes[6] = (function () {
    const stars = G.makeSpectralStars(115, 600, 440, 306);
    let era = 0; // 0 = 66M yrs ago | 1 = Orbital Chicxulub Impact | 2 = Living Birds Today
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
            "🦖 Late Cretaceous (66M Years Ago): Giant Dinosaurs Ruled Warm Forests!",
            "☄️ Chicxulub Impact: 10 km Asteroid Blasted Global Sunlight-Blocking Dust!",
            "🦜 Amazing Twist: Small Feathered Dinosaurs Survived & Evolved Into Birds!"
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
            dustAlpha = Math.min(0.84, dustAlpha + dt * 0.65);
          }
        }
      },
      draw(ctx, w, h, t) {
        if (era === 0) {
          // Warm Golden Late Cretaceous Valley
          const sky = ctx.createLinearGradient(0, 0, 0, 320);
          sky.addColorStop(0, "#0284c7");
          sky.addColorStop(0.6, "#7dd3fc");
          sky.addColorStop(1, "#fef3c7");
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, w, h);

          G.drawSunSDO(ctx, 495, 86, 30, t, { coronaScale: 2.2, streamers: false });

          // Distant Cretaceous Volcanic Ridges
          ctx.fillStyle = "#3f6212";
          ctx.beginPath();
          ctx.moveTo(0, 320);
          ctx.lineTo(135, 224);
          ctx.lineTo(260, 290);
          ctx.lineTo(425, 212);
          ctx.lineTo(600, 295);
          ctx.lineTo(600, 440);
          ctx.lineTo(0, 440);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = "#166534";
          ctx.beginPath();
          ctx.moveTo(0, 326);
          ctx.quadraticCurveTo(185, 275, 355, 322);
          ctx.quadraticCurveTo(490, 286, 600, 318);
          ctx.lineTo(600, 440);
          ctx.lineTo(0, 440);
          ctx.closePath();
          ctx.fill();

          [104, 488].forEach((tx) => {
            ctx.fillStyle = "#78350f";
            ctx.fillRect(tx - 6, 225, 12, 96);
            ctx.fillStyle = "#15803d";
            for (let f = -2; f <= 2; f++) {
              ctx.beginPath();
              ctx.ellipse(tx + f * 18, 222 + Math.abs(f) * 5, 22, 7, f * 0.35, 0, Math.PI * 2);
              ctx.fill();
            }
          });

          const bob = Math.sin(t * 3) * 3.5;
          ctx.font = "84px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("🦖", 228, 336 + bob);
          ctx.font = "74px sans-serif";
          ctx.fillText("🦕", 374, 332 - bob);

          G.drawTelemetryHUD(ctx, w, h, {
            tag: "ERA 1/3 • 66 MILLION YRS AGO",
            accent: "rgba(52, 211, 153, 0.7)",
            caption: "Lush warm forests across Earth — Tap '2. Asteroid Impact!' to witness Chicxulub!"
          });
        } else if (era === 1) {
          // Orbital NASA View of Chicxulub Asteroid Impacting Blue Marble Earth!
          G.drawDeepSpace(ctx, w, h, t, stars, {
            top: "#02030a",
            mid: "#0e0617",
            bottom: "#240c18"
          });

          G.drawEarthNASA(ctx, 300, 565, 305, t, {
            rot: 0.35,
            lightAngle: -Math.PI * 0.7,
            nightShadow: true,
            cityLights: false
          });

          const ax = 78 + asteroidProg * 260;
          const ay = 46 + asteroidProg * 238;
          if (asteroidProg < 0.96) {
            const tail = ctx.createLinearGradient(ax, ay, ax - 105, ay - 92);
            tail.addColorStop(0, "#ffffff");
            tail.addColorStop(0.28, "#fde047");
            tail.addColorStop(0.6, "rgba(249, 115, 22, 0.85)");
            tail.addColorStop(1, "rgba(255, 60, 0, 0)");
            ctx.strokeStyle = tail;
            ctx.lineWidth = 22;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(ax - 105, ay - 92);
            ctx.stroke();

            G.drawMoonLRO(ctx, ax, ay, 16, t);
            G.drawLensFlare(ctx, ax, ay, 36, "rgba(255, 215, 110, 0.75)");
          } else {
            // Blinding Impact Fireball + Expanding Planetary Ejecta Dust Shroud
            const imp = ctx.createRadialGradient(338, 284, 6, 338, 284, 112);
            imp.addColorStop(0, "#ffffff");
            imp.addColorStop(0.32, "rgba(255, 210, 80, 0.92)");
            imp.addColorStop(0.65, "rgba(234, 88, 12, 0.55)");
            imp.addColorStop(1, "rgba(255, 60, 0, 0)");
            ctx.fillStyle = imp;
            ctx.beginPath();
            ctx.arc(338, 284, 112, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = `rgba(30, 41, 59, ${dustAlpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.ellipse(315, 266, 235 * dustAlpha + 40, 66 * dustAlpha + 18, 0, 0, Math.PI * 2);
            ctx.fill();
          }

          G.drawTelemetryHUD(ctx, w, h, {
            tag: "ERA 2/3 • CHICXULUB 10 KM",
            accent: "rgba(251, 146, 60, 0.72)",
            caption:
              asteroidProg < 0.96
                ? "☄️ 10 km Asteroid Diving Into Shallow Seas Near Mexico at 20 km/s..."
                : "🌑 Giant Dust Clouds Blocked Sunlight for Months — Now Tap '3. Today!' →"
          });
        } else {
          // Sunlit Modern Earth: Living Feathered Dinosaurs (Birds!)
          const sky = ctx.createLinearGradient(0, 0, 0, h);
          sky.addColorStop(0, "#0ea5e9");
          sky.addColorStop(0.65, "#bae6fd");
          sky.addColorStop(1, "#dcfce7");
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, w, h);

          ctx.strokeStyle = "#78350f";
          ctx.lineWidth = 14;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(68, 314);
          ctx.quadraticCurveTo(300, 274, 532, 310);
          ctx.stroke();

          const hop = Math.abs(Math.sin(t * 4)) * -10;
          ctx.font = "76px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("🦜", 215, 276 + hop);
          ctx.fillText("🦚", 385, 284);
          ctx.font = "44px sans-serif";
          ctx.fillText("🐦", 300 + Math.sin(t * 2.4) * 75, 128 + Math.cos(t * 3.2) * 18);

          ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
          ctx.strokeStyle = "#10b981";
          ctx.lineWidth = 2.6;
          G.roundRectPath(ctx, 98, 326, 404, 58, 15);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#065f46";
          ctx.font = "700 15px Fredoka, sans-serif";
          ctx.fillText("🦖 Small Feathered Dinosaurs  ➜  🦜 Modern Birds!", w / 2, 352);
          ctx.font = "700 12px Nunito, sans-serif";
          ctx.fillStyle = "#334155";
          ctx.fillText("Parrots, pigeons, eagles & peacocks are real living feathered dinosaurs!", w / 2, 373);

          G.drawTelemetryHUD(ctx, w, h, {
            tag: "ERA 3/3 • LIVING THEROPODS",
            accent: "rgba(16, 185, 129, 0.72)",
            caption: "Today NASA & ISRO track near-Earth asteroids—and DART proved we can deflect them!"
          });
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