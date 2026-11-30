# Interactive Features

<cite>
**Referenced Files in This Document**
- [main.jsx](file://treat-on-street-website/src/main.jsx)
- [style.css](file://treat-on-street-website/src/style.css)
- [index.html](file://treat-on-street-website/index.html)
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
This document explains the interactive features implemented in the Treat on Street Trust website. It focuses on:
- Image gallery with lightbox functionality, click handlers, modal state management, and responsive image loading
- Form handling using the FormData API for injured animal reports and volunteer registrations, including validation patterns, message formatting, and WhatsApp URL generation
- Mobile navigation menu toggle behavior, smooth scrolling, and responsive breakpoints
- Copy-to-clipboard functionality for the UPI ID, visual feedback, and error handling
- Event-driven interactions, React useState-based state management, and accessibility considerations

The site is a single-page React application built with Vite and Tailwind CSS, with custom CSS for layout, responsiveness, and premium visuals.

**Section sources**
- [README.md:1-49](file://treat-on-street-website/README.md#L1-L49)
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)

## Project Structure
The project uses a minimal structure:
- `src/main.jsx` contains the entire React application, including all interactive components and logic
- `src/style.css` defines the responsive design system, animations, and component styles
- `index.html` is the entry point that mounts the React app into the DOM
- `README.md` documents the scope, pages, and frontend-only behavior

```mermaid
graph TB
HTML["index.html"] --> MAIN["src/main.jsx"]
MAIN --> STYLES["src/style.css"]
MAIN --> ASSETS["src/assets/* images"]
MAIN --> EXTERNAL["External services<br/>WhatsApp / Clipboard API"]
```

**Diagram sources**
- [index.html:13-13](file://treat-on-street-website/index.html#L13-L13)
- [main.jsx:1-5](file://treat-on-street-website/src/main.jsx#L1-L5)
- [style.css:1-2](file://treat-on-street-website/src/style.css#L1-L2)

**Section sources**
- [README.md:62-72](file://treat-on-street-website/README.md#L62-L72)
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)

## Core Components
The main application component implements several interactive features:
- Lightbox modal for gallery and story images
- Mobile navigation menu with toggle
- Injured animal report form sending data via WhatsApp
- Volunteer registration form sending data via WhatsApp
- UPI copy button with clipboard API and fallback
- Smooth scrolling and anchor navigation

Key implementation highlights:
- State is managed with React `useState` hooks for menu open/close, copied status, and lightbox image source
- Forms use `onSubmit` handlers that construct messages from `FormData` and open WhatsApp links
- Accessibility attributes are used for menu toggles and lightbox close buttons
- Responsive behavior is handled through CSS media queries

**Section sources**
- [main.jsx:18-49](file://treat-on-street-website/src/main.jsx#L18-L49)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Architecture Overview
The application follows a simple event-driven architecture:
- User interactions trigger React event handlers
- Handlers update local state or call browser APIs (Clipboard, window.open)
- UI updates reactively based on state changes
- Styles control layout, responsiveness, and visual feedback

```mermaid
sequenceDiagram
participant User as "User"
participant App as "React App"
participant Browser as "Browser APIs"
participant WhatsApp as "WhatsApp Web/App"
User->>App : Click gallery image
App->>App : setLightbox(imageSrc)
App-->>User : Render lightbox overlay
User->>App : Submit report/volunteer form
App->>App : Build message from FormData
App->>Browser : window.open(whatsappURL)
Browser-->>WhatsApp : Open chat with prefilled text
User->>App : Click copy UPI
App->>Browser : navigator.clipboard.writeText(UPI)
Browser-->>App : Success/Failure
App-->>User : Show copied feedback or prompt fallback
```

**Diagram sources**
- [main.jsx:19-23](file://treat-on-street-website/src/main.jsx#L19-L23)
- [main.jsx:20-21](file://treat-on-street-website/src/main.jsx#L20-L21)
- [main.jsx:48-48](file://treat-on-street-website/src/main.jsx#L48-L48)

## Detailed Component Analysis

### Image Gallery and Lightbox
The gallery displays trust-supplied images and allows users to view them enlarged in a lightbox overlay.

Behavior:
- Each gallery item is a clickable button that sets the lightbox state to the selected image source
- The lightbox renders conditionally when the state is not null
- Clicking anywhere on the lightbox closes it by resetting the state to null
- Images are responsive and constrained by CSS to fit within viewport dimensions

Accessibility:
- Lightbox close button includes an accessible label
- Gallery items are semantic buttons for keyboard interaction
- Images include descriptive alt text

Responsive image loading:
- Gallery grid adapts across breakpoints
- Lightbox images scale down on smaller screens
- Story section also supports opening original pages in the lightbox

```mermaid
flowchart TD
Start(["Gallery Item Click"]) --> SetState["Set lightbox state to image source"]
SetState --> RenderOverlay{"lightbox state is not null?"}
RenderOverlay --> |Yes| ShowImage["Render lightbox with selected image"]
RenderOverlay --> |No| End(["No change"])
ShowImage --> CloseClick{"User clicks overlay or close button?"}
CloseClick --> |Yes| ResetState["Reset lightbox state to null"]
ResetState --> End
CloseClick --> |No| ShowImage
```

**Diagram sources**
- [main.jsx:23-24](file://treat-on-street-website/src/main.jsx#L23-L24)
- [main.jsx:37-38](file://treat-on-street-website/src/main.jsx#L37-L38)
- [main.jsx:48-48](file://treat-on-street-website/src/main.jsx#L48-L48)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [main.jsx:23-24](file://treat-on-street-website/src/main.jsx#L23-L24)
- [main.jsx:37-38](file://treat-on-street-website/src/main.jsx#L37-L38)
- [main.jsx:48-48](file://treat-on-street-website/src/main.jsx#L48-L48)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

### Form Handling System (Injured Animal Report and Volunteer Registration)
Both forms are frontend-only and submit data by opening a WhatsApp chat with a pre-filled message.

Validation patterns:
- Native HTML validation is used via required attributes on inputs and selects
- Select fields enforce selection before submission
- File input for photos is optional and does not block submission

Message formatting:
- For injured animal reports, the message includes animal type, location, condition, reporter name, phone, details, and a note about sharing the photo manually
- For volunteer registration, the message includes name, phone, city, area of interest, availability, and optional message

WhatsApp URL generation:
- Messages are URL-encoded and appended to a WhatsApp link with the trust’s phone number
- Links open in new tabs with security attributes

Error handling:
- No backend errors; if the user cancels or fails to attach a photo, they must do so manually in WhatsApp after the chat opens

```mermaid
flowchart TD
Start(["Form Submit"]) --> PreventDefault["Prevent default form submission"]
PreventDefault --> CreateFD["Create FormData from form element"]
CreateFD --> BuildMsg["Build formatted message string"]
BuildMsg --> Encode["URL-encode message"]
Encode --> OpenWA["Open WhatsApp URL in new tab"]
OpenWA --> End(["Done"])
```

**Diagram sources**
- [main.jsx:20-21](file://treat-on-street-website/src/main.jsx#L20-L21)

**Section sources**
- [main.jsx:20-21](file://treat-on-street-website/src/main.jsx#L20-L21)
- [README.md:44-48](file://treat-on-street-website/README.md#L44-L48)

### Mobile Navigation Menu
The mobile menu toggles visibility based on state and provides smooth anchor navigation.

Toggle functionality:
- A menu button switches between open and closed states
- When open, the nav receives an additional class to display vertically
- Clicking any nav link closes the menu automatically

Smooth scrolling:
- Global CSS enables smooth scrolling for anchor links
- Scroll padding ensures header content does not overlap section headings

Responsive breakpoints:
- At 680px and below, the menu becomes a full-width dropdown
- Navigation links stack vertically with borders and spacing

Accessibility:
- Menu button has an accessible label describing its action
- Links use standard anchor elements for keyboard navigation

```mermaid
stateDiagram-v2
[*] --> Closed
Closed --> Open : "Click menu button"
Open --> Closed : "Click menu button or nav link"
```

**Diagram sources**
- [main.jsx:19-29](file://treat-on-street-website/src/main.jsx#L19-L29)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [main.jsx:19-29](file://treat-on-street-website/src/main.jsx#L19-L29)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

### Copy-to-Clipboard for UPI ID
The donation section includes a button to copy the UPI ID to the clipboard.

Behavior:
- On click, the handler attempts to write the UPI ID using the Clipboard API
- On success, it sets a copied flag to show visual feedback
- After a short delay, the feedback resets automatically
- If the Clipboard API fails, it falls back to prompting the user to copy the value manually

Visual feedback:
- The button icon and text change to indicate successful copy
- Feedback disappears after a timeout

Error handling:
- Fallback prompt ensures usability even when clipboard access is denied or unavailable

```mermaid
flowchart TD
Start(["Click Copy UPI"]) --> TryCopy["Attempt navigator.clipboard.writeText(UPI)"]
TryCopy --> Success{"Success?"}
Success --> |Yes| SetCopied["Set copied=true"]
SetCopied --> Timeout["Wait 1.8 seconds"]
Timeout --> ResetCopied["Set copied=false"]
Success --> |No| Prompt["Show prompt('Copy UPI ID', UPI)"]
ResetCopied --> End(["Done"])
Prompt --> End
```

**Diagram sources**
- [main.jsx:22-22](file://treat-on-street-website/src/main.jsx#L22-L22)

**Section sources**
- [main.jsx:22-22](file://treat-on-street-website/src/main.jsx#L22-L22)

### Event-Driven Interactions and State Management
The application uses React hooks to manage UI state:
- `open`: Controls mobile menu visibility
- `copied`: Controls UPI copy feedback
- `lightbox`: Controls lightbox overlay and selected image

Event handlers:
- Click handlers for gallery items and lightbox close
- Form submit handlers for report and volunteer forms
- Clipboard API integration for copying UPI ID

Accessibility considerations:
- Buttons have descriptive labels where needed
- Images include alt text
- Anchor links provide clear navigation

```mermaid
classDiagram
class App {
+boolean open
+boolean copied
+string lightbox
+sendReport(event)
+sendVolunteer(event)
+copyUPI()
}
```

**Diagram sources**
- [main.jsx:18-23](file://treat-on-street-website/src/main.jsx#L18-L23)

**Section sources**
- [main.jsx:18-23](file://treat-on-street-website/src/main.jsx#L18-L23)

## Dependency Analysis
The application depends on:
- React and ReactDOM for rendering and state management
- Lucide React icons for UI symbols
- Tailwind CSS via import directive
- Custom CSS for layout, responsiveness, and component styling
- External services: WhatsApp (via URLs) and Clipboard API (optional)

```mermaid
graph TB
APP["App Component"] --> REACT["React Hooks"]
APP --> ICONS["Lucide Icons"]
APP --> CLIPBOARD["Clipboard API"]
APP --> WHATSAPP["WhatsApp URL"]
APP --> CSS["Custom CSS"]
```

**Diagram sources**
- [main.jsx:1-5](file://treat-on-street-website/src/main.jsx#L1-L5)
- [style.css:1-2](file://treat-on-street-website/src/style.css#L1-L2)

**Section sources**
- [main.jsx:1-5](file://treat-on-street-website/src/main.jsx#L1-L5)
- [style.css:1-2](file://treat-on-street-website/src/style.css#L1-L2)

## Performance Considerations
- Single-page application avoids full page reloads; interactions are lightweight
- Lightbox overlay renders only when needed, minimizing DOM updates
- Clipboard operations are asynchronous and include fallbacks to avoid blocking UI
- Responsive images and CSS grids optimize layout performance across devices
- Avoid unnecessary re-renders by keeping state minimal and localized

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Lightbox not closing: Ensure the overlay click handler resets the lightbox state to null
- Form not submitting: Verify required fields are filled; native validation prevents submission otherwise
- WhatsApp link not opening: Check network connectivity and ensure the URL is correctly encoded
- Clipboard copy failing: Use the fallback prompt; inform users to manually copy the UPI ID
- Mobile menu not toggling: Confirm the menu button click handler updates the open state and applies the correct class

**Section sources**
- [main.jsx:19-23](file://treat-on-street-website/src/main.jsx#L19-L23)
- [main.jsx:20-21](file://treat-on-street-website/src/main.jsx#L20-L21)
- [main.jsx:48-48](file://treat-on-street-website/src/main.jsx#L48-L48)

## Conclusion
The Treat on Street Trust website implements essential interactive features using React state management, native browser APIs, and responsive CSS. The gallery lightbox, form handling via WhatsApp, mobile navigation, and UPI copy functionality provide a practical, accessible, and mobile-friendly experience. Future enhancements could include backend integration for form submissions, improved file upload handling, and expanded accessibility testing.

[No sources needed since this section summarizes without analyzing specific files]