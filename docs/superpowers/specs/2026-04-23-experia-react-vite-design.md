# Experia Landing Page — React + Vite Conversion

**Date:** 2026-04-23
**Scope:** Faithful port of `index.html` (single static bilingual landing page for "Experia by Nalaria") into a React + Vite + TypeScript project. Same look, same behavior, same anchor URLs. No new features.

---

## Goals

- Replace the monolithic `index.html` (inline `<style>`, inline `<script>`, ~744 lines) with a component-based React + Vite + TypeScript project.
- Preserve visual output pixel-for-pixel at all breakpoints (desktop ≥901px, tablet 900px, mobile 600px, small mobile 380px).
- Preserve all existing behavior: nav scroll effect, mobile menu, scroll-reveal animations, smooth-scroll anchor navigation, fake CTA email form.
- Preserve all existing section IDs (`#hero`, `#nalaria`, `#experia`, `#problem`, `#solution`, `#programs`, `#how`, `#benefits`, `#gallery`, `#cta`) so anchor links keep working.
- Establish a structure that is straightforward to extend (routing, real form endpoint, i18n, additional pages) in follow-up work — without building any of it now.

## Non-goals

- React Router / multi-page routing.
- Wiring the CTA form to a real endpoint (it stays client-only, matching current behavior).
- Formal i18n infrastructure (the ID/EN bilingual strings stay inline as plain text).
- Image optimization or local asset pipeline for the Unsplash images (they remain remote `<img>` sources).
- Automated UI/unit tests.
- SEO / OpenGraph additions beyond what `index.html` already contains.

## Toolchain

- **Scaffold:** `npm create vite@latest . -- --template react-ts` inside `/Users/ihsansatriawan/Projects/personal/experia-web`.
- **React:** version shipped by Vite's current `react-ts` template (React 19 at the time of writing).
- **TypeScript:** template defaults.
- **Linting:** ESLint config shipped by the Vite template. No custom rules.
- **Scripts** in `package.json`:
  - `dev` — `vite`
  - `build` — `tsc -b && vite build`
  - `preview` — `vite preview`
  - `typecheck` — `tsc --noEmit`
  - `lint` — `eslint .` (default config from template)
- **Node / package manager:** user's default (assume npm). Project does not depend on a specific package manager.

## Entry HTML

The existing `index.html` is replaced by Vite's entry HTML. Preserved from the original:

- `<!DOCTYPE html>`, `<html lang="id">`
- `<meta charset="UTF-8">`, `<meta name="viewport" …>`
- `<title>Experia by Nalaria — Belajar Adalah Eksplorasi</title>`
- Google Fonts `<link rel="preconnect">` and `<link href="…Poppins…Inter…">`

Removed:
- Inline `<style>` (moves to `src/styles/globals.css` + per-section modules)
- Inline `<script>` (moves to hooks + component state)

Added:
- `<div id="root"></div>` and `<script type="module" src="/src/main.tsx"></script>` (Vite defaults).

No favicon; the Vite template default is removed.

## Folder structure

```
experia-web/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── package.json
├── eslint.config.js
├── public/
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── vite-env.d.ts
    ├── components/
    │   ├── Button.tsx
    │   ├── Button.module.css
    │   ├── SectionLabel.tsx
    │   ├── SectionLabel.module.css
    │   └── Reveal.tsx
    ├── sections/
    │   ├── Nav.tsx              + Nav.module.css
    │   ├── Hero.tsx             + Hero.module.css
    │   ├── Nalaria.tsx          + Nalaria.module.css
    │   ├── Experia.tsx          + Experia.module.css
    │   ├── Problem.tsx          + Problem.module.css
    │   ├── Solution.tsx         + Solution.module.css
    │   ├── Programs.tsx         + Programs.module.css
    │   ├── How.tsx              + How.module.css
    │   ├── Benefits.tsx         + Benefits.module.css
    │   ├── Gallery.tsx          + Gallery.module.css
    │   ├── CTA.tsx              + CTA.module.css
    │   └── Footer.tsx           + Footer.module.css
    ├── content/
    │   ├── navLinks.ts
    │   ├── heroStats.ts
    │   ├── pillars.ts
    │   ├── traits.ts
    │   ├── problems.ts
    │   ├── solutions.ts
    │   ├── programs.ts
    │   ├── steps.ts
    │   ├── benefits.ts
    │   ├── gallery.ts
    │   └── footerLinks.ts
    ├── hooks/
    │   ├── useScrolled.ts
    │   └── useReveal.ts
    └── styles/
        └── globals.css
```

