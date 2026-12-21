# Design Psychology, Anti-Clutter Hierarchy & Brand-Locked Color

Commercial SaaS motion graphics convert and feel human because every frame respects how the human visual cortex parses attention, hierarchy, color, and trust.

## 1. Zero Micro-Label & Zero Glass-Box Clutter Rule (Mandatory)

Nothing exposes generic "AI-generated" video faster than tiny floating pills and redundant micro-explanations:
- **BAN tiny eyebrow badges above headlines** inside pill/glass containers (e.g., `[ FEATURE 01 ]`, `[ LIVE SYNC ]`, `[ SMART ENGINE ]`, `[ FAST & SECURE ]`, `[ STEP 2 ]`).
- **BAN micro-explanation captions** floating above or below a card when the headline or actual UI interaction already shows it.
- **BAN decorative glass containers around plain text.** Reserve `LiquidGlassPanel` strictly for interactive UI surfaces floating over rich imagery/color — never as a crutch to decorate titles.
- **One Clear Idea Per Frame:** If a viewer pauses any frame for `0.4s`, their eye must immediately hit **one** primary subject, **not** 4 competing chips, status dots, and corner tags.
- **Silence Is Premium:** If you remove a tiny label and the scene still makes total sense, **delete it.**

---

## 2. Strict Brand-Locked Color & Gradient Discipline (No Uninvited Pink/Purple!)

- **ZERO Uninvited Pink / Purple / Violet / Magenta / Neon-Indigo Gradients:** Never drop generic "AI startup" purple-pink-blue gradients onto a website or video unless pink/purple is **explicitly present** in the brand's scraped `brand_manifest.json`.
- **No Random Color Drift Across Scenes:** Do not invent a brand-new hue for every cut (e.g., orange Scene 1 -> purple Scene 2 -> teal Scene 3 -> pink Scene 4). Lock **ONE cohesive palette** for the entire film.
- **Enforce the 60-30-10 Ratio:**
  - **60% Dominant Surface:** Clean neutral canvas (`#FFFFFF`, `#F8FAFC`, warm stone `#FAF8F5`, graphite `#0D0E10`, or deep charcoal `#111214`).
  - **30% Structural Tone:** Secondary surface / ink / subtle tonal neutral (`slate`, `stone`, muted grays) establishing calm depth and hierarchy.
  - **10% Brand Accent:** Strictly the scraped **primary brand color** (plus **optional secondary brand color** only for clear contrast/state differentiation — e.g., active toggle, CTA, highlight word).
- **Professional Tonal Gradients:** Build gradients by shifting a **single hue** softly (±8–15° hue, ±6–12% lightness) or fading neutral -> subtle brand tint via `<StageGradient brandColors={{ primary, secondary, isDark }} />`. Avoid muddy multi-color rainbows.
- **Contrast Floor:** Primary text on canvas must hit `>= 4.5:1` WCAG contrast (`>= 3:1` for display type `>= 72px`). Never layer pale gray text over pale glass washes.

### Brand-Grounded Color Psychology (Use to Inform Mood — Never Override Brand Colors)

| Brand Family | Psychological Cue | Safe Supporting Neutrals |
| :--- | :--- | :--- |
| **Deep Blue / Cobalt** | Trust, reliability, enterprise clarity | Crisp white, cool slate, deep charcoal |
| **Neutral Monochrome (Black/White/Gray)** | Precision, luxury, architectural restraint | Warm stone, studio silver, graphite |
| **Teal / Emerald / Green** | Growth, privacy, calm verification, finance | Alabaster, soft mist, obsidian |
| **Amber / Terracotta / Orange** | Energy, warmth, speed, creator momentum | Warm cream, sand, warm charcoal |
| **Red / Crimson** | Urgency, bold editorial statement | Pure off-white, matte black |
| **Violet / Purple (ONLY if scraped!)** | Creative tooling, expressive media | Pure white, deep plum-obsidian |

---

## 3. Gestalt Principles Applied to Motion Graphics

Designers group meaning before reading words by obeying how the brain organizes perception:
1. **Proximity:** Keep related elements tightly coupled (`8–16px` inside a component) and separate unrelated zones generously (`48–96px`).
2. **Similarity:** Elements sharing color, corner radius, or weight imply the same function — never mix mismatched button shapes or random accent hues in one video.
3. **Common Fate (Motion-Specific):** Elements entering, panning, or scaling along the same vector and easing curve are read instantly as a single unit.
4. **Continuity:** Guide the eye along clean horizontal/vertical motion arcs and consistent exit-to-entry direction across cuts (eye-trace continuity).
5. **Closure:** Crisp mask wipes, `FocusBracketReveal` corner brackets, and self-drawing bezier wires let the brain complete the form actively — engaging attention without clutter.
6. **Figure-Ground:** Keep the background quiet (low-contrast tonal gradient, subtle `0.04` texture, optional soft blur behind modal) so the foreground UI/headline pops effortlessly without heavy drop shadows or fake outlines.

---

## 4. Cognitive & Attention Laws for High-Retention Videos

- **Hick's Law (Choice & Cognitive Load):** Fewer elements on screen = faster comprehension. Never reveal an entire busy dashboard at once; use progressive disclosure (reveal 1 focal card, highlight 1 row, zoom into 1 button).
- **Von Restorff Effect (Isolation Effect):** In a sea of uniform calm neutral UI, the **one** accent-colored or moving element steals memory retention. Use accent color and bold motion exclusively on the hero action.
- **Miller's Law (Chunking):** Break copy into crisp `2–6` word visual phrases (`<= 1` metric or KPI per beat).
- **Serial Position Effect (Primacy & Recency):** Viewers remember the **first 3 seconds** (Hook) and **final 3 seconds** (Brand + CTA) best — give those two beats your cleanest framing, strongest contrast, and sharpest motion polish.
- **Weber-Fechner Scale Contrast:** Subtle differences feel like mistakes. Make typographic hierarchy unmistakable (`>= 1.5×–2.2×` scale jump between supporting subline and hero numeral/headline).

---

## 5. Composition, Negative Space & Visual Rhythm

- **Purposeful Negative Space (`35–50%` breathing room):** Empty studio space signals confidence and luxury. Resist filling corners with decorative floating dots, sparkles, fake wave SVGs, or tiny tags.
- **Scan Paths & Anchoring:** Keep hero focal points on **Rule of Thirds** intersections or locked optical center (avoid awkward drifting margins). In `9:16` Reels, keep essential text & CTAs safely inside the central `68%` vertical safe zone so platform UI overlays never clip copy.
- **Visual Eye-Trace Across Cuts:** If Scene A exits with focus slightly right-of-center zooming forward, Scene B should catch the eye near that same region and momentum vector — eliminating jarring eye-jumping.
- **Consistency Audit Checklist (Before Rendering):**
  - [ ] Zero tiny eyebrow badges / glass-wrapped micro-labels anywhere.
  - [ ] Zero uninvited pink/purple gradients not present in `brand_manifest.json`.
  - [ ] Consistent 60-30-10 color balance locked across every scene.
  - [ ] `>= 35%` clean negative space & **1 primary focal point** per beat.
  - [ ] `>= 4.5:1` contrast on all legible text.
