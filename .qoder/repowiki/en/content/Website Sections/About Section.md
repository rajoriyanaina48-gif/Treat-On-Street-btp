# About Section

<cite>
**Referenced Files in This Document**
- [main.jsx](file://treat-on-street-website/src/main.jsx)
- [style.css](file://treat-on-street-website/src/style.css)
- [README.md](file://treat-on-street-website/README.md)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)

## Introduction
This document explains the About section for Treat on Street Trust, focusing on how the page communicates the trust’s mission and values. It covers the “WHO WE ARE” kicker, the trust introduction paragraph, the mission statement, the three core values (Compassion first, Care that heals, Safety always), the grid layout, value card components with icons, and the navigation link to the Work section. It also documents the relevant CSS classes and responsive design behavior.

The website is a single-page React application built with Vite and Tailwind CSS v4, with custom CSS handling the premium visual system. The About section is one of several anchor-based sections reachable from the top navigation.

**Section sources**
- [README.md:28-43](file://treat-on-street-website/README.md#L28-L43)

## Project Structure
The About section lives inside the main React component and is styled by the project’s global stylesheet. The key files are:

- `src/main.jsx`: Contains the full page structure, including the About section markup and icon imports.
- `src/style.css`: Defines the visual system, grid layouts, typography, spacing, and responsive breakpoints.
- `README.md`: Describes the site as a single-page website with an About section and lists included pages and sections.

```mermaid
graph TB
App["React App<br/>main.jsx"] --> AboutSection["About Section<br/>section.intro"]
AboutSection --> Kicker["WHO WE ARE Kicker<br/>.section-kicker"]
AboutSection --> IntroGrid["Intro Grid<br/>.intro-grid"]
IntroGrid --> Heading["Trust Heading<br/>h2"]
IntroGrid --> Copy["Intro Paragraphs<br/>.lead + p"]
Copy --> WorkLink["Navigation Link to Work<br/>a[href='#work']"]
AboutSection --> ValuesGrid["Values Grid<br/>.values"]
ValuesGrid --> ValueCard1["Value Card 1<br/>Heart"]
ValuesGrid --> ValueCard2["Value Card 2<br/>Stethoscope"]
ValuesGrid --> ValueCard3["Value Card 3<br/>ShieldCheck"]
```

**Diagram sources**
- [main.jsx:34](file://treat-on-street-website/src/main.jsx#L34)
- [style.css:1](file://treat-on-street-website/src/style.css#L1)

**Section sources**
- [README.md:62-72](file://treat-on-street-website/README.md#L62-L72)
- [main.jsx:1-5](file://treat-on-street-website/src/main.jsx#L1-L5)

## Core Components
The About section is composed of:

- Section wrapper: `<section className="intro section-pad" id="about">`
- Kicker: `<div className="section-kicker">01 / WHO WE ARE</div>`
- Intro grid: `<div className="intro-grid">` containing:
  - Heading: `<h2>Because every life matters. No exceptions.</h2>`
  - Copy block: `.intro-copy` with a lead paragraph and supporting paragraph
  - Navigation link: `<a href="#work" className="under-link">See what we do</a>`
- Values grid: `<div className="values">` with three `<article>` cards:
  - Compassion first with Heart icon
  - Care that heals with Stethoscope icon
  - Safety always with ShieldCheck icon

These elements communicate the trust’s identity, mission, and guiding principles while linking visitors to the Work section for more detail.

**Section sources**
- [main.jsx:34](file://treat-on-street-website/src/main.jsx#L34)

## Architecture Overview
The About section follows a simple two-part layout:

1. **Introduction area**: A two-column grid presenting the trust heading and introductory copy.
2. **Values area**: A three-column grid displaying the core values with icons.

```mermaid
flowchart TD
Start(["Render About Section"]) --> Kicker["Render 'WHO WE ARE' kicker"]
Kicker --> IntroGrid["Render intro grid"]
IntroGrid --> Heading["Render trust heading"]
IntroGrid --> CopyBlock["Render intro paragraphs"]
CopyBlock --> WorkAnchor["Render 'See what we do' link to #work"]
IntroGrid --> ValuesGrid["Render values grid"]
ValuesGrid --> Value1["Compassion first + Heart"]
ValuesGrid --> Value2["Care that heals + Stethoscope"]
ValuesGrid --> Value3["Safety always + ShieldCheck"]
Value3 --> End(["Section complete"])
```

**Diagram sources**
- [main.jsx:34](file://treat-on-street-website/src/main.jsx#L34)

## Detailed Component Analysis

### Section Wrapper and Kicker
- Wrapper class: `intro section-pad`
- Kicker class: `section-kicker`
- Purpose: Identify the section and provide the “01 / WHO WE ARE” label.

Behavior:
- The kicker uses consistent styling across sections.
- The section padding ensures vertical breathing room.

**Section sources**
- [main.jsx:34](file://treat-on-street-website/src/main.jsx#L34)
- [style.css:1](file://treat-on-street-website/src/style.css#L1)

### Trust Introduction Paragraphs
- Container class: `.intro-copy`
- Lead paragraph class: `.lead`
- Supporting paragraph: plain `<p>` within `.intro-copy`
- Mission statement: The trust’s purpose is expressed in the introductory copy beneath the heading.

Responsiveness:
- On smaller screens, the intro grid collapses to a single column.
- Lead text scales down slightly for readability.

**Section sources**
- [main.jsx:34](file://treat-on-street-website/src/main.jsx#L34)
- [style.css:1](file://treat-on-street-website/src/style.css#L1)

### Navigation Link to Work Section
- Anchor element: `<a href="#work" className="under-link">See what we do</a>`
- Class: `.under-link`
- Behavior: Smooth-scrolls to the Work section via the `#work` anchor.

Accessibility:
- The link text clearly indicates where the user will go.
- It is styled consistently with other text links.

**Section sources**
- [main.jsx:34](file://treat-on-street-website/src/main.jsx#L34)
- [style.css:1](file://treat-on-street-website/src/style.css#L1)

### Values Grid and Value Cards
- Grid container: `.values`
- Card element: `<article>`
- Icon container: `.value-icon`
- Icons:
  - Heart for Compassion first
  - Stethoscope for Care that heals
  - ShieldCheck for Safety always

Layout:
- Desktop: Three equal columns.
- Tablet/mobile: Single column; icons align beside headings using a nested grid.

Typography and spacing:
- Headings use Manrope with strong weight.
- Paragraphs use DM Sans with comfortable line height.
- Icons are circular and centered.

```mermaid
classDiagram
class ValuesGrid {
+display : "grid"
+columns : "repeat(3,1fr)"
+gap : "45px"
+borderTop : "1px solid"
+paddingTop : "38px"
}
class ValueCard {
+maxWidth : "270px"
+iconContainer : ".value-icon"
+heading : "h3"
+description : "p"
}
class Icons {
+Heart
+Stethoscope
+ShieldCheck
}
ValuesGrid --> ValueCard : "contains 3 cards"
ValueCard --> Icons : "renders icon"
```

**Diagram sources**
- [main.jsx:34](file://treat-on-street-website/src/main.jsx#L34)
- [style.css:1](file://treat-on-street-website/src/style.css#L1)

**Section sources**
- [main.jsx:34](file://treat-on-street-website/src/main.jsx#L34)
- [style.css:1](file://treat-on-street-website/src/style.css#L1)

### Responsive Design Considerations
Key breakpoints affecting the About section:

- Up to 900px:
  - Work grid changes to two columns.
  - Other sections adjust padding and spacing.

- Up to 680px:
  - Intro grid becomes single column.
  - Values grid becomes single column.
  - Value cards switch to a two-column internal grid: icon on the left, text on the right.
  - Typography scales down for smaller screens.

- Up to 380px:
  - Further reductions in work grid and gallery grids.
  - About section remains readable with adjusted spacing.

```mermaid
flowchart TD
Viewport["Viewport Width"] --> Large[">900px"]
Viewport --> Medium["<=900px"]
Viewport --> Small["<=680px"]
Viewport --> Tiny["<=380px"]
Large --> LayoutA["Intro grid: 2 cols<br/>Values grid: 3 cols"]
Medium --> LayoutB["Work grid: 2 cols<br/>Other adjustments"]
Small --> LayoutC["Intro grid: 1 col<br/>Values grid: 1 col<br/>Value cards: icon + text"]
Tiny --> LayoutD["Further reductions<br/>for very small screens"]
```

**Diagram sources**
- [style.css:3](file://treat-on-street-website/src/style.css#L3)
- [style.css:4](file://treat-on-street-website/src/style.css#L4)
- [style.css:5](file://treat-on-street-website/src/style.css#L5)

**Section sources**
- [style.css:3](file://treat-on-street-website/src/style.css#L3)
- [style.css:4](file://treat-on-street-website/src/style.css#L4)
- [style.css:5](file://treat-on-street-website/src/style.css#L5)

## Dependency Analysis
The About section depends on:

- React state and component rendering in `main.jsx`.
- Lucide React icons: Heart, Stethoscope, ShieldCheck.
- Global styles in `style.css` for layout, typography, and responsiveness.
- Tailwind CSS import at the top of `style.css`.

```mermaid
graph LR
MainJSX["main.jsx"] --> Icons["Lucide Icons<br/>Heart, Stethoscope, ShieldCheck"]
MainJSX --> Styles["style.css"]
Styles --> Tailwind["@import tailwindcss"]
MainJSX --> Sections["Sections<br/>hero, about, work, etc."]
```

**Diagram sources**
- [main.jsx:3](file://treat-on-street-website/src/main.jsx#L3)
- [style.css:1](file://treat-on-street-website/src/style.css#L1)

**Section sources**
- [main.jsx:3](file://treat-on-street-website/src/main.jsx#L3)
- [style.css:1](file://treat-on-street-website/src/style.css#L1)

## Performance Considerations
- The About section is lightweight: it contains only text, anchors, and three SVG icons.
- Icons are rendered inline via Lucide React, avoiding extra image assets.
- CSS is centralized in a single stylesheet, minimizing render-blocking concerns for this section.
- No heavy images or animations are present in the About section itself.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:

- Icons not appearing:
  - Ensure Lucide React icons are imported in `main.jsx`.
  - Verify that the icon names match those used in the About section.

- Links not scrolling to Work section:
  - Confirm the Work section has the correct anchor ID (`id="work"`).
  - Check that smooth scrolling is enabled in CSS.

- Layout breaks on mobile:
  - Review media queries in `style.css` for the 680px breakpoint.
  - Ensure the values grid switches to a single column and value cards adopt the icon-left/text-right layout.

- Content misalignment:
  - Inspect `.intro-grid` and `.values` grid definitions.
  - Validate that no external CSS overrides the intended layout.

**Section sources**
- [main.jsx:3](file://treat-on-street-website/src/main.jsx#L3)
- [style.css:3](file://treat-on-street-website/src/style.css#L3)
- [style.css:4](file://treat-on-street-website/src/style.css#L4)

## Conclusion
The About section clearly presents Treat on Street Trust’s identity, mission, and core values through a structured layout. The “WHO WE ARE” kicker introduces the section, the introductory copy states the mission, and the three value cards reinforce the trust’s commitment to compassion, healing care, and safety. The grid-based design scales gracefully across devices, and the navigation link guides users to learn more in the Work section.

[No sources needed since this section summarizes without analyzing specific files]