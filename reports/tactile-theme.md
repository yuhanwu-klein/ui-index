# 触感 Tactile: a weather-worn theme for the Weather redesign

Researched 10 Dec 2026 on Are.na (search API and channel contents, read directly unless tagged). This applies to `weather-avant.html` (home, slot 04), `weather-cities.html` (city list, slot 01) and `weather-material.js`.

**Conclusion.** The Are.na collections that deal with "tactile" UI agree on one thing: a surface feels touchable when it behaves like a material. It responds to force, it holds traces of what happened to it, and it changes with conditions instead of staying a fixed picture. The Tactile theme keeps the existing Apple Weather glass layout and lets the live weather act on that glass: it stains, beads, frosts and melts. The hour lens also behaves like something soft under the finger.

## Cases

| Case (Are.na) | What the source shows | Link |
| --- | --- | --- |
| "✒ Tactile UI" channel / *Solid Glass* by @ortega_ailine | Solid blocks from far away. Up close they show fine highlights, thin borders and soft shadows. Glass you can still read on. | are.na/block/52875884 |
| "Tactile design" (kosta.fyi) | "Tactile, layered, quiet product UI" | are.na/block/52728166 |
| @_yihui, `.card:active` | On press, a card scales and blurs slightly. Pressing is a physical event. | are.na/block/30497353 |
| "– tactile ui" channel | Teenage Engineering TX-6, Braun, Sony, the iPod and Nizo cameras: hardware whose controls give under the hand. | are.na/channel/tactile-ui-hbobtyn5zbo |
| "Bring back the bezels" | "Towards a skeuomorphism of the soul": an argument for material cues in software. | are.na/block/34361013 |
| Rozi Zhu, *Ferrofluid Type* / *Ferrofluid Motion* | Letterforms made of liquid that respond to a magnetic field. Form follows a force. | are.na/block/23944700 |
| Taisuke Koyama, *Melting Rainbows* | Photographs of colour that melts and bleeds. | are.na/channel/taisuke-koyama-melting-rainbows |
| Yehwan Song, *The way we touch each other in 2020* | Web interfaces that respond to touch as bodily contact. | are.na/block/21941203 |
| *Electric Brine* (archivesites.org) | "Flowing, seeping, leaking, cascading": liquid as a structure for a publication. | are.na/block/16713394 |
| "⎉ Relief (embossed/haptic)" and "Design that is haptic" channels | Embossing, concrete casts and xerox texture: surfaces that keep the mark of making. | are.na/channel/r-elief-embossed-haptic |

## Shared patterns

1. **Material keeps a record.** Stains, embossing, casts and xerox grain keep traces of time and handling. Seen in Relief, Design that is haptic, and the fashion reference the user supplied.
2. **Form follows a force.** Ferrofluid follows a field and Melting Rainbows follows heat, so the shape shows what is acting on it. Seen in Rozi Zhu and Koyama.
3. **Pressing is physical.** A press scales, squashes or blurs, then springs back. Seen in @_yihui and the hardware in "– tactile ui".
4. **It must stay readable.** Solid Glass exists because liquid glass with a lot of text gets hard to read. Texture belongs at the edges and in the material, not over the words. Seen in Solid Glass and kosta.fyi.

## Adopt, adapt, reject

| Source structure | From | What this product does | Why |
| --- | --- | --- | --- |
| Material keeps a record | Pattern 1 | **Adopt.** Humidity grows lichen, rain leaves ink stains and condensation beads, UV bleaches, and freezing air grows rime from the rim. All of it is driven by live data, and on the home screen by the hour under the lens. | The weather is what touches the glass. That is the app's one job, made visible. |
| Form follows a force | Pattern 2 (Koyama, ferrofluid) | **Adapt.** Heat melts the hour lens (the colour chip): its lower edge sags, drips hang, and every few seconds a drop lets go. It starts at about 45°F and is full at 85°F. Below 40°F the lens frosts instead and its rim turns icy. | The lens is the one element under your finger, so the temperature acts on it. |
| Pressing is physical | Pattern 3 (@_yihui, hardware) | **Adopt.** The lens squashes and skews with how fast you turn the dial, then springs back with an overshoot. A pressed city card gives (scales to .965 × .95) and springs back. | Turning time should feel like it has resistance. |
| Readable glass | Pattern 4 (Solid Glass) | **Adopt.** Stains show at half strength and creep in from the edges. On glass, the sun wash is lighter than on paper. Frost is thinned so the type survives freezing hours. | The data is still the point. |
| Full bone or paper cards | Round 8 | **Reject.** The user preferred the original glass look ("UI 风格还是跟之前是一套的"). | The style stays Apple Weather. Only the material changes. |
| Melting city cards | Pattern 2 | **Reject for now.** The cards' sky gradients would need a drawn shape like the lens. No city is warm enough today to show it. | It would be speculative. Revisit with summer data. |

## What changed in the build

