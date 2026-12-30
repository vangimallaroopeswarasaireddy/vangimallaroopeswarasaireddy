import * as THREE from 'three';

const THREE_STORAGE_KEY = 'vrsr-3d';

const PALETTES = {
  light: {
    primary: 0x18181b,
    secondary: 0x71717a,
    accent: 0x52525b,
    wire: 0x18181b,
    particle: 0x71717a,
    pedestalBase: 0xf4f4f5,
    pedestalRim: 0x18181b,
    pedestalRing2: 0xa1a1aa,
    pedestalGlow: 0x27272a,
    wireOpacity: 0.045,
    solidOpacity: 0.02,
    particleOpacity: 0.14
  },
  dark: {
    primary: 0xf4f4f6,
    secondary: 0xa1a1aa,
    accent: 0x71717a,
    wire: 0xe4e4e7,
    particle: 0xa1a1aa,
    pedestalBase: 0x18181b,
    pedestalRim: 0xe4e4e7,
    pedestalRing2: 0x52525b,
    pedestalGlow: 0xa1a1aa,
    wireOpacity: 0.075,
    solidOpacity: 0.03,
    particleOpacity: 0.24
  }
};

const bgCanvas = document.getElementById('threeBgCanvas');
const pedestalCanvas = document.getElementById('avatarPedestalCanvas');
const threeToggleBtn = document.getElementById('threeToggle');
const avatarStageViewport = document.getElementById('avatarStageViewport');

function getCurrentTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function getPrefersReducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function getInitialEnabled() {
  try {
    const saved = localStorage.getItem(THREE_STORAGE_KEY);
    if (saved === 'off') return false;
    if (saved === 'on') return true;
  } catch (_err) {
    // Ignore storage issues
  }
  return !getPrefersReducedMotion();
}

let motionEnabled = getInitialEnabled();
let speakingActive = false;
let speakingLevel = 0;

// Smooth pointer & scroll parallax targets
let targetPointerX = 0;
let targetPointerY = 0;
let smoothPointerX = 0;
let smoothPointerY = 0;
let targetScroll = 0;
let smoothScroll = 0;

// Drag-orbit offset for hero avatar stage
let stageDragYaw = 0;
let targetStageDragYaw = 0;

/** @type {Array<{ dispose: () => void, syncTheme: (p: typeof PALETTES.light) => void, renderStatic: () => void }>} */
const scenes = [];

