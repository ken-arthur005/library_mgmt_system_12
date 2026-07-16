---
name: KNUST Library Management System
description: Academic library portal for students and librarians — precise, trustworthy, efficient.
colors:
  primary: "#1B365D"
  primary-deep: "#122444"
  primary-soft: "#EEF2F8"
  accent: "#D4AF37"
  accent-soft: "#FBF5DC"
  accent-text: "#8C6E0A"
  bg: "#F4F6F8"
  surface: "#FFFFFF"
  surface-2: "#EFF1F4"
  border: "#DDE1E7"
  border-strong: "#C5CBD5"
  text: "#333333"
  text-muted: "#6B7280"
  text-faint: "#9CA3AF"
  ok-bg: "#E6F0E9"
  ok-fg: "#2F6B48"
  bad-bg: "#F6E7E3"
  bad-fg: "#A83C2B"
  warn-bg: "#FFF3CD"
  warn-fg: "#875800"
typography:
  display:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.005em"
  title:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "normal"
  body:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "normal"
  label:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.03em"
rounded:
  sm: "4px"
  md: "8px"
  lg: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  "2xl": "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
  button-danger:
    backgroundColor: "{colors.bad-bg}"
    textColor: "{colors.bad-fg}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
  badge-available:
    backgroundColor: "{colors.ok-bg}"
    textColor: "{colors.ok-fg}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  badge-loaned:
    backgroundColor: "{colors.bad-bg}"
    textColor: "{colors.bad-fg}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  badge-pending:
    backgroundColor: "{colors.warn-bg}"
    textColor: "{colors.warn-fg}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
---

# Design System: KNUST Library Management System

## 1. Overview

**Creative North Star: "The Scholar's Index"**

This is an institutional tool — the kind that must feel authoritative on first use and invisible on the twentieth. The design carries the weight of an academic registry: navy structure, gold as earned signal, soft gray surfaces that hold information without competing with it. Typography does the heavy lifting; layout follows cognitive load. Density when the task demands it, breathing room when it doesn't.

The system explicitly rejects the government-portal aesthetic: no gray data walls, no sterile form chrome, no dense-and-hopeless layout that makes a simple borrow feel like filing a permit. It also rejects consumer softness — no gradient text, no rounded social-card layouts, no color-everywhere warmth. This is a tool that respects both the student's three minutes and the librarian's three hours.

**Key Characteristics:**
- Navy as hierarchy anchor, never as decoration
- Gold marks action and status exactly once per view
- Every status is visible and exact — never implied
- Familiar affordances that disappear into the task
- Density calibrated to screen context (list/table vs. confirmation/detail)

## 2. Colors: The Registry Palette

A focused institutional palette: deep navy for structure, antique gold for authority and action, soft gray surfaces for readability, and a tight semantic set for loan and account status.

### Primary
- **Institutional Navy** (`#1B365D`): Navigation chrome, primary action buttons, section headers, branding. The structural backbone — used where authority and hierarchy matter.
- **Navy Deep** (`#122444`): Hover states for navy elements only. Same hue, slightly darker — no hue shift on hover.
- **Navy Tint** (`#EEF2F8`): Sidebar backgrounds, selected state fills, chip active state. The softer side of navy, for context without dominance.

### Secondary
- **Antique Gold** (`#D4AF37`): Active nav indicator, highlighted search term, selected filter, accent dot on confirmation states. Used once per viewport, maximum.
- **Gold Soft** (`#FBF5DC`): Background tint for informational callouts only. Never as a full-surface background.
- **Gold Text** (`#8C6E0A`): Text and icons on gold-soft backgrounds. Passes WCAG AA on `#FBF5DC`.

### Neutral
- **Off-Black** (`#333333`): All body copy, table content, form values. Not pure black — slight warmth.
- **Muted** (`#6B7280`): Secondary labels, help text, timestamps, metadata.
- **Faint** (`#9CA3AF`): Disabled text, deeply secondary metadata.
- **Application Background** (`#F4F6F8`): The canvas. Slightly cool gray that reduces eye strain over extended sessions.
- **Surface White** (`#FFFFFF`): Cards, panels, form fields, modals. Lifts over the canvas.
- **Surface Raised** (`#EFF1F4`): Alternate table row fills, inner panels, tab bar backgrounds.
- **Border** (`#DDE1E7`): Default dividers and input strokes.
- **Border Strong** (`#C5CBD5`): Separator lines in dense contexts (table headers, modal edges).

