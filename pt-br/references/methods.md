# Métodos

Frameworks e leis de design consolidados, e a decisão exata que cada um orienta no Atelier. Use-os para justificar uma escolha ou para encontrar um problema. Não os cite na interface.

## Estrutura e nomenclatura
- **Atomic Design:** átomos (botão, campo), moléculas (campo de busca), organismos (cabeçalho, tabela de preços), templates, páginas. Use para ordenar a construção e nomear componentes.
- **Design tokens em três camadas:** primitivo, semântico, de componente. Veja `stacks/tokens-formats.md`.
- **Jobs to be done:** o "trabalho da tela" no briefing vem do que a pessoa está tentando realizar, não da lista de funcionalidades.

## Percepção e layout
- **Gestalt:** proximidade (agrupar por distância), semelhança (mesmo papel, mesma aparência), região comum (um card agrupa seu conteúdo), continuidade e alinhamento (bordas compartilhadas), figura e fundo (o ponto focal se destaca). É por isso que o espaço dentro de um grupo é menor que o espaço entre grupos.
- **Hierarquia visual:** tamanho, peso, cor, espaço e posição, nessa ordem de força. Uma tela tem uma primeira leitura, uma segunda e uma terceira.
- **Padrões de leitura:** padrão em F para páginas com muito texto, padrão em Z para páginas esparsas. Coloque o título e a ação no caminho do olhar.
- **Efeito Von Restorff (isolamento):** o único elemento diferente é o que se lembra. Por isso há um único destaque e uma única ação primária.
- **Grades e escalas:** grade de espaçamento de 4 ou 8 pontos, escala tipográfica modular, grade de layout de 12 colunas, proporção de cor 60-30-10 (neutra, secundária, destaque).

## Comportamento
- **Lei de Fitts:** alvos maiores e mais próximos são acertados mais rápido. Alvos de toque de 44px, ações primárias onde o ponteiro ou o polegar já está.
- **Lei de Hick:** mais opções levam mais tempo. Uma ação primária, menus curtos, poucos planos.
- **Chunking de Miller:** agrupe listas longas em blocos de cerca de cinco a nove itens.
- **Lei de Jakob:** as pessoas esperam que o seu site funcione como os outros que elas usam. Mantenha as convenções de navegação, formulários, carrinhos e ícones.
- **Limiar de Doherty:** feedback em cerca de 400ms parece instantâneo. Depois disso, mostre estados de espera e skeletons.
- **Heurísticas de Nielsen:** visibilidade do status do sistema (carregando, salvo, erro), correspondência com o mundo real (palavras simples), controle do usuário (desfazer, cancelar), consistência, prevenção de erros (validação, confirmação), reconhecimento em vez de memorização, flexibilidade, design minimalista, ajuda para recuperação (mensagens de erro claras), ajuda e documentação. Delas sai a lista de "estados que toda tela precisa".

## Critérios de qualidade
- **WCAG 2.2 AA:** o portão de acessibilidade em `accessibility.md`. O contraste APCA é uma segunda opinião útil para tipos grandes, nunca um substituto da verificação de 4,5 para 1.
- **Core Web Vitals:** LCP abaixo de 2,5s, INP abaixo de 200ms, CLS abaixo de 0,1. Reserve espaço para imagens e fontes, mantenha a imagem do hero com prioridade alta, evite deslocamento de layout.
- **Diretrizes de plataforma:** Material para Android e apps web baseados em Material, Human Interface Guidelines da Apple para plataformas Apple, Fluent para Windows. Siga a da plataforma em que o produto vive.

## Organização de CSS
BEM, ITCSS e CUBE CSS estão em `stacks/css-architecture.md`.
