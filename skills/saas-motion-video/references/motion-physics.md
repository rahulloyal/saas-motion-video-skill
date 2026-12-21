# Framer-Grade Motion Physics, Morphing & Optical Choreography

Model the tactile continuity of top SaaS launch reels: **micro-scenes (`1.2s–2.8s` per visual beat), morphing UI-in-text transitions, purposeful 3D perspective & zoom choreography, and crisp SFX-locked micro-motion**.

> Read [`optics-glass-textures.md`](./optics-glass-textures.md) before using Liquid Glass, Chromatic Aberration/Blur, Fisheye, or procedural Textures — **use strictly where needed** (max 2 optical effects per shot, zero stacking).

## 1. Spring & Easing Curves (`60fps`)

- **Framer Smooth Settle:** `spring({ fps, config: { damping: 16, stiffness: 195, mass: 0.78 } })`
- **Tactile Pill / Pop:** `spring({ fps, config: { damping: 13, stiffness: 205, mass: 0.72 } })`
- **Editorial Mask Clip:** `spring({ fps, config: { damping: 18, stiffness: 190, mass: 0.8 } })`
- **Snappy Crash Zoom:** `Easing.bezier(0.76, 0, 0.24, 1)`
- **Camera Drift:** Continuous `Easing.bezier(0.25, 0.46, 0.45, 0.94)` (`1.00 -> 1.04`).

## 2. Signature Reference Patterns (`ReferencePatterns.tsx`, `TransitionFX.tsx` & `OpticsAndGlass.tsx`)

| Pattern | Visual Behavior | Paired SFX |
| :--- | :--- | :--- |
| **`InlinePillHeadline`** | Animated avatar cluster, badge, or button pill pops/morphs straight inside a headline | `ui_pop.mp3`, `pixabay_ui_pop.mp3` |
| **`TiltedSheet3D`** | Perspective-tilted floating UI sheet with optional `depthThickness` 3D slab edge & neutral rim | `fast_whoosh.mp3`, `click_tactile.wav` |
| **`Camera3DStage` + `DepthLayer3D`** | True animated 3D perspective rig with multi-plane parallax (`translateZ` + auto scale comp) | `cine_whoosh_fast.mp3`, `swell.wav` |
| **`LiquidGlassPanel`** | Optical bevel refraction + sRGB chromatic `aberration` + procedural `frost` + glassmorphism + specular rim/sweep (`glassPreset`) — **hero surfaces only** | `ui_pop.mp3` |
| **`StudioKeyLight` / `GroundedContactShadow`** | Coherent studio key light + bounce fill + 3-tier directional cast & floor contact shadows + `RimLightHalo` | — (visual depth) |
| **`ChromaticAberrationStage` / `ChromaticTextReveal`** | Real SVG `sRGB` RGB split + directional chromatic blur via `feBlend mode="screen"` (bypasses at rest) | `GlitchSfx` (`pixabay_glitch_whoosh.mp3`, `laser_sweep.wav`) |
| **`FisheyeLensStage`** | Real radial barrel/pincushion lens warp with auto corner-zoom comp (`1–2` punches max per video) | `impact_drop.wav`, `geomorphism_boom.mp3` |
| **`SmoothKeyframedZoom` / `DollyZoomStage` / `CrashZoomStage` / `ZoomThroughPortal`** | Multi-keyframe smooth zoom-in/out with anticipation, velocity blur, and built-in `ZoomSfx` sync | `ZoomSfx` (`cine_whoosh_fast.mp3`, `fast_whoosh.mp3`, `whoosh.wav`, `cine_whoosh_impact.mp3`) |
| **`FocusBracketReveal`** | Four crisp corner brackets `[ Word ]` snap onto a hero action keyword over a moving faint echo backdrop | `switch_pop.wav`, `pixabay_glitch_whoosh.mp3` |
| **`RadialShockwaveReveal`** | Dark canvas bright star pinpoint blasts concentric glowing rings -> app icon snaps open -> flips back | `geomorphism_boom.mp3`, `swell.wav` |
| **`RollingDialCounter`** | Numeric dial ticks smoothly (`04 -> 10 minutes`) or KPI counts up cleanly on beat | `click_tactile.wav`, `ping.wav` |
| **`OrbitalAppWheel`** | Ecosystem app icons smoothly orbit a spinning central brand mark | `chime_luxury.wav` |
| **`ZoomWhipTransition`** | Smooth anticipated directional zoom-in / zoom-out whip with velocity blur, optional `chromaticPeak` & built-in `withSfx` | `ZoomSfx` (`cine_whoosh_fast.mp3`, `whoosh.wav`) |
| **`MaskSlideReveal`** | Crisp `clip-path` editorial reveal for UI panels & response cards | `pixabay_swoosh.mp3`, `whoosh.wav` |
| **`SubtleGlitchSlice`** | Multi-band `6–10f` controlled digital slice + SVG sRGB aberration + automatic `GlitchSfx` (`withSfx`) | `GlitchSfx` (`pixabay_glitch_whoosh.mp3` + `switch_pop.wav` / `laser_sweep.wav`) |

## 3. Continuous Morphing & Camera Discipline

- **Macro UI Zooms:** Use `CrashZoomStage` targeting the exact button/row coordinate (`scale(1.0) -> scale(1.65)`) so velocity blur hits peak mid-move and settles razor-sharp on click.
- **Restraint Over Spectacle:** Smooth morphs, eye-trace continuity, and clean negative space carry `70–80%` of transitions. Reserve shake (`strength: 6–14px`), chromatic aberration (`1.5–6px`), and fisheye (`0.12–0.42`) strictly for motivated peaks (`<= 2` optical FX per shot).
- **Interactive AI & Product Flows (`InteractiveUI.tsx`):** Letter-by-letter `StreamingPromptBar` -> brand-locked `ThinkingShimmer` -> `StreamedResponseCard` or bezier `BezierWire` node pipelines.
