# Experia Redesign — Warm Bento (A+B Hybrid)

**Goal:** Replace the generic EdTech blue-gradient + glassmorphism look with a warm-cream editorial-bento system. Keep all copy, stats, images, and anchor URLs. Rewrite tokens, typography, and per-section CSS. Minor markup adjustments only where a section's structure must shift (bento grid, asymmetric layouts).

**Direction:** Warm Clay palette + materials, Editorial Bento discipline in layout.
- **Clay-side:** cream background, rounded corners, tactile shadow depth on hero/CTA moments, serif display type for warmth.
- **Editorial-side:** asymmetric modular grids (varied spans), strong type hierarchy, generous white space, near-black ink, restrained color use.

---

## Design tokens

### Color
```
--bg:             #FFF7ED    /* warm cream — dominant page background */
--surface:        #FFFFFF    /* bento card surface */
--surface-2:      #FAF5EE    /* slightly warmer surface for tiled sections */
--ink:            #0F172A    /* near-black headings + key body */
--ink-2:          #44403C    /* secondary text — warm gray */
--muted:          #78716C    /* tertiary text, captions */
--border:         #E7E5E4    /* hairline dividers, card outlines */
--clay:           #FED7AA    /* soft clay — decorative fills, separators */

--primary:        #F97316    /* orange — primary CTA, brand dot */
--primary-deep:   #EA580C    /* orange hover / active */
--primary-soft:   #FFEDD5    /* orange tinted surface */

--accent:         #2563EB    /* blue — trust signals, links */
--accent-soft:    #DBEAFE    /* blue tinted surface */

--mint:           #86EFAC    /* positive stat accent */
--success:        #10B981    /* success state */

--ink-invert:     #FAFAF9    /* text on dark sections */
--dark:           #0F172A    /* section break background (Solution, CTA, Footer) */
```

### Typography
- **Heading:** `Fraunces` (variable serif — warmth + editorial personality; replaces Poppins)
- **Body:** `Inter` (keep — already loaded, reads cleanly at small sizes)
- **Label:** Inter 600, tracked (`.12em`), all-caps, small

Scale: `clamp()` for h1/h2 preserved. Add `font-variation-settings: "SOFT" 50, "WONK" 1` on Fraunces headings for a softer, slightly wonky editorial feel.

### Radii / Shadows / Motion
```
--r-sm:  12px      /* inputs, pills */
--r-md:  20px      /* small cards */
--r-lg:  28px      /* medium cards */
--r-xl:  40px      /* hero / feature tiles */

--sh-edit:   0 1px 2px rgba(15,23,42,.04), 0 2px 8px rgba(15,23,42,.04);   /* editorial card */
--sh-clay:   0 2px 0 rgba(15,23,42,.06), 0 10px 30px rgba(249,115,22,.12), inset 0 -4px 0 rgba(234,88,12,.08);   /* clay hero */
--sh-hover:  0 2px 4px rgba(15,23,42,.06), 0 20px 48px rgba(15,23,42,.10);

transition: 220ms cubic-bezier(.2,.7,.3,1);   /* springy but controlled */
```

Motion: keep the existing `Reveal` scroll-in. Add subtle `hover: translateY(-4px) + scale(1.01)` on bento tiles. Respect `prefers-reduced-motion`.

### Section-rhythm palette
To avoid monotone cream, the page alternates four surface families:

| Section | Surface | Purpose |
|---|---|---|
| Nav | transparent → cream 96% | floats over hero |
| Hero | cream | warm entry |
| Nalaria | white on cream | content weight |
| Experia | cream with white bento tiles | editorial grid |
| Problem | cream | stays warm |
| **Solution** | **`--dark`** | editorial break / inversion |
| Programs | cream with white clay-shadowed cards | product showcase |
| How | white | clean process |
| **Benefits** | `--accent-soft` | trust signal (schools) |
| Gallery | cream | asymmetric masonry |
| **CTA** | **`--dark` with orange glow** | conversion break |
| Footer | `--dark` | close |

