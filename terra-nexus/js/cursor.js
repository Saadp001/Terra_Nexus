/* =========================================
   TERRA NEXUS — Custom Cursor (dot + ring)
   Replaces default cursor with precise dot and trailing ring
   Disabled on touch devices
   ========================================= */

(function () {
  'use strict';

  // Only on desktop
  if (window.innerWidth < 1024) return;
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');

  if (!dot || !ring) return;

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;
  let dotVisible = false;

  // Show cursor on first move
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Direct positioning for dot (no lag)
    dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;

    if (!dotVisible) {
      dotVisible = true;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    }
  }, { passive: true });

  // Smooth ring follow
  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;

    ring.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px)`;

    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Expand ring on hover over interactive elements
  const interactiveSelectors = 'a, button, .btn-primary, .btn-secondary, .fact-card, .timeline__card, .navbar__link, .footer__nav-link, .footer__github';

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelectors)) {
      document.body.classList.add('cursor-hover');
    }
  }, { passive: true });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelectors)) {
      document.body.classList.remove('cursor-hover');
    }
  }, { passive: true });

  // Hide cursor when mouse leaves window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
    dotVisible = false;
  });

  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    ring.style.opacity = '1';
    dotVisible = true;
  });

})();
