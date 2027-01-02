'use strict';

(() => {
  const section = document.getElementById('proceso');
  if (!section || !window.ResizeObserver) return;

  const pin = section.querySelector('.puzzle-pin');
  const board = section.querySelector('.puzzle-board');
  const launch = section.querySelector('.puzzle-launch');
  const pieces = [...section.querySelectorAll('.puzzle-piece')];
  const stages = [...section.querySelectorAll('.puzzle-copy li')];
  const dots = [...section.querySelectorAll('.puzzle-dots i')];
  const count = section.querySelector('.puzzle-count');
  const meter = section.querySelector('.puzzle-meter-fill');
  const end = section.querySelector('.puzzle-end');
  const signature = end.querySelector('.puzzle-signature');
  const signatureLine = signature?.querySelector('path');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const stride = .70; // Una unidad por etapa, 30 % compartido con la siguiente.
  const assembledAt = (pieces.length - 1) * stride + 1;
  const signatureStart = assembledAt + .08;
  const signatureDuration = .38;
  const duration = signatureStart + signatureDuration + .24;

  let start = 0;
  let distance = 1;
  let origins = [];
  let lastProgress = -1;
  let lastStage = -1;
  let frame = 0;
  let needsMeasure = true;

  const clamp = value => Math.min(1, Math.max(0, value));
  function smooth(value) {
    const t = clamp(value);
    return t * t * (3 - 2 * t);
  }

  function glide(value) {
    const t = clamp(value);
    return t * t * t * (t * (6 * t - 15) + 10);
  }

  // Agrupar las medidas aquí evita consultar el layout al hacer scroll.
  function measure() {
    const navHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'));
    const pinHeight = pin.getBoundingClientRect().height;
    const pinTop = Math.min(navHeight, window.innerHeight - pinHeight);
    const track = section.getBoundingClientRect();
    start = window.scrollY + track.top - pinTop;
    distance = Math.max(1, track.height - pinHeight);

    // El hueco de salida está en HTML. Convertir sus límites al espacio local
    // del tablero permite mover el mismo grupo SVG tanto en móvil como en escritorio.
    const rect = launch.getBoundingClientRect();
    const inverse = board.getScreenCTM().inverse();
    const corner = new DOMPoint(rect.left, rect.top).matrixTransform(inverse);
    const opposite = new DOMPoint(rect.right, rect.bottom).matrixTransform(inverse);
    const width = opposite.x - corner.x;
    const height = opposite.y - corner.y;
    const boardRect = board.getBoundingClientRect();
    const entersFromBelow = rect.top >= boardRect.bottom;
    origins = pieces.map(piece => {
      const box = piece.getBBox();
      const scale = Math.min(width / box.width, height / box.height);
      return {
        scale,
        x: corner.x + width / 2 - scale * (box.x + box.width / 2),
        y: corner.y + height / 2 - scale * (box.y + box.height / 2),
        centerX: box.x + box.width / 2,
        centerY: box.y + box.height / 2,
        entryX: entersFromBelow ? 0 : width * .075,
        entryY: entersFromBelow ? height * .12 : 0
      };
    });
    pin.style.setProperty('--pin-top', pinTop + 'px');
    lastProgress = -1;
    needsMeasure = false;
  }

  function render() {
    frame = 0;
    if (motion.matches) return;
    if (needsMeasure) measure();
    // La curva espacial es suave, pero el progreso sigue directamente al scroll.
    // Una amortiguación temporal dejaría piezas en movimiento al detenerse o
    // invertir el sentido y podría retrasar el cierre al salir del tramo sticky.
    const progress = clamp((window.scrollY - start) / distance);
    if (progress === lastProgress) return;
    lastProgress = progress;
    const time = progress * duration;

    pieces.forEach((piece, index) => {
      const local = time - index * stride;
      const appearance = smooth(local / .29);
      const travel = glide((local - .22) / .78);
      const remaining = 1 - travel;
      const origin = origins[index];
      const entry = 1 - appearance;
      const nominalScale = 1 + (origin.scale - 1) * remaining;
      const shrink = nominalScale * .045 * entry;
      const scale = nominalScale - shrink;
      const x = origin.x * remaining + origin.centerX * shrink + origin.entryX * entry;
      const y = origin.y * remaining + origin.centerY * shrink + origin.entryY * entry;
      piece.setAttribute('transform', 'translate(' + x + ' ' + y + ') scale(' + scale + ')');
      piece.style.opacity = appearance;
    });

    // El relevo mantiene una opacidad legible sin superponer dos textos.
    const active = Math.min(stages.length - 1, Math.max(0, Math.floor((time - .13) / stride)));
    const complete = time >= assembledAt;
    const since = time - (active * stride + .13);
    const until = active === stages.length - 1 ? assembledAt - time : stride - since;
    const fadeIn = active ? smooth(since / .085) : 1;
    const fadeOut = smooth(until / .085);
    const strength = Math.min(fadeIn, fadeOut);
    stages.forEach((stage, index) => {
      stage.style.opacity = index === active && !complete ? .68 + .32 * strength : 0;
      stage.style.transform = index === active && !complete
        ? 'translateY(' + (5 * (fadeOut - fadeIn)) + 'px)'
        : '';
    });
    end.style.opacity = complete ? .76 + .24 * smooth((time - assembledAt) / .08) : 0;
    if (signature) {
      const reveal = clamp((time - signatureStart) / signatureDuration);
      signature.style.setProperty('--signature-progress', reveal);
      signatureLine?.setAttribute('stroke-dashoffset', 1 - clamp((reveal - .72) / .28));
    }
    meter.style.transform = 'scaleX(' + (.12 + .88 * clamp(time / assembledAt)) + ')';
    if (active !== lastStage) {
      count.textContent = String(active + 1).padStart(2, '0') + ' / 05';
      dots.forEach((dot, index) => dot.classList.toggle('is-lit', index <= active));
      lastStage = active;
    }
    section.classList.add('is-rendered');
  }

  function schedule() {
    if (!frame && !motion.matches) frame = requestAnimationFrame(render);
  }

  function invalidate() {
    needsMeasure = true;
    schedule();
  }

  function setMode() {
    section.classList.toggle('is-interactive', !motion.matches);
    if (!motion.matches) {
      // La primera medición y el estado inicial se resuelven antes de pintar
      // la disposición sticky (también al recuperar el movimiento).
      needsMeasure = true;
      if (frame) cancelAnimationFrame(frame);
      render();
      return;
    }
    section.classList.remove('is-rendered');
    pin.style.removeProperty('--pin-top');
    for (const piece of pieces) {
      piece.removeAttribute('transform');
      piece.style.removeProperty('opacity');
    }
    for (const stage of stages) {
      stage.style.removeProperty('opacity');
      stage.style.removeProperty('transform');
    }
    end.style.removeProperty('opacity');
    if (signature) signature.style.removeProperty('--signature-progress');
    signatureLine?.removeAttribute('stroke-dashoffset');
    meter.style.removeProperty('transform');
    count.textContent = '05 / 05';
    dots.forEach(dot => dot.classList.add('is-lit'));
    lastStage = -1;
  }

  const observer = new ResizeObserver(invalidate);
  for (const element of [document.body, section, pin, board, launch]) observer.observe(element);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', invalidate);
  window.addEventListener('pageshow', invalidate);
  window.visualViewport?.addEventListener('resize', invalidate);
  document.fonts.ready.then(invalidate);
  motion.addEventListener('change', setMode);
  setMode();
})();
