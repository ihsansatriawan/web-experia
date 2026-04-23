# Experia Redesign — Claymorphism

**Goal:** Replace the blue-gradient + glassmorphism look with a soft, tactile, toy-like claymorphism system purpose-built for children's education. Keep all copy, stats, images, icons, and anchor URLs. Rewrite tokens, typography, and per-section CSS. Minor markup adjustments only where a section's structure must shift to suit claymorphism tiles.

**Direction:** Soft 3D, chunky, bubbly, rounded (16-32px), thick borders on tiles (2-3px), double shadows (outer drop + inner highlight), warm cream ground, saturated orange + trust blue accents. Fluffy springy micro-interactions.

Supersedes `2026-04-23-experia-redesign-warm-bento.md` (archived — same day, different direction explored and rejected after running the ui-ux-pro-max skill which recommended claymorphism as the top match for kids-ed).

---

## Design tokens

### Color
```
--bg:             #FFF7ED    /* warm cream ground */
--surface:        #FFFFFF    /* clay tile surface */
--surface-2:      #FFF1DC    /* softer clay tint for inset surfaces */
--ink:            #0F172A    /* headings + primary body */
--ink-2:          #44403C    /* secondary text */
--muted:          #78716C    /* captions */
--border:         #FED7AA    /* soft clay border for tiles */
--border-strong:  #FDBA74    /* emphasized clay border */

--primary:        #F97316    /* orange — primary CTA */
--primary-deep:   #EA580C    /* hover / pressed */
--primary-soft:   #FFEDD5    /* orange tinted surface */

--accent:         #2563EB    /* blue — trust signals, links */
--accent-soft:    #DBEAFE    /* blue tinted surface */
--accent-deep:    #1D4ED8

--mint:           #86EFAC    /* positive stat accent */
--mint-soft:      #DCFCE7
--yellow-soft:    #FEF3C7    /* TK program tint */
--lilac-soft:     #EDE9FE    /* secondary tint */

--ink-invert:     #FAFAF9
--dark:           #0F172A    /* single dark break (CTA + Footer) */
```

### Typography
- **Display / Headings:** `Baloo 2` — rounded, chunky, bubbly display sans (kids-education standard)
- **Body / UI:** `Nunito` — rounded humanist sans, highly readable at small sizes (chosen over Comic Neue for legibility)
- **Labels:** Nunito 700, tracked `.14em`, all-caps, small

Keep existing `clamp()` scale. Heading weight 700-800 for chunky impact.

### Radii / Shadows / Motion
```
--r-sm:  14px      /* pills, inputs, tags */
--r-md:  22px      /* small tiles */
--r-lg:  28px      /* medium tiles */
--r-xl:  36px      /* feature tiles, hero frame */

/* Claymorphism double-shadow stacks */
--sh-clay:
  0 1px 0 rgba(255,255,255,.7) inset,
  0 -4px 0 rgba(234,88,12,.06) inset,
  0 8px 24px rgba(249,115,22,.14),
  0 2px 0 rgba(15,23,42,.04);

--sh-clay-lift:
  0 1px 0 rgba(255,255,255,.8) inset,
  0 -4px 0 rgba(234,88,12,.08) inset,
  0 16px 40px rgba(249,115,22,.22),
  0 4px 0 rgba(15,23,42,.05);

--sh-clay-press:
  0 2px 8px rgba(249,115,22,.10),
  0 1px 0 rgba(255,255,255,.6) inset,
  0 -2px 0 rgba(234,88,12,.04) inset;

--sh-clay-blue:
  0 1px 0 rgba(255,255,255,.7) inset,
  0 -4px 0 rgba(29,78,216,.06) inset,
  0 8px 24px rgba(37,99,235,.14),
  0 2px 0 rgba(15,23,42,.04);

--sh-clay-dark:
  0 1px 0 rgba(255,255,255,.06) inset,
  0 -4px 0 rgba(0,0,0,.2) inset,
  0 12px 32px rgba(0,0,0,.3);

transition: 220ms cubic-bezier(.34, 1.56, .64, 1);   /* springy clay bounce */
```

Motion: bouncy press (scale .97 on active), lift (translateY -4px + deeper shadow) on hover. Keep `Reveal` IntersectionObserver. Respect `prefers-reduced-motion`.

### Section surface rhythm
Cream is dominant. Claymorphism needs contrast to read, so we alternate tinted surfaces.

