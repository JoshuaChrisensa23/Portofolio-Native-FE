# Micro-Frontend Portfolio

A state-of-the-art, highly responsive, and modular single-page portfolio website built utilizing a micro-frontend architecture with vanilla web technologies.

## 🚀 Description
This project showcases a clean and modern developer portfolio. It is engineered using native **Web Components (Custom Elements)** to represent independent modules (like the navigation bar, bio page, career journey, and contact form) that load dynamically. It features a curated brand color palette, full support for light and dark modes with FOUC (Flash of Unstyled Content) prevention, and premium animations.

Key Features:
- **Modular Components**: Native Web Components loaded asynchronously via ES Modules.
- **Dynamic Theme Switcher**: Toggle between light and dark mode with persistent state (`localStorage`).
- **Smooth Animations**: Interactive layout transitions, stat counters, and timelines powered by Anime.js.
- **Responsive Layout**: Designed with a mobile-first approach using Tailwind CSS.
- **Instant Loader**: Custom animated loading screen for premium initial load feel.

---

## 🛠️ Tech Stack
- **Structure**: Native HTML5 (Semantic layout)
- **Styling**: Tailwind CSS (CDN-based integration)
- **Logic**: Vanilla ES6+ JavaScript (Custom Elements & ESM)
- **Animations**: Anime.js CDN
- **Icons**: FontAwesome 6 CDN

---

## 💻 Quick Install

Since this is a fully static native web application, there are **no build steps or package installations required**. You can run it instantly using any local web server.

### Option 1: Using Node.js (Recommended)
If you have Node.js installed, you can start a development server directly via `npx`:
```bash
# Start the server in the project directory
npx http-server -p 9001
```
Then, open your browser and navigate to `http://localhost:9001`.

### Option 2: Using Python
If you have Python installed:
```bash
# For Python 3
python -m http.server 8000
```
Then, open your browser and navigate to `http://localhost:8000`.

### Option 3: VS Code Live Server
If you use VS Code, simply install the **Live Server** extension, open the project workspace, and click **"Go Live"** in the status bar.
