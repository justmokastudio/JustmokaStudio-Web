# PRJ-002-T020 · Simplificación visual de Proyectos

## Implementación

La repisa conserva la navegación general de T019 en escritorio y móvil, con una ficha activa, lomos numerados, indicadores, teclado y deslizamiento táctil. La ficha de Armando Faros ahora contiene una única captura protagonista, `armando-faros-inventory.webp`, y mantiene su etiqueta de proyecto real, funcionalidades, infraestructura, tecnologías, CTA y URL externa. Las cuatro fichas conceptuales conservan una única portada visual compuesta en HTML y CSS, junto con la etiqueta `CONCEPTO DEMOSTRATIVO`.

Se retiraron la galería interna, los tres paneles de captura, sus tabs, los estados `aria-pressed` y el inicializador JavaScript de selección de imágenes. La sección ya no contiene nodos de galería, carrusel o slider.

## QA

Chrome 159 local verificó 320, 360, 390, 768, 1024, 1366, 1440 y 1920 px. En cada tamaño pasaron cinco estados de proyecto, navegación anterior y siguiente, retorno circular, flechas de teclado, Inicio, Fin, movimiento reducido y ausencia de desbordamiento. La prueba táctil a 390 px avanzó mediante deslizamiento horizontal. La imagen principal se decodificó en cada tamaño con resolución natural de 1887 × 939 px.

La URL real de Armando Faros respondió HTTP 200. Las pruebas finales registraron cero excepciones JavaScript, errores de consola, respuestas HTTP fallidas o cargas fallidas. El foco visible y los nombres accesibles de los controles se conservaron.

Una primera captura móvil se tomó antes de completar la carga diferida de la imagen y mostró el marco vacío. Se descartó esa evidencia y se repitió la captura esperando `HTMLImageElement.decode()`. Las capturas entregadas muestran la imagen cargada.

## Evidencia

- [Escritorio, 1440 px](projects-desktop-1440.png)
- [Tableta, 768 px](projects-tablet-768.png)
- [Móvil, 390 px](projects-mobile-390.png)

## Estado de Git

Los cambios permanecen en la rama `main` sin commit, push ni publicación. El árbol contiene los cambios previos de T019 y los archivos modificados de T020. La validación visual del Director General sigue pendiente.
