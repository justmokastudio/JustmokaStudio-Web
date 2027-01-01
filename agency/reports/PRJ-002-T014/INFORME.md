# PRJ-002-T014 · Moka Creative

**Informe para Dirección · 31 de diciembre de 2026**

**Implementación local terminada y verificada.** Dirección dio aprobación visual parcial a la composición de escritorio de T013. Queda pendiente su aprobación definitiva de la cabecera y la portada, incluida la prueba del símbolo v2. Las demás secciones se conservan. No se ha publicado la web.

## Comparación a 390 × 844 px

| T013 · Antes | T014 · Después |
| --- | --- |
| ![Marca en dos líneas y espacio superior de 74 px](antes-mobile-390.png) | ![Marca en línea, espacio de 30 px y flecha hacia Servicios](mobile-390.png) |

La etiqueta sube 44 px y el final de la portada pasa de 844 a 763 px. Se alcanza a ver el inicio de Servicios. El titular mantiene su tamaño y sus saltos de línea.

| Medida en píxeles CSS | T013 | T014 |
| --- | ---: | ---: |
| Borde inferior de cabecera a etiqueta | 74,1 | 30 |
| Etiqueta a titular, margen | 18 | 14 |
| Titular a descripción, margen | 19 | 16 |
| Descripción a acciones, margen | 24 | 20 |
| Acciones a lienzo de personajes | 34 | 20 |
| Ancho del lienzo transparente | 429 | 440,7 |

## Marca y cabecera

El archivo suministrado [logo-v2-sin-fondo.webp](../../../public/assets/img/logo-v2-sin-fondo.webp) mide 1024 × 1024 px y pesa 56 452 bytes. Al analizar el canal alfa, el contenido visible ocupa 762 × 762 px, el 74,4 % del ancho. Hay 131 px transparentes a cada lado. Se compensaron con márgenes CSS del 12,8 % del tamaño del símbolo. El aro fino pertenece al original. No se añadió decoración ni se generó una copia.

La **opción B** combina el símbolo y `justmokastudio.` en una línea de Space Grotesk, peso 650. «justmoka» usa marfil `#FAF6F0` y «studio.» usa champán `#D6B79B`. La separación óptica es de 8 px en teléfono y 10 px en escritorio. El símbolo visible mide unos 33,7 px a 390 px y 43,2 px en escritorio. El enlace «JUST MOKA STUDIO, inicio» vuelve a `#inicio`.

La cabecera conserva la transparencia inicial, el fondo desenfocado al desplazarse, la indicación de sección activa, ES / EN con inglés inactivo y «Hablemos». El centro de navegación se mantuvo en la misma coordenada horizontal en los cuatro anchos de escritorio solicitados.

## Portada móvil

En T013 se combinaban 36 px de separación con el centrado vertical sobre una altura mínima de `100svh`. A 390 px el centrado añadía unos 38 px. Por debajo de 821 px se alineó el contenido arriba y se dejó que la altura dependiera del contenido. Se reserva una sola vez la altura de la cabecera más 30 px. Si JavaScript falla, se tiene en cuenta la fila adicional de enlaces de 34 px.

| Vista | Separación anterior | Separación actual |
| --- | ---: | ---: |
| 360 × 800 | 68,7 px | 30 px |
| 375 × 812 | 66,4 px | 30 px |
| 390 × 844 | 74,1 px | 30 px |
| 414 × 896 | 86,7 px | 30 px |
| 430 × 932 | 95,9 px | 30 px |
| 768 × 1024 | 80,1 px | 30 px |

Se aprovechó el margen transparente de la ilustración original con un ancho de 113 vw en teléfonos y 107 vw entre 640 y 820 px. Los tres personajes conservan sus proporciones. Detrás de ellos, gradientes CSS aportan luz cálida, tres sombras difusas a la altura de los pies y tres puntos de luz estáticos. Se atenuaron los detalles del fondo próximos al texto sin sustituir el archivo.

La flecha «Ir a Servicios» enlaza a `#servicios` y ocupa 44 × 44 px. Tiene foco visible y funciona con Enter. Solo aparece en la composición móvil. En vistas de poca altura se puede desplazar la página para ver el resto de la escena.

## Ejecución y correcciones

| Responsable | Aportación |
| --- | --- |
| 03 · Diseño UI/UX | Analizó el símbolo, la alineación de marca, el exceso de espacio y el tratamiento de la escena. Entregó especificaciones sin editar la web. |
| 04 · Desarrollo Frontend | Tras la interrupción inicial, retomó las especificaciones de Diseño e implementó la marca, el espaciado, la escena y la flecha. Comprobó estructura y contenido protegido. |
| 07 · QA y Ciberseguridad | Revisó la implementación por separado en Chrome, probó navegación, teclado y tamaños límite, detectó un recorte del foco y verificó su corrección. |
| Coordinación técnica | Conservó la referencia previa, midió transparencias y geometría, comparó las versiones, integró el ajuste final y reunió las evidencias. |

