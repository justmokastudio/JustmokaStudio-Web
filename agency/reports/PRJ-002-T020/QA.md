# QA · PRJ-002-T020

## Resultado

Pasó la revisión local en Chrome 159. La sección presenta una sola imagen en la ficha activa, no contiene galerías internas ni tabs, conserva la navegación de proyectos y no introduce regresiones observables en las demás secciones.

## Matriz de tamaños

| Viewport | Resultado |
| ---: | --- |
| 320 × 640 | Cinco estados, navegación, foco, movimiento reducido y sin overflow |
| 360 × 800 | Cinco estados, navegación, foco, movimiento reducido y sin overflow |
| 390 × 844 | Cinco estados, navegación, foco, movimiento reducido, swipe y sin overflow |
| 768 × 1024 | Cinco estados, navegación, foco, movimiento reducido y sin overflow |
| 1024 × 768 | Cinco estados, navegación, foco, movimiento reducido y sin overflow |
| 1366 × 768 | Cinco estados, navegación, foco, movimiento reducido y sin overflow |
| 1440 × 900 | Cinco estados, navegación, foco, movimiento reducido y sin overflow |
| 1920 × 1080 | Cinco estados, navegación, foco, movimiento reducido y sin overflow |

## Comprobaciones específicas

- El proyecto activo contiene exactamente una imagen y una figura.
- No existen `.shelf-gallery`, `.shelf-views`, carruseles ni sliders en Proyectos.
- La captura de inventario decodifica en 1887 × 939 px en todos los tamaños.
- Armando Faros conserva `target="_blank"` y `rel="noopener noreferrer"`. Los conceptos no tienen enlaces externos.
- Flechas, Inicio y Fin cambian la ficha. El deslizamiento horizontal cambia a Mercado Raíz en móvil.
- `prefers-reduced-motion: reduce` elimina animaciones y transiciones perceptibles en la sección.
- El enlace externo respondió HTTP 200.
- No hubo excepciones JavaScript, errores de consola, respuestas HTTP fallidas ni cargas fallidas.

Las capturas y el informe se encuentran en esta carpeta. La validación se realizó con emulación de Chrome, por lo que queda pendiente la comprobación en dispositivos físicos y otros motores de navegador.
