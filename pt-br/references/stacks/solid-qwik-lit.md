# Solid, Qwik e Lit (web components)

## Solid e SolidStart
- JSX como o React, com `class` em vez de `className` e reatividade granular. Os componentes rodam uma única vez, então leia os signals dentro do JSX ou de effects, não no nível superior do componente.
- Estilize com o método do projeto (CSS Modules, Tailwind, vanilla-extract). Os tokens ficam em propriedades personalizadas CSS.
- Use `<Show>`, `<For>`, `<Suspense>` e `<ErrorBoundary>` para os estados vazio, de carregamento e de erro.

## Qwik e Qwik City
- Os componentes são resumable, então evite trabalho no carregamento. Estilos com `useStylesScoped$` ou o método de CSS do projeto. Mantenha os tokens em uma folha de estilos global.
- Use dados de `routeLoader$` e os estados de `<Resource>` ou `useTask$` para a interface de carregamento e erro. Mantenha as imagens com dimensões e `alt`.

## Lit e web components nativos
- O Shadow DOM isola os estilos, mas as propriedades personalizadas CSS atravessam. Defina os tokens em `:root` e leia-os no `static styles` de cada componente com `var(--token)`.
- Exponha ganchos de estilização de propósito com `::part()` e propriedades personalizadas documentadas, e use `<slot>` para o conteúdo.
- Custom elements associados a formulário precisam de rótulos, `ElementInternals` e tratamento de foco. Prefira elementos nativos dentro do shadow root.

## Vícios a evitar
- Cores fixas nos estilos de cada componente, botões feitos de `div`, nenhum anel de foco dentro de shadow roots (o `:focus-visible` ainda precisa ser escrito ali), animações que nunca param.
