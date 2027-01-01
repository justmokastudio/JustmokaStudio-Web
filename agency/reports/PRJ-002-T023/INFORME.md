# PRJ-002-T023 · Refinamiento de Moka Interactive Shelf

La repisa de escritorio mantiene los cinco proyectos en orden. Armando Faros se muestra expandido al entrar. Al elegir otro proyecto, la ficha anterior se estrecha mientras la nueva crece dentro de la misma fila.

Entre 3,86 y 5,81 s del video de Dirección se ven abiertas las fichas segunda y tercera en el orden original. En 6,78 s se observa el cambio de ancho simultáneo de la tercera y la cuarta. Se reprodujo ese mecanismo con Flexbox y una transición de `flex-grow` de 550 ms. El ancho total de la fila se mantiene durante el cambio.

El realce al pasar el puntero conserva sus 3 px de elevación. El acordeón se usa desde 1024 px y respeta la preferencia de movimiento reducido. [Informe de QA](QA.md).

La altura general y el ancho de la ficha activa se conservan. Los paneles contraídos reparten el espacio disponible entre las cuatro separaciones de la fila.

## Capturas de escritorio a 1440 px

| Proyecto seleccionado | Captura |
| --- | --- |
| 01 · Armando Faros | [Ver captura](projects-01-armando-faros-1440.png) |
| 02 · Mercado Raíz | [Ver captura](projects-02-mercado-raiz-1440.png) |
| 03 · Norte Arquitectura | [Ver captura](projects-03-norte-arquitectura-1440.png) |
| 04 · Turno Claro | [Ver captura](projects-04-turno-claro-1440.png) |
| 05 · Nexo Operaciones | [Ver captura](projects-05-nexo-operaciones-1440.png) |
