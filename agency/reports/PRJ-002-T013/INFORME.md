# Informe para Dirección · PRJ-002-T013

**JUST MOKA STUDIO · Moka Creative · 31 de diciembre de 2026**

**Estado — Revisión incremental implementada y verificada en local. Pendiente de aprobación visual del Director General.**

## Resultado

Se actualizó únicamente la cabecera, la barra de navegación y la portada. El texto y los controles son elementos HTML. El fondo y la ilustración de los tres personajes provienen de los originales suministrados. Se respetó el mensaje escrito en la orden, incluida la corrección de la errata del boceto.

> Código recién tostado.<br>
> Software listo para escalar.

Los botones de conversación llevan a Contacto. «Ver proyectos» conserva el destino existente, donde la selección sigue en preparación. El resto de la página mantiene la versión de T012.

## Comparación visual y capturas

Para aprobar la composición, conviene comparar el [boceto original de Canva](../../design/hero-reference.webp) con la [captura de 1366 × 768](desktop-1366.png) en la misma escala. Las seis imágenes se obtuvieron con Chrome local y se guardaron en `agency/reports/PRJ-002-T013/`.

| Vista | Captura |
| --- | --- |
| Escritorio · 1366 × 768 | [Portada a la escala del boceto](desktop-1366.png) |
| Escritorio · 1440 × 900 | [Portada amplia](desktop-1440.png) |
| Tableta · 768 × 1024 | [Composición vertical](tablet-768.png) |
| Celular · 390 × 844 | [Acciones antes de los personajes](mobile-390.png) |
| Desplazamiento · 1440 × 900 | [Cabecera fija con Servicios activo](navbar-scroll.png) |
| Menú móvil · 390 × 844 | [Navegación e idiomas](mobile-menu.png) |

## Decisiones de diseño

