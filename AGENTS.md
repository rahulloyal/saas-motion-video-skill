# Cloud Video Editing Skill (`saas-motion-video`)

Cross-agent skill repository for producing studio-grade **SaaS Motion-Graphics Videos & Instagram Reels** (`9:16` and `16:9`, `60fps`) with **Remotion**, **FFmpeg**, and **Python**. Compatible with **Claude Code**, **OpenAI Codex**, **GitHub Copilot**, **Cursor**, **Antigravity**, and other [Agent Skills](https://agentskills.io) hosts.

## Structure

- `skills/saas-motion-video/SKILL.md` — Canonical skill contract and 6-stage production workflow. Always read this first before editing or generating video code.
- `skills/saas-motion-video/references/` — Focused design, scriptwriting, optical physics, and audio mastering manuals (loaded on demand via progressive disclosure).
- `skills/saas-motion-video/scripts/` — Standalone stdlib Python utilities (`prepare_audio.py`, `fetch_apple_emojis.py`, `scaffold_video.py`).
- `skills/saas-motion-video/templates/` — Reusable 60fps Remotion React/TypeScript primitives (`OpticalCamera.tsx`, `StageGradients.tsx`, `DeviceMockups3D.tsx`, `MotionPrimitives.tsx`, `Sfx.tsx`).
- `skills/saas-motion-video/assets/sfx/` — Bundled UI and transition SFX pack.
- `.claude-plugin/`, `.codex-plugin/`, `.agents/` — Multi-agent plugin and marketplace manifests.

## Rules for Contributors & Agents

- Keep `skills/saas-motion-video/` completely self-contained so `npx skills add rahulloyal/Cloud-Video-Editing-Skill` copies everything cleanly as one unit.
- Use harness-agnostic path resolution (`SKILL_DIR` relative to the `SKILL.md` just read); never reference `${CLAUDE_SKILL_DIR}`.
- Enforce strict anti-AI-slop design rules: max 2 fonts, focused 2-accent color system, no `"AI"` badges, no unnecessary text containers, controlled shake/blur, and verified keyframe stills before full MP4 renders.
