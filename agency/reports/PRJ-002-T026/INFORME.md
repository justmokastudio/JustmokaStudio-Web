# PRJ-002-T026 · Moka Puzzle Process Polish

**Refinamiento local en main. Pendiente de aprobación final del Director General.**

La entrega parte de [T025](../PRJ-002-T025/INFORME.md), conserva la composición aprobada y ajusta tres aspectos: cómo aparecen y se encajan las piezas, el centrado de sus números e iconos y la firma que cierra la sección. T026 estaba disponible al iniciar la intervención.

## Animación

- Las cinco piezas aparecen durante 0,29 unidades de su etapa, con opacidad progresiva, una aproximación corta y una escala inicial un 4,5 % menor. La curva de desplazamiento de quinto grado tiene velocidad y aceleración cero en los extremos.
- Cada pieza conserva su tramo de una unidad y las entradas se separan 0,70 unidades. Continúa el solapamiento de 30 %. El texto activo cambia con una variación de opacidad y un desplazamiento vertical de hasta 5 px.
- Se evaluó una amortiguación exponencial de 150, 225 y 300 ms mediante simulación a 60 Hz. En un avance de 75 % en un segundo seguido de inversión, el retraso fue de 10,6, 16,1 y 21,1 puntos porcentuales. La animación continuaría avanzando unos 100, 150 y 200 ms tras invertir la dirección. Se conservaron las curvas espaciales calculadas directamente desde el scroll para que la respuesta y el encaje permanezcan sincronizados.
- La primera medición y el render inicial se realizan en la misma tarea de JavaScript. El CSS contiene una protección visual mientras se prepara el primer estado.

## Numeración e iconos

Los cinco grupos conservan su troquel, los materiales y los trazados de iconos. Cada número y cada icono se ajustaron según su espacio interior, considerando los salientes y las cavidades. La pieza 05 dispone el número y el cohete en horizontal. Se comprobó en Chromium que el contenido de los cinco grupos queda dentro de su contorno.

## Firma

«Hecho con pasión y dedicación.» utiliza Dancing Script 600, en dorado cálido, con un subrayado curvo en SVG. La fuente Latin WOFF2 de 25 940 bytes se sirve localmente con su licencia SIL Open Font License 1.1. El texto está disponible en el HTML y en la vista estática.

El montaje concluye al 84,44 % del recorrido. La firma empieza a revelarse al 86,22 % y se completa al 94,67 %. El texto aparece de izquierda a derecha y el subrayado se dibuja al final. El tramo restante permite leer el mensaje antes de salir. Tanto el texto como la línea responden al mismo progreso al retroceder. El desplazamiento del trazo se escribe como atributo numérico SVG para mantener la compatibilidad entre motores.

## Participación y archivos

| Participante | Intervención |
| --- | --- |
| Agente 03 · UI/UX | Centrado individual de las piezas, composición horizontal de 05, fuente local y marcado de la firma. |
| Agente 04 · Frontend | Curvas de entrada y desplazamiento, transición de textos, evaluación de amortiguación y progreso de la firma. |
| Agente 07 · QA | Preparación de la línea base, verificación de navegador y evidencias. |
| Coordinación técnica | Integración CSS, ajuste responsive, revisión visual, comprobación de alcance e informe. |

| Archivo | Modificación |
| --- | --- |
| `public/index.html` | Coordenadas y tamaños internos de las piezas, firma semántica y línea SVG. |
| `public/assets/css/process.css` | Fuente, revelado, subrayado y preparación visual. |
| `public/assets/js/process.js` | Línea temporal refinada y reserva final. |
| `public/assets/fonts/dancing-script-600.woff2` | Fuente manuscrita local. |
| `public/assets/fonts/OFL-Dancing-Script.txt` | Licencia de la fuente. |
| `agency/management/STATUS.md` | Estado de T026. |

## Verificación local

Desde la raíz del repositorio, ejecutar `python -m http.server 8000 --bind 127.0.0.1 --directory public` y abrir [Proceso](http://127.0.0.1:8000/#proceso). Recorrer las etapas despacio y deprisa, invertir el sentido antes de cada encaje y durante el revelado de la firma. En movimiento reducido, verificar la lectura completa del mensaje.

## Evidencias

| Estado | Escritorio | Tableta | Móvil |
| --- | --- | --- | --- |
| Entrada | [Captura](desktop-entrada.png) | [Captura](tablet-entrada.png) | [Captura](mobile-entrada.png) |
| Relevo | [Captura](desktop-relevo.png) | [Captura](tablet-relevo.png) | [Captura](mobile-relevo.png) |
| Firma en revelado | [Captura](desktop-firma-revelado.png) | [Captura](tablet-firma-revelado.png) | [Captura](mobile-firma-revelado.png) |
| Cierre completo | [Captura](desktop-completo.png) | [Captura](tablet-completo.png) | [Captura](mobile-completo.png) |

[Grabación de escritorio](desktop-recorrido.webm) · [Grabación móvil](mobile-recorrido.webm) · [Cierre en móvil de poca altura](mobile-bajo-completo.png) · [Cierre horizontal](horizontal-completo.png).

Consultar el [informe de QA](QA.md) para los resultados y límites de las pruebas.
