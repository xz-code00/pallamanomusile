(() => {
  const body = document.body;
  const header = document.querySelector('[data-header]');
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-nav-toggle]');
  const year = document.querySelector('[data-year]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (year) year.textContent = new Date().getFullYear();


  const privacyNotice = document.querySelector('[data-privacy-notice]');
  const privacyAccept = document.querySelector('[data-privacy-accept]');
  const privacyStorageKey = 'pm_privacy_notice_v1';

  const storage = {
    get(key) {
      try { return window.localStorage.getItem(key); }
      catch (_) { return null; }
    },
    set(key, value) {
      try { window.localStorage.setItem(key, value); }
      catch (_) {}
    }
  };

  if (privacyNotice && storage.get(privacyStorageKey) !== 'ok') {
    privacyNotice.hidden = false;
  }

  if (privacyAccept && privacyNotice) {
    privacyAccept.addEventListener('click', () => {
      storage.set(privacyStorageKey, 'ok');
      privacyNotice.hidden = true;
    });
  }

  const setHeaderState = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 18);
  };

  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  const closeNav = () => {
    body.classList.remove('nav-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  };

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeNav();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeNav();
    });
  }

  const revealItems = [...document.querySelectorAll('.reveal')];
  const counters = [...document.querySelectorAll('[data-counter]')];

  const animateCounter = (element) => {
    const end = Number.parseInt(element.dataset.count, 10);
    if (!Number.isFinite(end) || element.dataset.counted === 'true') return;

    element.dataset.counted = 'true';

    if (prefersReducedMotion) {
      element.textContent = String(end);
      return;
    }

    const startTime = performance.now();
    const duration = 1100;
    const start = Math.max(0, end - 180);

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = String(Math.round(start + (end - start) * eased));

      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    counters.forEach(animateCounter);
    return;
  }

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -60px 0px' });

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 4, 3) * 55}ms`;
    revealObserver.observe(item);
  });

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      animateCounter(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  counters.forEach((counter) => counterObserver.observe(counter));
})();
