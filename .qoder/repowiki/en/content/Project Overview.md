# Project Overview

<cite>
**Referenced Files in This Document**
- [README.md](file://treat-on-street-website/README.md)
- [package.json](file://treat-on-street-website/package.json)
- [vite.config.js](file://treat-on-street-website/vite.config.js)
- [index.html](file://treat-on-street-website/index.html)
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

## Introduction
Treat on Street Trust is an animal welfare organization based in Bharatpur, Rajasthan, focused on rescuing injured and distressed street animals, supporting their treatment and recovery, and promoting community awareness. The website project provides a responsive, single-page digital presence that communicates the trust’s mission, showcases real rescue stories, collects volunteer interest, enables donation support, and routes urgent reports through WhatsApp.

The site targets:
- Animal lovers who want to learn about the trust’s work
- Potential volunteers interested in rescue coordination, feeding, transport, fundraising, veterinary support, or awareness campaigns
- Donors looking for verified UPI details and QR-based contributions
- Community members reporting injured or trapped animals

The frontend-only solution emphasizes clarity, accessibility, and fast deployment while deferring backend features such as database storage, admin dashboards, payment gateways, and automated dispatch to later operational phases.

**Section sources**
- [README.md:1-80](file://treat-on-street-website/README.md#L1-L80)
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)

## Project Structure
This is a React + Vite application styled with Tailwind CSS v4 and custom CSS. The build outputs a static site suitable for hosting on platforms like Vercel or Netlify.

Key files:
- index.html: HTML shell, meta tags, fonts, and root container
- src/main.jsx: Single React component containing all sections, state, and interactions
- vite.config.js: Vite configuration enabling React and Tailwind plugins
- package.json: Scripts and dependencies including React, Vite, Tailwind CSS, and icon library
- README.md: Setup instructions, page list, form behavior notes, trust details, and project structure

```mermaid
graph TB
A["index.html"] --> B["src/main.jsx"]
B --> C["Tailwind CSS v4<br/>style.css"]
B --> D["Assets<br/>logo, QR, story images"]
E["vite.config.js"] --> B
F["package.json"] --> E
```

**Diagram sources**
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)

**Section sources**
- [README.md:62-80](file://treat-on-street-website/README.md#L62-L80)
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)

## Core Components
The website is implemented as a single-page application with anchor-based navigation. The main component renders:
- Hero section introducing the trust and its mission
- About section describing values and purpose
- Work section explaining rescue methodology: rescue, treatment, safe care, and community awareness
- Impact counter highlighting 13,000+ rescues
- Real stories gallery using original publication pages supplied by the trust
- Image lightbox for gallery items
- Injured animal report form that opens WhatsApp with a pre-filled message
- Volunteer interest form that also opens WhatsApp with a pre-filled message
- Adoption/fostering inquiry link via WhatsApp
- Donation section with UPI ID, copy-to-clipboard, and QR code
- Contact section with phone, email, location, Instagram, and YouTube links
- Floating WhatsApp button for quick communication

State management includes:
- Mobile menu open/close
- Copied UPI indicator
- Lightbox image selection

Form handling:
- Report and volunteer forms use FormData to construct messages
- Messages are sent via WhatsApp URL with encoded text
- No server-side persistence; submissions are not stored in a database

**Section sources**
- [main.jsx:18-53](file://treat-on-street-website/src/main.jsx#L18-L53)
- [README.md:28-49](file://treat-on-street-website/README.md#L28-L49)

## Architecture Overview
The architecture is a lightweight, frontend-only stack optimized for rapid iteration and low maintenance:
- React renders the UI and manages local state
- Vite provides development server, hot reload, and production builds
- Tailwind CSS v4 supplies utility-first styling with custom CSS enhancements
- External integrations include Google Fonts, WhatsApp messaging, and social media links

```mermaid
graph TB
subgraph "Browser"
H["HTML Shell<br/>index.html"]
R["React App<br/>src/main.jsx"]
S["Styles<br/>Tailwind + Custom CSS"]
end
subgraph "External Services"
W["WhatsApp API"]
I["Instagram"]
Y["YouTube"]
end
H --> R
R --> S
R --> W
R --> I
R --> Y
```

**Diagram sources**
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

## Detailed Component Analysis

### Single-Page Application Flow
The application uses anchor navigation to scroll between sections. Each section corresponds to a user goal: learning about the trust, understanding impact, viewing real stories, reporting injuries, volunteering, adopting/fostering, donating, and contacting the team.

```mermaid
sequenceDiagram
participant User as "User"
participant Site as "Website (main.jsx)"
participant WA as "WhatsApp"
User->>Site : Click "Report an injured animal"
Site->>Site : Build FormData from form fields
Site->>WA : Open wa.me link with pre-filled message
WA-->>User : Chat window with message ready to send
Note over User,WA : User attaches photo manually in WhatsApp if needed
```

**Diagram sources**
- [main.jsx:20-21](file://treat-on-street-website/src/main.jsx#L20-L21)

**Section sources**
- [main.jsx:18-53](file://treat-on-street-website/src/main.jsx#L18-L53)

### Rescue Methodology and Values
The site communicates the trust’s methodology across four pillars:
- Rescue & relief: responding to distress and removing animals from unsafe situations
- Treatment & healing: supporting medical attention and recovery
- Safe care & shelter: providing nourishment and a safer environment
- Community & awareness: encouraging people to notice, care, and act

Values emphasized include compassion first, care that heals, and safety always. These align with the trust’s mission to give every animal dignity, comfort, and protection.

```mermaid
flowchart TD
Start(["Street Animal in Distress"]) --> Rescue["Rescue & Relief"]
Rescue --> Treatment["Treatment & Healing"]
Treatment --> Care["Safe Care & Shelter"]
Care --> Awareness["Community & Awareness"]
Awareness --> End(["Safer Tomorrow"])
```

**Diagram sources**
- [main.jsx:35-36](file://treat-on-street-website/src/main.jsx#L35-L36)

**Section sources**
- [main.jsx:33-36](file://treat-on-street-website/src/main.jsx#L33-L36)
- [README.md:32-37](file://treat-on-street-website/README.md#L32-L37)

### Impact Counter and Real Stories
The impact counter highlights 13,000+ rescues shared by the trust. The real stories section displays original publication pages and activity materials provided by the trust without rewriting content. Users can view these pages in a lightbox.

```mermaid
classDiagram
class App {
+lightbox
+gallery
+galleryLabels
+sendReport()
+sendVolunteer()
+copyUPI()
}
class GalleryItem {
+image
+label
}
App --> GalleryItem : "renders"
```

**Diagram sources**
- [main.jsx:23-24](file://treat-on-street-website/src/main.jsx#L23-L24)
- [main.jsx:37-38](file://treat-on-street-website/src/main.jsx#L37-L38)

**Section sources**
- [main.jsx:36-38](file://treat-on-street-website/src/main.jsx#L36-L38)
- [README.md:35-37](file://treat-on-street-website/README.md#L35-L37)

### Forms and WhatsApp Integration
Both the injured-animal report and volunteer interest forms are frontend-only. On submit:
- FormData is collected
- A message string is constructed
- A new tab opens WhatsApp with a pre-filled message
- For reports, users must attach photos manually in WhatsApp

There is no database, file upload, or backend processing in this build.

```mermaid
flowchart TD
A["User fills form"] --> B["onSubmit handler"]
B --> C["FormData collection"]
C --> D["Message construction"]
D --> E["Open WhatsApp URL"]
E --> F{"Photo selected?"}
F --> |Yes| G["Attach photo manually in WhatsApp"]
F --> |No| H["Send message without photo"]
```

**Diagram sources**
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)

**Section sources**
- [README.md:44-49](file://treat-on-street-website/README.md#L44-L49)
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)

### Donation and UPI Copy Functionality
The donation section shows the trust’s UPI ID and a QR image. Users can copy the UPI ID to clipboard with visual feedback. A disclaimer advises verifying the recipient name in the UPI app before payment.

```mermaid
sequenceDiagram
participant User as "User"
participant Site as "Website (main.jsx)"
participant OS as "Clipboard API"
User->>Site : Click "Copy UPI"
Site->>OS : navigator.clipboard.writeText(UPI)
OS-->>Site : Success or fallback
Site->>Site : Show "Copied" state briefly
```

**Diagram sources**
- [main.jsx:22-23](file://treat-on-street-website/src/main.jsx#L22-L23)

**Section sources**
- [main.jsx:42](file://treat-on-street-website/src/main.jsx#L42)
- [README.md:50-60](file://treat-on-street-website/README.md#L50-L60)

### Contact and Social Links
Contact options include phone calls, email, WhatsApp, Instagram, and YouTube. The floating WhatsApp button provides quick access for urgent communication.

**Section sources**
- [main.jsx:43-47](file://treat-on-street-website/src/main.jsx#L43-L47)
- [README.md:50-58](file://treat-on-street-website/README.md#L50-L58)

## Dependency Analysis
The project depends on:
- React and ReactDOM for UI rendering
- Vite for development and build tooling
- Tailwind CSS v4 for styling
- Lucide React icons for consistent iconography
- Google Fonts for typography

```mermaid
graph LR
P["package.json"] --> R["react"]
P --> RD["react-dom"]
P --> V["vite"]
P --> T["tailwindcss"]
P --> L["lucide-react"]
V["vite.config.js"] --> RP["@vitejs/plugin-react"]
V --> TW["@tailwindcss/vite"]
```

**Diagram sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)

**Section sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)

## Performance Considerations
- Static site generation produces optimized assets for fast loading
- Single-page design reduces navigation overhead
- Images are imported directly; ensure they are appropriately sized to avoid heavy payloads
- Clipboard operations may fall back to prompt when APIs are unavailable
- Avoid adding heavy third-party libraries beyond what is already used

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Development server not starting: ensure Node.js LTS is installed and run npm install followed by npm run dev
- Production build errors: verify dependencies and run npm run build; preview with npm run preview
- Form submissions not saving data: expected behavior; forms only open WhatsApp with pre-filled messages
- Photo attachment missing: users must manually attach photos in WhatsApp after opening the chat
- UPI copy not working: clipboard API may be blocked; use the fallback prompt or manually copy the UPI ID
- Trust details outdated: confirm UPI ID, contact number, email, and social links before going live

**Section sources**
- [README.md:5-26](file://treat-on-street-website/README.md#L5-L26)
- [README.md:44-60](file://treat-on-street-website/README.md#L44-L60)
- [main.jsx:20-23](file://treat-on-street-website/src/main.jsx#L20-L23)

## Conclusion
The Treat on Street Trust website delivers a clear, accessible, and actionable digital presence tailored to animal welfare in Bharatpur, Rajasthan. It communicates the trust’s mission, showcases real impact, and channels user engagement through WhatsApp for rescue reports, volunteer interest, adoption inquiries, and donations. As a frontend-only solution, it prioritizes simplicity, speed, and reliability while leaving room for future backend integrations such as databases, admin dashboards, and payment processing.

[No sources needed since this section summarizes without analyzing specific files]