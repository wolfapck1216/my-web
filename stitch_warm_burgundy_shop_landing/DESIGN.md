---
name: Meeple Roasters
colors:
  surface: '#fff8f5'
  surface-dim: '#e5d7d1'
  surface-bright: '#fff8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff1ea'
  surface-container: '#f9ebe5'
  surface-container-high: '#f3e5df'
  surface-container-highest: '#ede0d9'
  on-surface: '#211a16'
  on-surface-variant: '#534245'
  inverse-surface: '#362f2b'
  inverse-on-surface: '#fceee7'
  outline: '#867275'
  outline-variant: '#d9c1c4'
  surface-tint: '#954457'
  primary: '#510f24'
  on-primary: '#ffffff'
  primary-container: '#6e2639'
  on-primary-container: '#f08ea2'
  inverse-primary: '#ffb1c0'
  secondary: '#765a25'
  on-secondary: '#ffffff'
  secondary-container: '#ffd797'
  on-secondary-container: '#795c28'
  tertiary: '#2c2921'
  on-tertiary: '#ffffff'
  tertiary-container: '#423f36'
  on-tertiary-container: '#b0aa9e'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffd9df'
  primary-fixed-dim: '#ffb1c0'
  on-primary-fixed: '#3f0116'
  on-primary-fixed-variant: '#772d40'
  secondary-fixed: '#ffdeaa'
  secondary-fixed-dim: '#e7c182'
  on-secondary-fixed: '#271900'
  on-secondary-fixed-variant: '#5c420f'
  tertiary-fixed: '#e9e2d5'
  tertiary-fixed-dim: '#ccc6ba'
  on-tertiary-fixed: '#1e1b14'
  on-tertiary-fixed-variant: '#4a463d'
  background: '#fff8f5'
  on-background: '#211a16'
  surface-variant: '#ede0d9'
  paper-bright: '#F2EBDE'
  paper-depth: '#E9E0CF'
  burgundy-deep: '#3D1420'
  burgundy-hover: '#8A3348'
  ink-primary: '#2B2420'
  ink-secondary: '#5B5047'
  ink-muted: '#877A6D'
  brass-accent: '#A9884F'
  line-strong: rgba(43,36,32,0.16)
  line-subtle: rgba(43,36,32,0.08)
typography:
  display-hero:
    fontFamily: sourceSerif4
    fontSize: 5.4rem
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-hero-mobile:
    fontFamily: sourceSerif4
    fontSize: 2.8rem
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: sourceSerif4
    fontSize: 2.2rem
    fontWeight: '600'
    lineHeight: '1.4'
  headline-md:
    fontFamily: sourceSerif4
    fontSize: 1.5rem
    fontWeight: '500'
    lineHeight: '1.45'
  body-lg:
    fontFamily: notoSerif
    fontSize: 1.25rem
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: notoSerif
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: '1.85'
  label-eyebrow:
    fontFamily: workSans
    fontSize: 0.75rem
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.34em
  label-kicker:
    fontFamily: workSans
    fontSize: 0.7rem
    fontWeight: '400'
    lineHeight: '1'
    letterSpacing: 0.1em
  price-tag:
    fontFamily: workSans
    fontSize: 1.1rem
    fontWeight: '500'
    lineHeight: '1'
spacing:
  max-width: 1080px
  narrow-width: 720px
  gutter: 28px
  section-v-lg: clamp(64px, 9vw, 104px)
  stack-sm: 1rem
  stack-md: 2rem
  stack-lg: 4rem
---

## Brand & Style

The design system for this project embodies a **Refined Editorial** style, merging the intellectual depth of a boutique board game salon with the artisanal craftsmanship of a specialty coffee roastery. It is built on the narrative of the "Carcassonne Coffee Master"—someone who values heritage, tactical precision, and sensory immersion.

### Brand Personality
- **Artisanal & Professional:** "PC Room but a Gourmet Restaurant." The UI must communicate high-end expertise in both roasting and game curation.
- **Literary & Quiet:** Avoiding the typical "loud" aesthetics of gaming, the system speaks in short, calm sentences and relies on white space.
- **Vintage European:** Drawing from French and Italian aesthetics, using textures like parchment and brass to evoke a timeless, established feel.

### Visual Style: Modern Minimalism with Tactile Textures
- **Minimalism:** Heavy focus on whitespace and precise typographic scales.
- **Tactile:** Utilizing a layered "Paper" surface system to mimic physical stationery.
- **Structured:** A rigid grid inspired by board game tiles (Carcassonne motifs) ensures cleanliness and reliability.

