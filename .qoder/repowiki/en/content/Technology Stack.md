# Technology Stack

<cite>
**Referenced Files in This Document**
- [package.json](file://treat-on-street-website/package.json)
- [vite.config.js](file://treat-on-street-website/vite.config.js)
- [index.html](file://treat-on-street-website/index.html)
- [src/main.jsx](file://treat-on-street-website/src/main.jsx)
- [src/style.css](file://treat-on-street-website/src/style.css)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Technologies](#core-technologies)
4. [Architecture Overview](#architecture-overview)
5. [Build Pipeline and Development Experience](#build-pipeline-and-development-experience)
6. [Styling System and Responsive Design](#styling-system-and-responsive-design)
7. [Typography and Google Fonts Integration](#typography-and-google-fonts-integration)
8. [Modern JavaScript Features](#modern-javascript-features)
9. [Frontend-Only Single-Page Application Architecture](#frontend-only-single-page-application-architecture)
10. [Dependency Analysis](#dependency-analysis)
11. [Performance Considerations](#performance-considerations)
12. [Troubleshooting Guide](#troubleshooting-guide)
13. [Conclusion](#conclusion)

## Introduction
This document explains the technology stack for the Treat on Street Trust website. The project is a modern, frontend-only single-page application built with React 18+, Vite, Tailwind CSS v4, and Lucide React icons. It uses a lightweight architecture focused on accessibility, clarity, and performance, while integrating external assets such as Google Fonts and WhatsApp-based communication flows.

The site emphasizes animal rescue storytelling, volunteer engagement, donation support through UPI, and direct contact channels. Its technical design prioritizes fast development, predictable builds, and a responsive user experience across devices.

## Project Structure
The repository follows a minimal, conventional structure:

- `index.html` is the HTML entry point that loads the React application and Google Fonts.
- `src/main.jsx` is the React application entry point that renders the UI tree and imports styles and assets.
- `src/style.css` contains the global styles, layout rules, typography configuration, and responsive breakpoints.
- `vite.config.js` configures Vite with the React plugin and Tailwind CSS v4 integration.
- `package.json` declares runtime dependencies, development dependencies, and scripts for development, building, and previewing the site.

```mermaid
graph TB
HTML["index.html"] --> MAIN["src/main.jsx"]
MAIN --> STYLES["src/style.css"]
MAIN --> ICONS["lucide-react icons"]
MAIN --> ASSETS["Local images and logo"]
CONFIG["vite.config.js"] --> MAIN
CONFIG --> STYLES
PKG["package.json"] --> CONFIG
PKG --> MAIN
```

**Diagram sources**
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)
- [src/main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)
- [src/style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)

**Section sources**
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)
- [src/main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)
- [src/style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)

## Core Technologies
- **React 18+**: Provides the component model, state management via hooks, and the modern `createRoot` API used to mount the application into the DOM.
- **Vite**: Serves as the build tool and development server, offering fast hot module replacement, optimized production builds, and plugin-driven configuration.
- **Tailwind CSS v4**: Supplies utility-first styling through the Tailwind Vite plugin, enabling rapid layout, spacing, color, and typography control without writing extensive custom CSS.
- **Lucide React**: Supplies a consistent set of SVG icons used throughout the interface for navigation, actions, and visual emphasis.

These technologies work together to create a fast, maintainable, and visually cohesive single-page application.

**Section sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [src/main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)

## Architecture Overview
The application follows a straightforward single-page architecture:

- The browser loads `index.html`, which includes meta tags, Google Fonts, and a root container.
- Vite serves the React application from `src/main.jsx`.
- The React app mounts using `createRoot` and renders the main `App` component.
- The UI is composed of sections for hero content, mission, impact, stories, gallery, reporting, volunteering, adoption information, donations, and contact details.
- External integrations include WhatsApp links for reporting, volunteering, and general contact, plus UPI payment guidance and QR code display.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant HTML as "index.html"
participant Vite as "Vite Dev Server"
participant React as "React App (main.jsx)"
participant UI as "App Component"
Browser->>HTML : Load page
HTML->>Vite : Request /src/main.jsx
Vite-->>HTML : Serve bundled JS
HTML->>React : Execute script
React->>UI : Render App()
UI-->>Browser : Display sections, forms, gallery, lightbox
```

**Diagram sources**
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)
- [src/main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

## Build Pipeline and Development Experience
The build pipeline is intentionally simple and efficient:

- **Development**: Running the development server starts Vite, enables hot reloading, and serves the React application.
- **Build**: The production build generates optimized static assets suitable for hosting.
- **Preview**: The preview command serves the built output locally for verification.

Configuration highlights:

- The React plugin enables JSX transformation and React-specific optimizations.
- The Tailwind CSS v4 plugin integrates Tailwind utilities directly into the Vite pipeline.
- Scripts provide clear commands for development, building, and previewing.

```mermaid
flowchart TD
Start(["npm run dev/build/preview"]) --> Vite["Vite CLI"]
Vite --> Config["vite.config.js"]
Config --> ReactPlugin["@vitejs/plugin-react"]
Config --> TailwindPlugin["@tailwindcss/vite"]
ReactPlugin --> Bundle["JS bundle with React"]
TailwindPlugin --> Styles["CSS with Tailwind utilities"]
Bundle --> Output["Production or dev output"]
Styles --> Output
```

**Diagram sources**
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)

**Section sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)

## Styling System and Responsive Design
The styling system combines Tailwind CSS v4 utilities with custom CSS for layout, typography, and responsive behavior:

- Tailwind is imported at the top of the stylesheet, providing base utilities and reset-like behavior.
- Custom CSS defines the site shell, header, hero section, grid layouts, cards, forms, gallery, donation section, contact section, footer, floating WhatsApp button, and lightbox.
- Responsive breakpoints are implemented using media queries for tablet and mobile screens, adjusting grids, typography, spacing, and navigation behavior.
- The design uses semantic class names and structured sections to keep the UI readable and maintainable.

Key aspects:

- Utility-first approach reduces repetitive CSS and encourages consistency.
- Custom CSS handles complex layouts, animations, and brand-specific visuals.
- Mobile-first considerations include collapsible navigation, adjusted grids, and touch-friendly interactions.

**Section sources**
- [src/style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)
- [src/style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Typography and Google Fonts Integration
Typography is handled through Google Fonts:

- DM Sans is used as the primary font family for body text and general content.
- Manrope is used for headings, branding, and emphasis elements.
- Preconnect hints improve font loading performance by establishing early connections to Google Fonts domains.
- The stylesheet sets default font families, rendering optimizations, and smooth scrolling behavior.

Font usage patterns:

- Headings use Manrope with strong weights and tight letter spacing for a bold, modern look.
- Body text uses DM Sans for readability and accessibility.
- Branding and small labels use uppercase letter-spacing and weight variations for hierarchy.

**Section sources**
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)
- [src/style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Modern JavaScript Features
The codebase uses modern JavaScript features aligned with current best practices:

- ES modules for imports and exports.
- React hooks (`useState`) for local component state.
- Template literals for constructing messages.
- Optional chaining and nullish coalescing where appropriate.
- Clipboard API for copying UPI identifiers with fallback prompts.
- FormData for collecting form inputs and generating shareable messages.
- Dynamic URL construction for WhatsApp sharing.

These features contribute to concise, readable, and maintainable logic while leveraging browser capabilities.

**Section sources**
- [src/main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

## Frontend-Only Single-Page Application Architecture
The application is a frontend-only single-page application:

- All routing is achieved through anchor links within the same page, creating a scroll-based narrative rather than multi-page navigation.
- There is no backend framework or server-side rendering; the site delivers static content and client-side interactions.
- External services are integrated via URLs: WhatsApp for messaging, phone calls, email, social media links, and UPI payment instructions.
- This approach simplifies deployment, reduces infrastructure complexity, and focuses on delivering a clear, accessible experience for visitors.

Rationale:

- Fast time-to-market for an NGO-facing informational site.
- Lower operational overhead compared to full-stack applications.
- Strong focus on storytelling, trust-building, and community engagement.

**Section sources**
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)
- [src/main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

## Dependency Analysis
Dependencies are divided into runtime and development categories:

- Runtime dependencies:
  - React and ReactDOM for UI rendering.
  - Vite and the React plugin for build and development.
  - Lucide React for iconography.
- Development dependencies:
  - Tailwind CSS v4 and its Vite plugin for utility-first styling.

```mermaid
graph LR
App["Treat on Street Website"] --> React["react"]
App --> ReactDOM["react-dom"]
App --> Vite["vite"]
App --> ReactPlugin["@vitejs/plugin-react"]
App --> Icons["lucide-react"]
App -.dev.-> Tailwind["tailwindcss"]
App -.dev.-> TailwindVite["@tailwindcss/vite"]
```

**Diagram sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)

**Section sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)

## Performance Considerations
- **Fast development**: Vite provides instant server start and hot module replacement, improving developer productivity.
- **Optimized builds**: Production builds minimize assets and optimize bundling for faster load times.
- **Font preconnect**: Early connection hints reduce font loading latency.
- **Lightweight iconography**: Lucide React icons are SVG-based and can be tree-shaken when unused.
- **Responsive design**: Media queries ensure efficient rendering across devices without heavy frameworks.
- **Minimal client-side logic**: The app avoids heavy client-side routing or state libraries, keeping the bundle lean.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:

- **Styles not applying**: Ensure Tailwind CSS v4 is installed and the Vite plugin is configured. Verify that `@import "tailwindcss"` exists in the stylesheet.
- **Icons missing**: Confirm `lucide-react` is installed and imported correctly. Check that icon names match the library’s exported components.
- **Fonts not loading**: Verify Google Fonts links and preconnect hints in the HTML file. Ensure network access to Google Fonts domains is available.
- **Forms not submitting**: The forms construct messages and open WhatsApp links; verify mobile numbers and message encoding. For clipboard copy, ensure browser permissions allow clipboard access.
- **Build errors**: Run the build command and inspect console output. If dependencies are pinned to `latest`, consider pinning specific versions for stability.

**Section sources**
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)
- [src/style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)
- [src/main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

## Conclusion
The Treat on Street Trust website leverages a modern, streamlined technology stack: React 18+ for UI, Vite for build and development, Tailwind CSS v4 for utility-first styling, and Lucide React for icons. The frontend-only single-page architecture keeps the project simple, fast, and focused on storytelling and community engagement. With Google Fonts integration, responsive design, and modern JavaScript features, the site delivers a clear, accessible experience while maintaining a low operational footprint.

[No sources needed since this section summarizes without analyzing specific files]