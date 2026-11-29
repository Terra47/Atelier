# Arquitectura CSS

Usa el método del proyecto. Para un único archivo HTML, usa CSS puro moderno.

## CSS puro y moderno
- Tokens como propiedades personalizadas en `:root`, con un bloque `[data-theme="dark"]` o `prefers-color-scheme`. Usa `color-mix()` para líneas finas y pasos de hover, `clamp()` para tipografía y espaciado fluidos, `aspect-ratio`, `gap`, `grid`, `:focus-visible`, `:has()`, container queries y `@layer` para el orden.
- Reset pequeño: `box-sizing: border-box`, reinicio de márgenes, `img { max-width: 100%; display: block }`, `font: inherit` en los controles de formulario.
- Mobile first: estilos base para pantallas estrechas y consultas `min-width` para añadir la composición.
- `color-scheme: light dark` y `text-wrap: balance` en los títulos son mejoras baratas.

## Según el método
| Método | Cómo aplicar el sistema |
| --- | --- |
| **CSS Modules** | Cada componente tiene un `.module.css` que lee `var(--token)`. Los nombres de clase describen el rol (`.card`, `.title`), no el aspecto. |
| **Sass y SCSS** | Mantén los tokens como propiedades personalizadas de CSS. Usa Sass solo para mapas, mixins y bucles. No anides más de tres niveles. |
| **BEM** | `.block__element--modifier`, selectores planos, sin IDs. Modificadores para variantes y estados. |
| **ITCSS y CUBE CSS** | Orden desde ajustes y tokens, a elementos, a objetos, a componentes, a utilidades. Primero composición y bloques, y las excepciones mediante atributos de datos. |
| **styled-components y Emotion** | Lee los tokens mediante el objeto de tema o variables CSS. Evita los estilos dinámicos que regeneran clases en cada renderizado. |
| **vanilla-extract, Panda, StyleX** | Define los tokens en el contrato de tema tipado, genera las variables y usa recetas para las variantes. |
| **PostCSS y Lightning CSS** | Mantén el código fuente en CSS estándar y deja que la herramienta se encargue del anidado, los prefijos y la minificación. |

## Señales de interfaz genérica a evitar
- Guerras de especificidad y `!important`, IDs en los selectores, números mágicos, una hoja de estilos de 3.000 líneas con bloques duplicados, sobrescrituras desktop-first apiladas en cada ancho, tamaños de fuente en `px` que ignoran la configuración del usuario.