| Section | Surface | Accent |
|---|---|---|
| Nav | transparent → cream 95% on scroll | clay dot wordmark |
| Hero | `--bg` cream with two pastel blobs | clay image tile, floating pill stats |
| Nalaria | `--bg` cream | pillars as clay tiles (pastel tints), blue-clay quote tile |
| Experia | `--surface-2` peach cream | clay image tile, 2×2 clay bento traits |
| Problem | `--bg` cream | 3 clay cards with giant number watermarks |
| **Solution** | `--dark` | glass-clay tiles on dark, one orange-clay highlight |
| Programs | `--bg` cream | 3 tactile clay cards, tint per variant |
| How | `--surface` white | 4 chunky clay step bubbles with dashed connector |
| **Benefits** | `--accent-soft` blue wash | orange clay checklist, blue+orange clay stat tiles |
| Gallery | `--bg` cream | asymmetric clay tiles, clay caption overlay |
| **CTA** | `--dark` with orange radial glow | dark clay form, primary orange CTA pops |
| Footer | `--dark` | continues CTA surface, dot wordmark |

Two dark breaks (Solution, CTA+Footer). One blue break (Benefits). Rest cream/white.

---

## Per-section changes

All copy and content arrays stay identical. CSS rewritten. TSX touched only where noted.

### Nav
- Transparent default, text `--ink` (dark on cream). On scroll: `rgba(255,247,237,.96)` + blur, adds clay shadow hairline.
- Wordmark "Experia" in Baloo 2 heavy, orange `.` dot.
- Mobile drawer: cream surface with clay-tile menu items.

### Hero
- Cream `--bg`, remove blue gradient. Keep two soft pastel blobs (yellow, lilac) subtly in background.
- Left: clay pill badge ("Program Unggulan 2025"), massive Baloo 2 h1 (clamp 2.6–5rem), `<em>` "Belajar Adalah Eksplorasi" in `--primary`. Indonesian paragraph `--ink-2`, English subtitle muted italic.
- Right: photo wrapped in chunky clay frame (3px `--border-strong`, r-xl, `--sh-clay-lift`). Two floating clay pill stats (`120+ modul`, `4.9/5 rating`) with inner highlight.
- Stats row below divider: 3 clay mini-tiles (mint-tinted accent for success feel).
- Mobile: right visual hides (existing behavior).

### Nalaria (Master Brand)
- Cream `--bg`. Editorial.
- Left: label, Baloo 2 h2, intros. 2×2 pillars grid — each pillar is a clay tile with a pastel tint (yellow-soft, orange-soft, lilac-soft, mint-soft), rounded r-lg, inner highlight + outer drop.
- Right: quote card — blue clay tile (`--accent-soft` bg with blue clay shadow), big Baloo 2 pull-quote, `--primary` attribution byline. Giant quote-mark decoration tinted `--primary-soft`.

### Experia (Product Brand)
- `--surface-2` peach-cream. Asymmetric.
- Left: chunky clay image tile (r-xl, thick clay border, hover lift).
- Right: label + Baloo 2 h2 + intro. 2×2 bento of clay trait tiles (white surface, inner highlight, outer drop). Icon chip keeps its existing pastel `iconBg` tint, becomes a rounded clay chip (r-sm).

### Problem (Tantangan Nyata)
- Cream. 3 clay cards (white surface, 2px `--border` outline, inner+outer shadow). Big Baloo 2 numeral (4-5rem) tinted `--border-strong` as watermark. Hover: lift 6px + orange border bloom.

### Solution (Solusi Experia) — DARK BREAK
- `--dark` bg. Ink-invert.
- Section label in `--clay` tone (`--primary-soft`). Baloo 2 h2 white.
- 2×2 grid: 3 tiles as dark clay (`rgba(255,255,255,.06)` surface, `rgba(255,255,255,.1)` border, inner highlight, outer darker shadow). 1 highlight tile (`Pelatihan Fasilitator`): `--primary` fill, `--ink` text, orange clay shadow — the bright node.

### Programs
- Cream. 3 tactile clay cards, top color bar per variant (TK yellow / SD1 blue / SD4 orange) morphs into a chunky clay top cap. Thumbnail image in r-md clay frame. Features bullets use `--primary` dots.
- Hover: lift 8px, deeper clay shadow. Press: scale .98, compress shadow.

### How (Cara Kerja)
- White `--surface`. 4 chunky clay step bubbles (80×80, tinted backgrounds: blue, orange, mint, primary). Numerals in Baloo 2 inside. Connecting line becomes a dashed `--border-strong` hairline. Mobile: vertical clay tile list with small numeral chips inline.
- TSX already supports this structure, minor CSS only.

### Benefits (Untuk Sekolah & Orang Tua) — TRUST BREAK
- `--accent-soft` blue wash bg. Ink text.
- Left: accent-tone label, Baloo 2 h2, checklist. Check icons become orange clay bubbles (r-sm clay chip with white tick).
- Right: `vis` grid: large `87%` tile on `--primary` orange-clay (bright card), `500+ schools` and `4.9★` on white clay tiles with blue/orange trim. Baloo 2 numerals huge.

