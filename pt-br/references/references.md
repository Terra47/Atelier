# Referências

Transforme as referências que o usuário fornece (imagens, links, sites de concorrentes, regras de marca, nomes de fontes, pares de antes e depois) em decisões. Tome emprestados os princípios, nunca os layouts.

## O que conta como referência

- Imagens que o usuário colou ou salvou: olhe para elas. Não adivinhe pelo nome do arquivo.
- Um link para uma página no ar: salve-a com um navegador ou com as ferramentas do projeto e olhe a renderização. Se não conseguir abri-la, diga isso e peça uma captura de tela.
- Diretrizes de marca, uma lista de cores, o nome de uma fonte, um logotipo: são âncoras, não inspiração. Elas valem mais que tudo abaixo.
- Pares de antes e depois: o tipo mais útil. Veja a seção abaixo.

## Leia cada referência em duas passadas

1. **Observado.** Escreva somente o que você consegue ver: o que está na tela, os tamanhos e as posições, o número de elementos, as cores a olho, o estilo tipográfico. Nada de opiniões.
2. **Inferido.** Escreva o que isso sugere: a finalidade, a hierarquia, por que a composição funciona. Marque como inferido.

Depois preencha a folha de referências.

## Folha de referências

Um bloco por referência. Acrescente uma nota de confiança quando tiver dúvida.

```
Fonte:         <arquivo ou link>
Composição:    <grade, ponto focal, densidade, espaço em branco, onde o texto fica>
Tipografia:    <estilo (grotesca, serifada de destaque, mono), pesos, escala, espaçamento entre letras, caixa>
Cor:           <neutros, destaque, proporções, hex aproximado>
Forma:         <raio, bordas, sombras, profundidade>
Imagens:       <foto ou ilustração, tratamento, como o texto se apoia nela>
Voz:           <padrão de título, texto dos botões, extensão>
Padrão:        <padrões nomeados, por exemplo sheet sobre a imagem, coluna única de escolhas>
Aproveitar:    <dois ou três princípios a aplicar>
Deixar:        <o que não copiar, e por quê>
```

## Regras

- **Princípios, não layouts.** O resultado deve diferir de cada referência em pelo menos dois destes: assunto e imagens, layout, cor. Uma cópia é um defeito.
- **Ordem de autoridade.** Primeiro as âncoras explícitas do usuário, depois as referências, depois os padrões desta skill. Se uma referência entrar em conflito com uma âncora da marca, pergunte.
- **Os valores são aproximados.** Cores e tamanhos lidos a partir de uma imagem são estimativas. Diga "cerca de" e arredonde para a escala de tokens.
- **Fontes.** Se a fonte de uma referência for identificável mas não estiver disponível, escolha a alternativa gratuita mais próxima e diga que é uma equivalente. Se não conseguir identificá-la, classifique-a e escolha por caráter a partir de `foundations.md`.

| Família comercial | Equivalente gratuita para testar, depois conferir a olho |
| --- | --- |
| Helvetica, Helvetica Neue | Inter, Arimo |
| Futura | Jost |
| Gotham | Montserrat |
| Avenir | Nunito Sans |
| Proxima Nova | Figtree |
| Circular | DM Sans, Figtree |
| Garamond | EB Garamond |
| Didot, Bodoni | Bodoni Moda, Playfair Display |
| Canela, GT Super | Fraunces, Newsreader |
| Neue Montreal, Söhne | Inter, Instrument Sans |

## Pares de antes e depois

Quando o usuário fornece um antes e um depois da mesma tela, encontre os movimentos que fizeram a diferença e aplique esses movimentos à tela do usuário. Não copie o depois.

Para cada par, responda nesta ordem:

1. **Função.** O que a tela pedia antes e depois? Conte os campos, as etapas e as escolhas. O que foi removido, fundido ou adiado?
2. **Hierarquia.** Qual foi a primeira coisa que você viu antes, e depois?
3. **Momento.** Existe um elemento dominante no depois (uma imagem, um objeto, um número)? Qual é, e como o texto se apoia nele?
4. **Voz.** Compare o título e as palavras dos botões. O depois tem um ponto de vista?
5. **Cromo.** Quantas cores, bordas, sombras e pesos foram removidos? Quais cores de marcas de terceiros foram neutralizadas?
6. **Acabamento.** Escala tipográfica, raio, espaçamento, alinhamento, ordem de sheets e camadas.

Escreva uma lista de movimentos. Cada linha é um movimento e o seu equivalente na tela do usuário.

```
Movimento: reduzir a função de muitos campos para poucas escolhas
Aqui: <quais campos podem ser adiados ou removidos, e o que os pede depois>

Movimento: um momento dominante com o texto na sua área calma
Aqui: <o elemento que pode carregá-lo, e onde o título fica>
```

Movimentos vistos com frequência em redesigns fortes: menos campos pedidos logo de início, um visual dominante ou em sangria total, um título curto com ponto de vista, uma ação enfatizada com o resto discreto, cores de marcas de terceiros neutralizadas, raio grande e espaçamento generoso, um sheet sobrepondo a imagem, texto legal pequeno.

## Registros

Mantenha a folha de referências no relatório. Não copie imagens de referência para um repositório compartilhado. Elas pertencem aos seus autores, então mantenha-as locais.
