# 📺 YouTube Clone (Front-End)

A fully responsive, pixel-perfect YouTube User Interface clone built from scratch using core web technologies (HTML5, CSS3, and Vanilla JavaScript). This project focuses on replicating the modern YouTube layout, incorporating smooth micro-interactions and dynamic UI components.

## 🚀 Key Features

*   **Fully Responsive Design:** Adapts fluidly across desktops, tablets, and mobile devices.
*   **Dynamic Sidebar System:** Features a dual-state sidebar (expanded full menu for desktop and a collapsed "mini" menu), along with a mobile overlay drawer activated by the burger menu.
*   **Horizontal Categories Bar:** A smooth, scrollable topic/category chip container equipped with working left/right navigation arrows.
*   **Modern Interactive Header:** Implements the classic top-bar layout featuring search auto-focus layouts, voice search buttons, an interactive notifications badge, and accessible custom tooltips.
*   **Material Design Ripple Effect:** Integrated `.ripple` classes for native-feeling click effects on buttons and icons.
*   **Clean DOM Structure:** The video catalog section (`#video-grid`) is designed to remain empty in the markup, allowing mock video data to be cleanly injected via JavaScript.

## 🛠️ Tech Stack

*   **HTML5:** Structured with semantic elements for high accessibility (`<header>`, `<aside>`, `<main>`, `aria-labels`).
*   **CSS3:** Uses custom CSS Variables for color theme consistency, along with CSS Flexbox and Grid for layout alignment.
*   **JavaScript (Vanilla):** Controls dynamic interactions such as sidebar toggling, categories horizontal scrolling, and conditional component rendering.

## 📂 Project Directory Structure

Ensure your workspace is organized as follows to match the current import paths:

```text
├── css/
│   └── style.css          # Main stylesheet containing your layout & design variables
├── js/
│   └── script.js          # JavaScript logic for scrolling, toggles, and video injection
├── index.html            # Main markup page (The code you provided)
└── README.md             # Project documentation
