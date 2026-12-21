---
name: saas-motion-video
description: >-
  Create studio-grade 60fps Apple-style and Framer-Motion SaaS promo videos and Instagram Reels (9:16 or 16:9) in Remotion. Automates web brand scraping (real logos, CSS palettes, media), pre-production video blueprinting, smart mockup restraint (tilted UI sheets, inline pill typography, focus brackets, shockwaves, orbital wheels, interactive AI/workflow sequences), ElevenLabs-quality voiceovers (API, formatted web export, or prosody fallback), dynamic Mixkit/LotsOfSounds/Pixabay music & SFX discovery aligned to groove starts, and 27+ bundled SFX. Use whenever the user asks to script, plan, design, edit, or render a SaaS promo video, product launch video, ad reel, or motion-graphics explainer.
license: MIT
compatibility: Works with Claude Code, Codex, Copilot, Cursor, Antigravity, and Agent Skills hosts; requires Node.js, Python 3.8+, and ffmpeg/ffprobe for rendering and audio prep.
metadata:
  version: "1.2.0"
  author: Rahul Loyal
---

# SaaS Motion-Graphics Video Skill

Produce studio-grade SaaS videos and Reels (`60fps`) modeled on top commercial product films—fast, tactile, morphing smoothly between typography and real product UI without feeling templated or "AI-generated."

Resolve `SKILL_DIR` as the directory containing this `SKILL.md`. Reference sibling files using `${SKILL_DIR}/references/...`, `${SKILL_DIR}/scripts/...`, `${SKILL_DIR}/templates/...`, and `${SKILL_DIR}/assets/sfx/...`.

## 1. Pre-Flight Brief (Confirm Before Building)

Verify these 5 inputs first—never guess unpromoted platforms or invent fake product logos:
1. **Format & Length:** `9:16` (`1080×1920`, `60fps`, `35–55s` Reels/Ads) or `16:9` (`1920×1080`, `60fps`, `15–60s` Launch/Explainer).
2. **Product URL & Real Assets:** Official website URL for live scraping + any local app screenshots, screen recordings, and icons.
3. **Target Platforms Only:** Explicitly verify promoted platforms (omit unrequested ones completely).
4. **Voiceover Mode (ElevenLabs Priority):** Hindi, Hinglish, or English. Prefer ElevenLabs (`ELEVENLABS_API_KEY` or formatted `elevenlabs_ready_script.txt` for free-tier web generation + `prepare_audio.py`) over basic local TTS whenever commercial quality is desired.
5. **Sonic Mood & Theme Rhythm:** Energetic bass/funk/tech, cinematic, or calm minimal—matched cleanly to the script and scraped brand palette.

## 2. Progressive 7-Stage Production Workflow

Load each guide only when reaching its stage:

### Stage 0 — Web Brand Scraping & Pre-Production Blueprint (Mandatory)
- Read `${SKILL_DIR}/references/brand-research.md`.
- Run `${SKILL_DIR}/scripts/scrape_brand_assets.py --url <url> --slug <slug> --out public/brand_assets` to pull **official logos, CSS hex colors, fonts, and OG media**—never draw crude fake logos or invent random palettes.
- Write out the complete **Pre-Production Video Blueprint** before coding TSX:
  - Micro-scene sequence (`1.2s–2.8s` per visual beat)
  - Locked brand palette & stage mood shifts (`cleanBokeh`, `cobaltStripes`, `horizonBlue`, `violetVignette`, `obsidian`, etc.)
  - Font pairing (max `2`) and dynamic big/small size hierarchy
  - **Mockup Restraint Check:** Hardware frames (`BevelPhone3D`, `BevelLaptop3D`) strictly in `<= 25–35%` of scenes; prefer full-canvas kinetic type, `InlinePillHeadline`, `TiltedSheet3D` macro zooms, `FocusBracketReveal`, and `InteractiveUI` flows.

### Stage A — Conversational Paused Scriptwriting
- Read `${SKILL_DIR}/references/script-playbook.md`.
- Keep lines punchy (`2–8 words` per phrase, zero over-explanation, zero AI buzzwords) with intentional `0.35s–0.60s` breath gaps between scenes.

### Stage B — Senior Design & Restraint Rules
- Read `${SKILL_DIR}/references/design-system.md`.
- Zero `"AI-Powered"` tags, zero unnecessary card boxes around titles, crisp contrast, selective Apple 3D emojis (`<= 2` per emotional beat only when fitting).

### Stage C — ElevenLabs Voiceover, Music Scraping & Beat-Sync
- Read `${SKILL_DIR}/references/audio-mastering.md`.
- **Voiceover:** Run `${SKILL_DIR}/scripts/generate_elevenlabs_vo.py --script script.json` (uses `ELEVENLABS_API_KEY` if set, or exports `elevenlabs_ready_script.txt` for free web generation -> split/EQ via `prepare_audio.py`). Use `generate_free_vo.py` (with per-phrase `rate`/`pitch` modulation) only for quick offline drafts.
- **Music & SFX Discovery:** Run `${SKILL_DIR}/scripts/fetch_audio_assets.py --mood <energetic|tech|cinematic|hiphop|ambient> --sfx whoosh click glitch --out public/audio_fetched` to pull royalty-free Mixkit/LotsOfSounds audio + get Pixabay browser search URLs, then set `<Audio startFrom={...} />` from `recommended_start_s` so energetic groove hits right at `00:00`!

### Stage D — Scaffold Framer-Grade Templates & Assets
- Run `${SKILL_DIR}/scripts/scaffold_video.py --target <remotion-project-dir>` to copy all `9` TSX modules (`OpticalCamera.tsx`, `StageGradients.tsx`, `DeviceMockups3D.tsx`, `MotionPrimitives.tsx`, `TransitionFX.tsx`, `KineticTypography.tsx`, `InteractiveUI.tsx`, `ReferencePatterns.tsx`, `Sfx.tsx`) and `27` curated SFX files.
- Run `${SKILL_DIR}/scripts/fetch_apple_emojis.py` selectively if needed.

### Stage E — Morphing Choreography & Micro-SFX Layering
- Read `${SKILL_DIR}/references/motion-physics.md`.
- Combine `InlinePillHeadline`, `TiltedSheet3D` macro zooms, `FocusBracketReveal`, `RadialShockwaveReveal`, `RollingDialCounter`, `OrbitalAppWheel`, `ZoomWhipTransition`, `MaskSlideReveal`, `SubtleGlitchSlice`, `StreamingPromptBar`, `ThinkingShimmer`, and `StreamedResponseCard`.
- Layer tactile micro-SFX on clicks, pops, toggles, whips, glitches, and drops.

### Stage F — Mandatory Visual QA & Verified Render
1. Run `npm run typecheck` (`tsc --noEmit`) — zero errors allowed.
2. Render **5–6 keyframe stills** across scenes and inspect every still visually for alignment, contrast, mockup restraint, and crisp typography.
3. Render final `60fps` `h264` MP4 (`--crf=17 --audio-bitrate=192k`), verify streams/duration with `ffprobe`, and inspect playback end-to-end before delivering.