function createSoftParticleTexture() {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.35, 'rgba(255, 255, 255, 0.72)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createGridDiskTexture() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  const cx = size / 2;
  const cy = size / 2;

  const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, cx);
  grad.addColorStop(0, 'rgba(96, 165, 250, 0.36)');
  grad.addColorStop(0.55, 'rgba(56, 189, 248, 0.14)');
  grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(147, 197, 253, 0.45)';
  ctx.lineWidth = 1.5;
  for (const r of [34, 62, 92, 118]) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Radial tick marks
  ctx.strokeStyle = 'rgba(147, 197, 253, 0.35)';
  for (let i = 0; i < 24; i += 1) {
    const a = (i / 24) * Math.PI * 2;
    const r0 = i % 3 === 0 ? 64 : 94;
    const r1 = 118;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/* ==========================================================================
   Scene 1: Fixed Full-Viewport 3D Architectural Depth Stage
   ========================================================================== */
function mountBackgroundScene() {
  if (!(bgCanvas instanceof HTMLCanvasElement)) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: bgCanvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (_err) {
    bgCanvas.hidden = true;
    return null;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(dpr);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 80);
  camera.position.set(0, 0, 14);

  const p = PALETTES[getCurrentTheme()];

  // Lighting
  const ambient = new THREE.AmbientLight(0xffffff, 0.65);
  const keyLight = new THREE.DirectionalLight(0x93c5fd, 1.6);
  keyLight.position.set(6, 7, 8);
  const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.1);
  rimLight.position.set(-7, -4, 6);
  scene.add(ambient, keyLight, rimLight);

  // Root scroll-parallax rig
  const rig = new THREE.Group();
  scene.add(rig);

  // 1) Sculpted Icosahedron Cluster (outer upper-left periphery, clear of headline text)
  const icoGroup = new THREE.Group();
  icoGroup.position.set(-9.4, 3.6, -4.2);
  const icoGeo = new THREE.IcosahedronGeometry(1.9, 1);
  const icoSolidMat = new THREE.MeshStandardMaterial({
    color: p.primary,
    metalness: 0.35,
    roughness: 0.28,
    transparent: true,
    opacity: p.solidOpacity
  });
  const icoWireMat = new THREE.MeshBasicMaterial({
    color: p.wire,
    wireframe: true,
    transparent: true,
    opacity: p.wireOpacity
  });
  icoGroup.add(new THREE.Mesh(icoGeo, icoSolidMat), new THREE.Mesh(icoGeo, icoWireMat));
  rig.add(icoGroup);

  // 2) Sleek TorusKnot (lower center-right periphery behind ambient space)
  const knotGeo = new THREE.TorusKnotGeometry(1.45, 0.32, 96, 14);
  const knotMat = new THREE.MeshStandardMaterial({
    color: p.secondary,
    metalness: 0.5,
    roughness: 0.25,
    wireframe: true,
    transparent: true,
    opacity: p.wireOpacity * 0.82
  });
  const knotMesh = new THREE.Mesh(knotGeo, knotMat);
  knotMesh.position.set(1.2, -3.9, -6.2);
  rig.add(knotMesh);

  // 3) Dual Orbital Rings (mid depth architectural motion)
  const ringGeo1 = new THREE.TorusGeometry(5.6, 0.025, 12, 120);
  const ringMat1 = new THREE.MeshBasicMaterial({
    color: p.accent,
    transparent: true,
    opacity: p.wireOpacity * 0.8
  });
  const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
  ring1.position.set(-1.5, 0.5, -9.5);
  ring1.rotation.set(1.05, 0.25, 0.2);

  const ringGeo2 = new THREE.TorusGeometry(3.4, 0.02, 12, 96);
  const ringMat2 = new THREE.MeshBasicMaterial({
    color: p.secondary,
    transparent: true,
    opacity: p.wireOpacity * 0.95
  });
  const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
  ring2.position.set(4.8, -4.8, -6.8);
  ring2.rotation.set(0.6, -0.5, 0.4);
  rig.add(ring1, ring2);

  // 4) Secondary Octahedron Accent Nodes
  const octGeo = new THREE.OctahedronGeometry(0.62, 0);
  const octMat = new THREE.MeshStandardMaterial({
    color: p.accent,
    metalness: 0.45,
    roughness: 0.22,
    transparent: true,
    opacity: p.solidOpacity * 1.45
  });
  const octNodes = [
    { pos: [-5.6, 3.8, -4.5], speed: 0.55, phase: 0.0 },
    { pos: [7.4, -3.4, -4.0], speed: 0.42, phase: 1.7 },
    { pos: [-1.2, -5.8, -5.5], speed: 0.48, phase: 3.1 }
  ].map((cfg) => {
    const mesh = new THREE.Mesh(octGeo, octMat);
    mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
    rig.add(mesh);
    return { mesh, baseY: cfg.pos[1], speed: cfg.speed, phase: cfg.phase };
  });

  // 5) Floating Particle Constellation
  const particleCount = 150;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i += 1) {
    // Spread wider on edges, keep gentle volume everywhere
    positions[i * 3 + 0] = (Math.random() - 0.5) * 28;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = -2 - Math.random() * 14;
  }
  const partGeo = new THREE.BufferGeometry();
  partGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const partTex = createSoftParticleTexture();
  const partMat = new THREE.PointsMaterial({
    color: p.particle,
    size: 0.22,
    map: partTex || undefined,
    transparent: true,
    opacity: p.particleOpacity,
    depthWrite: false,
    blending: getCurrentTheme() === 'dark' ? THREE.AdditiveBlending : THREE.NormalBlending
  });
  const particles = new THREE.Points(partGeo, partMat);
  scene.add(particles);

  const timer = new THREE.Timer();
  timer.connect(document);

  function resize() {
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;
    renderer.setSize(vw, vh, false);
    camera.aspect = vw / Math.max(1, vh);
    camera.updateProjectionMatrix();
  }

  function step(elapsed, delta) {
    // Smooth pointer & scroll lerp
    const damp = Math.min(1, delta * 4.5);
    smoothPointerX += (targetPointerX - smoothPointerX) * damp;
    smoothPointerY += (targetPointerY - smoothPointerY) * damp;
    smoothScroll += (targetScroll - smoothScroll) * damp;

    camera.position.x = smoothPointerX * 0.9;
    camera.position.y = -smoothPointerY * 0.55 - smoothScroll * 2.2;
    camera.lookAt(smoothPointerX * 0.15, -smoothScroll * 1.4, -4);

    rig.rotation.y = smoothPointerX * 0.08 + smoothScroll * 0.35;
    icoGroup.rotation.x = elapsed * 0.18 + smoothScroll * 0.6;
    icoGroup.rotation.y = elapsed * 0.26;
    icoGroup.position.y = 3.6 + Math.sin(elapsed * 0.65) * 0.35;

    knotMesh.rotation.x = elapsed * 0.14;
    knotMesh.rotation.y = elapsed * 0.21 + smoothScroll * 0.45;
    knotMesh.position.y = -3.9 + Math.cos(elapsed * 0.55) * 0.32;

    ring1.rotation.z = 0.2 + elapsed * 0.07;
    ring2.rotation.x = 0.6 + elapsed * 0.12;
    ring2.rotation.y = -0.5 + elapsed * 0.09;

    for (const n of octNodes) {
      n.mesh.rotation.x = elapsed * n.speed;
      n.mesh.rotation.y = elapsed * n.speed * 0.85;
      n.mesh.position.y = n.baseY + Math.sin(elapsed * n.speed + n.phase) * 0.4;
    }

    particles.rotation.y = elapsed * 0.02 + smoothPointerX * 0.04;
    particles.rotation.x = smoothPointerY * 0.03;

    renderer.render(scene, camera);
  }

  function renderStatic() {
    step(0.6, 1);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  renderer.setAnimationLoop(() => {
    if (!motionEnabled || document.hidden) return;
    timer.update();
    step(timer.getElapsed(), Math.min(timer.getDelta(), 0.05));
  });

  renderStatic();

  return {
    syncTheme(pal) {
      const dark = getCurrentTheme() === 'dark';
      icoSolidMat.color.setHex(pal.primary);
      icoSolidMat.opacity = pal.solidOpacity;
      icoWireMat.color.setHex(pal.wire);
      icoWireMat.opacity = pal.wireOpacity;
      knotMat.color.setHex(pal.secondary);
      knotMat.opacity = pal.wireOpacity * 0.9;
      ringMat1.color.setHex(pal.accent);
      ringMat1.opacity = pal.wireOpacity * 0.8;
      ringMat2.color.setHex(pal.secondary);
      ringMat2.opacity = pal.wireOpacity * 0.95;
      octMat.color.setHex(pal.accent);
      octMat.opacity = pal.solidOpacity * 1.45;
      partMat.color.setHex(pal.particle);
      partMat.opacity = pal.particleOpacity;
      partMat.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      partMat.needsUpdate = true;
      renderStatic();
    },
    renderStatic,
    dispose() {
      window.removeEventListener('resize', resize);
      renderer.setAnimationLoop(null);
      timer.dispose();
      icoGeo.dispose();
      icoSolidMat.dispose();
      icoWireMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      octGeo.dispose();
      octMat.dispose();
      partGeo.dispose();
      partMat.dispose();
      if (partTex) partTex.dispose();
      renderer.dispose();
    }
  };
}

