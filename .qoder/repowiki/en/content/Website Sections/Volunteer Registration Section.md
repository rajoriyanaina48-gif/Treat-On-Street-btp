# Volunteer Registration Section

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
This document explains the volunteer registration section of the Treat on Street Trust website. It covers the motivational messaging that invites volunteers to help, the fields collected by the registration form, how the form integrates with WhatsApp, and important user-facing clarifications such as the disclaimer that this is an enquiry form rather than a confirmed placement. It also documents the displayed volunteer perks and responsive design considerations relevant to mobile-first usage.

The volunteer section is part of a single-page React application built with Vite and Tailwind CSS. The forms are frontend-only and use WhatsApp as the delivery channel for submissions.

**Section sources**
- [README.md:28-48](file://treat-on-street-website/README.md#L28-L48)

## Project Structure
The volunteer registration UI and logic live inside the main React component file. The project uses a simple structure where assets, styles, and the main application entry point are kept together.

```mermaid
graph TB
App["App component<br/>React entry"] --> VolunteerSection["Volunteer section<br/>Motivation + Form"]
App --> ReportSection["Injured animal report section"]
App --> DonateSection["Donation section"]
App --> ContactSection["Contact section"]
VolunteerSection --> WhatsAppIntegration["WhatsApp link builder"]
ReportSection --> WhatsAppIntegration
```

**Diagram sources**
- [main.jsx:18-22](file://treat-on-street-website/src/main.jsx#L18-L22)
- [main.jsx:39-40](file://treat-on-street-website/src/main.jsx#L39-L40)

**Section sources**
- [README.md:62-72](file://treat-on-street-website/README.md#L62-L72)
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

## Core Components
The volunteer registration section includes:
- Motivational content explaining how volunteers can contribute.
- A registration form collecting essential contact and interest details.
- A WhatsApp integration that formats and sends the submitted data as a pre-filled message.
- A clear disclaimer stating that submission is an enquiry, not a confirmed placement.
- A small display of volunteer perks to encourage participation.

Key responsibilities:
- Collecting user input through standard HTML form elements.
- Building a structured message string from the form values.
- Opening WhatsApp with the encoded message in a new tab.
- Communicating expectations clearly to users.

**Section sources**
- [main.jsx:20-21](file://treat-on-street-website/src/main.jsx#L20-L21)
- [main.jsx:40](file://treat-on-street-website/src/main.jsx#L40)

## Architecture Overview
The volunteer registration flow is a straightforward client-side process:

```mermaid
sequenceDiagram
participant User as "User"
participant Form as "Volunteer Form"
participant Handler as "sendVolunteer handler"
participant WhatsApp as "WhatsApp Web/App"
User->>Form : Fill name, mobile, city/area,<br/>area of interest, availability, optional message
User->>Form : Click "Register interest on WhatsApp"
Form->>Handler : onSubmit(event)
Handler->>Handler : Build formatted message from form fields
Handler->>WhatsApp : Open https : //wa.me/<number>?text=<encoded message>
WhatsApp-->>User : Pre-filled message ready to send
```

**Diagram sources**
- [main.jsx:20-21](file://treat-on-street-website/src/main.jsx#L20-L21)

## Detailed Component Analysis

### Motivational Content and Volunteer Perks
The section encourages users to participate without requiring them to do everything at once. It highlights several ways to help:
- Rescue coordination
- Feeding & care
- Transport support
- Fundraising & donations
- Social media & awareness
- Veterinary / medical support

A small set of volunteer perks is displayed to reinforce the value of participation:
- Rescue support
- Community outreach
- Feeding & care

These messages aim to lower the barrier to entry and clarify that even partial involvement is valuable.

**Section sources**
- [main.jsx:40](file://treat-on-street-website/src/main.jsx#L40)

### Registration Form Fields
The form collects the following information:

| Field | Type | Required | Purpose |
|---|---|---:|---|
| Full name | Text input | Yes | Identify the volunteer |
| Mobile number | Tel input | Yes | Enable direct follow-up |
| City / area | Text input | Yes | Localize opportunities |
| Area of interest | Dropdown select | Yes | Match skills to needs |
| Availability | Dropdown select | No | Plan scheduling |
| Message (optional) | Textarea | No | Additional context or preferences |

Area of interest options include:
- Rescue coordination
- Feeding & animal care
- Transport support
- Fundraising & donations
- Social media & awareness
- Veterinary / medical support
- Other

Availability options include:
- Weekends
- Weekdays
- Flexible

The optional message allows volunteers to share extra details, such as preferred roles, prior experience, or constraints.

**Section sources**
- [main.jsx:40](file://treat-on-street-website/src/main.jsx#L40)

### WhatsApp Integration Pattern
On submit, the form prevents the default page reload, reads all field values, constructs a structured message, and opens WhatsApp with a pre-filled text payload. The destination number is derived from a shared phone variable used across the site.

Message format:
- Header indicating volunteer interest
- Name
- Phone
- City
- Area of interest
- Availability
- Optional message

Important behavior:
- The message is URL-encoded before being appended to the WhatsApp link.
- The link opens in a new browser tab or app window.
- No backend storage occurs; the user must manually send the message in WhatsApp.

```mermaid
flowchart TD
Start(["Submit volunteer form"]) --> PreventDefault["Prevent default form submission"]
PreventDefault --> ReadFields["Read form values"]
ReadFields --> BuildMessage["Build structured message"]
BuildMessage --> EncodeText["URL-encode message text"]
EncodeText --> OpenWA["Open WhatsApp link with encoded text"]
OpenWA --> End(["User reviews and sends message"])
```

**Diagram sources**
- [main.jsx:20-21](file://treat-on-street-website/src/main.jsx#L20-L21)

**Section sources**
- [main.jsx:20-21](file://treat-on-street-website/src/main.jsx#L20-L21)
- [README.md:44-48](file://treat-on-street-website/README.md#L44-L48)

### Disclaimer and Expectations
The form includes a clear hint that this is an enquiry form, not a confirmed volunteer placement. This manages user expectations and avoids implying immediate assignment or guaranteed capacity.

Recommended interpretation:
- Submission signals interest and provides contact details.
- The trust team will review the enquiry and respond via WhatsApp or another agreed channel.
- Placement confirmation, role assignment, and scheduling happen after human review.

**Section sources**
- [main.jsx:40](file://treat-on-street-website/src/main.jsx#L40)

### Responsive Design Considerations
The website is described as a responsive frontend-only site. For the volunteer section specifically:
- Use stacked layouts on small screens so each label and input remains readable.
- Ensure touch targets are large enough for mobile users.
- Keep dropdowns accessible and easy to scroll on narrow viewports.
- Avoid horizontal overflow by wrapping long messages and labels.
- Maintain sufficient contrast and spacing for readability on both light and dark backgrounds.
- Test the WhatsApp link opening behavior on mobile browsers and apps.

[No sources needed since this section provides general guidance]

## Dependency Analysis
The volunteer section depends on:
- React state and event handling for form submission.
- Shared constants such as the phone number used across sections.
- The global style sheet for layout and responsiveness.
- External links to WhatsApp.

```mermaid
graph LR
MainJSX["main.jsx"] --> React["React runtime"]
MainJSX --> Styles["style.css"]
MainJSX --> WhatsApp["https://wa.me/*"]
MainJSX --> PhoneConstant["Phone constant used site-wide"]
```

**Diagram sources**
- [main.jsx:1-53](file://treat-on-street-website/src/main.jsx#L1-L53)

**Section sources**
- [main.jsx:15-21](file://treat-on-street-website/src/main.jsx#L15-L21)

## Performance Considerations
- The volunteer form is lightweight and does not call any backend API.
- Message construction and URL encoding occur entirely in the browser.
- Opening WhatsApp is handled by the system’s default handler, which may vary by device.
- Avoid adding heavy libraries solely for form validation if native HTML validation suffices.
- If expanding the form later, consider lazy-loading non-critical components to keep initial load fast.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:

| Issue | Likely Cause | Resolution |
|---|---|---|
| WhatsApp does not open | Browser blocked popups or missing WhatsApp app | Allow popups for the site or install WhatsApp; test on desktop and mobile |
| Message appears truncated | URL encoding or platform limits | Verify the full message is encoded correctly; shorten optional message if needed |
| Form submits but no WhatsApp link opens | Event not prevented or handler not attached | Ensure `onSubmit` prevents default and calls the correct handler |
| Incorrect phone number used | Wrong constant or formatting | Confirm the shared phone variable matches the trust’s official number |
| Mobile UX feels cramped | Layout not responsive | Review container widths, padding, and font sizes on small screens |

**Section sources**
- [README.md:44-48](file://treat-on-street-website/README.md#L44-L48)
- [main.jsx:20-21](file://treat-on-street-website/src/main.jsx#L20-L21)

## Conclusion
The volunteer registration section provides a clear, low-friction way for people to express interest in helping Treat on Street Trust. It communicates multiple ways to contribute, collects essential details, and routes submissions to WhatsApp with a structured message. The explicit disclaimer ensures users understand that submission is an enquiry, not a confirmed placement. With careful attention to mobile usability and clear messaging, the section effectively bridges community interest with operational follow-up.

[No sources needed since this section summarizes without analyzing specific files]