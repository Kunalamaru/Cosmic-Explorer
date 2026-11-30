/* =========================================================
   Cosmic Explorer — Interactive Canvas Scenes (Chapters 6–10)
   (Scientifically Fact-Checked Edition)
   ========================================================= */
window.CosmicScenes = window.CosmicScenes || {};

(function () {
  function makeStars(count, w = 600, h = 440) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.8 + 0.5,
        phase: Math.random() * Math.PI * 2,
        speed: 1.4 + Math.random() * 2.4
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
      const alpha = 0.38 + 0.62 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      ctx.fillStyle = `rgba(255, 250, 225, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* =========================================================
     SCENE 6: INDIA IN SPACE (ISRO Chandrayaan-3 & Pragyan Rover)
     ========================================================= */
  window.CosmicScenes[6] = (function () {
    const stars = makeStars(85);
    let stage = "approach"; // approach | landing | landed
    let landerY = 90;
    let roverX = 245;
    let roverTargetX = 245;
    let tracks = [];
    let rocks = [];
    let scanBeam = 0;
    let dust = [];

    function resetRocks() {
      rocks = [
        { x: 385, y: 360, scanned: false, label: "Oxygen & Iron!" },
        { x: 470, y: 365, scanned: false, label: "Sulphur Mineral!" },
        { x: 540, y: 358, scanned: false, label: "Titanium Dust!" }
      ];
    }

    return {
      init(helpers) {
        stage = "approach";
        landerY = 92;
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
                  landerY = 92;
                  roverX = 250;
                  roverTargetX = 250;
                  tracks = [];
                  resetRocks();
                  helpers.setBadge("🇮🇳 Vikram ready near Moon's South Pole!");
                  helpers.sfx("click");
                  renderBtns();
                } else {
                  stage = "landing";
                  helpers.setBadge("🔥 Retro-thrusters firing... Soft landing!");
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

        helpers.setBadge("🇮🇳 Vikram ready near Moon's South Pole!");
        renderBtns();
        this._renderBtns = renderBtns;
        this._helpers = helpers;
      },
      update(dt) {
        if (stage === "landing") {
          landerY += dt * 115;
          // Kick up lunar dust puffs as Vikram nears ground
          if (landerY > 235) {
            dust.push({
              x: 195 + (Math.random() - 0.5) * 65,
              y: 358,
              vx: (Math.random() - 0.5) * 90,
              vy: -20 - Math.random() * 35,
              r: 6 + Math.random() * 10,
              life: 1
            });
          }
          if (landerY >= 286) {
            landerY = 286;
            stage = "landed";
            roverX = 250;
            roverTargetX = 315;
            if (this._helpers) {
              this._helpers.setBadge("🇮🇳 Touchdown! Tap anywhere on Moon to drive Pragyan!");
              this._helpers.sfx("fanfare");
              this._helpers.mascotCheer("Jai Hind!! Vikram landed safely! Now drive Pragyan to scan Moon rocks!");
              if (this._renderBtns) this._renderBtns();
            }
          }
        }

        if (stage === "landed") {
          const diff = roverTargetX - roverX;
          if (Math.abs(diff) > 2) {
            const step = Math.sign(diff) * Math.min(Math.abs(diff), dt * 95);
            roverX += step;
            if (!tracks.length || Math.abs(roverX - tracks[tracks.length - 1]) > 14) {
              tracks.push(roverX - 10);
            }
          }
          // Check rock scanning
          for (const rk of rocks) {
            if (!rk.scanned && Math.abs(roverX - rk.x) < 28) {
              rk.scanned = true;
              scanBeam = 1.4;
              if (this._helpers) {
                this._helpers.sfx("correct");
                this._helpers.mascotSay(`Pragyan scanned ${rk.label} Amazing discovery!`, "proud");
                this._helpers.speak(`Pragyan detected ${rk.label}`);
              }
            }
          }
        }

        if (scanBeam > 0) scanBeam = Math.max(0, scanBeam - dt);

        dust.forEach((p) => {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.life -= dt * 1.4;
        });
        dust = dust.filter((p) => p.life > 0);
      },
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#04081a", "#111a3f");

        // Earth rising beautifully in the lunar sky
        const eG = ctx.createRadialGradient(500, 86, 6, 510, 95, 34);
        eG.addColorStop(0, "#5cd4ff");
        eG.addColorStop(1, "#1e4fd6");
        ctx.fillStyle = eG;
        ctx.beginPath();
        ctx.arc(510, 95, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#4ade80";
        ctx.beginPath();
        ctx.ellipse(504, 88, 12, 8, -0.3, 0, Math.PI * 2);
        ctx.fill();

        // Moon South Pole Surface
        const moonGrad = ctx.createLinearGradient(0, 325, 0, h);
        moonGrad.addColorStop(0, "#cfd6e4");
        moonGrad.addColorStop(1, "#8d98b0");
        ctx.fillStyle = moonGrad;
        ctx.beginPath();
        ctx.ellipse(w / 2, h + 75, 440, 165, 0, Math.PI, Math.PI * 2);
        ctx.fill();

        // Craters
        ctx.fillStyle = "#9aa5bd";
        ctx.beginPath();
        ctx.ellipse(95, 378, 36, 10, 0, 0, Math.PI * 2);
        ctx.ellipse(340, 396, 48, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        // Pragyan Wheel Prints in Lunar Dust
        ctx.fillStyle = "rgba(85, 96, 122, 0.65)";
        for (const tx of tracks) {
          ctx.fillRect(tx, 365, 7, 3);
        }

        // Scannable Lunar Rocks (LIBS-confirmed elements)
        for (const rk of rocks) {
          ctx.fillStyle = rk.scanned ? "#38bdf8" : "#64748b";
          ctx.beginPath();
          ctx.arc(rk.x, rk.y, 11, Math.PI, 0);
          ctx.closePath();
          ctx.fill();
          if (rk.scanned) {
            ctx.fillStyle = "#ffe066";
            ctx.font = "700 11px Fredoka, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("✓ " + rk.label, rk.x, rk.y - 16);
          } else if (stage === "landed") {
            ctx.strokeStyle = `rgba(255, 224, 102, ${0.45 + 0.45 * Math.sin(t * 5)})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(rk.x, rk.y - 4, 16, 0, Math.PI * 2);
            ctx.stroke();
          }
        }

        // Dust puffs
        for (const p of dust) {
          ctx.fillStyle = `rgba(220, 228, 240, ${p.life * 0.7})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // VIKRAM LANDER (Golden Foil Body + 4 Legs + Tricolour Emblem)
        const vx = 185;
        const vy = landerY + (stage === "approach" ? Math.sin(t * 3) * 5 : 0);

        ctx.save();
        ctx.translate(vx, vy);

        // Descent Thruster Flame
        if (stage === "landing" || stage === "approach") {
          const fl = stage === "landing" ? 42 + Math.sin(t * 35) * 10 : 18 + Math.sin(t * 20) * 5;
          ctx.fillStyle = "rgba(255, 165, 0, 0.85)";
          ctx.beginPath();
          ctx.moveTo(-14, 34);
          ctx.lineTo(14, 34);
          ctx.lineTo(0, 34 + fl);
          ctx.closePath();
          ctx.fill();
        }

        // Landing Legs
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-26, 26);
        ctx.lineTo(-42, 66);
        ctx.moveTo(26, 26);
        ctx.lineTo(42, 66);
        ctx.moveTo(-14, 28);
        ctx.lineTo(-22, 68);
        ctx.moveTo(14, 28);
        ctx.lineTo(22, 68);
        ctx.stroke();
        // Foot pads
        ctx.fillStyle = "#ffd54f";
        [-42, -22, 22, 42].forEach((fx) => {
          ctx.fillRect(fx - 7, 65, 14, 5);
        });

        // Golden Multi-Layer Insulation Body
        const goldG = ctx.createLinearGradient(-34, -22, 34, 30);
        goldG.addColorStop(0, "#ffe57f");
        goldG.addColorStop(0.5, "#f59e0b");
        goldG.addColorStop(1, "#b45309");
        ctx.fillStyle = goldG;
        ctx.beginPath();
        ctx.roundRect(-34, -22, 68, 52, 8);
        ctx.fill();
        ctx.strokeStyle = "#fff8dc";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Solar Panel & Dish Antenna on Top
        ctx.fillStyle = "#1e3a8a";
        ctx.fillRect(-24, -14, 18, 28);
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, -22);
        ctx.lineTo(0, -36);
        ctx.stroke();
        ctx.fillStyle = "#f8fafc";
        ctx.beginPath();
        ctx.arc(0, -38, 9, Math.PI, 0);
        ctx.fill();

        // Indian Flag on Vikram Lander
        ctx.fillStyle = "#ff9933";
        ctx.fillRect(4, -10, 22, 6);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(4, -4, 22, 6);
        ctx.fillStyle = "#138808";
        ctx.fillRect(4, 2, 22, 6);
        ctx.fillStyle = "#1d4ed8";
        ctx.beginPath();
        ctx.arc(15, -1, 2.2, 0, Math.PI * 2);
        ctx.fill();

        // Ramp deployed when landed
        if (stage === "landed") {
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(32, 24);
          ctx.lineTo(66, 68);
          ctx.stroke();
        }
        ctx.restore();

        // PRAGYAN 6-WHEELED ROVER (visible after landing)
        if (stage === "landed") {
          ctx.save();
          ctx.translate(roverX, 346);

          // Scanning Laser Beam (LIBS)
          if (scanBeam > 0) {
            ctx.strokeStyle = "rgba(0, 255, 213, 0.85)";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(18, -12);
            ctx.lineTo(42, 16);
            ctx.stroke();
          }

          // Tilted Blue Solar Panel Wing
          ctx.fillStyle = "#1d4ed8";
          ctx.strokeStyle = "#93c5fd";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(-18, -12);
          ctx.lineTo(8, -32);
          ctx.lineTo(14, -26);
          ctx.lineTo(-12, -6);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Rover Gold Body
          ctx.fillStyle = "#f59e0b";
          ctx.beginPath();
          ctx.roundRect(-18, -12, 36, 18, 4);
          ctx.fill();

          // Camera Mast & Eyes
          ctx.fillStyle = "#e2e8f0";
          ctx.fillRect(10, -24, 5, 12);
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath();
          ctx.arc(15, -21, 3.5, 0, Math.PI * 2);
          ctx.fill();

          // 3 visible wheels on front side (representing 6-wheel rocker-bogie)
          [-13, 0, 13].forEach((wx) => {
            ctx.fillStyle = "#334155";
            ctx.beginPath();
            ctx.arc(wx, 11, 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#cbd5e1";
            ctx.beginPath();
            ctx.arc(wx, 11, 2.5, 0, Math.PI * 2);
            ctx.fill();
          });

          ctx.fillStyle = "#ffe066";
          ctx.font = "700 12px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("Pragyan", 0, -38);
          ctx.restore();
        }
      },
      onPointerDown(x, y, helpers) {
        if (stage === "approach") {
          stage = "landing";
          helpers.setBadge("🔥 Retro-thrusters firing... Soft landing!");
          helpers.sfx("rocket");
        } else if (stage === "landed") {
          roverTargetX = Math.max(255, Math.min(555, x));
          scanBeam = 0.8;
          helpers.sfx("pop");
        }
      }
    };
  })();

  /* =========================================================
     SCENE 7: ASTRONAUT DAILY LIFE (Eat, Sleep, Brush, Exercise)
     ========================================================= */
  window.CosmicScenes[7] = (function () {
    const stars = makeStars(55);
    let activity = "eat"; // eat | sleep | brush | exercise
    const info = {
      eat: {
        badge: "🌯 Eating Soft Tortillas & Juice Pouch!",
        tip: "No messy crumbs! Catch floating tortilla bites and sip through a clipped straw!"
      },
      sleep: {
        badge: "🛌 Zipped Into a Wall Sleeping Bag!",
        tip: "Zzz... Strapped onto the cabin wall so you don't bump into the ceiling!"
      },
      brush: {
        badge: "🪥 Brushing Teeth & Swallowing Mint Paste!",
        tip: "No sink in space! Astronauts use a tiny drop of water and swallow special toothpaste!"
      },
      exercise: {
        badge: "🏃 Bungee-Strap Space Treadmill!",
        tip: "Running for 2 hours every day keeps astronaut bones and muscles super strong!"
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
      },
      update() {},
      draw(ctx, w, h, t) {
        // Space Station Interior Wall
        const wall = ctx.createLinearGradient(0, 0, 0, h);
        wall.addColorStop(0, "#1e2952");
        wall.addColorStop(1, "#111834");
        ctx.fillStyle = wall;
        ctx.fillRect(0, 0, w, h);

        // Cabin Panels & Handrails
        ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = "#334155";
        ctx.fillRect(36, 365, w - 72, 12);

        // Big Round Cupola Window Showing Space + Earth Curve
        ctx.save();
        ctx.beginPath();
        ctx.arc(465, 145, 92, 0, Math.PI * 2);
        ctx.clip();
        drawStarryBg(ctx, w, h, t, stars, "#040818", "#0c1538");
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(465, 290, 145, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.45)";
        ctx.beginPath();
        ctx.ellipse(440 + Math.sin(t * 0.4) * 20, 175, 42, 10, 0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = "#94a3b8";
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(465, 145, 92, 0, Math.PI * 2);
        ctx.stroke();

        // Draw Friendly Kid Astronaut Performing Selected Activity
        const bob = activity === "exercise" ? Math.abs(Math.sin(t * 10)) * -10 : Math.sin(t * 2.2) * 8;
        const ax = activity === "sleep" ? 130 : 210;
        const ay = activity === "sleep" ? 215 : 230 + bob;

        if (activity === "sleep") {
          // Wall-mounted Velcro Sleeping Bag!
          ctx.fillStyle = "#4f46e5";
          ctx.strokeStyle = "#a5b4fc";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.roundRect(ax - 38, ay - 62, 76, 152, 24);
          ctx.fill();
          ctx.stroke();
          // Velcro Wall Straps
          ctx.fillStyle = "#f59e0b";
          ctx.fillRect(ax - 54, ay - 26, 20, 10);
          ctx.fillRect(ax - 54, ay + 32, 20, 10);
          // Happy Sleeping Head
          ctx.fillStyle = "#f7c79a";
          ctx.beginPath();
          ctx.arc(ax, ay - 48, 22, 0, Math.PI * 2);
          ctx.fill();
          // Closed Peaceful Eyes
          ctx.strokeStyle = "#1e293b";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(ax - 8, ay - 50, 4, 0, Math.PI);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(ax + 8, ay - 50, 4, 0, Math.PI);
          ctx.stroke();
          // Floating Zzz
          ctx.fillStyle = "#ffe066";
          ctx.font = "700 22px Fredoka, sans-serif";
          ctx.fillText("Z", ax + 34, ay - 70 - ((t * 18) % 30));
          ctx.font = "700 16px Fredoka, sans-serif";
          ctx.fillText("z", ax + 54, ay - 88 - ((t * 14) % 24));
        } else {
          // Draw Standing/Floating Astronaut in Blue Crew Jumpsuit
          ctx.save();
          ctx.translate(ax, ay);

          if (activity === "exercise") {
            // Space Treadmill + Bungee Straps
            ctx.fillStyle = "#475569";
            ctx.fillRect(-52, 78, 118, 18);
            ctx.strokeStyle = "#f59e0b";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(-24, 10);
            ctx.lineTo(-42, 78);
            ctx.moveTo(24, 10);
            ctx.lineTo(42, 78);
            ctx.stroke();
          }

          // Legs
          const stride = activity === "exercise" ? Math.sin(t * 10) * 18 : Math.sin(t * 2) * 5;
          ctx.strokeStyle = "#2563eb";
          ctx.lineWidth = 12;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(-10, 32);
          ctx.lineTo(-14 - stride, 72);
          ctx.moveTo(10, 32);
          ctx.lineTo(14 + stride, 72);
          ctx.stroke();

          // Torso
          ctx.fillStyle = "#3b82f6";
          ctx.beginPath();
          ctx.roundRect(-24, -22, 48, 60, 14);
          ctx.fill();
          // Mission Patch
          ctx.fillStyle = "#ffb800";
          ctx.beginPath();
          ctx.arc(9, -6, 6, 0, Math.PI * 2);
          ctx.fill();

          // Head & Smiling Face
          ctx.fillStyle = "#f7c79a";
          ctx.beginPath();
          ctx.arc(0, -46, 22, 0, Math.PI * 2);
          ctx.fill();
          // Hair
          ctx.fillStyle = "#1e293b";
          ctx.beginPath();
          ctx.arc(0, -52, 21, Math.PI, Math.PI * 2);
          ctx.fill();
          // Eyes
          ctx.fillStyle = "#0f172a";
          ctx.beginPath();
          ctx.arc(-8, -46, 3, 0, Math.PI * 2);
          ctx.arc(8, -46, 3, 0, Math.PI * 2);
          ctx.fill();
          // Smile
          ctx.strokeStyle = "#7c2d12";
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(0, -39, 7, 0.15 * Math.PI, 0.85 * Math.PI);
          ctx.stroke();

          // Activity-Specific Props!
          if (activity === "eat") {
            // Floating Soft Tortilla + Juice Pouch + Wiggly Juice Drop
            const tx = 65 + Math.sin(t * 2.5) * 14;
            const ty = -35 + Math.cos(t * 2.1) * 10;
            ctx.fillStyle = "#f4d08b";
            ctx.beginPath();
            ctx.ellipse(tx, ty, 24, 15, 0.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#10b981";
            ctx.beginPath();
            ctx.arc(tx - 4, ty, 5, 0, Math.PI * 2);
            ctx.fill();
            // Juice Pouch
            ctx.fillStyle = "#cbd5e1";
            ctx.fillRect(-68, -22, 26, 36);
            ctx.strokeStyle = "#f97316";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(-55, -22);
            ctx.lineTo(-42, -38);
            ctx.stroke();
            // Floating Orange Juice Drop
            ctx.fillStyle = "#fb923c";
            ctx.beginPath();
            ctx.arc(-34 + Math.sin(t * 4) * 5, -45, 7, 0, Math.PI * 2);
            ctx.fill();
          } else if (activity === "brush") {
            // Toothbrush + Floating Sparkly Mint Water Bubble!
            const bx = 18 + Math.sin(t * 14) * 6;
            ctx.strokeStyle = "#38bdf8";
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(bx, -36);
            ctx.lineTo(bx + 36, -24);
            ctx.stroke();
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(bx - 4, -42, 10, 6);
            // Floating Bubbles
            for (let i = 0; i < 4; i++) {
              ctx.fillStyle = "rgba(125, 249, 255, 0.65)";
              ctx.beginPath();
              ctx.arc(46 + i * 18, -56 + Math.sin(t * 3 + i) * 10, 5 + (i % 2) * 3, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          ctx.restore();
        }

        // Bottom Caption Bar
        ctx.fillStyle = "rgba(10, 16, 40, 0.85)";
        ctx.fillRect(28, h - 48, w - 56, 34);
        ctx.fillStyle = "#ffe066";
        ctx.font = "700 13px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(info[activity].tip, w / 2, h - 26);
      },
      onPointerDown(x, y, helpers) {
        const order = ["eat", "sleep", "brush", "exercise"];
        activity = order[(order.indexOf(activity) + 1) % order.length];
        helpers.sfx("pop");
        helpers.setBadge(info[activity].badge);
      }
    };
  })();

  /* =========================================================
     SCENE 8: FLOATING IN MICROGRAVITY (Interactive Physics Cabin)
     ========================================================= */
  window.CosmicScenes[8] = (function () {
    const stars = makeStars(50);
    let microG = true;
    let items = [];

    function resetItems() {
      items = [
        { emoji: "💧", label: "Water Drop", x: 160, y: 150, vx: 38, vy: 22, r: 24, rot: 0, vr: 0.4 },
        { emoji: "🍊", label: "Space Orange", x: 310, y: 130, vx: -30, vy: 32, r: 24, rot: 0, vr: -0.6 },
        { emoji: "✏️", label: "Floating Pencil", x: 450, y: 180, vx: -26, vy: -24, r: 24, rot: 0.4, vr: 0.8 },
        { emoji: "🧑‍🚀", label: "Astronaut", x: 290, y: 250, vx: 22, vy: -18, r: 30, rot: 0, vr: 0.25 },
        { emoji: "🧸", label: "Space Plush", x: 170, y: 290, vx: 32, vy: -28, r: 24, rot: 0, vr: -0.5 },
        { emoji: "🫧", label: "Bubble", x: 430, y: 290, vx: -28, vy: 24, r: 22, rot: 0, vr: 0.3 }
      ];
    }

    return {
      init(helpers) {
        microG = true;
        resetItems();

        const renderBtns = () => {
          helpers.setControls([
            {
              label: microG ? "⬇️ Back to Earth Ground" : "🎈 Switch to Microgravity!",
              active: !microG,
              onClick: () => {
                microG = !microG;
                if (microG) {
                  items.forEach((it) => {
                    it.vy = -85 - Math.random() * 65;
                    it.vx = (Math.random() - 0.5) * 90;
                  });
                  helpers.sfx("sparkle");
                  helpers.setBadge("🎈 Microgravity (Zero-G) ON — Everything floats in orbit!");
                } else {
                  helpers.sfx("boing");
                  helpers.setBadge("⬇️ Back on Earth — Everything drops to the floor!");
                }
                renderBtns();
              }
            },
            {
              label: "💨 Gentle Air Puff!",
              onClick: () => {
                items.forEach((it) => {
                  it.vx += (Math.random() - 0.5) * 160;
                  it.vy += (Math.random() - 0.5) * 160;
                });
                helpers.sfx("swoosh");
              }
            }
          ]);
        };

        helpers.setBadge("🎈 Microgravity (Zero-G) — Tap objects to bounce them!");
        renderBtns();
      },
      update(dt) {
        const minX = 48;
        const maxX = 552;
        const minY = 58;
        const maxY = 382;

        for (const it of items) {
          if (!microG) {
            it.vy += 420 * dt;
          }
          it.x += it.vx * dt;
          it.y += it.vy * dt;
          it.rot += it.vr * dt;

          if (it.x < minX) { it.x = minX; it.vx = Math.abs(it.vx) * 0.92; }
          if (it.x > maxX) { it.x = maxX; it.vx = -Math.abs(it.vx) * 0.92; }
          if (it.y < minY) { it.y = minY; it.vy = Math.abs(it.vy) * 0.92; }
          if (it.y > maxY) {
            it.y = maxY;
            it.vy = microG ? -Math.abs(it.vy) * 0.92 : -Math.abs(it.vy) * 0.52;
            if (!microG) it.vx *= 0.9;
          }
        }
      },
      draw(ctx, w, h, t) {
        // Futuristic Rounded Spaceship Cabin
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, "#17234d");
        bg.addColorStop(1, "#0d1533");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Two Round Space Windows
        [150, 450].forEach((wx) => {
          ctx.save();
          ctx.beginPath();
          ctx.arc(wx, 125, 62, 0, Math.PI * 2);
          ctx.clip();
          drawStarryBg(ctx, w, h, t, stars, "#030714", "#0c1438");
          ctx.restore();
          ctx.strokeStyle = "#64748b";
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.arc(wx, 125, 62, 0, Math.PI * 2);
          ctx.stroke();
        });

        // Cabin Frame Border
        ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 18, w - 36, h - 36);

        // Floating Toys & Objects
        for (const it of items) {
          ctx.save();
          ctx.translate(it.x, it.y);
          ctx.rotate(microG ? it.rot : 0);
          ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
          ctx.beginPath();
          ctx.arc(0, 0, it.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.font = `${Math.round(it.r * 1.45)}px sans-serif`;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(it.emoji, 0, 2);
          ctx.restore();
        }
      },
      onPointerDown(x, y, helpers) {
        let hitAny = false;
        for (const it of items) {
          const dx = it.x - x;
          const dy = it.y - y;
          const dist = Math.hypot(dx, dy);
          if (dist < 120) {
            const push = (120 - dist) * 2.4;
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
     SCENE 9: CONSTELLATIONS (Saptarishi / Big Dipper & Orion)
     ========================================================= */
  window.CosmicScenes[9] = (function () {
    const bgStars = makeStars(100);
    const patterns = {
      dipper: {
        name: "Saptarishi (Big Dipper)",
        stars: [
          { x: 95, y: 180 },
          { x: 175, y: 155 },
          { x: 255, y: 175 },
          { x: 330, y: 210 },
          { x: 365, y: 295 },
          { x: 475, y: 280 },
          { x: 485, y: 190 }
        ],
        closeLoop: [3, 6]
      },
      orion: {
        name: "Orion the Hunter",
        stars: [
          { x: 195, y: 105 }, // Betelgeuse shoulder
          { x: 400, y: 120 }, // Bellatrix shoulder
          { x: 325, y: 220 }, // Belt 1
          { x: 295, y: 230 }, // Belt 2
          { x: 265, y: 240 }, // Belt 3
          { x: 215, y: 345 }, // Saiph foot
          { x: 410, y: 335 }  // Rigel foot
        ],
        extraEdges: [[0, 4], [1, 2], [2, 6], [4, 5]]
      }
    };

    let mode = "dipper";
    let connected = 0; // number of stars connected so far (0..7)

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
                helpers.setBadge("⭐ Tap Star 1 to begin Saptarishi!");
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
                helpers.setBadge("⭐ Tap Star 1 to begin Orion!");
                renderBtns();
              }
            },
            {
              label: "✨ Auto-Connect All",
              onClick: () => {
                connected = patterns[mode].stars.length;
                helpers.sfx("fanfare");
                helpers.setBadge(`🌟 ${patterns[mode].name} Complete!`);
                helpers.mascotCheer(`Ta-da! You lit up ${patterns[mode].name} in the night sky!`);
              }
            }
          ]);
        };

        helpers.setBadge("⭐ Tap Star 1, then 2, then 3...");
        renderBtns();
      },
      update() {},
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, bgStars, "#030719", "#0e1945");
        const pat = patterns[mode];
        const pts = pat.stars;
        const done = connected >= pts.length;

        // Draw Connected Glowing Lines
        if (connected > 1) {
          ctx.save();
          ctx.strokeStyle = done ? "#ffe066" : "#67e8f9";
          ctx.lineWidth = done ? 3.5 : 2.5;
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

        // Draw Numbered Target Stars
        pts.forEach((p, idx) => {
          const isLit = idx < connected;
          const isNext = idx === connected;
          const pulse = isNext ? 4 + Math.sin(t * 7) * 3 : 0;

          if (isNext) {
            ctx.strokeStyle = "rgba(255, 224, 102, 0.85)";
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 17 + pulse, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.fillStyle = isLit ? "#ffe066" : isNext ? "#38bdf8" : "#cbd5e1";
          ctx.beginPath();
          ctx.arc(p.x, p.y, isLit ? 9 : 7, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#ffffff";
          ctx.font = "700 13px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(String(idx + 1), p.x, p.y - 14);
        });

        if (done) {
          ctx.fillStyle = "#ffe066";
          ctx.font = "700 22px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(`✨ ${pat.name} ✨`, w / 2, h - 26);
        }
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
        // Generous 42px hit radius for small fingers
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
     SCENE 10: COMETS & BLACK HOLE GRAVITY LAB
     ========================================================= */
  window.CosmicScenes[10] = (function () {
    const stars = makeStars(95);
    let mode = "comet"; // comet | blackhole
    let comet = { x: 80, y: 110, vx: 135, vy: 58 };
    let particles = [];

    function spawnSwirl(x, y) {
      for (let i = 0; i < 16; i++) {
        const ang = Math.atan2(y - 220, x - 300) + (Math.random() - 0.5) * 0.4;
        const dist = Math.max(70, Math.hypot(x - 300, y - 220));
        particles.push({
          angle: ang,
          dist: dist + (Math.random() - 0.5) * 24,
          speed: 1.5 + Math.random() * 1.4,
          color: ["#ffd859", "#38bdf8", "#f472b6", "#c084fc"][i % 4]
        });
      }
    }

    return {
      init(helpers) {
        mode = "comet";
        comet = { x: 75, y: 110, vx: 135, vy: 52 };
        particles = [];
        spawnSwirl(470, 120);

        const renderBtns = () => {
          helpers.setControls([
            {
              label: "☄️ Icy Comet Mode",
              active: mode === "comet",
              onClick: () => {
                mode = "comet";
                comet = { x: 75, y: 100, vx: 140, vy: 55 };
                helpers.sfx("sparkle");
                helpers.setBadge("☄️ Notice how the glowing tail always points AWAY from the Sun!");
                renderBtns();
              }
            },
            {
              label: "🕳️ Black Hole Swirl Mode",
              active: mode === "blackhole",
              onClick: () => {
                mode = "blackhole";
                particles = [];
                spawnSwirl(480, 120);
                spawnSwirl(120, 320);
                helpers.sfx("swoosh");
                helpers.setBadge("🕳️ Tap anywhere to toss stardust into the Black Hole!");
                renderBtns();
              }
            }
          ]);
        };

        helpers.setBadge("☄️ Tap anywhere to launch an icy Comet!");
        renderBtns();
      },
      update(dt) {
        if (mode === "comet") {
          // Gentle curve around central Sun
          const dx = 300 - comet.x;
          const dy = 220 - comet.y;
          const d2 = Math.max(4000, dx * dx + dy * dy);
          const pull = 190000 / d2;
          const dist = Math.sqrt(d2);
          comet.vx += (dx / dist) * pull * dt;
          comet.vy += (dy / dist) * pull * dt;
          comet.x += comet.vx * dt;
          comet.y += comet.vy * dt;

          // Keep comet nicely looping inside view
          if (comet.x < -80 || comet.x > 680 || comet.y < -80 || comet.y > 520) {
            comet = { x: 60, y: 95 + Math.random() * 140, vx: 140, vy: 35 };
          }
        } else {
          for (const p of particles) {
            p.angle += p.speed * (160 / Math.max(35, p.dist)) * dt;
            p.dist -= (32 + 1200 / Math.max(30, p.dist)) * dt;
          }
          particles = particles.filter((p) => p.dist > 34);
          if (particles.length < 10) spawnSwirl(110 + Math.random() * 380, 70 + Math.random() * 100);
        }
      },
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#040614", "#120c2e");
        const cx = w / 2;
        const cy = h / 2;

        if (mode === "comet") {
          // Warm Glowing Sun in Center
          const sG = ctx.createRadialGradient(cx, cy, 8, cx, cy, 58);
          sG.addColorStop(0, "#fffde7");
          sG.addColorStop(0.55, "#ffb800");
          sG.addColorStop(1, "rgba(255, 110, 0, 0)");
          ctx.fillStyle = sG;
          ctx.beginPath();
          ctx.arc(cx, cy, 58, 0, Math.PI * 2);
          ctx.fill();

          // Comet Glowing Tail ALWAYS pointing AWAY from the Sun!
          const awayAngle = Math.atan2(comet.y - cy, comet.x - cx);
          const distToSun = Math.hypot(comet.x - cx, comet.y - cy);
          const tailLen = Math.max(55, 185 - distToSun * 0.45);

          ctx.save();
          ctx.translate(comet.x, comet.y);
          ctx.rotate(awayAngle);
          const tG = ctx.createLinearGradient(0, 0, tailLen, 0);
          tG.addColorStop(0, "rgba(125, 249, 255, 0.92)");
          tG.addColorStop(0.5, "rgba(56, 189, 248, 0.42)");
          tG.addColorStop(1, "rgba(56, 189, 248, 0)");
          ctx.fillStyle = tG;
          ctx.beginPath();
          ctx.moveTo(0, -10);
          ctx.lineTo(tailLen, -26);
          ctx.lineTo(tailLen, 26);
          ctx.lineTo(0, 10);
          ctx.closePath();
          ctx.fill();

          // Icy Comet Head
          ctx.fillStyle = "#e0f7ff";
          ctx.beginPath();
          ctx.arc(0, 0, 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          // Swirling Glowing Accretion Disk of Black Hole
          ctx.save();
          ctx.translate(cx, cy);
          for (let ring = 4; ring >= 1; ring--) {
            ctx.strokeStyle =
              ring === 1
                ? "rgba(255, 232, 130, 0.95)"
                : ring === 2
                ? "rgba(255, 128, 0, 0.65)"
                : "rgba(168, 85, 247, 0.35)";
            ctx.lineWidth = ring * 5;
            ctx.beginPath();
            ctx.ellipse(0, 0, 48 + ring * 26, 20 + ring * 11, Math.sin(t * 0.5) * 0.15, 0, Math.PI * 2);
            ctx.stroke();
          }

          // Pitch-Black Event Horizon Sphere
          ctx.fillStyle = "#000000";
          ctx.beginPath();
          ctx.arc(0, 0, 42, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(255, 215, 100, 0.85)";
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.restore();

          // Spiraling Stardust Particles
          for (const p of particles) {
            const px = cx + Math.cos(p.angle) * p.dist;
            const py = cy + Math.sin(p.angle) * p.dist * 0.65;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(px, py, 3.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      },
      onPointerDown(x, y, helpers) {
        if (mode === "comet") {
          comet = { x, y, vx: (300 - x) * 0.7 + 45, vy: (220 - y) * 0.45 + 30 };
          helpers.sfx("sparkle");
        } else {
          spawnSwirl(x, y);
          helpers.sfx("swoosh");
        }
      }
    };
  })();
})();