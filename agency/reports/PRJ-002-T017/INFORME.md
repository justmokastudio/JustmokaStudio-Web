# PRJ-002-T017 · Refinamiento visual de Servicios

**31 de diciembre de 2026.** Refinamiento implementado y verificado en local. La aprobación visual definitiva del Director General queda pendiente.

Frontend (04) compactó exclusivamente Servicios. QA y Ciberseguridad (07) hizo la revisión independiente posterior. No se generaron imágenes ni se modificaron recursos.

## Cambios

- Se eliminó `ESTUDIO DIGITAL CREATIVO` solo del encabezado de Servicios. La etiqueta del Hero permanece.
- Se redujo el espacio superior, la separación del encabezado y el padding interno de las tarjetas. La cuadrícula, las seis tarjetas, sus imágenes, etiquetas, tipografías, colores y CTA se conservaron.
- `#servicios` usa `scroll-margin-top: 0` y mantiene la reserva global de `scroll-padding-top`. Hero y Navbar llegan al mismo punto, sin compensaciones duplicadas.

## Alturas de Servicios

| Viewport | Antes T016 | Después T017 | Reducción |
| ---: | ---: | ---: | ---: |
| 320 px | 2.502 px | 2.371 px | 5,2 % |
| 360 px | 2.597 px | 2.457 px | 5,4 % |
| 390 px | 2.641 px | 2.495 px | 5,5 % |
| 430 px | 2.668 px | 2.522 px | 5,5 % |
| 768 px | 1.293 px | 1.191 px | 7,9 % |
| 1024 px | 1.505 px | 1.348 px | 10,4 % |
| 1366 px | 1.483 px | 1.243 px | 16,2 % |
| 1440 px | 1.543 px | 1.290 px | 16,4 % |
| 1920 px | 1.580 px | 1.305 px | 17,4 % |

## Verificación

- Chrome local 159 verificó 320, 360, 390, 430, 768, 1024, 1366, 1440 y 1920 px. QA repitió ambos recorridos de llegada, desde el indicador del Hero y desde el Navbar. El H2 quedó a 32 ± 0,1 px de la cabecera en los 18 recorridos.
- Las seis tarjetas conservaron su orden, legibilidad y proporciones. No hubo solapes ni desbordamiento horizontal. Las imágenes cargaron, el CTA llegó a `#contacto` y seleccionó `web`.
- La etiqueta del Hero siguió presente. QA no detectó solicitudes fallidas, errores ni avisos de consola. Se compararon las secciones protegidas con la versión T016.
- `node --check public/assets/js/main.js` y `git diff --check` terminaron con código 0.

## Capturas

- [Servicios escritorio 1440](services-desktop-1440.png), [1366](services-desktop-1366.png).
- [Servicios móvil 390](services-mobile-390.png), [360](services-mobile-360.png).
- [Anclaje escritorio](services-anchor-desktop.png) y [anclaje móvil](services-anchor-mobile.png).

**Limitación.** La revisión visual se realizó en Chrome local con tamaños emulados. T017 no incluye un mockup gráfico adicional.