### Semantic
- **Success** (`#E6F0E9` bg / `#2F6B48` fg): Available copies, returned on time, active account.
- **Error** (`#F6E7E3` bg / `#A83C2B` fg): Overdue loans, outstanding fines, failed auth, suspended accounts.
- **Warning** (`#FFF3CD` bg / `#875800` fg): Approaching due date, pending approval, hold placed.

### Named Rules
**The Gold Scarcity Rule.** Gold appears on at most one element per viewport. A scanned screen must immediately know where to look. If two gold elements appear simultaneously, one is decoration — remove it.

**The Status Independence Rule.** No semantic color is ever the sole carrier of meaning. Every status has a text label. Color reinforces; it never replaces.

## 3. Typography

**Display/Heading/Body Font:** System UI stack (`-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif`)
**Decorative/Book Titles:** Newsreader serif — only for book and author names displayed as content, not for any UI chrome.

**Character:** A single well-calibrated system sans throughout the UI. Native feel on every platform. No serif/sans pairing in the chrome — that's editorial; this is a tool. Hierarchy lives in weight and size alone.

### Hierarchy
- **Display** (600, 1.75rem, 1.2, `letter-spacing: -0.01em`): Page-level screen titles. One per screen.
- **Headline** (600, 1.25rem, 1.3, `letter-spacing: -0.005em`): Section headers, dialog titles, card headings.
- **Title** (600, 1rem, 1.4): Subsection labels, dense table column headers, form group headers.
- **Body** (400, 0.9375rem / 15px, 1.5): All prose, descriptions, help text, list content. Max 70ch in reading contexts.
- **Label** (500, 0.75rem, 1.4, `letter-spacing: 0.03em`): Status badges, button text, form field labels, nav items. Uppercase for badges only.

### Named Rules
**The Tabular Number Rule.** Any element displaying a number — fine amounts, loan counts, dates, IDs — uses `font-variant-numeric: tabular-nums`. Proportional digits in a table or data field are prohibited.

**The Weight-Only Emphasis Rule.** Emphasis inside body text uses `font-weight: 600`. No italics for UI state. Italic is reserved for book titles and author names — semantic, never decorative.

## 4. Elevation

Tonal-first. Depth is expressed through background color shift, not shadows. A surface lifts over the canvas by using `#FFFFFF` over `#F4F6F8`. Shadows appear in exactly two cases: hover state on interactive cards, and float state on detached elements.

**Flat by default.** Every surface starts flat. Shadow is a response to state or float, never ambient decoration.

### Shadow Vocabulary
- **Hover lift** (`0 2px 8px rgba(27, 54, 93, 0.10)`): Book cards and action cards on `:hover`. Removed at rest.
- **Float** (`0 4px 16px rgba(27, 54, 93, 0.12), 0 1px 4px rgba(27, 54, 93, 0.08)`): Dropdowns, modals, select menus, toast notifications. Navy-tinted so shadows integrate with the palette.
- **Focus ring** (`0 0 0 3px rgba(27, 54, 93, 0.20)`): Keyboard focus on all interactive elements.

### Named Rules
**The Two-Shadow Rule.** Only hover-lift and float. No intermediate level. If you need a third level, the layout is wrong — fix the structure.

## 5. Components

### Buttons
Tactile and confident. 8px radius, label-weight uppercase text, no pill shapes, no zero-radius squares.

- **Shape:** 8px radius, 10px 14px padding, label text (0.75rem, 500, `letter-spacing: 0.03em`), uppercase.
- **Primary:** Navy (`#1B365D`) background, white text. Background transitions to `#122444` on hover in 150ms ease-out.
- **Hover / Focus:** Background darkens to Navy Deep. Focus ring: `box-shadow: 0 0 0 3px rgba(27,54,93,0.20)`.
- **Secondary:** White background, 1px navy border, navy text. Hover fills background with Navy Tint (`#EEF2F8`).
- **Danger:** Error-soft background (`#F6E7E3`), error-fg text (`#A83C2B`), no border. For suspend/reject/destructive actions only.
- **Disabled:** 40% opacity on any variant, `cursor: not-allowed`, no hover state.

### Status Badges
The loan and account vocabulary. Pill radius (9999px), label scale (0.75rem, 500), uppercase text, 2px 10px padding.

