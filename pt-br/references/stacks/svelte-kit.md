# Svelte e SvelteKit

## Estrutura
- Os componentes são arquivos `.svelte` com marcação, script e um `<style>` com escopo. Construa os primitivos em `src/lib/components` e componha as rotas em `src/routes`.
- Os tokens são propriedades personalizadas CSS em uma folha de estilos global importada no `+layout.svelte` raiz. Os estilos com escopo usam `var(--token)`. Use `:global()` apenas para o arquivo de tokens e resets.
- Use `class:name={cond}` e `style:--x={value}` para passar estado ao CSS, em vez de montar strings de classe.

## SvelteKit
- Carregue as fontes com um `<link>` em `app.html` ou um `@font-face` auto-hospedado, e defina `lang` e o atributo do tema em `app.html` para evitar um flash.
- Estados de carregamento, vazio e erro: `{#await}`, `{#if}`/`{:else}`, `+error.svelte`, e `navigating` de `$app/stores` para a interface de espera.
- Transições: `transition:fade`, `fly` com distâncias pequenas e o easing do projeto. Evite easings elásticos.

## Acessibilidade
- O compilador do Svelte avisa sobre problemas de a11y (`alt` ausente, elementos não interativos clicáveis, rótulos ausentes). Trate esses avisos como defeitos, não como ruído. Use `<button>`, `<a>` e `<dialog>`.

## Vícios a evitar
- Cores fixas repetidas dentro do `<style>` de cada componente, `on:click` em uma `div`, emoji usado como ícone, uma transição em cada elemento.
