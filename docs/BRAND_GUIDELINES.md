# SUNFLORA GROUP — Brand & Architectural Noir Design Guidelines

**Tagline:** *"Where Life Finds Its Address."*  
**Market:** Ahmedabad, Gujarat, India  
**Positioning:** Architectural Residential & Commercial Builder / Property Developer

---

## 1. Brand Symbol & Logo System

The SUNFLORA GROUP identity centers on the circular black-and-white **SG** monogram seal (`public/branding/logos/sunflora-group-logo.png` and `sunflora-group-icon.png`), paired with the uppercase **SUNFLORA GROUP** wordmark.

### Asset Directory (`public/branding/`)
- `logos/sunflora-group-logo.png` — Primary high-resolution circular emblem used in `BrandLogo`, the preloader, and editorial brand lockups. On dark obsidian surfaces, render within a subtle circular hairline rim (`rounded-full ring-1 ring-white/35`) to keep the black outer band crisp.
- `logos/sunflora-group-icon.png` — Compact circular emblem asset (256x256).
- `favicon/` — `favicon-32x32.png`, `favicon-16x16.png`, `apple-touch-icon.png` (plus `app/icon.png` and `app/favicon.ico`).
- `social/` — `sunflora-group-avatar-1024.png`.

### Clear Space & Minimum Size
- Maintain clean circular framing around the seal (`0.25x` diameter minimum clear space).
- Never redraw, re-skew, or alter the official circular **SUNFLORA GROUP** monogram seal; pair it consistently with the uppercase **SUNFLORA GROUP** display wordmark.

---

## 2. Color System — *Architectural Noir*

Defined in `app/globals.css` (`@theme inline`) and `lib/tokens.ts`. Every foreground/background text pair meets WCAG AA (`>= 4.5:1` normal text, `>= 3:1` large text & UI components).

| Token | Name | Hex / Value | Usage |
| :--- | :--- | :--- | :--- |
| `--color-obsidian` | Deep Obsidian | `#050505` | Hero canvas, headers, footers, dark gallery showcases |
| `--color-brand-black` | Architectural Black | `#0A0A0A` | Primary dark ink on light canvases |
| `--color-surface-charcoal` | Layered Charcoal | `#111113` | Elevated dark cards, advisory panels, search modal |
| `--color-surface-elevated` | Graphite Surface | `#18181C` | Interactive dark hover surfaces |
| `--color-canvas` | Architectural Alabaster | `#F5F5F4` | Primary clean off-white editorial sections |
| `--color-canvas-alt` | Cool Concrete Stone | `#E7E7E5` | Secondary light bands & skeleton/marquee surfaces |
| `--color-surface` | Pure White | `#FFFFFF` | High-clarity dossier cards |
| `--color-brand-orange` | Brushed Platinum | `#D4D4D8` | Dark-surface accents, hairlines, active highlights (`13.86:1` on `#0A0A0A`) |
| `--color-brand-orange-btn` | Carbon Steel | `#27272A` | Dark pill/badge fill with `#FFFFFF` text (`14.89:1` WCAG AAA) |
| `--color-brand-orange-hover` | Graphite Sweep | `#3F3F46` | Hover sweep fill on dark buttons (`10.44:1` with `#FFFFFF`) |
| `--color-brand-orange-ink` | Slate Graphite Ink | `#3F3F46` | Eyebrows, links & numerals on `#F5F5F4` / `#FFFFFF` (`9.57:1`–`10.44:1` WCAG AAA) |
| `--color-ember` | Matte Silver | `#B8B8C2` | Secondary dark-surface numerals & architectural labels (`10.35:1` on `#0A0A0A`) |
| `--color-ember-ink` | Zinc Graphite | `#52525B` | Secondary muted neutral ink on light `#F5F5F4` (`7.09:1` WCAG AAA) |
| `--color-slate` | Cool Slate | `#52525B` | Body/metadata on light surfaces (`7.09:1` on `#F5F5F4`) |
| `--color-slate-light` | Pale Stone | `#B4AFA8` | Body/metadata on dark surfaces (`8.66:1` on `#111113`) |

---

## 3. Typography & Type Scale

- **Editorial Headings:** `Cormorant Garamond` (weights 400, 500, 600, 700, plus italic) via `next/font/google` (`--font-serif`).
  - **Hero Display (`.text-display-hero`):** `clamp(2.65rem, 5.4vw, 5.25rem)`, line-height `1.01`, tracking `-0.03em`. Mixed Roman and italic accent emphasis.
  - **Section Display (`.text-display-section`):** `clamp(2.05rem, 3.6vw, 3.5rem)`, line-height `1.06`, tracking `-0.025em`.
  - **Sub-Section Display (`.text-display-sub`):** `clamp(1.6rem, 2.5vw, 2.5rem)`, line-height `1.1`, tracking `-0.02em`.
  - **Card Display (`.text-display-card`):** `clamp(1.35rem, 1.8vw, 1.75rem)`, line-height `1.15`, tracking `-0.015em`.
- **Interface & Body:** `Inter` (weights 400, 500, 600) via `next/font/google` (`--font-sans`).
  - **Eyebrows:** `10px–11px` uppercase, `tracking-[0.22em]–[0.26em]`, paired with `1px` architectural rule and tabular index numerals (`01`, `02`, `03`).
  - **Tabular Numerals:** Enforce `.tabular-nums` on prices, areas (`sq.ft.`), phone numbers, coordinates, and index counters.

---

## 4. Shape, Surface & Motion Rules

- **Architectural Corners:** `rounded-[2px]` for buttons, inputs, image frames, and icon boxes; `rounded-[4px]` for cards, modals, and panels; `rounded-full` reserved strictly for small status chips/tags.
- **Depth & Texture:** `1px` hairlines (`border-black/12`, `border-white/12`), subtle SVG film-grain (`.bg-noir-grain`), crisp 80px architectural grids (`.bg-arch-grid`, `.bg-arch-grid-dark`), soft orange radial ambient glows, and directional obsidian vignettes.
- **Motion System:** `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease-premium`), calm and restrained (no bounce). Animate compositor-only properties (`transform`, `opacity`, `clip-path`). Gate all pointer hover animations inside `@media (hover: hover) and (pointer: fine)`. Support `prefers-reduced-motion: reduce` and `forced-colors: active` on every component.

---

## 5. Tone of Voice & Content Integrity

- Measured, architectural, engineering-led, and rooted in Ahmedabad's micro-markets (Sindhu Bhavan Road, Ambli–Bopal, Prahlad Nagar, Science City, Thaltej & Shilaj, SG Highway & GIFT corridor).
- Never fabricate inventory, pricing, builder alliances, awards, years in business, or client testimonials; preserve explicit Phase 1 development placeholders wherever live CMS/backend data is pending.
