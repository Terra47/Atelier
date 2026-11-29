# Accesibilidad

La última barrera antes de informar. Apunta a WCAG 2.2 AA. Estas comprobaciones cuestan poco y detectan los defectos que más importan.

## Estructura

- Usa elementos nativos: `button` para acciones, `a` para navegación, `label` para campos, `nav`, `main`, `header`, `footer`, `section` con un título.
- Un solo `h1` por página, títulos en orden, sin saltar niveles por estilo. Da estilo a los títulos con clases.
- Define `lang` en `html`. Define un `title` para la página.
- Incluye un enlace para saltar al contenido principal en páginas con un encabezado largo.

## Teclado y foco

- Todo elemento interactivo es alcanzable y operable con el teclado en un orden lógico.
- Un indicador de foco visible en cada elemento, con un contraste de 3 a 1 frente a su entorno. Usa `:focus-visible`, nunca `outline: none` sin un reemplazo.
- Los modales atrapan el foco y lo restauran. Los menús se cierran con Escape.
- Las áreas interactivas miden al menos 24px, y 44px en composiciones táctiles.

## Color y contraste

- Texto 4,5 a 1; texto grande y partes de interfaz con significado, 3 a 1. Comprueba el texto atenuado, el texto del placeholder y el texto sobre el acento.
- El color nunca es la única señal. Los errores, los estados y las series de un gráfico también usan texto, ícono o forma.
- Ambos temas superan las mismas comprobaciones.

## Imágenes y multimedia

- Las imágenes con significado tienen un `alt` que dice qué se muestra. Las decorativas llevan `alt=""`.
- Los botones con solo ícono tienen un nombre accesible (`aria-label`).
- Sin reproducción automática con sonido. El video tiene controles, y transcripción o subtítulos cuando transmite información.

## Movimiento

- Respeta `prefers-reduced-motion`: elimina el movimiento, conserva los fundidos.
- Nada parpadea más de tres veces por segundo.
- Ninguna animación en bucle que no se pueda pausar.

## Formularios

- Todo campo tiene una etiqueta asociada mediante programación.
- Los errores se anuncian (`aria-live` o el foco se mueve al resumen) y se vinculan con `aria-describedby`.
- Los campos obligatorios se marcan con texto, no solo con color.

## Adaptabilidad y zoom

- El contenido se reorganiza a 320px de ancho y con zoom del 200 por ciento sin desplazamiento horizontal.
- No desactives el zoom en la etiqueta meta del viewport.
- El texto puede crecer: usa `rem`, no alturas fijas en los contenedores de texto.

## Barrera rápida

Antes de informar: recorre la página con Tab, comprueba un par de contraste por cada rol de texto, revisa a 390px y con zoom del 200 por ciento, y ejecuta `scripts/verify.mjs`. Enumera lo que no se comprobó.
