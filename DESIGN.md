---
name: Anjali's Core
description: Warm taupe, champagne, and oxblood-burgundy editorial bento portfolio for @anjalis_core.
colors:
  oxblood-burgundy: "#561918"
  oxblood-deep: "#3f1010"
  taupe-canvas: "#a89879"
  taupe-card: "#88755c"
  champagne-surface: "#e8d8c6"
  ivory-surface: "#f3eadc"
  cream-border: "#d5c4ae"
  espresso-ink: "#2d1810"
  walnut-ink: "#392816"
  muted-umber: "#5a463a"
  roast-stroke: "#6e453b"
  taupe-bar: "#8d7b63"
  stone-track: "#dfd0be"
  input-cream: "#fffaf2"
typography:
  display:
    fontFamily: "'Philosopher', Georgia, serif"
    fontSize: "2.902cqw"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Philosopher', Georgia, serif"
    fontSize: "clamp(26px, 3vw, 33px)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Philosopher', Georgia, serif"
    fontSize: "21px"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "'Imprima', 'DM Sans', sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "'DM Sans', 'Imprima', sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.01em"
rounded:
  xs: "10px"
  sm: "12px"
  md: "14px"
  lg: "18px"
  xl: "22px"
  2xl: "24px"
  3xl: "26px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "24px"
  section: "52px"
components:
  button-primary:
    backgroundColor: "{colors.oxblood-burgundy}"
    textColor: "{colors.ivory-surface}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.oxblood-deep}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.espresso-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "10px 16px"
    height: "44px"
  button-outline-hover:
    backgroundColor: "{colors.oxblood-burgundy}"
    textColor: "{colors.ivory-surface}"
  chip-filter:
    backgroundColor: "{colors.champagne-surface}"
    textColor: "{colors.espresso-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "7px 14px"
    height: "38px"
  chip-filter-active:
    backgroundColor: "{colors.oxblood-burgundy}"
    textColor: "{colors.ivory-surface}"
  card-champagne:
    backgroundColor: "{colors.champagne-surface}"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.xl}"
    padding: "20px"
  card-burgundy-frame:
    backgroundColor: "{colors.oxblood-burgundy}"
    textColor: "{colors.ivory-surface}"
    rounded: "{rounded.2xl}"
    padding: "16px"
  input-field:
    backgroundColor: "{colors.input-cream}"
    textColor: "{colors.espresso-ink}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
    height: "42px"
  nav-pill:
    backgroundColor: "{colors.oxblood-burgundy}"
    textColor: "{colors.champagne-surface}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
---

# Design System: Anjali's Core

## Overview

**Creative North Star: "The Champagne & Oxblood Bento Salon"**

The shipped system presents a warm editorial bento scrapbook built on a sunlit taupe canvas. Generous champagne and ivory cards sit cleanly inside a single `67%` desktop editorial column (`max-width: 1440px`), anchored by deep oxblood-burgundy structural shells, pill navigation, and circular format highlight bubbles.

Rather than relying on bright SaaS gradients, glassmorphism, or heavy drop shadows, hierarchy comes from tonal contrast between warm parchment surfaces (champagne and ivory) and deep burgundy framing. Paired display serifs and crisp tabular sans-serif metrics let brand marketers scan reach proof and creative samples without visual noise.

**Key Characteristics:**
- Warm taupe outer canvas holding nested champagne and ivory bento containers
- Single oxblood-burgundy accent reserved for primary CTAs, active tabs, chart highlights, and structural card frames
- Editorial `Philosopher` headings paired with `Imprima` body prose and `DM Sans` tabular UI controls
- Generous pill (`999px`) interactive controls contrasted against nested `12px–26px` rounded containers
- Calm, flat-first elevation using crisp `1px–1.5px` cream hairlines and subtle espresso-tinted ambient shadows

## Colors

The palette pairs one deep oxblood-burgundy accent with warm parchment, taupe, and roasted espresso neutrals; there are no secondary or tertiary brand hues.

### Primary
- **Oxblood Burgundy** (`#561918`): Primary structural accent for the top navigation pill, footer bar, active filter/period pills, primary action buttons, SVG chart highlights, and outer frames of featured bento modules.
- **Oxblood Deep** (`#3f1010`): Hover state fill for primary burgundy buttons and the fixed toast notification pill.

