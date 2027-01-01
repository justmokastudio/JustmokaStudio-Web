# Registro de decisiones — PRJ-002

## D-023 — Pila de Proyectos vinculada al desplazamiento en móvil

T024 aplica el patrón del video de Dirección hasta 699 px. Las tarjetas conservan su orden y cada una sube por delante de la anterior al desplazar la página. Se usa el flujo vertical simple cuando el visitante prefiere movimiento reducido. Desde 700 px se mantienen los modos aprobados de tableta y escritorio.

## D-022 — Acordeón horizontal de Proyectos

La corrección de T023 sigue el video de Dirección. Desde 1024 px, las fichas conservan su orden en una fila Flexbox y reparten el ancho disponible. La ficha activa anterior se contrae mientras se abre la siguiente. Los paneles, las flechas y los indicadores siguen disponibles.

## D-021 — Referencia de la repisa de Proyectos en escritorio

La referencia `agency/design/moka-interactive-shelf-reference.png` rige la composición de T022 desde 1024 px, el punto de corte de la navegación de escritorio. La ficha activa y el panel elegido intercambian posiciones. Flechas y teclado recorren el orden original de los cinco proyectos. La aceptación visual corresponde al Director General.

## D-020 — Compactación definitiva de Bento en escritorio

T018 limita la compactación a `@media (min-width: 1100px)`. Las tarjetas se reorganizan horizontalmente para aprovechar sus imágenes y eliminar espacio interior. La versión móvil aprobada en T017, el anclaje de Servicios, la cabecera, la portada y las demás secciones quedan protegidos.

## D-019 — Refinamiento compacto de Servicios

T017 conserva la dirección Moka Realistic Bento y autoriza únicamente la compactación del encabezado y las tarjetas de Servicios. Se elimina el eyebrow de esa sección, se mantiene el del Hero y se deja `scroll-padding-top` como reserva única para el anclaje. Portafolio continúa fuera de alcance.

## D-018 — Cierre de T015 y dirección visual de Servicios

El Director General aprobó definitivamente T015 y cerró la cabecera, la navegación y la portada. T016 autoriza exclusivamente la sección Servicios con la dirección Moka Realistic Bento, seis imágenes aportadas por Dirección y una llamada a la sección de Contacto. La implementación de Servicios queda sujeta a aprobación visual de Dirección. Portafolio requiere una nueva orden.

## D-017 — Aprobación de la marca de cabecera y alcance de T015

Dirección dio aprobación visual parcial a T014 y aprobó definitivamente el símbolo v2 y la composición `justmokastudio.`. T015 se limita a las sombras de contacto, la altura inicial móvil y la extensión del enlace a Servicios a escritorio. La portada queda sujeta a aprobación visual antes de avanzar a Servicios.

## D-015 — Composición B y prueba del símbolo v2

El Director General aprobó parcialmente la composición de escritorio de T013 y autorizó en T014 la marca `justmokastudio.` en una línea. La cabecera combina el símbolo v2 experimental con Space Grotesk de peso 650 en marfil y champán. El CSS compensa los 131 px transparentes por lado del archivo de 1024 px. Se conservan el aro original, todas las versiones de la imagen, el nombre comercial y el enlace accesible al inicio.

## D-016 — Portada móvil y protección del escritorio

Por debajo de 821 px se elimina el centrado vertical sobre una altura mínima de pantalla. Se reservan 30 px tras la cabecera, incluida la variante de navegación sin JavaScript. Los gradientes y las sombras se colocan detrás de la ilustración original. El enlace a Servicios solo aparece en móvil. Desde 821 px se mantiene la composición de portada de T013. La aceptación visual definitiva de cabecera y portada corresponde a Dirección.

## D-012 — Desarrollo incremental por secciones

La dirección Moka Creative de T013 abarca exclusivamente cabecera, navegación y portada. El resto de v0.2 conserva su diseño y funcionalidad. Cada fase posterior requiere nueva orden. La aprobación del alcance no implica la aceptación visual de la implementación ni autoriza publicar.

## D-013 — Composición y recursos de Canva

El boceto permanece en `agency/design/`. La web combina el fondo con CSS, una ilustración transparente independiente, el logo transparente y texto HTML. Se adoptó la redacción literal de la orden para el eslogan, la etiqueta y las acciones. Las fuentes locales Space Grotesk e Inter y los colores nuevos se limitan a los componentes de portada. El CSS específico se carga solo desde el inicio. Se conservaron los originales y los recursos de T012.

## D-014 — Navegación y disponibilidad de idiomas

La cabecera se mantiene fija con JavaScript activo. El ancla `#inicio` pertenece a la portada para volver al principio. Se reserva altura de desplazamiento para las anclas y el foco. El estado activo utiliza la altura constante de la fila de marca, independiente de la apertura del menú. Sin script, los enlaces quedan accesibles en una cabecera que se desplaza con la página. ES / EN informa del estado de idiomas sin controles ficticios. Se habilitará inglés cuando existan traducciones completas aprobadas.

