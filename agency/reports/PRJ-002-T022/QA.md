# QA · PRJ-002-T022

## Resultado

Chrome 159.0.8154.113 en Windows verificó los cinco estados de la repisa y los cinco modales en cada tamaño solicitado. Las pruebas usaron un servidor HTTP en bucle local con `public/` como raíz, y entradas de ratón, teclado y rueda enviadas mediante Chrome DevTools Protocol.

| Escritorio | Estados | Modales | Desbordamiento horizontal |
| --- | ---: | ---: | --- |
| 1024 × 768 | 5 de 5 | 5 de 5 | 0 |
| 1280 × 800 | 5 de 5 | 5 de 5 | 0 |
| 1366 × 768 | 5 de 5 | 5 de 5 | 0 |
| 1440 × 900 | 5 de 5 | 5 de 5 | 0 |
| 1920 × 1080 | 5 de 5 | 5 de 5 | 0 |

## Comprobaciones

- Se cotejaron la tarjeta crema, la profundidad de los paneles, la repisa de nogal y los controles inferiores con la referencia en los cinco tamaños. Se comprobó el realce de los paneles al pasar el puntero. La aceptación de las proporciones, el color y las vistas previas queda a cargo del Director General.
- Los cuatro paneles secundarios se probaron por separado en cada ancho. El proyecto desplazado ocupó el hueco del elegido. Se comprobó el ciclo de las flechas en ambos sentidos y la coincidencia entre proyecto activo, contador e indicador.
- Se verificaron Tab, Mayús + Tab, Enter, flechas izquierda y derecha, Inicio y Fin. Se comprobó el foco en el encabezado al elegir un panel, su permanencia dentro del modal y su regreso al botón tras el cierre. También se verificó el foco al cambiar entre escritorio y tableta con el modal abierto.
- Cada proyecto abrió un diálogo HTML con título propio, funcionalidades, tecnologías e infraestructura. Se comprobó el cierre mediante botón, Escape y clic exterior, el bloqueo del desplazamiento de la página y el desplazamiento interior de la ficha de Armando Faros con las capturas desplegadas.
- La captura de inventario cargó con su ancho original de 1887 px. Las capturas adicionales de panel y administración cargaron al desplegar la galería. Las cinco fichas de escritorio mostraron «Ver detalles». Se verificó la ausencia de enlaces a proyectos e insignias visibles.
- Se midieron la posición y el ancho de dos paneles al inicio, en mitad y al final de un intercambio. Con movimiento reducido, las tarjetas y el modal respondieron sin animación.
- Las capturas PNG de la sección previa y actual coincidieron por hash SHA-256 a 360, 390, 768 y 1023 px. Las capturas se tomaron con movimiento reducido y las tarjetas reveladas. Se revisaron el menú y el modal en móvil y la preselección de Servicios en Contacto.
- Se compararon las dimensiones y posiciones relativas de los elementos de cabecera, Hero, Servicios, Estudio, Proceso, Contacto y pie con la base previa. Coincidieron en los nueve anchos probados.
- La ejecución registró cero excepciones JavaScript, errores de consola, respuestas HTTP fallidas y fallos de carga.

## Comandos ejecutados

| Comando de PowerShell | Resultado |
| --- | --- |
| `node (Join-Path $env:TEMP 'moka-t022-qa/baseline.cjs')` | Generó la línea base previa en nueve anchos. |
| `node (Join-Path $env:TEMP 'moka-t022-qa/qa.cjs')` | Pasó la matriz, comparó la línea base y generó las seis capturas PNG. |
| `node (Join-Path $env:TEMP 'moka-t022-qa/visual.cjs')` | Generó vistas de revisión y comprobó el realce al pasar el puntero en los cinco tamaños. |
| `node --check public/assets/js/projects.js` | Sintaxis válida. |
| `git diff --check` | Sin errores de espacios en los archivos rastreados. |

QA se realizó en Chrome de escritorio. La compatibilidad con otros motores, dispositivos físicos y lectores de pantalla queda fuera de esta verificación.
