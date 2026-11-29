# React, Next.js, Remix e Vite React

## Estrutura
- Um componente por arquivo, nomeado pelo seu papel. Construa primeiro os primitivos (Button, Input, Card, Badge, Stack) e depois componha as telas. As props expressam variantes (`variant`, `size`), não strings de classe avulsas.
- Mantenha os tokens em propriedades personalizadas CSS (`:root` e um seletor `[data-theme]`), lidas por qualquer método de estilização que o projeto use. Não duplique valores de token em JS, a menos que um gráfico ou canvas precise deles.
- Siga o método de estilização existente: CSS Modules, Tailwind, styled-components, Emotion, vanilla-extract ou CSS puro.

## Next.js
- App Router: server components não podem usar hooks nem APIs do navegador. Coloque a interatividade (menus, modais, alternância de tema) em pequenos componentes `"use client"` e mantenha as páginas no servidor.
- Use `next/font` para fontes (sem deslocamento de layout, auto-hospedadas) e `next/image` com `width`, `height` e `alt` reais.
- Troca de tema: defina o atributo do tema antes da pintura para evitar um flash, por exemplo com um script inline no layout raiz.
- Os estados de carregamento e erro têm arquivos próprios (`loading.tsx`, `error.tsx`, `not-found.tsx`). Use-os para os estados vazio, de carregamento e de erro que a skill exige.

## Remix e React Router
- Use `ErrorBoundary` no nível da rota e a interface de espera a partir do estado de navegação para os mesmos estados.

## Acessibilidade e estados
- Use elementos nativos. Uma `div` com `onClick` é um defeito. Gerencie o foco na mudança de rota e na abertura e fechamento de modais. Prefira `dialog` ou um primitivo testado para modais e menus.
- Formulários: controlados ou não, mas com rótulos, `aria-describedby` para erros e um estado de espera no envio.

## Vícios a evitar
- `style={{...}}` inline cheio de valores fixos, um loop de animação em `useEffect`, emoji em texto JSX, um `Button` sem estado de hover ou foco, um único `App.tsx` gigante.