- En escritorio se usa una cuadrícula de 43 % para texto y 57 % para la ilustración. Se aprovechan los márgenes transparentes para dar presencia a los tres personajes sin deformarlos. El contenido puede crecer en pantallas bajas.
- El fondo conserva el código, los símbolos y la luz cálida. El azul se limita a los detalles de la ilustración. El titular combina marfil y caramelo. Las acciones principales se presentan en champán.
- La cabecera transparente se oscurece al desplazarse y admite desenfoque. Una línea indica la sección actual. La navegación se compacta por debajo de 1024 px y la ilustración pasa debajo de las acciones hasta 820 px.
- ES figura como idioma activo. Un candado junto a EN y una descripción accesible indican que inglés sigue pendiente. En tamaño compacto el indicador está dentro del menú.
- Las entradas duran entre 360 y 440 ms. Los personajes realizan una sola oscilación de 4 px durante tres segundos. Con movimiento reducido se anulan las animaciones y el desplazamiento suave.
- Se alojan [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) e [Inter](https://fonts.google.com/specimen/Inter) en WOFF2 con sus licencias. Sus estilos se limitan a la cabecera y la portada.

## Especialistas ejecutados

Se utilizó `spawn_agent` con los cuatro perfiles de proyecto mediante `agent_type`. Las fases A y C se realizaron en lectura.

| Fase | Perfil | Trabajo realizado |
| --- | --- | --- |
| A · en paralelo | `disenador-ui-ux` | Comparó los originales con el boceto, midió posiciones y márgenes transparentes y propuso las proporciones y los cambios por pantalla. |
| A · en paralelo | `seo-marketing-contenidos` | Verificó el eslogan, el texto de apoyo, los destinos y la disponibilidad de idiomas. |
| B | `desarrollador-frontend` | Recibió ambas especificaciones, implementó el HTML y el comportamiento de la navegación y comprobó que se conservara el contenido posterior. |
| C | `qa-ciberseguridad` | Revisó independientemente los ocho anchos, las alturas reducidas, el boceto, el teclado, las anclas, la carga, los estados de navegación y los casos corregidos. |

Coordinación integró las hojas de estilo, las fuentes y las copias optimizadas. Comparó el sitio antes y después, corrigió los hallazgos y obtuvo las capturas.

## Archivos y recursos

| Ruta | Intervención |
| --- | --- |
| `public/index.html` | Cabecera, selector informativo, portada y enlace a la hoja específica. El destino `#inicio` se trasladó de la cabecera a la portada. |
| `public/assets/js/main.js` | Inicialización de la navegación, menú, estado de desplazamiento y enlace activo. |
| `public/assets/css/styles.css` | Separación de las reglas de cabecera y portada anteriores. Se mantuvo la base compartida con las demás secciones. |
| `public/assets/css/creative.css` | Nueva hoja para esta fase, incluida la reserva de altura para anclas y foco. Se carga solo en la página principal. |
| `public/assets/fonts/` | Se añadieron `space-grotesk.woff2`, `inter.woff2`, `OFL-Space-Grotesk.txt` y `OFL-Inter.txt`. |
| `public/assets/img/` | La cabecera usa `logo-transparent.webp` y su copia `logo-transparent-192.webp`. El pie y el favicon conservan `logo.webp`. |
| `public/assets/img/hero/` | Integrados `hero-background.webp` y `hero-characters.webp`. Se añadieron `hero-characters-800.webp` y `hero-characters-960.webp` para la selección por resolución. |
| `agency/management/` | Actualizados `BRIEF.md`, `TASKS.md`, `STATUS.md` y `DECISIONS.md`. |
| `agency/reports/PRJ-002-T013/` | Este informe y seis capturas PNG. |

Los cinco originales, incluido el boceto privado, conservan sus SHA-256 iniciales. Las copias mantienen proporción y transparencia. Se conservan los activos anteriores y los seis traslados de T011 en el índice de Git. Sin compras, dependencias nuevas, cambios globales, publicación ni push.

## Verificaciones y resultados

Pruebas en Windows, Chrome 159.0.8154.113 sin interfaz gráfica, perfiles temporales y Node.js 24.21.0. Se usaron scripts temporales de prueba con Chrome DevTools Protocol y un servidor enlazado a la interfaz local.

| Comprobación | Resultado |
| --- | --- |
| `node --check public/assets/js/main.js` y `git diff --check` | Correctos. Git advierte de la conversión local de LF a CRLF. |
| `node qa.mjs` | 360 × 800, 390 × 844, 768 × 1024, 1024 × 768, 1280 × 720, 1366 × 768, 1440 × 900 y 1920 × 1080. Cero píxeles de desbordamiento horizontal, sin cruces entre controles de cabecera. Recursos cargados y consola sin errores ni avisos en la navegación normal. |
| Alturas reducidas | También se probaron 640 × 320, 821 × 420 y 1280 × 500, además de 320 × 568. La portada permite desplazamiento vertical cuando hace falta. |
| Interacción | Verificados los seis destinos, las dos acciones del hero, subrayado activo, contraste tras el desplazamiento, compensación del encabezado, apertura y cierre por selección, Tab, Enter, Escape y foco al cambiar de ancho. |
| `node extras.mjs` | Se probó el desplazamiento animado a Contacto e Inicio. Al bloquear el archivo JS, se mantuvieron visibles la portada y los enlaces. Se comprobó el acceso a Servicios a 360, 768 y 1366 px. En este modo la cabecera se desplaza con el contenido. |
| `node contrast.mjs` | Se muestreó el fondo bajo los textos de navegación, titular, etiqueta, descripción, idiomas visibles y acciones. Contraste mínimo observado de 6,75 a 1 en los ocho anchos. Se comprobó la selección de imágenes al abrir por archivo a densidades 1×, 2× y 3×. |
| Animaciones | Chrome registró cuatro entradas y una oscilación de una sola repetición. Al terminar no quedaron animaciones activas. Con movimiento reducido no comenzaron. |
| `node reg.mjs before` y `node reg.mjs after` | A los ocho anchos, se compararon 147 elementos de las secciones protegidas y el pie, y 17 de privacidad. No se observaron cambios en los estilos evaluados ni en las medidas y posiciones relativas de las cajas visibles. Se descontó la nueva altura de la portada. |
| Python y SHA-256 | Coincidencia byte por byte desde Servicios al final del HTML, desde el formulario al final del JS, y en `sections.css` y `privacidad.html`. QA confirmó la preselección del servicio y el regreso desde privacidad. No se enviaron mensajes. |
| HTTP local con Python `urllib` | Los 24 archivos de `public/` devolvieron 200 con contenido idéntico al disco. Seis rutas privadas devolvieron 404, entre ellas el boceto, el informe gráfico, la gestión, AGENTS.md y archivos de Git y Codex. |

## Correcciones verificadas

1. En una tableta estrecha con barra de desplazamiento las acciones saltaban de línea. Se ajustaron tamaños y separaciones. QA confirmó una sola fila a 821 × 420.
2. Con el menú móvil desplegado, su altura podía adelantar la sección activa. Se usa la altura estable de la fila de marca. QA comprobó que al cerrar junto al límite de Proyectos se mantiene Servicios cuando corresponde.
3. Sin JavaScript la cabecera transparente podía superponerse a secciones claras. El modo de respaldo conserva los enlaces y deja que el encabezado salga de la vista durante el desplazamiento.
4. Se ajustó el tamaño declarado del logo para evitar que a 390 px y densidad 3× se descargara el original de 622 738 bytes. Chrome seleccionó la copia de 6 184 bytes. A 390 px y densidad 2× seleccionó la ilustración de 960 px, de 178 418 bytes.

## Visualización y aprobación

Abre [public/index.html](../../../public/index.html) en el navegador. Para revisarla mediante HTTP con Python instalado, ejecuta este comando desde la raíz del repositorio y abre [la portada local](http://127.0.0.1:8173/).

```powershell
python -m http.server 8173 --bind 127.0.0.1 --directory public
```

Detén el servidor con Ctrl+C. La carpeta pública es exclusivamente `public/`.

**Decisión pendiente.** Corresponde al Director General aprobar visualmente el encuadre de los personajes, la jerarquía del eslogan y el comportamiento de la navegación en escritorio y móvil. No se avanzó a otra sección.

Estas pruebas cubren Chrome local con pantallas emuladas. Quedan fuera de la verificación los dispositivos físicos, otros motores, lectores de pantalla y una auditoría integral de WCAG 2.2 AA. El inglés requiere traducciones completas aprobadas. Los proyectos reales y la revisión de privacidad continúan pendientes. La entrega no autoriza producción.
