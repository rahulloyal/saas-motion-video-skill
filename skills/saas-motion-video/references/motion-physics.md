# Apple-Style Motion & Optical Physics Guide

Great motion feels weighted, crisp, and intentional—never jittery or over-blurred.

## 1. Easing & Spring Constants (`60fps`)

- **UI Card / Device Entrances:** `spring({ fps, config: { damping: 14, stiffness: 185, mass: 0.78 } })` — clean settle with zero cartoonish wobble.
- **Tactile Icon / Emoji Pops:** `spring({ fps, config: { damping: 11, stiffness: 215, mass: 0.72 } })` — slight crisp overshoot.
- **Typography Blur-In:** Combine `translateY: 36 -> 0px`, `opacity: 0 -> 1` (by `28%` progress), and `blur: 14px -> 0px` resolving cleanly by `70%` progress.
- **Camera Drift / Breathing:** Continuous `Easing.bezier(0.25, 0.46, 0.45, 0.94)` zoom (`1.00 -> 1.035` or `1.04 -> 1.00`) across each scene so no frame ever feels frozen.

## 2. Controlled Shake, Blur & Chromatic Budget

Shake and blur exist solely to sell **cuts, beat drops, and physical snaps**. Overuse ruins readability.

| Pulse Type | `strength` (px) | `blur` (px) | `chromatic` (px) | `fisheye` | `duration` (frames) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Scene Entry / Snap** | `6–10` | `1.0–2.0` | `2–4` | `0.12–0.22` | `10–14` |
| **Feature Impact / Drop** | `12–18` | `2.5–4.5` | `5–9` | `0.30–0.50` | `12–16` |
| **Major Hook -> Reveal Slam** | `18–26` | `4.0–6.0` | `8–14` | `0.50–0.80` | `14–18` |

- Always apply **exponential decay** (`Math.exp(-dt * 0.20)`) so effects vanish cleanly within `0.25s`.
- Never place a high-blur pulse directly on the reveal of small text or brand logos.

## 3. High-Craft Motion Patterns

1. **Radial Iris Morph Wipe (Drop Transition):** Expand an accent gradient circle from `scale(0)` to `scale(26)` over the last `28–34` frames of Scene 1, then shrink it out over the first `22–26` frames of Scene 2 so the drop cuts cleanly through color rather than hard-jumping.
2. **Physical 90° Phone Rotation (Landscape / Book Modes):** Rotate `BevelPhone3D` (`rotateZ: -90deg`) while matching inner content counter-rotation (`90deg`) for true landscape reader shots, then smoothly animate `rotateZ: -90 -> 0` when morphing back to portrait editor mode.
3. **Interactive Drag & Connected Node Pipeline:**
   - Show a top dock of tool chips (`+ Upload`, `+ Compress`, `+ Summarize`, `+ Export`).
   - Animate a realistic cursor dragging a node into place -> draw cubic bezier SVG wires via `strokeDashoffset` -> drag a PDF file chip onto the trigger node -> ripple completion ticks sequentially through each node.
4. **Live Ink & Slider Micro-Interactions:** Draw live SVG paths (`strokeDasharray` / `strokeDashoffset`) for signatures/highlights and animate slider thumbs + live megabyte counters (`42.8 MB -> 4.1 MB`) synced with real UI screenshots.
