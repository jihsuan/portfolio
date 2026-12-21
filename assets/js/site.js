(() => {
  'use strict';
  const english = document.documentElement.lang.toLowerCase().startsWith('en');
  const menuText = english ? 'Menu' : '選單';
  const closeText = english ? 'Close' : '關閉';
  const button = document.querySelector('[data-menu-toggle]');
  const nav = document.getElementById('portfolio-navigation');
  function closeMenu() {
    if (!button || !nav) return;
    nav.classList.remove('pf-open');
    button.setAttribute('aria-expanded', 'false');
    button.textContent = menuText;
  }
  button?.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    nav.classList.toggle('pf-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? closeText : menuText;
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
  const backTop = document.querySelector('.pf-back-top');
  if (backTop) {
    const updateBackTop = () => { backTop.hidden = window.scrollY < 320; };
    updateBackTop();
    window.addEventListener('scroll', updateBackTop, {passive:true});
  }
  document.querySelectorAll('[data-print]').forEach(button => button.addEventListener('click', () => window.print()));
})();