## Colors

The palette is derived directly from the proprietor's attire: a white shirt (Paper), burgundy trousers (Burgundy), and vintage interior accents (Brass).

- **Primary (Burgundy):** Used for headlines, brand identity, and key interaction points. It provides the "flavor" of the brand.
- **Secondary (Brass):** Used for decorative labels (eyebrows), icons, and structural accents. It adds a metallic, premium sheen.
- **Tertiary (Paper):** The foundation. It acts as the physical surface of the UI, using two tones to create subtle depth and hierarchy.
- **Neutral (Ink):** A warm, dark brown instead of pure black, ensuring the text feels integrated into the organic paper background.

**Background Transition Strategy:** The interface uses "Reverse Sections" with `--burgundy-deep` backgrounds to create a rhythmic pacing (Light-Dark-Light) as the user scrolls.

## Typography

While the previous system relied on a single weight, this design system introduces **Source Serif 4** for headlines to provide a robust, authoritative range of weights (600/700 for emphasis) while maintaining the literary "SeochoBatang" aesthetic.

- **Editorial Hierarchy:** Use `display-hero` for brand moments. Use `label-eyebrow` in Brass to introduce sections.
- **Reading Comfort:** `body-md` uses **Noto Serif** for its superior legibility and warmth on screen, maintaining the "Bookish" feel requested.
- **Functional Labels:** **Work Sans** is introduced for small labels, price tags, and technical metadata (BGM titles, player counts) to ensure clarity in a "PC-bang" utility context.
- **Emphasis:** Avoid bolding within paragraphs where possible; use Burgundy color or italics to preserve the delicate texture of the typeface.

## Layout & Spacing

The layout is inspired by editorial magazines, utilizing a **12-column fluid grid** for complex sections (like the Game Library) and a **fixed-width narrow column (720px)** for long-form storytelling.

- **Rhythm:** Vertical spacing is generous to evoke a premium, unhurried atmosphere.
- **The "Grid Line" Technique:** For price lists and game grids, use 1px gaps between items that allow the `--line-strong` background to peek through, creating a precise, architectural feel without heavy borders.
- **Mobile Adaption:** On mobile, the 28px gutter remains constant, but section padding reduces via `clamp` to maintain density. Navigation switches to a refined overlay system.

## Elevation & Depth

This system rejects digital depth (heavy shadows) in favor of **Tonal Layering**.

- **Surface Levels:** 
  - `Level 0 (Base)`: The `--paper-bright` color.
  - `Level 1 (Inlay)`: The `--paper-depth` color, used for input fields or secondary content cards to appear "recessed" into the paper.
- **Glassmorphism:** Navigation bars use a high-saturation blur (`saturate(140%) blur(10px)`) over a translucent paper background, creating a "frosted lens" effect that feels modern yet organic.
- **Hover Interaction:** Instead of shadows, use a subtle `translateY(-4px)` to indicate lift, combined with a color shift to `--burgundy-hover`.

## Shapes

The shape language is strictly **Sharp (0px)**. 

- All buttons, images, cards, and inputs must have 90-degree corners. This reflects the geometry of board game cards and the precision of coffee roasting equipment.
- **Geometric Motif:** The "Tile" (a 7px diamond rotated 45 degrees) is the primary decorative element. Use it in groups of three to separate sections or as bullet points.
- **Dividers:** Use 1px solid lines for structural divisions and 1px dotted lines for "price leaders" connecting menu items to their cost.

## Components

- **Buttons:** Large, rectangular, with no border-radius. Primary buttons use Burgundy background with Paper-bright text. Secondary buttons use a 1px Brass border.
- **Game Cards:** Must feature the game's "Cover Image," "BGM Theme Badge," and "Tactical Stats" (Weight, Players). Cards should feel like physical objects placed on a table.
- **The BGM Player:** A minimalist UI component showing the current "Track" associated with a game. Uses a subtle pulse animation in Burgundy to indicate active sound.
- **Input Fields:** Recessed into the paper using `--paper-depth`. On focus, use a 1px Burgundy border and a very soft Burgundy outer glow (`rgba(110,38,57,.09)`).
- **Tiramasu Chips:** Small rectangular labels used to categorize the 6 flavors. Each chip uses the `--paper-depth` surface to remain understated.
- **Drop Caps:** For the "Story" section, use the first letter in `display-hero` size, colored in Burgundy, to establish a classic literary opening.