---
name: saas-motion-video
description: >-
  Create studio-grade 60fps Apple-style and Framer-Motion SaaS promo videos and Instagram Reels (9:16 or 16:9) in Remotion. Automates web brand scraping (real logos, CSS palettes, media), full pre-production video blueprinting, authentic interactive product UI sequences (live prompt typing, thinking shimmer, streamed outputs, node pipelines, 3D beveled mockups), selective Apple 3D emojis, varied big/small kinetic typography, zoom/whip/mask/glitch/blur FX, free ElevenLabs-grade Hindi & English VO mastering, beat-synced music ducking, and 27 curated SFX. Use whenever the user asks to script, plan, design, edit, or render a SaaS promo video, product launch video, ad reel, or motion-graphics explainer.
license: MIT
compatibility: Works with Claude Code, Codex, Copilot, Cursor, Antigravity, and Agent Skills hosts; requires Node.js, Python 3.8+, and ffmpeg/ffprobe for rendering and audio prep.
metadata:
  version: "1.1.0"
  author: Rahul Loyal
---

# SaaS Motion-Graphics Video Skill

Produce human-directed, senior-designer SaaS videos and Reels (`60fps`) that feel authentically crafted for the exact brand—never generic or "AI-generated."

Resolve `SKILL_DIR` as the directory containing this `SKILL.md`. Reference sibling files using `${SKILL_DIR}/references/...`, `${SKILL_DIR}/scripts/...`, `${SKILL_DIR}/templates/...`, and `${SKILL_DIR}/assets/sfx/...`.

## 1. Pre-Flight Brief (Confirm Before Building)

Collect or verify these 5 inputs first—never guess unpromoted platforms or invent fake logos/features:
1. **Format & Length:** `9:16` (`1080×1920`, `60fps`, `35–55s` Reels/Ads) or `16:9` (`1920×1080`, `60fps`).
2. **Product URL & Real Assets:** Official website URL for live scraping + any local app screenshots, screen recordings, and icons.
3. **Target Platforms Only:** Explicitly verify which platforms to promote (e.g., Android & Windows only — omit unrequested platforms completely).
4. **Script & Voiceover Mode:** **Hindi**, **Hinglish**, or **English**. Support both user-supplied ElevenLabs audio (or outputting an ElevenLabs-ready script first) AND free built-in studio neural VO (`generate_free_vo.py`).
5. **Mood & Pacing:** Light atmospheric mesh vs. restrained obsidian dark (always derived from the scraped brand palette), plus script-matched music tempo/energy.

## 2. Progressive 7-Stage Production Workflow

Load each guide only when reaching its stage:

### Stage 0 — Web Brand Scraping & Pre-Production Blueprint (Mandatory First Step)
- Read `${SKILL_DIR}/references/brand-research.md`.
- If a product URL/slug is available, run `${SKILL_DIR}/scripts/scrape_brand_assets.py --url <url> --slug <slug> --out public/brand_assets` to pull **real official logos (SVG/PNG), exact CSS/brand hex colors, detected fonts, and OG/product media** directly from the web—never hand-draw crude fake brand marks or pick unrelated colors.
- Write out the full **Pre-Production Video Blueprint** before writing TSX code:
  1. Scene-by-scene flow (`Hook -> Reveal -> 3–4 Product Demos -> Platform CTA`)
  2. Locked brand color palette (`base`, `surface`, `primary`, `secondary`, `ink`, `muted`)
  3. Font pairing (max `2` fonts) and dynamic big/small typography hierarchy
  4. Exact components, authentic product UI flows (e.g. prompt typing -> thinking shimmer -> live generation for AI apps), FX, and SFX per scene.

### Stage A — Point-to-Point Script & Beat Pacing
- Read `${SKILL_DIR}/references/script-playbook.md`.
- Write crisp, concrete lines (`<= 12 words` per beat, zero over-explanation, zero filler, zero AI buzzwords).
- Leave `0.35s–0.60s` breathing pauses between phrases so FX, whooshes, and beat drops land cleanly.

### Stage B — Senior Visual Design System
- Read `${SKILL_DIR}/references/design-system.md`.
- Enforce **max 2 fonts** and **1 primary + 1 secondary brand accent** on refined multi-stop gradients or softly feathered obsidian key-lights.
- Zero AI slop: no `"AI-Powered"` / `"Smart"` badges, no neon cyberpunk glows, no squished logos, no unnecessary card containers around headlines.
- Use **Apple 3D emojis** selectively (`<= 2` per emotional beat) and **real 3D beveled mockups** (`BevelPhone3D`, `BevelLaptop3D`) with authentic UI interactions.

### Stage C — Free ElevenLabs-Grade Audio & Beat Sync
- Read `${SKILL_DIR}/references/audio-mastering.md`.
- **Voiceover (Two Zero-Cost Paths):**
  - *ElevenLabs Free Tier / User Audio:* Format paused script -> split & EQ via `${SKILL_DIR}/scripts/prepare_audio.py --vo <file> --music <music>`.
  - *Autonomous Free Studio VO:* Generate Hindi, Hinglish, or English broadcast-EQ'd phrases via `${SKILL_DIR}/scripts/generate_free_vo.py --script script.json --preset <en_male|en_female|hi_male|hi_female>`.
- **Music & SFX:** Sync Scene 1 -> Scene 2 reveal directly to the scanned `first_drop_s` RMS peak, duck music smoothly (`0.11` during speech, `0.34–0.42` in gaps/drops), and layer whoosh/swoosh/whip/glitch/impact/click SFX from `${SKILL_DIR}/assets/sfx/`.

### Stage D — Scaffold Framer-Grade Templates & Assets
- Run `${SKILL_DIR}/scripts/scaffold_video.py --target <remotion-project-dir>` to copy all `8` TSX modules (`OpticalCamera.tsx`, `StageGradients.tsx`, `DeviceMockups3D.tsx`, `MotionPrimitives.tsx`, `TransitionFX.tsx`, `KineticTypography.tsx`, `InteractiveUI.tsx`, `Sfx.tsx`) and `27` curated SFX files into the target workspace.
- Run `${SKILL_DIR}/scripts/fetch_apple_emojis.py` only for needed Apple 3D emojis.

### Stage E — Choreography, FX Variety & Interactive UI Build
- Read `${SKILL_DIR}/references/motion-physics.md`.
- Go far beyond shake alone: combine **`ZoomWhipTransition`**, **`MaskSlideReveal`**, **`RadialIrisWipe`**, **`SubtleGlitchSlice`**, **`AmbientBeamSweep`**, **`WordByWordPop`**, **`EditorialScaleLockup`**, **`StreamingPromptBar`**, **`ThinkingShimmer`**, **`StreamedResponseCard`**, and **`BezierWire`** pipelines.
- Vary typography scale (`30px` kicker -> `120px` hero numeral -> `38px` subline) with smooth `blur-in` reveals.

### Stage F — Mandatory Visual QA & Verified Render
1. Run `npm run typecheck` (`tsc --noEmit`) — zero errors allowed.
2. Render **5–6 keyframe stills** across every scene (`npx remotion still <CompId> out/check_<f>.png --frame=<f>`) and inspect every still visually for clipping, alignment, logo proportions, and legibility.
3. Render final `60fps` `h264` MP4 (`--crf=17 --audio-bitrate=192k`), verify streams/duration with `ffprobe`, and inspect playback end-to-end before delivering.
