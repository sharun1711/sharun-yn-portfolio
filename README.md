# Red Thread Reverie

Build a cinematic, full-screen interactive developer portfolio inspired by the anime film "Your Name" (Kimi no Na wa). Every section must feel like a continuous, scroll-directed anime movie with smooth inertia scrolling, pinned scroll-scrubbed camera zoom-in/zoom-out transitions, luminous crossfades, animated red thread (musubi) paths, and sleek dark frosted-glass UI overlays.

## TECH STACK & MOTION ARCHITECTURE (STRICT)

- React + Vite + TypeScript + Tailwind CSS + Lucide React.

- Install and configure **Lenis** (`lenis`) synced directly to **GSAP** (`gsap` + `ScrollTrigger`) via `gsap.ticker` for silky-smooth, lag-free scroll scrubbing.

- Use `gsap.context()` inside `useEffect` with proper cleanup on every animated component.

- All scroll transitions must use **pinned ScrollTrigger timelines (`pin: true, scrub: 1`)** with GPU-accelerated `transform: scale(...)`, `translate3d(...)`, and `opacity` — no jerky jump-cuts and no horizontal overflow.

- Fonts (load via Google Fonts in `index.html`):

  - Display / Headings: `'Cormorant Garamond', serif` (weights 300, 400, 500, italic)

  - UI / Body / Labels: `'Plus Jakarta Sans', sans-serif` (weights 300, 400, 500, 600)

- Color system:

  - Frosted dark glass panels: `bg-[#090d1a]/75 backdrop-blur-md border border-white/15 shadow-2xl`

  - Red thread / musubi accent: `#e11d48` with soft crimson outer glow (`drop-shadow(0 0 12px rgba(225, 29, 72, 0.7))`)

  - Soft luminous white display text with subtle legibility shadow (`text-shadow: 0 2px 24px rgba(0,0,0,0.45)`)

## PERSISTENT GLOBAL UI

1. **Preloader Screen (on initial load & refresh):**

   - Full-screen deep vertical twilight gradient (`#0b1e40` top to `#5e9ee3` bottom).

   - A delicate thin curved white SVG arc sweeping subtly across the center with a glowing animated dot tracing it.

   - Centered white serif headline: `Every Layer, One Thread.`

   - Subtle animated progress line underneath; after 1.8s, smoothly fades out (`opacity: 0, scale: 1.04`) to reveal the Hero section.

2. **Floating Top Glass Navigation Pill:**

   - Fixed centered at top (`top-4 left-1/2 -translate-x-1/2 z-50`), sleek dark translucent rounded-full pill (`bg-[#0b1020]/65 backdrop-blur-md border border-white/15 px-5 py-2`).

   - Clean compact links: `Story`, `About`, `Experience`, `Education`, `Skills`, `Projects`, `Contact` — clicking smoothly scrolls via Lenis to the exact section trigger.

## EXACT 9-SECTION CINEMATIC SEQUENCE (MATCH ORDER, COPY & CAMERA MOTION)

### Section 1 — Hero: Daytime Comet Sky & Red Thread (Pinned Scroll-Out)

- **Visual:** Full-screen (`100vh`) daytime Makoto Shinkai anime sky (`/scenes/hero-day-sky.jpg`) with towering sunlit cumulus clouds, distant blue mountains, and a bright diagonal comet streaking from top-right. Add a subtle ambient `<canvas>` layer of gently drifting sky dust/shimmering light motes.

- **Animated Red Thread (Musubi):** Full-width SVG crimson silk ribbon sweeping organically from the far-left edge, looping gracefully in a figure-8/infinity wave behind and around the hero title, and trailing off to the right. On page reveal, animate `stroke-dashoffset` smoothly drawing the thread across the screen, followed by a gentle continuous breathing undulation.

- **Centered Typography:**

  - Eyebrow: small uppercase tracking-widest label (`FULL STACK DEVELOPER`)

  - Main Title: huge crisp white serif (`text-6xl md:text-8xl`) — `Alex Rivera`

  - Subtitle: delicate italic serif (`text-lg md:text-xl text-white/90`) — `Every Product Begins With an Idea`

  - Subtle translucent scroll cue at bottom center.

- **Scroll-Scrubbed Camera Transition Out (0% -> 100%):**

  - Pin this section together with Section 2 in one seamless `260vh` timeline.

  - As the user scrolls, the hero text & red thread gently drift upward and fade out while the daytime sky **zooms forward (`scale: 1 -> 1.38`)** like a camera flying into the clouds.

  - Simultaneously crossfade (`opacity: 0 -> 1`) into the deep starry cosmos of Section 2 as the camera eases down (`scale: 1.25 -> 1.0`).

