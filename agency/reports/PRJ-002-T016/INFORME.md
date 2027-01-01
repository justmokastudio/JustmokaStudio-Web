# PRJ-002-T016 · Servicios Moka Realistic Bento

**31 de diciembre de 2026.** Sección implementada y verificada en local. Pendiente de aprobación visual del Director General. T015 queda aprobada definitivamente conforme a la orden de T016.

Frontend (04) implementó la cuadrícula, el icono y la entrada progresiva. QA y Ciberseguridad (07) revisó de forma independiente la implementación en Chrome. Coordinación optimizó los seis originales, verificó la integración y reunió las capturas.

## Recursos

Los seis originales WebP miden 1448 × 1086 px. Se trasladaron de `public/assets/services/` a [`agency/design/services-originals/`](../../design/services-originals/) con los mismos SHA-256. Las copias se redimensionaron y codificaron en WebP con Canvas de Chrome, sin recorte. Se comprobaron los márgenes transparentes y el alfa parcial de cada copia. La inspección visual sobre fondos claros y oscuros confirmó que se conservan sombras y detalles de la escena.

| Servicio | Original (bytes) | Optimizado (bytes) | Copia (px) |
| --- | ---: | ---: | --- |
| Desarrollo web | 916 648 | 146 906 | 1120 × 840 |
| Diseño | 944 042 | 65 214 | 690 × 518 |
| Ecommerce | 950 330 | 66 356 | 690 × 518 |
| Aplicaciones web | 982 022 | 69 232 | 680 × 510 |
| Sistemas de software | 900 148 | 71 164 | 680 × 510 |
| Mantenimiento | 954 830 | 61 858 | 680 × 510 |
| **Total** | **5 648 020** | **480 730** | **91,5 % menos** |

## Archivos

- [`public/index.html`](../../../public/index.html) contiene las seis tarjetas semánticas y el enlace «Conocer más» a `#contacto`.
- [`sections.css`](../../../public/assets/css/sections.css) define la cuadrícula, los temas y las transiciones de Servicios. [`main.js`](../../../public/assets/js/main.js) activa la entrada progresiva de las tarjetas.
- [`public/assets/img/services/`](../../../public/assets/img/services/) reúne las seis copias optimizadas y `coffee-bean.svg`.
- Se actualizaron `TASKS.md`, `STATUS.md`, `DECISIONS.md` y el informe de T015. Este directorio incorpora las seis capturas de T016.

## Verificación

- Chrome local 159.0.8154.113 por HTTP en 320, 360, 390, 430, 768, 1024, 1366, 1440 y 1920 px. QA añadió 719, 720, 1099 y 1100 px. Las tarjetas y sus imágenes cargaron sin solapes ni desbordamiento horizontal. Las dimensiones declaradas coinciden con los WebP. La consola quedó sin errores durante los recorridos comprobados. Frontend verificó el icono con ambos colores a 390 px por HTTP y al abrir el archivo local directamente.
- Clic en móvil y Tab + Enter en escritorio llegaron a `#contacto` con Desarrollo web preseleccionado. El foco presentó un contorno de 2 px. El contraste conservador más bajo de los textos medidos fue 4,63:1. La entrada se comprobó en movimiento normal y quedó desactivada en movimiento reducido. Con JavaScript bloqueado, las seis tarjetas siguieron visibles.
- La cabecera y el hero coincidieron píxel a píxel con `HEAD` a 360, 390, 768, 1366 y 1440 px en la misma configuración de Chrome. También se compararon las capturas históricas T015 a 360, 390 y 1440 px. La composición coincide, con diferencias de renderizado respecto de la captura histórica. La comparación de las demás secciones con `HEAD` conservó su HTML, geometría relativa y propiedades de estilo evaluadas en los nueve anchos.
- `node --check public/assets/js/main.js` y `git diff --check` terminaron con código 0.

**Límites.** La fidelidad se revisó contra la especificación escrita de Moka Realistic Bento. El repositorio no incluye un mockup gráfico de T016. Las pruebas de navegador se realizaron en Chrome local con tamaños emulados.

## Capturas

- Escritorio: [1440 px](services-desktop-1440.png) y [1366 px](services-desktop-1366.png).
- Tableta: [768 px](services-tablet-768.png).
- Móvil, sección completa: [390 px](services-mobile-390.png) y [360 px](services-mobile-360.png).
- [Transición de la portada a Servicios](hero-services-transition.png).