- **AVAILABLE** — ok-bg / ok-fg
- **BORROWED / LOANED** — bad-bg / bad-fg
- **OVERDUE** — bad-bg / bad-fg (same urgency signal as borrowed; the text differs)
- **PENDING** — warn-bg / warn-fg
- **RETURNED** — primary-soft / primary

### Cards / Containers
- **Corner Style:** 12px radius uniformly.
- **Background:** Surface white (`#FFFFFF`) on gray canvas.
- **Shadow:** None at rest. Hover-lift shadow on interactive cards (book catalog, member cards).
- **Border:** `1px solid #DDE1E7` on non-interactive containers. Interactive cards use shadow on hover, not border change.
- **Padding:** 24px standard; 16px on compact list items and table rows.

### Inputs / Fields
- **Style:** White background, 1px border (`#DDE1E7`), 8px radius, 10px 14px padding, 15px body text.
- **Focus:** Border shifts to primary (`#1B365D`). Focus ring: `box-shadow: 0 0 0 3px rgba(27,54,93,0.15)`.
- **Placeholder:** Faint (`#9CA3AF`).
- **Error:** Border shifts to `#A83C2B`. Error message below in bad-fg at label scale. Red focus ring.
- **Disabled:** `background: #EFF1F4`, reduced opacity, `cursor: not-allowed`.

### Navigation (AppChrome)
- **Chrome:** Navy background (`#1B365D`), 56px fixed height. Always visible.
- **Text / Icons:** White for all nav items.
- **Active route:** Single gold indicator (underline or dot, 2px). One gold element in the nav at any time.
- **Hover:** `opacity: 0.80` on inactive items. No background highlight — the surface is the navy.

### Filter Chips / Category Pills
- **Inactive:** White background, 1px border (`#DDE1E7`), muted text, 9999px radius, 6px 14px padding.
- **Active:** Navy Tint background (`#EEF2F8`), navy border and text. No gold — gold is for status, not filter state.
- **Hover (inactive):** Background shifts to `#EFF1F4`.

### Stat Tiles (Librarian Dashboard)
Flat bordered containers, not gradient cards.

- **Structure:** Label above in Title style (all-caps, muted), large count in Display/navy below.
- **Background:** Surface white with standard border. No color fill — except the overdue tile, which uses `bad-bg` to signal urgency.
- **Prohibited:** Gradient backgrounds, trend sparklines, hero-metric templates.

### Toast Notifications
- **Position:** Bottom center, fixed. 400px max width.
- **Style:** White background, 4px left border in the semantic color (ok-fg / bad-fg / primary). Not a filled background.
- **Animation:** Slides up 14px, fades in. 200ms `cubic-bezier(0.4, 0, 0.2, 1)`. No bounce, no elastic.
- **Auto-dismiss:** 4 seconds.

## 6. Do's and Don'ts

### Do:
- **Do** use navy (`#1B365D`) for all primary interactive controls, headers, and navigation chrome.
- **Do** use gold (`#D4AF37`) for exactly one element per viewport — the active nav indicator or a highlighted state.
- **Do** apply `font-variant-numeric: tabular-nums` to every field and column displaying numbers.
- **Do** pair every semantic color with a text label. Color reinforces; it never replaces.
- **Do** use 24px padding on student-facing screens and 16px on dense librarian admin screens.
- **Do** use `font-weight: 600` for inline text emphasis. Reserve italics for book and author names.
- **Do** cap prose text at 70ch.
- **Do** make every interactive element have visible hover, focus, and active states.

### Don't:
- **Don't** build gray data walls, use Windows-era form controls, or produce sterile government-portal table layouts. This must not feel like filing a permit.
- **Don't** use gradient text (`background-clip: text` with a gradient). Any heading, any context.
- **Don't** use `border-left` greater than 1px as a colored accent stripe on cards or list items. Use background tints or full borders instead.
- **Don't** use gold as a button background or card surface fill. Gold signals; it does not surface.
- **Don't** add box shadows to elements at rest. Shadows are hover and float states only.
- **Don't** use the hero-metric template (big number + gradient accent + supporting stats row) for dashboard tiles.
- **Don't** reinvent standard affordances. Tables, forms, tabs, and buttons must look exactly like what they are.
- **Don't** use Newsreader or any serif font for UI chrome, buttons, labels, or data cells.
- **Don't** animate layout properties (width, height, top, left, padding, margin). Transitions on `opacity`, `transform`, `background-color`, `box-shadow`, `border-color` only.
- **Don't** suppress visual feedback on interaction state. Every button, link, and input needs a visible hover and focus treatment.
