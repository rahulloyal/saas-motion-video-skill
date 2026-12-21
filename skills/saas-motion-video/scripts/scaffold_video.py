#!/usr/bin/env python3
"""
Scaffold reusable 60fps Remotion primitives and bundled curated SFX pack into a target Remotion workspace.
"""

import argparse
import os
import shutil


def main():
    parser = argparse.ArgumentParser(description="Copy skill templates and SFX pack into a Remotion project.")
    parser.add_argument("--target", required=True, help="Target Remotion project root (contains src/ and public/)")
    parser.add_argument("--primitives-dir", default="src/motion_kit", help="Relative destination for TSX templates")
    args = parser.parse_args()

    skill_root = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    tpl_src = os.path.join(skill_root, "templates")
    sfx_src = os.path.join(skill_root, "assets", "sfx")

    tpl_dst = os.path.join(args.target, args.primitives_dir)
    sfx_dst = os.path.join(args.target, "public", "sfx")
    os.makedirs(tpl_dst, exist_ok=True)
    os.makedirs(sfx_dst, exist_ok=True)

    copied_tpl = 0
    for f in os.listdir(tpl_src):
        if f.endswith(".tsx") or f.endswith(".ts"):
            shutil.copy2(os.path.join(tpl_src, f), os.path.join(tpl_dst, f))
            copied_tpl += 1

    copied_sfx = 0
    if os.path.exists(sfx_src):
        for f in os.listdir(sfx_src):
            shutil.copy2(os.path.join(sfx_src, f), os.path.join(sfx_dst, f))
            copied_sfx += 1

    print(f"Copied {copied_tpl} Remotion templates -> {tpl_dst}")
    print(f"Copied {copied_sfx} SFX files -> {sfx_dst}")


if __name__ == "__main__":
    main()