`App.tsx` composes sections in this exact order:

```
<Nav />
<main>
  <Hero />
  <Nalaria />
  <Experia />
  <Problem />
  <Solution />
  <Programs />
  <How />
  <Benefits />
  <Gallery />
  <CTA />
</main>
<Footer />
```

## Shared primitives (`src/components/`)

### `Button`

```ts
type ButtonVariant = 'primary' | 'ghost' | 'white';

interface ButtonProps {
  variant: ButtonVariant;
  href?: string;           // renders <a> when set
  onClick?: () => void;
  className?: string;      // optional extra classes for edge cases (e.g. CTA form submit sizing)
  children: React.ReactNode;
}
```

- Renders `<a href={href}>` when `href` is set, otherwise `<button type="button">`.
- Combines `styles.btn` with `styles[variant]`.
- All button styling (base, variants, hover, transitions) lives in `Button.module.css`. Button is the only consumer, so these classes do not need to be global.

### `SectionLabel`

```ts
interface SectionLabelProps {
  children: React.ReactNode;
  color?: string;          // defaults to var(--orange); CTA passes var(--yellow)
}
```

Renders a `<p>` with the uppercase tracking-wide label style (used 9 times across sections). When `color` is passed, it is applied as an inline `style={{ color }}` — matching the original's `<p class="label" style="color:var(--yellow)">` pattern used by the CTA section.

### `Reveal`

```ts
interface RevealProps {
  children: React.ReactNode;
  delay?: 1 | 2 | 3 | 4;   // maps to .d1/.d2/.d3/.d4
}
```

Wraps children in a `<div>` with `className="reveal"` (+ `d1..d4` when delay is set). Uses `useReveal()` to add the `vis` class once the wrapper enters the viewport (threshold 0.1, one-shot — observer disconnects after first intersection).

Classes `reveal`, `vis`, `d1..d4` are defined in `globals.css` (not a CSS Module) because they are applied as plain string classNames.

## Section components (`src/sections/`)

Each section component:

- Returns a `<section id="<original-id>" className={styles.<name>}>` root.
- Imports a co-located `.module.css` file for scoped layout / styling.
- For list-shaped content, imports a typed array from `src/content/` and renders via `.map()`.
- Wraps reveal-animated pieces (labels, headings, paragraphs, card items) in `<Reveal>` with a `delay` prop mirroring the original `.d1/.d2/.d3/.d4` cadence.
- Uses the global utility class `"container"` as a plain string inside the section body for max-width wrapping.
- Uses `<Button>` for all CTA-style buttons.
- Uses `<SectionLabel>` for all uppercase labels.

### Per-section responsibility

| Section | State | Notable JSX features |
|---|---|---|
| `Nav` | `open: boolean` for mobile menu | Reads `useScrolled()`; renders nav links + hamburger + mobile menu drawer; locks body scroll via `useEffect` when `open` |
| `Hero` | — | Gradient bg, 3 absolute blob divs, two-column grid, floating cards `fc1`/`fc2`, stat row |
| `Nalaria` | — | Two-column: text + pillars 2x2 grid, quote card |
| `Experia` | — | Two-column: image + traits list |
| `Problem` | — | 3-card grid with big numbers |
| `Solution` | — | 4-card grid on dark gradient; one card has `highlight: true` → `.hi` variant class |
| `Programs` | — | 3-card grid; each card has a `variant` (`tk`/`sd1`/`sd4`) that toggles badge colors and head border |
| `How` | — | 4-step row with connecting gradient line (hidden on tablet/mobile) |
| `Benefits` | — | Two-column: 4-item checklist + stat visual grid (one wide card + two narrow cards) |
| `Gallery` | — | Asymmetric 3-col grid; `gallery[0]` and `gallery[4]` have `wide: true` → `grid-column: span 2` |
| `CTA` | `email: string`, `status: 'idle' \| 'sent' \| 'invalid'` | Heading + paragraph + two buttons + fake email form |
| `Footer` | — | 4-column layout (brand/desc + 3 link columns); bottom row with copyright |

