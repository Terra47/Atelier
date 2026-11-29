# Formatos de tokens

Los valores salen de `foundations.md` y de la ficha de dirección. Este archivo explica cómo escribirlos en el formato que usa el proyecto.

## Tres niveles
1. **Primitivo:** valores en bruto (`--gray-900: #1f1b16`, `--space-4: 16px`).
2. **Semántico:** roles que usan los componentes (`--text`, `--surface`, `--accent`, `--border`). Los temas cambian estos.
3. **De componente:** opcional, para las decisiones propias de un componente (`--button-radius`). Agrégalo solo cuando un componente necesite su propio control.

Los componentes leen solo los niveles 2 y 3.

## Formatos
| Dónde | Formato |
| --- | --- |
| CSS puro, CSS Modules, la mayoría de los frameworks | Propiedades personalizadas en `:root`, con tema bajo `[data-theme="dark"]` |
| Tailwind v4 | `@theme { --color-*, --spacing, --radius-*, --font-* }` |
| Tailwind v3 | `theme.extend` en la configuración, idealmente apuntando a variables CSS |
| Sass | Primero variables CSS, y mapas de Sass solo para generarlas |
| Objetos de tema en TypeScript (MUI, Chakra, Mantine, vanilla-extract) | El objeto de tema de la biblioteca, con los nombres semánticos como claves |
| shadcn/ui | Las variables con nombre en `globals.css` y `--radius` |
| Temas de bloques de WordPress | Paleta, tamaños de fuente, tamaños de espaciado y presets de sombra en `theme.json` |
| Entrega desde herramientas de diseño | JSON de W3C Design Tokens (`{ "$value": ..., "$type": ... }`), Figma Variables, convertidos con Style Dictionary a los formatos anteriores |

## Reglas
- Una sola fuente de verdad. Si el proyecto ya tiene tokens, amplíalos. No agregues un conjunto paralelo.
- Los nombres indican el rol, no el valor: `--accent`, no `--purple`.
- El tema oscuro cambia los tokens semánticos, nunca el CSS de los componentes.
- Documenta los tokens en el informe: una tabla de nombres y valores, para que la siguiente persona cambie un solo lugar.