### Neutral
- **Taupe Canvas** (`#a89879`): Page-level canvas background and hero viewport backdrop separating bento sections.
- **Taupe Card** (`#88755c`): Dedicated muted neutral container for the 30s Creator Pitch Video module, bordered in cream.
- **Champagne Surface** (`#e8d8c6`): Primary resting surface for the hero bento card, format showcase cards, insights cards, collaboration cards, and nested cream interiors inside burgundy frames.
- **Ivory Surface** (`#f3eadc`): Elevated inner-inset surface for stat callouts, KPI tiles, hook boxes, live brief preview panes, status pills, and reversed text on burgundy surfaces.
- **Cream Border** (`#d5c4ae`): Structural hairline (`1px` or `1.5px`) defining nested ivory tiles, champagne cards, and SVG donut tracks.
- **Espresso Ink** (`#2d1810`): Primary high-contrast body and heading ink across champagne and ivory surfaces.
- **Walnut Ink** (`#392816`): Secondary prose ink used in hero bio copy, hook descriptions, and live email preview bodies.
- **Muted Umber** (`#5a463a`): Tertiary label ink for KPI captions, chart metadata, and form field labels.
- **Roast Stroke** (`#6e453b`): Default border and text stroke for outline pill buttons and drawer close controls.
- **Taupe Bar** (`#8d7b63`): Non-highlighted demographic bar fill in SVG charts.
- **Stone Track** (`#dfd0be`): Background track fill for horizontal SVG demographic and velocity bars.
- **Input Cream** (`#fffaf2`): Form input background inside the brief builder.

### Named Rules
**The One Accent Family Rule.** Oxblood burgundy (`#561918`) and its hover shade (`#3f1010`) carry every interactive emphasis, active state, and featured frame; never introduce secondary neon, pastel, or cool-slate accents.
**The Cream-on-Burgundy Inversion Rule.** Whenever an interactive or high-density card uses an oxblood-burgundy outer shell (the Instagram reach card, demographics card, and brief builder frame), it nests a champagne or ivory inner panel (`18px–20px` radius) to hold charts, forms, and dark espresso typography.

## Typography

**Display Font:** `'Philosopher'` (with `Georgia, serif` fallback)
**Body Font:** `'Imprima'` (with `'DM Sans', sans-serif` fallback)
**Label/UI Font:** `'DM Sans'` (with `'Imprima', sans-serif` fallback)

**Character:** Expressive, softly flared `Philosopher` headings lend magazine poise to titles and hero KPI callouts, while `Imprima` keeps paragraph copy relaxed and `DM Sans` locks pills, tabs, and tabular numbers (`tabular-nums`) into sharp alignment.

### Hierarchy
- **Display** (`700`, `2.902cqw` on desktop / `32px` below `1080px`, `1.05` line-height, `-0.025em` letter-spacing): Hero title (`Anjali’s Core`) and primary reach metric highlights (`32px`).
- **Headline** (`700`, `clamp(26px, 3vw, 33px)`, `1.12` line-height, `-0.02em` letter-spacing): Major section headings (`What I Film & How Brands Fit`, `Verified Audience & Velocity Insights`, `Ways We Can Work Together`, `Send a 20-Second Collab Brief`), plus `400`-weight `1.972cqw` / `26px` on the pitch card title.
- **Title** (`700`, `21px` on insight/collab cards and `19px` on format cards, `1.2` line-height): Card headings, KPI tile values (`19px`), and reach leverage headlines (`18px`).
- **Body** (`400`, `15px` section lead and mobile hero bio / `13.5px` card prose, `1.45` line-height, max `58ch` measure on section subtitles): Supporting descriptions, collaboration summaries, hook quotes, and pitch beats.
- **Label** (`500–700`, `12px–13px`, `0.01em` letter-spacing on nav links): Pill navigation links, buttons (`12.5px`), filter tabs, form legends, KPI captions, and chart axis labels (`tabular-nums`).

### Named Rules
**The Tabular Proof Rule.** Every reach figure, percentage, and view count enables tabular numerals (`tabular-nums`) so switching between 30-day and 90-day windows or scanning bar rows never causes horizontal jitter.
**The Title-Case Display Rule.** Headings stay in natural title or sentence case without forced uppercase transforms or wide-tracked eyebrow kickers.

## Layout

Desktop (`>=1080px`) opens with a `1344 / 756` aspect-ratio container (`max-width: 1440px`) using inline-size container scaling centered on the `#a89879` taupe canvas. Both the hero viewport and all below-the-fold sections lock to an identical `67%` horizontal editorial band (`width: min(67%, calc(1440px * 0.67), calc(100% - 32px))`), creating clean left/right vertical rails down the entire page.

Row 2 (Pitch Video and Creator Profile) uses a two-column split (`48.66%` / `48.8%` with space-between alignment), while lower bands alternate a 3-column showcase and collaboration grid (`16px` gap), an asymmetric `1.15fr 0.85fr` insights grid, a full-width velocity benchmark card, and a `1.05fr 0.95fr` brief builder grid. Section cadence stays consistent at `52px` vertical spacing between bands.

