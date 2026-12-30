'use strict';

/* ==========================================================================
   Editorial Portfolio Interactions:
   - Top scroll progress bar
   - 3D vertical staggered Letter-Roll (DEVELOPER <-> PORTFOLIO)
   - Selected Work sticky index scroll-spy & highlight
   - Toolkit radial icon hover label
   - Procedural minimalist dotted world map canvas (zero external assets)
   ========================================================================== */

const prefersReduced = () =>
  Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

/* 1. Thin Top Scroll Progress Line */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgressBar');
  if (!bar) return;
  const update = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.max(0, Math.min(1, window.scrollY / max));
    bar.style.transform = `scaleX(${pct.toFixed(4)})`;
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

/* 2. Staggered 3D Vertical Letter-Roll (DEVELOPER <-> PORTFOLIO) */
function initLetterRoll() {
  const stage = document.getElementById('letterRollWord');
  const toggleBtns = Array.from(document.querySelectorAll('.hero-roll-btn'));
  if (!stage || toggleBtns.length === 0) return;

  const words = {
    developer: 'DEVELOPER',
    portfolio: 'PORTFOLIO'
  };

  let activeKey = 'developer';
  let autoTimer = null;
  let paused = false;

  function renderInstant(text) {
    stage.setAttribute('aria-label', text);
    stage.replaceChildren();
    Array.from(text).forEach((ch) => {
      const span = document.createElement('span');
      span.className = 'roll-char';
      span.setAttribute('aria-hidden', 'true');
      span.textContent = ch;
      stage.appendChild(span);
    });
  }

  function setWord(key, animate = true) {
    const safeKey = words[key] ? key : 'developer';
    activeKey = safeKey;
    toggleBtns.forEach((btn) => {
      const match = btn.getAttribute('data-roll-word') === safeKey;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-pressed', match ? 'true' : 'false');
    });

    const text = words[safeKey];
    if (!animate || prefersReduced()) {
      renderInstant(text);
      return;
    }

    const chars = Array.from(text);
    const existing = Array.from(stage.querySelectorAll('.roll-char'));
    if (existing.length !== chars.length) {
      renderInstant(text);
      return;
    }

    stage.setAttribute('aria-label', text);
    existing.forEach((span, idx) => {
      const nextChar = chars[idx];
      if (span.textContent === nextChar) return;
      window.setTimeout(() => {
        span.classList.add('is-flipping-out');
        window.setTimeout(() => {
          span.textContent = nextChar;
          span.classList.remove('is-flipping-out');
          span.classList.add('is-flipping-in');
          window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => {
              span.classList.remove('is-flipping-in');
            });
          });
        }, 165);
      }, idx * 42);
    });
  }

  renderInstant(words[activeKey]);

  toggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-roll-word') || 'developer';
      setWord(key, true);
      resetAutoTimer();
    });
  });

  function resetAutoTimer() {
    if (autoTimer) window.clearInterval(autoTimer);
    if (prefersReduced()) return;
    autoTimer = window.setInterval(() => {
      if (paused || document.hidden) return;
      if (window.vrsr3D && typeof window.vrsr3D.isEnabled === 'function' && !window.vrsr3D.isEnabled()) {
        return;
      }
      setWord(activeKey === 'developer' ? 'portfolio' : 'developer', true);
    }, 4500);
  }

  const hero = document.getElementById('home');
  if (hero) {
    hero.addEventListener('pointerenter', () => { paused = true; });
    hero.addEventListener('pointerleave', () => { paused = false; });
  }

  resetAutoTimer();
}

/* 3. Selected Work Sticky Selector Sync */
function initSelectedWorkIndex() {
  const indexItems = Array.from(document.querySelectorAll('.work-index-btn'));
  const cards = Array.from(document.querySelectorAll('#projectsGrid .project-card'));
  if (indexItems.length === 0 || cards.length === 0) return;

  function setActive(pid) {
    indexItems.forEach((btn) => {
      const match = btn.getAttribute('data-target-project') === pid;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-current', match ? 'true' : 'false');
    });
    cards.forEach((c) => {
      c.classList.toggle('is-active-card', c.getAttribute('data-project-id') === pid);
    });
  }

  indexItems.forEach((btn) => {
    btn.addEventListener('click', () => {
      const pid = btn.getAttribute('data-target-project');
      if (!pid) return;
      const card = document.querySelector(`.project-card[data-project-id="${pid}"]`);
      if (!card) return;
      if (card.hidden) {
        const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
        const search = document.getElementById('projectSearch');
        if (search) search.value = '';
        if (allBtn) allBtn.click();
      }
      setActive(pid);
      card.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'center' });
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting && !e.target.hidden)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (vis.length > 0) {
          const pid = vis[0].target.getAttribute('data-project-id');
          if (pid) setActive(pid);
        }
      },
      { rootMargin: '-28% 0px -46% 0px', threshold: [0.2, 0.5, 0.8] }
    );
    cards.forEach((c) => observer.observe(c));
  }
}

