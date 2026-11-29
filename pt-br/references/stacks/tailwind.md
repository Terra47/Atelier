# Tailwind

## Tokens
- v4: defina os tokens em CSS com `@theme { --color-*: ...; --spacing: ...; --radius-*: ...; --font-*: ... }`. v3: `theme.extend` no `tailwind.config`.
- Substitua os nomes de paleta padrão em uso pelos papéis da direção (`bg`, `surface`, `text`, `accent`), ou mapeie-os como variáveis CSS semânticas, para que os temas claro e escuro troquem variáveis, não classes.
- Mantenha a escala de espaçamento na base de 4px. Apague ou evite os passos que o design não usa.

## Escrevendo classes
- Nada de valores arbitrários (`mt-[13px]`, `w-[347px]`, `bg-[#7c3aed]`) quando existe um token. Adicione o token.
- Agrupe as classes em uma ordem consistente: layout, caixa, tipografia, cor, estado, responsivo.
- Strings de classe repetidas viram um componente ou uma variante `cva`, não copia e cola.
- Use anéis `focus-visible:`, variantes `motion-reduce:`, `tabular-nums`, `text-balance` e `transition-colors` (nunca `transition-all`).
- Modo escuro: escolha uma estratégia (`class` ou `media`) e use-a em todo lugar.

## Vícios a evitar
- `bg-gradient-to-r from-purple-500 to-pink-500`, `bg-clip-text text-transparent`, `shadow-purple-500/50`, `animate-pulse`, `hover:scale-105`, `rounded-full` em todo elemento, `font-extrabold`, `tracking-widest uppercase` em rótulos, `indigo` ou `violet` padrão como cor de destaque.

## Verificações
O `verify.mjs` lê as classes Tailwind em busca de gradientes, brilhos, loops, escala no hover, pesos, espaçamento de letras em caixa alta e valores arbitrários fora da escala.
