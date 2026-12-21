# Cloud Video Editing Skill (`saas-motion-video`)

A cross-agent skill for producing **Apple-style and Framer-Motion 60fps SaaS motion-graphics videos & Instagram Reels (`9:16` and `16:9`)** using **Remotion**, **real web-scraped brand assets**, **3D beveled mockups**, **authentic interactive product UI flows**, **selective Apple 3D emojis**, **multi-stop gradients**, **free ElevenLabs-grade Hindi & English VO mastering**, and **beat-drop synced sound design**.

Compatible with **Claude Code**, **OpenAI Codex**, **GitHub Copilot**, **Cursor**, **Antigravity**, and 50+ [Agent Skills](https://agentskills.io) hosts.

---

## Key Capabilities

1. **Web Brand Scraping (`scrape_brand_assets.py`):** Automatically pulls official SVG/PNG logos, CSS theme colors, fonts, and OpenGraph product media from any target website before coding—never invents fake logos or random color themes.
2. **Pre-Production Video Blueprinting:** Structures scene flow, brand color tokens, big/small typographic scale hierarchy, authentic UI demos, FX, and SFX before writing a single TSX component.
3. **Domain-Authentic Interactive UI (`InteractiveUI.tsx`):** Supports live prompt typing -> brand Thinking shimmer -> word-streamed results (ideal for AI apps like Gemini/ChatGPT/Claude), drag-and-drop bezier node pipelines, sliders, and `Cmd+K` workflows instead of random static screenshots.
4. **Framer-Smooth FX & Kinetic Typography (`TransitionFX.tsx`, `KineticTypography.tsx`, `OpticalCamera.tsx`):** Zoom whips, mask clip reveals, radial beat-drop iris wipes, subtle RGB glitch slices, glass beam sweeps, staggered word pops, big/small editorial lockups, and controlled impact shake/blur.
5. **Zero-Cost Studio Voiceover & 27-SFX Pack:** Split/EQ ElevenLabs audio (`prepare_audio.py`) or synthesize free Hindi/Hinglish/English studio neural VO (`generate_free_vo.py`), synced to RMS music drops and `27` bundled UI/whoosh/swoosh/glitch/impact SFX files.

---

## Installation

### Claude Code (Desktop / VS Code / Terminal)
```text
/plugin marketplace add rahulloyal/Cloud-Video-Editing-Skill
/plugin install saas-motion-video@cloud-video-editing-skill
```

### Codex / Copilot / Cursor / Local Agent Skills CLI
```bash
npx skills add rahulloyal/Cloud-Video-Editing-Skill -g
```

### Antigravity
Copy `skills/saas-motion-video/` into `.agents/skills/saas-motion-video/` (workspace) or `~/.gemini/config/skills/saas-motion-video/` (global).

---

## Repository Layout

```text
Cloud-Video-Editing-Skill/
├── .claude-plugin/           # Claude Code plugin & marketplace manifests
├── .codex-plugin/            # Codex plugin manifest
├── .agents/                  # Cross-agent marketplace manifest
├── AGENTS.md                 # Shared agent instructions
├── CLAUDE.md                 # Entry pointer for Claude Code
└── skills/saas-motion-video/
    ├── SKILL.md              # Canonical 7-stage video workflow
    ├── references/           # brand-research, script-playbook, design-system, motion-physics, audio-mastering
    ├── scripts/              # scrape_brand_assets.py, generate_free_vo.py, prepare_audio.py, fetch_apple_emojis.py, scaffold_video.py
    ├── templates/            # 8 60fps Remotion TSX primitives (OpticalCamera, StageGradients, DeviceMockups3D, MotionPrimitives, TransitionFX, KineticTypography, InteractiveUI, Sfx)
    └── assets/sfx/           # 27 curated UI, whoosh, swoosh, whip, glitch, swell & impact SFX files
```
