# PRJ-002-T024 · Moka Expandable Bento Details

Los cinco proyectos abren el mismo diálogo con «Ver detalles». El panel crema se expande sobre la página atenuada. En escritorio, la portada ocupa la columna izquierda y los detalles se agrupan a la derecha. En móvil, el contenido sigue una sola columna y se puede recorrer dentro del panel, con el cierre siempre visible. [Referencia de Dirección](../../design/Moka%20Expandable%20Bento%20Details.png).

La portada de Armando Faros usa la captura original del inventario con un marco CSS. Sus dos capturas adicionales siguen disponibles dentro de la ficha. Las otras cuatro fichas conservan sus portadas y su identificación conceptual. Los objetivos resumen la descripción y las funcionalidades ya documentadas. La aportación técnica usa el despliegue y la configuración de base de datos de Armando Faros y el alcance HTML/CSS de las maquetas.

El diálogo se cierra con el botón, Escape o una pulsación sobre el fondo. El navegador mantiene el foco dentro del panel durante la lectura y lo devuelve al botón de apertura al salir. Con movimiento reducido, las transiciones se resuelven de inmediato.

## Registro de modificaciones

| Archivo | Cambio |
| --- | --- |
| `public/index.html` | Estructura semántica compartida del diálogo, encabezado, portada, descripción y área desplazable. |
| `public/assets/js/projects.js` | Botón uniforme, reutilización del contenido de las fichas, carga de portadas, cierre animado y gestión de foco. |
| `public/assets/css/projects.css` | Cuadrícula Bento, vista móvil, fondo atenuado, bloqueo de desplazamiento y transiciones. |
| `agency/management/STATUS.md`, `TASKS.md` y `BRIEF.md` | Estado, alcance y documentación de PRJ-002. |

## Capturas de Chrome

| Proyecto | Escritorio 1440 px |
| --- | --- |
| Armando Faros | [Ver captura](desktop-1440-01-armando.png) |
| Mercado Raíz | [Ver captura](desktop-1440-02-mercado.png) |
| Norte Arquitectura | [Ver captura](desktop-1440-03-norte.png) |
| Turno Claro | [Ver captura](desktop-1440-04-turno.png) |
| Nexo Operaciones | [Ver captura](desktop-1440-05-nexo.png) |

[Armando Faros a 390 px](mobile-390-armando.png) · [Contenido inferior a 390 px](mobile-390-armando-scroll.png) · [Informe de QA](QA.md).

La aprobación visual del Director General está pendiente.
