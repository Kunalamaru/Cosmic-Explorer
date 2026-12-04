/* =========================================================
   Cosmic Explorer — Book 1 Interactive Canvas Scenes (Ch 6–10)
   NASA & ISRO Photorealistic Graphics Edition (Requires gfx-engine.js)
   ========================================================= */
window.CosmicScenes = window.CosmicScenes || {};

(function () {
  const G = window.CosmicGfx;

  /* =========================================================
     SCENE 6: INDIA IN SPACE (ISRO Chandrayaan-3 & Pragyan Rover)
     ========================================================= */
  window.CosmicScenes[6] = (function () {
    const stars = G.makeSpectralStars(110, 600, 440, 66);
    let stage = "approach"; // approach | landing | landed
    let landerY = 92;
    let roverX = 250;
    let roverTargetX = 250;
    let tracks = [];
    let rocks = [];
    let scanBeam = 0;
    let dust = [];

    function resetRocks() {
      rocks = [
        { x: 382, y: 356, scanned: false, label: "Oxygen & Iron!" },
        { x: 468, y: 362, scanned: false, label: "Sulphur Mineral!" },
        { x: 540, y: 354, scanned: false, label: "Titanium Dust!" }
      ];
    }

    return {
      init(helpers) {
        stage = "approach";
        landerY = 94;
        roverX = 250;
        roverTargetX = 250;
        tracks = [];
        dust = [];
        scanBeam = 0;
        resetRocks();

        const renderBtns = () => {
          helpers.setControls([
            {
              label: stage === "landed" ? "🔄 Replay Landing" : "🛬 Soft Land Vikram!",
              active: stage !== "landed",
              onClick: () => {
                if (stage === "landed") {
                  stage = "approach";
                  landerY = 94;
                  roverX = 250;
                  roverTargetX = 250;
                  tracks = [];
                  resetRocks();
                  helpers.setBadge("🇮🇳 Vikram hovering near Shiv Shakti Point (Lunar South Pole)!");
                  helpers.sfx("click");
                  renderBtns();
                } else {
                  stage = "landing";
                  helpers.setBadge("🔥 Throttleable engines firing... Fine braking descent!");
                  helpers.sfx("rocket");
                  helpers.speak("Vikram lander descending smoothly near the Moon's South Pole!");
                }
              }
            },
            {
              label: "🤖 Drive Pragyan Rover →",
              active: stage === "landed",
              onClick: () => {
                if (stage !== "landed") {
                  helpers.mascotSay("Land Vikram on the Moon first, then Pragyan can roll down the ramp!", "proud");
                  helpers.sfx("pop");
                  return;
                }
                roverTargetX = Math.min(545, roverTargetX + 85);
                scanBeam = 1.2;
                helpers.sfx("sparkle");
              }
            }
          ]);
        };

        helpers.setBadge("🇮🇳 Vikram hovering near Shiv Shakti Point (Lunar South Pole)!");
        renderBtns();
        this._renderBtns = renderBtns;
        this._helpers = helpers;
      },
      update(dt) {
        if (stage === "landing") {
          landerY += dt * 112;
          if (landerY > 228) {
            dust.push({
              x: 185 + (Math.random() - 0.5) * 68,
              y: 356,
              vx: (Math.random() - 0.5) * 110,
              vy: -18 - Math.random() * 34,
              r: 6 + Math.random() * 11,
              life: 1
            });
          }
          if (landerY >= 288) {
            landerY = 288;
            stage = "landed";
            roverX = 250;
            roverTargetX = 318;
            if (this._helpers) {
              this._helpers.setBadge("🇮🇳 Touchdown! Tap anywhere on Moon to drive Pragyan & fire LIBS laser!");
              this._helpers.sfx("fanfare");
              this._helpers.mascotCheer("Jai Hind!! Vikram landed safely! Now drive Pragyan to scan Moon rocks!");
              if (this._renderBtns) this._renderBtns();
            }
          }
        }

        if (stage === "landed") {
          const diff = roverTargetX - roverX;
          if (Math.abs(diff) > 2) {
            const step = Math.sign(diff) * Math.min(Math.abs(diff), dt * 96);
            roverX += step;
            if (!tracks.length || Math.abs(roverX - tracks[tracks.length - 1]) > 12) {
              tracks.push(roverX - 10);
            }
          }
          for (const rk of rocks) {
            if (!rk.scanned && Math.abs(roverX - rk.x) < 30) {
              rk.scanned = true;
              scanBeam = 1.4;
              if (this._helpers) {
                this._helpers.sfx("correct");
                this._helpers.mascotSay(`Pragyan LIBS laser detected ${rk.label} Amazing discovery!`, "proud");
                this._helpers.speak(`Pragyan detected ${rk.label}`);
              }
            }
          }
        }

        if (scanBeam > 0) scanBeam = Math.max(0, scanBeam - dt);

        dust.forEach((p) => {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.life -= dt * 1.35;
        });
        dust = dust.filter((p) => p.life > 0);
      },
      draw(ctx, w, h, t) {
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#02040a",
          mid: "#040816",
          bottom: "#091124"
        });

        // Distant Photorealistic Earthrise over Lunar Horizon
        G.drawEarthNASA(ctx, 502, 98, 36, t, {
          rot: t * 0.08,
          lightAngle: -Math.PI * 0.72,
          nightShadow: true,
          cityLights: true
        });
        G.drawLensFlare(ctx, 480, 82, 42, "rgba(120, 205, 255, 0.3)");

        // Sunlit LRO Cratered South Pole Surface Terrain
        G.drawSurfaceTerrain(ctx, w, h, "moon", { horizonY: 320 });

        // Pragyan Rover Dual Wheel Imprints in Regolith
        ctx.fillStyle = "rgba(42, 50, 66, 0.65)";
        for (const tx of tracks) {
          ctx.fillRect(tx, 362, 6, 2.5);
          ctx.fillRect(tx + 2, 368, 6, 2.5);
        }

        // Lunar Basalt Samples (LIBS Scannable Rocks)
        for (const rk of rocks) {
          // Ground shadow
          ctx.fillStyle = "rgba(15, 20, 34, 0.45)";
          ctx.beginPath();
          ctx.ellipse(rk.x + 5, rk.y + 3, 14, 4, 0, 0, Math.PI * 2);
          ctx.fill();

          // Rock body with directional sunlit top
          const rg = ctx.createLinearGradient(rk.x - 10, rk.y - 12, rk.x + 10, rk.y + 4);
          rg.addColorStop(0, rk.scanned ? "#7dd3fc" : "#cbd5e1");
          rg.addColorStop(0.55, rk.scanned ? "#0284c7" : "#64748b");
          rg.addColorStop(1, "#1e293b");
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.moveTo(rk.x - 13, rk.y + 2);
          ctx.lineTo(rk.x - 8, rk.y - 10);
          ctx.lineTo(rk.x + 3, rk.y - 12);
          ctx.lineTo(rk.x + 12, rk.y - 3);
          ctx.lineTo(rk.x + 13, rk.y + 2);
          ctx.closePath();
          ctx.fill();

          if (rk.scanned) {
            ctx.fillStyle = "#ffe066";
            ctx.font = "700 11px Fredoka, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("✓ " + rk.label, rk.x, rk.y - 18);
          } else if (stage === "landed") {
            ctx.strokeStyle = `rgba(56, 189, 248, ${(0.4 + 0.45 * Math.sin(t * 5)).toFixed(2)})`;
            ctx.lineWidth = 1.6;
            ctx.setLineDash([4, 3]);
            ctx.beginPath();
            ctx.arc(rk.x, rk.y - 4, 17, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }

        // Regolith Plume Dust Cloud during Descent
        for (const p of dust) {
          ctx.fillStyle = `rgba(214, 222, 236, ${(p.life * 0.65).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Vikram Ground Shadow
        const vx = 185;
        const vy = landerY + (stage === "approach" ? Math.sin(t * 2.8) * 4 : 0);
        const shadowAlpha = Math.min(0.55, Math.max(0.15, (vy - 80) / 260));
        ctx.fillStyle = `rgba(12, 16, 30, ${shadowAlpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.ellipse(vx + 6, 355, 52, 11, 0, 0, Math.PI * 2);
        ctx.fill();

        // Authentic ISRO Chandrayaan-3 Vikram Lander
        G.drawVikramLander(ctx, vx, vy, 1, {
          thruster: stage === "landing" ? 1.1 : stage === "approach" ? 0.55 : 0,
          ramp: stage === "landed",
          t
        });

        // Authentic 6-Wheel ISRO Pragyan Rover
        if (stage === "landed") {
          ctx.fillStyle = "rgba(12, 16, 30, 0.48)";
          ctx.beginPath();
          ctx.ellipse(roverX + 3, 360, 24, 5.5, 0, 0, Math.PI * 2);
          ctx.fill();

          G.drawPragyanRover(ctx, roverX, 344, 1, { laser: scanBeam > 0 });

          ctx.fillStyle = "#ffe066";
          ctx.font = "700 11px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("PRAGYAN", roverX, 305);
        }

        const scannedCount = rocks.filter((r) => r.scanned).length;
        G.drawTelemetryHUD(ctx, w, h, {
          tag: `ISRO MOX • LIBS ${scannedCount}/3`,
          accent: "rgba(255, 153, 51, 0.68)",
          caption:
            stage === "landed"
              ? "🇮🇳 Shiv Shakti Point (69.37°S) — Tap Moon soil to drive Pragyan & scan rocks!"
              : "🇮🇳 Chandrayaan-3 Powered Descent — Tap Vikram to initiate soft touchdown!"
        });
      },
      onPointerDown(x, y, helpers) {
        if (stage === "approach") {
          stage = "landing";
          helpers.setBadge("🔥 Throttleable engines firing... Fine braking descent!");
          helpers.sfx("rocket");
        } else if (stage === "landed") {
          roverTargetX = Math.max(255, Math.min(555, x));
          scanBeam = 0.9;
          helpers.sfx("pop");
        }
      }
    };
  })();

  /* =========================================================
     SCENE 7: ASTRONAUT DAILY LIFE (ISS Cupola Module Interior)
     ========================================================= */
  window.CosmicScenes[7] = (function () {
    const stars = G.makeSpectralStars(65, 600, 440, 77);
    let activity = "eat"; // eat | sleep | brush | exercise
    const info = {
      eat: {
        badge: "🌯 Space Galley: Soft Tortillas & Clipped Drink Pouch!",
        tip: "No messy crumbs! Catch floating tortilla bites and sip through a clipped straw!"
      },
      sleep: {
        badge: "🛌 Crew Quarters: Zipped Into a Wall Sleeping Bag!",
        tip: "Zzz... Strapped onto the ISS bulkhead wall so you don't bump into the ceiling!"
      },
      brush: {
        badge: "🪥 Hygiene Station: Brushing & Swallowing Mint Paste!",
        tip: "No sink in orbit! Astronauts use one tiny water drop and swallow edible toothpaste!"
      },
      exercise: {
        badge: "🏃 COLBERT Treadmill: Bungee-Harness Space Run!",
        tip: "Running 2 hours daily keeps astronaut bones and muscles strong in microgravity!"
      }
    };

    return {
      init(helpers) {
        activity = "eat";
        const renderBtns = () => {
          const items = [
            { id: "eat", label: "🌯 Eat" },
            { id: "sleep", label: "🛌 Sleep" },
            { id: "brush", label: "🪥 Brush Teeth" },
            { id: "exercise", label: "🏃 Exercise" }
          ];
          helpers.setControls(
            items.map((it) => ({
              label: it.label,
              active: activity === it.id,
              onClick: () => {
                activity = it.id;
                helpers.sfx("pop");
                helpers.setBadge(info[activity].badge);
                helpers.mascotSay(info[activity].tip, "curious");
                renderBtns();
              }
            }))
          );
        };
        helpers.setBadge(info[activity].badge);
        renderBtns();
        this._renderBtns = renderBtns;
      },
      update() {},
      draw(ctx, w, h, t) {
        // Metallic ISS Pressurized Node Bulkhead Interior
        const wall = ctx.createLinearGradient(0, 0, 0, h);
        wall.addColorStop(0, "#1c2747");
        wall.addColorStop(0.5, "#151f3b");
        wall.addColorStop(1, "#0d1429");
        ctx.fillStyle = wall;
        ctx.fillRect(0, 0, w, h);

        // Engineering Equipment Rack Panels & Ribbed Bulkheads
        ctx.strokeStyle = "rgba(148, 163, 184, 0.2)";
        ctx.lineWidth = 2;
        for (let rx = 24; rx < 340; rx += 104) {
          G.roundRectPath(ctx, rx, 26, 94, 344, 10);
          ctx.stroke();
        }

        // Authentic ISS Blue & Gold Astronaut Grab Handrails
        ctx.fillStyle = "#0ea5e9";
        G.roundRectPath(ctx, 42, 46, 64, 7, 3);
        ctx.fill();
        G.roundRectPath(ctx, 146, 46, 64, 7, 3);
        ctx.fill();
        ctx.fillStyle = "#f59e0b";
        G.roundRectPath(ctx, 36, 358, w - 72, 9, 4);
        ctx.fill();

        // Blinking Avionics Rack Status LEDs
        [0, 1, 2, 3].forEach((i) => {
          ctx.fillStyle = i === 1 && Math.sin(t * 4) > 0 ? "#fbbf24" : "#34d399";
          ctx.beginPath();
          ctx.arc(44 + i * 12, 74, 2.5, 0, Math.PI * 2);
          ctx.fill();
        });

        // Iconic 7-Pane ISS Cupola Window Showing Photorealistic Orbital Earth!
        const cx = 468;
        const cy = 158;
        const cw = 98;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, cw, 0, Math.PI * 2);
        ctx.clip();

        G.drawDeepSpace(ctx, w, h, t, stars, { top: "#01030a", mid: "#030817", bottom: "#07122b", milkyWay: false });
        G.drawEarthNASA(ctx, cx, cy + 165, 175, t, {
          rot: t * 0.05,
          lightAngle: -Math.PI * 0.72,
          nightShadow: true,
          cityLights: true
        });
        ctx.restore();

        // Cupola Titanium Window Frame & Radial Struts
        ctx.strokeStyle = "#64748b";
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.arc(cx, cy, cw, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, cw * 0.56, 0, Math.PI * 2);
        ctx.stroke();
        for (let s = 0; s < 6; s++) {
          const ang = (Math.PI / 3) * s + 0.25;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * cw * 0.56, cy + Math.sin(ang) * cw * 0.56);
          ctx.lineTo(cx + Math.cos(ang) * cw, cy + Math.sin(ang) * cw);
          ctx.stroke();
        }

        // Astronaut Performing Selected ISS Daily Activity
        const bob = activity === "exercise" ? Math.abs(Math.sin(t * 10)) * -10 : Math.sin(t * 2.1) * 7;
        const ax = activity === "sleep" ? 132 : 212;
        const ay = activity === "sleep" ? 215 : 230 + bob;

        if (activity === "sleep") {
          // Quilted ISS Crew Sleeping Bag anchored to Wall
          const bagG = ctx.createLinearGradient(ax - 38, ay - 62, ax + 38, ay + 90);
          bagG.addColorStop(0, "#3730a3");
          bagG.addColorStop(0.5, "#4f46e5");
          bagG.addColorStop(1, "#312e81");
          ctx.fillStyle = bagG;
          ctx.strokeStyle = "#a5b4fc";
          ctx.lineWidth = 2.5;
          G.roundRectPath(ctx, ax - 38, ay - 60, 76, 150, 24);
          ctx.fill();
          ctx.stroke();

          // Quilted horizontal seams + Tether clips
          ctx.strokeStyle = "rgba(199, 210, 254, 0.35)";
          ctx.lineWidth = 1.5;
          for (let qy = ay - 22; qy <= ay + 62; qy += 28) {
            ctx.beginPath();
            ctx.moveTo(ax - 34, qy);
            ctx.lineTo(ax + 34, qy);
            ctx.stroke();
          }
          ctx.fillStyle = "#f59e0b";
          ctx.fillRect(ax - 54, ay - 26, 20, 9);
          ctx.fillRect(ax - 54, ay + 34, 20, 9);

          // Peaceful Sleeping Crew Member
          ctx.fillStyle = "#f3be91";
          ctx.beginPath();
          ctx.arc(ax, ay - 46, 21, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#1e293b";
          ctx.beginPath();
          ctx.arc(ax, ay - 52, 20, Math.PI, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#1e293b";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(ax - 7, ay - 48, 3.8, 0, Math.PI);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(ax + 7, ay - 48, 3.8, 0, Math.PI);
          ctx.stroke();

          ctx.fillStyle = "#ffe066";
          ctx.font = "700 20px Fredoka, sans-serif";
          ctx.textAlign = "left";
          ctx.fillText("Z", ax + 34, ay - 68 - ((t * 16) % 28));
          ctx.font = "700 15px Fredoka, sans-serif";
          ctx.fillText("z", ax + 52, ay - 84 - ((t * 13) % 22));
        } else {
          ctx.save();
          ctx.translate(ax, ay);

          if (activity === "exercise") {
            // COLBERT Vibration-Isolated Space Treadmill + Harness Bungee Straps
            ctx.fillStyle = "#334155";
            ctx.strokeStyle = "#94a3b8";
            ctx.lineWidth = 2;
            G.roundRectPath(ctx, -56, 76, 126, 20, 6);
            ctx.fill();
            ctx.stroke();

            ctx.strokeStyle = "#f59e0b";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(-22, 6);
            ctx.lineTo(-44, 76);
            ctx.moveTo(22, 6);
            ctx.lineTo(44, 76);
            ctx.stroke();
          }

          // Legs in NASA/ISRO Crew Flight Suit
          const stride = activity === "exercise" ? Math.sin(t * 10) * 18 : Math.sin(t * 2) * 5;
          ctx.strokeStyle = "#1e3a8a";
          ctx.lineWidth = 12;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-10, 32);
          ctx.lineTo(-14 - stride, 72);
          ctx.moveTo(10, 32);
          ctx.lineTo(14 + stride, 72);
          ctx.stroke();

          // Flight Suit Torso
          const suitG = ctx.createLinearGradient(-24, -22, 24, 38);
          suitG.addColorStop(0, "#2563eb");
          suitG.addColorStop(1, "#1e3a8a");
          ctx.fillStyle = suitG;
          G.roundRectPath(ctx, -24, -22, 48, 58, 14);
          ctx.fill();
          ctx.strokeStyle = "#60a5fa";
          ctx.lineWidth = 1.6;
          ctx.stroke();

          // Indian Tricolour Shoulder / Chest Mission Patch
          ctx.fillStyle = "#ff9933";
          ctx.fillRect(5, -12, 13, 3.2);
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(5, -8.8, 13, 3.2);
          ctx.fillStyle = "#138808";
          ctx.fillRect(5, -5.6, 13, 3.2);

          // Head & Smiling Face
          ctx.fillStyle = "#f3be91";
          ctx.beginPath();
          ctx.arc(0, -45, 21, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#1e293b";
          ctx.beginPath();
          ctx.arc(0, -51, 20, Math.PI, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#0f172a";
          ctx.beginPath();
          ctx.arc(-7.5, -45, 2.8, 0, Math.PI * 2);
          ctx.arc(7.5, -45, 2.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#7c2d12";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(0, -38, 6.5, 0.15 * Math.PI, 0.85 * Math.PI);
          ctx.stroke();

          // Activity Props
          if (activity === "eat") {
            const tx = 66 + Math.sin(t * 2.4) * 12;
            const ty = -34 + Math.cos(t * 2.1) * 9;
            // Soft Tortilla Wrap
            ctx.fillStyle = "#e8c27a";
            ctx.strokeStyle = "#b4833e";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.ellipse(tx, ty, 24, 14, 0.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = "#16a34a";
            ctx.beginPath();
            ctx.arc(tx - 4, ty, 5, 0, Math.PI * 2);
            ctx.fill();

            // Foil NASA Beverage Pouch + Straw + Refractive Juice Sphere
            const pouchG = ctx.createLinearGradient(-70, -24, -42, 14);
            pouchG.addColorStop(0, "#e2e8f0");
            pouchG.addColorStop(0.5, "#cbd5e1");
            pouchG.addColorStop(1, "#94a3b8");
            ctx.fillStyle = pouchG;
            G.roundRectPath(ctx, -70, -22, 28, 38, 5);
            ctx.fill();
            ctx.strokeStyle = "#f97316";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(-56, -22);
            ctx.lineTo(-42, -38);
            ctx.stroke();

            const jx = -34 + Math.sin(t * 4) * 5;
            const jg = ctx.createRadialGradient(jx - 2, -48, 1, jx, -45, 8);
            jg.addColorStop(0, "#fff7ed");
            jg.addColorStop(0.45, "#fb923c");
            jg.addColorStop(1, "#c2410c");
            ctx.fillStyle = jg;
            ctx.beginPath();
            ctx.arc(jx, -45, 7.5, 0, Math.PI * 2);
            ctx.fill();
          } else if (activity === "brush") {
            const bx = 18 + Math.sin(t * 14) * 6;
            ctx.strokeStyle = "#38bdf8";
            ctx.lineWidth = 4.5;
            ctx.beginPath();
            ctx.moveTo(bx, -36);
            ctx.lineTo(bx + 36, -24);
            ctx.stroke();
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(bx - 4, -42, 10, 6);

            // Surface-Tension Refractive Water Droplets
            for (let i = 0; i < 4; i++) {
              const wx = 46 + i * 19;
              const wy = -56 + Math.sin(t * 3 + i) * 10;
              const wr = 5.5 + (i % 2) * 3;
              const wg = ctx.createRadialGradient(wx - 2, wy - 2, 1, wx, wy, wr);
              wg.addColorStop(0, "rgba(255,255,255,0.92)");
              wg.addColorStop(0.5, "rgba(125,211,252,0.5)");
              wg.addColorStop(1, "rgba(14,165,233,0.7)");
              ctx.fillStyle = wg;
              ctx.beginPath();
              ctx.arc(wx, wy, wr, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          ctx.restore();
        }

        G.drawTelemetryHUD(ctx, w, h, {
          tag: "ISS NODE 3 • CUPOLA DECK",
          accent: "rgba(56, 189, 248, 0.58)",
          caption: info[activity].tip
        });
      },
      onPointerDown(x, y, helpers) {
        const order = ["eat", "sleep", "brush", "exercise"];
        activity = order[(order.indexOf(activity) + 1) % order.length];
        helpers.sfx("pop");
        helpers.setBadge(info[activity].badge);
        helpers.mascotSay(info[activity].tip, "curious");
        if (this._renderBtns) this._renderBtns();
      }
    };
  })();

  /* =========================================================
     SCENE 8: FLOATING IN MICROGRAVITY (ISS Physics Laboratory)
     ========================================================= */
  window.CosmicScenes[8] = (function () {
    const stars = G.makeSpectralStars(65, 600, 440, 88);
    let microG = true;
    let items = [];

    function resetItems() {
      items = [
        { type: "water", x: 165, y: 155, vx: 38, vy: 22, r: 24, rot: 0, vr: 0.3 },
        { type: "orange", x: 315, y: 135, vx: -30, vy: 32, r: 21, rot: 0, vr: -0.6 },
        { type: "stylus", x: 450, y: 185, vx: -26, vy: -24, r: 24, rot: 0.4, vr: 0.8 },
        { type: "cubesat", x: 295, y: 255, vx: 22, vy: -18, r: 26, rot: 0, vr: 0.25 },
        { type: "helmet", x: 175, y: 292, vx: 32, vy: -28, r: 22, rot: 0, vr: -0.5 },
        { type: "water", x: 432, y: 288, vx: -28, vy: 24, r: 17, rot: 0, vr: 0.4 }
      ];
    }

    function drawCabinProp(ctx, it, t) {
      ctx.save();
      ctx.translate(it.x, it.y);
      ctx.rotate(microG ? it.rot : 0);

      if (it.type === "water") {
        // Photorealistic Microgravity Water Sphere (surface tension + wobble + specular caustic)
        const wobX = 1 + Math.sin(t * 5 + it.x * 0.05) * 0.06;
        const wobY = 1 - Math.sin(t * 5 + it.x * 0.05) * 0.06;
        ctx.scale(wobX, wobY);
        const wg = ctx.createRadialGradient(-it.r * 0.3, -it.r * 0.3, 2, 0, 0, it.r);
        wg.addColorStop(0, "rgba(255, 255, 255, 0.92)");
        wg.addColorStop(0.32, "rgba(186, 230, 253, 0.48)");
        wg.addColorStop(0.78, "rgba(56, 189, 248, 0.35)");
        wg.addColorStop(1, "rgba(14, 165, 233, 0.78)");
        ctx.fillStyle = wg;
        ctx.beginPath();
        ctx.arc(0, 0, it.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(224, 242, 254, 0.85)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else if (it.type === "orange") {
        const og = ctx.createRadialGradient(-6, -6, 3, 0, 0, it.r);
        og.addColorStop(0, "#fed7aa");
        og.addColorStop(0.45, "#f97316");
        og.addColorStop(1, "#9a3412");
        ctx.fillStyle = og;
        ctx.beginPath();
        ctx.arc(0, 0, it.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#16a34a";
        ctx.beginPath();
        ctx.ellipse(4, -it.r + 2, 7, 3.5, -0.4, 0, Math.PI * 2);
        ctx.fill();
      } else if (it.type === "stylus") {
        ctx.fillStyle = "#f59e0b";
        G.roundRectPath(ctx, -24, -4.5, 40, 9, 3);
        ctx.fill();
        ctx.fillStyle = "#f8fafc";
        ctx.beginPath();
        ctx.moveTo(16, -4.5);
        ctx.lineTo(26, 0);
        ctx.lineTo(16, 4.5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(23, -1.5, 3.5, 3);
        ctx.fillStyle = "#f472b6";
        ctx.fillRect(-26, -4.5, 6, 9);
      } else if (it.type === "cubesat") {
        // Floating NASA Astrobee / Mini CubeSat Free-Flyer!
        G.drawSolarPanel(ctx, -32, -8, 16, 16, 2, 2);
        G.drawSolarPanel(ctx, 16, -8, 16, 16, 2, 2);
        G.drawGoldFoil(ctx, -16, -16, 32, 32, 5);
        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.arc(0, 0, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(0, 0, 3.8, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Floating Mini Astronaut Helmet
        ctx.fillStyle = "#f8fafc";
        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, it.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const vg = ctx.createLinearGradient(-12, -12, 12, 12);
        vg.addColorStop(0, "#fff5b8");
        vg.addColorStop(0.5, "#f59e0b");
        vg.addColorStop(1, "#78350f");
        ctx.fillStyle = vg;
        ctx.beginPath();
        ctx.ellipse(0, 0, it.r * 0.7, it.r * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    return {
      init(helpers) {
        microG = true;
        resetItems();

        const renderBtns = () => {
          helpers.setControls([
            {
              label: microG ? "⬇️ Switch to Earth 1G" : "🎈 Switch to Microgravity (0G)!",
              active: !microG,
              onClick: () => {
                microG = !microG;
                if (microG) {
                  items.forEach((it) => {
                    it.vy = -85 - Math.random() * 65;
                    it.vx = (Math.random() - 0.5) * 90;
                  });
                  helpers.sfx("sparkle");
                  helpers.setBadge("🎈 Microgravity (0.00 G) — Everything floats smoothly in orbit!");
                } else {
                  helpers.sfx("boing");
                  helpers.setBadge("⬇️ Earth Gravity (1.00 G) — Everything drops to the cabin floor!");
                }
                renderBtns();
              }
            },
            {
              label: "💨 Cabin Air Puff!",
              onClick: () => {
                items.forEach((it) => {
                  it.vx += (Math.random() - 0.5) * 165;
                  it.vy += (Math.random() - 0.5) * 165;
                });
                helpers.sfx("swoosh");
              }
            }
          ]);
        };

        helpers.setBadge("🎈 ISS Microgravity Lab — Tap props to push them gently!");
        renderBtns();
      },
      update(dt) {
        const minX = 48;
        const maxX = 552;
        const minY = 58;
        const maxY = 368;

        for (const it of items) {
          if (!microG) it.vy += 440 * dt;
          it.x += it.vx * dt;
          it.y += it.vy * dt;
          it.rot += it.vr * dt;

          if (it.x < minX) { it.x = minX; it.vx = Math.abs(it.vx) * 0.92; }
          if (it.x > maxX) { it.x = maxX; it.vx = -Math.abs(it.vx) * 0.92; }
          if (it.y < minY) { it.y = minY; it.vy = Math.abs(it.vy) * 0.92; }
          if (it.y > maxY) {
            it.y = maxY;
            it.vy = microG ? -Math.abs(it.vy) * 0.92 : -Math.abs(it.vy) * 0.5;
            if (!microG) it.vx *= 0.88;
          }
        }
      },
      draw(ctx, w, h, t) {
        // Metallic ISS Destiny Lab Interior
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, "#192447");
        bg.addColorStop(0.5, "#111a36");
        bg.addColorStop(1, "#0b1126");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Twin Orbital Observation Windows showing curved Blue Marble Earth!
        [152, 448].forEach((wx, idx) => {
          ctx.save();
          ctx.beginPath();
          ctx.arc(wx, 128, 66, 0, Math.PI * 2);
          ctx.clip();
          G.drawDeepSpace(ctx, w, h, t, stars, { top: "#02050f", mid: "#050d24", bottom: "#0b1a40", milkyWay: false });
          G.drawEarthNASA(ctx, wx + (idx === 0 ? 45 : -45), 248, 125, t, {
            rot: t * 0.05,
            lightAngle: -Math.PI * 0.72,
            nightShadow: true,
            cityLights: true
          });
          ctx.restore();

          ctx.strokeStyle = "#64748b";
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.arc(wx, 128, 66, 0, Math.PI * 2);
          ctx.stroke();
        });

        // Subtle ISS Deck Grid Floor Line
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(18, 386, w - 36, 10);

        for (const it of items) {
          drawCabinProp(ctx, it, t);
        }

        G.drawTelemetryHUD(ctx, w, h, {
          tag: microG ? "ISS LAB • 0.00 G FREE-FALL" : "TEST DECK • 1.00 G EARTH",
          accent: microG ? "rgba(56, 189, 248, 0.62)" : "rgba(251, 146, 60, 0.68)",
          caption: microG
            ? "Tap near the water spheres, CubeSat, or stylus to give a weightless push!"
            : "Gravity pulls everything to the deck — tap 'Switch to Microgravity' to float again!"
        });
      },
      onPointerDown(x, y, helpers) {
        let hitAny = false;
        for (const it of items) {
          const dx = it.x - x;
          const dy = it.y - y;
          const dist = Math.hypot(dx, dy);
          if (dist < 125) {
            const push = (125 - dist) * 2.5;
            const ang = Math.atan2(dy || -1, dx || 1);
            it.vx += Math.cos(ang) * push;
            it.vy += Math.sin(ang) * push;
            hitAny = true;
          }
        }
        helpers.sfx(hitAny ? "boing" : "pop");
      }
    };
  })();

  /* =========================================================
     SCENE 9: CONSTELLATIONS (Deep-Sky Astrophotography Lab)
     ========================================================= */
  window.CosmicScenes[9] = (function () {
    const bgStars = G.makeSpectralStars(145, 600, 440, 99);
    const patterns = {
      dipper: {
        name: "Saptarishi (Big Dipper)",
        stars: [
          { x: 95, y: 178, col: "#dbeafe" },
          { x: 175, y: 152, col: "#e0f2fe" },
          { x: 255, y: 172, col: "#dbeafe" },
          { x: 330, y: 208, col: "#eff6ff" },
          { x: 365, y: 292, col: "#e0f2fe" },
          { x: 475, y: 276, col: "#dbeafe" },
          { x: 485, y: 186, col: "#fef08a" } // Dubhe (warm K-giant)
        ],
        closeLoop: [3, 6]
      },
      orion: {
        name: "Orion the Hunter",
        stars: [
          { x: 195, y: 104, col: "#fb923c" }, // Betelgeuse (Red Supergiant!)
          { x: 400, y: 118, col: "#bae6fd" }, // Bellatrix (Blue Giant)
          { x: 325, y: 218, col: "#e0f2fe" }, // Mintaka
          { x: 295, y: 228, col: "#dbeafe" }, // Alnilam
          { x: 265, y: 238, col: "#e0f2fe" }, // Alnitak
          { x: 215, y: 342, col: "#bae6fd" }, // Saiph
          { x: 410, y: 332, col: "#93c5fd" }  // Rigel (Blue Supergiant!)
        ],
        extraEdges: [[0, 4], [1, 2], [2, 6], [4, 5]]
      }
    };

    let mode = "dipper";
    let connected = 0;

    return {
      init(helpers) {
        mode = "dipper";
        connected = 0;

        const renderBtns = () => {
          helpers.setControls([
            {
              label: "🥄 Saptarishi (Big Dipper)",
              active: mode === "dipper",
              onClick: () => {
                mode = "dipper";
                connected = 0;
                helpers.sfx("click");
                helpers.setBadge("⭐ Tap Star 1 to connect Saptarishi!");
                renderBtns();
              }
            },
            {
              label: "🏹 Orion the Hunter",
              active: mode === "orion",
              onClick: () => {
                mode = "orion";
                connected = 0;
                helpers.sfx("click");
                helpers.setBadge("⭐ Tap Star 1 (Orange Betelgeuse) to connect Orion!");
                renderBtns();
              }
            },
            {
              label: "✨ Auto-Connect All",
              onClick: () => {
                connected = patterns[mode].stars.length;
                helpers.sfx("fanfare");
                helpers.setBadge(`🌟 ${patterns[mode].name} Complete!`);
                helpers.mascotCheer(`Ta-da! You illuminated ${patterns[mode].name} in the deep sky!`);
              }
            }
          ]);
        };

        helpers.setBadge("⭐ Deep-Sky Star Map: Tap Star 1, then 2, then 3...");
        renderBtns();
      },
      update() {},
      draw(ctx, w, h, t) {
        G.drawDeepSpace(ctx, w, h, t, bgStars, {
          top: "#020512",
          mid: "#060e26",
          bottom: "#0b173a",
          nebulaTintB: "rgba(96, 130, 220, 0.14)"
        });

        // Authentic Orion Nebula (M42) faint magenta-blue cloud beneath Orion's Belt!
        if (mode === "orion") {
          const m42 = ctx.createRadialGradient(294, 276, 4, 294, 276, 42);
          m42.addColorStop(0, "rgba(244, 114, 182, 0.55)");
          m42.addColorStop(0.5, "rgba(139, 92, 246, 0.28)");
          m42.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = m42;
          ctx.beginPath();
          ctx.arc(294, 276, 42, 0, Math.PI * 2);
          ctx.fill();
        }

        const pat = patterns[mode];
        const pts = pat.stars;
        const done = connected >= pts.length;

        // Connected Glowing Celestial Chart Lines
        if (connected > 1) {
          ctx.save();
          ctx.strokeStyle = done ? "rgba(255, 224, 102, 0.9)" : "rgba(103, 232, 249, 0.85)";
          ctx.lineWidth = done ? 2.8 : 2.2;
          ctx.shadowColor = done ? "#ffb800" : "#38bdf8";
          ctx.shadowBlur = 12;

          ctx.beginPath();
          for (let i = 0; i < connected; i++) {
            if (i === 0) ctx.moveTo(pts[i].x, pts[i].y);
            else ctx.lineTo(pts[i].x, pts[i].y);
          }
          ctx.stroke();

          if (done && pat.closeLoop) {
            ctx.beginPath();
            ctx.moveTo(pts[pat.closeLoop[0]].x, pts[pat.closeLoop[0]].y);
            ctx.lineTo(pts[pat.closeLoop[1]].x, pts[pat.closeLoop[1]].y);
            ctx.stroke();
          }
          if (done && pat.extraEdges) {
            for (const [a, b] of pat.extraEdges) {
              ctx.beginPath();
              ctx.moveTo(pts[a].x, pts[a].y);
              ctx.lineTo(pts[b].x, pts[b].y);
              ctx.stroke();
            }
          }
          ctx.restore();
        }

        // Photorealistic Spectral Target Stars with Diffraction Spikes
        pts.forEach((p, idx) => {
          const isLit = idx < connected;
          const isNext = idx === connected;
          const pulse = isNext ? 3 + Math.sin(t * 7) * 2.5 : 0;

          // Optical Star Halo
          const halo = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, isLit ? 22 : 16);
          halo.addColorStop(0, "#ffffff");
          halo.addColorStop(0.35, p.col);
          halo.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(p.x, p.y, isLit ? 22 : 16, 0, Math.PI * 2);
          ctx.fill();

          // Telescope 4-Point Diffraction Spikes
          const sp = isLit ? 16 : 10;
          ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(p.x - sp, p.y);
          ctx.lineTo(p.x + sp, p.y);
          ctx.moveTo(p.x, p.y - sp);
          ctx.lineTo(p.x, p.y + sp);
          ctx.stroke();

          if (isNext) {
            ctx.strokeStyle = "rgba(255, 224, 102, 0.88)";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 17 + pulse, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.fillStyle = "#ffffff";
          ctx.font = "700 12px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(String(idx + 1), p.x, p.y - 16);
        });

        G.drawTelemetryHUD(ctx, w, h, {
          tag: mode === "orion" ? "ORION • M42 NEBULA" : "URSA MAJOR • SAPTARISHI",
          accent: "rgba(147, 197, 253, 0.55)",
          caption: done
            ? `✨ ${pat.name} Complete! Notice real star colours (orange Betelgeuse & blue Rigel)!`
            : `Tap glowing Star ${connected + 1} to trace ${pat.name}!`
        });
      },
      onPointerDown(x, y, helpers) {
        const pat = patterns[mode];
        if (connected >= pat.stars.length) {
          connected = 0;
          helpers.setBadge(`⭐ Restarting ${pat.name}! Tap Star 1!`);
          helpers.sfx("click");
          return;
        }
        const target = pat.stars[connected];
        if (Math.hypot(x - target.x, y - target.y) < 42) {
          connected++;
          if (connected >= pat.stars.length) {
            helpers.sfx("fanfare");
            helpers.setBadge(`🌟 ${pat.name} Complete!`);
            helpers.mascotCheer(`Awesome stargazing! You connected ${pat.name}!`);
            helpers.speak(`You connected ${pat.name}!`);
          } else {
            helpers.sfx("sparkle");
            helpers.setBadge(`⭐ Great! Now tap Star ${connected + 1}!`);
          }
        } else {
          helpers.sfx("pop");
        }
      }
    };
  })();

  /* =========================================================
     SCENE 10: COMETS (Twin Ion/Dust Tails) & RELATIVISTIC BLACK HOLE
     ========================================================= */
  window.CosmicScenes[10] = (function () {
    const stars = G.makeSpectralStars(125, 600, 440, 110);
    let mode = "comet"; // comet | blackhole
    let comet = { x: 80, y: 110, vx: 135, vy: 58 };
    let particles = [];

    function spawnSwirl(x, y) {
      for (let i = 0; i < 20; i++) {
        const ang = Math.atan2(y - 214, x - 300) + (Math.random() - 0.5) * 0.45;
        const dist = Math.max(76, Math.hypot(x - 300, y - 214));
        particles.push({
          angle: ang,
          dist: dist + (Math.random() - 0.5) * 26,
          speed: 1.4 + Math.random() * 1.4,
          color: ["#fff3b0", "#fb923c", "#f97316", "#fde047"][i % 4]
        });
      }
    }

    return {
      init(helpers) {
        mode = "comet";
        comet = { x: 75, y: 110, vx: 135, vy: 52 };
        particles = [];
        spawnSwirl(475, 115);

        const renderBtns = () => {
          helpers.setControls([
            {
              label: "☄️ Icy Comet (Twin Tails)",
              active: mode === "comet",
              onClick: () => {
                mode = "comet";
                comet = { x: 75, y: 100, vx: 140, vy: 55 };
                helpers.sfx("sparkle");
                helpers.setBadge("☄️ Watch! The blue Ion Tail always points directly AWAY from the Sun!");
                renderBtns();
              }
            },
            {
              label: "🕳️ Black Hole (Relativistic)",
              active: mode === "blackhole",
              onClick: () => {
                mode = "blackhole";
                particles = [];
                spawnSwirl(485, 120);
                spawnSwirl(115, 315);
                helpers.sfx("swoosh");
                helpers.setBadge("🕳️ Tap anywhere to toss glowing stardust into the Accretion Disk!");
                renderBtns();
              }
            }
          ]);
        };

        helpers.setBadge("☄️ Tap anywhere to launch an icy Comet past our Sun!");
        renderBtns();
      },
      update(dt) {
        if (mode === "comet") {
          const dx = 300 - comet.x;
          const dy = 214 - comet.y;
          const d2 = Math.max(4200, dx * dx + dy * dy);
          const pull = 190000 / d2;
          const dist = Math.sqrt(d2);
          comet.vx += (dx / dist) * pull * dt;
          comet.vy += (dy / dist) * pull * dt;
          comet.x += comet.vx * dt;
          comet.y += comet.vy * dt;

          if (comet.x < -90 || comet.x > 690 || comet.y < -90 || comet.y > 530) {
            comet = { x: 60, y: 95 + Math.random() * 140, vx: 140, vy: 35 };
          }
        } else {
          for (const p of particles) {
            p.angle += p.speed * (165 / Math.max(42, p.dist)) * dt;
            p.dist -= (32 + 1250 / Math.max(36, p.dist)) * dt;
          }
          particles = particles.filter((p) => p.dist > 44);
          if (particles.length < 14) spawnSwirl(110 + Math.random() * 380, 70 + Math.random() * 100);
        }
      },
      draw(ctx, w, h, t) {
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#02030a",
          mid: "#070616",
          bottom: "#110a24"
        });

        const cx = w / 2;
        const cy = 214;

        if (mode === "comet") {
          // NASA SDO Sun at Focus
          G.drawSunSDO(ctx, cx, cy, 46, t, { coronaScale: 2.15 });

          // Authentic Twin Comet Tails (Blue Straight Ion Tail + Golden Curved Dust Tail)
          const awayAngle = Math.atan2(comet.y - cy, comet.x - cx);
          const distToSun = Math.hypot(comet.x - cx, comet.y - cy);
          const tailLen = Math.max(70, 210 - distToSun * 0.45);

          ctx.save();
          ctx.translate(comet.x, comet.y);

          // 1. Curved Warm-White Dust Tail (slightly trailing behind velocity)
          ctx.save();
          ctx.rotate(awayAngle - 0.24);
          const dustG = ctx.createLinearGradient(0, 0, tailLen * 0.9, 0);
          dustG.addColorStop(0, "rgba(255, 244, 210, 0.72)");
          dustG.addColorStop(0.55, "rgba(253, 224, 150, 0.28)");
          dustG.addColorStop(1, "rgba(253, 224, 150, 0)");
          ctx.fillStyle = dustG;
          ctx.beginPath();
          ctx.moveTo(0, -8);
          ctx.quadraticCurveTo(tailLen * 0.45, -24, tailLen * 0.92, -32);
          ctx.lineTo(tailLen * 0.92, 22);
          ctx.quadraticCurveTo(tailLen * 0.45, 16, 0, 8);
          ctx.closePath();
          ctx.fill();
          ctx.restore();

          // 2. Straight Electric-Blue Ion/Plasma Tail (pushed straight away by Solar Wind)
          ctx.save();
          ctx.rotate(awayAngle);
          const ionG = ctx.createLinearGradient(0, 0, tailLen * 1.15, 0);
          ionG.addColorStop(0, "rgba(186, 244, 255, 0.95)");
          ionG.addColorStop(0.45, "rgba(56, 189, 248, 0.48)");
          ionG.addColorStop(1, "rgba(56, 189, 248, 0)");
          ctx.fillStyle = ionG;
          ctx.beginPath();
          ctx.moveTo(0, -5);
          ctx.lineTo(tailLen * 1.15, -14);
          ctx.lineTo(tailLen * 1.15, 14);
          ctx.lineTo(0, 5);
          ctx.closePath();
          ctx.fill();
          ctx.restore();

          // Glowing Cyan-White Coma & Icy Rocky Nucleus
          const coma = ctx.createRadialGradient(0, 0, 2, 0, 0, 22);
          coma.addColorStop(0, "#ffffff");
          coma.addColorStop(0.45, "rgba(186, 244, 255, 0.8)");
          coma.addColorStop(1, "rgba(56, 189, 248, 0)");
          ctx.fillStyle = coma;
          ctx.beginPath();
          ctx.arc(0, 0, 22, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          G.drawTelemetryHUD(ctx, w, h, {
            tag: "SOHO • COMET TWIN TAILS",
            accent: "rgba(56, 189, 248, 0.6)",
            caption: "Blue Ion Tail points straight away from the Sun; golden Dust Tail curves behind!"
          });
        } else {
          // NASA / Gargantua Relativistic Black Hole Visualization
          ctx.save();
          ctx.translate(cx, cy);

          // Warm Outer Gravitational Lensing Glow
          const outer = ctx.createRadialGradient(0, 0, 44, 0, 0, 175);
          outer.addColorStop(0, "rgba(255, 190, 90, 0.35)");
          outer.addColorStop(0.55, "rgba(234, 88, 12, 0.14)");
          outer.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = outer;
          ctx.beginPath();
          ctx.arc(0, 0, 175, 0, Math.PI * 2);
          ctx.fill();

          // Back-half Lensed Upper & Lower Light Arches (light bent OVER & UNDER the Black Hole!)
          const topArc = ctx.createRadialGradient(0, 0, 44, 0, 0, 94);
          topArc.addColorStop(0, "rgba(255, 250, 220, 0.95)");
          topArc.addColorStop(0.4, "rgba(255, 152, 42, 0.72)");
          topArc.addColorStop(1, "rgba(180, 45, 10, 0)");
          ctx.strokeStyle = topArc;
          ctx.lineWidth = 22;
          ctx.beginPath();
          ctx.arc(0, 0, 62, Math.PI, Math.PI * 2);
          ctx.stroke();

          ctx.lineWidth = 14;
          ctx.beginPath();
          ctx.arc(0, 0, 58, 0, Math.PI);
          ctx.stroke();

          // Pitch-Black Event Horizon Shadow
          ctx.fillStyle = "#000000";
          ctx.beginPath();
          ctx.arc(0, 0, 47, 0, Math.PI * 2);
          ctx.fill();

          // Crisp Relativistic Photon Ring
          ctx.strokeStyle = "rgba(255, 242, 195, 0.92)";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(0, 0, 48, 0, Math.PI * 2);
          ctx.stroke();

          // Front Swirling Relativistic Accretion Disk (Doppler-brightened left side)
          for (let ring = 4; ring >= 1; ring--) {
            const rx = 56 + ring * 29;
            const ry = 14 + ring * 6.5;
            const dg = ctx.createLinearGradient(-rx, 0, rx, 0);
            dg.addColorStop(0, ring <= 2 ? "rgba(255, 252, 225, 0.95)" : "rgba(255, 178, 72, 0.58)");
            dg.addColorStop(0.5, ring <= 2 ? "rgba(255, 148, 36, 0.85)" : "rgba(220, 72, 20, 0.42)");
            dg.addColorStop(1, "rgba(140, 32, 8, 0.35)");
            ctx.strokeStyle = dg;
            ctx.lineWidth = ring === 1 ? 8 : ring * 4.5;
            ctx.beginPath();
            ctx.ellipse(0, 0, rx, ry, -0.08, 0.02 * Math.PI, 0.98 * Math.PI);
            ctx.stroke();
          }
          ctx.restore();

          // Spiraling Incandescent Plasma Streams
          for (const p of particles) {
            const px = cx + Math.cos(p.angle) * p.dist;
            const py = cy + Math.sin(p.angle) * p.dist * 0.42;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(px, py, 2.6, 0, Math.PI * 2);
            ctx.fill();
          }

          G.drawTelemetryHUD(ctx, w, h, {
            tag: "EHT • GRAVITATIONAL LENSING",
            accent: "rgba(251, 146, 60, 0.65)",
            caption: "Tap anywhere to toss stardust into the swirling superheated Accretion Disk!"
          });
        }
      },
      onPointerDown(x, y, helpers) {
        if (mode === "comet") {
          comet = { x, y, vx: (300 - x) * 0.7 + 45, vy: (214 - y) * 0.45 + 30 };
          helpers.sfx("sparkle");
        } else {
          spawnSwirl(x, y);
          helpers.sfx("swoosh");
        }
      }
    };
  })();
})();