<p align="center">
  <img src="./docs/demo/logo.png" alt="SaaS Motion Video Skill Logo — Apple-style 60fps Remotion Motion Graphics" width="140" />
</p>

<h1 align="center">SaaS Motion Video Skill (<code>saas-motion-video</code>)</h1>

<p align="center">
  <a href="https://agentskills.io"><img src="https://img.shields.io/badge/Agent_Skills-Compatible-0D9488?style=flat-square" alt="Agent Skills Compatible" /></a>
  <a href="https://www.remotion.dev"><img src="https://img.shields.io/badge/Remotion-60fps_Motion_Graphics-2563EB?style=flat-square" alt="Remotion 60fps" /></a>
  <a href="https://github.com/rahulloyal/saas-motion-video-skill"><img src="https://img.shields.io/badge/Claude_Code_|_Codex_|_Copilot_|_Antigravity-Supported-111827?style=flat-square" alt="Supported Agents" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-F59E0B?style=flat-square" alt="MIT License" /></a>
</p>

**An open-source AI Agent Skill for generating Apple-style and Framer-Motion `60fps` SaaS promo videos, Product Hunt launch films, and `9:16` Instagram Reels in Remotion.**

Give **Claude Code**, **OpenAI Codex**, **GitHub Copilot**, **Cursor**, or **Antigravity** this skill to turn any product URL, app screenshots, or screen recordings into broadcast-ready motion-graphics videos—complete with **automated web brand scraping**, **real 3D beveled iPhone & laptop mockups**, **authentic interactive UI flows**, **free Hindi & English studio voiceovers**, **beat-drop music syncing**, and **`27` curated UI/motion SFX**.

---

## Demo Video (Rendered at 1080p 60fps)

<p align="center">
  <a href="https://github.com/rahulloyal/saas-motion-video-skill/blob/main/docs/demo/adobe-express-launch-16x9.mp4">
    <img src="./docs/demo/demo_preview.gif" alt="Adobe Express 60fps launch promo video demo rendered with saas-motion-video Remotion skill" width="100%" />
  </a>
</p>

<p align="center">
  <strong><a href="./docs/demo/adobe-express-launch-16x9.mp4">Watch Full 1080p 60fps Demo With Audio (adobe-express-launch-16x9.mp4)</a></strong>
</p>

---

## Why Developers & Creators Use This Skill

Typical AI-generated videos suffer from flat `#FFFFFF`/`#000000` canvases, robotic nonstop voiceovers, broken aspect ratios, `"AI-Powered"` buzzword badges, and fake vector shapes. **`saas-motion-video`** fixes that with a strict **7-stage senior-designer workflow**:

