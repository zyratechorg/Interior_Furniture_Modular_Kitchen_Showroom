# Fatty & Co. — Premium Editorial Interior Design Website

Fatty & Co. is a premium web template built for high-end **Interior Furniture & Modular Kitchen Showrooms**. Designed with luxury minimalism, clean typography, dynamic scroll triggers, and warm earth-tone palettes.

---

## Key Template Characteristics

- **Luxury Refined Aesthetic:** High contrast between elegant serif headlines and modern geometric body text. Uses generous spacing and large architectural graphics.
- **Asymmetrical Portfolio Grid:** Interactive masonry layout with zoom filters highlighting kitchens and cabinets.
- **RTL Language support (dir="rtl"):** Includes double-arrow layout toggling, logical CSS styling, and customized left-drawer slide transitions.
- **Theme Manager:** LocalStorage-persisted light and dark theme modes with transition animations.
- **Client-Side Form Validation:** Error overlays, input checks, and non-reloading toast confirmation modals.
- **Interactive Material Studio (Home 2):** Live timber panel, custom closet, and stone countertop preview selectors.
- **Coming Soon countdown:** Auto-ticker driving a 30-day dynamic launch clock.

---

## Directory Structure

```
Interior Furniture & Modular Kitchen Showrooms/
├── index.html            # Main Landing Page (Hero, Grid, Reviews, CTA)
├── home2.html            # Alternative Layout (Split Hero, Material Studio)
├── about.html            # Core Story, Timeline, Team Cards
├── services.html         # Cabinet Curation, Details Comparison Table
├── blog.html             # Editorial Gazette Article Grid
├── blog-single.html      # Individual Article Typography View
├── contact.html          # Details, Map embed, Booking Form
├── login.html            # Auth view (Centered, Google/Apple login)
├── register.html         # Redirection registration form
├── 404.html              # Custom architectural 404 page
├── coming-soon.html      # countdown timer & email notification form
├── assets/
│   ├── css/
│   │   ├── style.css     # Main layout styling, animations & dark variables
│   │   └── rtl.css       # Right-to-Left alignment overrides
│   └── js/
│       └── main.js       # Theme, RTL, Carousel, Forms, and Visualizer JS
└── README.md             # Project documentation
```

---

## Technologies Used

1. **HTML5:** Semantic architecture tags (`<header>`, `<main>`, `<section>`, `<footer>`).
2. **Vanilla CSS Grid & Flexbox:** Robust, framework-free layouts.
3. **Vanilla JS (ES6+):** Lightweight script interactions.
4. **Google Fonts:**
   - Heading: `Cormorant Garamond` (classic editorial serif)
   - Body: `Outfit` (clean geometric sans-serif)
5. **Phosphor Icons:** Clean outline icon pack loaded via CDN.

---

## How to Run & Preview

1. **Direct Preview:** Double-click `index.html` to open it in Chrome, Firefox, Safari, or Edge.
2. **Local Server (Recommended):** Run a local web server to prevent cross-origin issues with certain assets or iframe embeds:
   ```bash
   # Option A: Python server
   python -m http.server 8000
   
   # Option B: Node.js live-server
   npx live-server
   ```
   Open `http://localhost:8000` (or the port specified by live-server) in your browser.