- **`weather-material.js`**
  - `frost` (rime haze, plus feathered crystals with 60° branches) and `beads` (condensation with a shadow rim, a refracted edge, a highlight and run trails).
  - `glaze` now takes a strength value, so stains are set to 0.5 while frost and beads draw at full strength.
  - `fromWeather` now also returns `cold`, `bead` and `heat` from temperature, rain chance and humidity.
  - `Material.rime()` draws frost alone, for the lens.
- **`weather-avant.html`**
  - The lens is now drawn as an SVG path, so it can melt.
  - It frosts with a rime canvas when cold.
  - It squashes with dial speed.
  - Its tint strengthens with heat.
  - Card stains are at 0.5 instead of 0.22.
- **`weather-cities.html`**
  - Stains are at 0.5.
  - Beijing (20°F) frosts.
  - Rainy or saturated cities bead.
  - Cards squash when pressed.

## Checked

- Both pages ran with live data in headless Chrome. Beijing showed rime, and the lens tint at 53°F showed a first sag.
- Forced states were rendered side by side:
  - 92°F with rain on the stains: the lens melted with three drips, and beads, mould and ink showed.
  - 18°F with hard sun: the lens frosted with an icy rim, the stains were bleached, and the type stayed readable after thinning.
- **Not covered.** The drip and drop animation and the jelly squash were only checked in code and a single frame; screenshots don't show motion. No real-device touch test was done.

## More components: `weather-kit.html` (slots 02, 03, 05–08)

The user asked for more components, drawing on the earlier weeks' studies. Each one restates a component type from a past week in the Weather app's own terms and the Tactile theme. All six sit on the current weather's sky, worn by live readings, and follow the viewer's place (`weather-here.js`).

| Slot | Component | From | What it does here |
| --- | --- | --- | --- |
| 02 | °F / °C switch | Week 3, appearance toggle | The knob carries the current temperature and squashes as it travels. Warm air makes it drip; cold frosts its rim. The unit is shared through localStorage, so the list, search results, refresh and legend switch with it. |
| 03 | Rain alert | Week 4, glass temperature slider | A glass tube you fill to set the alert threshold, in 10% steps. The water has weight: it springs, sloshes and bubbles. A dashed line marks the highest chance of rain in the next 12 hours, and the tube glows when it will alert. |
| 05 | Today's conditions | Week 5, expanding list | Feels like, humidity, UV, chance of rain and wind. Each row opens to explain what that reading does to the glass, with a swatch painted by the same material (lichen, bleaching, beads, rime, streaks). |
| 06 | City search | Week 10, text input | The field is fogged with condensation, and typing wipes a streak clear. Results come live from Open-Meteo geocoding with each city's current temperature. Arrow keys move through them. |
| 07 | Refresh | Week 8, playful buttons | A water drop that flattens under the press, splashes on release, then refetches. It shows the temperature and update time. |
| 08 | Map layer | Week 6, dropdown menu + Week 3 radio | Temp, Rain, Wind, UV and Humidity, with staggered items and keyboard support. The live legend pins today's reading on that layer's scale. |

**Checked**
- With live data on the board, at 1440 px wide in headless Chrome.
- In the browser pane:
  - switching to °C turned the list's "62°" into "17°";
  - the menu opened and Rain was selected;
  - a search for "Tokyo" returned three cities with temperatures;
  - refresh updated the time.
- No console errors.

### Flowing colour under the components

The user pointed to two references, the Ai OS widget concept and a sheet of Live Activity–style widgets, for their colour: it flows and changes. What they share is that each card's colour comes from its own content, not from one theme colour, and the colour is a soft gradient made of glowing blobs rather than a flat fill.

- **Adopted.** Each kit card now sits on a slow mesh of four soft colour blobs, about one-quarter resolution and upscaled. The blobs drift, breathe and slide a little along their scale, so the colour keeps moving even when the data doesn't. Overlaps are blended with `screen` so they brighten instead of turning muddy, and a light vignette keeps white type legible.
- **Adapted.** The colour comes from the card's own reading on the map-layer scales (`SC`, which the legend in 08 also uses):
  - temperature for 02, 06 (the highlighted city) and 07;
  - the water level you set in 03;
  - the open row in 05, for example UV or wind;
  - the chosen layer in 08.

  A new reading eases the whole mesh to its new colours. At night the base is deeper.
- **Kept.** The Tactile material stays on top, thinned from 0.5 to 0.3 so the colour shows through.
- **Rejected.** A fixed rainbow per card, as in Ai OS, was rejected because the colour would carry no information.

**Checked.**
- Over 2.5 s, one sample point moved from (117,140,26) to (136,161,54).
- Switching 08 to Rain eased the card to blue, and opening UV and then Wind in 05 shifted it to amber and then teal.
- The board was checked at 1440 px.
- There were no console errors.
- Reduced motion draws one still frame. This was checked in code only.
