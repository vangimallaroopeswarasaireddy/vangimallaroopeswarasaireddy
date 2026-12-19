# Portfolio Deployment Guide

**Developer:** Vangimalla Roopeswara Sai Reddy  
**Current Repository:** `https://github.com/vangimallaroopeswarasaireddy/vangimallaroopeswarasaireddy`  
**Current Live URL (GitHub Project Page):** `https://vangimallaroopeswarasaireddy.github.io/vangimallaroopeswarasaireddy/`

---

## 1. Deployment Architecture Summary

- **Hosting Platform:** GitHub Pages (zero-build static deployment directly from `main` branch root `/`).
- **Build Command:** None required (static HTML5 + CSS3 + ES6+ JavaScript).
- **Output Directory:** Repository root (`.`).
- **Quality Check Command:** `npm run check` (runs `node scripts/verify-portfolio.mjs`; also runs automatically in `.github/workflows/ci.yml`).
- **Environment Variables / Secrets:** None required. No private API keys or credentials exist in client code.
- **Asset Paths:** All internal references (`style.css`, `script.js`, `assets/*`, `./`) are strictly relative so the site works cleanly at both `/vangimallaroopeswarasaireddy/` and root `/`.
- **404 Handling:** GitHub Pages automatically serves `404.html` at the repository root for unknown routes.
- **HTTPS:** Enforced automatically by GitHub Pages (`*.github.io` certificates).

---

## 2. Publishing Updates to the Current Live Site

Because changes have **not** been committed or pushed automatically, review locally first and then push when ready:

1. Preview locally:
   ```bash
   npm run serve
   # Open http://127.0.0.1:4173/
   ```
2. Run automated verification:
   ```bash
   npm run check
   ```
3. Review changes and commit/push on `main`:
   ```bash
   git status
   git diff --stat
   git add .
   git commit -m "Rebuild developer portfolio with verified projects, dual theme, SEO, and accessibility"
   git push origin main
   ```
4. Verify in GitHub repository **Settings → Pages**:
   - **Source:** Deploy from a branch
   - **Branch:** `main` / `/ (root)`
   - **Enforce HTTPS:** Checked
5. Wait ~1–2 minutes for GitHub Pages to publish, then test:
   - `https://vangimallaroopeswarasaireddy.github.io/vangimallaroopeswarasaireddy/`
   - `https://vangimallaroopeswarasaireddy.github.io/vangimallaroopeswarasaireddy/does-not-exist` (confirms custom `404.html`)
   - Submit one real test message via the Contact form to confirm Formspree inbox delivery (`sairoopeswara7@gmail.com`).

---

## 3. Resolving the Root-Domain URL (`https://vangimallaroopeswarasaireddy.github.io/`)

During auditing, `https://vangimallaroopeswarasaireddy.github.io/` returned **HTTP 404** because GitHub User Pages specifically requires a public repository named **`vangimallaroopeswarasaireddy.github.io`**.

If you want your portfolio live at `https://vangimallaroopeswarasaireddy.github.io/` instead of `/vangimallaroopeswarasaireddy/`:

1. Create a public GitHub repository named exactly `vangimallaroopeswarasaireddy.github.io` (or rename this repository if you don't use it as a GitHub profile README repo — note that `username/username` is normally reserved for your GitHub profile `README.md`!).
2. Push this codebase to the `main` branch of `vangimallaroopeswarasaireddy.github.io` and enable GitHub Pages from `main / (root)`.
3. Update the absolute canonical/OG URLs from `https://vangimallaroopeswarasaireddy.github.io/vangimallaroopeswarasaireddy/` to `https://vangimallaroopeswarasaireddy.github.io/` in these 3 files:
   - `index.html` (`rel="canonical"`, `og:url`, `og:image`, `twitter:image`, and JSON-LD `url`/`image`)
   - `robots.txt` (`Sitemap:` URL)
   - `sitemap.xml` (`<loc>` URL)
4. Re-run `npm run check` and push.

---

## 4. Optional Custom Domain Setup

If you later purchase a custom domain (e.g., `roopeswara.dev`):
1. Add a `CNAME` file at the repository root containing your domain (one line, no `https://`).
2. Configure DNS `A` records (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) for apex domain or a `CNAME` record pointing to `vangimallaroopeswarasaireddy.github.io` for `www`.
3. Enable **Enforce HTTPS** in GitHub Pages settings once DNS propagates.
4. Update canonical/OG/sitemap URLs to match your custom domain.

---

## 5. Web3Forms Contact Form Checklist

- **Configured Endpoint:** `https://api.web3forms.com/submit` (public client-side `access_key` configured for `sairoopeswara7@gmail.com`)
- **Verification:**
  - Confirm `sairoopeswara7@gmail.com` is verified in your Web3Forms dashboard (`https://app.web3forms.com/`).
  - Submit one test message from the Contact section and verify it arrives in `sairoopeswara7@gmail.com`.
- **Built-in Safety:** If Web3Forms is unreachable or rejects a request (`data.success !== true`), the UI never displays a fake success message — it shows the real error and provides a prefilled `mailto:sairoopeswara7@gmail.com` fallback link.
