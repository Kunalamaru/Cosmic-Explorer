/* =========================================================
   Cosmic Explorer — Book 4 Interactive Canvas Scenes (Ch 0–3)
   (Future Space Cities + Space City Builder & Shortfall Game)
   ========================================================= */
window.COSMIC_BOOK_SCENES = window.COSMIC_BOOK_SCENES || {};

window.COSMIC_BOOK_SCENES.book4 = (function () {
  function makeStars(count, w = 600, h = 440) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.7 + 0.5,
        phase: Math.random() * Math.PI * 2,
        speed: 1.2 + Math.random() * 2.4
      });
    }
    return arr;
  }

  function drawStarryBg(ctx, w, h, t, stars, topColor = "#04081a", bottomColor = "#0d1f3a") {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, topColor);
    bg.addColorStop(1, bottomColor);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    for (const s of stars) {
      const a = 0.32 + 0.68 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      ctx.fillStyle = `rgba(255, 250, 232, ${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const scenes = {};

  /* =========================================================
     SCENE 0: BOOK 4 COVER (Glowing Moon City & Supply Shuttles)
     ========================================================= */
  scenes[0] = (function () {
    const stars = makeStars(100);
    let shuttles = [];
    let sparks = [];

    function spawnShuttle(tx, ty) {
      const targetX = Math.max(95, Math.min(505, tx || 220 + Math.random() * 220));
      shuttles.push({
        x: 78,
        y: 92,
        tx: targetX,
        ty: Math.min(315, Math.max(260, ty || 295)),
        prog: 0
      });
    }

    return {
      init(helpers) {
        shuttles = [];
        sparks = [];
        spawnShuttle(300, 290);
        helpers.setBadge("🏙️ Tap the sky to fly supply shuttles to the Moon City!");
        helpers.setControls([
          {
            label: "🚀 Send Supply Shuttle",
            onClick: () => {
              spawnShuttle();
              helpers.sfx("rocket");
            }
          },
          {
            label: "🔬 Start Book 4 →",
            active: true,
            onClick: () => helpers.goNextChapter()
          }
        ]);
      },
      update(dt) {
        shuttles.forEach((sh) => {
          sh.prog += dt * 0.48;
          if (sh.prog >= 1 && !sh.landed) {
            sh.landed = true;
            for (let i = 0; i < 12; i++) {
              const ang = (Math.PI * 2 * i) / 12;
              sparks.push({
                x: sh.tx,
                y: sh.ty,
                vx: Math.cos(ang) * (45 + Math.random() * 45),
                vy: Math.sin(ang) * (35 + Math.random() * 35) - 18,
                life: 1
              });
            }
          }
        });
        shuttles = shuttles.filter((sh) => sh.prog < 1.15);

        sparks.forEach((sp) => {
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          sp.life -= dt * 1.3;
        });
        sparks = sparks.filter((sp) => sp.life > 0);
      },
      draw(ctx, w, h, t) {
        drawStarryBg(ctx, w, h, t, stars, "#040a1d", "#0b2538");

        // Blue Earth glowing in upper-left sky
        const eG = ctx.createRadialGradient(78, 86, 8, 86, 94, 46);
        eG.addColorStop(0, "#67e8f9");
        eG.addColorStop(0.65, "#2563eb");
        eG.addColorStop(1, "#0f172a");
        ctx.fillStyle = eG;
        ctx.beginPath();
        ctx.arc(86, 94, 44, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#34d399";
        ctx.beginPath();
        ctx.ellipse(76, 86, 15, 11, 0.2, 0, Math.PI * 2);
        ctx.ellipse(100, 106, 12, 8, -0.3, 0, Math.PI * 2);
        ctx.fill();

        // Moon Horizon
        const ground = ctx.createLinearGradient(0, 290, 0, h);
        ground.addColorStop(0, "#94a3b8");
        ground.addColorStop(1, "#475569");
        ctx.fillStyle = ground;
        ctx.beginPath();
        ctx.moveTo(0, 325);
        ctx.quadraticCurveTo(180, 282, 340, 306);
        ctx.quadraticCurveTo(485, 286, 600, 320);
        ctx.lineTo(600, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();

        // Glowing Bio-Domes & Solar Towers on Horizon
        const domes = [
          { x: 180, y: 312, r: 44, tint: "rgba(52, 211, 153, 0.42)" },
          { x: 300, y: 312, r: 62, tint: "rgba(56, 189, 248, 0.44)" },
          { x: 425, y: 312, r: 46, tint: "rgba(250, 204, 21, 0.36)" }
        ];
        // Connecting Pressurized Tunnels
        ctx.fillStyle = "#cbd5e1";
        ctx.fillRect(180, 300, 245, 12);

        for (const d of domes) {
          const glow = ctx.createRadialGradient(d.x, d.y - 10, 8, d.x, d.y - 10, d.r * 1.4);
          glow.addColorStop(0, d.tint);
          glow.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(d.x, d.y - 10, d.r * 1.4, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "rgba(186, 230, 253, 0.32)";
          ctx.strokeStyle = "#e2e8f0";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, Math.PI, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Mini glowing city windows inside dome
          ctx.fillStyle = "#ffe066";
          for (let wx = -d.r * 0.5; wx <= d.r * 0.5; wx += 14) {
            ctx.fillRect(d.x + wx - 4, d.y - 18, 7, 12);
          }
        }

        // Solar Wing Towers on Left & Right
        [82, 518].forEach((sx) => {
          ctx.fillStyle = "#cbd5e1";
          ctx.fillRect(sx - 3, 258, 6, 62);
          ctx.fillStyle = "#1d4ed8";
          ctx.strokeStyle = "#93c5fd";
          ctx.lineWidth = 1.5;
          ctx.fillRect(sx - 28, 264, 56, 20);
          ctx.strokeRect(sx - 28, 264, 56, 20);
        });

        // Animated Supply Shuttles flying curved trajectory from Earth to Moon City
        for (const sh of shuttles) {
          const p = Math.min(1, sh.prog);
          const x = sh.x + (sh.tx - sh.x) * p;
          const arcY = Math.sin(p * Math.PI) * -95;
          const y = sh.y + (sh.ty - sh.y) * p + arcY;

          // Dashed trajectory arc
          ctx.strokeStyle = "rgba(125, 249, 255, 0.35)";
          ctx.setLineDash([5, 5]);
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(sh.x, sh.y);
          ctx.quadraticCurveTo((sh.x + sh.tx) / 2, Math.min(sh.y, sh.ty) - 90, x, y);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(Math.atan2(sh.ty - sh.y, sh.tx - sh.x) * 0.55);
          ctx.font = "24px sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("🚀", 0, 0);
          ctx.restore();
        }

        for (const sp of sparks) {
          ctx.fillStyle = `rgba(255, 224, 102, ${sp.life})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 3, 0, Math.PI * 2);
          ctx.fill();
        }

        // Animated Pressurized Rover cruising across bottom road
        const rx = ((t * 48) % 680) - 40;
        ctx.fillStyle = "#f8fafc";
        ctx.beginPath();
        ctx.roundRect(rx, 344, 42, 18, 7);
        ctx.fill();
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(rx + 26, 348, 12, 8);
        ctx.fillStyle = "#1e293b";
        [rx + 9, rx + 21, rx + 33].forEach((wx) => {
          ctx.beginPath();
          ctx.arc(wx, 365, 5, 0, Math.PI * 2);
          ctx.fill();
        });
      },
      onPointerDown(x, y, helpers) {
        spawnShuttle(x, y);
        helpers.sfx("rocket");
      }
    };
  })();

  /* =========================================================
     SCENE 1: TODAY'S SPACE CITY TECH (5 Interactive Breakthroughs)
     ========================================================= */
  scenes[1] = (function () {
    const stars = makeStars(80);
    const techs = [
      {
        id: "docking",
        btn: "🔗 Space Docking",
        badge: "🔗 Space Docking: Snapping Station Modules Together in Orbit!",
        caption: "ISRO's SpaDeX proved autonomous docking—how future orbital cities snap together!"
      },
      {
        id: "bricks",
        btn: "🧱 3D Moon Bricks",
        badge: "🧱 3D-Printed Regolith: Melting Moon Dust Into Thick Roofs!",
        caption: "Giant robot printers melt local lunar soil into radiation-proof arches!"
      },
      {
        id: "farm",
        btn: "🌱 Hydroponics",
        badge: "🌱 Hydroponic Space Farms: Fresh Veggies & Oxygen Without Soil!",
        caption: "Glowing LED lights & nutrient water mist grow crisp lettuce, spinach & tomatoes!"
      },
      {
        id: "water",
        btn: "🧊 Ice & Recycling",
        badge: "🧊 South Pole Water Ice + 95% Closed-Loop Recycling!",
        caption: "Robots mine crater ice for drinking, air & rocket fuel—recycling >95% of every drop!"
      },
      {
        id: "power",
        btn: "⚛️ Night Power",
        badge: "⚛️ Compact Nuclear Power: Staying Warm Through 14-Day Lunar Nights!",
        caption: "When sunlight vanishes for 14 freezing days, compact nuclear cores keep cities glowing!"
      }
    ];
    let idx = 0;

    return {
      init(helpers) {
        idx = 0;
        const renderBtns = () => {
          helpers.setBadge(techs[idx].badge);
          helpers.setControls(
            techs.map((tk, i) => ({
              label: tk.btn,
              active: idx === i,
              onClick: () => {
                idx = i;
                helpers.sfx("sparkle");
                helpers.mascotSay(tk.caption, "curious");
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
        const cur = techs[idx];
        drawStarryBg(ctx, w, h, t, stars, "#050b1f", "#102344");

        if (cur.id === "docking") {
          // Two SpaDeX-style satellites sliding together and docking smoothly
          const gap = Math.max(0, Math.abs(Math.sin(t * 0.7)) * 145 - 12);
          const locked = gap <= 2;

          // Left Chaser Craft
          ctx.save();
          ctx.translate(250 - gap * 0.5, 210);
          ctx.fillStyle = "#1d4ed8";
          ctx.fillRect(-35, -88, 22, 66);
          ctx.fillRect(-35, 22, 22, 66);
          ctx.fillStyle = "#f59e0b";
          ctx.beginPath();
          ctx.roundRect(-45, -26, 70, 52, 8);
          ctx.fill();
          ctx.fillStyle = "#e2e8f0";
          ctx.fillRect(25, -14, 18, 28);
          ctx.restore();

          // Right Target Module
          ctx.save();
          ctx.translate(350 + gap * 0.5, 210);
          ctx.fillStyle = "#1d4ed8";
          ctx.fillRect(13, -88, 22, 66);
          ctx.fillRect(13, 22, 22, 66);
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath();
          ctx.roundRect(-25, -28, 72, 56, 8);
          ctx.fill();
          ctx.fillStyle = "#e2e8f0";
          ctx.fillRect(-43, -14, 18, 28);
          ctx.restore();

          // Alignment laser / Lock glow
          if (!locked) {
            ctx.strokeStyle = "#34d399";
            ctx.setLineDash([6, 6]);
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(294 - gap * 0.5, 210);
            ctx.lineTo(306 + gap * 0.5, 210);
            ctx.stroke();
            ctx.setLineDash([]);
          } else {
            ctx.fillStyle = "#ffe066";
            ctx.font = "700 18px Fredoka, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("✨ DOCKED & LOCKED! ✨", 300, 120);
          }
        } else if (cur.id === "bricks") {
          // 3D Regolith Printer melting Moon dust layer by layer into an arch
          ctx.fillStyle = "#64748b";
          ctx.fillRect(0, 325, w, 115);

          const layers = Math.floor(((t * 2.2) % 8) + 1);
          for (let i = 0; i < layers; i++) {
            const ly = 320 - i * 16;
            const lw = 190 - i * 16;
            ctx.fillStyle = i % 2 === 0 ? "#cbd5e1" : "#94a3b8";
            ctx.strokeStyle = "#475569";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(300 - lw / 2, ly - 14, lw, 14, 4);
            ctx.fill();
            ctx.stroke();
          }

          // Robotic Printer Arm + Glowing Sintering Laser
          const headX = 300 + Math.sin(t * 5) * 65;
          const headY = 320 - layers * 16 - 24;
          ctx.strokeStyle = "#f59e0b";
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.moveTo(110, 325);
          ctx.lineTo(135, 130);
          ctx.lineTo(headX, headY);
          ctx.stroke();

          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(headX, headY + 6);
          ctx.lineTo(headX, headY + 26);
          ctx.stroke();
          ctx.fillStyle = "#ffe066";
          ctx.beginPath();
          ctx.arc(headX, headY + 26, 6 + Math.sin(t * 16) * 2, 0, Math.PI * 2);
          ctx.fill();
        } else if (cur.id === "farm") {
          // Glowing Hydroponics Pod
          ctx.fillStyle = "#141d3d";
          ctx.beginPath();
          ctx.roundRect(95, 76, 410, 290, 22);
          ctx.fill();
          ctx.strokeStyle = "#c084fc";
          ctx.lineWidth = 3;
          ctx.stroke();

          // 3 Illuminated Hydroponic Shelves
          [145, 225, 305].forEach((sy, row) => {
            // Magenta Grow LED Glow
            const led = ctx.createLinearGradient(0, sy - 46, 0, sy);
            led.addColorStop(0, "rgba(232, 121, 249, 0.5)");
            led.addColorStop(1, "rgba(232, 121, 249, 0)");
            ctx.fillStyle = led;
            ctx.fillRect(125, sy - 46, 350, 46);

            ctx.fillStyle = "#f0abfc";
            ctx.fillRect(130, sy - 48, 340, 5);

            // Water Channel Tray
            ctx.fillStyle = "#0ea5e9";
            ctx.fillRect(130, sy, 340, 14);

            // Sprouting Veggies
            const plants = row === 0 ? "🥬" : row === 1 ? "🍅" : "🌿";
            ctx.font = "28px sans-serif";
            ctx.textAlign = "center";
            for (let px = 165; px <= 435; px += 54) {
              ctx.fillText(plants, px, sy - 4 + Math.sin(t * 2 + px) * 2);
            }
          });
        } else if (cur.id === "water") {
          // Shadowed Crater Ice Drill -> Purifier -> 95% Recycling Loop
          ctx.fillStyle = "#1e293b";
          ctx.beginPath();
          ctx.moveTo(0, 270);
          ctx.lineTo(150, 345);
          ctx.lineTo(310, 345);
          ctx.lineTo(420, 285);
          ctx.lineTo(600, 290);
          ctx.lineTo(600, h);
          ctx.lineTo(0, h);
          ctx.closePath();
          ctx.fill();

          // Glowing Blue Ice Pocket inside Crater
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath();
          ctx.ellipse(230, 340, 75, 22, 0, 0, Math.PI * 2);
          ctx.fill();

          // Drill Rig
          ctx.fillStyle = "#f59e0b";
          ctx.fillRect(202, 235, 56, 38);
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(230, 273);
          ctx.lineTo(230, 338);
          ctx.stroke();

          // Animated Water Drops Flowing Into Recycler Tank
          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(258, 254);
          ctx.lineTo(410, 254);
          ctx.stroke();

          const dropX = 265 + ((t * 95) % 135);
          ctx.fillStyle = "#bae6fd";
          ctx.beginPath();
          ctx.arc(dropX, 254, 6, 0, Math.PI * 2);
          ctx.fill();

          // 95% Recycler Unit
          ctx.fillStyle = "#0369a1";
          ctx.strokeStyle = "#7dd3fc";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.roundRect(410, 180, 120, 125, 16);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#ffffff";
          ctx.font = "700 22px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("♻️ 95%", 470, 234);
          ctx.font = "700 13px Nunito, sans-serif";
          ctx.fillText("Clean Water", 470, 258);
          ctx.fillText("& Oxygen!", 470, 276);
        } else {
          // Freezing 14-Day Lunar Night vs Warm Nuclear Core
          ctx.fillStyle = "#1e293b";
          ctx.fillRect(0, 315, w, 125);

          // Dim Frosted Solar Panels on Left
          ctx.fillStyle = "#334155";
          ctx.fillRect(75, 245, 95, 36);
          ctx.fillStyle = "#94a3b8";
          ctx.font = "700 12px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("🌑 Solar Asleep", 122, 232);
          ctx.fillText("(14-Day Night)", 122, 300);

          // Glowing Compact Nuclear Power Core in Center
          const pulse = 56 + Math.sin(t * 4) * 8;
          const glow = ctx.createRadialGradient(295, 268, 10, 295, 268, pulse);
          glow.addColorStop(0, "rgba(52, 211, 153, 0.85)");
          glow.addColorStop(1, "rgba(52, 211, 153, 0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(295, 268, pulse, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#065f46";
          ctx.strokeStyle = "#34d399";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.roundRect(262, 224, 66, 92, 12);
          ctx.fill();
          ctx.stroke();
          ctx.font = "34px sans-serif";
          ctx.fillText("⚛️", 295, 282);

          // Power Cable Feeding Warm Cozy Habitat on Right
          ctx.strokeStyle = "#34d399";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(328, 292);
          ctx.lineTo(425, 292);
          ctx.stroke();

          ctx.fillStyle = "rgba(255, 224, 102, 0.25)";
          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(482, 315, 64, Math.PI, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#ffe066";
          ctx.font = "700 13px Fredoka, sans-serif";
          ctx.fillText("🏠 Warm & Lit!", 482, 294);
        }

        // Bottom Description Strip
        ctx.fillStyle = "rgba(7, 13, 36, 0.9)";
        ctx.fillRect(16, h - 48, w - 32, 34);
        ctx.strokeStyle = "rgba(52, 211, 153, 0.55)";
        ctx.strokeRect(16, h - 48, w - 32, 34);
        ctx.fillStyle = "#ffffff";
        ctx.font = "700 12.5px Nunito, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(cur.caption, w / 2, h - 26);
      },
      onPointerDown(x, y, helpers) {
        idx = (idx + 1) % techs.length;
        helpers.sfx("sparkle");
        if (this._renderBtns) this._renderBtns();
      }
    };
  })();

  /* =========================================================
     SCENE 2: WORLD SPACE BUILDERS (6 Global Country Plans)
     ========================================================= */
  scenes[2] = (function () {
    const stars = makeStars(85);
    const nations = [
      {
        id: "india",
        btn: "🇮🇳 India (BAS)",
        title: "🇮🇳 India — Bharatiya Antariksh Station",
        badge: "🇮🇳 ISRO: 5-Module Orbital Station (1st Module ~2028) & 2047 Moon Vision!",
        detail: "Validated space docking (SpaDeX) & robotic arm to assemble India's own orbital home!",
        color: "#f97316",
        emblem: "🇮🇳"
      },
      {
        id: "usa",
        btn: "🇺🇸 USA (Artemis)",
        title: "🇺🇸 USA & Partners — Artemis Moon Base",
        badge: "🇺🇸 NASA Artemis: Building a Permanent South Pole Moon Outpost!",
        detail: "Backed by 78 Artemis Accords nations—focused on crewed South Pole landings & base life!",
        color: "#3b82f6",
        emblem: "🇺🇸"
      },
      {
        id: "ilrs",
        btn: "🇨🇳🇷🇺 China-Russia",
        title: "🇨🇳🇷🇺 China, Russia & 11 Partners — ILRS",
        badge: "🇨🇳🇷🇺 ILRS: Moon Soil 3D Bricks + Lunar Nuclear Power Core!",
        detail: "Chang'e-8 will test making structures from lunar dust toward a 2035 South Pole station!",
        color: "#ef4444",
        emblem: "🏗️"
      },
      {
        id: "esa",
        btn: "🇪🇺 Europe (Argonaut)",
        title: "🇪🇺 Europe (ESA) — Argonaut Cargo Landers",
        badge: "🇪🇺 ESA Argonaut: Delivering 1.5 Tonnes of Cargo & Rovers to the Moon!",
        detail: "Heavy European cargo landers will ship food, power gear & resource drills starting ~2030!",
        color: "#0ea5e9",
        emblem: "📦"
      },
      {
        id: "japan",
        btn: "🇯🇵 Japan (Cruiser)",
        title: "🇯🇵 Japan (JAXA + Toyota) — Lunar Cruiser",
        badge: "🇯🇵 Japan's Lunar Cruiser: A Pressurized Moon Camper Van!",
        detail: "6-metre hydrogen fuel-cell rover where 2 astronauts live & explore for 30 days suit-free!",
        color: "#ec4899",
        emblem: "🚐"
      },
      {
        id: "uae",
        btn: "🇦🇪 UAE (Mars 2117)",
        title: "🇦🇪 UAE (MBRSC) — Mars 2117 Vision",
        badge: "🇦🇪 UAE Mars 2117: Pioneering Closed-Loop Food, Water & Mars Habitats!",
        detail: "Extending the Mars Hope Probe through 2028 while researching sustainable Mars cities!",
        color: "#10b981",
        emblem: "🏜️"
      }
    ];
    let idx = 0;

    return {
      init(helpers) {
        idx = 0;
        const renderBtns = () => {
          const cur = nations[idx];
          helpers.setBadge(cur.badge);
          helpers.setControls(
            nations.map((n, i) => ({
              label: n.btn,
              active: idx === i,
              onClick: () => {
                idx = i;
                helpers.sfx("pop");
                helpers.mascotSay(n.detail, n.id === "india" ? "proud" : "curious");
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
        const cur = nations[idx];
        drawStarryBg(ctx, w, h, t, stars, "#05091d", "#132245");

        // Top Nation Header Banner
        ctx.fillStyle = "rgba(10, 18, 48, 0.85)";
        ctx.beginPath();
        ctx.roundRect(70, 56, 460, 42, 14);
        ctx.fill();
        ctx.strokeStyle = cur.color;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.font = "700 16px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(cur.title, w / 2, 83);

        // Custom Visual Showcase for Each Country Program
        if (cur.id === "india") {
          // Earth Horizon + 5-Module Bharatiya Antariksh Station (BAS)
          ctx.fillStyle = "#1d4ed8";
          ctx.beginPath();
          ctx.arc(300, 565, 275, Math.PI, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#38bdf8";
          ctx.lineWidth = 5;
          ctx.stroke();

          ctx.save();
          ctx.translate(300, 215 + Math.sin(t * 2) * 5);
          // 5 Connected Modules (Core, Lab, Crew, Docking, Truss)
          ctx.fillStyle = "#f8fafc";
          ctx.strokeStyle = "#64748b";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(-110, -18, 220, 36, 12);
          ctx.roundRect(-24, -56, 48, 112, 10);
          ctx.fill();
          ctx.stroke();

          // Indian Tricolour Band on Core Module
          ctx.fillStyle = "#ff9933";
          ctx.fillRect(-18, -12, 36, 8);
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(-18, -4, 36, 8);
          ctx.fillStyle = "#138808";
          ctx.fillRect(-18, 4, 36, 8);

          // Twin Golden-Blue Solar Wings
          [-152, 114].forEach((sx) => {
            ctx.fillStyle = "#1e3a8a";
            ctx.strokeStyle = "#60a5fa";
            ctx.fillRect(sx, -68, 38, 136);
            ctx.strokeRect(sx, -68, 38, 136);
          });
          ctx.restore();
        } else if (cur.id === "usa") {
          // South Pole Artemis Base + Tall Lander
          ctx.fillStyle = "#94a3b8";
          ctx.fillRect(0, 315, w, 125);

          // Tall Artemis Lunar Lander
          ctx.fillStyle = "#f8fafc";
          ctx.beginPath();
          ctx.roundRect(145, 165, 52, 138, 18);
          ctx.fill();
          ctx.strokeStyle = "#cbd5e1";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(152, 300);
          ctx.lineTo(132, 326);
          ctx.moveTo(190, 300);
          ctx.lineTo(210, 326);
          ctx.stroke();

          // Pressurized Artemis Base Dome + Sunlit Solar Mast
          ctx.fillStyle = "rgba(59, 130, 246, 0.35)";
          ctx.strokeStyle = "#93c5fd";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(360, 315, 76, Math.PI, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#ffe066";
          ctx.fillRect(325, 275, 70, 20);
        } else if (cur.id === "ilrs") {
          // ILRS 3D-Printed Moon Soil Station + Nuclear Core
          ctx.fillStyle = "#8c96a8";
          ctx.fillRect(0, 315, w, 125);

          // Layered Brick Base
          for (let r = 0; r < 5; r++) {
            ctx.fillStyle = r % 2 === 0 ? "#cbd5e1" : "#94a3b8";
            ctx.fillRect(185 + r * 10, 298 - r * 15, 160 - r * 20, 14);
          }
          // Glowing Lunar Nuclear Generator on Right
          const g = ctx.createRadialGradient(445, 278, 6, 445, 278, 48);
          g.addColorStop(0, "rgba(239, 68, 68, 0.7)");
          g.addColorStop(1, "rgba(239, 68, 68, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(445, 278, 48, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#7f1d1d";
          ctx.strokeStyle = "#fca5a5";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.roundRect(420, 242, 50, 74, 10);
          ctx.fill();
          ctx.stroke();
          ctx.font = "28px sans-serif";
          ctx.fillText("⚛️", 445, 290);
        } else if (cur.id === "esa") {
          // ESA Argonaut Heavy Cargo Lander Descending
          ctx.fillStyle = "#94a3b8";
          ctx.fillRect(0, 325, w, 115);

          const hover = Math.sin(t * 2.5) * 14;
          ctx.save();
          ctx.translate(300, 232 + hover);
          // Thruster Plume
          ctx.fillStyle = "rgba(56, 189, 248, 0.75)";
          ctx.beginPath();
          ctx.moveTo(-22, 42);
          ctx.lineTo(22, 42);
          ctx.lineTo(0, 78 + Math.sin(t * 20) * 8);
          ctx.closePath();
          ctx.fill();
          // Cargo Box on Top
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath();
          ctx.roundRect(-48, -54, 96, 48, 8);
          ctx.fill();
          ctx.fillStyle = "#082f49";
          ctx.font = "700 13px Fredoka, sans-serif";
          ctx.fillText("1.5t CARGO", 0, -25);
          // Descent Stage
          ctx.fillStyle = "#f59e0b";
          ctx.fillRect(-40, -4, 80, 44);
          ctx.strokeStyle = "#e2e8f0";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(-38, 34);
          ctx.lineTo(-64, 68);
          ctx.moveTo(38, 34);
          ctx.lineTo(64, 68);
          ctx.stroke();
          ctx.restore();
        } else if (cur.id === "japan") {
          // Japan JAXA + Toyota Pressurized Lunar Cruiser Rolling!
          ctx.fillStyle = "#94a3b8";
          ctx.fillRect(0, 320, w, 120);

          const x = 185 + Math.sin(t * 1.1) * 95;
          ctx.save();
          ctx.translate(x, 268);
          // Cruiser Body
          ctx.fillStyle = "#f8fafc";
          ctx.strokeStyle = "#ec4899";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.roundRect(0, 0, 155, 62, 18);
          ctx.fill();
          ctx.stroke();
          // Big Front Panorama Cockpit Window
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath();
          ctx.roundRect(102, 10, 42, 26, 8);
          ctx.fill();
          // Astronaut inside waving
          ctx.font = "20px sans-serif";
          ctx.fillText("🧑‍🚀", 122, 30);
          ctx.fillStyle = "#1e293b";
          ctx.font = "700 13px Fredoka, sans-serif";
          ctx.fillText("LUNAR CRUISER", 54, 34);
          // 6 Rugged Mesh Wheels
          [22, 76, 130].forEach((wx) => {
            ctx.fillStyle = "#334155";
            ctx.beginPath();
            ctx.arc(wx, 66, 17, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#cbd5e1";
            ctx.beginPath();
            ctx.arc(wx, 66, 7, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.restore();
        } else {
          // UAE Mars 2117 Bio-Dome City on Rusty Red Mars
          ctx.fillStyle = "#b45309";
          ctx.fillRect(0, 308, w, 132);

          // Hope Probe in Orbit
          ctx.save();
          ctx.translate(470, 150 + Math.sin(t * 2) * 8);
          ctx.fillStyle = "#f59e0b";
          ctx.fillRect(-14, -14, 28, 28);
          ctx.fillStyle = "#38bdf8";
          ctx.fillRect(-52, -7, 36, 14);
          ctx.fillRect(16, -7, 36, 14);
          ctx.restore();

          // Cluster of Sleek Desert-to-Mars Green Domes
          [
            { x: 205, r: 50 },
            { x: 300, r: 72 },
            { x: 398, r: 50 }
          ].forEach((dm) => {
            ctx.fillStyle = "rgba(16, 185, 129, 0.35)";
            ctx.strokeStyle = "#6ee7b7";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(dm.x, 312, dm.r, Math.PI, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          });
          ctx.font = "28px sans-serif";
          ctx.fillText("🌴", 274, 304);
          ctx.fillText("🌱", 322, 304);
        }

        // Bottom Detail Caption
        ctx.fillStyle = "rgba(8, 12, 34, 0.9)";
        ctx.fillRect(16, h - 48, w - 32, 34);
        ctx.strokeStyle = cur.color;
        ctx.strokeRect(16, h - 48, w - 32, 34);
        ctx.fillStyle = "#ffffff";
        ctx.font = "700 12.5px Nunito, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(cur.detail, w / 2, h - 26);
      },
      onPointerDown(x, y, helpers) {
        idx = (idx + 1) % nations.length;
        helpers.sfx("pop");
        if (this._renderBtns) this._renderBtns();
      }
    };
  })();

  /* =========================================================
     SCENE 3: MINI-GAME — DESIGN, LAUNCH & FIX YOUR SPACE CITY!
     ========================================================= */
  scenes[3] = (function () {
    const stars = makeStars(85);
    const WIN_STORE_KEY = "cosmic_book4_city_wins_v1";

    const MODULES = [
      {
        id: "hab",
        icon: "🏠",
        short: "Habitat",
        name: "Habitat Dome",
        x: 315,
        y: 295,
        r: 42,
        failMsg: "No pressurized home! Astronauts need a safe air-filled Habitat Dome."
      },
      {
        id: "solar",
        icon: "☀️",
        short: "Solar",
        name: "Solar Farm",
        x: 105,
        y: 225,
        r: 34,
        failMsg: "No daytime electricity! Add a Solar Farm to power lights and heaters."
      },
      {
        id: "power",
        icon: "⚛️",
        short: "Night Core",
        name: "Night Power Core",
        x: 85,
        y: 315,
        r: 34,
        failMsgMoon: "Blackout during the freezing 14-day Lunar Night! Integrate Night Power Core.",
        failMsgMars: "Solar dimmed in a Mars Dust Storm! Integrate Night Power Core."
      },
      {
        id: "water",
        icon: "🧊",
        short: "Ice-Water",
        name: "Ice-Water Plant",
        x: 195,
        y: 325,
        r: 34,
        failMsg: "Water tanks ran dry! Integrate an Ice-Water Plant & 95% Recycler."
      },
      {
        id: "farm",
        icon: "🌱",
        short: "Bio-Farm",
        name: "Hydroponic Bio-Farm",
        x: 445,
        y: 320,
        r: 34,
        failMsg: "Fresh food & oxygen running low! Integrate a Hydroponic Bio-Farm."
      },
      {
        id: "shield",
        icon: "🛡️",
        short: "3D Shield",
        name: "3D Regolith Shield",
        x: 230,
        y: 210,
        r: 34,
        failMsg: "Space radiation & tiny meteoroids hit the domes! Integrate a 3D Regolith Shield."
      },
      {
        id: "comms",
        icon: "📡",
        short: "Comms+Rover",
        name: "Comms & Rover Pad",
        x: 495,
        y: 225,
        r: 34,
        failMsg: "Lost contact with Earth & no rescue rover! Integrate Comms & Rover Pad."
      }
    ];

    let world = "moon"; // moon | mars
    let built = { hab: true, solar: true }; // Start with 2 starter modules so kids can test immediately & discover shortfalls!
    let phase = "build"; // build | testing | shortfall | success
    let testTimer = 0;
    let shortfalls = []; // Array of { id, icon, name, msg }
    let fireworks = [];

    function countBuilt() {
      return MODULES.filter((m) => built[m.id]).length;
    }

    function evaluateCity() {
      const issues = [];
      for (const m of MODULES) {
        if (!built[m.id]) {
          const msg =
            m.id === "power"
              ? world === "moon"
                ? m.failMsgMoon
                : m.failMsgMars
              : m.failMsg;
          issues.push({ id: m.id, icon: m.icon, short: m.short, name: m.name, msg });
        }
      }
      return issues;
    }

    function spawnCityFirework(x, y) {
      const cols = ["#ffe066", "#34d399", "#38bdf8", "#f472b6", "#c084fc"];
      for (let i = 0; i < 20; i++) {
        const a = (Math.PI * 2 * i) / 20;
        fireworks.push({
          x,
          y,
          vx: Math.cos(a) * (55 + Math.random() * 85),
          vy: Math.sin(a) * (55 + Math.random() * 85) - 20,
          color: cols[i % cols.length],
          life: 1
        });
      }
    }

    function awardWinOnce(worldName) {
      try {
        const raw = localStorage.getItem(WIN_STORE_KEY);
        const wins = raw ? JSON.parse(raw) : {};
        if (!wins[worldName]) {
          wins[worldName] = true;
          localStorage.setItem(WIN_STORE_KEY, JSON.stringify(wins));
          if (window.CosmicApp && typeof window.CosmicApp.addLabStars === "function") {
            window.CosmicApp.addLabStars(
              4,
              `Built a 100% Self-Sustaining ${worldName === "moon" ? "Moon" : "Mars"} City!`
            );
          }
        }
      } catch (_) {}
    }

    return {
      init(helpers) {
        world = "moon";
        built = { hab: true, solar: true };
        phase = "build";
        testTimer = 0;
        shortfalls = [];
        fireworks = [];
        this._helpers = helpers;

        const renderBtns = () => {
          const missingIds = new Set(shortfalls.map((s) => s.id));
          const builtCount = countBuilt();

          if (phase === "build") {
            helpers.setBadge(
              `🏗️ ${world === "moon" ? "Moon South Pole" : "Mars Crater"} (${builtCount}/7 Built) — Tap modules or Launch!`
            );
          } else if (phase === "shortfall") {
            helpers.setBadge(`🛠️ ${shortfalls.length} Shortfall${shortfalls.length > 1 ? "s" : ""} Found! Integrate missing systems & Re-Test!`);
          } else if (phase === "success") {
            helpers.setBadge(`🏆 100% Self-Sustaining ${world === "moon" ? "Moon" : "Mars"} Space City!`);
          }

          const btns = [
            {
              label: world === "moon" ? "🔴 Switch to Mars" : "🌙 Switch to Moon",
              onClick: () => {
                world = world === "moon" ? "mars" : "moon";
                phase = "build";
                shortfalls = [];
                helpers.sfx("swoosh");
                renderBtns();
              }
            }
          ];

          MODULES.forEach((m) => {
            const isBuilt = !!built[m.id];
            const isFlagged = missingIds.has(m.id);
            btns.push({
              label: isBuilt
                ? `✅ ${m.icon} ${m.short}`
                : isFlagged
                ? `⚠️ + ${m.icon} ${m.short}`
                : `+ ${m.icon} ${m.short}`,
              active: isBuilt,
              onClick: () => {
                if (phase === "testing") return;
                built[m.id] = !built[m.id];
                if (phase === "shortfall" || phase === "success") {
                  phase = "build";
                  shortfalls = shortfalls.filter((s) => s.id !== m.id);
                }
                helpers.sfx(built[m.id] ? "sparkle" : "click");
                if (built[m.id]) {
                  helpers.mascotSay(`Integrated ${m.name}! Tap Launch & Test City when ready!`, "happy");
                }
                renderBtns();
              }
            });
          });

          btns.push({
            label:
              phase === "testing"
                ? "⏳ Testing City..."
                : shortfalls.length > 0
                ? "🚀 Re-Test City!"
                : "🚀 Launch & Test City!",
            active: true,
            onClick: () => {
              if (phase === "testing") return;
              phase = "testing";
              testTimer = 0;
              shortfalls = [];
              helpers.sfx("rocket");
              helpers.setBadge("🔍 Stage 1/3: Testing Daily Life Support & Power...");
              renderBtns();
            }
          });

          btns.push({
            label: "🧹 Clear",
            onClick: () => {
              built = {};
              phase = "build";
              shortfalls = [];
              helpers.sfx("click");
              renderBtns();
            }
          });

          helpers.setControls(btns);
        };

        renderBtns();
        this._renderBtns = renderBtns;
      },
      update(dt) {
        if (phase === "testing") {
          const prev = testTimer;
          testTimer += dt;

          if (prev < 1.5 && testTimer >= 1.5 && this._helpers) {
            this._helpers.sfx("swoosh");
            this._helpers.setBadge(
              world === "moon"
                ? "🌑 Stage 2/3: Surviving the 14-Day Freezing Lunar Night!"
                : "🌪️ Stage 2/3: Surviving a Giant Mars Dust Storm!"
            );
          }
          if (prev < 3.0 && testTimer >= 3.0 && this._helpers) {
            this._helpers.sfx("pop");
            this._helpers.setBadge("☄️ Stage 3/3: Radiation, Meteoroids & Earth Signal Check!");
          }
          if (testTimer >= 4.4) {
            shortfalls = evaluateCity();
            if (shortfalls.length > 0) {
              phase = "shortfall";
              if (this._helpers) {
                this._helpers.sfx("boing");
                const first = shortfalls[0];
                this._helpers.mascotSay(
                  `Shortfall spotted! ${first.msg} Tap the pulsing orange pad or button below to fix it!`,
                  "curious"
                );
                this._helpers.speak(
                  `Test found ${shortfalls.length} shortfall${shortfalls.length > 1 ? "s" : ""}. First: ${first.msg}`
                );
              }
            } else {
              phase = "success";
              spawnCityFirework(160, 120);
              spawnCityFirework(440, 110);
              spawnCityFirework(300, 90);
              awardWinOnce(world);
              if (this._helpers) {
                this._helpers.sfx("fanfare");
                this._helpers.mascotCheer(
                  `WOOHOO!! Zero shortfalls! Your ${world === "moon" ? "Moon" : "Mars"} Space City is 100% self-sustaining!`
                );
                this._helpers.speak(
                  `Mission accomplished, Architect! Zero shortfalls! Your ${world === "moon" ? "Moon" : "Mars"} Space City survived every test!`
                );
              }
            }
            if (this._renderBtns) this._renderBtns();
          }
        }

        if (phase === "success" && Math.random() < dt * 1.4) {
          spawnCityFirework(90 + Math.random() * 420, 65 + Math.random() * 110);
        }

        fireworks.forEach((p) => {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 80 * dt;
          p.life -= dt * 0.9;
        });
        fireworks = fireworks.filter((p) => p.life > 0);
      },
      draw(ctx, w, h, t) {
        const isNightTest = phase === "testing" && testTimer >= 1.5 && testTimer < 3.0;
        const isRadTest = phase === "testing" && testTimer >= 3.0;
        const isMoon = world === "moon";

        // Sky
        if (isMoon) {
          drawStarryBg(ctx, w, h, t, stars, isNightTest ? "#01030b" : "#04091b", isNightTest ? "#060c1f" : "#112242");
        } else {
          drawStarryBg(ctx, w, h, t, stars, isNightTest ? "#2b1206" : "#1a0a12", isNightTest ? "#7c2d12" : "#5c2416");
        }

        // Distant Sun (dims during lunar night or Mars dust storm!)
        if (!isNightTest) {
          const sunG = ctx.createRadialGradient(520, 88, 6, 520, 88, 46);
          sunG.addColorStop(0, "#fffbe0");
          sunG.addColorStop(0.55, "#ffb800");
          sunG.addColorStop(1, "rgba(255, 160, 0, 0)");
          ctx.fillStyle = sunG;
          ctx.beginPath();
          ctx.arc(520, 88, 46, 0, Math.PI * 2);
          ctx.fill();
        }

        // Planetary Surface Terrain
        const terr = ctx.createLinearGradient(0, 180, 0, h);
        if (isMoon) {
          terr.addColorStop(0, isNightTest ? "#334155" : "#94a3b8");
          terr.addColorStop(1, isNightTest ? "#1e293b" : "#475569");
        } else {
          terr.addColorStop(0, "#c2410c");
          terr.addColorStop(1, "#7c2d12");
        }
        ctx.fillStyle = terr;
        ctx.beginPath();
        ctx.moveTo(0, 200);
        ctx.quadraticCurveTo(180, 175, 340, 194);
        ctx.quadraticCurveTo(490, 176, 600, 198);
        ctx.lineTo(600, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();

        // Connecting Power & Pipe Lines between built modules and Center Habitat
        const habMod = MODULES[0];
        if (built.hab) {
          MODULES.slice(1).forEach((m) => {
            if (built[m.id]) {
              ctx.strokeStyle = isNightTest && !built.power ? "rgba(239, 68, 68, 0.5)" : "rgba(52, 211, 153, 0.55)";
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.moveTo(habMod.x, habMod.y);
              ctx.lineTo(m.x, m.y);
              ctx.stroke();
            }
          });
        }

        const missingIds = new Set(shortfalls.map((s) => s.id));

        // Draw All 7 Blueprint Pads & Built City Structures
        for (const m of MODULES) {
          const isBuilt = !!built[m.id];
          const isMissing = missingIds.has(m.id);

          // Ground Pad Circle
          ctx.fillStyle = isBuilt
            ? "rgba(16, 185, 129, 0.25)"
            : isMissing
            ? `rgba(239, 68, 68, ${0.28 + 0.22 * Math.sin(t * 7)})`
            : "rgba(15, 23, 42, 0.45)";
          ctx.strokeStyle = isBuilt
            ? "#34d399"
            : isMissing
            ? "#fb923c"
            : "rgba(203, 213, 225, 0.55)";
          ctx.lineWidth = isMissing ? 3 : 2;
          ctx.setLineDash(isBuilt ? [] : [5, 4]);
          ctx.beginPath();
          ctx.ellipse(m.x, m.y + 10, m.r, m.r * 0.46, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.setLineDash([]);

          if (isBuilt) {
            if (m.id === "hab") {
              // Main Habitat Dome
              const domeLit = !(isNightTest && !built.power);
              ctx.fillStyle = domeLit ? "rgba(56, 189, 248, 0.45)" : "rgba(30, 41, 59, 0.7)";
              ctx.strokeStyle = "#e2e8f0";
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.arc(m.x, m.y + 8, 38, Math.PI, 0);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
              ctx.fillStyle = domeLit ? "#ffe066" : "#475569";
              ctx.fillRect(m.x - 18, m.y - 10, 12, 12);
              ctx.fillRect(m.x + 6, m.y - 10, 12, 12);

              // If 3D Regolith Shield is built, draw glowing armor arch over Habitat!
              if (built.shield) {
                ctx.strokeStyle = "rgba(250, 204, 21, 0.85)";
                ctx.lineWidth = 6;
                ctx.beginPath();
                ctx.arc(m.x, m.y + 8, 46, Math.PI, 0);
                ctx.stroke();
              }
            } else if (m.id === "solar") {
              ctx.fillStyle = isNightTest ? "#334155" : "#1d4ed8";
              ctx.strokeStyle = "#93c5fd";
              ctx.lineWidth = 1.8;
              ctx.fillRect(m.x - 28, m.y - 16, 56, 20);
              ctx.strokeRect(m.x - 28, m.y - 16, 56, 20);
              ctx.fillStyle = "#cbd5e1";
              ctx.fillRect(m.x - 3, m.y + 4, 6, 10);
            } else if (m.id === "power") {
              const g = ctx.createRadialGradient(m.x, m.y - 6, 4, m.x, m.y - 6, 30);
              g.addColorStop(0, "rgba(52, 211, 153, 0.85)");
              g.addColorStop(1, "rgba(52, 211, 153, 0)");
              ctx.fillStyle = g;
              ctx.beginPath();
              ctx.arc(m.x, m.y - 6, 30, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = "#065f46";
              ctx.strokeStyle = "#34d399";
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.roundRect(m.x - 16, m.y - 24, 32, 34, 6);
              ctx.fill();
              ctx.stroke();
              ctx.font = "20px sans-serif";
              ctx.textAlign = "center";
              ctx.fillText("⚛️", m.x, m.y);
            } else if (m.id === "water") {
              ctx.fillStyle = "#0284c7";
              ctx.strokeStyle = "#7dd3fc";
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.roundRect(m.x - 18, m.y - 22, 36, 32, 8);
              ctx.fill();
              ctx.stroke();
              ctx.font = "20px sans-serif";
              ctx.textAlign = "center";
              ctx.fillText("🧊", m.x, m.y + 1);
            } else if (m.id === "farm") {
              ctx.fillStyle = "rgba(16, 185, 129, 0.4)";
              ctx.strokeStyle = "#e879f9";
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.arc(m.x, m.y + 8, 28, Math.PI, 0);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
              ctx.font = "20px sans-serif";
              ctx.textAlign = "center";
              ctx.fillText("🌱", m.x, m.y + 2);
            } else if (m.id === "shield") {
              ctx.fillStyle = "#f59e0b";
              ctx.beginPath();
              ctx.roundRect(m.x - 18, m.y - 18, 36, 26, 6);
              ctx.fill();
              ctx.font = "20px sans-serif";
              ctx.textAlign = "center";
              ctx.fillText("🛡️", m.x, m.y + 2);
            } else if (m.id === "comms") {
              ctx.strokeStyle = "#e2e8f0";
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.moveTo(m.x, m.y + 8);
              ctx.lineTo(m.x, m.y - 20);
              ctx.stroke();
              ctx.font = "22px sans-serif";
              ctx.textAlign = "center";
              ctx.fillText("📡", m.x, m.y - 14);
            }
          } else {
            ctx.font = "20px sans-serif";
            ctx.textAlign = "center";
            ctx.fillStyle = isMissing ? "#ffe066" : "rgba(255,255,255,0.65)";
            ctx.fillText(isMissing ? "⚠️" : "+", m.x, m.y + 14);
          }

          // Pad Label
          ctx.fillStyle = isMissing ? "#fde047" : "#ffffff";
          ctx.font = "700 10.5px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(`${m.icon} ${m.short}`, m.x, m.y + 34);
        }

        // Animated Pressurized Rover on Success or when Comms+Rover is Built!
        if (built.comms && (phase === "success" || phase === "build")) {
          const rx = 120 + ((t * 42) % 360);
          ctx.font = "22px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("🚐", rx, 376);
        }

        // Stage 1 Scan Sweep Beam
        if (phase === "testing" && testTimer < 1.5) {
          const sx = (testTimer / 1.5) * w;
          const beam = ctx.createLinearGradient(sx - 40, 0, sx + 10, 0);
          beam.addColorStop(0, "rgba(52, 211, 153, 0)");
          beam.addColorStop(1, "rgba(52, 211, 153, 0.5)");
          ctx.fillStyle = beam;
          ctx.fillRect(sx - 40, 0, 50, h);
        }

        // Stage 2 Hazard Visuals (Lunar Frost or Mars Dust Storm)
        if (isNightTest) {
          if (isMoon) {
            ctx.fillStyle = "rgba(186, 230, 253, 0.7)";
            for (let i = 0; i < 24; i++) {
              const fx = (i * 73 + t * 20) % w;
              const fy = (i * 41 + t * 85) % h;
              ctx.beginPath();
              ctx.arc(fx, fy, 2.2, 0, Math.PI * 2);
              ctx.fill();
            }
          } else {
            ctx.fillStyle = "rgba(234, 88, 12, 0.34)";
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = "rgba(253, 186, 116, 0.55)";
            ctx.lineWidth = 3;
            for (let i = 0; i < 12; i++) {
              const sy = 60 + i * 30;
              const sx = ((t * 320 + i * 90) % (w + 120)) - 120;
              ctx.beginPath();
              ctx.moveTo(sx, sy);
              ctx.lineTo(sx + 80, sy + 8);
              ctx.stroke();
            }
          }
        }

        // Stage 3 Radiation & Meteoroid Shower Test
        if (isRadTest) {
          for (let i = 0; i < 6; i++) {
            const prog = (testTimer * 1.4 + i * 0.25) % 1;
            const mx = 520 - prog * 230 + i * 18;
            const my = 40 + prog * 210;
            ctx.strokeStyle = "#fde047";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.lineTo(mx + 22, my - 18);
            ctx.stroke();
          }
        }

        // Celebratory Fireworks on 100% Success
        for (const p of fireworks) {
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        // SHORTFALL REPORT OVERLAY (Interactive Fix Checklist!)
        if (phase === "shortfall" && shortfalls.length > 0) {
          ctx.fillStyle = "rgba(7, 12, 34, 0.93)";
          ctx.beginPath();
          ctx.roundRect(44, 62, 512, 312, 18);
          ctx.fill();
          ctx.strokeStyle = "#fb923c";
          ctx.lineWidth = 3;
          ctx.stroke();

          ctx.fillStyle = "#fde047";
          ctx.font = "700 18px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(
            `🛠️ City Test Report: ${shortfalls.length} Shortfall${shortfalls.length > 1 ? "s" : ""} Found!`,
            w / 2,
            96
          );

          ctx.fillStyle = "#cbd5ff";
          ctx.font = "600 12.5px Nunito, sans-serif";
          ctx.fillText("Integrate the missing systems below (⚠️ buttons) and press Re-Test!", w / 2, 118);

          const shown = shortfalls.slice(0, 4);
          shown.forEach((sf, i) => {
            const ry = 136 + i * 48;
            ctx.fillStyle = "rgba(251, 146, 60, 0.14)";
            ctx.beginPath();
            ctx.roundRect(62, ry, 476, 40, 10);
            ctx.fill();
            ctx.strokeStyle = "rgba(251, 146, 60, 0.45)";
            ctx.lineWidth = 1.2;
            ctx.stroke();

            ctx.textAlign = "left";
            ctx.fillStyle = "#ffffff";
            ctx.font = "700 12px Nunito, sans-serif";
            ctx.fillText(`${sf.icon} ${sf.msg}`, 74, ry + 24);
          });

          if (shortfalls.length > 4) {
            ctx.textAlign = "center";
            ctx.fillStyle = "#fca5a5";
            ctx.font = "700 12px Fredoka, sans-serif";
            ctx.fillText(`+ ${shortfalls.length - 4} more missing systems highlighted in orange!`, w / 2, 338);
          }

          ctx.fillStyle = "#34d399";
          ctx.font = "700 13px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("👆 Tap this box (or any ⚠️ button below) to start fixing!", w / 2, 360);
        }

        // Bottom Status Strip
        ctx.fillStyle = phase === "success" ? "rgba(5, 150, 105, 0.94)" : "rgba(8, 13, 36, 0.9)";
        ctx.fillRect(14, h - 44, w - 28, 32);
        ctx.strokeStyle = phase === "success" ? "#fde047" : "rgba(52, 211, 153, 0.5)";
        ctx.strokeRect(14, h - 44, w - 28, 32);
        ctx.fillStyle = "#ffffff";
        ctx.font = "700 12.5px Fredoka, sans-serif";
        ctx.textAlign = "center";
        const footText =
          phase === "success"
            ? `🎉 100% SELF-SUSTAINING ${isMoon ? "MOON" : "MARS"} CITY! Try switching worlds too!`
            : phase === "testing"
            ? "🔬 Running live space survival simulations..."
            : `Tap any empty pad on ${isMoon ? "the Moon" : "Mars"} (or buttons below) to build, then Launch!`;
        ctx.fillText(footText, w / 2, h - 23);
      },
      onPointerDown(x, y, helpers) {
        if (phase === "testing") return;

        // If viewing the Shortfall Report card, tapping it closes the report so pads can be tapped directly
        if (phase === "shortfall") {
          phase = "build";
          helpers.sfx("click");
          if (this._renderBtns) this._renderBtns();
          return;
        }

        // Direct tap on any of the 7 planetary surface pads!
        for (const m of MODULES) {
          if (Math.hypot(x - m.x, y - m.y) < m.r + 10) {
            built[m.id] = !built[m.id];
            if (phase === "success") phase = "build";
            shortfalls = shortfalls.filter((s) => s.id !== m.id);
            helpers.sfx(built[m.id] ? "sparkle" : "click");
            if (built[m.id]) {
              helpers.mascotSay(`Built ${m.name} on your ${world === "moon" ? "Moon" : "Mars"} base!`, "happy");
            }
            if (this._renderBtns) this._renderBtns();
            return;
          }
        }
      }
    };
  })();

  return scenes;
})();