- **Live Web Brand & Theme Scraping (`scrape_brand_assets.py`):** Pulls official `.svg`/`.png` logos, CSS custom theme variables, primary/secondary hex colors, fonts, and OpenGraph media directly from any product homepage (`brand_manifest.json`).
- **Pre-Production Video Blueprinting:** Locks scene order, exact brand palette, font pairing (max `2` families), dynamic big/small typographic contrast, and component choreography *before* writing code.
- **Authentic Interactive Product UI (`InteractiveUI.tsx`):** Models real app mechanics instead of static slides—live letter-by-letter prompt typing (`StreamingPromptBar`), spinning brand mark + gradient thinking shimmer (`ThinkingShimmer`), streamed outputs (`StreamedResponseCard`), drag-and-drop bezier node pipelines (`BezierWire`), and 3D hardware frames (`BevelPhone3D`, `BevelLaptop3D`).
- **Coherent Studio Lighting & Grounded Shadows (`LightingAndShadows.tsx`):** Physical directional key-light & bounce fill (`StudioKeyLight`), dark-stage edge separation (`RimLightHalo`), specular light sweeps, and 3-tier directional + floor contact shadows (`buildLayeredShadow`, `GroundedContactShadow`) aligned to one consistent light angle across `StageGradient`, 3D hardware mockups, and floating sheets.
- **Framer-Smooth FX, Keyframed SFX Zooms & Glitch Pairing (`TransitionFX.tsx`, `OpticalCamera.tsx` & `Sfx.tsx`):** Multi-keyframe smooth zoom-in/zoom-out (`SmoothKeyframedZoom`, `CrashZoomStage`, `ZoomWhipTransition`, `ZoomThroughPortal`) with anticipation-velocity-settle curves and automatic `ZoomSfx` sync, plus multi-band `SubtleGlitchSlice` cuts paired automatically with `GlitchSfx` (`pixabay_glitch_whoosh.mp3` + transient snap).
- **Upgraded Liquid Glass, Glassmorphism & Textures (`OpticsAndGlass.tsx` & `SurfaceTextures.tsx`):** True animated 3D perspective camera rig & parallax depth planes, Apple-style Liquid Glass & glassmorphism (`LiquidGlassPanel` with bevel/liquid `<feDisplacementMap>` refraction, real `sRGB` backdrop chromatic aberration, procedural frost scatter, and `liquid`/`frosted`/`crystal`/`prism` presets), radial fisheye/barrel lens warp, and `8` lightweight procedural textures (`filmGrain`, `paperStock`, `frostedNoise`, `halftoneDots`, `brushedMetal`, `architecturalGrid`, `linenWeave`, `scanlines`) — gated by a strict **"only where needed"** restraint budget.
- **Design Psychology & Brand-Locked Color Discipline (`design-psychology.md`):** Zero tiny eyebrow badges or glass-wrapped micro-explanations, zero uninvited pink/purple gradients unless scraped from the brand palette, strict 60-30-10 tonal hierarchy, Gestalt motion grouping, Hick's/Von Restorff attention laws, and `35–50%` purposeful negative space.
- **Free ElevenLabs-Grade Audio & Beat Sync (`generate_free_vo.py` & `prepare_audio.py`):** Works seamlessly with **ElevenLabs** audio (`silencedetect` splitting + studio EQ) *or* free built-in neural voices (**English, Hindi, Hinglish**) paired with RMS beat-drop music detection and `27` curated SFX (`whoosh`, `swoosh`, `whip`, `glitch`, `swell`, `impact`, `page-turn`, `click`).
- **Strict Visual QA Gate:** Enforces TypeScript `tsc --noEmit` + multi-frame keyframe still inspection before full `60fps` `h264` MP4 rendering.

---

## One-Command Installation

### Claude Code (Desktop, VS Code, or CLI)
```text
/plugin marketplace add rahulloyal/saas-motion-video-skill
/plugin install saas-motion-video@saas-motion-video-skill
```

### OpenAI Codex, GitHub Copilot, Cursor & Agent Skills CLI
```bash
npx skills add rahulloyal/saas-motion-video-skill -g
```

### Antigravity
Copy `skills/saas-motion-video/` into `.agents/skills/saas-motion-video/` (workspace) or `~/.gemini/config/skills/saas-motion-video/` (global).

---

## Copy-Paste Example Prompts

- **Instagram Reels Ad (Hindi / Hinglish, 9:16):**
  > *"Use `saas-motion-video` to create a 45-second `9:16` Hindi Reels ad for my app at `https://myapp.com` using the screenshots in `./screens`, promoting Android and Windows only with an energetic bass drop."*
- **AI Product Launch Video (16:9 or 9:16):**
  > *"Use `saas-motion-video` to scrape brand colors and logo from `https://gemini.google.com`, blueprint a 40s launch reel showing real prompt typing, thinking shimmer, and streamed canvas output with smooth zoom-whip transitions."*
- **ElevenLabs Script-First Workflow:**
  > *"Use `saas-motion-video` to write a crisp, paused 50-second English voiceover script for ElevenLabs v4 and map out the Remotion scene blueprint first."*

---

## What's Included

