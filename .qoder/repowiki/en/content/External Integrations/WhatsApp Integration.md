# WhatsApp Integration

<cite>
**Referenced Files in This Document**
- [main.jsx](file://treat-on-street-website/src/main.jsx)
- [README.md](file://treat-on-street-website/README.md)
- [vite.config.js](file://treat-on-street-website/vite.config.js)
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
This document explains the WhatsApp integration used by the Treat on Street Trust website. The implementation is frontend-only and uses WhatsApp’s public link format to open a chat with a pre-filled message. There is no backend, database, or automatic file upload; users attach photos manually inside WhatsApp after the chat opens.

Key behaviors:
- All WhatsApp links use the pattern `https://wa.me/91${phone}?text=${encodeURIComponent(msg)}`.
- The phone number is configured as a constant and appended with the country code `91`.
- Form submissions build structured messages from form data and open WhatsApp in a new tab.
- Direct contact links also open WhatsApp with short pre-filled messages.
- External redirects are opened with `target="_blank"` and security attributes for safe navigation.

**Section sources**
- [README.md:44-48](file://treat-on-street-website/README.md#L44-L48)

## Project Structure
The project is a React + Vite single-page application. The WhatsApp logic lives entirely in the main React component.

```mermaid
graph TB
A["index.html"] --> B["vite.config.js"]
B --> C["src/main.jsx"]
C --> D["WhatsApp link builder<br/>URL construction"]
C --> E["Report form handler"]
C --> F["Volunteer form handler"]
C --> G["Direct WhatsApp links"]
```

**Diagram sources**
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

**Section sources**
- [README.md:62-72](file://treat-on-street-website/README.md#L62-L72)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)

## Core Components
The WhatsApp integration is implemented in one React component with three primary responsibilities:

1. **Phone configuration**
   - A constant holds the trust’s phone number without the country prefix.
   - Every WhatsApp URL prepends `91` before this constant.

2. **Message builders**
   - Report form: builds an urgent rescue message including animal type, location, condition, reporter name, phone, and details. It also tells the user they can share the photo in WhatsApp.
   - Volunteer form: builds a volunteer interest message including name, phone, city, area of interest, availability, and optional message.

3. **Link opening behavior**
   - Uses `window.open` with a new window/tab and security flags.
   - Direct contact links use anchor tags with `target="_blank"` and `rel="noreferrer"`.

```mermaid
flowchart TD
Start(["User submits form"]) --> BuildMsg["Build structured message from FormData"]
BuildMsg --> Encode["Encode message for URL"]
Encode --> ConstructURL["Construct WhatsApp URL<br/>with country code and phone constant"]
ConstructURL --> OpenTab["Open WhatsApp in new tab<br/>with security attributes"]
OpenTab --> End(["User sends message in WhatsApp"])
```

**Diagram sources**
- [main.jsx:16-22](file://treat-on-street-website/src/main.jsx#L16-L22)

**Section sources**
- [main.jsx:16-22](file://treat-on-street-website/src/main.jsx#L16-L22)

## Architecture Overview
At runtime, the app renders several entry points that lead to WhatsApp:

- Injured animal report form submission
- Volunteer interest form submission
- Direct “Open WhatsApp directly” link
- Adoption/fostering inquiry link
- Contact section WhatsApp link
- Floating WhatsApp button

All paths converge on the same URL construction rule.

```mermaid
sequenceDiagram
participant User as "Website User"
participant App as "React App"
participant WA as "WhatsApp Client"
User->>App : Submit report or volunteer form
App->>App : Build message from form fields
App->>App : Encode message and build URL
App->>WA : Open https : //wa.me/91<phone>?text=<encoded message>
WA-->>User : Pre-filled chat ready to send
```

**Diagram sources**
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)

## Detailed Component Analysis

### Phone Number Configuration
- The phone number is stored as a constant.
- The international prefix `91` is added at URL construction time.
- This keeps the base number reusable and easy to update.

Security note:
- The constant does not include the leading plus sign; the URL explicitly uses `91` before the number.

**Section sources**
- [main.jsx:16](file://treat-on-street-website/src/main.jsx#L16)

### Message Formatting: Animal Rescue Report
When the injured animal report form is submitted:
- The handler prevents default form submission.
- It reads all required fields using `FormData`.
- It constructs a multi-line message with clear labels such as animal type, location, condition, reporter name, phone, and details.
- It includes a line indicating that the user can attach the selected photo manually in WhatsApp.
- It then opens WhatsApp with the encoded message.

Example generated URL structure:
- Base: `https://wa.me/919667972610?text=`
- Encoded message contains labeled lines for each field.

Example message format (conceptual):
- Urgent rescue header
- Animal type
- Location
- Condition
- Reporter name
- Reporter phone
- Additional details
- Note about attaching the photo in WhatsApp

**Section sources**
- [main.jsx:20](file://treat-on-street-website/src/main.jsx#L20)
- [main.jsx:39](file://treat-on-street-website/src/main.jsx#L39)

### Message Formatting: Volunteer Registration
When the volunteer interest form is submitted:
- The handler prevents default form submission.
- It reads name, mobile, city, area of interest, availability, and optional message.
- It builds a structured volunteer interest message.
- It opens WhatsApp with the encoded message.

Example generated URL structure:
- Base: `https://wa.me/919667972610?text=`
- Encoded message contains labeled volunteer fields.

Example message format (conceptual):
- Volunteer interest header
- Full name
- Mobile number
- City or area
- Area of interest
- Availability
- Optional message

**Section sources**
- [main.jsx:21](file://treat-on-street-website/src/main.jsx#L21)
- [main.jsx:40](file://treat-on-street-website/src/main.jsx#L40)

### Direct Contact Links
Several UI elements open WhatsApp directly with short pre-filled messages:

- “Open WhatsApp directly” in the report section
- “Ask about adoption / fostering”
- “Talk to us on WhatsApp” in the contact section
- Floating WhatsApp button

These links:
- Use the same base URL pattern with the phone constant.
- Include a simple pre-filled text when applicable.
- Open in a new tab with `target="_blank"` and `rel="noreferrer"`.

Examples of generated URLs (conceptual):
- Direct chat: `https://wa.me/919667972610`
- Adoption inquiry: `https://wa.me/919667972610?text=Hello%2C+I+would+like+to+know+about+adoption+or+fostering+opportunities.`
- General contact: `https://wa.me/919667972610?text=Hello+Treat+on+Street+Trust%2C+I+would+like+to+know+how+I+can+help.`

**Section sources**
- [main.jsx:39](file://treat-on-street-website/src/main.jsx#L39)
- [main.jsx:41](file://treat-on-street-website/src/main.jsx#L41)
- [main.jsx:43](file://treat-on-street-website/src/main.jsx#L43)
- [main.jsx:47](file://treat-on-street-website/src/main.jsx#L47)

### Security Considerations for External Redirects
All external WhatsApp links are opened safely:
- `target="_blank"` ensures the link opens in a new tab or window.
- `rel="noreferrer"` prevents the new page from receiving referrer information.
- Programmatic opening uses `window.open` with security flags.

Best practices applied:
- Avoid opening sensitive pages in the same tab.
- Do not pass referrer data to third-party services.
- Keep the redirect target explicit and validated.

```mermaid
flowchart TD
Click["User clicks WhatsApp link"] --> CheckTarget{"target='_blank'?"}
CheckTarget --> |Yes| CheckRel{"rel='noreferrer'?"}
CheckRel --> |Yes| SafeOpen["Open external link safely"]
CheckRel --> |No| AddRel["Add noreferrer for safety"]
CheckTarget --> |No| SameTab["Not recommended for external links"]
```

[No sources needed since this diagram shows conceptual security workflow]

**Section sources**
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)
- [main.jsx:39-47](file://treat-on-street-website/src/main.jsx#L39-L47)

### Data Flow: From Form Fields to WhatsApp Message
```mermaid
flowchart TD
A["Form input fields"] --> B["FormData object"]
B --> C["Read values by field name"]
C --> D["Template string message"]
D --> E["encodeURIComponent(message)"]
E --> F["Concatenate with wa.me URL"]
F --> G["window.open(..., '_blank', 'noopener,noreferrer')"]
G --> H["WhatsApp client receives pre-filled message"]
```

**Diagram sources**
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)

## Dependency Analysis
The WhatsApp integration has minimal dependencies:
- React state and DOM APIs are used for rendering and interaction.
- No backend or server-side processing is involved.
- The build toolchain is Vite with React and Tailwind CSS plugins.

```mermaid
graph LR
Vite["vite.config.js"] --> React["React App"]
React --> WA["External WhatsApp Service"]
React --> Browser["Browser window.open()"]
```

**Diagram sources**
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

**Section sources**
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

## Performance Considerations
- The integration is lightweight because it only constructs strings and opens a browser link.
- No network requests are made from the site itself; WhatsApp handles the chat session.
- Message encoding happens in the browser and is negligible in cost.
- Avoid adding heavy libraries solely for WhatsApp formatting; the current approach is efficient.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide

### URL Encoding Problems
Symptoms:
- Special characters appear broken in WhatsApp.
- Line breaks do not render as expected.
- Spaces or punctuation cause incorrect message display.

Checks:
- Ensure the message is passed through `encodeURIComponent`.
- Verify that the full URL is constructed before opening.
- Confirm that the message template includes newline characters where needed.

Relevant implementation points:
- Message encoding and URL construction occur before `window.open`.

**Section sources**
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)

### Mobile App Detection and Fallbacks
Behavior:
- The link uses the public WhatsApp URL scheme.
- If WhatsApp is installed, the mobile app may open automatically depending on device settings.
- If WhatsApp is not installed, the browser typically opens the web version or shows a store prompt.

Recommendations:
- Test on both Android and iOS devices.
- Inform users that they must attach photos manually in WhatsApp.
- Provide alternative contact methods such as phone calls and email.

**Section sources**
- [README.md:44-48](file://treat-on-street-website/README.md#L44-L48)
- [main.jsx:39-47](file://treat-on-street-website/src/main.jsx#L39-L47)

### Forms Do Not Open WhatsApp
Possible causes:
- JavaScript errors preventing form submission handlers from running.
- Incorrect field names in `FormData`.
- Missing required fields causing validation failures.

Steps to resolve:
- Check the browser console for errors.
- Verify that form field `name` attributes match the values read by `FormData`.
- Ensure the submit handler is attached to the correct form.

**Section sources**
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)
- [main.jsx:39-40](file://treat-on-street-website/src/main.jsx#L39-L40)

### Photos Are Not Attached Automatically
Expected behavior:
- The website does not upload images to WhatsApp.
- Users must select and attach the photo manually in the WhatsApp chat after it opens.

User guidance:
- Show a hint that the photo should be attached in WhatsApp.
- Keep the photo input optional so users can submit reports without images.

**Section sources**
- [README.md:44-48](file://treat-on-street-website/README.md#L44-L48)
- [main.jsx:20](file://treat-on-street-website/src/main.jsx#L20)

### External Link Security Warnings
If external link warnings appear:
- Ensure every external link uses `target="_blank"`.
- Ensure `rel="noreferrer"` is present.
- For programmatic links, pass security flags to `window.open`.

**Section sources**
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)
- [main.jsx:39-47](file://treat-on-street-website/src/main.jsx#L39-L47)

## Conclusion
The WhatsApp integration is intentionally simple and secure:
- A single phone constant is reused across the site.
- Messages are built from form data and safely encoded.
- All external redirects use safe browsing attributes.
- The design matches the frontend-only nature of the project, with manual photo attachment in WhatsApp.

For future improvements, consider:
- Centralizing URL construction in a helper function.
- Adding analytics-safe tracking for outbound WhatsApp clicks.
- Providing clearer fallback messaging when WhatsApp is unavailable.

[No sources needed since this section summarizes without analyzing specific files]