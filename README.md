# Vangimalla Roopeswara Sai Reddy — Developer Portfolio

Personal software engineering portfolio for **Vangimalla Roopeswara Sai Reddy** (B.Tech Computer Science and Engineering, Amrita Vishwa Vidyapeetham, Chennai, 2024–2028).

- **Live Portfolio (GitHub Pages):** https://vangimallaroopeswarasaireddy.github.io/vangimallaroopeswarasaireddy/
- **GitHub:** https://github.com/vangimallaroopeswarasaireddy
- **LinkedIn:** https://www.linkedin.com/in/vangimalla-roopeswara-sai-reddy-428070326/
- **Email:** sairoopeswara7@gmail.com

---

## Highlights & Features

- **Zero-Build Static Architecture:** Semantic HTML5, modular CSS3 custom properties, and vanilla ES6+ JavaScript — zero external runtime dependencies, instant paint, and native GitHub Pages hosting.
- **Verified Engineering Content:**
  - **8 Public GitHub Projects** with live category filtering, keyword search, 6 verified HTTP-200 live deployment links, and an accessible Architecture Detail Modal (`Clear Air Window`, `IPL Auction`, `Secure Password Manager`, `Water Distribution Network Optimizer`, `Banking Management System`, `Task Manager`, `VRSR Online Bookstore`, and `Backbenches Coffee`).
  - **8 Categorized Skill Domains** grounded in real repositories and resume (no fabricated proficiency percentages).
  - **Internships, Education & Certifications** aligned with `assets/resume.pdf`.
  - **Research & Publications** including two verified IEEE conference papers — ICESIC 2026 (`10.1109/icesic67389.2026.11496437`, `https://ieeexplore.ieee.org/document/11496437`) and ICRITO 2025 (`10.1109/icrito66076.2025.11241718`) — each with one-click IEEE citation copy.
- **Liquid Glass Optical UI (`@shulya/liquid-glass` v1.1.6):** Hardware-accelerated Screen-Space WebGL Snell's Law refraction (with automatic 2D Canvas LUT fallback) vendored locally under `vendor/liquid-glass/` (MIT License © Shulya LLC) powering the floating sticky navbar pill, hero profile card, project cards, publication cards, contact cards, and scroll-to-top orb — with a live Liquid Glass On/Off toggle in the header and automatic reduced-motion fallback.
- **Dual Light & Dark Theme:** Automatic `prefers-color-scheme` detection, anti-FOUC initialization, `localStorage` persistence, and WCAG AA+ color contrast in both themes.
- **Accessibility & Motion Safety:** Skip-to-content link, semantic landmarks, keyboard-trapped modal dialog, mobile drawer with Escape close, `:focus-visible` indicators, and `@media (prefers-reduced-motion: reduce)`.
- **Honest Contact Form:** Powered by Web3Forms (`sairoopeswara7@gmail.com`) with client-side per-field validation, `botcheck` honeypot spam guard, submission cooldown, strict JSON success verification, and a `mailto:` fallback (never shows fake success messages).
- **SEO & Optimization:** Open Graph + Twitter Card metadata (`assets/og-card.png`), JSON-LD structured data (`Person` + `ScholarlyArticle`), `robots.txt`, `sitemap.xml`, custom `404.html`, 535 B SVG favicon, 1.6 KB PNG favicon, and 34.7 KB optimized portrait.

---

## Project Structure

```text
.
├── index.html                      # Main portfolio page
├── 404.html                        # Custom theme-aware 404 page
├── style.css                       # Dual-theme design system & responsive layout
├── script.js                       # Interactive UI, filters, modal, form validation
├── robots.txt                      # Search crawler directives
├── sitemap.xml                     # XML sitemap
├── package.json                    # Zero-dependency Node.js check & dev scripts
├── assets/
│   ├── favicon.svg                 # Vector monogram favicon (535 B)
│   ├── favicon.png                 # 64×64 PNG favicon (1.6 KB)
│   ├── apple-touch-icon.png        # 180×180 touch icon (4.6 KB)
│   ├── profile-optimized.jpg       # 512×512 optimized portrait (34.7 KB)
│   ├── og-card.png                 # 1200×630 Open Graph preview card
│   ├── profile.jpg                 # Original source portrait (archived)
│   └── resume.pdf                  # Downloadable resume PDF
├── scripts/
│   ├── verify-portfolio.mjs        # 32-point automated QA verification suite
│   └── dev-server.mjs              # Local static HTTP server with 404 support
└── .github/workflows/ci.yml        # GitHub Actions quality check workflow
```

---

## Local Development & Verification

Requires **Node.js 18+** (no `npm install` needed — zero external packages).

```bash
# Run automated syntax, semantic HTML, SEO, accessibility, security, and asset checks
npm run check

# Start local preview server on http://127.0.0.1:4173/
npm run serve
``` 

---

## Documentation

- [PORTFOLIO_AUDIT_REPORT.md](PORTFOLIO_AUDIT_REPORT.md) — Complete baseline & post-fix audit ledger (20 findings)
- [PORTFOLIO_FIXES.md](PORTFOLIO_FIXES.md) — Detailed change log and asset optimization report
- [PORTFOLIO_TEST_REPORT.md](PORTFOLIO_TEST_REPORT.md) — Automated checks, HTTP probes, and 9-viewport browser QA results
- [PORTFOLIO_DEPLOYMENT_GUIDE.md](PORTFOLIO_DEPLOYMENT_GUIDE.md) — GitHub Pages publishing & root-domain setup guide
