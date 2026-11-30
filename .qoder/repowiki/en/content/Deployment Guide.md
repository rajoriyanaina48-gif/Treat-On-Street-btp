# Deployment Guide

<cite>
**Referenced Files in This Document**
- [package.json](file://treat-on-street-website/package.json)
- [vite.config.js](file://treat-on-street-website/vite.config.js)
- [index.html](file://treat-on-street-website/index.html)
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
10. [Appendices](#appendices)

## Introduction
This deployment guide explains how to build, package, and deploy the Treat on Street Trust website as a static site. The project is a React application built with Vite and styled with Tailwind CSS v4. The production build outputs static assets into the `dist` folder, which can be served by any static hosting provider such as Vercel or Netlify.

The site is frontend-only: forms open WhatsApp chats with pre-filled messages and do not submit data to a backend. There is no database, authentication, admin dashboard, payment gateway, or file storage in this build.

**Section sources**
- [README.md:1-80](file://treat-on-street-website/README.md#L1-L80)

## Project Structure
At a high level, the repository contains:
- A Vite configuration for building the React application.
- An HTML entry point that defines meta tags, fonts, and the root element.
- A React entry point that renders the full single-page website.
- A package manifest defining scripts, dependencies, and dev dependencies.

```mermaid
graph TB
A["Repository Root"] --> B["package.json"]
A --> C["vite.config.js"]
A --> D["index.html"]
A --> E["src/main.jsx"]
A --> F["src/assets/*"]
A --> G["dist/* (generated)"]
```

**Diagram sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

**Section sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

## Core Components
- Build system: Vite with React plugin and Tailwind CSS v4 integration.
- Entry HTML: Defines language, viewport, theme color, description, title, and Google Fonts preconnect links.
- Application shell: Renders navigation, sections, forms, gallery, donation area, contact details, and social links.
- Forms behavior: Report and volunteer forms construct a message and open WhatsApp; no server-side submission occurs.

Key responsibilities:
- `package.json`: Declares scripts (`dev`, `build`, `preview`) and dependencies.
- `vite.config.js`: Configures plugins for React and Tailwind CSS.
- `index.html`: Provides SEO-relevant metadata and font resources.
- `src/main.jsx`: Implements the UI, state, and WhatsApp-based form actions.

**Section sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

## Architecture Overview
The application is a client-side React SPA built by Vite. The browser loads `index.html`, then the bundled JavaScript initializes React and renders the app. All content is static after build.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Host as "Static Host"
participant ViteBuild as "Vite Build Output"
participant App as "React App"
Browser->>Host : GET /
Host-->>Browser : index.html
Browser->>Host : GET JS/CSS bundles
Host-->>Browser : Bundled assets
Browser->>App : Initialize React and render UI
App->>App : Handle navigation anchors and lightbox
App->>Browser : Open WhatsApp link on form submit
```

**Diagram sources**
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)
- [main.jsx:18-53](file://treat-on-street-website/src/main.jsx#L18-L53)

## Detailed Component Analysis

### Production Build Process
- Install dependencies using your package manager.
- Run the production build script.
- Preview the build locally before deploying.
- Deploy the generated `dist` folder to your chosen host.

```mermaid
flowchart TD
Start(["Start"]) --> Install["Install dependencies"]
Install --> Build["Run production build"]
Build --> Dist["Generate dist folder"]
Dist --> Preview["Preview build locally"]
Preview --> Deploy["Deploy dist to static host"]
Deploy --> End(["Done"])
```

**Diagram sources**
- [package.json:6-6](file://treat-on-street-website/package.json#L6-L6)
- [README.md:19-26](file://treat-on-street-website/README.md#L19-L26)

**Section sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [README.md:19-26](file://treat-on-street-website/README.md#L19-L26)

### Output Structure in the dist Folder
After running the production build, Vite generates optimized static files in `dist`. Typical contents include:
- `index.html`
- Minified JavaScript bundles
- CSS bundles
- Optimized images and other assets referenced by the app

You can serve this folder directly with any static web server.

**Section sources**
- [README.md:19-26](file://treat-on-street-website/README.md#L19-L26)

### Static File Serving Requirements
- Serve `dist/index.html` as the entry page.
- Ensure all generated assets are reachable at their resolved paths.
- Configure your host to treat unknown routes as `index.html` if you plan to add client-side routing later.
- Enable compression (gzip or Brotli) where supported by your host.

[No sources needed since this section provides general guidance]

### Deployment Options

#### Vercel
- Connect your repository to Vercel.
- Set the framework preset to Vite.
- Use the default build command and output directory configured by Vercel for Vite projects.
- Add environment variables only if you introduce environment-driven features later.
- Commit changes and push to trigger an automated build and deployment.

[No sources needed since this section provides general guidance]

#### Netlify
- Connect your repository to Netlify.
- Set the build command to the project’s production build script.
- Set the publish directory to `dist`.
- Add custom domain and enable automatic HTTPS through Netlify’s managed certificates.
- Commit and push to trigger automated builds and deployments.

**Section sources**
- [README.md:19-26](file://treat-on-street-website/README.md#L19-L26)

#### Other Static Hosting Providers
Any provider that serves static files from a folder can host this site. Common providers include GitHub Pages, Cloudflare Pages, Surge, Firebase Hosting, AWS S3 + CloudFront, and similar services. For each:
- Build locally with the production script.
- Upload or configure the provider to serve the `dist` folder.
- Configure custom domains and SSL according to the provider’s documentation.

[No sources needed since this section provides general guidance]

### Environment Configuration
This build does not currently read environment variables. If you later need environment-specific values (for example, different contact numbers or UPI IDs), you can:
- Define variables in your hosting platform’s environment settings.
- Reference them through Vite’s environment variable support.
- Rebuild and redeploy when changing environment values.

For now, contact details and UPI information are embedded in the source code.

**Section sources**
- [main.jsx:15-22](file://treat-on-street-website/src/main.jsx#L15-L22)

### Custom Domain Setup
- Point your domain’s DNS records to the hosting provider’s recommended targets.
- Verify ownership if required by the provider.
- Select the custom domain in the provider’s dashboard.
- Wait for DNS propagation.

[No sources needed since this section provides general guidance]

### SSL Certificate Management
- Prefer hosts that provide automatic HTTPS and certificate management (Vercel, Netlify, Cloudflare Pages).
- If using a self-managed server, configure a reverse proxy and obtain certificates from a trusted CA.
- Redirect HTTP to HTTPS and enforce secure headers where applicable.

[No sources needed since this section provides general guidance]

### Performance Optimization Techniques
- Keep images optimized and appropriately sized.
- Use modern image formats where supported.
- Leverage CDN caching and asset versioning provided by your host.
- Enable compression at the host or CDN layer.
- Monitor bundle size and remove unused dependencies.
- Preconnect to external font domains already configured in the HTML.

**Section sources**
- [index.html:9-11](file://treat-on-street-website/index.html#L9-L11)

### CI/CD Pipeline Suggestions
- Trigger builds on every push or pull request.
- Cache dependencies to speed up builds.
- Run linting and tests if added later.
- Publish artifacts or deploy automatically on main branch merges.
- Notify teams of build or deployment failures.

[No sources needed since this section provides general guidance]

### Automated Deployment Workflows
- Use your hosting provider’s native integrations for zero-config deployments.
- Pin dependency versions to ensure reproducible builds.
- Avoid committing `node_modules` or large generated artifacts.
- Keep environment variables out of the repository.

[No sources needed since this section provides general guidance]

### Monitoring Strategies
- Track uptime and response times using a monitoring service.
- Monitor core web vitals and performance metrics.
- Set alerts for errors and slow pages.
- Review analytics for traffic patterns and user engagement.

[No sources needed since this section provides general guidance]

### SEO Considerations
- Title and description are defined in the HTML head.
- Language and viewport meta tags are set.
- Theme color is configured for mobile browsers.
- External fonts use preconnect hints to improve load performance.
- Image alt attributes are present throughout the UI.

```mermaid
flowchart TD
Head["HTML Head"] --> MetaTitle["Page title"]
Head --> MetaDesc["Meta description"]
Head --> MetaViewport["Viewport meta"]
Head --> MetaTheme["Theme color"]
Head --> Fonts["Google Fonts preconnect"]
```

**Diagram sources**
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)

**Section sources**
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)

### Accessibility Compliance
- Provide descriptive alt text for images.
- Include accessible labels for interactive controls.
- Ensure keyboard navigability for menus and modals.
- Maintain sufficient color contrast and readable typography.
- Test with accessibility tools and screen readers.

**Section sources**
- [main.jsx:27-48](file://treat-on-street-website/src/main.jsx#L27-L48)

### Rollback Procedures
- Keep previous successful deployments available in your hosting provider’s dashboard.
- Use versioned releases or tags in your repository.
- If a new release has issues, revert to the last known good commit and redeploy.
- Validate the rollback by checking critical flows such as navigation, forms, and media.

[No sources needed since this section provides general guidance]

### Backup Strategies
- Back up source code in a version-controlled repository.
- Back up any custom configuration files and environment variables separately.
- Store approved images and media in a separate, durable storage location if they change frequently.
- Periodically verify backups and test restoration procedures.

[No sources needed since this section provides general guidance]

### Maintenance Tasks
- Update dependencies regularly and review security advisories.
- Replace stock or placeholder images with approved trust materials.
- Confirm contact details, UPI ID, and social links before going live.
- Review and update impact numbers and stories as the organization grows.
- Audit accessibility and performance periodically.

**Section sources**
- [README.md:44-80](file://treat-on-street-website/README.md#L44-L80)

## Dependency Analysis
The project depends on:
- React and ReactDOM for rendering.
- Vite as the build tool.
- Tailwind CSS v4 via its Vite plugin.
- Lucide icons used across the UI.

```mermaid
graph LR
Pkg["package.json"] --> Vite["vite"]
Pkg --> React["react"]
Pkg --> ReactDOM["react-dom"]
Pkg --> Tailwind["@tailwindcss/vite"]
Pkg --> TailwindCSS["tailwindcss"]
Pkg --> Icons["lucide-react"]
ViteCfg["vite.config.js"] --> ReactPlugin["@vitejs/plugin-react"]
ViteCfg --> TailwindPlugin["@tailwindcss/vite"]
```

**Diagram sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)

**Section sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)

## Performance Considerations
- The site uses Google Fonts with preconnect hints to reduce font loading latency.
- Images are imported directly in the React entry file; ensure they are optimized before inclusion.
- The application is a single-page interface; keep bundle size small by avoiding unnecessary libraries.
- Rely on your hosting provider’s CDN and compression features for faster delivery.

**Section sources**
- [index.html:9-11](file://treat-on-street-website/index.html#L9-L11)
- [main.jsx:5-13](file://treat-on-street-website/src/main.jsx#L5-L13)

## Troubleshooting Guide
Common issues and resolutions:
- Build fails due to missing dependencies: run the install step again and ensure Node.js LTS is installed.
- Local preview shows blank page: confirm the build completed successfully and the preview script runs against the generated `dist` folder.
- Images not found after deployment: verify that all assets exist under `src/assets` and are correctly referenced.
- Forms do not send data to a backend: this is expected; forms open WhatsApp instead of submitting to a server.
- Custom domain not resolving: check DNS records and propagation time with your provider.

**Section sources**
- [README.md:5-26](file://treat-on-street-website/README.md#L5-L26)
- [README.md:44-49](file://treat-on-street-website/README.md#L44-L49)

## Conclusion
The Treat on Street Trust website is a lightweight, frontend-only React application that builds cleanly with Vite and deploys easily to static hosting platforms. Focus on optimizing images, validating contact and donation details, enabling HTTPS and custom domains through your host, and establishing simple CI/CD workflows for reliable releases. Because the site does not include a backend, plan future phases carefully if you require data persistence, payments, or real-time operations.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Quick Deployment Checklist
- Install dependencies.
- Run the production build.
- Preview the build locally.
- Choose a static host and connect your repository.
- Configure custom domain and HTTPS.
- Verify forms open WhatsApp and contact details are correct.
- Monitor performance and accessibility after launch.

**Section sources**
- [README.md:5-26](file://treat-on-street-website/README.md#L5-L26)