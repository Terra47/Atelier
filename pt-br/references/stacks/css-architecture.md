# Arquitetura de CSS

Use o método do projeto. Para um arquivo HTML isolado, use CSS moderno puro.

## CSS puro e moderno
- Tokens como propriedades personalizadas em `:root`, com um bloco `[data-theme="dark"]` ou `prefers-color-scheme`. Use `color-mix()` para linhas finas e passos de hover, `clamp()` para tipografia e espaçamento fluidos, `aspect-ratio`, `gap`, `grid`, `:focus-visible`, `:has()`, container queries e `@layer` para a ordem.
- Reset pequeno: `box-sizing: border-box`, reset de margem, `img { max-width: 100%; display: block }`, `font: inherit` nos controles de formulário.
- Mobile first: estilos base para telas estreitas, consultas `min-width` para acrescentar layout.
- `color-scheme: light dark` e `text-wrap: balance` nos títulos são melhorias baratas.

## Por método
| Método | Como aplicar o sistema |
| --- | --- |
| **CSS Modules** | Cada componente tem um `.module.css` que lê `var(--token)`. Os nomes de classe descrevem o papel (`.card`, `.title`), não a aparência. |
| **Sass e SCSS** | Mantenha os tokens como propriedades personalizadas CSS. Use Sass apenas para maps, mixins e loops. Não aninhe além de três níveis. |
| **BEM** | `.block__element--modifier`, seletores planos, sem IDs. Modificadores para variantes e estado. |
| **ITCSS e CUBE CSS** | Ordem de configurações e tokens, para elementos, para objetos, para componentes, para utilitários. Composição e blocos primeiro, exceções por atributos data. |
| **styled-components e Emotion** | Leia os tokens pelo objeto de tema ou por variáveis CSS. Evite estilos dinâmicos que regeneram classes a cada renderização. |
| **vanilla-extract, Panda, StyleX** | Defina os tokens no contrato de tema tipado, gere as variáveis, use recipes para variantes. |
| **PostCSS e Lightning CSS** | Mantenha o código-fonte em CSS padrão e deixe a ferramenta cuidar de aninhamento, prefixos e minificação. |

## Vícios a evitar
- Guerras de especificidade e `!important`, IDs em seletores, números mágicos, uma folha de estilos de 3.000 linhas com blocos duplicados, sobrescritas desktop-first empilhadas em cada largura, tamanhos de fonte em `px` que ignoram as configurações do usuário.
