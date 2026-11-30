# Image Gallery and Lightbox

<cite>
**Referenced Files in This Document**
- [main.jsx](file://treat-on-street-website/src/main.jsx)
- [vite.config.js](file://treat-on-street-website/vite.config.js)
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
8. [Accessibility and Keyboard Navigation](#accessibility-and-keyboard-navigation)
9. [Responsive Behavior and Touch Compatibility](#responsive-behavior-and-touch-compatibility)
10. [Troubleshooting Guide](#troubleshooting-guide)
11. [Conclusion](#conclusion)

## Introduction
This document explains the image gallery and lightbox functionality implemented in the Treat on Street Trust website. It covers how images are imported, stored in a real stories data array, rendered into a responsive grid using Tailwind CSS classes, and opened in a modal lightbox with click handlers and state management. It also documents accessibility considerations such as alt text, keyboard navigation support, and responsive behavior across screen sizes and touch devices.

The implementation is contained in a single React application entry file and uses Vite with Tailwind CSS v4 for styling and build configuration.

**Section sources**
- [README.md:1-43](file://treat-on-street-website/README.md#L1-L43)
- [README.md:62-72](file://treat-on-street-website/README.md#L62-L72)

## Project Structure
At a high level, the relevant parts of the project are:

- `src/main.jsx`: The React application that imports assets, defines the gallery data array, renders the gallery grid, and implements the lightbox modal.
- `vite.config.js`: Vite configuration enabling React and Tailwind CSS.
- `src/assets/`: Contains the original publication cover and story/activity pages used by the gallery and stories sections.
- `index.html` and `style.css`: Entry HTML and custom styles (Tailwind import and visual system).

```mermaid
graph TB
A["src/main.jsx"] --> B["src/assets/* images"]
A --> C["Lightbox Modal"]
A --> D["Gallery Grid"]
E["vite.config.js"] --> A
F["index.html"] --> A
G["style.css"] --> A
```

**Diagram sources**
- [main.jsx:1-14](file://treat-on-street-website/src/main.jsx#L1-L14)
- [main.jsx:23-25](file://treat-on-street-website/src/main.jsx#L23-L25)
- [main.jsx:38-48](file://treat-on-street-website/src/main.jsx#L38-L48)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)

**Section sources**
- [main.jsx:1-14](file://treat-on-street-website/src/main.jsx#L1-L14)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)
- [README.md:62-72](file://treat-on-street-website/README.md#L62-L72)

## Core Components
The gallery and lightbox are implemented inside the main App component:

- Real stories data array:
  - `gallery`: an array of imported image paths.
  - `galleryLabels`: an array of descriptive labels aligned with each image.
- Gallery rendering:
  - Maps over `gallery` to render buttons containing images and labels.
  - Uses Tailwind utility classes via the `gallery-grid` container and `gallery-item` elements.
- Lightbox modal:
  - State variable `lightbox` holds the currently selected image path or null when closed.
  - Clicking a gallery item sets `lightbox` to that image.
  - Clicking the backdrop closes the lightbox.
  - A close button allows explicit dismissal.

Key responsibilities:
- Data ownership: `gallery` and `galleryLabels`.
- Rendering: `.map()` loop for grid items.
- Interaction: `onClick` handlers for opening and closing the lightbox.
- Accessibility: `alt` attributes on all images and an `aria-label` on the close button.

**Section sources**
- [main.jsx:18-25](file://treat-on-street-website/src/main.jsx#L18-L25)
- [main.jsx:38-48](file://treat-on-street-website/src/main.jsx#L38-L48)

## Architecture Overview
The gallery-lightbox flow is straightforward:

```mermaid
sequenceDiagram
participant User as "User"
participant Gallery as "Gallery Grid"
participant State as "React State"
participant Lightbox as "Lightbox Modal"
User->>Gallery : "Click gallery image"
Gallery->>State : "setLightbox(imagePath)"
State-->>Lightbox : "Render modal with selected image"
User->>Lightbox : "Click backdrop or Close button"
Lightbox->>State : "setLightbox(null)"
State-->>Lightbox : "Close modal"
```

**Diagram sources**
- [main.jsx:23-25](file://treat-on-street-website/src/main.jsx#L23-L25)
- [main.jsx:38-48](file://treat-on-street-website/src/main.jsx#L38-L48)

## Detailed Component Analysis

### Gallery Data Model
The gallery uses two parallel arrays:

- `gallery`: Array of imported image paths from `src/assets/`.
- `galleryLabels`: Array of human-readable labels describing each image.

Relationships:
- Each index in `gallery` corresponds to the same index in `galleryLabels`.
- Labels provide context for accessibility and user understanding.

Complexity:
- Time complexity for rendering: O(n), where n is the number of images.
- Space complexity: O(n) for storing image paths and labels.

Optimization opportunities:
- Combine into an array of objects `{ src, label }` to reduce index coupling.
- Add lazy loading for off-screen images.
- Preload frequently viewed images if needed.

**Section sources**
- [main.jsx:23-25](file://treat-on-street-website/src/main.jsx#L23-L25)

### Image Import Strategy
Images are imported at the top of the file:

- Logo, QR code, and multiple report/story page images are imported using ES module syntax.
- These imports make images available as static assets handled by Vite.

Best practices observed:
- Centralized asset imports improve readability.
- Descriptive import names help maintain clarity.

Potential improvements:
- Group related imports under comments.
- Use dynamic imports for very large galleries to reduce initial bundle size.

**Section sources**
- [main.jsx:5-13](file://treat-on-street-website/src/main.jsx#L5-L13)

### Gallery Rendering Logic
Rendering logic:

- The gallery section maps over `gallery`, creating a button per image.
- Each button contains:
  - An `<img>` element with a corresponding label from `galleryLabels`.
  - A caption span showing the label and an icon.
- The outer container uses Tailwind classes through `gallery-grid`.
- Individual items use `gallery-item` plus a class suffix like `g0`, `g1`, etc., for potential layout variations.

Responsiveness:
- Tailwind utilities applied via `gallery-grid` control column counts and spacing across breakpoints.
- Images scale within their grid cells while preserving aspect ratios.

Error handling:
- If an image fails to load, the browser will show its fallback UI; consider adding error boundaries or fallback placeholders for robustness.

**Section sources**
- [main.jsx:38-38](file://treat-on-street-website/src/main.jsx#L38-L38)

### Lightbox Modal Implementation
Modal behavior:

- State: `lightbox` stores either an image path or null.
- Opening:
  - Clicking a gallery item calls `setLightbox(src)` with the clicked image path.
- Closing:
  - Clicking the backdrop calls `setLightbox(null)`.
  - Clicking the close button also calls `setLightbox(null)`.
- Rendering:
  - When `lightbox` is truthy, a modal overlay is rendered with a close button and the selected image.

Event handling:
- Backdrop click handler prevents propagation issues by directly setting state to null.
- Close button has an accessible label for screen readers.

State diagram:

```mermaid
stateDiagram-v2
[*] --> Closed
Closed --> Open : "setLightbox(imagePath)"
Open --> Closed : "setLightbox(null)"
```

**Diagram sources**
- [main.jsx:19-19](file://treat-on-street-website/src/main.jsx#L19-L19)
- [main.jsx:48-48](file://treat-on-street-website/src/main.jsx#L48-L48)

**Section sources**
- [main.jsx:19-19](file://treat-on-street-website/src/main.jsx#L19-L19)
- [main.jsx:48-48](file://treat-on-street-website/src/main.jsx#L48-L48)

### Stories Section Integration
The stories section also uses the lightbox:

- Two story buttons open the lightbox with specific report pages.
- Each button includes an image and a call-to-action label.

This demonstrates reuse of the lightbox state and handlers beyond the gallery.

**Section sources**
- [main.jsx:37-37](file://treat-on-street-website/src/main.jsx#L37-L37)

## Dependency Analysis
The gallery-lightbox feature depends on:

- React:
  - `useState` for managing the selected image.
- Lucide icons:
  - Used for UI affordances like arrows and close icons.
- Tailwind CSS:
  - Applied via Vite plugin for responsive grid and layout utilities.
- Vite:
  - Asset handling and build pipeline.

```mermaid
graph LR
MainJSX["src/main.jsx"] --> React["React useState"]
MainJSX --> Icons["lucide-react icons"]
MainJSX --> Assets["src/assets/* images"]
ViteConfig["vite.config.js"] --> Tailwind["Tailwind CSS plugin"]
Tailwind --> MainJSX
```

**Diagram sources**
- [main.jsx:1-3](file://treat-on-street-website/src/main.jsx#L1-L3)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)

**Section sources**
- [main.jsx:1-3](file://treat-on-street-website/src/main.jsx#L1-L3)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)

## Performance Considerations
Current implementation characteristics:

- All gallery images are statically imported, which means they are bundled and available at runtime.
- No explicit lazy loading or intersection observer is implemented.
- The lightbox renders only one image at a time based on state.

Recommendations:

- Lazy loading:
  - Use `loading="lazy"` on images below the fold.
  - Consider IntersectionObserver to preload images near the viewport.
- Image optimization:
  - Serve appropriately sized images for different breakpoints.
  - Use modern formats (WebP/AVIF) where supported.
- Bundle size:
  - For large galleries, consider dynamic imports or virtualized lists.
- Memory management:
  - Avoid retaining references to large images longer than necessary.

[No sources needed since this section provides general guidance]

## Accessibility and Keyboard Navigation
Observed accessibility features:

- Alt text:
  - Every image has an `alt` attribute describing its content.
- Close button:
  - The lightbox close button includes an `aria-label` for screen reader users.
- Semantic structure:
  - Buttons are used for interactive gallery items, improving semantics.

Keyboard navigation gaps:

- No explicit keyboard event listeners are present for:
  - Opening/closing the lightbox with Enter or Space.
  - Navigating between images with arrow keys.
  - Closing the lightbox with Escape.

Recommended enhancements:

- Add keyboard handlers:
  - Enter/Space to open the lightbox from focused gallery items.
  - Arrow Left/Right to navigate between images.
  - Escape to close the lightbox.
- Focus management:
  - Move focus to the close button when the lightbox opens.
  - Return focus to the triggering element when the lightbox closes.
- Screen reader announcements:
  - Announce the current image index and total count.

**Section sources**
- [main.jsx:38-48](file://treat-on-street-website/src/main.jsx#L38-L48)

## Responsive Behavior and Touch Compatibility
Responsive behavior:

- The gallery uses Tailwind CSS classes via `gallery-grid` and `gallery-item` to create a responsive layout.
- Breakpoints likely adjust the number of columns and spacing for mobile, tablet, and desktop screens.
- Images scale within their grid cells while maintaining aspect ratios.

Touch compatibility:

- Gallery items are buttons, making them naturally tappable on touch devices.
- The lightbox backdrop can be tapped to close the modal.

Enhancement suggestions:

- Swipe gestures:
  - Implement swipe left/right to navigate images in the lightbox.
- Zoom and pinch-to-zoom:
  - Allow zooming into images for better inspection on touch devices.
- Prevent body scroll:
  - Disable background scrolling when the lightbox is open.

**Section sources**
- [main.jsx:38-48](file://treat-on-street-website/src/main.jsx#L38-L48)

## Troubleshooting Guide
Common issues and resolutions:

- Images not displaying:
  - Verify asset paths and ensure files exist in `src/assets/`.
  - Confirm Vite is bundling assets correctly.
- Lightbox not closing:
  - Ensure backdrop and close button handlers call `setLightbox(null)`.
  - Check for event propagation conflicts.
- Alt text missing:
  - Confirm every `<img>` has a meaningful `alt` attribute.
- Keyboard navigation not working:
  - Add keyboard event listeners for Enter, Space, Arrow keys, and Escape.
  - Manage focus properly when opening and closing the lightbox.
- Performance lag with many images:
  - Implement lazy loading and consider virtualization for large galleries.

**Section sources**
- [main.jsx:38-48](file://treat-on-street-website/src/main.jsx#L38-L48)

## Conclusion
The image gallery and lightbox in this project provide a clear, functional experience built with React, Vite, and Tailwind CSS. The gallery displays real stories data from the trust’s supplied images, and the lightbox offers a simple modal view with click-to-open and click-to-close behavior. While the current implementation is effective, adding keyboard navigation, focus management, lazy loading, and touch gestures would further improve accessibility, performance, and usability across devices.

[No sources needed since this section summarizes without analyzing specific files]