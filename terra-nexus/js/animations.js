/* ====================================================
   TERRA NEXUS — Animations (GSAP + ScrollTrigger)
   Reliable, smooth, with CSS fallback safety
   ==================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------
     FALLBACK SAFETY:
     If GSAP or ScrollTrigger didn't load, reveal all
     content immediately and bail out.
     --------------------------------------------------- */
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    document.documentElement.classList.add('no-gsap');
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* Mark that GSAP is available — CSS will use this to
     apply initial hidden states ONLY when GSAP can
     animate them into view. */
  document.documentElement.classList.add('gsap-ready');

  /* ---- Helper: set defaults for perf ---- */
  gsap.defaults({ ease: 'power3.out', overwrite: 'auto' });

  /* ====================================================
     INTRO SEQUENCE
     ==================================================== */
  let introPlayed = false;

  function playIntro() {
    if (introPlayed) return;
    introPlayed = true;

    const loader = document.getElementById('loader');
    const tl = gsap.timeline({
      onComplete: () => {
        document.querySelector('.navbar')?.classList.add('visible');
      }
    });

    tl.to(loader, {
      opacity: 0, duration: 0.5, ease: 'power2.inOut',
      onComplete: () => loader.classList.add('hidden')
    });

    tl.to('#earth-video', { opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out' }, '-=0.2');
    tl.to('.hero__content', { opacity: 1, duration: 0.1 }, '-=0.8');
    tl.to('.text-reveal', { y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }, '-=0.8');
    tl.to('.hero__sub', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5');
    tl.fromTo('.hero__cta-row',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4');
    tl.to('.hero__stats-panel', { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4');
    tl.to('.hero__bottom-bar', { opacity: 1, duration: 0.5 }, '-=0.3');
  }

  /* Trigger intro on DOMContentLoaded — wait for video if possible */
  window.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('earth-video');
    if (video) {
      if (video.readyState >= 3) playIntro();
      else video.addEventListener('canplay', playIntro, { once: true });
    } else {
      playIntro();
    }
  });

  /* Hard fallback: if nothing triggered intro after 4s, force it */
  setTimeout(() => {
    if (!introPlayed) playIntro();
  }, 4000);

  /* ====================================================
     HERO PARALLAX (scrub based — no visibility issues)
     ==================================================== */
  gsap.to('.hero__earth-wrapper', {
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 },
    y: 100, ease: 'none'
  });
  gsap.to('.hero__content', {
    scrollTrigger: { trigger: '#hero', start: '60% top', end: 'bottom top', scrub: 1 },
    y: -60, ease: 'none'
  });
  gsap.to('.hero__stats-panel', {
    scrollTrigger: { trigger: '#hero', start: '60% top', end: 'bottom top', scrub: 1 },
    x: 60, ease: 'none'
  });

  /* ====================================================
     REUSABLE REVEAL FUNCTION
     Ensures content is always visible even if trigger
     somehow fails — uses `once: true` so it never
     reverses or replays.
     ==================================================== */
  function revealElements(targets, triggerEl, opts = {}) {
    const {
      y = 50,
      stagger = 0,
      duration = 0.7,
      delay = 0,
      ease = 'power3.out'
    } = opts;

    const elements = gsap.utils.toArray(targets);
    if (!elements.length) return;

    /* Set initial state explicitly */
    gsap.set(elements, { opacity: 0, y: y });

    ScrollTrigger.create({
      trigger: triggerEl,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(elements, {
          opacity: 1,
          y: 0,
          duration: duration,
          stagger: stagger,
          delay: delay,
          ease: ease,
          clearProps: 'will-change'
        });
      }
    });
  }

  /* ====================================================
     DASHBOARD
     ==================================================== */
  revealElements('.dashboard__grid', '#dashboard', { y: 60, duration: 1 });

  /* ====================================================
     EARTH IN DANGER SECTION — sequenced reveal
     ==================================================== */
  /* 1. Section heading first */
  revealElements('#facts .eyebrow-tag, #facts h2', '#facts', {
    y: 30, duration: 0.8, stagger: 0.1
  });

  /* 2. Danger cards staggered */
  revealElements('.danger-card', '.danger-grid', {
    y: 40, stagger: 0.08, duration: 0.6, delay: 0.15
  });

  /* ====================================================
     SOLUTIONS SECTION — sequenced reveal
     ==================================================== */
  /* 1. Section heading */
  revealElements('#missions .eyebrow-tag, #missions h2', '#missions', {
    y: 30, duration: 0.8, stagger: 0.1
  });

  /* 2. Solution cards staggered */
  revealElements('.solution-flip-container', '.solution-grid', {
    y: 35, stagger: 0.1, duration: 0.6, delay: 0.15
  });

  /* ====================================================
     IMPACT STATS ROW — counters animate after reveal
     ==================================================== */
  revealElements('.impact-stat', '.impact-stats-row', {
    y: 25, stagger: 0.08, duration: 0.6
  });

  /* Counter animation — triggers once */
  document.querySelectorAll('.counter').forEach(counter => {
    ScrollTrigger.create({
      trigger: '.impact-stats-row',
      start: 'top 85%',
      once: true,
      onEnter: () => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const isFloat = counter.hasAttribute('data-float');
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2,
          delay: 0.3, /* slight delay so cards reveal first */
          ease: 'power2.out',
          onUpdate: () => {
            counter.textContent = isFloat ? obj.val.toFixed(1) : Math.round(obj.val);
          }
        });
      }
    });
  });

  /* ====================================================
     CTA SECTION
     ==================================================== */
  revealElements('.cta__content-wrapper', '#cta', { y: 40, duration: 0.8 });

  /* ====================================================
     ABOUT SECTION
     ==================================================== */
  revealElements('#about .eyebrow-tag, #about .about__title, #about .about__subtitle', '#about', { y: 30, duration: 0.8, stagger: 0.1 });
  revealElements('.about__text-block', '#about', { y: 40, duration: 0.8, delay: 0.2 });
  revealElements('.about__feature', '.about__features-grid', { y: 30, duration: 0.6, stagger: 0.1, delay: 0.3 });
  revealElements('.about__competition-badge', '#about', { y: 20, duration: 0.6, delay: 0.5 });

  /* ====================================================
     FOOTER
     ==================================================== */
  revealElements('.footer__inner', '#footer', { y: 20, duration: 0.6 });

  /* ====================================================
     NAV ACTIVE TRACKING
     ==================================================== */
  const sections = ['#hero', '#facts', '#missions', '#cta', '#about'];
  const navLinks = document.querySelectorAll('.navbar__link');

  function setNav(i) {
    navLinks.forEach(l => l.classList.remove('active'));
    if (navLinks[i]) navLinks[i].classList.add('active');
  }

  sections.forEach((id, i) => {
    ScrollTrigger.create({
      trigger: id,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter: () => setNav(i),
      onEnterBack: () => setNav(i)
    });
  });

  /* ====================================================
     SMOOTH SCROLL BUTTONS
     ==================================================== */
  document.querySelectorAll('[data-scroll-to]').forEach(btn => {
    btn.addEventListener('click', () => {
      const t = document.querySelector(btn.getAttribute('data-scroll-to'));
      if (t) t.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ====================================================
     3D TILT EFFECT FOR DANGER CARDS
     ==================================================== */
  const tiltCards = document.querySelectorAll('.tilt-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;
      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        duration: 0.5,
        ease: 'power2.out'
      });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power2.out' });
    });
  });

  /* ====================================================
     DANGER SECTION CANVAS PARTICLES
     ==================================================== */
  const canvas = document.getElementById('danger-particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height, particles;
    let resizeTimeout;

    function resize() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      initParticles();
    }

    function initParticles() {
      particles = [];
      const count = window.innerWidth < 768 ? 20 : 50;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 2 + 0.5,
          dx: (Math.random() - 0.5) * 0.5,
          dy: Math.random() * -1 - 0.2,
          opacity: Math.random() * 0.5 + 0.1
        });
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.y < 0) p.y = height;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 68, 68, ${p.opacity})`;
        ctx.fill();
      });
      requestAnimationFrame(animateParticles);
    }

    /* Debounced resize to avoid thrashing */
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resize, 200);
    }, { passive: true });

    resize();
    animateParticles();
  }

  /* ====================================================
     REFRESH SCROLL TRIGGERS ON FULL LOAD
     ==================================================== */
  window.addEventListener('load', () => ScrollTrigger.refresh());

  /* Also refresh after fonts / images settle */
  setTimeout(() => ScrollTrigger.refresh(), 1500);
})();
