# QA · PRJ-002-T023 · Moka Vertical Expand

La verificación se realizó con Google Chrome 159.0.8154.113 para Windows mediante Chrome DevTools Protocol. Se sirvió `public/` en local y se comparó con una copia de esa carpeta tomada antes de editar. La entrada táctil se emuló en Chrome.

## Móvil y tableta

| Ventana de Chrome | Vista | Menor altura de un encabezado táctil | Desbordamiento horizontal |
| --- | --- | ---: | ---: |
| 320 × 568 | Acordeón vertical | 54 px | 0 px |
| 360 × 800 | Acordeón vertical | 56 px | 0 px |
| 390 × 844 | Acordeón vertical | 58 px | 0 px |
| 430 × 932 | Acordeón vertical | 61 px | 0 px |
| 699 × 900 | Acordeón vertical | 70 px | 0 px |
| 768 × 1024 | Repisa de tableta | — | 0 px |

- Armando Faros se abrió al cargar. Se recorrieron los cinco proyectos y se comprobó el orden, la apertura exclusiva, el cierre, la relación `aria-controls` y la exclusión de los paneles cerrados mediante `inert`.
- La pulsación táctil cambió de Armando Faros a Mercado Raíz. El muestreo de 24 fotogramas constató la contracción y la expansión progresivas. A 390 × 460 px el encabezado pulsado quedó visible a unos 80 px del borde superior, por debajo de la barra fija.
- Con movimiento reducido, las transiciones de altura se resolvieron de inmediato. Pasaron las pruebas de foco con Tab, flechas, Inicio y Fin, activación con Enter y Espacio, y retorno de foco tras cerrar los diálogos.
- Los cinco diálogos abrieron su ficha técnica dentro del sitio. La imagen de inventario decodificó a sus 1887 × 939 px originales. En los cinco anchos móviles se comprobó que cada imagen o portada se mostrara dentro de su ficha y por encima del texto. Con JavaScript desactivado, las cinco fichas conservaron el acceso a sus detalles en HTML.
- Una secuencia rápida de cinco activaciones conservó la exclusividad y permitió cerrar la última ficha.
- A 768 px se verificó la selección con teclado en la repisa de tableta y se midió un control de navegación de 44 px de alto.
- El contraste estimado de los encabezados, a partir de los tonos de fondo más claros y el realce al pulsar, fue de al menos 4,79:1. El botón de información técnica superó 9:1.
- La matriz de Chrome terminó sin errores de JavaScript, avisos de consola ni fallos de carga. Se revisaron las capturas de 320, 360 y 390 px. [Capturas móviles](INFORME.md#capturas-de-chrome).

## Regresión de escritorio

Las capturas de la vista inicial se tomaron con la preferencia de movimiento reducido para comparar estados estables. Cada par produjo el mismo SHA‑256. Los controles de tableta a 700, 768 y 1023 px también coincidieron.

| Ventana de Chrome | Antes | Después | Comparación |
| --- | --- | --- | --- |
| 1024 × 768 | [Captura](antes-desktop-1024.png) | [Captura](despues-desktop-1024.png) | Idénticas |
| 1280 × 800 | [Captura](antes-desktop-1280.png) | [Captura](despues-desktop-1280.png) | Idénticas |
| 1366 × 768 | [Captura](antes-desktop-1366.png) | [Captura](despues-desktop-1366.png) | Idénticas |
| 1440 × 900 | [Captura](antes-desktop-1440.png) | [Captura](despues-desktop-1440.png) | Idénticas |
| 1920 × 1080 | [Captura](antes-desktop-1920.png) | [Captura](despues-desktop-1920.png) | Idénticas |

En los cinco tamaños se activaron las tarjetas con el ratón y coincidieron los anchos iniciales y finales y las duraciones CSS de las transiciones. También coincidieron los SHA‑256 de las 25 capturas de estados estables, cinco proyectos por ancho. Se verificaron la selección con teclado, el diálogo de detalles y el retorno de foco al cerrarlo.

## Comprobaciones ejecutadas

| Comando | Comprobación |
| --- | --- |
| `node "$qa/verify.cjs" mobile` | Matriz móvil, tacto, teclado, modales, movimiento reducido, cambio de ancho y modo sin JavaScript. |
| `node "$qa/verify.cjs" desktop` | Comparación de capturas, geometría e interacciones de escritorio, y controles de tableta. |
| `node "$qa/extra.cjs"` | Geometría de las cinco portadas por ancho y selección sucesiva rápida. |
| `node "$qa/tablet.cjs"` | Selección con teclado y tamaño del control de navegación a 768 px. |
| `python "$qa/verify-files.py" "$qa"` | Huellas de los 37 archivos públicos, contraste y validez de los PNG. Las diferencias públicas se limitan a `projects.css` y `projects.js`. |
| `node --check public/assets/js/projects.js` | Sintaxis válida. |
| `git diff --check` | Sin errores de espacios. |

Los scripts de verificación se guardaron en el directorio temporal `$env:TEMP/moka-vertical-expand-qa-6b2e12cf68ff4e15a03ad0b256c50155`, identificado como `$qa` en los comandos. La revisión visual y aprobación del Director General siguen pendientes. [Informe de implementación](INFORME.md).
