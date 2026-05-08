(function () {
  'use strict';

  const body = document.body;
  const header = document.getElementById('header');
  const scrollTop = document.getElementById('scroll-top');

  function toggleScrolled() {
    if (!header) return;
    window.scrollY > 80 ? body.classList.add('scrolled') : body.classList.remove('scrolled');
  }

  function toggleScrollTop() {
    if (!scrollTop) return;
    window.scrollY > 120 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
  }

  if (scrollTop) {
    scrollTop.addEventListener('click', function (event) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initMenuFilter() {
    document.querySelectorAll('.isotope-layout').forEach(function (layoutEl) {
      const container = layoutEl.querySelector('.isotope-container');
      const filters = document.querySelectorAll('.isotope-filters li');

      if (!container || typeof Isotope === 'undefined' || typeof imagesLoaded === 'undefined') return;

      const layoutMode = layoutEl.dataset.layout || 'masonry';
      const defaultFilter = layoutEl.dataset.defaultFilter || '*';
      const sortBy = layoutEl.dataset.sort || 'original-order';

      imagesLoaded(container, function () {
        const iso = new Isotope(container, {
          itemSelector: '.isotope-item',
          layoutMode,
          filter: defaultFilter,
          sortBy
        });

        filters.forEach(function (filter) {
          filter.addEventListener('click', function () {
            const active = document.querySelector('.isotope-filters .filter-active');
            if (active) active.classList.remove('filter-active');
            filter.classList.add('filter-active');
            iso.arrange({ filter: filter.dataset.filter });
          });
        });
      });
    });
  }

  function initScrollSpy() {
    const links = document.querySelectorAll('.navmenu a[href^="#"]');
    const sections = Array.from(links)
      .map(link => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector('.navmenu a[href="#' + entry.target.id + '"]');
        if (activeLink) activeLink.classList.add('active');
      });
    }, {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0
    });

    sections.forEach(section => observer.observe(section));
  }

  window.addEventListener('scroll', function () {
    toggleScrolled();
    toggleScrollTop();
  }, { passive: true });

  window.addEventListener('load', function () {
    toggleScrolled();
    toggleScrollTop();
    initMenuFilter();
    initScrollSpy();
  });
})();
