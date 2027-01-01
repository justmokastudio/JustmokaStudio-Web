# PRJ-002-T019 · Moka Project Shelf

## Entrega a Dirección

La sección **Proyectos** presenta cinco fichas bajo el ancla existente `#proyectos`. Armando Faros abre la selección. Su ficha explica la gestión de inventario, identifica las siete tecnologías de la orden y enlaza al sistema desplegado. Mercado Raíz, Norte Arquitectura, Turno Claro y Nexo Operaciones llevan la etiqueta **CONCEPTO DEMOSTRATIVO**.

En escritorio se puede elegir otra ficha desde su lomo numerado. En móvil, los lomos se escalonan por encima de la ficha seleccionada. Las flechas, los indicadores y el deslizamiento horizontal ofrecen otras formas de cambiar de proyecto. Dentro de la galería, las flechas de teclado seleccionan capturas. Cada imagen se puede abrir a resolución completa.

Las cuatro portadas conceptuales están compuestas con HTML y CSS. La acción «Explorar el concepto» despliega una descripción funcional en la propia ficha. Las tecnologías indicadas para esas piezas corresponden a las maquetas. El contenido de los cinco proyectos y las tres capturas del sistema también se ofrece al abrir la página con JavaScript desactivado.

## Material de Armando Faros

Los tres WebP ya estaban en la carpeta de trabajo al iniciar T019. Se inspeccionó cada imagen y se cotejó con el PNG original del mismo nombre. Windows Imaging Component decodificó ambos formatos con idénticas dimensiones en cada caso. Una muestra de un píxel cada 389 arrojó una diferencia media por canal de entre 2,23 y 2,29 sobre 255, coherente con la compresión WebP.

| Vista | Contenido observado | Resolución | PNG original | WebP servido |
| --- | --- | ---: | ---: | ---: |
| Inventario | Búsqueda y retiro de piezas con fotografías de faros | 1887 × 939 | 417.311 B | 132.136 B |
| Inicio | Resumen de existencias y alertas de stock | 1901 × 940 | 132.854 B | 69.648 B |
| Administración | Catálogos y gestión de almacenes | 1898 × 936 | 119.556 B | 53.660 B |

Los archivos locales suman **255.444 bytes**, un 61,9 % menos que los PNG. La selección conserva la resolución de origen. [Capturas utilizadas](../../../public/assets/projects/armando-faros/).

## Criterio visual y revisión pendiente

La implementación sigue la descripción de Moka Project Shelf incluida en la orden. El adjunto y el repositorio carecían de una imagen de la última propuesta aprobada. Se solicitó esa referencia a Dirección para cotejar la composición. La aprobación visual y cualquier publicación requieren decisión del Director General.

## Comprobaciones de integración

- QA verificó las cinco fichas en ocho tamaños de Chrome, además de la navegación por teclado y táctil, la galería y el movimiento reducido. En la primera pasada a 320 px, «Proyecto siguiente» sobresalía 18 px. Se ajustó la cabecera de la repisa y se repitió la prueba. En la pasada final, los controles quedaron dentro de la pantalla y se conservaron las dimensiones de las secciones adyacentes.
- Una comparación con `git show HEAD:public/index.html` confirmó que el HTML de las demás secciones coincide con el original. Las dos inclusiones en la cabecera cargan los estilos y el comportamiento de Proyectos.
- Se analizaron las anclas, los identificadores y las relaciones `aria-labelledby` y `aria-controls` de la página con `html.parser` de Python. Todos los destinos existen y los identificadores son únicos.
- `curl.exe -sS -I -L --max-time 20 -o NUL -w "%{http_code}" https://armandofaros.up.railway.app/` devolvió HTTP 200 para la URL de «Ver proyecto».

[Resultados detallados de QA](QA.md) · [Escritorio, 1440 px](projects-desktop-1440.png) · [Tableta, 768 px](projects-tablet-768.png) · [Móvil, 390 px](projects-mobile-390.png)

## Alcance en Git

La rama de trabajo es `main`. La revisión comenzó en `3f2ac88`, con las capturas de Armando Faros como únicos archivos nuevos. El código de la sección, sus recursos y la documentación se entregan en el árbol de trabajo local.