### Example — `Programs.tsx`

```tsx
import styles from './Programs.module.css';
import { programs } from '../content/programs';
import SectionLabel from '../components/SectionLabel';
import Reveal from '../components/Reveal';

export default function Programs() {
  return (
    <section id="programs" className={styles.programs}>
      <div className="container">
        <div className={styles.head}>
          <Reveal><SectionLabel>Jenjang Program</SectionLabel></Reveal>
          <Reveal><h2>Dirancang untuk<br />Setiap Tahap Tumbuh</h2></Reveal>
          <Reveal>
            <p>Setiap program disesuaikan dengan tahap perkembangan kognitif dan emosional anak — dari TK hingga SD kelas 6.</p>
          </Reveal>
        </div>
        <div className={styles.grid}>
          {programs.map((p, i) => (
            <Reveal key={p.title} delay={(i + 1) as 1 | 2 | 3}>
              <article className={`${styles.card} ${styles[p.variant]}`}>
                <div className={styles.cardHead}>
                  <span className={styles.badge}>{p.badge}</span>
                  <h3>{p.title}</h3>
                  <p className={styles.age}>{p.age}</p>
                </div>
                <div className={styles.thumb}>
                  <img src={p.image} alt={p.imageAlt} />
                </div>
                <div className={styles.feats}>
                  {p.features.map((f) => (
                    <div key={f} className={styles.feat}>{f}</div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
```

## Content modules (`src/content/`)

Each file exports a typed interface + array of items. One file per dataset.

| File | Item shape | Count |
|---|---|---|
| `navLinks.ts` | `{ label: string; href: string }` | 5 |
| `heroStats.ts` | `{ value: string; suffix: string; label: string }` | 3 |
| `pillars.ts` | `{ icon: string; title: string; desc: string }` | 4 |
| `traits.ts` | `{ icon: string; iconBg: string; title: string; desc: string }` | 4 |
| `problems.ts` | `{ number: string; title: string; desc: string }` | 3 |
| `solutions.ts` | `{ icon: string; title: string; desc: string; highlight?: boolean }` | 4 |
| `programs.ts` | `{ variant: 'tk' \| 'sd1' \| 'sd4'; badge: string; title: string; age: string; image: string; imageAlt: string; features: string[] }` | 3 |
| `steps.ts` | `{ number: string; icon: string; title: string; desc: string }` | 4 |
| `benefits.ts` | `{ title: string; desc: string }` | 4 |
| `gallery.ts` | `{ src: string; alt: string; caption: string; wide?: boolean }` | 5 |
| `footerLinks.ts` | `{ heading: string; links: { label: string; href: string }[] }` | 3 columns |

Hero text (two paragraphs, floating-card labels), the Nalaria intro paragraphs + quote, the Experia intro paragraph, and each section's main heading stay inline in their section components. They are single-use strings, not list-shaped — extracting them would add indirection without payoff.

## Styling strategy

### `src/styles/globals.css` (imported once in `main.tsx`)

- `:root` design tokens — copied verbatim from the original:
  - Colors: `--blue`, `--blue-deep`, `--blue-light`, `--blue-mid`, `--orange`, `--yellow`, `--white`, `--grey-light`, `--grey-text`, `--text-dark`, `--text-mid`
  - Radii: `--r-sm`, `--r-md`, `--r-lg`, `--r-xl`
  - Shadows: `--sh-sm`, `--sh-md`, `--sh-lg`
