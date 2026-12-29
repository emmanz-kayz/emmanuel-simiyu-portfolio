/* =========================================================
   EMMANUEL SIMIYU — EMMANZ KAY PORTFOLIO
   Interactive Navigation, Filtering & Accessible Lightbox
   Note: Native browser printing (Ctrl + P) is intentionally
   unobstructed and handled strictly by @media print CSS.
   ========================================================= */

(function () {
  'use strict';

  /* -------------------------------------------------------
     1. MOBILE NAVIGATION
  ------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  function closeNav() {
    if (!navLinks || !menuToggle) return;
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.textContent = isOpen ? '✕' : '☰';
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('click', (event) => {
      if (
        navLinks.classList.contains('open') &&
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeNav();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navLinks.classList.contains('open')) {
        closeNav();
        menuToggle.focus();
      }
    });
  }

  /* -------------------------------------------------------
     2. ACTIVE NAV LINK HIGHLIGHTING
  ------------------------------------------------------- */
  const navAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const observedSections = navAnchors
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          navAnchors.forEach((a) => {
            a.classList.toggle('active', a.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-25% 0px -65% 0px', threshold: 0 }
    );

    observedSections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* -------------------------------------------------------
     3. PROJECT FILTERING (NO PAGE RELOAD)
  ------------------------------------------------------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const filterCount = document.getElementById('filterCount');

  function updateFilterCount(visibleCount, totalCount) {
    if (!filterCount) return;
    filterCount.textContent =
      visibleCount === totalCount
        ? `Showing all ${totalCount} items`
        : `Showing ${visibleCount} of ${totalCount} items`;
  }

  if (filterButtons.length && projectCards.length) {
    updateFilterCount(projectCards.length, projectCards.length);

    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const filter = button.dataset.filter || 'all';
        let visibleCount = 0;

        filterButtons.forEach((btn) => {
          const isActive = btn === button;
          btn.classList.toggle('active', isActive);
          btn.setAttribute('aria-pressed', String(isActive));
        });

        projectCards.forEach((card) => {
          const categories = (card.dataset.category || '')
            .split(/\s+/)
            .filter(Boolean);
          const match = filter === 'all' || categories.includes(filter);
          card.classList.toggle('is-filtered-out', !match);
          if (match) visibleCount += 1;
        });

        updateFilterCount(visibleCount, projectCards.length);
      });
    });
  }

  /* -------------------------------------------------------
     4. ACCESSIBLE KEYBOARD LIGHTBOX
  ------------------------------------------------------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  const triggers = Array.from(document.querySelectorAll('[data-lightbox]'));
  let activeIndex = -1;
  let lastFocused = null;

  function getTriggerMeta(el) {
    const img = el.querySelector('img');
    const src = el.dataset.src || (img ? img.getAttribute('src') : '');
    const alt = el.dataset.caption || (img ? img.getAttribute('alt') : 'Portfolio image');
    return { src, alt };
  }

  function renderLightbox(index) {
    if (!lightbox || !lightboxImage || !triggers.length) return;
    activeIndex = (index + triggers.length) % triggers.length;
    const { src, alt } = getTriggerMeta(triggers[activeIndex]);
    lightboxImage.src = src;
    lightboxImage.alt = alt;
    if (lightboxCaption) lightboxCaption.textContent = alt;
    if (lightboxCounter) lightboxCounter.textContent = `${activeIndex + 1} / ${triggers.length}`;
  }

  function openLightbox(index) {
    if (!lightbox || !lightboxImage) return;
    lastFocused = document.activeElement;
    renderLightbox(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    if (lightboxClose) lightboxClose.focus();
  }

  function openSingleImage(src, alt) {
    if (!lightbox || !lightboxImage) return;
    lastFocused = document.activeElement;
    activeIndex = -1;
    lightboxImage.src = src;
    lightboxImage.alt = alt || 'Portfolio image';
    if (lightboxCaption) lightboxCaption.textContent = alt || '';
    if (lightboxCounter) lightboxCounter.textContent = '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    if (lightboxImage) lightboxImage.src = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  triggers.forEach((trigger, index) => {
    if (!trigger.hasAttribute('tabindex') && trigger.tagName !== 'BUTTON' && trigger.tagName !== 'A') {
      trigger.setAttribute('tabindex', '0');
      trigger.setAttribute('role', 'button');
    }
    const { alt } = getTriggerMeta(trigger);
    if (!trigger.hasAttribute('aria-label')) {
      trigger.setAttribute('aria-label', `Enlarge image: ${alt}`);
    }

    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      openLightbox(index);
    });

    trigger.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(index);
      }
    });
  });

  document.querySelectorAll('[data-open-image]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openSingleImage(btn.dataset.openImage, btn.dataset.openCaption || '');
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      if (activeIndex >= 0) renderLightbox(activeIndex - 1);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
      e.stopPropagation();
      if (activeIndex >= 0) renderLightbox(activeIndex + 1);
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') {
      closeLightbox();
    } else if (event.key === 'ArrowRight' && activeIndex >= 0) {
      renderLightbox(activeIndex + 1);
    } else if (event.key === 'ArrowLeft' && activeIndex >= 0) {
      renderLightbox(activeIndex - 1);
    }
  });

  /* -------------------------------------------------------
     5. ENSURE ALL IMAGES ARE EAGERLY READY FOR PRINTING
  ------------------------------------------------------- */
  window.addEventListener('beforeprint', () => {
    document.querySelectorAll('img').forEach((img) => {
      if (img.getAttribute('loading') === 'lazy') {
        img.setAttribute('loading', 'eager');
      }
    });
  });
})();
