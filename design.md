---
version: alpha
name: lalitkakkar.vercel.app
description: |
  A design-engineer portfolio that reads like a tidy engineering notebook. The canvas is flat and quiet, content sits in a narrow reading column, and personality comes from small hand-drawn marginalia (Caveat annotations, a Figma-style selection frame around the name, a sticky-note status label) instead of mascots or gradients. One saturated color per theme (orange in Midnight, the default) carries primary actions; everything else is neutral ink, hairline borders and flat cards. Hierarchy is built from weight and size, not color or shadow. Front-matter tokens are the shipped Midnight light values converted to sRGB hex so tooling can check contrast; the OKLCH values in app/globals.css are the source of truth. Callout tokens are planned and not yet in code.

colors:
  background: '#ffffff'
  foreground: '#111827'
  card: '#ffffff'
  muted: '#f3f4f6'
  muted-foreground: '#6b7280'
  accent: '#eeeeee'
  border: '#e5e7eb'
  primary: '#d87943'
  primary-soft: '#f9ebe3'
  on-primary: '#ffffff'
  secondary: '#527575'
  on-secondary: '#ffffff'
  destructive: '#ef4444'
  destructive-soft: '#fdecec'
  callout-tip: '#007d50'
  callout-tip-soft: '#e6f2ee'
  callout-warning: '#9d6400'
  callout-warning-soft: '#f5f0e6'
  ring: '#d87943'

typography:
  display:
    fontFamily: Space Grotesk
    fontSize: 60px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.025em
  heading-xl:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.025em
  heading-lg:
    fontFamily: Space Grotesk
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.11
    letterSpacing: -0.025em
  heading-md:
    fontFamily: Space Grotesk
    fontSize: 30px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.025em
  heading-sm:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: -0.025em
  body-md:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: 0
  body-sm:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
    letterSpacing: 0
  label:
    fontFamily: Space Grotesk
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
    letterSpacing: 0
  caption:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: 0
  code:
    fontFamily: Geist Mono
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
    letterSpacing: 0
  annotation:
    fontFamily: Caveat
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: 0

rounded:
  none: 0px
  sm: 7px
  md: 10px
  lg: 12px
  xl: 17px
  full: 9999px

spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  xxl: 32px
  gutter-mobile: 20px
  gutter-tablet: 24px
  gutter-desktop: 32px

components:
  button-primary:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.on-primary}'
    typography: '{typography.label}'
    rounded: '{rounded.lg}'
    padding: 0 10px
    height: 32px
  button-secondary:
    backgroundColor: '{colors.secondary}'
    textColor: '{colors.on-secondary}'
    typography: '{typography.label}'
    rounded: '{rounded.lg}'
    padding: 0 10px
    height: 32px
  button-outline:
    backgroundColor: '{colors.background}'
    textColor: '{colors.foreground}'
    typography: '{typography.label}'
    rounded: '{rounded.lg}'
    padding: 0 10px
    height: 32px
  button-ghost:
    backgroundColor: '{colors.background}'
    textColor: '{colors.foreground}'
    typography: '{typography.label}'
    rounded: '{rounded.lg}'
    padding: 0 10px
    height: 32px
  button-destructive:
    backgroundColor: '{colors.destructive-soft}'
    textColor: '{colors.destructive}'
    typography: '{typography.label}'
    rounded: '{rounded.lg}'
    padding: 0 10px
    height: 32px
  text-input:
    backgroundColor: '{colors.background}'
    textColor: '{colors.foreground}'
    typography: '{typography.body-sm}'
    rounded: '{rounded.lg}'
    padding: 4px 10px
    height: 32px
  card:
    backgroundColor: '{colors.card}'
    textColor: '{colors.foreground}'
    typography: '{typography.body-md}'
    rounded: '{rounded.xl}'
    padding: 24px
  badge:
    backgroundColor: '{colors.muted}'
    textColor: '{colors.foreground}'
    typography: '{typography.caption}'
    rounded: '{rounded.full}'
    padding: 2px 8px
    height: 20px
  muted-text:
    backgroundColor: '{colors.background}'
    textColor: '{colors.muted-foreground}'
    typography: '{typography.body-md}'
  sticky-note:
    backgroundColor: '{colors.primary-soft}'
    textColor: '{colors.foreground}'
    typography: '{typography.label}'
    rounded: '{rounded.sm}'
    padding: 6px 12px
  selection-frame-tag:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.on-primary}'
    typography: '{typography.caption}'
    rounded: '{rounded.sm}'
    padding: 2px 6px
  inline-code:
    backgroundColor: '{colors.muted}'
    textColor: '{colors.foreground}'
    typography: '{typography.code}'
    rounded: '{rounded.md}'
    padding: 3px 5px
  callout-note:
    backgroundColor: '{colors.muted}'
    textColor: '{colors.foreground}'
    typography: '{typography.body-md}'
    rounded: '{rounded.lg}'
    padding: 16px 20px
  callout-tip:
    backgroundColor: '{colors.callout-tip-soft}'
    textColor: '{colors.foreground}'
    typography: '{typography.body-md}'
    rounded: '{rounded.lg}'
    padding: 16px 20px
  callout-warning:
    backgroundColor: '{colors.callout-warning-soft}'
    textColor: '{colors.foreground}'
    typography: '{typography.body-md}'
    rounded: '{rounded.lg}'
    padding: 16px 20px
  callout-danger:
    backgroundColor: '{colors.destructive-soft}'
    textColor: '{colors.foreground}'
    typography: '{typography.body-md}'
    rounded: '{rounded.lg}'
    padding: 16px 20px
