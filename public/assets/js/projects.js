'use strict';

const shelfProjectIcons = {
  armando: 'M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10 M7.5 5l9 4',
  mercado: 'M2 3h3l3 12h10l3-9H6 M8 15l-1 3h12 M9 21h.01 M17 21h.01',
  norte: 'M2 21h20 M4 21V3h10v18 M14 9h6v12 M7.5 7h3 M7.5 11h3 M7.5 15h3 M9 21v-3 M17 13h.01 M17 17h.01',
  turno: 'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M7 3v4 M17 3v4 M3 10h18 M8 14h.01 M12 14h.01 M16 14h.01 M8 17h.01 M12 17h.01',
  nexo: 'M12 3l9 5-9 5-9-5z M3 12l9 5 9-5 M3 16l9 5 9-5'
};

function createShelfIcon(pathData) {
  const namespace = 'http://www.w3.org/2000/svg';
  const icon = document.createElementNS(namespace, 'svg');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(namespace, 'path');
  path.setAttribute('d', pathData);
  icon.append(path);
  return icon;
}

function initProjectShelf(shelf) {
  const headingGroup = shelf.querySelector('.shelf-heading');
  const stack = shelf.querySelector('.shelf-stack');
  const nav = shelf.querySelector('.shelf-nav');
  const position = shelf.querySelector('.shelf-position');
  const controls = shelf.querySelector('.shelf-controls');
  const count = shelf.querySelector('.shelf-count');
  const announcement = shelf.querySelector('.shelf-announcement');
  const modal = shelf.querySelector('.shelf-modal');
  const desktop = window.matchMedia('(min-width: 1024px)');
  const mobile = window.matchMedia('(max-width: 699px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let openDialog;
  let opener;
  let desktopPrepared = false;
  let mobileResize;
  let mobileAnchors = [];
  let mobileFrame = 0;
  let mobileScrollPending = false;

  function bindDialog(dialog) {
    const close = dialog.querySelector('.shelf-modal-close');
    let startedOutside = false;
    function isOutside(event) {
      if (event.target !== dialog) return false;
      const { left, right, top, bottom } = dialog.getBoundingClientRect();
      return event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom;
    }
    dialog.addEventListener('pointerdown', event => { startedOutside = isOutside(event); });
    dialog.addEventListener('click', event => {
      if (startedOutside && isOutside(event)) dialog.close();
    });
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => {
      if (openDialog !== dialog || dialog.open) return;
      openDialog = undefined;
      document.body.classList.remove('shelf-modal-open');
      const target = opener.closest('[inert], [hidden]') ? projects[active].heading : opener;
      target.focus({ preventScroll: true });
    });
    return close;
  }
  const legacyClose = bindDialog(modal);

  function fillDialog(dialog, project, separate) {
    const { heading, details, card } = project;
    dialog.querySelector('h3').textContent = heading.textContent;
    const content = dialog.querySelector('.shelf-modal-content');
    const featuresTitle = document.createElement('h4');
    featuresTitle.textContent = 'Funcionalidades';
    const techTitle = document.createElement('h4');
    techTitle.textContent = 'Tecnologías';
    content.replaceChildren(featuresTitle, details.querySelector('ul').cloneNode(true), techTitle,
      card.querySelector('.shelf-tech').cloneNode(true));

    const infrastructure = details.querySelector('p');
    if (infrastructure || separate) {
      const title = document.createElement('h4');
      title.textContent = 'Infraestructura';
      const description = document.createElement('p');
      description.textContent = infrastructure?.textContent ?? 'Maqueta estática en HTML y CSS. Despliegue sin documentar.';
      if (separate) {
        description.textContent = description.textContent.replace(/^Infraestructura: (\w)/, (_, initial) => initial.toUpperCase());
      }
      content.append(title, description);
    }
    if (separate && card.dataset.project === 'armando') {
      content.append(shelf.querySelector('.shelf-case-gallery').content.cloneNode(true));
    }
  }

  const projects = [...stack.querySelectorAll('.shelf-card')].map((card, index) => {
    const heading = card.querySelector('h3');
    const body = card.querySelector('.shelf-body');
    const number = card.querySelector('.shelf-number');
    const category = card.querySelector('.shelf-category');
    const details = card.querySelector('.shelf-features');
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'shelf-info-button';
    trigger.textContent = 'Información técnica';
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', () => {
      const project = projects[index];
      const dialog = desktop.matches ? project.dialog : modal;
      if (desktop.matches) {
        dialog.classList.toggle('shelf-modal--reserve-scrollbar', innerWidth > document.documentElement.clientWidth);
      } else {
        fillDialog(dialog, project, false);
      }
      document.body.classList.add('shelf-modal-open');
      opener = trigger;
      openDialog = dialog;
      dialog.showModal();
      dialog.scrollTop = 0;
      (project.dialog === dialog ? project.close : legacyClose).focus();
    });
    details.replaceWith(trigger);
    heading.tabIndex = -1;
    body.id = heading.id + '-ficha';

    const spine = document.createElement('button');
    spine.type = 'button';
    spine.className = 'shelf-spine';
    spine.setAttribute('aria-label', 'Ver ' + heading.textContent + ', ' + category.textContent);
    spine.setAttribute('aria-controls', body.id);
    spine.append(number.cloneNode(true), category.cloneNode(true));
    spine.addEventListener('click', () => select(index, 'heading'));
    card.addEventListener('click', event => {
      if (desktop.matches && index !== active && event.target === card) select(index, 'heading');
    });
    card.prepend(spine);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'shelf-dot';
    dot.setAttribute('aria-controls', body.id);
    dot.setAttribute('aria-label', 'Proyecto ' + number.textContent + ', ' + heading.textContent);
    dot.addEventListener('click', () => select(index));
    position.append(dot);

    return { card, body, heading, spine, dot, trigger, number, category, details };
  });

  function prepareDesktop() {
    if (desktopPrepared) return;
    desktopPrepared = true;
    for (const [index, project] of projects.entries()) {
      const { card, spine, heading, category, number } = project;
      card.dataset.slot = String(index);
      const name = document.createElement('span');
      name.className = 'shelf-spine-name';
      const [firstWord, ...rest] = heading.textContent.trim().split(/\s+/);
      name.append(firstWord, document.createElement('br'), rest.join(' '));
      spine.insertBefore(name, spine.querySelector('.shelf-category'));

      const preview = card.querySelector('.shelf-visual').cloneNode(true);
      preview.className = 'shelf-spine-preview';
      preview.setAttribute('aria-hidden', 'true');
      const icon = createShelfIcon(shelfProjectIcons[card.dataset.project]);
      icon.classList.add('shelf-spine-icon');
      spine.append(preview, icon);

      const dialog = modal.cloneNode(true);
      dialog.removeAttribute('open');
      const title = dialog.querySelector('h3');
      dialog.id = heading.id + '-detalles';
      title.id = dialog.id + '-titulo';
      dialog.setAttribute('aria-labelledby', title.id);
      dialog.classList.add('shelf-modal--desktop');
      dialog.querySelector('.shelf-modal-kicker').textContent = number.textContent + ' / ' + category.textContent;
      fillDialog(dialog, project, true);
      project.dialog = dialog;
      project.close = bindDialog(dialog);
      dialog.addEventListener('keydown', event => {
        if (event.key !== 'Tab') return;
        const last = dialog.querySelector('summary') ?? project.close;
        if (event.shiftKey ? event.target !== project.close : event.target !== last) return;
        event.preventDefault();
        (event.shiftKey ? last : project.close).focus();
      });
      shelf.append(dialog);
    }
  }

  function syncCards() {
    for (const [index, project] of projects.entries()) {
      const current = index === active;
      const secondary = !mobile.matches && !current;
      project.card.dataset.depth = String((index - active + projects.length) % projects.length);
      project.card.toggleAttribute('data-active', desktop.matches && current);
      project.body.hidden = !desktop.matches && secondary;
      project.body.inert = desktop.matches && secondary;
      project.spine.hidden = mobile.matches || (!desktop.matches && current);
      project.spine.inert = desktop.matches && current;
    }
  }

  function select(index, focus, fromScroll = false) {
    const previous = projects[active];
    const focusWasInCard = previous.body.contains(document.activeElement);
    const selected = (index + projects.length) % projects.length;
    if (desktop.matches && !reducedMotion.matches && selected !== active) {
      stack.setAttribute('data-motion', '');
    }
    active = selected;
    syncCards();
    previous.dot.removeAttribute('aria-current');
    const project = projects[active];
    project.dot.setAttribute('aria-current', 'true');
    const number = String(active + 1).padStart(2, '0');
    count.textContent = number + ' / ' + String(projects.length).padStart(2, '0');
    if (fromScroll) return;
    if (mobile.matches && mobileAnchors.length) {
      scrollToMobileProject(active, reducedMotion.matches ? 'instant' : 'smooth');
    }
    if (focus === 'dot') project.dot.focus({ preventScroll: true });
    if (focus === 'heading' || (focusWasInCard && previous !== project)) {
      project.heading.focus({ preventScroll: true });
    }
    if (previous !== project) {
      announcement.textContent = 'Proyecto ' + (active + 1) + ' de ' + projects.length + '. ' + project.heading.textContent + '.';
    }
  }

  function updateMobileSelection() {
    mobileFrame = 0;
    if (mobileScrollPending || !mobileAnchors.length) return;
    const stackTop = stack.getBoundingClientRect().top;
    const index = mobileAnchors.findLastIndex(({ offset, top }) => stackTop + offset <= top + 1);
    if (Math.max(0, index) !== active) select(Math.max(0, index), undefined, true);
  }

  function queueMobileSelection() {
    if (!mobileFrame) mobileFrame = requestAnimationFrame(updateMobileSelection);
  }

  function finishMobileScroll() {
    mobileScrollPending = false;
    queueMobileSelection();
  }

  function measureMobileCards() {
    const style = getComputedStyle(stack);
    const header = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const clearance = parseFloat(style.getPropertyValue('--shelf-mobile-clearance'));
    const step = parseFloat(style.getPropertyValue('--shelf-mobile-layer-step'));
    let offset = 0;
    mobileAnchors = projects.map(({ card }, index) => {
      offset += parseFloat(getComputedStyle(card).marginTop) || 0;
      const height = card.offsetHeight;
      const anchor = { offset, height, top: header + clearance + index * step };
      offset += height;
      return anchor;
    });
    for (const [index, { card }] of projects.entries()) {
      card.style.setProperty('--shelf-mobile-height', mobileAnchors[index].height + 'px');
    }
    queueMobileSelection();
  }

  function scrollToMobileProject(index, behavior, focused) {
    const { offset, top } = mobileAnchors[index];
    const naturalTop = window.scrollY + stack.getBoundingClientRect().top + offset;
    let destination = naturalTop - top;
    if (focused) {
      const relativeBottom = focused.getBoundingClientRect().bottom - projects[index].card.getBoundingClientRect().top;
      destination = Math.max(destination, naturalTop + relativeBottom - window.innerHeight + 16);
    }
    mobileScrollPending = behavior === 'smooth' && 'onscrollend' in window && Math.abs(destination - window.scrollY) > 1;
    window.scrollTo({ top: destination, behavior });
  }

  function trackMobileCards() {
    mobileResize?.disconnect();
    window.removeEventListener('scroll', queueMobileSelection);
    window.removeEventListener('scrollend', finishMobileScroll);
    window.removeEventListener('resize', measureMobileCards);
    cancelAnimationFrame(mobileFrame);
    mobileFrame = 0;
    mobileScrollPending = false;
    mobileAnchors = [];
    if (!mobile.matches) {
      for (const { card } of projects) {
        if (!card.hasAttribute('data-mobile-stack')) continue;
        card.removeAttribute('data-mobile-stack');
        card.style.removeProperty('--shelf-mobile-layer');
        card.style.removeProperty('--shelf-mobile-height');
      }
      return;
    }
    for (const [index, { card }] of projects.entries()) {
      card.setAttribute('data-mobile-stack', '');
      card.style.setProperty('--shelf-mobile-layer', index);
    }
    measureMobileCards();
    if ('ResizeObserver' in window) {
      mobileResize = new ResizeObserver(measureMobileCards);
      for (const { card } of projects) mobileResize.observe(card);
    }
    window.addEventListener('scroll', queueMobileSelection, { passive: true });
    window.addEventListener('scrollend', finishMobileScroll);
    window.addEventListener('resize', measureMobileCards);
  }

  function syncLayout() {
    const focused = document.activeElement;
    shelf.classList.toggle('is-mobile', mobile.matches);
    if (desktop.matches) {
      prepareDesktop();
      controls.hidden = false;
      controls.append(nav, position);
    } else if (!controls.hidden) {
      stack.removeAttribute('data-motion');
      headingGroup.append(nav);
      stack.after(position);
      controls.hidden = true;
    }
    syncCards();
    for (const project of projects) {
      project.trigger.textContent = desktop.matches ? 'Ver detalles' : 'Información técnica';
      if (desktop.matches) {
        project.trigger.setAttribute('aria-controls', project.dialog.id);
        project.trigger.append(createShelfIcon('M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20z M12 11v6 M12 7h.01'));
      } else {
        project.trigger.removeAttribute('aria-controls');
      }
    }
    if (focused.closest('[inert], [hidden]')) projects[active].heading.focus({ preventScroll: true });
    else if (nav.contains(focused) || position.contains(focused)) focused.focus({ preventScroll: true });
    if (shelf.classList.contains('is-ready')) trackMobileCards();
  }

  nav.querySelector('.shelf-prev').addEventListener('click', () => select(active - 1));
  nav.querySelector('.shelf-next').addEventListener('click', () => select(active + 1));
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) stack.removeAttribute('data-motion');
    if (mobile.matches) finishMobileScroll();
  });
  shelf.addEventListener('keydown', event => {
    if (openDialog?.open || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
    const indices = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: projects.length - 1 };
    if (!Object.hasOwn(indices, event.key)) return;
    event.preventDefault();
    const focus = position.contains(event.target) ? 'dot' : undefined;
    select(indices[event.key], event.target.closest('.shelf-spine') ? 'heading' : focus);
  });
  stack.addEventListener('focusin', event => {
    if (!mobileAnchors.length || !event.target.matches(':focus-visible')) return;
    const index = projects.findIndex(({ card }) => card.contains(event.target));
    if (index < 0) return;
    const rect = event.target.getBoundingClientRect();
    const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    if (!event.target.contains(hit)) scrollToMobileProject(index, 'instant', event.target);
  });

  // Permite deslizar sobre la imagen ampliable sin abrirla al terminar el gesto.
  let start = null;
  let swiped = false;
  stack.addEventListener('pointerdown', event => {
    swiped = false;
    start = !desktop.matches && event.isPrimary && event.pointerType === 'touch'
      ? { x: event.clientX, y: event.clientY, id: event.pointerId }
      : null;
  });
  stack.addEventListener('pointercancel', () => { start = null; });
  stack.addEventListener('pointerup', event => {
    if (!start || event.pointerId !== start.id || desktop.matches) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    start = null;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    swiped = true;
    select(active + (dx < 0 ? 1 : -1));
  });
  stack.addEventListener('click', event => {
    if (!swiped || event.detail === 0) return;
    swiped = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);

  syncLayout();
  select(0);
  nav.hidden = false;
  position.hidden = false;
  shelf.classList.add('is-ready');
  trackMobileCards();
  mobile.addEventListener('change', syncLayout);
  desktop.addEventListener('change', syncLayout);
}

const projectShelf = document.querySelector('#proyectos.shelf');
if (projectShelf) {
  initProjectShelf(projectShelf);
}
