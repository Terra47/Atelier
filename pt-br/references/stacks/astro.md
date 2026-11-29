# Astro

## Estrutura
- Componentes `.astro` são renderizados em HTML estático com `<style>` com escopo. Layouts em `src/layouts`, primitivos em `src/components`, páginas em `src/pages`.
- Os tokens são propriedades personalizadas CSS em uma folha de estilos global importada pelo layout base. Os estilos com escopo os leem com `var(--token)`. Use `<style is:global>` apenas para o arquivo de tokens e resets.
- Adicione interatividade apenas onde necessário, como ilhas (`client:visible`, `client:idle`), e prefira algumas linhas de script puro ou CSS a uma ilha de framework para um menu ou um toggle.

## Conteúdo e imagens
- Use `astro:assets` (`<Image>`) para imagens responsivas, com dimensões e lazy, com `alt`. As content collections fornecem o conteúdo real e plausível que as regras de copy pedem.
- Fontes: a Fonts API ou um `@font-face` auto-hospedado com `font-display: swap`.

## Ilhas de framework
- Quando existir uma ilha React, Vue ou Svelte, siga o arquivo daquele framework para a ilha e mantenha os tokens compartilhados por variáveis CSS, para que a ilha e a página combinem.

## Vícios a evitar
- Hidratar a página inteira com `client:load`, uma ilha de framework para conteúdo estático, valores de token duplicados em vários blocos com escopo.
