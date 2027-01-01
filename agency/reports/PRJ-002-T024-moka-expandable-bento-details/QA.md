# QA · PRJ-002-T024 · Moka Expandable Bento Details

Se usó Google Chrome 159.0.8154.113 para Windows con el sitio servido en local. El ratón, el teclado y el tacto se probaron mediante Chrome DevTools Protocol. La comparación visual se realizó contra una copia de `public/` tomada antes de editar.

## Matriz funcional

| Ventana de Chrome | Composición | Fichas verificadas | Desbordamiento horizontal |
| --- | --- | ---: | ---: |
| 320 × 568 | Una columna | 5 | 0 px |
| 360 × 800 | Una columna | 5 | 0 px |
| 390 × 844 | Una columna | 5 | 0 px |
| 430 × 932 | Una columna | 5 | 0 px |
| 1024 × 768 | Bento | 5 | 0 px |
| 1280 × 800 | Bento | 5 | 0 px |
| 1366 × 768 | Bento | 5 | 0 px |
| 1440 × 900 | Bento | 5 | 0 px |
| 1920 × 1080 | Bento | 5 | 0 px |

- Se comprobaron apertura, cambio de proyecto al volver a las tarjetas, nombre accesible del diálogo, contenido, cierre y foco restaurado. Los cinco controles usan «Ver detalles». El flujo conserva la URL y el desplazamiento previos.
- El contenido largo se desplazó dentro del panel con rueda, teclado y un gesto táctil emulado. El cierre permaneció accesible. A 1280 px se comprobó el clic sobre el fondo y se verificó que el bloqueo del documento respetara el espacio de la barra de desplazamiento de 15 px.
- Tab y Mayús+Tab recorrieron los controles del diálogo. Escape cerró el panel y devolvió el foco a «Ver detalles». La galería de Armando Faros abrió sus dos capturas adicionales desde el teclado.
- Se decodificó la portada original de Armando Faros a 1887 × 939 px y se comprobaron las cuatro portadas conceptuales. Al interceptar deliberadamente la imagen del inventario, apareció el texto alternativo de respaldo y el diálogo siguió operativo. Con JavaScript desactivado, las cinco fichas conservaron sus detalles nativos.
- A 390 y 1440 px, el muestreo de 25 fotogramas por apertura y 25 por cierre confirmó cambios progresivos de tamaño, posición y opacidad, atenuación del fondo y aparición escalonada de los bloques. La matriz con movimiento reducido registró cero animaciones en el panel.
- El menor contraste calculado entre los colores comprobados de texto y fondo del panel fue 7,29:1. El icono de cierre alcanzó 13,31:1.
- La matriz ordinaria terminó sin errores de JavaScript, avisos de consola ni fallos de carga.

## Regresión con el diálogo cerrado

Las capturas de escritorio coincidieron por SHA-256 en los cinco anchos solicitados. A 320, 360, 390, 430 y 768 px, las capturas también coincidieron al ocultar temporalmente el texto y el área pintada del botón en ambas versiones para aislar el cambio autorizado de etiqueta.

La comparación de los 37 archivos públicos confirmó que el HTML fuera del diálogo, el CSS de las tarjetas y los archivos de imagen coinciden con la línea base.

| Vista | Antes | Después |
| --- | --- | --- |
| Móvil a 390 px | [Captura](regresion-antes-390.png) | [Captura](regresion-despues-390.png) |
| Escritorio a 1440 px | [Captura](regresion-antes-1440.png) | [Captura](regresion-despues-1440.png) |

## Comprobaciones ejecutadas

| Comando | Resultado |
| --- | --- |
| `node "$qa/verify.cjs" matrix` | 45 aperturas y cierres en los nueve tamaños, con teclado, foco e imágenes verificados. |
| `node "$qa/verify.cjs" motion` | 100 fotogramas muestreados y respaldo de imagen verificado. |
| `node "$qa/verify.cjs" regression` | Capturas comparadas en diez tamaños, incluida la vista de tableta. |
| `node "$qa/extra.cjs"` | Bloqueo del documento con barra visible, cierre con clic fuera, desplazamiento táctil y detalles sin JavaScript. |
| `python "$qa/verify-files.py" "$qa"` | Huellas públicas, contraste de texto y validez de las capturas entregadas. |
| `node --check public/assets/js/projects.js` y `git diff --check` | Sintaxis y espacios verificados. |

Los scripts se guardaron en `$env:TEMP/moka-bento-details-qa-6bc3c2b3b7b34c15a52e9b7e3c48797b`, identificado como `$qa` en los comandos. La aprobación visual de Dirección sigue pendiente. [Informe y capturas de los cinco proyectos](INFORME.md).
