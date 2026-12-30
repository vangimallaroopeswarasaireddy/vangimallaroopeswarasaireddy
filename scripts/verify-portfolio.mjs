import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

let passed = 0;
let failed = 0;

function check(name, condition, detail = '') {
  if (condition) {
    passed += 1;
    console.log(`PASS  ${name}`);
  } else {
    failed += 1;
    console.error(`FAIL  ${name}${detail ? ` — ${detail}` : ''}`);
  }
}

const indexHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const notFoundHtml = fs.readFileSync(path.join(rootDir, '404.html'), 'utf8');
const styleCss = fs.readFileSync(path.join(rootDir, 'style.css'), 'utf8');
const scriptJs = fs.readFileSync(path.join(rootDir, 'script.js'), 'utf8');

// 1. JavaScript syntax checks
for (const jsFile of ['script.js', 'js/liquid-glass-init.mjs', 'js/portfolio-3d.mjs', 'js/avatar-host.mjs', 'js/editorial-motion.mjs', 'scripts/dev-server.mjs', 'scripts/verify-portfolio.mjs']) {
  try {
    execFileSync(process.execPath, ['--check', path.join(rootDir, jsFile)], { stdio: 'pipe' });
    check(`JS syntax valid (${jsFile})`, true);
  } catch (err) {
    check(`JS syntax valid (${jsFile})`, false, err.message);
  }
}

