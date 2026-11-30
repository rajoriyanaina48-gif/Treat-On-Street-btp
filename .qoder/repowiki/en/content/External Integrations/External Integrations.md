# External Integrations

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
8. [Security Considerations](#security-considerations)
9. [Configuration and Environment Variables](#configuration-and-environment-variables)
10. [Testing Strategies](#testing-strategies)
11. [Troubleshooting Guide](#troubleshooting-guide)
12. [Conclusion](#conclusion)

## Introduction
This document explains the external integrations used by the Treat on Street Trust website. The site is a frontend-only React application built with Vite and Tailwind CSS. It does not include a backend, database, or payment gateway. External interactions are performed directly from the browser:

- WhatsApp API integration for pre-filled rescue reports, volunteer interest, adoption enquiries, and direct contact.
- UPI payment guidance using a displayed QR code and a copyable UPI ID.
- Social media connections to Instagram and YouTube profiles.

The README confirms that form submissions open WhatsApp chats with pre-filled messages and that no data is stored server-side.

**Section sources**
- [README.md:1-80](file://treat-on-street-website/README.md#L1-L80)

## Project Structure
The relevant integration logic lives in the single-page React application. Assets such as the logo, donation QR image, and supplied publication images are imported alongside the main component.

```mermaid
graph TB
App["React App<br/>src/main.jsx"] --> WhatsApp["WhatsApp Links<br/>wa.me URLs"]
App --> UPI["UPI Payment UI<br/>QR + Copy Button"]
App --> Socials["Social Profiles<br/>Instagram + YouTube"]
App --> Assets["Local Assets<br/>Logo, QR, Images"]
Style["Tailwind + Custom CSS<br/>src/style.css"] --> App
```

**Diagram sources**
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

**Section sources**
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)
- [style.css:1-20](file://treat-on-street-website/src/style.css#L1-L20)

## Core Components
The external integrations are implemented as small, focused behaviors inside the main React component:

- WhatsApp URL construction for different forms and actions.
- Clipboard-based UPI ID copying with a fallback prompt.
- Direct links to Instagram and YouTube.
- A floating WhatsApp action button.

Key implementation points:

- WhatsApp phone number is configured once and reused across multiple links and message builders.
- Form submissions build structured text messages and open `https://wa.me` links with encoded text.
- UPI ID is copied using the modern clipboard API, with a `window.prompt` fallback when clipboard access fails.
- Social links open in new tabs with safe navigation attributes.

**Section sources**
- [main.jsx:15-23](file://treat-on-street-website/src/main.jsx#L15-L23)
- [main.jsx:39-43](file://treat-on-street-website/src/main.jsx#L39-L43)
- [main.jsx:47-48](file://treat-on-street-website/src/main.jsx#L47-L48)

## Architecture Overview
At runtime, user interactions trigger one of three external flows:

1. **WhatsApp flow**: User submits a form or clicks a WhatsApp link. The app builds a message string, encodes it, and opens a WhatsApp chat URL.
2. **UPI flow**: User scans the displayed QR code or copies the UPI ID to complete payment through their UPI app.
3. **Social flow**: User clicks an Instagram or YouTube link and is redirected to the trust’s public profile.

```mermaid
sequenceDiagram
participant User as "User"
participant App as "React App<br/>src/main.jsx"
participant Browser as "Browser"
participant WA as "WhatsApp Web/App"
participant UPIApp as "UPI App"
participant Social as "Instagram / YouTube"
User->>App : Submit report or volunteer form
App->>App : Build pre-filled message
App->>Browser : Open wa.me URL with encoded text
Browser-->>WA : Launch WhatsApp chat
User->>App : Click Copy UPI
App->>Browser : navigator.clipboard.writeText(UPI)
Browser-->>App : Success or error
App->>Browser : window.prompt fallback on error
User->>App : Click Instagram or YouTube link
App->>Browser : Open social profile URL
Browser-->>Social : Redirect to platform
```

**Diagram sources**
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)
- [main.jsx:41-43](file://treat-on-street-website/src/main.jsx#L41-L43)

## Detailed Component Analysis

### WhatsApp Integration
The WhatsApp integration supports several user journeys:

| Journey | Trigger | Message Purpose | Target |
|---|---|---|---|
| Injured animal report | Form submission | Rescue details including animal type, location, condition, reporter name, mobile, and additional details | Trust WhatsApp number |
| Volunteer interest | Form submission | Volunteer name, phone, city, area of interest, availability, and optional message | Trust WhatsApp number |
| Adoption or fostering enquiry | CTA button | Pre-filled request asking about adoption or fostering opportunities | Trust WhatsApp number |
| General contact | CTA button | Pre-filled greeting asking how to help | Trust WhatsApp number |
| Floating action button | Always visible | Direct WhatsApp chat without pre-filled text | Trust WhatsApp number |

#### URL Construction Rules
- Base URL: `https://wa.me/<country_code><phone_number>`
- Country code: `91` (India)
- Phone number variable: configured once and reused
- Text parameter: `text=<URL-encoded_message>`
- Link behavior: opened in a new tab with `noopener,noreferrer` for security

#### Message Formatting
- Rescue report includes clear sections for animal type, exact location, condition, reporter identity, contact number, and narrative details.
- Volunteer interest includes name, phone, city, interest area, availability, and optional message.
- Enquiry messages use concise, polite pre-filled text so users can edit before sending.

```mermaid
flowchart TD
Start(["Form Submission"]) --> ReadFields["Read Form Fields"]
ReadFields --> BuildMessage["Build Structured Message"]
BuildMessage --> Encode["URL-Encode Message"]
Encode --> ConstructURL["Construct wa.me URL"]
ConstructURL --> OpenChat["Open New Tab with WhatsApp Chat"]
OpenChat --> End(["User Sends Message Manually"])
```

**Diagram sources**
- [main.jsx:20-21](file://treat-on-street-website/src/main.jsx#L20-L21)

**Section sources**
- [main.jsx:20-21](file://treat-on-street-website/src/main.jsx#L20-L21)
- [main.jsx:41-43](file://treat-on-street-website/src/main.jsx#L41-L43)
- [main.jsx:47-48](file://treat-on-street-website/src/main.jsx#L47-L48)

### UPI Payment Integration
The donation section provides two ways to pay:

1. **QR Code Display**: A static QR image is shown under a “Scan & Support” card. Users scan it with any UPI app.
2. **UPI ID Copy**: A button copies the trust’s UPI ID to the clipboard. If clipboard access fails, a prompt asks the user to copy it manually.

Important UX notes:
- The UPI ID is displayed prominently.
- A disclaimer reminds donors to verify the recipient name in their UPI app before paying.
- No payment confirmation, receipt generation, or webhook handling exists in this frontend-only build.

```mermaid
flowchart TD
Start(["Donation Section"]) --> ShowQR["Display QR Image"]
Start --> ShowUPI["Display UPI ID"]
ShowUPI --> CopyClick["User Clicks Copy UPI"]
CopyClick --> TryClipboard["Try navigator.clipboard.writeText"]
TryClipboard --> ClipboardOK{"Clipboard Success?"}
ClipboardOK --> |Yes| SetCopied["Show Copied Feedback"]
ClipboardOK --> |No| FallbackPrompt["Show window.prompt to Copy UPI"]
ShowQR --> Scan["User Scans QR in UPI App"]
Scan --> Pay["User Completes Payment in UPI App"]
```

**Diagram sources**
- [main.jsx:15-16](file://treat-on-street-website/src/main.jsx#L15-L16)
- [main.jsx:22-22](file://treat-on-street-website/src/main.jsx#L22-L22)
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)

**Section sources**
- [main.jsx:15-16](file://treat-on-street-website/src/main.jsx#L15-L16)
- [main.jsx:22-22](file://treat-on-street-website/src/main.jsx#L22-L22)
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)
- [README.md:41-58](file://treat-on-street-website/README.md#L41-L58)
- [README.md:75-80](file://treat-on-street-website/README.md#L75-L80)

### Social Media Platform Connections
The contact section connects users to the trust’s public social profiles:

- Instagram: Opens the trust’s Instagram profile in a new tab.
- YouTube: Opens the trust’s YouTube channel in a new tab.
- Both links use `target="_blank"` and `rel="noreferrer"` for safer navigation.

Brand consistency is maintained by keeping the same organization name, location, and tone across pages. The README also documents the current social URLs, which should be confirmed before going live.

```mermaid
sequenceDiagram
participant User as "User"
participant App as "React App<br/>src/main.jsx"
participant Browser as "Browser"
participant IG as "Instagram"
participant YT as "YouTube"
User->>App : Click Instagram link
App->>Browser : Open Instagram profile URL
Browser-->>IG : Redirect to Instagram
User->>App : Click YouTube link
App->>Browser : Open YouTube profile URL
Browser-->>YT : Redirect to YouTube
```

**Diagram sources**
- [main.jsx:43-43](file://treat-on-street-website/src/main.jsx#L43-L43)

**Section sources**
- [main.jsx:43-43](file://treat-on-street-website/src/main.jsx#L43-L43)
- [README.md:50-58](file://treat-on-street-website/README.md#L50-L58)

## Dependency Analysis
External dependencies are minimal and mostly client-driven:

- React and ReactDOM render the application.
- Lucide React provides icons used throughout the UI.
- Tailwind CSS and its Vite plugin provide styling utilities.
- External services are accessed via browser APIs and standard HTTP redirects:
  - WhatsApp via `https://wa.me`.
  - UPI apps via QR scanning and clipboard operations.
  - Instagram and YouTube via public profile URLs.

```mermaid
graph LR
Package["package.json"] --> React["react, react-dom"]
Package --> Vite["vite"]
Package --> Tailwind["tailwindcss"]
Package --> Icons["lucide-react"]
App["src/main.jsx"] --> WA["WhatsApp API<br/>wa.me"]
App --> Clipboard["Browser Clipboard API"]
App --> Social["Instagram / YouTube"]
```

**Diagram sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [main.jsx:1-6](file://treat-on-street-website/src/main.jsx#L1-L6)

**Section sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [main.jsx:1-6](file://treat-on-street-website/src/main.jsx#L1-L6)

## Performance Considerations
- All external integrations are lightweight: they rely on redirects and browser APIs rather than heavy network requests.
- WhatsApp links are constructed at runtime; there is no background polling or persistent connection.
- UPI copying uses the native clipboard API, which is fast and requires no server call.
- QR image loading depends on local assets; ensure the QR image is optimized for web delivery.
- Since there is no backend, performance bottlenecks are unlikely to come from external service calls.

[No sources needed since this section provides general guidance]

## Security Considerations
External redirects require careful handling:

- Use `target="_blank"` with `rel="noopener,noreferrer"` for all external links to prevent reverse tabnabbing and reduce information leakage.
- WhatsApp links are constructed with URL-encoded messages to avoid injection issues.
- Clipboard operations should handle failures gracefully; the current fallback uses `window.prompt`, which is less secure but functional when clipboard access is denied.
- Social links should point only to verified trust-owned profiles.
- Do not log sensitive user input such as phone numbers or personal details in client-side analytics or console output.

**Section sources**
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)
- [main.jsx:41-43](file://treat-on-street-website/src/main.jsx#L41-L43)
- [main.jsx:47-48](file://treat-on-street-website/src/main.jsx#L47-L48)

## Configuration and Environment Variables
There are no environment variables defined in the repository. Configuration values are hardcoded in the main component:

| Parameter | Value | Location | Notes |
|---|---|---|---|
| UPI ID | `TREATONSTREET@SBI` | Main component constant | Should be confirmed by the trust before launch |
| Phone number | `9667972610` | Main component constant | Used for WhatsApp links and tel links |
| WhatsApp base URL | `https://wa.me/91<phone>` | Multiple links | Encoded text appended for pre-filled messages |
| Instagram URL | Trust Instagram profile | Contact section | Confirm exact URL before production |
| YouTube URL | Trust YouTube channel | Contact section | Confirm exact URL before production |
| Donation QR asset | Local image import | Main component import | Ensure correct file path and permissions |

Recommended improvement:
- Centralize configuration into a small configuration object or environment-based constants so phone numbers, UPI ID, and social URLs can be updated without editing many lines.

**Section sources**
- [main.jsx:15-16](file://treat-on-street-website/src/main.jsx#L15-L16)
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)
- [main.jsx:41-43](file://treat-on-street-website/src/main.jsx#L41-L43)
- [main.jsx:47-48](file://treat-on-street-website/src/main.jsx#L47-L48)
- [README.md:50-58](file://treat-on-street-website/README.md#L50-L58)

## Testing Strategies
Because external integrations depend on third-party services, testing should cover both UI behavior and redirect correctness:

- WhatsApp form tests:
  - Verify that submitting the injured animal report builds a message containing required fields.
  - Verify that the volunteer form builds a message containing name, phone, city, interest, availability, and optional message.
  - Verify that the generated URL starts with `https://wa.me/91` and contains encoded text.
  - Verify that links open in a new tab with safe navigation attributes.
- UPI tests:
  - Verify that clicking Copy UPI triggers clipboard write with the expected UPI ID.
  - Verify that the fallback prompt appears when clipboard access fails.
  - Verify that the QR image loads and displays correctly.
- Social tests:
  - Verify that Instagram and YouTube links open in new tabs.
  - Verify that the URLs match the trust’s official profiles.
- Accessibility tests:
  - Verify that buttons and links have appropriate labels and keyboard focus behavior.
- Manual cross-device tests:
  - Test WhatsApp opening on mobile and desktop browsers.
  - Test UPI QR scanning on Android and iOS devices.
  - Test clipboard behavior on different browsers and permission states.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:

| Issue | Likely Cause | Resolution |
|---|---|---|
| WhatsApp link does not open | Missing or incorrect phone number, blocked popup, or unsupported browser | Check the configured phone number, allow popups, test on another device |
| Pre-filled message is truncated | Very long message or encoding issue | Keep messages concise and ensure proper URL encoding |
| Copy UPI button does nothing | Clipboard API blocked or unsupported | Use the fallback prompt; inform the user to copy manually |
| QR code does not load | Incorrect asset path or missing file | Verify the QR image import path and file presence |
| Social links go to wrong profile | Outdated or incorrect URL | Update Instagram and YouTube URLs to the trust’s verified profiles |
| Form submission does not save data | Expected behavior in frontend-only build | Inform users that submissions open WhatsApp; no database is present |

**Section sources**
- [README.md:44-49](file://treat-on-street-website/README.md#L44-L49)
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)
- [main.jsx:41-43](file://treat-on-street-website/src/main.jsx#L41-L43)

## Conclusion
The Treat on Street Trust website integrates external services primarily through browser-native mechanisms:

- WhatsApp is used for rescue reporting, volunteer interest, adoption enquiries, and direct contact. Messages are pre-filled and sent manually by the user.
- UPI payments are guided through a displayed QR code and a copyable UPI ID, with no backend payment processing.
- Social media links connect users to the trust’s Instagram and YouTube profiles.

For future phases, consider centralizing configuration, adding robust error boundaries, implementing analytics that respect privacy, and planning a backend if real-time dispatch, receipts, or secure data storage become requirements.

[No sources needed since this section summarizes without analyzing specific files]