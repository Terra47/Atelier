# Atelier

[English](README.md) · Português · [Español](README.es.md)

O Atelier é uma skill de agente que ensina um assistente de IA a projetar e construir front-ends do jeito que um estúdio de design faz: fazer as perguntas certas, auditar o que já existe, escolher uma ideia antes de um estilo, registrar o design como tokens, construir apenas a partir desses tokens e avaliar o resultado renderizado segundo um padrão de qualidade. Funciona para uma interface nova, para um redesign e para consertar uma interface que parece gerada por IA.

São apenas markdown e cinco pequenos scripts Node. Você pode ler cada regra que a IA segue e alterar qualquer uma delas.

**Nesta página:** [Por que](#por-que) · [Antes e depois](#antes-e-depois) · [Como funciona](#como-funciona) · [Instalação](#instalacao) · [Uso](#uso) · [O que há dentro](#o-que-ha-dentro) · [Resultados](#resultados) · [Limites](#limites) · [Idiomas](#idiomas) · [Funciona com o RoundTable](#funciona-com-o-roundtable) · [Como contribuir](#como-contribuir) · [Licença](#licenca)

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

A mesma landing page gerada (à esquerda), redesenhada a partir do prompt "deixe profissional" sem o Atelier (no meio) e com ele (à direita).

| Antes | Sem o Atelier | Com o Atelier |
| --- | --- | --- |
| <img src="docs/images/flowai-before-desktop.png" alt="Uma landing page com texto em gradiente, botões brilhantes, emoji e texto exagerado"> | <img src="docs/images/flowai-without-desktop.png" alt="A mesma página reestilizada, mas ainda com o título exagerado, texto em gradiente e lorem ipsum"> | <img src="docs/images/flowai-with-desktop.png" alt="Uma página redesenhada com um novo título, superfícies planas e uma prévia do produto construída em código"> |

Sem o Atelier, o agente reestilizou a página e deixou os problemas que eram o alvo da tarefa: o título exagerado, o texto em gradiente, "Trusted by 10,000+ teams" e o lorem ipsum. Com ele, o texto foi reescrito, a imagem quebrada foi substituída por uma prévia desenhada em código e nada foi inventado sem um rótulo. Esta é uma execução em uma página. Veja [Resultados](#resultados) para todas elas e para o custo.

## Como funciona

Três modos, um só fluxo.

| Modo | Quando | Resultado |
| --- | --- | --- |
| **Criar** | Ainda não existe interface | Um novo design system e as telas construídas sobre ele |
| **Redesenhar** | Existe uma interface e o usuário quer um novo visual | Um novo sistema visual, até onde a ambição escolhida permitir |
| **Reparar** | Existe uma interface, mas ela parece gerada por IA | Apenas os defeitos encontrados na auditoria são corrigidos |

A ambição decide o que permanece: **1 Polir** mantém estrutura, conteúdo e fluxo. **2 Retrabalhar** mantém o objetivo e os fatos. **3 Reinventar** mantém apenas o produto e a tarefa.

1. **Entrada.** Classifique o prompt de L0 (vazio) a L3 (rico), faça primeiro a pergunta de ambição, faça mais algumas perguntas com uma sugestão de resposta cada e escreva um briefing com cada suposição marcada. As referências que o usuário fornece (imagens, links, pares de antes e depois) são lidas e transformadas em uma ficha de referências e uma lista de movimentos, nunca copiadas.
2. **Auditoria** de qualquer interface existente, ou de uma página no ar depois de um snapshot: defeitos, experiência e estrutura, estratégia e conteúdo, com nota por dimensão, um mapa de oportunidades e uma ambição recomendada.
3. **Conceito e plano.** Pense na ordem tarefa, mínimo, momento, linha, mundo, estrutura. Um conceito e sua alternativa descartada, ou três diferentes na profundidade Estúdio. Escolha por critérios, defina uma família de estilo, a stack e os métodos de design, e escreva um plano de 15 itens, incluindo o que é preciso de você. Um playbook do domínio (landing, app, cadastro, loja, portfólio, docs, app mobile, negócio local) fornece a anatomia, os padrões e os erros mais comuns.
4. **Cartão de direção e, depois, tokens.** Caráter, dials, paleta, tipografia, um detalhe de assinatura, escritos em um único arquivo de tokens no formato que a stack já usa.
5. **Construção** camada por camada, com todos os estados e a política de imagens (seu material primeiro, desenhado em código quando não houver mais nada à mão).
6. **Verificação e crítica.** O verificador, a renderização em 1440, 768 e 390, medições de contraste sobre imagens, faixas vazias e paleta, a rubrica de seis critérios e até duas rodadas de correções.
7. **Relatório** com as notas, o que foi assumido e o que não foi verificado.

A profundidade ajusta o trabalho: **Rápido** para uma tarefa pequena, **Padrão** por omissão, **Estúdio** para ambição ousada, várias páginas ou referências ricas. O Estúdio é o mais caro, e a skill avisa antes de escolhê-lo.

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

Opções: idioma `en`, `pt-br` ou `es`. Escopo `project` (padrão) ou `user`. Ferramenta `claude` (padrão, grava em `.claude/skills/atelier`), `agents` (grava em `.agents/skills/atelier`, lido pelo Codex e por outros agentes que usam essa pasta) ou `all`. Adicione a flag de simulação para ver o que aconteceria.

**Manualmente:** copie `en/SKILL.md` e `en/references/` junto com a pasta `scripts/` para uma pasta chamada `atelier` dentro da pasta de skills da sua ferramenta. Para uma ferramenta de chat sem pasta de skills, cole o `SKILL.md` na conversa e anexe as referências de que precisar.

O Claude Code é a ferramenta usada nos testes. Espera-se que outros agentes funcionem, porque a skill é markdown puro no formato Agent Skills, mas eles não foram testados. Os scripts de captura de tela precisam do Microsoft Edge ou do Google Chrome instalado.

## Uso

Peça com suas próprias palavras ou cite a skill. Quanto mais rico o pedido, melhor o resultado: diga para quem é, a sensação desejada, as cores e fontes da marca, os fatos a usar e o que você gosta em outros produtos.

```
Build a landing page for my uptime monitor. Use atelier.
Redesign this dashboard so it stops looking generated. I want it at studio level.
Audit https://example.com and tell me how far a redesign should go.
Fix what looks AI-made in this React component, keep the rest.
```

O agente mostra as perguntas, a auditoria e o plano antes de construir, para que você possa orientar cedo. Se a tela já estiver boa, ele avisa e para.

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

Cinquenta e uma execuções de teste feitas por agentes novos (Claude Sonnet) ao longo de onze rodadas, salvas em [`tests/results`](tests/results), cada uma com seus números e capturas de tela. As tarefas incluíram landing pages, telas de app, cadastro, um redesign e o reparo de uma página gerada, projetos em React com Tailwind, Vue, Svelte e Bootstrap, auditorias de uma página fraca, de um site no ar e de uma página boa, planos de conceito, um ciclo de crítica e um benchmark de nove páginas construídas com a skill e três sem ela.

| O que foi medido | Resultado |
| --- | --- |
| Verificador | Todas as páginas construídas com a skill passam no `verify.mjs`. Das páginas construídas sem ela, nenhuma passou nas quatro primeiras rodadas (0 de 8), e nenhuma no benchmark (0 de 3, com 9 a 31 achados P1 cada) |
| Conteúdo inventado | Sem a skill, uma execução inventou um depoimento com nome, estatísticas e três preços, e duas mantiveram "Trusted by 10,000+", exageros e lorem ipsum. Com ela, os fatos ausentes viraram placeholders rotulados, e os dados de exemplo foram rotulados como exemplo |
| Ambição | A mesma skill produziu um cadastro de nove campos quando instruída a manter a estrutura e um de três opções quando pôde repensá-la. A instrução pesou mais do que a skill |
| Riqueza do prompt | Com a skill, três produtos tiveram em média 9,0, 10,0 e 11,0 de 12 para um prompt simples, um médio e um completo |
| Skill contra nenhuma skill | No prompt completo, a skill obteve 11,0 contra 10,3 de 12, um ganho pequeno, e usou 81 por cento mais tokens (cerca de 130.000 contra 72.000) |
| Auditoria | Em um cadastro fraco, em um site no ar e em uma página boa, recomendou ambição 2, 1 e 1, disse para não reinventar o site no ar e encontrou problemas reais na página boa que o verificador não detectou |
| Crítica | Em três páginas construídas, corrigiu um título ilegível e uma imagem quebrada, e parou na página que já passava. Uma rodada de crítica custa cerca de 85.000 a 93.000 tokens |
| Conceito e plano | Um plano e uma construção em profundidade Estúdio custaram 178.000 tokens, 86 por cento a mais do que a melhor execução de uma rodada anterior, com a mesma nota na rubrica e um resultado visual mais forte |
| Playbooks | Um playbook deixou o plano mais completo e específico para o domínio por cerca de 10 por cento a mais de tokens, com a mesma ideia central do plano sem ele |
| Custo | Nos oito primeiros pares, a skill usou de 14 a 56 por cento mais tokens, cerca de 35 por cento em média, e levou de 2 a 12 vezes mais tempo |

Os detalhes estão em [`tests/results/RESULTS-final.md`](tests/results/RESULTS-final.md) e em um arquivo por rodada ao lado dele, incluindo [o benchmark](tests/results/RESULTS-r11-benchmark.md).

## Limites

Leia isto antes de confiar nos números.

- Uma execução por célula, um modelo, um punhado de produtos. Isso mostra uma direção, não um resultado estatístico.
- Os agentes com a skill rodaram o verificador e se avaliaram pela rubrica, então essas colunas os favorecem por construção. A minha própria avaliação foi a de um único revisor, e no benchmark eu conseguia distinguir as condições pelo estilo, então ela não foi realmente cega. Trate meio ponto como ruído.
- Olhei as primeiras telas das páginas, não as seções mais abaixo nem todos os estados.
- **A skill não é mais barata do que um prompt simples.** Ela troca tokens e tempo por confiabilidade: menos defeitos, nenhum fato inventado, um plano declarado, um resultado medido. Em um prompt rico, o ganho visual sobre não usar a skill foi pequeno no benchmark.
- Ela pode deixar uma página mais limpa e mais simples. Não garante um resultado marcante, e um prompt vazio não chega ao topo, porque a skill precisa adivinhar.
- Nada nestes testes teve fotografia real. As imagens foram desenhadas em código ou deixadas como espaços rotulados.
- A skill reescreve o texto que considera defeituoso (exageros, afirmações não verificáveis, placeholders) e lista cada mudança. Ela pode alterar um título que você queria manter, então leia o relatório.
- Os arquivos para Next.js, Nuxt, SvelteKit, shadcn/ui, MUI, Chakra, Mantine, Ant Design, Angular e as stacks renderizadas no servidor foram escritos a partir do conhecimento dessas APIs e não foram executados em projetos reais. Detalhes de versão podem estar desatualizados.
- O verificador e o probe não substituem o olhar humano. O probe teve uma falha falsa em bordas suaves de letras, que foi encontrada nos testes e corrigida, e a largura de 768 px e os estados interativos raramente foram renderizados.
- Não testado: outras ferramentas de IA além do Claude Code, dispositivos reais, leitores de tela reais.

## Idiomas

A skill está completa em inglês, português do Brasil e espanhol. A pasta indica o idioma, os nomes dos arquivos continuam em inglês, e o agente responde no idioma do seu pedido. Os arquivos em inglês são a fonte. Se as traduções divergirem, confie no inglês.

## Funciona com o RoundTable

O [RoundTable](https://github.com/Terra47/RoundTable) é um conjunto separado de regras para trabalhar de forma ordenada com um assistente de IA. Eles são independentes e se encaixam: se um projeto usa o RoundTable, sua âncora de design (cores, identidade, sensação geral) prevalece sobre qualquer escolha desta skill, e o Atelier segue o fluxo dele de perguntar, planejar, dar um passo e relatar.

## Como contribuir

Issues e pull requests são bem-vindos. Leia primeiro o [CONTRIBUTING.md](CONTRIBUTING.md). A contribuição mais útil é um relatório de teste: execute uma tarefa com e sem a skill e compartilhe os números, seguindo o [docs/protocol.md](docs/protocol.md).

## Licença

Criado por Terra47. Conteúdo aberto sob [CC BY-NC 4.0](LICENSE). Você pode usar, copiar e adaptar, desde que credite Terra47 e não use comercialmente nem venda o material ou seus derivados. Vale o texto completo do arquivo `LICENSE`, que abrange os arquivos da skill e os scripts. Como a licença restringe o uso comercial, ela não atende à definição técnica de código aberto da OSI, e é por isso que este README diz conteúdo aberto.
