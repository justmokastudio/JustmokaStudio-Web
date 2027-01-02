# QA · PRJ-002-T026 · Moka Puzzle Process Polish

## Entorno y método

Se reutilizaron Playwright y sus navegadores instalados previamente fuera del repositorio. La copia de referencia de T025 se tomó antes de los cambios de T026 en una carpeta temporal. Un servidor Node local sirvió esa copia en el puerto 8437 y la versión en refinamiento en 8436. Las comprobaciones de escritorio y móvil se ejecutaron con ventanas emuladas en Windows.

## Matriz de compatibilidad

| Motor | Ventanas correctas | Muestras por ventana | Errores de consola/página/HTTP |
| --- | ---: | ---: | ---: |
| Chromium (Chrome de sistema) | 15/15 | 22 | 0 |
| Firefox | 15/15 | 22 | 0 |
| WebKit | 15/15 | 22 | 0 |

Las 45 combinaciones incluyeron 320 × 480, 320 × 568, 360 × 800, 390 × 844, 430 × 932, 568 × 320, 768 × 1024, 820 × 1180, 844 × 390, 1024 × 580, 1024 × 768, 1280 × 800, 1366 × 768, 1440 × 900 y 1920 × 1080.

En las 990 mediciones se comprobó desbordamiento horizontal, tablero bajo la cabecera, texto de etapa dentro de la ventana y firma final visible. Se confirmó el estado vacío inicial y el encaje exacto de los cinco grupos SVG al final, con traslación cero, escala 1 y opacidad 1. En cada ventana hubo dos piezas en vuelo simultáneamente en cinco muestras, cubriendo los cuatro relevos (18 %, 22 %, 35 %, 53 % y 65 %). La firma solo tuvo progreso positivo después del ensamblaje. Se visitó el 47 % tres veces, alternando el sentido, y se compararon matrices y opacidad con tolerancia 0,1 unidades SVG para contemplar el redondeo del scroll.

## Suavidad y control

La línea temporal conserva la relación directa con el scroll. Durante una entrada lenta, en 51 posiciones entre el inicio y el 8 % del recorrido, la opacidad aumentó de forma monótona. Hubo 40 estados de opacidad intermedia en las ventanas de 1440 × 900, 320 × 480 y 568 × 320, y 41 en 390 × 844.

Se hicieron saltos rápidos de progreso 0,55 → 0,35 → 0,90 → 0,77 → 1 → 0. Tras cuatro cuadros de navegador se registró el estado de la pieza y el revelado. La firma estaba visible parcialmente al 90 %, volvió a desaparecer al retroceder al 77 % y completó su recorrido al 100 %. La entrada y salida se mantuvieron ligadas al desplazamiento.

En Chrome se recargó a mitad de la revelación. La posición de scroll se restituyó exactamente en las dos ventanas medidas (7306 px en 390 × 844 y 5778 px en 1440 × 900).

## Revelado del subrayado en los tres motores

La primera revisión detectó que Firefox interpretaba como cero el desplazamiento del trazo calculado en CSS, lo que adelantaba el subrayado. Se corrigió mediante el atributo SVG numérico. La segunda revisión, en Chromium, Firefox y WebKit, verificó el desplazamiento normalizado de 1 al 80 % y al 91 % de scroll, entre 0,49 y 0,51 al 93,5 %, y de 0 al 100 %. Al retroceder al 93,5 % y al 91 %, cada motor repitió su propio valor. Con movimiento reducido se retiró el atributo y el texto se mostró sin recorte. La fuente local estaba cargada en los tres motores.

## Regresión

Se compararon mediante SHA-256 ocho capturas de la cabecera con Inicio, Servicios, Proyectos y Estudio en 390 y 1440 px. Los ocho resultados coincidieron con la copia anterior. La coordinación técnica verificó además la igualdad del HTML exterior a Proceso, de los contornos, del marco y de los degradados de las piezas, y de los seis archivos CSS/JS compartidos.

## Rendimiento

En Chrome se midieron 64 intervalos de `requestAnimationFrame` durante un recorrido completo, una vez acabada la matriz concurrente.

| Ventana | Mediana | Percentil 95 | Máximo | Tareas largas de JS |
| --- | ---: | ---: | ---: | ---: |
| 1440 × 900 | 16,7 ms | 16,8 ms | 16,9 ms | 0 |
| 390 × 844 | 16,7 ms | 33,3 ms | 250 ms | 0 |

La ventana móvil presentó intervalos de renderizado más largos que la de escritorio. La mediana se mantuvo alrededor de 60 cuadros por segundo y no aparecieron tareas largas de JavaScript; la medición no permite atribuir el máximo aislado a una función de la animación.