/* ==========================================================================
   Scene 2: Hero Full-Body Avatar 3D Pedestal & Voice-Reactive Rings
   ========================================================================== */
function mountPedestalScene() {
  if (!(pedestalCanvas instanceof HTMLCanvasElement)) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: pedestalCanvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (_err) {
    pedestalCanvas.hidden = true;
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
  // Adjust pedestal camera slightly straight-on to frame the 3D gyroscopic halo around the half-body bust
  camera.position.set(0, 0.15, 6.2);
  camera.lookAt(0, 0.15, 0);

  const p = PALETTES[getCurrentTheme()];

  // Lights
  scene.add(new THREE.AmbientLight(0xffffff, 0.7));
  const topLight = new THREE.DirectionalLight(0x93c5fd, 1.8);
  topLight.position.set(3, 5, 4);
  const rimLight = new THREE.PointLight(p.pedestalGlow, 28, 12);
  rimLight.position.set(-2.5, 1.8, 2.5);
  scene.add(topLight, rimLight);

  const stage = new THREE.Group();
  stage.position.set(0, 0.2, -0.8);
  scene.add(stage);

  // Subtle vertical holographic glow disk behind the half-body bust
  const gridTex = createGridDiskTexture();
  const diskGeo = new THREE.CircleGeometry(1.92, 64);
  const diskMat = new THREE.MeshBasicMaterial({
    map: gridTex || undefined,
    color: p.pedestalRim,
    transparent: true,
    opacity: getCurrentTheme() === 'dark' ? 0.18 : 0.06,
    depthWrite: false
  });
  const diskMesh = new THREE.Mesh(diskGeo, diskMat);
  diskMesh.position.set(0, 0.08, -0.6);
  stage.add(diskMesh);

  // Primary tilted 3D gyroscopic metallic ring framing shoulders (subtle editorial scale)
  const outerRingGeo = new THREE.TorusGeometry(1.62, 0.028, 16, 96);
  const outerRingMat = new THREE.MeshStandardMaterial({
    color: p.pedestalRim,
    metalness: 0.55,
    roughness: 0.28,
    emissive: p.pedestalRim,
    emissiveIntensity: getCurrentTheme() === 'dark' ? 0.14 : 0.03,
    transparent: true,
    opacity: getCurrentTheme() === 'dark' ? 0.22 : 0.10
  });
  const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
  outerRing.rotation.set(0.32, 0.25, 0);
  stage.add(outerRing);

  // Secondary counter-tilted orbital ring
  const orbitGeo = new THREE.TorusGeometry(1.88, 0.014, 12, 96);
  const orbitMat = new THREE.MeshBasicMaterial({
    color: p.pedestalRing2,
    transparent: true,
    opacity: getCurrentTheme() === 'dark' ? 0.24 : 0.14
  });
  const orbitRing = new THREE.Mesh(orbitGeo, orbitMat);
  orbitRing.rotation.set(1.18, -0.35, 0.25);
  stage.add(orbitRing);

  // Clean outer vertical halo frame behind bust
  const haloGeo = new THREE.TorusGeometry(2.15, 0.015, 12, 100);
  const haloMat = new THREE.MeshBasicMaterial({
    color: p.pedestalRim,
    transparent: true,
    opacity: getCurrentTheme() === 'dark' ? 0.14 : 0.08
  });
  const haloRing = new THREE.Mesh(haloGeo, haloMat);
  haloRing.position.set(0, 0.08, -0.8);
  stage.add(haloRing);

  // Voice-reactive expanding vertical aura pulse rings behind head & shoulders
  const pulseGeo = new THREE.RingGeometry(1.48, 1.56, 72);
  const pulseRings = [0, 0.33, 0.66].map((phase) => {
    const mat = new THREE.MeshBasicMaterial({
      color: p.pedestalGlow,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(pulseGeo, mat);
    mesh.position.set(0, 0.22, -0.7);
    stage.add(mesh);
    return { mesh, mat, phase };
  });

  // Rising soft energy motes around the presenter
  const moteCount = 46;
  const motePos = new Float32Array(moteCount * 3);
  const moteMeta = [];
  for (let i = 0; i < moteCount; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 0.85 + Math.random() * 1.15;
    const y = Math.random() * 3.4;
    motePos[i * 3 + 0] = Math.cos(angle) * radius;
    motePos[i * 3 + 1] = y;
    motePos[i * 3 + 2] = Math.sin(angle) * radius * 0.7;
    moteMeta.push({ angle, radius, speed: 0.28 + Math.random() * 0.38, y });
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteTex = createSoftParticleTexture();
  const moteMat = new THREE.PointsMaterial({
    color: p.pedestalGlow,
    size: 0.14,
    map: moteTex || undefined,
    transparent: true,
    opacity: getCurrentTheme() === 'dark' ? 0.8 : 0.5,
    depthWrite: false
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  stage.add(motes);

  // Orbiting geometric accent beads
  const beadGeo = new THREE.OctahedronGeometry(0.11, 0);
  const beadMat = new THREE.MeshStandardMaterial({
    color: p.pedestalRing2,
    metalness: 0.65,
    roughness: 0.18,
    emissive: p.pedestalRing2,
    emissiveIntensity: 0.55
  });
  const beads = [0, 1, 2].map((i) => {
    const m = new THREE.Mesh(beadGeo, beadMat);
    stage.add(m);
    return { mesh: m, offset: (i * Math.PI * 2) / 3 };
  });

  const timer = new THREE.Timer();
  timer.connect(document);

  function resize() {
    const rect = pedestalCanvas.getBoundingClientRect();
    const cw = Math.max(100, Math.round(rect.width || 380));
    const ch = Math.max(100, Math.round(rect.height || 360));
    renderer.setSize(cw, ch, false);
    camera.aspect = cw / ch;
    camera.updateProjectionMatrix();
  }

  let pulseClock = 0;

  function step(elapsed, delta) {
    stageDragYaw += (targetStageDragYaw - stageDragYaw) * Math.min(1, delta * 6);
    stage.rotation.y = stageDragYaw + smoothPointerX * 0.16;
    stage.rotation.x = smoothPointerY * 0.05;

    diskMesh.rotation.z = elapsed * 0.18;
    outerRing.rotation.y = elapsed * 0.36;
    outerRing.rotation.x = 0.32 + Math.sin(elapsed * 0.45) * 0.14;
    orbitRing.rotation.z = 0.25 - elapsed * 0.34;
    orbitRing.rotation.y = -0.35 + Math.cos(elapsed * 0.4) * 0.18;
    haloRing.rotation.z = elapsed * 0.1;
    outerRingMat.emissiveIntensity =
      (getCurrentTheme() === 'dark' ? 0.6 : 0.22) + (speakingActive ? 0.55 + speakingLevel * 0.95 : 0);

    // Orbiting 3D metallic diamond satellites around shoulders
    for (const b of beads) {
      const a = elapsed * (speakingActive ? 1.45 : 0.62) + b.offset;
      b.mesh.position.set(Math.cos(a) * 2.12, Math.sin(a) * 1.45, Math.sin(a) * 1.2 - 0.15);
      b.mesh.rotation.y = a * 2;
      b.mesh.rotation.x = elapsed;
    }

    // Voice-reactive expanding radial halo waves behind the portrait (restrained editorial pulse)
    pulseClock += delta * (speakingActive ? 1.35 : 0.32);
    for (const r of pulseRings) {
      const t = (pulseClock + r.phase) % 1;
      const scale = 0.8 + t * (speakingActive ? 0.42 + speakingLevel * 0.16 : 0.24);
      r.mesh.scale.set(scale, scale, 1);
      r.mesh.position.set(0, 0.15, -0.7 + t * 0.2);
      const baseAlpha = speakingActive ? 0.28 : 0.06;
      r.mat.opacity = Math.sin(t * Math.PI) * baseAlpha;
    }

    // Rising motes
    const arr = moteGeo.attributes.position.array;
    const speedBoost = speakingActive ? 2.1 : 1.0;
    for (let i = 0; i < moteCount; i += 1) {
      const meta = moteMeta[i];
      meta.y = (meta.y + delta * meta.speed * speedBoost) % 3.5;
      meta.angle += delta * (speakingActive ? 0.38 : 0.16);
      arr[i * 3 + 0] = Math.cos(meta.angle) * meta.radius;
      arr[i * 3 + 1] = meta.y;
      arr[i * 3 + 2] = Math.sin(meta.angle) * meta.radius * 0.68;
    }
    moteGeo.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  }

  function renderStatic() {
    step(0.4, 0.016);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(resize);
    ro.observe(pedestalCanvas);
  }

  renderer.setAnimationLoop(() => {
    if (!motionEnabled || document.hidden) return;
    timer.update();
    step(timer.getElapsed(), Math.min(timer.getDelta(), 0.05));
  });

  renderStatic();

  return {
    syncTheme(pal) {
      const dark = getCurrentTheme() === 'dark';
      diskMat.color.setHex(pal.pedestalRim);
      diskMat.opacity = dark ? 0.18 : 0.06;
      outerRingMat.color.setHex(pal.pedestalRim);
      outerRingMat.emissive.setHex(pal.pedestalRim);
      outerRingMat.emissiveIntensity = dark ? 0.14 : 0.03;
      outerRingMat.opacity = dark ? 0.22 : 0.10;
      orbitMat.color.setHex(pal.pedestalRing2);
      orbitMat.opacity = dark ? 0.24 : 0.14;
      haloMat.color.setHex(pal.pedestalRim);
      haloMat.opacity = dark ? 0.14 : 0.08;
      moteMat.color.setHex(pal.pedestalGlow);
      moteMat.opacity = dark ? 0.36 : 0.16;
      beadMat.color.setHex(pal.pedestalRing2);
      beadMat.emissive.setHex(pal.pedestalRing2);
      rimLight.color.setHex(pal.pedestalGlow);
      for (const r of pulseRings) {
        r.mat.color.setHex(pal.pedestalGlow);
      }
      renderStatic();
    },
    renderStatic,
    dispose() {
      window.removeEventListener('resize', resize);
      renderer.setAnimationLoop(null);
      timer.dispose();
      diskGeo.dispose();
      diskMat.dispose();
      if (gridTex) gridTex.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      orbitGeo.dispose();
      orbitMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      pulseGeo.dispose();
      pulseRings.forEach((r) => r.mat.dispose());
      moteGeo.dispose();
      moteMat.dispose();
      if (moteTex) moteTex.dispose();
      beadGeo.dispose();
      beadMat.dispose();
      renderer.dispose();
    }
  };
}

/* ==========================================================================
   CSS 3D Tilt & Specular Sheen Cards (Desktop Fine-Pointer Only)
   ========================================================================== */
function init3DTiltCards() {
  const supportsHover =
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!supportsHover) return;

  const tiltTargets = document.querySelectorAll(
    '.project-card, .skill-group, .focus-card, .cert-card, .pub-card, .edu-card, .timeline-item, .pin-card, .exp-branch-card'
  );

  tiltTargets.forEach((el) => {
    if (!(el instanceof HTMLElement)) return;
    el.classList.add('tilt-3d-card');

    el.addEventListener('pointermove', (event) => {
      if (!motionEnabled) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const maxDeg = el.classList.contains('project-card') ? 5.2 : 4.0;
      const rotY = (px - 0.5) * 2 * maxDeg;
      const rotX = (0.5 - py) * 2 * maxDeg;
      el.style.setProperty('--tilt-mx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--tilt-my', `${(py * 100).toFixed(1)}%`);
      el.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(6px)`;
      el.classList.add('is-tilting');
    });

    const reset = () => {
      el.classList.remove('is-tilting');
      el.style.transform = '';
    };

    el.addEventListener('pointerleave', reset);
    el.addEventListener('pointercancel', reset);
  });

  // Interactive drag-yaw + parallax on the Hero Avatar Stage
  if (avatarStageViewport instanceof HTMLElement) {
    let dragging = false;
    let startX = 0;
    let startYaw = 0;
    const figureWrap = document.getElementById('avatarFigureWrap');

    avatarStageViewport.addEventListener('pointerdown', (event) => {
      if (event.target instanceof Element && event.target.closest('button, a, input')) return;
      dragging = true;
      startX = event.clientX;
      startYaw = targetStageDragYaw;
      avatarStageViewport.classList.add('is-dragging');
      avatarStageViewport.setPointerCapture?.(event.pointerId);
    });

    avatarStageViewport.addEventListener('pointermove', (event) => {
      const rect = avatarStageViewport.getBoundingClientRect();
      const nx = rect.width ? (event.clientX - rect.left) / rect.width - 0.5 : 0;
      const ny = rect.height ? (event.clientY - rect.top) / rect.height - 0.5 : 0;

      if (dragging && motionEnabled) {
        const dx = event.clientX - startX;
        targetStageDragYaw = Math.max(-0.55, Math.min(0.55, startYaw + dx * 0.0055));
      }

      if (figureWrap && motionEnabled) {
        const rotY = targetStageDragYaw * 24 + nx * 10;
        const rotX = -ny * 5;
        figureWrap.style.setProperty('--fig-ry', `${rotY.toFixed(2)}deg`);
        figureWrap.style.setProperty('--fig-rx', `${rotX.toFixed(2)}deg`);
      }
    });

    const endDrag = () => {
      dragging = false;
      avatarStageViewport.classList.remove('is-dragging');
      targetStageDragYaw = 0;
      if (figureWrap) {
        figureWrap.style.setProperty('--fig-ry', '0deg');
        figureWrap.style.setProperty('--fig-rx', '0deg');
      }
    };

    avatarStageViewport.addEventListener('pointerup', endDrag);
    avatarStageViewport.addEventListener('pointercancel', endDrag);
    avatarStageViewport.addEventListener('pointerleave', endDrag);
  }
}

/* ==========================================================================
   Global State Sync & Controls
   ========================================================================== */
function updateToggleUI() {
  document.documentElement.classList.toggle('motion-3d-active', motionEnabled);
  if (threeToggleBtn) {
    threeToggleBtn.setAttribute('aria-pressed', motionEnabled ? 'true' : 'false');
    threeToggleBtn.setAttribute(
      'aria-label',
      motionEnabled ? 'Pause 3D animations' : 'Enable 3D animations'
    );
    threeToggleBtn.title = motionEnabled
      ? '3D animations active — click to pause'
      : '3D animations paused — click to enable';
  }
}

function setEnabled(nextEnabled, persist = true) {
  motionEnabled = Boolean(nextEnabled);
  if (persist) {
    try {
      localStorage.setItem(THREE_STORAGE_KEY, motionEnabled ? 'on' : 'off');
    } catch (_err) {
      // Ignore storage restrictions
    }
  }
  updateToggleUI();
  if (!motionEnabled) {
    document.querySelectorAll('.tilt-3d-card').forEach((el) => {
      if (el instanceof HTMLElement) el.style.transform = '';
    });
    scenes.forEach((s) => s.renderStatic());
  }
}

function syncTheme() {
  const pal = PALETTES[getCurrentTheme()];
  scenes.forEach((s) => s.syncTheme(pal));
}

function setSpeaking(active, level = 0) {
  speakingActive = Boolean(active);
  speakingLevel = Math.max(0, Math.min(1, Number(level) || 0));
}

function init() {
  const bg = mountBackgroundScene();
  if (bg) scenes.push(bg);

  const ped = mountPedestalScene();
  if (ped) {
    scenes.push(ped);
    avatarStageViewport?.classList.add('has-webgl-pedestal');
  }

  init3DTiltCards();
  updateToggleUI();

  // Pointer & scroll parallax tracking
  window.addEventListener(
    'pointermove',
    (event) => {
      if (!motionEnabled) return;
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      targetPointerX = (event.clientX / vw - 0.5) * 2;
      targetPointerY = (event.clientY / vh - 0.5) * 2;
    },
    { passive: true }
  );

  const updateScroll = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetScroll = Math.max(0, Math.min(1, window.scrollY / maxScroll));
  };
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  if (threeToggleBtn) {
    threeToggleBtn.addEventListener('click', () => {
      setEnabled(!motionEnabled, true);
      if (typeof window.vrsrShowToast === 'function') {
        window.vrsrShowToast(
          motionEnabled ? '3D animations enabled' : '3D animations paused'
        );
      }
    });
  }

  // Respect OS reduced-motion changes live
  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    mq.addEventListener?.('change', (ev) => {
      if (ev.matches) setEnabled(false, false);
    });
  }

  window.addEventListener('pagehide', () => {
    scenes.forEach((s) => s.dispose());
    scenes.length = 0;
  });
}

window.vrsr3D = {
  syncTheme,
  setEnabled,
  setSpeaking,
  isEnabled: () => motionEnabled
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
