# 🚀 Responsive Developer Portfolio

A modern, accessible, and fully responsive personal portfolio website built with semantic HTML5, Vanilla CSS, and JavaScript — deployable to GitHub Pages via GitHub Actions CI/CD.

[![Deploy Portfolio to GitHub Pages](https://github.com/K-keerthi-reddy/responsive-developer-portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/K-keerthi-reddy/responsive-developer-portfolio/actions/workflows/deploy.yml)

## 🌐 Live Demo

👉 [View Portfolio](https://K-keerthi-reddy.github.io/responsive-developer-portfolio/)

---

## ✨ Features

- **Responsive Design** — Mobile-first layout with breakpoints for all screen sizes
- **Dark / Light Mode** — Toggle with system preference detection and localStorage persistence
- **Smooth Animations** — Scroll-reveal effects and micro-interactions throughout
- **Accessible** — WCAG-compliant: semantic HTML5, ARIA labels, keyboard navigable
- **SEO Optimized** — Meta descriptions, semantic headings, and structured content
- **GitHub Pages CI/CD** — Automatic deployment on every push to `main` via GitHub Actions

## 📁 Project Structure

```
task2/
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions CI/CD pipeline
├── css/
│   ├── variables.css         # Design tokens (colors, spacing, typography)
│   ├── style.css             # Global styles & components
│   └── responsive.css        # Media query breakpoints
├── images/
│   ├── profile.png           # Hero profile image
│   └── task-management.png   # Project thumbnail
├── js/
│   └── main.js               # Hamburger menu, dark mode, scroll animations
├── projects/
│   ├── ecommerce/            # E-Commerce project demo
│   ├── weather/              # Weather dashboard demo
│   └── task-manager/         # Task manager demo
├── index.html                # Home page
├── about.html                # About page
├── projects.html             # Projects showcase
├── contact.html              # Contact form
└── .nojekyll                 # Disables Jekyll for GitHub Pages
```

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic structure & accessibility |
| CSS3 (Grid + Flexbox) | Layout, animations, design system |
| Vanilla JavaScript (ES6+) | Interactivity and DOM manipulation |
| GitHub Actions | CI/CD automated deployment |
| GitHub Pages | Free static site hosting |

## 🚀 Getting Started

### Run Locally

No build step required — just open in a browser:

```bash
# Clone the repository
git clone https://github.com/K-keerthi-reddy/responsive-developer-portfolio.git

# Navigate into the folder
cd responsive-developer-portfolio

# Open index.html in your browser
# (or use a VS Code Live Server extension)
```

### Deploy to GitHub Pages

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Set **Source** to `GitHub Actions`
4. The workflow at `.github/workflows/deploy.yml` handles the rest automatically on every push to `main`

## 📄 Pages

| Page | Description |
|---|---|
| `index.html` | Hero landing page with CTA buttons |
| `about.html` | Bio, skills, and experience timeline |
| `projects.html` | Project cards with live demo & source links |
| `contact.html` | Accessible contact form with validation |

## ♿ Accessibility

- All images have descriptive `alt` attributes
- Forms use proper `<label>` associations and `aria-required`
- Focus styles are clearly visible (`:focus-visible`)
- Reduced motion respected via `prefers-reduced-motion` media query
- Hamburger menu has `aria-expanded` state management

## 📜 License

This project is open source and available under the [MIT License](LICENSE).
