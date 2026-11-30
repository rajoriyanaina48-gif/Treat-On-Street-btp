# Animal Report Form

<cite>
**Referenced Files in This Document**
- [main.jsx](file://src/main.jsx)
- [style.css](file://src/style.css)
- [README.md](file://README.md)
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
This document explains the injured animal report form implementation for the Treat on Street Trust website. The form captures urgent rescue information and opens WhatsApp with a pre-filled message. It uses the HTML FormData API to read submitted values, applies browser-native required-field validation, and constructs a structured WhatsApp message containing animal type, location, condition, reporter details, and additional notes.

The project is a frontend-only React application built with Vite. There is no backend database; submissions are not stored server-side. Users must manually attach any selected photo in the WhatsApp chat after it opens.

**Section sources**
- [README.md:44-48](file://README.md#L44-L48)
- [README.md:79-80](file://README.md#L79-L80)

## Project Structure
The relevant code lives in a minimal single-page React app:

- `src/main.jsx` contains the full App component, including the injured animal report form and its submission handler.
- `src/style.css` provides responsive styling for the report section and action forms.
- `README.md` documents the frontend-only behavior and WhatsApp redirection flow.

```mermaid
graph TB
A["index.html"] --> B["vite.config.js"]
B --> C["package.json"]
C --> D["src/main.jsx"]
D --> E["src/style.css"]
D --> F["src/assets/*"]
```

**Diagram sources**
- [README.md:62-72](file://README.md#L62-L72)
- [main.jsx:1-3](file://src/main.jsx#L1-L3)

**Section sources**
- [README.md:62-72](file://README.md#L62-L72)
- [main.jsx:1-17](file://src/main.jsx#L1-L17)

## Core Components
The injured animal report form is implemented as part of the main App component. Key responsibilities include:

- Rendering the report section with an HTML form.
- Capturing user input using native HTML fields.
- Validating required inputs through the browser’s built-in validation.
- Building a WhatsApp message from the submitted data.
- Redirecting the user to WhatsApp with the encoded message.

Important constants:
- Trust phone number used for WhatsApp redirection.
- UPI ID displayed elsewhere in the page (not used by the report form).

Form fields captured via FormData:
- Animal type
- Reporter name
- Exact location
- Animal condition
- Mobile number
- Additional details
- Optional photo file input (not uploaded automatically)

Validation rules enforced by the browser:
- Animal selection is required.
- Reporter name is required.
- Location entry is required.
- Condition assessment is required.
- Mobile number is required and uses tel input type.

Message template construction:
- The handler reads all FormData entries.
- It builds a multi-line message with sections for urgent animal details, location specifics, condition, reporter contact, and additional notes.
- The message includes a note that the user can share the animal photo on WhatsApp.

Submission flow:
- Prevent default form submission.
- Create FormData from the form element.
- Build the message string.
- Open WhatsApp with the encoded text in a new tab.

**Section sources**
- [main.jsx:15-21](file://src/main.jsx#L15-L21)
- [main.jsx:39](file://src/main.jsx#L39)

## Architecture Overview
The report form follows a simple client-side flow:

```mermaid
sequenceDiagram
participant User as "User"
participant Form as "Report Form"
participant Handler as "sendReport()"
participant WA as "WhatsApp Web/App"
User->>Form : Fill fields and click submit
Form->>Handler : onSubmit(event)
Handler->>Handler : preventDefault()
Handler->>Handler : new FormData(formElement)
Handler->>Handler : build message string
Handler->>WA : window.open(wa.me URL + encoded text)
WA-->>User : Opens WhatsApp with prefilled message
```

**Diagram sources**
- [main.jsx:20-21](file://src/main.jsx#L20-L21)
- [main.jsx:39](file://src/main.jsx#L39)

## Detailed Component Analysis

### Injured Animal Report Form UI
The report section presents guidance, an emergency notice, a direct WhatsApp link, and the form itself. The form groups related fields into rows and includes hints about attaching photos manually.

Key elements:
- Section heading and explanatory copy.
- Emergency call instruction and direct WhatsApp link.
- Form with labeled inputs and selects.
- Two-column row for mobile number and optional photo.
- Submit button styled as a dark action button.
- Hint text explaining manual photo attachment.

Styling highlights:
- The report section has a light background.
- The form container uses a white card with subtle shadow.
- Inputs, selects, and textareas have consistent focus states.
- Responsive layout stacks columns on smaller screens.

```mermaid
flowchart TD
Start(["Report Section"]) --> Heading["Heading and description"]
Heading --> Urgent["Emergency notice and direct WhatsApp link"]
Urgent --> FormStart["Form start"]
FormStart --> AnimalSelect["Animal type select (required)"]
FormStart --> NameInput["Reporter name input (required)"]
FormStart --> LocationInput["Exact location input (required)"]
FormStart --> ConditionSelect["Condition select (required)"]
FormStart --> MobileInput["Mobile number input (required, tel)"]
FormStart --> PhotoInput["Photo file input (optional)"]
FormStart --> DetailsTextarea["Additional details textarea"]
FormStart --> SubmitBtn["Submit button"]
SubmitBtn --> End(["Open WhatsApp with message"])
```

**Diagram sources**
- [main.jsx:39](file://src/main.jsx#L39)
- [style.css:7-9](file://src/style.css#L7-L9)

**Section sources**
- [main.jsx:39](file://src/main.jsx#L39)
- [style.css:7-9](file://src/style.css#L7-L9)

### FormData API Usage
The submission handler creates a FormData object from the form element and reads each field by name. This approach avoids manual state synchronization for every input and leverages the browser’s form model.

Captured fields:
- animal
- name
- location
- condition
- mobile
- details
- photo (present but not included in the message)

Complexity considerations:
- Reading FormData is O(n) over the number of fields.
- Message construction concatenates strings once per submission.
- No heavy computation or external calls occur before redirect.

Error handling:
- Browser validation prevents submission if required fields are empty.
- If clipboard APIs are unavailable elsewhere in the app, fallbacks exist; however, the report form does not use clipboard APIs directly.

**Section sources**
- [main.jsx:20](file://src/main.jsx#L20)

### Validation Patterns
Validation relies on HTML attributes:

- Required fields:
  - Animal type select
  - Reporter name input
  - Location input
  - Condition select
  - Mobile number input
- Input types:
  - Mobile number uses tel to encourage numeric entry on mobile devices.
- Optional fields:
  - Photo file input is present but not required.

Behavior:
- The browser shows inline validation messages when required fields are missing.
- The submit handler only runs after successful validation.

Recommendations for stronger validation:
- Enforce minimum length for name and location.
- Validate mobile number format with a regular expression.
- Provide custom error messages for accessibility and clarity.

**Section sources**
- [main.jsx:39](file://src/main.jsx#L39)

### WhatsApp Message Template Construction
The handler builds a structured message with clear sections:

- Header indicating urgent rescue report.
- Animal type.
- Location specifics.
- Condition assessment.
- Reporter name and phone.
- Additional details.
- Note that the user can share the animal photo on WhatsApp.

Encoding and redirection:
- The message is URL-encoded before being appended to the WhatsApp URL.
- The trust phone number is prefixed with the country code.
- The WhatsApp link opens in a new tab with security flags.

```mermaid
flowchart TD
A["onSubmit(event)"] --> B["preventDefault()"]
B --> C["new FormData(formElement)"]
C --> D["Read fields: animal, name, location, condition, mobile, details"]
D --> E["Build message string"]
E --> F["Encode message with encodeURIComponent"]
F --> G["Open https://wa.me/91{phone}?text={encoded}"]
G --> H["User attaches photo manually in WhatsApp"]
```

**Diagram sources**
- [main.jsx:20](file://src/main.jsx#L20)

**Section sources**
- [main.jsx:15-21](file://src/main.jsx#L15-L21)

### Complete Form Structure
Below is a conceptual mapping of the form structure to the source:

- Section wrapper: report section with grid layout.
- Form element:
  - Animal type select with required attribute and options.
  - Reporter name input with placeholder and required attribute.
  - Location input with placeholder and required attribute.
  - Condition select with required attribute and options.
  - Mobile number input with tel type, placeholder, and required attribute.
  - Photo file input with accept image types.
  - Additional details textarea with rows and placeholder.
  - Submit button with icon and label.
  - Hint text about manual photo attachment.

State management:
- The report form does not maintain local React state for inputs; it relies on FormData at submit time.
- Other UI state exists for navigation, donation copy feedback, and gallery lightbox, but not for the report form fields.

**Section sources**
- [main.jsx:39](file://src/main.jsx#L39)

### User Flow: Submission to WhatsApp Redirection
End-to-end flow:

1. User navigates to the report section.
2. User fills required fields and optionally selects a photo.
3. User clicks the submit button.
4. The browser validates required fields.
5. The submit handler prevents default submission.
6. The handler reads FormData values.
7. The handler constructs the message string.
8. The handler opens WhatsApp with the encoded message.
9. The user attaches the selected photo manually in WhatsApp.

```mermaid
sequenceDiagram
participant User as "User"
participant Page as "Report Section"
participant Form as "HTML Form"
participant Handler as "sendReport()"
participant Browser as "Browser Validation"
participant WA as "WhatsApp"
User->>Page : Scroll to report section
User->>Form : Enter data and click submit
Form->>Browser : Trigger validation
Browser-->>Form : Pass or block
Form->>Handler : onSubmit()
Handler->>Handler : preventDefault()
Handler->>Handler : Read FormData
Handler->>Handler : Build message
Handler->>WA : Open wa.me link with text
WA-->>User : Prefilled message ready
User->>WA : Attach photo manually
```

**Diagram sources**
- [main.jsx:20](file://src/main.jsx#L20)
- [main.jsx:39](file://src/main.jsx#L39)

**Section sources**
- [main.jsx:20](file://src/main.jsx#L20)
- [main.jsx:39](file://src/main.jsx#L39)

## Dependency Analysis
The report form depends on:

- React and hooks for rendering the App component.
- Lucide icons for visual cues in buttons and notices.
- CSS classes for layout and styling of the report section and form.
- Native browser APIs:
  - FormData for reading form values.
  - window.open for opening WhatsApp.
  - encodeURIComponent for URL-safe message encoding.

External integration points:
- WhatsApp web/app via wa.me links.
- Trust phone number constant used for redirection.

```mermaid
graph LR
MainJSX["src/main.jsx"] --> React["React + useState"]
MainJSX --> Icons["lucide-react"]
MainJSX --> CSS["src/style.css"]
MainJSX --> BrowserAPIs["FormData / window.open / encodeURIComponent"]
MainJSX --> WhatsApp["https://wa.me/{phone}?text={message}"]
```

**Diagram sources**
- [main.jsx:1-3](file://src/main.jsx#L1-L3)
- [main.jsx:20](file://src/main.jsx#L20)

**Section sources**
- [main.jsx:1-3](file://src/main.jsx#L1-L3)
- [main.jsx:20](file://src/main.jsx#L20)

## Performance Considerations
- The form uses lightweight DOM-based validation and FormData, avoiding unnecessary re-renders.
- Message construction is a simple string concatenation executed once per submission.
- No network requests are made until the user interacts with WhatsApp.
- Image selection does not trigger upload logic; the file remains local until the user attaches it in WhatsApp.

Optimization opportunities:
- Add input sanitization to avoid unexpected characters in the message.
- Debounce or validate mobile numbers in real time if stricter checks are needed.
- Consider adding aria-live regions for dynamic validation feedback.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:

- Required fields not filled:
  - Symptom: Submit button does nothing or shows browser validation messages.
  - Resolution: Ensure animal type, name, location, condition, and mobile number are provided.

- Mobile number format:
  - Symptom: Invalid or incomplete phone number.
  - Resolution: Use a valid mobile number; consider adding regex validation for stricter checks.

- Photo not sent:
  - Symptom: Selected photo does not appear in WhatsApp automatically.
  - Resolution: Manually attach the photo in the WhatsApp chat after it opens.

- WhatsApp link fails to open:
  - Symptom: Clicking submit does not open WhatsApp.
  - Resolution: Check browser popup settings and ensure the wa.me link is allowed. Verify the trust phone number constant.

- Accessibility and clarity:
  - Symptom: Users unsure why submission failed.
  - Resolution: Provide clear error messages and focus the first invalid field.

**Section sources**
- [README.md:44-48](file://README.md#L44-L48)
- [main.jsx:20](file://src/main.jsx#L20)
- [main.jsx:39](file://src/main.jsx#L39)

## Conclusion
The injured animal report form is a concise, frontend-only solution that captures essential rescue information and redirects users to WhatsApp with a structured message. It relies on browser-native validation and the FormData API for simplicity and reliability. For production-grade robustness, consider adding stricter validation, accessible error messaging, and explicit success feedback while preserving the current lightweight architecture.

[No sources needed since this section summarizes without analyzing specific files]