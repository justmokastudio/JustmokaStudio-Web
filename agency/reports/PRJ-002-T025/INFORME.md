# PRJ-002-T025 · Moka Puzzle Process

**Entrega local en la rama `main`. Pendiente de aprobación del Director General.**

La sección Proceso presenta las cinco etapas con el texto aprobado. El tablero empieza vacío. Cada pieza aparece junto a su etapa y se desplaza hasta su hueco con el scroll. Al retroceder, vuelve por el mismo recorrido. El estado final conserva las cinco piezas encajadas, el indicador **05 / 05** y el mensaje «Cada pieza cuenta. Juntas construimos tu proyecto».

La referencia principal fue el [mockup aprobado](../../design/Mockup%20aprobado%20%E2%80%94%20Moka%20Puzzle%20Process.png). T025 estaba disponible en el estado del proyecto y en el directorio de informes.

## Diseño e integración

En escritorio, el tablero ocupa la columna izquierda. En la derecha, la barra de progreso precede al número, el nombre y la descripción de la etapa. En móvil vertical, el tablero queda sobre los cinco puntos de progreso y la zona de lectura. La pieza sale desde debajo del tablero. En ventanas apaisadas de al menos 600 px de ancho y hasta 520 px de alto se usa la composición lateral para que las piezas sigan siendo reconocibles. En las alturas menores, la introducción puede salir por arriba mientras el tablero y la etapa siguen visibles.

La paleta sigue la secuencia crema, caramelo, oliva, azul grisáceo y terracota del mockup. El nogal combina veta longitudinal, bisel, rebaje y sombra de contacto. Las cinco piezas conservan sus números y sus iconos durante el vuelo. La información de la pieza exterior también aparece en texto a tamaño de lectura.

## Arquitectura

- **Geometría.** El generador define cada corte interior una vez y lo recorre en sentido contrario para la pieza vecina. El SVG resultante está integrado en la página. Cada hueco y su pieza utilizan el mismo contorno. La pieza que sale es el grupo SVG que termina sobre el tablero.
- **Progreso.** Una posición de scroll entre los dos extremos del tramo sticky determina las cinco transformaciones, las opacidades, el texto, los puntos, la barra y el cierre. Cada etapa dura una unidad y la siguiente empieza a las 0,70 unidades. El solapamiento ocupa el 30 %. Al terminar, queda un breve tramo de lectura con el tablero completo.
- **Coste de actualización.** Un listener pasivo solicita un único `requestAnimationFrame` pendiente. El script mide el tablero y la zona de salida en la carga y cuando cambia la disposición. Durante el scroll utiliza las medidas guardadas. La navegación reutiliza el ancla `#proceso` y la altura de la cabecera existente.
- **Alternativas evaluadas.** SVG resuelve los bordes compartidos. Las transformaciones nativas y una sola línea temporal en JavaScript sincronizan también el contenido HTML y la geometría de salida medida en cada dispositivo. Las animaciones CSS ligadas al scroll habrían requerido coordinar además esos cambios de texto y coordenadas. GSAP ScrollTrigger habría añadido una dependencia para un recorrido que ya cubren las APIs del navegador.
- **Accesibilidad.** La lista ordenada y los cinco textos están en el HTML inicial. El SVG y el progreso visual son decorativos para tecnologías de asistencia. Con movimiento reducido o JavaScript desactivado se puede leer la lista completa junto al tablero armado. El scroll conserva la navegación habitual con teclado.

## Participación y archivos

El agente 02 revisó la arquitectura y la integración con las anclas. El 03 analizó la referencia y cotejó las capturas. El 04 implementó la línea temporal y comprobó su reversibilidad. El 07 preparó la línea base, los navegadores y las pruebas visuales y funcionales. La coordinación técnica integró el HTML, el SVG y el CSS, corrigió el ajuste para ventanas bajas, afinó la veta y ejecutó la verificación final.

| Archivo | Entrega |
| --- | --- |
| `public/index.html` | Sección Proceso, contenido aprobado, SVG y referencias a su CSS y JS. |
| `public/assets/css/process.css` | Composición, materiales, indicador y alternativa estática. |
| `public/assets/js/process.js` | Animación reversible, sincronización y movimiento reducido. |
| `agency/design/puzzle-contours.py` | Fuente de los cortes. Al ejecutarlo, actualiza los cinco trazados entre los marcadores del HTML. |
| `agency/management/STATUS.md` | Estado de T025 e histórico de T024. |
| `agency/reports/PRJ-002-T025/` | Informe, QA, comprobación reproducible, doce capturas y dos grabaciones. |

## Evidencia visual

| Estado | Escritorio · 1440 × 900 | Móvil · 390 × 844 |
| --- | --- | --- |
| Tablero vacío | [Ver captura](desktop-vacio.png) | [Ver captura](mobile-vacio.png) |
| Primera pieza en su posición exterior | [Ver captura](desktop-primera-pieza.png) | [Ver captura](mobile-primera-pieza.png) |
| Dos piezas en transición simultánea | [Ver captura](desktop-solapamiento.png) | [Ver captura](mobile-solapamiento.png) |
| Dos piezas encajadas | [Ver captura](desktop-dos-piezas.png) | [Ver captura](mobile-dos-piezas.png) |
| Tres piezas encajadas | [Ver captura](desktop-tres-piezas.png) | [Ver captura](mobile-tres-piezas.png) |
| Tablero completo y mensaje final | [Ver captura](desktop-completo.png) | [Ver captura](mobile-completo.png) |
| Construcción, inversión a mitad de recorrido y desmontaje | [Reproducir vídeo](desktop-recorrido.webm) | [Reproducir vídeo](mobile-recorrido.webm) |

## Verificación local

Desde la raíz del repositorio, ejecutar `python -m http.server 8000 --bind 127.0.0.1 --directory public` y [abrir Proceso](http://127.0.0.1:8000/#proceso). Bajar hasta que aparezca Diseño, detener el scroll e invertirlo antes de que encaje la primera pieza. Continuar hasta el mensaje final y avanzar a Contacto con Av Pág. Para revisar la alternativa estática, activar la preferencia de movimiento reducido o recargar con JavaScript desactivado.

La matriz de navegadores, los resultados de accesibilidad, las mediciones de rendimiento y los límites de la prueba se recogen en el [informe de QA](QA.md).
