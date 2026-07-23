(() => {
  'use strict';

  const root = document.documentElement;
  const body = document.body;
  const menuButton = document.querySelector('[data-mobile-toggle]');
  const mobilePanel = document.querySelector('[data-mobile-panel]');
  const megaButton = document.querySelector('[data-mega-toggle]');
  const megaMenu = document.querySelector('[data-mega-menu]');
  const themeButtons = document.querySelectorAll('[data-theme-toggle]');
  const contactForm = document.querySelector('[data-contact-form]');
  const contactEmail = 'daniel@medivosolutions.com';

  const safeStorage = {
    get(key) {
      try { return window.localStorage.getItem(key); } catch { return null; }
    },
    set(key, value) {
      try { window.localStorage.setItem(key, value); } catch { /* no-op */ }
    }
  };

  function setTheme(theme) {
    root.dataset.theme = theme;
    safeStorage.set('medivo-theme', theme);
    themeButtons.forEach((button) => {
      const isDark = theme === 'dark';
      button.setAttribute('aria-pressed', String(isDark));
      button.setAttribute('aria-label', isDark ? 'Use light theme' : 'Use dark theme');
      const sun = button.querySelector('[data-icon-sun]');
      const moon = button.querySelector('[data-icon-moon]');
      if (sun) sun.hidden = !isDark;
      if (moon) moon.hidden = isDark;
    });
  }

  const storedTheme = safeStorage.get('medivo-theme');
  const preferredDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  setTheme(storedTheme || (preferredDark ? 'dark' : 'light'));

  themeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    });
  });

  function closeMobileMenu() {
    if (!menuButton || !mobilePanel) return;
    menuButton.setAttribute('aria-expanded', 'false');
    mobilePanel.dataset.open = 'false';
    body.classList.remove('menu-open');
  }

  if (menuButton && mobilePanel) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      mobilePanel.dataset.open = String(!open);
      body.classList.toggle('menu-open', !open);
    });

    mobilePanel.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMobileMenu();
    });
  }

  function positionMegaMenu() {
    if (!megaMenu) return;
    const siteHeader = document.querySelector('.site-header');
    if (siteHeader) megaMenu.style.top = `${Math.round(siteHeader.getBoundingClientRect().bottom)}px`;
  }

  function closeMegaMenu() {
    if (!megaButton || !megaMenu) return;
    megaButton.setAttribute('aria-expanded', 'false');
    megaMenu.dataset.open = 'false';
  }

  if (megaButton && megaMenu) {
    megaButton.addEventListener('click', () => {
      const open = megaButton.getAttribute('aria-expanded') === 'true';
      if (!open) positionMegaMenu();
      megaButton.setAttribute('aria-expanded', String(!open));
      megaMenu.dataset.open = String(!open);
    });

    window.addEventListener('resize', () => {
      if (megaButton.getAttribute('aria-expanded') === 'true') positionMegaMenu();
    });
    window.addEventListener('scroll', () => {
      if (megaButton.getAttribute('aria-expanded') === 'true') positionMegaMenu();
    }, { passive: true });

    document.addEventListener('click', (event) => {
      if (!megaMenu.contains(event.target) && !megaButton.contains(event.target)) closeMegaMenu();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMobileMenu();
      closeMegaMenu();
    }
  });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const tabLists = document.querySelectorAll('[data-tabs]');
  tabLists.forEach((tabsRoot) => {
    const buttons = [...tabsRoot.querySelectorAll('[role="tab"]')];
    const panels = [...tabsRoot.querySelectorAll('[role="tabpanel"]')];

    function activateTab(button, focus = false) {
      const target = button.getAttribute('aria-controls');
      buttons.forEach((item) => {
        const selected = item === button;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
      });
      panels.forEach((panel) => {
        panel.hidden = panel.id !== target;
      });
      if (focus) button.focus();
    }

    buttons.forEach((button, index) => {
      button.addEventListener('click', () => activateTab(button));
      button.addEventListener('keydown', (event) => {
        let nextIndex = index;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') nextIndex = (index + 1) % buttons.length;
        if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') nextIndex = (index - 1 + buttons.length) % buttons.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = buttons.length - 1;
        if (nextIndex !== index) {
          event.preventDefault();
          activateTab(buttons[nextIndex], true);
        }
      });
    });
  });

  document.querySelectorAll('[data-count]').forEach((node) => {
    const target = Number(node.dataset.count);
    if (!Number.isFinite(target)) return;
    const suffix = node.dataset.suffix || '';
    const duration = 900;
    let started = false;

    const animate = () => {
      if (started) return;
      started = true;
      const start = performance.now();
      const frame = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        node.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };

    if ('IntersectionObserver' in window) {
      const counterObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate();
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });
      counterObserver.observe(node);
    } else {
      animate();
    }
  });

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(contactForm);
      const inquiry = String(data.get('inquiry') || 'General Inquiry');
      const subject = encodeURIComponent(`Medivo Website: ${inquiry}`);
      const bodyText = [
        'Hello Medivo team,',
        '',
        'I would like to talk about the future with Medivo.',
        '',
        `Name: ${String(data.get('name') || '')}`,
        `Email: ${String(data.get('email') || '')}`,
        `Phone: ${String(data.get('phone') || '')}`,
        `Organization: ${String(data.get('organization') || '')}`,
        `Inquiry type: ${inquiry}`,
        '',
        'Message:',
        String(data.get('message') || '')
      ].join('\n');
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
      const status = contactForm.querySelector('[data-form-status]');
      if (status) status.textContent = `Your email application should open with a message addressed to ${contactEmail}.`;
    });
  }

  document.querySelectorAll('[data-year]').forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => { /* non-blocking */ });
    });
  }
})();
