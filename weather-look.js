/* 编年 Chronology · the look every Weather surface shares (home screen, city list, components). Tokens and
   primitives live in weather-look.css. Built from Are.na references (reports/tactile-theme.md).

   1. Flat planes. Each surface is one flat field in the colour of its weather (field / flow): blue on a clear day,
      grey-blue under cloud, slate in rain, navy at night. No glass, blur, gradient or drop shadow; hairlines divide.
   2. Hours are cells. A reading over time is a row of equal square cells, each in that reading's colour on its one
      scale (SC). Colour beyond the field comes only from a reading.
   3. The only shadow is the sun's (sun / cast): big numerals and discs cast one hard shadow away from the sun's real
      azimuth for that place and hour, longer when the sun is low, none at night.
   4. Art, always cropped to a disc: a sculpture of the condition on a flat colour plane in hard sunlight (photo), objects only, no people.
     Behind the phone's head, a fine-art landscape photograph of the same condition fades into the field.
      Small sizes use the flat glyph family instead (glyph), drawn in currentColor. */
(() => {
  const SC = {
    temp:{ lo:-10, hi:110, c:["#5b4bd8", "#3d9be9", "#57d1c9", "#e6d85c", "#f29b3c", "#e0493a"] },   // °F
    rain:{ lo:0, hi:100, c:["#a9c9e6", "#7cc4ff", "#2f6fe0", "#6a3fd1"] },
    wind:{ lo:0, hi:50, c:["#cfe8ff", "#7fd3b5", "#e9d36b", "#e5873f", "#c7413a"] },
    uv:{ lo:0, hi:11, c:["#4caf50", "#e8d84a", "#f39a2e", "#e2453a", "#9b4fd0"] },
    rh:{ lo:0, hi:100, c:["#c8693c", "#e0b25a", "#9ccfb6", "#4aa3c9", "#2c5da8"] } };   // parched terracotta, dry ochre, comfortable sage, humid blue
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
  const fieldOf = (c, day = 1) => { const [t, b] = skyOf(c, day); return mix(t, b, .3); };
  const field = (c, day = 1) => rgba(fieldOf(c, day), 1);                          // the flat plane, as CSS
  const shade = (c, day = 1) => rgba(mix(fieldOf(c, day), [0, 8, 24], .38), 1);    // what the sun's shadow looks like on it
  // ---- coat: the animal's colour. Its hue is the temperature (teal cold … amber hot); the weather sets how bright and how
  // vivid: full colour in sun, washed out by cloud, darker and wetter in rain, almost white in fog and snow, deepest in a
  // storm, dimmer at night. [saturation kept, lightness]
  const COAT = { "sunny":[1, .76], "clear-night":[.6, .68], "partly-cloudy":[.75, .75], "cloudy":[.38, .73], "fog":[.16, .84],
    "drizzle":[.5, .66], "rain":[.5, .6], "snow":[.22, .9], "thunder":[.42, .52] };
  function coat(t, c, day = 1) {
    const [R, G, B] = colorAt("temp", frac("temp", t)).map(v => v / 255), mx = Math.max(R, G, B), mn = Math.min(R, G, B), d = mx - mn;
    const h = !d ? 0 : mx === R ? ((G - B) / d + 6) % 6 : mx === G ? (B - R) / d + 2 : (R - G) / d + 4, s0 = d / (1 - Math.abs(mx + mn - 1) || 1);
    const art = artOf(c, day), [k, L0] = COAT[art] || COAT.cloudy, L = L0 - (!day && art !== "clear-night" ? .08 : 0);
    return `hsl(${r(h * 60)} ${r(Math.min(.85, s0 * k) * 100)}% ${r(L * 100)}%)`;
  }

  // ---- flow: the flat field behind a surface. A new weather's colour eases in; nothing else moves.
  function flow(cv) {
    const g = cv.getContext("2d"); let want = fieldOf(0), col = null, raf = 0;
    const draw = () => { col = col && !STILL ? mix(col, want, .12) : want;
      if (cv.width !== 2) { cv.width = 2; cv.height = 2; }
      g.fillStyle = rgba(col, 1); g.fillRect(0, 0, 2, 2);
      raf = col.some((v, i) => Math.abs(v - want[i]) > .5) ? requestAnimationFrame(draw) : 0; };
    return { sky(c, day = 1) { want = fieldOf(c, day); if (!raf) draw(); } };
  }

  // ---- sun: where the sun stands for a place and moment (degrees; azimuth from north, clockwise). Low-precision
  // solar position, good to a fraction of a degree, which is plenty for a shadow.
  function sun(lat, lon, when = Date.now()) {
    const R = Math.PI / 180, d = +when / 864e5 - 10957.5;                         // days since J2000
    const g = (357.529 + .98560028 * d) * R, q = 280.459 + .98564736 * d;
    const L = (q + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * R, e = (23.439 - 3.6e-7 * d) * R;
    const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), dec = Math.asin(Math.sin(e) * Math.sin(L));
    const H = ((18.697374558 + 24.06570982441908 * d) * 15 + lon) * R - ra, f = lat * R;
    const el = Math.asin(Math.sin(f) * Math.sin(dec) + Math.cos(f) * Math.cos(dec) * Math.cos(H));
    const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(f) - Math.tan(dec) * Math.cos(f)) / R + 180;
    return { az:(az % 360 + 360) % 360, el:el / R };
  }
  // ---- cast: the sun's shadow, map north up. A long hard shadow of stacked offsets for text (CSS text-shadow), one
  // offset copy for a disc (CSS box-shadow). The length is in em of the element casting it.
  function cast(s, colour, { max = .24, box = false } = {}) {
    if (!s || s.el <= 0) return "none";
    const k = Math.min(1, 1 / Math.tan(Math.max(s.el, 6) * Math.PI / 180) / 3.2) * max, a = (s.az + 180) * Math.PI / 180;
    const dx = Math.sin(a), dy = -Math.cos(a);
    if (box) return `${(dx * k).toFixed(3)}em ${(dy * k).toFixed(3)}em 0 ${colour}`;
    const n = Math.max(1, Math.round(k / .008)), out = [];
    for (let i = 1; i <= n; i++) out.push(`${(dx * k * i / n).toFixed(3)}em ${(dy * k * i / n).toFixed(3)}em 0 ${colour}`);
    return out.join(",");
  }
  // ---- lit: the sun's light across a figure (the animal), as a CSS gradient laid over it inside its own mask: bright on the
  // side facing the sun, shaded on the far side, stronger when the sun is low. "none" at night. Its shadow is cast() as a
  // CSS drop-shadow on the figure's wrapper.
  function lit(s) {
    if (!s || s.el <= 0) return "none";
    const k = Math.min(1, 1 / Math.tan(Math.max(s.el, 6) * Math.PI / 180) / 3.2), away = Math.round((s.az + 180) % 360);
    return `linear-gradient(${away}deg, rgba(255,255,255,${(.28 + .3 * k).toFixed(2)}), rgba(255,255,255,0) 42%, rgba(0,10,30,0) 58%, rgba(0,10,30,${(.14 + .22 * k).toFixed(2)}))`;
  }
  const drop = (s, colour, max) => { const c = cast(s, colour, { box:true, max }); return c === "none" ? "none" : `drop-shadow(${c})`; };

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

  // ---- art: per condition, a sculpture photo for the disc (photo-*.jpg) and a landscape for behind the head (land-*.jpg), both Figma-generated.
  const artOf = (c, day = 1) => c <= 1 ? (day ? "sunny" : "clear-night") : c === 2 ? (day ? "partly-cloudy" : "clear-night") : c === 3 ? "cloudy" : c <= 48 ? "fog" : c <= 57 ? "drizzle"
    : (c >= 71 && c <= 77) || c === 85 || c === 86 ? "snow" : c >= 95 ? "thunder" : "rain";
  const photo = (c, day = 1) => `photo-${artOf(c, day)}.jpg`;
  const land = (c, day = 1) => `land-${artOf(c, day)}.jpg`;
  // a city's animal, drawn as a silhouette mask (beast-*.png): "" where there is none. Its posture is the temperature (°F):
  // below 50 it curls up or puffs out against the cold (-cold), from 80 it sprawls or pants in the heat (-hot), between it is itself.
  // At night (asleep) it sleeps whatever the temperature (-sleep): stretched out, head on its paws, or a bird's head tucked in.
  const BEASTS = [["London", "lion"], ["Tokyo", "akita"], ["Dubai", "falcon"], ["Reykjavík", "puffin"], ["Los Angeles", "bear"]];
  const posture = t => t == null ? "" : t < 50 ? "-cold" : t >= 80 ? "-hot" : "";
  // which footprint it leaves (weather-look.css [data-track]): "" where there is no animal
  const track = name => ({ lion:"paw", akita:"paw", bear:"bear", falcon:"talon", puffin:"web" })[(BEASTS.find(([n]) => (name || "").startsWith(n)) || [])[1]] || "";
  const beast = (name, t, asleep) => { const b = BEASTS.find(([n]) => (name || "").startsWith(n)); return b ? `beast-${b[1]}${asleep ? "-sleep" : posture(t)}.png` : ""; };
  // the same animal face on, peeking over a ledge (peek-*.png), for the agent; any case or accent, as typed
  const plain = x => (x || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();   // "Reykjavik" finds Reykjavík
  const peek = name => { const w = plain(name), b = BEASTS.find(([n]) => w.startsWith(plain(n))); return b ? `peek-${b[1]}.png` : ""; };
  // how the animal moves with its weather (weather-look.css .beast[data-mood]): storm, snow, rain, fog, wind (15 mph and up),
  // sun (a clear or mostly clear day), otherwise calm
  const mood = (c, day, ws = 0) => c >= 95 ? "storm" : (c >= 71 && c <= 77) || c === 85 || c === 86 ? "snow" : c >= 51 && c <= 82 ? "rain"
    : c === 45 || c === 48 ? "fog" : ws >= 15 ? "wind" : day && c <= 1 ? "sun" : "calm";

  // ---- cells: a row of equal hour cells, coloured on one reading's scale. `now` (index) is outlined.
  const cells = (k, vals, now = -1) => vals.map((v, i) => `<i class="cell${i === now ? " now" : ""}" style="background:${v == null ? "transparent" : color(k, v)}"></i>`).join("");

  window.Look = { SC, frac, color, ramp, flow, field, shade, coat, sun, cast, lit, drop, cells, glyph, iconOf, photo, land, beast, peek, track, mood, STILL };
})();
