# Layouts

Componha a tela inteira primeiro, depois as partes. Toda seção tem uma função e um ponto focal.

## Landing page

Ordem que funciona para a maioria dos produtos: hero, prova, como funciona ou funcionalidades, detalhe ou preços, chamada final para ação, rodapé. Mantenha as seções e a ordem do usuário em Redesenhar e Reparar.

**Hero**
- O título diz o que o produto faz e para quem, com os substantivos do próprio produto, em uma a três linhas.
- Uma frase de apoio, com no máximo 36rem de largura.
- Uma ação primária e no máximo uma secundária. Nada empilhado abaixo delas.
- Um visual que mostre algo verdadeiro: o produto em uso, uma prévia real construída em código ou uma imagem do mundo do produto.
- Prefira uma divisão assimétrica (texto de um lado, visual ocupando pelo menos metade da largura) ou texto sobre uma visualização grande do produto. Pilhas totalmente centralizadas servem para heros curtos sem visual.
- O hero preenche a primeira tela sem faixa morta. Deixe a visualização do produto passar da dobra para que a página convide à rolagem.
- Uma visualização que sangra além de uma borda sangra somente em um lado e nunca corta uma linha de texto. Caso contrário, mostre a visualização inteira, com cada linha completa.
- Todo bloco pertence a uma coluna ou a uma linha com um irmão. Um bloco pequeno com espaço vazio ao redor ou cresce para preencher a coluna ou vai para a coluna de texto.

**Ritmo**
- Alterne a densidade e o layout das seções para que a página não repita uma única grade de cards. Três colunas iguais são permitidas uma vez por página.
- As seções são separadas por espaço (96 a 160), não por decoração. Os fundos mudam somente quando o tipo de conteúdo muda.
- A prova social é específica e tem fonte: clientes nomeados, números reais, uma citação com nome e cargo. Se não houver nenhuma, deixe a seção de fora.
- Preços: de dois a quatro planos, o recomendado marcado com discrição, funcionalidades comparadas nas mesmas linhas, uma ação por plano.
- A chamada final repete a ação primária do hero, com uma linha de segurança.
- Rodapé: links reais agrupados por assunto, texto pequeno, informações legais e de contato, sem enchimento.

## App e dashboard

- O shell preenche o viewport. Sidebar de 240 a 280, header de 56 a 64, conteúdo fluido, centralizado ou alinhado à esquerda com máximo de 1440 a 1600.
- O título da página nomeia o contexto (`Faturas`, `Outubro de 2026`), não uma saudação.
- O topo da página mostra os poucos números que importam, depois uma visualização principal, depois o detalhe de apoio.
- Agrupe por tarefa. Uma barra de filtros fica logo acima dos dados que ela filtra.
- Denso não significa apertado: mantenha o espaçamento na escala e a hierarquia óbvia.
- Se um app for mostrado como uma janela sobre um fundo, mantenha-o visivelmente como janela, com proporções de desktop por dentro.

## Páginas de configurações e formulários

- Agrupe em seções rotuladas, com uma coluna à esquerda descrevendo cada grupo e os controles à direita.
- Ações destrutivas ficam separadas, no final, com um rótulo claro e uma confirmação.
- O comportamento de salvar é óbvio: salvamento automático com feedback, ou uma barra de salvar fixa que aparece quando algo muda.

## Responsivo

- Projete o layout estreito como uma composição própria, não como um desktop espremido.
- Coluna única, a ordem de leitura coincide com a ordem visual, o visual vem depois das ações em um hero.
- Prévias densas perdem linhas e colunas no mobile em vez de encolher. Nenhum texto abaixo de 12px.
- Alvos de toque de 44px. Elementos fixos nunca cobrem o conteúdo nem o teclado.
- Teste em 390, 768, 1024 e 1440 de largura. Nada rola para o lado.

## Espaço em branco e alinhamento

- Escolha uma grade (12 colunas no desktop, 4 no mobile) e alinhe a ela.
- As bordas esquerdas se alinham ao longo da página. Coisas relacionadas ficam em uma coluna.
- Títulos longos se alinham à esquerda. Centralize apenas uma ou duas linhas curtas.
- A centralização óptica vence a centralização matemática em blocos de texto ao lado de um visual.
