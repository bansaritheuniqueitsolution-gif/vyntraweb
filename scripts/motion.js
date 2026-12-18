/* ==========================================================================
   VYNTRA CREATIVE STUDIO — 60fps Bespoke Animation & Interaction Engine
   Zero external runtime dependencies. Respects prefers-reduced-motion.
   ========================================================================== */

(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     1. DATA MODELS (Services, Case Studies, Showreel Scenes)
     ------------------------------------------------------------------------ */
  const SERVICES_DATA = [
    {
      badge: '01 / DESIGNING',
      heading: 'Editorial Graphic & UI Systems',
      copy: 'Sharp typography, modular design libraries, packaging, and tactile print assets built to stay unmistakable across every screen and surface.',
      metric: 'Avg. Turnaround: 5–10 Days',
      chip: 'Designing'
    },
    {
      badge: '02 / CONTENT',
      heading: 'Storytelling That Stops the Scroll',
      copy: 'Art-directed photography, crisp copywriting, editorial moodboards, and campaign concepts engineered to spark emotion and drive clicks.',
      metric: 'Avg. Engagement Lift: +3.6×',
      chip: 'Content'
    },
    {
      badge: '03 / VIDEO',
      heading: 'Cinema, Reels & Motion Design',
      copy: 'High-craft launch films, snappy vertical reels, 3D/2D motion systems, and sound-designed cuts engineered for retention in the first second.',
      metric: 'Retention Boost: +64% Avg.',
      chip: 'Video'
    },
    {
      badge: '04 / BRANDING',
      heading: 'Unmistakable Brand Worlds',
      copy: 'Positioning strategy, bespoke wordmarks, color architecture, and comprehensive brand manuals that turn emerging companies into icons.',
      metric: 'Full Identity: 3–5 Weeks',
      chip: 'Branding'
    },
    {
      badge: '05 / SOCIAL MEDIA',
      heading: 'Marketing & Daily Management',
      copy: 'Always-on calendars, community growth, creator partnerships, and performance ad campaigns managed end-to-end with transparent reporting.',
      metric: 'Avg. Client Growth: 4.8× Reach',
      chip: 'Social Media'
    },
    {
      badge: '06 / WEB DEVELOPMENT',
      heading: 'Motion-Rich Custom Websites',
      copy: 'Responsive, SEO-ready, blazingly fast digital flagships and e-commerce builds packed with purposeful micro-interactions and zero bloat.',
      metric: 'Performance Target: 98+ Score',
      chip: 'Website Development'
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
    { label: '04 / 05 · CONTENT & SOCIAL', title: 'Editorial Growth Engines' },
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

  // Initial hidden state for hero reveal blocks
  document.querySelectorAll('[data-hero-reveal]').forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translate3d(0, 26px, 0)';
    el.style.transition = 'opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 1.0s cubic-bezier(0.16, 1, 0.3, 1)';
  });

  if (preloader && !prefersReduced) {
    let progress = 0;
    const duration = 1250;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      progress = Math.round(eased * 100);

      preloaderFill.style.clipPath = `inset(0 ${100 - progress}% 0 0)`;
      preloaderBar.style.width = `${progress}%`;
      preloaderCount.textContent = `${String(progress).padStart(2, '0')}%`;

      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          preloader.classList.add('is-exit');
          document.body.classList.remove('is-locked');
          setTimeout(triggerHeroEntrance, 220);
        }, 200);
      }
    };
    requestAnimationFrame(tick);
  } else {
    if (preloader) preloader.style.display = 'none';
    document.body.classList.remove('is-locked');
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
      { cx: 0.72, cy: 0.36, rx: 0.42, ry: 0.46, speed: 0.00055, phase: 0.4, color: 'rgba(138, 44, 58, 0.52)' },
      { cx: 0.25, cy: 0.72, rx: 0.38, ry: 0.42, speed: 0.00042, phase: 2.1, color: 'rgba(96, 26, 37, 0.55)' },
      { cx: 0.58, cy: 0.58, rx: 0.28, ry: 0.30, speed: 0.00072, phase: 4.0, color: 'rgba(207, 169, 134, 0.16)' },
      { cx: 0.85, cy: 0.78, rx: 0.32, ry: 0.34, speed: 0.00038, phase: 5.2, color: 'rgba(220, 210, 200, 0.09)' }
    ];

    const render = (time) => {
      smoothX += (mouseX - smoothX) * 0.045;
      smoothY += (mouseY - smoothY) * 0.045;

      ctx.clearRect(0, 0, w, h);

      // Ambient drifting silk gradients
      blobs.forEach((b, i) => {
        const ox = Math.sin(time * b.speed + b.phase) * 0.08 + (smoothX - 0.5) * (0.09 + i * 0.02);
        const oy = Math.cos(time * b.speed * 1.15 + b.phase) * 0.07 + (smoothY - 0.5) * (0.07 + i * 0.02);
        const x = (b.cx + ox) * w;
        const y = (b.cy + oy) * h;
        const r = Math.max(w * b.rx, h * b.ry);

        const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, b.color);
        grad.addColorStop(0.55, b.color.replace(/[\d.]+\)$/, '0.09)'));
        grad.addColorStop(1, 'rgba(45, 14, 19, 0)');

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      });

      // Subtle liquid editorial ribbon waves
      ctx.save();
      ctx.strokeStyle = 'rgba(220, 210, 200, 0.055)';
      ctx.lineWidth = 1;
      for (let line = 0; line < 3; line++) {
        ctx.beginPath();
        const baseY = h * (0.34 + line * 0.22);
        for (let x = 0; x <= w; x += 28) {
          const wave =
            Math.sin(x * 0.004 + time * 0.0005 + line * 1.6) * (28 + line * 8) +
            Math.cos(x * 0.002 - time * 0.0003) * 18 +
            (smoothY - 0.5) * 44;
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
    let tx = -100, ty = -100, rx = -100, ry = -100;

    window.addEventListener('pointermove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
      dot.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    });

    const loopCursor = () => {
      rx += (tx - rx) * 0.14;
      ry += (ty - ry) * 0.14;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(loopCursor);
    };
    requestAnimationFrame(loopCursor);

    const bindCursorStates = () => {
      document.querySelectorAll('a, button, [data-cursor]').forEach((el) => {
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
    };
    bindCursorStates();

    // Magnetic Pull Effect
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
        const y = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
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
  const processGrid = document.getElementById('process-grid');
  const processSpineFill = document.getElementById('process-spine-fill');
  const processSteps = Array.from(document.querySelectorAll('.process-step'));
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
  const navLinks = Array.from(document.querySelectorAll('.header-nav__link'));
  const trackedSections = ['manifesto', 'services', 'work', 'process', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let lastScrollY = window.scrollY;
  let scrollVelocity = 0;

  const onScroll = () => {
    const sy = window.scrollY;
    scrollVelocity = Math.max(-45, Math.min(45, sy - lastScrollY));
    lastScrollY = sy;

    // Header pill compression
    if (header) header.classList.toggle('is-scrolled', sy > 48);

    // Top hairline progress
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && maxScroll > 0) {
      progressBar.style.width = `${(sy / maxScroll) * 100}%`;
    }

    // Hero parallax sculpture
    if (!prefersReduced) {
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax') || '0.12');
        el.style.transform = `translate3d(0, calc(-48% + ${sy * speed}px), 0)`;
      });
    }

    // Word-by-word scroll-lit manifesto
    if (manifestoSection && manifestoWords.length) {
      const rect = manifestoSection.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.12;
      const raw = (start - rect.top) / (start - end + rect.height * 0.35);
      const pct = Math.max(0, Math.min(1, raw));
      const litCount = Math.floor(pct * (manifestoWords.length + 2));

      manifestoWords.forEach((word, idx) => {
        word.classList.toggle('is-lit', idx < litCount);
      });
    }

    // Process spine fill
    if (processGrid && processSpineFill) {
      const rect = processGrid.getBoundingClientRect();
      const vh = window.innerHeight;
      const pct = Math.max(0, Math.min(1, (vh * 0.82 - rect.top) / (rect.height + vh * 0.18)));
      processSpineFill.style.width = `${pct * 100}%`;
      processSteps.forEach((step, idx) => {
        step.classList.toggle('is-active', pct >= idx * 0.25 || idx === 0);
      });
    }

    // Active nav indicator
    let currentId = '';
    trackedSections.forEach((sec) => {
      if (sec.getBoundingClientRect().top <= window.innerHeight * 0.38) {
        currentId = sec.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${currentId}`);
    });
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
      offset -= (0.72 + Math.abs(boost));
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
  }, { threshold: 0.16, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

  // Animated KPI Counters
  const countObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.getAttribute('data-count'));
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      const dur = 1500;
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
  }, { threshold: 0.45 });

  document.querySelectorAll('[data-count]').forEach((el) => countObserver.observe(el));

  /* ------------------------------------------------------------------------
     8. INTERACTIVE 6-SERVICE SHOWCASE
     ------------------------------------------------------------------------ */
  const serviceRows = Array.from(document.querySelectorAll('.service-row'));
  const previewImgs = Array.from(document.querySelectorAll('[data-preview-img]'));
  const previewBadge = document.getElementById('preview-badge');
  const previewHeading = document.getElementById('preview-heading');
  const previewCopy = document.getElementById('preview-copy');
  const previewMetric = document.getElementById('preview-metric');
  const previewCta = document.getElementById('preview-cta');

  const activateService = (idx) => {
    const data = SERVICES_DATA[idx];
    if (!data) return;
    serviceRows.forEach((row, i) => row.classList.toggle('is-active', i === idx));
    previewImgs.forEach((img, i) => img.classList.toggle('is-active', i === idx));
    if (previewBadge) previewBadge.textContent = data.badge;
    if (previewHeading) previewHeading.textContent = data.heading;
    if (previewCopy) previewCopy.textContent = data.copy;
    if (previewMetric) previewMetric.textContent = data.metric;
    if (previewCta) previewCta.setAttribute('data-service-target', data.chip);
  };

  serviceRows.forEach((row, idx) => {
    row.addEventListener('click', () => activateService(idx));
    row.addEventListener('pointerenter', () => {
      if (isFinePointer) activateService(idx);
    });
  });

  const selectServiceChipAndScroll = (chipName) => {
    const chips = document.querySelectorAll('#service-chips .chip-btn');
    chips.forEach((chip) => {
      if (chip.getAttribute('data-value') === chipName) {
        chip.classList.add('is-selected');
      }
    });
    const contactEl = document.getElementById('contact');
    if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (previewCta) {
    previewCta.addEventListener('click', () => {
      selectServiceChipAndScroll(previewCta.getAttribute('data-service-target'));
    });
  }

  /* ------------------------------------------------------------------------
     9. WORK FILTER + 3D TILT & SPOTLIGHT GLOW + CASE STUDY DRAWER
     ------------------------------------------------------------------------ */
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
  const workCards = Array.from(document.querySelectorAll('.work-card'));

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.getAttribute('data-filter');
      filterPills.forEach((p) => p.classList.toggle('is-active', p === pill));
      workCards.forEach((card) => {
        const cats = card.getAttribute('data-category') || '';
        const match = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // 3D Tilt + Cursor Spotlight
  if (isFinePointer && !prefersReduced) {
    workCards.forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotY = (px - 0.5) * 6;
        const rotX = (0.5 - py) * 5;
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

  const openCaseDrawer = (caseId) => {
    const data = CASES_DATA[caseId];
    if (!data || !drawer) return;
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
    backdrop.classList.add('is-open');
    document.body.classList.add('is-locked');
  };

  const closeCaseDrawer = () => {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    document.body.classList.remove('is-locked');
  };

  workCards.forEach((card) => {
    card.addEventListener('click', () => openCaseDrawer(card.getAttribute('data-case')));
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
     10. TESTIMONIAL CAROUSEL WITH AUTO PROGRESS
     ------------------------------------------------------------------------ */
  const slides = Array.from(document.querySelectorAll('.testimonial-slide'));
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  const counterEl = document.getElementById('testimonial-counter');
  const testProgress = document.getElementById('testimonial-progress-fill');
  let currentSlide = 0;
  let slideStart = performance.now();
  const slideDuration = 6000;
  let testPaused = false;

  const showSlide = (idx) => {
    currentSlide = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === currentSlide));
    if (counterEl) counterEl.textContent = `0${currentSlide + 1} / 0${slides.length}`;
    slideStart = performance.now();
  };

  if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));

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
     11. INTERACTIVE SHOWREEL LIGHTBOX MODAL
     ------------------------------------------------------------------------ */
  const reelModal = document.getElementById('reel-modal');
  const reelSlides = Array.from(document.querySelectorAll('.reel-modal__slide'));
  const reelBars = Array.from(document.querySelectorAll('.reel-modal__bar-fill'));
  const reelSceneIndex = document.getElementById('reel-scene-index');
  const reelSceneTitle = document.getElementById('reel-scene-title');
  const closeReelBtn = document.getElementById('close-reel-btn');

  let reelOpen = false;
  let reelIdx = 0;
  let reelStart = 0;
  const reelSceneDur = 3600;
  let reelRaf = null;

  const setReelScene = (idx) => {
    reelIdx = idx % reelSlides.length;
    reelSlides.forEach((s, i) => s.classList.toggle('is-active', i === reelIdx));
    reelBars.forEach((b, i) => { b.style.width = i < reelIdx ? '100%' : '0%'; });
    if (reelSceneIndex) reelSceneIndex.textContent = REEL_SCENES[reelIdx].label;
    if (reelSceneTitle) reelSceneTitle.textContent = REEL_SCENES[reelIdx].title;
    reelStart = performance.now();
  };

  const loopReel = (now) => {
    if (!reelOpen) return;
    const pct = Math.min((now - reelStart) / reelSceneDur, 1);
    if (reelBars[reelIdx]) reelBars[reelIdx].style.width = `${pct * 100}%`;
    if (pct >= 1) setReelScene(reelIdx + 1);
    reelRaf = requestAnimationFrame(loopReel);
  };

  const openReel = () => {
    if (!reelModal) return;
    reelOpen = true;
    reelModal.classList.add('is-open');
    document.body.classList.add('is-locked');
    setReelScene(0);
    reelRaf = requestAnimationFrame(loopReel);
  };

  const closeReel = () => {
    if (!reelModal) return;
    reelOpen = false;
    reelModal.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    if (reelRaf) cancelAnimationFrame(reelRaf);
  };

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
  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      menuToggle.classList.remove('is-open');
      mobileMenu.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-locked');
    };
    menuToggle.addEventListener('click', () => {
      const open = !mobileMenu.classList.contains('is-open');
      menuToggle.classList.toggle('is-open', open);
      mobileMenu.classList.toggle('is-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      mobileMenu.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('is-locked', open);
    });
    mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  }

  // Global ESC key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (reelOpen) closeReel();
      if (drawer && drawer.classList.contains('is-open')) closeCaseDrawer();
    }
  });

  // Live Studio Clock (IST)
  const clockEl = document.getElementById('studio-clock');
  if (clockEl) {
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
        clockEl.textContent = `${fmt} IST`;
      } catch {
        clockEl.textContent = 'LIVE STUDIO';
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
    chip.addEventListener('click', () => chip.classList.toggle('is-selected'));
  });

  // Form Submission
  const form = document.getElementById('inquiry-form');
  const formSuccess = document.getElementById('form-success');
  const formSuccessMsg = document.getElementById('form-success-msg');
  const resetFormBtn = document.getElementById('reset-form-btn');

  if (form && formSuccess) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('client-name');
      const emailInput = document.getElementById('client-email');
      if (!nameInput.value.trim() || !emailInput.value.trim()) {
        (!nameInput.value.trim() ? nameInput : emailInput).focus();
        return;
      }
      const selected = Array.from(document.querySelectorAll('#service-chips .chip-btn.is-selected'))
        .map((c) => c.getAttribute('data-value'));
      const firstName = nameInput.value.trim().split(' ')[0];
      const servicesText = selected.length ? selected.join(', ') : 'your creative goals';
      formSuccessMsg.textContent = `Thank you, ${firstName}. Our directors received your brief for ${servicesText} and will respond to ${emailInput.value.trim()} within 24 hours.`;
      form.style.display = 'none';
      formSuccess.classList.add('is-visible');
    });
  }

  if (resetFormBtn && form && formSuccess) {
    resetFormBtn.addEventListener('click', () => {
      form.reset();
      form.style.display = 'block';
      formSuccess.classList.remove('is-visible');
    });
  }
})();
