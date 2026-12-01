# Sumit Kavishwar — S&AI Academic Portfolio

A static academic portfolio website showcasing the background, technical skills, projects, and open-source contributions of **Sumit Kavishwar** (B.Tech student at **Newton School of Technology**, Pune, India).

## Project Structure

```text
.
├── index.html   # Main HTML markup and portfolio content
├── styles.css   # Dark theme styles, grid/flex layouts, and responsive breakpoints
├── script.js    # Interactive UI behavior and scroll animations
└── README.md    # Project documentation
```

## Features & Sections

- **Navigation & Progress Bar**: Sticky glassmorphism navigation bar (`nav`) with responsive mobile hamburger toggle (`<= 860px`) and a top scroll-progress indicator (`#scroll-bar`).
- **Hero (`#hero`)**: Introduction, primary action links, and summary stat cards.
- **About (`#about`)**: Academic introduction and contact/repository details.
- **Technical Skills (`#skills`)**: Five evidence-backed skill categories (Version Control & Collaboration, Web Development, Software Testing & Regression Testing, Python Test Scripting, and Technical Documentation).
- **S&AI Contributions (`#contributions`)**: Overview of contributions to `S-AI-Projects/gitignore` with 10 collapsible pull request cards (`PR #75`–`PR #84`, tasks `R46-T021` through `R46-T030`).
- **Projects (`#projects`)**: Highlights of the Personal Portfolio Website and the S&AI GitIgnore open-source contributions.
- **Education (`#education`)**: B.Tech programme details at Newton School of Technology (Expected Graduation: 2030).
- **Contact (`#contact`)**: Direct email and GitHub links.

## Tech Stack

- **HTML5**: Semantic structure across all sections.
- **CSS3**: CSS custom properties (`:root`), CSS Grid, Flexbox, backdrop-filter blur, keyframe animations, and media queries (`860px` and `540px` breakpoints).
- **Vanilla JavaScript**:
  - Scroll progress tracking (`#scroll-bar`)
  - Responsive hamburger menu state (`#hamburger`, `#nav-links`)
  - Expand/collapse PR card handler (`togglePR(id)`)
  - `IntersectionObserver` reveal animations (`.fade-in`)
  - Dynamic copyright year in the footer (`#year`)

## Local Preview

### Option 1: Open directly
Open `index.html` in any modern web browser.

### Option 2: Run a local HTTP server
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

## Author

- **Sumit Kavishwar** — B.Tech (Year 1, URN: `E26B07F0687`), Newton School of Technology (`Ramanujan · Infinity Lab`)
- **GitHub**: [kavishwarsumit39-eng](https://github.com/kavishwarsumit39-eng)
- **Portfolio Repository**: [kavishwarsumit39-eng/portfolio](https://github.com/kavishwarsumit39-eng/portfolio)
- **S&AI GitIgnore Fork**: [kavishwarsumit39-eng/gitignore](https://github.com/kavishwarsumit39-eng/gitignore)
- **Email**: `kavishwarsummit39@gmail.com`
