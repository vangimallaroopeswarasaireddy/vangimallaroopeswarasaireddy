import {
  createLiquidGlass,
  scheduleStageRedraw,
  redrawStageNow,
  isWebGLActive
} from '../vendor/liquid-glass/index.mjs';

const GLASS_STORAGE_KEY = 'vrsr-glass';

const THEME_TINTS = {
  light: {
    nav: 'rgba(255, 255, 255, 0.78)',
    card: 'rgba(255, 255, 255, 0.72)',
    orb: 'rgba(255, 255, 255, 0.74)'
  },
  dark: {
    nav: 'rgba(15, 23, 42, 0.74)',
    card: 'rgba(17, 24, 39, 0.68)',
    orb: 'rgba(17, 24, 39, 0.72)'
  }
};

const ambientCanvas = document.getElementById('ambientGlassCanvas');
const glassToggleBtn = document.getElementById('glassToggle');

/** @type {Array<{ el: HTMLElement, ctrl: import('../vendor/liquid-glass/index.mjs').LiquidGlassController, role: 'nav'|'card'|'orb' }>} */
const mounted = [];

function getCurrentTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function getInitialGlassPreference() {
  try {
    const saved = localStorage.getItem(GLASS_STORAGE_KEY);
    if (saved === 'off') return false;
    if (saved === 'on') return true;
  } catch (_err) {
    // Ignore storage access issues
  }
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return !prefersReduced;
}

let glassEnabled = getInitialGlassPreference();

/* ==========================================================================
   Subtle Architectural Engineering Backdrop Canvas
   Provides crisp optical structure (grid + soft cobalt/indigo depth) for
   real Snell's Law refraction & rim dispersion without hurting readability.
   ========================================================================== */
function paintAmbientBackdrop() {
  if (!ambientCanvas) return;
  const ctx = ambientCanvas.getContext('2d');
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const vw = window.innerWidth || document.documentElement.clientWidth || 1280;
  const vh = window.innerHeight || document.documentElement.clientHeight || 800;
  const bufW = Math.max(1, Math.round(vw * dpr));
  const bufH = Math.max(1, Math.round(vh * dpr));

  if (ambientCanvas.width !== bufW || ambientCanvas.height !== bufH) {
    ambientCanvas.width = bufW;
    ambientCanvas.height = bufH;
  }

  const isDark = getCurrentTheme() === 'dark';

  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Base background tone matching CSS tokens
  ctx.fillStyle = isDark ? '#090d16' : '#f4f7fb';
  ctx.fillRect(0, 0, vw, vh);

  // Subtle ambient optical depth orbs (restrained cobalt, sky, indigo)
  const orbs = isDark
    ? [
        { x: vw * 0.16, y: vh * 0.18, r: Math.max(vw, vh) * 0.42, c0: 'rgba(37, 99, 235, 0.22)', c1: 'rgba(37, 99, 235, 0)' },
        { x: vw * 0.84, y: vh * 0.28, r: Math.max(vw, vh) * 0.38, c0: 'rgba(14, 165, 233, 0.16)', c1: 'rgba(14, 165, 233, 0)' },
        { x: vw * 0.55, y: vh * 0.82, r: Math.max(vw, vh) * 0.44, c0: 'rgba(99, 102, 241, 0.16)', c1: 'rgba(99, 102, 241, 0)' }
      ]
    : [
        { x: vw * 0.14, y: vh * 0.16, r: Math.max(vw, vh) * 0.44, c0: 'rgba(59, 130, 246, 0.14)', c1: 'rgba(59, 130, 246, 0)' },
        { x: vw * 0.86, y: vh * 0.26, r: Math.max(vw, vh) * 0.40, c0: 'rgba(14, 165, 233, 0.11)', c1: 'rgba(14, 165, 233, 0)' },
        { x: vw * 0.52, y: vh * 0.85, r: Math.max(vw, vh) * 0.45, c0: 'rgba(99, 102, 241, 0.10)', c1: 'rgba(99, 102, 241, 0)' }
      ];

  for (const orb of orbs) {
    const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
    grad.addColorStop(0, orb.c0);
    grad.addColorStop(1, orb.c1);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, vw, vh);
  }

  // Crisp precision 72px architectural grid (gives Snell's Law rim bevels clear optical bending cues)
  const step = 72;
  ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.065)' : 'rgba(15, 23, 42, 0.045)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = 0.5; x < vw; x += step) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, vh);
  }
  for (let y = 0.5; y < vh; y += step) {
    ctx.moveTo(0, y);
    ctx.lineTo(vw, y);
  }
  ctx.stroke();

  // Accent intersection ticks every 2 grid cells for refined technical detail
  ctx.fillStyle = isDark ? 'rgba(96, 165, 250, 0.22)' : 'rgba(29, 78, 216, 0.14)';
  for (let x = step; x < vw; x += step * 2) {
    for (let y = step; y < vh; y += step * 2) {
      ctx.fillRect(x - 1, y - 1, 2, 2);
    }
  }

  ctx.restore();
}

function shouldSurfaceBeEnabled(entry) {
  if (!glassEnabled) return false;
  if (entry.el.hidden) return false;
  if (entry.role === 'orb' && !entry.el.classList.contains('visible')) return false;
  return true;
}

