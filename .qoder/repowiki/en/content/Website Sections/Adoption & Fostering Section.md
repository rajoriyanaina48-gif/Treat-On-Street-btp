# Adoption & Fostering Section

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
This document explains the adoption and fostering section of the Treat on Street Trust website. The section extends the site’s animal welfare narrative beyond rescue operations by inviting visitors to consider adopting or fostering animals under care. It provides a clear call-to-action that opens WhatsApp with a pre-filled message, making it easy for potential adopters to start a conversation with the trust. The section also includes visual design elements such as an adoption art badge carrying the “ADOPT DON’T SHOP” messaging.

The broader website is a single-page React application built with Vite and Tailwind CSS. It covers the trust’s mission, rescue work, impact, stories, gallery, reporting, volunteering, donations, and contact channels. The adoption/fostering section sits alongside these other sections as part of the full journey from awareness to long-term care.

**Section sources**
- [README.md:28-48](file://README.md#L28-L48)

## Project Structure
The adoption and fostering content is implemented inside the main React component file, while its visual appearance is defined in the global stylesheet. Assets such as images and QR codes live under the assets folder, but the adoption section itself does not require additional image assets beyond the icon used in the adoption art.

```mermaid
graph TB
App["React App<br/>src/main.jsx"] --> AdoptionSection["Adoption & Fostering Section<br/>Inline JSX"]
AdoptionSection --> WhatsAppLink["WhatsApp Link<br/>Pre-filled Message"]
AdoptionSection --> AdoptionArt["Adoption Art Badge<br/>Visual Messaging"]
App --> Styles["Global Styles<br/>src/style.css"]
Styles --> AdoptionStripStyles[".adoption-strip<br/>.adoption-art"]
```

**Diagram sources**
- [main.jsx:41-41](file://src/main.jsx#L41-L41)
- [style.css:8-9](file://src/style.css#L8-L9)

**Section sources**
- [main.jsx:1-53](file://src/main.jsx#L1-L53)
- [style.css:1-20](file://src/style.css#L1-L20)

## Core Components
The adoption and fostering section is a self-contained component within the main application. Its core responsibilities are:

- Communicate that care continues after rescue through adoption and fostering.
- Invite users to enquire about animals currently under care.
- Provide a direct WhatsApp link with a pre-filled adoption/fostering enquiry message.
- Reinforce the ethical choice of adoption over shopping through visual messaging.

Key implementation details:

- The section uses a dark background strip to visually separate it from surrounding content.
- The text explains that availability is confirmed by the trust team.
- The call-to-action button opens WhatsApp with a ready-to-send message.
- A circular adoption art badge displays a paw icon, the words “ADOPT”, “DON’T SHOP”, and a small tagline.

**Section sources**
- [main.jsx:41-41](file://src/main.jsx#L41-L41)
- [style.css:8-9](file://src/style.css#L8-L9)

## Architecture Overview
At a high level, the adoption and fostering section is part of the page’s linear flow. Visitors scroll through the hero, about, work, impact, stories, gallery, report, volunteer, donation, and contact sections before reaching the adoption/fostering strip. The section then reinforces the trust’s commitment to long-term care and directs users toward WhatsApp-based communication.

```mermaid
flowchart TD
Hero["Hero & Mission"] --> About["About the Trust"]
About --> Work["Rescue, Treatment, Care, Awareness"]
Work --> Impact["Impact Counter"]
Impact --> Stories["Real Stories"]
Stories --> Gallery["Gallery"]
Gallery --> Report["Report an Animal"]
Report --> Volunteer["Volunteer Interest"]
Volunteer --> AdoptionFostering["Adoption & Fostering Enquiry"]
AdoptionFostering --> Donate["Donation Details"]
Donate --> Contact["Contact & Social Links"]
```

[No sources needed since this diagram shows conceptual workflow, not actual code structure]

## Detailed Component Analysis

### Purpose and Narrative Role
The adoption and fostering section broadens the website’s story from emergency response to lasting care. It acknowledges that rescue is only one stage and encourages people to provide homes or foster support for animals under care. This aligns with the trust’s overall mission of compassion, safety, and community involvement.

The section explicitly states that interested users should contact the trust to learn about current animals and their needs, and that availability is confirmed by the team. This keeps expectations realistic and ensures that enquiries are handled directly by the organisation.

**Section sources**
- [main.jsx:41-41](file://src/main.jsx#L41-L41)

### Call-to-Action and WhatsApp Integration
The primary action is a button labeled to ask about adoption or fostering. When clicked, it opens WhatsApp in a new tab with a pre-filled message indicating interest in adoption or fostering opportunities. The phone number used across the site is stored once and reused for all WhatsApp links.

Important behaviour:

- The link opens `https://wa.me/` with the trust’s phone number.
- The message is URL-encoded so special characters do not break the link.
- The link opens in a new browser tab using standard safe attributes.
- No form data is submitted to a backend; the user completes the conversation in WhatsApp.

```mermaid
sequenceDiagram
participant Visitor as "Website Visitor"
participant App as "React App<br/>src/main.jsx"
participant Browser as "Browser"
participant WhatsApp as "WhatsApp"
Visitor->>App : Click "Ask about adoption / fostering"
App->>Browser : Open https : //wa.me/<phone>?text=<pre-filled-message>
Browser->>WhatsApp : Launch chat with pre-filled message
WhatsApp-->>Visitor : Show message ready to send
```

**Diagram sources**
- [main.jsx:15-16](file://src/main.jsx#L15-L16)
- [main.jsx:41-41](file://src/main.jsx#L41-L41)

**Section sources**
- [main.jsx:15-16](file://src/main.jsx#L15-L16)
- [main.jsx:41-41](file://src/main.jsx#L41-L41)
- [README.md:44-48](file://README.md#L44-L48)

### Visual Design Elements
The adoption section uses a dark background strip to stand out from lighter sections. On the right side, there is a circular adoption art badge rotated slightly for visual interest. The badge contains:

- A paw icon.
- The word “ADOPT”.
- Bold “DON’T SHOP” messaging.
- A smaller tagline reinforcing the idea of giving love a home.

The styling defines dimensions, border, rotation, typography, and responsive adjustments for smaller screens. On mobile, the section stacks vertically and the adoption art badge becomes smaller and centres above the text.

```mermaid
classDiagram
class AdoptionStrip {
+Background color
+Padding
+Flex layout
+Responsive stacking
}
class AdoptionArtBadge {
+Circular shape
+Border
+Rotation
+Paw icon
+Text layers
+Responsive size
}
AdoptionStrip --> AdoptionArtBadge : "contains"
```

**Diagram sources**
- [style.css:8-9](file://src/style.css#L8-L9)

**Section sources**
- [main.jsx:41-41](file://src/main.jsx#L41-L41)
- [style.css:8-9](file://src/style.css#L8-L9)

### Pre-filled WhatsApp Message
The pre-filled message for adoption enquiries is short and purposeful. It tells the trust that the visitor would like to know about adoption or fostering opportunities. This reduces friction because the user does not need to type the initial request.

Behavioural notes:

- The message is constructed inline when the link is created.
- It is encoded so it can safely travel through a URL.
- The same phone variable is used consistently across the site.
- The user still manually sends the message in WhatsApp.

```mermaid
flowchart TD
Start(["User clicks adoption CTA"]) --> BuildMessage["Build pre-filled message"]
BuildMessage --> Encode["URL-encode message"]
Encode --> OpenLink["Open WhatsApp link with phone number"]
OpenLink --> ChatReady["Chat opens with message ready to send"]
ChatReady --> End(["User reviews and sends"])
```

**Diagram sources**
- [main.jsx:15-16](file://src/main.jsx#L15-L16)
- [main.jsx:41-41](file://src/main.jsx#L41-L41)

**Section sources**
- [main.jsx:15-16](file://src/main.jsx#L15-L16)
- [main.jsx:41-41](file://src/main.jsx#L41-L41)

### Fit Within the Broader Animal Welfare Narrative
The adoption and fostering section complements the rest of the website by closing the loop between rescue and long-term care. Earlier sections explain why the trust rescues animals, how treatment works, and what impact has been achieved. Later sections invite donations and direct contact. The adoption section specifically bridges those ideas by showing that helping an animal can mean more than a one-time rescue—it can mean providing a home or foster care.

It also fits the frontend-only model described in the README: forms and calls-to-action open WhatsApp rather than submitting data to a server. This keeps the experience simple, transparent, and aligned with the trust’s operational setup.

**Section sources**
- [README.md:28-48](file://README.md#L28-L48)
- [main.jsx:41-41](file://src/main.jsx#L41-L41)

## Dependency Analysis
The adoption and fostering section depends on:

- The shared phone number constant used throughout the app.
- The global stylesheet for layout, colours, typography, and responsive behaviour.
- The React rendering pipeline provided by the main application component.

There are no additional imports specific to the adoption section beyond the general icon set already imported at the top of the file.

```mermaid
graph LR
PhoneConstant["Phone Constant<br/>src/main.jsx"] --> AdoptionLink["Adoption WhatsApp Link"]
GlobalStyles["Global Styles<br/>src/style.css"] --> AdoptionStrip["Adoption Strip Layout"]
GlobalStyles --> AdoptionArt["Adoption Art Badge"]
MainApp["Main App Component<br/>src/main.jsx"] --> AdoptionSection["Adoption & Fostering Section"]
```

**Diagram sources**
- [main.jsx:15-16](file://src/main.jsx#L15-L16)
- [main.jsx:41-41](file://src/main.jsx#L41-L41)
- [style.css:8-9](file://src/style.css#L8-L9)

**Section sources**
- [main.jsx:1-53](file://src/main.jsx#L1-L53)
- [style.css:1-20](file://src/style.css#L1-L20)

## Performance Considerations
The adoption and fostering section is lightweight:

- It does not load extra images or heavy assets.
- It relies on existing icons and CSS classes.
- It performs no network requests until the user clicks the WhatsApp link.
- It avoids client-side state changes beyond the click action.

Because it is a simple anchor-style interaction, it has negligible performance impact compared to heavier interactive components such as galleries or lightboxes.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions related to the adoption and fostering section:

- **WhatsApp does not open:**
  - Check whether the device supports WhatsApp or a compatible web client.
  - Verify that the phone number format matches the trust’s configured number.
  - Ensure the browser allows opening new tabs.

- **Pre-filled message appears broken:**
  - Confirm that the message is being URL-encoded.
  - Avoid manually editing the generated link unless you understand URL encoding.

- **Visual layout looks incorrect on mobile:**
  - The adoption strip stacks vertically on smaller screens.
  - The adoption art badge resizes responsively.
  - If custom CSS overrides exist, they may interfere with the intended layout.

- **Expectation management:**
  - Remind users that the form-like interaction does not submit data to a database.
  - Clarify that availability must be confirmed by the trust team.

**Section sources**
- [README.md:44-48](file://README.md#L44-L48)
- [main.jsx:41-41](file://src/main.jsx#L41-L41)
- [style.css:8-9](file://src/style.css#L8-L9)

## Conclusion
The adoption and fostering section is a focused, accessible entry point for visitors who want to move beyond supporting rescue work to providing long-term care. It communicates the trust’s values, offers a low-friction WhatsApp-based enquiry path, and reinforces responsible pet ownership through the “ADOPT DON’T SHOP” visual messaging. Integrated into the broader single-page website, it helps complete the animal welfare journey from awareness and rescue to recovery, rehoming, and ongoing compassion.

[No sources needed since this section summarizes without analyzing specific files]