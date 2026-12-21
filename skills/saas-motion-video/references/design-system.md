# Senior Visual Design System

Good motion graphics look effortless because typography, spatial rhythm, color restraint, design psychology, and product clarity work together.

> Also read [`design-psychology.md`](./design-psychology.md) for Gestalt grouping, Hick's/Von Restorff laws, 60-30-10 hierarchy, and negative-space rules.

## 1. Anti-AI-Slop, Zero Micro-Label & Smart Mockup Restraint (Mandatory)

- **No "AI" tags or buzzwords** anywhere in UI overlays, pills, or captions unless the real product UI explicitly contains them.
- **Zero Tiny Eyebrow Pills / Micro-Explanations:** Do **NOT** float tiny uppercase badges (`[ FEATURE 01 ]`, `[ LIVE SYNC ]`, `[ SMART ENGINE ]`), filler sub-captions, or decorative glass-box tags above headlines or cards. If deleting a small label keeps the frame clear, delete it.
- **Zero Uninvited Pink / Purple Gradients:** NEVER use pink, purple, violet, lavender, or magenta gradients unless those exact colors exist in the scraped `brand_manifest.json`! Default strictly to clean neutrals (`cleanBokeh`, `studioLight`, `warmStone`, `graphite`, `deepCharcoal`) or `brandColors={{ primary, secondary, isDark }}`.
- **60-30-10 Color Discipline (No Random Color Drift):** Lock **60%** neutral surface, **30%** structural secondary tone, **10%** primary brand accent (optional secondary brand accent strictly for state contrast). Never invent extra colors mid-video.
- **Smart Mockup Restraint (`<= 25–35%` scenes max):**
  - Do **NOT** wrap every scene inside a phone or laptop bezel.
  - Use full hardware mockups (`BevelPhone3D`, `BevelLaptop3D`) **ONLY** when hardware context truly matters (e.g., Android <-> Windows transfer, physical 90° phone rotation, or mobile app overview).
  - For all other beats, use **Reference Patterns**: full-canvas kinetic typography, `InlinePillHeadline`, `TiltedSheet3D` (macro floating tilted UI sheet without bezel chrome), `FocusBracketReveal`, and spatial card grids.
- **No unnecessary headline boxes:** Set headlines directly on the atmospheric stage; reserve cards and `LiquidGlassPanel` strictly for real product UI, floating interactive overlays, and rich-backdrop glass surfaces.
- **Purposeful Negative Space (`35–50%`):** Leave breathing room around the single focal point per beat — never crowd corners with fake sparkles, dots, or status chips.

## 2. Typography Discipline & Scale Contrast (Max 2 Fonts)

1. **Primary Sans (`SF Pro Display` / `Inter` / Scraped Brand Font):** Crisp grotesque for headlines, inline pill sentences, and UI labels (`letterSpacing: -0.04em`).
2. **Optional Secondary Display (`Creato Display` / Geometric):** Reserved strictly for oversized numerals (`>= 96px`) or rotary dial figures.
- **Dynamic Size Rhythm (`>= 1.5x` ratio between tiers):** Alternate scale cleanly between beats (`28–34px` concise setup -> `104–134px` metric/number -> `54–74px` inline pill action -> `38px` subline) rather than repeating the same mid-size title every cut.

## 3. Dynamic Stage Progression (Brand-Locked First)

Rotate stage moods rhythmically across the storyboard using `StageGradients.tsx` presets while staying strictly inside the scraped brand palette:
- **Neutral Studio Defaults (Safe for Any Brand):** `cleanBokeh`, `studioLight`, `warmStone`, `alabaster`, `graphite`, `deepCharcoal`, `obsidian`, `midnightSlate`.
- **Brand-Parameterized Stage (`brandColors={{ primary, secondary, isDark }}`):** Automatically builds tonal, non-rainbow ambient washes straight from `brand_manifest.json`.
- **Hue-Specific Presets (ONLY when matching the real brand):** `cobaltStripes` / `horizonBlue` / `sapphire` (blue brands), `aqua` (teal/emerald brands), `champagne` (warm neutral brands).
- **Opt-In Purple ONLY (`violetVignette` / `lavender`):** STRICTLY forbidden unless violet/purple is an official color in the target brand's palette.
- **Optional Single Texture:** Pass `texture="filmGrain"` / `"paperStock"` / `"architecturalGrid"` / `"halftoneDots"` at `0.03–0.07` opacity only when tactility or banding control adds polish (see [`optics-glass-textures.md`](./optics-glass-textures.md)).
- **Coherent Lighting & Grounded Shadows (`LightingAndShadows.tsx`):**
  - Keep one consistent light source per scene (`lightFrom="top-left"` 135° default) on `StageGradient` (`lighting="soft" | "dramatic"`), `BevelPhone3D`, `BevelLaptop3D`, `TiltedSheet3D`, and `LiquidGlassPanel`.
  - Apply 3-tier layered shadows (`buildLayeredShadow`) and `GroundedContactShadow` wherever 3D mockups, floating sheets, or glass cards sit above the stage — and **zero shadows** on flat headline typography.
  - On dark stages (`graphite`, `deepCharcoal`, `obsidian`), add `RimLightHalo` behind hero hardware or floating UI so dark edges separate crisply from the backdrop.

## 4. Real Product Assets, Logos & Selective 3D Elements

- **Logo Integrity:** Use scraped official `.svg`/`.png` brand marks at true `1:1` or native aspect ratio (`objectFit: "contain"`). Never crop or squash banners inside square containers.
- **Selective Apple 3D Emojis:** Place at most `1–2` Apple iPhone PNGs (`fetch_apple_emojis.py`) when human emotion/punctuation fits—zero emojis needed when clean SaaS UI icons/brand marks tell the story better.
