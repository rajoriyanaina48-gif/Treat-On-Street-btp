# Volunteer Registration Form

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
9. [Conclusion](#conclusion)

## Introduction
This document explains the volunteer registration form implementation for the Treat on Street Trust website. The form captures a volunteer’s personal details, location, area of interest, availability preferences, and an optional message. On submission, it builds a WhatsApp message using the FormData API and redirects the user to WhatsApp with a pre-filled message. There is no backend or database; submissions are not stored by the site.

The form clearly communicates that submitting it is an enquiry and does not confirm a volunteer placement.

**Section sources**
- [README.md:44-48](file://treat-on-street-website/README.md#L44-L48)
- [README.md:75-80](file://treat-on-street-website/README.md#L75-L80)

## Project Structure
The project is a React + Vite single-page application. The volunteer form lives inside the main React component file.

```mermaid
graph TB
A["index.html"] --> B["vite.config.js"]
B --> C["src/main.jsx"]
C --> D["WhatsApp redirect"]
```

**Diagram sources**
- [main.jsx:1-5](file://treat-on-street-website/src/main.jsx#L1-L5)
- [main.jsx:18-22](file://treat-on-street-website/src/main.jsx#L18-L22)

**Section sources**
- [README.md:62-72](file://treat-on-street-website/README.md#L62-L72)
- [main.jsx:1-5](file://treat-on-street-website/src/main.jsx#L1-L5)

## Core Components
The volunteer registration form is implemented as part of the main App component. Key responsibilities include:

- Rendering the volunteer section and form fields.
- Handling form submission through `sendVolunteer`.
- Building a WhatsApp message from the submitted FormData values.
- Opening WhatsApp in a new tab with the encoded message.

Important constants used across the app include the trust phone number and UPI ID.

**Section sources**
- [main.jsx:15-22](file://treat-on-street-website/src/main.jsx#L15-L22)
- [main.jsx:40-40](file://treat-on-street-website/src/main.jsx#L40-L40)

## Architecture Overview
The volunteer form follows a simple client-side flow:

1. User fills out the form.
2. Browser validates required fields.
3. On submit, `sendVolunteer` prevents default behavior.
4. `FormData` reads field values from the form element.
5. A message string is constructed with volunteer details.
6. The browser opens WhatsApp with the encoded message.

```mermaid
sequenceDiagram
participant User as "User"
participant Form as "Volunteer Form"
participant Handler as "sendVolunteer"
participant WA as "WhatsApp"
User->>Form : Fill fields and click submit
Form->>Handler : onSubmit(event)
Handler->>Handler : Prevent default
Handler->>Handler : Create FormData from form
Handler->>Handler : Build message string
Handler->>WA : Open wa.me link with encoded text
WA-->>User : Chat window with prefilled message
```

**Diagram sources**
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)
- [main.jsx:40-40](file://treat-on-street-website/src/main.jsx#L40-L40)

## Detailed Component Analysis

### Volunteer Section and Form Fields
The volunteer section includes:
- A heading and introductory copy explaining how users can help.
- A form with the following fields:
  - Full name (required)
  - Mobile number (required)
  - City / area (required)
  - Area of interest (required select)
  - Availability (optional select)
  - Message (optional textarea)
- A submit button labeled “Register interest on WhatsApp”.
- A hint indicating this is an enquiry form, not a confirmed placement.

```mermaid
flowchart TD
Start(["Volunteer Form"]) --> Name["Full name<br/>Required"]
Name --> Mobile["Mobile number<br/>Required"]
Mobile --> City["City / area<br/>Required"]
City --> Interest["Area of interest<br/>Required select"]
Interest --> Availability["Availability<br/>Optional select"]
Availability --> Message["Message<br/>Optional textarea"]
Message --> Submit["Submit button"]
Submit --> Validate["Browser validation"]
Validate --> |Valid| Send["sendVolunteer()"]
Validate --> |Invalid| Hint["Show validation errors"]
```

**Diagram sources**
- [main.jsx:40-40](file://treat-on-street-website/src/main.jsx#L40-L40)

**Section sources**
- [main.jsx:40-40](file://treat-on-street-website/src/main.jsx#L40-L40)

### FormData API Usage
The `sendVolunteer` function uses the HTML `FormData` API to read values directly from the form element:

- It receives the submit event.
- It calls `preventDefault()` to avoid page reload.
- It creates a `FormData` instance from the form element.
- It reads each field by its `name` attribute:
  - `name`
  - `mobile`
  - `city`
  - `interest`
  - `availability`
  - `message`

These values are then inserted into a message template.

**Section sources**
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)

### Validation Patterns
Validation is handled by the browser’s built-in HTML validation:

- Required fields:
  - Full name
  - Mobile number
  - City / area
  - Area of interest
- Optional fields:
  - Availability
  - Message

The form also uses input types and attributes such as:
- `type="tel"` for mobile numbers
- `required` for mandatory fields
- `<select>` with a placeholder option for interest and availability

There is no custom JavaScript validation logic in the current implementation.

**Section sources**
- [main.jsx:40-40](file://treat-on-street-website/src/main.jsx#L40-L40)

### WhatsApp Message Template Construction
The message template includes:
- A header identifying the message as volunteer interest.
- Personal details: name and phone.
- Location: city.
- Area of interest.
- Availability preference.
- Optional message.

The message is URL-encoded before being appended to the WhatsApp link.

```mermaid
flowchart TD
A["FormData values"] --> B["Build message string"]
B --> C["URL-encode message"]
C --> D["Open https://wa.me/<phone>?text=<encoded>"]
```

**Diagram sources**
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)

**Section sources**
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)

### sendVolunteer Function Implementation
The `sendVolunteer` function:
- Prevents the default form submission.
- Reads all form fields via `FormData`.
- Constructs a multi-line message string.
- Opens WhatsApp in a new tab with the encoded message.

It shares the same pattern as the animal report handler but focuses on volunteer-related fields.

**Section sources**
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)

### User Flow: From Submission to WhatsApp Redirection
```mermaid
sequenceDiagram
participant User as "User"
participant Form as "Volunteer Form"
participant Handler as "sendVolunteer"
participant WA as "WhatsApp"
User->>Form : Enter name, mobile, city, interest, availability, message
User->>Form : Click "Register interest on WhatsApp"
Form->>Handler : onSubmit(event)
Handler->>Handler : preventDefault()
Handler->>Handler : Read FormData fields
Handler->>Handler : Build message
Handler->>WA : window.open(wa.me link with encoded text)
WA-->>User : Prefilled volunteer message ready to send
```

**Diagram sources**
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)
- [main.jsx:40-40](file://treat-on-street-website/src/main.jsx#L40-L40)

### Enquiry vs Confirmed Placement
The form explicitly states that submitting it is an enquiry and not a confirmed volunteer placement. This distinction is important for managing user expectations:
- Submitting the form sends information to WhatsApp.
- It does not automatically assign tasks or confirm roles.
- The trust team will review the enquiry and respond accordingly.

**Section sources**
- [main.jsx:40-40](file://treat-on-street-website/src/main.jsx#L40-L40)

## Dependency Analysis
The volunteer form depends on:
- React state management for UI elements like navigation and lightbox.
- The `sendVolunteer` handler defined in the same component.
- The global phone constant used for WhatsApp links.
- The browser’s `FormData` API and `window.open`.

```mermaid
graph LR
App["App component"] --> Handler["sendVolunteer"]
App --> Phone["Phone constant"]
Handler --> FD["FormData API"]
Handler --> WA["window.open"]
```

**Diagram sources**
- [main.jsx:1-5](file://treat-on-street-website/src/main.jsx#L1-L5)
- [main.jsx:15-22](file://treat-on-street-website/src/main.jsx#L15-L22)

**Section sources**
- [main.jsx:1-5](file://treat-on-street-website/src/main.jsx#L1-L5)
- [main.jsx:15-22](file://treat-on-street-website/src/main.jsx#L15-L22)

## Performance Considerations
- The form is lightweight and uses native browser validation.
- No network requests are made until the user opens WhatsApp.
- Message encoding happens client-side only.
- Avoid adding heavy libraries solely for form validation unless necessary.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:

- **Form does not submit:**
  - Ensure all required fields are filled.
  - Check that each field has a correct `name` attribute matching the `FormData` keys.
  - Verify the submit button has `type="submit"`.

- **WhatsApp link does not open:**
  - Confirm the phone number constant is correct.
  - Check browser popup settings and ensure new tabs are allowed.

- **Message appears incomplete:**
  - Verify that the message template references the correct `FormData` keys.
  - Ensure the message is URL-encoded before appending to the link.

- **User expects confirmation after submission:**
  - Clarify that the form is an enquiry and does not confirm placement.
  - Direct users to wait for WhatsApp communication from the trust.

**Section sources**
- [README.md:44-48](file://treat-on-street-website/README.md#L44-L48)
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)
- [main.jsx:40-40](file://treat-on-street-website/src/main.jsx#L40-L40)

## Conclusion
The volunteer registration form is a simple, frontend-only implementation that collects essential volunteer information and forwards it to WhatsApp. It relies on HTML validation and the FormData API, avoiding server-side complexity. Users should understand that submission is an enquiry and not a confirmed placement. For future enhancements, consider adding structured validation feedback, clearer success messaging, and optional backend integration if data storage becomes necessary.

[No sources needed since this section summarizes without analyzing specific files]