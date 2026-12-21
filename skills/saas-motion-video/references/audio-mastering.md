# Audio Mastering, Voiceover EQ & Beat-Sync Guide

Sound carries half the perceived quality of a SaaS video. Match the sonic mood to the product and script, keep speech razor-clear, and let beats breathe.

## 1. Music Selection Strategy (Match Product & Core Script)

- **Fast Mobile / Productivity / Ad Hook Reels:** Energetic bass / phonk-tech / crisp electronic (`115–135 BPM`) with a clean intro and clear drop around `4–11s`.
- **Developer / Deep Workflow / B2B Launch:** Tight mid-tempo synth groove or pulsing minimal tech (`100–118 BPM`) without muddy vocal chops colliding with narration.
- **Calm Reading / Privacy / Minimalist Focus:** Warm plucked plucks, soft sub-bass pulse (`85–105 BPM`), gentle transients.

## 2. Beat-Drop Syncing (`prepare_audio.py`)

Never drop music randomly at `t = 0`:
1. Scan the track's 100ms RMS energy envelope using `prepare_audio.py --music <file>`.
2. Identify the first major drop timestamp `T_drop` (e.g., `5.09s`, `6.85s`, or `11.30s`).
3. Set `<Audio src={...} startFrom={Math.round(offsetSec * fps)} />` where `offsetSec = max(0, T_drop - T_scene2_start)`.
4. Now the musical drop lands frame-accurately on the Hook -> Product Reveal wipe!

## 3. Studio Voiceover Processing (ElevenLabs or Fallback TTS)

- **Split by Natural Silence:** Use `ffmpeg silencedetect` (done automatically by `prepare_audio.py --vo <file>`) to slice a continuous ElevenLabs MP3 into clean phrase clips matching each scene. This prevents drift and creates intentional `0.35s–0.65s` beat pauses.
- **Broadcast EQ Chain:**
  - `highpass=f=82` (removes desk rumble)
  - `equalizer=f=180:t=q:w=1.1:g=2.4` (chest warmth)
  - `equalizer=f=3200:t=q:w=1.3:g=2.2` (vocal clarity over music)
  - `equalizer=f=8500:t=q:w=1.4:g=1.3` (studio air)
  - `acompressor=threshold=-16dB:ratio=2.5:attack=6:release=70:makeup=2.2,alimiter=limit=0.92`
- **Smart Music Ducking:**
  - During spoken VO phrases: music volume `0.10–0.13`.
  - During pause gaps between scenes: music swells smoothly to `0.28–0.34`.
  - On the main drop window: music swells briefly to `0.40–0.44`, fading to `0` over the final `1.5s`.

## 4. Curated UI & Motion SFX Map

Keep SFX crisp and understated (`volume: 0.25–0.48`), aligned directly to motion peaks:
- Card / Emoji pop: `sfx/ui_pop.mp3` (`0.28–0.34`)
- Fast slide / Transition: `sfx/fast_whoosh.mp3` or `sfx/cine_whoosh_fast.mp3` (`0.32–0.38`)
- Drop / Iris slam: `sfx/geomorphism_boom.mp3` (`0.42–0.50`)
- Toggle / Node snap: `sfx/switch.wav` or `sfx/switch_pop.wav` (`0.28–0.36`)
- Book page rotate/turn: `sfx/page-turn.wav` (`0.40–0.45`)
- Task complete / Saved: `sfx/chime_luxury.wav` or `sfx/pixabay_success_chime.mp3` (`0.38–0.44`)
- Final CTA cursor click: `sfx/mouse-click.wav` (`0.45`)
