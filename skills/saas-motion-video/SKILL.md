---
name: saas-motion-video
description: >-
  Create studio-grade 60fps Apple-style and Framer-Motion SaaS promo videos and Instagram Reels (9:16 or 16:9) in Remotion. Automates web brand scraping (real logos, CSS palettes, media), pre-production video blueprinting, design psychology & brand-locked 60-30-10 color discipline (zero micro-label clutter, zero uninvited pink/purple gradients), coherent studio lighting & grounded layered shadows, upgraded Liquid Glass & glassmorphism (optical refraction, sRGB chromatic aberration, procedural frost), smooth keyframed SFX-synced zoom-in/zoom-out & glitch SFX pairing, radial fisheye/barrel lens, 8 procedural textures, smart mockup restraint, ElevenLabs-quality voiceovers, dynamic Mixkit/LotsOfSounds/Pixabay music & SFX discovery, and 27+ bundled SFX. Use whenever the user asks to script, plan, design, edit, or render a SaaS promo video, product launch video, ad reel, or motion-graphics explainer.
license: MIT
compatibility: Works with Claude Code, Codex, Copilot, Cursor, Antigravity, and Agent Skills hosts; requires Node.js, Python 3.8+, and ffmpeg/ffprobe for rendering and audio prep.
metadata:
  version: "1.4.0"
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
  - Locked **60-30-10 brand palette** (`brandColors={{ primary, secondary, isDark }}` or neutral studio presets — **ZERO uninvited pink/purple/violet gradients** unless present in `brand_manifest.json`!)
  - Font pairing (max `2`) and dynamic big/small size hierarchy (`>= 1.5x` contrast jump)
  - **Mockup & Optical FX Restraint Budget:** Hardware frames (`BevelPhone3D`, `BevelLaptop3D`) strictly `<= 25–35%` of scenes; optical FX (3D camera rig, liquid glass, chromatic aberration/blur, fisheye, dolly/crash zooms, single subtle texture) allocated **ONLY where needed** per `${SKILL_DIR}/references/optics-glass-textures.md`.

### Stage A — Conversational Paused Scriptwriting
- Read `${SKILL_DIR}/references/script-playbook.md`.
- Keep lines punchy (`2–8 words` per phrase, zero over-explanation, zero AI buzzwords) with intentional `0.35s–0.60s` breath gaps between scenes.

### Stage B — Senior Design, Psychology & Anti-Clutter Rules
- Read `${SKILL_DIR}/references/design-system.md` and `${SKILL_DIR}/references/design-psychology.md`.
- **Zero micro-label / zero glass-box clutter:** No tiny eyebrow badges above headlines, no filler micro-explanations, no `"AI-Powered"` tags, no decorative glass wrappers around plain text.
- **Strict Brand-Locked Color:** Apply 60-30-10 discipline, single-hue tonal gradients, `>= 4.5:1` contrast, Gestalt grouping, Hick's/Von Restorff hierarchy, and `35–50%` purposeful negative space.
- Selective Apple 3D emojis (`<= 2` per emotional beat only when fitting).

### Stage C — ElevenLabs Voiceover, Music Scraping & Beat-Sync
- Read `${SKILL_DIR}/references/audio-mastering.md`.
- **Voiceover:** Run `${SKILL_DIR}/scripts/generate_elevenlabs_vo.py --script script.json` (uses `ELEVENLABS_API_KEY` if set, or exports `elevenlabs_ready_script.txt` for free web generation -> split/EQ via `prepare_audio.py`). Use `generate_free_vo.py` (with per-phrase `rate`/`pitch` modulation) only for quick offline drafts.
- **Music & SFX Discovery:** Run `${SKILL_DIR}/scripts/fetch_audio_assets.py --mood <energetic|tech|cinematic|hiphop|ambient> --sfx whoosh click glitch --out public/audio_fetched` to pull royalty-free Mixkit/LotsOfSounds audio + get Pixabay browser search URLs, then set `<Audio startFrom={...} />` from `recommended_start_s` so energetic groove hits right at `00:00`!

### Stage D — Scaffold Framer-Grade Templates & Assets
- Run `${SKILL_DIR}/scripts/scaffold_video.py --target <remotion-project-dir>` to copy all `12` TSX modules (`LightingAndShadows.tsx`, `OpticalCamera.tsx`, `OpticsAndGlass.tsx`, `SurfaceTextures.tsx`, `StageGradients.tsx`, `DeviceMockups3D.tsx`, `MotionPrimitives.tsx`, `TransitionFX.tsx`, `KineticTypography.tsx`, `InteractiveUI.tsx`, `ReferencePatterns.tsx`, `Sfx.tsx`) and `27` curated SFX files.
- Run `${SKILL_DIR}/scripts/fetch_apple_emojis.py` selectively if needed.

