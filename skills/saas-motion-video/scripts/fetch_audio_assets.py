#!/usr/bin/env python3
"""
Audio Discovery & Energy Scanner for saas-motion-video.
- Searches open royalty-free catalogs (Mixkit Music/SFX + LotsOfSounds CC0 JSON API)
  for energetic, cinematic, bass-heavy, or ambient music and curated UI/whoosh/glitch SFX.
- Runs an ffmpeg RMS energy profile on downloaded music tracks so slow intros are
  automatically flagged with a punchy `groove_start_s` offset (never sleepy openings).
- Outputs Pixabay search URLs alongside open downloads when the user wants manual Pixabay picks.

Usage:
  python fetch_audio_assets.py --mood energetic --sfx whoosh click glitch --out public/audio_fetched
"""

import argparse
import json
import os
import re
import shutil
import struct
import subprocess
import urllib.parse
import urllib.request

FFMPEG = shutil.which("ffmpeg") or "ffmpeg"
FFPROBE = shutil.which("ffprobe") or "ffprobe"

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
    ),
}

MIXKIT_MOOD_URLS = {
    "energetic": "https://mixkit.co/free-stock-music/energetic/",
    "tech": "https://mixkit.co/free-stock-music/tag/tech/",
    "cinematic": "https://mixkit.co/free-stock-music/mood/dramatic/",
    "hiphop": "https://mixkit.co/free-stock-music/genre/hip-hop/",
    "ambient": "https://mixkit.co/free-stock-music/mood/calm/",
    "corporate": "https://mixkit.co/free-stock-music/tag/corporate/",
}


def fetch_text(url: str) -> str:
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=12) as resp:
        return resp.read().decode("utf-8", errors="replace")


def download_file(url: str, dst: str) -> int:
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=20) as resp:
        data = resp.read()
    with open(dst, "wb") as f:
        f.write(data)
    return len(data)


def analyze_energy(path: str, scan_seconds: int = 45):
    dur = float(
        subprocess.check_output(
            [FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", path],
            text=True,
        ).strip()
    )
    proc = subprocess.run(
        [FFMPEG, "-v", "error", "-i", path, "-t", str(scan_seconds), "-ac", "1", "-ar", "1000", "-f", "s16le", "-"],
        capture_output=True,
        check=True,
    )
    raw = proc.stdout
    n = len(raw) // 2
    samples = struct.unpack(f"<{n}h", raw)
    win = 100
    rms = [
        (round(i / 1000.0, 2), int((sum(s * s for s in samples[i : i + win]) / win) ** 0.5))
        for i in range(0, max(0, n - win), win)
    ]
    avg_rms = sum(r for _, r in rms) // max(1, len(rms))
    # Recommend starting where real rhythmic energy kicks in (avoid dead/slow intros)
    groove_start = next((t for t, r in rms if r >= max(4500, int(avg_rms * 0.85))), 0.0)
    first_drop = next((t for t, r in rms if r > avg_rms * 1.18), groove_start)
    return {
        "duration_s": round(dur, 2),
        "avg_rms": avg_rms,
        "recommended_start_s": groove_start,
        "first_drop_s": first_drop,
    }


def fetch_mixkit_music(mood: str, out_dir: str, limit: int = 2):
    url = MIXKIT_MOOD_URLS.get(mood, MIXKIT_MOOD_URLS["energetic"])
    html = fetch_text(url)
    mp3s = []
    for u in re.findall(r"https://assets\.mixkit\.co/music/\d+/\d+\.mp3", html):
        if u not in mp3s:
            mp3s.append(u)
        if len(mp3s) >= limit:
            break

    results = []
    for idx, mp3_url in enumerate(mp3s):
        fname = f"music_{mood}_{idx + 1}.mp3"
        dst = os.path.join(out_dir, fname)
        size = download_file(mp3_url, dst)
        energy = analyze_energy(dst)
        results.append({"file": fname, "source_url": mp3_url, "bytes": size, **energy})
    return results


def fetch_sfx(queries, out_dir: str, per_query: int = 2):
    results = []
    for q in queries:
        # 1. Try Mixkit SFX catalog first
        q_slug = urllib.parse.quote(q.strip().lower().replace(" ", "-"))
        try:
            html = fetch_text(f"https://mixkit.co/free-sound-effects/{q_slug}/")
            urls = []
            for u in re.findall(r"https://assets\.mixkit\.co/active_storage/sfx/\d+/\d+-preview\.mp3", html):
                if u not in urls:
                    urls.append(u)
                if len(urls) >= per_query:
                    break
            for idx, u in enumerate(urls):
                fname = f"sfx_{q_slug}_{idx + 1}.mp3"
                dst = os.path.join(out_dir, fname)
                sz = download_file(u, dst)
                results.append({"query": q, "source": "mixkit", "file": fname, "url": u, "bytes": sz})
        except Exception:
            pass

        # 2. Try LotsOfSounds open CC0 sample API fallback
        try:
            raw = fetch_text(f"https://api.lotsofsounds.com/api/v1/sounds/sample?q={urllib.parse.quote(q)}&limit={per_query}")
            data = json.loads(raw).get("data", [])
            for idx, item in enumerate(data[:per_query]):
                stream = item.get("stream_url")
                if not stream:
                    continue
                full_u = urllib.parse.urljoin("https://api.lotsofsounds.com", stream)
                fname = f"sfx_cc0_{q_slug}_{idx + 1}.mp3"
                dst = os.path.join(out_dir, fname)
                sz = download_file(full_u, dst)
                results.append({"query": q, "source": "lotsofsounds_cc0", "name": item.get("name"), "file": fname, "url": full_u, "bytes": sz})
        except Exception:
            pass
    return results


def main():
    parser = argparse.ArgumentParser(description="Fetch royalty-free music & SFX by mood/query and scan beat energy.")
    parser.add_argument("--mood", choices=list(MIXKIT_MOOD_URLS.keys()), default="energetic")
    parser.add_argument("--music-limit", type=int, default=2)
    parser.add_argument("--sfx", nargs="*", default=["whoosh", "click", "glitch"], help="SFX keywords")
    parser.add_argument("--sfx-per-query", type=int, default=2)
    parser.add_argument("--out", default="public/audio_fetched")
    args = parser.parse_args()

    os.makedirs(args.out, exist_ok=True)
    music = fetch_mixkit_music(args.mood, args.out, args.music_limit) if args.music_limit > 0 else []
    sfx = fetch_sfx(args.sfx, args.out, args.sfx_per_query) if args.sfx else []

    pixabay_links = {
        "pixabay_music_search": f"https://pixabay.com/music/search/{urllib.parse.quote(args.mood)}/",
        "pixabay_sfx_searches": [f"https://pixabay.com/sound-effects/search/{urllib.parse.quote(q)}/" for q in args.sfx],
        "note": "Pixabay web search uses interactive browser checks; open URLs in a browser or drop downloaded Pixabay MP3s into prepare_audio.py.",
    }

    report = {"music": music, "sfx": sfx, "pixabay_browser_links": pixabay_links}
    with open(os.path.join(args.out, "audio_fetch_manifest.json"), "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2)
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
