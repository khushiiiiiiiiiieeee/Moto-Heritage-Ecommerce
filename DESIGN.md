---
name: Mechanical Heritage
colors:
  surface: '#141313'
  surface-dim: '#141313'
  surface-bright: '#3b3938'
  surface-container-lowest: '#0f0e0d'
  surface-container-low: '#1d1b1b'
  surface-container: '#211f1f'
  surface-container-high: '#2b2a29'
  surface-container-highest: '#363434'
  on-surface: '#e6e1e0'
  on-surface-variant: '#c4c7c7'
  inverse-surface: '#e6e1e0'
  inverse-on-surface: '#32302f'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#d0c5bb'
  primary: '#d0c5bb'
  on-primary: '#362f29'
  primary-container: '#1f1913'
  on-primary-container: '#8a8179'
  inverse-primary: '#655d55'
  secondary: '#ccc5c0'
  on-secondary: '#33302d'
  secondary-container: '#4c4845'
  on-secondary-container: '#beb7b3'
  tertiary: '#c5c6cb'
  on-tertiary: '#2e3034'
  tertiary-container: '#181a1e'
  on-tertiary-container: '#818287'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ece0d7'
  primary-fixed-dim: '#d0c5bb'
  on-primary-fixed: '#201b15'
  on-primary-fixed-variant: '#4d463e'
  secondary-fixed: '#e8e1dc'
  secondary-fixed-dim: '#ccc5c0'
  on-secondary-fixed: '#1e1b18'
  on-secondary-fixed-variant: '#4a4643'
  tertiary-fixed: '#e2e2e7'
  tertiary-fixed-dim: '#c5c6cb'
  on-tertiary-fixed: '#191c1f'
  on-tertiary-fixed-variant: '#45474b'
  background: '#141313'
  on-background: '#e6e1e0'
  surface-variant: '#363434'
typography:
  display-lg:
    fontFamily: Archivo Narrow
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Archivo Narrow
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Archivo Narrow
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Work Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  code-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.2'
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  container-max: 1280px
---

## Brand & Style

The design system is built on a "Mechanical-Industrial" aesthetic that bridges the gap between mid-century Japanese engineering and modern digital commerce. The brand personality is authentic, rugged, and precise—designed to evoke the sensation of a well-organized workshop. 

The visual style is a hybrid of **Brutalism** and **Tactile** design. It prioritizes structure and information density, using heavy strokes and technical motifs to ground the user in a world of hardware and heritage. The UI should feel like a physical service manual: high-contrast, structured, and unapologetically functional.

## Colors

The palette is inspired by heavy machinery, oxidized metals, and workshop environments, optimized for a high-density **Dark Mode** experience.
- **Forged Carbon (#474039):** The primary brand color. A warm, deep metallic tone used for primary actions and structural emphasis.
- **Industrial Nickel (#7B7672):** A secondary mid-tone gray used for supporting elements and contextual accents.
- **Deep Slate (#3F4145):** A tertiary cool-toned gray used for container backgrounds and subtle UI distinctions.
- **Foundation Black (#1A1A1A):** The core seed color, providing the deep, "heavy metal" base for the entire dark interface.

## Typography

The typography system reflects the hierarchy of a blueprint. 
- **Archivo Narrow** provides the bold, condensed impact required for headlines, reminiscent of stamped metal plates and industrial signage. 
- **Work Sans** is used for body copy to ensure high legibility within parts descriptions and histories.
- **JetBrains Mono** is utilized for technical data, part numbers, and specifications, reinforcing the mechanical nature of the product catalog. 

All headings should be treated with tight letter-spacing to emphasize the "stamped" aesthetic.

## Layout & Spacing

This design system utilizes a **Fixed Grid** model based on a hard 4px baseline. The layout should feel rigid and engineered.
- **Desktop:** 12-column grid with 24px gutters. Content is housed in "Cells" defined by 2px solid borders.
- **Mobile:** 4-column grid with 16px gutters.
- **Visual Rhythm:** Use spacing to create "Technical Zones." Elements should be grouped tightly within containers, with generous margins between major sections to mimic the layout of an assembly diagram.

## Elevation & Depth

Elevation in this design system is achieved through **Bold Borders** and **Tonal Layering** rather than shadows.
- **Flat Depth:** Avoid soft shadows. Depth is communicated by 1px or 2px solid strokes.
- **Inset Depth:** Form inputs and search bars use a subtle "inset" look created by a darker top/left border and a lighter bottom/right border, mimicking stamped sheet metal.
- **Overlays:** Technical schematic overlays (low-opacity SVG patterns of gears or engine blueprints) can be used in the background of primary hero sections to add texture without breaking the grid.

## Shapes

The shape language is strictly **Sharp (0px)**. Every element—buttons, cards, images, and input fields—must have right-angled corners. This reinforces the "machined" and "industrial" look. 

To add visual interest, use "clipped corners" (45-degree chamfers) on primary buttons or badges to mimic industrial corner-cutting processes.

## Components

- **Buttons:** High-contrast. Primary buttons use Forged Carbon (#474039) with white or high-contrast text. Use a 2px solid border. Hover states should "invert" or shift the background color slightly.
- **Cards:** Defined by 2px solid Machine Neutral borders. Use a "Technical Header" for cards that displays the part number in monospaced font.
- **Inputs:** Use a background color slightly darker than the surface-container tiers. Focus states should be indicated by a Forged Carbon (#474039) border.
- **Chips/Badges:** Styled like small metal tags. Use monospaced type and a 1px border.
- **Lists:** Parts lists should resemble an invoice or shipping manifesto, using horizontal dividers and aligned monospaced data columns.
- **Additional Elements:** Include "Blueprint" patterns as background fills for secondary containers and use "Stamp" icons (circles with thick borders) for status indicators.