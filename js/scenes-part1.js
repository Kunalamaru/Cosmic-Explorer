/* =========================================================
   Cosmic Explorer — Book 1 Interactive Canvas Scenes (Ch 0–5)
   NASA & ISRO Photorealistic Graphics Edition (Requires gfx-engine.js)
   ========================================================= */
window.CosmicScenes = window.CosmicScenes || {};

(function () {
  const G = window.CosmicGfx;

  /* =========================================================
     SCENE 0: BOOK 1 COVER (ISS Orbital Horizon & LVM3 Flyby)
     ========================================================= */
  window.CosmicScenes[0] = (function () {
    const stars = G.makeSpectralStars(130, 600, 440, 10);
    let meteors = [];
    let sparkles = [];

    function spawnMeteor(x, y) {
      const sx = x !== undefined ? x : 60 + Math.random() * 320;
      const sy = y !== undefined ? y : 25 + Math.random() * 140;
      meteors.push({
        x: sx,
        y: sy,
        vx: 290 + Math.random() * 130,
        vy: 95 + Math.random() * 75,
        life: 1
      });
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 * i) / 8 + Math.random() * 0.3;
        sparkles.push({
          x: sx,
          y: sy,
          vx: Math.cos(a) * (35 + Math.random() * 45),
          vy: Math.sin(a) * (35 + Math.random() * 45),
          life: 1
        });
      }
    }

    return {
      init(helpers) {
        meteors = [];
        sparkles = [];
        helpers.setBadge("✨ Tap space to launch shooting stars across Earth's horizon!");
        helpers.setControls([
          {
            label: "🌠 Shooting Star",
            onClick: () => {
              spawnMeteor();
              helpers.sfx("sparkle");
            }
          },
          {
            label: "🚀 Start Book 1 →",
            active: true,
            onClick: () => helpers.goNextChapter()
          }
        ]);
      },
      update(dt) {
        if (Math.random() < dt * 0.45) spawnMeteor();
        meteors.forEach((m) => {
          m.x += m.vx * dt;
          m.y += m.vy * dt;
          m.life -= dt * 1.1;
        });
        meteors = meteors.filter((m) => m.life > 0);

        sparkles.forEach((sp) => {
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          sp.life -= dt * 1.4;
        });
        sparkles = sparkles.filter((sp) => sp.life > 0);
      },
      draw(ctx, w, h, t) {
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#02040c",
          mid: "#050a1e",
          bottom: "#0b1a3d"
        });

        // Distant LRO Moon in upper right
        G.drawMoonLRO(ctx, 488, 92, 34, t);

        // Orbital Sunlight Flare peeking over Earth's limb
        G.drawLensFlare(ctx, 130, 294, 110, "rgba(130, 212, 255, 0.48)");

        // Giant Curved Blue Marble Earth Horizon (ISS Window Perspective)
        G.drawEarthNASA(ctx, 300, 685, 420, t, {
          rot: t * 0.04,
          lightAngle: -Math.PI * 0.72,
          nightShadow: true,
          cityLights: true
        });

        // Distant Ringed Saturn in upper-left sky
        G.drawPlanetNASA(ctx, "saturn", 104, 108, 17, t, { ringTilt: -0.32 });

        // ISRO LVM3 cruising diagonally across the orbital sky
        const rx = 250 + Math.sin(t * 0.75) * 45;
        const ry = 188 + Math.cos(t * 1.1) * 14;
        ctx.save();
        ctx.translate(rx, ry);
        ctx.rotate(0.58 + Math.sin(t * 1.2) * 0.04);
        G.drawISROLVM3(ctx, 0, 0, 0.52, 0.55, t);
        ctx.restore();

        // Shooting Stars
        for (const m of meteors) {
          const tail = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 0.16, m.y - m.vy * 0.16);
          tail.addColorStop(0, `rgba(255, 252, 232, ${m.life})`);
          tail.addColorStop(0.45, `rgba(125, 211, 252, ${(m.life * 0.75).toFixed(2)})`);
          tail.addColorStop(1, "rgba(125, 211, 252, 0)");
          ctx.strokeStyle = tail;
          ctx.lineWidth = 2.8;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(m.x - m.vx * 0.16, m.y - m.vy * 0.16);
          ctx.stroke();
        }

        for (const sp of sparkles) {
          ctx.fillStyle = `rgba(255, 236, 153, ${sp.life})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        G.drawTelemetryHUD(ctx, w, h, {
          tag: "ORBIT CAM • LEO 400 KM",
          accent: "rgba(56, 189, 248, 0.5)"
        });
      },
      onPointerDown(x, y, helpers) {
        spawnMeteor(x, y);
        helpers.sfx("sparkle");
      }
    };
  })();

  /* =========================================================
     SCENE 1: THE MIGHTY SUN (NASA SDO Solar Observatory Lab)
     ========================================================= */
  window.CosmicScenes[1] = (function () {
    const stars = G.makeSpectralStars(95, 600, 440, 11);
    let showCompare = false;
    let flarePulse = 0;
    let loops = [];

    function triggerSolarLoop(angle) {
      flarePulse = 1;
      loops.push({
        angle: angle !== undefined ? angle : -0.7 + (Math.random() - 0.5) * 2.4,
        height: 46 + Math.random() * 34,
        span: 0.34 + Math.random() * 0.14,
        life: 1
      });
      if (loops.length > 5) loops.shift();
    }

    return {
      init(helpers) {
        showCompare = false;
        flarePulse = 0;
        loops = [{ angle: -0.45, height: 62, span: 0.38, life: 0.85 }];

        const renderBtns = () => {
          helpers.setControls([
            {
              label: "🔥 Trigger Solar Loop!",
              active: !showCompare,
              onClick: () => {
                showCompare = false;
                triggerSolarLoop();
                helpers.sfx("rocket");
                helpers.setBadge("⚡ Coronal Prominence Loop! Super-hot magnetic plasma arch!");
                helpers.mascotSay("Whoa! That glowing plasma arch is taller than 10 Earths stacked up!", "cool");
                renderBtns();
              }
            },
            {
              label: showCompare ? "☀️ Back to SDO Sun" : "🌍 Compare 109 Earths!",
              active: showCompare,
              onClick: () => {
                showCompare = !showCompare;
                helpers.sfx("sparkle");
                helpers.setBadge(
                  showCompare
                    ? "📏 True Scale: 109 Earths fit side-by-side across the Sun!"
                    : "☀️ NASA SDO View: Tap the Sun for magnetic plasma loops!"
                );
                renderBtns();
              }
            }
          ]);
        };

        helpers.setBadge("☀️ NASA SDO View: Tap the Sun for fiery magnetic loops!");
        renderBtns();
        this._renderBtns = renderBtns;
      },
      update(dt) {
        if (flarePulse > 0) flarePulse = Math.max(0, flarePulse - dt * 1.2);
        loops.forEach((lp) => {
          lp.life -= dt * 0.16;
        });
        loops = loops.filter((lp) => lp.life > 0);
      },
      draw(ctx, w, h, t) {
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#050206",
          mid: "#140608",
          bottom: "#1f0906",
          milkyWay: false
        });

        if (!showCompare) {
          const cx = 300;
          const cy = 212;
          const R = 112;

          // Magnetic Prominence Plasma Loops arching from Solar Limb
          for (const lp of loops) {
            const a1 = lp.angle - lp.span * 0.5;
            const a2 = lp.angle + lp.span * 0.5;
            const x1 = cx + Math.cos(a1) * (R - 4);
            const y1 = cy + Math.sin(a1) * (R - 4);
            const x2 = cx + Math.cos(a2) * (R - 4);
            const y2 = cy + Math.sin(a2) * (R - 4);
            const cpx = cx + Math.cos(lp.angle) * (R + lp.height * (0.65 + 0.35 * Math.sin(lp.life * Math.PI)));
            const cpy = cy + Math.sin(lp.angle) * (R + lp.height * (0.65 + 0.35 * Math.sin(lp.life * Math.PI)));

            ctx.save();
            ctx.globalAlpha = Math.min(1, lp.life * 1.4);
            ctx.strokeStyle = "rgba(255, 110, 20, 0.52)";
            ctx.lineWidth = 14;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.quadraticCurveTo(cpx, cpy, x2, y2);
            ctx.stroke();

            ctx.strokeStyle = "rgba(255, 232, 130, 0.92)";
            ctx.lineWidth = 4.5;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.quadraticCurveTo(cpx, cpy, x2, y2);
            ctx.stroke();
            ctx.restore();
          }

          // NASA SDO Granulated Photosphere + Corona
          G.drawSunSDO(ctx, cx, cy, R, t, { coronaScale: 2.05 + flarePulse * 0.28 });

          // Bright X-class flare glint on trigger
          if (flarePulse > 0.05) {
            G.drawLensFlare(ctx, cx + 62, cy - 48, 85 * flarePulse, "rgba(255, 224, 130, 0.7)");
          }

          G.drawTelemetryHUD(ctx, w, h, {
            tag: "SDO / AIA 304 Å • 5,500 °C",
            accent: "rgba(251, 146, 60, 0.65)",
            caption: "Tap anywhere on the Sun's glowing rim to launch magnetic Solar Loops!"
          });
        } else {
          // True Scale Comparator: Giant Sun Limb on Left vs Tiny Earth on Right
          G.drawSunSDO(ctx, -185, 215, 360, t, { coronaScale: 1.38, streamers: false });

          // Tiny Accurate-Scale Earth + Callout Magnifier Ring
          const ex = 420;
          const ey = 215;
          G.drawEarthNASA(ctx, ex, ey, 5.2, t, { nightShadow: true, cityLights: false });

          // Target Callout Reticle around tiny Earth
          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(ex, ey, 18 + Math.sin(t * 5) * 2, 0, Math.PI * 2);
          ctx.stroke();

          // Magnified Inset of Earth in upper-right for kids to inspect clearly
          ctx.fillStyle = "rgba(4, 10, 26, 0.85)";
          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(510, 112, 46, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          G.drawEarthNASA(ctx, 510, 112, 32, t, { nightShadow: true, cityLights: true });

          ctx.strokeStyle = "rgba(56, 189, 248, 0.55)";
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.moveTo(ex + 14, ey - 14);
          ctx.lineTo(476, 146);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = "#ffe066";
          ctx.font = "700 13px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("Tiny Earth (True Scale!)", ex, ey + 34);
          ctx.fillStyle = "#93c5fd";
          ctx.font = "700 11px Nunito, sans-serif";
          ctx.fillText("10x Zoom Inset", 510, 174);

          // Scale Measurement Bar
          ctx.strokeStyle = "rgba(255, 224, 102, 0.75)";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(195, 342);
          ctx.lineTo(545, 342);
          ctx.stroke();
          ctx.fillStyle = "#ffe066";
          ctx.font = "700 14px Fredoka, sans-serif";
          ctx.fillText("☀️ Sun Diameter = 1,392,700 km  (≈ 109 Earths Wide!)", 370, 332);

          G.drawTelemetryHUD(ctx, w, h, {
            tag: "SCALE LAB • 109 : 1 RATIO",
            accent: "rgba(251, 191, 36, 0.6)",
            caption: "Over 1.3 million Earths could fit inside the volume of our mighty Sun!"
          });
        }
      },
      onPointerDown(x, y, helpers) {
        if (showCompare) {
          showCompare = false;
          helpers.sfx("click");
          if (this._renderBtns) this._renderBtns();
        } else {
          const ang = Math.atan2(y - 212, x - 300);
          triggerSolarLoop(ang);
          helpers.sfx("rocket");
        }
      }
    };
  })();

  /* =========================================================
     SCENE 2: OUR SOLAR SYSTEM (NASA Eyes Orrery & Zoom HUD)
     ========================================================= */
  window.CosmicScenes[2] = (function () {
    const stars = G.makeSpectralStars(125, 600, 440, 22);
    let paused = false;
    let simTime = 0;
    let selectedPlanet = null;

    function getPlanets() {
      return (window.COSMIC_DATA && window.COSMIC_DATA.planets) || [
        { name: "Mercury", radius: 7, orbit: 54, speed: 1.9, fact: "Smallest and closest planet to the Sun!" },
        { name: "Venus", radius: 10, orbit: 78, speed: 1.4, fact: "Hottest planet under thick golden clouds!" },
        { name: "Earth", radius: 11, orbit: 104, speed: 1.05, fact: "Our Blue Marble home!" },
        { name: "Mars", radius: 9, orbit: 130, speed: 0.85, fact: "The Red Planet visited by ISRO's Mangalyaan!" },
        { name: "Jupiter", radius: 20, orbit: 166, speed: 0.56, fact: "Giant king of planets with the Great Red Spot!" },
        { name: "Saturn", radius: 16, orbit: 206, speed: 0.42, hasRing: true, fact: "Famous for its icy Cassini rings!" },
        { name: "Uranus", radius: 13, orbit: 242, speed: 0.3, fact: "Sideways icy blue-green giant!" },
        { name: "Neptune", radius: 13, orbit: 274, speed: 0.22, fact: "Farthest, windiest blue ice giant!" }
      ];
    }

    function getPlanetPos(p, idx, w, h) {
      const cx = w / 2;
      const cy = h / 2 + 4;
      const ang = -simTime * p.speed * 0.55 + idx * 0.92;
      return {
        x: cx + Math.cos(ang) * p.orbit,
        y: cy + Math.sin(ang) * p.orbit * 0.56,
        ang
      };
    }

    return {
      init(helpers) {
        paused = false;
        selectedPlanet = null;

        const renderBtns = () => {
          const btns = [
            {
              label: paused ? "▶ Resume Orbits" : "⏸ Pause Orbits",
              active: paused,
              onClick: () => {
                paused = !paused;
                helpers.sfx("click");
                renderBtns();
              }
            }
          ];
          if (selectedPlanet) {
            btns.push({
              label: "🔊 Hear Fact Again",
              onClick: () => helpers.speak(`${selectedPlanet.name}. ${selectedPlanet.fact}`)
            });
            btns.push({
              label: "🔭 Full Solar System",
              active: true,
              onClick: () => {
                selectedPlanet = null;
                helpers.sfx("swoosh");
                helpers.setBadge("🪐 Tap any orbiting planet to zoom in!");
                renderBtns();
              }
            });
          } else {
            btns.push({
              label: "🎲 Inspect Random Planet",
              onClick: () => {
                const list = getPlanets();
                selectedPlanet = list[Math.floor(Math.random() * list.length)];
                helpers.sfx("sparkle");
                helpers.setBadge(`🪐 Zoomed In: ${selectedPlanet.name}`);
                helpers.mascotSay(selectedPlanet.fact, "curious");
                helpers.speak(`${selectedPlanet.name}. ${selectedPlanet.fact}`);
                renderBtns();
              }
            });
          }
          helpers.setControls(btns);
        };

        helpers.setBadge("🪐 NASA Eyes View: Tap any planet to zoom in!");
        renderBtns();
        this._renderBtns = renderBtns;
      },
      update(dt) {
        if (!paused) simTime += dt;
      },
      draw(ctx, w, h, t) {
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#02040d",
          mid: "#05091b",
          bottom: "#09102b"
        });

        const cx = w / 2;
        const cy = h / 2 + 4;
        const list = getPlanets();

        // Subtle Orbital Ellipses
        list.forEach((p) => {
          const isSel = selectedPlanet && selectedPlanet.name === p.name;
          ctx.strokeStyle = isSel ? "rgba(255, 224, 102, 0.6)" : "rgba(148, 178, 235, 0.18)";
          ctx.lineWidth = isSel ? 1.8 : 1;
          ctx.beginPath();
          ctx.ellipse(cx, cy, p.orbit, p.orbit * 0.56, 0, 0, Math.PI * 2);
          ctx.stroke();
        });

        // Draw Planets Sorted Back-to-Front (Sun sits at y = cy)
        const drawList = list.map((p, idx) => ({ p, pos: getPlanetPos(p, idx, w, h) }));
        drawList.push({ isSun: true, pos: { x: cx, y: cy } });
        drawList.sort((a, b) => a.pos.y - b.pos.y);

        for (const item of drawList) {
          if (item.isSun) {
            G.drawSunSDO(ctx, cx, cy, 24, t, { coronaScale: 2.35, streamers: false });
            continue;
          }
          const { p, pos } = item;
          const drawR = Math.max(6, p.radius * 0.88);
          G.drawPlanetNASA(ctx, p.name, pos.x, pos.y, drawR, t, {
            lightAngle: Math.atan2(cy - pos.y, cx - pos.x)
          });

          if (selectedPlanet && selectedPlanet.name === p.name) {
            ctx.strokeStyle = "#ffe066";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, drawR + 7 + Math.sin(t * 6) * 2, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.fillStyle = selectedPlanet && selectedPlanet.name === p.name ? "#ffe066" : "rgba(226, 236, 255, 0.78)";
          ctx.font = "700 10px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(p.name, pos.x, pos.y - drawR - 6);
        }

        // High-Detail Zoom Inspection Card Overlay when a Planet is Selected
        if (selectedPlanet) {
          ctx.fillStyle = "rgba(4, 9, 26, 0.92)";
          G.roundRectPath(ctx, 22, h - 134, w - 44, 118, 16);
          ctx.fill();
          ctx.strokeStyle = "rgba(56, 189, 248, 0.72)";
          ctx.lineWidth = 2;
          ctx.stroke();

          // Large Photorealistic Close-up Render inside the HUD Card
          G.drawPlanetNASA(ctx, selectedPlanet.name, 88, h - 75, 36, t);

          ctx.textAlign = "left";
          ctx.fillStyle = "#ffe066";
          ctx.font = "700 18px Fredoka, sans-serif";
          ctx.fillText(`🔭 ${selectedPlanet.name.toUpperCase()}`, 144, h - 98);

          // Wrap fact text neatly into 2–3 lines
          ctx.fillStyle = "#f1f5f9";
          ctx.font = "600 13px Nunito, sans-serif";
          const words = selectedPlanet.fact.split(" ");
          let line = "";
          let ly = h - 74;
          for (const word of words) {
            const test = line ? `${line} ${word}` : word;
            if (ctx.measureText(test).width > 405) {
              ctx.fillText(line, 144, ly);
              line = word;
              ly += 18;
            } else {
              line = test;
            }
          }
          if (line) ctx.fillText(line, 144, ly);
        } else {
          G.drawTelemetryHUD(ctx, w, h, {
            tag: "NASA EYES • 8 PLANETS",
            accent: "rgba(56, 189, 248, 0.5)"
          });
        }
      },
      onPointerDown(x, y, helpers) {
        const list = getPlanets();
        let best = null;
        let bestDist = Infinity;
        list.forEach((p, idx) => {
          const pos = getPlanetPos(p, idx, 600, 440);
          const d = Math.hypot(x - pos.x, y - pos.y);
          if (d < Math.max(26, p.radius + 14) && d < bestDist) {
            bestDist = d;
            best = p;
          }
        });

        if (best) {
          selectedPlanet = best;
          helpers.sfx("sparkle");
          helpers.setBadge(`🪐 Zoomed In: ${best.name}`);
          helpers.mascotSay(best.fact, "curious");
          helpers.speak(`${best.name}. ${best.fact}`);
          if (this._renderBtns) this._renderBtns();
        } else if (selectedPlanet && y < 300) {
          selectedPlanet = null;
          helpers.sfx("click");
          helpers.setBadge("🪐 Tap any orbiting planet to zoom in!");
          if (this._renderBtns) this._renderBtns();
        }
      }
    };
  })();

  /* =========================================================
     SCENE 3: WONDERFUL EARTH (Blue Marble & Black Marble Night)
     ========================================================= */
  window.CosmicScenes[3] = (function () {
    const stars = G.makeSpectralStars(115, 600, 440, 33);
    let spinning = true;
    let rot = 0.85; // Starts near India daytime
    let targetRot = null;

    // With Sun shining from left (lightAngle = Math.PI), left hemisphere is Day, right is Night.
    // India texture peak sits around wrapOffset = 0.545; left-facing noon ≈ 1.05 rad, right-facing midnight ≈ 4.18 rad.
    const INDIA_DAY_ROT = 1.15;
    const INDIA_NIGHT_ROT = 4.28;

    return {
      init(helpers) {
        spinning = true;
        rot = INDIA_DAY_ROT;
        targetRot = null;

        const renderBtns = () => {
          helpers.setControls([
            {
              label: spinning ? "⏸ Pause Spin" : "▶ Spin Earth",
              active: spinning,
              onClick: () => {
                spinning = !spinning;
                targetRot = null;
                helpers.sfx("click");
                renderBtns();
              }
            },
            {
              label: "☀️ Daytime in India",
              active: !spinning && targetRot === INDIA_DAY_ROT,
              onClick: () => {
                spinning = false;
                targetRot = INDIA_DAY_ROT;
                helpers.sfx("sparkle");
                helpers.setBadge("☀️ India faces the Sun — Bright Blue Daytime!");
                helpers.mascotSay("Sunny lunchtime in Mumbai and across India!", "happy");
                renderBtns();
              }
            },
            {
              label: "🌙 Bedtime in India",
              active: !spinning && targetRot === INDIA_NIGHT_ROT,
              onClick: () => {
                spinning = false;
                targetRot = INDIA_NIGHT_ROT;
                helpers.sfx("pop");
                helpers.setBadge("🌙 India enters Earth's Shadow — Golden City Lights at Night!");
                helpers.mascotSay("Look closely at the night side—those golden dots are city lights seen from space!", "curious");
                renderBtns();
              }
            }
          ]);
        };

        helpers.setBadge("🌍 Blue Marble Earth: Watch India spin from Day to Starry Night!");
        renderBtns();
        this._renderBtns = renderBtns;
      },
      update(dt) {
        if (spinning) {
          rot = (rot + dt * 0.52) % (Math.PI * 2);
        } else if (targetRot !== null) {
          let diff = (targetRot - rot) % (Math.PI * 2);
          if (diff > Math.PI) diff -= Math.PI * 2;
          if (diff < -Math.PI) diff += Math.PI * 2;
          rot += diff * Math.min(1, dt * 5.2);
        }
      },
      draw(ctx, w, h, t) {
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#020512",
          mid: "#060e28",
          bottom: "#0a173d"
        });

        // Distant Sun Illuminating Earth from the Left
        G.drawSunSDO(ctx, -28, 212, 74, t, { coronaScale: 2.2, streamers: false });

        // Faint Sunbeam Rays Crossing Left Half
        ctx.save();
        const beam = ctx.createLinearGradient(40, 212, 330, 212);
        beam.addColorStop(0, "rgba(255, 232, 140, 0.16)");
        beam.addColorStop(1, "rgba(255, 232, 140, 0)");
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(40, 105);
        ctx.lineTo(340, 62);
        ctx.lineTo(340, 362);
        ctx.lineTo(40, 319);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Photorealistic Blue/Black Marble Earth with India Pin
        const cx = 345;
        const cy = 212;
        const R = 122;
        G.drawEarthNASA(ctx, cx, cy, R, t, {
          rot,
          lightAngle: Math.PI,
          nightShadow: true,
          cityLights: true,
          indiaPin: true
        });

        // Day / Night Hemisphere Labels
        ctx.font = "700 13px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "#ffe066";
        ctx.fillText("☀️ DAY SIDE", cx - 98, 72);
        ctx.fillStyle = "#93c5fd";
        ctx.fillText("🌙 NIGHT SIDE", cx + 98, 72);

        G.drawTelemetryHUD(ctx, w, h, {
          tag: "DSCOVR EPIC • 24H ROTATION",
          accent: "rgba(56, 189, 248, 0.58)",
          caption: "Tap Earth to pause/spin — or switch India between Sunny Day & City-Light Night!"
        });
      },
      onPointerDown(x, y, helpers) {
        if (Math.hypot(x - 345, y - 212) < 145) {
          spinning = !spinning;
          targetRot = null;
          helpers.sfx("pop");
          if (this._renderBtns) this._renderBtns();
        }
      }
    };
  })();

  /* =========================================================
     SCENE 4: THE MAGICAL MOON (LRO Phases + Low-Gravity Jump!)
     ========================================================= */
  window.CosmicScenes[4] = (function () {
    const stars = G.makeSpectralStars(110, 600, 440, 44);
    const phases = [
      { name: "New Moon", shadowMode: "new", desc: "Moon faces away from us — only faint Earthshine glows!" },
      { name: "Waxing Crescent", shadowMode: "crescent", desc: "A bright silver banana smile appears in the evening sky!" },
      { name: "First Quarter (Half)", shadowMode: "half", desc: "Exactly half of the Moon's face is lit by sunlight!" },
      { name: "Waxing Gibbous", shadowMode: "gibbous", desc: "Almost full—just a slim shadow edge remains!" },
      { name: "Full Moon", shadowMode: "full", desc: "Sunlight illuminates the entire face of the cratered Moon!" }
    ];

    let mode = "phases"; // phases | jump
    let phaseIdx = 4;
    let astroY = 0;
    let astroVy = 0;
    let jumpDust = [];

    function triggerMoonJump(helpers) {
      // Only jump when grounded so astronaut never flies off-screen!
      if (astroY > 2) return;
      astroVy = 228;
      for (let i = 0; i < 12; i++) {
        jumpDust.push({
          x: 300 + (Math.random() - 0.5) * 34,
          y: 330,
          vx: (Math.random() - 0.5) * 85,
          vy: -15 - Math.random() * 35,
          r: 4 + Math.random() * 6,
          life: 1
        });
      }
      helpers.sfx("boing");
    }

    function drawPhaseMask(ctx, cx, cy, r, shadowMode) {
      if (shadowMode === "full") return;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r + 1, 0, Math.PI * 2);
      ctx.clip();

      ctx.fillStyle = "rgba(4, 8, 22, 0.87)";
      if (shadowMode === "new") {
        ctx.fillRect(cx - r - 2, cy - r - 2, r * 2 + 4, r * 2 + 4);
      } else if (shadowMode === "half") {
        ctx.fillRect(cx - r - 2, cy - r - 2, r + 2, r * 2 + 4);
      } else if (shadowMode === "crescent") {
        ctx.fillRect(cx - r - 2, cy - r - 2, r + 2, r * 2 + 4);
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 0.58, r + 1, 0, -Math.PI / 2, Math.PI / 2);
        ctx.fill();
      } else if (shadowMode === "gibbous") {
        ctx.beginPath();
        ctx.arc(cx, cy, r + 2, Math.PI / 2, Math.PI * 1.5);
        ctx.ellipse(cx, cy, r * 0.45, r + 2, 0, -Math.PI / 2, Math.PI / 2, true);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    function drawArtemisAstronaut(ctx, x, y, airborne) {
      ctx.save();
      ctx.translate(x, y);

      // PLSS Life-Support Backpack
      ctx.fillStyle = "#cbd5e1";
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 1.6;
      G.roundRectPath(ctx, -20, -48, 40, 38, 6);
      ctx.fill();
      ctx.stroke();

      // Legs (bent slightly while floating in 1/6th gravity)
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 11;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-8, -8);
      ctx.lineTo(airborne ? -14 : -10, airborne ? 20 : 26);
      ctx.moveTo(8, -8);
      ctx.lineTo(airborne ? 15 : 10, airborne ? 16 : 26);
      ctx.stroke();

      // Lunar Boots
      ctx.fillStyle = "#334155";
      ctx.fillRect(airborne ? -21 : -17, airborne ? 18 : 23, 14, 7);
      ctx.fillRect(airborne ? 8 : 3, airborne ? 14 : 23, 14, 7);

      // Torso EMU Spacesuit
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1.8;
      G.roundRectPath(ctx, -17, -44, 34, 40, 10);
      ctx.fill();
      ctx.stroke();

      // Chest Control Module + Tricolour Patch
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(-9, -34, 18, 12);
      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(-6, -31, 5, 4);
      ctx.fillStyle = "#f97316";
      ctx.fillRect(2, -31, 5, 4);

      // Arms raised happily during low-G hop
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 8.5;
      ctx.beginPath();
      ctx.moveTo(-16, -36);
      ctx.lineTo(airborne ? -30 : -26, airborne ? -52 : -18);
      ctx.moveTo(16, -36);
      ctx.lineTo(airborne ? 30 : 26, airborne ? -52 : -18);
      ctx.stroke();

      // Helmet + Gold-Coated Solar Visor
      ctx.fillStyle = "#f8fafc";
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -60, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const visor = ctx.createLinearGradient(-10, -68, 10, -52);
      visor.addColorStop(0, "#fff5b8");
      visor.addColorStop(0.5, "#f59e0b");
      visor.addColorStop(1, "#78350f");
      ctx.fillStyle = visor;
      ctx.beginPath();
      ctx.ellipse(0, -60, 12, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      // Visor reflection glint
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      ctx.beginPath();
      ctx.ellipse(-4, -64, 3.5, 2, -0.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    return {
      init(helpers) {
        mode = "phases";
        phaseIdx = 4;
        astroY = 0;
        astroVy = 0;
        jumpDust = [];

        const renderBtns = () => {
          const cur = phases[phaseIdx];
          helpers.setControls([
            {
              label: `🌗 Phase: ${cur.name}`,
              active: mode === "phases",
              onClick: () => {
                if (mode !== "phases") {
                  mode = "phases";
                } else {
                  phaseIdx = (phaseIdx + 1) % phases.length;
                }
                helpers.sfx("sparkle");
                helpers.setBadge(`🌙 ${phases[phaseIdx].name}`);
                helpers.mascotSay(phases[phaseIdx].desc, "curious");
                renderBtns();
              }
            },
            {
              label: "🧑‍🚀 Moon Jump! (1/6 Gravity)",
              active: mode === "jump",
              onClick: () => {
                mode = "jump";
                helpers.setBadge("🧑‍🚀 1/6th Gravity! Tap the Moon to bounce in slow-motion!");
                triggerMoonJump(helpers);
                renderBtns();
              }
            }
          ]);
        };

        helpers.setBadge(`🌙 NASA LRO Moon • ${phases[phaseIdx].name}`);
        renderBtns();
        this._renderBtns = renderBtns;
        this._helpers = helpers;
      },
      update(dt) {
        if (mode === "jump") {
          const prevY = astroY;
          if (astroY > 0 || astroVy > 0) {
            astroY += astroVy * dt;
            astroVy -= 155 * dt; // Authentic slow-motion 1/6th lunar gravity!
            if (astroY <= 0) {
              astroY = 0;
              astroVy = 0;
              if (prevY > 5) {
                for (let i = 0; i < 10; i++) {
                  jumpDust.push({
                    x: 300 + (Math.random() - 0.5) * 32,
                    y: 332,
                    vx: (Math.random() - 0.5) * 70,
                    vy: -12 - Math.random() * 22,
                    r: 4 + Math.random() * 5,
                    life: 1
                  });
                }
              }
            }
          }
        }
        jumpDust.forEach((d) => {
          d.x += d.vx * dt;
          d.y += d.vy * dt;
          d.life -= dt * 1.4;
        });
        jumpDust = jumpDust.filter((d) => d.life > 0);
      },
      draw(ctx, w, h, t) {
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#02040b",
          mid: "#050918",
          bottom: "#0b1228"
        });

        if (mode === "phases") {
          const cur = phases[phaseIdx];
          const cx = 300;
          const cy = 205;
          const R = 114;

          // Faint Moonlight Halo on brighter phases
          if (cur.shadowMode !== "new") {
            const halo = ctx.createRadialGradient(cx, cy, R * 0.85, cx, cy, R * 1.45);
            halo.addColorStop(0, "rgba(215, 228, 255, 0.24)");
            halo.addColorStop(1, "rgba(215, 228, 255, 0)");
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(cx, cy, R * 1.45, 0, Math.PI * 2);
            ctx.fill();
          }

          G.drawMoonLRO(ctx, cx, cy, R, t);
          drawPhaseMask(ctx, cx, cy, R, cur.shadowMode);

          G.drawTelemetryHUD(ctx, w, h, {
            tag: "NASA LRO • 384,400 KM",
            accent: "rgba(203, 213, 225, 0.55)",
            caption: `${cur.name}: ${cur.desc}`
          });
        } else {
          // Moon Jump Mode: Earthrise + LRO Cratered Surface + Artemis Astronaut
          G.drawEarthNASA(ctx, 488, 108, 42, t, {
            rot: t * 0.08,
            lightAngle: -Math.PI * 0.72,
            nightShadow: true,
            cityLights: true
          });

          G.drawSurfaceTerrain(ctx, w, h, "moon", { horizonY: 312 });

          // Astronaut ground shadow scales as astronaut rises
          const shadowScale = Math.max(0.35, 1 - astroY / 210);
          ctx.fillStyle = "rgba(10, 14, 28, 0.5)";
          ctx.beginPath();
          ctx.ellipse(300, 336, 26 * shadowScale, 7 * shadowScale, 0, 0, Math.PI * 2);
          ctx.fill();

          for (const d of jumpDust) {
            ctx.fillStyle = `rgba(216, 222, 234, ${(d.life * 0.75).toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
            ctx.fill();
          }

          drawArtemisAstronaut(ctx, 300, 308 - astroY, astroY > 4);

          const heightM = ((astroY / 168) * 1.8).toFixed(1);
          G.drawTelemetryHUD(ctx, w, h, {
            tag: `LUNAR GRAVITY • 1.62 m/s²`,
            accent: "rgba(56, 189, 248, 0.6)",
            caption:
              astroY > 4
                ? `🚀 Slow-Motion Bounce! Leap Height: ${heightM} metres (6× higher than Earth!)`
                : "Tap anywhere on the Moon surface to bounce in 1/6th gravity!"
          });
        }
      },
      onPointerDown(x, y, helpers) {
        if (mode === "phases") {
          phaseIdx = (phaseIdx + 1) % phases.length;
          helpers.sfx("sparkle");
          helpers.setBadge(`🌙 ${phases[phaseIdx].name}`);
          if (this._renderBtns) this._renderBtns();
        } else {
          triggerMoonJump(helpers);
        }
      }
    };
  })();

  /* =========================================================
     SCENE 5: MIGHTY SPACE ROCKETS (ISRO LVM3 Sriharikota Launch)
     ========================================================= */
  window.CosmicScenes[5] = (function () {
    const stars = G.makeSpectralStars(110, 600, 440, 55);
    let phase = "ready"; // ready | countdown | flying | orbit
    let countNum = 3;
    let altitude = 0; // 0..120 km
    let boostersDropped = false;
    let boosterDrift = 0;
    let smoke = [];
    let timers = [];

    function clearTimers() {
      timers.forEach((id) => clearTimeout(id));
      timers = [];
    }

    function startLaunch(helpers) {
      if (phase === "countdown" || phase === "flying") return;
      clearTimers();
      phase = "countdown";
      countNum = 3;
      altitude = 0;
      boostersDropped = false;
      boosterDrift = 0;
      smoke = [];

      helpers.setBadge("⏱️ T-MINUS 3... Main Engine Start!");
      helpers.sfx("pop");
      helpers.speak("Three, two, one, lift off!");

      timers.push(
        setTimeout(() => {
          countNum = 2;
          helpers.setBadge("⏱️ T-MINUS 2... Water Deluge Active!");
          helpers.sfx("pop");
        }, 850)
      );
      timers.push(
        setTimeout(() => {
          countNum = 1;
          helpers.setBadge("⏱️ T-MINUS 1... S200 Boosters Igniting!");
          helpers.sfx("pop");
        }, 1700)
      );
      timers.push(
        setTimeout(() => {
          phase = "flying";
          helpers.setBadge("🔥 LIFT-OFF! ISRO LVM3 ascending from Sriharikota!");
          helpers.sfx("rocket");
          if (window.CosmicScenes[5]._renderBtns) window.CosmicScenes[5]._renderBtns();
        }, 2450)
      );
    }

    return {
      init(helpers) {
        clearTimers();
        phase = "ready";
        countNum = 3;
        altitude = 0;
        boostersDropped = false;
        boosterDrift = 0;
        smoke = [];
        this._helpers = helpers;

        const renderBtns = () => {
          helpers.setControls([
            {
              label: phase === "orbit" ? "🔄 Reset Launch Pad" : "🔥 Launch ISRO LVM3!",
              active: phase === "ready" || phase === "orbit",
              onClick: () => {
                if (phase === "orbit") {
                  clearTimers();
                  phase = "ready";
                  altitude = 0;
                  boostersDropped = false;
                  boosterDrift = 0;
                  smoke = [];
                  helpers.setBadge("🇮🇳 ISRO LVM3 Ready at Sriharikota Launch Pad!");
                  helpers.sfx("click");
                  renderBtns();
                } else {
                  startLaunch(helpers);
                  renderBtns();
                }
              }
            }
          ]);
        };

        helpers.setBadge("🇮🇳 ISRO LVM3 Ready at Sriharikota Launch Pad!");
        renderBtns();
        this._renderBtns = renderBtns;
      },
      cleanup() {
        clearTimers();
      },
      update(dt) {
        if (phase === "countdown" && countNum === 1) {
          // Water deluge white steam cloud before lift-off
          smoke.push({
            x: 300 + (Math.random() - 0.5) * 44,
            y: 344,
            vx: (Math.random() - 0.5) * 110,
            vy: -12 - Math.random() * 25,
            r: 12 + Math.random() * 14,
            life: 1
          });
        }

        if (phase === "flying") {
          altitude += dt * 24;
          smoke.push({
            x: 300 + (Math.random() - 0.5) * 28,
            y: 302,
            vx: (Math.random() - 0.5) * 65,
            vy: 85 + Math.random() * 65,
            r: 10 + Math.random() * 14,
            life: 1
          });

          if (!boostersDropped && altitude >= 55) {
            boostersDropped = true;
            if (this._helpers) {
              this._helpers.sfx("swoosh");
              this._helpers.setBadge("⚡ 55 km! S200 Side Boosters Separated — Lighter & Faster!");
            }
          }
          if (boostersDropped) boosterDrift += dt * 78;

          if (altitude >= 115) {
            altitude = 115;
            phase = "orbit";
            if (this._helpers) {
              this._helpers.sfx("fanfare");
              this._helpers.setBadge("🌌 115 KM — SPACE REACHED! Welcome to Low Earth Orbit!");
              this._helpers.mascotCheer("WOOHOO!! Clean stage separation and orbit reached!");
              if (this._renderBtns) this._renderBtns();
            }
          }
        }

        smoke.forEach((p) => {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.r += dt * 22;
          p.life -= dt * 1.1;
        });
        smoke = smoke.filter((p) => p.life > 0);
      },
      draw(ctx, w, h, t) {
        const spaceMix = Math.min(1, altitude / 88);

        // Realistic Atmospheric Gradient: Sriharikota Coastal Blue -> Stratosphere Navy -> Pitch Space
        const sky = ctx.createLinearGradient(0, 0, 0, h);
        if (spaceMix < 0.5) {
          sky.addColorStop(0, "#0b3a82");
          sky.addColorStop(0.55, "#2b7de9");
          sky.addColorStop(1, "#93c5fd");
        } else {
          sky.addColorStop(0, "#02040d");
          sky.addColorStop(0.6, "#081230");
          sky.addColorStop(1, spaceMix > 0.85 ? "#0f2957" : "#1d4ed8");
        }
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        // Stars fade in seamlessly as rocket crosses Stratosphere into Space
        if (spaceMix > 0.18) {
          ctx.save();
          ctx.globalAlpha = spaceMix;
          for (const s of stars) {
            ctx.fillStyle = `rgba(${s.rgb}, 0.9)`;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // Curved Glowing Earth Horizon visible in Orbit!
        if (spaceMix > 0.65) {
          ctx.save();
          ctx.globalAlpha = (spaceMix - 0.65) / 0.35;
          G.drawEarthNASA(ctx, 300, 690, 390, t, {
            rot: t * 0.04,
            lightAngle: -Math.PI * 0.72,
            nightShadow: true,
            cityLights: true
          });
          ctx.restore();
        }

        // Sriharikota Launch Pad & Umbilical Steel Tower scrolling down
        const groundOffset = altitude * 9;
        if (groundOffset < 260) {
          ctx.save();
          ctx.translate(0, groundOffset);

          // Bay of Bengal water strip + Green Coastal Island
          ctx.fillStyle = "#0369a1";
          ctx.fillRect(0, 336, w, 30);
          ctx.fillStyle = "#166534";
          ctx.fillRect(0, 352, w, 100);

          // Concrete Flame Trench Pad
          ctx.fillStyle = "#64748b";
          ctx.fillRect(195, 340, 210, 24);
          ctx.fillStyle = "#334155";
          ctx.fillRect(255, 348, 90, 16);

          // Red Steel Umbilical Launch Tower (Second Launch Pad, SDSC)
          ctx.strokeStyle = "#dc2626";
          ctx.lineWidth = 3.5;
          ctx.strokeRect(206, 175, 34, 166);
          for (let ty = 195; ty < 340; ty += 24) {
            ctx.beginPath();
            ctx.moveTo(206, ty);
            ctx.lineTo(240, ty + 24);
            ctx.moveTo(240, ty);
            ctx.lineTo(206, ty + 24);
            ctx.stroke();
          }
          // Retractable Umbilical Arms
          const armRetract = phase === "flying" || phase === "orbit" ? -0.9 : 0;
          ctx.save();
          ctx.translate(240, 224);
          ctx.rotate(armRetract);
          ctx.fillStyle = "#cbd5e1";
          ctx.fillRect(0, -3, 46, 6);
          ctx.restore();

          ctx.restore();
        }

        // Exhaust & Water-Deluge Steam Plumes
        for (const p of smoke) {
          ctx.fillStyle = `rgba(248, 250, 252, ${(p.life * 0.78).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Separating Spent S200 Boosters tumbling gracefully away
        if (boostersDropped && boosterDrift < 220) {
          [-1, 1].forEach((dir) => {
            ctx.save();
            ctx.translate(300 + dir * (36 + boosterDrift * 0.85), 255 + boosterDrift * 0.9);
            ctx.rotate(dir * boosterDrift * 0.014);
            ctx.fillStyle = "#cbd5e1";
            ctx.fillRect(-7, -36, 14, 72);
            ctx.fillStyle = "#f97316";
            ctx.fillRect(-7, -28, 14, 5);
            ctx.restore();
          });
        }

        // Authentic ISRO LVM3 Rocket (shakes on ignition, pitches gently in orbit)
        const shake = phase === "flying" ? (Math.random() - 0.5) * 3.5 : 0;
        const ry = phase === "ready" || phase === "countdown" ? 276 : 235 - Math.min(48, altitude * 0.38);
        const thrust = phase === "flying" ? 1 : phase === "countdown" && countNum === 1 ? 0.45 : 0;

        ctx.save();
        ctx.translate(300 + shake, ry);
        if (phase === "orbit") ctx.rotate(0.55);
        G.drawISROLVM3(ctx, 0, 0, 1, thrust, t);
        ctx.restore();

        // Big Countdown Number Display
        if (phase === "countdown") {
          ctx.fillStyle = "rgba(4, 9, 26, 0.75)";
          ctx.beginPath();
          ctx.arc(300, 118, 42, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = 3;
          ctx.stroke();

          ctx.fillStyle = "#fde047";
          ctx.font = "700 44px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(String(countNum), 300, 120);
          ctx.textBaseline = "alphabetic";
        }

        const speedKms = ((altitude / 115) * 7.8).toFixed(1);
        G.drawTelemetryHUD(ctx, w, h, {
          tag: `ALT ${Math.round(altitude)} KM • ${speedKms} KM/S`,
          accent: "rgba(251, 146, 60, 0.65)",
          caption:
            phase === "orbit"
              ? "🇮🇳 LVM3 reached Low Earth Orbit! Tap 'Reset Launch Pad' to launch again!"
              : phase === "flying"
              ? "🔥 Climbing past the Kármán Line (100 km) into outer space..."
              : "Tap the rocket or press 'Launch ISRO LVM3!' to start the 3-2-1 countdown!"
        });
      },
      onPointerDown(x, y, helpers) {
        if (phase === "ready") {
          startLaunch(helpers);
          if (this._renderBtns) this._renderBtns();
        }
      }
    };
  })();
})();