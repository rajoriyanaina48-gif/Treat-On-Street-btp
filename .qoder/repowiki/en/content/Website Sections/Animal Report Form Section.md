# Animal Report Form Section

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
This document explains the injured animal report form section of the Treat on Street Trust website. It covers every visible field, how the form data is formatted and sent to WhatsApp, redirect behavior, security considerations, validation rules, emergency contact guidance, and the disclaimer that submitting the form does not guarantee immediate rescue. The implementation is frontend-only and uses React with Vite and Tailwind CSS.

## Project Structure
The project is a single-page React application. The injured animal report form is part of the main application component and is rendered inline within the page’s sections. The build configuration enables React and Tailwind CSS.

```mermaid
graph TB
A["index.html"] --> B["Vite Build<br/>vite.config.js"]
B --> C["React App<br/>src/main.jsx"]
C --> D["Report Form Section"]
C --> E["WhatsApp Redirect Logic"]
```

**Diagram sources**
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

**Section sources**
- [README.md:62-72](file://treat-on-street-website/README.md#L62-L72)
- [vite.config.js:1-5](file://treat-on-street-website/vite.config.js#L1-L5)

## Core Components
The injured animal report form is implemented as an HTML `<form>` inside the report section. On submit, it prevents the default page reload, reads values using the browser FormData API, formats a message, and opens WhatsApp in a new tab with the encoded message.

Key responsibilities:
- Collect user inputs for animal type, reporter name, exact location, condition assessment, mobile number, optional photo, and additional details.
- Validate required fields at the browser level.
- Format a structured message for WhatsApp.
- Open WhatsApp via a direct link with the pre-filled text.
- Inform users that any selected photo must be attached manually in WhatsApp.

**Section sources**
- [main.jsx:18-21](file://treat-on-street-website/src/main.jsx#L18-L21)
- [main.jsx:39](file://treat-on-street-website/src/main.jsx#L39)

## Architecture Overview
The form submission flow is client-side only. There is no backend or database. The sequence below shows what happens when a user submits the report form.

```mermaid
sequenceDiagram
participant User as "User"
participant Form as "Report Form"
participant Handler as "sendReport handler"
participant WA as "WhatsApp Web/App"
User->>Form : Submit form
Form->>Handler : onSubmit(event)
Handler->>Handler : Prevent default submission
Handler->>Handler : Read FormData fields
Handler->>Handler : Build message string
Handler->>WA : window.open(wa.me link with encoded text)
WA-->>User : Opens chat with pre-filled message
```

**Diagram sources**
- [main.jsx:18-21](file://treat-on-street-website/src/main.jsx#L18-L21)

## Detailed Component Analysis

### Form Fields and Behavior
The report form includes the following fields:

- Animal type selection
  - Purpose: Identify the species involved.
  - Options include dog, cat, cow/cattle, bird, and other.
  - Required.

- Reporter name
  - Purpose: Identify who reported the incident.
  - Required.

- Exact location
  - Purpose: Provide precise location details such as area, landmark, or city.
  - Required.

- Animal's condition
  - Purpose: Assess urgency and nature of the case.
  - Options include injured/bleeding, sick/weak, accident case, trapped/unable to move, needs food/water, and other.
  - Required.

- Mobile number
  - Purpose: Contact the reporter if needed.
  - Type is tel; required.

- Photo (optional)
  - Purpose: Allow the user to select an image from their device.
  - Not automatically uploaded by the form.
  - Users must attach the selected photo manually in the WhatsApp chat after it opens.

- Additional details textarea
  - Purpose: Describe what happened and provide nearby landmarks or context.
  - Optional.

Validation:
- Required attributes enforce browser-level validation for animal type, reporter name, location, condition, and mobile number.
- The mobile input uses a telephone input type to encourage numeric entry on mobile devices.

Photo handling:
- The form accepts image files but does not upload them to a server.
- After opening WhatsApp, the user must attach the chosen photo manually in the chat.

Accessibility and UX:
- Labels are associated with each input.
- Placeholders guide expected input.
- A small hint clarifies manual photo attachment in WhatsApp.

**Section sources**
- [main.jsx:39](file://treat-on-street-website/src/main.jsx#L39)

### Message Formatting and WhatsApp Integration
On submit:
1. The form’s default action is prevented.
2. FormData is created from the submitted form element.
3. Values are read from FormData for animal, location, condition, name, mobile, and details.
4. A structured message is built with clear headings and line breaks.
5. The message is URL-encoded and appended to a WhatsApp direct link.
6. The link is opened in a new tab using `window.open` with safe target options.

Message structure:
- Urgent header
- Animal type
- Location
- Condition
- Reporter name
- Mobile number
- Additional details
- Note indicating the photo can be shared on WhatsApp

Redirect logic:
- Uses a direct WhatsApp link with the trust’s phone number.
- Opens in a new tab with `noopener,noreferrer` for security.

Emergency note and direct WhatsApp link:
- An urgent note highlights the emergency phone number and states that form submission does not guarantee immediate rescue.
- A “Open WhatsApp directly” link allows users to bypass the form and start a chat immediately.

Security considerations:
- The redirect uses `noopener,noreferrer` to avoid potential reverse-tabnabbing and to prevent the new page from accessing the opener.
- No sensitive data is stored locally or sent to a backend.
- The message is URL-encoded before being placed in the query parameter.

Operational limitations:
- This is a frontend-only implementation.
- There is no real-time dispatch, admin dashboard, or automatic file upload.

**Section sources**
- [main.jsx:18-21](file://treat-on-street-website/src/main.jsx#L18-L21)
- [main.jsx:39](file://treat-on-street-website/src/main.jsx#L39)
- [README.md:44-48](file://treat-on-street-website/README.md#L44-L48)

### Emergency Contact Information and Disclaimer
- Emergency phone number is displayed prominently in the urgent note.
- The urgent note also includes a disclaimer: form submission does not guarantee immediate rescue or dispatch.
- Users are encouraged to call or WhatsApp directly for urgent cases.

Contact channels:
- Phone: +91 96679 72610
- WhatsApp: Direct link provided in the section and floating button
- Email: treatonstreet766@gmail.com
- Social links are available in the contact section.

**Section sources**
- [main.jsx:39](file://treat-on-street-website/src/main.jsx#L39)
- [main.jsx:43](file://treat-on-street-website/src/main.jsx#L43)
- [main.jsx:47](file://treat-on-street-website/src/main.jsx#L47)
- [README.md:50-58](file://treat-on-street-website/README.md#L50-L58)

### Styling and Visual Emphasis
- The urgent note uses an alert icon and bold text to emphasize emergency instructions.
- The form submit button visually indicates sending the report to WhatsApp.
- A small hint under the submit button reminds users to attach photos manually in WhatsApp.

These visual cues help users quickly understand urgency and next steps.

**Section sources**
- [main.jsx:39](file://treat-on-street-website/src/main.jsx#L39)

## Dependency Analysis
The report form depends on:
- React state and event handling for form submission.
- Browser APIs: FormData, window.open, encodeURIComponent.
- External service: WhatsApp web/app via wa.me links.
- UI icons from lucide-react used in the page layout.

There are no backend dependencies for the report form. All processing occurs in the browser.

```mermaid
graph LR
Form["Report Form<br/>HTML form"] --> FD["FormData API"]
FD --> Msg["Message Builder"]
Msg --> Enc["URL Encoding"]
Enc --> WA["WhatsApp Link<br/>wa.me"]
WA --> Tab["New Tab<br/>window.open"]
```

**Diagram sources**
- [main.jsx:18-21](file://treat-on-street-website/src/main.jsx#L18-L21)

**Section sources**
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

## Performance Considerations
- The form is lightweight and does not perform network requests until opening WhatsApp.
- No images are uploaded by the form; this avoids bandwidth and server overhead.
- Opening WhatsApp uses a simple link navigation, which is fast and reliable.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Form does not open WhatsApp
  - Ensure JavaScript is enabled.
  - Check that the browser allows pop-ups for the site.
  - Verify the phone number variable is correct.

- Missing required fields
  - Fill all required fields: animal type, reporter name, location, condition, and mobile number.
  - Use the browser’s validation messages to identify missing inputs.

- Photo not sent
  - Remember that the form does not auto-upload photos.
  - Attach the selected photo manually in the WhatsApp chat after it opens.

- Urgent cases
  - For emergencies, call the trust directly or use the “Open WhatsApp directly” link.
  - Do not rely solely on the form for immediate dispatch.

**Section sources**
- [main.jsx:18-21](file://treat-on-street-website/src/main.jsx#L18-L21)
- [main.jsx:39](file://treat-on-street-website/src/main.jsx#L39)
- [README.md:44-48](file://treat-on-street-website/README.md#L44-L48)

## Conclusion
The injured animal report form is a simple, accessible, and secure frontend-only feature designed to collect essential information and route it to WhatsApp. It emphasizes urgency, provides clear validation, and sets realistic expectations about response times. Users should call or WhatsApp directly for emergencies and remember to attach any selected photos manually in the WhatsApp chat.

[No sources needed since this section summarizes without analyzing specific files]