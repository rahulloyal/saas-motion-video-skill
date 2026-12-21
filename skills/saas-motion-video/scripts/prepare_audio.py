#!/usr/bin/env python3
"""
Audio Mastering & Beat-Sync Helper for saas-motion-video.
- Detects natural silence pauses in an ElevenLabs voiceover MP3, splits into scene clips,
  and applies broadcast studio EQ + compression + limiter.
- Analyzes background music RMS envelope to report exact drop timestamps and top peaks.
- Prints a JSON summary with exact durations and 60fps frame counts.
"""

import argparse
import json
import os
import re
import shutil
import struct
import subprocess
from typing import List, Tuple

FFMPEG = shutil.which("ffmpeg") or "ffmpeg"
FFPROBE = shutil.which("ffprobe") or "ffprobe"

STUDIO_VO_AF = (
    "highpass=f=82,"
    "equalizer=f=180:t=q:w=1.1:g=2.4,"
    "equalizer=f=3200:t=q:w=1.3:g=2.2,"
    "equalizer=f=8500:t=q:w=1.4:g=1.3,"
    "acompressor=threshold=-16dB:ratio=2.5:attack=6:release=70:makeup=2.2,"
    "alimiter=limit=0.92"
)


def probe_duration(path: str) -> float:
    out = subprocess.check_output(
        [FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", path],
        text=True,
    ).strip()
    return float(out)


def detect_silences(path: str, noise_db: str = "-32dB", min_dur: float = 0.22) -> List[Tuple[float, float]]:
    proc = subprocess.run(
        [FFMPEG, "-i", path, "-af", f"silencedetect=noise={noise_db}:d={min_dur}", "-f", "null", "-"],
        capture_output=True,
        text=True,
    )
    silences: List[Tuple[float, float]] = []
    cur_start = None
    for line in (proc.stdout + "\n" + proc.stderr).splitlines():
        m1 = re.search(r"silence_start:\s*([0-9.]+)", line)
        if m1:
            cur_start = float(m1.group(1))
        m2 = re.search(r"silence_end:\s*([0-9.]+)", line)
        if m2 and cur_start is not None:
            silences.append((cur_start, float(m2.group(1))))
            cur_start = None
    return silences


def split_voiceover(vo_path: str, out_dir: str, min_phrase_s: float = 2.0, fps: int = 60):
    os.makedirs(out_dir, exist_ok=True)
    total_dur = probe_duration(vo_path)
    silences = detect_silences(vo_path)

    # Build clean phrase boundaries avoiding tiny micro-splits
    cuts = [0.0]
    for s_start, s_end in silences:
        mid = (s_start + s_end) / 2.0
        if mid - cuts[-1] >= min_phrase_s and (total_dur - mid) >= 1.2:
            cuts.append(mid)
    cuts.append(total_dur)

    clips = []
    for idx in range(len(cuts) - 1):
        start = cuts[idx]
        dur = cuts[idx + 1] - start
        out_mp3 = os.path.join(out_dir, f"{idx + 1:02d}_phrase.mp3")
        subprocess.run(
            [
                FFMPEG, "-y", "-v", "error",
                "-ss", f"{start:.3f}", "-t", f"{dur:.3f}", "-i", vo_path,
                "-af", f"silenceremove=start_periods=1:start_threshold=-44dB,areverse,silenceremove=start_periods=1:start_threshold=-44dB,areverse,{STUDIO_VO_AF}",
                "-ar", "48000", "-b:a", "192k", out_mp3,
            ],
            check=True,
        )
        actual_dur = probe_duration(out_mp3)
        clips.append({
            "file": os.path.basename(out_mp3),
            "src_start_s": round(start, 3),
            "duration_s": round(actual_dur, 3),
            "frames": int(round(actual_dur * fps)),
        })
    return {"total_source_s": round(total_dur, 3), "fps": fps, "clips": clips}


def analyze_music(music_path: str, scan_seconds: int = 60):
    dur = probe_duration(music_path)
    proc = subprocess.run(
        [FFMPEG, "-v", "error", "-i", music_path, "-t", str(scan_seconds), "-ac", "1", "-ar", "1000", "-f", "s16le", "-"],
        capture_output=True,
        check=True,
    )
    raw = proc.stdout
    n = len(raw) // 2
    samples = struct.unpack(f"<{n}h", raw)
    win = 100  # 100ms RMS windows
    rms_list = [
        (round(i / 1000.0, 2), int((sum(s * s for s in samples[i : i + win]) / win) ** 0.5))
        for i in range(0, max(0, n - win), win)
    ]
    avg_rms = sum(r for _, r in rms_list) // max(1, len(rms_list))
    first_drop = next((t for t, r in rms_list if r > avg_rms * 1.18), 0.0)
    top_peaks = sorted(sorted(rms_list, key=lambda x: -x[1])[:10])
    return {
        "duration_s": round(dur, 3),
        "avg_rms": avg_rms,
        "first_drop_s": first_drop,
        "top_peaks": [{"t_s": t, "rms": r} for t, r in top_peaks],
    }


def main():
    parser = argparse.ArgumentParser(description="Prepare studio-EQ VO segments and scan music beat drops.")
    parser.add_argument("--vo", help="Path to source ElevenLabs/voiceover MP3")
    parser.add_argument("--vo-out", default="public/vo_segments", help="Output folder for split EQ'd VO clips")
    parser.add_argument("--min-phrase", type=float, default=2.2, help="Minimum phrase length in seconds before splitting")
    parser.add_argument("--music", help="Path to background music MP3/WAV for drop/peak analysis")
    parser.add_argument("--fps", type=int, default=60, help="Target video FPS (default 60)")
    parser.add_argument("--report", default="audio_plan.json", help="Path to write JSON timing/beat report")
    args = parser.parse_args()

    result = {}
    if args.vo:
        result["voiceover"] = split_voiceover(args.vo, args.vo_out, args.min_phrase, args.fps)
    if args.music:
        result["music"] = analyze_music(args.music)

    with open(args.report, "w", encoding="utf-8") as f:
        json.dump(result, f, indent=2)
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
