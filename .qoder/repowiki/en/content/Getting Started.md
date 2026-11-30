# Getting Started

<cite>
**Referenced Files in This Document**
- [README.md](file://treat-on-street-website/README.md)
- [package.json](file://treat-on-street-website/package.json)
- [vite.config.js](file://treat-on-street-website/vite.config.js)
- [index.html](file://treat-on-street-website/index.html)
- [main.jsx](file://treat-on-street-website/src/main.jsx)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Prerequisites](#prerequisites)
3. [Installation and Setup](#installation-and-setup)
4. [Local Development Environment](#local-development-environment)
5. [Project Structure](#project-structure)
6. [Vite Development Workflow](#vite-development-workflow)
7. [Production Build and Preview](#production-build-and-preview)
8. [Verification Steps](#verification-steps)
9. [Troubleshooting Guide](#troubleshooting-guide)
10. [Conclusion](#conclusion)

## Introduction
This guide helps you set up, run, and understand the Treat on Street Trust website. It is a frontend-only React application built with Vite and Tailwind CSS. The site presents the trust’s mission, rescue work, stories, gallery, forms, donation information, and contact details.

The repository includes:
- A React entry point that renders the full single-page application.
- Static assets such as images and QR codes.
- Vite configuration for development and production builds.
- An HTML shell that mounts the React app.

**Section sources**
- [README.md:1-27](file://treat-on-street-website/README.md#L1-L27)
- [index.html:1-14](file://treat-on-street-website/index.html#L1-L14)

## Prerequisites
Before starting, make sure you have the following:

- **Node.js LTS**: Install the Long Term Support version of Node.js.
- **npm**: Comes bundled with Node.js.
- **Terminal access**: You will use the terminal to install dependencies and run commands.
- **VS Code (recommended)**: Provides an integrated terminal and useful extensions.
- **Basic knowledge**:
  - JavaScript fundamentals.
  - React basics, including components, state, and event handling.
  - Understanding of single-page applications and how a browser loads an HTML page that then mounts a JavaScript application.

If you are new to React or Vite, start by reviewing their official documentation so you can understand how this project is structured and how the development server works.

**Section sources**
- [README.md:5-17](file://treat-on-street-website/README.md#L5-L17)

## Installation and Setup
Follow these steps to install and run the project locally:

1. **Install Node.js LTS**  
   Download and install the LTS release from the official Node.js website.

2. **Open the project folder**  
   Extract the ZIP file if needed, then open the `treat-on-street-website` folder in VS Code.

3. **Open the integrated terminal**  
   In VS Code, open the terminal using View > Terminal or the keyboard shortcut.

4. **Install dependencies**  
   Run:
   ```bash
   npm install
   ```
   This installs React, Vite, Tailwind CSS, and other dependencies listed in `package.json`.

5. **Start the development server**  
   Run:
   ```bash
   npm run dev
   ```
   Vite will start a local development server and print a local URL, usually `http://localhost:5173`.

6. **Open the local URL**  
   Open the printed URL in your browser to view the site.

**Section sources**
- [README.md:5-17](file://treat-on-street-website/README.md#L5-L17)
- [package.json:6-8](file://treat-on-street-website/package.json#L6-L8)

## Local Development Environment
### Recommended VS Code Setup
Use VS Code for the best experience:
- Use the integrated terminal for running `npm install`, `npm run dev`, and `npm run build`.
- Keep the project root open so imports and asset paths resolve correctly.
- If you add extensions later, ensure they do not interfere with Vite’s module resolution.

### Project Root and Folder Layout
The important parts of the project are:
- `src/assets`: Contains images used by the application, such as the logo, QR code, and shared activity pages.
- `src/main.jsx`: The React application entry point. It imports styles, assets, and renders the main component into the DOM.
- `index.html`: The HTML shell that defines the document structure and mounts the React app.
- `vite.config.js`: Configures Vite plugins for React and Tailwind CSS.
- `package.json`: Defines scripts and dependencies.

```mermaid
graph TB
IndexHTML["index.html<br/>HTML shell"] --> MainJSX["src/main.jsx<br/>React entry point"]
MainJSX --> Assets["src/assets<br/>Images and QR"]
MainJSX --> Styles["style.css<br/>Styles imported by main.jsx"]
ViteConfig["vite.config.js<br/>Vite + React + Tailwind"] --> DevServer["Vite Development Server"]
PackageJSON["package.json<br/>Scripts and dependencies"] --> DevServer
```

**Diagram sources**
- [index.html:13-13](file://treat-on-street-website/index.html#L13-L13)
- [main.jsx:1-7](file://treat-on-street-website/src/main.jsx#L1-L7)
- [vite.config.js:1-4](file://treat-on-street-website/vite.config.js#L1-L4)
- [package.json:6-8](file://treat-on-street-website/package.json#L6-L8)

**Section sources**
- [README.md:62-72](file://treat-on-street-website/README.md#L62-L72)
- [index.html:13-13](file://treat-on-street-website/index.html#L13-L13)
- [main.jsx:1-7](file://treat-on-street-website/src/main.jsx#L1-L7)
- [vite.config.js:1-4](file://treat-on-street-website/vite.config.js#L1-L4)
- [package.json:6-8](file://treat-on-street-website/package.json#L6-L8)

## Vite Development Workflow
When you run `npm run dev`, Vite starts a fast development server with the following behavior:

- **Hot Module Replacement**: When you edit files like `src/main.jsx` or styles, Vite updates the browser without a full page reload when possible.
- **Module Resolution**: Vite resolves React components, icons, and static assets based on the imports in `main.jsx`.
- **Tailwind CSS**: Tailwind is enabled through the Vite plugin configured in `vite.config.js`.
- **Development URL**: The server prints a local URL, typically `http://localhost:5173`.

```mermaid
sequenceDiagram
participant User as "Developer"
participant Terminal as "Terminal"
participant Vite as "Vite Dev Server"
participant Browser as "Browser"
participant App as "React App"
User->>Terminal : npm run dev
Terminal->>Vite : Start development server
Vite-->>Terminal : Print local URL
User->>Browser : Open local URL
Browser->>Vite : Request index.html
Vite-->>Browser : Serve index.html
Browser->>Vite : Request src/main.jsx
Vite-->>Browser : Serve main.jsx
Browser->>App : Mount React application
App-->>Browser : Render UI
User->>Terminal : Edit source files
Vite-->>Browser : Hot update changed modules
```

**Diagram sources**
- [package.json:6-6](file://treat-on-street-website/package.json#L6-L6)
- [index.html:13-13](file://treat-on-street-website/index.html#L13-L13)
- [main.jsx:52-52](file://treat-on-street-website/src/main.jsx#L52-L52)

**Section sources**
- [README.md:5-17](file://treat-on-street-website/README.md#L5-L17)
- [package.json:6-8](file://treat-on-street-website/package.json#L6-L8)
- [vite.config.js:1-4](file://treat-on-street-website/vite.config.js#L1-L4)

## Production Build and Preview
To prepare the site for deployment:

1. **Build the production bundle**  
   Run:
   ```bash
   npm run build
   ```
   This creates optimized static files in the `dist/` directory.

2. **Preview the production build locally**  
   Run:
   ```bash
   npm run preview
   ```
   This serves the built output locally so you can verify it before deploying.

3. **Deploy the `dist/` folder**  
   You can deploy the generated `dist/` folder to static hosting providers such as Vercel or Netlify.

```mermaid
flowchart TD
Start(["Developer runs npm run build"]) --> ViteBuild["Vite builds React app"]
ViteBuild --> DistFolder["Generated dist/ folder"]
DistFolder --> Preview["npm run preview serves dist/"]
Preview --> Verify["Verify production output locally"]
Verify --> Deploy["Deploy dist/ to hosting provider"]
```

**Diagram sources**
- [package.json:6-6](file://treat-on-street-website/package.json#L6-L6)
- [README.md:19-26](file://treat-on-street-website/README.md#L19-L26)

**Section sources**
- [README.md:19-26](file://treat-on-street-website/README.md#L19-L26)
- [package.json:6-8](file://treat-on-street-website/package.json#L6-L8)

## Verification Steps
After installation, confirm that everything is working:

1. **Dependencies installed**  
   Ensure `node_modules` exists after running `npm install`.

2. **Development server starts**  
   Confirm that `npm run dev` prints a local URL without errors.

3. **Site loads in the browser**  
   Open the printed URL and verify that:
   - The hero section appears.
   - Navigation links scroll to sections.
   - Images load from `src/assets`.
   - Forms submit and open WhatsApp with a pre-filled message.

4. **Forms behave as expected**  
   The report and volunteer forms are frontend-only. Submitting them opens a WhatsApp chat with a pre-filled message. No data is saved to a database.

5. **Production build succeeds**  
   Run `npm run build` and check that the `dist/` folder is created.

6. **Preview works**  
   Run `npm run preview` and verify that the built site loads correctly.

**Section sources**
- [README.md:19-26](file://treat-on-street-website/README.md#L19-L26)
- [README.md:44-48](file://treat-on-street-website/README.md#L44-L48)
- [main.jsx:20-22](file://treat-on-street-website/src/main.jsx#L20-L22)

## Troubleshooting Guide
### Node.js or npm is missing
- Symptom: Commands like `npm install` or `npm run dev` fail.
- Fix: Install Node.js LTS and verify the installation by running `node --version` and `npm --version`.

### Port already in use
- Symptom: The development server fails because port `5173` is busy.
- Fix: Close the conflicting process or restart the terminal and try again.

### Dependencies not installed
- Symptom: Import errors or missing modules.
- Fix: Delete `node_modules` and `package-lock.json`, then run `npm install` again.

### Assets not loading
- Symptom: Images or QR codes do not appear.
- Fix: Ensure image files exist in `src/assets` and that imports in `main.jsx` match the actual filenames.

### Tailwind CSS not applied
- Symptom: Styles do not render as expected.
- Fix: Confirm that `vite.config.js` includes the React and Tailwind plugins and that `main.jsx` imports the stylesheet.

### Build fails
- Symptom: `npm run build` reports errors.
- Fix: Check for invalid imports, missing assets, or syntax errors in `src/main.jsx`.

### Preview does not show changes
- Symptom: `npm run preview` shows old content.
- Fix: Rebuild with `npm run build` before running `npm run preview`.

**Section sources**
- [README.md:5-26](file://treat-on-street-website/README.md#L5-L26)
- [vite.config.js:1-4](file://treat-on-street-website/vite.config.js#L1-L4)
- [main.jsx:1-7](file://treat-on-street-website/src/main.jsx#L1-L7)

## Conclusion
You now have the essential steps to install, run, and understand the Treat on Street Trust website. Use the development server while editing, the production build for deployment, and the troubleshooting tips when encountering common setup issues. As you explore the code, focus on `src/main.jsx` for the React application logic, `src/assets` for images, and `vite.config.js` for the build configuration.