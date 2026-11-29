# Vue e Nuxt

## Estrutura
- Componentes de arquivo único com `<script setup>`, um template e `<style scoped>`. Primeiro os primitivos, depois as telas, em `components/` (o Nuxt os importa automaticamente).
- Os tokens ficam em propriedades personalizadas CSS em uma folha de estilos global (`assets/css/tokens.css` importada pelo `nuxt.config` ou por `main.ts`). Os estilos com escopo leem `var(--token)`.
- Use `v-bind()` no CSS apenas para valores que precisam vir do estado. Todo o resto é token.
- Para estilizar o interior de um componente filho, use `:deep()` com parcimônia. Prefira props, slots ou variáveis CSS.

## Nuxt
- Fontes por `@nuxtjs/google-fonts` ou `@nuxt/fonts`, imagens por `@nuxt/image` com dimensões e `alt`.
- Tema: o `@nuxtjs/color-mode` trata o atributo antes da pintura. O Nuxt UI recebe o tema por `app.config.ts`, então defina ali as cores e o raio da direção em vez de sobrescrever classes.
- Estados de carregamento e erro: `<NuxtLoadingIndicator>`, `error.vue` e o `status` do `useFetch` para a interface de espera e erro.

## Acessibilidade e estados
- Use `<button>` e `<NuxtLink>`, nunca uma `div` clicável. Vincule os atributos `aria-*` explicitamente. Use `<Teleport>` para modais, prenda o foco e restaure-o ao fechar. Use `<Transition>` com classes nomeadas que animem apenas opacidade e transform.

## Vícios a evitar
- Dezenas de valores avulsos com escopo, `!important` para vencer uma biblioteca, objetos `:style` com cores fixas, botões de ícone sem rótulo.
