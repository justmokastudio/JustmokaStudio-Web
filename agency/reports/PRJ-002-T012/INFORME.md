# Informe para Dirección · PRJ-002-T012

**JUST MOKA STUDIO · Moka Premium v0.2 · 31 de diciembre de 2026**

## Resultado

El rediseño de la web corporativa está implementado en `public/` y verificado en Chrome local. La portada da acceso al contacto y al portafolio. Cada uno de los cinco servicios abre la sección de consulta con el servicio seleccionado. El estudio y su metodología tienen secciones propias. El portafolio muestra «Selección en preparación» y enlaza al proceso.

La v0.2 queda disponible para revisión de Dirección. No se publicó, no se hizo push y no se compraron dominio, alojamiento ni servicios. El contenido del portafolio y la revisión de privacidad siguen pendientes.

## Revisión visual

| Pantalla | Portada | Página completa |
| --- | --- | --- |
| Escritorio, 1440 × 900 | [Ver portada](escritorio-1440.png) | [Ver las seis secciones](escritorio-1440-completa.png) |
| Móvil emulado, 390 × 844 | [Ver portada](movil-390.png) · [Ver menú abierto](menu-390.png) | [Ver las seis secciones](movil-390-completa.png) |

Capturas reales de Chrome sin interfaz gráfica. La emulación móvil usa dos píxeles físicos por píxel CSS.

Para abrir la web sin instalar paquetes, abre [public/index.html](../../../public/index.html) en un navegador. Para verla por HTTP, ejecuta desde la raíz del repositorio con Python instalado y el puerto libre

```powershell
python -m http.server 8172 --bind 127.0.0.1 --directory public
```

