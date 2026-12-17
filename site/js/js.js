(() => {
  'use strict';
  const hero = document.querySelector('.hero');
  const profileLink = document.querySelector('.hero__profile');
  const profile = document.querySelector('#profile');
  const word = document.querySelector('.hero__word');
  const letters = word?.firstElementChild;
  if (!hero) return;

  // Fit the real text to the full design width, independent of the installed font.
  const fitWord = () => {
    if (!word || !letters || !letters.offsetWidth) return;
    letters.style.transform = `scaleX(${(word.clientWidth * 0.975) / letters.offsetWidth})`;
  };
  fitWord();
  if ('ResizeObserver' in window && word)
    new ResizeObserver(fitWord).observe(word);
  else window.addEventListener('resize', fitWord, { passive: true });
  document.fonts?.ready.then(fitWord);
  requestAnimationFrame(() => hero.classList.add('is-ready'));

  profileLink?.addEventListener('click', () =>
    profile?.focus({ preventScroll: true }),
  );
})();

(() => {
  'use strict';
  const header = document.querySelector('.site-header');
  const nav = document.querySelector('.site-nav');
  const indicator = document.querySelector('.nav-indicator');
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.mobile-menu');
  const closeButton = document.querySelector('.menu-close');
  if (!header || !nav || !indicator || !toggle || !menu || !closeButton) return;
  const mobile = matchMedia('(max-width: 900px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const links = [
    ...nav.querySelectorAll('a'),
    ...header.querySelectorAll('.site-contact[href]'),
    ...menu.querySelectorAll('.mobile-nav a'),
  ];
  const sectionHashes = ['#home', '#profile', '#technologies', '#booking', '#contact'];
  const knownHash = () =>
    sectionHashes.includes(location.hash) ? location.hash : '#home';
  let current = knownHash();
  let closingTimer,
    lockedY = 0,
    pendingTarget = null,
    isClosing = false;

  // Future sections become available automatically once their targets exist.
  document.querySelectorAll('[data-section]').forEach((button) => {
    const target = document.getElementById(button.dataset.section);
    if (!target) return;
    button.disabled = false;
    button.removeAttribute('title');
    button.querySelector('span')?.remove();
    button.addEventListener('click', () =>
      menu.open ? closeMenu(`#${target.id}`) : navigate(`#${target.id}`),
    );
  });
  function measureIndicator() {
    const active = nav.querySelector('.is-current');
    if (!nav.offsetWidth) return;
    if (!active) {
      nav.classList.remove('is-measured');
      return;
    }
    indicator.style.width = `${active.offsetWidth}px`;
    indicator.style.transform = `translateX(${active.offsetLeft}px)`;
    nav.classList.add('is-measured');
  }
  function setCurrent(hash) {
    current = hash;
    links.forEach((link) => {
      const active = link.hash === hash;
      link.classList.toggle('is-current', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    measureIndicator();
  }
  function navigate(hash) {
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    setCurrent(hash);
    if (location.hash !== hash) history.pushState(null, '', hash);
    if (hash === '#home')
      window.scrollTo({
        top: 0,
        behavior: reduced.matches ? 'instant' : 'smooth',
      });
    else {
      target.focus({ preventScroll: true });
      target.scrollIntoView({
        behavior: reduced.matches ? 'instant' : 'smooth',
        block: 'start',
      });
    }
  }
  function openMenu() {
    if (!mobile.matches || menu.open) return;
    lockedY = window.scrollY;
    isClosing = false;
    header.classList.remove('is-hidden');
    document.documentElement.classList.add('menu-locked');
    // Fixed body also prevents background scrolling on mobile Safari.
    document.body.style.position = 'fixed';
    document.body.style.top = `-${lockedY}px`;
    document.body.style.width = '100%';
    menu.showModal();
    toggle.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      if (!isClosing && menu.open) menu.classList.add('is-open');
    });
  }
  function finishClose() {
    clearTimeout(closingTimer);
    if (menu.open) menu.close();
  }
  function closeMenu(hash = null, immediate = false) {
    if (!menu.open) return;
    if (hash) pendingTarget = hash;
    isClosing = true;
    menu.classList.remove('is-open');
    clearTimeout(closingTimer);
    if (immediate || reduced.matches) finishClose();
    else closingTimer = setTimeout(finishClose, 410);
  }
  menu.addEventListener('close', () => {
    document.documentElement.classList.remove('menu-locked');
    document.body.style.removeProperty('position');
    document.body.style.removeProperty('top');
    document.body.style.removeProperty('width');
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, lockedY);
    document.documentElement.style.removeProperty('scroll-behavior');
    toggle.setAttribute('aria-expanded', 'false');
    menu.classList.remove('is-open');
    isClosing = false;
    if (mobile.matches) toggle.focus({ preventScroll: true });
    else header.querySelector('.site-mark')?.focus({ preventScroll: true });
    const hash = pendingTarget;
    pendingTarget = null;
    if (hash) navigate(hash);
  });
  toggle.addEventListener('click', openMenu);
  closeButton.addEventListener('click', () => closeMenu());
  menu.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeMenu();
  });
  menu.querySelectorAll('a[href^="#"]').forEach((link) =>
    link.addEventListener('click', (event) => {
      event.preventDefault();
      closeMenu(link.hash);
    }),
  );
  header.querySelectorAll('a[href^="#"]').forEach((link) =>
    link.addEventListener('click', (event) => {
      event.preventDefault();
      navigate(link.hash);
    }),
  );
  mobile.addEventListener('change', () => {
    if (!mobile.matches) closeMenu(null, true);
    measureIndicator();
  });
  window.addEventListener('resize', measureIndicator, { passive: true });
  document.addEventListener('site:languagechange', measureIndicator);
  window.addEventListener('hashchange', () => setCurrent(knownHash()));
  let lastY = window.scrollY,
    frame = 0;
  const syncScroll = () => {
    frame = 0;
    if (menu.open) return;
    const y = Math.max(0, window.scrollY);
    const atBottom = y > 0 && y + window.innerHeight >= document.documentElement.scrollHeight - 4;
    const visibleHash = atBottom ? '#contact' :
      [...sectionHashes].reverse().find((hash) => {
        const section = document.getElementById(hash.slice(1));
        return (
          section &&
          section.getBoundingClientRect().top <= window.innerHeight * 0.48
        );
      }) || '#home';
    if (current !== visibleHash) setCurrent(visibleHash);
    header.classList.toggle('is-scrolled', y > 24);
    if (y < 40) header.classList.remove('is-hidden');
    else if (Math.abs(y - lastY) > 5) {
      header.classList.toggle(
        'is-hidden',
        y > lastY && !header.contains(document.activeElement),
      );
      lastY = y;
    }
    if (y < 40) lastY = y;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!frame) frame = requestAnimationFrame(syncScroll);
    },
    { passive: true },
  );
  setCurrent(current);
  syncScroll();
})();

(() => {
  'use strict';
  const about = document.querySelector('.about');
  if (!about || !('IntersectionObserver' in window)) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;
  const reveal = () => {
    about.classList.add('is-visible');
    observer.disconnect();
  };
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) reveal();
    },
    { threshold: 0.1 },
  );
  about.classList.add('is-motion-ready');
  observer.observe(about);
  about.addEventListener('focusin', reveal, { once: true });
  reduced.addEventListener('change', (event) => {
    if (event.matches) reveal();
  });
})();

(() => {
  'use strict';
  const tech = document.getElementById('technologies');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!tech || !('IntersectionObserver' in window) || reduced.matches) return;
  const reveal = () => {
    tech.classList.add('is-visible');
    observer.disconnect();
  };
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) reveal();
    },
    { threshold: 0.05 },
  );
  tech.classList.add('is-motion-ready');
  observer.observe(tech);
  tech.addEventListener('focusin', reveal, { once: true });
  reduced.addEventListener('change', (event) => {
    if (event.matches) reveal();
  });
})();
