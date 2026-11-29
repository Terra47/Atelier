# Detectar el stack

Construye con el stack propio del proyecto. Nunca agregues un framework, una biblioteca de CSS ni una dependencia sin preguntar. Primero detecta, luego lee una sola vez únicamente el archivo correspondiente de la tabla.

| Señal | Stack | Leer |
| --- | --- | --- |
| `tailwind.config.*`, `@import "tailwindcss"`, `@theme` | Tailwind v3 o v4 | `tailwind.md` |
| `next`, `react`, `remix`, `react-router` en `package.json`, archivos `.jsx` o `.tsx` | Familia React | `react-next.md` |
| `vue`, `nuxt`, archivos `.vue` | Vue o Nuxt | `vue-nuxt.md` |
| `svelte`, `@sveltejs/kit`, archivos `.svelte` | Svelte o SvelteKit | `svelte-kit.md` |
| `astro`, archivos `.astro` | Astro | `astro.md` |
| `@angular/core`, `angular.json` | Angular | `angular.md` |
| `solid-js`, `@builder.io/qwik`, `lit`, custom elements | Solid, Qwik, Lit | `solid-qwik-lit.md` |
| `components.json`, `@radix-ui/*`, `@mui/*`, `@chakra-ui/*`, `@mantine/*`, `antd`, `bootstrap`, `daisyui`, `@headlessui/*` | Biblioteca de componentes | `component-libraries.md` |
| `*.module.css`, `.scss`, `styled-components`, `@emotion/*`, `vanilla-extract`, CSS puro | Arquitectura CSS | `css-architecture.md` |
| `.erb`, `.blade.php`, plantillas Django o Jinja, `.liquid`, `htmx`, `alpine`, `theme.json` | Renderizado en servidor o CMS | `server-rendered.md` |
| ninguna de las anteriores, un único archivo `.html` | HTML y CSS puros | `css-architecture.md` |

Pueden aplicar varios a la vez, por ejemplo Next.js con Tailwind y shadcn/ui. Lee cada archivo que corresponda y sigue este orden de autoridad: las convenciones existentes del proyecto, luego la API de temas de la propia biblioteca, luego los valores de esta skill.

## Dónde van los tokens

Pon los tokens en el lugar que el stack ya usa para ellos y lee `tokens-formats.md` cuando necesites el formato exacto. Nunca crees un segundo sistema de tokens junto a uno existente.

## Qué no hacer

- No reescribas un proyecto con otro stack ni con otro método de estilos.
- No reemplaces los componentes de una biblioteca por componentes hechos a mano. Aplícales un tema.
- No dejes el aspecto predeterminado de una biblioteca cuando la dirección dice otra cosa: los azules, los radios y las sombras predeterminados son señal de una salida sin diseñar.
- No agregues una dependencia para algo que la plataforma ya resuelve (animación, íconos como SVG en línea, una container query).
