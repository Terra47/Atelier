# Auditoria

Uma auditoria responde a três perguntas: o que está quebrado, o que está fraco e até onde o trabalho deve ir. Ela tem três camadas, uma nota para cada dimensão, um mapa de oportunidades e um nível de ambição recomendado. Execute-a em qualquer UI que exista, em uma página ao vivo (depois de um snapshot) e em um concorrente ou referência quando o usuário pedir.

## Como executar

1. **Reúna o material.**
   - Código ou um arquivo: use-o e renderize com `node scripts/shoot.mjs <arquivo>`.
   - Uma página ao vivo: `node scripts/snapshot.mjs <url https> <pasta>` salva a página renderizada e duas capturas de tela. Olhe a captura da página ao vivo, compare com a página salva e diga o que o snapshot perdeu (arte desenhada por script, conteúdo atrás de login, conteúdo que carrega ao rolar). Leia um site somente com o consentimento do dono.
   - Apenas uma captura de tela: descreva o que você vê, marque todo achado em nível de código como não verificado e diga isso.
2. **Meça.** `node scripts/verify.mjs <caminho>` lista os defeitos da camada 1. `node scripts/inspect.mjs <caminho>` conta campos, ações, tamanhos de texto, cores, valores de espaçamento e estados, e levanta sinais para a camada 2.
3. **Olhe.** Abra as capturas em 1440 e 390 e anote o que você vê primeiro, em segundo e em terceiro lugar.
4. **Dê nota, mapeie, recomende.** Use as seções abaixo.

## Camada 1. Defeitos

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
- P0: Texto abaixo de 12px, ou largura de linha acima de 80 caracteres.
- P1: Texto de corpo abaixo de 14px, ou campos abaixo de 16px em layout de celular (os navegadores dão zoom na página ao focar).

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

## Camada 2. Experiência e estrutura

A camada 1 encontra o que está errado. Esta camada encontra o que está mais pesado do que precisa ser. Cada pergunta é respondida primeiro pela captura de tela e depois pelo `inspect.mjs`. Escreva a resposta e a evidência.

| Dimensão | Pergunta | Evidência a usar |
| --- | --- | --- |
| **Clareza da tarefa** | Um desconhecido consegue dizer em cinco segundos para que serve esta tela e o que fazer? | A primeira leitura na captura, o h1, o número de ações |
| **Hierarquia** | Existe uma primeira leitura, uma segunda e uma terceira? Ou tudo compete? | Degraus de tamanho, peso e cor, o número de tamanhos distintos, o número de acentos |
| **Redução** | Tudo na tela é necessário agora? O que pode ser removido, combinado ou perguntado depois? | Campos de formulário, ações, links, seções, palavras |
| **Fluxo** | Quantas etapas, campos e decisões separam a pessoa do objetivo? | Controles e etapas contados, marcas de obrigatório, o que é pedido antes de entregar valor |
| **Feedback e estados** | A UI diz o que está acontecendo: hover, foco, carregando, vazio, erro, sucesso? | Contagem de estados do `inspect.mjs`, os estados vistos |
| **Adaptação** | Funciona em um celular, com teclado, com fonte maior, no escuro? | A captura de 390, breakpoints, estilos de foco, regras de tema |

Sinais do `inspect.mjs` e o que geralmente significam:

| Sinal | Geralmente significa |
| --- | --- |
| Mais de 5 campos de formulário | Candidato à redução. Pergunte quais campos podem ser adiados, inferidos ou removidos |
| Mais de 3 ações em uma visualização | Ações concorrentes. Escolha uma primária |
| Mais de 7 tamanhos de fonte, ou 4 pesos | Uma escala tipográfica frouxa |
| Mais de uma matiz cromática | Mais de um acento, ou cores de marcas de terceiros aparecendo |
| Espaçamento fora da escala acima de 20 por cento | Nenhum sistema de espaçamento |
| Sem estilos de hover ou focus-visible | Estados ausentes |
| Um h1 com mais de 12 ou menos de 2 palavras | Um título fraco ou ausente |

Um sinal é uma pergunta, não um veredito. Um painel com 12 controles pode estar certo.

## Camada 3. Estratégia e conteúdo

