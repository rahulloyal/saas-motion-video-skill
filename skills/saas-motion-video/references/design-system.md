# Senior Visual Design System

Good motion graphics look effortless because typography, color, depth, and spacing obey strict restraint.

## 1. Anti-AI-Slop Checklist (Mandatory)

- **No "AI" tags or badges** anywhere in UI overlays, pills, or captions unless the user's actual real product UI literally says so.
- **No unnecessary text containers:** Do NOT wrap every scene headline in frosted cards or rounded pill boxes. Set large typography directly on the atmospheric stage; reserve cards exclusively for real product UI, workflow nodes, file chips, and mockups.
- **No multi-line walls of text:** Keep at most **2 typographic layers** per scene (Hero line + short muted subtitle).
- **No rainbow palettes:** Pick **1 primary accent** + **1 secondary accent** per video (or 1 cohesive warm/cool family) — never 6 unrelated colors fighting each other.

## 2. Typography Discipline (Max 2 Fonts)

1. **Primary Sans (`SF Pro Display` / `Inter`):** Clean grotesque for kinetic headlines, UI readouts, and subtitles.
   - Hero display: `72px–120px`, weight `700–800`, `letterSpacing: -0.04em`, `lineHeight: 1.02–1.08`.
   - Supporting line: `36px–46px`, weight `500–600`, muted slate/stone ink (`opacity ~0.68`).
2. **Optional Secondary Display (`Creato Display` / Geometric):** Use sparingly for oversized numeric counters or title slates (`>= 96px`).
- Never mix 3+ fonts or decorative script fonts inside SaaS UI frames.

## 3. Professional Gradients & Controlled Dark Glows

Avoid flat pure `#FFFFFF` or pitch-black `#000000` backgrounds, and avoid cheap high-saturation "AI purple/cyan neon" gradients.

### Light Atmospheric Mesh Presets (Default for Clean Apple/Editorial SaaS)
- **Warm Champagne:** `#F5EFE8 -> #ECE3DA -> #E8DDD4` with faint coral/amber key orbs (`rgba(234,88,12,0.14)`).
- **Sapphire Mist:** `#EDF1FC -> #E2E9FA -> #ECE8F8` with soft indigo/teal wash (`rgba(67,56,202,0.14)`).
- **Aqua Studio:** `#E8F4F2 -> #DCEEEB -> #E7F0FA` with subtle emerald orbs (`rgba(13,148,136,0.16)`).
- **Alabaster Editorial:** `#F8F6F0 -> #F2EFE7` paired with deep espresso ink `#171614` (`rgba(13,148,136,0.18)` key-light).

### Dark Obsidian Presets (When User Requests Dark Mode)
- Base surface: `#0A0B0D` to `#12151C` (subtle vertical luminance shift).
- **Restrained Physical Glow Rule:** Use 1–2 large soft key-lights behind hardware mockups (`blur: 75–96px`, `opacity: 0.14–0.22`). Never apply sharp `boxShadow: 0 0 40px #00FFFF` neon borders around text or buttons.

## 4. Real Product Mockups, Logos & Apple 3D Emojis

- **3D Hardware Frames:** Use `BevelPhone3D` and `BevelLaptop3D` with subtle metallic chamfer gradients, side buttons, glass sheen sweep, and soft ambient contact shadow (`0 34px 72px rgba(15,23,42,0.20)`). Always use real product screenshots inside screens—never draw fake placeholder UI over real screenshots unless demonstrating an interactive animated overlay (like a dragging slider or signature stroke).
- **Logo Integrity:**
  - Square 1:1 app icons -> render at `1:1` (`objectFit: "contain"`) with rounded squircle corners (`borderRadius: ~22%`).
  - Horizontal logo+wordmark images -> give them full proportional width (`objectFit: "contain"`, transparent or matched background) or pair the clean `1:1` icon beside live typeset `SF Pro` wordmark text. Never squash or box-crop a wide banner logo!
- **Selective Apple 3D Emojis:** Place at most `1–2` Apple iPhone emoji PNGs per scene to punctuate emotion or metaphor (lock, rocket, zap, globe, book, check). Do not turn every bullet point into an emoji tile.
