#!/usr/bin/env python3
"""
Real Web Brand & Asset Scraper for saas-motion-video.
Scrapes official brand colors, CSS variables, font families, logos (SVG/PNG/favicon),
and product OpenGraph / hero images directly from the target website so agents never
invent fake logos or random color themes.

Usage:
  python scrape_brand_assets.py --url https://gemini.google.com --slug googlegemini --out public/brand_assets
"""

import argparse
import collections
import json
import os
import re
import urllib.parse
import urllib.request
from html.parser import HTMLParser

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
    ),
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
}

HEX_RE = re.compile(r"#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b")
CSS_VAR_RE = re.compile(r"(--[a-zA-Z0-9_-]*(?:brand|primary|accent|theme|bg|surface|ink|text|color)[a-zA-Z0-9_-]*)\s*:\s*([^;}{]+);", re.I)
FONT_FAM_RE = re.compile(r"font-family\s*:\s*([^;}{]+);", re.I)


class MetaAndAssetParser(HTMLParser):
    def __init__(self, base_url: str):
        super().__init__()
        self.base_url = base_url
        self.title = ""
        self._in_title = False
        self.meta = {}
        self.icons = []
        self.stylesheets = []
        self.images = []
        self.videos = []

    def handle_starttag(self, tag, attrs):
        d = {k.lower(): v for k, v in attrs if k and v is not None}
        if tag == "title":
            self._in_title = True
        elif tag == "meta":
            key = (d.get("property") or d.get("name") or "").lower()
            if key and d.get("content"):
                self.meta[key] = d["content"].strip()
        elif tag == "link":
            rel = d.get("rel", "").lower()
            href = d.get("href")
            if not href:
                return
            full = urllib.parse.urljoin(self.base_url, href)
            if "stylesheet" in rel:
                self.stylesheets.append(full)
            elif any(k in rel for k in ["icon", "apple-touch-icon", "mask-icon"]):
                self.icons.append({"rel": rel, "href": full, "sizes": d.get("sizes", "")})
        elif tag == "img":
            src = d.get("src") or d.get("data-src")
            if src and not src.startswith("data:"):
                self.images.append({"src": urllib.parse.urljoin(self.base_url, src), "alt": d.get("alt", "")})
        elif tag in ("video", "source"):
            src = d.get("src")
            if src and not src.startswith("data:"):
                self.videos.append(urllib.parse.urljoin(self.base_url, src))

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False

    def handle_data(self, data):
        if self._in_title:
            self.title += data.strip()


def fetch_bytes(url: str, timeout: int = 12):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        ctype = resp.headers.get("Content-Type", "")
        return resp.read(), ctype, resp.geturl()


def normalize_hex(h: str) -> str:
    h = h.upper()
    if len(h) == 4:
        return "#" + "".join(c * 2 for c in h[1:])
    return h


def is_neutral_hex(h: str) -> bool:
    r, g, b = int(h[1:3], 16), int(h[3:5], 16), int(h[5:7], 16)
    return max(r, g, b) - min(r, g, b) < 16


def safe_download(url: str, dst: str) -> bool:
    try:
        raw, _, _ = fetch_bytes(url, timeout=12)
        if len(raw) < 64:
            return False
        with open(dst, "wb") as f:
            f.write(raw)
        return True
    except Exception:
        return False


def ext_from_url_or_ctype(url: str, default: str = ".png") -> str:
    path = urllib.parse.urlparse(url).path.lower()
    for ext in (".svg", ".png", ".jpg", ".jpeg", ".webp", ".ico"):
        if path.endswith(ext):
            return ext
    return default


