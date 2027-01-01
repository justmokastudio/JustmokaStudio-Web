# PRJ-002-T018 · Compactación definitiva del Bento en escritorio

**31 de diciembre de 2026.** Implementación verificada en Chrome local. La aprobación visual definitiva del Director General queda pendiente.

Frontend (04) ajustó exclusivamente `public/assets/css/sections.css` dentro del breakpoint de escritorio. QA y Ciberseguridad (07) revisó las anchuras principales y detectó un solapamiento visual en Mantenimiento. Frontend corrigió esa tarjeta y QA validó las capturas finales.

## Cambios

- Desarrollo web usa una composición horizontal con texto a la izquierda e imagen a la derecha.
- Diseño y Ecommerce conservan su disposición horizontal y reducen el espacio vertical.
- Aplicaciones web, Sistemas de software y Mantenimiento acercan textos e imágenes en una fila compacta. Mantenimiento reserva más ancho para el título.
- Los cambios están aislados en `@media (min-width: 1100px)`. No se modificaron HTML, JavaScript, imágenes, tipografías, colores, CTA, anclajes ni estilos móviles.

## Alturas individuales

Medidas en píxeles bajo el mismo viewport. T017 corresponde al estado previo.

| Viewport | Tarjeta | T017 | T018 |
| ---: | --- | ---: | ---: |
| 1366 | Desarrollo web | 665,0 | 441,0 |
| 1366 | Diseño | 321,5 | 209,6 |
| 1366 | Ecommerce | 321,6 | 209,6 |
| 1366 | Aplicaciones web | 417,4 | 288,7 |
| 1366 | Sistemas de software | 417,4 | 288,7 |
| 1366 | Mantenimiento | 417,4 | 288,7 |
| 1440 | Desarrollo web | 672,9 | 455,7 |
| 1440 | Diseño | 324,9 | 219,3 |
| 1440 | Ecommerce | 324,9 | 213,3 |
| 1440 | Aplicaciones web | 422,7 | 260,0 |
| 1440 | Sistemas de software | 422,7 | 260,0 |
| 1440 | Mantenimiento | 422,7 | 260,0 |
| 1920 | Desarrollo web | 683,7 | 456,7 |
| 1920 | Diseño | 329,8 | 219,3 |
| 1920 | Ecommerce | 329,8 | 213,3 |
| 1920 | Aplicaciones web | 423,7 | 260,0 |
| 1920 | Sistemas de software | 423,7 | 260,0 |
| 1920 | Mantenimiento | 423,7 | 260,0 |

En 1280 px, QA midió 413 px para Desarrollo web, 196,3 px para Diseño y Ecommerce, y 276,5 px para cada bloque inferior. A 1024 px se conserva la geometría de T017, con 405 px para Desarrollo web, 377,2 px para Diseño y Ecommerce, y 361,6 px para los bloques inferiores.

## Verificación

- Chrome local 159 verificó 1024, 1280, 1366, 1440 y 1920 px. Las tres capturas de escritorio muestran una composición compacta, legible y sin solapamientos.
- La captura móvil a 390 px coincide byte a byte con la evidencia de T017. Las secciones protegidas y el Header/Hero no presentaron diferencias frente a la referencia.
- No hubo overflow global o interno, solicitudes fallidas ni errores de consola. `node --check public/assets/js/main.js` y `git diff --check` terminaron con código 0.

## Capturas

- [1366 px](services-desktop-1366.png)
- [1440 px](services-desktop-1440.png)
- [1920 px](services-desktop-1920.png)
- [Móvil 390 px](services-mobile-390.png)

**Limitación.** La revisión se realizó en Chrome local con tamaños emulados. No se publicó ni se hizo push.
