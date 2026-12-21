# Audio Mastering, ElevenLabs Voiceover & Dynamic Music Discovery

Great motion graphics collapse if voiceovers sound robotic or background tracks start slow and muddy.

## 1. Professional Voiceover Workflow (Always ElevenLabs-Grade)

### Primary Path — Real ElevenLabs (`generate_elevenlabs_vo.py`)
1. Write ultra-tight **2–6 word conversational beats** with explicit natural breath pauses (`"Every morning... the same question."` -> `"46 of them."` -> `"Meet Officely."`).
2. Run `python ${SKILL_DIR}/scripts/generate_elevenlabs_vo.py --script script.json --preset <rachel_en_female|adam_en_male|josh_en_male|bella_en_female>`:
   - **If `ELEVENLABS_API_KEY` is set:** Calls ElevenLabs `eleven_multilingual_v2` directly with commercial pacing (`stability: 0.42`, `similarity_boost: 0.78`, `style: 0.35`) and applies studio EQ.
   - **If no API key is set:** Exports `elevenlabs_ready_script.txt` with breath markers (`...`) so the user can generate once for free at `elevenlabs.io` and run `prepare_audio.py --vo <file.mp3>` to slice phrases by silence and apply broadcast EQ.

### Draft Fallback Only — Modulated Neural TTS (`generate_free_vo.py`)
Only use `generate_free_vo.py` for offline previews or when the user explicitly requests zero-account local generation. Modulate per-segment `rate` and `pitch` inside `script.json` (`"rate": "+2%", "pitch": "+1Hz"` on hooks; `"+5%", "+2Hz"` on reveals) so sentences keep human inflection.

## 2. Dynamic Music Discovery & Groove-Immediate Sync (`fetch_audio_assets.py`)

**Never use sleepy 5-second pad intros.**
1. Run `python ${SKILL_DIR}/scripts/fetch_audio_assets.py --mood <energetic|tech|cinematic|hiphop|ambient|corporate> --sfx whoosh click glitch --out public/audio_fetched`:
   - Automatically downloads royalty-free tracks + SFX from **Mixkit** and **LotsOfSounds CC0 API** AND outputs **Pixabay search URLs** for interactive browser selection when custom Pixabay tracks are desired.
   - Runs an RMS energy scan on every music file and outputs `recommended_start_s` + `first_drop_s`.
2. **Start Directly on the Groove:** Set `<Audio startFrom={Math.round(recommended_start_s * fps)} />` (or align `first_drop_s` directly with the Scene 1 -> Reveal shockwave transition) so beat energy hits right from `00:00`!
3. **Smart Ducking:** `0.13–0.16` under VO speech, `0.32–0.38` in breathing gaps, `0.42–0.46` on drops.

## 3. Micro-SFX Density (`27` Bundled Files + Fetched SFX)

Layer subtle micro-SFX on **every visual beat**—clicks, pops, switches, whips, glitches, and chimes:

| Visual Action | Recommended SFX (`assets/sfx/`) | Volume |
| :--- | :--- | :--- |
| **Inline pill / badge pop** | `ui_pop.mp3`, `pixabay_ui_pop.mp3`, `hard_pop.mp3` | `0.26–0.34` |
| **Cursor hover / button click / toggle** | `click_tactile.wav`, `pixabay_ui_click.mp3`, `mouse-click.wav`, `switch.wav`, `switch_pop.wav` | `0.30–0.42` |
| **Zoom whip / tilted UI sweep** | `whip.wav`, `fast_whoosh.mp3`, `pixabay_swoosh.mp3`, `cine_whoosh_fast.mp3`, `whoosh.wav` | `0.30–0.38` |
| **Tech / focus bracket glitch cut** | `pixabay_glitch_whoosh.mp3`, `laser_sweep.wav` | `0.32–0.40` |
| **Radial shockwave / drop reveal** | `geomorphism_boom.mp3`, `impact_drop.wav`, `big_impact.mp3`, `swell.wav` | `0.40–0.50` |
| **Task completion / confirmation** | `chime_luxury.wav`, `pixabay_success_chime.mp3`, `ping.wav`, `page-turn.wav` | `0.35–0.44` |
