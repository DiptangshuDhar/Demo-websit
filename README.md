# AIG Landing Page - Premium Web UI

This project is a high-end, responsive landing page for the **AIG Customer Data Platform (CDP) and Starter Suite**. It is designed with clean aesthetics, glassmorphic headers, visual cues, and optimized code layouts, ready for production deployments.

---

## 📂 Project Directory Structure

A production-grade organization is used to enforce separation of concerns, keeping assets organized by their MIME types and roles:

```text
D:/GWD/HTML-CSS/Demo-websit/
├── index.html                  # Main entry point (semantic, valid HTML5)
├── README.md                   # Project documentation and architectural details
└── assets/                     # Compiled/production assets directory
    ├── css/
    │   └── style.css           # Premium theme variables, transitions, and style configurations
    ├── js/
    │   └── script.js           # Lightweight scroll observers and mobile toggle handlers
    └── images/
        └── aig_hero_dashboard.png # High-fidelity 3D analytics dashboard visual (WebP/PNG)
```

---

## 💎 Code Quality Standards

This project adheres to professional web engineering guidelines:

### 1. Separation of Concerns
*   **Structure (`index.html`)**: Focuses entirely on semantic markup. Inline style attributes are prohibited. Script tags are loaded asynchronously at the bottom of the body.
*   **Aesthetics (`assets/css/style.css`)**: Handles all visual traits. Styling changes do not leak into logic files.
*   **Behavior (`assets/js/script.js`)**: Runs layout changes (such as toggling hamburger menus or scroll intersections) without hardcoding styled parameters.

### 2. Modern Styles & CSS Variables
*   **Variables (`:root`)**: Declares clear color tokens, typography scales, shadows, and transitions. Changing a value here propagates across the entire website instantly.
*   **Layout Fluidity**: Uses CSS Flexbox and Grid for all wrapper boxes. Avoids rigid, fixed heights or percentage widths that break layouts on varying screens.
*   **Aesthetic Triggers**: Utilizes hardware-accelerated animations (e.g. `transform` and `opacity`) for smooth transitions.

### 3. Responsiveness (Mobile First / Breakpoint Fluidity)
*   **Header Nav**: Morphs cleanly into an overlay navigation drawer on viewport sizes below `1024px`, controlled by a lightweight JS trigger.
*   **Grids**: The Hero layout and Page 2 features grid stack vertically on mobile viewport sizes (`640px` and `968px`) with optimized paddings to ensure comfortable reading distance.

### 4. Interactive Performance
*   **Dynamic Glassmorphism**: Nav bar features a blur filter (`backdrop-filter`) that remains light on start and adapts with background opacity and shadow once scrolled past `50px`.
*   **Scroll Reveals**: Avoids scroll-hijacking or resource-heavy scroll listeners by utilizing the modern browser **Intersection Observer API** to trigger CSS reveal classes and trigger stat count-up counters.
*   **Interactive Simulation Suite**: Simulates a live platform dashboard including real-time web/mobile ingestion logs, toggleable identity resolution animations, and segment builder counters.
*   **Searchable FAQ Accordion**: Implements height expansion via modern CSS grids (`grid-template-rows` transition) paired with an instant JavaScript client-side search query filter.
*   **Newsletter Form Validation**: Handles outline input state styles and mimics subscription post actions with live green checkbox validation banners.
*   **Dark & White Mode Switcher**: A header actions button that toggles between dark/light mode, fully adapting light sections to deep dark themes using clean CSS variables and transitions, persisted in `localStorage` and matching system user preferences.

---

## 🚀 How to Run and Build
1.  **Preview**: Open `index.html` in your web browser.
2.  **Live Reload**: Run via a local development server like VS Code's *Live Server* or `browser-sync` for instantaneous updates.
3.  **Production Readiness**: For public deployment, assets can be compiled or minified using compilers (e.g. PostCSS, ESBuild, or Vite) to reduce file sizes.
