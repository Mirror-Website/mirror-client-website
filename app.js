'use strict';

(() => {
  const byId = (id) => document.getElementById(id);

  function setupNavigation() {
    const toggle = byId('menuToggle');
    const nav = byId('mainNav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('open', !isOpen);
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
      });
    });
  }

  function setupYear() {
    const year = byId('year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function setupVideo() {
    const video = byId('mirrorTrailer');
    if (!video) return;

    video.addEventListener('error', () => {
      const shell = video.closest('.video-shell');
      if (shell) {
        shell.dataset.videoError =
          'The trailer could not be loaded. Check that assets/mirror-trailer.mp4 is present.';
      }
    });
  }

  setupNavigation();
  setupYear();
  setupVideo();
})();
