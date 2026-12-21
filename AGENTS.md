# Cloud Video Editing Skill (`saas-motion-video`)

Cross-agent skill repository for producing studio-grade **SaaS Motion-Graphics Videos & Instagram Reels** (`9:16` and `16:9`, `60fps`) with **Remotion**, **FFmpeg**, and **Python**. Compatible with **Claude Code**, **OpenAI Codex**, **GitHub Copilot**, **Cursor**, **Antigravity**, and other [Agent Skills](https://agentskills.io) hosts.

## Structure

- `skills/saas-motion-video/SKILL.md` — Canonical skill contract and 7-stage production workflow. Always read this first before editing or generating video code.
- `skills/saas-motion-video/references/` — Focused brand research/blueprinting, design system, design psychology, scriptwriting, motion physics, selective optics/glass/textures, and audio mastering manuals (loaded on demand via progressive disclosure).
- `skills/saas-motion-video/scripts/` — Standalone Python utilities (`scrape_brand_assets.py`, `fetch_audio_assets.py`, `generate_elevenlabs_vo.py`, `generate_free_vo.py`, `prepare_audio.py`, `fetch_apple_emojis.py`, `scaffold_video.py`).
- `skills/saas-motion-video/templates/` — Reusable 60fps Remotion React/TypeScript primitives (`LightingAndShadows.tsx`, `OpticalCamera.tsx`, `OpticsAndGlass.tsx`, `SurfaceTextures.tsx`, `StageGradients.tsx`, `DeviceMockups3D.tsx`, `MotionPrimitives.tsx`, `TransitionFX.tsx`, `KineticTypography.tsx`, `InteractiveUI.tsx`, `ReferencePatterns.tsx`, `Sfx.tsx`).
- `skills/saas-motion-video/assets/sfx/` — Bundled `27`-file UI, whoosh, swoosh, whip, glitch, swell, and impact SFX pack.
- `.claude-plugin/`, `.codex-plugin/`, `.agents/` — Multi-agent plugin and marketplace manifests.

## Rules for Contributors & Agents

- Keep `skills/saas-motion-video/` completely self-contained so `npx skills add rahulloyal/saas-motion-video-skill` copies everything cleanly as one unit.
- Use harness-agnostic path resolution (`SKILL_DIR` relative to the `SKILL.md` just read); never reference `${CLAUDE_SKILL_DIR}`.
- Enforce strict anti-AI-slop design rules: max 2 fonts, brand-locked 60-30-10 color discipline (ZERO uninvited pink/purple gradients), zero tiny micro-label/glass-box clutter, no `"AI"` badges, coherent scene key-lighting with grounded 3-tier shadows where needed, SFX-synced smooth zoom keyframes & glitch SFX pairing, judicious "only where needed" optical FX budget (max 2 optical effects per shot), and verified keyframe stills before full MP4 renders.
