# Playbook: portfólios, estúdios, sites pessoais e editorial

Para um site cuja função é mostrar trabalho e um ponto de vista, e fazer as pessoas certas entrarem em contato.

## Função e o que medir
Fazer um estranho entender quem é essa pessoa, acreditar no trabalho e saber como falar com ela. Julgue por: o primeiro projeto está visível na primeira tela, cada projeto é entendido sem precisar de manual e o caminho de contato leva um passo.

## Anatomia
1. **Linha de identidade:** o nome, o que você faz e para quem, em uma linha com ponto de vista.
2. **O trabalho:** de três a nove projetos, escolhidos, não tudo. O mais forte primeiro.
3. **Um estudo de caso:** problema, papel, as decisões, o resultado, com material real (telas, processo, depoimentos).
4. **Sobre:** um parágrafo curto e humano e uma imagem de uma pessoa ou de um lugar.
5. **Contato:** uma rota clara (e-mail, um formulário, uma agenda), mais onde você está e quando responde.

## Padrões
| Padrão | Quando |
| --- | --- |
| **Grade com o trabalho em primeiro lugar** | Trabalho visual. As miniaturas são a página. Tamanhos desiguais dão ritmo |
| **Lista-índice** | Muitos projetos, trabalho guiado por texto. Uma lista tipográfica com ano, cliente e papel, uma prévia no hover |
| **Guiado por tipografia** | Escritores, estrategistas, estúdios com atitude. Tipografia grande, pouca imagem, grade forte |
| **Página única longa** | Um conjunto pequeno de trabalhos. As seções rolam em ordem com uma navegação discreta |
| **Modelo de estudo de caso** | Capa, linha de resumo (papel, ano, ferramentas), a história em blocos, o resultado, próximo projeto |
| **Revista** | Editorial: uma matéria principal, uma grade com o resto, uma coluna de leitura clara, seções como navegação |

## Leitura editorial
- Coluna de leitura de 60 a 72 caracteres, corpo de 17 a 20 px, entrelinha de 1,5 a 1,65, espaço generoso entre os blocos.
- Uma hierarquia real: chapéu, título, linha fina, assinatura e data, corpo, citação em destaque usada com moderação, legendas.
- Imagens com legendas e créditos, quebras de largura total entre blocos de texto.

## Texto
A linha de identidade diz algo específico ("Desenho ferramentas para quem toca restaurantes"). Os títulos de projeto dizem o que mudou. Estudos de caso declaram resultados com seu escopo e nunca inventam números. A linha de contato diz o que enviar.

## Componentes e estados
Card ou linha de projeto com um hover que acrescenta informação, um filtro por tipo quando há muitos, uma galeria ou lightbox com controle por teclado e legendas, um formulário de contato com estado de sucesso, um tema que se sustenta no modo escuro, transições de página que continuam curtas.

## Erros frequentes
Mostrar tudo; miniaturas sem contexto; uma animação no hero que esconde o trabalho; um "Sobre" que é um currículo; um formulário de contato sem confirmação; um cursor personalizado e efeitos de rolagem que deixam a página lenta; texto sobre imagens sem contraste; imagens de 4 MB cada; uma navegação que exige adivinhação.

## Verificações para este domínio
- O primeiro projeto está visível sem rolar em 1440 e em 390.
- Toda imagem tem dimensões fixas, um formato moderno, carregamento lazy abaixo da dobra e um `alt` que diz o que ela mostra.
- A rota de contato funciona em todas as páginas e é dita em uma linha.
- O movimento respeita `prefers-reduced-motion`.

## O que pedir ao usuário
O trabalho (imagens, títulos, ano, papel, resultado), o texto real dos estudos de caso, a rota de contato, uma foto ou retrato e a permissão para mostrar cada cliente.
