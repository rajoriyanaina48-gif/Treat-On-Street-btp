# Impact Counter Section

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
This document explains the impact counter section that showcases “13,000+ rescues.” It covers the visual layout, supporting copy, call-to-action for donations, footer-style trust information, CSS classes such as `impact-section`, `impact-number`, and `impact-copy`, responsive behavior, and the photo caption system. It also describes how this section reinforces the trust’s credibility and real-world impact.

## Project Structure
The website is a React application built with Vite and Tailwind CSS, plus custom CSS for the premium visual system. The impact section is rendered inside the main React component and styled by the global stylesheet.

```mermaid
graph TB
App["React App<br/>src/main.jsx"] --> ImpactSection["Impact Section JSX<br/>section id='impact'"]
ImpactSection --> Photo["Impact Photo<br/>reportPage3 image"]
ImpactSection --> Copy["Impact Copy<br/>heading, number, CTA, footer info"]
App --> Styles["Global Styles<br/>src/style.css"]
Styles --> ImpactCSS[".impact-section<br/>.impact-number<br/>.impact-copy<br/>.photo-caption"]
```

**Diagram sources**
- [main.jsx:36-36](file://treat-on-street-website/src/main.jsx#L36-L36)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [README.md:1-80](file://treat-on-street-website/README.md#L1-L80)
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

## Core Components
The impact counter section is a two-column layout:
- Left column: an image from the trust’s shared material with a photo caption.
- Right column: supporting text, a large impact number, a headline, explanatory copy, a donation call-to-action button, and a footer row showing the rescue count and location.

Key responsibilities:
- Display the trust’s supplied evidence (image and caption).
- Emphasize the scale of impact with a large numeric display.
- Connect visitors to the donation section through a clear call-to-action.
- Reinforce trust origin and geographic context in the footer row.

**Section sources**
- [main.jsx:36-36](file://treat-on-street-website/src/main.jsx#L36-L36)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Architecture Overview
The impact section is part of the single-page app flow. Users scroll from the hero and mission sections into the impact section, where they see proof of scale and are guided toward donation.

```mermaid
sequenceDiagram
participant User as "Visitor"
participant Page as "App Shell<br/>src/main.jsx"
participant Impact as "Impact Section<br/>id='impact'"
participant Donate as "Donate Section<br/>id='donate'"
User->>Page : Scroll or click navigation
Page->>Impact : Render impact section
Impact-->>User : Show photo, caption, impact number, copy, CTA
User->>Impact : Click "Be part of the next rescue"
Impact->>Donate : Anchor link to donate section
Donate-->>User : UPI details, QR code, copy button
```

**Diagram sources**
- [main.jsx:36-36](file://treat-on-street-website/src/main.jsx#L36-L36)
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)

## Detailed Component Analysis

### Visual Layout and Content
- Two-column grid:
  - Image area with a caption overlay.
  - Copy area with section kicker, impact number, headline, paragraph, donation CTA, and footer row.
- The impact number is visually dominant and uses a large font size with a highlighted plus sign.
- The donation CTA links directly to the donation section.
- The footer row shows:
  - A line indicating “13,000+ rescues shared by the trust.”
  - Location text “BHARATPUR, RAJASTHAN.”

```mermaid
flowchart TD
Start(["Impact Section Entry"]) --> Photo["Photo Column<br/>Image + Caption"]
Start --> CopyCol["Copy Column<br/>Kicker + Number + Heading + Paragraph + CTA + Footer Row"]
Photo --> Caption["Caption: 'Real material shared by Treat on Street Trust.'"]
CopyCol --> Number["Large Impact Number<br/>13,000+"]
CopyCol --> Headline["Headline: 'Rescues. Real lives.<br/>A reason to keep going.'"]
CopyCol --> Body["Paragraph about meaning of numbers"]
CopyCol --> CTA["CTA Button: 'Be part of the next rescue'"]
CopyCol --> FooterRow["Footer Row:<br/>Rescue count + Location"]
CTA --> DonateAnchor["Link to #donate"]
```

**Diagram sources**
- [main.jsx:36-36](file://treat-on-street-website/src/main.jsx#L36-L36)

**Section sources**
- [main.jsx:36-36](file://treat-on-street-website/src/main.jsx#L36-L36)

### CSS Classes and Styling
- `.impact-section`
  - Defines the two-column grid layout and dark background color scheme.
- `.impact-photo`
  - Holds the image and positions the caption overlay at the bottom-left.
- `.photo-caption`
  - Displays the caption over the image with contrasting background and typography.
- `.impact-copy`
  - Contains the textual content, padding, and alignment within the right column.
- `.impact-number`
  - Renders the large numeric display with responsive sizing and accent color for the plus sign.
- `.impact-foot`
  - Shows the footer row with rescue count and location, separated by a top border.

Responsive adjustments:
- On smaller screens, the grid collapses to a single column.
- Padding and spacing adjust for readability.
- The photo height and caption positioning adapt to mobile viewports.

```mermaid
classDiagram
class ImpactSection {
"+Two-column grid layout"
"+Dark theme background"
}
class ImpactPhoto {
"+Image container"
"+Caption overlay"
}
class ImpactCopy {
"+Section kicker"
"+Heading and paragraph"
"+Donation CTA"
"+Footer row"
}
class ImpactNumber {
"+Large responsive number"
"+Accent-colored plus sign"
}
class PhotoCaption {
"+Overlay caption"
"+Contrast styling"
}
ImpactSection --> ImpactPhoto : "contains"
ImpactSection --> ImpactCopy : "contains"
ImpactCopy --> ImpactNumber : "displays"
ImpactPhoto --> PhotoCaption : "overlays"
```

**Diagram sources**
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

### Responsive Design Patterns
- Grid switches from two columns to one column on narrow viewports.
- Padding reduces to maintain comfortable reading width.
- Photo minimum height adjusts to fit mobile screens.
- Footer row stacks vertically on small screens.

```mermaid
flowchart TD
Viewport["Viewport Width"] --> Desktop{"Desktop / Tablet"}
Viewport --> Mobile{"Mobile"}
Desktop --> TwoCols["Two-column layout<br/>impact-section"]
Mobile --> OneCol["Single-column layout<br/>stacked photo and copy"]
TwoCols --> DesktopStyles["Standard padding and heights"]
OneCol --> MobileStyles["Reduced padding,<br/>adjusted photo height,<br/>vertical footer row"]
```

**Diagram sources**
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

### Photo Caption System
- The image in the impact section includes a caption element positioned over the photo.
- The caption states that the material is real and shared by the trust, reinforcing authenticity.
- The same source image is reused elsewhere in the site’s gallery and story pages, maintaining consistency.

```mermaid
sequenceDiagram
participant Renderer as "React Renderer"
participant Image as "Impact Photo Image"
participant Caption as "Photo Caption"
Renderer->>Image : Load reportPage3
Renderer->>Caption : Render overlay caption
Caption-->>Renderer : Display "Real material shared by Treat on Street Trust."
```

**Diagram sources**
- [main.jsx:36-36](file://treat-on-street-website/src/main.jsx#L36-L36)

**Section sources**
- [main.jsx:36-36](file://treat-on-street-website/src/main.jsx#L36-L36)

### Call-to-Action and Donation Flow
- The CTA button “Be part of the next rescue” links to the donation section.
- The donation section provides UPI details, a copy button, and a QR code card.
- This flow encourages immediate action after users absorb the impact narrative.

```mermaid
sequenceDiagram
participant Visitor as "Visitor"
participant Impact as "Impact Section"
participant Donate as "Donate Section"
Visitor->>Impact : Click CTA
Impact->>Donate : Navigate to #donate
Donate-->>Visitor : Show UPI ID, copy button, QR card
```

**Diagram sources**
- [main.jsx:36-36](file://treat-on-street-website/src/main.jsx#L36-L36)
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)

**Section sources**
- [main.jsx:36-36](file://treat-on-street-website/src/main.jsx#L36-L36)
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)

### Credibility and Impact Reinforcement
- The section uses real material supplied by the trust, including images and captions.
- The prominent “13,000+” number communicates scale.
- The footer row reiterates the rescue count and location, anchoring the trust’s identity and geography.
- The narrative emphasizes that each number represents a life helped, aligning emotional appeal with measurable outcomes.

**Section sources**
- [main.jsx:36-36](file://treat-on-street-website/src/main.jsx#L36-L36)
- [README.md:50-60](file://treat-on-street-website/README.md#L50-L60)

## Dependency Analysis
- The impact section depends on:
  - The React component structure in `main.jsx`.
  - Global styles in `style.css`.
  - Supplied asset `reportPage3` for the photo.
- Navigation anchors connect the impact section to the donation section.

```mermaid
graph LR
MainJSX["src/main.jsx"] --> ImpactNode["Impact Section Node"]
StyleCSS["src/style.css"] --> ImpactStyles["Impact Styles"]
Assets["Assets<br/>reportPage3"] --> ImpactNode
ImpactNode --> DonateAnchor["Anchor to #donate"]
```

**Diagram sources**
- [main.jsx:36-36](file://treat-on-street-website/src/main.jsx#L36-L36)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [main.jsx:36-36](file://treat-on-street-website/src/main.jsx#L36-L36)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Performance Considerations
- The impact section is static content; performance concerns are minimal.
- Ensure the supplied image (`reportPage3`) is optimized for web delivery to avoid layout shifts and slow loading.
- Avoid adding heavy animations to the impact number or photo to preserve smooth scrolling and interaction.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- If the photo does not appear:
  - Verify that the asset path for `reportPage3` is correct and the file exists in the assets folder.
- If the caption is misaligned:
  - Check `.impact-photo` and `.photo-caption` styles for positioning rules.
- If the layout breaks on mobile:
  - Review media queries affecting `.impact-section`, `.impact-photo`, and `.impact-copy`.
- If the CTA does not navigate to donations:
  - Confirm the anchor link points to `#donate` and that the donation section exists.

**Section sources**
- [main.jsx:36-36](file://treat-on-street-website/src/main.jsx#L36-L36)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Conclusion
The impact counter section effectively communicates the trust’s scale and credibility through a strong visual hierarchy, authentic imagery, and clear calls to action. The large “13,000+” display, supportive copy, donation CTA, and footer information work together to reinforce trustworthiness and motivate visitor engagement. Responsive design ensures the message remains accessible across devices, while the photo caption system preserves the provenance of supplied materials.

[No sources needed since this section summarizes without analyzing specific files]