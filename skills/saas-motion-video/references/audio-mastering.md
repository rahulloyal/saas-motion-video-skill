# Audio Mastering, Free ElevenLabs-Grade VO & Beat-Sync Guide

Sound defines half the perceived polish of a SaaS video. Match the sonic mood to the product and script, keep speech razor-clear, and let beats breathe.

## 1. Zero-Cost Professional Voiceover Options

### Track A — ElevenLabs Free Tier + Studio Split/EQ (Top Naturalness)
1. Format the paused script using `references/script-playbook.md` (short sentences, intentional commas/periods, subtle cue tags where helpful).
2. Generate the MP3 in ElevenLabs (Hindi, Hinglish, or English).
3. Run `${SKILL_DIR}/scripts/prepare_audio.py --vo <elevenlabs.mp3> --music <track.mp3>` to slice phrases by silence and apply studio broadcast EQ.

### Track B — Free Built-In Neural Studio VO (`generate_free_vo.py`)
When working completely autonomously at zero cost:
1. Create a `script.json` array (`[{"id": "01_hook", "text": "..."}]`).
2. Run `python ${SKILL_DIR}/scripts/generate_free_vo.py --script script.json --preset <en_male|en_female|hi_male|hi_female> --out public/vo_segments`.
3. Automatically trims dead air and applies studio warmth (`180Hz`), vocal presence (`3.2kHz`), air (`8.8kHz`), compression, and limiting so the voice cuts cleanly through energetic music.

## 2. Music Selection & Beat-Drop Syncing

Match music energy directly to the product & script:
- **High-Energy Reels / Ads:** Punchy bass / phonk-tech / crisp synth (`115–135 BPM`).
- **Developer / AI Workspace:** Focused driving electronic pulse (`100–118 BPM`).
- **Calm / Reading / Minimalist:** Warm sub-bass plucks (`85–105 BPM`).

Always scan the music track with `prepare_audio.py --music <file>` to get `first_drop_s`, then offset `<Audio startFrom={...} />` so the drop hits frame-accurately on the Scene 1 -> Scene 2 reveal.
Duck music to `0.10–0.13` under VO speech, swell to `0.28–0.34` during pauses, and hit `0.40–0.44` on drop windows.

## 3. Expanded Curated SFX Library (`27` Files in `assets/sfx/`)

| Category | Exact Filenames | Use Case |
| :--- | :--- | :--- |
| **Whoosh & Whip** | `fast_whoosh.mp3`, `cine_whoosh_fast.mp3`, `cine_whoosh_impact.mp3`, `pixabay_swoosh.mp3`, `whip.wav`, `whoosh.wav`, `whoosh_deep.wav`, `light_whoosh_pop.mp3` | Zoom whips, mask slides, fast scene transitions |
| **Glitch & Tech Sweep** | `pixabay_glitch_whoosh.mp3`, `laser_sweep.wav` | `SubtleGlitchSlice` cuts, AI/tech reveals |
| **Drops & Impacts** | `geomorphism_boom.mp3`, `big_impact.mp3`, `impact_drop.wav`, `thump.wav`, `swell.wav` | Bass-drop iris wipes, giant hero numbers |
| **UI Clicks & Pops** | `ui_pop.mp3`, `hard_pop.mp3`, `pixabay_ui_pop.mp3`, `click_tactile.wav`, `pixabay_ui_click.mp3`, `mouse-click.wav`, `switch.wav`, `switch_pop.wav` | Cursor clicks, prompt sends, toggles, node snaps |
| **Chimes & Readers** | `chime_luxury.wav`, `pixabay_success_chime.mp3`, `ping.wav`, `page-turn.wav` | Task completion, notifications, book rotations |
