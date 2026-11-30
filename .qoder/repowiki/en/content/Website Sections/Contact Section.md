# Contact Section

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
This document explains the contact section for Treat on Street Trust. It is the final engagement area where visitors can connect through WhatsApp, phone, email, physical location, and social media. The section uses a two-column grid layout, clear iconography, chevron indicators, and responsive design to guide users toward direct communication with the trust.

The contact section also serves as the last conversion point before the footer, reinforcing the trust’s mission and encouraging immediate action through WhatsApp.

**Section sources**
- [README.md:28-43](file://treat-on-street-website/README.md#L28-L43)
- [README.md:50-58](file://treat-on-street-website/README.md#L50-L58)

## Project Structure
The contact section is part of a single-page React application built with Vite and Tailwind CSS. The main component renders all sections, including the contact section, while global styles define layout, spacing, typography, and responsive behavior.

```mermaid
graph TB
App["React App<br/>main.jsx"] --> ContactSection["Contact Section<br/>main.jsx"]
ContactSection --> WhatsAppLink["WhatsApp Link<br/>main.jsx"]
ContactSection --> PhoneLink["Phone Link<br/>main.jsx"]
ContactSection --> EmailLink["Email Link<br/>main.jsx"]
ContactSection --> LocationStatic["Location Static Row<br/>main.jsx"]
ContactSection --> SocialLinks["Instagram & YouTube Links<br/>main.jsx"]
ContactSection --> Styles["Global Styles<br/>style.css"]
```

**Diagram sources**
- [main.jsx:18-48](file://treat-on-street-website/src/main.jsx#L18-L48)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Core Components
The contact section includes:
- A heading and short description inviting users to connect.
- A primary call-to-action button that opens WhatsApp with a pre-filled message.
- A contact details column containing:
  - Phone link using `tel:` protocol.
  - Email link using `mailto:` protocol.
  - Static location row showing Bharatpur, Rajasthan.
  - Social media links for Instagram and YouTube.
- Chevron indicators indicating clickable rows.
- Icons for Phone, Mail, and MapPin.

Key implementation points:
- The trust phone number is stored once and reused across WhatsApp links, phone links, and form submissions.
- WhatsApp links use the public API URL with a pre-filled message encoded for safe transmission.
- The location is displayed as static text rather than an interactive map.
- Social links open in new tabs with appropriate security attributes.

**Section sources**
- [main.jsx:15-21](file://treat-on-street-website/src/main.jsx#L15-L21)
- [main.jsx:43-43](file://treat-on-street-website/src/main.jsx#L43-L43)

## Architecture Overview
The contact section is rendered inside the main React component and styled by global CSS. It does not depend on external APIs; it relies on browser behaviors for phone calls, email composition, and opening external links.

```mermaid
sequenceDiagram
participant User as "Visitor"
participant Contact as "Contact Section<br/>main.jsx"
participant Browser as "Browser"
participant WhatsApp as "WhatsApp Web/App"
User->>Contact : Click "Talk to us on WhatsApp"
Contact->>Browser : Open https : //wa.me/91...?text=...
Browser->>WhatsApp : Launch chat with pre-filled message
WhatsApp-->>User : Show message ready to send
```

**Diagram sources**
- [main.jsx:15-21](file://treat-on-street-website/src/main.jsx#L15-L21)
- [main.jsx:43-43](file://treat-on-street-website/src/main.jsx#L43-L43)

## Detailed Component Analysis

### Contact Grid Layout
The contact section uses a two-column grid:
- Left column: Heading, description, and primary WhatsApp CTA.
- Right column: Contact details and social links.

On smaller screens, the grid collapses into a single column for better readability and touch interaction.

```mermaid
flowchart TD
Start(["Contact Section"]) --> Grid["Two-column grid"]
Grid --> LeftColumn["Left Column<br/>Heading + Description + WhatsApp Button"]
Grid --> RightColumn["Right Column<br/>Phone / Email / Location / Socials"]
LeftColumn --> CTA["Primary CTA<br/>Open WhatsApp"]
RightColumn --> PhoneRow["Phone Row<br/>Icon + Label + Number + Chevron"]
RightColumn --> EmailRow["Email Row<br/>Icon + Label + Address + Chevron"]
RightColumn --> LocationRow["Location Row<br/>MapPin Icon + City + Pin Code"]
RightColumn --> Socials["Social Links<br/>Instagram + YouTube"]
```

**Diagram sources**
- [main.jsx:43-43](file://treat-on-street-website/src/main.jsx#L43-L43)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [main.jsx:43-43](file://treat-on-street-website/src/main.jsx#L43-L43)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

### Icon Usage
- Phone icon represents the clickable phone number.
- Mail icon represents the clickable email address.
- MapPin icon represents the physical location.
- ChevronRight icons indicate that the phone and email rows are interactive.

These icons come from the shared icon library and are used consistently across the site.

**Section sources**
- [main.jsx:3-3](file://treat-on-street-website/src/main.jsx#L3-L3)
- [main.jsx:43-43](file://treat-on-street-website/src/main.jsx#L43-L43)

### WhatsApp Integration
The primary WhatsApp call-to-action opens a new tab or app with a pre-filled message. The trust’s phone number is embedded in the link, and the message is URL-encoded to preserve formatting.

Behavioral notes:
- The link uses the public WhatsApp URL format.
- The message encourages users to ask how they can help.
- The same phone variable is reused for other forms and links, ensuring consistency.

```mermaid
flowchart TD
ClickCTA["Click 'Talk to us on WhatsApp'"] --> BuildURL["Build WhatsApp URL<br/>with phone + encoded message"]
BuildURL --> OpenTab["Open new tab/app"]
OpenTab --> PreFilled["Show pre-filled message"]
PreFilled --> Send["User sends message"]
```

**Diagram sources**
- [main.jsx:15-21](file://treat-on-street-website/src/main.jsx#L15-L21)
- [main.jsx:43-43](file://treat-on-street-website/src/main.jsx#L43-L43)

**Section sources**
- [main.jsx:15-21](file://treat-on-street-website/src/main.jsx#L15-L21)
- [main.jsx:43-43](file://treat-on-street-website/src/main.jsx#L43-L43)

### Phone Number Linking
The phone row uses a `tel:` link so tapping it on mobile devices initiates a call. The displayed number is formatted for readability, while the underlying link uses the raw digits.

Accessibility and usability:
- Clear label “CALL US”.
- Large, readable number.
- Chevron indicator signals interactivity.

**Section sources**
- [main.jsx:15-15](file://treat-on-street-website/src/main.jsx#L15-L15)
- [main.jsx:43-43](file://treat-on-street-website/src/main.jsx#L43-L43)

### Email Address
The email row uses a `mailto:` link to open the user’s default email client with the trust’s email address pre-populated.

Best practices:
- Clear label “EMAIL”.
- Visible email address.
- Chevron indicator signals interactivity.

**Section sources**
- [main.jsx:43-43](file://treat-on-street-website/src/main.jsx#L43-L43)

### Physical Location
The location row displays Bharatpur, Rajasthan along with a pin code. It is static and does not open a map. This keeps the contact section simple and focused on direct communication channels.

**Section sources**
- [main.jsx:43-43](file://treat-on-street-website/src/main.jsx#L43-L43)
- [README.md:50-58](file://treat-on-street-website/README.md#L50-L58)

### Social Media Links
Instagram and YouTube links are provided to extend engagement beyond direct messaging. Both links open in new tabs and include safety attributes.

**Section sources**
- [main.jsx:43-43](file://treat-on-street-website/src/main.jsx#L43-L43)
- [README.md:50-58](file://treat-on-street-website/README.md#L50-L58)

### Responsive Design Patterns
The contact section adapts to different screen sizes:
- On large screens, it uses a two-column grid.
- On medium and small screens, it switches to a single column.
- Spacing, font sizes, and padding adjust for readability and touch targets.

```mermaid
flowchart TD
Viewport["Viewport Width"] --> Desktop{"≥ 680px?"}
Desktop --> |Yes| TwoCol["Two-column contact grid"]
Desktop --> |No| OneCol["Single-column contact grid"]
OneCol --> MobileSpacing["Reduced gaps and padding"]
TwoCol --> DesktopSpacing["Full gaps and padding"]
```

**Diagram sources**
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

### Final Conversion Point
The contact section appears near the end of the page, just before the final call-to-action and footer. Its purpose is to convert interest into direct communication:
- Primary CTA focuses on WhatsApp.
- Secondary options provide phone, email, location, and social media.
- The section reinforces the trust’s mission and invites immediate action.

**Section sources**
- [main.jsx:43-48](file://treat-on-street-website/src/main.jsx#L43-L48)

## Dependency Analysis
The contact section depends on:
- Shared state and variables for the trust phone number.
- Shared icon components for visual clarity.
- Global CSS for layout, spacing, and responsiveness.
- External services for WhatsApp, phone dialer, email client, and social platforms.

```mermaid
graph LR
MainJSX["main.jsx<br/>Contact Section"] --> PhoneVar["Phone Variable"]
MainJSX --> Icons["Lucide Icons"]
MainJSX --> CSS["style.css<br/>Layout & Responsiveness"]
MainJSX --> WhatsAppAPI["WhatsApp Public URL"]
MainJSX --> BrowserFeatures["tel: / mailto: / new tab"]
MainJSX --> SocialPlatforms["Instagram / YouTube"]
```

**Diagram sources**
- [main.jsx:3-3](file://treat-on-street-website/src/main.jsx#L3-L3)
- [main.jsx:15-21](file://treat-on-street-website/src/main.jsx#L15-L21)
- [main.jsx:43-43](file://treat-on-street-website/src/main.jsx#L43-L43)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [main.jsx:3-3](file://treat-on-street-website/src/main.jsx#L3-L3)
- [main.jsx:15-21](file://treat-on-street-website/src/main.jsx#L15-L21)
- [main.jsx:43-43](file://treat-on-street-website/src/main.jsx#L43-L43)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Performance Considerations
- The contact section is lightweight and does not perform heavy computations.
- External links are opened directly without additional network requests from the site.
- Icons are vector-based and render efficiently.
- Avoid adding unnecessary animations or heavy images in this section to keep it fast and accessible.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- WhatsApp link does not open:
  - Ensure the device has WhatsApp installed or the browser supports web WhatsApp.
  - Verify the phone number variable is correct.
- Phone link does not initiate a call:
  - Confirm the device supports `tel:` links and the number is valid.
- Email link does not open a mail client:
  - Check that a default email client is configured on the device.
- Social links do not open:
  - Verify internet connectivity and that the target platforms are reachable.
- Layout looks cramped on mobile:
  - Confirm responsive breakpoints are applied and no custom overrides break the single-column layout.

**Section sources**
- [main.jsx:15-21](file://treat-on-street-website/src/main.jsx#L15-L21)
- [main.jsx:43-43](file://treat-on-street-website/src/main.jsx#L43-L43)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Conclusion
The contact section provides multiple, clear pathways for users to engage with Treat on Street Trust. With a prominent WhatsApp call-to-action, phone and email links, a static location display, and social media links, it offers both immediate and extended ways to connect. The grid layout, icon usage, chevron indicators, and responsive design ensure accessibility and usability across devices. As the final conversion point before the footer, it effectively turns interest into actionable communication.

[No sources needed since this section summarizes without analyzing specific files]