Para comprobar si el pico era persistente, se repitió el mismo recorrido móvil tres veces contra T025 y tres veces contra T026, con 400 ms de estabilización antes de cada recorrido. La mediana fue 16,7 ms en las seis pasadas. El percentil 95 fue 16,8 ms en las tres pasadas de T025 y 16,7–16,8 ms en T026. Los máximos por pasada fueron 116,6 / 16,9 / 16,8 ms (T025) y 16,8 / 16,8 / 34,7 ms (T026). El pico de 250 ms de la medición anterior no se reprodujo en esta comparación.

## Accesibilidad

En Chrome se comprobaron cuatro configuraciones (390 × 844, 1440 × 900, 320 × 480 y 568 × 320). La frase de firma y la secuencia de etapas estaban presentes en el árbol accesible. La preferencia de movimiento reducido desactivó la animación y dejó visibles todas las etapas. En contextos con JavaScript desactivado se conservó la firma en el árbol accesible.

En las cuatro ejecuciones, axe-core devolvió cero infracciones automáticas WCAG A/AA. El contraste quedó indeterminado por la composición SVG y los fondos con degradados. La comprobación nominal de contraste entre el dorado #e9bb7d y el fondo marrón #533827 dio 6,05:1. El texto principal con su opacidad mínima de transición 0,68 da 5,19:1 sobre el mismo fondo. Estas cifras corresponden a colores nominales, no a una medición exhaustiva de cada píxel.

## Evidencia visual

Se generaron 20 capturas (entrada, relevo, firma parcial y estado completo) en cinco configuraciones de ventana, y dos grabaciones WebM del recorrido descendente con inversión parcial, final y desmontaje.

| Ventana | Entrada | Relevo | Firma parcial | Completo |
| --- | --- | --- | --- | --- |
| 1440 × 900 | [PNG](desktop-entrada.png) | [PNG](desktop-relevo.png) | [PNG](desktop-firma-revelado.png) | [PNG](desktop-completo.png) |
| 768 × 1024 | [PNG](tablet-entrada.png) | [PNG](tablet-relevo.png) | [PNG](tablet-firma-revelado.png) | [PNG](tablet-completo.png) |
| 390 × 844 | [PNG](mobile-entrada.png) | [PNG](mobile-relevo.png) | [PNG](mobile-firma-revelado.png) | [PNG](mobile-completo.png) |
| 320 × 480 | [PNG](mobile-bajo-entrada.png) | [PNG](mobile-bajo-relevo.png) | [PNG](mobile-bajo-firma-revelado.png) | [PNG](mobile-bajo-completo.png) |
| 568 × 320 | [PNG](horizontal-entrada.png) | [PNG](horizontal-relevo.png) | [PNG](horizontal-firma-revelado.png) | [PNG](horizontal-completo.png) |

[Vídeo de escritorio](desktop-recorrido.webm) · [Vídeo móvil](mobile-recorrido.webm).

La inspección de los estados completos confirma que el grupo horizontal número/cohete cabe en la pieza 05. El escudo de la pieza 04 se desplaza hacia el área útil derecha, evitando su entrante inferior. En 320 × 480 y 568 × 320 el cierre y la firma quedan visibles debajo del tablero. En estas ventanas la cabecera fija puede ocultar parte de la introducción mientras el tramo está fijado, comportamiento asociado a la altura reducida de la ventana y ya contemplado en T025.

## Reproducción local

Desde la raíz del repositorio, ejecutar `python -m http.server 8000 --bind 127.0.0.1 --directory public` y visitar `http://127.0.0.1:8000/#proceso`. Recorra la sección lentamente hasta el primer relevo, invierta el scroll en mitad del vuelo y repita entre el tramo final y el revelado. Al ampliar o reducir la ventana, compruebe tablero y texto; al activar movimiento reducido debe quedar la lista de etapas y la firma completa.

En esta máquina se usaron los siguientes scripts temporales de automatización y sus dependencias existentes. La infraestructura requiere que los servidores 8436 (sitio actual) y 8437 (copia de T025) estén activos. Los resultados numéricos y capturas se documentan arriba.

```powershell
$qaDir = Join-Path $env:TEMP 'moka-puzzle-t025-qa'
$env:PLAYWRIGHT_BROWSERS_PATH = Join-Path $qaDir 'browsers'
node "$qaDir/matrix026.cjs" chromium
node "$qaDir/matrix026.cjs" firefox
node "$qaDir/matrix026.cjs" webkit
node "$qaDir/extra026.cjs"
node "$qaDir/reveal026-final.cjs"
node "$qaDir/perf026.cjs"
node "$qaDir/perf-compare026.cjs"
node "$qaDir/verify026.cjs" before
node "$qaDir/verify026.cjs" after
node "$qaDir/media026.cjs"
```

## Limitaciones

Las pruebas se ejecutaron en navegador automatizado, con dimensiones de pantalla emuladas. No se verificaron teléfonos físicos, Safari en iOS ni un lector de pantalla real. Se requiere revisión visual y aprobación final del Director General.