// 2. Semantic HTML & Accessibility checks
check('HTML5 doctype & lang="en"', /^<!DOCTYPE html>[\s\S]*<html lang="en">/i.test(indexHtml));
check('Single <h1> on index.html', (indexHtml.match(/<h1\b/g) || []).length === 1);
check('Core landmarks (<header>, <nav>, <main>, <footer>)', ['<header', '<nav', '<main', '<footer'].every((t) => indexHtml.includes(t)));
check('Skip-to-main-content link present', indexHtml.includes('href="#main-content"') && indexHtml.includes('id="main-content"'));
check('All <img> elements include alt, width, height', (() => {
  const imgs = [...indexHtml.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  return imgs.length > 0 && imgs.every((tag) => /\balt="[^"]+"/.test(tag) && /\bwidth="\d+"/.test(tag) && /\bheight="\d+"/.test(tag));
})());
check('No invisible initial body.preload opacity hide', !indexHtml.includes('class="preload"') && !styleCss.includes('body.preload'));
check('prefers-reduced-motion media query present', styleCss.includes('prefers-reduced-motion: reduce'));
check('Dual theme tokens ([data-theme="dark"] & :root)', styleCss.includes(':root') && styleCss.includes("[data-theme='dark']"));
check('Focus-visible keyboard styles present', styleCss.includes(':focus-visible'));

// Form accessibility checks
for (const fieldId of ['contactName', 'contactEmail', 'contactSubject', 'contactMessage']) {
  check(`Form field #${fieldId} has associated <label>`, indexHtml.includes(`for="${fieldId}"`) && indexHtml.includes(`id="${fieldId}"`));
}
check('Form includes honeypot spam guard (botcheck)', indexHtml.includes('name="botcheck"'));
check('Form uses Web3Forms endpoint + access_key + mailto fallback', indexHtml.includes('https://api.web3forms.com/submit') && indexHtml.includes('name="access_key"') && indexHtml.includes('mailto:sairoopeswara7@gmail.com'));

// 3. Internal anchor & relative asset existence checks
const ids = new Set([...indexHtml.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
const internalHashes = [...indexHtml.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
const missingAnchors = internalHashes.filter((h) => !ids.has(h));
check('All internal #anchor links resolve to valid IDs', missingAnchors.length === 0, `Missing: ${missingAnchors.join(', ')}`);

const localRefs = [...indexHtml.matchAll(/(?:href|src)="(?!https?:|mailto:|#)([^"]+)"/g)].map((m) => m[1]);
const missingAssets = localRefs.filter((ref) => !fs.existsSync(path.join(rootDir, ref)));
check('All local asset/file references exist on disk', missingAssets.length === 0, `Missing: ${missingAssets.join(', ')}`);

// 4. Asset performance budgets
const faviconPngSize = fs.statSync(path.join(rootDir, 'assets/favicon.png')).size;
const profileOptSize = fs.statSync(path.join(rootDir, 'assets/profile-optimized.jpg')).size;
const resumeSize = fs.statSync(path.join(rootDir, 'assets/resume.pdf')).size;
check(`Favicon PNG size <= 20 KB (${faviconPngSize} B)`, faviconPngSize <= 20 * 1024);
check('Optimized profile image size <= 80 KB (' + profileOptSize + ' B)', profileOptSize <= 80 * 1024);
const avatarHalfSize = fs.statSync(path.join(rootDir, 'assets/roopeswara-halfbody.webp')).size;
const avatarMouthSize = fs.statSync(path.join(rootDir, 'assets/roopeswara-mouth-talk.webp')).size;
check(`Half-body avatar WebP size <= 150 KB (${avatarHalfSize} B)`, avatarHalfSize <= 150 * 1024);
check(`Talking mouth overlay WebP size <= 20 KB (${avatarMouthSize} B)`, avatarMouthSize <= 20 * 1024);
check(`Resume PDF present and non-empty (${resumeSize} B)`, resumeSize > 10000);

// 5. Security checks
const blankLinks = [...indexHtml.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g), ...notFoundHtml.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].map((m) => m[0]);
const unsafeBlankLinks = blankLinks.filter((tag) => !/rel="[^"]*noopener[^"]*noreferrer[^"]*"/.test(tag));
check('All target="_blank" links include rel="noopener noreferrer"', unsafeBlankLinks.length === 0, `Unsafe count: ${unsafeBlankLinks.length}`);
check('No innerHTML or eval usage in script.js', !/\b(innerHTML|outerHTML|document\.write|eval\s*\(|new Function)\b/.test(scriptJs));
check('No exposed API keys or secret tokens in source', !/(AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{36}|sk-[A-Za-z0-9]{20,})/.test(indexHtml + scriptJs + styleCss));

// 6. SEO & Discovery checks
check('Meta description present', /<meta[^>]+name="description"[^>]+content="[^"]{40,}"/s.test(indexHtml));
check('Canonical link present', indexHtml.includes('rel="canonical"'));
check('Open Graph & Twitter Card tags present', ['og:title', 'og:description', 'og:image', 'og:url', 'twitter:card'].every((tag) => indexHtml.includes(tag)));
check('JSON-LD structured data is valid JSON', (() => {
  const m = indexHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!m) return false;
  try {
    const parsed = JSON.parse(m[1]);
    return Array.isArray(parsed['@graph']) && parsed['@graph'].length >= 2;
  } catch {
    return false;
  }
})());
check('robots.txt, sitemap.xml, and 404.html exist', ['robots.txt', 'sitemap.xml', '404.html'].every((f) => fs.existsSync(path.join(rootDir, f))));
check('Vendored @shulya/liquid-glass runtime & MIT LICENSE present', ['vendor/liquid-glass/index.mjs', 'vendor/liquid-glass/LICENSE'].every((f) => fs.existsSync(path.join(rootDir, f))));
check('Vendored Three.js r188 runtime & MIT LICENSE present', ['vendor/three/three.module.min.js', 'vendor/three/three.core.js', 'vendor/three/LICENSE'].every((f) => fs.existsSync(path.join(rootDir, f))));

// 7. Project data alignment check (every HTML project-detail-btn maps to a PROJECTS key)
const detailIds = [...indexHtml.matchAll(/data-project="([^"]+)"/g)].map((m) => m[1]);
const missingProjectData = detailIds.filter((id) => !scriptJs.includes(`'${id}':`));
check('Every project modal trigger maps to verified data in script.js', detailIds.length === 9 && missingProjectData.length === 0, `Missing: ${missingProjectData.join(', ')}`);

console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