- Reset: `*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0 }`
- `html { scroll-behavior: smooth }` — anchor links scroll smoothly with no JS.
- `body` base (font family, color, background, `overflow-x: hidden`).
- Base type rules: `h1`/`h2`/`h3`/`h4` Poppins, `p` Inter, `clamp()` sizing for h1/h2/h3.
- `img { max-width: 100%; display: block }`, `a { text-decoration: none; color: inherit }`.
- Shared utility `.container { max-width: 1160px; margin: 0 auto; padding: 0 28px }` — used as a plain string className across sections.
- `.reveal`, `.vis`, `.d1`, `.d2`, `.d3`, `.d4` — global because `<Reveal>` applies them as string classNames.
- Global responsive typography adjustments at `@media(max-width:900px|600px|380px)` (the `h1{font-size:...}` scaling and `section{padding:...}` scaling).

Section-specific responsive rules (grid collapses, padding adjustments, order swaps) live inside the relevant section's `.module.css`.

### Per-section `.module.css` files

- One CSS Module per section.
- Class names are camelCase so TypeScript import completion works cleanly: `styles.heroGrid` over `styles['hero-grid']`.
- Media queries for the section's own layout adjustments live at the bottom of the same module file.
- Section modules reference global CSS variables freely: `background: var(--blue-light)`.

### Class-name mapping

Original CSS classes map to module classes as follows (camelCased):

| Original | Module location | Module class |
|---|---|---|
| `#hero`, `.hero-grid`, `.hero-blob`, `.hb1/2/3`, `.hero-badge`, `.hero-text`, `.hero-btns`, `.hero-divider`, `.hero-stats`, `.stat-n`, `.stat-l`, `.hero-visual`, `.hero-frame`, `.float-card`, `.fc1/2`, `.fc-icon`, `.fc-num`, `.fc-txt` | `Hero.module.css` | `.hero`, `.heroGrid`, `.heroBlob`, `.hb1`, etc. |
| `#nalaria`, `.nalaria-grid`, `.pillars`, `.p-card`, `.p-ico`, `.p-t`, `.p-d`, `.nalaria-quote`, `.q-text`, `.q-sub` | `Nalaria.module.css` | `.nalaria`, `.grid`, `.pillars`, etc. |
| `#experia`, `.experia-grid`, `.exp-img`, `.traits`, `.trait`, `.t-ico`, `.t-h`, `.t-p` | `Experia.module.css` | `.experia`, `.grid`, etc. |
| `#problem`, `.prob-grid`, `.prob-card`, `.prob-n` | `Problem.module.css` | `.problem`, `.grid`, `.card`, `.number` |
| `#solution`, `.sol-grid`, `.sol-card`, `.sol-card.hi`, `.sol-ico` | `Solution.module.css` | `.solution`, `.grid`, `.card`, `.highlight`, `.icon` |
| `#programs`, `.prog-grid`, `.prog-card`, `.prog-head`, `.prog-badge`, `.prog-age`, `.prog-thumb`, `.prog-feats`, `.prog-feat`, `.c-tk/.c-sd1/.c-sd4` | `Programs.module.css` | `.programs`, `.grid`, `.card`, `.cardHead`, `.badge`, `.age`, `.thumb`, `.feats`, `.feat`, `.tk`, `.sd1`, `.sd4` |
| `#how`, `.steps-wrap`, `.steps-line`, `.steps-grid`, `.step`, `.step-bubble`, `.step-n`, `.step-ico` | `How.module.css` | `.how`, `.wrap`, `.line`, `.grid`, `.step`, `.bubble`, `.number`, `.icon` |
| `#benefits`, `.ben-grid`, `.ben-list`, `.ben-item`, `.ben-check`, `.ben-vis`, `.bv`, `.bv.wide`, `.bv-n`, `.bv-l` | `Benefits.module.css` | `.benefits`, `.grid`, `.list`, `.item`, `.check`, `.vis`, `.stat`, `.wide`, `.num`, `.label` |
| `#gallery`, `.gal-grid`, `.gal-item`, `.gal-over` | `Gallery.module.css` | `.gallery`, `.grid`, `.item`, `.over` |
| `#cta`, `.cta-b`, `.cb1/2`, `.cta-in`, `.cta-btns`, `.cta-form`, `.cta-inp` | `CTA.module.css` | `.cta`, `.blob`, `.cb1`, `.cb2`, `.in`, `.btns`, `.form`, `.input` |
| `footer`, `.ft-grid`, `.ft-brand`, `.ft-by`, `.ft-desc`, `.ft-h`, `.ft-links`, `.ft-bot`, `.ft-copy` | `Footer.module.css` | `.footer`, `.grid`, `.brand`, `.by`, `.desc`, `.heading`, `.links`, `.bot`, `.copy` |
| `nav`, `.nav-inner`, `.nav-logo-wrap`, `.nav-experia`, `.nav-by`, `.nav-links`, `.nav-cta`, `.nav-ham`, `.mobile-menu`, `.mob-link`, `.mob-cta`, `.scrolled` | `Nav.module.css` | `.nav`, `.inner`, `.logoWrap`, `.experia`, `.by`, `.links`, `.cta`, `.ham`, `.mobile`, `.mobLink`, `.mobCta`, `.scrolled` |
| `.btn`, `.btn-primary`, `.btn-ghost`, `.btn-white` | `Button.module.css` | `.btn`, `.primary`, `.ghost`, `.white` |
| `.label` (the uppercase caption) | `SectionLabel.module.css` | `.label` |

