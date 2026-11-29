# Playbook: apps, dashboards e ferramentas administrativas

Para uma tela que as pessoas usam repetidamente para monitorar, decidir ou operar algo.

## Função e o que medir
A pessoa abre com uma pergunta ("algo está errado", "como nos saímos", "o que precisa de mim"). Julgue por: a rapidez com que a primeira pergunta é respondida, a rapidez com que a próxima ação é alcançada e como a tela lida com os estados infelizes.

## Anatomia
1. **Shell:** barra lateral ou navegação superior, um cabeçalho com busca e conta, área de conteúdo. O shell preenche a viewport. Barra lateral de 240 a 280 de largura, cabeçalho de 56 a 64 de altura.
2. **O veredito:** a primeira leitura responde à pergunta inicial em uma frase ou um número. Uma frase gerada a partir dos dados ("Dois sites de clientes estão fora do ar, um está lento") vale mais que uma grade de cards de métricas iguais.
3. **O que pede atenção:** a lista curta de itens que precisam de decisão, o pior primeiro, cada um com a próxima ação.
4. **A visão principal:** um gráfico ou tabela, claramente o maior elemento de dados.
5. **Detalhe de apoio:** menor, de outra natureza (uma lista ranqueada, uma tabela curta), nunca um segundo gráfico do mesmo tamanho.
6. **Chrome discreto:** configurações, plano e cobrança, ajuda. Fora do caminho.

## Padrões
| Padrão | Quando |
| --- | --- |
| **Veredito e depois lista** | Monitoramento e operações. A página fica quieta quando tudo vai bem |
| **Visão geral e depois detalhamento** | Analytics. Poucos números-chave, um gráfico principal, links para o detalhe |
| **Caixa de entrada** | Trabalho que chega (tickets, avaliações, aprovações). Uma lista, um painel de detalhe, teclado para ir de um ao outro |
| **Tabela em primeiro lugar** | Registros (clientes, faturas, pedidos). Barra de filtros, colunas ordenáveis, ações em lote, visões salvas |
| **Construtor** | Editar algo (um formulário, um fluxo, uma página). Canvas, painel de propriedades, desfazer |

## Exibição de dados
- Escolha o tipo pelo dado: uma tendência é uma linha, uma comparação são barras, uma participação é uma barra empilhada ou uma lista, uma meta é uma barra de progresso.
- Um acento por gráfico para o que importa, o resto em degraus neutros. Rótulos diretos em vez de legenda. Unidades no eixo. Uma grade suave.
- Números usam algarismos tabulares, um formato por coluna e uma comparação que nomeia sua referência ("vs mês anterior").
- Cards de métrica são um rótulo, um valor e uma variação. Sem ícones nem sparklines para preencher espaço.
- Tabelas: cabeçalho discreto, números alinhados à direita, altura de linha de 40 a 48, cabeçalho fixo, hover na linha, linhas selecionadas e com foco distintas, um estado vazio claro.

## Os estados são metade do design
Carregando (um skeleton no layout final), vazio (por quê, e a próxima ação), erro (o que falhou, tentar de novo, os últimos dados conhecidos com sua idade), parcial, offline, sem permissão, texto longo e muitas linhas. Projete o estado de tudo certo com o mesmo cuidado que o estado cheio.

## Componentes
Navegação com `aria-current`, filtros e busca, tabelas, gráficos, abas, menus, modais com focus trap, toasts, formulários, tooltips que acrescentam informação, uma paleta de comandos quando o público são usuários avançados.

## Erros frequentes
Quatro cards de métrica iguais com ícones em blocos coloridos; um gráfico com barras atrás de uma linha; séries em arco-íris; um modal para tudo; uma página de configurações como lista de switches sem grupos; texto denso abaixo de 12 px; cor como único sinal de status; nenhum caminho de teclado pela tabela; um dashboard que exige que o dono calcule a resposta.

## Verificações para este domínio
- A primeira leitura responde à pergunta inicial em 1440 e em 390.
- O status é mostrado com uma palavra ou forma além da cor.
- Toda lista e gráfico tem estados de carregamento, vazio e erro.
- Teclado: ordem de tabulação, anel de foco visível, setas nos menus, Escape fecha as sobreposições.

## O que pedir ao usuário
O que a pessoa está tentando aprender ou fazer, os campos reais e seu significado, os limites que tornam algo "errado" e quais ações existem no produto. Não invente ações que o produto não tem.
