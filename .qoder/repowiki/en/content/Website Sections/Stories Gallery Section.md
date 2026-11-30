# Stories Gallery Section

<cite>
**Referenced Files in This Document**
- [main.jsx](file://treat-on-street-website/src/main.jsx)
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
This document explains the Stories Gallery section of the Treat on Street Trust website. It covers:
- The story strip with two main story documents
- The full gallery grid with six images
- Lightbox functionality for enlarged viewing
- Image labeling system
- Gallery array structure and lightbox state management
- Click handlers and accessibility features
- Editor note disclaimer and preservation of original materials without modification

The stories and gallery use original publication and activity-page photographs supplied by the trust, displayed as images so wording and details remain unchanged.

## Project Structure
The Stories Gallery section is implemented inside a single React application file. The relevant assets are imported from the project’s assets folder and rendered within the main component.

```mermaid
graph TB
App["App component<br/>main.jsx"] --> StoriesSection["Stories section<br/>story strip + editor note"]
App --> GallerySection["Gallery section<br/>gallery grid + caption"]
App --> Lightbox["Lightbox overlay<br/>enlarged image view"]
Assets["Supplied images<br/>reportCover, reportPage1..6"] --> StoriesSection
Assets --> GallerySection
```

**Diagram sources**
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

**Section sources**
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)
- [README.md:62-79](file://treat-on-street-website/README.md#L62-L79)

## Core Components
- Story strip: Two buttons representing the main story documents (original pages). Each button shows a thumbnail and opens the corresponding page in the lightbox.
- Gallery grid: A mapped list of gallery images with labels. Each item is a clickable button that opens the selected image in the lightbox.
- Lightbox: A modal-like overlay showing the selected image at a larger size, with a close control.
- Labels: An array of descriptive alt texts used for gallery items to improve accessibility and context.
- Disclaimer: An editor note clarifying that original supplied pages are shown without rewriting or inventing case details.

Key behaviors:
- Clicking a story document or gallery item sets the lightbox state to the selected image source.
- Clicking the lightbox background or its close button clears the lightbox state.
- All interactive elements are buttons with accessible labels where applicable.

**Section sources**
- [main.jsx:18-24](file://treat-on-street-website/src/main.jsx#L18-L24)
- [main.jsx:37-38](file://treat-on-street-website/src/main.jsx#L37-L38)
- [main.jsx:48](file://treat-on-street-website/src/main.jsx#L48)

## Architecture Overview
The Stories Gallery section follows a simple React state-driven pattern:
- State: `lightbox` holds the currently selected image URL or null when closed.
- Data: `gallery` array contains image sources; `galleryLabels` provides corresponding labels.
- UI: Story strip and gallery grid render buttons that update `lightbox`.
- Overlay: Lightbox renders conditionally based on `lightbox` state.

```mermaid
sequenceDiagram
participant User as "User"
participant Strip as "Story strip buttons"
participant Grid as "Gallery grid buttons"
participant App as "App component"
participant Lightbox as "Lightbox overlay"
User->>Strip : Click story document
Strip->>App : setLightbox(reportPage3)
App-->>Lightbox : Render with selected image
User->>Grid : Click gallery item
Grid->>App : setLightbox(selectedImage)
App-->>Lightbox : Render with selected image
User->>Lightbox : Click background or Close
Lightbox->>App : setLightbox(null)
App-->>Lightbox : Hide overlay
```

**Diagram sources**
- [main.jsx:18-24](file://treat-on-street-website/src/main.jsx#L18-L24)
- [main.jsx:37-38](file://treat-on-street-website/src/main.jsx#L37-L38)
- [main.jsx:48](file://treat-on-street-website/src/main.jsx#L48)

## Detailed Component Analysis

### Story Strip
- Purpose: Present two primary story documents from the trust’s supplied material.
- Behavior: Each button displays a thumbnail and triggers the lightbox with the corresponding page.
- Accessibility: Buttons include descriptive alt text for thumbnails and clear visual affordance.
- Editor note: A paragraph below the strip states that original supplied pages are shown without rewriting or inventing individual case details.

```mermaid
flowchart TD
Start(["Render story strip"]) --> Btn3["Button: View original story page"]
Btn3 --> Click3["onClick -> setLightbox(reportPage3)"]
Start --> Btn4["Button: View original activity page"]
Btn4 --> Click4["onClick -> setLightbox(reportPage4)"]
Click3 --> ShowLB3["Lightbox shows reportPage3"]
Click4 --> ShowLB4["Lightbox shows reportPage4"]
```

**Diagram sources**
- [main.jsx:37](file://treat-on-street-website/src/main.jsx#L37)

**Section sources**
- [main.jsx:37](file://treat-on-street-website/src/main.jsx#L37)

### Full Gallery Grid
- Purpose: Display six images from the trust’s supplied materials in a responsive grid.
- Data model:
  - `gallery`: Array of image sources.
  - `galleryLabels`: Array of descriptive labels aligned with each image.
- Rendering: Maps over `gallery`, creating a button per image with an `<img>` and label span.
- Interaction: Clicking any gallery item sets `lightbox` to that image source.
- Caption: A caption explains that these are original photographs supplied by the trust and invites users to select any image to view it larger.

```mermaid
flowchart TD
Init(["Initialize gallery arrays"]) --> Map["Map gallery items"]
Map --> Item["For each image src and index i"]
Item --> Button["Create button with img and label"]
Button --> ClickItem["onClick -> setLightbox(src)"]
ClickItem --> ShowLB["Lightbox shows selected image"]
```

**Diagram sources**
- [main.jsx:23-24](file://treat-on-street-website/src/main.jsx#L23-L24)
- [main.jsx:38](file://treat-on-street-website/src/main.jsx#L38)

**Section sources**
- [main.jsx:23-24](file://treat-on-street-website/src/main.jsx#L23-L24)
- [main.jsx:38](file://treat-on-street-website/src/main.jsx#L38)

### Lightbox Functionality
- State: `lightbox` stores the currently selected image URL or null.
- Open: Triggered by click handlers on story strip and gallery items.
- Close: Triggered by clicking the lightbox background or the close button.
- Content: Renders the selected image with an accessible alt description.

```mermaid
stateDiagram-v2
[*] --> Closed
Closed --> Open : "setLightbox(image)"
Open --> Closed : "setLightbox(null)"
```

**Diagram sources**
- [main.jsx:19](file://treat-on-street-website/src/main.jsx#L19)
- [main.jsx:48](file://treat-on-street-website/src/main.jsx#L48)

**Section sources**
- [main.jsx:19](file://treat-on-street-website/src/main.jsx#L19)
- [main.jsx:48](file://treat-on-street-website/src/main.jsx#L48)

### Image Labeling System
- Labels are provided via `galleryLabels`, ensuring each gallery image has a meaningful description.
- Alt attributes on thumbnails use these labels to support screen readers and improve accessibility.
- The lightbox image includes a generic but appropriate alt description for the enlarged view.

```mermaid
flowchart TD
Labels["galleryLabels[i]"] --> Alt["alt attribute on gallery thumbnails"]
Alt --> SR["Screen reader context"]
Labels --> Caption["Caption reinforces original materials"]
```

**Diagram sources**
- [main.jsx:23-24](file://treat-on-street-website/src/main.jsx#L23-L24)
- [main.jsx:38](file://treat-on-street-website/src/main.jsx#L38)
- [main.jsx:48](file://treat-on-street-website/src/main.jsx#L48)

**Section sources**
- [main.jsx:23-24](file://treat-on-street-website/src/main.jsx#L23-L24)
- [main.jsx:38](file://treat-on-street-website/src/main.jsx#L38)
- [main.jsx:48](file://treat-on-street-website/src/main.jsx#L48)

### Accessibility Features
- Interactive controls are native `<button>` elements, improving keyboard navigation and semantics.
- The menu toggle uses an explicit `aria-label` for clarity.
- Lightbox close button includes an `aria-label` to describe its action.
- Thumbnails and captions provide contextual information about original trust materials.

**Section sources**
- [main.jsx:29](file://treat-on-street-website/src/main.jsx#L29)
- [main.jsx:48](file://treat-on-street-website/src/main.jsx#L48)

### Editor Note Disclaimer and Preservation of Original Materials
- The editor note explicitly states that original supplied pages are shown without rewriting or inventing individual case details.
- The README confirms that story pages are displayed as original images rather than rewritten text, preserving wording and details.
- The gallery caption reiterates that images are original photographs supplied by the trust.

**Section sources**
- [main.jsx:37](file://treat-on-street-website/src/main.jsx#L37)
- [main.jsx:38](file://treat-on-street-website/src/main.jsx#L38)
- [README.md:75-79](file://treat-on-street-website/README.md#L75-L79)

## Dependency Analysis
The Stories Gallery section depends on:
- React state (`useState`) for lightbox behavior.
- Imported image assets for story pages and gallery items.
- Icon components for visual affordance (e.g., arrows), though they do not affect core logic.

```mermaid
graph LR
React["React useState"] --> App["App component"]
Images["Imported images<br/>reportCover, reportPage1..6"] --> App
Icons["Icon components"] --> App
App --> Stories["Stories section"]
App --> Gallery["Gallery section"]
App --> Lightbox["Lightbox overlay"]
```

**Diagram sources**
- [main.jsx:1-4](file://treat-on-street-website/src/main.jsx#L1-L4)
- [main.jsx:7-13](file://treat-on-street-website/src/main.jsx#L7-L13)
- [main.jsx:18-24](file://treat-on-street-website/src/main.jsx#L18-L24)
- [main.jsx:37-38](file://treat-on-street-website/src/main.jsx#L37-L38)
- [main.jsx:48](file://treat-on-street-website/src/main.jsx#L48)

**Section sources**
- [main.jsx:1-13](file://treat-on-street-website/src/main.jsx#L1-L13)
- [main.jsx:18-24](file://treat-on-street-website/src/main.jsx#L18-L24)
- [main.jsx:37-38](file://treat-on-street-website/src/main.jsx#L37-L38)
- [main.jsx:48](file://treat-on-street-website/src/main.jsx#L48)

## Performance Considerations
- The gallery maps a small fixed array of images, which is efficient for rendering.
- Lightbox toggling is O(1) state updates with minimal re-renders.
- No heavy computations or external API calls occur within this section.
- For very large galleries, consider lazy loading images and virtualization, but current usage is lightweight.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Lightbox does not open:
  - Verify that `lightbox` state is being set by click handlers on story strip and gallery items.
  - Ensure the selected image source exists and loads correctly.
- Missing labels:
  - Confirm `galleryLabels` length matches `gallery` length.
  - Check that alt attributes are bound to `galleryLabels[i]`.
- Accessibility issues:
  - Ensure interactive elements remain `<button>` tags.
  - Verify `aria-label` attributes on close controls and menu toggle.

**Section sources**
- [main.jsx:19](file://treat-on-street-website/src/main.jsx#L19)
- [main.jsx:23-24](file://treat-on-street-website/src/main.jsx#L23-L24)
- [main.jsx:37-38](file://treat-on-street-website/src/main.jsx#L37-L38)
- [main.jsx:48](file://treat-on-street-website/src/main.jsx#L48)

## Conclusion
The Stories Gallery section presents real materials shared by Treat on Street Trust through a story strip and a full gallery grid. It preserves original content by displaying supplied images without rewriting text. The lightbox provides an enlarged view with straightforward state management, while labels and alt attributes enhance accessibility. The editor note and captions reinforce the integrity and provenance of the materials.

[No sources needed since this section summarizes without analyzing specific files]