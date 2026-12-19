# Portfolio Test & Verification Report

**Developer:** Vangimalla Roopeswara Sai Reddy  
**Test Date:** December 19, 2026  
**Environment:** Windows, Node.js `v22.14.0`, Git `2.56.1`, Local HTTP Server (`http://127.0.0.1:4173/`), Built-in Browser QA Automation

---

## 1. Automated Structural, Syntax, Security, SEO & Asset Suite

**Command Executed:** `node scripts/verify-portfolio.mjs`  
**Result:** **34 PASSED, 0 FAILED** (including `js/liquid-glass-init.mjs` syntax and vendored `@shulya/liquid-glass` runtime + MIT license verification; live browser re-verified 0 console errors, 0 failed network requests, seamless Light & Dark Liquid Glass card rendering with 0 occlusion, live `#glassToggle`, and mobile hamburger ↔ X toggle at `375×812`)

| Category | Checks Executed | Status |
|---|---|---|
| **JavaScript Syntax (`node --check`)** | `script.js`, `scripts/dev-server.mjs`, `scripts/verify-portfolio.mjs` | PASS (3/3) |
| **Semantic HTML & Accessibility** | HTML5 doctype & `lang="en"`, single `<h1>`, landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), skip link, `<img>` `alt`/`width`/`height`, no `body.preload` hide, `prefers-reduced-motion`, dual theme tokens, `:focus-visible`, 4 associated form `<label>`s, `botcheck` honeypot, Web3Forms endpoint + `access_key` + `mailto:` fallback | PASS (15/15) |
| **Internal Links & Asset Integrity** | All `#anchor` links resolve to existing IDs; all relative `href`/`src` files exist on disk | PASS (2/2) |
| **Asset Performance Budgets** | `favicon.png` (1,640 B ≤ 20 KB), `profile-optimized.jpg` (34,741 B ≤ 80 KB), updated `resume.pdf` (67,535 B > 10 KB, verified embedded clickable URIs) | PASS (3/3) |
| **Security Hygiene** | 100% of `target="_blank"` links include `rel="noopener noreferrer"`; zero `innerHTML`/`outerHTML`/`eval`/`document.write` in `script.js`; zero exposed API keys/tokens | PASS (3/3) |
| **SEO & Discovery** | Meta description, canonical link, OG & Twitter Card tags, valid JSON-LD `@graph`, `robots.txt` + `sitemap.xml` + `404.html` present | PASS (5/5) |
| **Data Consistency** | All 8 project modal buttons (`data-project`) map to verified `PROJECTS` entries in `script.js` | PASS (1/1) |

---

## 2. Local HTTP Server & Route Probe Tests

**Command Executed:** `node probe_server.mjs` (spawned `scripts/dev-server.mjs` on port `4179`, probed 12 endpoints, terminated cleanly)  
**Result:** **12 PASSED, 0 FAILED**

| Route | Expected | Measured | Content-Type | Size | Status |
|---|---|---|---|---|---|
| `/` | 200 | 200 | `text/html; charset=utf-8` | 69,687 B | PASS |
| `/style.css` | 200 | 200 | `text/css; charset=utf-8` | 35,157 B | PASS |
| `/script.js` | 200 | 200 | `application/javascript; charset=utf-8` | 34,948 B | PASS |
| `/assets/favicon.svg` | 200 | 200 | `image/svg+xml` | 535 B | PASS |
| `/assets/favicon.png` | 200 | 200 | `image/png` | 1,640 B | PASS |
| `/assets/apple-touch-icon.png` | 200 | 200 | `image/png` | 4,623 B | PASS |
| `/assets/profile-optimized.jpg` | 200 | 200 | `image/jpeg` | 34,741 B | PASS |
| `/assets/og-card.png` | 200 | 200 | `image/png` | 198,691 B | PASS |
| `/assets/resume.pdf` | 200 | 200 | `application/pdf` | 64,554 B | PASS |
| `/robots.txt` | 200 | 200 | `text/plain; charset=utf-8` | 121 B | PASS |
| `/sitemap.xml` | 200 | 200 | `application/xml; charset=utf-8` | 319 B | PASS |
| `/this-route-does-not-exist` | 404 | 404 | `text/html; charset=utf-8` | 2,919 B | PASS |

---

## 3. External URL & Live Deployment Verification

Verified directly via `curl.exe` and Crossref REST API prior to inclusion:

| External Target | Verification Result | Status |
|---|---|---|
| `https://github.com/vangimallaroopeswarasaireddy` (all 8 featured repos) | HTTP 200, repository files and READMEs verified | PASS |
| `https://clear-air-window-axt9ih.amplify.app` | HTTP 200 | PASS |
| `https://floral-bird-d0b6.roopeswara123456.workers.dev/` | HTTP 200 (IPL Auction live web app) | PASS |
| `https://dsa-project-eta.vercel.app/` | HTTP 200 | PASS |
| `https://vrsr-book-store.vercel.app/` | HTTP 200 | PASS |
| `https://vangimallaroopeswarasaireddy.github.io/roopeswara-web-projects-2/` | HTTP 200 | PASS |
| `https://vangimallaroopeswarasaireddy.github.io/ibm/` | HTTP 200 | PASS |
| `https://ieeexplore.ieee.org/document/11496437` & Crossref API | Verified exact IEEE ICESIC 2026 metadata (title, 2 authors, pp. 1132–1137, DOI `10.1109/icesic67389.2026.11496437`, IEEE publisher) | PASS |
| `https://doi.org/10.1109/icrito66076.2025.11241718` & Crossref API | Verified exact IEEE ICRITO 2025 metadata (title, 4 authors, pp. 1–7, IEEE publisher) | PASS |
| `https://formspree.io/f/manrzvzq` | HTTP 405 on GET (confirms live endpoint accepting POST) | PASS |
| `https://vangimallaroopeswarasaireddy.github.io/vangimallaroopeswarasaireddy/` | HTTP 200 (current live GitHub Project Page) | PASS |
| `https://vangimallaroopeswarasaireddy.github.io/` | HTTP 404 (no root User Pages repo exists yet) | BLOCKED |