Only two true "dark" breaks (Solution, CTA+Footer). The accent-soft Benefits section is a gentle blue break, signaling "this is for schools."

---

## Per-section changes

All copy and content arrays stay identical. CSS modules rewritten in full; TSX adjusted only where noted.

### Nav
- Base transparent, text `--ink-invert`. Scrolled: `--bg` at 96% + backdrop blur, text `--ink`, orange dot + "experia" wordmark.
- Hamburger → ink color, mobile drawer = cream surface.

### Hero
- **No gradient background.** Cream `--bg` full-bleed. Ink text.
- Left: eyebrow label, huge Fraunces h1 (clamp 2.8–5rem) with `<em>` "Belajar Adalah Eksplorasi" tinted `--primary`, Indonesian subtitle ink-2, English italic caption muted.
- Right: clay-shadowed image tile (photo in rounded 40px frame) with two floating bento pills (stats). Replace the current blob gradient decorations with two small soft-orange (`--clay`) paper shapes behind the image for warmth.
- Stats row becomes a single inline strip below the divider: 3 mini-tiles with mint accent.
- Mobile: right tile hides (existing behavior), stats strip wraps to 2-up grid.

### Nalaria (Master Brand)
- White `--surface` full-section. Editorial.
- Left: label + Fraunces h2 + intro (ink + ink-2 for bilingual). Pillars become a horizontal 2x2 grid of clay-tinted tiles (`--primary-soft` bg, `--ink` text) with simple icons (emoji retained for now — we can upgrade to SVG in a follow-up).
- Right: Big quote card gets a redesign: `--surface-2` bg, thick serif Fraunces pull-quote, blue-accent attribution byline. Large opacity quote mark decoration stays but tinted `--primary-soft`.

### Experia (Product Brand)
- Cream `--bg`. Asymmetric bento: image tile spans 5/12 on desktop, content 7/12. Image rounded 40px with clay shadow.
- Traits become 2x2 bento of white tiles (editorial shadow `--sh-edit`). Icon bubbles keep their tint backgrounds (existing data).

### Problem (Tantangan Nyata)
- Cream. 3 editorial cards on `--surface` — big Fraunces numerals (4-5rem) in `--clay` as card watermark, title ink, body muted. Hover: lift + subtle orange border hint.

### Solution (Solusi Experia) — EDITORIAL BREAK
- `--dark` full-bleed. Ink-invert text.
- Section label yellow-warm (`--clay`). Fraunces h2 white.
- 2x2 bento of cards on dark surface: 3 cards `rgba(255,255,255,.05)` with 1px `rgba(255,255,255,.08)` border; highlight card (`Pelatihan Fasilitator`) gets `--primary` fill with `--ink` text — now the one bright node in a dark section.

### Programs
- Cream. 3 tiles with clay shadow (tactile depth). Top color bar per variant (keep TK yellow / SD1 blue / SD4 orange). Image in rounded 28px thumbnail. Features list with `--primary` dot bullets.
- Hover: lift 8px + deeper shadow.

### How (Cara Kerja)
- White. 4-step horizontal flow with serif Fraunces step numbers (huge, ink, part of type hierarchy — replaces the blue bubble). Step 4 numeral `--primary`. Connecting line becomes a dashed `--border` hairline. Mobile: stepped vertical list with small orange "01/02/03/04" serif numerals.

### Benefits (Untuk Sekolah & Orang Tua) — TRUST BREAK
- `--accent-soft` full-bleed. Ink text.
- Left: label (`--accent`), Fraunces h2, intro, checklist. Checkmarks become orange-filled circles (`--primary`) with white tick — warm + cheerful on blue ground.
- Right: single "87%" tile becomes a big editorial figure — Fraunces number 5rem, ink, tiny accent caption. Two supporting tiles below: 500+ schools (blue outline) and 4.9★ (orange outline).

