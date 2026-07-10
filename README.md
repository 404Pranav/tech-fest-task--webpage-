# Cosmic Voyage | A Parallax Adventure

An immersive, high-performance, multi-layered parallax scrolling web experience that takes the user on a voyage through deep space. From low Earth orbit through the stellar nurseries of a glowing nebula, dodging debris in an asteroid field, escaping the gravity of a black hole's event horizon, and landing on an exotic exoplanet.

Built with semantic HTML5, high-performance custom CSS, and vanilla JavaScript.

---

## 🚀 Key Features

### 🌌 1. Custom Parallax & Scrolling Engine
* **Momentum Scroll Interpolation**: Implements a custom easing/damping algorithm (`easeFactor = 0.08`) to add inertia and fluidity to the scroll velocity, ensuring buttery-smooth transitions.
* **Multi-Axis Parallax**: Translates elements across the X and Y axes, rotates them, and scales them dynamically based on the reading of the viewport offset.
* **3-Layer Starfield**: Programmatically creates hundreds of stars using box-shadow projections across three layers to simulate depth-of-field movement.

### 🌟 2. Interactive Nebula Dust Canvas (Sector 2: Nebula)
* An interactive HTML5 canvas particle system simulating carbon crystal space dust.
* Uses proximity repulsion physics: particles calculate distances from the cursor and dynamically scatter away using force vector fields, returning back to their drift paths once the mouse leaves.

### ☄️ 3. Asteroid Belt Depth-of-Field (Sector 3: Asteroids)
* Focuses on layered visual depths. Foreground asteroids are larger, move faster, and are heavily blurred using CSS backdrop/filter filters to mimic lens effects, while background objects move slower with sharper details.
* Includes a custom, styled telemetry warning panel with an active radar sweep visual.

### 🕳️ 4. Relativistic Singularity Telemetry (Sector 4: Horizon)
* Approaching the black hole event horizon triggers a live telemetry calculator.
* Calculates real-time relativistic changes as you scroll closer (Time Dilation, Tidal gravitational forces, and escape velocity values are recalculated dynamically).
* Scroll velocity dictates the rotation acceleration of the Event Horizon accretion disk rings.

### 🪐 5. Pilot Registry & Telemetry Scan (Sector 5: Landing)
* Custom SVG radial progress gauges animation tracking habitability, oxygen content, and atmospheric gravity parameters.
* Modern Pilot Register form utilizing glassmorphism styling, floating input labels, and asynchronous submit redirection into pilot designations.

---

## 📁 File Structure

```text
tech fest project 1/
│
├── assets/                 # Brand images and textures (gas giant, astronaut, exoplanet, etc.)
├── index.html              # Main HTML markup and SEO headers
├── style.css               # Styling stylesheet containing layout, custom utilities, and animations
├── app.js                  # Engine mechanics, particle engine, dials, and interactive state loops
└── README.md               # Documentation and guides
```

---

## 🛠️ Technology Stack & Optimization

* **Structure**: Semantic HTML5.
* **Styles**: Vanilla CSS3 Custom Properties (CSS variables), CSS Grid / Flexbox layouts, backdrop-filters for glassmorphism, keyframe animations, and container scale transforms.
* **Logic & Animation**: Vanilla JavaScript (ES6+). Avoids third-party libraries (e.g., Greensock, ScrollTrigger, or Lodash) for raw performance.
* **Framerate Management**: Relies heavily on `requestAnimationFrame()` for both the parallax scrolling loop and canvas particle renders to lock animations onto the browser's refresh rate.
* **Typography**: Beautiful Google Fonts (`Space Grotesk` & `Outfit`).

---

## 💻 Quick Start & Running Locally

Since the project uses an HTML5 Canvas that communicates with cursor coordinates and updates media assets, you should run it through a local development server for optimal experience:

1. **Via VS Code Live Server**:
   * Open the project directory in VS Code.
   * Right-click `index.html` and select **"Open with Live Server"** (or click "Go Live" in the bottom status bar).
   
2. **Via Python local server**:
   * Open execution terminal in the directory.
   * Run: `python -m http.server 8080`
   * Open your browser and navigate to `http://localhost:8080`.

3. **Via Node.js (npx)**:
   * Run: `npx serve .` or `npx http-server`
   * Open the output port in your browser.

---

## 🛰️ Future Flight Plan
* Add audio feedback modules (ambient space drone, scroll frequency telemetry hums, status warnings).
* Mobile swipe optimizations for inertia calculation.
* Add dark mode toggles with alternative nebulae filters.
