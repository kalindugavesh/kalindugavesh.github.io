'use strict';

(() => {
  /* ------------------------------------------------------------
     1. Secure Email Assembly (Anti-Scraping Protection)
     Assembles kalinduga@gmail.com dynamically at runtime
     ------------------------------------------------------------ */
  const EMAIL_CODES = [
    107, 97, 108, 105, 110, 100, 117, 103, 97, 64,
    103, 109, 97, 105, 108, 46, 99, 111, 109
  ];

  function getEmailAddress() {
    return String.fromCharCode(...EMAIL_CODES);
  }

  function openEmailClient(subject = '', body = '') {
    const email = getEmailAddress();
    const params = [];
    if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
    if (body) params.push(`body=${encodeURIComponent(body)}`);
    const query = params.length > 0 ? `?${params.join('&')}` : '';
    const mailtoUrl = `mailto:${email}${query}`;

    const tempLink = document.createElement('a');
    tempLink.href = mailtoUrl;
    tempLink.style.display = 'none';
    document.body.appendChild(tempLink);
    tempLink.click();
    document.body.removeChild(tempLink);
  }

  /* ------------------------------------------------------------
     2. Toast Notification Helper (XSS-safe textContent)
     ------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3400);
  }

  /* ------------------------------------------------------------
     3. Theme Toggle (Dark / Light)
     ------------------------------------------------------------ */
  const themeToggle = document.getElementById('theme-toggle');
  const rootEl = document.documentElement;

  function applyTheme(theme) {
    const valid = theme === 'light' ? 'light' : 'dark';
    rootEl.setAttribute('data-theme', valid);
    try {
      localStorage.setItem('kg-portfolio-theme', valid);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  try {
    const savedTheme = localStorage.getItem('kg-portfolio-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      applyTheme(savedTheme);
    }
  } catch {
    // Default dark theme remains active
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = rootEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
    });
  }

  /* ------------------------------------------------------------
     4. Mobile Menu & Contact Tab Email Loader
     ------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const navLinksList = document.getElementById('nav-links');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function closeMobileMenu() {
    if (!navLinksList || !menuToggle) return;
    navLinksList.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (menuToggle && navLinksList) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinksList.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // Contact Tab & Hire Me Buttons: directly load/launch email (kalinduga@gmail.com)
  const contactTab = document.getElementById('contact-tab');
  const heroContactBtn = document.getElementById('hero-contact-btn');
  const hireMeBtn = document.getElementById('hire-me-btn');
  const copyEmailBtn = document.getElementById('copy-email-btn');

  function handleContactTrigger(event) {
    event.preventDefault();
    const email = getEmailAddress();
    showToast(`Opening email for ${email}`);
    openEmailClient('Hiring / Collaboration Inquiry — Kalindu Gavesh');
  }

  if (contactTab) {
    contactTab.addEventListener('click', handleContactTrigger);
  }
  if (heroContactBtn) {
    heroContactBtn.addEventListener('click', handleContactTrigger);
  }
  if (hireMeBtn) {
    hireMeBtn.addEventListener('click', handleContactTrigger);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = getEmailAddress();
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  /* ------------------------------------------------------------
     6. Skills Category Filter
     ------------------------------------------------------------ */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const skillCards = Array.from(document.querySelectorAll('.skill-card'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.getAttribute('data-filter') || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      skillCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const show = selected === 'all' || category === selected;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ------------------------------------------------------------
     7. Research Model Benchmark Interactive Switcher & Citation
     ------------------------------------------------------------ */
  const MODEL_DATA = {
    rf: { auc: 0.7830, precision: 0.6952, f1: 0.6785, recall: 0.6696 },
    lr: { auc: 0.7576, precision: 0.6230, f1: 0.6200, recall: 0.6174 }
  };

  function renderBenchmarks(modelKey) {
    const metrics = MODEL_DATA[modelKey] || MODEL_DATA.rf;
    const mapping = [
      ['auc', metrics.auc],
      ['precision', metrics.precision],
      ['f1', metrics.f1],
      ['recall', metrics.recall]
    ];

    mapping.forEach(([key, val]) => {
      const valEl = document.getElementById(`val-${key}`);
      const barEl = document.getElementById(`bar-${key}`);
      if (valEl) valEl.textContent = val.toFixed(4);
      if (barEl) barEl.style.width = `${Math.round(val * 100)}%`;
    });
  }

  const modelBtns = Array.from(document.querySelectorAll('.model-btn'));
  modelBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const model = btn.getAttribute('data-model') || 'rf';
      modelBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderBenchmarks(model);
    });
  });

  const copyCitationBtn = document.getElementById('copy-citation-btn');
  if (copyCitationBtn) {
    copyCitationBtn.addEventListener('click', async () => {
      const citation =
        'Rathnayake, R.M.K.G.M., & Rathnamalala, R.I.B.J.S. (2026). ' +
        'Predictive Analysis of FIFA World Cup Using Machine Learning. ' +
        'Zenodo. https://doi.org/10.5281/zenodo.20524654';
      try {
        await navigator.clipboard.writeText(citation);
        showToast('Paper citation copied to clipboard');
      } catch {
        showToast('DOI: https://doi.org/10.5281/zenodo.20524654');
      }
    });
  }

  /* ------------------------------------------------------------
     8. Scroll-Spy Navigation & Reveal Animations
     ------------------------------------------------------------ */
  const headerEl = document.getElementById('site-header');
  const sections = Array.from(document.querySelectorAll('main > section[id]'));

  function updateScrollSpy() {
    if (headerEl) {
      headerEl.classList.toggle('scrolled', window.scrollY > 20);
    }

    const scrollPos = window.scrollY + 140;
    let currentId = 'home';
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('data-section') === currentId;
      link.classList.toggle('active', isMatch);
    });
  }

  window.addEventListener('scroll', updateScrollSpy, { passive: true });
  updateScrollSpy();

  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* ------------------------------------------------------------
     9. Subtle Ambient Data-Node Canvas (Respects Reduced Motion)
     ------------------------------------------------------------ */
  function initAmbientCanvas() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const NODE_COUNT = 34;
    const nodes = [];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    for (let i = 0; i < NODE_COUNT; i += 1) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 1.8 + 1
      });
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const isLight = rootEl.getAttribute('data-theme') === 'light';
      const dotColor = isLight ? 'rgba(15, 23, 42, 0.25)' : 'rgba(56, 189, 248, 0.45)';
      const lineColor = isLight ? 'rgba(15, 23, 42, 0.08)' : 'rgba(125, 211, 252, 0.16)';

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j += 1) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      window.requestAnimationFrame(draw);
    }

    window.requestAnimationFrame(draw);
  }

  /* ------------------------------------------------------------
     19. December Snowfall Effect (automatic, December only)
     ------------------------------------------------------------ */
  function initSnowfall() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = document.getElementById('snow-canvas');
    if (prefersReduced || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Only runs during December (month index 11)
    if (new Date().getMonth() !== 11) return;

    let width = 0;
    let height = 0;
    let rafId = null;
    let flakes = [];
    let wind = 0;
    let tick = 0;

    function flakeCount() {
      return Math.min(140, Math.round((window.innerWidth * window.innerHeight) / 11000));
    }

    function makeFlake(randomY) {
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10,
        r: Math.random() * 2.6 + 0.8,
        speed: Math.random() * 0.9 + 0.5,
        drift: Math.random() * Math.PI * 2,
        sway: Math.random() * 0.8 + 0.2,
        alpha: Math.random() * 0.5 + 0.4
      };
    }

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const target = flakeCount();
      while (flakes.length < target) flakes.push(makeFlake(true));
      if (flakes.length > target) flakes.length = target;
    }

    function frame() {
      ctx.clearRect(0, 0, width, height);
      tick += 0.01;
      wind = Math.sin(tick * 0.6) * 0.5;
      const isLight = rootEl.getAttribute('data-theme') === 'light';
      const rgb = isLight ? '100, 160, 220' : '255, 255, 255';

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.speed;
        f.drift += 0.02;
        f.x += Math.sin(f.drift) * f.sway + wind;

        if (f.y > height + 10 || f.x < -20 || f.x > width + 20) {
          flakes[i] = makeFlake(false);
          if (f.y <= height + 10) flakes[i].y = Math.random() * height;
          continue;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${f.alpha})`;
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(frame);
    }

    function start() {
      resize();
      canvas.classList.add('active');
      if (rafId === null) rafId = window.requestAnimationFrame(frame);
    }

    window.addEventListener('resize', resize, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId !== null) window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (rafId === null) {
        rafId = window.requestAnimationFrame(frame);
      }
    });

    start();
  }

  /* ------------------------------------------------------------
     11. Merry Christmas Greeting (December, first visit only)
     ------------------------------------------------------------ */
  function initChristmasSplash() {
    const splash = document.getElementById('xmas-splash');
    if (!splash) return;
    if (new Date().getMonth() !== 11) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const SEEN_KEY = 'kg-portfolio-xmas-seen';
    try {
      if (localStorage.getItem(SEEN_KEY) === '1') return;
      localStorage.setItem(SEEN_KEY, '1');
    } catch {
      // Storage unavailable: still show once for this page load
    }

    splash.hidden = false;
    document.body.style.overflow = 'hidden';

    let closed = false;
    function closeSplash() {
      if (closed) return;
      closed = true;
      splash.classList.add('is-leaving');
      document.body.style.overflow = '';
      setTimeout(() => {
        splash.remove();
      }, 800);
    }

    splash.addEventListener('click', closeSplash);
    setTimeout(closeSplash, 3200);
  }

  /* ------------------------------------------------------------
     12. Initialize on DOM Ready
     ------------------------------------------------------------ */
  renderBenchmarks('rf');
  initAmbientCanvas();
  initSnowfall();
  initChristmasSplash();

  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
