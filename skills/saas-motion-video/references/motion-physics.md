# Framer-Grade Motion Physics, FX Variety & Choreography Guide

Go far beyond simple shake. Combine **optical focus pulls, directional whip zooms, mask wipes, micro-glitch cuts, staggered kinetic typography, and authentic interactive UI motion** (`60fps`).

## 1. Spring & Easing Curves

- **Framer Smooth Settle:** `spring({ fps, config: { damping: 16, stiffness: 195, mass: 0.78 } })`
- **Tactile Pop / Emoji:** `spring({ fps, config: { damping: 12, stiffness: 215, mass: 0.72 } })`
- **Editorial Mask Clip:** `spring({ fps, config: { damping: 18, stiffness: 190, mass: 0.8 } })`
- **Camera Drift:** `Easing.bezier(0.25, 0.46, 0.45, 0.94)` (`1.00 -> 1.035` gentle continuous zoom).

## 2. FX Toolkit Beyond Shake (`TransitionFX.tsx` + `OpticalCamera.tsx`)

| Effect Component | Best Use Case | Paired SFX |
| :--- | :--- | :--- |
| **`ZoomWhipTransition`** | Scene entrances & energetic zoom-in / zoom-out cuts | `fast_whoosh.mp3`, `whip.wav`, `cine_whoosh_fast.mp3` |
| **`RadialIrisWipe`** | Hook -> Product Reveal directly on musical bass drop | `geomorphism_boom.mp3`, `impact_drop.wav` |
| **`MaskSlideReveal`** | Crisp editorial clip-path entrance for mockups & cards | `pixabay_swoosh.mp3`, `whoosh.wav` |
| **`SubtleGlitchSlice`** | Short `6–8 frame` digital RGB slice on tech feature cuts | `pixabay_glitch_whoosh.mp3`, `laser_sweep.wav` |
| **`AmbientBeamSweep`** | Diagonal studio glass sheen across brand cards & phones | `swell.wav` |
| **`OpticalCamera`** | Controlled impact pulse (`strength: 6–18px`, `blur: 1.5–4.5px`, `chromatic: 2–8px`) | `thump.wav`, `big_impact.mp3` |

## 3. Kinetic Typography Scale & Motion (`KineticTypography.tsx`)

Never render every headline at the exact same static size:
- **Dynamic Scale Contrast:** Pair `28–32px` muted kickers with oversized `96–132px` hero numbers/keywords and `36–42px` tight sublines (`EditorialScaleLockup`).
- **Staggered Word Pops:** Use `WordByWordPop` (`staggerFrames: 4`) to animate key phrases word-by-word with selective enlarged emphasis words and blur-in settles (`11px -> 0px`).
- **Strict Readability Rule:** Never stack heavy camera blur on top of small UI copy; resolve focus pulls within `12–16` frames.

## 4. Product-Authentic Interactive Motion (`InteractiveUI.tsx`)

- **AI / Search Flows:** `StreamingPromptBar` (letter-by-letter prompt + send button click) -> `ThinkingShimmer` (rotating real scraped brand mark + gradient bar sweep) -> `StreamedResponseCard` (live word-streamed canvas).
- **Workflow Pipelines:** Top tool chip dock -> cursor drags node -> `BezierWire` draws (`strokeDashoffset`) -> file drops -> sequential completion checkmarks.
- **Physical Device Motion:** Rotate `BevelPhone3D` (`rotateZ: -90 -> 0`) smoothly when transitioning between landscape book/video modes and portrait views.
