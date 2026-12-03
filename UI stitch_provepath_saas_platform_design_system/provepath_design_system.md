---
name: "ProvePath Design System"
description: "A dark-first, precision-crafted SaaS design system for ProvePath—an AI-powered student skill assessment and career-readiness platform."
---

## Overview

ProvePath is built for ambitious college students who want to prove their practical engineering skills through measurable, verifiable assessments rather than unverified resume claims. Inspired by developer-grade tools like Linear, Vercel, Raycast, and Stripe, the interface is dark-first, disciplined, and distraction-free. Every surface, border, and typographic step exists to clarify complex assessment data, code challenges, and AI-guided learning paths without decorative clutter or generic educational tropes.

## Colors

The palette anchors on a deep obsidian-forest canvas (`#101513`) paired with dark charcoal card surfaces (`#181D1B`), low-contrast structural borders (`#26332C`), and an authoritative deep forest secondary surface (`#173B2C`). Emerald green (`#26C289` for interactive fills and `#10B981` as the brand emerald accent) signals verified competence, active progress, and primary actions.

```yaml
colors:
  primary-bg: "#101513"
  secondary-bg: "#173B2C"
  emerald: "#10B981"
  primary: "#26C289"
  on-primary: "#002113"
  primary-container: "#173B2C"
  on-primary-container: "#BEFFDB"
  secondary: "#8DB4A0"
  on-secondary: "#002115"
  secondary-container: "#123728"
  on-secondary-container: "#D2FAE4"
  surface: "#101513"
  on-surface: "#EDF2EE"
  surface-container-low: "#141917"
  surface-container: "#181D1B"
  surface-container-high: "#202623"
  surface-container-highest: "#2C322F"
  on-surface-variant: "#A7ACA9"
  outline: "#434845"
  outline-variant: "#26332C"
  success: "#26C289"
  on-success: "#002113"
  warning: "#F59E0B"
  on-warning: "#1F1300"
  error: "#FF5449"
  on-error: "#410002"
  error-container: "#690005"
  on-error-container: "#FFDAD6"
```

## Typography

ProvePath pairs **Space Grotesk** for display and section headings—delivering sharp geometric authority—with **Inter** for high-legibility UI copy, forms, and dense analytics. **Space Mono** renders all code snippets, inline syntax, timers, and tabular numeric metrics (`tabular-nums`).

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Space Grotesk"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.1px
  title-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Space Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Space Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The application uses a persistent `256px` left sidebar on desktop viewports (`>= 1024px`) paired with a fluid main workspace (`max-w-[1280px]`, `24px`–`32px` page padding) and a 12-column CSS Grid with `16px` or `24px` gutters. On tablet and mobile viewports, the sidebar collapses behind a top header drawer toggle, and multi-column grids stack cleanly to 1–2 columns. All spacing derives from a strict `4px` base unit.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface stepping** (`surface` `#101513` → `surface-container-low` `#141917` → `surface-container` `#181D1B` → `surface-container-high` `#202623`) combined with crisp `1px` low-contrast borders (`outline-variant` `#26332C`). Shadows are omitted on cards and containers to maintain a flat, razor-sharp technical aesthetic; only floating modals and dropdowns use a subtle dark scrim or border highlight. Avoid neon glow blobs and heavy drop shadows.

## Shapes

Corners are crisp and modern: `8px` (`DEFAULT`) for buttons, inputs, and interactive controls; `12px` (`md`) for cards, code blocks, and panels; `16px` (`lg`) for modals and featured containers; and `9999px` (`full`) for status pills, avatars, and progress tracks.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, immediate, and functional. Hover and focus transitions resolve in `120ms`, while drawer and modal entrances decelerate smoothly over `220ms`. Only `transform`, `opacity`, and color properties are animated.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, analytical, and encouraging without hype. Speak like a senior engineering mentor—concise, factual, and focused on measurable skill growth.
- **Capitalisation:** Sentence case for headings, navigation items, buttons, and labels; title case only for proper nouns (e.g., JavaScript, ProvePath).
- **Terminology:** Use "assessment" (never "quiz" or "test"), "skill profile" (never "resume"), and "upcoming" (never "locked forever") for unreleased tracks.
- **Button and action labels:** Action-oriented verb phrases (`Start assessment`, `Review answers`, `Create account`, `Mark for review`).
- **Numbers, dates, and units:** Use `tabular-nums` for all percentages, scores, durations (`45 min`), and dates (`Nov 29, 2026`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
