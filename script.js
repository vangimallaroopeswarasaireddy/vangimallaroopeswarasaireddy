'use strict';

(function () {
  /* ========================================================================
     Verified Project Architecture Details (matches public GitHub repositories)
     ======================================================================== */
  const PROJECTS = {
    'clear-air-window': {
      title: 'Clear Air Window',
      category: 'Full-Stack & AWS Cloud · Live (Dec 2026)',
      purpose:
        'Built for Winter Hacks 2026 (Bharat Builds Tour by WeMakeDevs & AWS Builder Center) for pilot metros Chennai and Delhi-NCR. Helps outdoor activity planners evaluate grounds using two decoupled indicators: estimated PM2.5 particulate concentration and an interpretable 0–100 Data Confidence Score based on monitoring station proximity and recency.',
      architecture:
        'React 19 + TypeScript + Vite + Tailwind CSS SPA hosted on AWS Amplify, communicating over HTTPS with an Amazon API Gateway (HTTP API) fronted by a Python 3.12 FastAPI + Mangum AWS Lambda function. An Amazon EventBridge Scheduler triggers a second Lambda ingestor function to pull OpenAQ v3 station data and Open-Meteo forecasts into a single-table Amazon DynamoDB store. Provisioned via AWS SAM (infra/template.yaml) with GitHub Actions CI (ruff, pytest, tsc, vite build).',
      features: [
        'Decouples estimated PM2.5 severity from data confidence (0–100 heuristic score)',
        'Explicitly labels coarse forecast fallback readings when ground stations are stale or distant',
        'Interactive Leaflet map views and Recharts time-window visualizations',
        'Serverless AWS SAM infrastructure-as-code with SSM Parameter Store and throttled HTTP API'
      ],
      stack: [
        'React 19',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Leaflet',
        'Recharts',
        'Python 3.12',
        'FastAPI + Mangum',
        'AWS Lambda',
        'API Gateway',
        'DynamoDB',
        'EventBridge',
        'AWS SAM',
        'AWS Amplify'
      ],
      repoUrl: 'https://github.com/vangimallaroopeswarasaireddy/clear-air-window',
      liveUrl: 'https://clear-air-window-axt9ih.amplify.app'
    },
    'ipl-auction': {
      title: 'IPL Auction Multi-Platform Simulator',
      category: 'Web, Mobile & Real-Time · Live (Dec 2026)',
      purpose:
        'Multi-platform cricket auction simulator enabling synchronized team creation, purse tracking, and live bidding across Web browsers, Android, and iOS devices without relying on third-party Firebase or Cloudflare backends.',
      architecture:
        'Monorepo connecting a React 19 + Vite + Tailwind web app and Expo / React Native TypeScript mobile clients (Android & iOS) to a shared pure-logic rules package (@ipl-auction/shared) and an independent Express.js REST + ws WebSocket backend backed by PostgreSQL (18+ relational tables) and Docker Compose.',
      features: [
        'Five auction formats: Mini Auction, Mega Auction, Classic XI, Mini Sprint, and All-Time Legends',
        'Authenticated WebSocket live rooms with atomic PostgreSQL row-locked bidding (SELECT ... FOR UPDATE)',
        'Duplicate-bid protection via clientRequestId and server clock-drift synchronization',
        'Deterministic offline solo mode vs autonomous AI bots persisted in localStorage / AsyncStorage'
      ],
      stack: [
        'React 19',
        'Vite',
        'Tailwind CSS',
        'Expo / React Native',
        'TypeScript',
        'Node.js',
        'Express.js',
        'WebSockets (ws)',
        'PostgreSQL',
        'JWT / RBAC',
        'Docker Compose'
      ],
      repoUrl: 'https://github.com/vangimallaroopeswarasaireddy/ipl-auction',
      liveUrl: 'https://ipl-auction-web-fncs.onrender.com/'
    },
    'smart-attendance-rfid': {
      title: 'Smart Attendance System Using RFID and ESP32',
      category: 'IoT & Full-Stack · Hardware & Web',
      purpose:
        'IoT-based attendance management system using ESP32 and RFID technology to identify students and automate attendance recording, with real-time hardware feedback and a web dashboard for viewing and exporting records.',
      architecture:
        'ESP32 microcontroller integrated with an MFRC522 RFID reader, DS3231 RTC module, 20×4 LCD, LEDs, and buzzer communicates with a Python FastAPI backend backed by MySQL. The backend validates scanned RFID cards, stores attendance records, and prevents duplicate entries, paired with an HTML, CSS, and JavaScript web dashboard.',
      features: [
        'Integrates MFRC522 RFID reader and DS3231 RTC to capture student IDs, dates, times, and automatically identify academic periods (P1–P7)',
        'Python FastAPI backend integrated with MySQL to validate RFID cards, store attendance records, and prevent duplicate entries',
        'Web dashboard for viewing attendance records with date and period filters and CSV export',
        'Real-time system status and attendance feedback via a 20×4 LCD, LEDs, and buzzer'
      ],
      stack: [
        'ESP32',
        'MFRC522',
        'DS3231 RTC',
        '20×4 LCD',
        'LEDs & Buzzer',
        'Python',
        'FastAPI',
        'MySQL',
        'HTML',
        'CSS',
        'JavaScript'
      ],
      repoUrl: 'https://github.com/vangimallaroopeswarasaireddy/Smart-Attendance-System-Using-RFID-and-ESP32',
      liveUrl: null
    },
    'secure-password-manager': {
      title: 'Secure Password Manager Monorepo',
      category: 'Security & Multi-Platform · Prototype (Jun 2026)',
      purpose:
        'Collaborative 4-member student security project (with M. Sai Rohan, Bali Goutham Naidu, and Nelluri Harshith) implementing an encrypted multi-client credential vault across backend API, mobile app, and browser extension.',
      architecture:
        'Three-workspace monorepo: backend/ built with Python FastAPI, SQLAlchemy, Argon2 master password hashing, Fernet symmetric vault encryption, JWT access/refresh rotation, and TOTP 2FA; mobile/ built with Expo React Native TypeScript and biometric unlock; extension/ built as a Chrome Manifest v3 popup with vault sync and autofill.',
      features: [
        'Master passwords hashed with Argon2 and per-user salts; vault entries encrypted via Fernet before database storage',
        'JWT access and refresh token rotation, TOTP 2FA support, rate-limited auth endpoints, and Pydantic input validation',
        'Vault CRUD REST routes plus encrypted backup export and import endpoints',
        'Biometric mobile authentication (Expo) and Chrome Manifest v3 autofill extension'
      ],
      stack: [
        'Python',
        'FastAPI',
        'SQLAlchemy',
        'Argon2',
        'Fernet Cryptography',
        'JWT & TOTP 2FA',
        'Pydantic',
        'Expo React Native',
        'TypeScript',
        'Chrome Manifest v3'
      ],
      repoUrl: 'https://github.com/vangimallaroopeswarasaireddy/secure-password-manager-project',
      liveUrl: null
    },
    'daa-water-optimizer': {
      title: 'Water Distribution Network Optimizer (DAA)',
      category: 'Algorithms & Backend · Completed (Mar 2026)',
      purpose:
        'Design & Analysis of Algorithms full-stack system designed to schedule multi-hour municipal water demand across directed pipeline graphs while accounting for pipe capacities and recent usage stress.',
      architecture:
        'Python FastAPI backend using SQLAlchemy and PyMySQL with JWT/bcrypt authentication, paired with a custom graph optimization module (backend/optimizer.py) and web frontend. Each scheduling hour routes target demand along dynamically weighted shortest paths while enforcing per-edge capacities.',
      features: [
        'Dijkstra shortest-path routing over dynamic effective edge costs (base cost + 3-hour weighted flow stress tax)',
        'Iterative path bottleneck allocation with hourly capacity restoration and partial-demand detection',
        'Authenticated REST endpoints using FastAPI, Pydantic schemas, SQLAlchemy models, and MySQL persistence',
        'Produces per-hour edge flow schedules, delivered volume summaries, and total cost breakdowns'
      ],
      stack: [
        'Python',
        'FastAPI',
        'SQLAlchemy',
        'PyMySQL / MySQL',
        'Dijkstra Shortest Path',
        'JWT & bcrypt',
        'Pydantic',
        'HTML / CSS / JS'
      ],
      repoUrl: 'https://github.com/vangimallaroopeswarasaireddy/DAA',
      liveUrl: null
    },
    'dsa-banking': {
      title: 'Banking Management System (DSA)',
      category: 'Core CS & Web App · Live (Jan 2026)',
      purpose:
        'Demonstrates practical application of fundamental Data Structures and Algorithms in an interactive banking system deployed to the web alongside a standalone C implementation.',
      architecture:
        'HTML, CSS, and JavaScript frontend communicating with a Python Flask backend deployed via Vercel serverless functions (api/), complemented by a standalone C engine (BankingSystem.c) implementing core account and transaction structures.',
      features: [
        'Account creation, balance inspection, deposits, withdrawals, and inter-account fund transfers',
        'Applies Linked Lists for account management, Binary Search Trees for searching, Hash Tables for lookups, and Queues for transaction processing',
        'Transaction history filtering, account search by name/ID/number, and summary reports',
        'Live deployment on Vercel with multi-platform deployment configs (Vercel, Render, Railway)'
      ],
      stack: [
        'Python',
        'Flask',
        'C',
        'HTML5',
        'CSS3',
        'JavaScript',
        'Linked Lists / BST / Hash Tables / Queues',
        'Vercel'
      ],
      repoUrl: 'https://github.com/vangimallaroopeswarasaireddy/DSA-PROJECT',
      liveUrl: 'https://dsa-project-eta.vercel.app/'
    },
    'task-manager-ibm': {
      title: 'Task Manager with Progress Tracker',
      category: 'Frontend Web · Live (Sep 2025)',
      purpose:
        'Fast, zero-dependency browser task tracker focused on clean DOM state management, keyboard ergonomics, and client-side persistence.',
      architecture:
        'Static single-page HTML5, CSS3, and vanilla JavaScript application hosted directly on GitHub Pages with no build step. Persists tasks and selected filters in browser localStorage.',
      features: [
        'Quick task creation, completion toggles, deletion, and bulk clear-completed controls',
        'Keyboard-accessible inline task editing (Enter to save, Escape to cancel)',
        'All / Active / Completed view filtering with state persistence across page reloads',
        'Real-time progress bar displaying total, completed, remaining, and percentage metrics'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage', 'GitHub Pages'],
      repoUrl: 'https://github.com/vangimallaroopeswarasaireddy/ibm',
      liveUrl: 'https://vangimallaroopeswarasaireddy.github.io/ibm/'
    },
    'vrsr-bookstore': {
      title: 'VRSR Online Bookstore Storefront',
      category: 'Frontend Web · Live (May 2025)',
      purpose:
        'Multi-page web storefront built to practice structured page routing, cart state management, and responsive e-commerce layouts using core frontend technologies.',
      architecture:
        'Static multi-page HTML, CSS, and JavaScript architecture deployed on Vercel with dedicated stylesheets and scripts for catalog, login, password recovery, cart, blog, careers, and order confirmation views.',
      features: [
        'Book storefront landing page with catalog browsing and cart management',
        'Dedicated login, forgot-password, logout, and order confirmation user flows',
        'Supporting About, Blog, Careers, and Contact pages with responsive navigation',
        'Verified live static deployment on Vercel'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design', 'Vercel'],
      repoUrl: 'https://github.com/vangimallaroopeswarasaireddy/roopeswara-web-projects..github.io',
      liveUrl: 'https://vrsr-book-store.vercel.app/'
    },
    'backbenches-coffee': {
      title: 'Backbenches Coffee Ordering App',
      category: 'Frontend Web · Live (Jul 2025)',
      purpose:
        'Interactive coffee shop menu and ordering web application built to practice dynamic DOM rendering, category filtering, and multi-step cart checkout flows.',
      architecture:
        'Vanilla HTML5, CSS3, and modular JavaScript files (menu_items.js, script.js, cart.js, login.js, payment.js) deployed statically on GitHub Pages.',
      features: [
        'Dynamic menu grid populated from structured JavaScript item catalog',
        'Category filtering across Coffee Drinks, Tea Selection, Cold Beverages, Pastries, and Sandwiches',
        'Interactive shopping cart counter, login/logout navigation toggles, and payment checkout view',
        'Verified live deployment on GitHub Pages'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'DOM Rendering', 'GitHub Pages'],
      repoUrl: 'https://github.com/vangimallaroopeswarasaireddy/roopeswara-web-projects-2',
      liveUrl: 'https://vangimallaroopeswarasaireddy.github.io/roopeswara-web-projects-2/'
    }
  };

  /* ========================================================================
     Toast Notification (Deduplicated Timer)
     ======================================================================== */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('show');
      toastTimer = null;
    }, 2800);
  }
  window.vrsrShowToast = showToast;

  /* ========================================================================
     Reliable Clipboard Helper (with Fallback & Honest Failure Reporting)
     ======================================================================== */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_err) {
        // Fall through to legacy fallback
      }
    }

    try {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.top = '-9999px';
      helper.style.left = '-9999px';
      document.body.appendChild(helper);
      helper.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(helper);
      return Boolean(copied);
    } catch (_err) {
      return false;
    }
  }

  /* ========================================================================
     Theme Manager (Light / Dark + Persistence + System Sync)
     ======================================================================== */
  const themeToggle = document.getElementById('themeToggle');
  const metaThemeColor = document.getElementById('metaThemeColor');
  const THEME_STORAGE_KEY = 'vrsr-theme';

  function applyTheme(theme, persist) {
    const resolved = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', resolved);
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', resolved === 'dark' ? '#090d16' : '#f8fafc');
    }
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', resolved === 'dark' ? 'true' : 'false');
      themeToggle.setAttribute(
        'aria-label',
        resolved === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, resolved);
      } catch (_err) {
        // Ignore storage quota / private-mode restrictions
      }
    }
    if (window.vrsrLiquidGlass && typeof window.vrsrLiquidGlass.syncTheme === 'function') {
      window.vrsrLiquidGlass.syncTheme();
    }
    if (window.vrsr3D && typeof window.vrsr3D.syncTheme === 'function') {
      window.vrsr3D.syncTheme();
    }
    if (typeof window.vrsrMapRedraw === 'function') {
      window.vrsrMapRedraw();
    }
  }

  const initialTheme = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(initialTheme, false);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
      showToast(next === 'dark' ? 'Dark theme enabled' : 'Light theme enabled');
    });
  }

  if (window.matchMedia) {
    const mediaDark = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemTheme = (event) => {
      try {
        const saved = localStorage.getItem(THEME_STORAGE_KEY);
        if (!saved) {
          applyTheme(event.matches ? 'dark' : 'light', false);
        }
      } catch (_err) {
        applyTheme(event.matches ? 'dark' : 'light', false);
      }
    };
    if (typeof mediaDark.addEventListener === 'function') {
      mediaDark.addEventListener('change', handleSystemTheme);
    }
  }

  /* ========================================================================
     Mobile Navigation Drawer
     ======================================================================== */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const menuIconOpen = document.getElementById('menuIconOpen');
  const menuIconClose = document.getElementById('menuIconClose');

  function setMobileMenu(open) {
    if (!menuToggle || !mobileNav) return;
    mobileNav.hidden = !open;
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    if (menuIconOpen) {
      if (open) menuIconOpen.setAttribute('hidden', '');
      else menuIconOpen.removeAttribute('hidden');
    }
    if (menuIconClose) {
      if (open) menuIconClose.removeAttribute('hidden');
      else menuIconClose.setAttribute('hidden', '');
    }
    document.body.classList.toggle('menu-open', open);
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      setMobileMenu(mobileNav.hidden);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 960 && !mobileNav.hidden) {
        setMobileMenu(false);
      }
    });
  }

  /* ========================================================================
     Active Navigation Section Tracking (IntersectionObserver)
     ======================================================================== */
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link, .mobile-nav .nav-link'));
  const trackedSections = Array.from(document.querySelectorAll('main section[id]'));

  function setActiveNav(sectionId) {
    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href')?.slice(1);
      const isMatch = targetId === sectionId;
      link.classList.toggle('active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveNav(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -62% 0px',
        threshold: [0, 0.2, 0.5]
      }
    );
    trackedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* ========================================================================
     Project Filtering & Live Search
     ======================================================================== */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const searchInput = document.getElementById('projectSearch');
  const projectCards = Array.from(document.querySelectorAll('#projectsGrid .project-card'));
  const projectsStatus = document.getElementById('projectsStatus');
  const projectsEmpty = document.getElementById('projectsEmpty');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');

  let activeCategory = 'all';

  function updateProjectsView() {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    let visibleCount = 0;

    projectCards.forEach((card) => {
      const categories = (card.getAttribute('data-categories') || '').split(/\s+/);
      const searchCorpus = (card.getAttribute('data-search') || '').toLowerCase();
      const titleText = (card.querySelector('.project-title')?.textContent || '').toLowerCase();

      const matchesCategory = activeCategory === 'all' || categories.includes(activeCategory);
      const matchesQuery = !query || searchCorpus.includes(query) || titleText.includes(query);
      const shouldShow = matchesCategory && matchesQuery;

      card.hidden = !shouldShow;
      if (shouldShow) visibleCount += 1;
    });

    if (projectsStatus) {
      const total = projectCards.length;
      projectsStatus.textContent =
        visibleCount === total
          ? `Showing ${total} of ${total} projects`
          : `Showing ${visibleCount} of ${total} projects`;
    }

    if (projectsEmpty) {
      projectsEmpty.hidden = visibleCount > 0;
    }

    if (window.vrsrLiquidGlass && typeof window.vrsrLiquidGlass.refreshAll === 'function') {
      window.vrsrLiquidGlass.refreshAll();
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach((other) => {
        const isCurrent = other === btn;
        other.classList.toggle('active', isCurrent);
        other.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      });
      updateProjectsView();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', updateProjectsView);
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      activeCategory = 'all';
      if (searchInput) searchInput.value = '';
      filterBtns.forEach((btn) => {
        const isAll = btn.getAttribute('data-filter') === 'all';
        btn.classList.toggle('active', isAll);
        btn.setAttribute('aria-pressed', isAll ? 'true' : 'false');
      });
      updateProjectsView();
      if (searchInput) searchInput.focus();
    });
  }

  /* ========================================================================
     Accessible Project Architecture Modal
     ======================================================================== */
  const modalBackdrop = document.getElementById('projectModal');
  const modalDialog = modalBackdrop ? modalBackdrop.querySelector('.modal-dialog') : null;
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalPurpose = document.getElementById('modalPurpose');
  const modalArchitecture = document.getElementById('modalArchitecture');
  const modalFeatures = document.getElementById('modalFeatures');
  const modalStack = document.getElementById('modalStack');
  const modalFooter = document.getElementById('modalFooter');

  let lastFocusedTrigger = null;

  function createExternalLink(href, label, className) {
    const link = document.createElement('a');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = className;
    link.textContent = label;
    return link;
  }

  function openProjectModal(projectId, triggerEl) {
    const project = PROJECTS[projectId];
    if (!project || !modalBackdrop || !modalDialog) return;

    lastFocusedTrigger = triggerEl || document.activeElement;

    if (modalCategory) modalCategory.textContent = project.category;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalPurpose) modalPurpose.textContent = project.purpose;
    if (modalArchitecture) modalArchitecture.textContent = project.architecture;

    if (modalFeatures) {
      modalFeatures.replaceChildren();
      project.features.forEach((feat) => {
        const li = document.createElement('li');
        li.textContent = feat;
        modalFeatures.appendChild(li);
      });
    }

    if (modalStack) {
      modalStack.replaceChildren();
      project.stack.forEach((tech) => {
        const li = document.createElement('li');
        li.textContent = tech;
        modalStack.appendChild(li);
      });
    }

    if (modalFooter) {
      modalFooter.replaceChildren();
      if (project.liveUrl) {
        modalFooter.appendChild(createExternalLink(project.liveUrl, 'Open Live Deployment', 'btn btn-primary btn-sm'));
      }
      if (project.repoUrl) {
        modalFooter.appendChild(createExternalLink(project.repoUrl, 'View GitHub Repository', 'btn btn-secondary btn-sm'));
      }
      modalFooter.hidden = !modalFooter.hasChildNodes();
    }

    modalBackdrop.hidden = false;
    document.body.classList.add('modal-open');
    modalDialog.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  document.querySelectorAll('.project-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project');
      if (projectId) openProjectModal(projectId, btn);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) {
        closeProjectModal();
      }
    });
  }

  // Global keyboard shortcuts (Escape closes modal/menu; Tab traps focus in modal)
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (modalBackdrop && !modalBackdrop.hidden) {
        closeProjectModal();
        return;
      }
      if (mobileNav && !mobileNav.hidden) {
        setMobileMenu(false);
        if (menuToggle) menuToggle.focus();
      }
    }

    if (event.key === 'Tab' && modalBackdrop && !modalBackdrop.hidden && modalDialog) {
      const focusable = Array.from(
        modalDialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === modalDialog)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* ========================================================================
     Copy Email & Copy Citation Actions
     ======================================================================== */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const emailAddressEl = document.getElementById('emailAddress');

  if (copyEmailBtn && emailAddressEl) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = emailAddressEl.textContent.trim();
      const ok = await copyText(email);
      if (ok) {
        showToast('Email address copied to clipboard');
      } else {
        showToast('Unable to copy automatically — please copy sairoopeswara7@gmail.com');
      }
    });
  }

  document.querySelectorAll('.copy-citation-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const citation = btn.getAttribute('data-citation') || '';
      const ok = await copyText(citation);
      if (ok) {
        showToast('IEEE citation copied to clipboard');
      } else {
        showToast('Unable to copy citation automatically');
      }
    });
  });

  /* ========================================================================
     Contact Form Validation & Honest Web3Forms Submission
     ======================================================================== */
  const contactForm = document.getElementById('contactForm');
  const accessKeyInput = contactForm ? contactForm.querySelector('input[name="access_key"]') : null;
  const fromNameInput = contactForm ? contactForm.querySelector('input[name="from_name"]') : null;
  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const subjectInput = document.getElementById('contactSubject');
  const messageInput = document.getElementById('contactMessage');
  const botcheckInput = document.getElementById('botcheck');
  const submitBtn = document.getElementById('submitBtn');
  const formStatus = document.getElementById('formStatus');
  const messageCharCount = document.getElementById('messageCharCount');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const subjectError = document.getElementById('subjectError');
  const messageError = document.getElementById('messageError');

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const SUBMIT_COOLDOWN_MS = 10000;
  let lastSubmittedAt = 0;

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    errorEl.textContent = message;
    if (message) {
      inputEl.setAttribute('aria-invalid', 'true');
    } else {
      inputEl.removeAttribute('aria-invalid');
    }
  }

  function validateForm() {
    let valid = true;
    const nameVal = (nameInput?.value || '').trim();
    const emailVal = (emailInput?.value || '').trim();
    const subjectVal = (subjectInput?.value || '').trim();
    const messageVal = (messageInput?.value || '').trim();

    if (nameVal.length < 2) {
      setFieldError(nameInput, nameError, 'Please enter your name (at least 2 characters).');
      valid = false;
    } else {
      setFieldError(nameInput, nameError, '');
    }

    if (!EMAIL_REGEX.test(emailVal)) {
      setFieldError(emailInput, emailError, 'Please enter a valid email address.');
      valid = false;
    } else {
      setFieldError(emailInput, emailError, '');
    }

    if (subjectVal.length < 3) {
      setFieldError(subjectInput, subjectError, 'Please include a short subject (at least 3 characters).');
      valid = false;
    } else {
      setFieldError(subjectInput, subjectError, '');
    }

    if (messageVal.length < 10) {
      setFieldError(messageInput, messageError, 'Please write a message of at least 10 characters.');
      valid = false;
    } else {
      setFieldError(messageInput, messageError, '');
    }

    return valid;
  }

  function renderFormStatus(kind, message, includeMailtoFallback) {
    if (!formStatus) return;
    formStatus.hidden = false;
    formStatus.className = `form-status ${kind}`;
    formStatus.replaceChildren();

    const textNode = document.createTextNode(message);
    formStatus.appendChild(textNode);

    if (includeMailtoFallback) {
      formStatus.appendChild(document.createTextNode(' '));
      const subjectParam = encodeURIComponent((subjectInput?.value || 'Portfolio Inquiry').trim());
      const bodyParam = encodeURIComponent((messageInput?.value || '').trim());
      const mailto = document.createElement('a');
      mailto.href = `mailto:sairoopeswara7@gmail.com?subject=${subjectParam}&body=${bodyParam}`;
      mailto.textContent = 'Send via your email client instead.';
      formStatus.appendChild(mailto);
    }
  }

  if (messageInput && messageCharCount) {
    const updateCount = () => {
      messageCharCount.textContent = `${messageInput.value.length} / 2000`;
    };
    messageInput.addEventListener('input', updateCount);
    updateCount();
  }

  [
    [nameInput, nameError],
    [emailInput, emailError],
    [subjectInput, subjectError],
    [messageInput, messageError]
  ].forEach(([inputEl, errorEl]) => {
    if (!inputEl) return;
    inputEl.addEventListener('input', () => {
      if (inputEl.getAttribute('aria-invalid') === 'true') {
        setFieldError(inputEl, errorEl, '');
      }
    });
  });

  if (contactForm && submitBtn) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      if (formStatus) formStatus.hidden = true;

      // Honeypot check: quietly ignore automated bot submissions
      if (botcheckInput && botcheckInput.checked) {
        return;
      }

      if (!validateForm()) {
        const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid && typeof firstInvalid.focus === 'function') {
          firstInvalid.focus();
        }
        return;
      }

      const now = Date.now();
      if (now - lastSubmittedAt < SUBMIT_COOLDOWN_MS) {
        renderFormStatus('error', 'Please wait a few seconds before sending another message.', false);
        return;
      }

      submitBtn.classList.add('loading');
      submitBtn.disabled = true;

      try {
        const payload = {
          access_key: accessKeyInput ? accessKeyInput.value.trim() : '',
          from_name: fromNameInput ? fromNameInput.value.trim() : 'VRSR Developer Portfolio',
          name: nameInput.value.trim(),
          email: emailInput.value.trim(),
          subject: subjectInput.value.trim(),
          message: messageInput.value.trim(),
          botcheck: false
        };

        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: JSON.stringify(payload),
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          }
        });

        let data = null;
        try {
          data = await response.json();
        } catch (_parseErr) {
          data = null;
        }

        if (response.ok && data && data.success === true) {
          lastSubmittedAt = Date.now();
          contactForm.reset();
          if (messageCharCount) messageCharCount.textContent = '0 / 2000';
          renderFormStatus('success', 'Thank you — your message was sent to sairoopeswara7@gmail.com.', false);
          showToast('Message sent successfully');
        } else {
          const detail =
            data && typeof data.message === 'string' && data.message.trim()
              ? data.message.trim()
              : 'Form submission could not be delivered by Web3Forms.';
          renderFormStatus('error', `${detail} You can still reach me directly:`, true);
          showToast('Form submission failed');
        }
      } catch (_networkErr) {
        renderFormStatus(
          'error',
          'Could not reach the Web3Forms endpoint (offline or blocked network).',
          true
        );
        showToast('Network error — use direct email fallback');
      } finally {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
      }
    });
  }

  /* ========================================================================
     Scroll-to-Top Button
     ======================================================================== */
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    const toggleScrollBtn = () => {
      const shouldShow = window.scrollY > 420;
      const changed = scrollTopBtn.classList.contains('visible') !== shouldShow;
      scrollTopBtn.classList.toggle('visible', shouldShow);
      if (changed && window.vrsrLiquidGlass && typeof window.vrsrLiquidGlass.refreshAll === 'function') {
        window.vrsrLiquidGlass.refreshAll();
      }
    };
    window.addEventListener('scroll', toggleScrollBtn, { passive: true });
    toggleScrollBtn();

    scrollTopBtn.addEventListener('click', () => {
      const reduced =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });
  }

  /* ========================================================================
     Progressive Section Reveal (Respects prefers-reduced-motion; Never Blank)
     ======================================================================== */
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealEls = Array.from(document.querySelectorAll('.reveal'));
    document.documentElement.classList.add('js-reveal');

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
            if (window.vrsrLiquidGlass && typeof window.vrsrLiquidGlass.refreshAll === 'function') {
              window.setTimeout(() => window.vrsrLiquidGlass.refreshAll(), 440);
            }
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('is-visible');
      } else {
        revealObserver.observe(el);
      }
    });
  }
})();
