# Form Handling System

<cite>
**Referenced Files in This Document**   
- [main.jsx](file://treat-on-street-website/src/main.jsx)
- [index.html](file://treat-on-street-website/index.html)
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
This document explains the frontend-only form handling system used for:
- Injured animal reports
- Volunteer interest registrations

The forms capture user input using the browser FormData API, validate required fields through HTML attributes, and redirect users to WhatsApp with a pre-filled message. There is no backend, database, or automatic file upload; any selected photo must be attached manually in WhatsApp after the chat opens.

Key characteristics:
- Single-page React application built with Vite
- Forms are inline within the main component
- Submission constructs a text message and opens WhatsApp via wa.me link
- Validation is declarative using HTML required attributes
- Error handling is minimal and relies on browser validation and user confirmation

**Section sources**
- [README.md:44-49](file://treat-on-street-website/README.md#L44-L49)

## Project Structure
The project is a small single-page React app:
- index.html mounts the React root
- src/main.jsx contains the full UI, including both forms and their submission handlers
- README documents the intended behavior and limitations
- package.json defines dependencies and scripts

```mermaid
graph TB
A["index.html"] --> B["src/main.jsx"]
B --> C["WhatsApp Web / App<br/>wa.me link"]
subgraph "Frontend"
A
B
end
subgraph "External"
C
end
```

**Diagram sources**
- [index.html:13-13](file://treat-on-street-website/index.html#L13-L13)
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

**Section sources**
- [index.html:1-15](file://treat-on-street-website/index.html#L1-L15)
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)

## Core Components
This section focuses on the two forms and their shared behaviors.

- Injured Animal Report Form
  - Fields: animal type, reporter name, exact location, condition, mobile number, optional photo, additional details
  - Required fields use HTML required attribute
  - On submit, it builds a structured message and redirects to WhatsApp

- Volunteer Interest Form
  - Fields: full name, mobile number, city/area, area of interest, availability (optional), message (optional)
  - Required fields use HTML required attribute
  - On submit, it builds a structured message and redirects to WhatsApp

Both forms:
- Use FormData to read values from the DOM
- Prevent default form submission
- Construct a plain-text message template
- URL-encode the message and open a new tab to https://wa.me/<number>?text=...
- Do not store data or upload files automatically

**Section sources**
- [main.jsx:18-22](file://treat-on-street-website/src/main.jsx#L18-L22)
- [main.jsx:39-40](file://treat-on-street-website/src/main.jsx#L39-L40)

## Architecture Overview
The flow is client-side only:

```mermaid
sequenceDiagram
participant U as "User"
participant F as "Form (HTML)"
participant H as "React Handler"
participant W as "WhatsApp (wa.me)"
U->>F : Fill fields and click Submit
F->>H : onSubmit(event)
H->>H : Create FormData from form element
H->>H : Build message template
H->>H : URL-encode message
H->>W : Open https : //wa.me/<phone>?text=<encoded>
W-->>U : WhatsApp chat with pre-filled message
```

**Diagram sources**
- [main.jsx:18-22](file://treat-on-street-website/src/main.jsx#L18-L22)

## Detailed Component Analysis

### Injured Animal Report Form
Field structure:
- Animal type: select, required
- Reporter name: input, required
- Exact location: input, required
- Condition: select, required
- Mobile number: tel input, required
- Photo: file input, optional
- Additional details: textarea

Validation rules:
- Required fields are enforced by the browser via the required attribute
- No custom JavaScript validation logic is present
- Optional photo field does not trigger submission; user attaches it manually in WhatsApp

Message template construction:
- Uses a multi-line header and labeled sections
- Includes animal type, location, condition, reporter name, phone, and details
- Adds a note that the photo will be shared in WhatsApp

Submission flow:
- Prevents default form submission
- Reads all inputs via FormData
- Encodes the message and opens WhatsApp in a new tab

```mermaid
flowchart TD
Start(["Submit Report"]) --> Validate["Browser validates required fields"]
Validate --> Valid{"All required fields filled?"}
Valid --> |No| ShowError["Show browser validation errors"]
Valid --> |Yes| ReadData["Read FormData values"]
ReadData --> BuildMsg["Build message template"]
BuildMsg --> Encode["URL-encode message"]
Encode --> OpenWA["Open WhatsApp wa.me link"]
OpenWA --> End(["User attaches photo manually in WhatsApp"])
ShowError --> End
```

**Diagram sources**
- [main.jsx:39-39](file://treat-on-street-website/src/main.jsx#L39-L39)
- [main.jsx:20-20](file://treat-on-street-website/src/main.jsx#L20-L20)

**Section sources**
- [main.jsx:39-39](file://treat-on-street-website/src/main.jsx#L39-L39)
- [main.jsx:20-20](file://treat-on-street-website/src/main.jsx#L20-L20)
- [README.md:44-49](file://treat-on-street-website/README.md#L44-L49)

### Volunteer Interest Form
Field structure:
- Full name: input, required
- Mobile number: tel input, required
- City/area: input, required
- Area of interest: select, required
- Availability: select, optional
- Message: textarea, optional

Validation rules:
- Required fields are enforced by the browser via the required attribute
- No custom validation logic

Message template construction:
- Uses a clear header and labeled sections
- Includes name, phone, city, area of interest, availability, and optional message

Submission flow:
- Prevents default form submission
- Reads all inputs via FormData
- Encodes the message and opens WhatsApp in a new tab

```mermaid
flowchart TD
Start(["Submit Volunteer Interest"]) --> Validate["Browser validates required fields"]
Validate --> Valid{"All required fields filled?"}
Valid --> |No| ShowError["Show browser validation errors"]
Valid --> |Yes| ReadData["Read FormData values"]
ReadData --> BuildMsg["Build message template"]
BuildMsg --> Encode["URL-encode message"]
Encode --> OpenWA["Open WhatsApp wa.me link"]
OpenWA --> End(["User sends message in WhatsApp"])
ShowError --> End
```

**Diagram sources**
- [main.jsx:40-40](file://treat-on-street-website/src/main.jsx#L40-L40)
- [main.jsx:21-21](file://treat-on-street-website/src/main.jsx#L21-L21)

**Section sources**
- [main.jsx:40-40](file://treat-on-street-website/src/main.jsx#L40-L40)
- [main.jsx:21-21](file://treat-on-street-website/src/main.jsx#L21-L21)

### WhatsApp Integration Details
- Target contact number is defined once and reused across the page
- Messages are constructed as plain text with line breaks and labels
- The message string is URL-encoded before being appended to the wa.me query parameter
- Links open in a new tab with security attributes

```mermaid
sequenceDiagram
participant F as "Form Handler"
participant E as "FormData"
participant T as "Template Builder"
participant U as "URL Encoder"
participant L as "wa.me Link"
F->>E : Collect form values
E-->>F : Field values
F->>T : Build message template
T-->>F : Plain text message
F->>U : encodeURIComponent(message)
U-->>F : Encoded text
F->>L : window.open(wa.me + ?text=encoded)
```

**Diagram sources**
- [main.jsx:15-16](file://treat-on-street-website/src/main.jsx#L15-L16)
- [main.jsx:20-21](file://treat-on-street-website/src/main.jsx#L20-L21)

**Section sources**
- [main.jsx:15-16](file://treat-on-street-website/src/main.jsx#L15-L16)
- [main.jsx:20-21](file://treat-on-street-website/src/main.jsx#L20-L21)

## Dependency Analysis
The forms depend on:
- React state and event handling
- Browser APIs: FormData, window.open, encodeURIComponent
- External service: WhatsApp via wa.me links

```mermaid
graph LR
R["React (App component)"] --> FD["FormData API"]
R --> ENC["encodeURIComponent"]
R --> WO["window.open"]
WO --> WA["WhatsApp (wa.me)"]
```

**Diagram sources**
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

**Section sources**
- [package.json:1-10](file://treat-on-street-website/package.json#L1-L10)
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

## Performance Considerations
- Lightweight: All logic runs in the browser without network calls until opening WhatsApp
- Minimal overhead: No heavy libraries beyond React and icons
- No server round-trips for form processing
- Image selection does not upload automatically; avoids large payload handling in the app

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Browser blocks new tabs: Ensure pop-up permissions are allowed for the site
- Message appears truncated: Keep messages concise; very long texts may be limited by WhatsApp
- Phone number format: The code uses a numeric country-prefixed number; ensure the device can resolve wa.me links
- Missing required fields: The browser will show validation errors; fill all required fields
- Photo not sent: Photos are not uploaded automatically; attach the image manually in the WhatsApp chat after it opens

Operational notes:
- The forms do not save submissions to a database
- There is no real-time dispatch or admin dashboard in this build
- Contact information should be verified before publishing

**Section sources**
- [README.md:44-49](file://treat-on-street-website/README.md#L44-L49)
- [main.jsx:20-21](file://treat-on-street-website/src/main.jsx#L20-L21)

## Conclusion
The form handling system is intentionally simple and secure:
- It captures user input using FormData
- It enforces required fields through HTML validation
- It formats messages and redirects to WhatsApp without storing data
- It clearly communicates limitations around file uploads and backend features

For future enhancements, consider adding:
- Client-side validation feedback beyond browser defaults
- Sanitization of user inputs before encoding
- Clearer success/error states when WhatsApp fails to open
- Optional backend integration for analytics or notifications while preserving privacy

[No sources needed since this section summarizes without analyzing specific files]