### Descendant-selector porting

The original CSS has a handful of descendant selectors that rely on untagged children, e.g.:

```css
#solution > .container > div > p { color: rgba(255,255,255,.72) }
#cta > .container > .cta-in > p { color: rgba(255,255,255,.72); ... }
.c-tk .prog-head { border-bottom: 3px solid var(--yellow) }
```

Under CSS Modules, these patterns need explicit class assignment in the JSX (e.g., give the `<p>` its own class, wrap the `.prog-head` in a class that combines `card` + `variant`). The porting work will:

1. Copy the CSS rule into the target module.
2. Replace the selector with a direct class on the relevant JSX element.

### Fonts

`<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">` stays in `index.html`. No change in loading behavior.

### External images

Unsplash URLs are passed directly to `<img src>` in content modules and inline JSX. No local asset pipeline involvement.

## Interactions

### `useScrolled(threshold = 48): boolean`

```
useEffect(() => {
  const onScroll = () => setScrolled(window.scrollY > threshold);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  return () => window.removeEventListener('scroll', onScroll);
}, [threshold]);
```

Returns current scrolled state. `<Nav>` conditionally appends `styles.scrolled` based on the returned value.

### `useReveal(ref: RefObject<Element>): boolean`

```
useEffect(() => {
  if (!ref.current) return;
  const el = ref.current;
  const io = new IntersectionObserver(
    ([entry], observer) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    },
    { threshold: 0.1 }
  );
  io.observe(el);
  return () => io.disconnect();
}, [ref]);
```

Returns `true` once the ref'd element has intersected. `<Reveal>` applies the global `vis` class conditionally on the returned value. One-shot semantics match the original inline script.

### `<Nav>` mobile menu

```
const [open, setOpen] = useState(false);

useEffect(() => {
  const prev = document.body.style.overflow;
  document.body.style.overflow = open ? 'hidden' : '';
  return () => { document.body.style.overflow = prev; };
}, [open]);
```

Hamburger `onClick` toggles `open`. Each mobile link's `onClick` sets `open` to `false`. Hamburger visual state (the 45°/–45° transform) reflects `open` via conditional class.

### `<CTA>` fake form