---

## 4. Live Browser QA Verification

Executed via automated browser against `http://127.0.0.1:4173/`:

### Functional & Runtime Checks

| Check | Measured Behavior | Status |
|---|---|---|
| **Console Errors** | 0 console errors across full session | PASS |
| **Network Requests** | 0 failed requests (`HTTP 200` for HTML, CSS, JS, portrait) | PASS |
| **Portrait Rendering** | `assets/profile-optimized.jpg` loaded (`HTTP 200`, rendered `336.8 × 336.8 px` at `1440×900`, visually verified sharp) | PASS |
| **Theme Toggle & Persistence** | Toggled `dark` ↔ `light`; state persisted across `page.reload()` in both modes; `aria-pressed` updated accurately | PASS |
| **Desktop Navigation** | Clicking `#projects`, `#research`, `#contact` scrolled smoothly and updated `.nav-link.active` & `aria-current="location"` | PASS |
| **Category Filters** | Verified exact visible card counts: All (`8`), Full-Stack & Cloud (`3`), Mobile & Security (`2`), Algorithms & Backend (`2`), Frontend Web (`3`) | PASS |
| **Project Search & Reset** | `"FastAPI"` → `3` matches; `"zzzznoresult"` → `0` matches + `#projectsEmpty` visible; Reset Filters → `8` cards restored | PASS |
| **Architecture Modal** | Opened `Clear Air Window` modal with title, architecture text, 18 feature/stack items, 2 external links; closed cleanly via `Escape` | PASS |
| **Copy Buttons & Toast** | `#copyEmailBtn` and `#copyCitationBtn` triggered visible toast confirmations | PASS |
| **Contact Form Validation** | Empty submit displayed all 4 inline errors + `aria-invalid="true"`; invalid email `"not-an-email"` rejected; zero fake success message | PASS |
| **Mobile Menu (`375×812`)** | `#menuToggle` toggled `aria-expanded` & `#mobileNav` visibility; clicking a nav link closed menu cleanly | PASS |
| **Custom 404 Route** | `/does-not-exist-404` returned HTTP 404, rendered `"Page not found"` + `"Return Home"` link (`./`), 0 JS errors | PASS |

### Responsive Horizontal Overflow Matrix (All 9 Required Viewports)

| Viewport | Client Width | Max Element Right Edge | Horizontal Scroll Delta | Status |
|---|---|---|---|---|
| `320 × 844` (Small Mobile) | 304.8 px | 304.8 px | 0 px | **PASS** |
| `375 × 844` (Mobile) | 360.0 px | 360.0 px | 0 px | **PASS** |
| `390 × 844` (Mobile) | 375.2 px | 375.2 px | 0 px | **PASS** |
| `430 × 844` (Large Mobile) | 415.2 px | 415.2 px | 0 px | **PASS** |
| `768 × 900` (Tablet) | 752.8 px | 752.8 px | 0 px | **PASS** |
| `1024 × 900` (Laptop) | 1008.8 px | 1008.8 px | 0 px | **PASS** |
| `1280 × 900` (Desktop) | 1264.8 px | 1264.8 px | 0 px | **PASS** |
| `1440 × 900` (Desktop) | 1424.8 px | 1424.8 px | 0 px | **PASS** |
| `1920 × 900` (Large Desktop) | 1904.8 px | 1904.8 px | 0 px | **PASS** |

---

## 5. Items Explicitly Marked `NOT TESTED`

Per strict verification policy, no untested metric is fabricated:

1. **Lighthouse Numeric Scores (`NOT TESTED`):** Lighthouse CLI was not installed in the offline sandbox environment; therefore no numeric Lighthouse score is claimed. Asset sizes were directly measured (favicon reduced 99.8%, portrait reduced 94.6%, zero external render-blocking fonts/CDNs). After deploying to GitHub Pages, run Chrome DevTools Lighthouse or PageSpeed Insights directly against the live URL.
2. **Live Web3Forms Email Delivery (`NOT TESTED`):** To avoid sending unsolicited test spam to your inbox, an automated `POST` to `https://api.web3forms.com/submit` was not sent. Full client-side validation and strict JSON `data.success === true` handling are verified; send one manual test message from http://127.0.0.1:4173/#contact to confirm inbox delivery to `sairoopeswara7@gmail.com`.
3. **Screen Reader Audio Walkthrough (`NOT TESTED`):** Automated ARIA/landmark/label/focus-trap checks passed; manual NVDA/VoiceOver testing is recommended as an optional final verification step.
