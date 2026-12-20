'use strict';
(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (menu && nav) {
    const setMenu = open => {
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'סגירת תפריט' : 'פתיחת תפריט');
      nav.classList.toggle('is-open', open);
    };
    menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        setMenu(false); menu.focus();
      }
    });
    document.addEventListener('click', event => {
      if (!nav.contains(event.target) && !menu.contains(event.target)) setMenu(false);
    });
    window.matchMedia('(min-width:1101px)').addEventListener('change', event => { if (event.matches) setMenu(false); });
  }
  const grid = document.getElementById('video-grid');
  const more = document.getElementById('gallery-more');
  const count = document.getElementById('gallery-count');
  if (grid && more && count) {
    const total = grid.querySelectorAll('.video-card').length;
    const update = collapsed => {
      grid.classList.toggle('gallery-collapsed', collapsed);
      more.setAttribute('aria-expanded', String(!collapsed));
      more.textContent = collapsed ? 'לכל הסרטונים' : 'מציגים פחות';
      count.textContent = collapsed ? 'מציגים 6 מתוך ' + total + ' סרטונים' : total + ' סרטונים לצפייה';
    };
    update(true);
    more.addEventListener('click', () => {
      const collapsed = grid.classList.contains('gallery-collapsed');
      update(!collapsed);
      if (!collapsed) document.getElementById('gallery').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    });
    document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
      const all = button.dataset.filter === 'all';
      more.hidden = !all;
      grid.classList.toggle('gallery-collapsed', all);
      if (all) update(true);
      else {
        const visible = [...grid.querySelectorAll('.video-card')].filter(card => !card.hidden).length;
        if (visible === 1) count.textContent = 'סרטון אחד לצפייה';
      }
    }));
  }
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.06, rootMargin: '0px 0px 25px 0px' });
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
    document.documentElement.classList.add('has-motion');
  }
})();