### Section 2 — Night Sky Comet Statement (Pinned Transition to Whiteout)

- **Visual:** Full-screen deep indigo starry night sky (`/scenes/night-comet-sky.jpg`) with a glowing cyan-white comet splitting diagonally from top-right and twinkling animated stars on an overlay canvas.

- **Center Graphic & Copy:**

  - Delicate glowing thin silver-white SVG thread forming a graceful infinity loop right behind the center text (drawn via scroll progress).

  - Centered 2-line white serif statement (`text-3xl md:text-5xl text-center`):

    `Somewhere Between an Idea and`

    `Production.`

- **Scroll-Scrubbed Camera Transition Out:**

  - As scroll continues, zoom the starry comet sky rapidly inward (`scale: 1 -> 1.45`) while a **luminous white radial flash / soft cloud bloom** expands to `opacity: 1`, cleanly wiping into Section 3.

### Section 3 — Pinned 3-Stage Anime Character & Swirling Red Ribbon Sequence (Camera Pull-Back & Orbit)

- **Mechanic:** One continuous `360vh` pinned ScrollTrigger stage (`scrub: 1`) controlled strictly by scroll position, blending 3 sequential full-bleed artwork frames (or an optional scroll-scrubbed frame sequence if supplied) with continuous camera zoom & parallax:

  - **Stage A (0%–30% scroll):** Close-up over-the-shoulder view (`/scenes/character-stage-1.jpg`) of an anime character with a red hair ribbon facing a pink-gold twilight sky. Camera starts zoomed in (`scale: 1.18`) and slowly pulls back (`scale: 1.05`). Centered white serif overlay fades in & out: `Where my journey begins.`

  - **Stage B (30%–60% scroll):** Crossfade to mid-shot (`/scenes/character-stage-2.jpg`) as a painted red silk ribbon unfurls behind the character against dramatic sunset clouds; camera smoothly zooms out (`scale: 1.12 -> 1.0`). Centered poetic overlay fades in & out: `From front end to back end, I give ideas life.`

  - **Stage C (60%–82% scroll):** Crossfade to dynamic wide shot (`/scenes/character-stage-3.jpg`) with multiple crimson red ribbons swirling in 3D space around the character, layered with an interactive canvas of drifting glowing crimson petals and light sparks orbiting with scroll velocity.

  - **Stage D — White Mist Calligraphic Reveal (82%–100% scroll):** Soft pale ice-white mist (`#eef2f7`) smoothly blooms over the scene (`opacity: 0 -> 0.96`). In the center, crisp dark-charcoal serif text fades in: `Every Product Begins With an Idea.` while a bold hand-drawn red brushstroke SVG arcs around the sentence and then sweeps cleanly off to the left edge as the white mist parts to reveal Section 4.

### Section 4 — Interactive Golden-Hour Cityscape ("About")

- **Visual:** Full-screen golden-hour Tokyo skyline (`/scenes/tokyo-golden-hour.jpg`) with glowing warm sunset sun on the left, elevated train viaduct receding toward skyscrapers on the right, and rich orange-violet clouds.

- **Camera Arrival:** Smooth subtle zoom-out settle (`scale: 1.14 -> 1.0`) linked to scroll entry.

- **Left-Aligned Copy (`top-1/3 left-10 max-w-md`):**

  - 2-line white serif heading (`text-4xl md:text-5xl`):

    `A city of small lights,`

    `each one a story.`

  - Short subtle caption below (`Click any glowing light across the skyline to explore my story.`).

- **Interactive Glowing Landmark Hotspots:**

  - Place 5 clickable glowing beacon dots positioned accurately across the skyline (e.g., Horizon Tower, Elevated Line, Studio District, Night Shift, Open Source).

  - Each beacon has a glowing warm-white/amber core, pulsing double outer ripple rings, and a subtle hover tooltip.

- **Interactive Dark Glass Story Card:**

  - Clicking any hotspot smoothly animates in a dark frosted-glass popover card (`max-w-md rounded-2xl p-6`) displaying the chapter eyebrow, serif title, concise bio paragraph, key stat/highlight, and a close (`×`) button (clicking another light crossfades directly to the new story).

- **Scroll Transition Out:** Smooth forward zoom (`scale: 1 -> 1.15`) + crossfade into Section 5.

