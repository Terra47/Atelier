# Formatos de tokens

Os valores vêm de `foundations.md` e do cartão de direção. Este arquivo diz como escrevê-los no formato que o projeto usa.

## Três camadas
1. **Primitivo:** valores brutos (`--gray-900: #1f1b16`, `--space-4: 16px`).
2. **Semântico:** papéis que os componentes usam (`--text`, `--surface`, `--accent`, `--border`). Os temas alteram estes.
3. **De componente:** opcional, para as escolhas próprias de um componente (`--button-radius`). Adicione apenas quando um componente precisar de um ajuste próprio.

Os componentes leem apenas as camadas 2 e 3.

## Formatos
| Onde | Formato |
| --- | --- |
| CSS puro, CSS Modules, a maioria dos frameworks | Propriedades personalizadas em `:root`, com tema em `[data-theme="dark"]` |
| Tailwind v4 | `@theme { --color-*, --spacing, --radius-*, --font-* }` |
| Tailwind v3 | `theme.extend` na configuração, idealmente apontando para variáveis CSS |
| Sass | Variáveis CSS primeiro, maps Sass apenas para gerá-las |
| Objetos de tema em TypeScript (MUI, Chakra, Mantine, vanilla-extract) | O objeto de tema da biblioteca, com os nomes semânticos como chaves |
| shadcn/ui | As variáveis nomeadas em `globals.css` e `--radius` |
| Temas de blocos do WordPress | Paleta, tamanhos de fonte, tamanhos de espaçamento e presets de sombra do `theme.json` |
| Handoff de ferramenta de design | W3C Design Tokens JSON (`{ "$value": ..., "$type": ... }`), Figma Variables, gerados com Style Dictionary para os formatos acima |

## Regras
- Uma única fonte da verdade. Se o projeto já tem tokens, estenda-os. Não adicione um conjunto paralelo.
- Os nomes dizem o papel, não o valor: `--accent`, não `--purple`.
- O tema escuro altera os tokens semânticos, nunca o CSS dos componentes.
- Documente os tokens no relatório: uma tabela de nomes e valores, para que a próxima pessoa possa mudar em um só lugar.
