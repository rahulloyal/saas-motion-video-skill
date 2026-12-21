# Optical Effects, Liquid Glass, 3D Perspective & Procedural Textures

Use these studio-grade optical tools **ONLY where storytelling or visual depth truly demands them** — restraint separates Apple-level commercial film from cluttered "template demo" video.

## 1. Strict Restraint Budget (Mandatory — "Only Where Needed")

> Having an effect in the kit does **NOT** mean every scene should use it. Clean typography + generous negative space + real UI still carry **70–80%** of every video.

| Effect | Max Usage Per Video | Where It Belongs | Where to SKIP It |
| :--- | :--- | :--- | :--- |
| **3D Perspective Rig (`Camera3DStage` / `DepthLayer3D`)** | `2–4` hero beats | Spatial UI reveals, multi-layer product cards, orbit transitions | Plain text definitions, dense tables, fast 1-second hook cuts |
| **Liquid Glass (`LiquidGlassPanel`)** | `1–2` hero surfaces per scene (`<= 3` scenes) | Floating dock bar, hero overlay modal, translucent lens over rich imagery/gradients | Tiny eyebrow tags, decorative label pills, plain headlines, white-on-white flat canvas |
| **Chromatic Aberration & Chromatic Blur (`ChromaticAberrationStage` / `ChromaticTextReveal`)** | `1–3` peaks (`6–14f` decay) | Beat-drop reveals, high-velocity whip transitions, brief digital impact snaps | Resting body text, pricing/metrics, continuous whole-video overlay |
| **Fisheye / Barrel Lens (`FisheyeLensStage`)** | `1–2` quick punches (`10–20f` or brief transition) | High-energy wide-angle hook, portal punch, kinetic drop hit | Reading UI text, legal/CTA frames, calm minimal/finance brands |
| **Pro Zooms (`DollyZoomStage`, `CrashZoomStage`, `ZoomThroughPortal`)** | `2–3` deliberate camera moves | Focusing a real UI button (`CrashZoom`), dramatic depth reveal (`DollyZoom`), diving into a new screen (`ZoomThroughPortal`) | Constant bouncing/zooming on every single cut |
| **Surface Textures (`TextureOverlay`)** | **Max `1` texture per scene** (`0.025–0.08` opacity) | Breaking flat gradient banding (`filmGrain`), editorial paper warmth (`paperStock`), hardware chassis (`brushedMetal`), dev backdrops (`architecturalGrid`) | Stacking 2+ textures together, high opacity that muddies UI or text |

**Hard Rule — Max 2 Optical Effects Simultaneously:**
Never stack `FisheyeLensStage` + heavy `ChromaticAberrationStage` + `LiquidGlassPanel` + `Camera3DStage` + `filmGrain` inside the same shot. Default resting frames to **zero aberration, zero fisheye, razor-sharp typography**.

---

## 2. True 3D Perspective Camera Rig (`OpticsAndGlass.tsx`)

Instead of flat 2D zooming or static tilted rectangles:
- Wrap multi-layer scenes inside `<Camera3DStage keyframes={[...]}>` with animated `perspective` (`780px` wide/dramatic -> `1700px` calm telephoto), `rotateX`, `rotateY`, `rotateZ`, `panX`, `panY`, and `dollyZ`.
- Place layers at distinct depths with `<DepthLayer3D z={...}>` (e.g., `-220` background accent field, `0` primary sheet, `+85` floating action card or cursor) so parallax moves physically when the camera orbits.
- Set `autoCompensateScale={true}` (default) so elements stay properly framed while exhibiting true depth shift.
- On `TiltedSheet3D`, pass optional `depthThickness={8}` (range `6–14`) to add tactile extruded card depth without bulky hardware bezels.

---

## 3. Proper Apple-Style Liquid Glass & Glassmorphism (`LiquidGlassPanel`)

Flat `backdrop-filter: blur()` alone only makes a cloudy frosted card. Real Liquid Glass combines **6 physical layers**:
1. **Optical Edge Refraction:** `<feImage>` deterministic rounded-bevel displacement map (`refractionMode="bevel"`) keeps the center flat/readable while bending backdrop pixels around the curved perimeter rim. Use `refractionMode="liquid"` sparingly for organic water-like tension waves.
2. **Real sRGB Chromatic Aberration (`aberration`):** Splits the refracted backdrop RGB channels (`<feColorMatrix>` + `<feOffset>` + `<feBlend mode="screen">` inside `colorInterpolationFilters="sRGB"`) so optical edge dispersion bends light like real curved crystal without blurring foreground text.
3. **Procedural Frost & Glassmorphism (`frost`, `blurPx`, `saturate`):** Adds micro-crystalline frost scatter on top of `blur() saturate()` — choose `glassPreset="liquid" | "frosted" | "crystal" | "prism"` or tune `frost` (`0..1`) directly.
4. **Directional Specular Bevel Rim & Sweep (`lightFrom`, `specularSweep`):** Masked `1.5px` angled linear gradient aligned with the scene key light (`top-left` 135°, `top-right` 225°) plus optional animated `SpecularSweep`.
5. **Subtle Prism Edge & Grounded Layered Shadow (`prismEdge`, `elevation`):** Whisper-quiet optical edge dispersion (`prismEdge: 0.14–0.44`) + 3-tier directional shadow via `buildLayeredShadow`.

> **Anti-Clutter Rule:** Liquid Glass needs **rich color, media, or grid geometry behind it** to refract. Never stick tiny text labels, badges, or fake status pills inside glass containers.

---

