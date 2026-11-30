# Hero Section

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
This document explains the hero section of the Treat on Street Trust website. It covers the visual layout, trust introduction, mission statement, call-to-action buttons, impact statistics, and the hero image with its care stamp overlay. It also documents responsive design patterns, CSS classes, background styling, typography hierarchy, and user interaction flows.

The hero is the first content section after the top bar and navigation. It introduces the trust’s purpose, highlights a key rescue statistic, and directs users toward donation and mission discovery.

**Section sources**
- [README.md:28-42](file://treat-on-street-website/README.md#L28-L42)

## Project Structure
The hero lives inside the main React application component and is styled by the project’s global stylesheet. The relevant files are:

- `src/main.jsx`: Renders the full single-page site, including the hero section markup.
- `src/style.css`: Defines the visual system, including the `.hero`, `.hero-content`, `.hero-actions`, and `.hero-proof` styles.
- `README.md`: Describes the pages and sections included, confirming that the home page includes the hero and NGO introduction.

```mermaid
graph TB
App["App component<br/>Renders all sections"] --> Hero["Hero section<br/>id='home'"]
Hero --> Content["Hero content<br/>Trust intro + mission + actions"]
Hero --> Image["Hero image<br/>Publication cover + overlays"]
App --> Styles["Global styles<br/>.hero, .hero-content,<br/>.hero-actions, .hero-proof"]
```

**Diagram sources**
- [main.jsx:25-33](file://treat-on-street-website/src/main.jsx#L25-L33)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [main.jsx:25-33](file://treat-on-street-website/src/main.jsx#L25-L33)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)
- [README.md:28-42](file://treat-on-street-website/README.md#L28-L42)

## Core Components
The hero is composed of four primary areas:

| Area | Purpose | Key Classes |
|---|---|---|
| Background layer | Provides a two-tone background split behind the content and image | `.hero`, `.hero-bg` |
| Text content | Displays the trust introduction, mission statement, and calls to action | `.hero-content`, `.eyebrow`, `.hero-actions` |
| Impact proof | Shows “13,000+ animals rescued” and mission framing | `.hero-proof` |
| Hero image | Displays the supplied publication cover with note and care stamp overlays | `.hero-image`, `.image-note`, `.round-stamp` |

### Visual Layout
- The hero uses a two-column grid: text content on the left and the hero image on the right.
- A background panel occupies the right half to visually separate the image area.
- The hero image shows the organisation’s publication cover shared by the trust.
- An informational note floats near the bottom-left of the image.
- A circular “CARE FOR ALL” stamp rotates slightly over the top-right corner of the image.

### Trust Introduction and Mission Statement
- The eyebrow label reads “RESCUE. HEAL. PROTECT.”
- The main heading states the mission: “Small acts of kindness. Lives changed forever.”
- The paragraph explains that the trust rescues injured street animals, helps them heal, and provides safe care and love.

### Call-to-Action Buttons
- Primary button: “Help an animal”, linking to the donation section.
- Secondary link: “Discover our mission”, linking to the about section.

### Impact Statistics
- The proof block displays “13,000+ animals rescued so far”.
- It also frames the trust’s mission as “compassion without limits”.

### Hero Image and Overlays
- The image is the original publication cover supplied by the trust.
- The note says “Be their second chance” with supporting copy.
- The round stamp contains “CARE FOR ALL” and a paw icon.

**Section sources**
- [main.jsx:32](file://treat-on-street-website/src/main.jsx#L32)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Architecture Overview
The hero is rendered as part of the root application component. Its structure follows a clear separation between content, actions, proof, and imagery.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant React as "React App"
participant Hero as "Hero Section"
participant Styles as "CSS Styles"
Browser->>React : Load index and render App
React->>Hero : Render #home section
Hero->>Styles : Apply .hero layout and background
Hero->>Hero : Display trust intro and mission
Hero->>Hero : Show donation and mission links
Hero->>Hero : Show impact proof
Hero->>Hero : Render image with overlays
Browser-->>React : User clicks CTA or scrolls
```

**Diagram sources**
- [main.jsx:25-33](file://treat-on-street-website/src/main.jsx#L25-L33)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Detailed Component Analysis

### Hero Container and Background
- The container sets minimum height, padding, grid layout, and a light background color.
- The background panel fills the right side using absolute positioning and inset values.
- The layout aligns content and image vertically and separates them with gap spacing.

Key responsibilities:
- Establish the hero viewport height.
- Provide a subtle background contrast for the image column.
- Keep both columns aligned at the center.

**Section sources**
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

### Typography Hierarchy
- Eyebrow label uses small uppercase lettering with accent color.
- Main heading uses a large responsive clamp-based size and strong weight.
- Emphasized words use an accent color for emotional emphasis.
- Body copy is readable, medium-weight, and constrained in width.

Typography goals:
- Create clear visual hierarchy from eyebrow to headline to body.
- Use accent colors to highlight mission-critical phrases.
- Ensure readability across screen sizes.

**Section sources**
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

### Hero Actions
- The primary action is a dark button linking to donations.
- The secondary action is a text link linking to the about section.
- Both include icons for visual clarity.

Interaction flow:
- Clicking “Help an animal” navigates to the donation section.
- Clicking “Discover our mission” navigates to the about section.

```mermaid
flowchart TD
Start["User sees hero"] --> Choose{"Choose action"}
Choose --> Donate["Click 'Help an animal'"]
Choose --> Mission["Click 'Discover our mission'"]
Donate --> DonateSection["Scroll to donation section"]
Mission --> AboutSection["Scroll to about section"]
```

**Diagram sources**
- [main.jsx:32](file://treat-on-street-website/src/main.jsx#L32)

**Section sources**
- [main.jsx:32](file://treat-on-street-website/src/main.jsx#L32)

### Hero Proof (Impact Statistics)
- Displays the number of animals rescued.
- Includes a divider separating the rescue count from the mission statement.
- Uses compact labels and smaller supporting text.

Purpose:
- Build trust through a concrete impact figure.
- Reinforce the mission message alongside the statistic.

**Section sources**
- [main.jsx:32](file://treat-on-street-website/src/main.jsx#L32)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

### Hero Image and Overlays
- The image is the supplied publication cover.
- The note card appears near the lower-left edge of the image.
- The round stamp appears near the upper-right edge and is rotated slightly.

Accessibility considerations:
- The image has descriptive alt text identifying it as the trust’s publication cover.
- The note and stamp provide contextual reinforcement rather than critical information.

**Section sources**
- [main.jsx:32](file://treat-on-street-website/src/main.jsx#L32)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

### Responsive Behavior
At larger screens:
- Two-column grid layout with distinct content and image areas.
- Larger heading sizes and generous spacing.

At medium screens:
- Reduced hero height and image height.
- Adjusted padding and grid gaps.

At small screens:
- Hero switches to a vertical stack.
- Background panel moves below the content.
- Heading size scales down.
- Action buttons wrap and adjust spacing.
- Image becomes narrower and centered.
- Note and stamp positions adjust for mobile.

```mermaid
flowchart TD
Desktop["Desktop layout<br/>Two-column grid"] --> Tablet["Tablet layout<br/>Reduced heights and gaps"]
Tablet --> Mobile["Mobile layout<br/>Vertical stack"]
Mobile --> Adjustments["Adjusted note/stamp<br/>Smaller headings<br/>Wrapped actions"]
```

**Diagram sources**
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Dependency Analysis
The hero depends on:

- React rendering: The hero markup is part of the root component.
- Icons: Lucide icons are used for paw prints, hearts, arrows, and other decorative elements.
- Assets: The hero image uses the supplied publication cover asset.
- Global styles: All visual behavior comes from the global stylesheet.

```mermaid
graph LR
MainJSX["main.jsx"] --> HeroMarkup["Hero JSX"]
MainJSX --> Icons["Lucide icons"]
MainJSX --> Assets["Publication cover image"]
HeroMarkup --> CSS["style.css"]
CSS --> HeroStyles[".hero, .hero-content,<br/>.hero-actions, .hero-proof"]
```

**Diagram sources**
- [main.jsx:1-12](file://treat-on-street-website/src/main.jsx#L1-L12)
- [main.jsx:32](file://treat-on-street-website/src/main.jsx#L32)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [main.jsx:1-12](file://treat-on-street-website/src/main.jsx#L1-L12)
- [main.jsx:32](file://treat-on-street-website/src/main.jsx#L32)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Performance Considerations
- The hero image is a static asset; ensure it is optimized for web delivery.
- Avoid heavy animations in the hero to keep initial load fast.
- Use responsive images if multiple resolutions are needed in future updates.
- Keep the hero markup minimal to reduce re-renders.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and checks:

| Issue | Likely Cause | Resolution |
|---|---|---|
| Hero background does not fill the right side | Incorrect background positioning or missing `.hero-bg` | Verify `.hero-bg` exists and uses correct inset values |
| Image overlaps incorrectly on mobile | Mobile breakpoint not applied | Check media queries for `.hero-image` and `.hero-bg` |
| Mission heading too large or too small | Clamp sizing or font scaling issue | Inspect heading size rules and breakpoints |
| CTA links do not scroll correctly | Missing anchor targets | Confirm `#donate` and `#about` sections exist |
| Note or stamp not visible | Z-index or positioning conflict | Check overlay positioning and z-index layers |
| Alt text missing or incorrect | Image element misconfigured | Update alt text to describe the publication cover |

**Section sources**
- [main.jsx:32](file://treat-on-street-website/src/main.jsx#L32)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Conclusion
The hero section clearly communicates the Treat on Street Trust’s mission, showcases verified impact, and guides users toward donation and mission discovery. Its layout combines a structured two-column grid with responsive stacking, accessible copy, and meaningful visual accents such as the care stamp and impact proof. The implementation relies on straightforward React markup and a focused global stylesheet, making it easy to maintain and extend.

[No sources needed since this section summarizes without analyzing specific files]