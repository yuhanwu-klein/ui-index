# Weather: hourly and 10-day panels

**Conclusion:** keep Apple Weather's structure and every number. Make the panels strange in two places only: the icons and the shape the data draws. Icons become the same linocut characters as the header. The hourly temperatures sit on a hand-cut thread whose height follows the temperature. The 10-day bars become cream-edged stickers in the illustration palette. A blinking eye marks today's current temperature. Only one thing per panel moves, and nothing moves when the system asks for reduced motion.

Research date: 10 Dec 2026. All images were read directly through the Are.na public API (channel contents). The block search endpoint returned 403, so only channel search and channel contents were used.

## Cases

| # | Case | Are.na channel | What the source shows | Link |
|---|---|---|---|---|
| 1 | W.E.B. Du Bois, *City and Rural Population, 1890* | data humanism | A population count drawn as a spiral: strange shape, but every value is labelled | https://www.are.na/channel/data-humanism-eo1cyiqndv8 |
| 2 | W.E.B. Du Bois, *Valuation of Town and City Property* | data humanism | One thick hand-drawn line carries the trend; the axis labels carry the exact values | same |
| 3 | Giorgia Lupi, *Dear Data* postcards | data humanism | Hand-drawn glyphs encode data, and every card ships with a legend | same |
| 4 | Gas tank with a smile, lemon with a face, faces in shrubs | anything could be a mascot | Ordinary objects become characters by adding two eyes and a mouth, and nothing else | https://www.are.na/channel/anything-could-be-a-mascot |
| 5 | Student weather app "week six" | Submissions – Weather App | A dressed character stands in for the conditions; the numbers stay in a plain list | https://www.are.na/channel/submissions-weather-app (source: week-six-nathan.glitch.me) |
| 6 | Student weather app, PDF | Submissions – Weather App | Temperature shown as a fill height inside a tall column | same |
| 7 | Student weather app "Hello!" | Submissions – Weather App | Weather as round vessels filling like water; oversized numerals stay legible | same (source: weather-sian.glitch.me) |
| 8 | Weather widget board | Weather Widgets | Every widget, odd or plain, keeps time, icon and temperature in a fixed column order | https://www.are.na/channel/weather-widgets |

The [RE] Weather Interfaces and Ko-ta Shouji Tokyo Forecast boards were reviewed. They hold aviation consoles and sky photographs, so they were not used.

## Shared patterns

1. **Strange form, plain numbers.** The odd shape shows the trend, and the exact value is always printed as text. (Cases 1, 2, 3, 6)
2. **Two eyes make anything a character.** Faces are added to existing shapes; the shapes themselves are not redrawn. (Case 4, and the header characters)
3. **One character per condition, repeated.** Weather apps with a character reuse it as the icon. (Cases 5, 7)
4. **The column order never changes.** Time, then icon, then temperature, in every widget. (Case 8)
5. *Anecdote:* a vessel filling with liquid stands in for temperature or rain. (Case 7 only)

## Adopt / adapt / reject

| Source structure | From | What this page does | Why |
|---|---|---|---|
| Strange line, printed values | 1, 2 | **Adopt.** The hourly temperatures sit on a cream hand-cut thread, and each number rides its own point | The trend reads at a glance and the value stays exact |
| Glyph plus legend | 3 | **Adapt.** No legend: each glyph is the same character as the header, so the header teaches it | Weather icons are a learned convention; a legend would be noise |
| Faces on objects | 4 | **Adapt.** Only today's bar gets an eye, at the current temperature | One focal point. An eye on every row would compete with the numbers |
| Character as icon | 5, 7 | **Adopt.** Still stickers in both panels; the hourly "Now" sticker is the animated one | Consistent iconography; motion only where the information is live |
| Fixed column order | 8 | **Adopt.** Time, icon, temperature; day, icon, low, bar, high | Scanning relies on it |
| Vessel filling up | 7 | **Reject** | It needs taller rows and adds no information the bar lacks |
| A face on every bar | 4 | **Reject** | Ten faces turn data into decoration and slow scanning |

## Rules applied (general practice unless a case is cited)

- Exact temperatures are always text (pattern 1).
- At most one animated element per panel. With `prefers-reduced-motion`, still images replace every GIF and the eye stops blinking.
- Every icon has the condition as alt text.
- Bar colours follow temperature, like the stock app, using the illustration palette from cobalt to vermilion.
- Card size, padding, order and glass treatment are unchanged.