### Gallery
- Cream. Asymmetric masonry (keep wide/narrow structure). Each tile wrapped in clay frame (2px `--border`, inner highlight on hover). Caption overlay: `--ink` gradient bottom, `--primary-soft` accent text.

### CTA (Siap Berkolaborasi?) — CONVERSION BREAK
- `--dark` bg with soft radial orange glow center.
- Label in `--primary-soft`, Baloo 2 h2 white. Two buttons: primary orange-clay, secondary `outline-orange` (transparent + orange 2px border + orange text).
- Email form: dark clay pill surface (rgba white .06, clay inner highlight), orange clay submit button. Invalid state: 2px red clay ring. Sent: mint green clay.

### Footer
- `--dark` bg continuing from CTA. Baloo 2 wordmark with orange dot. Muted links, orange on hover.

---

## Component primitives — what changes

**`index.html`**: Swap Poppins → Baloo 2. Keep Inter link alive but add Nunito. Actual switch: drop Poppins, keep Inter, add Baloo 2 + Nunito.

**`Button.tsx`**: Add `outline-orange` variant to the union.

**`Button.module.css`**: All variants get clay treatment.
- `primary`: orange fill, ink-on-orange text, clay shadow stack, springy press.
- `ghost`: transparent with soft border (adapts to light/dark ground via `currentColor`).
- `white`: white surface, ink text, clay shadow, used on dark sections.
- `outline-orange`: transparent + `--primary` 2px border + orange text, clay press.

**`SectionLabel.module.css`**: Nunito 700 (keep tracking and caps), default color `--ink-2`. `color` prop override still works.

**`globals.css`**: Full rewrite of tokens, base, reset, container, reveal classes. Body font Nunito, headings Baloo 2.

**`Reveal.tsx`**: No change.

---

## Files touched

Rewrite (CSS only unless noted):
- `index.html` — font imports
- `src/styles/globals.css` — tokens, base, reset
- `src/components/Button.tsx` — add `outline-orange` variant
- `src/components/Button.module.css` — clay variants
- `src/components/SectionLabel.module.css` — font + color default
- `src/sections/Nav.module.css` — cream palette
- `src/sections/Hero.module.css` — cream bg, clay frame, clay pill stats
- `src/sections/Nalaria.module.css` — clay pillar tiles, blue clay quote
- `src/sections/Experia.module.css` — peach-cream, clay bento
- `src/sections/Problem.module.css` — clay cards, watermark numerals
- `src/sections/Solution.module.css` — dark clay break
- `src/sections/Programs.module.css` — tactile clay cards
- `src/sections/How.module.css` — clay step bubbles
- `src/sections/Benefits.module.css` — blue wash, clay checklist, stat tiles
- `src/sections/Gallery.module.css` — clay frames
- `src/sections/CTA.module.css` — dark clay with orange glow, clay form
- `src/sections/Footer.module.css` — continuing dark

No changes to: content modules, hooks, `Reveal.tsx`, `main.tsx`, `App.tsx` composition order.

---

## Execution order

1. Tokens + fonts (`index.html`, `globals.css`).
2. Primitives (`Button.tsx` + `Button.module.css`, `SectionLabel.module.css`).
3. Nav + Hero — visible immediately on load, highest impact.
4. Mid-page: Nalaria + Experia + Problem.
5. Dark break + structure: Solution + Programs + How.
6. Trust + close: Benefits + Gallery + CTA + Footer.
7. Typecheck + lint + build.
8. Dev server visual check at 1440 / 1024 / 768 / 375.

Each chunk is a separate commit.

---

## Risks / decisions

- **Clay aesthetic can feel "too toy-ish" for parent/school trust signals.** Mitigation: lean on blue-clay for the Benefits trust break and use restrained editorial typography scale for body copy (Nunito, not Comic). Keep numerals and stats large + confident.
- **Baloo 2 + Nunito together load ~140KB.** Acceptable for distinctiveness vs. generic Inter-only.
- **Emoji icons retained.** Skill flagged this but content arrays use emoji throughout — swapping to SVG is a separate follow-up task.
- **Dark Solution + dark CTA + dark Footer** creates a heavy bottom. Benefits (blue) before Solution can't happen without reordering (kept). Mitigated by orange radial glow in CTA giving each dark section a distinct mood.
- **Double inner+outer shadow stacks are expensive** at scale. Budget: ≤12 clay tiles visible at once per viewport. Below-fold tiles fine since they're not composited yet.
- **Existing anchor URLs preserved** (`#hero`, `#nalaria`, `#experia`, `#problem`, `#solution`, `#programs`, `#how`, `#benefits`, `#gallery`, `#cta`).

---

## Design system reference

Source of truth for global rules: `design-system/experia-by-nalaria/MASTER.md` (generated by `ui-ux-pro-max --design-system --persist`). Page-specific deviations can live in `design-system/experia-by-nalaria/pages/`.
