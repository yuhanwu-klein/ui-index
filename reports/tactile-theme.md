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

## One visual system across the whole UI

The user said the set did not read as one complete visual system. They asked for the visual rules to be unified, and allowed animations and icons that felt too cute or cartoonish to be removed. The audit found three languages on one board:
- the home screen used a landscape photo over a sky gradient, glass characters with faces, and an eye that blinked and followed the pointer;
- the city list used sky gradients, drifting clouds and stars, and swaying landmark characters;
- the components used the new flowing colour.

Each surface also had its own temperature palette and its own blue-tinted glass. The orange accent and the pink riso shadow added further colours that carried no data.

### Rules (in `weather-look.js`, loaded by all three pages)

1. **Colour comes only from a reading.** Each quantity has one scale: temperature, rain, wind, UV and humidity. That same scale draws:
   - the map legend;
   - the 10-day range bars;
   - the melting lens;
   - every surface.
2. **Surfaces are the flowing mesh of that colour.** This applies to each city card (that city's temperature), to the home screen (the hour under the lens, so scrubbing recolours the screen) and to each component (its own reading). Night deepens the base. Pale colours get a deeper scrim so white type holds.
3. **Type and glyphs are white.** There is one flat glyph family: sun, moon, cloud, rain, snow, fog and thunder. The glyphs have no faces and no colours of their own. The index line and the wind needle are white.
4. **Glass is neutral.** Panels on a surface use dark glass, and controls use white glass. The blue-tinted panel, toolbar and hub colours are gone.
5. **One material strength.** The Tactile wear uses `Look.GLAZE` (0.3) everywhere. Frost and beads stay at full strength.
6. **Captions are one style.** They are set uppercase, semibold, with 0.06em tracking at 65% white. Mono is used only for raw readings.

### Removed as too cute or off-system
- The glass weather characters in the home header, now the condition word.
- The landmark characters and their sway on city cards.
- The coloured condition images.
- The eye on the Now icon and its pointer tracking.
- The blinking dot on the 10-day bar.
- The wind card's lean and its cloth-like row ripple. The needle and air streaks stay.
- The Cupertino landscape photo. It showed Cupertino wherever the viewer was.
- The sky gradients, clouds and stars.
- The pink riso misregistration.

### Kept
- The melting and jelly lens.
- The dripping and frosted knob.
- The sloshing water.
- The fogged search field.
- The splash on refresh.

The user asked for these behaviours. They are the Tactile theme's physical responses to heat, cold and water, not mascots.

The character and landmark image files (`weather-*.webp/png`, `landmark-*.webp`) are no longer used by any page. They are still in the repository.

**Checked**
- All eight frames load the shared module, have their mesh, and show no character images (pane check).
- The board was checked at 1440 px.
- At 375 px there is no horizontal overflow, and city cards fit.
- City cards are legible at 16°F under frost.
- Nothing was checked on a real device.

## Abstract art on discs, Apple Weather's own tones

The user gave four references: Capsule's circle crops, the 485-X calculator, a record-sleeve player and an audio editor. They asked for the style and colour to be unified around them, with real images generated in Figma where wanted.

- **First pass (not shipped).** A light "paper and ink" system: off-white surfaces, black type and controls, pale tint blocks, a lime signal and photographic condition discs.
- **User feedback on that pass:**
  - the photographs were "too normal"; the user wanted them more abstract, stream-of-consciousness and artistic;
  - every other panel should go back to Apple's original tones;
  - the corroded wear looked dated.
- **This version.** What the references taught is kept: images cropped to circles. Everything else returns to Apple Weather.
- **Second feedback on the images.** Abstract paintings were tried next (Figma nodes 7:2–7:10, not kept). The user then pointed to a Capsule-style grid of circle-cropped editorial photos and asked for that style, still clearly about the weather. A first set in that style showed people (nodes 8:2–8:10); the user asked for no real people, only artful weather images, so eight were redone as still lifes (nodes 9:2–9:9) and the drizzle keychain (8:7) was kept.

### Rules (weather-look.js; tokens and primitives in weather-look.css)

1. **Apple Weather's own tones.**
   - Every surface sits on the sky of its weather (`flow` / `sky`): blue on a clear day, grey-blue under cloud, slate in rain, navy at night. The sky drifts slowly.
   - On the home screen the sky follows the hour under the lens.
   - Type is white. Panels are blue-tinted glass (`.glass`).
   - Controls are white: the °F/°C knob, the refresh drop, the value tags and the chosen radio.
2. **Colour beyond the sky comes only from a reading.** It appears in the legend, the 10-day bars and the lens, as in Apple Weather.
3. **Art, always on a disc.** Each of nine still-life photos (`photo-*.jpg`) shows one condition as a still disc, in the home header and on each city card. The style follows the user's Capsule-style reference grid: flash-lit, one strong colour, slightly surreal. There are objects only, never people, and every image has to read as its weather:
   - sunny: a melting orange ice lolly on cobalt pool tiles;
   - clear night: a crescent-moon lamp on navy velvet with silver beads;
   - partly cloudy: a cotton-wool cloud on a thread over a patch of sun on a blue wall;
   - cloudy: a heap of grey quilted cushions shaped like clouds;
   - fog: a pink tulip behind one wiped streak of steamed glass;
   - drizzle: a coral raindrop keychain beaded with water on a black bag;
   - rain: a clear umbrella upside down on wet asphalt, filling with rain;
   - snow: a snowball on a red knitted scarf in falling snow;
   - thunder: a plasma ball among crumpled silver foil.

   The discs no longer turn; the reference crops are still.
   Small sizes keep the flat glyphs.
4. **No wear on the panels.** The lichen, stains, bleaching and beads painted by `weather-material.js` are gone from every surface. The "Today" list now explains each reading plainly instead of showing material swatches. On the home screen the lens still melts and frosts. The kit components dropped their tactile effects later (see "Product-grade components").

**Images.** Nine Figma AI generations (gpt-image-2.5-flare), in the user's "Weather illustrations" file (drizzle 8:7; the rest 9:2–9:9). The model drew its own circle with a thin white or black rim, so each is cropped about 5% in from every edge before being downscaled to 400 px JPEG, 12–45 KB each. They are AI-generated, not real photographs, and show no people.

**Checked**
- The board was checked at 1440 px.
- At 375 px there is no horizontal overflow, and the city names clear their discs and temperatures.
- Scrubbing the home dial into the night turns the sky navy and the disc to the night photo.
- All nine images load at 400 px; the discs report no animation.
- The layer menu marks the chosen row, and the "Today" rows expand with the new text.
- No console errors on the home screen or the components.
- Nothing was checked on a real device, and motion was only checked in single frames.

## Product-grade components (`weather-kit.html`)

The user pointed at the units switch, whose knob dripped below the track, and asked for the components to be more product-grade. Each one is now a standard iOS control in the same sky and glass:

| Slot | Before | Now |
| --- | --- | --- |
| 02 Units | Pill switch; the knob carried the temperature, dripped when hot and frosted when cold | The temperature and "Feels like" sit above a °F / °C segmented control; arrow keys move between the two |
| 03 Rain alert | Glass tube with sloshing water, bubbles and a dashed marker | A Control Center–style slider with a white fill. The line for the most likely rain in the next 12 hours takes that reading's colour. On a card under 150 px tall it lies flat, with the value beside the title |
| 05 Today | Rows about 38 px tall | Rows up to 44 px tall, values and chevrons in secondary white |
| 06 Search | A fogged field you wiped clear by typing | A plain search field with a clear button. The hint now reads "Type at least two letters" |
| 07 Update | A white drop that squashed and splashed | The temperature and time above a white "Refresh" button whose arrow turns while it loads |
| 08 Map layer | Radio rings on the right of each menu row | A checkmark on the chosen row, as in iOS pull-down menus. On a short card the scale lies flat beside the reading, and the open menu scrolls inside the card |

`weather-material.js` is no longer loaded by the kit; the home screen still uses it for the lens. The `.radio` style left `weather-look.css` with it.

**Checked**
- At 1440 px, all six components were checked on the board.
- At 375 px there is no overflow in any component; rain and map layer use their flat layouts.
- Units: choosing °C converts the reading, and the arrow keys switch units.
- Rain: the arrow keys and dragging (vertical, and horizontal on a short card) set the level.
- Search: "Tokyo" returns three cities, and the clear button empties the field and keeps focus.
- Refresh: the button shows "Updating" with a turning arrow, then the new time.
- Map layer: choosing a layer from the menu works.
- No console errors.
- Not checked: a real device, or VoiceOver.

## 编年 Chronology: the Are.na directions, built (`weather-look.js`, all three pages)

**Brief (11 Dec 2026).** The user asked to build from the ten Are.na directions in `reports/arena-directions.html` and to make the board more interesting. The Apple Weather layout may go, as long as the result is interesting, unified and premium. The still-life condition photos on discs stay, with no people.

**Conclusion.** Four of the ten cases share one idea: information drawn as plain geometry at true scale, with nothing decorative added. The board now follows that idea. Each hour is a coloured cell. Surfaces are flat planes. The only shadow anywhere is the real sun's.

### What the cases share

| # | Case (Are.na) | What the source shows | Pattern |
| --- | --- | --- | --- |
| 10 | Peabody, *Polish-American System of Chronology* (1850), are.na/block/11442714 | A strict grid of equal cells, colour-coded so a whole period reads at a glance | equal cells, colour as data |
| 08 | Anton Stankowski, geometric compositions, are.na/block/6168593 | Flat colour planes divided by proportion; no texture, no shading | flat planes, proportion |
| 09 | Sparks, *The Histomap* (1931), are.na/block/11442601 | Time as one continuous coloured band | colour as data along time |
| 07 | Josh Worth, *If the Moon Were Only 1 Pixel*, are.na/block/1350803 | True scale is the whole point; the distance itself is the content | true scale |
| 01 | Gnomon*, are.na/block/12634833 | A typeface whose shadow follows the viewer's real time of day | light tells time |
| 04 | Wave lift diagram, are.na/block/23464955 | Air drawn as a few thin lines | air as line |

The first four cases are the shared pattern: equal units, flat colour, no ornament. The last two are anecdotes, used as one signature each.

### Adopt, adapt, reject

| Source structure | From | What the board does with it | Why |
| --- | --- | --- | --- |
| Equal colour-coded cells | 10, 09, 07 | **Adopt.** One hour is one square cell in its reading's colour. The 10-day forecast becomes a 10 × 24 grid; each city carries today's 24 hours; the rain alert is ten 10 % cells; the layer legend is a column of cells | The forecast's real unit is the hour; equal cells show a whole week at a glance |
| Flat planes | 08 | **Adopt.** Each surface is one flat field in the colour of its weather. The glass blur, drifting blobs, gradients and drop shadows go; panels are divided by hairlines | One material across every surface keeps it unified |
| A shadow that follows real time | 01 | **Adapt.** Big numerals and the photo discs cast one hard shadow, pointing away from the sun's real azimuth for that place and hour (map north up), longer when the sun is low, none at night. On the home screen it follows the hour you scrub to | The only depth on the board means something |
| Air as line | 04 | **Keep.** The wind card keeps its thin streaks and the Tower of the Winds vane, now on a flat field | Already line-drawn |
| Histomap's widening river | 09 | **Reject for now.** The hourly dial stays a dial, so scrubbing still drives the header | A second time axis beside the grid would repeat it |
| Sunrise/sunset takeover, wind chime sound | 02, 05 | **Reject.** | Rare events and sound can't be judged on a static board |
| Melting, frosting lens | earlier Tactile theme | **Remove.** The lens is a plain white frame | The kit dropped its tactile effects; one surface keeping them breaks the system |

### Rules (weather-look.js)
1. **Flat planes.** One flat field per surface, in its weather's colour. No glass, blur, gradient or drop shadow. Panels are split by hairlines.
2. **Hours are cells.** Any reading over time is a row of equal square cells, coloured on that reading's scale (`SC`). The current hour is outlined in white.
3. **The only shadow is the sun's** (`Look.sun`, `Look.cast`).
4. **Art on a disc.** The still-life photos stay; the disc casts the same sun shadow.

`weather-material.js` is no longer loaded by any page. It is kept, not deleted.

**Checked**
- The board was checked at 1440 px.
- At 375 px nothing overflows. Fixing this exposed a rule-order bug on the short rain card: its value stayed at 22 px and pushed past the card's edge.
- Home, sun shadow: scrubbing to noon gives a short shadow pointing north. At 3 PM it is longer and points northeast. At 11 PM there is none and the field turns navy.
- The 10-day grid outlines this hour on today's row. Hours with a 50 % chance of rain or more get a white corner. That case was not seen live, because the forecast during the check had no rain.
- Cities: the night cities cast no shadow. Each day strip outlines that city's local hour.
- Rain alert: the arrow keys and dragging fill the cells in 10 % steps.
- Map layer: switching layers redraws the 12 legend cells.
- No console errors.
- Not checked: a real device. The shadow assumes map north is up on the screen.

### Disc images: sculptures in sunlight (11 Dec 2026)

**Brief.** The user wanted the disc images to be more interesting and more artistic. The standing rules still apply: no people, no white rim, and each image must still read as its weather.

**Direction.** Each condition is now one conceptual sculpture, photographed like a museum catalogue plate. It sits on a seamless flat backdrop in one colour and is lit by hard sunlight from the upper left, so it casts one crisp shadow. This brings the images into line with two Chronology rules: flat colour planes (rule 1) and the sun's shadow as the only shadow (rule 3).

| Condition | Sculpture |
| --- | --- |
| Sunny | Yellow sphere balanced on a white cone (a sundial's gnomon), on cobalt blue |
| Clear night | Plaster crescent on a black plinth, with brass-pin stars, on navy |
| Partly cloudy | Plaster cloud in front of a yellow disc, on pale sky blue |
| Cloudy | Felt clouds stacked like balancing stones on a concrete plinth, on grey-blue |
| Fog | Glass vitrine full of mist, with a sphere barely visible inside, on warm grey |
| Drizzle | A few glass drops hanging above a shallow dish, on sage |
| Rain | Strings of glass beads falling into a cobalt bowl, on slate blue |
| Snow | Marble snowdrift with a paper snowflake, on ice blue |
| Thunder | Brass lightning bolt on violet velvet, on deep violet |

**Images.** Nine Figma AI generations (gpt-image-2.5-flare), placed in the "Weather illustrations" file as nodes 10:2–10:10.
- None has a baked-in circle, so most are cropped 8 % in from each edge so the object fills the small disc.
- Sunny and thunder keep their tops so the ball and the bolt's tip are not cut off.
- Each is a 400 px JPEG of 7–21 KB.
- They are AI-generated, not real photographs.

**Checked.** I checked the circle crops on a contact sheet and the board at 1440 px.

### Playful components (11 Dec 2026)

**Brief.** The user found the small components dull. They asked for them to be more fun: the search bar should become a search agent like their earlier UIs, and the Today list should become a ring-shaped gallery.

**References.** These are the user's own earlier components in this repository:
- Week 10 inputs: `textinput-playful.html` (a face that changes expression) and `textinput-ethereal.html` (an orb that reacts, plus prompt chips).
- Week 3 `eclipse-toggle.html`: a big pill switch.

**Rule.** Every interaction gets visible feedback, but the motion still carries the weather data: cells, colours on the reading scales, and the sun shadow.

| Component | Before | Now |
| --- | --- | --- |
| Search | Search field with a results list | **Weather agent.** A sun with a face sits in the field. It smiles and blinks when idle, looks down while you type, and looks up with its rays turning while it thinks. It grins and hops when it answers, and frowns when it can't. The question is read for: up to two cities (or where you are), the reading (rain, wind, UV or temperature) and the time (now, tonight or tomorrow). The answer is one sentence, typed out, plus 12 hour cells per city. Three prompt chips start it. |
| Today list | Five rows with a level bar | **Ring gallery.** The five readings orbit the card. Tap one, use the arrow keys or swipe, and the ring turns the short way so that reading comes to the top. Inside is a clock face: the next 12 hours as cells, each at its own clock position, coloured on the reading's scale. This hour is outlined, and the colours change in a cascade. The value and its meaning sit in the middle. |
| Units | Segmented control | Pill switch. The knob squashes as it travels, and the reading bounces in one character at a time. |
| Rain alert | Ten cells | Cells pop as they fill. Drops fall into the gauge, up to five, more often the likelier rain is. The caption reads "Dry for 12 h" or "Umbrella on · N%". |
| Refresh | Spinning arrow | The reading spins like a slot machine and the next 12 hours wave while the sky is asked again. It lands with a bounce. |
| Map layer | Legend cells with a pin | The legend's 12 cells cascade in for each layer, and the cell for this reading is outlined. The value tag bumps when it changes. Menu rows show five-cell swatches. |

**Checked.**
- **Agent:** Tokyo tonight, Paris or Rome, wind in Chicago, rain tomorrow where you are, sunscreen in Sydney, and an unknown town (the face frowns and suggests an example).
- **Ring:** tapping and the arrow keys turn it; the selected reading ends at the top; focus follows.
- **Other components:** units convert, rain cells pop, refresh spins then settles, and layers redraw.
- **Bugs found and fixed:**
  - The legend's outlined cell shared a class with the tag container and filled the whole column.
  - Refresh settled early when the data came back before the spin finished.
- **Layout:** at 375 px nothing overflows, including a two-city answer in the 313 × 156 search card. The board was also checked at 1440 px and with reduced motion. No console errors.
- **Not checked:** touch swipe on a real phone. The agent understands only simple English questions; it is a keyword reading, not a language model.

### Update as a lamp pull (11 Dec 2026)

The 07 refresh button became a lamp pull: a cord hangs under the 12-hour strip with a white knob at the end. Pull the knob down past a catch (it gives like elastic, about 20 px at most) or tap it. The strip waves and the reading spins as before, then the knob springs back. In the short phone card the cord hangs at the right edge beside the reading.

The same pass also tried a coin for units, a raindrop for the rain alert and a stack of sheets for the map layer. They were dropped at review, so units, rain and layers stay as committed.

- Checked: a pull triggers one refresh (the click that follows a drag is ignored), a tap triggers one, both slot sizes (120 × 190 and 134 × 108) render, no console errors.

### Landscape behind the phone head (11 Dec 2026)

The phone home (04) now has a fine-art landscape photograph of the current weather behind the place, disc and temperature (`land-*.jpg`, `Look.land`). It scrolls with the head, is tinted 32 % toward the field so white type holds, and fades out above the Surface panel. It cross-fades when the hour under the lens changes weather.

| Condition | Landscape |
| --- | --- |
| Sunny | Coastal dunes, sea horizon, cobalt sky |
| Clear night | Still lake, stars, thin crescent moon |
| Partly cloudy | Green-gold hills under cumulus |
| Cloudy | Grey moorland under even overcast |
| Fog | Lake and bare trees dissolving into mist |
| Drizzle | Sage meadow seen through fine rain |
| Rain | Open sea under rain curtains |
| Snow | Snowy valley, falling flakes |
| Thunder | Dark plain, one lightning bolt |

All nine are Figma AI images (nodes 11:2–11:18, even numbers), 780 px wide, 25–80 KB each. A matching set of oil-painting discs (odd nodes 11:3–11:19) was generated and dropped at review; the discs stay the sculpture photos.

- Checked: sunny at board size; fog and snow (the brightest) keep white type legible; no console errors.

### Today ring: gradients that follow the reading (11 Dec 2026)

- Each of the twelve hour arcs is now a gradient from its own hour's colour to the next hour's, so the ring reads as one band that flows through the day. The cascade still runs one hour after another when the ring turns.
- One colour logic for the card: each reading has one scale (`Look.SC`). The ring shows the next 12 hours on that scale, and the card is the colour of now on the same scale, deepened (same hue, lightness 30 % to 42 %, saturation kept to the colour's own strength). So the card always matches the outlined "now" cell, and a pale reading stays muted while a vivid one stays vivid. The neon halo, the aurora and a separate mood palette were tried first and dropped: they used colours the ring did not, so the two disagreed.
- To make dry air read as dry, the humidity scale now starts warm: parched terracotta (0 %), dry ochre (25 %), comfortable sage (50 %), humid blue (75 %), deep blue (100 %). This scale is shared, so the Map layer legend follows it too.

| Example | Card |
| --- | --- |
| Humidity 18 % | Ochre-brown |
| Humidity 50 % | Sage-teal |
| Humidity 85 % | Blue |
| Feels like 66° | Mustard |
| Feels like 96° | Terracotta |
| Rain 0 % | Muted slate |
| Rain 85 % | Indigo |

- Checked live (all five readings) and with simulated dry, muggy, hot and wet values; no console errors.
- Multi-colour and motion: the card is now four soft colour patches, one for each of now, +3 h, +6 h and +9 h, each placed behind its own hours on the clock and coloured from the same scale. The field is the ring's colours spread outward, so a day that changes shows several colours and a steady one stays near one. The patches drift slowly (18 s loop), and colours and positions glide when the ring turns. Reduced motion stops the drift.
- Checked: patch positions follow the clock hour, the drift runs (transform changes over time), simulated days for temperature, humidity, rain and UV; no console errors.

### Map layer: the layer's weather, at the strength of the reading (11 Dec 2026)

Same logic as Today, so the two cards agree:

- The card is the colour of the reading here on the chosen layer's scale, deepened so white type holds, and it glides when the layer changes.
- The legend fills up to the reading like a gauge; the cells above it are dimmed until the weather reaches them.
- Behind it, that layer's weather moves at the strength of the reading: wind streaks (more and faster as wind rises), rain falling (none at 0 %), heat bubbles rising, UV rays from a sun in the corner, humid mist drifting. Reduced motion hides them.
- Checked: all five layers on the 120 × 340 card and the 134 × 108 phone card, on the board at 1440 px; no console errors.

### City list: representative cities and their animals (11 Dec 2026)

- The four saved cities are London, Tokyo, Dubai and Reykjavík (four climates and time zones) instead of four Chinese cities.
- Each city's animal rises behind its temperature as a silhouette mask, drawn in a lighter shade of the card's own weather colour (white at 15 %) and fading out toward the left, so the disc and the name keep a clean field.

| City | Animal | Why |
| --- | --- | --- |
| London | Lion | The Trafalgar Square lions |
| Tokyo | Akita | Hachikō at Shibuya |
| Dubai | Falcon | The UAE's national bird |
| Reykjavík | Puffin | Iceland's best-known bird |
| My Location, when Los Angeles | Grizzly bear | The California flag; other places get none |

- Silhouettes: Figma AI (nodes 12:2–12:6), turned into 420 px alpha masks (`beast-*.png`, 9–14 KB).
- Checked: all five rows with live data, day and night fields; the numerals stay legible.

### The board follows the city (11 Dec 2026)

- Tap a city in 01 and every card shows it: the phone (04) changes its place, landscape, disc, field and numbers, and Units, Rain alert, Today, Ask the sky, Update and Map layer all fetch that city's readings.
- The city the board shows wears a white rim in the list and the other rows step back a little. Tapping My Location, or the phone's "Picked on the board · back to My Location" line, hands the board back to the device.
- How: `Here.pick(place)` in `weather-here.js` shares the picked city with the other cards in the tab (BroadcastChannel) and keeps it for the tab (sessionStorage); `Here.watch` gives every card the picked city until it is cleared, and `Here.mine` keeps the list's first row on the device's own place.
- The phone shows the city's animal behind its head (`Look.beast`, the same silhouettes as the list), as a lighter shade of the field.
- Checked on the board at 1440 px: a real click on London and on Tokyo moved all eight cards; the phone's back line returned them to Los Angeles; no console errors.

### City animals move with their weather (11 Dec 2026)

- `Look.mood(code, day, wind)` picks one of seven moods; `weather-look.css` animates `.beast[data-mood]` on the list and the phone alike.
- The weather is drawn inside the silhouette's own shape, so it stays a pale animal and never runs onto the type:

| Mood | When | Motion |
| --- | --- | --- |
| sun | clear or mostly clear day | a slow lift and tilt, like gliding (9 s) |
| calm | night, cloud, light wind | breathes (6 s) |
| wind | 15 mph and up | leans into the gusts while dashes blow through it |
| rain | drizzle, rain, showers | slanting rain runs down it |
| snow | snow, snow showers | flakes drift down it |
| fog | fog | fades in and out of a passing bank |
| storm | thunder | faster rain and a double flash every 5 s |

- Reduced motion stops all of it.
- Checked: all seven moods side by side; live on the board (today everything is sun or calm), and wind, rain and snow forced on the phone and list rows; no console errors.

### The animal's posture is the temperature (11 Dec 2026)

Instead of reading a number, read the animal. Each city's animal has three postures, chosen from the temperature in °F (`Look.beast(name, t)`):

| Animal | Cold, below 50 | Between | Hot, 80 and up |
| --- | --- | --- | --- |
| London · lion | curled up, tail round its body | lying, head raised | sprawled flat |
| Tokyo · Akita | curled in a ball, tail over its nose | sitting | flat on its belly, panting |
| Dubai · falcon | perched, feathers puffed out | gliding | wings held off its body, beak open |
| Reykjavík · puffin | puffed into a ball | standing | wings drooped open, beak open |
| Los Angeles · bear | curled up, hibernating | walking | on its back, paws in the air |

- The silhouette is tinted toward the temperature's own colour (teal when cold, amber when hot), and its weather motion (Look.mood) carries on inside it.
- On the phone the posture follows the hour under the lens, so scrubbing into a hot afternoon makes the animal sprawl.
- The numerals step back (list 44 → 30 px, phone 88 → 56 px); the exact temperature is still in the text and the row's label.
- Ten new silhouettes from Figma AI (nodes 13:2–13:12; the first hot puffin read as a crow and was redrawn), 420 px masks `beast-*-cold.png` / `beast-*-hot.png`.
- Checked: live on the board (London and Reykjavík curled up at 34–36°), and forced hot and cold days on the list; no console errors.

### The animal is the figure; what it repeats goes (11 Dec 2026)

The animal already says where, how warm (posture and colour) and what weather (motion inside it). So it takes the disc's place as the figure of each row and of the phone head, and what only repeated it is dropped:

| Was shown by | Now |
| --- | --- |
| Condition: disc photo, glyph, word | the animal's weather motion and the word; disc and glyph dropped |
| Temperature: big numeral, posture | posture and colour lead; the numeral stays, smaller, for the exact value |
| Place: name, animal | both stay |

- The figure is solid: the temperature's colour lightened toward white (teal cold, lime mild, peach hot), and its weather drawn in dark ink inside it (`.beast.hero`).
- A place with no animal keeps its disc and glyph, so nothing goes blank.
- Checked: live board (bear walking at 55°, lion curled at 34°, Akita sitting at 57°); forced hot and rainy-cold lists; Paris picked on the phone falls back to its disc; no console errors.

### The sun on the animal (11 Dec 2026)

The disc used to catch the sun; the animal now does, by the same rule (the sun's real azimuth and height for that place and hour):

- **Light:** a sweep laid over the figure inside its own mask (`Look.lit`), bright on the side facing the sun and shaded on the far side, stronger when the sun is low.
- **Shadow:** one hard offset copy cast away from the sun (`Look.drop`, a CSS drop-shadow on the `.figure` wrapper, since a mask would clip a shadow on the figure itself). It is the same length rule as the disc's.
- Neither at night. On the phone both follow the hour under the lens.
- Checked: the list with the sun low in the east, high in the south and low in the west (light and shadow swap sides with the numerals' shadow); live on the board with Tokyo at midday on the list and phone, the night cities flat; no console errors.

### The animal's colour: temperature and weather (11 Dec 2026)

One rule (`Look.coat(t, code, day)`): the **hue** is the temperature, on the same scale as everywhere else (teal cold, lime mild, amber hot); the **weather** sets how bright and how vivid it is.

| Weather | Vividness kept | Lightness | Reads as |
| --- | --- | --- | --- |
| Sunny | 100 % | 76 % | full colour |
| Partly cloudy | 75 % | 75 % | a little softer |
| Clear night | 60 % | 68 % | moonlit |
| Cloudy | 38 % | 73 % | washed out |
| Drizzle / rain | 50 % | 66 / 60 % | darker, wet |
| Fog | 16 % | 84 % | almost white |
| Snow | 22 % | 90 % | frosted white |
| Thunder | 42 % | 52 % | deepest |

Other weather at night is 8 % darker again. Checked: five weathers at 35°, 62° and 92° side by side (the hue holds across a column, the weather changes its brightness down a row); live on the board (clear night LA and London muted, sunny Dubai full amber, cloudy Reykjavík washed teal); no console errors.

### Ask the sky: the city's animal peeks over the field (11 Dec 2026)

- Five new face-on heads (Figma AI nodes 14:2–14:6): each animal peeking over a ledge, paws on the edge, eyes and nose cut out (`peek-*.png`, masks; `Look.peek(name)` in any case).
- It peeps up from the bottom of the card, big (up to 46 % of the card's width) but never more than the top of its head and its eyes, as if watching you over the edge. The animal is the one of the first city you name, else of the place the board shows; nothing peeks where there is no animal.
- It keeps pace with the agent's face: eyes just over the bottom edge as you type, a little higher and looking about while it thinks, a bob when it answers, down to its ears when it can't find the place.
- Its coat is `Look.coat` of its city's weather: the board's place at once, a named city once the agent has read it (the forecast call now also asks for the weather code and day/night).
- Checked on the board: typing "Umbrella in Tok" shows the board's bear, finishing "Tokyo" swaps to the Akita, which thinks, answers (coat set from Tokyo) and ducks for an unknown place; standalone cards for Tokyo, London and a half-typed Reykjavík; no console errors.

### Ask the sky: the animal calls when it answers (11 Dec 2026)

- Only in Ask the sky, and only for a question you asked (Enter, the arrow or a suggestion): when the answer arrives and the animal bobs, it calls once, softly (volume .45). Typing and thinking are silent; nothing plays on its own. The clip is readied, muted, inside your tap so browsers let it play a moment later.
- Real recordings from Wikimedia Commons, each cut to its loudest 1.3–2.6 s, faded, loudness-normalised and saved as 64 kbps mono MP3 (`call-*.mp3`, 11–23 KB). The clips keep their source's licence.

| File | Source recording | Licence | Credit |
| --- | --- | --- | --- |
| call-lion.mp3 | [Lionroar.wav](https://commons.wikimedia.org/wiki/File:Lionroar.wav) | CC BY 4.0 | Jonathan Growcott, Alex Lobora, Andrew Markham, Charlotte E. Searle et al. |
| call-akita.mp3 | [A dog making noises and barking.flac](https://commons.wikimedia.org/wiki/File:A_dog_making_noises_and_barking.flac) (not an Akita: a dog barking) | CC BY-SA 3.0 | Amada44 |
| call-falcon.mp3 | [Peregrine falcon call recorded in February 2010 at Yana, Karnataka.wav](https://commons.wikimedia.org/wiki/File:Peregrine_falcon_call_recorded_in_February_2010_at_Yana,_Karnataka.wav) | CC BY-SA 4.0 | Sharadapte |
| call-puffin.mp3 | [Atlantic Puffin (Fratercula arctica) (W1CDR0001416 BD3).ogg](https://commons.wikimedia.org/wiki/File:Atlantic_Puffin_(Fratercula_arctica)_(W1CDR0001416_BD3).ogg) | CC BY-SA 4.0 | Lawrence Shove, 1965, British Library wildlife sounds |
| call-bear.mp3 | [Yellowstone sound library - Grizzly Bears Roar - 001.mp3](https://commons.wikimedia.org/wiki/File:Yellowstone_sound_library_-_Grizzly_Bears_Roar_-_001.mp3) | Public domain | NPS & MSU Acoustic Atlas / Jennifer Jerrett |

- Checked on the board with a real click on "Umbrella in Tokyo tonight?": the Akita's clip was readied muted on the click and played unmuted when the answer came (both plays allowed); no console errors. Each clip's spectrogram shows the call, not noise. Not checked: how it sounds through speakers, and Safari.

### Ask the sky follows the board's city (11 Dec 2026)

- Why it stayed on the Akita: the first suggestion always named Tokyo, and a named city decides the animal, so tapping it always brought the Akita whatever city the board showed.
- Now the suggestions ask about the board's city ("Umbrella in London tonight?", "London or Tokyo, warmer?", "Windy in London?"), so its animal peeks and its call plays. Picking another city clears a question about the old one and the new animal looks in for a moment (no sound: nothing was asked yet). A city you type yourself still brings its own animal.
- Checked on the board: picking London, Tokyo, Dubai, Reykjavík and My Location switched the suggestions and the animal (lion, Akita, falcon, puffin, bear); a real click on London then on "Umbrella in London tonight?" played the lion's call; no console errors.

### 10-day forecast: each day is the city's animal (11 Dec 2026)

- The small weather glyph in each day row is replaced by the city's animal, still and small (30 × 24 px), read the same way as the big figure: its posture is the day's high (lying down below 50°F, standing, hot above 80°F), its coat is that temperature coloured by the day's weather, and the weather ink (rain, snow, wind) sits inside it. A place with no animal keeps the glyph. The row's label for screen readers now says the weather in words.
- Checked by rendering the phone for London, Dubai and Reykjavík: the lion lies down on the colder days, the falcon turns hot-posture and warmer on the 80°F+ days, the puffin carries snow dots on snowy days. Not committed.

### 10-day forecast: the hour strip is the animal's trail (11 Dec 2026)

- With an animal, each day's 24 hour cells become its footprints across the day, left and right feet in turn, toes towards later hours: paws (lion, Akita), a five-toed paw (bear), talons (falcon), a webbed foot (puffin). Each print keeps the hour's temperature colour; a wet hour (50 %+ chance) keeps the white corner, now on the print; this hour keeps its outline. Prints are inline SVG masks, no new files. A place with no animal keeps the square cells.
- Checked by rendering London, Dubai, Reykjavík and Los Angeles. Known weakness: bird prints (talons, webbed foot) are anatomically right but their fan shape can read as an arrow pointing back in time. Not committed.

### Five more places for the animal (11 Dec 2026)

- **Wind vane (phone):** tried and removed on 12 Dec: the animal riding round the dial was turned on its side and squashed, which broke the rules below. The needle is back.
- **Comparisons (Ask the sky):** tried and removed on 12 Dec: two animals at once read as clutter. One animal peeks, as before.
- **Night (phone figure, hourly strip, wind vane, city list):** at night the animal sleeps whatever the temperature: `beast-*-sleep.png` (lion and Akita stretched out with head on paws, falcon with head tucked into its back on one leg, puffin with beak under its wing, bear sprawled). The hourly strip shows the sleeping animal in place of the moon glyph. Made with Figma AI (5 credits), masked like the other postures.
- **Refresh:** the board city's face-on animal hangs on the cord in place of the arrow; it looks about while the sky is asked (the same motion as Ask the sky thinking) and gives one small shake when the new reading lands.
- **Rain alert:** under the gauge, a puddle as wide as the most likely rain in 12 hours (its colour that reading), and the city's animal walks across it; prints that land in the water splash. Dry: no puddle. The footprints are now shared (`Look.track`, `[data-track]` in weather-look.css).
- Checked on the board and in renders: night renders of London, Reykjavík, LA and Dubai's dawn hours; refresh look-about and shake-off states; the puddle forced to 70% (blue, five splashing prints) in the live browser. No console errors. Not committed.

### The animal's rules (12 Dec 2026)

Every place the animal appears follows these, so the board reads as one system:

1. **One animal per card.** It is the board city's animal, or in Ask the sky the city you name. Never two at once.
2. **Always upright, never distorted.** The animal is not rotated round a dial, mirrored upside down, squashed or stretched. Footprints may alternate left and right, because feet do.
3. **Two views, two jobs.** The side figure carries the weather: posture is the temperature (cold, mild, hot), sleep is night, coat is temperature in that weather, weather ink inside. The face-on head is for the things you talk to or touch: Ask the sky and the refresh cord. Footprints carry time: the 10-day trail and the rain card.
4. **One motion vocabulary.** The figure moves only with its weather mood. The head rises and sinks, looks about while waiting, and gives one small shake or hop when an answer lands. No fast endless loops.
5. **Sound only where you asked.** The call plays once, softly, in Ask the sky, after your question.
6. **The animal is the place's name.** Wherever a city's animal is on screen, the city's name is not shown, because the animal already says where:
   - in the city list, a row's first line is the time there (or My Location), and the line under it is the weather;
   - the phone's head drops the name above the animal;
   - Ask the sky's suggestions drop it too ("Windy?", "Warmer than Tokyo?"). At rest the animal shows the top of its head over the card's edge, so the suggestions have someone to be about. Tapping one still asks the full question ("Windy in London?").

   The name stays in every label a screen reader reads. A place with no animal keeps its name, its disc and its glyph. Answers in Ask the sky still name cities, because they are sentences.

### Touch the animal, and walk to another city (18 Dec 2026)

Both are on the phone (04) only, and use no new images.

- **Tap the animal** and it answers the way the weather feels: cold, it shivers and draws in; hot, it rocks lazily; asleep, it takes one deep breath and sleeps on; otherwise it hops once. One short answer per tap, no sound (rule 5).
- The same tap shows the city's name for 1.8 s in place of the line above the animal. This covers the weak point of rule 6: someone new may not know that the lion is London.
- **Change the city** and the animal fades out while its footprints lead off the left edge; the next animal's prints come in from the right, in its own coat and its own feet, and it appears where they stop (about 1.6 s). The prints do the walking because the lion's figure lies down, the Akita's sits, and at night all of them sleep: sliding those across the screen would look dragged. One animal at a time (rule 1).
- No walk on the first load, or when only the source of the same place changes. To or from a place with no animal, only the half that has an animal plays. With reduced motion the name still shows, and nothing moves.
- Checked: real clicks on the board (bear, then London, then the lion); four quick picks in a row, back to the same city mid-walk, Paris, and a failed forecast all end with the right animal visible; no sideways scroll; no console errors. Not checked: a real phone, Safari, and the reduced-motion setting.
