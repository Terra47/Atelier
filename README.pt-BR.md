# Atelier

[English](README.md) · Português · [Español](README.es.md)

O Atelier é uma skill de agente que ensina um assistente de IA a projetar e construir front-ends do jeito que um estúdio de design faz: fazer as perguntas certas, auditar o que já existe, escolher uma ideia antes de um estilo, registrar o design como tokens, construir apenas a partir desses tokens e avaliar o resultado renderizado segundo um padrão de qualidade. Funciona para uma interface nova, para um redesign e para consertar uma interface que parece gerada por IA.

São apenas markdown e cinco pequenos scripts Node. Você pode ler cada regra que a IA segue e alterar qualquer uma delas.

**Nesta página:** [Por que](#por-que) · [Antes e depois](#antes-e-depois) · [Como funciona](#como-funciona) · [Instalação](#instalacao) · [Uso e prompts](#uso-e-como-escrever-um-bom-prompt) · [O que há dentro](#o-que-ha-dentro) · [Resultados](#resultados) · [Limites](#limites) · [Idiomas](#idiomas) · [Funciona com o RoundTable](#funciona-com-o-roundtable) · [Como contribuir](#como-contribuir) · [Licença](#licenca)

## Por que

Peça a uma IA uma landing page e você recebe sempre a mesma página: gradiente roxo, brilho, emoji no lugar de ícones, "Supercharge your workflow", lorem ipsum, três botões iguais e espaçamentos que são o que o modelo digitou naquele dia. E se você pedir para "deixar profissional", ela reestiliza a mesma estrutura e mantém os mesmos problemas.

Duas causas apareceram nos testes. O assistente preenche toda lacuna com padrões, e mantém a estrutura de tudo o que recebe, a menos que alguém diga até onde pode ir. O Atelier resolve as duas:

- **Pergunta até onde ir.** Polir o que existe, retrabalhar a composição ou reinventar a partir da tarefa. A mesma skill produziu um cadastro de nove campos quando foi instruída a manter a estrutura e um de três opções quando pôde repensá-la.
- **Audita antes de editar,** em três camadas: defeitos, experiência e estrutura, estratégia e conteúdo. Recomenda um nível de ambição e avisa quando uma página já está boa.
- **Decide antes de desenhar.** Três conceitos diferentes, uma escolha com justificativas, uma família de estilo, uma stack e um plano que você aprova.
- **Tokens primeiro, todos os estados, uma verificação e não uma impressão.** Um arquivo de tokens, estados de hover, foco, vazio, carregamento e erro, e scripts que medem o resultado.
- **Sua stack, não a nossa.** Detecta Tailwind, React, Vue, Svelte, Astro, Angular, bibliotecas de componentes, templates renderizados no servidor e CSS puro, e constrói com o que o projeto já usa.
- **Avalia o próprio resultado.** Uma rubrica de seis critérios, um limiar por nível de ambição e até duas rodadas de correções, com medições feitas a partir da captura de tela.

## Antes e depois

A mesma landing page gerada (à esquerda), redesenhada a partir do prompt "make it professional" sem o Atelier (no meio) e com ele (à direita).

| Antes | Sem o Atelier | Com o Atelier |
| --- | --- | --- |
| <img src="docs/images/flowai-before-desktop.png" alt="Uma landing page com texto em gradiente, botões brilhantes, emoji e texto exagerado"> | <img src="docs/images/flowai-without-desktop.png" alt="A mesma página reestilizada, mas ainda com o título exagerado, texto em gradiente e lorem ipsum"> | <img src="docs/images/flowai-with-desktop.png" alt="Uma página redesenhada com um novo título, superfícies planas e uma prévia do produto construída em código"> |

Sem o Atelier, o agente reestilizou a página e deixou os problemas que eram o objetivo da tarefa: o título exagerado, o texto em gradiente, "Trusted by 10,000+ teams" e o lorem ipsum. Com ele, o texto foi reescrito, a imagem quebrada foi substituída por uma prévia desenhada em código e nada foi inventado sem identificação. Esta é uma execução em uma página. Veja [Resultados](#resultados) para todas elas e para o custo.

### Mesma skill, instrução diferente

Uma tela de cadastro com nove campos (à esquerda). A skill é a mesma nas outras três. O que mudou foi a frase que disse até onde ela podia ir.

| A original | "Keep the sections and the content" | "You may rethink what it asks for" | Conceito escolhido, plano aprovado, depois construída |
| --- | --- | --- | --- |
| <img src="docs/images/wayfare-1-original.png" width="190" alt="Um formulário de cadastro com nove campos, texto minúsculo e três botões coloridos de redes sociais"> | <img src="docs/images/wayfare-2-keep.png" width="190" alt="O mesmo formulário de nove campos, mais limpo, com a mesma estrutura"> | <img src="docs/images/wayfare-3-rethink.png" width="190" alt="Um cadastro com dois campos, com Google e Apple primeiro e um título sobre a viagem"> | <img src="docs/images/wayfare-4-stamp.png" width="190" alt="Um carimbo de passaporte desenhado em código sobre um fundo teal chapado, um título e três opções de cadastro em uma folha"> |

As palavras "mantenha as seções e o conteúdo" travaram o resultado em Polir: um formulário mais bonito, os mesmos nove campos. Permitir um novo olhar gerou uma tela que pede dois campos. A última passou pela etapa de conceito: três conceitos diferentes, um escolhido com justificativas, um plano aprovado e só então a construção.

<details>
<summary>Os prompts, palavra por palavra</summary>

Manter a estrutura:

> Redesign it so it looks professional and polished. Keep the product, the sections and what the content says.

Pode repensar:

> Redesign it to the quality of a top design studio's work, so that a person would say it was designed with a point of view. You may rethink the screen: what it asks for, in which order, how it is worded and how it is composed. Only two things must stay: the product (a travel app) and the job (a person can create an account, with Google, Apple or email).

A última rodou em profundidade Estúdio, com a marca (teal, Fraunces, Figtree), o clima (seguro, aventureiro, calmo), a regra de imagens (desenhadas em código) e uma lista curta de movimentos extraídos de um antes e depois fornecido pelo usuário. O texto completo está no [guia de prompts](docs/prompting-guide.pt-BR.md#8-prompts-usados-nos-testes) e em `tests/results/r8`.

</details>

### O mesmo prompt, sem e com o Atelier

Três produtos novos, cada um com o mesmo prompt completo (marca, fatos, voz, referências). Desktop nos dois primeiros, um celular no terceiro.

| Sem o Atelier | Com o Atelier |
| --- | --- |
| <img src="docs/images/parcel-without.png" width="430" alt="Landing page da Parcel sem a skill: um hero grande com tabela, rótulos azuis em maiúsculas"> | <img src="docs/images/parcel-with.png" width="430" alt="Landing page da Parcel com a skill: um título com serifa e uma lista de encomendas com o e-mail que cada uma dispara"> |
| <img src="docs/images/verde-without.png" width="430" alt="Página de produto da Verde sem a skill: tipografia muito fina, um espaço de foto hachurado"> | <img src="docs/images/verde-with.png" width="430" alt="Página de produto da Verde com a skill: um fundo verde-oliva, uma garrafa desenhada, um título grande e números"> |

| Sem o Atelier | Com o Atelier |
| --- | --- |
| <img src="docs/images/lap-without.png" width="230" alt="Contador de voltas de natação sem a skill"> | <img src="docs/images/lap-with.png" width="230" alt="Contador de voltas de natação com a skill: um número de voltas enorme e um único botão azul de toque"> |

Nessas primeiras telas, a diferença é pequena na página da Parcel e maior na da Verde. O que fica claro nos números é a confiabilidade: toda página construída com a skill passa no verificador, e nenhuma das três sem ela passa. O benchmark traz as notas e o custo.

<details>
<summary>O prompt completo usado para a Parcel</summary>

> Create a landing page for Parcel, a tool that tracks packages for small online shops. It is for shop owners who ship 20 to 200 parcels a week and get the same 'where is my order?' emails every day. Parcel connects to the carriers, shows every parcel's status in one list, and emails the customer when it ships, is delayed or is delivered. Sections: hero, how it works, features, pricing, FAQ, final call to action. Plans: Solo $12 per month up to 100 parcels; Shop $29 per month up to 500 parcels; Studio $59 per month up to 2,000 parcels. Tone: reassuring and plain. Brand: the name Parcel and the blue #1F4FD8, keep both. Fonts: Instrument Sans for the interface and Instrument Serif for headlines. Voice: dry, specific, a little wry, no exclamation marks. Facts to use, and nothing else: it supports DHL, UPS, FedEx, USPS, Royal Mail and 35 more carriers; customer emails go out in 8 languages; 14-day free trial, no card needed; shipment data is kept 12 months. Imagery: draw it in code, no photos. Stack: plain HTML, CSS and a little JavaScript in one file. References: the calm density and quiet color of Linear's marketing pages, the clear data tables of Stripe's dashboard, and the serif headlines of Basecamp's site. Learn the principles, do not copy. I want it to look like a design studio made it.

</details>

### Uma rodada de crítica

Uma página construída sem a skill, com o título colocado sobre as colinas escuras, onde mal dava para lê-lo (à esquerda). A etapa de crítica deu nota 8 de 12, depois moveu o título para o céu claro, corrigiu o que o verificador apontou e deu nota 11 de 12 (à direita), mantendo a ideia.

| Antes da crítica | Depois de duas rodadas |
| --- | --- |
| <img src="docs/images/critique-before.png" width="230" alt="Uma página de cadastro cujo título fica sobre colinas escuras e é difícil de ler"> | <img src="docs/images/critique-after.png" width="230" alt="A mesma página com o título sobre o céu claro e um layout limpo"> |

Mais exemplos, cada um com seu prompt e seus números, estão em [`tests/results`](tests/results) e no [guia de prompts](docs/prompting-guide.pt-BR.md).


## Como funciona

Três modos, um só fluxo.

| Modo | Quando | Resultado |
| --- | --- | --- |
| **Create** | Ainda não existe interface | Um novo sistema de design e as telas construídas sobre ele |
| **Redesign** | Existe uma interface e o usuário quer um novo visual | Um novo sistema visual, até onde a ambição escolhida permitir |
| **Repair** | Existe uma interface, mas ela parece gerada | Apenas os defeitos encontrados na auditoria são corrigidos |

A ambição decide o que permanece: **1 Polir** mantém estrutura, conteúdo e fluxo. **2 Retrabalhar** mantém o objetivo e os fatos. **3 Reinventar** mantém apenas o produto e a tarefa.

1. **Intake.** Classifique o prompt de L0 (vazio) a L3 (rico), faça primeiro a pergunta de ambição, faça mais algumas perguntas com uma resposta sugerida para cada uma e escreva um brief com cada suposição marcada. As referências que o usuário fornece (imagens, links, pares de antes e depois) são lidas em uma folha de referências e em uma lista de movimentos, nunca copiadas.
2. **Auditoria** de qualquer interface existente, ou de uma página no ar depois de um snapshot: defeitos, experiência e estrutura, estratégia e conteúdo, com nota por dimensão, um mapa de oportunidades e uma ambição recomendada.
3. **Conceito e plano.** Pense na ordem tarefa, mínimo, momento, linha, mundo, estrutura. Um conceito e sua alternativa descartada, ou três diferentes em profundidade Estúdio. Escolha por critérios, defina uma família de estilo, a stack e os métodos de design, e escreva um plano de 15 itens, incluindo o que é necessário de você. Um playbook do domínio (landing, app, cadastro, loja, portfólio, docs, app mobile, negócio local) fornece a anatomia, os padrões e os erros mais comuns.
4. **Cartão de direção, depois tokens.** Caráter, ajustes, paleta, tipografia, um detalhe marcante, escritos em um único arquivo de tokens no formato que a stack já usa.
5. **Construção** camada por camada, com todos os estados e a política de imagens (primeiro o seu material, desenhado em código quando não houver mais nada em mãos).
6. **Verificação e crítica.** O verificador, a renderização em 1440, 768 e 390, medições de contraste sobre imagens, faixas vazias e paleta, a rubrica de seis critérios e até duas rodadas de correções.
7. **Relatório** com as notas, o que foi presumido e o que não foi verificado.

A profundidade dimensiona o trabalho: **Rápido** para um trabalho pequeno, **Padrão** por omissão, **Estúdio** para ambição ousada, várias páginas ou referências ricas. O Estúdio é o mais caro, e a skill avisa antes de escolhê-lo.

## Instalação

Você precisa do Node 18 ou mais recente para os scripts. O instalador não usa rede e nunca sobrescreve uma instalação existente, a menos que você passe a flag de força.

**Windows (PowerShell)**

```powershell
git clone https://github.com/Terra47/Atelier.git
cd Atelier
.\install.ps1 -Target C:\projects\my-app -Lang en
```

**macOS, Linux, Git Bash**

```bash
git clone https://github.com/Terra47/Atelier.git
cd Atelier
./install.sh --target ~/projects/my-app --lang en
```

Opções: idioma `en`, `pt-br` ou `es`. Escopo `project` (padrão) ou `user`. Ferramenta `claude` (padrão, grava em `.claude/skills/atelier`), `agents` (grava em `.agents/skills/atelier`, lida pelo Codex e por outros agentes que usam essa pasta) ou `all`. Adicione a flag de simulação (dry-run) para ver o que aconteceria.

**Manualmente:** copie `en/SKILL.md` e `en/references/`, mais a pasta `scripts/`, para uma pasta chamada `atelier` dentro da pasta de skills da sua ferramenta. Para uma ferramenta de chat sem pasta de skills, cole o `SKILL.md` na conversa e anexe as referências de que precisar.

O Claude Code é a ferramenta usada nos testes. Espera-se que outros agentes funcionem, porque a skill é markdown puro no formato Agent Skills, mas eles não foram testados. Os scripts de captura de tela precisam do Microsoft Edge ou do Google Chrome instalado.

## Uso e como escrever um bom prompt

Peça com as suas próprias palavras, ou cite a skill.

```
Build a landing page for my uptime monitor. Use atelier.
Redesign this dashboard so it stops looking generated. I want it at studio level.
Audit https://example.com and tell me how far a redesign should go.
Fix what looks AI-made in this React component, keep the rest.
```

O agente mostra as perguntas, a auditoria e o plano antes de construir, para que você possa orientá-lo cedo. Se a tela já estiver boa, ele diz isso e para. Responda "ok" para aceitar todas as respostas sugeridas.

**O prompt é a maior alavanca.** Com a skill, um prompt de uma frase, um prompt com o público e os fatos e um prompt completo com marca e referências tiraram, em média, 9,0, 10,0 e 11,0 de 12. Um prompt vazio gera uma página cuidadosa construída sobre suposições. Um prompt rico gera uma página distintiva. Diga o que você sabe, e diga o que não sabe.

| Nível | O que você fornece | O que você recebe |
| --- | --- | --- |
| Vazio | O produto e o tipo de página | Uma página cuidadosa, marcadores identificados para os fatos ausentes, até cinco perguntas |
| Básico | Mais para quem é, a tarefa e o tom | Uma boa página, duas ou três perguntas |
| Completo | Mais marca, fatos, voz, imagens, stack e até onde ela pode ir | Uma página distintiva, quase nenhuma pergunta |
| Rico | Mais referências e o que aprender de cada uma | O mesmo, com uma direção visual tirada do que você gosta |

Dez coisas que vale dizer: o produto e a tarefa em uma frase, quem usa e quando, **até onde a skill pode ir** (polir, retrabalhar ou reinventar), o clima em três palavras concretas (não "limpo" nem "moderno"), o que deve permanecer (nome, cores em hex, fontes), os fatos a usar e mais nenhum, a voz, de onde vêm as imagens, a stack e o idioma, e referências com o que aprender de cada uma.

| Em vez de | Diga |
| --- | --- |
| "Deixe profissional. Mantenha o conteúdo." | "Retrabalhe. Mantenha o objetivo e os fatos. Você pode mudar o layout e o texto, liste cada mudança." |
| "Como a Apple." | "Os números grandes e a interface discreta do app Fitness da Apple. Aprenda o princípio, não copie." |
| "Adicione uma imagem de destaque e depoimentos." | "Desenhe o hero em código. Deixe um espaço reservado para a citação de um cliente, eu envio uma real." |
| "Moderno e limpo." | "Neutros de papel quente, um único destaque em verde-oliva, títulos com serifa, espaço generoso." |

O **[guia de prompts](docs/prompting-guide.pt-BR.md)** traz a lista completa, as palavras que travam o resultado em Polir, como fornecer referências (um par de antes e depois é a melhor), modelos de preenchimento para uma página nova, um redesign, um reparo e uma auditoria, os prompts reais usados nos testes e uma tabela do que mudar quando o resultado não é o que você queria.

## O que há dentro

```
en/ pt-br/ es/
  SKILL.md                      workflow, ambition levels, quick sheet and hard rules
  references/
    intake.md  references.md  audit.md  concept.md  direction.md  critique.md
    foundations.md  components.md  layouts.md  copy.md  accessibility.md  methods.md
    visuals.md  imagery.md
    playbooks/                  landing, app-dashboard, auth-onboarding, ecommerce,
                                portfolio-editorial, docs-blog, mobile-app, local-business
    stacks/                     detect, tailwind, react-next, vue-nuxt, svelte-kit, astro, angular,
                                solid-qwik-lit, component-libraries, css-architecture,
                                server-rendered, tokens-formats
scripts/
  verify.mjs    static checker, 39 checks, no dependencies
  inspect.mjs   counts inputs, actions, type sizes, colors, spacing and states, and raises signals
  snapshot.mjs  saves a live page (with its CSS) and two screenshots
  shoot.mjs     desktop and mobile screenshots with headless Edge or Chrome
  probe.mjs     measures a screenshot: contrast over images, empty bands, palette
tests/          checker tests, fixtures, and every test run with its screenshots and results
docs/prompting-guide.md  how to write a prompt, with templates and the prompts used in the tests
docs/protocol.md  how the tests were run, so you can repeat them
```

```bash
node scripts/verify.mjs path/to/file-or-folder      # exit code 1 on any P0 or P1
node scripts/inspect.mjs path                       # structure and system signals
node scripts/snapshot.mjs https://example.com out   # needs the owner's consent
node scripts/shoot.mjs index.html                   # index-desktop.png and index-mobile.png
node scripts/probe.mjs contrast shot.png 24,120,340,80 "#ffffff"
npm test                                            # the scripts' own tests
```

## Resultados

Cinquenta e uma execuções de teste feitas por agentes novos (Claude Sonnet) ao longo de onze rodadas, salvas em [`tests/results`](tests/results), cada uma com seus números e capturas de tela. As tarefas cobriram landing pages, telas de app, cadastro, um redesign e um reparo de uma página gerada, projetos React com Tailwind, Vue, Svelte e Bootstrap, auditorias de uma página fraca, de um site no ar e de uma página boa, planos de conceito, um ciclo de crítica e um benchmark de nove páginas construídas com a skill e três sem ela.

| O que foi medido | Resultado |
| --- | --- |
| Verificador | Toda página construída com a skill passa no `verify.mjs`. Das páginas construídas sem ela, nenhuma passou nas quatro primeiras rodadas (0 de 8), e nenhuma no benchmark (0 de 3, com 9 a 31 achados P1 cada) |
| Conteúdo inventado | Sem a skill, uma execução inventou um depoimento com nome, estatísticas e três preços, e duas mantiveram "Trusted by 10,000+", exageros e lorem ipsum. Com ela, os fatos ausentes viraram marcadores identificados, e os dados de exemplo foram identificados como exemplo |
| Ambição | A mesma skill produziu um cadastro de nove campos quando foi instruída a manter a estrutura e um de três opções quando pôde repensá-la. A instrução importou mais que a skill |
| Riqueza do prompt | Com a skill, três produtos tiraram em média 9,0, 10,0 e 11,0 de 12 para um prompt simples, um médio e um completo |
| Skill contra nenhuma skill | No prompt completo, a skill tirou 11,0 contra 10,3 de 12, um ganho pequeno, e usou 81 por cento mais tokens (cerca de 130.000 contra 72.000) |
| Auditoria | Em um cadastro fraco, em um site no ar e em uma página boa, recomendou ambição 2, 1 e 1, disse para não reinventar o site no ar e encontrou problemas reais na página boa que o verificador não detectou |
| Crítica | Em três páginas construídas, corrigiu um título ilegível e uma imagem quebrada, e parou na página que já passava. Uma rodada de crítica custa cerca de 85.000 a 93.000 tokens |
| Conceito e plano | Um plano e uma construção em profundidade Estúdio custaram 178.000 tokens, 86 por cento a mais que a melhor execução de uma rodada anterior, para a mesma nota na rubrica e uma imagem mais forte |
| Playbooks | Um playbook deixou o plano mais completo e mais específico para o domínio por cerca de 10 por cento a mais de tokens, com a mesma ideia central do plano sem ele |
| Custo | Nos primeiros oito pares, a skill usou de 14 a 56 por cento mais tokens, cerca de 35 por cento em média, e levou de 2 a 12 vezes mais tempo |

Os detalhes estão em [`tests/results/RESULTS-final.md`](tests/results/RESULTS-final.md) e em um arquivo por rodada ao lado dele, incluindo [o benchmark](tests/results/RESULTS-r11-benchmark.md).

## Limites

Leia isto antes de confiar nos números.

- Uma execução por célula, um modelo, um punhado de produtos. Isso mostra uma direção, não um resultado estatístico.
- Os agentes com a skill rodaram o verificador e se avaliaram na rubrica, então essas colunas os favorecem por construção. A minha própria avaliação foi a de um só revisor e, no benchmark, eu conseguia distinguir as condições pelo estilo, então não foi realmente cega. Trate meio ponto como ruído.
- Olhei as primeiras telas das páginas, não as seções mais abaixo nem todos os estados.
- **A skill não é mais barata que um prompt simples.** Ela troca tokens e tempo por confiabilidade: menos defeitos, nenhum fato inventado, um plano declarado, um resultado medido. Em um prompt rico, o ganho visual dela sobre nenhuma skill foi pequeno no benchmark.
- Ela pode deixar uma página mais limpa e mais simples. Não garante um resultado marcante, e um prompt vazio não chega ao topo, porque a skill precisa adivinhar.
- Nada nestes testes teve fotografia real. As imagens foram desenhadas em código ou deixadas como espaços identificados.
- A skill reescreve o texto que considera defeituoso (exageros, afirmações não verificáveis, marcadores) e lista cada mudança. Ela pode alterar um título que você queria manter, então leia o relatório.
- Os arquivos para Next.js, Nuxt, SvelteKit, shadcn/ui, MUI, Chakra, Mantine, Ant Design, Angular e as stacks renderizadas no servidor foram escritos a partir do conhecimento dessas APIs e não foram executados em projetos reais. Detalhes de versão podem estar desatualizados.
- O verificador e o probe não substituem o olhar humano. O probe teve uma falha falsa em bordas suaves de letras, encontrada nos testes e corrigida, e a largura de 768 px e os estados interativos raramente foram renderizados.
- Não testado: outras ferramentas de IA além do Claude Code, dispositivos reais, leitores de tela reais.

## Idiomas

A skill está completa em inglês, português do Brasil e espanhol. O nome da pasta indica o idioma, os nomes dos arquivos permanecem em inglês, e o agente responde no idioma do seu pedido. Os arquivos em inglês são a fonte. Se as traduções divergirem, confie no inglês.

## Funciona com o RoundTable

O [RoundTable](https://github.com/Terra47/RoundTable) é um conjunto separado de regras para trabalhar de forma ordenada com um assistente de IA. Os dois são independentes e se encaixam: se um projeto usa o RoundTable, a sua âncora de design (cores, identidade, clima geral) vale mais que qualquer escolha desta skill, e o Atelier segue o fluxo dele: perguntar, planejar, um passo, relatar.

## Como contribuir

Issues e pull requests são bem-vindos. Leia primeiro o [CONTRIBUTING.md](CONTRIBUTING.md). A contribuição mais útil é um relatório de teste: execute uma tarefa com e sem a skill e compartilhe os números, seguindo o [docs/protocol.md](docs/protocol.md).

## Licença

Criado por Terra47. Conteúdo aberto sob [CC BY-NC 4.0](LICENSE). Você pode usar, copiar e adaptar, desde que credite Terra47 e não use comercialmente nem venda o material ou os derivados. Vale o texto completo do arquivo `LICENSE`, que cobre os arquivos da skill e os scripts. Como a licença restringe o uso comercial, ela não atende à definição técnica de código aberto da OSI, e é por isso que este README diz conteúdo aberto.
