# Política de imagens

De onde vêm as imagens, como pedi-las, como desenhar o que você não consegue obter e como pôr texto sobre elas. Estende `visuals.md`.

## 1. A escada de fontes

Use o primeiro degrau disponível e diga qual usou.

1. **O material do próprio usuário.** Fotos, fotos de produto, capturas de tela, ilustrações, um logo. Peça no intake (a pergunta sobre imagens). Use como foram dados e não os reestilize além de recorte, máscara e tom.
2. **Banco de imagens licenciado que o usuário aprova.** Informe a fonte, a licença e os arquivos exatos. Marque-os como amostra no relatório. Não faça hotlink em uma página publicada: baixe, otimize e hospede. Nunca use uma imagem cuja licença você não consiga confirmar.
3. **Uma ferramenta de imagens que o usuário conectou.** Mostre o prompt, o modelo e o tamanho e pergunte antes de gerar, porque pode custar dinheiro. Rode uma vez, avalie contra a ideia, mude o prompt em vez de gerar de novo e salve o resultado no projeto.
4. **Desenhado em código.** SVG inline e CSS. É o padrão quando nada mais está à mão. Veja a seção 3.
5. **Apenas tipografia e layout.** Um título forte, um número ou um objeto feito de HTML. Muitas vezes melhor que uma imagem fraca.
6. **Um espaço vazio rotulado.** Uma superfície lisa com o tamanho e o raio exatos, sem texto dentro, e um brief de arte no relatório. Nada inacabado pode ser publicado por acidente.

## 2. O brief de arte

Quando uma imagem está faltando ou precisa ser feita, escreva o brief de modo que qualquer pessoa, ou uma ferramenta, consiga entregá-la.

```
Espaço:       <onde entra, seu tamanho e proporção, o tamanho de exibição e 2x>
Ideia:        <uma frase simples: o que mostra e por que pertence a este produto>
Assunto:      <uma coisa só, concreta e física>
Cenário:      <mantido simples>
Luz:          <direção e qualidade, combinadas com a paleta>
Paleta:       <as cores da página e a cor exata do fundo se as bordas precisam se fundir>
Composição:   <onde o assunto fica e onde está a área calma para o texto; mantenha o quinto inferior calmo se uma sheet o cobrir>
Estilo:       <uma só família: foto cinematográfica, 3D suave, ilustração editorial, pintado, line art>
Excluir:      <sem texto, sem letras, sem logos, sem UI, sem marca d'água, sem abstrações brilhantes em roxo e azul>
Uso:          <o texto alternativo, o nome do arquivo, o formato>
```

## 3. Desenhar em código

Recorra a estas técnicas antes de desistir de um visual. Mantenha uma só espessura de traço, formas chapadas e a paleta da página. Gradientes de um matiz para outro, brilhos e vidro estão fora. Uma rampa de tons de um único matiz é aceitável.

| Técnica | Boa para | Notas |
| --- | --- | --- |
| **Paisagens em camadas** | Viagem, ao ar livre, bem-estar | Três a cinco caminhos de cume ou onda em tons de um matiz, um sol ou lua como círculo, texto sobre o céu |
| **Curvas de nível e mapas** | Viagem, logística, lugares | Caminhos orgânicos aninhados, uma rota pontilhada, um ponto marcado |
| **Selos, carimbos, emblemas** | Patrimônio, passaportes, artesanato | Anéis concêntricos, `textPath` para texto circular, um glifo central, corte pela borda de propósito e mantenha o texto completo |
| **Objetos** | Negócio local, páginas de produto | Um objeto construído com formas básicas (um arco de forno com formas de chama, uma xícara, uma chave) |
| **Prévias de produto** | Software | Uma tela de aparência real em HTML e CSS com dados plausíveis, rotulada como amostra |
| **Arte de dados** | Ferramentas com dados | Uma faixa de barras de disponibilidade, um sparkline usado uma vez como ornamento, um livro-razão desenhado como tabela |
| **Padrões** | Fundos, divisores | Pontos, linhas de pauta, grades em um tom da superfície, nunca mais alto que o conteúdo |
| **Tipografia como imagem** | Editorial, cru | Letras, números ou uma citação em tamanho gigante como o visual |
| **Textura** | Calor | Granulado e papel feitos em CSS ou em um filtro SVG, não pedindo granulado a um modelo |

Verifique o desenho no maior e no menor tamanho, com o texto sobre ele, nos dois temas. Um desenho desajeitado é pior que nenhum: volte para uma forma mais simples.

## 4. Texto sobre imagens

- O texto fica sobre uma área calma da imagem, planejada no brief ou no desenho. Não lute contra uma área movimentada com uma sobreposição pesada.
- Se for preciso uma sobreposição, use um scrim neutro que se dissolve na cor da página, nunca um gradiente de um matiz para outro.
- Meça o contraste contra a área atrás do texto no ponto menor e mais movimentado. Texto precisa de 4,5 para 1, texto grande de 3 para 1. Verifique em 390 e em 1440, porque o recorte muda.
- Não coloque texto sobre a fronteira entre dois tons. Mova o texto ou mova a forma.
- Mantenha o texto real. Nunca grave palavras, botões ou UI dentro da imagem.

## 5. Recortes e tratamento

- Direção de arte por breakpoint: `<picture>` com recortes diferentes, ou `object-position` que mantém o assunto no quadro em um celular.
- Unifique um conjunto de imagens com um só tratamento: a mesma proporção de recorte, o mesmo tom, um duotone ou um nível de contraste. Um conjunto misto parece banco de imagens.
- Funda as bordas na página com uma máscara ou uma cor equivalente, nunca um retângulo duro em um preto diferente.

## 6. Entrega

- Formato: AVIF ou WebP no dobro do tamanho de exibição, com fallback quando o público precisar.
- `width` e `height` fixos ou `aspect-ratio`, para que nada se desloque. Imagem do hero: prioridade alta, `fetchpriority="high"`, nunca lazy. Abaixo da dobra: `loading="lazy"`.
- Uma cor sólida ou um minúsculo placeholder desfocado enquanto carrega.
- O `alt` diz o que é mostrado e por que importa, ou fica vazio quando é decoração. Ícones que carregam significado têm um nome acessível.
- Menos de 200 KB para a maioria das imagens, menos de 400 KB para um hero. Remova os metadados.

## 7. O que dizer no relatório

Nomeie a fonte de cada imagem, a licença quando for banco de imagens, os espaços deixados vazios e o brief de arte de cada um, e quais desenhos são originais. Diga o que você não conseguiu verificar, como o contraste sobre uma imagem em todos os recortes.