Below `1079px`, the proportional desktop hero collapses into a `760px` max-width vertical stack (`14px` gap), stacking Row 2 and multi-column grids into a single column. Below `640px`, nested dual-button rows, inputs, standards strips, and donut layouts collapse to one column while preserving the 3-column KPI trio.

### Named Rules
**The Aligned 67% Spine Rule.** Every major band below the fold matches the exact `67%` width (`max-width: 964.8px`) of the desktop navigation pill and hero shell so outer margins stay unbroken from top nav to footer.

## Elevation & Depth

Surfaces are primarily flat and differentiated through tonal layering—taupe canvas (`#a89879`) to champagne card (`#e8d8c6`) to ivory inset (`#f3eadc`)—supported by crisp `1px–1.5px` cream borders (`#d5c4ae`). Shadows appear sparingly as soft, espresso-tinted ambient depth rather than hard offsets.

### Shadow Vocabulary
- **Soft Bento Shadow** (`box-shadow: 0 10px 28px rgba(45, 24, 16, 0.12)`): Applied to the brief builder frame, pitch storyboard drawer, and format card hover state.
- **Resting Card Lift** (`box-shadow: 0 6px 20px rgba(45, 24, 16, 0.08)`): Subtle grounding under resting champagne showcase, insights, and collaboration cards.
- **Floating Hero Overlay** (`box-shadow: 0 6px 18px rgba(45, 24, 16, 0.28)` / `0 4px 12px rgba(45, 24, 16, 0.26)`): Separates the floating PiP video frame and hero reach pill from the underlying collage media.
- **Highlight Ring** (`box-shadow: 0 0 0 2px #c8b8a4, 0 3px 8px rgba(45, 24, 16, 0.16)`): Frames circular format highlight bubbles with a warm double-ring halo.
- **Toast Elevation** (`box-shadow: 0 10px 24px rgba(24, 10, 6, 0.35)`): Anchors the fixed bottom-right confirmation toast above page content.

### Named Rules
**The Tonal Nesting Rule.** Convey container depth first by stepping from taupe (`#a89879`) to champagne (`#e8d8c6`) to ivory (`#f3eadc`) with `1px–1.5px` borders; keep ambient shadows low-opacity (`<= 0.12`) on resting content cards.

## Shapes

The system pairs concentric rounded rectangles on containers with full pills (`999px`) on every interactive control and navigation bar.

- **Outer Bento Frames:** `24px–26px` radius on hero shells, burgundy frames, insight containers, and mobile stacked panels.
- **Mid-Level Cards & Nested Shells:** `18px–22px` radius on showcase cards, collaboration cards, media viewports, and inner cream containers nested inside `16px`-padded burgundy outer frames (producing clean concentric corner curves).
- **Inner Inset Tiles & Inputs:** `10px–14px` radius on KPI tiles, hook boxes, storyboard beats, preview boxes, and text inputs.
- **Controls, Badges & Bars:** Full `999px` capsule radius on nav bars, footer bars, buttons, filter tabs, chips, and toast notifications; `50%` circles on format highlight bubbles and the nav home button; `6px–7px` rounded ends on SVG progress bars.

### Named Rules
**The Concentric Nesting Rule.** Outer `16px`-padded frames (`24px–26px` radius) house inner panels (`18px–20px` radius) so border curvature tightens naturally as containers nest inward.

## Components

### Buttons
Tactile pill actions with subtle `1px` vertical lift on primary hover and full burgundy fill inversion on outline hover.
- **Shape:** Full capsule pill (`999px` radius).
- **Primary:** Oxblood-burgundy fill (`#561918`) with ivory text (`#f3eadc`), `10px 16px` padding, `44px` minimum height, `12.5px` `DM Sans` `600`.
- **Hover / Focus:** Transitions to deep oxblood (`#3f1010`) with `-1px` vertical translate; keyboard focus displays a `2px` outline with `3px` offset (`#561918` on light surfaces, `#f3eadc` on dark surfaces).
- **Outline / Secondary:** Transparent background, `1px–1.5px` roast-brown stroke (`#6e453b`), espresso ink (`#2d1810`), inverting to `#561918` background and `#f3eadc` text on hover; inside highlighted burgundy collaboration cards, outline border and text flip to ivory.

