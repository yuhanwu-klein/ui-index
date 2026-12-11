// Weather-driven material.
// Every card is a specimen surface that the weather works on, from live readings:
//   damp (humidity, chance of rain)  -> lichen and mould colonies, blue-grey, teal and olive, with rings and spores
//   wet (rain falling, storms)       -> black ink stains creeping in from the edges, with splatter and smoke
//   sun (UV index)                   -> bleaching: colour drains, the surface yellows, and hard sun cracks it
//   cold (below about 40°F)          -> rime: a white haze at the rim and feathered ice crystals growing inward
//   bead (rain chance, saturated air) -> condensation: water beads on the glass, some running down in trails
// Layouts are seeded per surface, so the same card keeps the same colonies and only their growth changes.
(function () {
  const BONE = "#e7e8e3", INK = "#0e1013";
  const PAL = ["#7fa2ad", "#5d8a8f", "#8f9b63", "#b2c6c1", "#3e5d63", "#a7b59a", "#6f8fa6"];
  const clamp = v => Math.max(0, Math.min(1, v));
  const rng = s => { s = (s * 9301 + 49297) % 2147483647 || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const rgba = (h, a) => `rgba(${rgb(h).join(",")},${a.toFixed(3)})`;
  const shade = (h, k) => "#" + rgb(h).map(v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k).toString(16).padStart(2, "0")).join("");

  let grainTile;
  function grain() {
    if (grainTile) return grainTile;
    const c = document.createElement("canvas"); c.width = c.height = 96; const x = c.getContext("2d"), d = x.createImageData(96, 96);
    for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0); return (grainTile = c);
  }
  // An irregular round outline: a circle pushed about by three harmonics.
  function blob(g, x, y, r, R, rough, f = [3, 7, 15]) {
    const n = 56, p = [R() * 7, R() * 7, R() * 7], a = [rough * (.5 + R() * .5), rough * R(), rough * R()];
    g.beginPath();
    for (let i = 0; i <= n; i++) {
      const t = i / n * Math.PI * 2, k = 1 + a[0] * .22 * Math.sin(f[0] * t + p[0]) + a[1] * .14 * Math.sin(f[1] * t + p[1]) + a[2] * .08 * Math.sin(f[2] * t + p[2]);
      const px = x + Math.cos(t) * r * k, py = y + Math.sin(t) * r * k; i ? g.lineTo(px, py) : g.moveTo(px, py);
    }
    g.closePath();
  }
  function colony(g, x, y, r, R, f) {
    const c = PAL[Math.floor(R() * PAL.length)];
    const h = g.createRadialGradient(x, y, r * .5, x, y, r * 1.9); h.addColorStop(0, rgba("#9db8b8", .4 * f)); h.addColorStop(1, rgba("#9db8b8", 0));
    g.fillStyle = h; g.beginPath(); g.arc(x, y, r * 1.9, 0, 7); g.fill();
    g.globalAlpha = .82 * f; g.fillStyle = c; blob(g, x, y, r, R, 1); g.fill();
    g.globalAlpha = .5 * f; g.strokeStyle = shade(c, -.4); g.lineWidth = Math.max(.6, r * .045);
    for (let k = .78; k > .22; k -= .2 + R() * .12) { blob(g, x + (R() - .5) * r * .2, y + (R() - .5) * r * .2, r * k, R, .7); g.stroke(); }
    g.globalAlpha = .75 * f; g.fillStyle = shade(c, .45); blob(g, x + (R() - .5) * r * .2, y + (R() - .5) * r * .2, r * .3, R, .6); g.fill();
    g.globalAlpha = .65 * f; g.fillStyle = "#24302c";
    for (let i = 0, n = Math.round(r / 2.5); i < n; i++) { const a = R() * 7, d = Math.sqrt(R()) * r * .95; g.beginPath(); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, .35 + R() * 1.1, 0, 7); g.fill(); }
    g.globalAlpha = 1;
  }
  // A point that prefers the edges: stains and colonies creep in from the rim, the middle stays mostly clean for the type.
  function edgePoint(R, w, h, inset) {
    if (R() < .3) return [R() * w, R() * h];
    const side = Math.floor(R() * 4), d = Math.pow(R(), 2) * inset;
    return side === 0 ? [R() * w, d] : side === 1 ? [w - d, R() * h] : side === 2 ? [R() * w, h - d] : [d, R() * h];
  }

  // Frost: feathered crystals, each a stem with 60° side branches that branch again, growing in from the rim.
  function crystal(g, x, y, a, L, R, depth) {
    const x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke();
    if (depth <= 0 || L < 3) return;
    for (let t = .25; t < .95; t += .18 + R() * .12) {
      const bx = x + Math.cos(a) * L * t, by = y + Math.sin(a) * L * t, l = L * (1 - t) * (.45 + R() * .25);
      crystal(g, bx, by, a + Math.PI / 3, l, R, depth - 1); crystal(g, bx, by, a - Math.PI / 3, l, R, depth - 1);
    }
  }
  function frost(g, w, h, cold, R) {
    if (cold <= 0) return;
    const e = Math.min(w, h) * (.25 + cold * .3);
    for (const [x0, y0, x1, y1] of [[0, 0, 0, e], [0, h, 0, h - e], [0, 0, e, 0], [w, 0, w - e, 0]]) {
      const lg = g.createLinearGradient(x0, y0, x1, y1); lg.addColorStop(0, `rgba(236,246,255,${(cold * .5).toFixed(3)})`); lg.addColorStop(1, "rgba(236,246,255,0)");
      g.fillStyle = lg; g.fillRect(0, 0, w, h);
    }
    g.strokeStyle = "#f4faff"; g.lineCap = "round";
    for (let i = 0, n = Math.round(3 + cold * (w + h) / 14); i < n; i++) {
      const side = Math.floor(R() * 4), u = R(), x = side === 1 ? w : side === 3 ? 0 : u * w, y = side === 0 ? 0 : side === 2 ? h : u * h;
      const a = [Math.PI / 2, Math.PI, -Math.PI / 2, 0][side] + (R() - .5) * 1.1, L = (6 + R() * 26) * (.5 + cold);
      g.globalAlpha = .45 + R() * .45; g.lineWidth = .5 + R() * .7; crystal(g, x, y, a, L, R, 2);
    }
    g.globalAlpha = 1;
  }
  // Condensation: beads with a dark lower rim, a bright refracted lower edge and a highlight, a few dragging trails.
  function beads(g, w, h, bead, R) {
    if (bead <= 0) return;
    for (let i = 0, n = Math.round(bead * w * h / 260); i < n; i++) {
      const big = R() < .12, r = big ? 2.8 + R() * 3.4 : .6 + R() * 1.9, x = R() * w, y = R() * h, ry = r * (1 + (big ? R() * .25 : 0));
      if (big && R() < .6) {                                     // a trail where it ran
        const L = 14 + R() * 50, tg = g.createLinearGradient(x, y - L, x, y); tg.addColorStop(0, "rgba(255,255,255,0)"); tg.addColorStop(1, "rgba(255,255,255,.16)");
        g.fillStyle = tg; g.fillRect(x - r * .45, y - L, r * .9, L);
      }
      g.fillStyle = "rgba(0,18,40,.22)"; g.beginPath(); g.ellipse(x, y + r * .35, r, ry, 0, 0, 7); g.fill();
      const bg = g.createRadialGradient(x, y - r * .3, r * .1, x, y, r); bg.addColorStop(0, "rgba(255,255,255,.05)"); bg.addColorStop(.75, "rgba(255,255,255,.18)"); bg.addColorStop(1, "rgba(255,255,255,.55)");
      g.fillStyle = bg; g.beginPath(); g.ellipse(x, y, r, ry, 0, 0, 7); g.fill();
      g.fillStyle = "rgba(255,255,255,.9)"; g.beginPath(); g.arc(x - r * .35, y - r * .4, Math.max(.35, r * .22), 0, 7); g.fill();
    }
  }

  // Paint one surface. canvas: the card's canvas.
  // s: { damp, wet, sun, cold, bead, seed, wash, glaze } each 0..1, wash an optional colour smoke.
  // glaze: paint the marks only, on a transparent canvas, over an existing surface; a number sets how strongly
  // the stains show (true = .5). Frost and beads sit on top of the glass at full strength.
  function paint(canvas, s) {
    const dpr = Math.min(2, devicePixelRatio || 1), w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    const g = canvas.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; g.filter = "none";
    const R = rng(s.seed * 7919 + 13), area = w * h / 10000, damp = clamp(s.damp), wet = clamp(s.wet), sun = clamp(s.sun), cold = clamp(s.cold || 0), bead = clamp(s.bead || 0);
    if (s.glaze) g.clearRect(0, 0, w, h); else { g.fillStyle = BONE; g.fillRect(0, 0, w, h); }
    // smoke: an airbrushed haze from one edge, the sky's colour if given, ink when wet
    for (let i = 0; i < 2; i++) {
      const [x, y] = edgePoint(R, w, h, 10), r = Math.max(w, h) * (.35 + R() * .35), col = s.wash || "#3a4148";
      const sm = g.createRadialGradient(x, y, 0, x, y, r); sm.addColorStop(0, rgba(col, (s.wash ? .55 : .16) + wet * .3)); sm.addColorStop(1, rgba(col, 0));
      g.fillStyle = sm; g.fillRect(0, 0, w, h);
    }
    // mould and lichen
    const n = Math.round(area * (.7 + damp * 2.4));          // some growth is always there: it is a living surface
    g.filter = "blur(.4px)";
    for (let i = 0; i < n; i++) {
      const [x, y] = edgePoint(R, w, h, 28), big = R() < .25, r = (big ? 14 + R() * 26 : 3 + R() * 10) * (.6 + damp * .9);
      colony(g, x, y, r, R, .55 + damp * .45);
      for (let j = 0, m = Math.floor(R() * 4 * damp); j < m; j++) { const a = R() * 7, d = r * (1.4 + R()); colony(g, x + Math.cos(a) * d, y + Math.sin(a) * d, r * (.15 + R() * .25), R, .7); }
    }
    // ink
    const k = Math.round(.6 + wet * (1.5 + area * .9));
    for (let i = 0; i < k; i++) {
      // ink sits on the rim, centre just outside the card, so it bites in from the edge and leaves the type alone
      const r = Math.min(h * .38, 8 + R() * 34 * (.5 + wet)), side = Math.floor(R() * 4), o = r * (.15 + R() * .35);
      const x = side === 1 ? w + o : side === 3 ? -o : R() * w, y = side === 0 ? -o : side === 2 ? h + o : R() * h, F = [2, 5, 9 + Math.floor(R() * 4)];
      g.filter = "blur(6px)"; g.globalAlpha = .3; g.fillStyle = INK; blob(g, x, y, r * 1.5, R, 1.4, F); g.fill();      // smoke around it
      g.filter = "blur(1.4px)"; g.globalAlpha = .5; blob(g, x, y, r * 1.12, R, 1.7, F); g.fill();
      g.filter = "blur(.3px)"; g.globalAlpha = .92; blob(g, x, y, r, R, 1.9, F); g.fill();
      for (let j = 0; j < 10 + r; j++) { const a = R() * 7, d = r * (1 + R() * 1.4); g.globalAlpha = .5 + R() * .4; g.beginPath(); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, .3 + R() * 1.4, 0, 7); g.fill(); }
    }
    g.filter = "none"; g.globalAlpha = 1;
    // sun: drain the colour, yellow the ground, wash it out from the bright side, then crack it
    if (sun > 0) {
      g.globalCompositeOperation = s.glaze ? "source-atop" : "saturation"; g.fillStyle = `rgba(128,128,128,${(sun * .85).toFixed(3)})`; g.fillRect(0, 0, w, h);
      if (!s.glaze) { g.globalCompositeOperation = "multiply"; g.fillStyle = rgba("#f2e6c4", sun * .55); g.fillRect(0, 0, w, h); }
      g.globalCompositeOperation = "source-over";
      const b = g.createRadialGradient(w, 0, 0, w, 0, Math.max(w, h) * 1.1); const bw = s.glaze ? .45 : 1; b.addColorStop(0, rgba("#fbf7ec", sun * .75 * bw)); b.addColorStop(1, rgba("#fbf7ec", sun * .15 * bw));   // on glass, a lighter wash keeps the type
      g.fillStyle = b; g.fillRect(0, 0, w, h);
      g.strokeStyle = INK; g.lineWidth = .6;
      for (let i = 0, c = Math.round(Math.max(0, sun - .45) * area * 3); i < c; i++) {
        let [x, y] = edgePoint(R, w, h, 30), a = R() * 7; g.globalAlpha = .18 + R() * .15; g.beginPath(); g.moveTo(x, y);
        for (let j = 0, L = 6 + R() * 14; j < L; j++) { a += (R() - .5) * 1.3; x += Math.cos(a) * 4; y += Math.sin(a) * 4; g.lineTo(x, y); }
        g.stroke();
      }
      g.globalAlpha = 1;
    }
    // print grain
    g.globalCompositeOperation = "overlay"; g.globalAlpha = .18; g.fillStyle = g.createPattern(grain(), "repeat"); g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
    if (s.glaze) { g.globalCompositeOperation = "destination-in"; g.fillStyle = `rgba(0,0,0,${s.glaze === true ? .5 : s.glaze})`; g.fillRect(0, 0, w, h); g.globalCompositeOperation = "source-over"; }
    const R2 = rng(s.seed * 31 + 5);
    frost(g, w, h, cold, R2); beads(g, w, h, bead, R2);
  }
  // Rime alone, for small surfaces such as the hour lens.
  function rime(canvas, cold, seed) {
    const dpr = Math.min(2, devicePixelRatio || 1), w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const g = canvas.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); frost(g, w, h, clamp(cold), rng(seed));
  }

  // Readings -> material. rh %, pp % chance of rain, mm of rain this hour, uv index, code WMO weather code, t °F.
  // heat is not painted here: it melts the hour lens (weather-avant.html).
  function fromWeather({ rh = 60, pp = 0, mm = 0, uv = 0, code = 0, t = 60 }) {
    const rain = code >= 51 && code < 95, storm = code >= 95;
    return { damp: clamp((rh - 45) / 50) * .75 + clamp(pp / 100) * .25 + (rain ? .15 : 0), wet: clamp(mm / 4) * .6 + (rain ? .3 : 0) + (storm ? .55 : 0) + .04, sun: clamp(uv / 10),
      cold: clamp((40 - t) / 28), bead: clamp(clamp(pp / 100) * .6 + (rain ? .45 : 0) + clamp((rh - 80) / 20) * .35), heat: clamp((t - 45) / 40) };
  }
  window.Material = { paint, rime, fromWeather };
})();
