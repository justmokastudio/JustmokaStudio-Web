# QA · PRJ-002-T024 · Mobile Stacked Project Shelf

La verificación se ejecutó en Chrome 159.0.8154.113 para Windows, con el sitio servido localmente. Se usó una copia previa de T023 como línea base y el video de Dirección como referencia para cotejar la entrada y la superposición de las fichas.

## Móvil

| Ventana de Chrome | Secuencia | Superposiciones progresivas | Desbordamiento horizontal |
| --- | --- | --- | --- |
| 320 × 568 | 01–05 | 4 | 0 |
| 360 × 800 | 01–05 | 4 | 0 |
| 375 × 667 | 01–05 | 4 | 0 |
| 390 × 844 | 01–05 | 4 | 0 |
| 414 × 896 | 01–05 | 4 | 0 |
| 430 × 932 | 01–05 | 4 | 0 |

- Se recorrió la pila con la rueda en el modo animado y se midieron 344 posiciones de desplazamiento. Las cuatro entradas avanzaron progresivamente y Nexo Operaciones dio paso a Estudio mediante el desplazamiento normal de la página.
- A 390 × 844 se comprobó que las flechas, los puntos y el teclado permiten elegir una ficha. Los cinco modales devolvieron el foco a su botón. A 390 × 330 se pudo alcanzar el encabezado y el botón de una ficha más alta que la ventana.
- Con movimiento reducido, las cinco fichas se leyeron en el flujo normal. Con JavaScript desactivado, a 390 px se conservaron las cinco fichas y sus detalles en HTML.
- Con entrada táctil emulada a 390 px, el deslizamiento vertical desplazó la página y actualizó la selección. La pulsación del último indicador mostró Nexo Operaciones.
- Durante el muestreo de la pila, el observador de rendimiento de Chrome no registró tareas largas. La matriz registró cero errores de consola ni fallos de carga.

## Integridad de tableta y escritorio

| Ventana de Chrome | Captura frente a T023 |
| --- | --- |
| 768 × 1024 | SHA-256 idéntico |
| 1023 × 768 | SHA-256 idéntico |
| 1024 × 768 | SHA-256 idéntico |
| 1280 × 800 | SHA-256 idéntico |
| 1366 × 768 | SHA-256 idéntico |
| 1440 × 900 | SHA-256 idéntico |
| 1920 × 1080 | SHA-256 idéntico |

A 1440 px se cotejaron además los cinco estados seleccionados y la geometría inicial y final de la transición del acordeón. Las otras secciones conservaron su geometría relativa en los tamaños probados. La comparación de los archivos públicos confirmó que el cambio se limita a `projects.css` y `projects.js`.

## Comprobaciones ejecutadas

Los scripts locales de QA se guardaron en `$env:TEMP/moka-t024-qa/`.

| Script | Resultado |
| --- | --- |
| `baseline.cjs` y `regressions.cjs --compare` | Capturas y geometría de tableta y escritorio contrastadas contra T023. |
| `mobile.cjs` | Matriz móvil, movimiento reducido y seis capturas a 390 px. |
| `mobile-input.cjs` | Teclado, foco, ficha de altura reducida y entrada táctil emulada. |
| `desktop-states.cjs` | Cinco estados y geometría de la transición de escritorio a 1440 px. |
| `fallback.cjs` y `verify-scope.cjs` | Lectura sin JavaScript y comprobación de huellas de archivos públicos. |
| `node --check public/assets/js/projects.js` y `git diff --check` | Sintaxis y espacios verificados. |

[Informe de implementación y capturas](INFORME.md).
