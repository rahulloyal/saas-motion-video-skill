# Framer-Grade Motion Physics, Morphing & Reference Choreography

Model the tactile continuity of top SaaS launch reels: **micro-scenes (`1.2s–2.8s` per visual beat), morphing UI-in-text transitions, macro camera zooms, and crisp SFX-locked micro-motion**.

## 1. Spring & Easing Curves (`60fps`)

- **Framer Smooth Settle:** `spring({ fps, config: { damping: 16, stiffness: 195, mass: 0.78 } })`
- **Tactile Pill / Pop:** `spring({ fps, config: { damping: 13, stiffness: 205, mass: 0.72 } })`
- **Editorial Mask Clip:** `spring({ fps, config: { damping: 18, stiffness: 190, mass: 0.8 } })`
- **Camera Drift:** Continuous `Easing.bezier(0.25, 0.46, 0.45, 0.94)` (`1.00 -> 1.04`).

## 2. Signature Reference Patterns (`ReferencePatterns.tsx` + `TransitionFX.tsx`)

| Pattern | Visual Behavior | Paired SFX |
| :--- | :--- | :--- |
| **`InlinePillHeadline`** | Animated avatar cluster, badge, or button pill pops/morphs straight inside a headline (`"See [avatars] who's in"`) | `ui_pop.mp3`, `pixabay_ui_pop.mp3` |
| **`TiltedSheet3D`** | Perspective-tilted (`rotateX`, `rotateY`) floating UI sheet with perimeter rim glow + macro row zoom-in (zero laptop/phone bezel clutter) | `fast_whoosh.mp3`, `click_tactile.wav` |
| **`FocusBracketReveal`** | Four crisp corner brackets `[ Word ]` snap onto a hero action keyword over a moving faint echo backdrop | `switch_pop.wav`, `pixabay_glitch_whoosh.mp3` |
| **`RadialShockwaveReveal`** | Dark canvas bright star pinpoint blasts concentric glowing rings -> app icon snaps open -> flips back to crisp light | `geomorphism_boom.mp3`, `swell.wav` |
| **`RollingDialCounter`** | Numeric dial ticks smoothly (`04 -> 10 minutes`) or KPI counts up cleanly on beat | `tick/click_tactile.wav`, `ping.wav` |
| **`OrbitalAppWheel`** | Ecosystem app icons smoothly orbit a spinning central brand mark | `chime_luxury.wav` |
| **`ZoomWhipTransition`** | Directional zoom-in / zoom-out whip transition with clean focus blur | `whip.wav`, `cine_whoosh_fast.mp3` |
| **`MaskSlideReveal`** | Crisp `clip-path` editorial reveal for UI panels & response cards | `pixabay_swoosh.mp3`, `whoosh.wav` |
| **`SubtleGlitchSlice`** | Brief `6–8f` controlled RGB digital slice for tech transitions | `pixabay_glitch_whoosh.mp3`, `laser_sweep.wav` |

## 3. Continuous Morphing & Camera Discipline

- **Macro UI Zooms:** Instead of showing a tiny full dashboard where nothing is readable, zoom smoothly into one exact table row, toggle switch, or prompt card (`scale(1.0) -> scale(1.65)` centered on the button) as the cursor clicks it.
- **Controlled Shake Budget:** Reserve optical shake (`strength: 6–14px`, `blur: 1.5–4.5px`, `10–14f` decay) strictly for hard drops/slams. Smooth morphs, pans, and focus pulls carry 80% of transitions.
- **Interactive AI & Product Flows (`InteractiveUI.tsx`):** Letter-by-letter `StreamingPromptBar` -> spinning mark `ThinkingShimmer` -> `StreamedResponseCard` or bezier `BezierWire` node pipelines.