def main():
    parser = argparse.ArgumentParser(description="Scrape real brand logo, colors, fonts & media from a product website.")
    parser.add_argument("--url", required=True, help="Target product/company homepage URL")
    parser.add_argument("--slug", help="Optional SimpleIcons slug (e.g. googlegemini, openai, figma, notion)")
    parser.add_argument("--out", default="public/brand_assets", help="Output directory for scraped assets & manifest")
    parser.add_argument("--max-images", type=int, default=4, help="Max hero/OG images to download")
    args = parser.parse_args()

    os.makedirs(args.out, exist_ok=True)
    html_bytes, _, final_url = fetch_bytes(args.url)
    html = html_bytes.decode("utf-8", errors="replace")

    p = MetaAndAssetParser(final_url)
    p.feed(html)

    # Extract inline SVG logos if present (short brand mark SVGs)
    inline_svgs = re.findall(r"<svg\b[^>]*>.*?</svg>", html, flags=re.S | re.I)
    saved_inline_svg = None
    for idx, svg in enumerate(inline_svgs[:5]):
        if 80 < len(svg) < 12000 and any(k in svg.lower() for k in ("logo", "brand", "mark", "viewbox")):
            svg_path = os.path.join(args.out, f"inline_brand_{idx + 1}.svg")
            with open(svg_path, "w", encoding="utf-8") as f:
                f.write(svg)
            if not saved_inline_svg:
                saved_inline_svg = os.path.basename(svg_path)

    # Gather CSS text from inline styles + top 2 external stylesheets
    css_blobs = re.findall(r"<style\b[^>]*>(.*?)</style>", html, flags=re.S | re.I)
    for css_url in p.stylesheets[:2]:
        try:
            cb, _, _ = fetch_bytes(css_url, timeout=8)
            css_blobs.append(cb.decode("utf-8", errors="replace")[:180000])
        except Exception:
            pass
    combined_css = "\n".join(css_blobs)

    css_vars = {}
    for k, v in CSS_VAR_RE.findall(combined_css):
        css_vars[k] = v.strip()

    hex_counts = collections.Counter(normalize_hex(m) for m in HEX_RE.findall(combined_css + "\n" + html))
    accent_hexes = [h for h, _ in hex_counts.most_common(30) if not is_neutral_hex(h)][:8]
    neutral_hexes = [h for h, _ in hex_counts.most_common(20) if is_neutral_hex(h)][:6]

    fonts = []
    for fam in FONT_FAM_RE.findall(combined_css):
        clean = fam.replace('"', "").replace("'", "").split(",")[0].strip()
        if clean and clean.lower() not in ("inherit", "sans-serif", "serif", "monospace", "system-ui") and clean not in fonts:
            fonts.append(clean)
        if len(fonts) >= 4:
            break

    downloaded = []
    # 1. SimpleIcons official SVG if slug supplied
    if args.slug:
        si_url = f"https://cdn.simpleicons.org/{urllib.parse.quote(args.slug)}"
        si_dst = os.path.join(args.out, f"logo_{args.slug}.svg")
        if safe_download(si_url, si_dst):
            downloaded.append(os.path.basename(si_dst))

    # 2. Best icon / apple-touch-icon from HTML
    sorted_icons = sorted(
        p.icons,
        key=lambda ic: (
            0 if "apple-touch-icon" in ic["rel"] else 1 if ic["href"].lower().endswith(".svg") else 2,
            -len(ic.get("sizes", "")),
        ),
    )
    for ic in sorted_icons[:2]:
        ext = ext_from_url_or_ctype(ic["href"], ".png")
        dst = os.path.join(args.out, f"site_icon_{len(downloaded) + 1}{ext}")
        if safe_download(ic["href"], dst):
            downloaded.append(os.path.basename(dst))

    # 3. OG / Twitter / Hero images
    candidate_imgs = []
    for k in ("og:image", "twitter:image", "og:image:url"):
        if k in p.meta:
            candidate_imgs.append(urllib.parse.urljoin(final_url, p.meta[k]))
    for im in p.images:
        if any(ext in im["src"].lower() for ext in (".png", ".jpg", ".jpeg", ".webp", ".svg")):
            candidate_imgs.append(im["src"])

    seen_urls = set()
    img_count = 0
    for u in candidate_imgs:
        if u in seen_urls or img_count >= args.max_images:
            continue
        seen_urls.add(u)
        ext = ext_from_url_or_ctype(u, ".png")
        dst = os.path.join(args.out, f"scraped_media_{img_count + 1}{ext}")
        if safe_download(u, dst):
            downloaded.append(os.path.basename(dst))
            img_count += 1

    manifest = {
        "source_url": final_url,
        "title": p.title or p.meta.get("og:title", ""),
        "description": p.meta.get("og:description") or p.meta.get("description", ""),
        "theme_color": p.meta.get("theme-color", ""),
        "accent_palette": accent_hexes,
        "neutral_palette": neutral_hexes,
        "css_theme_vars": dict(list(css_vars.items())[:15]),
        "detected_fonts": fonts,
        "downloaded_files": downloaded,
        "inline_svg_logo": saved_inline_svg,
        "video_urls": p.videos[:5],
    }

    manifest_path = os.path.join(args.out, "brand_manifest.json")
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)
    print(json.dumps(manifest, indent=2))


if __name__ == "__main__":
    main()