### Section 5 — Japanese Railway Crossing & Scroll-Driven Passing Train ("Experience")

- **Visual:** Full-screen sunlit Japanese railway crossing (`/scenes/railway-crossing.jpg`) with blue sky, cherry blossom branches on the left, striped crossing gates (`fumikiri`), and train tracks curving straight into the distance. Add subtle alternating red flashing crossing lights at the signal posts.

- **Left-Aligned Copy:**

  - 2-line white serif heading (`text-4xl md:text-5xl`):

    `Every role, a`

    `station on the line.`

  - Subtle caption below (`Select a station along the line to inspect the journey.`).

- **Bottom Horizontal Railway Station Timeline:**

  - Positioned cleanly across the lower band (`bottom-12 left-10 right-10`): a thin luminous white horizontal rail line with 4 clickable circular glowing station nodes, each showing its year and short station/company label beneath it. Active node glows crimson/white with an expanding halo.

- **Right-Side Floating Frosted-Glass Experience Panel:**

  - Clicking any station opens/updates a sleek right-aligned dark glass panel (`w-[380px] rounded-2xl p-6`) showing Role Title (e.g., `Senior Full Stack Engineer`), Company, Date Range, 3 crisp bullet achievements, and compact tech stack pills.

- **Scroll-Scrubbed Passing Train Finale (Pinned Exit):**

  - Pin this section (`220vh`). For the first 55% of scroll, the user explores stations freely.

  - From 55% to 100% scroll, the text, timeline, and glass panel smoothly fade out while a **white-and-blue Japanese commuter train layer (`/scenes/commuter-train.png` or animated perspective train SVG/canvas)** emerges small from the vanishing point on the tracks and **zooms smoothly forward right toward the camera (`scale: 0.12 -> 2.4`, shifting along the rail perspective curve)** with subtle motion blur before crossfading into Section 6.

### Section 6 — Mountain & Cherry Blossom Window ("Education & Credentials")

- **Visual:** Full-screen dusk vista (`/scenes/sakura-mountains.jpg`) framed with soft pink cherry blossom branches on the left and sweeping misty snow-capped twilight mountains on the right. Subtle falling sakura petals drifting across the foreground canvas.

- **Camera Motion:** Gentle horizontal parallax pan + subtle zoom (`scale: 1.08 -> 1.0`) mimicking looking out a moving train window.

- **Left-Aligned Heading:**

  - 2-line white serif heading (`text-4xl md:text-5xl`):

    `Lessons learned by`

    `window seat.`

- **3-Column Horizontal Frosted-Glass Cards (Lower Half):**

  - Clean 3-column responsive grid (`grid-cols-1 md:grid-cols-3 gap-5`) sitting across the bottom half of the scene:

    1. `B.Sc. Computer Science` (University, timeline, focus/honors)

    2. `AWS Certified Solutions Architect` (Issuer, year, specialization)

    3. `Cloud & Systems Engineering` (3rd degree/certification card)

  - Dark frosted glass cards with delicate top-edge highlight, crisp typography, and smooth upward hover lift (`-translate-y-1.5`).

- **Scroll Transition Out:** Seamless dusk-to-midnight vertical dissolve into Section 7's starry sky.

### Section 7 — Interactive Star Constellation Map ("Skills")

- **Visual:** Full-screen starry Milky Way panorama (`/scenes/milkyway-constellation.jpg`) featuring a glowing crescent moon in the upper-left, sweeping violet-cyan galaxy clouds, and misty mountain silhouettes below.

- **Left-Aligned Heading (`max-w-sm`):**

  - 3-line white serif heading (`text-4xl md:text-5xl`):

    `Every skill, a star.`

    `Together, a`

    `constellation.`

  - Subtle caption underneath (`Click any star in the constellation to inspect tools & mastery.`).

- **Interactive SVG Constellation Overlay (Center-Right Sky):**

  - Render 10–12 interactive glowing stars grouped into 3–4 connected constellations (Frontend, Backend, Cloud & DevOps, AI & Systems) joined by delicate translucent constellation lines (`stroke="rgba(255,255,255,0.28)"`).

  - Stars gently twinkle at staggered intervals; hovering a star brightens its connected lines, scales the star with a soft cyan-white aura, and displays its name label.

- **Bottom-Right Frosted-Glass Skill Inspector Card:**

  - Clicking any star smoothly opens/updates a compact dark frosted-glass card at bottom-right (`w-[340px] rounded-2xl p-5`), showing the selected skill (e.g., `Docker & Cloud`), constellation category badge, proficiency meter bar, concise experience summary, and related tool chips.