| Dimensão | Pergunta | Evidência a usar |
| --- | --- | --- |
| **Ponto de vista** | O título diz algo que só este produto poderia dizer? Troque o nome do produto pelo de um concorrente: ainda serve? | O h1, as palavras dos botões, o primeiro parágrafo |
| **Prova e confiança** | As afirmações são específicas e têm fonte? Algo foi inventado? | Números, depoimentos, logotipos, linhas de "confiado por" |
| **Momento** | Existe uma coisa de que as pessoas vão se lembrar: uma imagem, um objeto, um número, uma frase? | A captura de tela, os visuais |
| **Diferenciação** | Parece o template da categoria? | O layout, a paleta, a tipografia comparados com os usuais |
| **Arquitetura da informação** | As seções seguem a ordem das perguntas da pessoa? Cada uma tem uma só função? | A lista de seções |
| **Voz** | O texto tem uma só voz, e é a voz do produto? | Saudações, hype, pontuação, redação dos botões |

## Notas

Dê a cada dimensão das camadas 2 e 3 uma nota de 0 a 5 e cite a evidência. Dê à camada 1 uma nota de acabamento a partir da contagem de P. Não faça média entre elas. Mostre o perfil.

| Nota | Significado |
| --- | --- |
| 0 | Quebrado ou ausente |
| 1 | Fraco, prejudica a tela |
| 2 | Abaixo do que um estúdio competente entregaria |
| 3 | Competente, sem nada marcante |
| 4 | Bom, com alguns detalhes a refinar |
| 5 | Distintivo e bem feito |

Acabamento pela camada 1: 5 significa nenhum P0 e nenhum P1, 4 significa nenhum P0 e um ou dois P1, 3 significa de três a seis P1, 2 significa de sete a quinze P1, 1 significa dezesseis ou mais P1, e qualquer P0 limita a nota em 2.

## Mapa de oportunidades

Liste os achados que valem a pena tratar. Para cada um informe: o quê, qual dimensão, impacto (alto, médio, baixo), esforço (pequeno, médio, grande) e o nível de ambição que o exige (1 polir, 2 retrabalhar, 3 reinventar).

| Quadrante | Impacto e esforço | Ação |
| --- | --- | --- |
| **Fazer agora** | Impacto alto, esforço pequeno ou médio | No plano |
| **Planejar** | Impacto alto, esforço grande | No plano se a ambição permitir, senão listado como sugestão |
| **Ganhos rápidos** | Impacto baixo ou médio, esforço pequeno | Faça junto com o resto |
| **Ignorar** | Impacto baixo, esforço médio ou grande | Não recomendado |

## Recomende uma ambição

Leia os itens de "Fazer agora" e "Planejar" e adote o nível de ambição mais alto que qualquer um deles exigir.

- Só os achados da camada 1 importam, e as camadas 2 e 3 têm nota 4 ou mais: recomende **1 Polir**.
- Um achado de alto impacto em hierarquia, redução, ponto de vista ou momento, com o objetivo ainda certo: recomende **2 Retrabalhar**.
- A própria tarefa está errada ou enterrada, o fluxo pede muito mais do que entrega, ou a tela é o template da categoria sem nada próprio: recomende **3 Reinventar**.

Apresente a recomendação com o motivo e o custo, e deixe o usuário escolher. Nunca decida a ambição por ele.

## Quando a tela já está boa

Se não há P0 nem P1 e todas as dimensões têm nota 4 ou mais, diga isso claramente, sugira no máximo três refinamentos com valores exatos, aplique-os somente se o usuário concordar e pare. Mudar uma tela boa é um defeito.

## Relatório de auditoria

```
Target:       <file, url or screenshot>     Material: <code | live snapshot | screenshot only>
Craft:        <0 to 5>   P0 <n>  P1 <n>  P2 <n>
Experience:   job <n>  hierarchy <n>  reduction <n>  flow <n>  states <n>  adaptation <n>
Strategy:     point of view <n>  proof <n>  moment <n>  differentiation <n>  structure <n>  voice <n>
First read:   <what the eye sees first, second, third>
Findings:     <grouped by layer, each with its place and evidence>
Opportunities: <the map: what, dimension, impact, effort, ambition needed>
Recommend:    ambition <1 | 2 | 3>, because <reason>. Cost: <depth and what it adds>
Not checked:  <honest list>
```
