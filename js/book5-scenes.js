/* =========================================================
   Cosmic Explorer — Book 5 Interactive Canvas Scenes (Ch 0–2)
   Cosmic Origins Accretion Lab + Real NASA/ESA/JWST Photo Gallery
   ========================================================= */
window.COSMIC_BOOK_SCENES = window.COSMIC_BOOK_SCENES || {};

window.COSMIC_BOOK_SCENES.book5 = (function () {
  const G = window.CosmicGfx;
  const scenes = {};

  /* =========================================================
     SCENE 0: BOOK 5 COVER (Swirling Cosmic Origins Portal)
     ========================================================= */
  scenes[0] = (function () {
    const stars = G.makeSpectralStars(130, 600, 440, 500);
    let dust = [];

    function seedDust() {
      dust = Array.from({ length: 55 }, (_, i) => ({
        ang: (Math.PI * 2 * i) / 55 + Math.random() * 0.4,
        dist: 38 + Math.random() * 140,
        spd: 0.45 + Math.random() * 0.75,
        col: ["#fde047", "#38bdf8", "#f472b6", "#fb923c"][i % 4],
        r: 1.8 + Math.random() * 2.2
      }));
    }

    return {
      init(helpers) {
        seedDust();
        helpers.setBadge("✨ Tap space to swirl stardust faster and ignite a newborn star!");
        helpers.setControls([
          {
            label: "🌀 Swirl Stardust",
            onClick: () => {
              dust.forEach((d) => {
                d.spd = Math.min(2.4, d.spd + 0.45);
                d.dist = Math.max(24, d.dist * 0.88);
              });
              helpers.sfx("sparkle");
            }
          },
          {
            label: "💿 Start Book 5 →",
            active: true,
            onClick: () => helpers.goNextChapter()
          }
        ]);
      },
      update(dt) {
        for (const d of dust) {
          d.ang += d.spd * dt;
          d.spd = Math.max(0.45, d.spd - dt * 0.15);
        }
      },
      draw(ctx, w, h, t) {
        G.drawDeepSpace(ctx, w, h, t, stars, {
          top: "#03040e",
          mid: "#120a1f",
          bottom: "#1f1024",
          nebulaTintA: "rgba(245, 158, 11, 0.14)",
          nebulaTintB: "rgba(168, 85, 247, 0.16)"
        });
        const cx = w / 2;
        const cy = 212;

        // Protoplanetary glow disk
        const disk = ctx.createRadialGradient(cx, cy, 12, cx, cy, 165);
        disk.addColorStop(0, "rgba(255, 242, 180, 0.85)");
        disk.addColorStop(0.35, "rgba(245, 158, 11, 0.35)");
        disk.addColorStop(0.7, "rgba(139, 92, 246, 0.18)");
        disk.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = disk;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 175, 86, -0.18, 0, Math.PI * 2);
        ctx.fill();

        for (const d of dust) {
          const px = cx + Math.cos(d.ang) * d.dist;
          const py = cy + Math.sin(d.ang) * d.dist * 0.48;
          ctx.fillStyle = d.col;
          ctx.beginPath();
          ctx.arc(px, py, d.r, 0, Math.PI * 2);
          ctx.fill();
        }

        G.drawSunSDO(ctx, cx, cy, 28, t, { coronaScale: 2.2, streamers: false });
        G.drawTelemetryHUD(ctx, w, h, {
          tag: "COSMIC ORIGINS • 4.6B YRS AGO",
          accent: "rgba(251, 191, 36, 0.65)"
        });
      },
      onPointerDown(x, y, helpers) {
        dust.forEach((d) => {
          d.spd = Math.min(2.4, d.spd + 0.5);
        });
        helpers.sfx("sparkle");
      }
    };
  })();

  /* =========================================================
     SCENE 1: BIRTH OF STARS, PLANETS & MOONS (4-Stage Lab)
     ========================================================= */
  scenes[1] = (function () {
    const stars = G.makeSpectralStars(115, 600, 440, 501);
    const stages = [
      {
        btn: "1. ☁️ Nebula Cloud",
        badge: "Stage 1/4: Giant Molecular Nebula Collapsing Under Gravity!",
        caption: "Gravity pulls cold hydrogen gas and cosmic dust inward toward a dense core!"
      },
      {
        btn: "2. 💿 Spinning Disk",
        badge: "Stage 2/4: Hot Protostar + Spinning Protoplanetary Disk!",
        caption: "The cloud flattens like spinning pizza dough as the baby star ignites!"
      },
      {
        btn: "3. 🪐 Planet Accretion",
        badge: "Stage 3/4: Dust Clumps Into Rocky Inner & Giant Outer Planets!",
        caption: "Pebbles stick together into rocky planets inside and gas giants farther out!"
      },
      {
        btn: "4. 🌙 Birth of Moons",
        badge: "Stage 4/4: Theia Grazing Impact Forms Earth's Moon!",
        caption: "Debris from a giant ancient impact formed a glowing ring that clumped into our Moon!"
      }
    ];
    let stage = 0;

    return {
      init(helpers) {
        stage = 0;
        const renderBtns = () => {
          helpers.setBadge(stages[stage].badge);
          helpers.setControls(
            stages.map((st, idx) => ({
              label: st.btn,
              active: stage === idx,
              onClick: () => {
                stage = idx;
                helpers.sfx("sparkle");
                helpers.mascotSay(st.caption, "curious");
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
          top: "#02040d",
          mid: "#0a081d",
          bottom: "#140c29"
        });
        const cx = 300;
        const cy = 205;

        if (stage === 0) {
          for (let i = 0; i < 9; i++) {
            const ang = t * 0.35 + i * 0.7;
            const pull = 58 + Math.sin(t * 1.4 + i) * 14;
            const ox = Math.cos(ang) * pull;
            const oy = Math.sin(ang) * pull * 0.65;
            const ng = ctx.createRadialGradient(cx + ox, cy + oy, 6, cx + ox, cy + oy, 88);
            ng.addColorStop(0, i % 2 === 0 ? "rgba(192, 132, 252, 0.42)" : "rgba(56, 189, 248, 0.36)");
            ng.addColorStop(1, "rgba(0,0,0,0)");
            ctx.fillStyle = ng;
            ctx.beginPath();
            ctx.arc(cx + ox, cy + oy, 88, 0, Math.PI * 2);
            ctx.fill();
          }
          G.drawLensFlare(ctx, cx, cy, 42, "rgba(255, 230, 150, 0.7)");
        } else if (stage === 1) {
          ctx.save();
          ctx.translate(cx, cy);
          for (let r = 165; r >= 35; r -= 22) {
            ctx.strokeStyle = `rgba(251, 191, 36, ${(0.18 + (165 - r) / 300).toFixed(2)})`;
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.ellipse(0, 0, r, r * 0.34, -0.15, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();
          G.drawSunSDO(ctx, cx, cy, 32, t, { coronaScale: 2.1, streamers: false });
        } else if (stage === 2) {
          const orbits = [
            { r: 58, name: "mercury", sz: 6, spd: 1.6 },
            { r: 88, name: "earth", sz: 10, spd: 1.1 },
            { r: 120, name: "mars", sz: 8, spd: 0.85 },
            { r: 162, name: "jupiter", sz: 18, spd: 0.5 },
            { r: 205, name: "saturn", sz: 15, spd: 0.36 }
          ];
          orbits.forEach((o) => {
            ctx.strokeStyle = "rgba(148, 185, 255, 0.22)";
            ctx.beginPath();
            ctx.ellipse(cx, cy, o.r, o.r * 0.46, 0, 0, Math.PI * 2);
            ctx.stroke();
          });
          G.drawSunSDO(ctx, cx, cy, 24, t, { coronaScale: 2.0, streamers: false });
          orbits.forEach((o, i) => {
            const a = -t * o.spd + i * 1.3;
            const px = cx + Math.cos(a) * o.r;
            const py = cy + Math.sin(a) * o.r * 0.46;
            G.drawPlanetNASA(ctx, o.name, px, py, o.sz, t);
          });
        } else {
          // Stage 4: Young Earth + Debris Ring coalescing into our Moon
          G.drawEarthNASA(ctx, 245, cy, 58, t, { rot: t * 0.3, nightShadow: true, cityLights: false });
          ctx.strokeStyle = "rgba(251, 146, 60, 0.55)";
          ctx.lineWidth = 10;
          ctx.setLineDash([6, 8]);
          ctx.beginPath();
          ctx.ellipse(245, cy, 148, 52, -0.14, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          const mAng = -t * 0.85;
          const mx = 245 + Math.cos(mAng) * 148;
          const my = cy + Math.sin(mAng) * 52;
          G.drawMoonLRO(ctx, mx, my, 20, t);
          ctx.fillStyle = "#fde047";
          ctx.font = "700 12px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("Newborn Moon!", mx, my - 28);
        }

        G.drawTelemetryHUD(ctx, w, h, {
          tag: `ORIGINS LAB • STAGE ${stage + 1}/4`,
          accent: "rgba(251, 191, 36, 0.65)",
          caption: stages[stage].caption
        });
      },
      onPointerDown(x, y, helpers) {
        stage = (stage + 1) % stages.length;
        helpers.sfx("sparkle");
        if (this._renderBtns) this._renderBtns();
      }
    };
  })();

  /* =========================================================
     SCENE 2: REAL COSMIC PHOTO GALLERY (NASA / ESA / CSA / STScI)
     (Copyright-Free Public Domain / CC BY 4.0 + Offline Fallback)
     ========================================================= */
  scenes[2] = (function () {
    const stars = G.makeSpectralStars(110, 600, 440, 502);

    const GALLERY = [
      {
        id: "pillars",
        btn: "🗼 Pillars of Creation",
        title: "Pillars of Creation (Eagle Nebula • M16)",
        credit: "Credit: NASA, ESA, CSA, STScI (JWST NIRCam — Public Domain)",
        dist: "6,500 Light-Years Away",
        url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg/800px-Pillars_of_creation_2014_HST_WFC3-UVIS_full-res_denoised.jpg",
        caption: "Towering columns of cosmic dust & gas where hundreds of baby stars are forming!"
      },
      {
        id: "carina",
        btn: "🏔️ Carina Cliffs",
        title: "Cosmic Cliffs (Carina Nebula • NGC 3324)",
        credit: "Credit: NASA, ESA, CSA, STScI (JWST — Public Domain)",
        dist: "7,600 Light-Years Away",
        url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Webb%27s_First_Deep_Field.jpg/800px-Webb%27s_First_Deep_Field.jpg",
        caption: "JWST's deep infrared eye revealing thousands of ancient galaxies & star nurseries!"
      },
      {
        id: "andromeda",
        btn: "🌌 Andromeda",
        title: "Andromeda Galaxy (M31)",
        credit: "Credit: NASA / JPL-Caltech (Public Domain)",
        dist: "2.5 Million Light-Years Away",
        url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Andromeda_Galaxy_%28with_h-alpha%29.jpg/800px-Andromeda_Galaxy_%28with_h-alpha%29.jpg",
        caption: "Our closest giant spiral galaxy neighbour containing roughly 1 trillion stars!"
      },
      {
        id: "whirlpool",
        btn: "🌀 Whirlpool",
        title: "Whirlpool Galaxy (M51)",
        credit: "Credit: NASA, ESA, S. Beckwith (STScI) (Public Domain)",
        dist: "31 Million Light-Years Away",
        url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Messier51_sRGB.jpg/800px-Messier51_sRGB.jpg",
        caption: "Famous grand-design spiral arms sculpted by gravity from its companion galaxy!"
      },
      {
        id: "sombrero",
        btn: "🎩 Sombrero",
        title: "Sombrero Galaxy (M104)",
        credit: "Credit: NASA and The Hubble Heritage Team (STScI/AURA)",
        dist: "29 Million Light-Years Away",
        url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/M104_ngc4594_sombrero_galaxy_hi-res.jpg/800px-M104_ngc4594_sombrero_galaxy_hi-res.jpg",
        caption: "A glowing white core ringed by a crisp dark lane of cosmic dust!"
      }
    ];

    const imgCache = {};
    let idx = 0;

    function ensureLoaded(item) {
      if (imgCache[item.id]) return imgCache[item.id];
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = item.url;
      imgCache[item.id] = img;
      return img;
    }

    return {
      init(helpers) {
        idx = 0;
        ensureLoaded(GALLERY[0]);
        const renderBtns = () => {
          const cur = GALLERY[idx];
          ensureLoaded(cur);
          helpers.setBadge(`📸 ${cur.title}`);
          helpers.setControls(
            GALLERY.map((g, i) => ({
              label: g.btn,
              active: idx === i,
              onClick: () => {
                idx = i;
                ensureLoaded(g);
                helpers.sfx("sparkle");
                helpers.mascotSay(`${g.title}: ${g.caption}`, "proud");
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
        const cur = GALLERY[idx];
        G.drawDeepSpace(ctx, w, h, t, stars, { top: "#02040b", mid: "#050a1a", bottom: "#0b132b" });

        const img = ensureLoaded(cur);
        const padX = 24;
        const padY = 44;
        const boxW = w - 48;
        const boxH = 310;

        ctx.save();
        G.roundRectPath(ctx, padX, padY, boxW, boxH, 14);
        ctx.clip();

        if (img && img.complete && img.naturalWidth > 0) {
          // Cover-fit image cleanly inside frame
          const scale = Math.max(boxW / img.naturalWidth, boxH / img.naturalHeight);
          const dw = img.naturalWidth * scale;
          const dh = img.naturalHeight * scale;
          ctx.drawImage(img, padX + (boxW - dw) / 2, padY + (boxH - dh) / 2, dw, dh);
        } else {
          // Seamless Offline Procedural Fallback
          const grad = ctx.createRadialGradient(w / 2, padY + boxH / 2, 16, w / 2, padY + boxH / 2, 220);
          grad.addColorStop(0, "rgba(253, 224, 71, 0.55)");
          grad.addColorStop(0.45, "rgba(168, 85, 247, 0.35)");
          grad.addColorStop(1, "rgba(14, 165, 233, 0.12)");
          ctx.fillStyle = grad;
          ctx.fillRect(padX, padY, boxW, boxH);
          ctx.fillStyle = "#fde047";
          ctx.font = "700 15px Fredoka, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("📡 Loading Real Space Agency Photo...", w / 2, padY + boxH / 2);
        }
        ctx.restore();

        // Crisp Frame Border & Agency Credit Line
        G.roundRectPath(ctx, padX, padY, boxW, boxH, 14);
        ctx.strokeStyle = "rgba(251, 191, 36, 0.72)";
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = "rgba(4, 10, 26, 0.85)";
        ctx.fillRect(padX + 8, padY + boxH - 26, boxW - 16, 20);
        ctx.fillStyle = "#cbd5ff";
        ctx.font = "700 10.5px Nunito, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`${cur.credit}  •  ${cur.dist}`, w / 2, padY + boxH - 12);

        G.drawTelemetryHUD(ctx, w, h, {
          tag: "AGENCY ARCHIVE • PUBLIC DOMAIN",
          accent: "rgba(251, 191, 36, 0.65)",
          caption: cur.caption
        });
      },
      onPointerDown(x, y, helpers) {
        idx = (idx + 1) % GALLERY.length;
        helpers.sfx("sparkle");
        if (this._renderBtns) this._renderBtns();
      }
    };
  })();

  return scenes;
})();
