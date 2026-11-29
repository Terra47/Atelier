# Detectar a stack

Construa na stack do próprio projeto. Nunca adicione um framework, uma biblioteca de CSS ou uma dependência sem perguntar. Detecte primeiro, depois leia apenas o arquivo correspondente abaixo, uma única vez.

| Sinal | Stack | Ler |
| --- | --- | --- |
| `tailwind.config.*`, `@import "tailwindcss"`, `@theme` | Tailwind v3 ou v4 | `tailwind.md` |
| `next`, `react`, `remix`, `react-router` no `package.json`, arquivos `.jsx` ou `.tsx` | Família React | `react-next.md` |
| `vue`, `nuxt`, arquivos `.vue` | Vue ou Nuxt | `vue-nuxt.md` |
| `svelte`, `@sveltejs/kit`, arquivos `.svelte` | Svelte ou SvelteKit | `svelte-kit.md` |
| `astro`, arquivos `.astro` | Astro | `astro.md` |
| `@angular/core`, `angular.json` | Angular | `angular.md` |
| `solid-js`, `@builder.io/qwik`, `lit`, custom elements | Solid, Qwik, Lit | `solid-qwik-lit.md` |
| `components.json`, `@radix-ui/*`, `@mui/*`, `@chakra-ui/*`, `@mantine/*`, `antd`, `bootstrap`, `daisyui`, `@headlessui/*` | Biblioteca de componentes | `component-libraries.md` |
| `*.module.css`, `.scss`, `styled-components`, `@emotion/*`, `vanilla-extract`, CSS puro | Arquitetura de CSS | `css-architecture.md` |
| `.erb`, `.blade.php`, templates Django ou Jinja, `.liquid`, `htmx`, `alpine`, `theme.json` | Renderizado no servidor ou CMS | `server-rendered.md` |
| nenhum dos anteriores, um único arquivo `.html` | HTML e CSS puros | `css-architecture.md` |

Vários podem valer ao mesmo tempo, por exemplo Next.js com Tailwind e shadcn/ui. Leia cada arquivo correspondente e siga esta ordem de autoridade: as convenções já existentes no projeto, depois a API de tema da própria biblioteca, depois os valores desta skill.

## Onde ficam os tokens

Coloque os tokens no lugar que a stack já usa para eles e leia `tokens-formats.md` quando precisar do formato exato. Nunca crie um segundo sistema de tokens ao lado de um existente.

## Não faça

- Não reescreva um projeto para outra stack ou outro método de estilização.
- Não troque os componentes de uma biblioteca por componentes feitos à mão. Aplique o tema a eles.
- Não deixe o visual padrão de uma biblioteca quando a direção disser outra coisa: azuis, raios e sombras padrão são sinal de resultado sem acabamento.
- Não adicione uma dependência para algo que a plataforma já faz (animação, ícones como SVG inline, uma container query).
