---
name: saas-motion-video
description: >-
  Create studio-grade 60fps Apple-style SaaS promo videos and Instagram Reels (9:16 or 16:9) in Remotion using real product screenshots, 3D beveled mockups, curated Apple 3D emojis, atmospheric mesh gradients or controlled dark glows, smooth blur-in typography, controlled shake/optical physics, Hindi/English ElevenLabs-grade voiceover mastering, beat-synced music ducking, and curated UI SFX. Use whenever the user asks to script, design, edit, or render a SaaS promo video, product launch video, ad reel, or motion-graphics explainer.
license: MIT
compatibility: Works with Claude Code, Codex, Copilot, Cursor, Antigravity, and Agent Skills hosts; requires Node.js, Python 3.8+, and ffmpeg/ffprobe for rendering and audio prep.
metadata:
  version: "1.0.0"
  author: Rahul Loyal
---

# SaaS Motion-Graphics Video Skill

Produce human-directed, senior-designer SaaS videos and Reels (`60fps`) that never look "AI-generated."

Resolve `SKILL_DIR` as the directory containing this `SKILL.md`. Reference sibling files using `${SKILL_DIR}/references/...`, `${SKILL_DIR}/scripts/...`, `${SKILL_DIR}/templates/...`, and `${SKILL_DIR}/assets/sfx/...`.

## 1. Pre-Flight Brief (Confirm Before Building)

Collect or verify these 5 inputs first—never guess unpromoted platforms or invent fake product features:
1. **Format & Length:** `9:16` (`1080×1920`, `60fps`, `35–55s` Reels/Ads) or `16:9` (`1920×1080`, `60fps`).
2. **Product & Real Assets:** Actual screenshots, screen recordings, and app icon / brand wordmark paths.
3. **Target Platforms Only:** Explicitly verify which platforms to promote (e.g., Android & Windows only — omit unrequested platforms like Web).
4. **Script & Language:** **Hindi**, **Hinglish**, or **English**. If the user wants to generate ElevenLabs VO first, deliver ONLY the clean paused script and wait before rendering.
5. **Theme Mood & Audio:** Atmospheric light mesh vs. restrained obsidian dark, plus music energy (energetic bass/phonk, upbeat tech, or calm SaaS) matched to the script's core emotion.

## 2. Progressive Production Workflow

Load each guide only when reaching its stage:

### Stage A — Point-to-Point Script & Beat Pacing
- Read `${SKILL_DIR}/references/script-playbook.md`.
- Write crisp, concrete lines (`<= 12 words` per scene beat, zero over-explanation, zero filler).
- Include explicit `0.35s–0.60s` breathing pauses between sentences so music drops and UI SFX land cleanly.

### Stage B — Senior Visual Design System
- Read `${SKILL_DIR}/references/design-system.md`.
- Enforce **max 2 fonts** (`SF Pro Display` + optional `Creato Display` / geometric display) and **1 primary + 1 secondary accent color** on a cohesive multi-stop mesh or deep obsidian base.
- Apply **zero AI-slop rules**: no `"AI-Powered"` / `"Smart"` badges, no neon cyberpunk glows, no random boxed cards wrapping headlines, and no squished/cropped brand logos.
- Use **Apple 3D iPhone emojis** selectively (`1–2` per emotional beat max, never cluttered).

### Stage C — Audio Preparation, EQ & Beat Sync
- Read `${SKILL_DIR}/references/audio-mastering.md`.
- Run `${SKILL_DIR}/scripts/prepare_audio.py` on the user's ElevenLabs voiceover MP3 (or neural TTS fallback) and background music track:
  - Splits VO into pause-aligned phrase clips with studio EQ (`highpass`, warmth, presence, air, gentle compression, limiter).
  - Scans music RMS envelope (`ffmpeg`) to locate exact drop timestamps so the Scene 1 -> Scene 2 reveal hits right on the musical drop.
  - Configures smart ducking (`~0.11` under speech, `~0.32–0.42` in pauses/drops) and cues SFX from `${SKILL_DIR}/assets/sfx/`.

### Stage D — Scaffold Templates & Visual Assets
- Run `${SKILL_DIR}/scripts/scaffold_video.py --target <remotion-project-dir>` to copy reusable 60fps primitives (`OpticalCamera.tsx`, `StageGradients.tsx`, `DeviceMockups3D.tsx`, `MotionPrimitives.tsx`, `Sfx.tsx`) and the curated SFX pack into `public/sfx/`.
- Run `${SKILL_DIR}/scripts/fetch_apple_emojis.py` only for the specific Apple 3D emojis your storyboard uses.
- Copy the user's real app screenshots and logos cleanly without distorting aspect ratios.

### Stage E — Motion Physics & Scene Authoring
- Read `${SKILL_DIR}/references/motion-physics.md`.
- Keep optical shake (`6–12px`), motion blur (`1.5–4.5px`), chromatic edge splits (`2–5px`), and lens punch strictly on cuts, slams, and drops with short `12–16f` exponential decay—never smear readable text.
- Combine `BlurFadeText`, spring entrances, bezier node workflows, interactive cursor drags, and physical 3D phone/laptop rotations.

### Stage F — Mandatory Visual QA & Verified Render
1. Run `npm run typecheck` (`tsc --noEmit`) — zero errors allowed.
2. Render **5–6 keyframe stills** spanning every scene (`npx remotion still <CompId> out/check_<f>.png --frame=<f>`) and inspect every still visually:
   - Fix any clipped text, overlapping overlays, illegible blur, unaligned cards, or stretched/cropped logos before full render.
3. Render final 60fps MP4 (`npx remotion render <CompId> <out.mp4> --crf=17 --audio-bitrate=192k`).
4. Verify with `ffprobe` (`1080×1920` or `1920×1080`, `60/1` fps, `aac 48000 Hz` stereo) and inspect the rendered MP4 end-to-end before delivering.