function applyTintAndState() {
  const theme = getCurrentTheme();
  const palette = THEME_TINTS[theme];

  document.documentElement.classList.toggle('lg-active', glassEnabled);

  if (glassToggleBtn) {
    glassToggleBtn.setAttribute('aria-pressed', glassEnabled ? 'true' : 'false');
    glassToggleBtn.setAttribute(
      'aria-label',
      glassEnabled ? 'Disable Liquid Glass optical refraction' : 'Enable Liquid Glass optical refraction'
    );
    glassToggleBtn.title = glassEnabled
      ? 'Liquid Glass active — click to switch to matte mode'
      : 'Liquid Glass paused — click to enable optical refraction';
  }

  for (const entry of mounted) {
    const tint = palette[entry.role];
    entry.el.setAttribute('data-lg-tint', tint);
    entry.ctrl.update({ enabled: shouldSurfaceBeEnabled(entry) });
  }
}

function mountSurfaces() {
  const theme = getCurrentTheme();
  const palette = THEME_TINTS[theme];
  const isCompact = window.innerWidth < 768;

  const specs = [
    {
      selector: '#navGlassPill',
      role: 'nav',
      options: {
        rim: isCompact ? 12 : 16,
        ior: 1.46,
        height: 16,
        frosted: 10,
        fusionDistance: 0,
        zIndex: 200,
        dpr: 1.0
      }
    },
    {
      selector: '.profile-card',
      role: 'card',
      options: {
        rim: 18,
        ior: 1.48,
        height: 18,
        frosted: 8,
        fusionDistance: 0,
        zIndex: 20
      }
    },
    {
      selector: '.project-card',
      role: 'card',
      options: {
        rim: 14,
        ior: 1.44,
        height: 14,
        frosted: 10,
        fusionDistance: 0,
        zIndex: 20
      }
    },
    {
      selector: '.pub-card, .contact-info-card, .contact-form-card',
      role: 'card',
      options: {
        rim: 14,
        ior: 1.42,
        height: 14,
        frosted: 12,
        fusionDistance: 0,
        zIndex: 20
      }
    },
    {
      selector: '#scrollTopBtn',
      role: 'orb',
      options: {
        rim: 12,
        ior: 1.5,
        height: 16,
        frosted: 4,
        fusionDistance: 0,
        zIndex: 150
      }
    }
  ];

  for (const spec of specs) {
    document.querySelectorAll(spec.selector).forEach((el) => {
      if (!(el instanceof HTMLElement)) return;
      el.setAttribute('data-lg-tint', palette[spec.role]);
      el.setAttribute('data-lg-z-index', String(spec.options.zIndex));
      if (spec.role === 'orb') {
        el.setAttribute('data-lg-shape', 'circle');
      }
      const ctrl = createLiquidGlass(el, {
        ...spec.options,
        enabled: glassEnabled && !el.hidden && (spec.role !== 'orb' || el.classList.contains('visible'))
      });
      mounted.push({ el, ctrl, role: spec.role });
    });
  }
}

function refreshAll() {
  for (const entry of mounted) {
    const active = shouldSurfaceBeEnabled(entry);
    entry.ctrl.update({ enabled: active });
    if (active) {
      entry.ctrl.refresh();
    }
  }
  scheduleStageRedraw(true);
}

function syncTheme() {
  paintAmbientBackdrop();
  applyTintAndState();
  // Invalidate cached body bg & DOM cache inside liquid-glass stage compositor
  window.dispatchEvent(new Event('resize'));
  window.requestAnimationFrame(() => {
    refreshAll();
    redrawStageNow(true);
  });
}

function setEnabled(nextEnabled, persist = true) {
  glassEnabled = Boolean(nextEnabled);
  if (persist) {
    try {
      localStorage.setItem(GLASS_STORAGE_KEY, glassEnabled ? 'on' : 'off');
    } catch (_err) {
      // Ignore storage errors
    }
  }
  applyTintAndState();
  if (glassEnabled) {
    paintAmbientBackdrop();
    refreshAll();
    redrawStageNow(true);
  } else {
    scheduleStageRedraw(true);
  }
}

// Initialize cleanly once DOM layout has settled
function initLiquidGlass() {
  paintAmbientBackdrop();
  mountSurfaces();
  applyTintAndState();
  window.requestAnimationFrame(() => {
    refreshAll();
  });

  let resizeTimer = null;
  window.addEventListener(
    'resize',
    () => {
      paintAmbientBackdrop();
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        refreshAll();
      }, 100);
    },
    { passive: true }
  );

  if (glassToggleBtn) {
    glassToggleBtn.addEventListener('click', () => {
      setEnabled(!glassEnabled, true);
      if (typeof window.vrsrShowToast === 'function') {
        window.vrsrShowToast(
          glassEnabled ? 'Liquid Glass optical mode enabled' : 'Matte surface mode enabled'
        );
      }
    });
  }
}

window.vrsrLiquidGlass = {
  syncTheme,
  refreshAll,
  setEnabled,
  isEnabled: () => glassEnabled,
  isWebGLActive
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLiquidGlass, { once: true });
} else {
  initLiquidGlass();
}
