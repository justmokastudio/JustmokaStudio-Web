# PRJ-002-T023 · Moka Vertical Expand

La sección Proyectos usa un acordeón vertical en ventanas de menos de 700 px. Armando Faros abre la sección. Al elegir otra tarjeta, la ficha anterior se contrae y la elegida se abre en su posición. Un segundo toque sobre el encabezado abierto permite cerrar la ficha. Las cinco tarjetas conservan su orden.

La composición sigue el boceto de Dirección. El encabezado reúne el título y la descripción existentes, Armando Faros presenta la captura original del inventario sobre crema y las otras tarjetas usan tonos oliva, terracota, azul grisáceo y marrón rojizo. Las tarjetas llevan número, categoría, nombre e indicador de expansión. Se aplicó la instrucción de omitir los rótulos de tipo de proyecto. [Referencia de Dirección](../../design/Moka%20Vertical%20Expand.png).

Cada tarjeta reutiliza la descripción, las tecnologías, la portada y el diálogo de información técnica existentes. Los encabezados se pueden activar con Enter o Espacio. Tab recorre los controles visibles y las flechas verticales, Inicio y Fin mueven el foco entre encabezados. La apertura y la contracción respetan el ajuste de movimiento reducido.

La intervención se concentra en el CSS y el JavaScript de Proyectos. Tableta conserva su diseño desde 700 px y la repisa de escritorio se activa desde 1024 px. La aprobación visual del Director General está pendiente. [Informe de QA y comparación de escritorio](QA.md).

## Capturas de Chrome

| Ventana | Vista |
| --- | --- |
| 390 px | [Armando Faros abierto](mobile-390-armando-faros.png) |
| 390 px | [Mercado Raíz abierto](mobile-390-mercado-raiz.png) |
| 360 px | [Armando Faros abierto](mobile-360-armando-faros.png) |
| 320 px | [Armando Faros abierto](mobile-320-armando-faros.png) |
| 1440 px | [Repisa de escritorio](despues-desktop-1440.png) |