## 4. Real Chromatic Aberration & Chromatic Blur (`ChromaticAberrationStage`)

Never fake chromatic aberration with colored CSS `box-shadow` borders.
- `ChromaticAberrationStage` splits the actual rendered `SourceGraphic` into R, G, and B channels using `<feColorMatrix>`, offsets R and B in opposite vectors along `angleDeg`, optionally applies directional channel blur (`blurAmount` — keeping green anchored sharp for text legibility!), and recombines additively via chained **`<feBlend mode="screen">`**.
- **Critical Chromium Detail:** Always set `colorInterpolationFilters="sRGB"` on `<filter>` so Chromium doesn't default to `linearRGB` and produce dark/muddy fringes.
- **Auto-Bypass:** When `Math.abs(amount) < 0.15 && blurAmount < 0.15`, the filter is skipped completely so resting frames stay fast and crisp.
- **Text Reveal:** Use `ChromaticTextReveal` strictly for `1–2` dramatic dark-stage hero titles so RGB fringes settle smoothly onto razor-sharp ink.

---

## 5. True Fisheye / Barrel Lens & Smooth Keyframed SFX Zooms

- **`FisheyeLensStage`:** Uses a pure-TypeScript deterministic radial BMP displacement map (`buildDisplacementBmp`) fed into `<feImage>` + `<feDisplacementMap>` with cubic radial falloff (keeps center text cleaner, curves outer lines outward for barrel / inward for pincushion). Automatically applies corner-zoom compensation (`autoCompensateZoom`) so black edge gaps never show.
- **Optional Remotion Native Path (v4.0.464+):** If the project has `@remotion/effects` installed, `<Video>`, `<Img>`, `<Solid>`, or `<HtmlInCanvas>` layers also accept native `barrelDistortion({ amount: 0.25 })` and `chromaticAberration({ amount: 6, angle: 0 })`.
- **`SmoothKeyframedZoom` (Multi-Keyframe Zoom-In / Zoom-Out + SFX):** Accepts `ZoomKeyframe[]` (`{ frame, scale, panX, panY, rotateZ }`) with smooth cubic-bezier segment interpolation, velocity-derived motion blur (0 at rest), subtle chromatic surge, and automatic `<ZoomSfx>` sync on every zoom-in / zoom-out beat.
- **`DollyZoomStage` (Vertigo Effect):** Moves foreground closer while counter-scaling background away and shifting `perspective` (`1700px -> 820px`) for controlled cinematic tension.
- **`CrashZoomStage`:** Smooth anticipation-surge-settle curve (`smoothAnticipation={true}`) targeting `(originX, originY)` with **velocity-derived motion blur, optional micro-chromatic peak**, and synced `ZoomSfx` (`fast_whoosh.mp3` + lock `pop`).
- **`ZoomThroughPortal`:** Dives cleanly through a focal card, icon, or lens (`scale 1 -> 8.5`) into the next scene with automatic `ZoomSfx` (`cine_whoosh_impact.mp3` / `whoosh.wav`).

---

## 6. Coherent Studio Lighting & Grounded Shadows (`LightingAndShadows.tsx`)

- **Single Scene Light Direction (`lightFrom`):** Lock `"top-left"` (135° default) or `"top-right"` (225°) across `StageGradient` (`lighting="soft" | "dramatic"`), `StudioKeyLight`, `LiquidGlassPanel`, `TiltedSheet3D`, `BevelPhone3D`, and `BevelLaptop3D`. Specular highlights face the key light; cast shadows fall opposite.
- **3-Tier Physical Shadows (`buildLayeredShadow`):** Never use single harsh drop-shadows. Combine (1) tight contact shadow + (2) directional cast shadow + (3) soft ambient penumbra (+ optional subtle brand bounce tint on `hero`/`floating` surfaces).
- **Where Shadows Belong vs Skip:** Use `"hero"`/`"floating"` + `GroundedContactShadow` for 3D devices, floating cards, and Liquid Glass panels; use `"card"` for elevated UI prompts/responses; keep `"flat"` (zero shadow) on direct canvas headlines and inline pills. Use `RimLightHalo` behind dark-stage hardware so dark objects separate crisply.

---

## 7. Procedural Surface Textures (`SurfaceTextures.tsx`)

All `8` textures are 100% procedural (zero PNG downloads, crisp at 1080p/4K, unique sanitized SVG IDs):

| Preset | Mood / Use Case | Safe Opacity |
| :--- | :--- | :--- |
| **`filmGrain`** | Subtle 12fps-stepped 35mm grain; eliminates smooth gradient banding | `0.04–0.065` |
| **`frostedNoise`** | Static ultra-fine matte sand texture on dark/obsidian or glass backdrops | `0.03–0.055` |
| **`paperStock`** | Warm editorial cotton/newsprint fibers (docs, finance, calm productivity) | `0.045–0.075` |
| **`halftoneDots`** | Clean print/editorial dot matrix (use with `edgeFade={true}`) | `0.04–0.08` |
| **`brushedMetal`** | Anisotropic horizontal brushed titanium/aluminum for hardware scenes | `0.035–0.065` |
| **`architecturalGrid`** | Hairline blueprint/graph lines for dev/engineering SaaS (use with `edgeFade={true}`) | `0.04–0.075` |
| **`linenWeave`** | Subtle woven diagonal texture for luxury/craft brands | `0.03–0.055` |
| **`scanlines`** | Ultra-fine raster lines for CLI/terminal beats only | `0.025–0.05` |

Match blend modes cleanly (light stages use `multiply`, dark stages use `screen` — handled automatically by `dark={true|false}`).