## Checked

See the final message of the session for the browser check.

## Update, same day: rolled back

The full redesign was too visible and split the panels from the rest of the stock-looking app, so it was rolled back.

What ships instead:

- The panels keep the original layout, icons, thin range bars and colours.
- The only addition is a 3 px pupil in today's "now" dot on the range bar. It blinks every 5 s, echoing the eye on the hourly "Now" icon, and it stops under reduced motion.
- The still stickers (`weather-*.png`) remain only as the reduced-motion stand-in for the header GIF.

Rule going forward: changes to the panels must pass a glance test, meaning they read as the stock app until looked at closely. The character style stays in the header.

## Round 3: colour and motion, kept light (10 Dec 2026)

Sources were read through the Are.na channel contents API.

| Channel | Source confirms | What the page takes from it |
|---|---|---|
| [Risograph](https://www.are.na/channel/risograph-vxdnx8ixnsg) (ink colour charts, Secret Riso Club basics) | Riso prints in a few flat spot inks, and layers are often slightly misregistered | Range bars mixed from named light Riso inks (Cornflower to Fluorescent Pink), with a 1 px pink misregistration ghost |
| [Four Colors](https://www.are.na/channel/four-colors-iehtg_ylera) (iPod silhouettes, Motorola Pebl, Fujifilm Z20fd) | One object, recoloured flat per state | The selected hour's pill is tinted with that hour's temperature ink |
| [Four Colors](https://www.are.na/channel/four-colors-iehtg_ylera), "Eyeball Bendables" | Eyes on objects made strange by moving on their own | The pupil on the "Now" icon follows the finger or pointer |
| [digital / ui / micro interactions](https://www.are.na/channel/digital-ui-micro-interactions), [Interfaces • Motion](https://www.are.na/channel/interfaces-motion) | Small state changes morph in place rather than cutting | The temperature rolls to its new value; hats drop in and scarves wrap on |
| [Submissions – Weather App](https://www.are.na/channel/submissions-weather-app) ("week six") | A dressed character stands in for "what to wear" | Tap an hour: the header shows that hour, and the character wears clothes for it |

Clothing ladder, matching the `wear()` copy:

- 80° and above: sun hat.
- 68–79°: nothing.
- 55–67°: scarf.
- Below 55°: scarf and beanie.
- Below 45°: the character also shivers.
- Rain, drizzle or storm: umbrella.

Interaction rules, from general practice:

- Hours are real buttons with `aria-pressed` and a spoken label.
- The selected state is visible (tinted pill), and the line under the character reads "At 3PM".
- Tapping Now, or the same hour again, returns to the present.
- Under reduced motion, nothing shivers, rolls or drops, and the eye stays still.

## Round 4: medium change, native look (10 Dec 2026)

The dress-up overlay was removed. Pasting clothes onto bobbing GIF characters could not be placed reliably.

The user chose the two "medium" directions from `reports/arena-directions.html`, in native iOS style.

| Source (Are.na) | What it confirms | What the page does |
|---|---|---|
| [If the Moon Were Only 1 Pixel](https://www.are.na/block/1350803), Josh Worth | Distance at true scale, felt by scrolling | Hourly is a dial of every forecast hour at a fixed 52 px per hour. Tapping a day in the 10-day list travels the dial there. |
| [Tower of the Winds](https://www.are.na/block/11444899) | Octagonal tower with a wind vane, eight carved winds and sundials | Sundial ruler under the hours (quarter-hour ticks, longer every 6 h, day name at midnight). New Wind card with a vane, named after the eight winds (for example "Zephyros, the west wind"). |

Interaction rules:

- **What drives the header.** The hour under the centre lens drives the header: the temperature rolls, the character changes, and the H/L line reads "Tomorrow 2PM · +25 h" with a Now capsule to return.
- **Lens tint.** The lens takes the Riso tint of that hour's temperature.
- **Drum effect.** Hours bow away from the lens like a drum face: they get smaller, dimmer and drop slightly.
- **Past hours.** The last four hours sit dimmed to the left of Now.
- **Wind vane.** The needle is a damped spring and hunts around its heading in proportion to how much gusts exceed the mean wind.
- **Input.** Touch scroll with snapping, mouse drag, the wheel (one hour per notch) and arrow keys (Home returns to Now) all work.
- **Reduced motion.** No drum curve, no smooth travel and no needle physics.

## Round 5: one animation family, instrument details (10 Dec 2026)

**Animations.** All nine GIFs were regenerated from one sheet (gpt-image-2.5-sunburst, Figma node 4:2), so they share drawing, palette and motion.

- **Drawing.** Each one is built from flat geometric shapes in linocut texture, with two dot eyes.
- **Motion.** One rule for every symbol: a 48-frame loop at 80 ms, a rise and a breath drawn on twos, and the same blink on frames 40–42.
- **What was removed.** Spinning sun rays and code-drawn rain, snow and lightning are gone. The weather is in the shapes themselves.
- **Rim.** Only dark shapes get a cream rim, so they read on the photo.

**Structure.** The cards got an instrument-panel pass while keeping Apple's glass, so they read like an instrument panel (Braun-style single index colour, general practice):

- uniform 16 px corners;
- one orange index colour on the dial's centre needle and the vane's arrowhead;
- mono spec labels giving the measurement height of the data, "AT 10 M · MPH" and "AT 2 M · °F" (Open-Meteo's `wind_*_10m`, `temperature_2m`);
- tabular figures;
- 10° scale ticks on every range bar.

## Round 6: saturated glass characters (10 Dec 2026)

The same nine symbols (Figma node 4:2) were re-rendered as tinted glass; no new generation was needed.

- **Colour.** HSV saturation is raised 1.7× and fills are 88% opaque.
- **Glass light.** A bright inner rim catches light on the upper-left edge and a faint shade sits on the lower-right. A soft top sheen and a white hairline edge replace the old cream rim. Eyes stay solid.
- **Format.** The animation is animated WebP at 184 px with real alpha, replacing the GIFs (GIF alpha is on/off only). It keeps the same 48-frame loop and blink.
- **Frosted backdrop.** In the page, a `.frost` layer under each character blurs, saturates and brightens the photo behind it, masked by the character's own animated silhouette.
- **Reduced motion.** It uses the still PNG for both the image and the mask.

**Follow-up, same day: less grey.**
- **Characters.** Lightness is lifted with a 0.7 gamma on HSV value (the black eyes are excluded), and fills are now 94% opaque.
- **Frost.** The frost brightens its backdrop 1.8× (was 1.45×).
- **Photo.** The header photo is less muted: brightness .6 (was .5), saturation 1.05 (was .7).

**Follow-up, same day: full saturation.** The characters are pushed as far as they go:

- **Character colours.** Every colour fill is set to 100% HSV saturation and brightened (V × 1.25 + 28), cream becomes clean white, and fills are 97% opaque.
- **Page treatment.** The page adds `saturate(1.3) contrast(1.08)` plus a soft drop shadow, so the character lifts off the photo.

**Follow-up, same day: deep, not pale.** Lifting brightness made the characters look washed out, so the colours were rebalanced.

- **Saturation.** Every colour keeps 100% saturation.
- **Depth.** Fills keep their original depth (V × .96), and cream stays warm.
- **Highlights.** The white sheen, rim highlight and edge are cut back (sheen 22, rim .5, edge .3), and fills are fully opaque.
- **Page filter.** The page filter is now `saturate(1.35) contrast(1.15) brightness(.97)`.

**Follow-up, same day: a stronger swell on the dial.**

- **One redrawn ruler.** The per-hour ticks became a single SVG ruler, redrawn as the dial turns. Tick length follows a bell curve centred on the lens (σ = 20% of the card width).
- **Tick lengths.** Quarter ticks run 3 → 12 px and hour ticks 6 → 21 px (9 → 24 px every six hours). Ticks also brighten and thicken toward the centre.
- **Midnight.** Midnight keeps its full line and day name.
- **Drum curve.** The hour columns now drop 10 px (was 7) and shrink 15% (was 10%) at the edges.

**Follow-up, same day: the hours on a hill.** Following the user's sketch, the hour columns now drop by 44 × (1 − e^−(d/2.2)²) px, where d is the distance from the lens in hours.

- **Drop by distance.** Columns sit level under the lens, have fallen about 8 px one hour out and about 25 px two hours out, and settle about 37–44 px lower at the edges.
- **Extra room.** The dial gained 40 px of bottom room for the drop.

**Follow-up, same day: dark fills disappeared on the photo.** The slate cloud on the green landscape had almost no contrast. Coloured fills now have a brightness floor of 80% (HSV V ≥ 205), so slate becomes a bright cyan-teal and cobalt a bright blue. Saturation stays full, and the black eyes are untouched.

## Round 7: kinetic, taken-apart animation (10 Dec 2026)

The motion was made more abstract and odd, with no new image generation. Each symbol is split into its geometric pieces: first by colour class, then by connectivity, with specks merged into their neighbour. Every piece then moves under one shared rule, like an exploded drawing that keeps reassembling.

**Loop.** 48 frames at 80 ms, on twos.

1. **Frames 0–13, rest.** The eyes glance left and right.
2. **Frames 14–22, burst.** Pieces fly outward from the centre with an overshoot, staggered in three groups:
   - warm small pieces (sun rays, the bolt) spin 120°;
   - bars (rain, fog) shoot along their own slant in alternating directions;
   - cool small pieces (drizzle dots, snowflakes) pop and turn 45°, so plus signs become crosses;
   - the main bodies drift and tilt, and the lone moon swings 28°.
3. **Frames 22–34, hang apart.** The pieces boil by a pixel. The eyes leave their face and sit on another piece.
4. **Frames 34–42, snap back.** Everything returns with an inward overshoot.
5. **Frames 44–47, blink.**

Each piece keeps its own glass treatment. The frosted backdrop follows the moving pieces, because it is masked by the animation itself.

Files total about 0.8 MB.

**Follow-up, same day: the wind vane breathes with the wind.** The needle never settles.

- **Flutter.** Its flutter speeds up (× 1 + speed/6) and widens (1.5 + 0.9·speed + 1.4·gust spread, up to 32°) as the wind rises.
- **Gust beats.** Gusts arrive as beats, every 1.9 s in calm air down to every 0.42 s in a storm. Each beat:
  - kicks the needle to alternate sides;
  - pulses the centre hub by up to 14%;
  - sends a flash round the tick ring from upwind to the arrow.
- **Measured over 4 s.**
  - 3 mph: about 11° of swing and 3 beats.
  - 12 mph: about 40° of swing and 5 beats.
  - 28 mph: about 57° of swing and 8 beats.

**Follow-up, same day: the whole wind card is in the wind.** The user wanted the panel blown, not just the dial.

- **The card leans.** It is one spring that leans downwind, by up to 9 px of steady push plus a flutter. Each gust beat kicks it, and it skews slightly like a sheet of paper.
- **The rows ripple after it.** The label, the three rows, the wind's name and the dial each replay the card's motion 70 ms after the one before. A gust therefore travels down the panel like a ripple through cloth.
- **Air crosses the card.** Thin white streaks cross the card along the true wind direction.
  - In calm air there are a few faint ones.
  - In a storm there are up to about 40, faster and longer, and each gust adds a burst of brighter streaks.
- **Storms stay readable.** A soft limit (14·tanh) keeps the text on the card even in a storm.
- **Reduced motion** keeps everything still.

**Follow-up, same day: icons were too dark.** Past hours and the drum's edges were faded by dropping the whole column to as little as 25% opacity, which turned the yellow suns khaki and made the clouds sink into the card.

- **Text-only fade.** Past hours now grey only their text, to 55% white.
- **Gentler drum fade.** The drum fades by at most 22%.
- **Lifted icons.** Every hourly and daily icon gets a soft dark lift (`drop-shadow 0 1px 1.5px`), so it sits on the glass.

**Follow-up, same day: icons glow.** The user wanted light coming off the icons, not a shadow under them.

- **Own-colour glow.** The dark lift is replaced by an SVG filter `#glow` on every hourly and daily icon. It merges a wide bloom (blur 3.6, alpha ×1.25) and a tight halo (blur 1, alpha ×.7) under the crisp shape, both taken from the icon itself, so suns glow yellow and clouds glow white.
- **Strength.** A stronger try (blur 4.5, bloom drawn twice) turned the clouds into blobs, so the glow was pulled back.

**Correction, same day.** The user meant the header animation, not the small icons.

- **Small icons reverted.** The hourly and daily icons are back to their earlier state: past hours at 50%, the drum fading the edges, and no shadow or glow.
- **The header character glows instead.**
  - A blurred, brightened copy of the same animation sits behind it (`.fig > .halo`: blur 10px, saturate 1.8, brightness 1.7, scale 1.12), so it glows in its own colours: cyan behind the teal cloud, warm behind the sun.
  - The dark drop shadow is gone, and the character itself is lifted slightly to brightness 1.1.

**Follow-up, same day: lighter colours for the header character.** The character's filter went from brightness 1.1 / contrast 1.05 / saturate 1.3 to brightness 1.28 / contrast .9 / saturate 1.05.

- **Blues and teals.** Teal reads as a light sky blue, and cobalt as a clear mid blue.
- **Warm colours.** Yellow and orange stay vivid.
- **Assets.** The animation files themselves are unchanged.

**Follow-up, same day: the sun keeps its eyes.** On the sun, the eyes used to hop onto a ray triangle during the hang, but the ray is too small for the eyes to read. Only the sun was regenerated: its eyes now stay on the face while the rays fly out and back, and it still blinks at the end. Drizzle and snow still hop onto a single dot or flake, and the other characters are unchanged.

## Map component, slot 01 (10 Dec 2026)

`weather-map.html` is the Weather app's map module as a standalone component, shown in slot 01 of `final.html` in an iframe under the box number. It uses the same card language as the home screen: a blue card, an uppercase label with a mono spec, and a temperature legend.

- **Cities.** Eight Bay Area cities: San Francisco, Oakland, Half Moon Bay, Palo Alto, Fremont, Cupertino (my location), San Jose and Santa Cruz.
  - Live temperatures come from a single multi-location Open-Meteo request. Sample values show if the request fails.
- **Map.** The coastline and bay are a hand-traced stylised outline, not survey data.
  - The land is filled with an inverse-distance temperature field in the home screen's temperature colours, then darkened so white type stays readable.
  - A faint graticule carries mono coordinates at the edges.
- **Chips.** Each city chip sits on a fixed side of its dot so neighbours don't collide. In small boxes the chips shrink to 78% and slide back inside the edge.
- **My location.** The Cupertino dot is the same small looking eye used on the home screen.
- **Checked.** Desktop at 1440 wide, where the box is about 220 px, and the stacked layout at 800 wide.

**Correction, same day: slot 01 is the city list, not a map.** The user meant the Weather app's saved-cities card list, so the map component (`weather-map.html`) was removed and replaced with `weather-cities.html`.

- **Cards.** Five cards: Cupertino as My Location, then Shanghai, Beijing, Chongqing and Wuxi, following the user's own list.
  - Each card shows the name, the local time (or "My Location"), a large light temperature, the condition and H/L.
  - All values are live from one multi-location Open-Meteo request, with sample values as the fallback.
- **Skies.** Each card's sky follows its weather:
  - gradients for clear day, clear night, partly cloudy, cloudy, night cloud, overcast and wet;
  - blurred cloud banks drift slowly;
  - clear nights get a seeded star field.
- **Condition character.** The condition word carries the same animated character as the home screen.
- **Contrast.** The cloudy sky is a shade deeper than the real app's, so white type holds.
- **Sizing.** The component is laid out at the phone's 390 pt width in rem and scales to its box. It scrolls inside slot 01.

**Follow-up, same day: landmarks name the cities.** Each city's name is replaced by a hand-drawn white silhouette of its landmark, and the word moves down beside the time ("Shanghai · 10:10 AM"). The landmarks are:

- Cupertino: Apple Park's ring;
- Shanghai: the Oriental Pearl Tower;
- Beijing: the Temple of Heaven;
- Chongqing: Hongyadong's stilted floors;
- Wuxi: the Longguang Pagoda on Xishan hill.

Cards grew to 7.75 rem to give the 3.1 rem landmarks room. Every card keeps its full name in its accessible label.

**Follow-up, same day: landmarks in the weather-symbol style.**

- **First try, rejected.** A first generation used glossy maximalist toy-like landmarks; the user called it 土 and asked for the weather-symbol style instead.
- **Second generation.** A second Figma AI sheet (gpt-image-2.5-sunburst) reused the geometric weather sheet's exact style brief:
  - Stankowski / Munari cut paper with a grainy print;
  - the saffron, vermilion, cobalt, slate and cream palette;
  - two black dot eyes.
- **Clean-up.** Extra eye pairs were painted out so each landmark keeps one pair. Each was then run through the same `glassify()` as the weather characters.
- **Files.** `landmark-{cupertino,shanghai,beijing,chongqing,wuxi}.webp`.
- **On the cards.**
  - Each landmark stands up out of the top of its card at 8.9 rem, larger than the card, and sways slowly.
  - Each carries the same glow halo and frosted backdrop as the header character.
  - The city name is now a small line beside it.

## Round 8: weather-worn material (10 Dec 2026)

The reference was a fashion series with lichen and mould blooms, black ink stains and smoky airbrush on pale grounds. From it, every card on the home screen and the city list became a specimen surface that the live weather works on. The user chose to apply it to both pages and to drive it from live weather.

`weather-material.js` paints each surface on a canvas, seeded per card, so colonies stay put and only grow or shrink. It reads three things:

- **Damp** (humidity, chance of rain): lichen and mould colonies grow from the rim inward. They are blue-grey, teal and olive, with growth rings, a pale core and spores. Some growth is always present.
- **Wet** (rain falling, storms): black ink stains bite in from just outside the edge, with smoke and splatter, so they leave the type alone.
- **Sun** (UV index): colour drains, the ground yellows and washes out from the bright corner, and strong sun cracks it.

On top of that sits a print grain.

**Home screen**

- Cards are bone (#e7e8e3) with ink type (#15181b). The type carries a halo of the ground so it holds over any stain.
- Icons, the ruler, the compass ticks and the air streaks print in ink.
- The API now also asks for hourly humidity, precipitation probability, precipitation and UV.
- The material follows the hour under the lens: scrub into a wet hour and the mould comes up. A new "Surface" label shows the reading, for example "RH 63% · UV 0 · RAIN 0%".
- Past hours are shown sun-bleached (grayscale plus sepia).

**City list**

- The sky gradients are replaced by the same material, driven by each city's current humidity and rain and its daily UV maximum. At night the UV maximum counts at 35%.
- The sky's colour survives as a smoke wash.
- A mono reading sits beside the time, for example "RH79 UV1".

**Checked**

- Six states (dry, humid, rain, storm, mid sun, hard sun) were rendered side by side in headless Chrome.
- Both pages were checked with live data, and so was the final board.
- Scrubbing was checked to change the surface state.

**Follow-up, same day: corrosion you sense more than see.** The user asked for the original UI style with the material only faintly present.

- **Original styling restored.** Both pages are back to their blue-glass cards and sky cards, with white type and white icons.
- **Material as a faint glaze.** The weather material is now painted in a new `glaze` mode: only the marks, on a transparent canvas, with no bone ground. It sits over the glass at 22% opacity on the home screen and 24% on the city cards.
  - Lichen, ink and sun-fade show as faint tonal stains.
  - They still follow live humidity, rain and UV, and on the home screen they still follow the hour under the lens.
- **Kept from round 8.** The Surface label on the home screen and the mono readings on the city cards.

## Location follows the device (10 Dec 2026)

The user pointed out that the forecast was always for Cupertino, not for where they were.

**How it works now.** `weather-here.js` asks the browser for the device location, names the place with BigDataCloud's free reverse geocoder (no key needed), and remembers the result in localStorage. Both pages use it:

- **Home screen:** the place name, the forecast and the accessible label all follow it.
- **City list:** the My Location card follows it. A city with a drawn landmark keeps its landmark. Anywhere else, the card shows the current weather character instead.

**Fallbacks.**
- Until the browser answers, or if the viewer declines, the pages show the last known place. On a first visit that is Cupertino.
- If Open-Meteo can't be reached, the home header now says "Offline · sample forecast", or "Offline · earlier forecast" if live data had already loaded. Before this, the sample data showed silently.

**Checked.**
- With a remembered place set to London, both slots on the final board showed London's live data.
- The reverse geocoder returned "London".
- A failed request showed the offline label.
- **Not checked:** the browser's own permission prompt and its callback. The preview pane can't grant location access.

**Not changed:** the header photo is still Stevens Creek Reservoir in Cupertino.

**Follow-up, same day: approximate location when precise location is unavailable.** The user still saw Cupertino. The preview browser had location permission set to "denied", and in a normal browser an unanswered prompt also leaves the page on the default.

- `weather-here.js` now looks up the city of the viewer's internet connection right away, using BigDataCloud's client endpoint called without coordinates. This needs no prompt.
- If the browser allows precise location, that overrides the approximate one.
- The home header shows where the place came from, like Apple's "MY LOCATION" line. It reads "My Location", "Approximate · tap for precise", "Last known location" or "Location off · tap to allow". Tapping it asks for precise location again.
- **Checked:** with location denied, both slots showed the connection's city, and the label read "Approximate".
