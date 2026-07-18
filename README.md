# ShopEase - Responsive E-Commerce Shopping Cart Website

A fully responsive, premium, modern e-commerce shopping cart web application built using semantic **HTML5**, modern **CSS3** (incorporating custom design tokens, dark/light theme triggers, and glassmorphism), and modular vanilla **JavaScript**.

---

## 🌟 Key Features

- **Premium UI & Modern Aesthetics**: Tailored typography, soft ambient shadows, rounded corners, clean glassmorphic components, and smooth hover translations inspired by Amazon, Flipkart, and Apple design guidelines.
- **Full Responsiveness**: Adaptive layouts configured for desktop, tablet, and mobile displays via breakpoint media queries.
- **Dynamic Content Rendering**: Product catalog populated dynamically via JavaScript arrays/objects.
- **Filtering & Search Utilities**: Interactive search bar with instant title/description filtering, category selectors, and sort functions (price low-to-high, high-to-low, and customer ratings).
- **Interactive Shopping Cart**: Add items, increase/decrease quantities, remove single items, or empty the entire cart. State is persistent across page reloads and browsing sessions via **Local Storage**.
- **System Transitions & States**: Custom page loading animations, bouncy navbar cart count indicators, custom toast notifications, and form validation queues.
- **Interactive Statistics Counter**: About page features live statistics numbers that animate dynamically when scrolled into viewport view using intersection observers.
- **Dark/Light Mode**: Smooth system theme toggling with zero-flash rendering on initial load (persisted via local storage).

---

## 📂 Folder Structure

```text
ShopEase/
│
├── index.html          # Landing page (Hero Banner, Categories, Testimonials, Newsletter)
├── products.html       # Products catalog page (Dynamic grid, search, filters, sorting)
├── cart.html           # Shopping cart detail page (Items table, Order summary, Billing form)
├── about.html          # Company story, core values, and animated statistics counters
├── contact.html        # Interactive contact form with client-side error validation
│
├── css/
│   ├── style.css       # Global design variables, layout utilities, and common animations
│   └── responsive.css  # Mobile and tablet layouts and hamburger navigation drawer overrides
│
├── js/
│   ├── products.js     # Static database representing the 14 premium items
│   ├── cart.js         # Core cart logic, Local Storage handling, and custom events
│   └── app.js          # Router, page-specific layout bindings, and visual handlers
│
└── images/             # Generated premium lifestyle product photography
    ├── hero.jpg
    ├── electronics.jpg
    ├── fashion.jpg
    ├── decor.jpg
    └── sports.jpg
```

---

## 🚀 How to Run Locally

1. Clone or download the repository.
2. Ensure you have the folder hierarchy matches the tree above.
3. Open `index.html` inside any modern web browser directly, or serve it using a lightweight local web server (e.g. VS Code Live Server, Python `http.server`, or Node.js `http-server`).
   - *Example using Python command (in the root directory):*
     ```bash
     python -m http.server 8000
     ```
     Then navigate to `http://localhost:8000` in your web browser.

---

## 🎨 Styling System Tokens

Light/Dark mode states are governed by CSS Custom Properties defined on the root and body:

```css
:root {
    --bg-primary: #f8fafc;
    --bg-secondary: #ffffff;
    --text-primary: #0f172a;
    --text-secondary: #475569;
    --accent: #4f46e5;
    --glass-bg: rgba(255, 255, 255, 0.75);
    /* ... details in css/style.css */
}

body.dark-mode {
    --bg-primary: #090d16;
    --bg-secondary: #111827;
    --text-primary: #f8fafc;
    --text-secondary: #94a3b8;
    --accent: #6366f1;
    --glass-bg: rgba(17, 24, 39, 0.75);
}
```

---

## 📝 License
Designed and developed for portfolio review and e-commerce pair programming reference. Feel free to customize and expand!
