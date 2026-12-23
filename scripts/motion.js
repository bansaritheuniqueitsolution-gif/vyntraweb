/* ==========================================================================
   VYNTRA CREATIVE STUDIO — 60fps Bespoke Animation & Interaction Engine
   Zero external runtime dependencies. Respects prefers-reduced-motion.
   ========================================================================== */

(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  const setLocked = (locked) => {
    document.body.classList.toggle('is-locked', locked);
    document.documentElement.classList.toggle('is-locked', locked);
  };

  /* ------------------------------------------------------------------------
     1. DATA MODELS (Services, Case Studies, Showreel Scenes)
     ------------------------------------------------------------------------ */
  const SERVICES_DATA = [
    {
      badge: '01 / DESIGNING',
      counter: '01 / 10',
      heading: 'Editorial Graphic & UI Systems',
      copy: 'Sharp typography, modular design libraries, packaging, and tactile print assets built to stay unmistakable across every screen and surface.',
      metric: 'Avg. Turnaround: 5–10 Days',
      chip: 'Designing'
    },
    {
      badge: '02 / CONTENT',
      counter: '02 / 10',
      heading: 'Storytelling That Stops the Scroll',
      copy: 'Art-directed photography, crisp copywriting, editorial moodboards, and campaign concepts engineered to spark emotion and drive clicks.',
      metric: 'Avg. Engagement Lift: +3.6×',
      chip: 'Content'
    },
    {
      badge: '03 / VIDEO',
      counter: '03 / 10',
      heading: 'Cinema, Reels & Motion Design',
      copy: 'High-craft launch films, snappy vertical reels, 3D/2D motion systems, and sound-designed cuts engineered for retention in the first second.',
      metric: 'Retention Boost: +64% Avg.',
      chip: 'Video'
    },
    {
      badge: '04 / BRANDING',
      counter: '04 / 10',
      heading: 'Unmistakable Brand Worlds',
      copy: 'Positioning strategy, bespoke wordmarks, color architecture, and comprehensive brand manuals that turn emerging companies into icons.',
      metric: 'Full Identity: 3–5 Weeks',
      chip: 'Branding'
    },
    {
      badge: '05 / SOCIAL MEDIA',
      counter: '05 / 10',
      heading: 'Marketing & Daily Management',
      copy: 'Always-on calendars, community growth, creator partnerships, and performance ad campaigns managed end-to-end with transparent reporting.',
      metric: 'Avg. Client Growth: 4.8× Reach',
      chip: 'Social Media'
    },
    {
      badge: '06 / WEB DEVELOPMENT',
      counter: '06 / 10',
      heading: 'Motion-Rich Custom Websites',
      copy: 'Responsive, SEO-ready, blazingly fast digital flagships and e-commerce builds packed with purposeful micro-interactions and zero bloat.',
      metric: 'Performance Target: 98+ Score',
      chip: 'Website Development'
    },
    {
      badge: '07 / PERFORMANCE MARKETING',
      counter: '07 / 10',
      heading: 'High-ROI Meta & Google Ads',
      copy: 'Full-funnel paid campaigns paired with rapid creative testing, audience retargeting, and clear ROAS reporting that drives qualified revenue.',
      metric: 'Avg. Client ROAS: 4.6×',
      chip: 'Performance Marketing'
    },
    {
      badge: '08 / SEO & GROWTH',
      counter: '08 / 10',
      heading: 'Compounding Organic Visibility',
      copy: 'Technical site audits, local search dominance, high-intent content clusters, and live conversion analytics built to keep inbound leads growing.',
      metric: 'Organic Lift: +2.9× in 6 Mos',
      chip: 'SEO & Growth'
    },
    {
      badge: '09 / E-COMMERCE',
      counter: '09 / 10',
      heading: 'Conversion-Ready Storefronts',
      copy: 'Bespoke Shopify builds, product drop landing pages, frictionless checkout UX, and automated retention flows engineered to lift average order value.',
      metric: 'Conversion Lift: +42% Avg.',
      chip: 'E-Commerce'
    },
    {
      badge: '10 / PHOTOGRAPHY',
      counter: '10 / 10',
      heading: 'Editorial Shoots & Art Direction',
      copy: 'Studio-lit product photography, lifestyle lookbooks, set styling, and retouching crafted so your site, ads, and socials share one cohesive signature.',
      metric: 'Full Shoot Delivery: 7 Days',
      chip: 'Photography'
    }
  ];

  const CASES_DATA = {
    'maison-velour': {
      category: 'Branding · Packaging Design',
      title: 'Maison Velour',
      image: 'assets/work-branding.jpg',
      serviceChip: 'Branding',
      stats: [
        { value: '+210%', label: 'Launch Revenue' },
        { value: '48h', label: 'First Drop Sold Out' },
        { value: '18', label: 'Brand Assets Built' }
      ],
      challenge: 'Maison Velour needed a luxury identity capable of commanding shelf presence beside legacy perfume houses while feeling distinctly modern for a digital-first audience.',
      approach: 'We crafted a deep oxblood and blind-embossed bone packaging system, paired with directional macro photography and tactile digital unboxing reels.',
      tags: ['Brand Strategy', 'Logo Wordmark', 'Packaging', 'Art Direction', 'Guidelines']
    },
    'nocturne-film': {
      category: 'Video Production · Motion',
      title: 'Nocturne Cinema Campaign',
      image: 'assets/work-video.jpg',
      serviceChip: 'Video',
      stats: [
        { value: '4.2M', label: 'Organic Views' },
        { value: '68%', label: 'Avg. Watch-Through' },
        { value: '24', label: 'Vertical Reels Cut' }
      ],
      challenge: 'The brand had a flagship product ready for release but lacked cinematic video storytelling to cut through noisy social feeds.',
      approach: 'Our directors lit a moody tungsten-and-burgundy soundstage, capturing one hero commercial alongside modular cuts tailored for Instagram, YouTube Shorts, and paid ads.',
      tags: ['Commercial Film', 'Reels Production', 'Color Grading', 'Motion Graphics', 'Sound Design']
    },
    'kinetik-flagship': {
      category: 'Website Development · UI/UX',
      title: 'Aurelia Digital Flagship',
      image: 'assets/work-web.jpg',
      serviceChip: 'Website Development',
      stats: [
        { value: '3.2×', label: 'Lead Conversion' },
        { value: '99', label: 'Lighthouse Score' },
        { value: '0.6s', label: 'First Paint Speed' }
      ],
      challenge: 'Aurelia’s legacy template site felt slow and generic, failing to reflect the craftsmanship of their premium product suite.',
      approach: 'We designed and engineered a bespoke editorial interface with silky scroll-linked choreography, instant filtering, and frictionless inquiry flows.',
      tags: ['UI / UX Design', 'Custom Frontend', 'Motion System', 'SEO Setup', 'Analytics']
    },
    'solis-social': {
      category: 'Content · Social Management',
      title: 'Solis Collective',
      image: 'assets/work-social.jpg',
      serviceChip: 'Social Media',
      stats: [
        { value: '5.4×', label: 'Paid Social ROAS' },
        { value: '+84K', label: 'New Followers' },
        { value: '90d', label: 'Campaign Window' }
      ],
      challenge: 'Inconsistent posting and mismatched aesthetics kept Solis from building a cohesive community or efficient ad funnel.',
      approach: 'Vyntra took over creative direction, shot monthly editorial content batches, built an always-on reel calendar, and scaled top performers with Meta ads.',
      tags: ['Monthly Calendar', 'Editorial Shoots', 'Community Mgmt', 'Paid Social', 'Reporting']
    },
    'atelier-print': {
      category: 'Designing · Print & Collateral',
      title: 'Atelier Editions',
      image: 'assets/work-design.jpg',
      serviceChip: 'Designing',
      stats: [
        { value: '12', label: 'Print Artifacts' },
        { value: '100%', label: 'Custom Typography' },
        { value: '4×', label: 'Press Pickups' }
      ],
      challenge: 'An independent architecture collective wanted printed monographs and presentation decks worthy of their flagship exhibitions.',
      approach: 'We paired uncoated cotton stocks, deep burgundy foil debossing, and disciplined Swiss-editorial grids for timeless tactile impact.',
      tags: ['Editorial Layout', 'Stationery Suite', 'Print Production', 'Pitch Decks']
    },
    'vyntra-lab': {
      category: 'Branding · Video · Web',
      title: 'Obsidian Object Lab',
      image: 'assets/hero-sculpture.jpg',
      serviceChip: 'Branding',
      stats: [
        { value: '14K', label: 'Waitlist Signups' },
        { value: '100%', label: 'Unified System' },
        { value: '6 wk', label: 'Concept to Launch' }
      ],
      challenge: 'Launching a sculptural homeware brand demanded an unforgettable teaser world combining motion, identity, and an atmospheric drop site.',
      approach: 'We created an integrated liquid-glass visual system carried seamlessly from 3D teaser loops to social launch strips and a custom web reveal.',
      tags: ['3D Art Direction', 'Identity System', 'Teaser Reels', 'Launch Website']
    }
  };

  const REEL_SCENES = [
    { label: '01 / 05 · BRAND WORLDS', title: 'Sculptural Visual Systems' },
    { label: '02 / 05 · BRANDING', title: 'Luxury Identity & Packaging' },
    { label: '03 / 05 · VIDEO', title: 'Commercial Film & Reels' },
    { label: '04 / 05 · CONTENT & DIRECTION', title: 'Editorial Storyboards & Shoots' },
    { label: '05 / 05 · WEB DEVELOPMENT', title: 'Fluid Interactive Flagships' }
  ];

  /* ------------------------------------------------------------------------
     2. PRELOADER CURTAIN
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  const preloaderFill = document.getElementById('preloader-logo-fill');
  const preloaderBar = document.getElementById('preloader-bar-fill');
  const preloaderCount = document.getElementById('preloader-count');

  const triggerHeroEntrance = () => {
    document.querySelectorAll('.hero .split-line').forEach((line) => line.classList.add('is-visible'));
    document.querySelectorAll('[data-hero-reveal]').forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'translate3d(0, 0, 0)';
    });
  };

  document.querySelectorAll('[data-hero-reveal]').forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translate3d(0, 22px, 0)';
    el.style.transition = 'opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1), transform 0.95s cubic-bezier(0.16, 1, 0.3, 1)';
  });

  if (preloader && !prefersReduced) {
    const duration = 900;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const progress = Math.round(eased * 100);

      preloaderFill.style.clipPath = `inset(0 ${100 - progress}% 0 0)`;
      preloaderBar.style.width = `${progress}%`;
      preloaderCount.textContent = `${String(progress).padStart(2, '0')}%`;

      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          preloader.classList.add('is-exit');
          setLocked(false);
          setTimeout(triggerHeroEntrance, 180);
        }, 160);
      }
    };
    requestAnimationFrame(tick);
  } else {
    if (preloader) preloader.style.display = 'none';
    setLocked(false);
    triggerHeroEntrance();
  }

  /* ------------------------------------------------------------------------
     3. HERO INTERACTIVE FLUID SILK CANVAS (60fps, Zero Dependencies)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('hero-canvas');
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let mouseX = 0.5;
    let mouseY = 0.45;
    let smoothX = 0.5;
    let smoothY = 0.45;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    window.addEventListener('pointermove', (e) => {
      mouseX = e.clientX / Math.max(window.innerWidth, 1);
      mouseY = e.clientY / Math.max(window.innerHeight, 1);
    }, { passive: true });

    const blobs = [
      { cx: 0.72, cy: 0.36, rx: 0.44, ry: 0.48, speed: 0.00052, phase: 0.4, color: 'rgba(138, 44, 59, 0.48)' },
      { cx: 0.22, cy: 0.72, rx: 0.38, ry: 0.42, speed: 0.00040, phase: 2.1, color: 'rgba(90, 27, 38, 0.52)' },
      { cx: 0.56, cy: 0.58, rx: 0.28, ry: 0.30, speed: 0.00068, phase: 4.0, color: 'rgba(212, 174, 137, 0.14)' },
      { cx: 0.86, cy: 0.78, rx: 0.32, ry: 0.34, speed: 0.00036, phase: 5.2, color: 'rgba(227, 217, 207, 0.08)' }
    ];

    const render = (time) => {
      smoothX += (mouseX - smoothX) * 0.045;
      smoothY += (mouseY - smoothY) * 0.045;

      ctx.clearRect(0, 0, w, h);

      blobs.forEach((b, i) => {
        const ox = Math.sin(time * b.speed + b.phase) * 0.08 + (smoothX - 0.5) * (0.08 + i * 0.02);
        const oy = Math.cos(time * b.speed * 1.15 + b.phase) * 0.07 + (smoothY - 0.5) * (0.06 + i * 0.02);
        const x = (b.cx + ox) * w;
        const y = (b.cy + oy) * h;
        const r = Math.max(w * b.rx, h * b.ry);

        const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, b.color);
        grad.addColorStop(0.55, b.color.replace(/[\d.]+\)$/, '0.08)'));
        grad.addColorStop(1, 'rgba(45, 14, 19, 0)');

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      });

      ctx.save();
      ctx.strokeStyle = 'rgba(227, 217, 207, 0.05)';
      ctx.lineWidth = 1;
      for (let line = 0; line < 3; line++) {
        ctx.beginPath();
        const baseY = h * (0.34 + line * 0.22);
        for (let x = 0; x <= w; x += 28) {
          const wave =
            Math.sin(x * 0.004 + time * 0.00048 + line * 1.6) * (26 + line * 8) +
            Math.cos(x * 0.002 - time * 0.0003) * 16 +
            (smoothY - 0.5) * 40;
          if (x === 0) ctx.moveTo(x, baseY + wave);
          else ctx.lineTo(x, baseY + wave);
        }
        ctx.stroke();
      }
      ctx.restore();

      requestAnimationFrame(render);
    };
    requestAnimationFrame(render);
  }

  /* ------------------------------------------------------------------------
     4. CUSTOM MAGNETIC CURSOR & MAGNETIC BUTTONS
     ------------------------------------------------------------------------ */
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  const cursorLabel = document.getElementById('cursor-label');

  if (isFinePointer && dot && ring && !prefersReduced) {
    document.body.classList.add('has-custom-cursor');
    let tx = -100;
    let ty = -100;
    let rx = -100;
    let ry = -100;

    window.addEventListener('pointermove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
      dot.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;

      const overField = e.target.closest('input, textarea, select');
      dot.classList.toggle('is-hidden', Boolean(overField));
      ring.classList.toggle('is-hidden', Boolean(overField));
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    });

    const loopCursor = () => {
      rx += (tx - rx) * 0.15;
      ry += (ty - ry) * 0.15;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(loopCursor);
    };
    requestAnimationFrame(loopCursor);

    document.querySelectorAll('a, button, [data-cursor], .reel-modal__bar').forEach((el) => {
      el.addEventListener('pointerenter', () => {
        const label = el.getAttribute('data-cursor');
        if (label) {
          cursorLabel.textContent = label;
          ring.classList.add('is-labeled');
          ring.classList.remove('is-hovering');
        } else {
          ring.classList.add('is-hovering');
          ring.classList.remove('is-labeled');
        }
      });
      el.addEventListener('pointerleave', () => {
        ring.classList.remove('is-hovering', 'is-labeled');
      });
    });

    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const y = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. SCROLL PROGRESS, HEADER STATE, PARALLAX, MANIFESTO & PROCESS SPINE
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  const manifestoWords = Array.from(document.querySelectorAll('.manifesto__word'));
  const manifestoSection = document.getElementById('manifesto');
  const lightSections = Array.from(document.querySelectorAll('.section-cream, .advantage-section'));
  const processGrid = document.getElementById('process-grid');
  const processSpineFill = document.getElementById('process-spine-fill');
  const processSteps = Array.from(document.querySelectorAll('.process-step'));
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
  const navLinks = Array.from(document.querySelectorAll('.header-nav__link'));
  const trackedSections = ['hero', 'manifesto', 'services', 'work', 'pricing', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let lastScrollY = window.scrollY;
  let scrollVelocity = 0;

  const onScroll = () => {
    const sy = window.scrollY;
    scrollVelocity = Math.max(-45, Math.min(45, sy - lastScrollY));
    lastScrollY = sy;

    if (header) {
      header.classList.toggle('is-scrolled', sy > 48);
      const headerMid = 44;
      const onLight = lightSections.some((sec) => {
        const r = sec.getBoundingClientRect();
        return r.top <= headerMid && r.bottom >= headerMid;
      });
      header.classList.toggle('is-on-light', onLight);
    }

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && maxScroll > 0) {
      progressBar.style.width = `${(sy / maxScroll) * 100}%`;
    }

    if (!prefersReduced) {
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax') || '0.12');
        if (el.classList.contains('hero__bg-full')) {
          el.style.transform = `translate3d(0, ${sy * speed}px, 0)`;
        } else {
          el.style.transform = `translate3d(0, calc(-48% + ${sy * speed}px), 0)`;
        }
      });
    }

    if (manifestoSection && manifestoWords.length) {
      const rect = manifestoSection.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.14;
      const raw = (start - rect.top) / (start - end + rect.height * 0.3);
      const pct = Math.max(0, Math.min(1, raw));
      const litCount = Math.floor(pct * (manifestoWords.length + 2));

      manifestoWords.forEach((word, idx) => {
        word.classList.toggle('is-lit', idx < litCount);
      });
    }

    if (processGrid && processSpineFill) {
      const rect = processGrid.getBoundingClientRect();
      const vh = window.innerHeight;
      const pct = Math.max(0, Math.min(1, (vh * 0.82 - rect.top) / (rect.height + vh * 0.16)));
      processSpineFill.style.width = `${pct * 100}%`;
      processSteps.forEach((step, idx) => {
        step.classList.toggle('is-active', pct >= idx * 0.25 || idx === 0);
      });
    }

    if (document.getElementById('hero')) {
      let currentId = 'top';
      trackedSections.forEach((sec) => {
        if (sec.getBoundingClientRect().top <= window.innerHeight * 0.38) {
          currentId = sec.id === 'hero' ? 'top' : sec.id;
        }
      });
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
      });
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     6. VELOCITY-REACTIVE INFINITE MARQUEE
     ------------------------------------------------------------------------ */
  const marqueeTrack = document.getElementById('marquee-track');
  if (marqueeTrack && !prefersReduced) {
    let offset = 0;
    let boost = 0;

    const stepMarquee = () => {
      boost += (scrollVelocity * 0.08 - boost) * 0.12;
      scrollVelocity *= 0.88;
      offset -= (0.68 + Math.abs(boost));
      const half = marqueeTrack.scrollWidth / 2;
      if (half > 0 && Math.abs(offset) >= half) offset += half;
      marqueeTrack.style.transform = `translate3d(${offset}px, 0, 0)`;
      requestAnimationFrame(stepMarquee);
    };
    requestAnimationFrame(stepMarquee);
  }

  /* ------------------------------------------------------------------------
     7. INTERSECTION OBSERVER — REVEALS & KPI COUNTERS
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -36px 0px' });

  document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

  const countObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.getAttribute('data-count'));
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      const dur = 1400;
      const start = performance.now();

      const anim = (now) => {
        const t = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (t < 1) requestAnimationFrame(anim);
        else el.textContent = target.toFixed(decimals);
      };
      requestAnimationFrame(anim);
      obs.unobserve(el);
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('[data-count]').forEach((el) => countObserver.observe(el));

  /* ------------------------------------------------------------------------
     8. INTERACTIVE 6-SERVICE SHOWCASE
     ------------------------------------------------------------------------ */
  const serviceRows = Array.from(document.querySelectorAll('.service-row'));
  const previewImgs = Array.from(document.querySelectorAll('[data-preview-img]'));
  const previewBadge = document.getElementById('preview-badge');
  const previewCounter = document.getElementById('preview-counter');
  const previewProgressFill = document.getElementById('preview-progress-fill');
  const previewHeading = document.getElementById('preview-heading');
  const previewCopy = document.getElementById('preview-copy');
  const previewMetric = document.getElementById('preview-metric');
  const previewCta = document.getElementById('preview-cta');

  const activateService = (idx) => {
    const data = SERVICES_DATA[idx];
    if (!data) return;
    serviceRows.forEach((row, i) => {
      const active = i === idx;
      row.classList.toggle('is-active', active);
      row.setAttribute('aria-expanded', String(active));
    });
    previewImgs.forEach((img, i) => img.classList.toggle('is-active', i === idx));
    if (previewBadge) previewBadge.textContent = data.badge;
    if (previewCounter) previewCounter.textContent = data.counter;
    if (previewProgressFill) previewProgressFill.style.width = `${((idx + 1) / SERVICES_DATA.length) * 100}%`;
    if (previewHeading) previewHeading.textContent = data.heading;
    if (previewCopy) previewCopy.textContent = data.copy;
    if (previewMetric) previewMetric.textContent = data.metric;
    if (previewCta) previewCta.setAttribute('data-service-target', data.chip);
  };

  serviceRows.forEach((row, idx) => {
    row.addEventListener('click', () => activateService(idx));
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateService(idx);
      }
    });
    row.addEventListener('pointerenter', () => {
      if (isFinePointer) activateService(idx);
    });
  });

  // Footer service quick-jump links
  document.querySelectorAll('[data-jump-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const idx = parseInt(link.getAttribute('data-jump-service') || '0', 10);
      activateService(idx);
    });
  });

  const selectServiceChipAndScroll = (serviceName) => {
    const serviceSelect = document.getElementById('client-service');
    if (serviceSelect && serviceName) {
      const target = serviceName.toLowerCase();
      const map = {
        'performance marketing': 'paid ads',
        'seo & growth': 'seo'
      };
      const matchVal = map[target] || target;
      Array.from(serviceSelect.options).forEach((opt) => {
        if (opt.value.toLowerCase() === matchVal) serviceSelect.value = opt.value;
      });
      const group = serviceSelect.closest('[data-field="service"]');
      if (group) group.classList.remove('has-error');
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (previewCta) {
    previewCta.addEventListener('click', () => {
      selectServiceChipAndScroll(previewCta.getAttribute('data-service-target'));
    });
  }

  // Pricing tier CTA buttons pre-select target investment & scroll to inquiry
  document.querySelectorAll('[data-select-budget]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const budgetVal = btn.getAttribute('data-select-budget');
      const budgetSelect = document.getElementById('client-budget');
      if (budgetSelect && budgetVal) budgetSelect.value = budgetVal;
      const contactEl = document.getElementById('contact');
      if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ------------------------------------------------------------------------
     9. WORK FILTER + 3D TILT & SPOTLIGHT GLOW + CASE STUDY DRAWER
     ------------------------------------------------------------------------ */
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
  const workCards = Array.from(document.querySelectorAll('.work-card'));
  const workCount = document.getElementById('work-count');
  const totalCards = workCards.length;

  const updateStaggerAndCount = (visibleCards) => {
    visibleCards.forEach((card, i) => {
      card.classList.toggle('is-staggered', i % 2 === 1);
    });
    if (workCount) {
      const vStr = String(visibleCards.length).padStart(2, '0');
      const tStr = String(totalCards).padStart(2, '0');
      workCount.textContent = `Showing ${vStr} of ${tStr} ${visibleCards.length === 1 ? 'Project' : 'Projects'}`;
    }
  };

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.getAttribute('data-filter');
      filterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', String(active));
      });

      const visible = [];
      workCards.forEach((card) => {
        const cats = card.getAttribute('data-category') || '';
        const match = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !match);
        if (match) visible.push(card);
      });
      updateStaggerAndCount(visible);
    });
  });

  if (isFinePointer && !prefersReduced) {
    workCards.forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotY = (px - 0.5) * 5;
        const rotX = (0.5 - py) * 4.5;
        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);
        card.style.transform = `perspective(1100px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      });
    });
  }

  // Case Study Drawer
  const drawer = document.getElementById('case-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');
  const drawerInquireBtn = document.getElementById('drawer-inquire-btn');
  let activeCaseChip = 'Branding';
  let lastFocusedEl = null;

  const openCaseDrawer = (caseId) => {
    const data = CASES_DATA[caseId];
    if (!data || !drawer) return;
    lastFocusedEl = document.activeElement;
    activeCaseChip = data.serviceChip;

    document.getElementById('drawer-cat').textContent = data.category;
    document.getElementById('drawer-title').textContent = data.title;
    document.getElementById('drawer-img').src = data.image;
    document.getElementById('drawer-img').alt = data.title;
    document.getElementById('drawer-challenge').textContent = data.challenge;
    document.getElementById('drawer-approach').textContent = data.approach;

    const statsEl = document.getElementById('drawer-stats');
    statsEl.innerHTML = data.stats
      .map((s) => `<div class="case-drawer__stat"><strong>${s.value}</strong><span>${s.label}</span></div>`)
      .join('');

    const tagsEl = document.getElementById('drawer-tags');
    tagsEl.innerHTML = data.tags
      .map((t) => `<span class="service-tag">${t}</span>`)
      .join('');

    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.classList.add('is-open');
    setLocked(true);
    if (drawerClose) drawerClose.focus();
  };

  const closeCaseDrawer = () => {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.classList.remove('is-open');
    setLocked(false);
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
  };

  workCards.forEach((card) => {
    const id = card.getAttribute('data-case');
    card.addEventListener('click', () => openCaseDrawer(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCaseDrawer(id);
      }
    });
  });

  // Partner roster buttons open matching case studies
  document.querySelectorAll('[data-open-case]').forEach((btn) => {
    btn.addEventListener('click', () => openCaseDrawer(btn.getAttribute('data-open-case')));
  });

  if (drawerClose) drawerClose.addEventListener('click', closeCaseDrawer);
  if (backdrop) backdrop.addEventListener('click', closeCaseDrawer);
  if (drawerInquireBtn) {
    drawerInquireBtn.addEventListener('click', () => {
      closeCaseDrawer();
      setTimeout(() => selectServiceChipAndScroll(activeCaseChip), 250);
    });
  }

  /* ------------------------------------------------------------------------
     10. TESTIMONIAL CAROUSEL WITH AUTO PROGRESS & DOT CONTROLS
     ------------------------------------------------------------------------ */
  const slides = Array.from(document.querySelectorAll('.testimonial-slide'));
  const dots = Array.from(document.querySelectorAll('.testimonial-dot'));
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  const counterEl = document.getElementById('testimonial-counter');
  const testProgress = document.getElementById('testimonial-progress-fill');
  let currentSlide = 0;
  let slideStart = performance.now();
  const slideDuration = 6200;
  let testPaused = false;

  const showSlide = (idx) => {
    currentSlide = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === currentSlide));
    dots.forEach((d, i) => {
      const active = i === currentSlide;
      d.classList.toggle('is-active', active);
      d.setAttribute('aria-selected', String(active));
    });
    if (counterEl) counterEl.textContent = `0${currentSlide + 1} / 0${slides.length}`;
    if (testProgress) testProgress.style.width = '0%';
    slideStart = performance.now();
  };

  if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
  dots.forEach((dotEl) => {
    dotEl.addEventListener('click', () => {
      showSlide(parseInt(dotEl.getAttribute('data-slide-to') || '0', 10));
    });
  });

  const stage = document.getElementById('testimonial-stage');
  if (stage) {
    stage.addEventListener('pointerenter', () => { testPaused = true; });
    stage.addEventListener('pointerleave', () => { testPaused = false; slideStart = performance.now(); });
  }

  if (slides.length && testProgress && !prefersReduced) {
    const tickTest = (now) => {
      if (!testPaused) {
        const pct = Math.min((now - slideStart) / slideDuration, 1);
        testProgress.style.width = `${pct * 100}%`;
        if (pct >= 1) showSlide(currentSlide + 1);
      }
      requestAnimationFrame(tickTest);
    };
    requestAnimationFrame(tickTest);
  }

  /* ------------------------------------------------------------------------
     11. INTERACTIVE SHOWREEL LIGHTBOX MODAL (SCRUBBABLE + PAUSABLE)
     ------------------------------------------------------------------------ */
  const reelModal = document.getElementById('reel-modal');
  const reelSlides = Array.from(document.querySelectorAll('.reel-modal__slide'));
  const reelBarItems = Array.from(document.querySelectorAll('.reel-modal__bar'));
  const reelBars = Array.from(document.querySelectorAll('.reel-modal__bar-fill'));
  const reelSceneIndex = document.getElementById('reel-scene-index');
  const reelSceneTitle = document.getElementById('reel-scene-title');
  const reelPauseBtn = document.getElementById('reel-pause-btn');
  const closeReelBtn = document.getElementById('close-reel-btn');

  let reelOpen = false;
  let reelPaused = false;
  let reelIdx = 0;
  let reelElapsed = 0;
  let reelLastTick = 0;
  const reelSceneDur = 3600;
  let reelRaf = null;

  const setReelScene = (idx) => {
    reelIdx = (idx + reelSlides.length) % reelSlides.length;
    reelSlides.forEach((s, i) => s.classList.toggle('is-active', i === reelIdx));
    reelBars.forEach((b, i) => { b.style.width = i < reelIdx ? '100%' : '0%'; });
    if (reelSceneIndex) reelSceneIndex.textContent = REEL_SCENES[reelIdx].label;
    if (reelSceneTitle) reelSceneTitle.textContent = REEL_SCENES[reelIdx].title;
    reelElapsed = 0;
    reelLastTick = performance.now();
  };

  const loopReel = (now) => {
    if (!reelOpen) return;
    if (!reelPaused) {
      reelElapsed += now - reelLastTick;
      const pct = Math.min(reelElapsed / reelSceneDur, 1);
      if (reelBars[reelIdx]) reelBars[reelIdx].style.width = `${pct * 100}%`;
      if (pct >= 1) setReelScene(reelIdx + 1);
    }
    reelLastTick = now;
    reelRaf = requestAnimationFrame(loopReel);
  };

  const toggleReelPause = () => {
    reelPaused = !reelPaused;
    if (reelPauseBtn) {
      reelPauseBtn.textContent = reelPaused ? '▶' : '❚❚';
      reelPauseBtn.setAttribute('aria-label', reelPaused ? 'Resume showreel' : 'Pause showreel');
    }
    reelLastTick = performance.now();
  };

  const openReel = () => {
    if (!reelModal) return;
    lastFocusedEl = document.activeElement;
    reelOpen = true;
    reelPaused = false;
    if (reelPauseBtn) {
      reelPauseBtn.textContent = '❚❚';
      reelPauseBtn.setAttribute('aria-label', 'Pause showreel');
    }
    reelModal.classList.add('is-open');
    reelModal.setAttribute('aria-hidden', 'false');
    setLocked(true);
    setReelScene(0);
    reelRaf = requestAnimationFrame(loopReel);
    if (closeReelBtn) closeReelBtn.focus();
  };

  const closeReel = () => {
    if (!reelModal) return;
    reelOpen = false;
    reelModal.classList.remove('is-open');
    reelModal.setAttribute('aria-hidden', 'true');
    setLocked(false);
    if (reelRaf) cancelAnimationFrame(reelRaf);
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
  };

  reelBarItems.forEach((bar) => {
    const jump = () => setReelScene(parseInt(bar.getAttribute('data-reel-index') || '0', 10));
    bar.addEventListener('click', jump);
    bar.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        jump();
      }
    });
  });

  if (reelPauseBtn) reelPauseBtn.addEventListener('click', toggleReelPause);

  ['open-reel-hero', 'open-reel-poster'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', openReel);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openReel();
        }
      });
    }
  });
  if (closeReelBtn) closeReelBtn.addEventListener('click', closeReel);
  if (reelModal) {
    reelModal.addEventListener('click', (e) => {
      if (e.target === reelModal) closeReel();
    });
  }

  /* ------------------------------------------------------------------------
     12. MOBILE MENU, CLOCK, COPY EMAIL & PROJECT INQUIRY FORM
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeMenu = () => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.classList.remove('is-open');
    mobileMenu.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
    setLocked(false);
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const open = !mobileMenu.classList.contains('is-open');
      menuToggle.classList.toggle('is-open', open);
      mobileMenu.classList.toggle('is-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      mobileMenu.setAttribute('aria-hidden', String(!open));
      setLocked(open);
    });
    mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  }

  // Global keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (reelOpen) closeReel();
      else if (drawer && drawer.classList.contains('is-open')) closeCaseDrawer();
      else if (mobileMenu && mobileMenu.classList.contains('is-open')) closeMenu();
    } else if (reelOpen && e.key === 'ArrowRight') {
      setReelScene(reelIdx + 1);
    } else if (reelOpen && e.key === 'ArrowLeft') {
      setReelScene(reelIdx - 1);
    } else if (reelOpen && e.key === ' ' && document.activeElement.tagName !== 'BUTTON') {
      e.preventDefault();
      toggleReelPause();
    }
  });

  // Live Studio Clock (IST)
  const clockEl = document.getElementById('studio-clock');
  const footerClockEl = document.getElementById('footer-clock');
  if (clockEl || footerClockEl) {
    const updateClock = () => {
      try {
        const now = new Date();
        const fmt = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        }).format(now);
        if (clockEl) clockEl.textContent = `${fmt} IST`;
        if (footerClockEl) footerClockEl.textContent = `IST ${fmt.slice(0, 5)}`;
      } catch {
        if (clockEl) clockEl.textContent = 'LIVE STUDIO';
        if (footerClockEl) footerClockEl.textContent = 'LIVE STUDIO';
      }
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  // Copy Email Button
  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-status');
  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', () => {
      const email = 'hello@vyntrastudio.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      copyStatus.textContent = 'Copied ✓';
      setTimeout(() => { copyStatus.textContent = 'Copy'; }, 2200);
    });
  }

  // Multi-select Service Chips
  document.querySelectorAll('#service-chips .chip-btn').forEach((chip) => {
    chip.addEventListener('click', () => {
      const selected = chip.classList.toggle('is-selected');
      chip.setAttribute('aria-pressed', String(selected));
    });
  });

  // Inquiry Form Validation & Submission
  const form = document.getElementById('inquiry-form');
  const formSuccess = document.getElementById('form-success');
  const formSuccessMsg = document.getElementById('form-success-msg');
  const formSuccessSummary = document.getElementById('form-success-summary');
  const resetFormBtn = document.getElementById('reset-form-btn');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (form && formSuccess) {
    const serviceInput = document.getElementById('client-service');
    const nameInput = document.getElementById('client-name');
    const emailInput = document.getElementById('client-email');
    const brandInput = document.getElementById('client-brand');
    const budgetInput = document.getElementById('client-budget');

    const clearErr = (field) => {
      const group = form.querySelector(`[data-field="${field}"]`);
      if (group) group.classList.remove('has-error');
    };

    const setErr = (field) => {
      const group = form.querySelector(`[data-field="${field}"]`);
      if (group) group.classList.add('has-error');
    };

    if (serviceInput) serviceInput.addEventListener('change', () => { if (serviceInput.value) clearErr('service'); });
    nameInput.addEventListener('input', () => { if (nameInput.value.trim()) clearErr('name'); });
    emailInput.addEventListener('input', () => { if (emailRegex.test(emailInput.value.trim())) clearErr('email'); });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      let firstInvalid = null;

      if (serviceInput && !serviceInput.value) {
        setErr('service');
        valid = false;
        firstInvalid = firstInvalid || serviceInput;
      } else if (serviceInput) {
        clearErr('service');
      }

      if (!nameInput.value.trim()) {
        setErr('name');
        valid = false;
        firstInvalid = firstInvalid || nameInput;
      } else {
        clearErr('name');
      }

      if (!emailRegex.test(emailInput.value.trim())) {
        setErr('email');
        valid = false;
        firstInvalid = firstInvalid || emailInput;
      } else {
        clearErr('email');
      }

      if (!valid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const firstName = nameInput.value.trim().split(' ')[0];
      const servicesText = serviceInput && serviceInput.selectedIndex > 0
        ? serviceInput.options[serviceInput.selectedIndex].text
        : 'General Creative Consultation';
      const brandText = brandInput && brandInput.value.trim() ? brandInput.value.trim() : '—';
      const phoneInput = document.getElementById('client-phone');
      const industryInput = document.getElementById('client-industry');
      const phoneText = phoneInput && phoneInput.value.trim() ? phoneInput.value.trim() : '';
      const industryText = industryInput ? industryInput.value : '';
      const budgetText = budgetInput ? budgetInput.value : 'TBD';

      formSuccessMsg.textContent = `Thank you, ${firstName}. Our founders received your brief and will respond to ${emailInput.value.trim()} within 24 hours.`;
      if (formSuccessSummary) {
        formSuccessSummary.replaceChildren();
        const rows = [
          ['SERVICE   ', servicesText],
          ['BRAND     ', brandText]
        ];
        if (phoneText) rows.push(['PHONE     ', phoneText]);
        if (industryText) rows.push(['INDUSTRY  ', industryText]);
        rows.push(['ENGAGEMENT', budgetText]);
        rows.forEach(([label, value]) => {
          const row = document.createElement('div');
          row.textContent = `${label} : ${value}`;
          formSuccessSummary.appendChild(row);
        });
      }

      form.style.display = 'none';
      formSuccess.classList.add('is-visible');
    });
  }

  if (resetFormBtn && form && formSuccess) {
    resetFormBtn.addEventListener('click', () => {
      form.reset();
      form.querySelectorAll('.has-error').forEach((g) => g.classList.remove('has-error'));
      form.style.display = 'block';
      formSuccess.classList.remove('is-visible');
    });
  }

  // Navbar Services Dropdown (Click + Outside Click + Escape)
  const navDropdowns = Array.from(document.querySelectorAll('[data-nav-dropdown]'));
  const closeAllDropdowns = () => {
    navDropdowns.forEach((dd) => {
      dd.classList.remove('is-open');
      const trig = dd.querySelector('.nav-dropdown__trigger');
      if (trig) trig.setAttribute('aria-expanded', 'false');
    });
  };
  navDropdowns.forEach((dd) => {
    const trig = dd.querySelector('.nav-dropdown__trigger');
    if (!trig) return;
    trig.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !dd.classList.contains('is-open');
      closeAllDropdowns();
      dd.classList.toggle('is-open', willOpen);
      trig.setAttribute('aria-expanded', String(willOpen));
    });
    dd.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeAllDropdowns));
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-nav-dropdown]')) closeAllDropdowns();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllDropdowns();
  });

  // Interactive FAQ Accordions (Home, Services, Contact)
  document.querySelectorAll('.faq-item').forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const opening = !item.classList.contains('is-open');
      const list = item.closest('.faq-list');
      if (list && opening) {
        list.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
          openItem.classList.remove('is-open');
          const openBtn = openItem.querySelector('.faq-trigger');
          if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
        });
      }
      item.classList.toggle('is-open', opening);
      trigger.setAttribute('aria-expanded', String(opening));
    });
  });

  // Pre-select service dropdown from URL query param (e.g. contact.html?service=SEO)
  try {
    const serviceParam = new URLSearchParams(window.location.search).get('service');
    const serviceSelect = document.getElementById('client-service');
    if (serviceParam && serviceSelect) {
      const target = serviceParam.toLowerCase();
      Array.from(serviceSelect.options).forEach((opt) => {
        if (opt.value.toLowerCase() === target) serviceSelect.value = opt.value;
      });
    }
  } catch {
    // Ignore malformed query strings
  }
})();
