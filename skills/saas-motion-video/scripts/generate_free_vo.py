#!/usr/bin/env python3
"""
Free ElevenLabs-Grade Neural Voiceover Generator for saas-motion-video.
Uses high-expressiveness neural voices (edge-tts) + ffmpeg silence trimming & broadcast EQ
to produce crisp English, Hindi, or Hinglish segmented VO clips at zero API cost.

Input JSON format (--script script.json):
[
  {"id": "01_hook", "text": "Forty-two megabytes. Eighty pages."},
  {"id": "02_reveal", "text": "Meet Folio. Built privately on-device."}
]
"""

import argparse
import asyncio
import json
import os
import shutil
import subprocess

FFMPEG = shutil.which("ffmpeg") or "ffmpeg"
FFPROBE = shutil.which("ffprobe") or "ffprobe"

PRESET_VOICES = {
    "en_male": "en-US-AndrewMultilingualNeural",
    "en_female": "en-US-AvaMultilingualNeural",
    "hi_male": "hi-IN-MadhurNeural",
    "hi_female": "hi-IN-SwaraNeural",
    "hinglish_male": "en-US-AndrewMultilingualNeural",
    "hinglish_female": "en-US-AvaMultilingualNeural",
}

STUDIO_VO_AF = (
    "highpass=f=82,"
    "equalizer=f=180:t=q:w=1.1:g=2.5,"
    "equalizer=f=3200:t=q:w=1.3:g=2.3,"
    "equalizer=f=8800:t=q:w=1.4:g=1.4,"
    "acompressor=threshold=-16dB:ratio=2.6:attack=6:release=70:makeup=2.2,"
    "alimiter=limit=0.92"
)


def probe_duration(path: str) -> float:
    return float(
        subprocess.check_output(
            [FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", path],
            text=True,
        ).strip()
    )


async def synth_all(segments, voice: str, rate: str, pitch: str, out_dir: str, fps: int):
    try:
        import edge_tts
    except ImportError as exc:
        raise SystemExit("edge_tts is not installed. Run: pip install edge-tts") from exc

    os.makedirs(out_dir, exist_ok=True)
    report = []
    for seg in segments:
        seg_id = seg["id"]
        text = seg["text"]
        raw_mp3 = os.path.join(out_dir, f"{seg_id}_raw.mp3")
        final_mp3 = os.path.join(out_dir, f"{seg_id}.mp3")

        comm = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch)
        audio_bytes = bytearray()
        async for chunk in comm.stream():
            if chunk["type"] == "audio":
                audio_bytes.extend(chunk["data"])
        with open(raw_mp3, "wb") as f:
            f.write(audio_bytes)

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
        report.append({
            "id": seg_id,
            "file": f"{seg_id}.mp3",
            "text": text,
            "duration_s": round(dur, 3),
            "frames": int(round(dur * fps)),
        })
    return report


def main():
    parser = argparse.ArgumentParser(description="Generate free broadcast-EQ neural voiceover segments.")
    parser.add_argument("--script", required=True, help="JSON list of {id, text} phrase segments")
    parser.add_argument("--out", default="public/vo_segments", help="Output folder")
    parser.add_argument("--preset", choices=list(PRESET_VOICES.keys()), default="en_male")
    parser.add_argument("--voice", help="Override exact edge-tts voice name")
    parser.add_argument("--rate", default="+6%", help="Speech rate offset (e.g. +6%%, +0%%)")
    parser.add_argument("--pitch", default="+0Hz", help="Pitch offset (e.g. +0Hz, -2Hz)")
    parser.add_argument("--fps", type=int, default=60)
    args = parser.parse_args()

    with open(args.script, "r", encoding="utf-8") as f:
        segments = json.load(f)

    voice = args.voice or PRESET_VOICES[args.preset]
    report = asyncio.run(synth_all(segments, voice, args.rate, args.pitch, args.out, args.fps))
    with open(os.path.join(args.out, "timings.json"), "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2)
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