**Incidencia corregida en QA.** En una ventana de escritorio de 320 px con barra clásica de 15 px, la cabecera desbordaba unos 4,5 px y cortaba el foco del menú. Se ocultó únicamente la flecha decorativa de «Hablemos» por debajo de 330 px. QA repitió 30 casos con y sin barra clásica en escritorio y emulación móvil, a 320–331, 349, 350 y 360 px de ancho por 650 px de alto. El foco quedó completo y el menú abrió y cerró sin desbordes en todos los casos.

## Verificación

Se usó Chrome local 159.0.8154.113 con perfiles temporales y automatización mediante el protocolo de herramientas de desarrollo de Chrome. Las seis vistas de la tabla se completaron con 1024 × 768, 1366 × 768, 1440 × 900 y 1920 × 1080. Se revisaron también 320 × 568, 640 × 320, 821 × 420 y 1366 × 520.

- **Escritorio.** La comparación de capturas estabilizadas con movimiento reducido dio coincidencia píxel por píxel en la portada bajo los 82 px de cabecera en los cuatro anchos de escritorio y en las dos vistas bajas de 821 y 1366 px. Se comprobaron también las animaciones normales de entrada y desplazamiento de la ilustración.
- **Interacción.** Las 14 vistas pasaron sin desbordamiento horizontal ni solapes de cabecera. Se probaron enlaces internos, retorno al inicio, posición activa al subir y bajar, menú, cierre exterior, salto al contenido, Tab, Enter, Escape, retorno del foco, cambios de ancho y respuesta al puntero. Con desplazamiento suave se verificaron destinos en ocho vistas con densidades de 1,25 a 3. Al bloquear el script, la navegación siguió disponible.
- **Accesibilidad.** La marca permaneció en una línea. Los controles de la cabecera móvil con JavaScript y la flecha ofrecen al menos 44 px de altura. Los contrastes mínimos muestreados fueron 14,94:1 para «justmoka», 8,28:1 para «studio.» y 6,68:1 para la flecha. Con movimiento reducido no se registraron animaciones activas.
- **Regresiones.** En los diez anchos se compararon estilos y geometría relativa de 147 elementos desde Servicios hasta el pie y 17 de Privacidad, con tolerancia geométrica de 0,1 px. Sin diferencias en los atributos medidos. Se excluyó del cálculo vertical la posición de los elementos sin caja visible.
- **Recursos e integridad.** Sin avisos ni errores de consola en la carga normal. Los 25 archivos públicos devolvieron HTTP 200 con el contenido local y seis rutas internas de prueba devolvieron 404. La comparación SHA-256 previa y posterior solo detectó cambios en los dos archivos web indicados abajo. Se conservaron los tres logotipos originales, fondo, personajes, fuentes, JavaScript, metadatos y texto comercial.

Se ejecutaron `node --check public/assets/js/main.js`, `git diff --check` y `git diff --cached --check` con salida 0. Git avisó de conversiones futuras de LF a CRLF. Los scripts temporales de Node para las mediciones fueron `alpha.mjs`, `compare.mjs` y `reg.mjs` con pasadas antes y después para las comparaciones, `qa.mjs`, `contrast.mjs`, `extras.mjs` y `final.mjs`. Se repitió `node qa.mjs` tras la corrección de la cabecera estrecha.

## Archivos y evidencias

- Web · [public/index.html](../../../public/index.html) y [public/assets/css/creative.css](../../../public/assets/css/creative.css).
- Gestión · [BRIEF](../../management/BRIEF.md), [TASKS](../../management/TASKS.md), [STATUS](../../management/STATUS.md) y [DECISIONS](../../management/DECISIONS.md).
- Entrega interna · este informe y once capturas de Chrome en `agency/reports/PRJ-002-T014/`, fuera de la raíz pública.

| Vista | Capturas reales |
| --- | --- |
| Escritorio | [1366 antes](antes-desktop-1366.png) · [1366 después](desktop-1366.png) · [1440](desktop-1440.png) |
| Móvil | [360](mobile-360.png) · [390 antes](antes-mobile-390.png) · [390 después](mobile-390.png) · [430](mobile-430.png) |
| Navegación | [Menú abierto](mobile-menu.png) · [Cabecera al desplazarse](navbar-scroll.png) |
| Detalles ampliados en Chrome | [Marca en escritorio](logo-desktop.png) · [Marca en móvil](logo-mobile.png) |

## Límites y decisión pendiente

Las pruebas se hicieron con Chrome emulado. No se probaron dispositivos físicos, otros motores ni lectores de pantalla. El muestreo de contraste no constituye una auditoría completa de accesibilidad. No se enviaron formularios ni mensajes externos. Se conservaron los cambios anteriores y el índice de Git. No hubo instalaciones, gastos, publicación ni envío a un repositorio remoto.

Para revisar la versión local se puede abrir [la página de inicio](../../../public/index.html) o ejecutar `python -m http.server 8174 --bind 127.0.0.1 --directory public` desde la raíz del proyecto y visitar `http://127.0.0.1:8174/`. La siguiente decisión de Dirección es la aceptación visual de la marca v2, la cabecera y la portada. Las demás secciones permanecen fuera de esta entrega.
