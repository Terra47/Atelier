---
name: atelier
description: Projeta e constrói front-ends de nível profissional. Use para criar uma UI do zero com um design system de verdade, para redesenhar uma tela existente ou para reparar uma UI vibecoded (gradientes padrão, ícones de emoji, espaçamento irregular, textos de template, estados ausentes). Funciona com HTML e CSS puros e com qualquer framework de componentes.
license: CC-BY-NC-4.0
---

# Atelier

O Atelier faz uma IA construir front-ends como um estúdio de design faz: decide o design primeiro, registra a decisão em tokens, constrói somente a partir desses tokens e comprova o resultado com uma verificação, não com uma impressão. O objetivo é uma tela que pareça projetada para um único produto e que não tenha nenhum dos sinais habituais de UI gerada.

## Escolha o modo

| Modo | Quando | Resultado |
| --- | --- | --- |
| **Criar** (Create) | Ainda não existe UI | Um novo design system e as telas construídas sobre ele |
| **Redesenhar** (Redesign) | Existe uma UI e o usuário quer um novo visual | Um novo sistema visual. Até onde ele vai é o nível de ambição abaixo |
| **Reparar** (Repair) | Existe uma UI que funciona na maior parte, mas parece gerada | Apenas os defeitos encontrados na auditoria são corrigidos |

Se o modo não estiver claro, faça uma pergunta. Se uma UI existente já for boa, diga isso e pare. Alterar uma tela boa é um defeito.

## Ambição e intake

Até onde ir decide o resultado mais do que qualquer outra coisa. Leia `references/intake.md` primeiro. Ele avalia o pedido de L0 (vazio) a L3 (rico), faz a pergunta de ambição antes de qualquer outra e termina em um briefing que o usuário confirma.

| Ambição | Mantém | Muda |
| --- | --- | --- |
| **1 Polir** | Estrutura, conteúdo, fluxo | Sistema visual, defeitos, estados |
| **2 Retrabalhar** | O objetivo, os fatos, as âncoras da marca | Composição, hierarquia, texto, o que é removido |
| **3 Reinventar** | O produto e a função | Todo o resto |

Nunca presuma a ambição 1 quando o usuário pedir "profissional", "como esta referência" ou "tão bom quanto o depois". Pergunte. Se o usuário mandar seguir em frente, use os padrões do arquivo de intake e marque-os como suposições. As referências que o usuário fornecer passam por `references/references.md`.

## Dimensione o trabalho

Ajuste o esforço ao pedido. Ler tudo para um trabalho pequeno desperdiça o dinheiro do usuário.

| Pedido | Ler | Pular |
| --- | --- | --- |
| Pequeno: uma tela, um componente, alguns defeitos | Este arquivo e `foundations.md`. Acrescente `audit.md` em Redesenhar e Reparar. | As outras referências, a menos que uma etapa precise de alguma. Mantenha o cartão de direção em cinco linhas e deixe-o no relatório, não em um arquivo separado. |
| Grande: várias páginas, um produto novo, um sistema completo | O fluxo de trabalho completo abaixo | Nada |

Mantenha a saída enxuta: o menor HTML e CSS que sustente o design. Nada de tokens, componentes ou seções sem uso.

**Folha rápida para trabalhos pequenos** (o suficiente para começar sem abrir outros arquivos):

- Direção em cinco linhas: produto, três adjetivos concretos, tom do neutro, um destaque, um detalhe de assinatura.
- Espaçamento 4, 8, 12, 16, 24, 32, 48, 64, 96. Raio 4, 8, 12, 16. Tipografia 12, 14, 16, 18, 22, 28, 36, 48, 64 com pesos 400 e 500. Uma única curva de easing.
- Uma rampa de neutros com tom, três papéis de texto, um destaque, bordas em cerca de 10 por cento da cor do texto, texto com contraste de 4,5 para 1 ou melhor.
- Uma ação primária por tela. Todo controle tem hover, focus-visible, active e disabled. Toda visualização de dados tem vazio, carregando e erro.
- Nunca: gradientes de um matiz para outro, texto com gradiente, brilhos, ícones de emoji, textos exagerados, afirmações inventadas, `transition: all`, movimento em loop, rótulos em caixa alta com espaçamento largo, `alt` ausente, links para arquivos que não existem.
- Termine com `verify.mjs` e depois olhe a página em 1440 e 390 de largura.

