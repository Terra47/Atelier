# Playbook: documentação, blogs e bases de conhecimento

Para um site cuja função é permitir que as pessoas leiam, encontrem e entendam.

## Função e o que medir
Levar o leitor à resposta. Julgue por: a rapidez com que o leitor encontra a página certa (busca e navegação), o conforto da leitura e se o código e os exemplos podem ser usados como estão.

## Anatomia
**Documentação**
1. Barra superior: produto, versão, busca (com foco pela tecla `/`), um link de volta ao produto, um alternador de tema.
2. Navegação à esquerda: seções pela tarefa do leitor (Começar, Guias, Referência), a página atual marcada.
3. A página: título, um resumo de uma linha, o conteúdo, anterior e próximo.
4. Coluna à direita: nesta página (índice), link para editar, última atualização.

**Blog ou base de conhecimento**
1. Índice: um artigo principal, uma lista ou grade com título, resumo, data, tempo de leitura, tag.
2. Artigo: chapéu, título, linha fina, autor e data, corpo, relacionados, assinar ou próximo passo.
3. Busca e tags que realmente ajudam.

## Regras de leitura
- Medida de 60 a 75 caracteres, corpo de 16 a 18 px, entrelinha de 1,6, títulos com espaço acima e um degrau de tamanho claro, âncoras nos títulos.
- Blocos de código: uma fonte monoespaçada, 13 a 15 px, rolagem horizontal em vez de quebra de linha, um botão de copiar, um rótulo de nome de arquivo ou linguagem, cores de sintaxe da paleta com contraste de 4,5 para 1, linhas destacadas quando necessário.
- Tabelas e callouts: discretos, com um rótulo (nota, aviso, dica) que não dependa só da cor.
- Imagens e diagramas: legendas, texto alternativo, uma versão para o modo escuro quando o diagrama tem fundo branco.

## Padrões
| Padrão | Quando |
| --- | --- |
| **Documentação em três colunas** | Produtos com muita referência. Navegação, conteúdo, índice |
| **Guiada por tutorial** | Iniciantes. Um caminho de início com passos e progresso visível |
| **Referência de API** | Endpoints à esquerda, exemplos de requisição e resposta fixos à direita |
| **Blog em formato de revista** | Marketing de conteúdo. Um índice forte, um modelo de artigo calmo |
| **Base de conhecimento com busca em primeiro lugar** | Suporte. Uma busca grande, tópicos populares, uma forma de entrar em contato quando a busca falha |

## Texto
Os títulos dizem a tarefa ("Publicar em produção"), não o recurso. A primeira frase responde à pergunta. Os passos são numerados e cada um tem uma ação. Os erros na documentação coincidem com o texto de erro que a pessoa vai ver.

## Componentes e estados
Busca com resultados agrupados e navegação por teclado, seletores de versão e idioma, abas para linguagens ou gerenciadores de pacotes que lembram a escolha, botões de copiar com confirmação, seções recolhíveis, um widget de feedback, resultados de busca vazios com sugestões, uma página 404 que leva à busca.

## Erros frequentes
Texto de 12 px; uma barra lateral que rola junto com a página e perde o lugar; um índice que não acompanha a rolagem; uma busca que não devolve nada útil; código sem botão de copiar; modo escuro em que as cores do código quebram; títulos usados por estilo; links chamados "clique aqui"; um índice de blog com cards idênticos e sem resumo.

## Verificações para este domínio
- A busca é acessível de qualquer página e funciona pelo teclado.
- Os títulos estão em ordem, o índice é gerado a partir deles e as âncoras são estáveis.
- O leitor consegue imprimir a página.
- Páginas longas continuam rápidas: imagens lazy, fontes limitadas, sem deslocamento de layout.

## O que pedir ao usuário
O conteúdo (ou seu esboço), as versões e idiomas suportados, o nível do público, o backend de busca se houver e as regras de voz.
