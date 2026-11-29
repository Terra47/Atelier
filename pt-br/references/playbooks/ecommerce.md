# Playbook: lojas, catálogos, páginas de produto e checkout

Para uma tela cuja função é ajudar uma pessoa a encontrar, avaliar e comprar um produto.

## Função e o que medir
Ajudar a pessoa a ter certeza. Julgue cada tela por: ela responde às perguntas que o comprador tem em seguida (o que é, quanto custa, vai servir, quando chega, e se der errado) e o caminho até o pagamento é curto.

## Anatomia por tela
**Home ou categoria**
1. Uma entrada clara: as categorias ou a oferta, não um slider.
2. Grade de produtos: imagem, nome, preço, um sinal (avaliação, quantidade de cores, estoque).
3. Filtros e ordenação, visíveis no desktop e em uma sheet no celular, com os filtros ativos mostrados como chips removíveis.

**Página de produto**
1. Galeria: a primeira imagem mostra o produto liso. Mostre escala, detalhe e uso. Um zoom que funciona no toque.
2. Nome, preço, disponibilidade e prazo de entrega perto da ação.
3. Escolha de variante (tamanho, cor) como opções visíveis, com as indisponíveis marcadas e uma forma de ser avisado.
4. Uma ação primária: adicionar ao carrinho. No celular ela é fixa.
5. Os fatos: materiais, dimensões, o que acompanha, cuidados, em uma lista fácil de escanear.
6. Confiança: trocas e devoluções, custo e prazo de frete, formas de pagamento, avaliações reais com sua origem.
7. Itens relacionados, por último.

**Carrinho**
Itens com quantidade e remover, o detalhamento do preço com frete e impostos assim que conhecidos, uma ação primária clara, compra como visitante.

**Checkout**
Tantas etapas quanto a lei e a logística exigirem, e nenhuma a mais. Endereço com autocompletar, opções de frete com custo e data, pagamento, uma revisão que corresponde ao que a pessoa escolheu. O total nunca muda na última etapa sem um motivo mostrado.

## Padrões
| Padrão | Quando |
| --- | --- |
| **Grade guiada por imagem** | Moda, casa, objetos. A foto do produto é o design |
| **Lista guiada por especificação** | Bens técnicos. Compare pelos atributos que importam |
| **Página de produto único** | Um produto protagonista. A página é uma longa história do produto que termina na ação |
| **Comércio editorial** | Uma marca com voz. Histórias e produtos intercalados |

## Texto
Os nomes dizem o que a coisa é. Os preços mostram moeda, situação de impostos e preço por unidade quando importa. A disponibilidade diz quando, não só "em estoque". As linhas de troca e frete são específicas. Erros de falta de estoque oferecem uma alternativa.

## Estados
Sem estoque, estoque baixo, skeletons de carregamento com a grade final, sem resultados (sugira o que relaxar), pagamento recusado (o que aconteceu e o que tentar), carrinho vazio, itens salvos, validação de endereço.

## Erros frequentes
Carrosséis com autoplay; um preço mostrado tarde ou alterado no final; custo de frete escondido; filtros que reiniciam ao voltar; amostras de cor sem rótulo; conta obrigatória antes de pagar; alvos de toque minúsculos nos seletores de tamanho; fotos de banco de imagens de outro produto; uma barra promocional fixa sobre a ação; avaliações sem origem.

## Verificações para este domínio
- Preço, disponibilidade e a ação de adicionar ao carrinho ficam visíveis juntos em 390.
- As dimensões das imagens são fixas, a imagem do hero tem prioridade alta, as demais carregam de forma lazy.
- O total do carrinho é o mesmo em todas as etapas.
- Os seletores têm alvos de 44 px e um estado selecionado visível que não depende só da cor.

## O que pedir ao usuário
Produtos com nomes, preços, variantes e imagens reais, a política de frete e trocas, as formas de pagamento, as regras de impostos e em que se baseia uma avaliação. Não invente avaliações, notas nem estoque.