### Chips & Tabs
Compact capsule selectors with unambiguous active/pressed fills.
- **Style:** Full pill (`999px`), `1.5px` warm brown border (`#5a3c2f` on filter/period pills, `#967f66` on brief chips and topic pills), `7px 14px` padding (`7px 13px` on brief chips).
- **State:** Unselected filter/period pills use translucent ivory (`rgba(243, 234, 220, 0.55)`), while brief chips use champagne (`#e8d8c6`); selected state switches cleanly to oxblood-burgundy (`#561918`) with ivory text (`#f3eadc`).

### Cards / Containers
Structured editorial bento modules combining media, proof metrics, and interactive actions.
- **Corner Style:** `22px` radius on showcase and collaboration cards, `24px–26px` on insights and brief frames, `18px–20px` on nested cream interiors.
- **Background:** Champagne (`#e8d8c6`) for standard cards, oxblood-burgundy (`#561918`) for featured/framed containers, warm umber-taupe (`#88755c`) for the pitch video card.
- **Shadow Strategy:** `0 6px 20px rgba(45, 24, 16, 0.08)` at rest on champagne cards, lifting to the soft bento shadow (`0 10px 28px rgba(45, 24, 16, 0.12)`) on showcase card hover.
- **Border:** `1.5px solid #d5c4ae` on champagne/ivory cards and taupe card; borderless on solid burgundy outer shells.
- **Internal Padding:** `16px–20px` on cards, `24px` inside the brief builder ivory panel, `10px–16px` on nested KPI tiles and live preview cards.

### Inputs / Fields
Warm cream text fields tailored for rapid brief entry.
- **Style:** `12px` radius, `1.5px solid #d5c4ae` border, `#fffaf2` background, `8px 12px` padding, `42px` minimum height, `13px` espresso text, `12px` `600`-weight muted-umber label above.
- **Focus:** Inherits `2px solid #561918` keyboard focus outline with `3px` offset.

### Navigation
Floating burgundy capsule header and matching footer bar framing the editorial column.
- **Style, typography, default/hover/active states, mobile treatment:** Full-pill burgundy bar (`#561918`, `999px` radius) containing a circular champagne home button, `DM Sans` `500` champagne links (`#e8d8c6` to `#ffffff` underlined on hover), an outlined email-copy pill button (`rgba(232, 216, 198, 0.72)` border, inverting to champagne/burgundy on hover), and a search/jump icon link. Below `1079px`, converts into a `24px`-radius rounded flex bar with links wrapping cleanly onto a full-width second row separated by a subtle champagne hairline.

### Signature Component: Profile Highlight Bubbles & Storyboard Pitch Player
Circular story-highlight triggers and an aspect-locked pitch video card.
- Highlight bubbles crop creator portraits into `50%` circles (`4.02cqw` desktop, `64px` mobile) ringed in `#efe3d2` and `#c8b8a4` with a `2px` upward hover nudge, acting as one-tap category jumps into the format showcase.
- The pitch video shell renders a daylight poster frame (`4 / 4.8` desktop ratio, `4 / 4.3` mobile) with a bottom espresso gradient scrim, translucent ivory meta pills, and a burgundy CTA that either plays `pitch-30s.mp4` inline or toggles a high-contrast ivory storyboard breakdown drawer.

## Do's and Don'ts

### Do:
- **Do** anchor every page section to the `67%` desktop editorial band (`max-width: 1440px` outer cap) and preserve `52px` vertical rhythm between bands.
- **Do** use tonal layering (`#a89879` to `#e8d8c6` to `#f3eadc`) paired with `1px–1.5px` `#d5c4ae` borders as the primary way to separate nested information.
- **Do** enable tabular numerals (`tabular-nums`) on all view counts, percentages, and insight tables, and reserve `#561918` exclusively for active states, primary CTAs, chart highlights, and featured structural frames.
- **Do** keep interactive controls, navigation bars, and status tags in full pill (`999px`) shapes while stepping container corners concentrically from `26px`/`24px` outer frames down to `18px`/`12px` inner tiles.
- **Do** provide keyboard-visible focus rings (`#561918` on light surfaces, `#f3eadc` on burgundy surfaces) and honor `prefers-reduced-motion: reduce`.

### Don't:
- **Don't** introduce cool greys, pure `#ffffff` card backgrounds, neon accents, or secondary brand colors outside the taupe-champagne-ivory-oxblood palette.
- **Don't** stack heavy drop shadows on inner tiles or use sharp `0px` corners inside the rounded bento system.
- **Don't** place dark espresso text directly on `#561918` burgundy or `#88755c` taupe without nesting a `#e8d8c6` champagne or `#f3eadc` ivory surface inside.
- **Don't** replace inline SVGs with icon font packages or add uppercase wide-tracked eyebrow kickers above headings.
