# Acessibilidade

A última barreira antes de relatar. Mire no WCAG 2.2 AA. Estas checagens custam pouco e pegam os defeitos que mais importam.

## Estrutura

- Use elementos nativos: `button` para ações, `a` para navegação, `label` para campos, `nav`, `main`, `header`, `footer`, `section` com um título.
- Um `h1` por página, títulos em ordem, sem pular níveis por estilo. Estilize os títulos com classes.
- Defina `lang` em `html`. Defina um `title` para a página.
- Ofereça um link para pular direto ao conteúdo principal em páginas com cabeçalho longo.

## Teclado e foco

- Todo elemento interativo é alcançável e operável pelo teclado, em uma ordem lógica.
- Um indicador de foco visível em todo elemento, com contraste de 3 para 1 em relação ao entorno. Use `:focus-visible`, nunca `outline: none` sem um substituto.
- Modais prendem o foco e o restauram. Menus fecham com Escape.
- Os alvos têm pelo menos 24px, e 44px em layouts de toque.

## Cor e contraste

- Texto 4,5 para 1, texto grande e partes de UI com significado 3 para 1. Verifique texto atenuado, texto de placeholder e texto sobre o destaque.
- A cor nunca é o único sinal. Erros, status e séries de gráficos também usam texto, ícone ou forma.
- Os dois temas passam nas mesmas checagens.

## Imagens e mídia

- Imagens com significado têm um `alt` que diz o que é mostrado. As decorativas têm `alt=""`.
- Botões só com ícone têm nome acessível (`aria-label`).
- Nada de autoplay com som. Vídeos têm controles e, quando carregam informação, transcrição ou legendas.

## Movimento

- Respeite `prefers-reduced-motion`: remova o movimento, mantenha os fades.
- Nada pisca mais de três vezes por segundo.
- Nenhuma animação em loop que não possa ser pausada.

## Formulários

- Todo campo tem um rótulo associado programaticamente.
- Os erros são anunciados (`aria-live` ou foco movido para o resumo) e vinculados com `aria-describedby`.
- Campos obrigatórios são marcados com texto, não apenas com cor.

## Responsivo e zoom

- O conteúdo se reorganiza em 320px de largura e com 200 por cento de zoom, sem rolagem horizontal.
- Não desative o zoom na meta tag viewport.
- O texto pode crescer: use `rem`, não alturas fixas em contêineres de texto.

## Barreira rápida

Antes de relatar: navegue pela página com Tab, verifique um par de contraste por papel de texto, veja em 390px e com 200 por cento de zoom, e execute `scripts/verify.mjs`. Liste tudo o que não foi verificado.
