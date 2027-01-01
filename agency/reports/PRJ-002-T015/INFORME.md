# PRJ-002-T015 · Ajustes finales del Hero

**31 de diciembre de 2026.** Implementación local verificada. El Director General dio la aprobación definitiva de T015 en la orden de T016. Dirección también aprobó definitivamente el símbolo v2 y la composición `justmokastudio.`.

- **Sombras de contacto.** Frontend midió el WebP original de 1344 × 756 px. El área con alfa de al menos 128 ocupa de x=119 a 1228 y de y=39 a 729, con 26 px inferiores de margen. Se colocaron seis sombras elípticas suaves bajo las suelas.
- **Altura móvil.** A 390 × 844 px, Servicios aparecía a los 763,4 px porque la altura dependía solo del contenido. El mínimo de `100svh`, con `100vh` como alternativa, lleva la portada a 844 px y conserva los 30 px entre cabecera y etiqueta. El espacio se añade después de los personajes. Cuando el contenido es más alto se puede seguir desplazando.
- **Indicador.** Se reutilizó «Ir a Servicios» en escritorio, centrado al pie, con un área de 44 × 44 px. El enlace funciona mediante puntero y teclado, tiene foco visible y respeta la preferencia de movimiento reducido.

**Ejecución.** Frontend (04) implementó los cambios y midió la ilustración. QA (07) realizó la revisión independiente. La comparación SHA-256 de los 25 archivos públicos identificó exclusivamente el cambio en [creative.css](../../../public/assets/css/creative.css).

**Verificación.** Chrome local 159 en 320 × 568, 360 × 800, 390 × 844, 430 × 932, 768 × 1024, 1366 × 768 y 1440 × 900. También se comprobaron 640 × 320, 821 × 420 y 1366 × 520. La comparación con T014 conservó las posiciones de la cabecera, la etiqueta, el titular, la descripción, los botones y la ilustración. En las diez vistas se pudo alcanzar el indicador sin desbordamiento horizontal. Se verificaron el destino, el estado activo, el foco, la activación con Enter y el movimiento reducido. `node --check public/assets/js/main.js`, `git diff --check` y `git diff --cached --check` devolvieron 0. Se usaron vistas emuladas en Chrome.

QA independiente repitió la comparación e incluyó 320 × 650 y 820 × 430. Confirmó la alineación de las sombras en capturas de móvil y escritorio y probó el enlace con clic y desplazamiento suave. En ventanas bajas, la flecha se alcanza al desplazarse o con Tab. La revisión se limitó a Chrome emulado.

**Capturas.** [Escritorio 1440](desktop-1440.png) · [Móvil 390](mobile-390.png) · [Móvil 360](mobile-360.png)
