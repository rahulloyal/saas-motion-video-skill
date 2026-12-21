#!/usr/bin/env python3
"""
Download crisp, genuine Apple 3D iPhone emoji PNGs for selective use in Remotion scenes.
Example:
  python fetch_apple_emojis.py --out public/apple_emojis --names lock zap book check globe rocket
"""

import argparse
import os
import urllib.parse
import urllib.request

DEFAULT_EMOJIS = {
    "shocked": "😱",
    "stop": "🛑",
    "lock": "🔒",
    "doc": "📄",
    "pages": "📑",
    "folder": "📁",
    "zap": "⚡",
    "book": "📖",
    "pen": "✍️",
    "sparkle": "✨",
    "check": "✅",
    "rocket": "🚀",
    "package": "📦",
    "globe": "🌐",
    "chat": "💬",
}


def download_emoji(name: str, char: str, out_dir: str):
    dst = os.path.join(out_dir, f"{name}.png")
    if os.path.exists(dst) and os.path.getsize(dst) > 1000:
        return dst, os.path.getsize(dst), False
    url = f"https://emojicdn.elk.sh/{urllib.parse.quote(char)}?style=apple"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        data = resp.read()
    with open(dst, "wb") as f:
        f.write(data)
    return dst, len(data), True


def main():
    parser = argparse.ArgumentParser(description="Fetch real Apple 3D emoji PNGs.")
    parser.add_argument("--out", default="public/apple_emojis", help="Destination directory")
    parser.add_argument(
        "--names",
        nargs="+",
        default=list(DEFAULT_EMOJIS.keys()),
        help=f"Emoji keys to fetch ({', '.join(DEFAULT_EMOJIS.keys())})",
    )
    args = parser.parse_args()
    os.makedirs(args.out, exist_ok=True)

    for name in args.names:
        if name not in DEFAULT_EMOJIS:
            print(f"Skipping unknown key: {name}")
            continue
        dst, size, created = download_emoji(name, DEFAULT_EMOJIS[name], args.out)
        status = "downloaded" if created else "cached"
        print(f"{name}.png -> {status} ({size} bytes)")


if __name__ == "__main__":
    main()
