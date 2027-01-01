# QA de la sección Proyectos · PRJ-002-T019

**Resultado.** La navegación entre las cinco fichas pasó en los ocho tamaños de pantalla ensayados. La reparación del desbordamiento a 320 px pasó la repetición completa de las pruebas.

## Entorno y capturas

Chrome 159.0.8154.113 en Windows, con el sitio servido por HTTP en la interfaz local. Se usó Chrome DevTools Protocol para tomar capturas de la sección completa y enviar eventos de teclado, ratón y pantalla táctil. Los tamaños corresponden a píxeles CSS. La comprobación de accesibilidad cubrió foco, semántica y árbol de accesibilidad de Chromium. Quedan fuera de la cobertura los dispositivos físicos, otros motores de navegador y la lectura con un lector de pantalla real.

| Pantalla emulada | Estados verificados | Evidencia |
| --- | --- | --- |
| 320 × 640 y 360 × 800 | Cinco por tamaño | Control táctil y ancho de documento |
| 390 × 844 | Cinco | [Captura móvil](projects-mobile-390.png) |
| 768 × 1024 | Cinco | [Captura de tablet](projects-tablet-768.png) |
| 1024 × 768 y 1366 × 768 | Cinco por tamaño | Geometría y navegación |
| 1440 × 900 | Cinco | [Captura de escritorio](projects-desktop-1440.png) |
| 1920 × 1080 | Cinco | Geometría y navegación |

## Comprobaciones ejecutadas

| Comprobación | Resultado observado |
| --- | --- |
| Navegación | Anterior y siguiente recorrieron las cinco fichas y pasaron de la última a la primera en ambos sentidos. Cada cambio actualizó el indicador de posición dentro de la misma página. Los cinco indicadores y las zonas expuestas de los lomos respondieron al puntero. |
| Contenido | Cada ficha activa mostró el nombre y la identificación de la orden. Armando Faros mostró las siete tecnologías y el detalle de funcionalidades e infraestructura. Los cuatro conceptos ofrecieron detalles locales. Verificado el despliegue táctil de «Explorar el concepto» en Norte Arquitectura. |
| Imágenes | Los tres WebP respondieron correctamente y Chrome los decodificó. En el móvil de 390 px se seleccionaron Inventario, Inicio y Administración. Cada imagen mostró un ancho de 295 px en la ficha y ofreció acceso al archivo a resolución completa. |
| Enlace al proyecto real | Un toque en «Ver proyecto» abrió una pestaña adicional con la URL de Armando Faros especificada en la orden. Se verificaron los atributos `target="_blank"` y `rel="noopener noreferrer"`. Las fichas conceptuales carecen de enlaces externos. |
| Teclado y accesibilidad | Tab alcanzó los controles y mostró un contorno sólido de 3 px. Las flechas, Inicio y Fin cambiaron la ficha. Las flechas dentro del selector de capturas actualizaron su selección. Los botones tuvieron nombre en el árbol de accesibilidad, las referencias de los controles resolvieron y la región de estado anunció número y nombre. Los contenidos de las cuatro fichas inactivas quedaron ocultos. |
| Pantalla táctil | Los botones respondieron al toque. Deslizar sobre el título en ambos sentidos cambió el proyecto. Deslizar sobre la captura también avanzó y conservó una sola pestaña. |
| Movimiento | La emulación de movimiento reducido eliminó las animaciones y transiciones perceptibles en los elementos visibles de la sección. Con la preferencia habitual se detectaron transiciones de 180 ms en los controles. |
| Desbordamientos | En cada uno de los 40 estados, el ancho desplazable del documento coincidió con el ancho de pantalla y los elementos visibles de la ficha activa quedaron dentro del ancho de la sección. |
| Integridad | Comparado con HEAD, el HTML exterior a la sección y sus dos referencias a recursos coincidió. Se contrastaron también medidas, tipografía y color de las demás secciones, cabecera y pie frente a una lectura previa a la implementación. Las medidas se tomaron relativas a cada sección, en los ocho tamaños. Coincidieron en todos los casos. |
| Red y consola | En el recorrido por los ocho tamaños, se registraron cero excepciones de JavaScript, mensajes de error en consola, respuestas HTTP de error y solicitudes fallidas en la página local. |
| JavaScript desactivado | Se mostraron las cinco fichas en el documento, las tres capturas y los detalles nativos. Los controles que requieren JavaScript permanecieron ocultos. |

## Incidencia corregida

A 320 × 640, el botón «Proyecto siguiente» llegaba a la coordenada horizontal 338. El encabezado ajustado permite redistribuir sus controles en pantallas estrechas. En la repetición se midieron 320 px tanto de ancho visible como desplazable en los cinco estados.

## Ejecución

Desde la raíz del repositorio, se ejecutaron los siguientes comandos. Los archivos de automatización se generaron en la carpeta temporal local para esta revisión.

```powershell
$qaT019 = Join-Path $env:TEMP 'moka-t019-local-qa'
node (Join-Path $qaT019 'baseline.cjs')
node (Join-Path $qaT019 'images.cjs')
node (Join-Path $qaT019 'shelf.cjs')
node (Join-Path $qaT019 'extra.cjs')
node (Join-Path $qaT019 'links.cjs')
node --check public/assets/js/projects.js
git diff --check
```

Todas las ejecuciones finales terminaron con código 0. Git emitió avisos de normalización LF/CRLF. La aprobación visual corresponde al Director General.