### Stage E — Morphing Choreography, Studio Lighting, Shadows & SFX-Synced Optics
- Read `${SKILL_DIR}/references/motion-physics.md` and `${SKILL_DIR}/references/optics-glass-textures.md`.
- Core flow: `InlinePillHeadline`, `TiltedSheet3D` (`depthThickness` optional), `FocusBracketReveal`, `RadialShockwaveReveal`, `RollingDialCounter`, `OrbitalAppWheel`, `ZoomWhipTransition`, `MaskSlideReveal`, `SubtleGlitchSlice`, `StreamingPromptBar`, `ThinkingShimmer`, and `StreamedResponseCard`.
- **Coherent Lighting & Grounded Shadows (`LightingAndShadows.tsx`):**
  - Lock a consistent scene key-light (`lightFrom="top-left"` / `"top-right"` on `StageGradient`, `StudioKeyLight`, `BevelPhone3D`, `BevelLaptop3D`, `TiltedSheet3D`, `LiquidGlassPanel`) so specular rims and `buildLayeredShadow` cast shadows align physically, and use `GroundedContactShadow` + `RimLightHalo` where 3D depth or dark-stage separation is needed (skip shadows on flat canvas typography).
- **Smooth Keyframed Zooms & Mandatory Glitch/Zoom SFX Sync:**
  - Use `SmoothKeyframedZoom`, `CrashZoomStage`, `ZoomWhipTransition`, and `ZoomThroughPortal` with smooth anticipation-velocity-settle keyframes and built-in `withSfx` (`ZoomSfx`: `cine_whoosh_fast.mp3`, `whoosh.wav`, `fast_whoosh.mp3`, `whip.wav`).
  - **Every glitch effect MUST pair Glitch SFX:** `SubtleGlitchSlice` (and any `ChromaticAberrationStage` digital cut) uses `GlitchSfx` (`pixabay_glitch_whoosh.mp3` + micro-transient `switch_pop.wav` / `laser_sweep.wav`).
- **Use Selective Optical FX & Liquid Glass Strictly Where Needed (`<= 2` per shot, clean resting frames):**
  - `Camera3DStage` + `DepthLayer3D` for multi-plane parallax & true 3D perspective moves (`2–4` beats)
  - `LiquidGlassPanel` (`glassPreset="liquid" | "frosted" | "crystal" | "prism"`) with optical bevel refraction + sRGB `aberration` + procedural `frost` + glassmorphism + optional `specularSweep` (`<= 3` scenes — never on tiny tags!)
  - `ChromaticAberrationStage` / `ChromaticTextReveal` for real `sRGB` RGB split & chromatic blur peaks (`1–3` peaks, `6–14f` decay)
  - `FisheyeLensStage` for radial barrel/pincushion lens punches (`1–2` beats max)
  - `DollyZoomStage`, `SmoothKeyframedZoom`, `CrashZoomStage` (velocity-aware blur), and `ZoomThroughPortal` for deliberate camera zooms (`2–3` moves)
  - `TextureOverlay` (`filmGrain`, `frostedNoise`, `paperStock`, `halftoneDots`, `brushedMetal`, `architecturalGrid`, `linenWeave`, `scanlines`) at `0.025–0.08` opacity (`<= 1` texture per scene)
- Layer tactile micro-SFX on clicks, pops, toggles, whips, glitches, zooms, and drops.

### Stage F — Mandatory Visual QA & Verified Render
1. Run `npm run typecheck` (`tsc --noEmit`) — zero errors allowed.
2. Render **5–6 keyframe stills** across scenes and inspect every still visually for:
   - alignment, contrast (`>= 4.5:1`), `35–50%` negative space, and crisp typography
   - **coherent key lighting & grounded 3-tier shadows** (shadows opposite light source; zero flat floating cutouts; zero shadows on flat stage text)
   - **zero tiny micro-labels / glass-wrapped clutter**
   - **zero uninvited pink/purple gradients** & consistent 60-30-10 brand colors
   - **mockup restraint & optical FX restraint** (resting frames razor-sharp, no stacked distortion)
3. Render final `60fps` `h264` MP4 (`--crf=17 --audio-bitrate=192k`), verify streams/duration with `ffprobe`, and inspect playback end-to-end (including glitch & zoom SFX timing) before delivering.
