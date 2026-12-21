# Cloud Video Editing Skill (`saas-motion-video`)

A cross-agent skill for producing **Apple-style 60fps SaaS motion-graphics videos and Instagram Reels (`9:16` and `16:9`)** using **Remotion**, **real product screenshots**, **3D beveled device mockups**, **selective Apple 3D emojis**, **multi-stop atmospheric gradients**, **controlled optical shake/blur**, **studio-EQ'd Hindi & English voiceovers**, and **beat-drop synced sound design**.

Compatible with **Claude Code**, **OpenAI Codex**, **GitHub Copilot**, **Cursor**, **Antigravity**, and 50+ [Agent Skills](https://agentskills.io) hosts.

---

## Why This Skill Exists

Most agent-generated videos look generic—flat white/black backgrounds, robotic continuous narration, unaligned music, heavy blur, squished logos, and `"AI-Powered"` badges everywhere. `saas-motion-video` codifies senior motion-design & audio-mastering discipline into:

1. **Strict Anti-AI-Slop Visual Rules:** Max 2 font families (`SF Pro Display` + optional `Creato Display`), 1–2 focused accent colors, refined multi-stop mesh gradients (or softly feathered obsidian key-lights in dark mode), zero `"AI"` buzzwords, zero unnecessary card boxes around headlines, and intact `1:1` / proportional logos.
2. **Point-to-Point Script & Beat Pacing:** Tight Hindi, Hinglish, or English scripts with deliberate `0.35s–0.60s` pauses between scenes so sound effects and musical drops breathe.
3. **Studio Audio & Beat-Drop Alignment:** Python + `ffmpeg` helper (`prepare_audio.py`) slices ElevenLabs voiceovers by silence, applies broadcast EQ/compression, detects RMS music drop timestamps, and drives smart volume ducking (`11%` under voice, `34–42%` in drops/gaps).
4. **Reusable 60fps Remotion Primitives:** `OpticalCamera` (controlled damped shake, subtle blur, RGB chromatic split, fisheye punch), `StageGradients` (Light Mesh & Obsidian), `BevelPhone3D`, `BevelLaptop3D`, `KineticTypeLine`, `AppleEmoji3D`, `WorkflowNode`, and bundled UI/motion SFX.
5. **Mandatory Visual QA:** Typechecks and inspects rendered keyframe stills across every scene before committing to full 60fps MP4 encoding.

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

## Quick Usage

Give your agent your screenshots/logo, optional ElevenLabs audio + background music (or ask it to write the ElevenLabs script first), and prompt:

> *"Use `saas-motion-video` to create a 45-second `9:16` Hindi Reels ad for my app using the screenshots in `./screens`, promoting Android and Windows with an energetic beat and smooth Apple-style motion graphics."*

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
    ├── SKILL.md              # Canonical 6-stage video workflow
    ├── references/           # Script, visual design, motion physics & audio guides
    ├── scripts/              # prepare_audio.py, fetch_apple_emojis.py, scaffold_video.py
    ├── templates/            # Reusable 60fps Remotion TSX primitives
    └── assets/sfx/           # 15 curated UI & motion SFX files
```
