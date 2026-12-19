# Portfolio Fixes & Engineering Change Log

**Developer:** Vangimalla Roopeswara Sai Reddy  
**Repository:** `vangimallaroopeswarasaireddy/vangimallaroopeswarasaireddy`  
**Date:** December 19, 2026

---

## 1. Original Project Condition

At baseline (`79261d3`), the repository consisted of a 103-line `index.html`, 203-line `style.css`, and 64-line `script.js` with three unlinked stub project tiles, six flat skill pills, no navigation header, no light/dark mode, no SEO or Open Graph metadata, no About/Experience/Education/Certifications/Research sections, an `opacity: 0` initial body lock dependent on `window.load`, an 853 KB PNG favicon, and unlinked `assets/profile.jpg` (648 KB) and `assets/resume.pdf` binaries.

---

## 2. Issues Resolved by Priority

### P0 — Critical Fixes (4 of 4 Resolved)
1. **Semantic Navigation & Mobile Drawer (`001`):** Added `<header>`, desktop `<nav>`, accessible mobile drawer (`#mobileNav` with `aria-expanded`, `aria-controls`, Escape close, and viewport resize cleanup), and `IntersectionObserver` active-section tracking (`aria-current="location"`).
2. **Verified Projects Showcase (`002`):** Replaced the 3 empty stub cards with 8 verified repositories directly inspected on `github.com/vangimallaroopeswarasaireddy`:
   - `clear-air-window` (Live on AWS Amplify — verified HTTP 200)
   - `ipl-auction` (Web + Expo React Native + Express/WebSockets + PostgreSQL — Live on Cloudflare Workers `https://floral-bird-d0b6.roopeswara123456.workers.dev/`, verified HTTP 200)
   - `secure-password-manager-project` (FastAPI + Argon2/Fernet + Expo + Chrome MV3)
   - `DAA` (Water Distribution Network Optimizer — FastAPI + MySQL + dynamic Dijkstra scheduler)
   - `DSA-PROJECT` (Banking Management System — Flask + C, Live on Vercel — verified HTTP 200)
   - `ibm` (Task Manager with Progress Tracker — Live on GitHub Pages — verified HTTP 200)
   - `roopeswara-web-projects..github.io` (VRSR Online Bookstore — Live on Vercel — verified HTTP 200)
   - `roopeswara-web-projects-2` (Backbenches Coffee — Live on GitHub Pages — verified HTTP 200)
3. **Complete Verified Sections & Asset Integration (`003`):** Implemented About, Technical Skills (8 categories), Projects, Experience (2 AICTE Edunet internships), Education (Amrita Vishwa Vidyapeetham B.Tech CSE 2024–2028 + Class XII & X), Certifications (4 Oracle & AWS Forage credentials), and Research & Publications (verified via Crossref API: IEEE ICESIC 2026 DOI `10.1109/icesic67389.2026.11496437` / `https://ieeexplore.ieee.org/document/11496437`, and IEEE ICRITO 2025 DOI `10.1109/icrito66076.2025.11241718`). Connected `assets/resume.pdf` download, optimized portrait, GitHub, LinkedIn, and `mailto:` links.
4. **Progressive Rendering & Motion Safety (`004`):** Removed `body.preload { opacity: 0 }` so content renders immediately even if JavaScript fails or is disabled; implemented progressive `.js-reveal` scroll animations gated behind `@media (prefers-reduced-motion: reduce)`.

### P1 — High-Priority Fixes (5 of 6 Resolved; 1 External Blocker)
5. **Accessible, Honest Contact Form (`005`):** Migrated the form to **Web3Forms** (`https://api.web3forms.com/submit`) linked to `sairoopeswara7@gmail.com`, adding explicit `<label>` elements for Name, Email, Subject, and Message, `botcheck` honeypot, per-field client-side validation with `aria-invalid` and `role="alert"`, live character counter, strict JSON `data.success === true` checking, and an inline `mailto:sairoopeswara7@gmail.com` fallback link on failure. Zero fake success messages.
6. **Reliable Clipboard Handling (`006`):** Replaced unguarded `navigator.clipboard.writeText()` with an `async` helper featuring `try/catch`, `document.execCommand('copy')` fallback, and truthful failure feedback.
7. **Binary Asset Optimization (`007`):**
   - `assets/favicon.png`: **853,434 B → 1,640 B** (**−99.8%**) at crisp 64×64, plus `assets/favicon.svg` (535 B) and `assets/apple-touch-icon.png` (4,623 B).
   - `assets/profile-optimized.jpg`: **647,567 B → 34,741 B** (**−94.6%**) at 512×512 with explicit `width="512" height="512"` and `fetchpriority="high"`.
   - `assets/og-card.png`: Created clean 1200×630 Open Graph preview image (198 KB).
8. **Dual Light/Dark Theme Design System (`008`):** Built CSS custom property palettes for light and dark themes, anti-FOUC inline `<head>` script, `localStorage` persistence (`vrsr-theme`), OS `prefers-color-scheme` listener, synced `<meta name="theme-color">`, and high-contrast `:focus-visible` focus rings.
9. **SEO, Structured Data & Custom 404 (`009`):** Added `<meta name="description">`, `<link rel="canonical">`, Open Graph & Twitter Card tags, JSON-LD (`Person` + `ScholarlyArticle`), `robots.txt`, `sitemap.xml`, and themed `404.html`.
10. **Root-Domain GitHub Pages URL (`010` — External Blocker):** Kept every internal path strictly relative so the portfolio runs identically at either `/vangimallaroopeswarasaireddy/` or root `/`. Publishing at `https://vangimallaroopeswarasaireddy.github.io/` requires the repository owner to create/rename that repository on GitHub (documented in `PORTFOLIO_DEPLOYMENT_GUIDE.md`).

