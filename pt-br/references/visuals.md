# Visuais

Para a escada de fontes, briefs de arte, desenho em código e texto sobre imagens, leia também `imagery.md`.

Um visual merece seu lugar quando mostra algo verdadeiro sobre o produto. Decoração que não diz nada é removida.

## Decida

1. Esta tela precisa de um visual? Telas de app, configurações e tabelas quase nunca precisam. Heros de landing e estados vazios geralmente precisam.
2. O que ele mostra? Diga em uma frase simples. Se não conseguir, ainda não está pronto.
3. Dá para construí-lo em código? Uma prévia de produto, um gráfico ou um objeto feito de HTML, CSS e SVG continua nítido, tematizado e leve. Prefira isso.

## Ordem de preferência

1. **O próprio produto.** Uma prévia crível da tela principal, de um card importante ou do resultado que o produto gera, com dados plausíveis. Mostre um momento que comprove o título, não o app inteiro.
2. **Material real do usuário.** Fotos, capturas de tela, logotipos, avatares fornecidos pelo usuário ou já presentes no projeto.
3. **Gráficos desenhados em código.** Ilustração em SVG, gráficos, diagramas, padrões na paleta.
4. **Imagens geradas ou de banco de imagens**, somente quando mostrarem algo específico e verdadeiro, e somente com a aprovação do usuário para o prompt e o custo.

## O que evitar

- Blobs 3D brilhantes, orbes, nebulosas, cromo líquido, cubos flutuantes, grades com brilho.
- Robôs, cérebros brilhantes, linhas de circuito e hologramas para qualquer coisa de IA.
- Fotos de banco de imagens de pessoas apontando para notebooks.
- Um visual em cada seção. Um visual onde ajuda já basta.
- UI falsa, logotipos falsos ou texto embutido em uma imagem.

## Como posicionar um visual

- Ele usa a paleta, para pertencer à página. As bordas se fundem com o fundo por meio de uma máscara ou de uma cor equivalente, nunca um retângulo duro em outro tom de preto.
- Largura e altura fixas ou `aspect-ratio`, para que nada se mova durante o carregamento.
- WebP ou AVIF em duas vezes o tamanho de exibição, `loading="lazy"` abaixo da dobra, prioridade alta para o hero, um `alt` real.
- Estático, ou com um único movimento lento e sutil. Sem parallax.
- Tudo dentro de um visual conta uma só história: os mesmos nomes, valores e datas.

## Ícones e marcas

- Um conjunto de ícones. Lucide, Phosphor ou Tabler são bons padrões quando o projeto não tem nenhum.
- O logotipo é o nome do produto na família da interface, mais uma marca simples e chapada, se existir. Sem wordmark com gradiente, sem bloco com faísca.
- Ilustrações, se usadas, compartilham um só estilo, um só traço e a paleta.

## Espaços vazios

Quando um visual é necessário e não pode ser feito, deixe uma superfície simples com o tamanho e o raio exatos, sem texto dentro, e coloque o prompt e o nome do arquivo no relatório. Nada inacabado deve ir para produção por acidente.
