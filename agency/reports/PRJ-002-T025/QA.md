# Verificación local · PRJ-002-T025

La versión entregada completó las 45 combinaciones de navegador y ventana. En cada combinación se muestrearon 18 posiciones o cambios de sentido. El tablero permaneció por debajo de la cabecera durante el tramo fijado, el texto activo quedó dentro de la ventana y el desbordamiento horizontal medido fue de **0 px**. Los tres motores registraron cero errores de página, mensajes de advertencia o error en consola y respuestas HTTP de error.

## Cobertura

| Motor ejecutado en Windows | Ventanas completadas | Estados muestreados |
| --- | ---: | ---: |
| Chromium · Google Chrome 159.0.8154.113 | 15/15 | 270 |
| Firefox 162.0.1 | 15/15 | 270 |
| WebKit 27.2 de Playwright | 15/15 | 270 |

| Grupo | Ancho × alto en píxeles CSS |
| --- | --- |
| Teléfono vertical | 320 × 480, 320 × 568, 360 × 800, 390 × 844, 430 × 932 |
| Tableta | 768 × 1024, 820 × 1180 |
| Escritorio | 1024 × 768, 1280 × 800, 1366 × 768, 1440 × 900, 1920 × 1080 |
| Horizontal y altura reducida | 568 × 320, 844 × 390, 1024 × 580 |

En 568 × 320 la primera pasada detectó que la cabecera cubría la parte superior del tablero. Se redujeron las proporciones de la composición para pantallas bajas y se repitió la matriz completa.

## Scroll y ensamblaje

- **Inicio y cierre.** En el punto inicial hay cinco huecos y todas las piezas tienen opacidad cero. Al 4 % se ve la primera pieza completa en su posición exterior. Al terminar, los cinco grupos tienen escala 1 y traslación cero. El indicador muestra 05 / 05 y el mensaje final está visible.
- **Cuatro relevos.** En el 21 %, 38 %, 55 % y 72,5 % del recorrido hay al menos dos piezas visibles que todavía no han encajado. Se verificaron por separado los estados con dos y tres piezas encajadas.
- **Cambio de sentido.** La matriz recorrió valores en ambas direcciones y repitió el 21 %. Se compararon el contador, la opacidad y las matrices, con tolerancia de 0,01 unidades SVG y 0,001 de opacidad para el redondeo entre motores. Las grabaciones muestran también una inversión parcial antes de completar el montaje.
- **Estado detenido y recarga.** Chrome mantuvo las transformaciones durante una pausa de 240 ms. Al recargar al 38 %, tras la restauración nativa del desplazamiento, recuperó el mismo scroll y la misma matriz en las cinco piezas. Los valores fueron 5874 px en móvil y 4252 px en escritorio. También se cambió el tamaño de la ventana a mitad del tramo, se volvió al tamaño anterior y se salió y reingresó a la sección.
- **Dirección del vuelo.** Entre el origen y el 22 % del recorrido, la primera pieza se desplazó 522 px a la izquierda y 256 px hacia arriba en escritorio. En móvil avanzó 322 px hacia arriba y 33 px a la derecha.
- **Geometría.** En 390 y 1440 px se evaluaron 14 400 puntos interiores por ventana con `isPointInFill`. Todos pertenecieron a una sola pieza. La prueba omitió el cuadrado exterior de cada esquina redondeada. Se verificaron las referencias SVG comunes de cada hueco y pieza y la regeneración idéntica de los contornos.
- **Navegación.** El enlace Proceso funcionó desde el menú móvil y desde la barra de escritorio en los tres motores. En Chrome se probó rueda, Re Pág, Av Pág, salida natural hacia Contacto y retorno. Un gesto táctil emulado a 390 px desplazó la página 273 px y modificó la transformación de la pieza en vuelo.

## Lectura y accesibilidad

En Chrome a 390 y 1440 px, el árbol accesible incluyó las cinco etapas y la sección careció de regiones de anuncios en vivo. Con JavaScript desactivado, las cinco etapas quedaron visibles. Se alternó la preferencia de movimiento reducido durante la sesión y se verificó tanto la lectura estática como el regreso al modo interactivo.

Se ejecutó axe-core sobre la sección, en modo interactivo y con movimiento reducido, para ambas ventanas. Las cuatro ejecuciones devolvieron cero infracciones automáticas. El contraste quedó indeterminado para la herramienta por los fondos y las capas SVG. Como comprobación complementaria, las relaciones nominales de las tintas con el extremo menos favorable del degradado de cada pieza fueron 7,30:1, 4,64:1, 4,60:1, 6,04:1 y 4,54:1. Para el texto activo, la opacidad mínima de 0,68 sobre el marrón más claro del fondo da 5,19:1.

## Rendimiento y regresión

En un recorrido de 64 intervalos de `requestAnimationFrame` en Chrome, la mediana fue 16,7 ms en ambas ventanas. El percentil 95 fue 16,7 ms a 390 px y 16,8 ms a 1440 px. Son mediciones de esta máquina con el navegador automatizado.

Se compararon con la copia previa las capturas de Inicio con la cabecera, Servicios, Proyectos y Estudio a 390 y 1440 px. Siete de las ocho comparaciones iniciales coincidieron exactamente. La captura inicial de Inicio a 1440 px dio una huella distinta. Se repitió esa pareja con la página y las fuentes asentadas y se compararon los 1 296 000 píxeles RGBA directamente. La diferencia fue de cero píxeles. Una comparación de `public/index.html` con `HEAD` confirmó la identidad del HTML exterior a Proceso al excluir las dos referencias a CSS y JS añadidas. Los 56 identificadores de la página son únicos y las referencias internas se resuelven.

## Evidencias y reproducción

Los doce PNG cubren los seis estados en escritorio y móvil. Los dos WebM se grabaron en Chrome mientras avanzaba y retrocedía el scroll. [Capturas y grabaciones por estado](INFORME.md#evidencia-visual).

Comprobaciones ejecutadas desde la raíz:

```powershell
node --check public/assets/js/process.js
python agency/design/puzzle-contours.py
git diff --check
```

La comprobación sintáctica y la de espacios terminaron con código 0. Dos ejecuciones seguidas del generador produjeron el mismo HTML.

Para repetir la prueba de ensamblaje, solapamiento, retorno y desbordamiento, servir `public/` con el comando del informe. El script de QA requiere Playwright y los motores disponibles para Node en el entorno de pruebas. En esta entrega se usó una instalación temporal fuera del repositorio. Para usar el Chrome de sistema, establecer `$env:CHROME_CHANNEL='chrome'`. Durante la verificación se utilizaron los siguientes comandos contra el servidor local de pruebas:

```powershell
node agency/reports/PRJ-002-T025/verificar.cjs chromium http://127.0.0.1:8428/
node agency/reports/PRJ-002-T025/verificar.cjs firefox  http://127.0.0.1:8428/
node agency/reports/PRJ-002-T025/verificar.cjs webkit   http://127.0.0.1:8428/
```

Cada comando devolvió 15 resultados `OK`. Para el servidor de la guía local puede sustituirse 8428 por 8000.

## Alcance de la revisión

Se usaron ventanas de navegador automatizadas en Windows y tacto emulado. La prueba en teléfonos físicos con sus barras dinámicas, Safari de iOS y lectura con un lector de pantalla real queda pendiente. El cotejo visual y las evidencias se entregan a Dirección para su aprobación.
