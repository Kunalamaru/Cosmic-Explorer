/* =========================================================
   Cosmic Explorer — Book 2 Interactive Canvas Scenes (Ch 0–6)
   (Backtested & Corrected Edition)
   ========================================================= */
window.COSMIC_BOOK_SCENES = window.COSMIC_BOOK_SCENES || {};

window.COSMIC_BOOK_SCENES.book2 = (function () {
  function makeStars(count, w = 600, h = 440) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.7 + 0.5,
        phase: Math.random() * Math.PI * 2,
        speed: 1.4 + Math.random() * 2.6
      });
    }
    return arr;
  }

  function drawStarryBg(ctx, w, h, t, stars, topColor = "#05091d", bottomColor = "#111b45") {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, topColor);
    bg.addColorStop(1, bottomColor);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    for (const s of stars) {
      const alpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      ctx.fillStyle = `rgba(255, 250, 228, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const scenes = {};

  /* =========================================================
     SCENE 0: BOOK 2 ANIMATED COVER (Auroras + Eclipse Moon)
     ========================================================= */
  scenes[0] = (function () {
    const stars = makeStars(95);
    let meteors = [];
    let auroraBoost = 0;

    function launchMeteor(x, y) {
      meteors.push({
        x: x ?? 80 + Math.random() * 340,
        y: y ?? 35 + Math.random() * 120,
        vx: 290 + Math.random() * 120,
        vy: 110 + Math.random() * 70,
        life: 1
      });
      auroraBoost = 1;
    }

    return {
      init(helpers) {
        meteors = [];
        auroraBoost = 0.4;
        helpers.setBadge("🌌 Tap the Night Sky for Auroras & Shooting Stars!");
        helpers.setControls([
          {
            label: "🌠 Paint Sky Magic",
            onClick: () => {
              launchMeteor();
              helpers.sfx("sparkle");
            }
          },
          {
            label: "🔭 Start Book 2 →",
            active: true,
            onClick: () => helpers.goNextChapter()
          }
        ]);
      },
      update(dt) {
        if (auroraBoost > 0) auroraBoost = Math.max(0, auroraBoost - dt * 0.6);
        if (Math.random() < dt * 0.5) launchMeteor();
        meteors.forEach((m) => {
          m.x += m.vx * dt;
          m.y += m.vy * dt;
          m.life -= dt * 1.05;
        });
        meteors = meteors.filter((m) => m.life > 0);
      },
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#04081c", "#13234d");

        // Shimmering Aurora Ribbon Across Top Sky
        ctx.save();
        for (let band = 0; band < 3; band++) {
          ctx.beginPath();
          const baseY = 120 + band * 26;
          for (let x = 0; x <= w; x += 15) {
            const y =
              baseY +
              Math.sin(x * 0.014 + t * (1.2 + band * 0.3) + band) * (24 + auroraBoost * 14);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.lineTo(w, 0);
          ctx.lineTo(0, 0);
          ctx.closePath();

          const aGrad = ctx.createLinearGradient(0, baseY - 65, 0, baseY + 35);
          aGrad.addColorStop(0, "rgba(0, 255, 170, 0)");
          aGrad.addColorStop(
            0.55,
            band === 1
              ? `rgba(168, 85, 247, ${0.24 + auroraBoost * 0.2})`
              : `rgba(34, 245, 168, ${0.26 + auroraBoost * 0.22})`
          );
          aGrad.addColorStop(1, "rgba(0, 255, 170, 0)");
          ctx.fillStyle = aGrad;
          ctx.fill();
        }
        ctx.restore();

        // Glowing Eclipse Crescent Moon in Upper Right
        const mx = 480;
        const my = 110;
        const mGlow = ctx.createRadialGradient(mx, my, 24, mx, my, 78);
        mGlow.addColorStop(0, "rgba(255, 230, 140, 0.55)");
        mGlow.addColorStop(1, "rgba(255, 230, 140, 0)");
        ctx.fillStyle = mGlow;
        ctx.beginPath();
        ctx.arc(mx, my, 78, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fff3b0";
        ctx.beginPath();
        ctx.arc(mx, my, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#0b1433";
        ctx.beginPath();
        ctx.arc(mx - 12, my - 4, 30, 0, Math.PI * 2);
        ctx.fill();

        // Shooting Stars
        for (const m of meteors) {
          ctx.strokeStyle = `rgba(255, 244, 170, ${m.life})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(m.x - m.vx * 0.14, m.y - m.vy * 0.14);
          ctx.stroke();
        }

        // Cozy Indian Mountain & Telescope Silhouette at Bottom
        ctx.fillStyle = "#0a112b";
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(0, 345);
        ctx.quadraticCurveTo(130, 285, 250, 340);
        ctx.quadraticCurveTo(410, 270, 600, 335);
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();

        // Mini Telescope on the Hill
        ctx.strokeStyle = "#93c5fd";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(148, 326);
        ctx.lineTo(138, 355);
        ctx.moveTo(148, 326);
        ctx.lineTo(158, 355);
        ctx.stroke();

        ctx.save();
        ctx.translate(148, 322);
        ctx.rotate(-0.55);
        ctx.fillStyle = "#ffe066";
        ctx.fillRect(-16, -6, 38, 12);
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(20, -8, 6, 16);
        ctx.restore();
      },
      onPointerDown(x, y, helpers) {
        launchMeteor(x, y);
        helpers.sfx("sparkle");
      }
    };
  })();

  /* =========================================================
     SCENE 1: WHY WE HAVE SEASONS (23.5° Axial Tilt Lab)
     ========================================================= */
  scenes[1] = (function () {
    const stars = makeStars(80);
    const seasons = [
      {
        id: 0,
        btn: "☀️ June (Summer)",
        angle: Math.PI,
        badge: "☀️ June: North Half Tilts TOWARD Sun → India Summer!",
        caption: "Direct sunlight & long sunny days in India! (Winter in Australia)"
      },
      {
        id: 1,
        btn: "🍂 Sept (Autumn)",
        angle: Math.PI * 0.5,
        badge: "🍂 September Equinox: Equal Day & Night!",
        caption: "Sunlight shines evenly on both the North and South halves!"
      },
      {
        id: 2,
        btn: "❄️ Dec (Winter)",
        angle: 0,
        badge: "❄️ Dec: North Half Tilts AWAY → India Winter!",
        caption: "Slanted, gentler sunlight cools India—while Australia enjoys summer!"
      },
      {
        id: 3,
        btn: "🌸 March (Spring)",
        angle: Math.PI * 1.5,
        badge: "🌸 March Equinox: Flowers Bloom for Spring!",
        caption: "Equal sunlight again as India warms up toward summer!"
      }
    ];

    let targetIdx = 0;
    let currentAngle = Math.PI;

    function shortestAngleDiff(from, to) {
      let d = (to - from) % (Math.PI * 2);
      if (d > Math.PI) d -= Math.PI * 2;
      if (d < -Math.PI) d += Math.PI * 2;
      return d;
    }

    return {
      init(helpers) {
        targetIdx = 0;
        currentAngle = seasons[0].angle;

        const renderBtns = () => {
          helpers.setControls(
            seasons.map((s, idx) => ({
              label: s.btn,
              active: targetIdx === idx,
              onClick: () => {
                targetIdx = idx;
                helpers.sfx("pop");
                helpers.setBadge(s.badge);
                helpers.mascotSay(s.caption, idx === 0 ? "cool" : "curious");
                renderBtns();
              }
            }))
          );
        };

        helpers.setBadge(seasons[0].badge);
        renderBtns();
        this._renderBtns = renderBtns;
      },
      update(dt) {
        const diff = shortestAngleDiff(currentAngle, seasons[targetIdx].angle);
        currentAngle += diff * Math.min(1, dt * 5.5);
      },
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#050920", "#111a44");

        const cx = w / 2;
        const cy = 205;
        const rx = 195;
        const ry = 92;

        // Orbit Path
        ctx.strokeStyle = "rgba(180, 205, 255, 0.25)";
        ctx.setLineDash([6, 6]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Season Orbit Markers
        ctx.font = "700 11px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(255,255,255,0.55)";
        ctx.fillText("JUNE", cx - rx, cy - 48);
        ctx.fillText("DEC", cx + rx, cy - 48);
        ctx.fillText("MARCH", cx, cy - ry - 14);
        ctx.fillText("SEPT", cx, cy + ry + 20);

        // Central Glowing Sun
        const sunG = ctx.createRadialGradient(cx, cy, 8, cx, cy, 52);
        sunG.addColorStop(0, "#fffde0");
        sunG.addColorStop(0.55, "#ffb800");
        sunG.addColorStop(1, "rgba(255, 110, 0, 0)");
        ctx.fillStyle = sunG;
        ctx.beginPath();
        ctx.arc(cx, cy, 52, 0, Math.PI * 2);
        ctx.fill();

        // Earth Position on Orbit
        const ex = cx + Math.cos(currentAngle) * rx;
        const ey = cy + Math.sin(currentAngle) * ry;
        const R = 34;
        const tilt = 0.41; // 23.5 degrees constant axial tilt

        // Sunlight Rays from Sun to Earth
        const rayAng = Math.atan2(ey - cy, ex - cx);
        ctx.strokeStyle = "rgba(255, 224, 102, 0.42)";
        ctx.lineWidth = 2;
        [-14, 0, 14].forEach((offset) => {
          const ox = -Math.sin(rayAng) * offset;
          const oy = Math.cos(rayAng) * offset;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(rayAng) * 44 + ox, cy + Math.sin(rayAng) * 44 + oy);
          ctx.lineTo(ex - Math.cos(rayAng) * (R + 8) + ox, ey - Math.sin(rayAng) * (R + 8) + oy);
          ctx.stroke();
        });

        // Draw Tilted Earth
        ctx.save();
        ctx.translate(ex, ey);

        ctx.save();
        ctx.rotate(tilt);
        ctx.strokeStyle = "#ffe066";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, -R - 14);
        ctx.lineTo(0, R + 14);
        ctx.stroke();

        ctx.fillStyle = "#ffe066";
        ctx.font = "700 11px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("N", 0, -R - 18);
        ctx.fillText("S", 0, R + 24);

        const eG = ctx.createRadialGradient(-10, -10, 4, 0, 0, R);
        eG.addColorStop(0, "#4cc9ff");
        eG.addColorStop(1, "#1e4fd6");
        ctx.fillStyle = eG;
        ctx.beginPath();
        ctx.arc(0, 0, R, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-R, 0);
        ctx.lineTo(R, 0);
        ctx.stroke();

        ctx.fillStyle = "#3dd67d";
        ctx.beginPath();
        ctx.ellipse(-6, -11, 14, 9, 0.2, 0, Math.PI * 2);
        ctx.ellipse(8, 12, 11, 8, -0.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ff7b00";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, -11, 4.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Night Shadow Side (faces away from central Sun)
        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, R, 0, Math.PI * 2);
        ctx.clip();
        ctx.rotate(rayAng);
        ctx.fillStyle = "rgba(3, 8, 28, 0.65)";
        ctx.fillRect(0, -R, R + 2, R * 2);
        ctx.restore();

        ctx.restore();

        // Bottom Educational Caption
        ctx.fillStyle = "rgba(8, 15, 42, 0.88)";
        ctx.fillRect(20, h - 48, w - 40, 36);
        ctx.strokeStyle = "rgba(255, 216, 89, 0.45)";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(20, h - 48, w - 40, 36);
        ctx.fillStyle = "#ffffff";
        ctx.font = "700 13px Nunito, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(seasons[targetIdx].caption, w / 2, h - 25);
      },
      onPointerDown(x, y, helpers) {
        targetIdx = (targetIdx + 1) % seasons.length;
        helpers.sfx("pop");
        helpers.setBadge(seasons[targetIdx].badge);
        if (this._renderBtns) this._renderBtns();
      }
    };
  })();

  /* =========================================================
     SCENE 2: SOLAR & LUNAR ECLIPSES SIMULATOR (Angled Umbra)
     ========================================================= */
  scenes[2] = (function () {
    const stars = makeStars(85);
    let mode = "solar"; // solar | lunar
    let alignProgress = 0.5;
    let animating = false;

    return {
      init(helpers) {
        mode = "solar";
        alignProgress = 0.5;
        animating = false;

        const renderBtns = () => {
          helpers.setControls([
            {
              label: "🌑 Solar Eclipse (Daytime)",
              active: mode === "solar",
              onClick: () => {
                mode = "solar";
                alignProgress = 0.05;
                animating = true;
                helpers.sfx("swoosh");
                helpers.setBadge("🌑 Watch the Moon slide in front of the Sun!");
                helpers.mascotSay("Remember: Never look directly at a Solar Eclipse without certified eclipse glasses!", "cool");
                renderBtns();
              }
            },
            {
              label: "🩸 Lunar Eclipse (Blood Moon)",
              active: mode === "lunar",
              onClick: () => {
                mode = "lunar";
                alignProgress = 0.05;
                animating = true;
                helpers.sfx("swoosh");
                helpers.setBadge("🩸 Watch the Full Moon enter Earth's coppery red shadow!");
                helpers.mascotSay("Ooh! A Lunar Eclipse is 100% safe to watch with bare eyes!", "excited");
                renderBtns();
              }
            },
            {
              label: "▶ Replay Motion",
              onClick: () => {
                alignProgress = 0.04;
                animating = true;
                helpers.sfx("pop");
              }
            }
          ]);
        };

        helpers.setBadge("🌑 Solar Eclipse: Sun → Moon → Earth lined up!");
        renderBtns();
        this._helpers = helpers;
      },
      update(dt) {
        if (animating) {
          alignProgress += dt * 0.28;
          if (alignProgress >= 0.5 && alignProgress - dt * 0.28 < 0.5) {
            if (this._helpers) {
              this._helpers.sfx("sparkle");
              this._helpers.setBadge(
                mode === "solar"
                  ? "✨ TOTAL SOLAR ECLIPSE! Look at the Sun's glowing Corona!"
                  : "🩸 TOTAL LUNAR ECLIPSE! Earth's sunset light paints a Blood Moon!"
              );
            }
          }
          if (alignProgress >= 0.52) {
            alignProgress = 0.5;
            animating = false;
          }
        }
      },
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#040718", "#10193d");

        const sunX = 52;
        const midY = 232;
        const alignOffset = (alignProgress - 0.5) * 185;
        const totality = Math.max(0, 1 - Math.abs(alignOffset) / 36);

        // Glowing Sun on Left
        const sunG = ctx.createRadialGradient(sunX, midY, 15, sunX, midY, 85);
        sunG.addColorStop(0, "#fffde0");
        sunG.addColorStop(0.6, "#ffb800");
        sunG.addColorStop(1, "rgba(255, 110, 0, 0)");
        ctx.fillStyle = sunG;
        ctx.beginPath();
        ctx.arc(sunX, midY, 85, 0, Math.PI * 2);
        ctx.fill();

        if (mode === "solar") {
          const moonX = 280;
          const moonY = midY + alignOffset;
          const earthX = 465;
          const earthY = midY;

          // Sunlight Beam
          ctx.fillStyle = "rgba(255, 224, 102, 0.08)";
          ctx.beginPath();
          ctx.moveTo(sunX, midY - 62);
          ctx.lineTo(earthX, earthY - 82);
          ctx.lineTo(earthX, earthY + 82);
          ctx.lineTo(sunX, midY + 62);
          ctx.closePath();
          ctx.fill();

          // Physically Angled Dark Shadow Cone extending away from the Sun through the Moon
          const shadowSlope = (moonY - midY) / (moonX - sunX);
          const shadowEndY = moonY + shadowSlope * (earthX + 20 - moonX);
          ctx.fillStyle = "rgba(5, 8, 22, 0.85)";
          ctx.beginPath();
          ctx.moveTo(moonX, moonY - 19);
          ctx.lineTo(earthX + 20, shadowEndY - 4);
          ctx.lineTo(earthX + 20, shadowEndY + 4);
          ctx.lineTo(moonX, moonY + 19);
          ctx.closePath();
          ctx.fill();

          // Earth
          const eG = ctx.createRadialGradient(earthX - 24, earthY - 14, 8, earthX, earthY, 58);
          eG.addColorStop(0, "#50ccff");
          eG.addColorStop(1, "#1846b8");
          ctx.fillStyle = eG;
          ctx.beginPath();
          ctx.arc(earthX, earthY, 56, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#3dd67d";
          ctx.beginPath();
          ctx.ellipse(earthX - 18, earthY - 10, 18, 22, 0.2, 0, Math.PI * 2);
          ctx.fill();

          // Dark Eclipse Shadow Dot on Earth's daytime side aligned with angled cone
          const hitY = moonY + shadowSlope * (earthX - 42 - moonX);
          if (totality > 0.1 && Math.abs(hitY - earthY) < 46) {
            ctx.fillStyle = `rgba(5, 8, 22, ${0.85 * totality})`;
            ctx.beginPath();
            ctx.arc(earthX - 42, hitY, 13, 0, Math.PI * 2);
            ctx.fill();
          }

          // Moon
          ctx.fillStyle = "#cbd5e1";
          ctx.beginPath();
          ctx.arc(moonX, moonY, 19, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#1e293b";
          ctx.beginPath();
          ctx.arc(moonX + 3, moonY, 18, -Math.PI / 2, Math.PI / 2);
          ctx.fill();

          ctx.fillStyle = "#ffe066";
          ctx.font = "700 13px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("Sun", sunX + 10, midY + 94);
          ctx.fillText("Moon", moonX, moonY + 38);
          ctx.fillText("Earth", earthX, earthY + 76);

          // Sky View Inset (Top-Right): Corona Ring
          const ix = 520;
          const iy = 72;
          ctx.fillStyle = "#040714";
          ctx.strokeStyle = "#ffe066";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(ix, iy, 46, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          const cor = ctx.createRadialGradient(ix, iy, 16, ix, iy, 42);
          cor.addColorStop(0, "rgba(255, 250, 210, 0.95)");
          cor.addColorStop(0.55, `rgba(255, 210, 110, ${0.25 + totality * 0.5})`);
          cor.addColorStop(1, "rgba(255, 200, 100, 0)");
          ctx.fillStyle = cor;
          ctx.beginPath();
          ctx.arc(ix, iy, 42, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#ffd43b";
          ctx.beginPath();
          ctx.arc(ix, iy, 22, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#050712";
          ctx.beginPath();
          ctx.arc(ix, iy + alignOffset * 0.55, 21.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#cbd5ff";
          ctx.font = "700 10px Nunito, sans-serif";
          ctx.fillText("View From Earth", ix, iy + 59);
        } else {
          // LUNAR ECLIPSE: Sun (left) -> Earth (middle) -> Moon (right)
          const earthX = 275;
          const earthY = midY;
          const moonX = 465;
          const moonY = midY + alignOffset;

          const shG = ctx.createLinearGradient(earthX, midY, moonX + 75, midY);
          shG.addColorStop(0, "rgba(15, 8, 22, 0.92)");
          shG.addColorStop(0.7, "rgba(155, 38, 24, 0.55)");
          shG.addColorStop(1, "rgba(155, 38, 24, 0.12)");
          ctx.fillStyle = shG;
          ctx.beginPath();
          ctx.moveTo(earthX, earthY - 52);
          ctx.lineTo(moonX + 80, earthY - 26);
          ctx.lineTo(moonX + 80, earthY + 26);
          ctx.lineTo(earthX, earthY + 52);
          ctx.closePath();
          ctx.fill();

          const eG = ctx.createRadialGradient(earthX - 24, earthY - 12, 8, earthX, earthY, 54);
          eG.addColorStop(0, "#50ccff");
          eG.addColorStop(1, "#1846b8");
          ctx.fillStyle = eG;
          ctx.beginPath();
          ctx.arc(earthX, earthY, 52, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#3dd67d";
          ctx.beginPath();
          ctx.ellipse(earthX - 14, earthY - 8, 16, 20, 0.15, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "rgba(4, 8, 26, 0.72)";
          ctx.beginPath();
          ctx.arc(earthX, earthY, 52, -Math.PI / 2, Math.PI / 2);
          ctx.fill();

          const redMix = totality;
          const rCol = Math.round(230 - redMix * 35);
          const gCol = Math.round(234 - redMix * 165);
          const bCol = Math.round(244 - redMix * 198);
          ctx.fillStyle = `rgb(${rCol}, ${gCol}, ${bCol})`;
          ctx.beginPath();
          ctx.arc(moonX, moonY, 24, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#ffe066";
          ctx.font = "700 13px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("Sun", sunX + 10, midY + 94);
          ctx.fillText("Earth", earthX, earthY + 72);
          ctx.fillText(totality > 0.6 ? "Blood Moon!" : "Full Moon", moonX, moonY + 42);

          const ix = 520;
          const iy = 72;
          ctx.fillStyle = "#040714";
          ctx.strokeStyle = "#ff7b54";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(ix, iy, 46, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = `rgb(${rCol}, ${gCol}, ${bCol})`;
          ctx.beginPath();
          ctx.arc(ix, iy, 28, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#cbd5ff";
          ctx.font = "700 10px Nunito, sans-serif";
          ctx.fillText("View From Earth", ix, iy + 59);
        }
      },
      onPointerDown(x, y, helpers) {
        alignProgress = 0.05;
        animating = true;
        helpers.sfx("pop");
      }
    };
  })();

  /* =========================================================
     SCENE 3: OCEAN TIDES (Moon Pull & Two Tidal Bulges)
     ========================================================= */
  scenes[3] = (function () {
    const stars = makeStars(80);
    let moonAngle = 0;
    let earthRot = 0;
    let springTide = false;
    let spinning = true;

    return {
      init(helpers) {
        moonAngle = 0;
        earthRot = 0;
        springTide = false;
        spinning = true;

        const renderBtns = () => {
          helpers.setControls([
            {
              label: spinning ? "⏸ Pause Earth Spin" : "▶ Spin Earth",
              active: spinning,
              onClick: () => {
                spinning = !spinning;
                helpers.sfx("click");
                renderBtns();
              }
            },
            {
              label: springTide ? "🌊 Normal Tide" : "☀️+🌙 Spring Tide (Extra High!)",
              active: springTide,
              onClick: () => {
                springTide = !springTide;
                if (springTide) moonAngle = 0;
                helpers.sfx("sparkle");
                helpers.setBadge(
                  springTide
                    ? "🌊 SPRING TIDE! Sun + Moon pull together for extra-high waves!"
                    : "🌊 Watch the beach spin through 2 High Tides each day!"
                );
                renderBtns();
              }
            },
            {
              label: "🌙 Move Moon",
              onClick: () => {
                springTide = false;
                moonAngle += Math.PI / 4;
                helpers.sfx("pop");
                renderBtns();
              }
            }
          ]);
        };

        helpers.setBadge("🌊 Tap anywhere to move the Moon & pull the oceans!");
        renderBtns();
        this._renderBtns = renderBtns;
      },
      update(dt) {
        if (spinning) earthRot += dt * 0.72;
      },
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#050a22", "#101e4a");
        const cx = 315;
        const cy = 220;
        const earthR = 72;

        if (springTide) {
          const sunG = ctx.createRadialGradient(0, cy, 10, 0, cy, 180);
          sunG.addColorStop(0, "rgba(255, 224, 102, 0.85)");
          sunG.addColorStop(1, "rgba(255, 184, 0, 0)");
          ctx.fillStyle = sunG;
          ctx.fillRect(0, 0, 180, h);
          ctx.fillStyle = "#ffe066";
          ctx.font = "700 13px Fredoka, sans-serif";
          ctx.textAlign = "left";
          ctx.fillText("☀️ Sun Pulling!", 12, cy - 80);
        }

        ctx.strokeStyle = "rgba(180, 210, 255, 0.18)";
        ctx.setLineDash([5, 6]);
        ctx.beginPath();
        ctx.arc(cx, cy, 165, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        const bulgeRx = earthR + (springTide ? 38 : 24) + Math.sin(t * 3) * 2;
        const bulgeRy = earthR + 5;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(moonAngle);

        const oceanGrad = ctx.createRadialGradient(0, 0, earthR * 0.7, 0, 0, bulgeRx);
        oceanGrad.addColorStop(0, "rgba(56, 189, 248, 0.9)");
        oceanGrad.addColorStop(0.75, "rgba(14, 165, 233, 0.65)");
        oceanGrad.addColorStop(1, "rgba(125, 211, 252, 0.42)");
        ctx.fillStyle = oceanGrad;
        ctx.strokeStyle = "#7dd3fc";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(0, 0, bulgeRx, bulgeRy, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = "rgba(255, 224, 102, 0.55)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bulgeRx + 8, 0);
        ctx.lineTo(138, 0);
        ctx.stroke();

        ctx.restore();

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(earthRot);
        const eG = ctx.createRadialGradient(-18, -18, 8, 0, 0, earthR);
        eG.addColorStop(0, "#38a3ff");
        eG.addColorStop(1, "#1e4fd6");
        ctx.fillStyle = eG;
        ctx.beginPath();
        ctx.arc(0, 0, earthR, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#3dd67d";
        ctx.beginPath();
        ctx.ellipse(-18, -22, 24, 16, 0.3, 0, Math.PI * 2);
        ctx.ellipse(24, 18, 22, 18, -0.4, 0, Math.PI * 2);
        ctx.ellipse(-28, 24, 18, 13, 0.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fde68a";
        ctx.beginPath();
        ctx.arc(earthR - 4, 0, 12, -Math.PI / 2, Math.PI / 2);
        ctx.fill();
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(earthR - 2, -6, 9, 12);
        ctx.restore();

        const alignCos = Math.abs(Math.cos(earthRot - moonAngle));
        const isHigh = alignCos > 0.72;

        const mx = cx + Math.cos(moonAngle) * 165;
        const my = cy + Math.sin(moonAngle) * 165;
        ctx.fillStyle = "#e2e8f0";
        ctx.beginPath();
        ctx.arc(mx, my, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#94a3b8";
        ctx.beginPath();
        ctx.arc(mx - 6, my - 5, 5, 0, Math.PI * 2);
        ctx.arc(mx + 7, my + 6, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffe066";
        ctx.font = "700 12px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Moon", mx, my + 36);

        ctx.fillStyle = isHigh ? "rgba(2, 132, 199, 0.9)" : "rgba(217, 119, 6, 0.88)";
        ctx.beginPath();
        ctx.roundRect(18, h - 50, 250, 36, 12);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.font = "700 14px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(
          isHigh
            ? springTide
              ? "🌊 SUPER HIGH SPRING TIDE!"
              : "🌊 Beach Status: HIGH TIDE!"
            : "🏖️ Beach Status: LOW TIDE!",
          143,
          h - 27
        );
      },
      onPointerDown(x, y, helpers) {
        springTide = false;
        moonAngle = Math.atan2(y - 220, x - 315);
        helpers.sfx("pop");
        if (this._renderBtns) this._renderBtns();
      }
    };
  })();

  /* =========================================================
     SCENE 4: DANCING AURORAS (Night Sky Painter + Magnetic Shield)
     ========================================================= */
  scenes[4] = (function () {
    const stars = makeStars(95);
    let view = "sky";
    let stormEnergy = 0.2;
    let ripples = [];
    let windParticles = [];

    function spawnStorm() {
      stormEnergy = 1.0;
      for (let i = 0; i < 28; i++) {
        windParticles.push({
          x: -20 - Math.random() * 140,
          y: 120 + Math.random() * 200,
          vx: 190 + Math.random() * 90,
          vy: (Math.random() - 0.5) * 20,
          targetPole: i % 2 === 0 ? -1 : 1,
          life: 1
        });
      }
    }

    return {
      init(helpers) {
        view = "sky";
        stormEnergy = 0.35;
        ripples = [];
        windParticles = [];

        const renderBtns = () => {
          helpers.setControls([
            {
              label: "⚡ Send Solar Storm!",
              active: true,
              onClick: () => {
                spawnStorm();
                helpers.sfx("sparkle");
                helpers.setBadge(
                  view === "sky"
                    ? "🌌 Solar Storm! Oxygen glows Green & rare Ladakh Red!"
                    : "🧲 Magnetic Shield guiding particles to the Poles!"
                );
              }
            },
            {
              label: view === "sky" ? "🧲 See Magnetic Shield" : "🏔️ Back to Night Sky",
              onClick: () => {
                view = view === "sky" ? "shield" : "sky";
                if (view === "shield") spawnStorm();
                helpers.sfx("pop");
                helpers.setBadge(
                  view === "sky"
                    ? "✨ Tap the sky to ripple the glowing aurora curtains!"
                    : "🧲 Earth's Magnetic Shield steers solar wind to the Poles!"
                );
                renderBtns();
              }
            }
          ]);
        };

        helpers.setBadge("✨ Tap the sky to ripple the glowing aurora curtains!");
        renderBtns();
      },
      update(dt) {
        stormEnergy = Math.max(0.25, stormEnergy - dt * 0.25);
        ripples.forEach((r) => {
          r.life -= dt * 0.7;
        });
        ripples = ripples.filter((r) => r.life > 0);

        if (view === "shield") {
          if (Math.random() < dt * 7) {
            windParticles.push({
              x: -10,
              y: 130 + Math.random() * 180,
              vx: 180 + Math.random() * 60,
              vy: 0,
              targetPole: Math.random() < 0.5 ? -1 : 1,
              life: 1
            });
          }
          for (const p of windParticles) {
            const dy = 220 + p.targetPole * 68 - p.y;
            if (p.x > 165 && p.x < 395) {
              p.vy += dy * dt * 2.2;
            }
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            if (Math.hypot(p.x - 370, p.y - 220) < 62 || p.x > 610) {
              p.life = 0;
            }
          }
          windParticles = windParticles.filter((p) => p.life > 0);
        }
      },
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#030718", "#0c1b3d");

        if (view === "sky") {
          const layers = [
            { yBase: 190, colorMid: "rgba(34, 255, 160, 0.58)", colorTop: "rgba(168, 85, 247, 0.35)", spd: 1.1 },
            { yBase: 155, colorMid: "rgba(16, 224, 196, 0.45)", colorTop: "rgba(244, 63, 94, 0.42)", spd: 1.5 }
          ];

          for (const lay of layers) {
            for (let x = 0; x <= w; x += 10) {
              let boost = stormEnergy * 34;
              for (const r of ripples) {
                const d = Math.abs(x - r.x);
                if (d < 90) boost += (1 - d / 90) * 55 * r.life;
              }
              const waveY =
                lay.yBase +
                Math.sin(x * 0.015 + t * lay.spd) * 28 +
                Math.cos(x * 0.03 - t * 1.8) * 14;
              const rayH = 95 + boost + Math.sin(x * 0.04 + t * 2.2) * 20;

              const g = ctx.createLinearGradient(x, waveY - rayH, x, waveY + 25);
              g.addColorStop(0, "rgba(0,0,0,0)");
              g.addColorStop(0.32, lay.colorTop);
              g.addColorStop(0.75, lay.colorMid);
              g.addColorStop(1, "rgba(0,0,0,0)");
              ctx.fillStyle = g;
              ctx.fillRect(x, waveY - rayH, 12, rayH + 25);
            }
          }

          ctx.fillStyle = "#08122b";
          ctx.beginPath();
          ctx.moveTo(0, 365);
          ctx.lineTo(90, 290);
          ctx.lineTo(185, 345);
          ctx.lineTo(310, 268);
          ctx.lineTo(435, 338);
          ctx.lineTo(525, 285);
          ctx.lineTo(600, 350);
          ctx.lineTo(600, 440);
          ctx.lineTo(0, 440);
          ctx.closePath();
          ctx.fill();

          const lakeG = ctx.createLinearGradient(0, 365, 0, h);
          lakeG.addColorStop(0, "rgba(34, 255, 160, 0.26)");
          lakeG.addColorStop(1, "rgba(10, 18, 45, 0.95)");
          ctx.fillStyle = lakeG;
          ctx.fillRect(0, 365, w, h - 365);
        } else {
          ctx.fillStyle = "#ffb800";
          ctx.beginPath();
          ctx.arc(-40, 220, 82, 0, Math.PI * 2);
          ctx.fill();

          const ex = 370;
          const ey = 220;
          ctx.strokeStyle = "rgba(56, 189, 248, 0.42)";
          ctx.lineWidth = 2.5;
          [85, 125, 165].forEach((rad) => {
            ctx.beginPath();
            ctx.ellipse(ex - rad * 0.48, ey, rad * 0.65, rad * 0.85, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(ex + rad * 0.48, ey, rad * 0.65, rad * 0.85, 0, 0, Math.PI * 2);
            ctx.stroke();
          });

          for (const p of windParticles) {
            ctx.fillStyle = "#ffe066";
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
            ctx.fill();
          }

          const eG = ctx.createRadialGradient(ex - 20, ey - 16, 8, ex, ey, 64);
          eG.addColorStop(0, "#4cc9ff");
          eG.addColorStop(1, "#1e4fd6");
          ctx.fillStyle = eG;
          ctx.beginPath();
          ctx.arc(ex, ey, 64, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#3dd67d";
          ctx.beginPath();
          ctx.ellipse(ex - 12, ey - 8, 22, 18, 0.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = "#22ff99";
          ctx.lineWidth = 5 + Math.sin(t * 7) * 2;
          ctx.beginPath();
          ctx.ellipse(ex, ey - 58, 26, 8, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.ellipse(ex, ey + 58, 26, 8, 0, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = "#ffe066";
          ctx.font = "700 13px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("☀️ Solar Wind", 82, 125);
          ctx.fillStyle = "#22ff99";
          ctx.fillText("North Aurora!", ex, ey - 76);
          ctx.fillText("South Aurora!", ex, ey + 86);
        }
      },
      onPointerDown(x, y, helpers) {
        if (view === "sky") {
          ripples.push({ x, life: 1 });
          stormEnergy = Math.min(1, stormEnergy + 0.35);
          helpers.sfx("sparkle");
        } else {
          spawnStorm();
          helpers.sfx("sparkle");
        }
      }
    };
  })();

  /* =========================================================
     SCENE 5: SHOOTING STARS, METEORS & LONAR CRATER LAKE
     ========================================================= */
  scenes[5] = (function () {
    const stars = makeStars(95);
    let meteors = [];
    let impacts = [];
    let timers = [];

    function clearTimers() {
      timers.forEach((id) => clearTimeout(id));
      timers = [];
    }

    function spawnMeteor(x, y, isMeteorite = false) {
      meteors.push({
        x: x ?? 60 + Math.random() * 340,
        y: y ?? 25 + Math.random() * 65,
        vx: (isMeteorite ? 170 : 280) + Math.random() * 90,
        vy: (isMeteorite ? 210 : 140) + Math.random() * 55,
        isMeteorite,
        life: 1
      });
    }

    return {
      init(helpers) {
        clearTimers();
        meteors = [];
        impacts = [];

        helpers.setBadge("🌠 Tap the sky for Meteors (Shooting Stars)!");
        helpers.setControls([
          {
            label: "🌠 Trigger Meteor Shower!",
            active: true,
            onClick: () => {
              helpers.sfx("sparkle");
              helpers.setBadge("✨ Dazzling Meteor Shower! Count the shooting stars!");
              for (let i = 0; i < 12; i++) {
                timers.push(
                  setTimeout(() => {
                    spawnMeteor(40 + Math.random() * 360, 15 + Math.random() * 75, false);
                  }, i * 160)
                );
              }
            }
          },
          {
            label: "🪨 Drop a Rare Meteorite!",
            onClick: () => {
              spawnMeteor(165, 22, true);
              helpers.sfx("swoosh");
              helpers.setBadge("🪨 Watch! A big Meteorite survives all the way to the ground!");
              helpers.mascotSay("When a space rock lands on Earth, scientists call it a METEORITE—like the one that carved Lonar Lake!", "excited");
            }
          }
        ]);
        this._helpers = helpers;
      },
      cleanup() {
        clearTimers();
      },
      update(dt) {
        for (const m of meteors) {
          m.x += m.vx * dt;
          m.y += m.vy * dt;

          if (!m.isMeteorite) {
            m.life -= dt * 1.25;
          } else if (m.y >= 352) {
            m.life = 0;
            impacts.push({ x: m.x, y: 356, r: 10, life: 1 });
            if (this._helpers) this._helpers.sfx("boing");
          }
        }
        meteors = meteors.filter((m) => m.life > 0 && m.x < 640 && m.y < 370);

        impacts.forEach((im) => {
          im.r += dt * 75;
          im.life -= dt * 0.75;
        });
        impacts = impacts.filter((im) => im.life > 0);
      },
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#040717", "#111b44");

        const atmo = ctx.createLinearGradient(0, 150, 0, 290);
        atmo.addColorStop(0, "rgba(56, 189, 248, 0)");
        atmo.addColorStop(0.5, "rgba(56, 189, 248, 0.14)");
        atmo.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.fillStyle = atmo;
        ctx.fillRect(0, 150, w, 140);

        ctx.fillStyle = "rgba(125, 211, 252, 0.55)";
        ctx.font = "600 11px Nunito, sans-serif";
        ctx.textAlign = "right";
        ctx.fillText("Earth's Protective Atmosphere (Air Blanket)", w - 16, 224);

        ctx.fillStyle = "#14223e";
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(0, 342);
        ctx.quadraticCurveTo(160, 326, 270, 355);
        ctx.quadraticCurveTo(440, 330, 600, 344);
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#0ea5e9";
        ctx.beginPath();
        ctx.ellipse(395, 384, 92, 22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#bae6fd";
        ctx.font = "700 11px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Lonar-Style Crater Lake", 395, 420);

        for (const m of meteors) {
          const tailFactor = m.isMeteorite ? 0.24 : 0.19;
          const grad = ctx.createLinearGradient(
            m.x,
            m.y,
            m.x - m.vx * tailFactor,
            m.y - m.vy * tailFactor
          );
          grad.addColorStop(0, m.isMeteorite ? "#ff7b00" : "#ffffff");
          grad.addColorStop(0.4, m.isMeteorite ? "rgba(255, 140, 0, 0.85)" : "rgba(125, 249, 255, 0.75)");
          grad.addColorStop(1, "rgba(255, 255, 255, 0)");

          ctx.strokeStyle = grad;
          ctx.lineWidth = m.isMeteorite ? 8 : 3.5;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(m.x - m.vx * tailFactor, m.y - m.vy * tailFactor);
          ctx.stroke();

          ctx.fillStyle = m.isMeteorite ? "#ffd43b" : "#ffffff";
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.isMeteorite ? 7 : 3, 0, Math.PI * 2);
          ctx.fill();
        }

        for (const im of impacts) {
          ctx.strokeStyle = `rgba(255, 210, 90, ${im.life})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(im.x, im.y, im.r, im.r * 0.32, 0, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 232, 130, ${im.life})`;
          ctx.font = "700 14px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("🪨 Meteorite Landed!", im.x, im.y - 24);
        }
      },
      onPointerDown(x, y, helpers) {
        spawnMeteor(x, Math.min(200, y), false);
        helpers.sfx("sparkle");
      }
    };
  })();

  /* =========================================================
     SCENE 6: INDIA'S BALCONY SKY GUIDE (Collinear Dhruva Pointer)
     ========================================================= */
  scenes[6] = (function () {
    const bgStars = makeStars(85, 600, 355);
    let showPointer = false;
    let selectedId = null;

    const skyObjects = [
      {
        id: "venus",
        name: "Venus (Evening Star)",
        x: 92,
        y: 255,
        r: 9,
        color: "#fff7cc",
        steady: true,
        info: "Venus shines super bright and STEADY near the sunset horizon—never twinkling!"
      },
      {
        id: "jupiter",
        name: "Jupiter",
        x: 195,
        y: 138,
        r: 7.5,
        color: "#ffe4b5",
        steady: true,
        info: "Jupiter glows a calm creamy-white high up in the sky. Planets shine steady!"
      },
      {
        id: "saptarishi",
        name: "Saptarishi (Big Dipper)",
        x: 325,
        y: 195,
        r: 22,
        color: "#93c5fd",
        steady: false,
        info: "Saptarishi has 7 twinkling stars shaped like a spoon. Its front 2 stars point straight to Dhruva Tara!"
      },
      {
        id: "dhruva",
        name: "Dhruva Tara (Pole Star)",
        x: 384,
        y: 88,
        r: 8,
        color: "#e0f2fe",
        steady: false,
        info: "Dhruva Tara stays right above the North Pole all night—India's ancient sky compass!"
      },
      {
        id: "orion",
        name: "Orion's Belt",
        x: 515,
        y: 215,
        r: 22,
        color: "#fde68a",
        steady: false,
        info: "Spot Orion easily by looking for 3 bright twinkling stars lined up neatly in his belt!"
      }
    ];

    const dipperPts = [
      [250, 225], [278, 212], [306, 218], [334, 228],
      [350, 258], [392, 246], [390, 206]
    ];

    const orionBelt = [
      [496, 224], [514, 216], [532, 208]
    ];

    return {
      init(helpers) {
        showPointer = false;
        selectedId = "venus";

        const renderBtns = () => {
          helpers.setControls([
            {
              label: showPointer ? "🧭 Hide Pointer Line" : "🧭 Find Dhruva Tara!",
              active: showPointer,
              onClick: () => {
                showPointer = !showPointer;
                if (showPointer) {
                  selectedId = "dhruva";
                  helpers.sfx("sparkle");
                  helpers.setBadge("🧭 Follow Saptarishi's 2 front stars straight to Dhruva Tara!");
                  helpers.speak("Follow the two front stars of Saptarishi straight up to find Dhruva Tara, the North Pole Star!");
                } else {
                  helpers.sfx("click");
                }
                renderBtns();
              }
            },
            {
              label: "🔊 Hear Sky Tip",
              onClick: () => {
                const obj = skyObjects.find((o) => o.id === selectedId) || skyObjects[0];
                helpers.speak(obj.info);
              }
            }
          ]);
        };

        helpers.setBadge("🔭 Tap Venus, Jupiter, Saptarishi, Dhruva Tara, or Orion!");
        renderBtns();
        this._renderBtns = renderBtns;
      },
      update() {},
      draw(ctx, w, h, t) {
        const sky = ctx.createLinearGradient(0, 0, 0, 365);
        sky.addColorStop(0, "#050a24");
        sky.addColorStop(0.7, "#112257");
        sky.addColorStop(1, "#3b2c68");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        const westGlow = ctx.createRadialGradient(50, 355, 10, 50, 355, 165);
        westGlow.addColorStop(0, "rgba(255, 138, 76, 0.55)");
        westGlow.addColorStop(1, "rgba(255, 138, 76, 0)");
        ctx.fillStyle = westGlow;
        ctx.fillRect(0, 180, 230, 190);

        for (const s of bgStars) {
          const a = 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
          ctx.fillStyle = `rgba(255,250,230,${a.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw Saptarishi Pattern
        ctx.strokeStyle = "rgba(147, 197, 253, 0.45)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        dipperPts.forEach(([px, py], i) => {
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.lineTo(dipperPts[3][0], dipperPts[3][1]);
        ctx.stroke();

        dipperPts.forEach(([px, py], idx) => {
          const tw = 3.2 + Math.sin(t * 6 + idx) * 1.1;
          ctx.fillStyle = "#e0f2fe";
          ctx.beginPath();
          ctx.arc(px, py, tw, 0, Math.PI * 2);
          ctx.fill();
        });

        // Collinear Pointer Line from Saptarishi's 2 Front Bowl Stars (392,246) -> (390,206) -> Dhruva Tara (384,88)
        if (showPointer) {
          ctx.save();
          ctx.strokeStyle = "#ffe066";
          ctx.lineWidth = 3;
          ctx.setLineDash([7, 6]);
          ctx.beginPath();
          ctx.moveTo(392, 246);
          ctx.lineTo(384, 98);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        // Draw Orion's 3-Star Belt + Bright Shoulders
        ctx.strokeStyle = "rgba(253, 230, 138, 0.38)";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(482, 165);
        ctx.lineTo(496, 224);
        ctx.lineTo(532, 208);
        ctx.lineTo(552, 170);
        ctx.stroke();

        orionBelt.forEach(([ox, oy], i) => {
          const tw = 3.6 + Math.sin(t * 7 + i) * 1.2;
          ctx.fillStyle = "#fef08a";
          ctx.beginPath();
          ctx.arc(ox, oy, tw, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.fillStyle = "#fb923c";
        ctx.beginPath();
        ctx.arc(482, 165, 4.5 + Math.sin(t * 5) * 0.8, 0, Math.PI * 2);
        ctx.fill();

        // Draw Steady Planets (Venus & Jupiter) and Dhruva Tara
        for (const obj of skyObjects) {
          if (obj.id === "venus" || obj.id === "jupiter" || obj.id === "dhruva") {
            const rad = obj.steady ? obj.r : obj.r * 0.72 + Math.sin(t * 6) * 1.4;
            const halo = ctx.createRadialGradient(obj.x, obj.y, 2, obj.x, obj.y, rad * 2.6);
            halo.addColorStop(0, obj.color);
            halo.addColorStop(1, "rgba(255,255,255,0)");
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(obj.x, obj.y, rad * 2.6, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = obj.color;
            ctx.beginPath();
            ctx.arc(obj.x, obj.y, rad * 0.75, 0, Math.PI * 2);
            ctx.fill();
          }

          if (selectedId === obj.id) {
            ctx.strokeStyle = "#ffe066";
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(obj.x, obj.y, Math.max(18, obj.r + 10) + Math.sin(t * 6) * 2, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.fillStyle = selectedId === obj.id ? "#ffe066" : "rgba(235, 242, 255, 0.84)";
          ctx.font = selectedId === obj.id ? "700 12px Fredoka, sans-serif" : "600 10px Nunito, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(obj.name, obj.x, obj.y - Math.max(14, obj.r + 6));
        }

        // Balcony Parapet & Compass Directions
        ctx.fillStyle = "#0a1026";
        ctx.fillRect(0, 360, w, 80);
        ctx.fillStyle = "#1e294d";
        ctx.fillRect(0, 355, w, 10);

        ctx.fillStyle = "#93c5fd";
        ctx.font = "700 12px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("W (Sunset)", 75, 379);
        ctx.fillStyle = "#ffe066";
        ctx.fillText("N (North)", 384, 379);
        ctx.fillStyle = "#93c5fd";
        ctx.fillText("E", 560, 379);

        // Selected Tip Strip
        const activeObj = skyObjects.find((o) => o.id === selectedId) || skyObjects[0];
        ctx.fillStyle = "rgba(8, 15, 42, 0.9)";
        ctx.fillRect(14, h - 46, w - 28, 34);
        ctx.strokeStyle = "rgba(255, 216, 89, 0.45)";
        ctx.strokeRect(14, h - 46, w - 28, 34);
        ctx.fillStyle = "#ffffff";
        ctx.font = "700 12px Nunito, sans-serif";
        ctx.fillText(activeObj.info, w / 2, h - 24);
      },
      onPointerDown(x, y, helpers) {
        let best = null;
        let bestDist = Infinity;
        for (const obj of skyObjects) {
          const d = Math.hypot(x - obj.x, y - obj.y);
          if (d < Math.max(42, obj.r + 24) && d < bestDist) {
            bestDist = d;
            best = obj;
          }
        }
        if (best) {
          selectedId = best.id;
          if (best.id === "dhruva" || best.id === "saptarishi") showPointer = true;
          helpers.sfx("sparkle");
          helpers.setBadge(`🔭 ${best.name}`);
          helpers.mascotSay(best.info, "proud");
          helpers.speak(best.info);
          if (this._renderBtns) this._renderBtns();
        }
      }
    };
  })();

  return scenes;
})();