### Gallery
- Cream. Asymmetric masonry (keep existing wide/narrow tiles). Caption overlay changes to `--ink` gradient with `--clay` text for warmth.

### CTA (Siap Berkolaborasi?) — CONVERSION BREAK
- `--dark` bg with a soft orange glow (radial-gradient) behind the form.
- Fraunces h2 white, eyebrow `--clay`. Two buttons: primary orange, secondary ghost with orange outline.
- Email form: dark pill surface with orange submit button. State machine behavior unchanged.

### Footer
- `--dark`. White "Experia." wordmark with orange dot. Links muted; orange on hover. Copyright row keeps existing structure.

---

## Component primitives — what changes

**Button** (`Button.module.css`):
- `primary`: orange fill, ink-on-orange text, clay shadow on hover, springy press.
- `ghost`: transparent, `rgba(255,255,255,.14)` border on dark sections; on cream becomes `--border` outline.
- `white`: white fill, ink text, editorial shadow.
- New variant `outline-orange`: transparent with `--primary` 2px border, orange text — for CTA section secondary.

**SectionLabel**: Same component. Default color changes from orange to `--ink-2` with tracking. `color` prop override still works (CTA uses `--clay`, Solution uses `--clay`).

**Reveal**: No change. Still one-shot IntersectionObserver.

---

## Files touched

Rewrite (CSS only, no TSX unless noted):
- `src/styles/globals.css` — full rewrite: tokens, base, reset, container, reveal classes
- `src/components/Button.module.css` — rewrite variants, add `outline-orange`
- `src/components/Button.tsx` — add `outline-orange` to variant union
- `src/components/SectionLabel.module.css` — color default change
- `src/sections/Nav.module.css` — cream palette, transparent→cream scroll state
- `src/sections/Hero.module.css` + `Hero.tsx` — remove gradient bg, restructure bento, replace blobs with paper shapes
- `src/sections/Nalaria.module.css` — editorial, pillars bento
- `src/sections/Experia.module.css` — asymmetric bento
- `src/sections/Problem.module.css` — editorial cards
- `src/sections/Solution.module.css` — dark break
- `src/sections/Programs.module.css` — clay shadow depth
- `src/sections/How.module.css` + `How.tsx` — serif numerals replace bubbles (markup change)
- `src/sections/Benefits.module.css` — trust-break bg, editorial stats
- `src/sections/Gallery.module.css` — caption overlay warmth
- `src/sections/CTA.module.css` — dark with orange glow
- `src/sections/Footer.module.css` — keeps dark, minor tuning

Update:
- `index.html` — swap Poppins for Fraunces in the Google Fonts link; keep Inter.

No changes to: content modules, hooks, `Reveal.tsx`, `main.tsx`, `App.tsx` composition order.

---

## Execution order

1. Tokens + fonts (`index.html`, `globals.css`, `Button.tsx/css`, `SectionLabel.css`) — one commit.
2. Nav + Hero — visible immediately on load, highest impact.
3. Above-the-fold continuation: Nalaria + Experia + Problem.
4. Mid-page rhythm: Solution (dark), Programs, How.
5. Lower: Benefits (blue break), Gallery.
6. Close: CTA + Footer.
7. Final typecheck + lint + build + manual breakpoint check at 1280/900/600/380.

Each step is a separate commit. No automated tests per earlier spec — verification is typecheck + visual compare against `http://localhost:5173/original.html`.

---

## Risks / decisions

- **Fraunces variable font** adds ~80–110KB. Trade-off accepted for distinctiveness over a universal sans.
- **Dark Solution + dark CTA + dark Footer** means three near-black sections in a row at the bottom. Benefits (blue) between Solution and CTA mitigates this with a light break.
- **Emoji icons retained** — not replaced with SVG in this pass. Follow-up can upgrade to Lucide/Heroicons.
- **Existing anchor URLs preserved** (`#nalaria`, `#programs`, `#how`, `#benefits`, `#gallery`, `#cta`). Nav links unchanged.