## Fluxo de trabalho

1. **Entender e fazer o intake.** Avalie o pedido, defina a ambição e a profundidade e escreva o briefing (`references/intake.md`). Diga em uma frase o que o usuário quer. Olhe a tela ou o código antes de julgar. Renderize, se puder. Detecte a stack com `references/stacks/detect.md` e leia apenas os arquivos de stack que ele indicar.
2. **Auditar** (qualquer UI que exista, e uma página ao vivo depois de `scripts/snapshot.mjs`). Siga `references/audit.md`: execute `verify.mjs` e `inspect.mjs`, olhe as capturas de tela, dê nota às três camadas (defeitos, experiência e estrutura, estratégia e conteúdo), monte o mapa de oportunidades e recomende um nível de ambição. Mostre o relatório e deixe o usuário escolher a ambição. Quando a tela já estiver boa, diga isso e pare.
3. **Conceito e plano** (ambição 2 ou 3, ou profundidade estúdio). Siga `references/concept.md`: pense na ordem função, mínimo, momento, frase, mundo, estrutura; escreva um conceito na profundidade padrão ou três diferentes na profundidade estúdio; escolha com os critérios; defina a família de estilo, a stack e os métodos de design; escreva o plano. Mostre o plano e espere a aprovação.
4. **Direção** (todos os modos). Preencha o cartão de direção de `references/direction.md`: produto, público, três adjetivos concretos, quatro dials, paleta, tipografia, um detalhe de assinatura. Mostre ao usuário e espere a aprovação. Pule a espera somente se o usuário disse para seguir em frente.
5. **Sistema.** Escreva os tokens em um único arquivo de propriedades personalizadas CSS (ou no formato de tokens do próprio projeto). Os valores vêm de `references/foundations.md`, ajustados pelos dials. Nenhum valor usado na construção pode ficar fora desse arquivo.
6. **Construir.** Trabalhe nesta ordem e termine cada camada em toda a tela antes da próxima: estrutura e espaçamento, cor, tipografia, componentes, estados, texto, visuais, movimento. Use `references/components.md` e `references/layouts.md`.
7. **Verificar.** Execute `node scripts/verify.mjs <caminho>` e corrija tudo o que ele apontar. Depois renderize com `node scripts/shoot.mjs <arquivo>` (ou qualquer navegador) com 1440, 768 e 390 pixels de largura e olhe cada imagem. O verificador não enxerga estas coisas, então procure-as a olho:
   - conteúdo cortado em uma borda, ou uma linha de texto meio visível
   - um bloco sozinho, com espaço vazio ao redor
   - uma faixa vazia mais alta que o espaçamento entre seções
   - os dois temas, quando a página define dois
   - títulos que parecem finos, ou texto que parece apertado

   Para uma página de tela única que preenche a altura da viewport, passe alturas curtas, por exemplo `--heights=900,844`, porque a captura alta padrão estica uma página assim até virar uma enorme e vazia.

   Corrija o que você vir. Meça texto sobre imagens e formas, faixas vazias e a paleta com `scripts/probe.mjs`. Depois julgue a renderização contra o padrão de qualidade em `references/critique.md` (a rubrica de seis pontos, a barreira para o nível de ambição, até duas rodadas de correções na profundidade estúdio). Termine com `references/accessibility.md` como última barreira.
8. **Relatar.** Entregue o cartão de direção, o que mudou por camada, o resultado da verificação e o que você não conseguiu checar.

