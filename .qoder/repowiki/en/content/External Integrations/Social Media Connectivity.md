# Social Media Connectivity

<cite>
**Referenced Files in This Document**
- [README.md](file://treat-on-street-website/README.md)
- [package.json](file://treat-on-street-website/package.json)
- [main.jsx](file://treat-on-street-website/src/main.jsx)
- [style.css](file://treat-on-street-website/src/style.css)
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
This document explains how the Treat on Street Trust website connects to its social media profiles, focusing on Instagram and YouTube. It covers the exact profile URLs used, how Lucide React icons are imported and rendered, the security attributes applied to external links, styling within the contact section, brand consistency guidance, operational procedures for updating links, monitoring engagement, and troubleshooting common issues.

The website is a single-page React application built with Vite and Tailwind CSS. Social media links are implemented directly in the main application component and styled through the project’s global stylesheet.

**Section sources**
- [README.md:1-80](file://treat-on-street-website/README.md#L1-L80)

## Project Structure
At a high level, the social media connectivity lives in the React entry point and is visually styled by the global CSS file. The relevant files are:

- `src/main.jsx`: Imports Lucide icons, defines the contact section, and renders Instagram and YouTube links.
- `src/style.css`: Defines layout and visual style for the contact area and social link group.
- `package.json`: Declares `lucide-react` as a dependency.
- `README.md`: Documents the trust’s current social media URLs and overall site scope.

```mermaid
graph TB
A["src/main.jsx"] --> B["Lucide React Icons<br/>Instagram, Youtube"]
A --> C["Contact Section<br/>Social Links"]
D["src/style.css"] --> E[".socials Container<br/>Link Styling"]
F["package.json"] --> G["Dependency: lucide-react"]
H["README.md"] --> I["Trust Social URLs<br/>Instagram & YouTube"]
```

**Diagram sources**
- [main.jsx:3-43](file://treat-on-street-website/src/main.jsx#L3-L43)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)
- [package.json:7-8](file://treat-on-street-website/package.json#L7-L8)
- [README.md:50-58](file://treat-on-street-website/README.md#L50-L58)

**Section sources**
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [README.md:62-72](file://treat-on-street-website/README.md#L62-L72)

## Core Components
The social media connectivity is centered around three elements:

- Profile URLs:
  - Instagram: `https://www.instagram.com/treatonstreetbtp?cnvx=MTJhc25hOXZ4a2N4Mw==`
  - YouTube: `https://youtube.com/@treatonstreetbtp?si=zrOyiMyL9HV3Yd_w`
- Icon components:
  - `Instagram` and `Youtube` from `lucide-react`.
- Link behavior:
  - External links open in a new tab using `target="_blank"`.
  - Security and performance attribute `rel="noreferrer"` is applied.

These are rendered inside the contact section under a `.socials` container that groups the two platform links.

**Section sources**
- [README.md:57-58](file://treat-on-street-website/README.md#L57-L58)
- [main.jsx:3](file://treat-on-street-website/src/main.jsx#L3)
- [main.jsx:43](file://treat-on-street-website/src/main.jsx#L43)

## Architecture Overview
The social media flow is straightforward:

1. The React app imports icon components from `lucide-react`.
2. The contact section renders anchor elements pointing to the trust’s Instagram and YouTube profiles.
3. Each anchor uses `target="_blank"` and `rel="noreferrer"` for secure external navigation.
4. The `.socials` class styles the link group consistently across devices.

```mermaid
sequenceDiagram
participant User as "Website Visitor"
participant App as "React App (main.jsx)"
participant Icons as "Lucide React"
participant Browser as "Browser"
participant IG as "Instagram Profile"
participant YT as "YouTube Channel"
User->>App : Open website
App->>Icons : Import Instagram, Youtube icons
App->>User : Render Contact Section with Social Links
User->>Browser : Click Instagram or YouTube link
Browser->>IG : Navigate to Instagram URL
Browser->>YT : Navigate to YouTube URL
```

**Diagram sources**
- [main.jsx:3](file://treat-on-street-website/src/main.jsx#L3)
- [main.jsx:43](file://treat-on-street-website/src/main.jsx#L43)

## Detailed Component Analysis

### Social Media Links Implementation
The contact section includes two social links:

- Instagram link:
  - URL: `https://www.instagram.com/treatonstreetbtp?cnvx=MTJhc25hOXZ4a2N4Mw==`
  - Attributes: `target="_blank"`, `rel="noreferrer"`
  - Icon: `Instagram` from `lucide-react`
- YouTube link:
  - URL: `https://youtube.com/@treatonstreetbtp?si=zrOyiMyL9HV3Yd_w`
  - Attributes: `target="_blank"`, `rel="noreferrer"`
  - Icon: `Youtube` from `lucide-react`

Both links are wrapped in a `.socials` container, which applies consistent spacing and typography.

```mermaid
flowchart TD
Start(["Render Contact Section"]) --> CheckIG["Render Instagram Anchor<br/>URL + target='_blank' + rel='noreferrer'"]
CheckIG --> CheckYT["Render YouTube Anchor<br/>URL + target='_blank' + rel='noreferrer'"]
CheckYT --> Style["Apply .socials Styles<br/>Flex Layout + Typography"]
Style --> End(["Display Social Links"])
```

**Diagram sources**
- [main.jsx:43](file://treat-on-street-website/src/main.jsx#L43)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [main.jsx:43](file://treat-on-street-website/src/main.jsx#L43)

### Icon Usage and Styling
- Icons are imported from `lucide-react` alongside other UI icons.
- Within the contact section, each social link wraps an icon component followed by the platform label text.
- Styling for the social link group is defined in the global stylesheet:
  - `.socials` sets flex layout and gap.
  - `.socials a` controls link appearance and removes default underline.
  - `.socials svg` sizes the Lucide icons uniformly.

```mermaid
classDiagram
class MainApp {
+renders "Contact Section"
+imports "Instagram, Youtube icons"
}
class LucideIcons {
+Instagram
+Youtube
}
class ContactSection {
+socialsContainer()
+instagramLink()
+youtubeLink()
}
class GlobalStyles {
+".socials"
+".socials a"
+".socials svg"
}
MainApp --> LucideIcons : "imports"
MainApp --> ContactSection : "renders"
ContactSection --> GlobalStyles : "styled by"
```

**Diagram sources**
- [main.jsx:3](file://treat-on-street-website/src/main.jsx#L3)
- [main.jsx:43](file://treat-on-street-website/src/main.jsx#L43)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [main.jsx:3](file://treat-on-street-website/src/main.jsx#L3)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

### Brand Consistency Across Platforms
To maintain a uniform presence:

- Use the same organization name and handle across Instagram and YouTube.
- Keep messaging tone aligned with the website’s mission: rescue, treatment, safe care, and community awareness.
- Ensure profile images, banners, and descriptions reflect the trust’s visual identity and values.
- Avoid promotional language that conflicts with the site’s compassionate and factual tone.

[No sources needed since this section provides general guidance]

### Guidance for Updating Social Media Links
When updating profile URLs:

- Update both the README documentation and the contact section in the source code to keep them synchronized.
- Prefer centralized configuration if the number of links grows; for now, update the anchors in the contact section.
- After changing URLs, test all links on desktop and mobile.
- If adding new platforms, follow the existing pattern:
  - Import the corresponding Lucide icon.
  - Add an anchor with `target="_blank"` and `rel="noreferrer"`.
  - Place it inside the `.socials` container.

**Section sources**
- [README.md:57-58](file://treat-on-street-website/README.md#L57-L58)
- [main.jsx:43](file://treat-on-street-website/src/main.jsx#L43)

### Managing Profile URLs
Best practices:

- Confirm the official profile URLs with the trust before publishing.
- Preserve any tracking parameters included in the provided URLs unless you have a reason to remove them.
- Maintain a single source of truth for URLs (e.g., README and source code) to avoid drift.
- Periodically verify that the links resolve correctly and lead to active profiles.

**Section sources**
- [README.md:50-58](file://treat-on-street-website/README.md#L50-L58)

### Monitoring Engagement Metrics
Recommended approach:

- Use platform analytics dashboards:
  - Instagram Insights for reach, engagement, and audience demographics.
  - YouTube Analytics for views, watch time, subscriber growth, and traffic sources.
- Track referral traffic from the website using UTM parameters if needed.
- Review metrics monthly to align content strategy with the trust’s mission and impact goals.

[No sources needed since this section provides general guidance]

## Dependency Analysis
The social media feature depends on:

- `lucide-react` for icon rendering.
- React and Vite for application runtime and build.
- Tailwind CSS via the global stylesheet import.

```mermaid
graph LR
Pkg["package.json"] --> LR["lucide-react"]
App["src/main.jsx"] --> LR
App --> SiteCSS["src/style.css"]
SiteCSS --> TW["@import tailwindcss"]
```

**Diagram sources**
- [package.json:7-8](file://treat-on-street-website/package.json#L7-L8)
- [main.jsx:3](file://treat-on-street-website/src/main.jsx#L3)
- [style.css:1](file://treat-on-street-website/src/style.css#L1)

**Section sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [main.jsx:1-5](file://treat-on-street-website/src/main.jsx#L1-L5)
- [style.css:1](file://treat-on-street-website/src/style.css#L1)

## Performance Considerations
- External links use `target="_blank"` and `rel="noreferrer"` to prevent the new page from accessing the opener window and to reduce potential overhead.
- Icons are vector SVGs from Lucide, which are lightweight and scale well.
- The contact section does not introduce heavy assets; social links are simple anchors.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide

### Broken or Incorrect Links
Symptoms:
- Clicking Instagram or YouTube opens a 404 or redirect error.
- The link points to an outdated profile URL.

Resolution:
- Verify the official profile URLs with the trust.
- Update the anchors in the contact section and the README to match the correct URLs.
- Test on multiple browsers and devices.

**Section sources**
- [README.md:57-58](file://treat-on-street-website/README.md#L57-L58)
- [main.jsx:43](file://treat-on-street-website/src/main.jsx#L43)

### Platform-Specific Behaviors
- Some platforms may require login or restrict certain actions when accessed from a new tab.
- Mobile apps may prompt to open in-app instead of the browser.

Mitigation:
- Inform users that they may need to log in to the respective platform.
- Provide alternative contact methods (WhatsApp, phone, email) within the contact section.

**Section sources**
- [main.jsx:43](file://treat-on-street-website/src/main.jsx#L43)

### Accessibility Considerations
- Ensure screen readers can identify the purpose of each social link.
- Add descriptive labels where appropriate, such as “Visit our Instagram” or “Visit our YouTube channel.”
- Maintain sufficient color contrast for link text and icons.
- Keep focus order logical so keyboard users can navigate to social links easily.

[No sources needed since this section provides general guidance]

### Styling Issues
If social links appear misaligned or inconsistent:

- Inspect the `.socials` container and its child anchors in the browser developer tools.
- Verify that Tailwind CSS is loaded and that the global stylesheet is imported.
- Adjust spacing and font size only if necessary, keeping the design system consistent.

**Section sources**
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Conclusion
The Treat on Street Trust website implements social media connectivity through clear, secure, and accessible links to Instagram and YouTube. The implementation leverages Lucide React icons and consistent styling within the contact section. By following the guidance in this document—verifying URLs, maintaining brand consistency, updating links responsibly, and addressing accessibility—you can ensure reliable social media connections that support the trust’s mission and outreach.

[No sources needed since this section summarizes without analyzing specific files]