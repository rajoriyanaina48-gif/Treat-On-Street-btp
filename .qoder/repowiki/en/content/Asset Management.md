# Asset Management

<cite>
**Referenced Files in This Document**
- [main.jsx](file://src/main.jsx)
- [style.css](file://src/style.css)
- [README.md](file://README.md)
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
10. [Appendices](#appendices)

## Introduction
This document explains how images and media assets are organized and used in the Treat on Street Trust website. It focuses on:
- The `src/assets` directory structure
- Logo files, QR codes, story photographs, and activity images supplied by the trust
- Static asset import patterns in `main.jsx`
- Gallery image management and lightbox behavior
- Responsive image handling
- Best practices for adding or updating assets
- Naming conventions and visual consistency guidelines
- Distinction between original trust materials and stock images
- Copyright considerations and approval processes for public use of photographs

The site is a single-page React application built with Vite. Assets are imported directly into the component file and rendered as static images.

## Project Structure
The relevant asset-related structure is:
- `src/assets/`: contains the logo, donation QR code, NGO logo placeholder, and WhatsApp-sourced publication/story/activity images
- `src/main.jsx`: imports and renders the assets
- `src/style.css`: defines responsive layout, gallery grid, and lightbox styling
- `README.md`: documents that assets include supplied logo, QR image, and shared publication/story pages

```mermaid
graph TB
A["src/main.jsx"] --> B["src/assets/treat-on-street-official-logo.png"]
A --> C["src/assets/donation-qr.jpeg"]
A --> D["src/assets/WhatsApp Image ... (publication/story pages)"]
A --> E["src/style.css"]
E --> F["Gallery grid<br/>Lightbox styles<br/>Responsive breakpoints"]
```

**Diagram sources**
- [main.jsx:5-13](file://src/main.jsx#L5-L13)
- [style.css:1-20](file://src/style.css#L1-L20)

**Section sources**
- [README.md:62-72](file://README.md#L62-L72)

## Core Components
The asset system centers on three areas:
1. **Static asset imports**: The logo, QR code, and publication/story page images are imported at the top of `main.jsx`.
2. **Gallery data model**: A small array holds the imported report/gallery images and corresponding labels.
3. **Lightbox state**: A single piece of state controls which image is shown enlarged.

Key responsibilities:
- `main.jsx` owns all asset references, rendering logic, gallery mapping, and lightbox control.
- `style.css` provides responsive presentation for the gallery grid and lightbox overlay.
- `README.md` clarifies that the included images are original materials supplied by the trust and should be treated as documentary content.

**Section sources**
- [main.jsx:5-13](file://src/main.jsx#L5-L13)
- [main.jsx:19-24](file://src/main.jsx#L19-L24)
- [main.jsx:37-38](file://src/main.jsx#L37-L38)
- [main.jsx:48](file://src/main.jsx#L48)
- [style.css:1-20](file://src/style.css#L1-L20)
- [README.md:75-79](file://README.md#L75-L79)

## Architecture Overview
At runtime, the application:
- Imports static assets from `src/assets`
- Renders them in header, hero, stories, impact, gallery, and donation sections
- Uses a lightbox overlay to show selected images larger
- Applies CSS-driven responsive layouts for different screen sizes

```mermaid
sequenceDiagram
participant User as "User"
participant App as "App component<br/>src/main.jsx"
participant Assets as "src/assets/*"
participant Styles as "src/style.css"
User->>App : Open website
App->>Assets : Import logo, QR, story/report images
App->>Styles : Apply gallery grid and lightbox styles
User->>App : Click gallery item
App->>App : Set lightbox state
App->>Styles : Render lightbox overlay
User->>App : Close lightbox
App->>App : Clear lightbox state
```

**Diagram sources**
- [main.jsx:5-13](file://src/main.jsx#L5-L13)
- [main.jsx:19-24](file://src/main.jsx#L19-L24)
- [main.jsx:37-38](file://src/main.jsx#L37-L38)
- [main.jsx:48](file://src/main.jsx#L48)
- [style.css:1-20](file://src/style.css#L1-L20)

## Detailed Component Analysis

### Asset Organization in `src/assets`
Current assets include:
- Official logo PNG
- Donation QR JPEG
- NGO logo placeholder JPEG
- Multiple JPEGs named after WhatsApp exports; these represent the trust’s publication cover and story/activity pages

These files are referenced directly by their filenames in `main.jsx`. Because many filenames contain spaces and parentheses, they are fragile and hard to maintain.

Recommended organization:
- Create subfolders such as `logo`, `qr`, `stories`, `gallery`, and `hero`
- Rename files to lowercase, hyphen-separated names
- Keep original trust materials separate from any future stock images

Example conceptual structure:
```
src/assets/
  logo/
    treat-on-street-official-logo.png
  qr/
    donation-qr.jpeg
  stories/
    publication-cover.jpeg
    story-page-1.jpeg
    story-page-2.jpeg
  gallery/
    activity-report-1.jpeg
    activity-report-2.jpeg
```

**Section sources**
- [main.jsx:5-13](file://src/main.jsx#L5-L13)

### Static Asset Import Patterns in `main.jsx`
The current pattern is direct ES module imports:
- `logo` is imported for the header and footer brand images
- `qr` is imported for the donation section
- Several `reportCover` and `reportPage*` variables are imported for the hero, stories, impact, and gallery sections

Best practices:
- Use descriptive variable names that reflect purpose rather than filename
- Group related imports near where they are used if the file grows
- Avoid importing unused assets to reduce bundle size
- Prefer stable, semantic filenames so imports remain readable and maintainable

Current import locations:
- Logo and QR imports: lines 5–6
- Story/report page imports: lines 7–13

**Section sources**
- [main.jsx:5-13](file://src/main.jsx#L5-L13)

### Gallery Image Management System
The gallery is implemented as:
- An array of imported image sources
- A parallel array of descriptive labels
- A mapped list of clickable gallery items
- Each gallery item opens the same lightbox with the selected image source

Data model:
- `gallery`: array of image paths
- `galleryLabels`: array of alt-text-like descriptions
- Rendering uses `.map()` to generate buttons with embedded images and captions

Responsibilities:
- `main.jsx` defines the gallery data and click handlers
- `style.css` defines the grid layout, hover effects, and responsive row heights

```mermaid
flowchart TD
Start(["Render gallery"]) --> MapItems["Map gallery array to buttons"]
MapItems --> AddImage["Add thumbnail image"]
AddImage --> AddLabel["Add label text"]
AddLabel --> AttachClick["Attach onClick handler"]
AttachClick --> SetLightbox["Set lightbox state to selected image"]
SetLightbox --> End(["Lightbox shows enlarged image"])
```

**Diagram sources**
- [main.jsx:23-24](file://src/main.jsx#L23-L24)
- [main.jsx:38](file://src/main.jsx#L38)
- [style.css:1-20](file://src/style.css#L1-L20)

**Section sources**
- [main.jsx:23-24](file://src/main.jsx#L23-L24)
- [main.jsx:38](file://src/main.jsx#L38)

### Lightbox Image Handling
The lightbox is a simple overlay controlled by React state:
- State variable stores the currently selected image source
- Clicking a gallery item sets the lightbox state
- Clicking the overlay closes the lightbox
- The lightbox renders an enlarged image with a close button

Behavioral notes:
- The lightbox is always present when state is set
- There is no keyboard-only navigation or focus management visible in the current implementation
- The overlay background and image sizing are handled by CSS

```mermaid
stateDiagram-v2
[*] --> Closed
Closed --> Open : "Click gallery item"
Open --> Closed : "Click overlay or close button"
```

**Diagram sources**
- [main.jsx:19](file://src/main.jsx#L19)
- [main.jsx:38](file://src/main.jsx#L38)
- [main.jsx:48](file://src/main.jsx#L48)
- [style.css:1-20](file://src/style.css#L1-L20)

**Section sources**
- [main.jsx:19](file://src/main.jsx#L19)
- [main.jsx:38](file://src/main.jsx#L38)
- [main.jsx:48](file://src/main.jsx#L48)

### Responsive Image Loading Strategies
The current responsive strategy is CSS-driven:
- Gallery thumbnails scale within grid cells using percentage widths and fixed row heights
- Images use `object-fit: cover` or `contain` depending on context
- Media queries adjust grid columns, row heights, padding, and typography for smaller screens
- The lightbox image scales down to fit viewport width and height limits

Current responsive behaviors:
- Desktop gallery grid has multiple rows and column spans
- Tablet and mobile breakpoints reduce grid density and adjust image container heights
- Lightbox image is constrained by maximum viewport dimensions

```mermaid
flowchart TD
Viewport["Viewport size"] --> Small["Small screen"]
Viewport --> Medium["Medium screen"]
Viewport --> Large["Large screen"]
Small --> MobileGrid["Fewer columns<br/>Smaller row heights"]
Medium --> TabletGrid["Two-column grid<br/>Adjusted spacing"]
Large --> DesktopGrid["Multi-column grid<br/>Larger containers"]
MobileGrid --> Lightbox["Lightbox scales to viewport"]
TabletGrid --> Lightbox
DesktopGrid --> Lightbox
```

**Diagram sources**
- [style.css:1-20](file://src/style.css#L1-L20)

**Section sources**
- [style.css:1-20](file://src/style.css#L1-L20)

### Guidelines for Adding New Images
Follow these steps when adding new assets:
1. Place the image in `src/assets` under a clear subfolder.
2. Rename the file using lowercase letters, numbers, and hyphens.
3. Update `main.jsx` with a descriptive import variable.
4. Add the image to the appropriate data structure:
   - Hero or impact section: add a dedicated variable
   - Stories section: add to story-related imports
   - Gallery: add to the `gallery` array and corresponding label
5. Provide meaningful `alt` text describing the image content.
6. Test the image at desktop, tablet, and mobile breakpoints.
7. Confirm that the image does not break the gallery grid or lightbox layout.

**Section sources**
- [main.jsx:23-24](file://src/main.jsx#L23-L24)
- [main.jsx:37-38](file://src/main.jsx#L37-L38)
- [style.css:1-20](file://src/style.css#L1-L20)

### Guidelines for Updating Existing Assets
When replacing existing images:
- Keep the same filename or update all references consistently
- Preserve aspect ratio expectations for each section
- Do not replace original trust materials without approval
- Verify that the updated image still fits the grid cell and lightbox constraints
- Update `alt` text if the image meaning changes

**Section sources**
- [main.jsx:5-13](file://src/main.jsx#L5-L13)
- [main.jsx:37-38](file://src/main.jsx#L37-L38)

### File Naming Conventions
Current naming issues:
- Many story/report images have WhatsApp-generated names with spaces and parentheses
- Mixed formats: PNG for logo, JPEG for QR and story images
- No folder-based grouping

Recommended conventions:
- Lowercase only
- Hyphen-separated words
- Descriptive names indicating purpose and sequence
- Consistent extension per asset type where practical
- Separate folders for logos, QR codes, stories, gallery, and hero images

Examples:
- `treat-on-street-official-logo.png`
- `donation-qr.jpeg`
- `publication-cover.jpeg`
- `story-page-1.jpeg`
- `activity-report-1.jpeg`

**Section sources**
- [main.jsx:5-13](file://src/main.jsx#L5-L13)

### Visual Consistency Across the Site
To maintain visual consistency:
- Use consistent image aspect ratios within each section
- Ensure thumbnails are sharp but not oversized
- Keep lighting, tone, and quality similar across trust-supplied photos
- Avoid mixing low-resolution screenshots with high-quality photography unless clearly labeled
- Use consistent captions and alt text style

**Section sources**
- [main.jsx:37-38](file://src/main.jsx#L37-L38)
- [style.css:1-20](file://src/style.css#L1-L20)

### Distinction Between Original Trust Materials and Stock Images
Original trust materials:
- Logo
- Donation QR code
- Publication cover
- Story and activity page photographs supplied by the trust

Stock images:
- Not present in the current asset directory
- The README explicitly states that stock animal images would be illustrative and must not be represented as documented trust rescues

Operational rule:
- Never imply that a stock image is a real rescue or official trust photograph
- Clearly label original trust materials as supplied documentation
- If stock images are added later, mark them as illustrative and keep them separate from trust-supplied evidence

**Section sources**
- [README.md:60](file://README.md#L60)
- [README.md:75-79](file://README.md#L75-L79)

### Copyright Considerations and Approval Processes
Copyright guidance:
- Treat all trust-supplied images as intellectual property belonging to or licensed by the trust
- Do not publish, modify, or redistribute trust photographs without explicit permission
- QR codes and UPI details require verification before going live
- Any future stock images must have verified licensing for commercial or public use

Approval process:
- Confirm payment-related assets, including QR codes and UPI IDs, with the trust before deployment
- Obtain written or documented approval for publishing photographs of animals, people, or official documents
- Maintain a record of asset source, license status, and approver
- Review captions and alt text to avoid misleading claims about rescue documentation

**Section sources**
- [README.md:60](file://README.md#L60)
- [README.md:75-79](file://README.md#L75-L79)

## Dependency Analysis
The asset dependency chain is straightforward:
- `main.jsx` depends on static files in `src/assets`
- `main.jsx` depends on `style.css` for layout and lightbox behavior
- `style.css` does not depend on JavaScript; it only styles elements rendered by the component

```mermaid
graph LR
MainJSX["src/main.jsx"] --> Assets["src/assets/*"]
MainJSX --> StyleCSS["src/style.css"]
StyleCSS --> Layout["Gallery grid<br/>Lightbox overlay<br/>Responsive rules"]
```

**Diagram sources**
- [main.jsx:5-13](file://src/main.jsx#L5-L13)
- [style.css:1-20](file://src/style.css#L1-L20)

**Section sources**
- [main.jsx:5-13](file://src/main.jsx#L5-L13)
- [style.css:1-20](file://src/style.css#L1-L20)

## Performance Considerations
Current performance characteristics:
- All imported images are bundled and loaded as part of the application assets
- There is no lazy loading of gallery images
- There is no use of modern image formats such as WebP or AVIF
- There is no responsive image syntax such as `srcset` or `<picture>`
- The lightbox displays the full-size image without resizing

Recommendations:
- Optimize images before uploading: compress JPEGs, convert to WebP where supported
- Use responsive images for gallery thumbnails and lightbox previews
- Lazy-load offscreen gallery images
- Consider serving different resolutions for mobile and desktop
- Keep original trust materials archived separately and serve optimized versions on the site

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Broken image import due to renamed or moved files:
  - Check the exact filename in `src/assets`
  - Update the import path in `main.jsx`
- Gallery image not appearing:
  - Verify the image is included in the `gallery` array
  - Verify the corresponding label exists in `galleryLabels`
- Lightbox not closing:
  - Ensure clicking the overlay calls the lightbox close handler
  - Check that the lightbox state is cleared
- Responsive layout breaks:
  - Inspect gallery grid row heights and column spans
  - Test across breakpoints defined in `style.css`
- Misleading image attribution:
  - Confirm whether the image is original trust material or stock imagery
  - Update captions and alt text accordingly

**Section sources**
- [main.jsx:23-24](file://src/main.jsx#L23-L24)
- [main.jsx:38](file://src/main.jsx#L38)
- [main.jsx:48](file://src/main.jsx#L48)
- [style.css:1-20](file://src/style.css#L1-L20)

## Conclusion
Asset management in the Treat on Street Trust website is currently simple and effective: static images are imported directly into `main.jsx`, displayed in structured sections, and presented through a CSS-driven gallery and lightbox. The main improvement area is asset organization and naming stability. Reorganizing files into logical folders, renaming WhatsApp-generated filenames, and following strict copyright and approval procedures will make the system more maintainable, accessible, and trustworthy.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Asset Inventory Reference
- Official logo: imported as `logo`
- Donation QR: imported as `qr`
- Publication cover and story/activity pages: imported as `reportCover` and `reportPage*`
- Gallery images: managed via the `gallery` array and `galleryLabels` array

**Section sources**
- [main.jsx:5-13](file://src/main.jsx#L5-L13)
- [main.jsx:23-24](file://src/main.jsx#L23-L24)