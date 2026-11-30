# Donation Section

<cite>
**Referenced Files in This Document**   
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
9. [Security and User Guidance](#security-and-user-guidance)
10. [Conclusion](#conclusion)

## Introduction
This document explains the donation section that supports UPI payments for Treat on Street Trust. It covers the section layout, motivational copy, supported causes list, UPI ID display with copy functionality, QR code integration, payment verification disclaimer, clipboard API usage, Copied state management, fallback prompt mechanism, and QR image handling. It also includes security considerations and user guidance for verifying payment recipients.

The website is a frontend-only React application built with Vite and Tailwind CSS. The donation section is part of a single-page site with anchor navigation.

**Section sources**
- [README.md:28-43](file://treat-on-street-website/README.md#L28-L43)
- [README.md:50-60](file://treat-on-street-website/README.md#L50-L60)
- [README.md:75-79](file://treat-on-street-website/README.md#L75-L79)

## Project Structure
The donation feature lives inside the main React component file. The relevant assets include the trust logo and the supplied donation QR image.

```mermaid
graph TB
App["App component<br/>React entry"] --> DonateSection["Donation section<br/>UPI + QR + Disclaimer"]
App --> ClipboardAPI["Clipboard API<br/>Copy UPI ID"]
App --> QRImage["QR image asset<br/>donation-qr.jpeg"]
App --> StateCopied["Copied state<br/>UI feedback"]
```

**Diagram sources**
- [main.jsx:15-22](file://treat-on-street-website/src/main.jsx#L15-L22)
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)

**Section sources**
- [main.jsx:1-14](file://treat-on-street-website/src/main.jsx#L1-L14)
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)

## Core Components
The donation section provides:
- Motivational copy encouraging donations to support animal rescue and care.
- A supported causes list including:
  - Rescue & emergency support
  - Treatment & medicines
  - Food and daily care
  - Safe recovery and shelter
- A verified UPI ID displayed prominently with a Copy button.
- A QR code image for scanning with any UPI app.
- A disclaimer advising donors to verify the recipient name in their UPI app before paying.

These elements are rendered within a single section element that groups the donation copy, UPI line, and QR card.

**Section sources**
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)

## Architecture Overview
The donation flow is client-side only. There is no backend payment processing. Donors either:
- Copy the UPI ID using the browser’s clipboard API, then paste it into their UPI app; or
- Scan the QR code with their UPI app.

```mermaid
sequenceDiagram
participant User as "Donor"
participant UI as "Donation Section UI"
participant Clipboard as "Browser Clipboard API"
participant UPIApp as "UPI App"
User->>UI : Click "Copy UPI"
UI->>Clipboard : writeText(UPI_ID)
Clipboard-->>UI : success or error
UI->>UI : Set Copied = true (temporary)
UI-->>User : Show "Copied" feedback
User->>UPIApp : Paste UPI ID or scan QR
UPIApp-->>User : Display payee name for verification
```

**Diagram sources**
- [main.jsx:15-22](file://treat-on-street-website/src/main.jsx#L15-L22)
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)

## Detailed Component Analysis

### Donation Section Layout
The donation section contains:
- A kicker and headline emphasizing hope and impact.
- A short paragraph explaining how contributions help rescue, treatment, food, medicines, and safe care.
- A bullet-style list of supported causes.
- A UPI line showing the trust’s UPI ID and a Copy button.
- A disclaimer reminding users to verify the recipient name in their UPI app.
- A QR card with a header, QR image, call-to-action text, and trust branding.

```mermaid
flowchart TD
Start(["Donation Section"]) --> Copy["Motivational copy<br/>and supported causes"]
Copy --> UPI["UPI ID + Copy button"]
UPI --> Disclaimer["Payment verification disclaimer"]
Disclaimer --> QR["QR card with image and CTA"]
QR --> End(["Donor scans or pays via UPI app"])
```

**Diagram sources**
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)

**Section sources**
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)

### UPI ID and Copy Functionality
- The UPI ID is defined as a constant and displayed in the UPI line.
- The Copy button calls a function that attempts to use `navigator.clipboard.writeText`.
- On success, the component sets a temporary `copied` state to show a check icon and “Copied” label.
- If clipboard access fails, the function falls back to `window.prompt`, asking the user to manually copy the UPI ID.

```mermaid
flowchart TD
Enter(["Click Copy UPI"]) --> TryClipboard["Try navigator.clipboard.writeText"]
TryClipboard --> Success{"Write successful?"}
Success --> |Yes| SetCopied["Set copied = true"]
SetCopied --> ResetTimer["Reset after delay"]
ResetTimer --> Exit(["Show 'Copied' briefly"])
Success --> |No| Fallback["window.prompt('Copy UPI ID', UPI)"]
Fallback --> Exit
```

**Diagram sources**
- [main.jsx:15-22](file://treat-on-street-website/src/main.jsx#L15-L22)

**Section sources**
- [main.jsx:15-22](file://treat-on-street-website/src/main.jsx#L15-L22)

### Copied State Management
- The component uses a boolean state variable to track whether the UPI ID has been copied.
- When copying succeeds, the state is set to true and reset after a short timeout.
- The UI conditionally renders a check icon and “Copied” text when the state is true, otherwise it shows a copy icon and “Copy UPI”.

```mermaid
stateDiagram-v2
[*] --> Idle
Idle --> Copied : "Copy UPI success"
Copied --> Idle : "Timeout resets state"
```

**Diagram sources**
- [main.jsx:19-22](file://treat-on-street-website/src/main.jsx#L19-L22)

**Section sources**
- [main.jsx:19-22](file://treat-on-street-website/src/main.jsx#L19-L22)

### QR Code Integration
- The QR image is imported from the assets folder and rendered inside the QR card.
- The QR card includes a header, the QR image, a short instruction to scan with any UPI app, and trust branding.
- The alt text describes the QR as the trust’s UPI QR code.

```mermaid
flowchart TD
Import["Import QR image asset"] --> Render["Render QR card with image"]
Render --> UserAction["User scans QR with UPI app"]
UserAction --> Verify["Verify payee name in UPI app"]
```

**Diagram sources**
- [main.jsx:6-6](file://treat-on-street-website/src/main.jsx#L6-L6)
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)

**Section sources**
- [main.jsx:6-6](file://treat-on-street-website/src/main.jsx#L6-L6)
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)

### Supported Causes List
The supported causes are presented as four items:
- Rescue & emergency support
- Treatment & medicines
- Food and daily care
- Safe recovery and shelter

These items appear under the motivational copy and above the UPI line.

**Section sources**
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)

### Payment Verification Disclaimer
A small disclaimer appears below the UPI line, instructing donors to verify the recipient name shown in their UPI app before completing a payment. This aligns with the README’s guidance to confirm the payee name before paying.

**Section sources**
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)
- [README.md:75-79](file://treat-on-street-website/README.md#L75-L79)

## Dependency Analysis
The donation section depends on:
- React state (`useState`) for managing the `copied` flag.
- Browser APIs:
  - Clipboard API for copying the UPI ID.
  - Prompt API as a fallback.
- Imported assets:
  - Logo and QR image.
- External libraries:
  - Lucide icons used for visual cues (e.g., Copy, Check).

```mermaid
graph LR
React["React useState"] --> CopiedState["Copied state"]
Clipboard["navigator.clipboard"] --> CopyFunction["copyUPI()"]
Prompt["window.prompt"] --> Fallback["Fallback copy"]
Assets["QR image import"] --> QRCard["QR card rendering"]
Icons["Lucide icons"] --> UI["Copy/Check icons"]
```

**Diagram sources**
- [main.jsx:1-3](file://treat-on-street-website/src/main.jsx#L1-L3)
- [main.jsx:6-6](file://treat-on-street-website/src/main.jsx#L6-L6)
- [main.jsx:19-22](file://treat-on-street-website/src/main.jsx#L19-L22)

**Section sources**
- [main.jsx:1-3](file://treat-on-street-website/src/main.jsx#L1-L3)
- [main.jsx:6-6](file://treat-on-street-website/src/main.jsx#L6-L6)
- [main.jsx:19-22](file://treat-on-street-website/src/main.jsx#L19-L22)

## Performance Considerations
- The donation section is lightweight and does not perform network requests.
- Clipboard operations are synchronous from the user’s perspective but may be asynchronous internally; the implementation handles success and failure paths.
- The QR image is a static asset and will be cached by the browser after first load.
- No heavy computations occur during copy or QR interactions.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Copy button does nothing:
  - Some browsers block clipboard access without user gesture or HTTPS context. The fallback prompt should still appear.
  - Ensure the page is served over HTTPS if possible, especially on mobile devices.
- Copied state does not reset:
  - The implementation resets the state after a timeout. If the UI remains in “Copied,” inspect console errors related to timers or state updates.
- QR code not recognized:
  - Confirm the QR image is loaded correctly and not corrupted.
  - Try scanning with another UPI app or device.
- Payee name mismatch:
  - Do not proceed with payment if the payee name does not match the trust. Contact the organization through provided channels to verify the correct UPI ID.

**Section sources**
- [main.jsx:19-22](file://treat-on-street-website/src/main.jsx#L19-L22)
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)

## Security and User Guidance
Security considerations:
- The website does not process payments or collect sensitive data. All payments happen in the donor’s UPI app.
- The UPI ID is displayed statically; there is no dynamic generation or server-side validation.
- The QR image is a static asset supplied by the trust.

User guidance:
- Always verify the payee name shown in your UPI app before confirming payment.
- If the payee name looks incorrect, do not complete the transaction.
- Use official contact channels to confirm the trust’s UPI ID and QR code.
- Be cautious of phishing sites; ensure you are on the official website before donating.

**Section sources**
- [README.md:50-60](file://treat-on-street-website/README.md#L50-L60)
- [README.md:75-79](file://treat-on-street-website/README.md#L75-L79)
- [main.jsx:42-42](file://treat-on-street-website/src/main.jsx#L42-L42)

## Conclusion
The donation section provides a clear, secure, and user-friendly way to support Treat on Street Trust via UPI. It combines motivational messaging, a concise causes list, a copyable UPI ID with fallback support, a scannable QR code, and a strong reminder to verify the recipient. Because the site is frontend-only, all payments occur outside the website in the donor’s UPI app, minimizing risk while maximizing accessibility.

[No sources needed since this section summarizes without analyzing specific files]