| Module | Contents | Role |
| :--- | :--- | :--- |
| **Canonical Skill** | [SKILL.md](./skills/saas-motion-video/SKILL.md) | 7-stage progressive workflow & pre-flight checklist |
| **Playbooks (`references/`)** | [brand-research.md](./skills/saas-motion-video/references/brand-research.md), [script-playbook.md](./skills/saas-motion-video/references/script-playbook.md), [design-system.md](./skills/saas-motion-video/references/design-system.md), [design-psychology.md](./skills/saas-motion-video/references/design-psychology.md), [motion-physics.md](./skills/saas-motion-video/references/motion-physics.md), [optics-glass-textures.md](./skills/saas-motion-video/references/optics-glass-textures.md), [audio-mastering.md](./skills/saas-motion-video/references/audio-mastering.md) | Blueprinting, copywriting, design psychology, anti-clutter/brand color discipline, selective optical FX restraint & EQ curves |
| **Automation (`scripts/`)** | `scrape_brand_assets.py`, `fetch_audio_assets.py`, `generate_elevenlabs_vo.py`, `generate_free_vo.py`, `prepare_audio.py`, `fetch_apple_emojis.py`, `scaffold_video.py` | Web brand scraping, Mixkit/LotsOfSounds/Pixabay audio discovery, ElevenLabs & draft VO, RMS groove scanning & scaffolding |
| **60fps TSX Kit (`templates/`)** | `LightingAndShadows.tsx`, `OpticalCamera.tsx`, `OpticsAndGlass.tsx`, `SurfaceTextures.tsx`, `StageGradients.tsx`, `DeviceMockups3D.tsx`, `MotionPrimitives.tsx`, `TransitionFX.tsx`, `KineticTypography.tsx`, `InteractiveUI.tsx`, `ReferencePatterns.tsx`, `Sfx.tsx` | Production-tested Remotion React/TypeScript components (`12` modules: studio lighting & 3-tier shadows, 3D perspective rig, Liquid Glass + sRGB aberration + frost/glassmorphism, smooth keyframed SFX zooms, glitch + `GlitchSfx` sync, `8` textures, `TiltedSheet3D`, `InlinePillHeadline`, `FocusBracketReveal`) |
| **Audio Pack (`assets/sfx/`)** | `27` curated `.wav` / `.mp3` files | UI clicks, pops, whooshes, swooshes, whips, glitch cuts, swells & bass drops |

---

## Frequently Asked Questions (FAQ)

<details>
<summary><strong>How does this avoid looking like a generic AI-generated video?</strong></summary>

It enforces hard rules against `"AI-Powered"` badges, cramped boxed captions, unmotivated neon glows, and repetitive static cards—combining web-scraped brand tokens, `<= 2` fonts, real device mockups, varied big/small kinetic typography, and authentic UI interactions.
</details>

<details>
<summary><strong>Can it create voiceovers in Hindi, Hinglish, and English for free?</strong></summary>

Yes. You can paste its paused script into **ElevenLabs** and split/EQ the MP3 via `prepare_audio.py`, or run `generate_free_vo.py` (`en_male`, `en_female`, `hi_male`, `hi_female`) for zero-cost neural voiceover generation with broadcast EQ.
</details>

<details>
<summary><strong>Which AI coding agents work with this repository?</strong></summary>

It includes native plugin & marketplace manifests for **Claude Code** (`.claude-plugin/`), **OpenAI Codex** (`.codex-plugin/`), **Agent Skills CLI / Copilot / Cursor** (`skills/saas-motion-video/` + `.agents/`), and **Antigravity** (`AGENTS.md`).
</details>

---

## Repository Structure

```text
saas-motion-video-skill/
├── .claude-plugin/           # Claude Code plugin & marketplace manifests
├── .codex-plugin/            # OpenAI Codex plugin manifest
├── .agents/                  # Cross-agent marketplace listing
├── AGENTS.md                 # Shared agent contract
├── CLAUDE.md                 # Claude Code entry pointer
├── LICENSE                   # MIT License
├── docs/demo/                # Repo badge logo, animated GIF preview & 1080p demo MP4
└── skills/saas-motion-video/
    ├── SKILL.md
    ├── references/
    ├── scripts/
    ├── templates/
    └── assets/sfx/
```

<!-- GREENPULSE:START -->
### Project Pulse  
Use `as const` for static asset maps (voice model IDs, mockup URLs, etc.) and export them from a single `constants.ts`. This provides exhaustive type checking, eliminates magic strings, and enables IDE autocomplete across Remotion components, boosting maintainability and runtime reliability.  

*2026-12-26*
<!-- GREENPULSE:END -->
