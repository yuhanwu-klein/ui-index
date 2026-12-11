/* 触感 Tactile · the look every Weather surface shares (home screen, city list, components). Tokens and
   primitives live in weather-look.css.

   1. Apple Weather's own tones. Every surface sits on the sky of its weather (flow / sky): blue on a clear day,
      grey-blue under cloud, slate in rain, navy at night. The sky drifts slowly. White type; panels are blue-tinted glass.
   2. Colour beyond the sky comes only from a reading: each quantity has one scale (SC), drawn saturated in legends
      and range bars, as Apple Weather does.
   3. Art, always cropped to a disc: a flash-lit still-life photo of the condition (photo), objects only, no people, held still.
      Small sizes use the flat glyph family instead (glyph), drawn in currentColor.
   4. No wear on the panels. Only the tactile behaviours stay: the lens melts and frosts, the knob drips, the tube sloshes. */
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

  // ---- sky: Apple Weather's backgrounds, top to bottom, by condition; night is its own darker pair.
  const SKY = {
    "sunny":["#2f6fc0", "#76b0e8"], "clear-night":["#0b1530", "#2c3d6b"], "partly-cloudy":["#4677b0", "#8fb4d9"],
    "cloudy":["#5b6e86", "#93a3b6", "#1d2531", "#3b4655"], "fog":["#6c7986", "#9aa5b0", "#262d36", "#48525d"],
    "drizzle":["#4f6278", "#8496aa", "#18212d", "#36434f"], "rain":["#40536a", "#71849a", "#121a25", "#2e3a48"],
    "snow":["#62809f", "#a2b5ca", "#22304a", "#4a5a72"], "thunder":["#2c3046", "#55586f", "#101120", "#2a2b40"] };
  const skyOf = (c, day = 1) => { const p = SKY[artOf(c, day)]; return (day || p.length < 4 ? p.slice(0, 2) : p.slice(2)).map(hex); };
  const sky = (c, day = 1) => { const [t, b] = skyOf(c, day); return `linear-gradient(180deg,${rgba(t, 1)},${rgba(b, 1)})`; };

  // ---- flow: the sky, drifting. Soft lighter and darker blobs wander over the gradient; a new sky eases in.
  // One animation loop serves every sky on the page; a sky whose canvas has left the page is dropped.
  const BLOBS = [[.25, .3, .8, 11, 0, .1], [.9, .15, .6, 14, 2, -.1], [.75, .95, .7, 12, 4, .08], [.05, .9, .5, 17, 1, -.08]];   // x, y, radius, period s, phase, lighter (+) or darker (-)
  const meshes = new Set(); let looping = false;
  function loop(now) {
    meshes.forEach(m => m.cv.isConnected ? m.draw(now) : meshes.delete(m));
    looping = meshes.size > 0 && !STILL; if (looping) requestAnimationFrame(loop);
  }
  function flow(cv, { flip = [0, 0], scale = 4 } = {}) {
    const g = cv.getContext("2d"); let want = skyOf(0), cols = null;
    const m = { cv,
      sky(c, day = 1) { want = skyOf(c, day); meshes.add(m);
        if (STILL) m.draw(0); else if (!looping) { looping = true; requestAnimationFrame(loop); } },
      draw(now) {
        const t = STILL ? 0 : now / 1000, cw = Math.ceil(cv.clientWidth / scale) || 1, ch = Math.ceil(cv.clientHeight / scale) || 1;
        if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
        cols = want.map((c, i) => cols && !STILL ? mix(cols[i], c, .05) : c);
        const [top, bot] = cols, M = Math.max(cw, ch), base = g.createLinearGradient(0, 0, 0, ch);
        base.addColorStop(0, rgba(top, 1)); base.addColorStop(1, rgba(bot, 1)); g.fillStyle = base; g.fillRect(0, 0, cw, ch);
        BLOBS.forEach(([x, y, rad, p, ph, lift]) => {
          x = flip[0] ? 1 - x : x; y = flip[1] ? 1 - y : y;
          const cx = (x + Math.sin(t * 2 * Math.PI / p + ph) * .14) * cw, cy = (y + Math.cos(t * 2 * Math.PI / (p * 1.3) + ph) * .14) * ch;
          const c = mix(mix(top, bot, y), lift > 0 ? [255, 255, 255] : [0, 0, 0], Math.abs(lift));
          const gr = g.createRadialGradient(cx, cy, 0, cx, cy, rad * M * (1 + Math.sin(t * 4 / p + ph) * .1));
          gr.addColorStop(0, rgba(c, .7)); gr.addColorStop(1, rgba(c, 0)); g.fillStyle = gr; g.fillRect(0, 0, cw, ch);
        });
      } };
    return m;
  }

  // ---- glyphs: one flat family in currentColor, 26 × 26.
  const CLOUD = "M7 20h12.5a4.5 4.5 0 0 0 .5-9 6 6 0 0 0-11.5 1.6A3.7 3.7 0 0 0 7 20Z", HIGH = `<path d="${CLOUD}" transform="translate(0 -3)" fill="currentColor"/>`;
  const G = {
    sun:'<circle cx="13" cy="13" r="5.2" fill="currentColor"/><path d="M13 2.5v2.4M13 21.1v2.4M2.5 13h2.4M21.1 13h2.4M5.6 5.6l1.7 1.7M18.7 18.7l1.7 1.7M5.6 20.4l1.7-1.7M18.7 7.3l1.7-1.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    moon:'<path d="M15 4.5a8.5 8.5 0 1 0 7 13A7.2 7.2 0 0 1 15 4.5Z" fill="currentColor"/>',
    partly:'<circle cx="10" cy="10" r="4.4" fill="currentColor" fill-opacity=".85"/><path d="M10 1.8v1.9M1.8 10h1.9M4.2 4.2l1.3 1.3M15.8 4.2l-1.3 1.3" stroke="currentColor" stroke-opacity=".85" stroke-width="1.6" stroke-linecap="round"/><path d="M8.5 22.5h11a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.5 1.4 3.3 3.3 0 0 0-.9 6.6Z" fill="currentColor"/>',
    "partly-night":'<path d="M10.5 3a6 6 0 1 0 5 9.3A5 5 0 0 1 10.5 3Z" fill="currentColor" fill-opacity=".85"/><path d="M8.5 22.5h11a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.5 1.4 3.3 3.3 0 0 0-.9 6.6Z" fill="currentColor"/>',
    cloud:`<path d="${CLOUD}" fill="currentColor"/>`,
    fog:'<path d="M5 10h16M3.5 14h19M6 18h14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
    drizzle:HIGH + '<g fill="currentColor"><circle cx="9.5" cy="21.5" r="1"/><circle cx="13.5" cy="22.5" r="1"/><circle cx="17.5" cy="21.5" r="1"/></g>',
    rain:HIGH + '<path d="M9.5 20.5l-1 3M13.5 20.5l-1 3M17.5 20.5l-1 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    snow:HIGH + '<g fill="currentColor"><circle cx="9.5" cy="21.5" r="1.2"/><circle cx="13.5" cy="23" r="1.2"/><circle cx="17.5" cy="21.5" r="1.2"/></g>',
    thunder:HIGH + '<path d="M13.5 17.5 10.8 22h3l-1.6 3.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' };
  const iconOf = (c, day = 1) => c <= 1 ? (day ? "sun" : "moon") : c === 2 ? (day ? "partly" : "partly-night") : c === 3 ? "cloud" : c <= 48 ? "fog" : c <= 57 ? "drizzle"
    : (c >= 71 && c <= 77) || c === 85 || c === 86 ? "snow" : c >= 95 ? "thunder" : "rain";
  const glyph = (c, day = 1, size = 26) => `<svg width="${size}" height="${size}" viewBox="0 0 26 26" aria-hidden="true">${G[iconOf(c, day)]}</svg>`;

  // ---- art: one still-life photo per condition (Figma-generated, photo-*.jpg), shown as discs.
  const artOf = (c, day = 1) => c <= 1 ? (day ? "sunny" : "clear-night") : c === 2 ? (day ? "partly-cloudy" : "clear-night") : c === 3 ? "cloudy" : c <= 48 ? "fog" : c <= 57 ? "drizzle"
    : (c >= 71 && c <= 77) || c === 85 || c === 86 ? "snow" : c >= 95 ? "thunder" : "rain";
  const photo = (c, day = 1) => `photo-${artOf(c, day)}.jpg`;

  window.Look = { SC, frac, color, ramp, flow, sky, glyph, iconOf, photo, STILL };
})();
