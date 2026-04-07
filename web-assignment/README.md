# Gushwork – Web Dev Assignment

A responsive landing page built with **vanilla HTML, CSS, and JavaScript** (no frameworks or libraries).

---

## 📁 Project Structure

```
web-assignment/
├── index.html      — Main HTML (semantic, accessible markup)
├── styles.css      — All styles (CSS variables, Flexbox/Grid, responsive)
├── script.js       — JavaScript (sticky header, carousel, zoom)
└── README.md       — This file
```

---

## ✨ Features Implemented

### 1. Sticky Header
- Hidden by default; slides in smoothly when the user scrolls **past the hero section**
- Uses `IntersectionObserver` for zero-jank performance (scroll-event fallback for older browsers)
- Disappears with a smooth `translateY` animation when the user scrolls back to the top
- Includes a hamburger menu that opens a mobile navigation drawer

### 2. Image Carousel with Zoom
- Displays 3 slides on desktop, 2 on tablet, 1 on mobile
- **Navigation:** prev/next arrow buttons + clickable dot indicators
- **Drag to scroll:** mouse drag and touch swipe both supported
- **Zoom preview:** hovering over any image reveals a larger floating preview panel
  - The panel is dynamically positioned near the cursor, clamped to the viewport so it never clips off-screen
  - The inner image pans subtly as the mouse moves (parallax-style effect)
  - Smooth CSS transitions handle the fade-in / fade-out

### 3. Responsive Design
| Breakpoint | Behaviour |
|---|---|
| > 900px (Desktop) | 3 carousel slides visible; full nav bar |
| ≤ 900px (Tablet) | 2 carousel slides; hamburger menu |
| ≤ 600px (Mobile) | 1 carousel slide; stacked layout |

---

## 🚀 How to Run

1. **Clone or unzip** this folder.
2. Open `index.html` directly in any modern browser — no build step or server required.

> For the best experience use Chrome, Firefox, Edge, or Safari (latest versions).

---

## 🎨 Design Decisions

| Token | Value |
|---|---|
| Primary background | `#0d0d0d` |
| Accent (gold) | `#e8c97e` |
| Display font | Playfair Display (Google Fonts) |
| Body font | DM Sans (Google Fonts) |
| Border radius | 6 / 12 / 20 px (sm / md / lg) |

CSS custom properties (`--clr-*`, `--font-*`, `--radius-*`) make theming straightforward.

---

## ♿ Accessibility

- Semantic HTML5 elements (`<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`)
- All interactive controls have `aria-label` attributes
- Carousel region labelled with `aria-label`; dots use `role="tab"`
- Keyboard arrow keys navigate the carousel
- `loading="lazy"` on carousel images for performance
- Sufficient colour contrast between text and backgrounds

---

## 🖥️ Browser Support

| Browser | Support |
|---|---|
| Chrome / Edge 90+ | ✅ Full |
| Firefox 90+ | ✅ Full |
| Safari 14+ | ✅ Full |
| iOS Safari 14+ | ✅ Full |

`backdrop-filter` degrades gracefully (header still opaque) on unsupported browsers.

---

## 📝 Code Quality Notes

- **HTML:** semantic structure, no `<div>` soup, ARIA where appropriate
- **CSS:** BEM-inspired class naming, CSS custom properties, Flexbox + Grid layout, no `!important` abuse
- **JS:** three self-executing IIFE modules — `initStickyHeader`, `initCarousel`, `initCarouselZoom` — each with inline comments explaining the logic

---

*Submitted as part of the Gushwork Web Development Assignment.*
