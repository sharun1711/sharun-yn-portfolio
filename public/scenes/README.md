# Scene Artwork & Google Flow Video Slots

This portfolio supports a 3-layer fallback stack for every scene:
1. **Google Flow Video** (`public/scenes/videos/*.mp4`) — automatically lazy-loaded and paused when off-screen or hidden.
2. **High-Resolution Anime Artwork** (`public/scenes/*.jpg` / `.png`) — used as static poster and visual backdrop.
3. **Hand-Painted SVG Anime Fallback** (`PaintedScene`) — rendered automatically when no media files are present yet.

## 1. Google Flow Videos (`public/scenes/videos/`)
Drop your 16:9 compressed `.mp4` videos into `public/scenes/videos/` using these exact filenames:

- `scene-1-landing-sky.mp4` — Scene 1: Magical Landing Sky (Hero)
- `scene-2-meteor-shower.mp4` — Scene 2: Meteor Shower & Celestial Magic (Night / Profile)
- `scene-3-city-sunset.mp4` — Scene 3: Japanese City at Golden Sunset (About Me)
- `scene-4-railway-crossing.mp4` — Scene 4: Iconic Railway Crossing (Experience)
- `scene-5-mountain-twilight.mp4` — Scene 5: Mountain Landscape & Twilight (Journey Interlude)
- `scene-6-red-ribbon.mp4` — Scene 6: The Magical Red Ribbon (Memory Gallery Sky)
- `scene-7-night-constellation.mp4` — Scene 7: Night Sky & Constellation Universe (Skills)
- `scene-8-twilight-ending.mp4` — Scene 8: Final Cinematic Destination (Contact)

## 2. Static Scene Images (`public/scenes/`)
Optional 16:9 artwork (1920x1088) for instant posters / non-video fallbacks:

`hero-day-sky.jpg`, `night-comet-sky.jpg`, `character-stage-1.jpg`, `character-stage-2.jpg`,
`character-stage-3.jpg`, `tokyo-golden-hour.jpg`, `railway-crossing.jpg`, `commuter-train.png`,
`sakura-mountains.jpg`, `milkyway-constellation.jpg`, `red-ribbon-sky.jpg`, `twilight-finale.jpg`

## 3. Project Thumbnails (`public/scenes/projects/`)
`exammate-ai.jpg`, `ai-voice-assistant.jpg`, `student-care-ai.jpg`,
`code-image-bridge.jpg`, `red-thread-portfolio.jpg`, `rose-milk-storyboard.jpg`

## 4. Resume / CV (`public/resume.pdf`)
Drop your PDF resume at `public/resume.pdf` to wire up the **Download CV** button in the Contact scene.
