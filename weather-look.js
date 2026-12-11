/* 触感 Tactile · the look every Weather surface shares (home screen, city list, components).

   1. Colour comes only from a reading. Each quantity has one scale (SC); the same scale draws the map legend,
      the forecast range bars and the surfaces. Nothing is coloured for decoration.
   2. Surfaces are a slow mesh of that colour (flow): soft blobs that drift and breathe along the scale, and ease
      to new colours when the reading changes. Night deepens the base.
   3. Type and glyphs are white. Glyphs are one flat family (glyph), no faces, no colour of their own.
   4. Panels on a surface are neutral glass; controls are white glass.
   5. The weather wears every surface (weather-material.js), at one strength: GLAZE. */
(() => {
  const SC = {
    temp:{ lo:-10, hi:110, c:["#5b4bd8", "#3d9be9", "#57d1c9", "#e6d85c", "#f29b3c", "#e0493a"] },   // °F
    rain:{ lo:0, hi:100, c:["#a9c9e6", "#7cc4ff", "#2f6fe0", "#6a3fd1"] },
    wind:{ lo:0, hi:50, c:["#cfe8ff", "#7fd3b5", "#e9d36b", "#e5873f", "#c7413a"] },
    uv:{ lo:0, hi:11, c:["#4caf50", "#e8d84a", "#f39a2e", "#e2453a", "#9b4fd0"] },
    rh:{ lo:0, hi:100, c:["#e8d9a8", "#9ccfb6", "#4aa3c9", "#2c5da8"] } };
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), r = Math.round;
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
  const rgba = (c, a) => `rgba(${c.map(v => r(v)).join(",")},${a})`;
  const frac = (k, v) => clamp((v - SC[k].lo) / (SC[k].hi - SC[k].lo));
  const colorAt = (k, f) => { const s = SC[k].c, x = clamp(f) * (s.length - 1), i = Math.min(s.length - 2, Math.floor(x)); return mix(hex(s[i]), hex(s[i + 1]), x - i); };
  const color = (k, v, a = 1) => rgba(colorAt(k, frac(k, v)), a);   // a reading's colour, as CSS
  const ramp = k => `linear-gradient(0deg,${SC[k].c.join(",")})`;
  const STILL = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const GLAZE = .3;

  // The scales are tuned for legends; under a surface they are pushed to full, glowing colour at a set lightness.
  function glow(c, L) {
    const [R, G, B] = c.map(x => x / 255), mx = Math.max(R, G, B), mn = Math.min(R, G, B), d = mx - mn;
    const h = d === 0 ? 0 : mx === R ? ((G - B) / d + 6) % 6 : mx === G ? (B - R) / d + 2 : (R - G) / d + 4;
    const S = d === 0 ? 0 : Math.max(.78, d / (1 - Math.abs(mx + mn - 1))), q = (1 - Math.abs(2 * L - 1)) * S, X = q * (1 - Math.abs(h % 2 - 1)), m0 = L - q / 2;
    return [[q, X, 0], [X, q, 0], [0, q, X], [0, X, q], [X, 0, q], [q, 0, X]][Math.floor(h) % 6].map(v => (v + m0) * 255);
  }

  // ---- flow: one animation loop for every mesh on the page; a mesh whose canvas has left the page is dropped.
  const BLOBS = [[.25, .32, .8, 11, 0, 0, .46], [.9, .12, .6, 14, 2, -.3, .38], [.75, .98, .7, 12, 4, .3, .38], [.05, .92, .5, 17, 1, .14, .42]];   // x, y, radius, period s, phase, step along the scale, lightness
  const meshes = new Set(); let looping = false;
  function loop(now) {
    meshes.forEach(m => m.cv.isConnected ? m.draw(now) : meshes.delete(m));
    looping = meshes.size > 0 && !STILL; if (looping) requestAnimationFrame(loop);
  }
  function flow(cv, { flip = [0, 0], scale = 4 } = {}) {
    const g = cv.getContext("2d"); let want = { k:"temp", f:.55, night:false }, cols = null;
    const m = { cv,
      tint(k, v, night = false) { want = { k, f:frac(k, v), night }; meshes.add(m);
        if (STILL) m.draw(0); else if (!looping) { looping = true; requestAnimationFrame(loop); } },
      draw(now) {
        const t = STILL ? 0 : now / 1000, { k, f, night } = want, cw = Math.ceil(cv.clientWidth / scale) || 1, ch = Math.ceil(cv.clientHeight / scale) || 1;
        if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
        const goal = [glow(colorAt(k, f), night ? .12 : .2), ...BLOBS.map(b => glow(colorAt(k, f + b[5] + Math.sin(t * Math.PI / b[3] + b[4]) * .08), b[6] * (night ? .8 : 1)))];
        cols = goal.map((c, i) => cols && !STILL ? mix(cols[i], c, .05) : c);
        const M = Math.max(cw, ch);
        g.globalCompositeOperation = "source-over"; g.fillStyle = rgba(cols[0], 1); g.fillRect(0, 0, cw, ch);
        BLOBS.forEach(([x, y, rad, p, ph], i) => {
          x = flip[0] ? 1 - x : x; y = flip[1] ? 1 - y : y;
          const cx = (x + Math.sin(t * 2 * Math.PI / p + ph) * .14) * cw, cy = (y + Math.cos(t * 2 * Math.PI / (p * 1.3) + ph) * .14) * ch;
          const gr = g.createRadialGradient(cx, cy, 0, cx, cy, rad * M * (1 + Math.sin(t * 4 / p + ph) * .1));
          gr.addColorStop(0, rgba(cols[i + 1], .95)); gr.addColorStop(.55, rgba(cols[i + 1], .45)); gr.addColorStop(1, rgba(cols[i + 1], 0));
          g.globalCompositeOperation = i ? "screen" : "source-over"; g.fillStyle = gr; g.fillRect(0, 0, cw, ch);   // overlaps brighten instead of going muddy
        });
        g.globalCompositeOperation = "source-over";
        const v = g.createRadialGradient(cw / 2, ch * .45, M * .2, cw / 2, ch * .45, M * .8);   // keeps white type legible on the bright colours
        const lum = cols.slice(1).reduce((n, [R, G2, B]) => n + (.2126 * R + .7152 * G2 + .0722 * B) / 255, 0) / BLOBS.length, dim = Math.max(0, lum - .4) * 1.5;   // pale colours get a deeper scrim
        v.addColorStop(0, `rgba(6,10,24,${(.08 + dim).toFixed(3)})`); v.addColorStop(1, `rgba(6,10,24,${(.34 + dim).toFixed(3)})`);
        g.fillStyle = v; g.fillRect(0, 0, cw, ch);
      } };
    return m;
  }

  // ---- glyphs: one flat white family, 26 × 26.
  const CLOUD = "M7 20h12.5a4.5 4.5 0 0 0 .5-9 6 6 0 0 0-11.5 1.6A3.7 3.7 0 0 0 7 20Z", HIGH = `<path d="${CLOUD}" transform="translate(0 -3)" fill="#fff"/>`;
  const G = {
    sun:'<circle cx="13" cy="13" r="5.2" fill="#fff"/><path d="M13 2.5v2.4M13 21.1v2.4M2.5 13h2.4M21.1 13h2.4M5.6 5.6l1.7 1.7M18.7 18.7l1.7 1.7M5.6 20.4l1.7-1.7M18.7 7.3l1.7-1.7" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>',
    moon:'<path d="M15 4.5a8.5 8.5 0 1 0 7 13A7.2 7.2 0 0 1 15 4.5Z" fill="#fff"/>',
    partly:'<circle cx="10" cy="10" r="4.4" fill="#fff" fill-opacity=".85"/><path d="M10 1.8v1.9M1.8 10h1.9M4.2 4.2l1.3 1.3M15.8 4.2l-1.3 1.3" stroke="#fff" stroke-opacity=".85" stroke-width="1.6" stroke-linecap="round"/><path d="M8.5 22.5h11a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.5 1.4 3.3 3.3 0 0 0-.9 6.6Z" fill="#fff"/>',
    "partly-night":'<path d="M10.5 3a6 6 0 1 0 5 9.3A5 5 0 0 1 10.5 3Z" fill="#fff" fill-opacity=".85"/><path d="M8.5 22.5h11a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.5 1.4 3.3 3.3 0 0 0-.9 6.6Z" fill="#fff"/>',
    cloud:`<path d="${CLOUD}" fill="#fff"/>`,
    fog:'<path d="M5 10h16M3.5 14h19M6 18h14" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/>',
    drizzle:HIGH + '<g fill="#fff"><circle cx="9.5" cy="21.5" r="1"/><circle cx="13.5" cy="22.5" r="1"/><circle cx="17.5" cy="21.5" r="1"/></g>',
    rain:HIGH + '<path d="M9.5 20.5l-1 3M13.5 20.5l-1 3M17.5 20.5l-1 3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>',
    snow:HIGH + '<g fill="#fff"><circle cx="9.5" cy="21.5" r="1.2"/><circle cx="13.5" cy="23" r="1.2"/><circle cx="17.5" cy="21.5" r="1.2"/></g>',
    thunder:HIGH + '<path d="M13.5 17.5 10.8 22h3l-1.6 3.6" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' };
  const iconOf = (c, day = 1) => c <= 1 ? (day ? "sun" : "moon") : c === 2 ? (day ? "partly" : "partly-night") : c === 3 ? "cloud" : c <= 48 ? "fog" : c <= 57 ? "drizzle"
    : (c >= 71 && c <= 77) || c === 85 || c === 86 ? "snow" : c >= 95 ? "thunder" : "rain";
  const glyph = (c, day = 1, size = 26) => `<svg width="${size}" height="${size}" viewBox="0 0 26 26" aria-hidden="true">${G[iconOf(c, day)]}</svg>`;

  window.Look = { SC, frac, color, ramp, flow, glyph, iconOf, GLAZE, STILL };
})();