Abre [la portada local](http://127.0.0.1:8172/) y [privacidad](http://127.0.0.1:8172/privacidad.html). Detén ese servidor con Ctrl+C. Sirve exclusivamente la carpeta `public/`.

## Trabajo realizado por los perfiles locales

Los cuatro perfiles de proyecto se invocaron mediante `spawn_agent` y el campo `agent_type` en esta sesión. Se conservaron los TOML de proyecto y la configuración global.

| Fase | Perfil y tarea | Aportación comprobada |
| --- | --- | --- |
| A, en paralelo | `disenador-ui-ux` · `/root/diseno` | Inspeccionó logo y portada anterior. Definió el recorte circular, el titular a tres líneas, la pieza metálica, las filas de servicios y la navegación adaptable. |
| A, en paralelo | `seo-marketing-contenidos` · `/root/marketing` | Propuso los textos, las llamadas a la acción, el título y los metadatos, el estado provisional y la reducción de campos. |
| B | `desarrollador-frontend` · `/root/frontend` | Recibió la especificación conjunta. Implementó las dos páginas, los estilos de secciones, menú, formulario y preselección de servicios. Comprobó estructura y referencias. |
| C | `qa-ciberseguridad` · `/root/qa` | Revisó el resultado de forma independiente, comprobó diez anchos, teclado, contraste, recursos y acceso sin JavaScript. Detectó la pérdida de foco al cambiar de ancho y confirmó su corrección. |

Coordinación integró el diseño, los recursos, los estilos globales y la portada. Ejecutó las pruebas de navegador, corrigió los defectos, repitió las pruebas afectadas y reunió la evidencia.

## Decisiones de producto y diseño

- El logo oficial aparece en cabecera, pie y pestaña. El recorte de presentación se realiza con CSS. El SHA-256 sigue siendo `0D1DE1A44090B1AE269E52479CE32B8C826ABEB25F4571ACF330672BA93494B9`.
- La portada combina obsidiana, champán y una escultura abstracta de bronce generada para esta web. En servicios se usa marfil y un bronce más oscuro para que se lea el texto. Se sustituyeron las maquetas de portafolio por un estado provisional único.
- Se sirven desde el sitio las fuentes [DM Sans](https://fonts.google.com/specimen/DM+Sans) y [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4), con sus licencias OFL. No se incluyen frameworks, rastreadores ni cookies publicitarias.
- Los metadatos incluyen título, descripción y Open Graph. La información preliminar de privacidad mantiene `noindex`. Se dejan sin definir la URL canónica y `og:url` hasta contar con un dominio confirmado.
- Se conservan [WhatsApp](https://wa.me/51977320912), [correo](mailto:justmokastudio@gmail.com) e [Instagram](https://www.instagram.com/justmokastudio/). Elegir un servicio y describir la idea basta para preparar el texto. El nombre es opcional. El correo se ofrece como canal directo, fuera del formulario.
- La página indica que, al abrir WhatsApp, el enlace comparte el texto con ese servicio y puede quedar en el historial. El visitante lo revisa y decide si lo envía. No hay envío automático ni almacenamiento de consultas por la web. Se pide evitar información sensible.

## Comprobaciones y correcciones

Se usaron Windows, Node.js 24.21.0 y Chrome 159.0.8154.113 en perfil temporal. Las pruebas de navegador se ejecutaron con scripts temporales de Node y Chrome DevTools Protocol, sin instalar paquetes en el proyecto.

El servidor local de prueba se detuvo al finalizar. La revisión automática bloqueó por política la eliminación recursiva de los 18 perfiles temporales de Chrome creados por Coordinación. Permanecen en `%TEMP%\moka-chrome-*` fuera del proyecto y ocupan unos 208 MB.

| Comprobación | Resultado |
| --- | --- |
| `node --check public/assets/js/main.js`, `git diff --check` y `git diff --cached --check` | Sin errores. Git advierte de la conversión local de LF a CRLF. |
| Python HTMLParser y comprobaciones del DOM | Un H1 por página. Identificadores, destinos internos, etiquetas de formulario y recursos resueltos. Los cinco enlaces de servicios corresponden con sus opciones. |
| `Get-FileHash public/assets/img/logo.webp` y `git diff --cached --name-status` | Logo intacto. Las seis operaciones de traslado de T011 siguen en el índice con coincidencia del 100 %. |
| Python urllib sobre el servidor local | Los 13 archivos de `public/` respondieron 200 con los mismos bytes que en disco. Devolvieron 404 las solicitudes de AGENTS.md, README.md, BRIEF.md interno, una captura interna, el TOML de Diseño y .git/HEAD. |
| `node qa.mjs` en pruebas temporales | En ambas páginas, sin desbordamiento horizontal en los cinco anchos objetivo. QA comprobó además 320, 480, 767, 959 y 960 px. Menú, Escape, Tab, Enter, salto al contenido, clic exterior, anclas y selección de los cinco servicios verificados. |
| Accesibilidad | Se comprobó la reducción de movimiento. Sin JS se ven las anclas y la alternativa de WhatsApp. QA calculó entre 5,88 y 16,14 de contraste en las combinaciones de texto evaluadas y 4,24 para el borde de campo sobre obsidiana. |
| Consulta | Rechazó servicio vacío y descripción de espacios. Dos navegaciones HTTPS interceptadas y canceladas antes de salir del navegador, con y sin nombre. Se comprobó el destino, un único parámetro `text`, tildes, signos, salto de línea y nombre del servicio. Cero mensajes enviados. |
| Consola y carga | Sin excepciones, avisos ni recursos fallidos en el recorrido HTTP final previo a la interceptación. `node file.mjs` confirmó apertura directa, las dos fuentes cargadas y la imagen de alta densidad a 1440 px con escala 2. |

### Defectos corregidos y comprobados de nuevo

1. A 768 px la segunda acción de portada bajaba a otra línea. Se ajustaron los espacios y tamaños para tableta y se revisó la captura.
2. Al ocultar el menú móvil en escritorio se perdía el foco. Ahora pasa a «Inicio» y vuelve al botón al reducir el ancho. QA confirmó el recorrido de 390 a 1024 y de vuelta a 390 px.
3. Al abrir por `file://`, Chrome rechazaba las precargas de fuentes. Se retiraron esas dos precargas redundantes. Las fuentes se cargan con `@font-face` y la consola quedó limpia.
4. Con el script retrasado, el menú aparecía desplegado al inicio. `node delay.mjs` reprodujo saltos cercanos a 0,215 en tableta y 0,274 en móvil. Tras el ajuste CSS, la portada mantuvo su posición incluso al retrasar el script. Se volvió a verificar la navegación con JavaScript desactivado.

### Rendimiento local

Una pasada final sobre HTTP local con caché desactivada. Se observaron las entradas del navegador durante la carga inicial. LCP mide la aparición del elemento principal y CLS el desplazamiento acumulado del contenido. Los resultados dependen del equipo y de la ejecución.

| Vista en px | Desbordamiento | Evento de carga | LCP observado | CLS observado |
| --- | --- | --- | --- | --- |
| 360 × 800 | 0 px | 94 ms | 484 ms | 0 |
| 390 × 844 | 0 px | 29 ms | 84 ms | 0 |
| 768 × 1024 | 0 px | 68 ms | 140 ms | 0,0008 |
| 1024 × 768 | 0 px | 72 ms | 64 ms | 0,0014 |
| 1440 × 900 | 0 px | 99 ms | 232 ms | 0 |

La portada cargó entre 224 394 y 241 890 bytes de contenido en esas pruebas. La imagen de 680 px pesa 116 610 bytes. La de 1254 px pesa 383 600 bytes y se comprobó por separado a doble densidad. Estas mediciones no representan tráfico real ni una evaluación Lighthouse.

## Archivos

- Se actualizaron `public/index.html`, `public/privacidad.html`, `public/assets/css/styles.css` y `public/assets/js/main.js`.
- Se añadieron `public/assets/css/sections.css`, las dos imágenes de portada y `public/assets/fonts/` con dos WOFF2 y sus dos licencias. Se conserva el SVG provisional anterior sin referencias.
- Se actualizaron `README.md`, el estado del logo en `AGENTS.md` y los cuatro documentos de `agency/management/` — `BRIEF.md`, `TASKS.md`, `STATUS.md` y `DECISIONS.md`.
- `agency/reports/PRJ-002-T012/` contiene este informe y cinco capturas PNG. Se conserva el ZIP de T011. Se mantuvieron los cambios previos en Git, incluida la modificación preexistente de `.gitignore`.

## Pendientes para Dirección

1. Para cada proyecto se necesita permiso de publicación, nombre aprobado, alcance y aportación del estudio, descripción, imágenes o capturas autorizadas y textos alternativos. Añadir enlaces y resultados solo cuando estén verificados.
2. Revisar la privacidad según responsable, tratamiento real y alojamiento elegido. Probar en dispositivos físicos, Safari, Firefox y con lector de pantalla. La apertura de la aplicación externa y la entrega real del mensaje no se probaron.
3. Confirmar dominio, alojamiento, contenidos y autorización para publicar. Verificar entonces la raíz exclusiva `public/`, el rendimiento en red y las URL definitivas. Las pruebas locales no conceden aprobación de producción.

## Procedencia de la ilustración

Se utilizó la herramienta integrada `image_gen` y se codificó el resultado en WebP con Chrome. Los archivos finales son `public/assets/img/pliegue.webp` y `public/assets/img/pliegue-680.webp`. Se usan exclusivamente en la portada. El logotipo no se sometió a generación ni edición.

<details>
<summary>Prompt final de generación</summary>

A single square hero art asset, luxury design studio art direction, experimental contemporary industrial design sculpture. An intricate yet minimal flowing twisted torus knot in space, constructed of a broad ribbon of 60 closely spaced razor thin parallel layers of burnished champagne bronze metal. Viewed in perspective tilted diagonally from lower left to upper right, large looping negative spaces. The form folds and weaves over itself, surfaces formed by the fine perfectly regular parallel ridges following its curves, like exquisite precision-cut layered metal fins. Strong sense of dimension, weight and rhythm, sensuous dynamic continuous flowing sweeping curves, a few very broad generous bends, iconic silhouette. Stunning photorealistic macro details. Dramatic studio rim lighting, bright luminous pale champagne specular glints on the ridges, dark copper and black shadows between layers. Floating alone against an absolutely solid pure BLACK background #000000, no floor, no horizon, no environment, no fog, no shadow. Octane render, art directed, tactile, high contrast, beautiful. Full sculpture centered, balanced, fills 90% of the square canvas, entirely in frame, small black margin on ALL sides. No text, no typography, no logo, no user interface, no graphic elements, no border.

</details>
