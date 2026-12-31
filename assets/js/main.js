'use strict';
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
if (menu && nav) {
  const mobile = window.matchMedia('(max-width: 760px)');
  function closeMenu() {
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Abrir menú');
    nav.hidden = mobile.matches;
  }
  function syncMenu() { menu.hidden = !mobile.matches; closeMenu(); }
  syncMenu();
  mobile.addEventListener('change', syncMenu);
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') === 'true';
    if (open) closeMenu();
    else { menu.setAttribute('aria-expanded', 'true'); menu.setAttribute('aria-label', 'Cerrar menú'); nav.hidden = false; }
  });
  nav.addEventListener('click', e => { if (e.target.closest('a') && mobile.matches) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
}
const form = document.querySelector('#contact-form');
if (form) {
  form.querySelector("button[type=submit]").disabled = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get('nombre') || '').trim();
    const message = String(data.get('mensaje') || '').trim();
    if (!name || !message) {
      document.querySelector('#form-status').textContent = 'Completa tu nombre y describe tu proyecto.';
      return;
    }
    const lines = ['Hola JUST MOKA STUDIO, me gustaría conversar sobre un proyecto.', '', `Nombre: ${name}`, `Servicio: ${data.get('servicio')}`];
    const email = String(data.get('correo') || '').trim();
    if (email) lines.push(`Correo: ${email}`);
    lines.push(`Proyecto: ${message}`);
    const url = new URL('https://wa.me/51977320912');
    url.searchParams.set('text', lines.join('\n'));
    document.querySelector('#form-status').textContent = 'Tu consulta está preparada. Confirma el envío en WhatsApp.';
    window.location.assign(url.toString());
  });
}
const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());
