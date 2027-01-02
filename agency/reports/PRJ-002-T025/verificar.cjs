// Ejecutar con Playwright disponible para Node y el sitio servido en local.
const assert = require('node:assert/strict');
const { chromium, firefox, webkit } = require('playwright');

const motores = { chromium, firefox, webkit };
const nombre = process.argv[2] || 'chromium';
const url = process.argv[3] || 'http://127.0.0.1:8000/';
const ventanas = [
  [320, 480], [320, 568], [360, 800], [390, 844], [430, 932], [568, 320],
  [768, 1024], [820, 1180], [844, 390], [1024, 580], [1024, 768],
  [1280, 800], [1366, 768], [1440, 900], [1920, 1080]
];

async function irAlPunto(page, progreso) {
  await page.evaluate(p => {
    const pista = document.getElementById('proceso').getBoundingClientRect();
    const pin = document.querySelector('.puzzle-pin');
    const inicio = scrollY + pista.top - parseFloat(getComputedStyle(pin).top);
    scrollTo({ top: inicio + p * (pista.height - pin.getBoundingClientRect().height), behavior: 'instant' });
  }, progreso);
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  return page.evaluate(() => {
    const piezas = [...document.querySelectorAll('.puzzle-piece')].map(pieza => ({
      opacidad: Number(pieza.style.opacity),
      posicion: pieza.getAttribute('transform')
    }));
    return {
      piezas,
      encajadas: piezas.filter(p => p.opacidad === 1 && p.posicion === 'translate(0 0) scale(1)').length,
      visibles: piezas.filter(p => p.opacidad > .02).length,
      indicador: document.querySelector('.puzzle-count').textContent,
      cierre: Number(document.querySelector('.puzzle-end').style.opacity),
      desbordamiento: document.documentElement.scrollWidth - document.documentElement.clientWidth
    };
  });
}

async function verificar() {
  const opciones = nombre === 'chromium' && process.env.CHROME_CHANNEL ? { channel: process.env.CHROME_CHANNEL } : {};
  const navegador = await motores[nombre].launch(opciones);
  try {
    for (const [width, height] of ventanas) {
      const page = await navegador.newPage({ viewport: { width, height } });
      await page.goto(url);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1200); // También se estabilizan las secciones anteriores al tablero.
      const inicio = await irAlPunto(page, 0);
      assert.equal(inicio.visibles, 0);
      for (const [p, encajadas] of [[.04, 0], [.21, 0], [.38, 1], [.45, 2], [.55, 2], [.625, 3], [.725, 3], [1, 5]]) {
        const estado = await irAlPunto(page, p);
        assert.equal(estado.encajadas, encajadas);
        assert.equal(estado.desbordamiento, 0);
        if ([.21, .38, .55, .725].includes(p)) assert.ok(estado.visibles >= encajadas + 2);
        if (p === 1) {
          assert.equal(estado.indicador, '05 / 05');
          assert.equal(estado.cierre, 1);
        }
      }
      assert.equal((await irAlPunto(page, .45)).encajadas, 2);
      assert.equal((await irAlPunto(page, 0)).visibles, inicio.visibles);
      await page.close();
      console.log(nombre, width, height, 'OK');
    }
  } finally {
    await navegador.close();
  }
}

verificar().catch(error => { console.error(error); process.exitCode = 1; });
