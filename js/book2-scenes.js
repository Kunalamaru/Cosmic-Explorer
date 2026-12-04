/* =========================================================
   Cosmic Explorer — Book 2 Interactive Canvas Scenes (Ch 0–6)
   NASA & ISRO Photorealistic Graphics Edition (Requires gfx-engine.js)
   ========================================================= */
window.COSMIC_BOOK_SCENES = window.COSMIC_BOOK_SCENES || {};

window.COSMIC_BOOK_SCENES.book2 = (function () {
  const G = window.CosmicGfx;
  const scenes = {};

  /* =========================================================
     SCENE 0: BOOK 2 COVER (Himalayan Auroras & Crescent Moon)
     ========================================================= */
  scenes[0] = (function () {
    const stars = G.makeSpectralStars(130, 600, 440, 200);
    let meteors = [];
    let auroraBoost = 0.4;

    function launchMeteor(x, y) {
      meteors.push({
        x: x !== undefined ? x : 70 + Math.random() * 340,
        y: y !== undefined ? y : 30 + Math.random() * 120,
        vx: 300 + Math.random() * 130,
        vy: 105 + Math.random() * 65,
        life: 1
      });
      auroraBoost = 1;
    }

    return {
      init(helpers) {
        meteors = [];
        auroraBoost = 0.45;
        helpers.setBadge("🌌 Tap the Night Sky for Volumetric Auroras & Shooting Stars!");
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
        if (auroraBoost > 0) auroraBoost = Math.max(0, auroraBoost - dt * 0.55);
        if (Math.random() < dt * 0.48) launchMeteor();
        meteors.forEach((m) => {
          m.x += m.vx * dt;
          m.y += m.vy * dt;
          m.life -= dt * 1.05;
        });
        meteors = meteors.filter((m) => m.life > 0);
      },
      draw(ctx, w, h, t) {
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#020512",
          mid: "#07112b",
          bottom: "#0f2248",
          nebulaTintA: "rgba(16, 185, 129, 0.08)",
          nebulaTintB: "rgba(99, 102, 241, 0.1)"
        });

        // Volumetric Aurora Ribbons (Vertical Atmospheric Ray Columns)
        for (let x = 0; x <= w; x += 8) {
          const baseY = 175 + Math.sin(x * 0.013 + t * 1.05) * 28 + Math.cos(x * 0.024 - t * 1.4) * 14;
          const colH = 85 + auroraBoost * 48 + Math.sin(x * 0.045 + t * 2.1) * 18;
          const g = ctx.createLinearGradient(x, baseY - colH, x, baseY + 18);
          g.addColorStop(0, "rgba(168, 85, 247, 0)");
          g.addColorStop(0.28, `rgba(192, 132, 252, ${(0.18 + auroraBoost * 0.22).toFixed(2)})`);
          g.addColorStop(0.7, `rgba(34, 245, 168, ${(0.28 + auroraBoost * 0.28).toFixed(2)})`);
          g.addColorStop(1, "rgba(34, 245, 168, 0)");
          ctx.fillStyle = g;
          ctx.fillRect(x, baseY - colH, 9, colH + 18);
        }

        // Photorealistic LRO Crescent Moon with Subtle Earthshine
        const mx = 486;
        const my = 104;
        const halo = ctx.createRadialGradient(mx, my, 24, mx, my, 76);
        halo.addColorStop(0, "rgba(255, 240, 190, 0.42)");
        halo.addColorStop(1, "rgba(255, 240, 190, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(mx, my, 76, 0, Math.PI * 2);
        ctx.fill();

        G.drawMoonLRO(ctx, mx, my, 33, t);
        ctx.save();
        ctx.beginPath();
        ctx.arc(mx, my, 33.5, 0, Math.PI * 2);
        ctx.clip();
        ctx.fillStyle = "rgba(4, 10, 28, 0.84)";
        ctx.beginPath();
        ctx.arc(mx - 12, my - 3, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Shooting Stars with Ionized Tails
        for (const m of meteors) {
          const tail = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 0.16, m.y - m.vy * 0.16);
          tail.addColorStop(0, `rgba(255, 252, 232, ${m.life})`);
          tail.addColorStop(0.5, `rgba(110, 231, 183, ${(m.life * 0.7).toFixed(2)})`);
          tail.addColorStop(1, "rgba(110, 231, 183, 0)");
          ctx.strokeStyle = tail;
          ctx.lineWidth = 2.8;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(m.x - m.vx * 0.16, m.y - m.vy * 0.16);
          ctx.stroke();
        }

        // Layered Himalayan Ridge Silhouette (Hanle Observatory Style)
        ctx.fillStyle = "#0b1734";
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(0, 326);
        ctx.lineTo(95, 276);
        ctx.lineTo(185, 314);
        ctx.lineTo(310, 260);
        ctx.lineTo(445, 312);
        ctx.lineTo(540, 272);
        ctx.lineTo(600, 310);
        ctx.lineTo(600, h);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#060c1f";
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(0, 348);
        ctx.quadraticCurveTo(150, 298, 285, 346);
        ctx.quadraticCurveTo(450, 292, 600, 340);
        ctx.lineTo(600, h);
        ctx.closePath();
        ctx.fill();

        // Hanle-Style Astronomical Observatory Dome on Ridge
        ctx.fillStyle = "#cbd5e1";
        ctx.beginPath();
        ctx.arc(154, 324, 18, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#94a3b8";
        ctx.fillRect(136, 324, 36, 12);
        ctx.strokeStyle = "#1e293b";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(154, 307);
        ctx.lineTo(164, 318);
        ctx.stroke();

        G.drawTelemetryHUD(ctx, w, h, {
          tag: "HANLE SKY • 4,500 M",
          accent: "rgba(45, 212, 191, 0.55)"
        });
      },
      onPointerDown(x, y, helpers) {
        launchMeteor(x, y);
        helpers.sfx("sparkle");
      }
    };
  })();

  /* =========================================================
     SCENE 1: WHY WE HAVE SEASONS (23.5° Axial Tilt Blue Marble)
     ========================================================= */
  scenes[1] = (function () {
    const stars = G.makeSpectralStars(110, 600, 440, 201);
    const seasons = [
      {
        id: 0,
        btn: "☀️ June (Summer)",
        angle: Math.PI,
        badge: "☀️ June Solstice: North Half Tilts TOWARD Sun → India Summer!",
        caption: "Direct sunlight & long sunny days in India! (Winter in Australia)"
      },
      {
        id: 1,
        btn: "🍂 Sept (Autumn)",
        angle: Math.PI * 0.5,
        badge: "🍂 September Equinox: Equal Day & Night Worldwide!",
        caption: "Sunlight shines evenly on both the North and South hemispheres!"
      },
      {
        id: 2,
        btn: "❄️ Dec (Winter)",
        angle: 0,
        badge: "❄️ Dec Solstice: North Half Tilts AWAY → India Winter!",
        caption: "Slanted, gentler sunlight cools India—while Australia enjoys summer!"
      },
      {
        id: 3,
        btn: "🌸 March (Spring)",
        angle: Math.PI * 1.5,
        badge: "🌸 March Equinox: Equal Sunlight Returns for Spring!",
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
        currentAngle += diff * Math.min(1, dt * 5.2);
      },
      draw(ctx, w, h, t) {
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#020512",
          mid: "#050b20",
          bottom: "#0b1434"
        });

        const cx = w / 2;
        const cy = 204;
        const rx = 196;
        const ry = 92;

        // Orbital Ecliptic Plane Ellipse
        ctx.strokeStyle = "rgba(148, 185, 255, 0.25)";
        ctx.setLineDash([6, 6]);
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.font = "700 11px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(226, 232, 240, 0.6)";
        ctx.fillText("JUNE", cx - rx, cy - 54);
        ctx.fillText("DEC", cx + rx, cy - 54);
        ctx.fillText("MARCH", cx, cy - ry - 14);
        ctx.fillText("SEPT", cx, cy + ry + 20);

        // NASA SDO Central Sun
        G.drawSunSDO(ctx, cx, cy, 34, t, { coronaScale: 2.25, streamers: false });

        // Earth Position & Sunlight Vector
        const ex = cx + Math.cos(currentAngle) * rx;
        const ey = cy + Math.sin(currentAngle) * ry;
        const R = 36;
        const tilt = 0.41; // 23.5° axial obliquity (constant direction in space)
        const sunDirFromEarth = Math.atan2(cy - ey, cx - ex);

        // Parallel Solar Rays hitting Earth
        ctx.strokeStyle = "rgba(255, 230, 125, 0.42)";
        ctx.lineWidth = 1.8;
        [-15, 0, 15].forEach((offset) => {
          const ox = -Math.sin(sunDirFromEarth) * offset;
          const oy = Math.cos(sunDirFromEarth) * offset;
          ctx.beginPath();
          ctx.moveTo(cx - Math.cos(sunDirFromEarth) * 44 + ox, cy - Math.sin(sunDirFromEarth) * 44 + oy);
          ctx.lineTo(ex + Math.cos(sunDirFromEarth) * (R + 8) + ox, ey + Math.sin(sunDirFromEarth) * (R + 8) + oy);
          ctx.stroke();
        });

        // Tilted Blue Marble Earth + Golden 23.5° Axis Rod
        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(tilt);

        // Axis Pole Rod
        ctx.strokeStyle = "#ffe066";
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(0, -R - 15);
        ctx.lineTo(0, R + 15);
        ctx.stroke();

        ctx.fillStyle = "#ffe066";
        ctx.font = "700 11px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("N (23.5°)", 0, -R - 20);
        ctx.fillText("S", 0, R + 25);

        // Blue Marble Earth rotated inside tilted frame (compensate lightAngle by -tilt)
        G.drawEarthNASA(ctx, 0, 0, R, t, {
          rot: t * 0.45,
          lightAngle: sunDirFromEarth - tilt,
          nightShadow: true,
          cityLights: true
        });

        // Equator Reference Line & Northern Hemisphere India Pin
        ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(-R, 0);
        ctx.lineTo(R, 0);
        ctx.stroke();

        ctx.fillStyle = "#ff7b00";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, -R * 0.34, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.restore();

        G.drawTelemetryHUD(ctx, w, h, {
          tag: "AXIAL TILT • 23.5° OBLIQUITY",
          accent: "rgba(45, 212, 191, 0.6)",
          caption: seasons[targetIdx].caption
        });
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
     SCENE 2: SOLAR & LUNAR ECLIPSES (Angled Umbra & Corona Ring)
     ========================================================= */
  scenes[2] = (function () {
    const stars = G.makeSpectralStars(115, 600, 440, 202);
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
                helpers.setBadge("🌑 Watch the Moon cast its dark umbra shadow onto Earth!");
                helpers.mascotSay("Safety Rule: Never look directly at a Solar Eclipse without certified eclipse glasses!", "cool");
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
                helpers.setBadge("🩸 Watch the Full Moon glide into Earth's coppery red umbra!");
                helpers.mascotSay("A Lunar Eclipse is 100% safe to watch with bare eyes!", "excited");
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

        helpers.setBadge("🌑 Solar Eclipse: Sun → Moon → Earth aligned!");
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
                  ? "✨ TOTAL SOLAR ECLIPSE! Pearly Solar Corona & Diamond Ring!"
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
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#02040d",
          mid: "#05091a",
          bottom: "#0b122e"
        });

        const sunX = 48;
        const midY = 232;
        const alignOffset = (alignProgress - 0.5) * 185;
        const totality = Math.max(0, 1 - Math.abs(alignOffset) / 34);

        // NASA SDO Sun on Left
        G.drawSunSDO(ctx, sunX, midY, 54, t, { coronaScale: 2.0, streamers: false });

        if (mode === "solar") {
          const moonX = 278;
          const moonY = midY + alignOffset;
          const earthX = 468;
          const earthY = midY;

          // Subtle Sunlight Cone
          ctx.fillStyle = "rgba(255, 228, 130, 0.06)";
          ctx.beginPath();
          ctx.moveTo(sunX, midY - 56);
          ctx.lineTo(earthX, earthY - 84);
          ctx.lineTo(earthX, earthY + 84);
          ctx.lineTo(sunX, midY + 56);
          ctx.closePath();
          ctx.fill();

          // Physically Angled Umbra Cone Extending Away From Sun Through Moon
          const shadowSlope = (moonY - midY) / (moonX - sunX);
          const shadowEndY = moonY + shadowSlope * (earthX + 18 - moonX);
          ctx.fillStyle = "rgba(2, 5, 16, 0.88)";
          ctx.beginPath();
          ctx.moveTo(moonX, moonY - 19);
          ctx.lineTo(earthX + 18, shadowEndY - 3.5);
          ctx.lineTo(earthX + 18, shadowEndY + 3.5);
          ctx.lineTo(moonX, moonY + 19);
          ctx.closePath();
          ctx.fill();

          // Blue Marble Earth
          G.drawEarthNASA(ctx, earthX, earthY, 56, t, {
            rot: 1.15,
            lightAngle: Math.PI,
            nightShadow: true,
            cityLights: true
          });

          // Dark Eclipse Umbra Spot on Earth's Daylight Side
          const hitY = moonY + shadowSlope * (earthX - 42 - moonX);
          if (totality > 0.08 && Math.abs(hitY - earthY) < 46) {
            const umbraDot = ctx.createRadialGradient(earthX - 42, hitY, 2, earthX - 42, hitY, 15);
            umbraDot.addColorStop(0, `rgba(2, 5, 16, ${(0.92 * totality).toFixed(2)})`);
            umbraDot.addColorStop(1, "rgba(2, 5, 16, 0)");
            ctx.fillStyle = umbraDot;
            ctx.beginPath();
            ctx.arc(earthX - 42, hitY, 15, 0, Math.PI * 2);
            ctx.fill();
          }

          // Photorealistic LRO Moon with Night Side Facing Earth
          G.drawMoonLRO(ctx, moonX, moonY, 19, t, { lightAngle: Math.PI });
          ctx.fillStyle = "rgba(3, 6, 18, 0.85)";
          ctx.beginPath();
          ctx.arc(moonX, moonY, 19, -Math.PI / 2, Math.PI / 2);
          ctx.fill();

          ctx.fillStyle = "#ffe066";
          ctx.font = "700 12px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("Sun", sunX + 12, midY + 86);
          ctx.fillText("Moon", moonX, moonY + 36);
          ctx.fillText("Earth", earthX, earthY + 74);

          // Telescopic Earth-View Inset (Top-Right): Pearly NASA Solar Corona + Diamond Ring!
          const ix = 520;
          const iy = 72;
          ctx.save();
          ctx.beginPath();
          ctx.arc(ix, iy, 46, 0, Math.PI * 2);
          ctx.fillStyle = "#02040c";
          ctx.fill();
          ctx.clip();

          // Pearly white radial coronal streamers during totality
          if (totality > 0.25) {
            for (let k = 0; k < 10; k++) {
              const ang = (Math.PI * 2 * k) / 10 + 0.2;
              const len = 36 + (k % 2) * 12;
              const sg = ctx.createLinearGradient(ix, iy, ix + Math.cos(ang) * len, iy + Math.sin(ang) * len);
              sg.addColorStop(0.42, `rgba(224, 242, 255, ${(0.55 * totality).toFixed(2)})`);
              sg.addColorStop(1, "rgba(224, 242, 255, 0)");
              ctx.strokeStyle = sg;
              ctx.lineWidth = 7;
              ctx.beginPath();
              ctx.moveTo(ix, iy);
              ctx.lineTo(ix + Math.cos(ang) * len, iy + Math.sin(ang) * len);
              ctx.stroke();
            }
          }

          G.drawSunSDO(ctx, ix, iy, 21, t, { coronaScale: 1.75, streamers: false });
          ctx.fillStyle = "#03050d";
          ctx.beginPath();
          ctx.arc(ix, iy + alignOffset * 0.52, 20.6, 0, Math.PI * 2);
          ctx.fill();

          if (totality > 0.85) {
            G.drawLensFlare(ctx, ix + 19, iy - 6, 18, "rgba(255, 252, 220, 0.9)");
          }
          ctx.restore();

          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(ix, iy, 46, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = "#cbd5ff";
          ctx.font = "700 10px Nunito, sans-serif";
          ctx.fillText("View From Earth", ix, iy + 59);
        } else {
          // LUNAR ECLIPSE: Sun -> Earth -> Full Moon entering Red Umbra
          const earthX = 274;
          const earthY = midY;
          const moonX = 466;
          const moonY = midY + alignOffset;

          // Refracted Sunset Red Umbra Cone
          const shG = ctx.createLinearGradient(earthX, midY, moonX + 82, midY);
          shG.addColorStop(0, "rgba(10, 4, 16, 0.92)");
          shG.addColorStop(0.65, "rgba(170, 42, 22, 0.56)");
          shG.addColorStop(1, "rgba(170, 42, 22, 0.08)");
          ctx.fillStyle = shG;
          ctx.beginPath();
          ctx.moveTo(earthX, earthY - 52);
          ctx.lineTo(moonX + 82, earthY - 24);
          ctx.lineTo(moonX + 82, earthY + 24);
          ctx.lineTo(earthX, earthY + 52);
          ctx.closePath();
          ctx.fill();

          G.drawEarthNASA(ctx, earthX, earthY, 52, t, {
            rot: 1.15,
            lightAngle: Math.PI,
            nightShadow: true,
            cityLights: true
          });

          // LRO Moon with Progressive Coppery Blood-Moon Refraction Tint
          G.drawMoonLRO(ctx, moonX, moonY, 24, t, {
            lightAngle: Math.PI,
            bloodMix: totality
          });

          ctx.fillStyle = "#ffe066";
          ctx.font = "700 12px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("Sun", sunX + 12, midY + 86);
          ctx.fillText("Earth", earthX, earthY + 70);
          ctx.fillText(totality > 0.6 ? "Blood Moon!" : "Full Moon", moonX, moonY + 42);

          // Telescopic Earth-View Inset (Top-Right)
          const ix = 520;
          const iy = 72;
          ctx.fillStyle = "#03050f";
          ctx.strokeStyle = "#f97316";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(ix, iy, 46, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          G.drawMoonLRO(ctx, ix, iy, 28, t, { bloodMix: totality });
          ctx.fillStyle = "#cbd5ff";
          ctx.font = "700 10px Nunito, sans-serif";
          ctx.fillText("View From Earth", ix, iy + 59);
        }

        G.drawTelemetryHUD(ctx, w, h, {
          tag: mode === "solar" ? "ECLIPSE • UMBRA SHADOW" : "BLOOD MOON • RAYLEIGH RED",
          accent: mode === "solar" ? "rgba(250, 204, 21, 0.58)" : "rgba(249, 115, 22, 0.62)",
          caption: "Tap anywhere on the canvas to replay the orbital eclipse alignment!"
        });
      },
      onPointerDown(x, y, helpers) {
        alignProgress = 0.05;
        animating = true;
        helpers.sfx("pop");
      }
    };
  })();

  /* =========================================================
     SCENE 3: OCEAN TIDES (Blue Marble + LRO Moon Tidal Bulges)
     ========================================================= */
  scenes[3] = (function () {
    const stars = G.makeSpectralStars(110, 600, 440, 203);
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
                    ? "🌊 SPRING TIDE! Sun + Moon gravity pull together for extra-high seas!"
                    : "🌊 Watch the coastal lighthouse spin through 2 High Tides each day!"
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

        helpers.setBadge("🌊 Tap anywhere to orbit the Moon & stretch Earth's oceans!");
        renderBtns();
        this._renderBtns = renderBtns;
      },
      update(dt) {
        if (spinning) earthRot += dt * 0.72;
      },
      draw(ctx, w, h, t) {
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#020514",
          mid: "#060f2b",
          bottom: "#0b1a44"
        });
        const cx = 315;
        const cy = 216;
        const earthR = 72;

        if (springTide) {
          G.drawSunSDO(ctx, -30, cy, 62, t, { coronaScale: 2.3, streamers: false });
          ctx.fillStyle = "#ffe066";
          ctx.font = "700 12px Fredoka, sans-serif";
          ctx.textAlign = "left";
          ctx.fillText("☀️ Sun Gravity Aligned!", 18, cy - 84);
        }

        // Lunar Orbit Track
        ctx.strokeStyle = "rgba(148, 197, 255, 0.22)";
        ctx.setLineDash([5, 6]);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(cx, cy, 164, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Translucent Shimmering Ocean Tidal Envelope
        const bulgeRx = earthR + (springTide ? 38 : 24) + Math.sin(t * 3) * 2;
        const bulgeRy = earthR + 5;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(moonAngle);

        const oceanGrad = ctx.createRadialGradient(0, 0, earthR * 0.72, 0, 0, bulgeRx);
        oceanGrad.addColorStop(0, "rgba(56, 189, 248, 0.85)");
        oceanGrad.addColorStop(0.75, "rgba(14, 165, 233, 0.52)");
        oceanGrad.addColorStop(1, "rgba(125, 211, 252, 0.28)");
        ctx.fillStyle = oceanGrad;
        ctx.strokeStyle = "rgba(125, 211, 252, 0.88)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, bulgeRx, bulgeRy, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Gravitational Force Vector Arrows
        ctx.strokeStyle = "rgba(255, 224, 102, 0.65)";
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(bulgeRx + 6, 0);
        ctx.lineTo(136, 0);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // Photorealistic Blue Marble Earth (North-Pole View Style)
        G.drawEarthNASA(ctx, cx, cy, earthR, t, {
          rot: earthRot,
          lightAngle: Math.PI,
          nightShadow: false
        });

        // Rotating Coastal Beach & Red Lighthouse Marker on Rim
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(earthRot);
        ctx.fillStyle = "#fde68a";
        ctx.beginPath();
        ctx.arc(earthR - 3, 0, 11, -Math.PI / 2, Math.PI / 2);
        ctx.fill();
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(earthR - 2, -5.5, 9, 11);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(earthR + 1, -2, 3, 4);
        ctx.restore();

        // Photorealistic LRO Moon
        const mx = cx + Math.cos(moonAngle) * 164;
        const my = cy + Math.sin(moonAngle) * 164;
        G.drawMoonLRO(ctx, mx, my, 22, t, { lightAngle: Math.PI });
        ctx.fillStyle = "#ffe066";
        ctx.font = "700 12px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Moon", mx, my + 36);

        // Live Beach Tidal Status Bar
        const alignCos = Math.abs(Math.cos(earthRot - moonAngle));
        const isHigh = alignCos > 0.72;
        G.drawTelemetryHUD(ctx, w, h, {
          tag: springTide ? "SPRING TIDE • MAX PULL" : "TIDAL CYCLE • 2 HIGH / DAY",
          accent: isHigh ? "rgba(56, 189, 248, 0.75)" : "rgba(251, 146, 60, 0.7)",
          barBg: isHigh ? "rgba(3, 105, 161, 0.9)" : "rgba(180, 83, 9, 0.88)",
          caption: isHigh
            ? springTide
              ? "🌊 SUPER HIGH SPRING TIDE at our Beach! Sun + Moon pulling together!"
              : "🌊 Beach Status: HIGH TIDE! Our coast is inside a lunar ocean bulge!"
            : "🏖️ Beach Status: LOW TIDE! Great time to build sandcastles!"
        });
      },
      onPointerDown(x, y, helpers) {
        springTide = false;
        moonAngle = Math.atan2(y - 216, x - 315);
        helpers.sfx("pop");
        if (this._renderBtns) this._renderBtns();
      }
    };
  })();

  /* =========================================================
     SCENE 4: DANCING AURORAS (Ladakh Sky + NASA Magnetosphere)
     ========================================================= */
  scenes[4] = (function () {
    const stars = G.makeSpectralStars(120, 600, 440, 204);
    let view = "sky"; // sky | shield
    let stormEnergy = 0.35;
    let ripples = [];
    let windParticles = [];

    function spawnStorm() {
      stormEnergy = 1.0;
      for (let i = 0; i < 32; i++) {
        windParticles.push({
          x: -20 - Math.random() * 140,
          y: 110 + Math.random() * 210,
          vx: 195 + Math.random() * 95,
          vy: (Math.random() - 0.5) * 22,
          targetPole: i % 2 === 0 ? -1 : 1,
          life: 1
        });
      }
    }

    return {
      init(helpers) {
        view = "sky";
        stormEnergy = 0.4;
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
                    ? "🌌 Geomagnetic Storm! Oxygen glows Green & High-Altitude Ladakh Red!"
                    : "🧲 NASA Magnetosphere steering charged Solar Wind into Polar Ovals!"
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
                    ? "✨ Tap the night sky to ripple glowing aurora curtains!"
                    : "🧲 Earth's Magnetosphere deflects solar plasma toward the Poles!"
                );
                renderBtns();
              }
            }
          ]);
        };

        helpers.setBadge("✨ Tap the night sky to ripple the glowing aurora curtains!");
        renderBtns();
      },
      update(dt) {
        stormEnergy = Math.max(0.28, stormEnergy - dt * 0.24);
        ripples.forEach((r) => {
          r.life -= dt * 0.68;
        });
        ripples = ripples.filter((r) => r.life > 0);

        if (view === "shield") {
          if (Math.random() < dt * 8) {
            windParticles.push({
              x: -10,
              y: 120 + Math.random() * 200,
              vx: 185 + Math.random() * 65,
              vy: 0,
              targetPole: Math.random() < 0.5 ? -1 : 1,
              life: 1
            });
          }
          for (const p of windParticles) {
            const dy = 216 + p.targetPole * 64 - p.y;
            if (p.x > 165 && p.x < 405) {
              p.vy += dy * dt * 2.3;
            }
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            if (Math.hypot(p.x - 375, p.y - 216) < 60 || p.x > 610) {
              p.life = 0;
            }
          }
          windParticles = windParticles.filter((p) => p.life > 0);
        }
      },
      draw(ctx, w, h, t) {
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#020512",
          mid: "#06112b",
          bottom: "#0b1c3d"
        });

        if (view === "sky") {
          const layers = [
            { yBase: 200, colorMid: "rgba(34, 255, 168, 0.56)", colorTop: "rgba(168, 85, 247, 0.36)", spd: 1.05 },
            { yBase: 162, colorMid: "rgba(16, 224, 196, 0.44)", colorTop: "rgba(244, 63, 94, 0.46)", spd: 1.45 }
          ];

          for (const lay of layers) {
            for (let x = 0; x <= w; x += 8) {
              let boost = stormEnergy * 38;
              for (const r of ripples) {
                const d = Math.abs(x - r.x);
                if (d < 95) boost += (1 - d / 95) * 60 * r.life;
              }
              const waveY =
                lay.yBase +
                Math.sin(x * 0.015 + t * lay.spd) * 28 +
                Math.cos(x * 0.032 - t * 1.7) * 14;
              const rayH = 98 + boost + Math.sin(x * 0.045 + t * 2.2) * 20;

              const g = ctx.createLinearGradient(x, waveY - rayH, x, waveY + 24);
              g.addColorStop(0, "rgba(0,0,0,0)");
              g.addColorStop(0.28, lay.colorTop);
              g.addColorStop(0.76, lay.colorMid);
              g.addColorStop(1, "rgba(0,0,0,0)");
              ctx.fillStyle = g;
              ctx.fillRect(x, waveY - rayH, 10, rayH + 24);
            }
          }

          // Snow-Dusted Ladakh Mountain Silhouette
          ctx.fillStyle = "#081229";
          ctx.beginPath();
          ctx.moveTo(0, 355);
          ctx.lineTo(86, 286);
          ctx.lineTo(182, 336);
          ctx.lineTo(312, 260);
          ctx.lineTo(432, 332);
          ctx.lineTo(525, 282);
          ctx.lineTo(600, 342);
          ctx.lineTo(600, 440);
          ctx.lineTo(0, 440);
          ctx.closePath();
          ctx.fill();

          // Alpine Lake Mirroring the Shimmering Green & Red Aurora
          const lakeG = ctx.createLinearGradient(0, 352, 0, h);
          lakeG.addColorStop(0, `rgba(34, 255, 168, ${(0.24 + stormEnergy * 0.16).toFixed(2)})`);
          lakeG.addColorStop(0.55, "rgba(16, 48, 86, 0.85)");
          lakeG.addColorStop(1, "rgba(6, 12, 30, 0.96)");
          ctx.fillStyle = lakeG;
          ctx.fillRect(0, 352, w, h - 352);

          G.drawTelemetryHUD(ctx, w, h, {
            tag: "AURORA • OXYGEN & NITROGEN",
            accent: "rgba(52, 211, 153, 0.62)",
            caption: "Tap the sky to send magnetic ripples through the dancing aurora curtains!"
          });
        } else {
          // NASA SDO Sun Limb Blowing Solar Wind from Left
          G.drawSunSDO(ctx, -38, 216, 74, t, { coronaScale: 2.1, streamers: false });

          const ex = 375;
          const ey = 216;

          // Bow Shock Magnetopause Front Shield Arc
          const bow = ctx.createLinearGradient(165, 216, 245, 216);
          bow.addColorStop(0, "rgba(56, 189, 248, 0.55)");
          bow.addColorStop(1, "rgba(56, 189, 248, 0)");
          ctx.strokeStyle = bow;
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.arc(ex - 25, ey, 185, Math.PI * 0.62, Math.PI * 1.38);
          ctx.stroke();

          // Dipole Magnetic Field Lines (Compressed on Sunward Side, Stretched Tail on Right)
          ctx.strokeStyle = "rgba(96, 195, 255, 0.42)";
          ctx.lineWidth = 2;
          [82, 118, 154].forEach((rad) => {
            ctx.beginPath();
            ctx.ellipse(ex - rad * 0.42, ey, rad * 0.6, rad * 0.82, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(ex + rad * 0.62, ey, rad * 0.85, rad * 0.84, 0, 0, Math.PI * 2);
            ctx.stroke();
          });

          // Glowing Solar Wind Plasma Particles
          for (const p of windParticles) {
            ctx.fillStyle = "#fde047";
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2.8, 0, Math.PI * 2);
            ctx.fill();
          }

          // Photorealistic Blue Marble Earth
          G.drawEarthNASA(ctx, ex, ey, 62, t, {
            rot: t * 0.14,
            lightAngle: Math.PI,
            nightShadow: true,
            cityLights: true
          });

          // Glowing Green Polar Aurora Ovals at North & South Magnetic Poles
          ctx.save();
          ctx.strokeStyle = "#34d399";
          ctx.shadowColor = "#34d399";
          ctx.shadowBlur = 12;
          ctx.lineWidth = 4.5 + Math.sin(t * 7) * 1.6;
          ctx.beginPath();
          ctx.ellipse(ex, ey - 55, 24, 7.5, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.ellipse(ex, ey + 55, 24, 7.5, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();

          ctx.fillStyle = "#ffe066";
          ctx.font = "700 12px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("☀️ Solar Wind", 92, 118);
          ctx.fillStyle = "#34d399";
          ctx.fillText("North Aurora Oval", ex, ey - 72);
          ctx.fillText("South Aurora Oval", ex, ey + 82);

          G.drawTelemetryHUD(ctx, w, h, {
            tag: "MAGNETOSPHERE • SHIELD ACTIVE",
            accent: "rgba(56, 189, 248, 0.6)",
            caption: "Earth's magnetic shield deflects dangerous solar wind safely toward the Poles!"
          });
        }
      },
      onPointerDown(x, y, helpers) {
        if (view === "sky") {
          ripples.push({ x, life: 1 });
          stormEnergy = Math.min(1, stormEnergy + 0.36);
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
    const stars = G.makeSpectralStars(120, 600, 440, 205);
    let meteors = [];
    let impacts = [];
    let timers = [];

    function clearTimers() {
      timers.forEach((id) => clearTimeout(id));
      timers = [];
    }

    function spawnMeteor(x, y, isMeteorite = false) {
      meteors.push({
        x: x !== undefined ? x : 55 + Math.random() * 340,
        y: y !== undefined ? y : 25 + Math.random() * 65,
        vx: (isMeteorite ? 175 : 290) + Math.random() * 90,
        vy: (isMeteorite ? 215 : 140) + Math.random() * 55,
        isMeteorite,
        life: 1
      });
    }

    return {
      init(helpers) {
        clearTimers();
        meteors = [];
        impacts = [];

        helpers.setBadge("🌠 Tap the sky for Meteors burning up in Earth's Atmosphere!");
        helpers.setControls([
          {
            label: "🌠 Trigger Meteor Shower!",
            active: true,
            onClick: () => {
              helpers.sfx("sparkle");
              helpers.setBadge("✨ Dazzling Meteor Shower! Comet dust flashing at 70 km/s!");
              for (let i = 0; i < 12; i++) {
                timers.push(
                  setTimeout(() => {
                    spawnMeteor(35 + Math.random() * 365, 16 + Math.random() * 72, false);
                  }, i * 160)
                );
              }
            }
          },
          {
            label: "🪨 Drop a Rare Meteorite!",
            onClick: () => {
              spawnMeteor(165, 20, true);
              helpers.sfx("swoosh");
              helpers.setBadge("🪨 Watch! A large Meteorite survives atmospheric entry to land!");
              helpers.mascotSay("When a space rock survives the fiery fall and hits Earth, it's called a METEORITE—just like Lonar Lake!", "excited");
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
          } else if (m.y >= 346) {
            m.life = 0;
            impacts.push({ x: m.x, y: 350, r: 10, life: 1 });
            if (this._helpers) this._helpers.sfx("boing");
          }
        }
        meteors = meteors.filter((m) => m.life > 0 && m.x < 640 && m.y < 366);

        impacts.forEach((im) => {
          im.r += dt * 78;
          im.life -= dt * 0.72;
        });
        impacts = impacts.filter((im) => im.life > 0);
      },
      draw(ctx, w, h, t) {
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#02040e",
          mid: "#07102a",
          bottom: "#11224d"
        });

        // Glowing Mesosphere / Upper Atmosphere Airglow Band (80–100 km)
        const atmo = ctx.createLinearGradient(0, 145, 0, 295);
        atmo.addColorStop(0, "rgba(56, 189, 248, 0)");
        atmo.addColorStop(0.5, "rgba(56, 189, 248, 0.16)");
        atmo.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.fillStyle = atmo;
        ctx.fillRect(0, 145, w, 150);

        ctx.fillStyle = "rgba(147, 212, 255, 0.65)";
        ctx.font = "700 10.5px Nunito, sans-serif";
        ctx.textAlign = "right";
        ctx.fillText("UPPER ATMOSPHERE • 100 KM AIR SHIELD", w - 20, 218);

        // Deccan Basalt Plateau Silhouette (Maharashtra)
        const terr = ctx.createLinearGradient(0, 322, 0, h);
        terr.addColorStop(0, "#1e2e4a");
        terr.addColorStop(1, "#0b1326");
        ctx.fillStyle = terr;
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(0, 336);
        ctx.quadraticCurveTo(165, 318, 285, 344);
        ctx.quadraticCurveTo(440, 320, 600, 338);
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();

        // Photorealistic Lonar Crater Lake (Basalt Rim + Emerald-Teal Saline Water)
        ctx.fillStyle = "#334155";
        ctx.beginPath();
        ctx.ellipse(396, 368, 102, 24, 0, 0, Math.PI * 2);
        ctx.fill();
        const lakeG = ctx.createRadialGradient(396, 368, 8, 396, 368, 92);
        lakeG.addColorStop(0, "#0ea5e9");
        lakeG.addColorStop(0.65, "#0d9488");
        lakeG.addColorStop(1, "#0f172a");
        ctx.fillStyle = lakeG;
        ctx.beginPath();
        ctx.ellipse(396, 369, 88, 18, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#bae6fd";
        ctx.font = "700 10.5px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Lonar Crater Lake, Maharashtra", 396, 372);

        // Meteors & Bolide Meteorite with Incandescent Plasma Tails
        for (const m of meteors) {
          const tailFactor = m.isMeteorite ? 0.26 : 0.2;
          const grad = ctx.createLinearGradient(
            m.x,
            m.y,
            m.x - m.vx * tailFactor,
            m.y - m.vy * tailFactor
          );
          grad.addColorStop(0, "#ffffff");
          grad.addColorStop(0.28, m.isMeteorite ? "#fb923c" : "#67e8f9");
          grad.addColorStop(0.65, m.isMeteorite ? "rgba(234, 88, 12, 0.72)" : "rgba(52, 211, 153, 0.48)");
          grad.addColorStop(1, "rgba(255, 255, 255, 0)");

          ctx.strokeStyle = grad;
          ctx.lineWidth = m.isMeteorite ? 9 : 3.5;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(m.x - m.vx * tailFactor, m.y - m.vy * tailFactor);
          ctx.stroke();

          if (m.isMeteorite) {
            G.drawLensFlare(ctx, m.x, m.y, 24, "rgba(255, 196, 92, 0.85)");
          } else {
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(m.x, m.y, 2.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Meteorite Impact Shockwave Ring
        for (const im of impacts) {
          ctx.strokeStyle = `rgba(253, 224, 71, ${im.life})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(im.x, im.y, im.r, im.r * 0.3, 0, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 238, 150, ${im.life})`;
          ctx.font = "700 13.5px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("🪨 Meteorite Landed!", im.x, im.y - 24);
        }

        G.drawTelemetryHUD(ctx, w, h, {
          tag: "METEOR WATCH • 70 KM/S",
          accent: "rgba(56, 189, 248, 0.58)",
          caption: "Tap the night sky for shooting stars, or drop a meteorite near Lonar Crater!"
        });
      },
      onPointerDown(x, y, helpers) {
        spawnMeteor(x, Math.min(195, y), false);
        helpers.sfx("sparkle");
      }
    };
  })();

  /* =========================================================
     SCENE 6: INDIA'S BALCONY SKY GUIDE (Collinear Dhruva Pointer)
     ========================================================= */
  scenes[6] = (function () {
    const bgStars = G.makeSpectralStars(110, 600, 350, 206);
    let showPointer = false;
    let selectedId = "venus";

    const skyObjects = [
      {
        id: "venus",
        name: "Venus (Evening Star)",
        x: 92,
        y: 255,
        r: 9,
        color: "#fff7d6",
        steady: true,
        info: "Venus shines super bright and STEADY near the sunset horizon—never twinkling!"
      },
      {
        id: "jupiter",
        name: "Jupiter",
        x: 192,
        y: 136,
        r: 7.5,
        color: "#ffe7c2",
        steady: true,
        info: "Jupiter glows a calm creamy-white high up in the sky. Planets shine steady!"
      },
      {
        id: "saptarishi",
        name: "Saptarishi (Big Dipper)",
        x: 325,
        y: 215,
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
        y: 214,
        r: 22,
        color: "#fde68a",
        steady: false,
        info: "Spot Orion easily by looking for 3 bright twinkling stars lined up neatly in his belt!"
      }
    ];

    const dipperPts = [
      [246, 224], [276, 212], [306, 218], [334, 228],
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
        // Authentic Deep Astronomical Twilight Gradient
        const sky = ctx.createLinearGradient(0, 0, 0, 355);
        sky.addColorStop(0, "#020616");
        sky.addColorStop(0.62, "#0b1a44");
        sky.addColorStop(0.88, "#25295c");
        sky.addColorStop(1, "#573660");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        // Warm Western Sunset Afterglow
        const westGlow = ctx.createRadialGradient(48, 348, 8, 48, 348, 175);
        westGlow.addColorStop(0, "rgba(255, 146, 76, 0.58)");
        westGlow.addColorStop(0.5, "rgba(217, 102, 86, 0.22)");
        westGlow.addColorStop(1, "rgba(255, 138, 76, 0)");
        ctx.fillStyle = westGlow;
        ctx.fillRect(0, 170, 240, 190);

        for (const s of bgStars) {
          const a = 0.26 + 0.74 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
          ctx.fillStyle = `rgba(${s.rgb},${a.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Saptarishi (Big Dipper) with Twinkling Spectral Stars
        ctx.strokeStyle = selectedId === "saptarishi" ? "rgba(255, 224, 102, 0.72)" : "rgba(147, 197, 253, 0.45)";
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        dipperPts.forEach(([px, py], i) => {
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.lineTo(dipperPts[3][0], dipperPts[3][1]);
        ctx.stroke();

        dipperPts.forEach(([px, py], idx) => {
          const tw = 2.8 + Math.sin(t * 6.5 + idx) * 1.1;
          const halo = ctx.createRadialGradient(px, py, 1, px, py, tw * 3.5);
          halo.addColorStop(0, "#ffffff");
          halo.addColorStop(0.45, idx === 6 ? "#fde047" : "#bae6fd");
          halo.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(px, py, tw * 3.5, 0, Math.PI * 2);
          ctx.fill();
        });

        // Collinear Pointer Line from Front Bowl Stars (392,246) -> (390,206) -> Dhruva Tara (384,88)
        if (showPointer) {
          ctx.save();
          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = 2.6;
          ctx.setLineDash([7, 6]);
          ctx.beginPath();
          ctx.moveTo(392, 246);
          ctx.lineTo(384, 98);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        // Orion Constellation + Orange Betelgeuse + Blue Rigel + Faint M42 Nebula
        const m42 = ctx.createRadialGradient(514, 244, 2, 514, 244, 16);
        m42.addColorStop(0, "rgba(244, 114, 182, 0.45)");
        m42.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = m42;
        ctx.beginPath();
        ctx.arc(514, 244, 16, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = selectedId === "orion" ? "rgba(255, 224, 102, 0.72)" : "rgba(253, 230, 138, 0.38)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(482, 165);
        ctx.lineTo(496, 224);
        ctx.lineTo(532, 208);
        ctx.lineTo(552, 170);
        ctx.moveTo(496, 224);
        ctx.lineTo(488, 286);
        ctx.moveTo(532, 208);
        ctx.lineTo(548, 280);
        ctx.stroke();

        orionBelt.forEach(([ox, oy], i) => {
          const tw = 3.2 + Math.sin(t * 7 + i) * 1.1;
          ctx.fillStyle = "#e0f2fe";
          ctx.beginPath();
          ctx.arc(ox, oy, tw, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.fillStyle = "#fb923c"; // Betelgeuse
        ctx.beginPath();
        ctx.arc(482, 165, 4.6 + Math.sin(t * 5) * 0.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#93c5fd"; // Rigel
        ctx.beginPath();
        ctx.arc(548, 280, 4.2 + Math.sin(t * 6) * 0.8, 0, Math.PI * 2);
        ctx.fill();

        // Steady Planets (Venus & Jupiter) and Dhruva Tara
        for (const obj of skyObjects) {
          if (obj.id === "venus" || obj.id === "jupiter" || obj.id === "dhruva") {
            const rad = obj.steady ? obj.r : obj.r * 0.72 + Math.sin(t * 6) * 1.3;
            G.drawLensFlare(ctx, obj.x, obj.y, rad * 3.1, obj.steady ? "rgba(255, 245, 200, 0.55)" : "rgba(186, 230, 253, 0.55)");

            ctx.fillStyle = obj.color;
            ctx.beginPath();
            ctx.arc(obj.x, obj.y, rad * 0.72, 0, Math.PI * 2);
            ctx.fill();
          }

          if (selectedId === obj.id) {
            ctx.strokeStyle = "#fde047";
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(obj.x, obj.y, Math.max(18, obj.r + 10) + Math.sin(t * 6) * 2, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.fillStyle = selectedId === obj.id ? "#fde047" : "rgba(235, 242, 255, 0.86)";
          ctx.font = selectedId === obj.id ? "700 12px Fredoka, sans-serif" : "600 10.5px Nunito, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(obj.name, obj.x, obj.y - Math.max(15, obj.r + 7));
        }

        // Rooftop Parapet Wall & Compass Bearings
        ctx.fillStyle = "#070c1e";
        ctx.fillRect(0, 352, w, 88);
        ctx.fillStyle = "#1e294d";
        ctx.fillRect(0, 348, w, 8);

        ctx.fillStyle = "#93c5fd";
        ctx.font = "700 11.5px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("W (Sunset)", 75, 372);
        ctx.fillStyle = "#fde047";
        ctx.fillText("N (North)", 384, 372);
        ctx.fillStyle = "#93c5fd";
        ctx.fillText("E", 558, 372);

        const activeObj = skyObjects.find((o) => o.id === selectedId) || skyObjects[0];
        G.drawTelemetryHUD(ctx, w, h, {
          tag: "TERRACE SKY • STEADY VS TWINKLE",
          accent: "rgba(250, 204, 21, 0.55)",
          caption: activeObj.info
        });
      },
      onPointerDown(x, y, helpers) {
        let best = null;
        let bestDist = Infinity;

        // Check expanded Saptarishi stars directly so tapping any part of the Big Dipper works
        for (const [px, py] of dipperPts) {
          const d = Math.hypot(x - px, y - py);
          if (d < 28 && d < bestDist) {
            bestDist = d;
            best = skyObjects.find((o) => o.id === "saptarishi");
          }
        }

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