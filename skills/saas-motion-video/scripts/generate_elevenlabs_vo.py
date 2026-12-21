#!/usr/bin/env python3
"""
Studio ElevenLabs Voiceover Builder & Script Exporter for saas-motion-video.
- Mode 1 (ELEVENLABS_API_KEY present): Calls ElevenLabs official TTS API per phrase segment
  with commercial SaaS pacing settings (natural stability, clarity, breath pauses) + studio EQ.
- Mode 2 (Zero-cost web workflow when no API key is set): Exports `elevenlabs_ready_script.txt`
  with exact conversational pauses (`...`), pronunciation spacing, and voice recommendations
  so the user can paste once into ElevenLabs Free Tier (`elevenlabs.io`) and pass the MP3 to prepare_audio.py.
"""

import argparse
import json
import os
import shutil
import subprocess
import urllib.error
import urllib.request

FFMPEG = shutil.which("ffmpeg") or "ffmpeg"
FFPROBE = shutil.which("ffprobe") or "ffprobe"

ELEVENLABS_VOICES = {
    "rachel_en_female": "21m00Tcm4TlvDq8ikWAM",
    "adam_en_male": "pNInz6obpgDQGcFmaJgB",
    "josh_en_male": "TxGEqnHWrfWFTfGW9XjX",
    "bella_en_female": "EXAVITQu4vr4xnSDxMaL",
    "antoni_en_male": "ErXwobaYiN019PkySvjV",
}

STUDIO_VO_AF = (
    "highpass=f=82,"
    "equalizer=f=170:t=q:w=1.1:g=2.2,"
    "equalizer=f=3200:t=q:w=1.3:g=2.0,"
    "equalizer=f=8800:t=q:w=1.4:g=1.2,"
    "acompressor=threshold=-16dB:ratio=2.4:attack=6:release=70:makeup=2.0,"
    "alimiter=limit=0.92"
)


def probe_duration(path: str) -> float:
    return float(
        subprocess.check_output(
            [FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", path],
            text=True,
        ).strip()
    )


def export_web_script(segments, out_dir: str, preset: str):
    os.makedirs(out_dir, exist_ok=True)
    txt_path = os.path.join(out_dir, "elevenlabs_ready_script.txt")
    lines = [
        f"# ElevenLabs Studio Paste Script (Recommended Voice Preset: {preset})",
        "# Paste the lines below into elevenlabs.io (Model: Eleven v3 / Multilingual v2),",
        "# generate once, download the MP3, and split/EQ it with:",
        "#   python prepare_audio.py --vo <downloaded.mp3> --vo-out public/vo_segments",
        "",
    ]
    for s in segments:
        pause = s.get("pause_after_s", 0.45)
        lines.append(f"[{s['id']}]")
        lines.append(s["text"].strip())
        if pause >= 0.4:
            lines.append("...")
        lines.append("")

    with open(txt_path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
    return txt_path


def synth_via_elevenlabs(segments, api_key: str, voice_id: str, model_id: str, out_dir: str, fps: int):
    os.makedirs(out_dir, exist_ok=True)
    results = []
    for seg in segments:
        seg_id = seg["id"]
        raw_mp3 = os.path.join(out_dir, f"{seg_id}_raw.mp3")
        final_mp3 = os.path.join(out_dir, f"{seg_id}.mp3")

        payload = json.dumps({
            "text": seg["text"],
            "model_id": model_id,
            "voice_settings": {
                "stability": 0.42,
                "similarity_boost": 0.78,
                "style": 0.35,
                "use_speaker_boost": True,
            },
        }).encode("utf-8")
        req = urllib.request.Request(
            f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}",
            data=payload,
            method="POST",
            headers={
                "xi-api-key": api_key,
                "Content-Type": "application/json",
                "Accept": "audio/mpeg",
            },
        )
        with urllib.request.urlopen(req, timeout=30) as resp:
            with open(raw_mp3, "wb") as f:
                f.write(resp.read())

        subprocess.run(
            [
                FFMPEG, "-y", "-v", "error", "-i", raw_mp3,
                "-af", f"silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,{STUDIO_VO_AF}",
                "-ar", "48000", "-b:a", "192k", final_mp3,
            ],
            check=True,
        )
        os.remove(raw_mp3)
        dur = probe_duration(final_mp3)
        results.append({
            "id": seg_id,
            "file": f"{seg_id}.mp3",
            "text": seg["text"],
            "duration_s": round(dur, 3),
            "frames": int(round(dur * fps)),
        })
    return results


def main():
    parser = argparse.ArgumentParser(description="Generate ElevenLabs VO clips (API) or export ElevenLabs web paste script.")
    parser.add_argument("--script", required=True, help="JSON list of {id, text, pause_after_s?} phrase segments")
    parser.add_argument("--out", default="public/vo_segments", help="Output folder")
    parser.add_argument("--preset", choices=list(ELEVENLABS_VOICES.keys()), default="rachel_en_female")
    parser.add_argument("--voice-id", help="Override custom ElevenLabs voice ID")
    parser.add_argument("--model-id", default="eleven_multilingual_v2")
    parser.add_argument("--fps", type=int, default=60)
    args = parser.parse_args()

    with open(args.script, "r", encoding="utf-8") as f:
        segments = json.load(f)

    api_key = os.environ.get("ELEVENLABS_API_KEY", "").strip()
    if not api_key:
        txt_path = export_web_script(segments, args.out, args.preset)
        print(json.dumps({
            "mode": "elevenlabs_web_script_exported",
            "script_file": txt_path,
            "next_step": "Paste into elevenlabs.io, download MP3, then run prepare_audio.py --vo <file.mp3>",
        }, indent=2))
        return

    voice_id = args.voice_id or ELEVENLABS_VOICES[args.preset]
    clips = synth_via_elevenlabs(segments, api_key, voice_id, args.model_id, args.out, args.fps)
    with open(os.path.join(args.out, "timings.json"), "w", encoding="utf-8") as f:
        json.dump(clips, f, indent=2)
    print(json.dumps({"mode": "elevenlabs_api", "clips": clips}, indent=2))


if __name__ == "__main__":
    main()
