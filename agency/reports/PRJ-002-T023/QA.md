# QA · PRJ-002-T023 · Corrección del acordeón horizontal

## Referencia de Dirección

Se revisó el video de 7,70 s antes de editar el código. Los fotogramas de 3,86 y 5,81 s muestran la segunda y la tercera tarjetas abiertas en sus posiciones de la fila. A los 6,78 s, la tercera y la cuarta comparten el ancho de forma transitoria. La revisión en Chrome reprodujo este cambio entre el tercer y cuarto proyecto y comprobó que se mantiene la continuidad visual de la fila de nogal.

## Resultado

| Ventana de Chrome | Estados activos y modales | Teclado y hover | Desbordamiento horizontal |
| --- | --- | --- | --- |
| 1024 × 768 | 5 de 5 | Verificado | 0 |
| 1280 × 800 | 5 de 5 | Verificado | 0 |
| 1366 × 768 | 5 de 5 | Verificado | 0 |
| 1440 × 900 | 5 de 5 | Verificado | 0 |
| 1920 × 1080 | 5 de 5 | Verificado | 0 |

- Se midieron 100 fotogramas intermedios en Chrome. Se verificaron el aumento y la reducción de anchura simultáneos, la separación de los paneles, el orden de las cinco fichas y la estabilidad de las dimensiones generales. También se probaron saltos entre proyectos y selecciones rápidas.
- El hover realzó el borde y el brillo y elevó la portada 3 px. El ancho y la selección permanecieron estables.
- Se comprobaron clic, Tab, Mayús + Tab, Enter, flechas, Inicio y Fin. Los cinco modales conservaron su título y devolvieron el foco al botón al cerrar con Escape. Con movimiento reducido, el cambio de selección fue inmediato.
- La pulsación táctil seleccionó un panel a 1024, 1440 y 1920 px. El deslizamiento conservó su efecto a 390 px y mantuvo la ficha activa a 1440 px.
- Las capturas de Proyectos a 360, 390, 768 y 1023 px coincidieron por SHA-256 con la línea base aprobada. Las demás secciones conservaron sus dimensiones y posiciones relativas en los nueve tamaños.
- Chrome 159 en Windows registró cero excepciones, errores de consola, fallos de carga y respuestas HTTP fallidas. Se comprobó la ausencia de enlaces a proyectos.

## Comandos ejecutados

| Comando de PowerShell | Resultado |
| --- | --- |
| `node (Join-Path $env:TEMP 'moka-t023-accordion/frames.cjs')` | Extrajo fotogramas del video para examinar el cambio de anchura. |
| `node (Join-Path $env:TEMP 'moka-t023-accordion/visual.cjs')` | Capturó una transición real entre Norte Arquitectura y Turno Claro. |
| `node (Join-Path $env:TEMP 'moka-t023-accordion/qa.cjs')` | Pasó la matriz, comparó las vistas responsive y generó las cinco capturas finales a 1440 × 900. |
| `node (Join-Path $env:TEMP 'moka-t023-accordion/touch.cjs')` | Verificó la pulsación y el deslizamiento con entrada táctil emulada. |
| `node --check public/assets/js/projects.js` | Sintaxis válida. |
| `git diff --check` | Sin errores de espacios en los archivos rastreados. |

La verificación se realizó en Chrome de escritorio. [Informe y capturas de los cinco estados](INFORME.md).