## D-009 — Moka Premium v0.2

PRJ-002-T012 autoriza la integración prevista en D-005. El logo oficial se muestra con recorte circular CSS y se reutiliza como favicon. El original permanece intacto. Se conservan la paleta aprobada, un bronce más oscuro para texto sobre marfil y el contraste entre portada oscura y secciones claras. La ilustración metálica de portada representa la identidad visual del estudio. El portafolio solo anuncia la preparación de la selección.

## D-010 — Medios locales y acceso progresivo

Se mantiene D-007. HTML, CSS y JavaScript nativos, dos fuentes locales con sus licencias y dos tamaños WebP de portada. El navegador elige el recurso según pantalla y densidad. La navegación queda expuesta sin JavaScript. La animación de entrada y el desplazamiento suave respetan las preferencias de movimiento. Las comprobaciones de T012 usan Chrome local con perfil temporal.

## D-011 — Consulta voluntaria por WhatsApp

La elección de servicio y la descripción son obligatorias. El nombre es opcional y el correo queda disponible como canal directo. La URL de WhatsApp incluye el texto preparado y el visitante decide si lo envía. Sin backend, registros de consultas, rastreadores ni cookies publicitarias añadidas. Se mantiene la información de privacidad preliminar y se aplazan las URL definitivas hasta confirmar dominio y alojamiento.

## D-006 — Repositorio Git propio ya existente

- **Decisión:** conservar el repositorio local encontrado en `D:\MokaStudio\justmokastudio`; no volver a inicializarlo.
- **Evidencia:** `.git` local del usuario actual, rama `main`, commit inicial `eff74fd`, remoto `origin` configurado y árbol limpio al iniciar T011. El repositorio superior `D:/.git` no registra rutas de este proyecto.
- **Impacto:** la recomendación D-004 de inicializar Git queda superada por el estado actual. No se creó ni publicó repositorio remoto en T011.

## D-007 — Raíz pública aislada

- **Decisión:** mover `index.html`, `privacidad.html` y `assets/` completos a `public/`, incluido el logo oficial y el favicon provisional. Servir solo `public/` en una futura publicación.
- **Motivo:** todas las rutas internas de HTML son relativas y el traslado conjunto conserva su resolución. La documentación interna queda fuera del árbol público.
- **Estado:** implementado sin cambiar los bytes de los seis archivos web.

## D-008 — Confianza de proyecto para perfiles Codex

- **Decisión:** usar `codex exec --trust` para este proyecto, habilitando la carga de los perfiles nativos durante la inspección de T011.
- **Motivo:** tras aparecer `.git` local, la CLI indicó que el proyecto no era confiable y omitía configuración local; sin confianza no seleccionó los perfiles por `agent_type`. La confianza afecta a este proyecto y también permite sus futuros MCP locales; conviene revisar cualquier MCP antes de añadirlo.
- **Alcance:** no se editó `config.toml` global ni se activaron características experimentales.

## D-001 — Perfiles de agencia

- **Decisión:** mantener perfiles Markdown reutilizables en `agency/roles/` y configurar equivalentes nativos de Codex en `.codex/agents/`.
- **Motivo:** la documentación oficial indica que los agentes personalizados de proyecto se definen como archivos TOML independientes en `.codex/agents/`.
- **Estado actualizado en T010:** `arquitecto-software` y `qa-ciberseguridad` fueron seleccionados por `agent_type` y ejecutados en paralelo en la CLI local. Los seis restantes conservan validación de sintaxis, sin invocación individual registrada.

## D-002 — Protección de alcance y datos faltantes

- **Decisión:** no rediseñar ni publicar la web durante PRJ-002-T009. Dominio, logotipo oficial y proyectos reales permanecen pendientes.
- **Motivo:** restricciones expresas del Director General y del brief.

## D-003 — Delegación local comprobada

- **Decisión:** conservar la configuración de agentes existente sin activar `multi_agent_v2` ni añadir `.codex/config.toml`.
- **Motivo:** `codex exec --subagents` en la versión instalada aceptó y ejecutó los perfiles 02 y 07 simultáneamente. La primera ejecución con `--ephemeral` falló al crear el subhilo; la ejecución persistida funcionó.

## D-004 — Repositorio Git aislado

- **Decisión:** recomendar un repositorio Git propio en la carpeta del proyecto, sujeto a confirmar remoto e historial esperado; no modificar el repositorio `D:/` ni crear una excepción global de confianza.
- **Motivo:** la carpeta carece de `.git`, Git asciende hasta `D:/.git` de otro propietario y el índice padre no registra archivos de este proyecto.

## D-005 — Logotipo y publicación futura

- **Decisión:** registrar el WebP oficial disponible y la dirección Moka Premium; posponer la integración visual hasta una tarea de diseño autorizada. Preparar una salida pública que excluya documentación y configuración interna antes de desplegar.
- **Motivo:** `assets/img/logo.webp` existe, pero la web aún no lo incorpora; `agency/`, `.codex/` y `AGENTS.md` están bajo la raíz que podría publicarse.
