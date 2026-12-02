# Kalindu Gavesh — Portfolio Website

Personal portfolio website for **Kalindu Gavesh** (Data Analyst, AI Researcher, AWS Cloud Builder, and Equity Investor), built with vanilla HTML, CSS, and JavaScript.

## Project Structure

```text
Portfolio/
├── index.html                  # Main entry point
├── styles.css                  # Responsive light-blue dark mode & light mode styles
├── script.js                   # Interactive features & anti-scraping email loader
├── _headers                    # Security HTTP headers (Netlify / Cloudflare Pages)
├── .gitignore                  # Excludes local raw source notes from Git
└── assets/
    ├── images/
    │   ├── kalindu-gavesh.jpeg # Profile portrait
    │   └── favicon.svg         # Brand favicon
    ├── certificates/           # Verified certificate PDFs
    └── research/               # Published research paper PDF
```

## Security Features

- Strict Content Security Policy (CSP) with zero inline scripts
- XSS-safe DOM updates (`textContent` only)
- Dynamic runtime email assembly to deter static HTML scrapers
- `rel="noopener noreferrer"` on all external links
- Production HTTP security headers via `_headers`

## Publishing Options

### 1. GitHub Pages (Free)
1. Create a GitHub repository (e.g., `kalindugavesh.github.io` or `portfolio`).
2. Push this folder (`source-docs/` is automatically excluded via `.gitignore`).
3. Go to **Settings → Pages → Deploy from a branch** (`main` / `/root`).

### 2. Netlify / Cloudflare Pages (Free + Automatic `_headers`)
1. Connect your GitHub repository or drag-and-drop this folder (excluding `source-docs/`).
2. Leave build command empty and publish directory as `.` (root).