```
const [email, setEmail] = useState('');
const [status, setStatus] = useState<'idle' | 'sent' | 'invalid'>('idle');

useEffect(() => {
  if (status === 'idle') return;
  const ms = status === 'sent' ? 3000 : 1500;
  const t = setTimeout(() => setStatus('idle'), ms);
  return () => clearTimeout(t);
}, [status]);

const onSubmit = () => {
  if (email.includes('@')) {
    setStatus('sent');
    setEmail('');
  } else {
    setStatus('invalid');
  }
};
```

Button label branches on `status`: `'sent'` shows "✓ Terkirim!" with a green background; `'idle'` shows "Kirim →" with the primary orange. The input's outline turns red when `status === 'invalid'`.

### Smooth scroll

`html { scroll-behavior: smooth }` in `globals.css`. No JavaScript; anchor links (`href="#programs"`, etc.) scroll natively.

## Build & deploy

- `npm run build` → static `dist/` directory. Deployable to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages, S3). No environment variables, no server.
- `npm run preview` → serves the production build locally for verification.

## Testing strategy

Automated gates (must pass before the port is considered done):

1. `npm run typecheck` — `tsc --noEmit` exits 0.
2. `npm run lint` — default Vite ESLint config exits 0.
3. `npm run build` — `vite build` succeeds with no errors.

Manual visual verification (required for acceptance):

- Run `npm run dev` and open the site side by side with the original `index.html` in a second tab.
- Compare each of the twelve sections at **four breakpoints**:
  - Desktop (≥ 901px)
  - Tablet (900px — the first breakpoint)
  - Mobile (600px — the second breakpoint)
  - Small mobile (380px — the third breakpoint)
- Verify interactions:
  - Nav becomes `scrolled` (opaque white) after scrolling past ~48px.
  - Hamburger opens/closes mobile menu; body scroll locks while open; any link click closes.
  - Scroll-reveal animations trigger once per element as they enter the viewport.
  - Smooth scroll works for every anchor link (desktop nav + mobile menu).
  - CTA email form: valid email (contains `@`) → button turns green with "✓ Terkirim!" for 3s then reverts; invalid → input red outline for 1.5s.

No automated UI or unit tests. The app has no business logic that benefits from unit coverage; automated UI tests would be maintenance cost without payoff for a faithful port. If future work wires the CTA to a real endpoint or adds i18n/routing, tests should be added alongside that work.

## Porting approach (execution guidance for the plan)

The implementation plan should execute in this order to keep each step independently verifiable:

1. Scaffold Vite + TypeScript; wire `main.tsx`, empty `App.tsx`, `globals.css` with all tokens; confirm `npm run dev` serves a blank page.
2. Move `index.html` head contents (title, meta, fonts) into Vite's `index.html`.
3. Build `<Button>`, `<SectionLabel>`, `<Reveal>` primitives + `useScrolled`, `useReveal` hooks. No section uses them yet.
4. Port sections one at a time in the visible-on-load / top-down order: `Nav`, `Hero`, `Nalaria`, `Experia`, `Problem`, `Solution`, `Programs`, `How`, `Benefits`, `Gallery`, `CTA`, `Footer`. For each: create the content module (if list-shaped), create `<Section>.module.css` by porting the original CSS, write the section TSX, add it to `App.tsx`, visually compare against the original at all four breakpoints, then move to the next.
5. Final pass: run typecheck, lint, build; full side-by-side visual check; verify all interactions.

## Risks

- **CSS Module descendant selectors:** selectors that target untagged children (`.experia-grid > div`) require adding explicit class names in the JSX. Mechanical but easy to miss — guard against by checking each section's responsive layout at tablet/mobile after porting.
- **Reveal timing differences:** per-instance IntersectionObserver may fire in slightly different order than the original single-observer script. Visually identical; noting for completeness.
- **Emoji-as-icon rendering:** icons are Unicode emoji (`🔬`, `🧪`, etc.) and render per OS/font. No change in behavior from original, but worth a sanity check in the target browser.