---

<!--
The document structure and several principles (single loud primary, flat hairline cards,
callout panels, Do's and Don'ts, Known Gaps) are adapted from the posthog.com DESIGN.md on
opendesignmd.com (MIT-licensed; see https://opendesignmd.com/licenses/). PostHog's palette,
fonts, mascots and wordmark are not used.
-->

# Design System and UI Architecture

## Overview

The site is a design-engineer portfolio: narrow, readable, accessible and lightly playful. It is monochrome-first with one saturated accent per theme preset. Personality comes from hand-drawn marginalia and developer-tool motifs, not from decoration.

**Key characteristics**

- One continuous flat canvas. No gradients, no drop shadows on cards, no full-bleed color bands.
- One loud color per theme (`--primary`, orange in Midnight), used for the primary action and small signature marks. At most one primary-filled button per viewport fold.
- Hierarchy from weight and size. Space Grotesk at 400 / 500 / 600 / 700. Display and headings use 600 with tight tracking. 700 is the ceiling because Space Grotesk has no heavier weight.
- Developer-tool motifs as the signature: a Figma-style selection frame with corner handles and an `h1` tag chip around the name, Caveat handwritten annotations with a hand-drawn arrow, and a rotated sticky-note status label.
- Flat cards: `bg-card`, 1px `border-border`, `rounded-xl`, 24px padding.
- Motion is an enhancement. Everything is visible without it.

**Voice and tone.** Plain, specific and first-person. Say what was built and what changed, with numbers when the numbers are honest. Avoid hype words ("passionate", "world-class", "cutting-edge"). Handwritten annotations are short (two or three words) and always decorative.

## Theme Architecture

Two layers: `next-themes` for `light` / `dark`, and custom presets applied through the `data-theme` attribute and stored in `localStorage`.

| Preset   | id          | Status                   | Light surface               | Primary                                |
| -------- | ----------- | ------------------------ | --------------------------- | -------------------------------------- |
| Zinc     | `default`   | Shipped                  | White, pure-gray neutrals   | Near-black                             |
| Midnight | `darkmater` | Shipped, `DEFAULT_THEME` | White, cool-tinted neutrals | Orange (`oklch(0.6716 0.1368 48.513)`) |

There is no third preset. Midnight is the identity of the site; new work is designed against it.

Key files: `components/providers/theme-provider.tsx`, `components/providers/theme-preset-provider.tsx`, `components/layout/theme-toggle.tsx`, `components/layout/theme-preset-switcher.tsx`, `data/theme-presets.ts`, `app/globals.css`.

Rules:

- Never hardcode a hex color in a component. Use semantic tokens (`bg-background`, `text-foreground`, `border-border`, `bg-primary`, ...) so every preset works.
- The root layout keeps the provider order `ThemeProvider`, `ThemePresetProvider`, `TooltipProvider` and uses `suppressHydrationWarning` with `defaultTheme="system"`.
- A new preset needs four things: a `[data-theme='id']` block, a `[data-theme='id'].dark` block, an entry in `THEME_PRESETS` (including the five-step `calendar` ramps), and an entry in this document.

## Colors

Color is driven by CSS custom properties in `app/globals.css`, written in OKLCH. The front-matter hex values are sRGB equivalents of Midnight light so tooling can check contrast.

### Midnight (default): shipped values

| CSS variable             | Light                           | Dark                                                  |
| ------------------------ | ------------------------------- | ----------------------------------------------------- |
| `--background`           | `oklch(1 0 0)`                  | `oklch(0.1797 0.0043 308.1928)`                       |
| `--foreground`           | `oklch(0.2101 0.0318 264.6645)` | `oklch(0.8109 0 0)`                                   |
| `--card`                 | `oklch(1 0 0)`                  | `oklch(0.1822 0 0)`                                   |
| `--popover`              | `oklch(1 0 0)`                  | `oklch(0.1797 0.0043 308.1928)`                       |
| `--primary`              | `oklch(0.6716 0.1368 48.513)`   | `oklch(0.7214 0.1337 49.9802)`                        |
| `--primary-foreground`   | `oklch(1 0 0)`                  | `oklch(0.1797 0.0043 308.1928)`                       |
| `--secondary`            | `oklch(0.536 0.0398 196.028)`   | `oklch(0.594 0.0443 196.0233)`                        |
| `--secondary-foreground` | `oklch(1 0 0)`                  | `oklch(0.1797 0.0043 308.1928)`                       |
| `--muted`                | `oklch(0.967 0.0029 264.5419)`  | `oklch(0.252 0 0)`                                    |
| `--muted-foreground`     | `oklch(0.551 0.0234 264.3637)`  | `oklch(0.6268 0 0)`                                   |
| `--accent`               | `oklch(0.9491 0 0)`             | `oklch(0.3211 0 0)`                                   |
| `--destructive`          | `oklch(0.6368 0.2078 25.3313)`  | `oklch(0.594 0.0443 196.0233)` (teal, see Known Gaps) |
| `--border`               | `oklch(0.9276 0.0058 264.5313)` | `oklch(0.252 0 0)`                                    |
| `--input`                | `oklch(0.9276 0.0058 264.5313)` | `oklch(0.252 0 0)`                                    |
| `--ring`                 | `oklch(0.6716 0.1368 48.513)`   | `oklch(0.7214 0.1337 49.9802)`                        |
| `--radius`               | `0.75rem`                       | `0.75rem`                                             |

### Planned callout tokens (not in code yet)

Defined once in `:root` / `.dark` so every preset inherits them. Callout panels are a soft tint (`/10`) of the accent over the page background, with `text-foreground` for the copy and the accent for the icon and border only.

| Token               | Light                  | Dark                   |
| ------------------- | ---------------------- | ---------------------- |
| `--callout-tip`     | `oklch(0.52 0.12 160)` | `oklch(0.75 0.14 160)` |
| `--callout-warning` | `oklch(0.55 0.13 75)`  | `oklch(0.8 0.14 85)`   |

The note variant uses `--muted`. The danger variant uses `--destructive`.

### Rules

- Primary is the only saturated color in chrome. Callout accents belong to MDX articles only, never to marketing cards or sections.
- Semantic text roles: `text-foreground` for headings and primary text, `text-muted-foreground` for secondary text. Do not use a lower-contrast gray for readable text.
- The sticky-note status label uses a tint of the primary (`bg-primary/15`) with `text-foreground`, so it follows the active preset and never adds its own accent.
- The success pulse dot in the status label is the one permitted fixed color (emerald), because it communicates "available". It must keep an accessible text label beside it.

## Typography

Space Grotesk is loaded through `next/font/google` in `app/layout.tsx` as `--font-sans`. Geist Mono is `--font-mono`. Caveat is `--font-caveat`, exposed as the `font-hand` utility and used only for decorative annotations (always `aria-hidden`, never for real content).

| Token        | Size           | Weight | Tailwind                           | Use                        |
| ------------ | -------------- | ------ | ---------------------------------- | -------------------------- |
| `display`    | 36 / 48 / 60px | 600    | `text-4xl sm:text-5xl lg:text-6xl` | Hero name (`h1`)           |
| `heading-xl` | 48px           | 600    | `text-5xl`                         | Page titles                |
| `heading-lg` | 36px           | 600    | `text-4xl`                         | Section titles             |
| `heading-md` | 30px           | 600    | `text-3xl`                         | Sub-sections               |
| `heading-sm` | 24px           | 600    | `text-2xl`                         | Card titles                |
| `body-md`    | 16px           | 400    | `text-base leading-relaxed`        | Paragraphs                 |
| `body-sm`    | 14px           | 400    | `text-sm`                          | Metadata, compact text     |
| `label`      | 14px           | 500    | `text-sm font-medium`              | Buttons, form labels       |
| `caption`    | 12px           | 500    | `text-xs font-medium`              | Badges, chips              |
| `code`       | 14px           | 400    | `font-mono text-sm`                | Code and inline code       |
| `annotation` | 24px           | 400    | `font-hand text-2xl`               | Decorative marginalia only |

Principles:

- Headings use `tracking-tight` and `text-balance`.
- Hierarchy comes from weight and size. No italics for emphasis, no decorative display face.
- Uppercase is reserved for small eyebrow labels, if any are added. Body copy and headings are never uppercase.
- `prose` / `prose-ncdai` styles blog and long-form content. `prose-strong` is `font-medium`.

## Layout

- Container: `container mx-auto max-w-3xl px-5 sm:px-6 lg:px-8`. The narrow width is intentional, for readability and a content-first feel.
- Fixed top navigation (`components/layout/navbar.tsx`). Page `main` uses `pt-24` to clear it.
- Decorative `ContentRails` on extra-large screens only.
- Vertical rhythm: `py-6` between content blocks and `mb-10` between sections. Keep the same cadence when adding sections.
- Card grids: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`, 16px gutters, 24px card padding.
- Hero is centered inside the container, with the dashed grid behind it (`.hero-grid`) fading from the top center.

## Elevation and Depth

| Level       | Treatment            | Use                             |
| ----------- | -------------------- | ------------------------------- |
| 0, flat     | No border, no shadow | Text on the page, hero copy     |
| 1, hairline | 1px `border-border`  | Cards, panels, tabs, separators |
| 2, input    | 1px `border-input`   | Form controls                   |

No drop-shadow elevation. The one exception is the sticky-note status label, which uses a hard offset shadow (`shadow-[2px_3px_0_0_rgb(0_0_0/0.15)]`) so it reads as paper. Do not reuse that shadow on other elements.

Decorative depth comes from marginalia, not CSS effects: the selection frame with 8px square handles, the Caveat annotation and arrow, and the dashed grid.

## Shapes

`--radius` is `0.625rem` in Zinc and `0.75rem` in Midnight. Tailwind radius tokens derive from it: `sm` = 0.6x, `md` = 0.8x, `lg` = 1x, `xl` = 1.4x. Front-matter values are the Midnight (0.75rem) results, rounded to whole pixels.

| Token          | Value in Midnight | Use                                             |
| -------------- | ----------------- | ----------------------------------------------- |
| `rounded.sm`   | 7px               | Small chips, the sticky note, the `h1` tag chip |
| `rounded.md`   | 10px              | Inline code                                     |
| `rounded.lg`   | 12px              | Buttons, inputs, callouts                       |
| `rounded.xl`   | 17px              | Cards                                           |
| `rounded.full` | 9999px            | Badges, pill chips, avatars                     |

The selection frame around the hero name is intentionally square-cornered (it imitates a design-tool selection box).

## Components

All primitives are shadcn-style wrappers in `components/ui/` using `cva` and `cn()`. Reuse them before creating new ones.

### Buttons (`components/ui/button.tsx`)

- Variants: `default` (primary fill, `hover:bg-primary/80`), `outline`, `secondary`, `ghost`, `destructive`, `link`.
- Sizes: `default` is `h-8` (32px), `lg` is `h-9`, `sm` is `h-7`, `xs` is `h-6`, plus `icon` sizes. Radius is `rounded-lg`.
- States: `focus-visible:ring-3 ring-ring/50`, `active:translate-y-px`, `disabled:opacity-50`, `aria-invalid` styling.
- Use `asChild` with `next/link` for navigation. At most one `default` button per viewport fold.
- Icon-only buttons need an `aria-label` and (for the social links) a tooltip.

### Inputs and badges

- Input: `h-8`, `rounded-lg`, `border-input`, 3px focus ring.
- Badge: `h-5`, `rounded-4xl`, `text-xs font-medium`.

### Cards

`rounded-xl border border-border bg-card`, 24px padding, no shadow. Secondary text is `text-muted-foreground`. Subtle shading is `bg-muted/20`.

### Hero marginalia

- Selection frame: a 1px `border-primary` box with four 8px square handles (`border-primary bg-background`) and an `h1` tag chip. All of it is `aria-hidden`; the real `h1` inside is the only accessible content.
- Annotation: `font-hand` text plus an inline SVG arrow in `text-muted-foreground`, `aria-hidden`.
- Status sticky note: rotated -2deg, `bg-primary/15 text-foreground`, with a pulse dot and the label "Open to opportunities".

### Code

- Blocks render through `MdxPre` / `HighlightedCode` (Shiki, `one-light` in light mode and `one-dark-pro` in dark mode) with a `CopyButton`. Code blocks follow the theme; they are not inverted.
- Inline code (inside `.prose-ncdai`): `bg-muted/50`, 1px border, `rounded-md`, `text-sm`, `font-normal`.

### Social links (`components/home/hero-socials.tsx`)

The only client island in the hero. Ghost icon buttons with Radix tooltips, `aria-label` on every link, and `rel="noopener noreferrer"` on external links.

### Callouts (planned, MDX only)

Four variants (note, tip, warning, danger), each a soft tinted panel with an icon, a bold label and body copy. Registered in `components/mdx/mdx-components.tsx` as `Callout`. Not in code until the planned change below lands.

## Motion and Animation

- Default to CSS: `motion-safe:animate-hero-in`, staggered with inline `animationDelay`. Content is visible by default, so animation never blocks LCP.
- `framer-motion` is used only where CSS is not enough: `AnimatePresence` for rotating text and the mobile menu, and scroll-driven reveals. Every framer component must call `useReducedMotion()` and provide a reduced fallback.
- Never gate the first paint of an `h1` or hero copy behind JavaScript animation.
- Allowed: fade-in on scroll, hover color transitions at 200ms, the icon rotate on the primary CTA. Not allowed: auto-playing carousels, parallax, looping decorative animation that cannot be paused. The status pulse dot uses `motion-safe:` and is the only looping animation.

## Accessibility

- Semantic landmarks and one `h1` per route. Every section has an `aria-label` or heading.
- Decorative elements (annotations, arrows, handles, tag chips, the dashed grid) are `aria-hidden="true"`.
- Interactive elements use the shared focus ring. Never remove outlines without replacement.
- Keyboard: `ThemeToggle` listens for the `D` hotkey, the command palette opens with `Ctrl/Cmd + K`.
- Contrast goals: 4.5:1 for normal text and 3:1 for control boundaries and icons. Check any new color pair before adding it. Known misses in the shipped Midnight tokens are listed under Known Gaps.
- Honor `prefers-reduced-motion` in every animation. CSS animations use `motion-safe:`.
- Images need `alt` text. Links that open a new tab need `rel="noopener noreferrer"`.

## Responsive Behavior

| Breakpoint  | Key changes                                                           |
| ----------- | --------------------------------------------------------------------- |
| `< 640px`   | Single column, 20px gutters, mobile nav menu, hero name at `text-4xl` |
| `sm` 640px  | 24px gutters, 2-column card grids, hero name at `text-5xl`            |
| `lg` 1024px | 32px gutters, 3-column grids, hero name at `text-6xl`                 |
| `xl` 1280px | `ContentRails` appear                                                 |

The container never exceeds `max-w-3xl`. Wide content (tables, code) scrolls inside its own container instead of the page.

## Do's and Don'ts

### Do

- Use semantic tokens and the shared `cn()` helper. Keep long class strings split across lines.
- Keep primary scarce: one primary-filled action per fold.
- Keep annotations short and decorative, and mark them `aria-hidden`.
- Reuse `Button`, `Badge`, `Tooltip` and the card pattern before building anything new.
- Add a preset only with both light and dark blocks.
- Write a reduced-motion fallback for every animation.

### Don't

- Don't hardcode hex colors, except the documented emerald pulse dot.
- Don't add drop shadows to cards or panels.
- Don't add a second saturated accent color.
- Don't use callout accents as marketing-card backgrounds.
- Don't use Caveat for real content or headings.
- Don't hide first-paint content behind a JS animation.
- Don't reintroduce a component registry or showcase (`app/components/`, `registry/`). This site does not publish one.
- Don't use proprietary mascots or brand illustrations from other sites.

## Iteration Guide

1. Change one component at a time and verify every token it references exists.
2. Reference tokens by name (`bg-primary`, `{colors.primary}`), not by raw value.
3. After editing this file, run `npx @google/design.md lint design.md` and review `broken-ref` and `contrast-ratio` findings. The ones that remain are the known gaps below.
4. Add variants as separate component entries (`-pressed`, `-disabled`, `-focused`) instead of burying them in prose.
5. Before adding a new token, check whether the card + hairline + semantic-color vocabulary already covers the need.

## Planned Changes

These are not in the code yet. Do not document them as shipped behavior elsewhere.

1. **MDX callouts.** Add `Callout` (note, tip, warning, danger) to `components/mdx/mdx-components.tsx`, plus the `--callout-tip` and `--callout-warning` tokens from the Colors section.
2. **Update `claude.md`.** Rule 20 requires UI work to follow this file, and rule 13 is CSS-first for motion.

## Known Gaps

Each item below is a measured miss in the shipped Midnight tokens. Suggested values are proposals; none have been applied.

- **White text on the light primary is 3.12:1** (default Button label, `h1` tag chip). Dark mode is fine at 7.31:1. Suggested fix: set the light `--primary-foreground` to the foreground ink (`oklch(0.2101 0.0318 264.6645)`), about 5.7:1. The orange stays as it is.
- **Light destructive text on its own tint is 3.29:1.** Suggested light `--destructive`: `oklch(0.53 0.2 25.3313)`, about 5.0:1.
- **Dark `--destructive` is a teal** (`oklch(0.594 0.0443 196.0233)`), identical to the dark secondary, so destructive actions do not read as destructive in dark mode. Suggested: `oklch(0.704 0.191 22.216)`, about 5.6:1 on its tint.
- **`--input` equals `--border` in both modes.** Control boundaries measure about 1.24:1 (light) and 1.18:1 (dark) against the page, below the 3:1 goal. Suggested: light `oklch(0.62 0.01 264.5)` (about 3.65:1), dark `oklch(0.52 0 0)` (about 3.4:1). Card borders can stay as they are.
- **`--muted-foreground` on `--muted` surfaces** is 4.39:1 (light) and 4.49:1 (dark), just under AA for small text on hover and chip backgrounds.
- **Callout tokens** are not in code, and there are no hover or disabled tokens in the front matter.
- **Hero on mobile** has not been checked against this document.
- **Expected linter output.** `npx @google/design.md lint design.md` reports 0 errors. Three `contrast-ratio` warnings (`button-primary`, `button-destructive`, `selection-frame-tag`) are the first two gaps above. Five `orphaned-tokens` warnings (`accent`, `border`, `ring`, `callout-tip`, `callout-warning`) are accepted: the component schema cannot express border, ring or icon colors.
