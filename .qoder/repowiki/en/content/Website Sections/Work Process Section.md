# Work Process Section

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
This document explains the work process section that presents the rescue methodology as a four-step journey: Rescue & relief, Treatment & healing, Safe care & shelter, and Community & awareness. It covers the numbered workflow cards, their icons, arrow indicators, heading structure, grid layout, card styling, hover effects, and how this section connects to the overall rescue narrative on the page.

The work process is part of a single-page React website built with Vite and Tailwind CSS, where the visual system is extended through custom CSS. The section uses Lucide icons for the workflow steps and follows a consistent section-kicker and heading pattern used across the site.

**Section sources**
- [README.md:28-43](file://treat-on-street-website/README.md#L28-L43)
- [main.jsx:1-5](file://treat-on-street-website/src/main.jsx#L1-L5)

## Project Structure
The work process section lives inside the main React application component and is styled by the global stylesheet. The relevant implementation is concentrated in two files:

- `src/main.jsx`: Contains the React component tree, including the work section markup and icon imports.
- `src/style.css`: Contains the responsive grid, card styles, hover transitions, and typography rules applied to the work section.

```mermaid
graph TB
App["App component<br/>React entry point"] --> WorkSection["Work section JSX<br/>Numbered workflow cards"]
WorkSection --> Icons["Lucide icons<br/>PawPrint, Syringe, House, HandHeart"]
WorkSection --> Styles["CSS classes<br/>.work-section, .work-grid, .work-card"]
Styles --> Layout["Grid + hover + spacing"]
```

**Diagram sources**
- [main.jsx:3-35](file://treat-on-street-website/src/main.jsx#L3-L35)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [main.jsx:18-35](file://treat-on-street-website/src/main.jsx#L18-L35)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Core Components
The work process section is composed of:

- A section wrapper with a light background.
- A section kicker labeled “02 / HOW WE HELP”.
- A section heading block containing a large title and a short explanatory paragraph.
- A four-column grid of workflow cards.
- Each card contains:
  - A step number.
  - An icon container.
  - A step title.
  - A short description.
  - A directional arrow indicator.

The first card is visually emphasized as a feature card, while the remaining three follow the standard card style.

Key responsibilities:
- Communicate the rescue methodology clearly.
- Use icons to reinforce each step’s meaning.
- Provide subtle motion feedback on hover.
- Maintain consistency with other sections using the same heading and kicker conventions.

**Section sources**
- [main.jsx:35](file://treat-on-street-website/src/main.jsx#L35)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Architecture Overview
At a high level, the work process section is a presentation-only UI component embedded in the main app shell. It does not manage state or perform data operations; it renders static content and relies on CSS for layout and interaction.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant React as "React App"
participant Work as "Work Section"
participant CSS as "Stylesheet"
Browser->>React : Render App
React->>Work : Render work section
Work->>CSS : Apply section, grid, and card styles
CSS-->>Browser : Visual layout and hover effects
Browser-->>User : Four-step rescue methodology
```

[No diagram sources needed since this diagram shows conceptual rendering flow rather than specific code mappings]

## Detailed Component Analysis

### Section Heading Structure
The section uses a consistent heading hierarchy:

- Section kicker: “02 / HOW WE HELP”
- Main heading: “From the streets to safer tomorrows.”
- Supporting paragraph explaining the journey and community involvement.

This structure aligns with the site’s broader section pattern, where each major area begins with a numeric kicker followed by a headline and supporting text.

```mermaid
flowchart TD
Kicker["Section Kicker<br/>02 / HOW WE HELP"] --> Heading["Main Heading<br/>From the streets to safer tomorrows."]
Heading --> Paragraph["Supporting Paragraph<br/>Every rescue is a journey..."]
```

**Diagram sources**
- [main.jsx:35](file://treat-on-street-website/src/main.jsx#L35)

**Section sources**
- [main.jsx:35](file://treat-on-street-website/src/main.jsx#L35)

### Workflow Cards and Icons
Each workflow card represents one stage of the rescue methodology:

| Step | Icon | Title | Purpose |
|---|---|---|---|
| 01 | PawPrint | Rescue & relief | Responding to animals in distress and moving them away from unsafe street situations. |
| 02 | Syringe | Treatment & healing | Providing medical attention and recovery support for injured or sick animals. |
| 03 | House | Safe care & shelter | Offering nourishment, comfort, and a safer environment during recovery. |
| 04 | HandHeart | Community & awareness | Encouraging people to notice, care for, and take action for animals who cannot ask for help. |

The icons are imported from Lucide and rendered inside a circular icon container. The first card is marked as a feature card to emphasize the starting point of the rescue journey.

```mermaid
classDiagram
class WorkCard {
+number
+icon
+title
+description
+arrowIndicator
}
class PawPrint
class Syringe
class House
class HandHeart
WorkCard --> PawPrint : "Step 01"
WorkCard --> Syringe : "Step 02"
WorkCard --> House : "Step 03"
WorkCard --> HandHeart : "Step 04"
```

**Diagram sources**
- [main.jsx:3](file://treat-on-street-website/src/main.jsx#L3)
- [main.jsx:35](file://treat-on-street-website/src/main.jsx#L35)

**Section sources**
- [main.jsx:3](file://treat-on-street-website/src/main.jsx#L3)
- [main.jsx:35](file://treat-on-street-website/src/main.jsx#L35)

### Grid Layout Implementation
The work process uses a CSS Grid layout with four equal columns on desktop. On smaller screens, it adapts to two columns and then to a single column on very small devices.

Key layout properties:
- `.work-grid` defines a four-column grid with consistent gaps.
- `.work-card` sets minimum height, padding, background color, and relative positioning.
- Media queries adjust the grid to two columns at medium breakpoints and one column at small breakpoints.

```mermaid
flowchart TD
Start(["Desktop viewport"]) --> FourCols["Four-column grid<br/>.work-grid"]
FourCols --> Cards["Four cards<br/>.work-card"]
Cards --> Hover["Hover effect<br/>translateY + background change"]
Start --> Tablet["Tablet viewport"]
Tablet --> TwoCols["Two-column grid"]
Start --> Mobile["Mobile viewport"]
Mobile --> OneCol["Single-column grid"]
```

**Diagram sources**
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

### Card Styling and Hover Effects
Each card has a light background, rounded icon container, and a directional arrow positioned at the bottom-right corner. On hover:

- The card lifts slightly using a vertical transform.
- The background becomes lighter to indicate interactivity.
- The transition duration provides smooth feedback.

The first card additionally uses a distinct background to highlight the initial rescue step.

```mermaid
flowchart TD
Default["Default card state<br/>Background + padding + icon"] --> HoverState["Hover state<br/>Translate Y + lighter background"]
HoverState --> Arrow["Arrow indicator<br/>Bottom-right position"]
Default --> FeatureCard["Feature card<br/>Distinct background for step 01"]
```

**Diagram sources**
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

### Connection to the Overall Rescue Narrative
The work process section bridges the trust’s introduction and its impact story. It appears after the “Who we are” section and before the impact counter and real stories. The section reinforces the rescue narrative introduced in the hero and ticker, translating mission statements into actionable steps.

Narrative flow:
- Hero introduces compassion and rescue.
- Ticker emphasizes rescue, recover, rehabilitate, rehoming, and repeat.
- About section establishes values and purpose.
- Work section details the four-step methodology.
- Impact section quantifies rescues and emotional outcomes.
- Stories and gallery provide documentary evidence.

```mermaid
flowchart LR
Hero["Hero: Compassion + Rescue"] --> Ticker["Ticker: Rescue → Recover → Rehabilitate → Rehoming"]
Ticker --> About["About: Values + Mission"]
About --> Work["Work Process: Four-Step Methodology"]
Work --> Impact["Impact: Rescues + Lives Changed"]
Impact --> Stories["Stories + Gallery: Evidence"]
```

[No diagram sources needed since this diagram shows conceptual narrative flow rather than specific code mappings]

**Section sources**
- [main.jsx:32-37](file://treat-on-street-website/src/main.jsx#L32-L37)

## Dependency Analysis
The work process section depends on:

- React components and JSX structure defined in `main.jsx`.
- Lucide icons imported and used within the card elements.
- Global CSS classes defined in `style.css` for layout, spacing, typography, and hover behavior.

There are no runtime data dependencies or state management tied specifically to this section. Its behavior is purely presentational.

```mermaid
graph TB
MainJSX["main.jsx<br/>Work section JSX"] --> Lucide["Lucide icons<br/>PawPrint, Syringe, House, HandHeart"]
MainJSX --> StyleCSS["style.css<br/>.work-section, .work-grid, .work-card"]
StyleCSS --> Responsive["Media queries<br/>Responsive grid"]
```

**Diagram sources**
- [main.jsx:3](file://treat-on-street-website/src/main.jsx#L3)
- [main.jsx:35](file://treat-on-street-website/src/main.jsx#L35)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [main.jsx:3](file://treat-on-street-website/src/main.jsx#L3)
- [main.jsx:35](file://treat-on-street-website/src/main.jsx#L35)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Performance Considerations
- The section is lightweight and contains only static JSX and CSS.
- No JavaScript logic runs when users interact with the cards beyond CSS hover effects.
- Icon rendering is handled by Lucide, which is efficient for simple SVG icons.
- Responsive breakpoints ensure reasonable layout performance across devices.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:

- Icons not appearing:
  - Ensure Lucide icons are imported correctly in the main component file.
  - Verify that the icon names match the imported symbols.

- Grid not displaying four columns:
  - Check that `.work-grid` is applied to the correct container.
  - Confirm that media queries are not overriding the default four-column layout unintentionally.

- Hover effect not visible:
  - Ensure `.work-card` has the hover transition and transform rules applied.
  - Verify that no other CSS rule overrides the hover background or transform.

- First card not highlighted:
  - Confirm that the feature card class is applied to the first card element.

**Section sources**
- [main.jsx:3](file://treat-on-street-website/src/main.jsx#L3)
- [main.jsx:35](file://treat-on-street-website/src/main.jsx#L35)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Conclusion
The work process section clearly communicates the rescue methodology through a structured four-step workflow. It combines concise copy, meaningful icons, and responsive grid styling to guide users through the trust’s approach to animal welfare. The section fits naturally into the broader narrative, connecting mission, action, impact, and evidence while maintaining a consistent visual language across the site.

[No sources needed since this section summarizes without analyzing specific files]