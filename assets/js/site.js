(() => {
  'use strict';
  const button = document.querySelector('[data-menu-toggle]');
  const nav = document.getElementById('portfolio-navigation');
  function closeMenu() {
    if (!button || !nav) return;
    nav.classList.remove('pf-open');
    button.setAttribute('aria-expanded', 'false');
    button.textContent = '選單';
  }
  button?.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    nav.classList.toggle('pf-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? '關閉' : '選單';
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && button?.getAttribute('aria-expanded') === 'true') {
      closeMenu(); button.focus();
    }
  });
  window.matchMedia('(min-width: 761px)').addEventListener('change', event => {
    if (event.matches) closeMenu();
  });
  document.querySelectorAll('[data-print]').forEach(button => button.addEventListener('click', () => window.print()));
})();
