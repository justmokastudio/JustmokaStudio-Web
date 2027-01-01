# JUST MOKA STUDIO — PRJ-002
Versión v0.2 · Moka Premium · revisión local

## Abrir en Visual Studio Code
1. En VS Code, Archivo > Abrir carpeta > justmokastudio.
2. Abre `public/index.html` directamente en tu navegador. Para probar por HTTP con Python instalado, ejecuta `python -m http.server 8172 --bind 127.0.0.1 --directory public` desde la raíz y abre <http://127.0.0.1:8172/>. Detén el servidor con Ctrl+C.
3. Usa `public/privacidad.html` para revisar la página de privacidad.
4. Edita y guarda los archivos; actualiza el navegador para ver cambios.

No requiere Node.js, paquetes, API key, servidor backend ni instalación de dependencias.

## Archivos
- public/index.html: página principal y contenidos.
- public/assets/css/styles.css y sections.css describen la identidad, la portada, las secciones y la página de privacidad.
- public/assets/js/main.js: menú móvil y formulario WhatsApp.
- Proyectos usa `public/assets/css/projects.css`, `public/assets/js/projects.js` y las capturas de `public/assets/projects/armando-faros/`. En escritorio, la repisa funciona como un acordeón horizontal. [Informe T023](agency/reports/PRJ-002-T023/INFORME.md).
- public/assets/img/logo.webp es el logotipo oficial sin modificar. Aparece en cabecera, pie y pestaña. Se conserva el icono anterior en public/assets/favicon.svg sin enlazarlo.
- public/assets/img/pliegue*.webp contiene dos tamaños de la ilustración de portada.
- public/assets/fonts/ incluye DM Sans y Source Serif 4 en WOFF2 con sus licencias OFL.
- public/privacidad.html: información preliminar de funcionamiento del formulario; revisar antes de publicar.
- agency/, .codex/ y AGENTS.md: documentación e instrucciones internas; quedan fuera de la raíz pública.

Para una futura publicación, configura el alojamiento para servir **solo `public/`** o prepara un artefacto con el contenido de esa carpeta. No publiques la raíz del repositorio.

## Contacto
WhatsApp: +51 977 320 912. Correo: justmokastudio@gmail.com. Instagram: @justmokastudio.
El formulario valida datos en el navegador y prepara un mensaje en WhatsApp; no envía correos ni almacena consultas. El usuario confirma el envío en WhatsApp. No requiere backend. El enlace abre WhatsApp con el mensaje preparado, por lo que los datos pasan a ese servicio. No introducir información confidencial.

## Pendientes antes de publicar
- Revisar con Dirección la interacción de la repisa de escritorio. [Informe y capturas de T023](agency/reports/PRJ-002-T023/INFORME.md).
- Confirmar contenidos, identidad, dominio y hosting. justmokastudio.com es deseado, no adquirido ni verificado.
- Revisar información de privacidad conforme al tratamiento real, identidad del responsable y alojamiento.
- Agregar canonical, URL de Open Graph y sitemap cuando se confirme el dominio. No se ha incluido un sitemap ficticio.
- Ampliar las comprobaciones locales de Chrome a otros motores, dispositivos físicos y lectores de pantalla. Evaluar rendimiento en el alojamiento elegido.
- No publicar sin autorización del Director General.

## Coordinación
Las instrucciones y perfiles especializados de la agencia se documentan en `AGENTS.md`, `agency/roles/` y `.codex/agents/`. Los resultados de las tareas y sus verificaciones constan en `agency/management/`.

El [informe de v0.2 y las capturas reales](agency/reports/PRJ-002-T012/INFORME.md) se conservan fuera del sitio público.
