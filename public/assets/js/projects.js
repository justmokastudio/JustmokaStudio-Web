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

const shelfProjectObjectives = {
  armando: 'Gestionar el inventario, los catálogos y los almacenes de una tienda de iluminación automotriz.',
  mercado: 'Recorrer el catálogo de temporada y preparar una cesta de compra.',
  norte: 'Organizar la consulta de obras por tipología y presentar la información de cada proyecto.',
  turno: 'Consultar horarios disponibles y revisar los datos del turno antes de confirmarlo.',
  nexo: 'Dar seguimiento a las solicitudes, sus responsables y su estado.'
};

function initShelfDetails(shelf, getFocusFallback) {
  const dialog = shelf.querySelector('.shelf-modal');
  const close = dialog.querySelector('.shelf-modal-close');
  const scroll = dialog.querySelector('.shelf-modal-scroll');
  const title = dialog.querySelector('#shelf-modal-title');
  const number = dialog.querySelector('.shelf-modal-number');
  const category = dialog.querySelector('.shelf-modal-category');
  const type = dialog.querySelector('.shelf-modal-type');
  const visual = dialog.querySelector('.shelf-modal-visual');
  const description = dialog.querySelector('.shelf-modal-description');
  const content = dialog.querySelector('.shelf-modal-content');
  let opener;
  let startedOutside = false;

  function createBlock(label, path, ...body) {
    const block = document.createElement('div');
    block.className = 'shelf-modal-block';
    const heading = document.createElement('h4');
    heading.append(createShelfIcon(path), label);
    block.append(heading, ...body);
    return block;
  }

  function protectImage(image) {
    function showFallback() {
      const fallback = document.createElement('p');
      fallback.className = 'shelf-modal-image-fallback';
      fallback.textContent = 'Imagen no disponible. ' + image.alt;
      image.replaceWith(fallback);
    }
    image.addEventListener('error', showFallback, { once: true });
    if (image.complete && image.currentSrc && !image.naturalWidth) showFallback();
  }

  function fillDetails(project) {
    const key = project.card.dataset.project;
    dialog.dataset.project = key;
    title.textContent = project.heading.textContent;
    number.textContent = project.number.textContent;
    category.textContent = project.category.textContent;
    type.textContent = project.card.querySelector('.shelf-type').textContent;
    description.textContent = project.card.querySelector('.shelf-description').textContent;

    const cover = project.card.querySelector('.shelf-visual').cloneNode(true);
    const image = cover.querySelector('img');
    if (image) image.loading = 'eager';
    visual.replaceChildren(cover);

    const goal = document.createElement('p');
    goal.textContent = shelfProjectObjectives[key];
    const infrastructure = project.details.querySelector('p');
    const contribution = document.createElement('p');
    contribution.textContent = infrastructure
      ? infrastructure.textContent.replace(/^Infraestructura: (\w)/, (_, initial) => initial.toUpperCase())
      : 'Maqueta estática en HTML y CSS. Despliegue sin documentar.';
    const technical = createBlock('Nuestra aportación', 'M12 2l1.9 5.1L19 9l-5.1 1.9L12 16l-1.9-5.1L5 9l5.1-1.9z M5 15v6m-3-3h6m12-5v6m-3-3h6', contribution);
    if (key === 'armando') technical.append(shelf.querySelector('.shelf-case-gallery').content.cloneNode(true));
    content.replaceChildren(
      createBlock('Objetivo', 'M20 11a8 8 0 1 1-7-7 M16 12a4 4 0 1 1-4-4 M12 12l8-8m-4 0h4v4', goal),
      createBlock('Principales funciones', shelfProjectIcons.nexo, project.details.querySelector('ul').cloneNode(true)),
      createBlock('Tecnologías', 'M8 7l-5 5 5 5m8-10l5 5-5 5m-3-13l-2 16', project.card.querySelector('.shelf-tech').cloneNode(true)),
      technical
    );
    dialog.querySelectorAll('img').forEach(protectImage);
  }

  function dismiss() {
    if (!dialog.hasAttribute('data-expanded')) return;
    dialog.removeAttribute('data-expanded');
    Promise.allSettled(dialog.getAnimations().map(animation => animation.finished)).then(() => {
      if (dialog.open) dialog.close();
    });
  }

  function isBackdrop(event) {
    if (event.target !== dialog) return false;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    return event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom;
  }

  close.addEventListener('click', dismiss);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    dismiss();
  });
  dialog.addEventListener('pointerdown', event => { startedOutside = isBackdrop(event); });
  dialog.addEventListener('click', event => {
    if (startedOutside && isBackdrop(event)) dismiss();
    startedOutside = false;
  });
  dialog.addEventListener('close', () => {
    if (dialog.open || !opener) return;
    dialog.removeAttribute('data-expanded');
    const target = opener.closest('[inert], [hidden]') ? getFocusFallback() : opener;
    target.focus({ preventScroll: true });
    opener = undefined;
  });
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const last = content.querySelector('summary') ?? scroll;
    if (event.shiftKey ? event.target !== close : event.target !== last) return;
    event.preventDefault();
    (event.shiftKey ? last : close).focus();
  });

  return project => {
    if (dialog.open) return;
    fillDetails(project);
    opener = project.trigger;
    const anchor = opener.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    const height = document.documentElement.clientHeight;
    const offsetX = Math.max(-34, Math.min(34, (anchor.left + anchor.width / 2 - width / 2) * .15));
    const offsetY = Math.max(-28, Math.min(28, (anchor.top + anchor.height / 2 - height / 2) * .15));
    dialog.style.setProperty('--shelf-expand-x', offsetX + 'px');
    dialog.style.setProperty('--shelf-expand-y', offsetY + 'px');
    dialog.classList.toggle('shelf-modal--reserve-scrollbar', innerWidth > width);
    dialog.showModal();
    scroll.scrollTop = 0;
    dialog.setAttribute('data-expanded', '');
  };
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
  const mobile = window.matchMedia('(width < 700px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let mobileExpanded = true;
  let mobileFollowFrame = 0;
  let desktopPrepared = false;
  const showDetails = initShelfDetails(shelf, () => {
    const project = projects[active];
    return mobile.matches ? project.mobileToggle : project.heading;
  });

  const projects = [...stack.querySelectorAll('.shelf-card')].map((card, index) => {
    const heading = card.querySelector('h3');
    const body = card.querySelector('.shelf-body');
    const number = card.querySelector('.shelf-number');
    const category = card.querySelector('.shelf-category');
    const details = card.querySelector('.shelf-features');
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'shelf-info-button';
    trigger.textContent = 'Ver detalles';
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-controls', modal.id);
    trigger.addEventListener('click', () => showDetails(projects[index]));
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
      const { card, spine, heading } = project;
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

    }
  }

  function keepMobileToggleVisible(toggle, closingPanel) {
    // Compensa solo la parte de la contracción que ocultaría el botón bajo la cabecera fija.
    const limit = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 8;
    let lastScroll = window.scrollY;
    function follow() {
      if (window.scrollY > lastScroll + 1) return;
      const top = toggle.getBoundingClientRect().top;
      if (top < limit) window.scrollBy({ top: top - limit, behavior: 'instant' });
      lastScroll = window.scrollY;
      if (closingPanel.getAnimations().length) mobileFollowFrame = requestAnimationFrame(follow);
    }
    mobileFollowFrame = requestAnimationFrame(follow);
  }

  function syncMobileLayout() {
    cancelAnimationFrame(mobileFollowFrame);
    mobileExpanded = true;
    for (const [index, project] of projects.entries()) {
      const { body, card, heading, number, category } = project;
      if (mobile.matches && !project.mobilePanel?.isConnected) {
        if (!project.mobileToggle) {
          const title = document.createElement('h3');
          title.className = 'shelf-mobile-heading';
          title.id = heading.id + '-movil';
          const toggle = document.createElement('button');
          toggle.type = 'button';
          toggle.className = 'shelf-mobile-toggle';
          toggle.setAttribute('aria-controls', body.id);
          const ordinal = number.cloneNode(true);
          ordinal.setAttribute('aria-hidden', 'true');
          const label = document.createElement('span');
          label.className = 'shelf-mobile-label';
          const name = document.createElement('span');
          name.className = 'shelf-mobile-name';
          name.textContent = heading.textContent;
          label.append(category.cloneNode(true), name);
          const icon = document.createElement('span');
          icon.className = 'shelf-mobile-icon';
          icon.setAttribute('aria-hidden', 'true');
          toggle.append(ordinal, label, icon);
          title.append(toggle);

          const panel = document.createElement('div');
          panel.className = 'shelf-mobile-panel';
          toggle.addEventListener('click', () => {
            cancelAnimationFrame(mobileFollowFrame);
            const previous = projects[active];
            const top = toggle.getBoundingClientRect().top;
            const follow = mobileExpanded && index > active && top >= 0 && top < window.innerHeight;
            if (previous.body.contains(document.activeElement)) toggle.focus({ preventScroll: true });
            mobileExpanded = index !== active || !mobileExpanded;
            select(index);
            if (follow) keepMobileToggleVisible(toggle, previous.mobilePanel);
          });
          Object.assign(project, { mobileTitle: title, mobileToggle: toggle, mobilePanel: panel });
        }
        project.mobilePanel.append(body);
        card.append(project.mobileTitle, project.mobilePanel);
        card.setAttribute('aria-labelledby', project.mobileTitle.id);
      } else if (!mobile.matches && project.mobilePanel?.isConnected) {
        project.mobilePanel.replaceWith(body);
        project.mobileTitle.remove();
        card.setAttribute('aria-labelledby', heading.id);
      }
    }
  }

  function syncCards() {
    for (const [index, project] of projects.entries()) {
      const current = index === active;
      const secondary = !mobile.matches && !current;
      project.card.dataset.depth = String((index - active + projects.length) % projects.length);
      project.card.toggleAttribute('data-active', desktop.matches && current);
      project.body.hidden = !desktop.matches && secondary;
      project.body.inert = mobile.matches ? !current || !mobileExpanded : desktop.matches && secondary;
      project.spine.hidden = mobile.matches || (!desktop.matches && current);
      project.spine.inert = desktop.matches && current;
      if (mobile.matches) project.mobileToggle.setAttribute('aria-expanded', String(!project.body.inert));
    }
  }

  function select(index, focus) {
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
    if (mobile.matches) return;
    if (focus === 'dot') project.dot.focus({ preventScroll: true });
    if (focus === 'heading' || (focusWasInCard && previous !== project)) {
      project.heading.focus({ preventScroll: true });
    }
    if (previous !== project) {
      announcement.textContent = 'Proyecto ' + (active + 1) + ' de ' + projects.length + '. ' + project.heading.textContent + '.';
    }
  }

  function syncLayout() {
    const focused = document.activeElement;
    syncMobileLayout();
    nav.hidden = mobile.matches;
    position.hidden = mobile.matches;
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
      const triggerIcon = project.trigger.querySelector('svg');
      if (desktop.matches && !triggerIcon) {
        project.trigger.append(createShelfIcon('M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20z M12 11v6 M12 7h.01'));
      } else if (!desktop.matches) {
        triggerIcon?.remove();
      }
    }
    if (!focused.isConnected || focused.closest('[inert], [hidden]')) {
      const target = mobile.matches ? projects[active].mobileToggle : projects[active].heading;
      target.focus({ preventScroll: true });
    }
    else if (nav.contains(focused) || position.contains(focused) ||
      (stack.contains(focused) && focused !== document.activeElement)) {
      focused.focus({ preventScroll: true });
    }
  }

  nav.querySelector('.shelf-prev').addEventListener('click', () => select(active - 1));
  nav.querySelector('.shelf-next').addEventListener('click', () => select(active + 1));
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) stack.removeAttribute('data-motion');
  });
  shelf.addEventListener('keydown', event => {
    if (modal.open || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
    if (mobile.matches) {
      const index = projects.findIndex(({ mobileToggle }) => mobileToggle === event.target);
      if (index < 0) return;
      const indices = { ArrowUp: index - 1, ArrowDown: index + 1, Home: 0, End: projects.length - 1 };
      if (!Object.hasOwn(indices, event.key)) return;
      event.preventDefault();
      const next = (indices[event.key] + projects.length) % projects.length;
      projects[next].mobileToggle.focus();
      return;
    }
    const indices = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: projects.length - 1 };
    if (!Object.hasOwn(indices, event.key)) return;
    event.preventDefault();
    const focus = position.contains(event.target) ? 'dot' : undefined;
    select(indices[event.key], event.target.closest('.shelf-spine') ? 'heading' : focus);
  });
  // Permite deslizar sobre la imagen ampliable sin abrirla al terminar el gesto.
  let start = null;
  let swiped = false;
  stack.addEventListener('pointerdown', event => {
    swiped = false;
    start = !mobile.matches && !desktop.matches && event.isPrimary && event.pointerType === 'touch'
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
  shelf.classList.add('is-ready');
  mobile.addEventListener('change', syncLayout);
  desktop.addEventListener('change', syncLayout);
}

const projectShelf = document.querySelector('#proyectos.shelf');
if (projectShelf) {
  initProjectShelf(projectShelf);
}
