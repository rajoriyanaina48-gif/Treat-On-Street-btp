# Website Sections

<cite>
**Referenced Files in This Document**
- [index.html](file://treat-on-street-website/index.html)
- [main.jsx](file://treat-on-street-website/src/main.jsx)
- [README.md](file://treat-on-street-website/README.md)
- [package.json](file://treat-on-street-website/package.json)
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
This document explains every website section of the Treat on Street Trust site, including how users interact with each part, how navigation works, and how external services like WhatsApp and UPI are integrated. The site is a single-page React application built with Vite and Tailwind CSS v4. It focuses on animal rescue awareness, reporting injured animals, volunteer interest, adoption enquiries, donations, and contact information.

The site uses anchor-based routing for navigation, a mobile-responsive layout, and a clear visual hierarchy that guides visitors from introduction to action. Forms do not store data in a database; instead, they open WhatsApp chats with pre-filled messages. Donations use a copied UPI ID or a supplied QR code rather than an online payment gateway.

**Section sources**
- [README.md:1-48](file://treat-on-street-website/README.md#L1-L48)
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)

## Project Structure
The project is a small frontend-only website:

- `index.html` defines the page shell, meta tags, fonts, and the root element where React mounts.
- `src/main.jsx` contains the complete React application, including all sections, state, user interactions, and external integrations.
- `src/assets` holds images such as the logo, donation QR code, and trust-supplied publication/story pages.
- `package.json` declares dependencies for React, Vite, Tailwind CSS, and Lucide icons.
- `README.md` documents setup, sections, form behaviour, trust details, and deployment notes.

```mermaid
graph TB
HTML["index.html<br/>Page shell, fonts, root"] --> MAIN["src/main.jsx<br/>React App, sections, state"]
ASSETS["src/assets/*<br/>Logo, QR, story images"] --> MAIN
PKG["package.json<br/>Vite, React, Tailwind, Lucide"] --> MAIN
README["README.md<br/>Setup, sections, behaviour"] --> MAIN
```

**Diagram sources**
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [README.md:62-80](file://treat-on-street-website/README.md#L62-L80)

**Section sources**
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [README.md:62-80](file://treat-on-street-website/README.md#L62-L80)

## Core Components
The main application component renders the full single-page experience. Key responsibilities include:

- Managing global UI state for the mobile menu, lightbox image view, and UPI copy feedback.
- Rendering all website sections using semantic HTML-like JSX structure.
- Handling form submissions by constructing WhatsApp messages and opening them in a new tab.
- Providing anchor-based navigation links across the page.
- Integrating external services through URLs and clipboard APIs.

```mermaid
classDiagram
class App {
+boolean open
+boolean copied
+string|number|null lightbox
+sendReport(e) void
+sendVolunteer(e) void
+copyUPI() void
}
```

**Diagram sources**
- [main.jsx:18-25](file://treat-on-street-website/src/main.jsx#L18-L25)

**Section sources**
- [main.jsx:18-53](file://treat-on-street-website/src/main.jsx#L18-L53)

## Architecture Overview
At runtime, the browser loads `index.html`, which mounts the React app into the `root` div. The React app imports styles and assets, then renders the full page content. Navigation is handled by anchor links that scroll to section IDs. User actions trigger local state changes or external URL openings.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant HTML as "index.html"
participant React as "App (main.jsx)"
participant External as "WhatsApp / UPI / Clipboard"
Browser->>HTML : Load page
HTML->>React : Mount root element
React->>React : Render sections and navigation
User->>React : Click anchor link
React-->>Browser : Scroll to section
User->>React : Submit report/volunteer form
React->>External : Open WhatsApp chat with message
User->>React : Copy UPI ID
React->>External : Write to clipboard or prompt
```

**Diagram sources**
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)
- [main.jsx:18-53](file://treat-on-street-website/src/main.jsx#L18-L53)

## Detailed Component Analysis

### Hero Section
The hero introduces the trust, presents its mission, and provides call-to-action buttons. It includes:

- A headline and short description about rescuing injured street animals.
- Primary CTA linking to the donation section.
- Secondary link to the about section.
- A proof badge showing “13,000+ animals rescued so far.”
- Supporting imagery and a care stamp.

User interaction flow:
- Clicking “Help an animal” scrolls to the donation section.
- Clicking “Discover our mission” scrolls to the about section.

Visual hierarchy:
- Eyebrow text establishes purpose.
- Large heading emphasizes impact.
- Buttons guide toward donation and mission.

Implementation details:
- Anchor links use `href="#donate"` and `href="#about"`.
- The hero includes static impact text and supporting visuals imported from assets.

**Section sources**
- [main.jsx:26-33](file://treat-on-street-website/src/main.jsx#L26-L33)

### About Section
The about section explains the trust’s mission and values:

- Mission statement focused on dignity, comfort, and compassion.
- Values cards for compassion, healing care, and safety.
- Link to the work process section.

User interaction flow:
- Users read the mission and values.
- They can navigate to the work process via anchor link.

Implementation details:
- Section ID is `about`.
- Content is structured with headings, lead paragraph, and value articles.

**Section sources**
- [main.jsx:34-34](file://treat-on-street-website/src/main.jsx#L34-L34)

### Work Process Section
The work process section details the rescue methodology:

- Rescue & relief
- Treatment & healing
- Safe care & shelter
- Community & awareness

Each step is presented as a numbered card with icon, title, and description.

User interaction flow:
- Users scroll down from the hero or about section.
- Cards visually communicate the end-to-end rescue journey.

Implementation details:
- Section ID is `work`.
- Cards use consistent markup and icons.

**Section sources**
- [main.jsx:35-35](file://treat-on-street-website/src/main.jsx#L35-L35)

### Impact Counter
The impact counter showcases the trust’s reported rescue count:

- Displays “13,000+ rescues.”
- Includes supporting imagery from trust-supplied materials.
- Links back to the donation section.

User interaction flow:
- Users see the number and supporting narrative.
- They can choose to donate via the provided CTA.

Implementation details:
- Section ID is `impact`.
- Text states the number is shared by the trust.

**Section sources**
- [main.jsx:36-36](file://treat-on-street-website/src/main.jsx#L36-L36)
- [README.md:35-35](file://treat-on-street-website/README.md#L35-L35)

### Real Stories Gallery with Lightbox
The real stories gallery displays original publication and activity pages supplied by the trust:

- Story buttons open a lightbox view of specific pages.
- Gallery grid shows multiple images with labels.
- Selecting any image opens the lightbox overlay.

User interaction flow:
- Click a story button or gallery image.
- Lightbox appears with the selected image.
- Click outside or close button to dismiss.

Implementation details:
- Lightbox state controls visibility and selected image source.
- Gallery items map image sources to descriptive labels.

```mermaid
flowchart TD
Start(["User clicks story/gallery image"]) --> SetLightbox["Set lightbox state to image source"]
SetLightbox --> Overlay["Overlay displays enlarged image"]
Overlay --> CloseAction{"User closes?"}
CloseAction --> |Yes| ClearLightbox["Clear lightbox state"]
CloseAction --> |No| Overlay
ClearLightbox --> End(["Back to gallery"])
```

**Diagram sources**
- [main.jsx:19-19](file://treat-on-street-website/src/main.jsx#L19-L19)
- [main.jsx:23-24](file://treat-on-street-website/src/main.jsx#L23-L24)
- [main.jsx:37-38](file://treat-on-street-website/src/main.jsx#L37-L38)
- [main.jsx:48-48](file://treat-on-street-website/src/main.jsx#L48-L48)

**Section sources**
- [main.jsx:23-24](file://treat-on-street-website/src/main.jsx#L23-L24)
- [main.jsx:37-38](file://treat-on-street-website/src/main.jsx#L37-L38)
- [main.jsx:48-48](file://treat-on-street-website/src/main.jsx#L48-L48)

### Injured Animal Report Form
The report form collects urgent animal rescue information:

- Fields include animal type, reporter name, location, condition, mobile number, optional photo, and additional details.
- On submit, it constructs a WhatsApp message and opens a chat with the trust’s phone number.
- A hint instructs users to attach the selected photo manually in WhatsApp.

User interaction flow:
- Fill required fields.
- Click “Send report on WhatsApp.”
- WhatsApp opens with pre-filled message.
- Attach photo manually if needed.

```mermaid
sequenceDiagram
participant User as "User"
participant Form as "Report Form"
participant WA as "WhatsApp"
User->>Form : Submit form
Form->>Form : Build message from FormData
Form->>WA : Open wa.me link with encoded message
WA-->>User : Chat window with prefilled text
User->>WA : Attach photo manually
```

**Diagram sources**
- [main.jsx:20-20](file://treat-on-street-website/src/main.jsx#L20-L20)
- [main.jsx:39-39](file://treat-on-street-website/src/main.jsx#L39-L39)

**Section sources**
- [main.jsx:20-20](file://treat-on-street-website/src/main.jsx#L20-L20)
- [main.jsx:39-39](file://treat-on-street-website/src/main.jsx#L39-L39)
- [README.md:44-48](file://treat-on-street-website/README.md#L44-L48)

### Volunteer Registration Form
The volunteer form captures interest in helping:

- Fields include name, mobile, city/area, area of interest, availability, and optional message.
- On submit, it opens WhatsApp with a pre-filled volunteer interest message.

User interaction flow:
- Fill fields.
- Click “Register interest on WhatsApp.”
- WhatsApp opens with prefilled message.

```mermaid
sequenceDiagram
participant User as "User"
participant Form as "Volunteer Form"
participant WA as "WhatsApp"
User->>Form : Submit form
Form->>Form : Build volunteer message
Form->>WA : Open wa.me link with encoded message
WA-->>User : Chat window with prefilled text
```

**Diagram sources**
- [main.jsx:21-21](file://treat-on-street-website/src/main.jsx#L21-L21)
- [main.jsx:40-40](file://treat-on-street-website/src/main.jsx#L40-L40)

**Section sources**
- [main.jsx:21-21](file://treat-on-street-website/src/main.jsx#L21-L21)
- [main.jsx:40-40](file://treat-on-street-website/src/main.jsx#L40-L40)
- [README.md:44-48](file://treat-on-street-website/README.md#L44-L48)

### Adoption/Fostering Enquiry Section
The adoption/fostering enquiry section directs users to WhatsApp:

- Encourages adoption over shopping.
- Provides a WhatsApp link with a predefined message asking about adoption or fostering opportunities.

User interaction flow:
- Click the CTA.
- WhatsApp opens with the predefined message.

Implementation details:
- Uses a direct WhatsApp URL with encoded text.

**Section sources**
- [main.jsx:41-41](file://treat-on-street-website/src/main.jsx#L41-L41)

### Donation Area with UPI Support
The donation section explains how contributions help:

- Lists supported areas: rescue, treatment, food, safe recovery.
- Shows the verified UPI ID and a copy button.
- Displays a supplied QR code for scanning.
- Includes a disclaimer to verify the recipient name in the UPI app.

User interaction flow:
- Click “Copy UPI” to copy the ID to clipboard.
- Alternatively, scan the QR code with a UPI app.
- Complete payment manually in the UPI app.

```mermaid
flowchart TD
Start(["User enters donation section"]) --> ChooseMethod{"Choose payment method"}
ChooseMethod --> |Copy UPI| CopyID["Click Copy UPI"]
CopyID --> Clipboard["Write UPI ID to clipboard"]
Clipboard --> OpenUPI["Open UPI app and paste ID"]
ChooseMethod --> |Scan QR| ScanQR["Scan QR with UPI app"]
ScanUPI["Complete payment in UPI app"] --> Done(["Donation complete"])
OpenUPI --> ScanUPI
```

**Diagram sources**
- [main.jsx:15-15](file://treat-on-street-website/src/main.jsx#L15-L15)
- [main.jsx:22-22](file://treat-on-street-website/src/main.jsx#L22-L22)
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)

**Section sources**
- [main.jsx:15-15](file://treat-on-street-website/src/main.jsx#L15-L15)
- [main.jsx:22-22](file://treat-on-street-website/src/main.jsx#L22-L22)
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)
- [README.md:50-58](file://treat-on-street-website/README.md#L50-L58)

### Contact Information and Social Media Links
The contact section provides multiple ways to reach the trust:

- WhatsApp CTA with predefined message.
- Phone number link.
- Email link.
- Location text.
- Instagram and YouTube links.

User interaction flow:
- Click any contact option to initiate communication.

Implementation details:
- Uses `tel:` and `mailto:` protocols.
- Social links open in new tabs.

**Section sources**
- [main.jsx:43-43](file://treat-on-street-website/src/main.jsx#L43-L43)
- [README.md:50-58](file://treat-on-street-website/README.md#L50-L58)

### Navigation System
Navigation is anchor-based and mobile-responsive:

- Top bar shows a tagline and location.
- Header contains brand logo and navigation links.
- Mobile menu toggles open/close state.
- Each nav item links to a section ID.
- A prominent “Support a life” CTA links to the donation section.

User interaction flow:
- Desktop: click nav links to jump to sections.
- Mobile: open menu, select link, menu closes automatically.

Implementation details:
- Nav array maps display text to section IDs.
- Menu button toggles `open` state.
- Links set `href` to `#id`.

```mermaid
flowchart TD
Start(["User loads page"]) --> Header["Header renders brand and nav"]
Header --> DesktopNav{"Desktop?"}
DesktopNav --> |Yes| AnchorClick["Click anchor link"]
DesktopNav --> |No| ToggleMenu["Toggle mobile menu"]
ToggleMenu --> SelectLink["Select nav link"]
SelectLink --> CloseMenu["Close menu"]
AnchorClick --> ScrollTo["Scroll to section"]
CloseMenu --> ScrollTo
```

**Diagram sources**
- [main.jsx:17-17](file://treat-on-street-website/src/main.jsx#L17-L17)
- [main.jsx:27-30](file://treat-on-street-website/src/main.jsx#L27-L30)

**Section sources**
- [main.jsx:17-17](file://treat-on-street-website/src/main.jsx#L17-L17)
- [main.jsx:27-30](file://treat-on-street-website/src/main.jsx#L27-L30)

### Visual Hierarchy and Responsive Design Patterns
The site uses a premium visual system with:

- Consistent section kickers and headings.
- Clear CTAs and secondary links.
- Image galleries and lightbox overlays.
- Mobile-first responsive classes and layout adjustments.
- Icons from Lucide for visual cues.

These patterns ensure readability on small screens and strong emphasis on key actions like donating, reporting, and contacting.

**Section sources**
- [main.jsx:26-48](file://treat-on-street-website/src/main.jsx#L26-L48)
- [README.md:3-3](file://treat-on-street-website/README.md#L3-L3)

## Dependency Analysis
The application depends on:

- React and ReactDOM for rendering.
- Vite for development and build tooling.
- Tailwind CSS v4 for styling.
- Lucide React for icons.
- Google Fonts for typography.

```mermaid
graph TB
APP["App (main.jsx)"] --> REACT["React"]
APP --> LUCIDE["Lucide React Icons"]
APP --> STYLES["Tailwind CSS v4"]
BUILD["Vite"] --> APP
HTML["index.html"] --> APP
```

**Diagram sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)
- [main.jsx:1-5](file://treat-on-street-website/src/main.jsx#L1-L5)

**Section sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)
- [main.jsx:1-5](file://treat-on-street-website/src/main.jsx#L1-L5)

## Performance Considerations
- Single-page design avoids full page reloads for navigation.
- Images are imported directly; large asset files may affect initial load time.
- Clipboard API usage is lightweight and only triggered on user action.
- No backend calls reduce network overhead during normal browsing.
- Production builds should optimize assets and consider lazy loading for heavy images if added later.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:

- Forms do not save data: This is expected. Submissions open WhatsApp chats; no database is present.
- Photo attachment missing: The form does not upload photos automatically. Users must attach the selected photo manually in WhatsApp after the chat opens.
- UPI copy fails: If clipboard access is blocked, the app falls back to a prompt dialog.
- WhatsApp link does not open: Ensure the device supports `wa.me` links and has WhatsApp installed or accessible via web.
- QR code not recognized: Verify the QR image is correct and scanned with a UPI app.

**Section sources**
- [README.md:44-48](file://treat-on-street-website/README.md#L44-L48)
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)

## Conclusion
The Treat on Street Trust website presents a clear, action-oriented experience focused on animal welfare. It combines informative sections with practical tools: reporting injured animals, registering volunteer interest, exploring real stories, making donations via UPI, and contacting the trust through multiple channels. The architecture is intentionally simple and frontend-only, prioritizing accessibility and immediate user action while deferring backend features to future phases.

[No sources needed since this section summarizes without analyzing specific files]