### Section 8 — Sweeping Red Ribbon Sky Transition & 6-Card Projects Gallery

- **Pinned Sky Ascent Transition (`180vh`):**

  - Scrolling out of the dark constellation sky smoothly pans/crossfades upward into a radiant bright daytime anime sky filled with huge white clouds (`/scenes/red-ribbon-sky.jpg`).

  - A dramatic **crimson red silk ribbon** sweeps diagonally from bottom-left to top-right across the clouds (animated via scroll-linked `clip-path` / SVG stroke + floating glowing motes).

- **6-Card Projects Grid (`max-w-5xl mx-auto` centered over the sky & red ribbon):**

  - As the ribbon settles, 6 rounded vertical visual cards (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`) stagger smoothly into view (`opacity: 0, y: 40 -> opacity: 1, y: 0`).

  - Each card (`aspect-[4/5] rounded-2xl overflow-hidden`) displays a full-bleed anime-style scene thumbnail, subtle dark bottom gradient, clean serif project title, 1-line summary, and tiny tag pill. Hover zooms the card image smoothly (`scale-105`) with soft white border glow.

  - Default 6 showcase titles matching the visual vibe: `Skyline Pulse`, `Musubi`, `Tiamat Search`, `Ekiden Pipeline`, `Starlight Commerce`, `Kaguya UI`.

- **Interactive 2-Column Split Project Detail Modal:**

  - Clicking any project card opens a centered glass/obsidian modal (`max-w-4xl w-full rounded-2xl overflow-hidden`) over a blurred dimmed backdrop (`backdrop-blur-md bg-black/65`):

    - **Left Column (50%):** Full-bleed vibrant square/portrait anime artwork for that project.

    - **Right Column (50%):** Deep dark panel (`#0b0f1c`) with top-right close (`×`) button, category eyebrow, large serif project title (e.g., `Ekiden Pipeline`), overview description, clean key-value rows (Role, Year, Key Metric), tech stack pill tags, and `Live Demo` + `Source Code` action buttons.

    - Supports `Escape` key and outside-click to close smoothly.

### Section 9 — Twilight Horizon Finale ("Contact")

- **Visual:** Full-screen iconic twilight (*Kataware-doki*) mountain crater horizon (`/scenes/twilight-finale.jpg`) with warm orange-gold sunset glow along the ridge, deep twilight blue sky above, streaking shooting stars/comets from upper-right, and a sweeping crimson red ribbon across the dark mountain foreground. Add an ambient canvas layer of occasional soft shooting stars.

- **Centered Finale Typography & Links:**

  - Large luminous white serif headline (`text-4xl md:text-6xl`): `Until Our Paths Cross Again.`

  - Subtle personal sign-off subtitle underneath.

  - Row of refined frosted-glass pill buttons: `Email Me`, `GitHub`, `LinkedIn`, `Resume`.

## ASSET FALLBACK & DATA ARCHITECTURE (CRITICAL)

- Store ALL personal info, hotspots, experience stations, education cards, constellation stars, and project items inside a single clean file `src/data/portfolioData.ts` so every text detail can be edited in one place.

- Reference all background scenes from `/scenes/<filename>` (`hero-day-sky.jpg`, `night-comet-sky.jpg`, `character-stage-1.jpg`, `character-stage-2.jpg`, `character-stage-3.jpg`, `tokyo-golden-hour.jpg`, `railway-crossing.jpg`, `commuter-train.png`, `sakura-mountains.jpg`, `milkyway-constellation.jpg`, `red-ribbon-sky.jpg`, `twilight-finale.jpg`).

- **Important:** Include rich atmospheric Makoto Shinkai CSS gradients + painted SVG/canvas sky & mountain fallbacks beneath every `<img>` so that even before custom images are uploaded, the site looks lush and alive — and the instant the images are placed in `public/scenes/`, they render full-bleed with `object-cover` automatically.

- Ensure smooth 60fps performance, clean responsive behavior on laptop/desktop and mobile, and zero overlapping/clipped text.

## [CUSTOMIZE YOUR INFO — EDIT OR KEEP AS DEFAULT]

- Name: Alex Rivera

- Role: Full Stack Developer

- Email / GitHub / LinkedIn: placeholder links in `src/data/portfolioData.ts`

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d9fd3596-9972-527c-8dbd-c8ffd4aa6ba7).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
#   s h a r u n - y n - p o r t f o l i o  
 