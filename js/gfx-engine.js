/* =========================================================
   Cosmic Explorer — NASA & ISRO Photorealistic Graphics Engine
   Procedural High-Detail Planets, Spacecraft, Nebulae & HUD
   (60fps Offscreen-Cached — Zero External Image Dependencies)
   ========================================================= */
window.CosmicGfx = (function () {
  const texCache = {};

  /* -------------------------------------------------------
     Deterministic Seeded PRNG (Consistent Craters & Continents)
     ------------------------------------------------------- */
  function seededRandom(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return function () {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.max(0, Math.min(r || 0, Math.abs(w) / 2, Math.abs(h) / 2));
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  /* -------------------------------------------------------
     1. Spectral Starfield & Volumetric Deep-Space Backdrop
     ------------------------------------------------------- */
  const SPECTRAL_COLORS = [
    [186, 212, 255], // O/B Blue-White
    [224, 236, 255], // A White-Blue
    [255, 252, 245], // F Pure White
    [255, 242, 214], // G Solar Yellow-White
    [255, 216, 168], // K Warm Amber
    [255, 192, 138]  // M Soft Red-Orange
  ];

  function makeSpectralStars(count, w = 600, h = 440, seed = 42) {
    const rng = seededRandom(seed);
    const arr = [];
    for (let i = 0; i < count; i++) {
      const mag = rng();
      const bright = mag > 0.91;
      const col = SPECTRAL_COLORS[Math.floor(rng() * SPECTRAL_COLORS.length)];
      arr.push({
        x: rng() * w,
        y: rng() * h,
        r: bright ? 1.5 + rng() * 1.1 : 0.45 + rng() * 0.95,
        bright,
        rgb: `${col[0]},${col[1]},${col[2]}`,
        phase: rng() * Math.PI * 2,
        speed: 0.9 + rng() * 2.2
      });
    }
    return arr;
  }

  function drawDeepSpace(ctx, w, h, t, stars, opts = {}) {
    const top = opts.top || "#02040d";
    const mid = opts.mid || "#060c21";
    const bottom = opts.bottom || "#0b1430";

    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, top);
    bg.addColorStop(0.55, mid);
    bg.addColorStop(1, bottom);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle Milky Way / Cosmic Dust Diagonal Band
    if (opts.milkyWay !== false) {
      ctx.save();
      ctx.translate(w * 0.5, h * 0.48);
      ctx.rotate(opts.bandAngle ?? -0.42);
      const mw = ctx.createLinearGradient(0, -110, 0, 110);
      mw.addColorStop(0, "rgba(0,0,0,0)");
      mw.addColorStop(0.35, opts.nebulaTintA || "rgba(56, 98, 185, 0.11)");
      mw.addColorStop(0.5, opts.nebulaTintB || "rgba(130, 110, 210, 0.14)");
      mw.addColorStop(0.65, opts.nebulaTintA || "rgba(45, 118, 175, 0.09)");
      mw.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = mw;
      ctx.fillRect(-w, -110, w * 2, 220);
      ctx.restore();
    }

    // Spectral Stars with Subtle Diffraction Crosses on Brightest Stars
    for (const s of stars) {
      const a = 0.34 + 0.66 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      ctx.fillStyle = `rgba(${s.rgb},${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();

      if (s.bright && a > 0.72) {
        const sp = s.r * 3.4;
        ctx.strokeStyle = `rgba(${s.rgb},${(a * 0.45).toFixed(2)})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(s.x - sp, s.y);
        ctx.lineTo(s.x + sp, s.y);
        ctx.moveTo(s.x, s.y - sp);
        ctx.lineTo(s.x, s.y + sp);
        ctx.stroke();
      }
    }
  }

  function drawLensFlare(ctx, x, y, radius = 90, color = "rgba(180, 220, 255, 0.42)") {
    ctx.save();
    const g = ctx.createRadialGradient(x, y, 2, x, y, radius);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.25, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();

    // Anamorphic horizontal streak (classic NASA/JWST camera look)
    const streak = ctx.createLinearGradient(x - radius * 1.9, y, x + radius * 1.9, y);
    streak.addColorStop(0, "rgba(255,255,255,0)");
    streak.addColorStop(0.5, color);
    streak.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = streak;
    ctx.fillRect(x - radius * 1.9, y - 1.5, radius * 3.8, 3);
    ctx.restore();
  }

  /* -------------------------------------------------------
     2. Offscreen Procedural Texture Generators (Cached Once)
     ------------------------------------------------------- */
  function getTexture(key, size, painter) {
    if (texCache[key]) return texCache[key];
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const g = c.getContext("2d");
    painter(g, size);
    texCache[key] = c;
    return c;
  }

  function getSunTexture() {
    return getTexture("sun_sdo", 256, (g, s) => {
      const rng = seededRandom(101);
      const base = g.createRadialGradient(s / 2, s / 2, s * 0.08, s / 2, s / 2, s * 0.5);
      base.addColorStop(0, "#fffbe0");
      base.addColorStop(0.45, "#ffb703");
      base.addColorStop(0.82, "#e85d04");
      base.addColorStop(1, "#9d0208");
      g.fillStyle = base;
      g.fillRect(0, 0, s, s);

      // Granulation plasma convection cells
      for (let i = 0; i < 620; i++) {
        const x = rng() * s;
        const y = rng() * s;
        const r = 2 + rng() * 9;
        const hot = rng() > 0.45;
        g.fillStyle = hot
          ? `rgba(255, 245, 175, ${(0.08 + rng() * 0.16).toFixed(2)})`
          : `rgba(180, 42, 4, ${(0.07 + rng() * 0.14).toFixed(2)})`;
        g.beginPath();
        g.arc(x, y, r, 0, Math.PI * 2);
        g.fill();
      }

      // Active sunspot magnetic regions
      const spots = [
        [98, 108, 7],
        [110, 114, 4],
        [168, 146, 6]
      ];
      spots.forEach(([sx, sy, sr]) => {
        g.fillStyle = "rgba(255, 250, 200, 0.35)";
        g.beginPath();
        g.arc(sx, sy, sr * 2.1, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = "rgba(85, 16, 4, 0.72)";
        g.beginPath();
        g.arc(sx, sy, sr, 0, Math.PI * 2);
        g.fill();
      });
    });
  }

  function getMoonTexture() {
    return getTexture("moon_lro", 256, (g, s) => {
      const rng = seededRandom(204);
      g.fillStyle = "#b8bec9";
      g.fillRect(0, 0, s, s);

      // Dark Basalt Lunar Maria (Sea of Tranquillity, Oceanus Procellarum, etc.)
      const maria = [
        [82, 92, 54, 42, -0.2],
        [152, 86, 44, 34, 0.3],
        [170, 134, 36, 28, 0.1],
        [108, 152, 34, 24, -0.3],
        [68, 134, 28, 22, 0.4]
      ];
      maria.forEach(([mx, my, rx, ry, rot]) => {
        g.save();
        g.translate(mx, my);
        g.rotate(rot);
        const mg = g.createRadialGradient(0, 0, 4, 0, 0, rx);
        mg.addColorStop(0, "rgba(74, 82, 98, 0.72)");
        mg.addColorStop(0.7, "rgba(92, 100, 116, 0.42)");
        mg.addColorStop(1, "rgba(120, 128, 142, 0)");
        g.fillStyle = mg;
        g.beginPath();
        g.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        g.fill();
        g.restore();
      });

      // Fine regolith speckle
      for (let i = 0; i < 450; i++) {
        const x = rng() * s;
        const y = rng() * s;
        const light = rng() > 0.5;
        g.fillStyle = light ? "rgba(240,244,250,0.16)" : "rgba(45,52,66,0.16)";
        g.fillRect(x, y, 2 + rng() * 3, 2 + rng() * 3);
      }

      // Multi-scale impact craters with directional lighting
      for (let i = 0; i < 65; i++) {
        const cx = 18 + rng() * (s - 36);
        const cy = 18 + rng() * (s - 36);
        const cr = i < 8 ? 8 + rng() * 11 : 2 + rng() * 5.5;

        // Bright ejecta rays on Tycho-like craters
        if (i < 3) {
          g.strokeStyle = "rgba(245, 248, 255, 0.25)";
          g.lineWidth = 1.2;
          for (let k = 0; k < 10; k++) {
            const ang = (Math.PI * 2 * k) / 10 + rng() * 0.2;
            g.beginPath();
            g.moveTo(cx + Math.cos(ang) * cr, cy + Math.sin(ang) * cr);
            g.lineTo(cx + Math.cos(ang) * (cr + 24), cy + Math.sin(ang) * (cr + 24));
            g.stroke();
          }
        }

        // Outer bright rim
        g.strokeStyle = "rgba(242, 246, 252, 0.55)";
        g.lineWidth = 1.3;
        g.beginPath();
        g.arc(cx, cy, cr, 0, Math.PI * 2);
        g.stroke();

        // Crater bowl floor
        g.fillStyle = "rgba(96, 104, 120, 0.65)";
        g.beginPath();
        g.arc(cx, cy, cr * 0.9, 0, Math.PI * 2);
        g.fill();

        // Inner crescent shadow
        g.fillStyle = "rgba(42, 48, 62, 0.52)";
        g.beginPath();
        g.arc(cx - cr * 0.18, cy - cr * 0.14, cr * 0.72, 0, Math.PI * 2);
        g.fill();
      }
    });
  }

  function getMarsTexture() {
    return getTexture("mars_mro", 256, (g, s) => {
      const rng = seededRandom(309);
      const base = g.createLinearGradient(0, 0, 0, s);
      base.addColorStop(0, "#d97b54");
      base.addColorStop(0.5, "#c2552d");
      base.addColorStop(1, "#8f3418");
      g.fillStyle = base;
      g.fillRect(0, 0, s, s);

      // Dark basaltic plains (Syrtis Major / Acidalia)
      for (let i = 0; i < 16; i++) {
        g.fillStyle = `rgba(92, 30, 14, ${(0.18 + rng() * 0.25).toFixed(2)})`;
        g.beginPath();
        g.ellipse(rng() * s, 30 + rng() * (s - 60), 18 + rng() * 38, 10 + rng() * 22, rng(), 0, Math.PI * 2);
        g.fill();
      }

      // Bright dusty highlands
      for (let i = 0; i < 20; i++) {
        g.fillStyle = `rgba(242, 165, 114, ${(0.12 + rng() * 0.18).toFixed(2)})`;
        g.beginPath();
        g.ellipse(rng() * s, 35 + rng() * (s - 70), 14 + rng() * 28, 8 + rng() * 14, rng(), 0, Math.PI * 2);
        g.fill();
      }

      // Valles Marineris canyon scar
      g.strokeStyle = "rgba(74, 22, 10, 0.75)";
      g.lineWidth = 4.5;
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(78, 134);
      g.quadraticCurveTo(132, 124, 186, 140);
      g.stroke();

      // North & South CO2/Water Polar Ice Caps
      g.fillStyle = "rgba(250, 245, 240, 0.85)";
      g.beginPath();
      g.ellipse(s / 2, 14, 52, 13, 0, 0, Math.PI * 2);
      g.ellipse(s / 2, s - 12, 38, 10, 0, 0, Math.PI * 2);
      g.fill();
    });
  }

  function getJupiterTexture() {
    return getTexture("jupiter_juno", 256, (g, s) => {
      const rng = seededRandom(505);
      const bands = [
        [0.0, "#7c6b5c"],
        [0.12, "#b59b82"],
        [0.22, "#e8d5bc"],
        [0.32, "#c2744a"],
        [0.42, "#f3e5cf"],
        [0.52, "#b8643c"],
        [0.62, "#e9d4b5"],
        [0.72, "#c98156"],
        [0.84, "#a98c72"],
        [1.0, "#6d5f54"]
      ];
      const grad = g.createLinearGradient(0, 0, 0, s);
      bands.forEach(([stop, col]) => grad.addColorStop(stop, col));
      g.fillStyle = grad;
      g.fillRect(0, 0, s, s);

      // Turbulent Juno-style zonal shear eddies
      for (let i = 0; i < 95; i++) {
        const y = 18 + rng() * (s - 36);
        const x = rng() * s;
        const w = 18 + rng() * 48;
        g.strokeStyle = rng() > 0.5 ? "rgba(255, 245, 230, 0.25)" : "rgba(130, 62, 32, 0.24)";
        g.lineWidth = 1.5 + rng() * 3;
        g.beginPath();
        g.moveTo(x - w / 2, y);
        g.bezierCurveTo(x - w / 4, y - 4, x + w / 4, y + 4, x + w / 2, y);
        g.stroke();
      }

      // Iconic Great Red Spot anticyclone
      const gx = 166;
      const gy = 162;
      const grs = g.createRadialGradient(gx, gy, 3, gx, gy, 24);
      grs.addColorStop(0, "#d94e2a");
      grs.addColorStop(0.55, "#b8381d");
      grs.addColorStop(0.85, "#e89268");
      grs.addColorStop(1, "rgba(240, 215, 190, 0)");
      g.fillStyle = grs;
      g.beginPath();
      g.ellipse(gx, gy, 26, 15, -0.06, 0, Math.PI * 2);
      g.fill();
    });
  }

  function getSaturnTexture() {
    return getTexture("saturn_cassini", 256, (g, s) => {
      const grad = g.createLinearGradient(0, 0, 0, s);
      grad.addColorStop(0.0, "#8d8a74");
      grad.addColorStop(0.18, "#d4c399");
      grad.addColorStop(0.35, "#efe0b4");
      grad.addColorStop(0.5, "#dfc995");
      grad.addColorStop(0.68, "#f4e6be");
      grad.addColorStop(0.85, "#c5b082");
      grad.addColorStop(1.0, "#8a7e64");
      g.fillStyle = grad;
      g.fillRect(0, 0, s, s);
    });
  }

  function getVenusTexture() {
    return getTexture("venus_akatsuki", 256, (g, s) => {
      const rng = seededRandom(202);
      const grad = g.createLinearGradient(0, 0, 0, s);
      grad.addColorStop(0, "#d6a55c");
      grad.addColorStop(0.45, "#f5d79b");
      grad.addColorStop(0.75, "#e6b86a");
      grad.addColorStop(1, "#b8823c");
      g.fillStyle = grad;
      g.fillRect(0, 0, s, s);

      for (let i = 0; i < 45; i++) {
        const y = 24 + rng() * (s - 48);
        g.strokeStyle = rng() > 0.5 ? "rgba(255, 248, 224, 0.28)" : "rgba(180, 120, 40, 0.2)";
        g.lineWidth = 4 + rng() * 8;
        g.beginPath();
        g.moveTo(0, y);
        g.quadraticCurveTo(s * 0.5, y + (rng() - 0.5) * 34, s, y);
        g.stroke();
      }
    });
  }

  function getEarthDayTexture() {
    return getTexture("earth_bluemarble", 512, (g, s) => {
      const h = s / 2;
      // Rich Blue Marble ocean gradient
      const ocean = g.createLinearGradient(0, 0, 0, s);
      ocean.addColorStop(0, "#0b3b8c");
      ocean.addColorStop(0.5, "#0d4fa6");
      ocean.addColorStop(1, "#082d6e");
      g.fillStyle = ocean;
      g.fillRect(0, 0, s, s);

      // Continents (repeating wrap-friendly stylized Blue Marble landmasses with India prominent!)
      function landBlob(cx, cy, pts, col = "#2f8f4e") {
        g.fillStyle = col;
        g.beginPath();
        pts.forEach(([dx, dy], idx) => {
          if (idx === 0) g.moveTo(cx + dx, cy + dy);
          else g.lineTo(cx + dx, cy + dy);
        });
        g.closePath();
        g.fill();
      }

      // Eurasia + India Subcontinent
      landBlob(250, 96, [
        [-80, -34], [-10, -48], [95, -42], [140, -10], [122, 32],
        [70, 38], [46, 26], [28, 66], [8, 30], [-28, 34], [-65, 16]
      ], "#2d8a4e");
      // Himalayan / Tibetan plateau & Sahara golden desert tones
      landBlob(232, 102, [
        [-45, -14], [18, -18], [42, 4], [12, 16], [-36, 12]
      ], "#c4a364");
      // Africa
      landBlob(166, 152, [
        [-32, -26], [20, -24], [42, 6], [16, 62], [-8, 66], [-24, 24]
      ], "#3b9252");
      landBlob(164, 138, [
        [-24, -12], [16, -12], [22, 6], [-18, 8]
      ], "#cfa968");
      // Americas (on left/right wrap edges)
      landBlob(52, 105, [
        [-40, -40], [18, -42], [32, -6], [10, 26], [34, 62], [12, 102], [-18, 72], [-22, 22]
      ], "#2f8c4f");
      // Australia
      landBlob(388, 184, [
        [-28, -14], [24, -18], [34, 12], [6, 24], [-24, 14]
      ], "#c8864e");

      // Polar Ice Caps
      g.fillStyle = "rgba(244, 249, 255, 0.88)";
      g.fillRect(0, 0, s, 18);
      g.fillRect(0, s - 16, s, 16);

      // Swirling semi-transparent NASA weather cloud systems
      const rng = seededRandom(777);
      for (let i = 0; i < 42; i++) {
        const cx = rng() * s;
        const cy = 22 + rng() * (s - 44);
        const rx = 18 + rng() * 44;
        const ry = 4 + rng() * 11;
        g.fillStyle = `rgba(255, 255, 255, ${(0.18 + rng() * 0.34).toFixed(2)})`;
        g.beginPath();
        g.ellipse(cx, cy, rx, ry, (rng() - 0.5) * 0.4, 0, Math.PI * 2);
        g.fill();
      }
      // Subtle specular gloss hint
      void h;
    });
  }

  /* -------------------------------------------------------
     3. High-Detail Astronomical Object Renderers
     ------------------------------------------------------- */
  function drawSunSDO(ctx, cx, cy, r, t, opts = {}) {
    ctx.save();
    // Multi-layer Solar Corona (NASA SDO / SOHO LASCO style)
    const coronaR = r * (opts.coronaScale || 2.15);
    const corona = ctx.createRadialGradient(cx, cy, r * 0.82, cx, cy, coronaR);
    corona.addColorStop(0, "rgba(255, 242, 170, 0.92)");
    corona.addColorStop(0.24, "rgba(255, 166, 36, 0.58)");
    corona.addColorStop(0.55, "rgba(235, 82, 16, 0.22)");
    corona.addColorStop(1, "rgba(200, 30, 0, 0)");
    ctx.fillStyle = corona;
    ctx.beginPath();
    ctx.arc(cx, cy, coronaR, 0, Math.PI * 2);
    ctx.fill();

    // Subtle animated coronal streamers
    if (opts.streamers !== false) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.04);
      for (let i = 0; i < 12; i++) {
        const ang = (Math.PI * 2 * i) / 12;
        const len = r * (1.35 + 0.16 * Math.sin(t * 1.4 + i * 1.7));
        const sg = ctx.createLinearGradient(0, 0, Math.cos(ang) * len, Math.sin(ang) * len);
        sg.addColorStop(0.55, "rgba(255, 210, 95, 0.24)");
        sg.addColorStop(1, "rgba(255, 120, 20, 0)");
        ctx.strokeStyle = sg;
        ctx.lineWidth = r * 0.18;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * r * 0.85, Math.sin(ang) * r * 0.85);
        ctx.lineTo(Math.cos(ang) * len, Math.sin(ang) * len);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Clipped Granulated Photosphere Sphere
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();

    const sunTex = getSunTexture();
    ctx.translate(cx, cy);
    ctx.rotate(t * 0.06);
    ctx.drawImage(sunTex, -r * 1.05, -r * 1.05, r * 2.1, r * 2.1);

    // Authentic Solar Limb Darkening (bright hot center, fiery orange edge)
    const limb = ctx.createRadialGradient(0, 0, r * 0.35, 0, 0, r);
    limb.addColorStop(0, "rgba(255, 255, 230, 0.22)");
    limb.addColorStop(0.7, "rgba(255, 130, 10, 0.06)");
    limb.addColorStop(1, "rgba(140, 18, 0, 0.58)");
    ctx.fillStyle = limb;
    ctx.fillRect(-r, -r, r * 2, r * 2);
    ctx.restore();

    ctx.restore();
  }

  function drawEarthNASA(ctx, cx, cy, r, t, opts = {}) {
    const rot = opts.rot !== undefined ? opts.rot : t * 0.18;
    const lightAngle = opts.lightAngle !== undefined ? opts.lightAngle : Math.PI; // light coming from left by default
    const showNight = opts.nightShadow !== false;
    const showCityLights = opts.cityLights !== false;

    ctx.save();
    // Rayleigh Scattering Atmospheric Rim Glow (NASA ISS Cupola Blue Halo)
    const atmo = ctx.createRadialGradient(cx, cy, r * 0.9, cx, cy, r * 1.24);
    atmo.addColorStop(0, "rgba(96, 195, 255, 0.62)");
    atmo.addColorStop(0.45, "rgba(56, 152, 255, 0.24)");
    atmo.addColorStop(1, "rgba(30, 100, 255, 0)");
    ctx.fillStyle = atmo;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.24, 0, Math.PI * 2);
    ctx.fill();

    // Clipped Globe
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();

    const tex = getEarthDayTexture();
    const wrapOffset = (((rot / (Math.PI * 2)) % 1) + 1) % 1;
    const drawW = r * 4;
    const drawH = r * 2;
    const startX = cx - r - wrapOffset * drawW;

    ctx.drawImage(tex, startX, cy - r, drawW, drawH);
    ctx.drawImage(tex, startX + drawW, cy - r, drawW, drawH);
    ctx.drawImage(tex, startX - drawW, cy - r, drawW, drawH);

    // Optional India Pin Marker synced with Earth rotation
    if (opts.indiaPin) {
      const indiaX = ((startX + drawW * 0.545 - (cx - r)) % drawW + drawW) % drawW + (cx - r);
      const normX = (indiaX - cx) / r;
      if (Math.abs(normX) < 0.88) {
        const py = cy - r * 0.18;
        ctx.fillStyle = "#ff7b00";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(indiaX, py, Math.max(4, r * 0.06), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#ffe066";
        ctx.font = "700 11px Fredoka, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("🇮🇳 India", indiaX, py - 10);
      }
    }

    // Specular Sun Glint on Oceans
    const lx = cx + Math.cos(lightAngle) * r * 0.36;
    const ly = cy + Math.sin(lightAngle) * r * 0.36;
    const spec = ctx.createRadialGradient(lx, ly, r * 0.05, lx, ly, r * 0.72);
    spec.addColorStop(0, "rgba(255, 255, 240, 0.24)");
    spec.addColorStop(1, "rgba(255, 255, 240, 0)");
    ctx.fillStyle = spec;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

    // Day/Night Terminator Shadow + NASA Black Marble Golden City Lights
    if (showNight) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(lightAngle);
      const sh = ctx.createLinearGradient(-r * 0.35, 0, r * 0.45, 0);
      sh.addColorStop(0, "rgba(2, 6, 22, 0.86)");
      sh.addColorStop(0.55, "rgba(3, 9, 28, 0.52)");
      sh.addColorStop(1, "rgba(3, 9, 28, 0)");
      ctx.fillStyle = sh;
      ctx.fillRect(-r, -r, r * 2, r * 2);

      // Tiny golden city clusters glowing on night hemisphere
      if (showCityLights && r >= 26) {
        const rng = seededRandom(88);
        ctx.fillStyle = "rgba(255, 206, 98, 0.78)";
        for (let i = 0; i < 24; i++) {
          const nx = -r * (0.18 + rng() * 0.65);
          const ny = (rng() - 0.5) * r * 1.3;
          if (nx * nx + ny * ny < r * r * 0.82) {
            ctx.beginPath();
            ctx.arc(nx, ny, 1.1 + rng() * 1.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.restore();
    }

    // Inner atmospheric Fresnel edge highlight
    const fresnel = ctx.createRadialGradient(cx, cy, r * 0.74, cx, cy, r);
    fresnel.addColorStop(0, "rgba(120, 205, 255, 0)");
    fresnel.addColorStop(0.85, "rgba(96, 190, 255, 0.22)");
    fresnel.addColorStop(1, "rgba(180, 232, 255, 0.58)");
    ctx.fillStyle = fresnel;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

    ctx.restore();
    ctx.restore();
  }

  function drawMoonLRO(ctx, cx, cy, r, t, opts = {}) {
    const tex = getMoonTexture();
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();

    ctx.drawImage(tex, cx - r, cy - r, r * 2, r * 2);

    // Optional red lunar eclipse tint
    if (opts.bloodMix && opts.bloodMix > 0) {
      ctx.fillStyle = `rgba(175, 42, 18, ${(opts.bloodMix * 0.74).toFixed(2)})`;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    }

    // 3D Spherical shading
    const lightAngle = opts.lightAngle !== undefined ? opts.lightAngle : -Math.PI * 0.78;
    const lx = cx + Math.cos(lightAngle) * r * 0.35;
    const ly = cy + Math.sin(lightAngle) * r * 0.35;
    const shade = ctx.createRadialGradient(lx, ly, r * 0.15, cx, cy, r * 1.05);
    shade.addColorStop(0, "rgba(255, 255, 255, 0.14)");
    shade.addColorStop(0.7, "rgba(0, 0, 0, 0.08)");
    shade.addColorStop(1, "rgba(4, 8, 22, 0.62)");
    ctx.fillStyle = shade;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

    ctx.restore();
  }

  function drawSaturnRings(ctx, cx, cy, r, half = "both", tilt = -0.3) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);

    const startAng = half === "back" ? Math.PI : half === "front" ? 0 : 0;
    const endAng = half === "back" ? Math.PI * 2 : half === "front" ? Math.PI : Math.PI * 2;

    const ringBands = [
      { rx: r * 2.28, ry: r * 0.66, lw: r * 0.18, col: "rgba(218, 198, 156, 0.62)" }, // A Ring
      { rx: r * 2.02, ry: r * 0.58, lw: r * 0.07, col: "rgba(18, 22, 42, 0.55)" },    // Cassini Division
      { rx: r * 1.78, ry: r * 0.51, lw: r * 0.28, col: "rgba(244, 228, 186, 0.84)" }, // B Ring (brightest)
      { rx: r * 1.44, ry: r * 0.41, lw: r * 0.12, col: "rgba(188, 170, 142, 0.35)" }  // C Ring (crepe)
    ];

    ringBands.forEach((b) => {
      ctx.strokeStyle = b.col;
      ctx.lineWidth = Math.max(1.2, b.lw);
      ctx.beginPath();
      ctx.ellipse(0, 0, b.rx, b.ry, 0, startAng, endAng);
      ctx.stroke();
    });

    ctx.restore();
  }

  function drawPlanetNASA(ctx, name, cx, cy, r, t, opts = {}) {
    const key = String(name || "").toLowerCase();
    if (key === "earth") {
      drawEarthNASA(ctx, cx, cy, r, t, opts);
      return;
    }
    if (key === "moon") {
      drawMoonLRO(ctx, cx, cy, r, t, opts);
      return;
    }

    if (key === "saturn") {
      drawSaturnRings(ctx, cx, cy, r, "back", opts.ringTilt ?? -0.28);
    }

    ctx.save();
    // Atmospheric glow for gas/ice giants & Venus/Mars
    if (key === "neptune" || key === "uranus" || key === "venus" || key === "mars") {
      const glowCol =
        key === "neptune"
          ? "rgba(67, 132, 255, 0.38)"
          : key === "uranus"
          ? "rgba(125, 226, 242, 0.34)"
          : key === "venus"
          ? "rgba(246, 206, 120, 0.3)"
          : "rgba(235, 118, 66, 0.28)";
      const g = ctx.createRadialGradient(cx, cy, r * 0.85, cx, cy, r * 1.24);
      g.addColorStop(0, glowCol);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.24, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();

    if (key === "jupiter") {
      ctx.drawImage(getJupiterTexture(), cx - r, cy - r, r * 2, r * 2);
    } else if (key === "saturn") {
      ctx.drawImage(getSaturnTexture(), cx - r, cy - r, r * 2, r * 2);
    } else if (key === "mars") {
      ctx.drawImage(getMarsTexture(), cx - r, cy - r, r * 2, r * 2);
    } else if (key === "venus") {
      ctx.drawImage(getVenusTexture(), cx - r, cy - r, r * 2, r * 2);
    } else if (key === "mercury") {
      ctx.drawImage(getMoonTexture(), cx - r, cy - r, r * 2, r * 2);
      ctx.fillStyle = "rgba(130, 118, 102, 0.28)";
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    } else if (key === "uranus") {
      const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
      g.addColorStop(0, "#c8f4fa");
      g.addColorStop(0.55, "#74d4e3");
      g.addColorStop(1, "#35899e");
      ctx.fillStyle = g;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    } else if (key === "neptune") {
      const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
      g.addColorStop(0, "#6da3ff");
      g.addColorStop(0.55, "#2b59db");
      g.addColorStop(1, "#112573");
      ctx.fillStyle = g;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      // High-altitude methane cirrus streaks
      ctx.strokeStyle = "rgba(210, 232, 255, 0.38)";
      ctx.lineWidth = Math.max(1.2, r * 0.08);
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.6, cy - r * 0.25);
      ctx.lineTo(cx + r * 0.5, cy - r * 0.2);
      ctx.moveTo(cx - r * 0.4, cy + r * 0.3);
      ctx.lineTo(cx + r * 0.65, cy + r * 0.28);
      ctx.stroke();
    } else {
      // Pluto (New Horizons crisp nitrogen ice & tholin terrain)
      const g = ctx.createRadialGradient(cx - r * 0.28, cy - r * 0.28, r * 0.1, cx, cy, r);
      g.addColorStop(0, "#f4dfd0");
      g.addColorStop(0.55, "#b98769");
      g.addColorStop(1, "#5c3424");
      ctx.fillStyle = g;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    }

    // Realistic 3D Solar Phase Shadow
    const lx = cx - r * 0.36;
    const ly = cy - r * 0.34;
    const sphereShade = ctx.createRadialGradient(lx, ly, r * 0.18, cx, cy, r * 1.12);
    sphereShade.addColorStop(0, "rgba(255, 255, 255, 0.16)");
    sphereShade.addColorStop(0.62, "rgba(0, 0, 0, 0.04)");
    sphereShade.addColorStop(1, "rgba(3, 6, 18, 0.68)");
    ctx.fillStyle = sphereShade;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    ctx.restore();

    if (key === "saturn") {
      drawSaturnRings(ctx, cx, cy, r, "front", opts.ringTilt ?? -0.28);
    }
    if (key === "uranus") {
      // Faint sideways ring of Uranus
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = "rgba(186, 240, 252, 0.36)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.42, r * 1.55, 0.15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  /* -------------------------------------------------------
     4. Spacecraft Materials & Authentic ISRO / NASA Hardware
     ------------------------------------------------------- */
  function drawGoldFoil(ctx, x, y, w, h, radius = 6) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, radius);
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, "#fff2a8");
    g.addColorStop(0.32, "#f5b027");
    g.addColorStop(0.68, "#d97706");
    g.addColorStop(1, "#92400e");
    ctx.fillStyle = g;
    ctx.fill();

    // Subtle Kapton crinkle facets
    ctx.clip();
    ctx.strokeStyle = "rgba(255, 250, 210, 0.32)";
    ctx.lineWidth = 1;
    for (let cx = x + 6; cx < x + w; cx += 11) {
      ctx.beginPath();
      ctx.moveTo(cx, y);
      ctx.lineTo(cx + 4, y + h * 0.5);
      ctx.lineTo(cx - 3, y + h);
      ctx.stroke();
    }
    ctx.restore();

    roundRectPath(ctx, x, y, w, h, radius);
    ctx.strokeStyle = "rgba(255, 243, 196, 0.65)";
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  function drawSolarPanel(ctx, x, y, w, h, cols = 4, rows = 3) {
    ctx.save();
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, "#0f2c6e");
    g.addColorStop(0.5, "#1d4ed8");
    g.addColorStop(1, "#0a1d4a");
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);

    // Metallic silicon cell grid lines
    ctx.strokeStyle = "rgba(147, 197, 253, 0.45)";
    ctx.lineWidth = 0.9;
    for (let c = 1; c < cols; c++) {
      const gx = x + (w * c) / cols;
      ctx.beginPath();
      ctx.moveTo(gx, y);
      ctx.lineTo(gx, y + h);
      ctx.stroke();
    }
    for (let r = 1; r < rows; r++) {
      const gy = y + (h * r) / rows;
      ctx.beginPath();
      ctx.moveTo(x, gy);
      ctx.lineTo(x + w, gy);
      ctx.stroke();
    }

    // Specular sheen diagonal
    ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w * 0.55, y);
    ctx.lineTo(x + w * 0.25, y + h);
    ctx.lineTo(x, y + h);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#93c5fd";
    ctx.lineWidth = 1.4;
    ctx.strokeRect(x, y, w, h);
    ctx.restore();
  }

  // Authentic ISRO LVM3 Heavy-Lift Launch Vehicle
  function drawISROLVM3(ctx, x, y, scale = 1, thrust = 0, t = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Realistic Mach Shock-Diamond Plume when thrust > 0
    if (thrust > 0) {
      const fl = (70 + Math.sin(t * 42) * 14) * thrust;
      // Outer orange-amber combustion bloom
      const bloom = ctx.createRadialGradient(0, 68 + fl * 0.3, 6, 0, 68 + fl * 0.3, fl * 0.85);
      bloom.addColorStop(0, "rgba(255, 240, 180, 0.95)");
      bloom.addColorStop(0.4, "rgba(255, 130, 20, 0.55)");
      bloom.addColorStop(1, "rgba(255, 60, 0, 0)");
      ctx.fillStyle = bloom;
      ctx.beginPath();
      ctx.arc(0, 68 + fl * 0.3, fl * 0.85, 0, Math.PI * 2);
      ctx.fill();

      // Main & Booster Plumes
      [-23, 0, 23].forEach((nx, i) => {
        const len = i === 1 ? fl * 0.9 : fl;
        const w = i === 1 ? 10 : 12;
        ctx.fillStyle = "rgba(255, 118, 0, 0.9)";
        ctx.beginPath();
        ctx.moveTo(nx - w, 62);
        ctx.lineTo(nx + w, 62);
        ctx.lineTo(nx, 62 + len);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#fffbe6";
        ctx.beginPath();
        ctx.moveTo(nx - w * 0.5, 62);
        ctx.lineTo(nx + w * 0.5, 62);
        ctx.lineTo(nx, 62 + len * 0.58);
        ctx.closePath();
        ctx.fill();
      });
    }

    // Twin S200 Solid Strap-on Boosters
    [-23, 23].forEach((bx) => {
      const bg = ctx.createLinearGradient(bx - 9, 0, bx + 9, 0);
      bg.addColorStop(0, "#cbd5e1");
      bg.addColorStop(0.4, "#ffffff");
      bg.addColorStop(1, "#94a3b8");
      ctx.fillStyle = bg;
      ctx.fillRect(bx - 8.5, -26, 17, 82);

      // Slanted S200 Nose Cone
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath();
      ctx.moveTo(bx - 8.5, -26);
      ctx.lineTo(bx + (bx < 0 ? 4 : -4), -48);
      ctx.lineTo(bx + 8.5, -26);
      ctx.closePath();
      ctx.fill();

      // Authentic ISRO orange & black booster stripes
      ctx.fillStyle = "#f97316";
      ctx.fillRect(bx - 8.5, -18, 17, 6);
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(bx - 8.5, 36, 17, 5);

      // Booster Nozzle
      ctx.fillStyle = "#334155";
      ctx.beginPath();
      ctx.moveTo(bx - 6, 56);
      ctx.lineTo(bx + 6, 56);
      ctx.lineTo(bx + 8.5, 65);
      ctx.lineTo(bx - 8.5, 65);
      ctx.closePath();
      ctx.fill();
    });

    // Core L110 + C25 Cryogenic Stage (3D cylindrical lighting)
    const coreG = ctx.createLinearGradient(-15, 0, 15, 0);
    coreG.addColorStop(0, "#cbd5e1");
    coreG.addColorStop(0.38, "#ffffff");
    coreG.addColorStop(1, "#94a3b8");
    ctx.fillStyle = coreG;
    ctx.fillRect(-13.5, -56, 27, 112);

    // Payload Ogive Fairing
    ctx.beginPath();
    ctx.moveTo(-15.5, -54);
    ctx.quadraticCurveTo(-15, -92, 0, -112);
    ctx.quadraticCurveTo(15, -92, 15.5, -54);
    ctx.closePath();
    ctx.fillStyle = coreG;
    ctx.fill();

    // Indian Tricolour Band on Fairing
    ctx.fillStyle = "#ff9933";
    ctx.fillRect(-13.5, -68, 27, 4.5);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-13.5, -63.5, 27, 4.5);
    ctx.fillStyle = "#138808";
    ctx.fillRect(-13.5, -59, 27, 4.5);

    // Interstage Black Collar & Core Engine Bell
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(-13.5, -24, 27, 7);
    ctx.fillStyle = "#475569";
    ctx.beginPath();
    ctx.moveTo(-9, 56);
    ctx.lineTo(9, 56);
    ctx.lineTo(12, 64);
    ctx.lineTo(-12, 64);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  // Authentic ISRO Chandrayaan-3 Vikram Lander
  function drawVikramLander(ctx, x, y, scale = 1, opts = {}) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    if (opts.thruster && opts.thruster > 0) {
      const fl = (32 + Math.sin((opts.t || 0) * 38) * 8) * opts.thruster;
      const tg = ctx.createLinearGradient(0, 26, 0, 26 + fl);
      tg.addColorStop(0, "rgba(255, 250, 220, 0.95)");
      tg.addColorStop(0.5, "rgba(255, 165, 38, 0.65)");
      tg.addColorStop(1, "rgba(255, 100, 0, 0)");
      ctx.fillStyle = tg;
      ctx.beginPath();
      ctx.moveTo(-16, 26);
      ctx.lineTo(16, 26);
      ctx.lineTo(0, 26 + fl);
      ctx.closePath();
      ctx.fill();
    }

    // 4 Shock-Absorbing Landing Legs & Crushable Footpads
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.moveTo(-26, 18);
    ctx.lineTo(-46, 62);
    ctx.moveTo(26, 18);
    ctx.lineTo(46, 62);
    ctx.moveTo(-14, 22);
    ctx.lineTo(-24, 66);
    ctx.moveTo(14, 22);
    ctx.lineTo(24, 66);
    ctx.stroke();

    // Cross struts
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-36, 42);
    ctx.lineTo(-18, 42);
    ctx.moveTo(36, 42);
    ctx.lineTo(18, 42);
    ctx.stroke();

    // Footpads
    ctx.fillStyle = "#f59e0b";
    [-46, -24, 24, 46].forEach((fx) => {
      ctx.beginPath();
      ctx.ellipse(fx, 65, 9, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // Crinkled Gold MLI Octagonal Core Body
    drawGoldFoil(ctx, -34, -24, 68, 48, 8);

    // Side Mounted Photovoltaic Array
    drawSolarPanel(ctx, -28, -16, 20, 32, 3, 4);

    // High-Gain Ka-Band Parabolic Dish Antenna
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.lineTo(0, -37);
    ctx.stroke();
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath();
    ctx.ellipse(0, -39, 13, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Indian National Flag Plaque
    ctx.fillStyle = "#ff9933";
    ctx.fillRect(4, -12, 23, 5.5);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(4, -6.5, 23, 5.5);
    ctx.fillStyle = "#138808";
    ctx.fillRect(4, -1, 23, 5.5);
    ctx.fillStyle = "#1d4ed8";
    ctx.beginPath();
    ctx.arc(15.5, -3.8, 2, 0, Math.PI * 2);
    ctx.fill();

    // Deployed Pragyan Ramp
    if (opts.ramp) {
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(32, 20);
      ctx.lineTo(68, 66);
      ctx.stroke();
    }

    ctx.restore();
  }

  // Authentic 6-Wheel ISRO Pragyan Rover
  function drawPragyanRover(ctx, x, y, scale = 1, opts = {}) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    if (opts.laser) {
      ctx.strokeStyle = "rgba(0, 255, 224, 0.9)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(16, -10);
      ctx.lineTo(42, 16);
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(42, 16, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Tilted Solar Panel Wing
    ctx.save();
    ctx.translate(-8, -14);
    ctx.rotate(-0.62);
    drawSolarPanel(ctx, -18, -8, 36, 16, 4, 2);
    ctx.restore();

    // Gold MLI Warm Electronics Box
    drawGoldFoil(ctx, -18, -12, 36, 17, 4);

    // Stereo Navigation Cameras
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(10, -24, 5, 12);
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(10, -26, 10, 6);
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.arc(18, -23, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Rocker-Bogie Suspension Struts
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-13, 11);
    ctx.lineTo(-6, 2);
    ctx.lineTo(0, 11);
    ctx.moveTo(0, 5);
    ctx.lineTo(13, 11);
    ctx.stroke();

    // 3 Visible Metallic Wheels (6-Wheel Chassis)
    [-13, 0, 13].forEach((wx) => {
      ctx.fillStyle = "#334155";
      ctx.beginPath();
      ctx.arc(wx, 11, 5.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath();
      ctx.arc(wx, 11, 2.1, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  /* -------------------------------------------------------
     5. Photorealistic Planetary Surface Terrain (Moon / Mars)
     ------------------------------------------------------- */
  function drawSurfaceTerrain(ctx, w, h, world = "moon", opts = {}) {
    const horizonY = opts.horizonY || 315;
    const isMars = world === "mars" || world === "marsStorm";
    const isDark = world === "moonNight";

    // Distant Mountain Ridge Layer
    ctx.fillStyle = isMars
      ? "#6b2410"
      : isDark
      ? "#1a2234"
      : "#4b5568";
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, horizonY - 12);
    ctx.quadraticCurveTo(110, horizonY - 46, 230, horizonY - 18);
    ctx.quadraticCurveTo(370, horizonY - 52, 495, horizonY - 22);
    ctx.lineTo(w, horizonY - 34);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Foreground Lit Regolith Slope
    const fg = ctx.createLinearGradient(0, horizonY - 10, 0, h);
    if (isMars) {
      fg.addColorStop(0, "#bd4b21");
      fg.addColorStop(0.55, "#8f3213");
      fg.addColorStop(1, "#521b09");
    } else if (isDark) {
      fg.addColorStop(0, "#334155");
      fg.addColorStop(1, "#0f172a");
    } else {
      fg.addColorStop(0, "#aeb7c7");
      fg.addColorStop(0.55, "#7d879b");
      fg.addColorStop(1, "#495264");
    }
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    ctx.quadraticCurveTo(180, horizonY - 18, 340, horizonY - 2);
    ctx.quadraticCurveTo(490, horizonY - 16, w, horizonY + 4);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Foreshortened Impact Craters with Sunlit Rims & Dark Interior Shadows
    const craters = [
      [108, horizonY + 46, 46, 12],
      [352, horizonY + 64, 58, 15],
      [512, horizonY + 38, 34, 9],
      [226, horizonY + 28, 26, 7]
    ];
    craters.forEach(([cx, cy, rx, ry]) => {
      if (cy > h - 10) return;
      ctx.fillStyle = isMars ? "rgba(68, 18, 6, 0.52)" : "rgba(30, 38, 54, 0.48)";
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isMars ? "rgba(245, 165, 118, 0.4)" : "rgba(235, 242, 255, 0.42)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 1, rx, ry, 0, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    });
  }

  /* -------------------------------------------------------
     6. NASA / ISRO Mission Control Telemetry HUD Overlay
     ------------------------------------------------------- */
  function drawTelemetryHUD(ctx, w, h, opts = {}) {
    const accent = opts.accent || "rgba(56, 189, 248, 0.55)";
    const text = opts.caption || "";

    ctx.save();
    // Subtle Technical Corner Reticles
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.6;
    const m = 10;
    const len = 14;
    // Top-left
    ctx.beginPath();
    ctx.moveTo(m, m + len);
    ctx.lineTo(m, m);
    ctx.lineTo(m + len, m);
    // Top-right
    ctx.moveTo(w - m - len, m);
    ctx.lineTo(w - m, m);
    ctx.lineTo(w - m, m + len);
    // Bottom-left
    ctx.moveTo(m, h - m - len);
    ctx.lineTo(m, h - m);
    ctx.lineTo(m + len, h - m);
    // Bottom-right
    ctx.moveTo(w - m - len, h - m);
    ctx.lineTo(w - m, h - m);
    ctx.lineTo(w - m, h - m - len);
    ctx.stroke();

    if (opts.tag) {
      ctx.fillStyle = "rgba(4, 10, 26, 0.72)";
      roundRectPath(ctx, 18, 16, 152, 22, 6);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = "#93c5fd";
      ctx.font = "700 10px Nunito, monospace";
      ctx.textAlign = "left";
      ctx.fillText(opts.tag, 26, 30);
    }

    if (text) {
      ctx.fillStyle = opts.barBg || "rgba(4, 9, 26, 0.86)";
      roundRectPath(ctx, 18, h - 46, w - 36, 32, 10);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = opts.barColor || "#f8fafc";
      ctx.font = "700 12.5px Nunito, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(text, w / 2, h - 25);
    }
    ctx.restore();
  }

  return {
    seededRandom,
    roundRectPath,
    makeSpectralStars,
    drawDeepSpace,
    drawLensFlare,
    drawSunSDO,
    drawEarthNASA,
    drawMoonLRO,
    drawSaturnRings,
    drawPlanetNASA,
    drawGoldFoil,
    drawSolarPanel,
    drawISROLVM3,
    drawVikramLander,
    drawPragyanRover,
    drawSurfaceTerrain,
    drawTelemetryHUD
  };
})();