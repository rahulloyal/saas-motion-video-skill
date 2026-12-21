# Pre-Production Blueprinting, Brand Scraping & Authentic Product UI Flows

Never jump straight into scene coding or guess colors/logos/components. Complete **Research + Blueprinting** first.

## 1. Mandatory Pre-Production Video Blueprint

Before creating Remotion files, write out a structured **Production Blueprint**:
- **Product Core & Story Hook:** One-sentence value proposition + target user emotion (fast/energetic vs. calm/focused).
- **Color Theme Lock (Scraped from Target Brand):** `base`, `surface`, `primaryAccent`, `secondaryAccent`, `ink`, `inkMuted`. Never invent arbitrary rainbow themes.
- **Typography Scale Lock:** Max `2` font families (`display` + `sans`), with explicit big-vs-small contrast (`hero 88–132px`, `feature 64–76px`, `sub 32–42px`, `meta 18–24px`).
- **Component & FX Allocation Table:** Map each scene (`1..N`) to exact real scraped assets, authentic interactive UI animations, transition FX, and SFX cues.

## 2. Live Web & Brand Scraping (`scrape_brand_assets.py`)

When the user names a product or shares a URL (e.g. Gemini, Notion, Linear, Figma, or their own SaaS site):
1. Run `python ${SKILL_DIR}/scripts/scrape_brand_assets.py --url <site-url> --slug <simpleicons-slug> --out public/brand_assets`.
2. Read the generated `brand_manifest.json`:
   - Lock your theme colors directly from `theme_color`, `css_theme_vars`, and `accent_palette`.
   - Use the scraped official `.svg` / high-res `.png` brand icon—never draw crude fake SVGs by hand.
   - Use scraped product screenshots/videos (`og:image`, media URLs) or real user-supplied recordings inside 3D mockups instead of unrelated stock art.

## 3. Domain-Authentic Interactive UI Sequences (Never Static Slop)

Always model the **real signature interaction** of the product using `InteractiveUI.tsx` and `DeviceMockups3D.tsx`:

- **AI / Assistant Apps (e.g., Gemini, Claude, ChatGPT):**
  1. Animate the real brand spark/mark gently rotating/pulsing + brand color gradient sweep.
  2. Stream an authentic user prompt letter-by-letter into a real input bar (`StreamingPromptBar`).
  3. Trigger an authentic **Thinking / Reasoning shimmer** (`ThinkingShimmer`) for `0.6s–1.1s`.
  4. Morph seamlessly into a **live streamed structured response / code / visual canvas** (`StreamedResultCard`) — never slap random static images on screen!
- **Document / Productivity / File Apps:**
  - Drag real file chips into dropzones, animate target sliders + metric counters (`MetricCounter`), trigger real before/after state flips, physically rotate `BevelPhone3D` for landscape reader modes, or wire interactive node pipelines.
- **Developer / Design / SaaS Dashboards:**
  - Trigger `Cmd+K` command palettes (`CommandPaletteDemo`), tab switches, cursor hover-and-clicks, and multi-metric animated progress bars.

## 4. 3D Mockups & Characters

- Wrap product UI screens inside `BevelPhone3D` or `BevelLaptop3D` with directional specular sheen (`sheenPhase`).
- When storytelling calls for characters or human reactions, keep them crisp and coherent: authentic **3D Apple emojis** (`fetch_apple_emojis.py`) for quick visual punctuation (`<= 2` per scene), or consistent user-supplied/scraped product avatars/video loops—never mix jarring cartoon vectors with photorealistic UI.
