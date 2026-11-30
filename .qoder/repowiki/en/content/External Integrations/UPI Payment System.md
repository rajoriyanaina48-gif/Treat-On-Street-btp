# UPI Payment System

<cite>
**Referenced Files in This Document**
- [main.jsx](file://treat-on-street-website/src/main.jsx)
- [README.md](file://treat-on-street-website/README.md)
- [package.json](file://treat-on-street-website/package.json)
- [donation-qr.jpeg](file://treat-on-street-website/src/assets/donation-qr.jpeg)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Security Best Practices](#security-best-practices)
9. [Testing Strategies](#testing-strategies)
10. [Troubleshooting Guide](#troubleshooting-guide)
11. [Conclusion](#conclusion)

## Introduction
This document explains the UPI payment integration for the Treat on Street Trust website. It focuses on how the UPI ID is configured, displayed, copied to the clipboard, and presented alongside a QR code in the donation section. It also covers user experience flow, visual feedback states, security guidance, testing strategies across UPI apps and devices, and troubleshooting for clipboard API compatibility.

The project is a frontend-only React application built with Vite and Tailwind CSS. The donation section includes:
- A verified UPI ID constant.
- A copy-to-clipboard button with success feedback.
- A fallback prompt when clipboard access is unavailable.
- A QR code image supplied by the trust.
- A disclaimer reminding donors to verify the recipient name in their UPI app.

**Section sources**
- [README.md:28-42](file://treat-on-street-website/README.md#L28-L42)
- [README.md:50-60](file://treat-on-street-website/README.md#L50-L60)
- [README.md:75-79](file://treat-on-street-website/README.md#L75-L79)

## Project Structure
The UPI payment feature lives inside the single-page React application. The main component file imports the QR asset and defines the UPI constant used throughout the donation section.

```mermaid
graph TB
App["App component<br/>src/main.jsx"] --> UPI_Constant["UPI constant<br/>TREATONSTREET@SBI"]
App --> CopyUPI_Function["copyUPI function<br/>Clipboard + fallback"]
App --> Donate_Section["Donate section UI<br/>UPI line + QR card"]
Donate_Section --> QR_Image["QR asset<br/>src/assets/donation-qr.jpeg"]
```

**Diagram sources**
- [main.jsx:5-6](file://treat-on-street-website/src/main.jsx#L5-L6)
- [main.jsx:15-22](file://treat-on-street-website/src/main.jsx#L15-L22)
- [main.jsx:42](file://treat-on-street-website/src/main.jsx#L42)

**Section sources**
- [main.jsx:1-14](file://treat-on-street-website/src/main.jsx#L1-L14)
- [main.jsx:42](file://treat-on-street-website/src/main.jsx#L42)
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)

## Core Components
- UPI ID configuration:
  - Defined as a constant at the top of the main component file.
  - Displayed prominently in the donation section under “Verified UPI ID shared by the trust.”
- Clipboard functionality:
  - Uses `navigator.clipboard.writeText()` to copy the UPI ID.
  - On success, sets a temporary “Copied” state that resets after a short delay.
  - Falls back to `window.prompt('Copy UPI ID', UPI)` if clipboard access fails.
- Donation UI:
  - Shows the UPI ID and a copy button with dynamic icon and label based on the copied state.
  - Includes a QR code image imported from assets.
  - Displays a disclaimer advising donors to verify the recipient name in their UPI app before paying.

Key implementation references:
- UPI constant definition and usage: [main.jsx:15](file://treat-on-street-website/src/main.jsx#L15), [main.jsx:42](file://treat-on-street-website/src/main.jsx#L42)
- Clipboard logic and fallback: [main.jsx:22](file://treat-on-street-website/src/main.jsx#L22)
- Donation section layout and QR display: [main.jsx:42](file://treat-on-street-website/src/main.jsx#L42)

**Section sources**
- [main.jsx:15-22](file://treat-on-street-website/src/main.jsx#L15-L22)
- [main.jsx:42](file://treat-on-street-website/src/main.jsx#L42)

## Architecture Overview
The donation workflow connects the UI, state, and browser APIs:

```mermaid
sequenceDiagram
participant User as "Donor"
participant UI as "Donate Section UI"
participant State as "React State (copied)"
participant Clipboard as "navigator.clipboard"
participant Fallback as "window.prompt"
participant UPI_App as "UPI App"
User->>UI : Click "Copy UPI"
UI->>State : Set copied = true temporarily
UI->>Clipboard : writeText(UPI)
alt Clipboard available
Clipboard-->>UI : Success
UI->>State : Reset copied after timeout
else Clipboard not available
UI->>Fallback : Prompt to copy UPI manually
Fallback-->>User : Manual copy instruction
end
User->>UPI_App : Scan QR or enter UPI ID
UPI_App-->>User : Show recipient name for verification
```

**Diagram sources**
- [main.jsx:19-22](file://treat-on-street-website/src/main.jsx#L19-L22)
- [main.jsx:42](file://treat-on-street-website/src/main.jsx#L42)

## Detailed Component Analysis

### UPI Configuration and Display
- The UPI ID is defined once as a constant and reused in the donation section.
- The donation section displays:
  - A label indicating it is a verified UPI ID.
  - The UPI ID value.
  - A copy button with dynamic text and icon.
  - A disclaimer about verifying the recipient name.

Visual reference:
- UPI constant: [main.jsx:15](file://treat-on-street-website/src/main.jsx#L15)
- Donation section rendering: [main.jsx:42](file://treat-on-street-website/src/main.jsx#L42)

**Section sources**
- [main.jsx:15](file://treat-on-street-website/src/main.jsx#L15)
- [main.jsx:42](file://treat-on-street-website/src/main.jsx#L42)

### Clipboard Functionality and Error Handling
- Primary path:
  - Calls `navigator.clipboard.writeText(UPI)`.
  - On success, sets a temporary “Copied” state and resets it after a timeout.
- Fallback path:
  - If clipboard API throws, shows `window.prompt('Copy UPI ID', UPI)` so users can manually copy.

Implementation reference:
- Clipboard logic: [main.jsx:22](file://treat-on-street-website/src/main.jsx#L22)

```mermaid
flowchart TD
Start(["Click Copy UPI"]) --> TryClipboard["Try navigator.clipboard.writeText(UPI)"]
TryClipboard --> |Success| SetCopied["Set copied = true"]
SetCopied --> Timeout["Wait briefly"]
Timeout --> ResetCopied["Reset copied = false"]
TryClipboard --> |Error| Prompt["Show window.prompt to copy UPI"]
Prompt --> End(["Done"])
ResetCopied --> End
```

**Diagram sources**
- [main.jsx:22](file://treat-on-street-website/src/main.jsx#L22)

**Section sources**
- [main.jsx:22](file://treat-on-street-website/src/main.jsx#L22)

### QR Code Implementation and Asset Management
- The QR image is imported from the assets folder and rendered in the donation section.
- The donation section includes:
  - A header “SCAN & SUPPORT”.
  - The QR image.
  - A short description encouraging scanning with any UPI app.
  - A brand footer “TREAT ON STREET TRUST · BHARATPUR”.

Asset reference:
- QR import: [main.jsx:6](file://treat-on-street-website/src/main.jsx#L6)
- QR rendering: [main.jsx:42](file://treat-on-street-website/src/main.jsx#L42)
- QR asset file: [donation-qr.jpeg](file://treat-on-street-website/src/assets/donation-qr.jpeg)

**Section sources**
- [main.jsx:6](file://treat-on-street-website/src/main.jsx#L6)
- [main.jsx:42](file://treat-on-street-website/src/main.jsx#L42)
- [donation-qr.jpeg](file://treat-on-street-website/src/assets/donation-qr.jpeg)

### User Experience Flow: From QR Scanning to Manual Copy
End-to-end flow:
1. Donor lands on the donation section.
2. Donor sees the verified UPI ID and a copy button.
3. Donor clicks “Copy UPI”:
   - If supported, the UPI ID is copied and the button briefly shows “Copied”.
   - If unsupported, a prompt appears instructing manual copying.
4. Donor scans the QR code using a UPI app or enters the UPI ID manually.
5. The UPI app displays the recipient name; donor verifies before confirming payment.

```mermaid
flowchart TD
A["Open Donation Section"] --> B["View Verified UPI ID"]
B --> C{"Click Copy UPI?"}
C --> |Yes| D["Try clipboard API"]
D --> |Success| E["Show 'Copied' feedback"]
D --> |Error| F["Show prompt to copy manually"]
C --> |No| G["Scan QR with UPI App"]
E --> H["Open UPI App"]
F --> H
G --> H
H --> I["Verify Recipient Name"]
I --> J["Confirm Payment"]
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

## Dependency Analysis
The UPI payment feature depends on:
- React state for UI feedback (`copied`).
- Browser APIs:
  - `navigator.clipboard` for modern clipboard access.
  - `window.prompt` as a fallback.
- Static asset:
  - QR image imported from `src/assets/donation-qr.jpeg`.

```mermaid
graph LR
MainJSX["src/main.jsx"] --> ClipboardAPI["navigator.clipboard"]
MainJSX --> PromptAPI["window.prompt"]
MainJSX --> QRAsset["src/assets/donation-qr.jpeg"]
```

**Diagram sources**
- [main.jsx:22](file://treat-on-street-website/src/main.jsx#L22)
- [main.jsx:6](file://treat-on-street-website/src/main.jsx#L6)

**Section sources**
- [main.jsx:22](file://treat-on-street-website/src/main.jsx#L22)
- [main.jsx:6](file://treat-on-street-website/src/main.jsx#L6)

## Performance Considerations
- Clipboard operations are lightweight and only triggered on user action.
- The “Copied” state resets automatically after a short timeout to avoid lingering UI states.
- QR image is a static asset; ensure it is optimized for web delivery.
- No network calls or heavy computations are involved in the donation flow.

[No sources needed since this section provides general guidance]

## Security Best Practices
- Always verify the recipient name shown by your UPI app before confirming payment.
- Do not share sensitive personal information beyond what is required by the UPI app.
- Ensure the QR code and UPI ID match the official trust details.
- Avoid embedding private keys or secrets in client-side code; the current approach uses a public UPI ID, which is appropriate for donations.
- Keep the QR asset updated if the trust changes its UPI configuration.

**Section sources**
- [README.md:50-60](file://treat-on-street-website/README.md#L50-L60)
- [README.md:75-79](file://treat-on-street-website/README.md#L75-L79)

## Testing Strategies
- Test clipboard behavior:
  - Modern browsers with secure context: expect successful copy and brief “Copied” feedback.
  - Non-secure contexts or older browsers: expect fallback prompt.
- Test QR scanning:
  - Use multiple UPI apps (e.g., Google Pay, PhonePe, Paytm, BHIM).
  - Verify that scanning resolves to the correct UPI ID and recipient name.
- Test device compatibility:
  - Mobile browsers (iOS Safari, Android Chrome).
  - Desktop browsers (Chrome, Firefox, Edge, Safari).
- Validate visual feedback:
  - Confirm the copy button toggles between copy and check icons.
  - Confirm the label switches between “Copy UPI” and “Copied”.
- Validate asset loading:
  - Ensure the QR image loads correctly and is responsive.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Clipboard API not available:
  - Symptom: Copy button does nothing or errors.
  - Resolution: The app falls back to `window.prompt`; instruct users to manually copy the UPI ID.
  - Reference: [main.jsx:22](file://treat-on-street-website/src/main.jsx#L22)
- QR code not recognized:
  - Check that the QR asset is present and not corrupted.
  - Ensure the QR code points to the correct UPI ID.
  - Reference: [main.jsx:6](file://treat-on-street-website/src/main.jsx#L6), [donation-qr.jpeg](file://treat-on-street-website/src/assets/donation-qr.jpeg)
- Incorrect recipient name:
  - Stop payment and verify the UPI ID matches the trust’s official details.
  - Update the constant and QR asset if necessary.
  - References: [main.jsx:15](file://treat-on-street-website/src/main.jsx#L15), [README.md:50-60](file://treat-on-street-website/README.md#L50-L60)
- UI not showing “Copied” state:
  - Verify React state updates and timeouts are functioning.
  - Check browser console for errors related to clipboard permissions.
  - Reference: [main.jsx:22](file://treat-on-street-website/src/main.jsx#L22)

**Section sources**
- [main.jsx:6](file://treat-on-street-website/src/main.jsx#L6)
- [main.jsx:15](file://treat-on-street-website/src/main.jsx#L15)
- [main.jsx:22](file://treat-on-street-website/src/main.jsx#L22)
- [README.md:50-60](file://treat-on-street-website/README.md#L50-L60)

## Conclusion
The UPI payment integration is straightforward and user-focused:
- A single UPI ID constant ensures consistency.
- Clipboard functionality enhances usability with graceful fallbacks.
- The QR code provides an alternative, scannable payment method.
- Clear disclaimers guide donors to verify recipients for safety.
By following the security best practices, testing strategies, and troubleshooting steps outlined here, the donation experience remains reliable, accessible, and trustworthy across devices and browsers.

[No sources needed since this section summarizes without analyzing specific files]