Faça uma pergunta ao usuário somente quando a resposta mudar o design. Reúna as perguntas em uma única mensagem e ofereça uma resposta sugerida para cada uma.

## Quais referências ler

Leia um arquivo uma vez, quando a etapa dele começar. Não leia todos de antemão.

| Etapa | Arquivo |
| --- | --- |
| Intake e briefing | `references/intake.md` |
| Referências fornecidas pelo usuário | `references/references.md` |
| Auditoria | `references/audit.md` |
| Conceito e plano | `references/concept.md` |
| Direção | `references/direction.md` |
| Sistema e construção | `references/foundations.md` |
| Componentes e estados | `references/components.md` |
| Composição da página | `references/layouts.md` |
| Texto | `references/copy.md` |
| Imagens e ícones | `references/visuals.md`, e `references/imagery.md` para a escada de fontes, briefs de arte, desenho em código e texto sobre imagens |
| O tipo de coisa que está sendo construída | Um arquivo de `references/playbooks/`: `landing`, `app-dashboard`, `auth-onboarding`, `ecommerce`, `portfolio-editorial`, `docs-blog`, `mobile-app` ou `local-business`. Leia na etapa de conceito e de novo nas verificações |
| Stack e ferramentas | `references/stacks/detect.md`, depois o arquivo de stack correspondente, depois `stacks/tokens-formats.md` ao escrever os tokens |
| Justificar uma escolha ou encontrar um problema | `references/methods.md` |
| Crítica e o padrão de qualidade | `references/critique.md` |
| Barreira final | `references/accessibility.md` |

## Regras inegociáveis

- Decida antes de desenhar. Nenhum código é escrito antes de o cartão de direção ser aprovado, a menos que o usuário tenha dispensado essa etapa.
- Somente tokens. Toda cor, tamanho, espaço, raio, sombra e duração vem do arquivo de tokens.
- Use a stack do projeto. Construa no framework, no método de estilização e na biblioteca de componentes dele, aplique o tema à biblioteca em vez de sobrescrevê-la e não adicione nenhum framework ou dependência sem perguntar.
- Preserve o que é real. Cores de marca, logotipos, fatos e a função do produto sempre permanecem, e uma cor de marca é uma âncora, não uma sugestão. Conteúdo, funcionalidades, ordem das seções e fluxo existentes permanecem na ambição 1. Na ambição 2, o objetivo e os fatos permanecem. Na ambição 3, apenas o produto e a função permanecem.
- Um único destaque, usado com intenção. A riqueza visual vai para um ou dois momentos que importam, nunca para o cromo da interface.
- Todo elemento interativo tem todos os seus estados: padrão, hover, focus-visible, active, disabled. Toda visualização de dados tem os estados vazio, carregando e erro.
- Conteúdo real. Nada de lorem ipsum, `[X]`, `123.456`. Se os dados forem inventados, deixe-os plausíveis e diga isso no relatório.
- Não troque uma tendência por outra. Remover gradientes roxos e acrescentar vidro ou neon é o mesmo defeito.
- Não invente funcionalidades, afirmações ou depoimentos.
- Diga o que você não verificou. Nunca relate uma checagem que você não executou.

## Formato do relatório

```
Modo: Criar | Redesenhar | Reparar      Nível: L0 a L3      Ambição: 1 a 3      Profundidade: rápida | padrão | estúdio
Supostos: <cada palpite feito sem perguntar>
Direção: <o cartão, cinco linhas>
Alterado: <uma linha por camada>
Verificação: <resultado do verify.mjs, checagens de viewport>
Crítica: <rodadas, as seis notas, a barreira, o que continua fraco>
Não verificado: <lista honesta>
```

## Com o RoundTable

Se o projeto usa o RoundTable, a âncora de design do projeto vale mais que qualquer escolha desta skill. Siga o fluxo de pergunta, plano, um passo e equilíbrio, e ofereça registrar os tokens aprovados na memória somente depois que o usuário concordar.
