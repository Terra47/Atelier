# Auditoria

Liste cada defeito e onde ele está. Marque como P0 (quebra o uso ou a confiança), P1 (claramente parece gerado ou inconsistente) ou P2 (acabamento). Corrija nessa ordem.

## Cor e superfície

- P1: Gradientes de uma matiz para outra em fundos, cards, botões ou itens ativos, especialmente de roxo para azul ou rosa.
- P1: Texto com gradiente em títulos, números ou logotipos.
- P1: Brilhos coloridos, sombras coloridas, bordas neon, manchas desfocadas atrás do conteúdo.
- P1: Cards de vidro com borda interna brilhante.
- P1: Cinco tons quase idênticos para texto. Três papéis bastam.
- P1: Tudo está em destaque, então nada lidera.
- P2: Superfícies de preto puro ou branco puro, sem tinta, quando o produto tem um mundo.

## Tipografia

- P1: Peso 800 ou 900 em títulos, ou negrito em todo lugar.
- P1: Peso 300 ou mais leve no corpo ou nos títulos, ou títulos em 400 que parecem finos para o tamanho.
- P1: Rótulos em caixa alta com espaçamento largo usados em rótulos comuns.
- P1: Espaçamento entre letras negativo em texto pequeno.
- P1: Mais de quatro tamanhos ou três pesos em uma mesma visualização.
- P2: Números em formatos misturados, ou sem algarismos tabulares em colunas.
- P2: Itálico usado para dar ênfase.
- P0: Texto de corpo abaixo de 14px, ou largura de linha acima de 80 caracteres.

## Espaçamento e layout

- P1: Valores fora da escala (13px, 7px, 31px) e margens avulsas.
- P1: Linhas de uma mesma lista com alturas ou intervalos diferentes.
- P1: Um grupo mais próximo dos vizinhos do que dos próprios itens.
- P1: Cards de uma mesma fileira com padding diferente.
- P1: Tudo centralizado e empilhado: título, texto, botões, imagem.
- P1: Um app espremido em uma coluna estreita e centralizada.
- P0: Rolagem horizontal em 390px, elementos sobrepostos, texto cortado.
- P1: Uma visualização ou card cortado em uma borda, mostrando meia linha de texto.
- P1: Um bloco flutuando sozinho ao lado de espaço vazio, ou uma faixa vazia mais alta que o espaçamento entre seções.

## Ícones e imagens

- P1: Emoji usado como ícone ou marcador.
- P1: Conjuntos de ícones, tamanhos ou espessuras de traço misturados.
- P1: Blobs 3D brilhantes, orbes, cubos flutuantes, linhas de circuito, robôs, cérebros.
- P1: Texto, logotipos falsos ou UI falsa embutidos em uma imagem.
- P2: Bordas de imagem que não se fundem com a página.

## Componentes

- P0: Controles sem foco visível, ou cor como único sinal de estado.
- P1: Estados hover, active, disabled, vazio, carregando ou erro ausentes.
- P1: Todo elemento em formato de pílula completa.
- P1: Vários botões primários em uma mesma visualização.
- P1: Barras arco-íris em um único gráfico, barras com brilho, gráficos iguais lado a lado.
- P1: Cards de estatística recheados com sparklines, ícones, blocos de ícone coloridos ou mini barras.
- P1: Selos em pílula como `Novo`, `Beta` ou `PRO` em tudo.
- P2: Um logotipo feito de um bloco com gradiente e uma faísca.

## Texto

- P1: Títulos de saudação, pontos de exclamação, palavras de hype (turbine, perfeito, desbloqueie, mágica, revolucione).
- P1: Um título que serviria para qualquer produto.
- P1: Dados de preenchimento, lorem ipsum, `[X]`, `123.456`.
- P1: Afirmações não verificáveis (`Confiado por mais de 10.000 equipes`, `10x mais rápido`), cinco estrelas sem fonte.
- P2: Pontos finais em rótulos curtos, `Pesquise qualquer coisa...` onde `Pesquisar` resolve.

## Movimento

- P1: Pulso, ping, shimmer, flutuação ou parallax em loop em coisas que não são ao vivo.
- P1: `transition: all`, bounce ou overshoot, escala no hover de cards.
- P1: Animar width, height, top, left ou desfoques grandes.
- P2: Muitas curvas de easing e durações diferentes.

## Saúde do código

- P0: Imagens, fontes, scripts ou estilos que apontam para arquivos que não existem.
- P1: Uma biblioteca de componentes deixada no tema padrão, ou sobrescrita com `!important` em vez de receber o tema.
- P1: Cores, tamanhos ou sombras fixados no código fora do arquivo de tokens.
- P1: `div` usado como botão e link, rótulos ausentes, `alt` ausente.
- P1: Larguras fixas em pixels que quebram em outros viewports.
- P2: CSS sem uso, regras duplicadas, `!important` usado para vencer conflitos.

## Decida quanto mudar

- Muitos P1 em cor, tipografia e texto: passada completa.
- Poucos P1 e P2 em uma tela bem projetada: repare só esses e mantenha o sistema.
- Nada acima de P2: diga que a tela está boa, sugira no máximo três refinamentos com valores exatos e pare.