/* 4. Toolkit Radial Hover Info */
function initToolkitRadial() {
  const nodes = Array.from(document.querySelectorAll('.spoke-node'));
  const label = document.getElementById('toolkitActiveLabel');
  if (nodes.length === 0 || !label) return;
  const fallback = label.textContent || '47 verified skills across 8 domains';

  nodes.forEach((btn) => {
    const info = btn.getAttribute('data-skill-info') || '';
    const on = () => { if (info) label.textContent = info; };
    const off = () => { label.textContent = fallback; };
    btn.addEventListener('pointerenter', on);
    btn.addEventListener('focus', on);
    btn.addEventListener('pointerleave', off);
    btn.addEventListener('blur', off);
  });
}

/* 5. Minimalist Dotted World Map Canvas (simplified continent outlines in lon/lat) */
function drawDottedWorldMap() {
  const canvas = document.getElementById('worldDotsCanvas');
  if (!(canvas instanceof HTMLCanvasElement)) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Approximate continent polygons [lon, lat] for crisp minimalist dot-matrix silhouette
  const continents = [
    // North America
    [[-168,66],[-162,56],[-138,59],[-126,50],[-124,38],[-117,32],[-106,20],[-97,18],[-84,9],[-79,9],[-82,25],[-76,35],[-68,45],[-56,52],[-66,60],[-84,68],[-106,71],[-132,70],[-154,71]],
    // Greenland
    [[-54,60],[-42,60],[-20,70],[-18,80],[-48,83],[-64,78],[-56,68]],
    // South America
    [[-80,10],[-62,10],[-48,0],[-35,-8],[-38,-22],[-52,-34],[-66,-54],[-74,-48],[-72,-20],[-81,-4]],
    // Europe
    [[-10,36],[0,38],[10,44],[18,40],[28,42],[40,48],[42,60],[30,70],[14,68],[4,58],[-6,52]],
    // Africa
    [[-16,15],[-16,28],[-6,35],[10,37],[32,31],[43,12],[51,11],[41,-12],[34,-26],[20,-34],[12,-18],[8,4],[-8,6]],
    // Asia
    [[28,42],[44,44],[58,68],[88,74],[122,72],[168,66],[162,52],[140,44],[128,36],[122,24],[108,16],[102,4],[96,16],[88,22],[77,8],[68,24],[56,22],[44,14],[35,32]],
    // Japan / UK / Indonesia accents
    [[130,31],[140,36],[145,44],[138,40],[131,34]],
    [[102,-4],[116,-8],[128,-4],[116,1]],
    // Australia
    [[114,-22],[130,-12],[144,-14],[154,-26],[146,-38],[132,-32],[116,-34]]
  ];

  function pointInPoly(x, y, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0];
      const yi = poly[i][1];
      const xj = poly[j][0];
      const yj = poly[j][1];
      const intersect = (yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-9) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function render() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, Math.round(rect.width || 1080));
    const h = Math.max(180, Math.round(rect.height || 380));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const step = w < 640 ? 9 : 11;

    for (let py = step; py < h - step; py += step) {
      const lat = 84 - (py / h) * 144;
      for (let px = step; px < w - step; px += step) {
        const lon = -172 + (px / w) * 344;
        let hit = false;
        for (const poly of continents) {
          if (pointInPoly(lon, lat, poly)) {
            hit = true;
            break;
          }
        }
        if (hit) {
          ctx.fillStyle = isDark ? 'rgba(244,244,246,0.16)' : 'rgba(20,20,22,0.18)';
          ctx.beginPath();
          ctx.arc(px, py, 1.45, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Highlight Chennai / India hub pin (80.27E, 13.08N)
    const pinX = ((80.27 + 172) / 344) * w;
    const pinY = ((84 - 13.08) / 144) * h;
    ctx.fillStyle = isDark ? '#60a5fa' : '#141416';
    ctx.beginPath();
    ctx.arc(pinX, pinY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isDark ? 'rgba(96,165,250,0.45)' : 'rgba(20,20,22,0.28)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(pinX, pinY, 12, 0, Math.PI * 2);
    ctx.stroke();

    // Secondary Tirupati / Rayachoti dot
    const tirX = ((79.42 + 172) / 344) * w;
    const tirY = ((84 - 13.62) / 144) * h;
    ctx.fillStyle = isDark ? 'rgba(244,244,246,0.7)' : 'rgba(20,20,22,0.65)';
    ctx.beginPath();
    ctx.arc(tirX, tirY, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  render();
  window.addEventListener('resize', render, { passive: true });
  window.vrsrMapRedraw = render;
}

/* 6. Subtle Scroll Depth Parallax on Giant Hero Word */
function initHeroWordParallax() {
  const wrap = document.getElementById('heroBackdropWrap');
  if (!wrap) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    if (prefersReduced()) {
      wrap.style.transform = '';
      return;
    }
    const y = Math.min(window.scrollY, 700);
    wrap.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
}

/* 7. Toggleable inline Contact Form inside CTA */
function initContactFormToggle() {
  const toggleBtn = document.getElementById('toggleFormBtn');
  const drawer = document.getElementById('contactFormDrawer');
  if (!toggleBtn || !drawer) return;
  toggleBtn.addEventListener('click', () => {
    const open = drawer.hidden;
    drawer.hidden = !open;
    toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      document.getElementById('contactName')?.focus();
    }
  });
}

function initEditorialMotion() {
  initScrollProgress();
  initLetterRoll();
  initSelectedWorkIndex();
  initToolkitRadial();
  drawDottedWorldMap();
  initHeroWordParallax();
  initContactFormToggle();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initEditorialMotion, { once: true });
} else {
  initEditorialMotion();
}