### P2 — Medium-Priority Fixes (6 of 6 Resolved)
11. **Structured Technical Skills (`011`):** Categorized verified technologies into all 8 software engineering domains with consistent inline SVG icons and zero fabricated proficiency bars.
12. **Responsive Layout Engineering (`012`):** Implemented fluid `clamp()` typography, safe `minmax(0, 1fr)` grid tracks, wrapped action groups, and centered viewport-safe toast — verified 0 px horizontal overflow across all 9 viewports (`320px`–`1920px`).
13. **WCAG AA Accessibility Polish (`013`):** Added `.skip-link`, `role="status" aria-live="polite"` on toast, semantic landmarks, proper heading hierarchy (`h1` → `h2` → `h3`), and WCAG AA+ foreground/background contrast ratios in both themes.
14. **Security Hardening (`014`):** Added `rel="noopener noreferrer"` to every `target="_blank"` link, enforced input trimming & 10-second submit cooldown, eliminated all `innerHTML`/`eval` sinks in `script.js` (using `textContent` and `createElement` exclusively), and verified zero exposed secrets.
15. **Interactive Portfolio Features (`015`):** Implemented category filter buttons, live search input with empty-state reset, keyboard-accessible Project Architecture Modal (focus trap, Escape close, backdrop close, focus restoration), Copy IEEE Citation button, and Scroll-to-Top button.
16. **Identity & Repository Hygiene (`016`):** Updated copyright to `© 2026`, replaced generic hero copy with grounded technical positioning, and added `README.md` and `.gitignore`.

### P3 — Low-Priority Fixes (3 of 4 Resolved; 1 Owner Action)
17. **Automated QA & CI (`017`):** Created zero-dependency `scripts/verify-portfolio.mjs` (32 checks), `scripts/dev-server.mjs`, `package.json`, and `.github/workflows/ci.yml`.
18. **Toast Timer & Hit-Target Fix (`018`):** Added `clearTimeout` deduplication and `pointer-events: none` on `.toast`.
19. **Profile Consistency (`019`):** Standardized graduation period to `2024–2028 (Expected)` and contact email to `sairoopeswara7@gmail.com`.
20. **Updated Resume PDF Integrated (`020`):** Replaced `assets/resume.pdf` with your updated 2026 resume PDF (67,535 B) featuring clickable embedded hyperlinks (GitHub, LinkedIn, Portfolio, IPL Auction live demo, Clear Air Window dashboard, Scopus, Semantic Scholar, IEEE ICESIC 2026 DOI) and synchronized Education dates (`2022–2024`, `2021–2022`), Internship bullets, Skills (`SQL`, `Data Preprocessing`, `Problem Solving`), and Scopus/Semantic Scholar publication links into `index.html`.

---

## 3. Files Created or Modified

| File | Action | Purpose |
|---|---|---|
| `index.html` | Rebuilt | Complete semantic, accessible, SEO-ready portfolio with all 11 sections |
| `style.css` | Rebuilt | Dual-theme CSS custom property design system, responsive grids, print & reduced-motion rules |
| `script.js` | Rebuilt | Modular ES6+ interactions (theme, nav, filter/search, modal, clipboard, Formspree validation, scroll-top) |
| `404.html` | Created | Custom theme-aware 404 page with relative recovery links |
| `robots.txt` | Created | Search crawler directives & sitemap reference |
| `sitemap.xml` | Created | XML sitemap for search engine indexing |
| `assets/favicon.svg` | Created | 535 B crisp vector `VR` brand mark |
| `assets/favicon.png` | Replaced | Optimized 64×64 PNG (1.6 KB, down from 853 KB) |
| `assets/apple-touch-icon.png` | Created | 180×180 iOS/touch icon (4.6 KB) |
| `assets/profile-optimized.jpg` | Created | 512×512 web-optimized portrait (34.7 KB, down from 648 KB) |
| `assets/og-card.png` | Created | 1200×630 Open Graph social card |
| `package.json` | Created | Zero-dependency Node.js scripts (`check`, `test`, `lint:js`, `serve`) |
| `scripts/verify-portfolio.mjs` | Created | Automated 32-point HTML/JS/SEO/a11y/security/asset verifier |
| `scripts/dev-server.mjs` | Created | Local static server with custom `404.html` handling |
| `.github/workflows/ci.yml` | Created | GitHub Actions quality verification pipeline |
| `.gitignore` | Created | Standard repository ignores |
| `README.md` | Created | Developer documentation, architecture overview, and usage guide |
| `PORTFOLIO_AUDIT_REPORT.md` | Created & Updated | Full pre/post audit ledger |
| `PORTFOLIO_FIXES.md` | Created | Change log and asset optimization breakdown |
| `PORTFOLIO_TEST_REPORT.md` | Created | Evidence-backed test execution report |
| `vendor/liquid-glass/*` | Vendored | `@shulya/liquid-glass` v1.1.6 (MIT License © Shulya LLC) Screen-Space WebGL / 2D Canvas LUT optical engine + local scissor/premultiplied-blend patches for dense CSS Grids |
| `js/liquid-glass-init.mjs` | Created | Architectural ambient canvas + Liquid Glass controller orchestration (navbar pill, profile/project/publication/contact cards, scroll-top orb, theme sync, live glass toggle) |
| `PORTFOLIO_DEPLOYMENT_GUIDE.md` | Created | GitHub Pages & root-domain deployment runbook |
