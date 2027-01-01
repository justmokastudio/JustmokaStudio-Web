'use strict';

function initHeader(header) {
  const menu = header.querySelector('.menu-toggle');
  const nav = header.querySelector('#navigation');
  const brand = header.querySelector('.brand');
  const desktop = window.matchMedia('(min-width: 1024px)');
  const links = [...header.querySelectorAll('#navigation a, .nav-cta')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));

  function setMenu(open) {
    nav.hidden = !desktop.matches && !open;
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }

  function syncMenu() {
    const focused = document.activeElement;
    menu.hidden = desktop.matches;
    setMenu(false);
    if (nav.hidden && nav.contains(focused)) menu.focus();
    if (menu.hidden && focused === menu) nav.querySelector('a').focus();
  }

  function closeOutside(event) {
    if (!desktop.matches && !nav.hidden && !menu.contains(event.target) && !nav.contains(event.target)) {
      setMenu(false);
    }
  }

  // La última sección puede quedar por debajo de la cabecera incluso al final de la página.
  function updatePosition() {
    // La fila de marca conserva su altura aunque el menú móvil esté desplegado.
    const top = brand.offsetHeight + Math.min(96, window.innerHeight * .15);
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
    let current = links.length - 1;
    while (!atEnd && current > 0 && sections[current].getBoundingClientRect().top > top) {
      current--;
    }

    header.classList.toggle('is-scrolled', window.scrollY > 8);
    if (links[current].hasAttribute('aria-current')) return;
    for (const link of links) link.removeAttribute('aria-current');
    links[current].setAttribute('aria-current', 'location');
  }

  desktop.addEventListener('change', syncMenu);
  menu.addEventListener('click', () => setMenu(nav.hidden));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !desktop.matches && !nav.hidden) {
      setMenu(false);
      menu.focus();
    }
  });
  window.addEventListener('scroll', updatePosition, { passive: true });
  window.addEventListener('resize', updatePosition);
  window.addEventListener('pageshow', updatePosition);

  syncMenu();
  header.classList.add('is-ready');
  updatePosition();
}

initHeader(document.querySelector('.site-header'));

const form = document.querySelector('#contact-form');
const service = document.querySelector('#service');
const message = document.querySelector('#message');

for (const link of document.querySelectorAll('[data-service]')) {
  link.addEventListener('click', () => {
    service.value = link.dataset.service;
  });
}

message.addEventListener('input', () => message.setCustomValidity(''));
form.addEventListener('submit', event => {
  event.preventDefault();
  const project = message.value.trim();
  if (!project) {
    message.setCustomValidity('Cuéntanos brevemente tu idea.');
    message.reportValidity();
    return;
  }

  const name = document.querySelector('#name').value.trim();
  const lines = ['Hola, JUST MOKA STUDIO. Me gustaría conversar sobre un proyecto.', ''];
  if (name) lines.push(`Nombre: ${name}`);
  lines.push(`Servicio: ${service.selectedOptions[0].text}`, `Proyecto: ${project}`);

  const url = new URL(form.action);
  url.searchParams.set('text', lines.join('\n'));
  window.location.assign(url.href);
});

form.hidden = false;
document.querySelector('#year').textContent = String(new Date().getFullYear());

if ('IntersectionObserver' in window) {
  const serviceCards = document.querySelectorAll('#servicios .service-card');
  const cardObserver = new IntersectionObserver(entries => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('is-entering');
      cardObserver.unobserve(target);
    }
  }, { threshold: .15 });

  for (const card of serviceCards) cardObserver.observe(card);
}
