# Maintenance and Updates

<cite>
**Referenced Files in This Document**
- [README.md](file://treat-on-street-website/README.md)
- [package.json](file://treat-on-street-website/package.json)
- [vite.config.js](file://treat-on-street-website/vite.config.js)
- [main.jsx](file://treat-on-street-website/src/main.jsx)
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
This document provides maintenance and update guidance for the Treat on Street Trust website. It explains how to update trust information, modify forms, adjust WhatsApp integration, change donation details, add content sections, update counters and gallery images, and maintain design consistency. It also covers version control best practices, testing before deployment, rollback strategies, security considerations, dependency updates, and performance monitoring.

The site is a frontend-only React application built with Vite and Tailwind CSS v4. Forms submit data by opening WhatsApp chats; there is no backend, database, or payment gateway in this build.

**Section sources**
- [README.md:1-80](file://treat-on-street-website/README.md#L1-L80)

## Project Structure
The project is a small single-page React application. The main entry point renders all sections, including hero, about, work, impact, stories, gallery, report form, volunteer form, adoption strip, donation section, contact section, footer, and floating WhatsApp button. Static assets such as the logo, QR code, and shared images are stored under `src/assets`.

```mermaid
graph TB
A["index.html"] --> B["src/main.jsx"]
B --> C["src/style.css"]
B --> D["src/assets/*"]
E["vite.config.js"] --> B
F["package.json"] --> E
```

**Diagram sources**
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)

Key responsibilities:
- `src/main.jsx`: Application UI, state, navigation, forms, WhatsApp links, gallery, lightbox, and static trust data.
- `src/assets`: Logo, donation QR, and shared publication/gallery images.
- `vite.config.js`: Vite configuration with React and Tailwind plugins.
- `package.json`: Scripts and dependencies.

**Section sources**
- [README.md:62-72](file://treat-on-street-website/README.md#L62-L72)
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)

## Core Components
This section identifies the primary areas that require maintenance.

- Trust identity and branding
  - Organization name, tagline, location, logo, and footer text.
  - Update logo files in `src/assets` and ensure alt text remains descriptive.

- Contact and social media
  - Phone number, email, Instagram, YouTube, and WhatsApp link.
  - These values are embedded in `src/main.jsx`.

- Donation information
  - UPI ID, copy-to-clipboard behavior, disclaimer, and QR image.
  - UPI ID is defined as a constant in `src/main.jsx`; QR image is imported from `src/assets`.

- Forms and WhatsApp integration
  - Report an animal form and volunteer interest form both construct messages and open WhatsApp using the phone constant.
  - No server-side submission occurs; users must attach photos manually in WhatsApp if needed.

- Impact counter
  - Hero proof line and impact section display “13,000+ animals rescued”.
  - Update these occurrences when the official count changes.

- Gallery and stories
  - Gallery array and labels are defined in `src/main.jsx`.
  - Story pages reference specific asset imports.

- Navigation and sections
  - Top navigation anchors map to section IDs.
  - New sections should be added with unique IDs and corresponding nav entries.

**Section sources**
- [main.jsx:15-48](file://treat-on-street-website/src/main.jsx#L15-L48)
- [README.md:50-60](file://treat-on-street-website/README.md#L50-L60)

## Architecture Overview
The application is a single React component rendered by Vite. Data flows from constants and imported assets into JSX sections. User interactions trigger local state changes (menu toggle, copied state, lightbox) or external actions (opening WhatsApp).

```mermaid
sequenceDiagram
participant User as "User"
participant App as "App component<br/>src/main.jsx"
participant WA as "WhatsApp"
participant Clipboard as "Clipboard API"
User->>App : Click "Report an animal"
App->>App : Build message from form fields
App->>WA : Open wa.me link with encoded message
Note over App,WA : No backend storage
User->>App : Click "Copy UPI"
App->>Clipboard : Write UPI ID
Clipboard-->>App : Success or fallback prompt
App->>App : Show "Copied" feedback
```

**Diagram sources**
- [main.jsx:15-23](file://treat-on-street-website/src/main.jsx#L15-L23)
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)

## Detailed Component Analysis

### Trust Information and Branding
- What to update
  - Organization name, tagline, location, and footer text.
  - Logo file replacement in `src/assets`.
- Where to edit
  - Text appears across header, hero, impact, contact, and footer sections in `src/main.jsx`.
- Consistency guidelines
  - Keep location format consistent.
  - Ensure logo alt text describes the organization.
  - Avoid changing brand voice; preserve mission-focused messaging.

**Section sources**
- [main.jsx:25-47](file://treat-on-street-website/src/main.jsx#L25-L47)
- [README.md:50-60](file://treat-on-street-website/README.md#L50-L60)

### Contact Details and Social Media Links
- What to update
  - Phone number, email address, Instagram URL, YouTube URL.
- Where to edit
  - Phone number is used in multiple WhatsApp links and contact section.
  - Email and social links appear in the contact section.
- Validation tips
  - Confirm URLs open correctly and use appropriate `target="_blank"` and `rel="noreferrer"`.
  - Verify email mailto links work.

**Section sources**
- [main.jsx:16-43](file://treat-on-street-website/src/main.jsx#L16-L43)

### Donation Information and UPI Settings
- What to update
  - UPI ID, QR image, disclaimer wording.
- Where to edit
  - UPI ID constant at the top of `src/main.jsx`.
  - QR image import path in `src/main.jsx`.
- Behavior notes
  - Copy-to-clipboard uses the Clipboard API with a fallback prompt.
  - Disclaimer reminds donors to verify recipient name in their UPI app.

**Section sources**
- [main.jsx:15-22](file://treat-on-street-website/src/main.jsx#L15-L22)
- [main.jsx:42](file://treat-on-street-website/src/main.jsx#L42)
- [README.md:77-79](file://treat-on-street-website/README.md#L77-L79)

### Form Configurations and WhatsApp Integration
- What to update
  - Form fields, options, validation requirements, and pre-filled WhatsApp messages.
- Where to edit
  - Report form and volunteer form handlers in `src/main.jsx`.
  - Phone constant controls destination WhatsApp number.
- Important constraints
  - Submissions do not save to a database.
  - Photo attachments must be done manually in WhatsApp after the chat opens.

```mermaid
flowchart TD
Start(["Form Submit"]) --> BuildMsg["Build message from form fields"]
BuildMsg --> Encode["Encode message for URL"]
Encode --> OpenWA["Open WhatsApp with wa.me link"]
OpenWA --> End(["User attaches photo manually if needed"])
```

**Diagram sources**
- [main.jsx:20-21](file://treat-on-street-website/src/main.jsx#L20-L21)

**Section sources**
- [main.jsx:20-21](file://treat-on-street-website/src/main.jsx#L20-L21)
- [README.md:44-48](file://treat-on-street-website/README.md#L44-L48)

### Adding New Content Sections
- Steps
  - Add a new section block in `src/main.jsx` with a unique anchor ID.
  - Add a corresponding navigation entry in the `nav` array.
  - Use existing section classes and layout patterns to maintain design consistency.
- Guidelines
  - Keep headings, kicker labels, and spacing consistent with other sections.
  - Ensure accessibility attributes like `alt` and `aria-label` are present where applicable.

**Section sources**
- [main.jsx:17-47](file://treat-on-street-website/src/main.jsx#L17-L47)

### Updating the Impact Counter
- What to update
  - Hero proof line and impact section number.
- Where to edit
  - Both occurrences are in `src/main.jsx`.
- Best practice
  - Update all instances together to avoid inconsistent numbers.
  - Add a note in commit messages explaining the source of the updated figure.

**Section sources**
- [main.jsx:32-36](file://treat-on-street-website/src/main.jsx#L32-L36)

### Refreshing Gallery Images and Stories
- What to update
  - Replace or add images in `src/assets`.
  - Update imports and gallery arrays in `src/main.jsx`.
- Steps
  - Place new images in `src/assets`.
  - Import new assets at the top of `src/main.jsx`.
  - Extend the `gallery` array and corresponding `galleryLabels` array.
  - Update story page references if replacing original publication pages.
- Image guidelines
  - Use optimized JPEG/PNG files.
  - Provide meaningful alt text describing the image content.
  - Avoid stock images being presented as trust-owned material.

**Section sources**
- [main.jsx:5-13](file://treat-on-street-website/src/main.jsx#L5-L13)
- [main.jsx:23-24](file://treat-on-street-website/src/main.jsx#L23-L24)
- [main.jsx:37-38](file://treat-on-street-website/src/main.jsx#L37-L38)
- [README.md:75-80](file://treat-on-street-website/README.md#L75-L80)

### Text Modifications and Design Consistency
- Guidelines
  - Preserve the compassionate, mission-driven tone.
  - Keep section structure uniform: kicker, heading, paragraph, optional call-to-action.
  - Reuse existing components and classes rather than introducing custom styles unless necessary.
- Accessibility
  - Ensure all interactive elements have proper labels.
  - Maintain readable contrast and keyboard navigability.

**Section sources**
- [main.jsx:25-47](file://treat-on-street-website/src/main.jsx#L25-L47)

## Dependency Analysis
The project uses Vite, React, Tailwind CSS v4, and Lucide icons. Dependencies are declared in `package.json`, and Vite configuration enables React and Tailwind plugins.

```mermaid
graph LR
P["package.json"] --> R["react"]
P --> RD["react-dom"]
P --> V["vite"]
P --> VR["@vitejs/plugin-react"]
P --> TWC["@tailwindcss/vite"]
P --> TW["tailwindcss"]
P --> LUC["lucide-react"]
VC["vite.config.js"] --> VR
VC --> TWC
```

**Diagram sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)

**Section sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)

## Performance Considerations
- Asset optimization
  - Compress images before adding them to `src/assets`.
  - Prefer modern formats where supported and provide appropriate sizes.
- Bundle size
  - Avoid importing unused libraries; only include icons actually used.
- Runtime performance
  - Keep the single-page component simple; avoid heavy computations inside render.
- Preview and production builds
  - Use `npm run preview` to test production output locally.
  - Monitor bundle size after adding new assets or dependencies.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:

- WhatsApp link does not open
  - Verify the phone constant is correct and includes the country code without leading zeros.
  - Check browser permissions and whether the link opens in a new tab.

- Copy UPI fails
  - Clipboard API may be blocked in some contexts; the fallback prompt should appear.
  - Test on HTTPS or localhost as required by your environment.

- Form submissions not saved
  - This is expected; the site is frontend-only and sends data via WhatsApp.
  - Remind users to attach photos manually in WhatsApp.

- Gallery images not loading
  - Confirm asset paths and filenames match exactly.
  - Ensure images are placed in `src/assets` and imported correctly.

- Build errors after updating dependencies
  - Run `npm install` to refresh `node_modules`.
  - Pin versions temporarily if latest packages introduce breaking changes.

**Section sources**
- [main.jsx:15-23](file://treat-on-street-website/src/main.jsx#L15-L23)
- [main.jsx:20-21](file://treat-on-street-website/src/main.jsx#L20-L21)
- [README.md:44-48](file://treat-on-street-website/README.md#L44-L48)

## Conclusion
Maintaining the Treat on Street Trust website involves updating static trust data, forms, donation details, and assets within `src/main.jsx` and `src/assets`. Follow the procedures outlined here to keep content accurate, accessible, and visually consistent. Use version control, test builds locally, and apply rollback strategies to ensure safe deployments. For ongoing maintenance, monitor dependencies, optimize assets, and validate user flows such as WhatsApp integration and clipboard operations.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Version Control Best Practices
- Create feature branches for each update category:
  - `update-contact-info`
  - `update-donation-details`
  - `refresh-gallery-images`
  - `add-new-section`
- Commit messages should describe what changed and why.
- Tag releases for major updates and keep a changelog if available.

[No sources needed since this section provides general guidance]

### Testing Procedures Before Deployment
- Local development
  - Run `npm run dev` and verify all sections load.
- Production preview
  - Run `npm run build` then `npm run preview`.
- Functional checks
  - Test WhatsApp links for report, volunteer, adoption, and contact.
  - Test UPI copy functionality and fallback prompt.
  - Validate gallery lightbox and image paths.
- Accessibility checks
  - Confirm keyboard navigation and screen reader labels.

**Section sources**
- [README.md:5-26](file://treat-on-street-website/README.md#L5-L26)
- [main.jsx:20-23](file://treat-on-street-website/src/main.jsx#L20-L23)

### Rollback Strategies for Failed Updates
- Git-based rollback
  - Revert the last commit or reset to a known good tag.
- Asset rollback
  - Restore previous versions of images in `src/assets`.
- Configuration rollback
  - Revert changes to `package.json` and `vite.config.js` if dependency updates cause issues.
- Rebuild and redeploy
  - After rollback, rebuild and preview to confirm stability.

[No sources needed since this section provides general guidance]

### Security Considerations
- External links
  - Use `target="_blank"` and `rel="noreferrer"` for external sites.
- Clipboard API
  - Handle failures gracefully with fallback prompts.
- Sensitive data
  - Do not store personal data in client-side code beyond what is sent to WhatsApp.
- Asset permissions
  - Ensure all images and materials are approved for public use.

**Section sources**
- [main.jsx:20-23](file://treat-on-street-website/src/main.jsx#L20-L23)
- [README.md:60-61](file://treat-on-street-website/README.md#L60-L61)

### Dependency Updates
- Review package updates carefully.
- Pin versions during critical periods to avoid unexpected breaks.
- Test thoroughly after updating dependencies.
- Reinstall modules and rebuild if lockfiles become inconsistent.

**Section sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)