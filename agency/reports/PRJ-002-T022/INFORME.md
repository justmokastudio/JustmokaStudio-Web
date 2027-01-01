# PRJ-002-T022 · Moka Interactive Shelf Desktop

**Estado** · Implementación local y QA completados. Pendiente de aprobación visual del Director General.

## Entrega

La sección «Proyectos seleccionados» presenta una tarjeta protagonista crema, cuatro paneles superpuestos y una base de nogal sobre fondo espresso. Los paneles llevan número, nombre, categoría y una vista previa de la portada. La referencia aprobada guía las proporciones, la jerarquía y la paleta. [Referencia visual](../../design/moka-interactive-shelf-reference.png).

Al elegir un panel, este se expande hacia la izquierda y el proyecto anterior ocupa su posición secundaria. Las flechas recorren el orden original de los cinco proyectos y el contador y los indicadores siguen la selección. Cada botón «Ver detalles» abre un modal propio con funcionalidades, tecnologías e infraestructura.

Armando Faros usa la captura original de inventario en la tarjeta y las capturas de panel y administración en su modal. Las otras cuatro fichas conservan sus portadas y descripciones. Sus modales registran HTML y CSS y el estado de la información disponible sobre despliegue.

La repisa entra a partir de 1024 px, el mismo corte que la navegación de escritorio. La textura de nogal se dibuja en CSS y los paneles secundarios reutilizan las portadas existentes. Las capturas incluyen la cabecera actual del sitio.

## Capturas a 1440 × 900

| Estado | Evidencia |
| --- | --- |
| 01 · Armando Faros, vista inicial de escritorio | [Captura](projects-desktop-1440.png) |
| 02 · Mercado Raíz | [Captura](projects-02-mercado-raiz-1440.png) |
| 03 · Norte Arquitectura | [Captura](projects-03-norte-arquitectura-1440.png) |
| 04 · Turno Claro | [Captura](projects-04-turno-claro-1440.png) |
| 05 · Nexo Operaciones | [Captura](projects-05-nexo-operaciones-1440.png) |
| Modal · Armando Faros | [Captura](projects-modal-armando-faros-1440.png) |

Las seis capturas provienen del sitio servido localmente en Chrome. El informe de QA documenta los cinco tamaños de escritorio, teclado, modales, movimiento reducido y la comparación con la versión previa. [Informe de QA](QA.md).
