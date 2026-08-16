---
name: Cinematic Technical
colors:
  surface: '#141313'
  surface-dim: '#141313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2b2a2a'
  surface-container-highest: '#353434'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c7c7'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c9c6c5'
  primary: '#c9c6c5'
  on-primary: '#313030'
  primary-container: '#050505'
  on-primary-container: '#797777'
  inverse-primary: '#5f5e5e'
  secondary: '#c6c6c7'
  on-secondary: '#2f3131'
  secondary-container: '#454747'
  on-secondary-container: '#b4b5b5'
  tertiary: '#b0c6ff'
  on-tertiary: '#002d6f'
  tertiary-container: '#000415'
  on-tertiary-container: '#006ffd'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c9c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#d9e2ff'
  tertiary-fixed-dim: '#b0c6ff'
  on-tertiary-fixed: '#001945'
  on-tertiary-fixed-variant: '#00429c'
  background: '#141313'
  on-background: '#e5e2e1'
  surface-variant: '#353434'
typography:
  display-lg:
    fontFamily: Syne
    fontSize: 80px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Syne
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
  headline-md:
    fontFamily: Syne
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-sm:
    fontFamily: Syne
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-code:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.05em
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  container-max: 1440px
  gutter: 32px
  margin-desktop: 64px
  margin-mobile: 24px
  section-gap: 160px
  element-gap: 24px
---

## Brand & Style

This design system is engineered for high-end creative developer portfolios, blending the precision of technical tools with the immersive quality of modern cinema. The brand personality is authoritative, innovative, and meticulously crafted.

The aesthetic leans heavily into **Glassmorphism** and **Minimalism**, utilizing translucent layers to create a sense of depth within a dark, infinite space. Subtle noise textures are applied to surfaces to eliminate sterile digital gradients, providing a tactile, filmic quality. The interface should feel like a high-end terminal or a futuristic HUD, where every interaction is deliberate and every pixel serves a functional or narrative purpose.

Key principles:
- **Atmospheric Depth:** Use of background blurs and layered transparency.
- **Precision Engineering:** Thin 1px borders and monospaced accents.
- **Cinematic Motion:** Generous whitespace and large-scale imagery to allow content to breathe.

## Colors

The palette is anchored in deep shadows and high-contrast highlights to maintain a premium, nocturnal feel.

- **Base:** The background uses `#050505` to provide a deeper-than-black foundation that allows glass effects to pop.
- **Content:** `#F5F5F5` is used for primary text to ensure readability without the harshness of pure white.
- **Accents:** 
    - **Electric Blue (#0070FF):** Used for primary actions, focus states, and technical indicators.
    - **Violet (#8A2BE2):** Used for secondary highlights, gradients, and creative flair.
- **Glass Surfaces:** Surfaces are generated using a white or blue-tinted overlay at 2%–5% opacity with a heavy background blur (20px+).

## Typography

The typographic scale creates a hierarchy between "The Artist" (Syne) and "The Engineer" (Inter/JetBrains Mono).

- **Headlines:** Syne is used for dramatic impact. Bold weights and tight letter-spacing are preferred for display sizes.
- **Body:** Inter provides a clean, neutral balance to the expressive headlines. It ensures long-form project descriptions remain highly legible.
- **Technical Metadata:** JetBrains Mono is used for labels, tags, and code snippets, reinforcing the developer-centric nature of the portfolio.
- **Interactive Elements:** Use uppercase labels with increased letter spacing for small buttons or navigation links to maintain a structured, "UI-kit" appearance.

## Layout & Spacing

This design system utilizes a **Fluid Grid** with intentional "dead zones" to create a cinematic composition.

- **Desktop:** A 12-column grid with wide margins (64px) and large gutters (32px). Content should often be offset or centered within 8 columns to create whitespace.
- **Sectioning:** Use aggressive vertical spacing (160px+) between major sections to ensure each project or "scene" feels distinct.
- **Alignment:** Use a mix of strict grid alignment for text and fluid, full-width containers for immersive imagery or background "noise" textures.
- **Mobile:** Transition to a 4-column grid with 24px margins. Stack elements vertically, but maintain the generous top/bottom padding to keep the premium feel.

## Elevation & Depth

Depth is not communicated through traditional drop shadows, but through **light transmission** and **layering**.

- **Level 1 (Base):** #050505 with a subtle noise texture (1-2% opacity).
- **Level 2 (Cards/Navigation):** Semi-transparent background (RGBA 255, 255, 255, 0.03) with a 32px backdrop blur and a 1px border (RGBA 255, 255, 255, 0.1).
- **Level 3 (Popovers/Tooltips):** Slightly more opaque background (RGBA 255, 255, 255, 0.08) with a secondary glow effect using a subtle Blue or Violet outer shadow (20px blur, 0% spread).
- **Thin Borders:** Use "Inner Glow" style borders—1px solid lines that are slightly brighter on the top and left edges to simulate a light source from the top-left.

## Shapes

The shape language is sophisticated and precise. 

- **Primary Radius:** A "Soft" approach (4px-8px) is used for cards and inputs to keep the look modern but professional. 
- **Interactive Shapes:** Use "Pill" shapes exclusively for small tags, chips, or toggle switches.
- **Project Imagery:** Keep project thumbnails with sharp or very slightly rounded (4px) corners to mimic cinema screens or high-end monitors.

## Components

### Magnetic Buttons
Primary buttons should feature a "magnetic" hover effect where the label and background move independently toward the cursor. 
- **Style:** Ghost-style (1px border) or solid off-white with black text.
- **Typography:** `label-caps`.

### Floating Navigation
A minimal, center-aligned navigation bar fixed to the bottom or top of the viewport.
- **Style:** Glassmorphic container with high blur. 
- **Interaction:** Active states indicated by a small electric blue dot below the text.

### Immersive Project Cards
Large-scale cards that use background images with a dark overlay.
- **Transition:** On hover, the overlay opacity decreases, and the image scales slightly (1.05x). 
- **Details:** Titles in `headline-sm` should be visible at all times, with technical tags in `label-code` appearing on hover.

### Input Fields
- **Style:** Underline-only or very subtle glass containers.
- **Focus State:** The bottom border transforms into a gradient from Electric Blue to Violet.

### Interactive Typography
Large display text that reacts to scroll or mouse position (e.g., variable font weight shifts or subtle parallax).