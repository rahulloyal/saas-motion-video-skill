# Senior Visual Design System

Good motion graphics look effortless because typography, spatial rhythm, color restraint, and product clarity work together.

## 1. Anti-AI-Slop & Smart Mockup Restraint (Mandatory)

- **No "AI" tags or buzzwords** anywhere in UI overlays, pills, or captions unless the real product UI explicitly contains them.
- **Smart Mockup Restraint (`<= 25–35%` scenes max):**
  - Do **NOT** wrap every scene inside a phone or laptop bezel.
  - Use full hardware mockups (`BevelPhone3D`, `BevelLaptop3D`) **ONLY** when hardware context truly matters (e.g., Android <-> Windows transfer, physical 90° phone rotation, or mobile app overview).
  - For all other beats, use **Reference Patterns**: full-canvas kinetic typography, `InlinePillHeadline` (UI badges embedded straight inside the sentence), `TiltedSheet3D` (macro floating tilted UI sheet without keyboard/bezel chrome), `FocusBracketReveal`, and spatial card grids.
- **No unnecessary headline boxes:** Set headlines directly on the atmospheric stage; reserve cards exclusively for real product UI, workflow nodes, and interactive states.
- **No rainbow palettes:** Pick **1 primary brand accent** + **1 secondary accent** pulled directly from `scrape_brand_assets.py` (`brand_manifest.json`).

## 2. Typography Discipline & Scale Contrast (Max 2 Fonts)

1. **Primary Sans (`SF Pro Display` / `Inter` / Scraped Brand Font):** Crisp grotesque for headlines, inline pill sentences, and UI labels (`letterSpacing: -0.04em`).
2. **Optional Secondary Display (`Creato Display` / Geometric):** Reserved strictly for oversized numerals (`>= 96px`) or rotary dial figures.
- **Dynamic Size Rhythm:** Alternate scale aggressively between beats (`28–34px` setup kicker -> `104–134px` metric/number -> `54–74px` inline pill action -> `38px` subline) rather than repeating the same mid-size title every cut.

## 3. Dynamic Stage Progression (Avoid Static Backgrounds)

Rotate stage moods rhythmically across the storyboard using `StageGradients.tsx` presets:
- **Crisp Bokeh Light (`cleanBokeh`):** Ultra-clean bright `#FFFFFF` with soft subtle corner radial washes.
- **Vertical Cobalt Light Stripes (`cobaltStripes`):** Soft blurred vertical light bars behind tilted UI sheets and cursor zooms.
- **Split Horizon (`horizonBlue`):** Clean bright top canvas meeting a bold solid accent lower horizon for metric/dashboard contrast.
- **Dramatic Vignette Cut (`violetVignette` / `obsidian`):** Momentary deep dark-accent vignette framing a bright tilted sheet or shockwave app icon reveal, then snapping back cleanly to crisp light.
- **Atmospheric Mesh (`champagne`, `sapphire`, `aqua`, `lavender`, `alabaster`):** Soft drifting 3-orb gradients. Never apply cheap saturated neon borders around text.

## 4. Real Product Assets, Logos & Selective 3D Elements

- **Logo Integrity:** Use scraped official `.svg`/`.png` brand marks at true `1:1` or native aspect ratio (`objectFit: "contain"`). Never crop or squash banners inside square containers.
- **Selective Apple 3D Emojis:** Place at most `1–2` Apple iPhone PNGs (`fetch_apple_emojis.py`) when human emotion/punctuation fits—zero emojis needed when clean SaaS UI icons/brand marks tell the story better.
