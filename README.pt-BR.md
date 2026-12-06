# Atelier

[English](README.md) · Português · [Español](README.es.md)

**Uma skill de agente que faz uma IA projetar e construir front-ends como um estúdio de design.** Ela pergunta até onde ir, audita o que já existe, escolhe uma ideia antes de um estilo, registra o design como tokens, constrói a partir desses tokens e julga o próprio render contra um critério de qualidade. Serve para uma interface nova, um redesign e o reparo de interfaces que parecem geradas.

Markdown simples mais cinco pequenos scripts Node. Você pode ler todas as regras que a IA segue e alterar qualquer uma delas.

[Instalação](#instalacao) · [Como escrever um bom prompt](#como-escrever-um-bom-prompt) · [Exemplos](#exemplos) · [Como funciona](#como-funciona) · [O que há dentro](#o-que-ha-dentro) · [Resultados](#resultados) · [Limites](#limites) · [Licença](#licenca)

<table>
  <tr>
    <th width="33%">Página gerada</th>
    <th width="33%">Redesenhada sem o Atelier</th>
    <th width="33%">Redesenhada com o Atelier</th>
  </tr>
  <tr>
    <td><img src="docs/images/flowai-before-desktop.png" width="100%" alt="Uma landing page com texto em gradiente, botões brilhantes, emoji e texto exagerado"></td>
    <td><img src="docs/images/flowai-without-desktop.png" width="100%" alt="A mesma página com novo estilo, mas ainda com o título exagerado, o texto em gradiente e o lorem ipsum"></td>
    <td><img src="docs/images/flowai-with-desktop.png" width="100%" alt="Uma página redesenhada com um novo título, superfícies planas e uma prévia do produto construída em código"></td>
  </tr>
</table>

Mesma página, mesmo prompt ("deixe profissional"). Sem o Atelier, o agente só trocou o estilo e manteve os problemas que a tarefa pretendia resolver: o título exagerado, o texto em gradiente, "Trusted by 10,000+ teams" e o lorem ipsum. Com ele, o texto foi reescrito, a imagem quebrada virou uma prévia desenhada em código e nada foi inventado sem rótulo. Foi uma execução em uma página: veja [Resultados](#resultados) para todas elas e para o custo.

## Por quê

Peça a uma IA uma landing page e você recebe sempre a mesma página: gradiente roxo, brilho, emoji no lugar de ícones, "Supercharge your workflow", lorem ipsum, três botões iguais. Peça para "deixar profissional" e ela troca o estilo da mesma estrutura e mantém os mesmos problemas. O Atelier muda isso com um processo:

- **Pergunta até onde ir.** Polir o que existe, retrabalhar a composição ou reinventar a partir da tarefa.
- **Audita antes de editar,** em três camadas (defeitos, experiência e estrutura, estratégia e conteúdo), e avisa quando a página já está boa.
- **Decide antes de desenhar:** três conceitos diferentes, uma escolha justificada, uma família de estilo, uma stack e um plano que você aprova.
- **Tokens primeiro, todos os estados, uma verificação em vez de impressão.**
- **Sua stack, não a nossa:** Tailwind, React, Vue, Svelte, Astro, Angular, bibliotecas de componentes, templates renderizados no servidor, CSS puro.
- **Julga o próprio render** com uma rubrica de seis critérios e até duas rodadas de correção.

## Instalação

Você precisa do Node 18 ou mais recente para os scripts. Os scripts de captura de tela precisam do Microsoft Edge ou do Google Chrome. O instalador não usa a rede e nunca sobrescreve uma instalação existente, a menos que você passe a flag de forçar.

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

Opções: idioma `en`, `pt-br` ou `es`. Escopo `project` (padrão) ou `user`. Ferramenta `claude` (grava em `.claude/skills/atelier`), `agents` (grava em `.agents/skills/atelier`, lida pelo Codex e por outros agentes que usam essa pasta) ou `all`. Adicione a flag de simulação (dry-run) para ver o resultado antes.

Manualmente: copie `en/SKILL.md`, `en/references/` e `scripts/` para uma pasta chamada `atelier` dentro da pasta de skills da sua ferramenta. Para uma ferramenta de chat sem pasta de skills, cole o `SKILL.md` e anexe as referências de que precisar.

O Claude Code é a ferramenta usada nos testes. Outros agentes devem funcionar, porque a skill é markdown simples no formato Agent Skills, mas não foram testados.

## Como escrever um bom prompt

Peça com suas próprias palavras ou cite a skill:

```
Crie uma landing page para o meu monitor de uptime. Use o atelier.
Redesenhe este dashboard para que ele deixe de parecer gerado. Quero nível de estúdio.
Audite https://example.com e diga até onde um redesign deve ir.
Corrija o que parece feito por IA neste componente React, mantenha o resto.
```

O agente mostra as perguntas, a auditoria e o plano antes de construir. Se a tela já estiver boa, ele avisa e para. Responda "ok" para aceitar todas as respostas sugeridas.

**O prompt é a maior alavanca.** Com a skill, um prompt de uma frase, um prompt com público e fatos e um prompt completo com marca e referências tiveram em média 9,0, 10,0 e 11,0 de 12.

| Nível | O que você fornece | O que você recebe |
| --- | --- | --- |
| Básico | O produto e o tipo de página | Uma página cuidadosa, marcadores para os fatos que faltam, até cinco perguntas |
| Intermediário | Mais para quem é, a tarefa e o tom | Uma boa página, duas ou três perguntas |
| Completo | Mais marca, fatos, voz, imagens, stack e até onde pode ir | Uma página com personalidade, quase sem perguntas |
| Rico | Mais referências e o que aprender com cada uma | O mesmo, com uma direção tirada do que você gosta |

**Dez coisas que valem a pena dizer:** o produto e a tarefa em uma frase, quem usa e quando, **até onde a skill pode ir** (polir, retrabalhar ou reinventar), a sensação em três palavras concretas, o que deve ficar (nome, cores em hex, fontes), os fatos a usar e nada além deles, a voz, de onde vêm as imagens, a stack e o idioma, e as referências com o que aprender de cada uma.

| Em vez de | Diga |
| --- | --- |
| "Deixe profissional. Mantenha o conteúdo." | "Retrabalhe. Mantenha o objetivo e os fatos. Você pode mudar o layout e o texto, liste cada mudança." |
| "Como a Apple." | "Os números grandes e a interface discreta do app Fitness da Apple. Aprenda o princípio, não copie." |
| "Adicione uma imagem de destaque e depoimentos." | "Desenhe o hero em código. Deixe um marcador para a fala de um cliente, eu envio uma real." |
| "Moderno e limpo." | "Neutros de papel quente, um acento oliva, títulos com serifa, bastante espaço." |

O **[guia de prompts](docs/prompting-guide.pt-BR.md)** traz a checklist completa, as palavras que travam um resultado em polir, como dar referências, modelos para preencher (página nova, redesign, reparo, auditoria), os prompts reais usados nos testes e uma tabela do que mudar quando o resultado não é o que você queria.

## Exemplos

### Mesma skill, instrução diferente

Uma tela de cadastro com nove campos. A skill é a mesma nos três resultados. O que mudou foi a frase que dizia até onde ela podia ir.

<table>
  <tr>
    <th width="25%">Original</th>
    <th width="25%">"Mantenha as seções e o conteúdo"</th>
    <th width="25%">"Você pode repensar o que ela pede"</th>
    <th width="25%">Conceito escolhido, plano aprovado, construído</th>
  </tr>
  <tr>
    <td><img src="docs/images/wayfare-1-original.png" width="100%" alt="Um formulário de cadastro com nove campos, texto minúsculo e três botões sociais coloridos"></td>
    <td><img src="docs/images/wayfare-2-keep.png" width="100%" alt="O mesmo formulário de nove campos, mais limpo, com a mesma estrutura"></td>
    <td><img src="docs/images/wayfare-3-rethink.png" width="100%" alt="Um cadastro de dois campos com Google e Apple primeiro e um título sobre a viagem"></td>
    <td><img src="docs/images/wayfare-4-stamp.png" width="100%" alt="Um carimbo de passaporte desenhado em código sobre um fundo plano verde-azulado, um título e três opções de cadastro em um painel"></td>
  </tr>
</table>

"Mantenha as seções e o conteúdo" travou o resultado em polir: um formulário mais bonito, os mesmos nove campos. Permitir repensar gerou uma tela que pede dois. A última passou pela etapa de conceito: três conceitos diferentes, um escolhido com justificativa, um plano aprovado e depois a construção.

<details>
<summary>Os prompts, palavra por palavra</summary>

Manter a estrutura:

> Redesign it so it looks professional and polished. Keep the product, the sections and what the content says.

Pode repensar:

> Redesign it to the quality of a top design studio's work, so that a person would say it was designed with a point of view. You may rethink the screen: what it asks for, in which order, how it is worded and how it is composed. Only two things must stay: the product (a travel app) and the job (a person can create an account, with Google, Apple or email).

O último foi executado em profundidade Estúdio, com a marca (verde-azulado, Fraunces, Figtree), a sensação (segura, aventureira, calma), a regra de imagens (desenhadas em código) e uma lista curta de movimentos tirados de um antes e depois fornecido pelo usuário. O texto completo está no [guia de prompts](docs/prompting-guide.pt-BR.md#8-prompts-usados-nos-testes) e em `tests/results/r8`.

</details>

### O mesmo prompt, sem e com o Atelier

Três produtos novos, cada um com o mesmo prompt completo (marca, fatos, voz, referências).

<table>
  <tr>
    <th width="50%">Sem o Atelier</th>
    <th width="50%">Com o Atelier</th>
  </tr>
  <tr>
    <td><img src="docs/images/parcel-without.png" width="100%" alt="Landing page do Parcel sem a skill: um hero grande com tabela e rótulos azuis em maiúsculas"></td>
    <td><img src="docs/images/parcel-with.png" width="100%" alt="Landing page do Parcel com a skill: um título com serifa e uma lista de encomendas com o e-mail que cada uma dispara"></td>
  </tr>
  <tr>
    <td><img src="docs/images/verde-without.png" width="100%" alt="Página de produto do Verde sem a skill: tipografia muito fina e um espaço de foto hachurado"></td>
    <td><img src="docs/images/verde-with.png" width="100%" alt="Página de produto do Verde com a skill: um fundo oliva, uma garrafa desenhada, um título grande e números"></td>
  </tr>
</table>

<table>
  <tr>
    <th width="25%">Lap, sem</th>
    <th width="25%">Lap, com</th>
    <th width="25%">Antes da crítica</th>
    <th width="25%">Depois da crítica</th>
  </tr>
  <tr>
    <td><img src="docs/images/lap-without.png" width="100%" alt="Contador de voltas de natação construído sem a skill"></td>
    <td><img src="docs/images/lap-with.png" width="100%" alt="Contador de voltas de natação construído com a skill: um número de volta enorme e um único botão azul de toque"></td>
    <td><img src="docs/images/critique-before.png" width="100%" alt="Uma página de cadastro cujo título fica sobre colinas escuras e é difícil de ler"></td>
    <td><img src="docs/images/critique-after.png" width="100%" alt="A mesma página com o título sobre o céu claro e um layout limpo"></td>
  </tr>
</table>

Nessas primeiras telas, a diferença é pequena na página do Parcel e maior na do Verde. O que fica claro nos números é a confiabilidade: toda página construída com a skill passa no verificador, e nenhuma das três sem ela passa. As duas imagens da direita mostram uma rodada de crítica: a página foi construída sem a skill, a etapa de crítica deu nota 8 de 12, moveu o título para o céu claro e corrigiu o que o verificador apontou, e depois deu nota 11 de 12.

<details>
<summary>O prompt completo usado no Parcel</summary>

> Create a landing page for Parcel, a tool that tracks packages for small online shops. It is for shop owners who ship 20 to 200 parcels a week and get the same 'where is my order?' emails every day. Parcel connects to the carriers, shows every parcel's status in one list, and emails the customer when it ships, is delayed or is delivered. Sections: hero, how it works, features, pricing, FAQ, final call to action. Plans: Solo $12 per month up to 100 parcels; Shop $29 per month up to 500 parcels; Studio $59 per month up to 2,000 parcels. Tone: reassuring and plain. Brand: the name Parcel and the blue #1F4FD8, keep both. Fonts: Instrument Sans for the interface and Instrument Serif for headlines. Voice: dry, specific, a little wry, no exclamation marks. Facts to use, and nothing else: it supports DHL, UPS, FedEx, USPS, Royal Mail and 35 more carriers; customer emails go out in 8 languages; 14-day free trial, no card needed; shipment data is kept 12 months. Imagery: draw it in code, no photos. Stack: plain HTML, CSS and a little JavaScript in one file. References: the calm density and quiet color of Linear's marketing pages, the clear data tables of Stripe's dashboard, and the serif headlines of Basecamp's site. Learn the principles, do not copy. I want it to look like a design studio made it.

</details>

Mais exemplos, cada um com seu prompt e seus números, estão em [`tests/results`](tests/results).

## Como funciona

Três modos, um fluxo.

| Modo | Quando | Resultado |
| --- | --- | --- |
| **Create** | Ainda não existe interface | Um novo sistema de design e as telas construídas sobre ele |
| **Redesign** | Existe uma interface e o usuário quer um novo visual | Um novo sistema visual, até onde a ambição escolhida permitir |
| **Repair** | Existe uma interface, mas ela parece gerada | Só os defeitos encontrados na auditoria são corrigidos |

A ambição define o que permanece: **1 Polir** mantém estrutura, conteúdo e fluxo. **2 Retrabalhar** mantém o objetivo e os fatos. **3 Reinventar** mantém apenas o produto e a tarefa. A profundidade dimensiona o trabalho: **Rápido**, **Padrão** (o padrão) ou **Estúdio**, que custa mais, e a skill avisa antes de escolhê-lo.

1. **Intake.** Avalie o prompt de L0 (básico) a L3 (rico), faça primeiro a pergunta de ambição, faça mais algumas perguntas, cada uma com uma resposta sugerida, e escreva um brief com cada suposição marcada. As referências (imagens, links, pares de antes e depois) são lidas em uma lista de movimentos, nunca copiadas.
2. **Auditoria** de qualquer interface existente ou página no ar: defeitos, experiência e estrutura, estratégia e conteúdo, com nota, um mapa de oportunidades e uma ambição recomendada.
3. **Conceito e plano.** Tarefa, mínimo, momento, linha, mundo, estrutura. Um conceito ou três diferentes. Uma família de estilo, a stack, os métodos de design e um plano de 15 itens que lista o que se precisa de você. Um playbook do domínio fornece a anatomia e os erros mais comuns.
4. **Cartão de direção e depois tokens,** no formato que a sua stack já usa.
5. **Construção** camada por camada, com todos os estados e uma política de imagens (primeiro o seu material, desenhado em código quando não houver mais nada à mão).
6. **Verificação e crítica:** o verificador, renders em 1440, 768 e 390, medições de contraste sobre imagens, faixas vazias e paleta, a rubrica de seis critérios e até duas rodadas de correção.
7. **Relatório** com as notas, as suposições e o que não foi verificado.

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
  verify.mjs    static checker, 39 checks
  inspect.mjs   counts inputs, actions, type sizes, colors, spacing and states
  snapshot.mjs  saves a live page (with its CSS) and two screenshots
  shoot.mjs     desktop and mobile screenshots with headless Edge or Chrome
  probe.mjs     measures a screenshot: contrast over images, empty bands, palette
tests/          checker tests, fixtures, and every test run with its screenshots and results
docs/           prompting guide, test protocol, README images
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

Cinquenta e uma execuções feitas por agentes novos (Claude Sonnet) ao longo de onze rodadas, salvas em [`tests/results`](tests/results) com números e capturas de tela. O método está em [`docs/protocol.md`](docs/protocol.md), para que você possa repeti-lo.

| O que foi medido | Resultado |
| --- | --- |
| Verificador | Toda página construída com a skill passa no `verify.mjs`. Das páginas construídas sem ela, nenhuma passou (0 de 8 nas quatro primeiras rodadas, 0 de 3 no benchmark, com 9 a 31 achados P1 cada) |
| Conteúdo inventado | Sem a skill, uma execução inventou um depoimento com nome, estatísticas e três preços, e duas mantiveram "Trusted by 10,000+", texto exagerado e lorem ipsum. Com ela, os fatos que faltavam viraram marcadores rotulados e os dados de exemplo foram rotulados |
| Ambição | A mesma skill produziu um cadastro de nove campos quando mandaram manter a estrutura e um de três opções quando permitiram repensar. A instrução pesou mais do que a skill |
| Riqueza do prompt | Com a skill, três produtos tiveram em média 9,0, 10,0 e 11,0 de 12 para um prompt simples, um médio e um completo |
| Skill contra sem skill | No prompt completo, 11,0 contra 10,3 de 12, um ganho pequeno, por 81 por cento a mais de tokens (cerca de 130.000 contra 72.000) |
| Auditoria | Em um cadastro fraco, um site no ar e uma página boa, ela recomendou ambição 2, 1 e 1, desaconselhou reinventar o site no ar e encontrou na página boa problemas reais que o verificador não viu |
| Crítica | Em três páginas construídas, corrigiu um título ilegível e uma imagem quebrada, e parou na página que já passava. Uma passada de crítica custa cerca de 85.000 a 93.000 tokens |
| Conceito e plano | Um plano e uma construção em profundidade Estúdio custaram 178.000 tokens, 86 por cento a mais que a melhor execução anterior, para a mesma nota na rubrica e uma imagem mais forte |
| Playbooks | Um playbook deixou o plano mais completo e específico do domínio por cerca de 10 por cento a mais de tokens, com a mesma ideia central |
| Custo | Nos oito primeiros pares, a skill usou de 14 a 56 por cento a mais de tokens, cerca de 35 por cento em média, e levou de 2 a 12 vezes mais tempo |

Detalhes: [`RESULTS-final.md`](tests/results/RESULTS-final.md), um arquivo por rodada ao lado dele, e [o benchmark](tests/results/RESULTS-r11-benchmark.md).

## Limites

Leia isto antes de confiar nos números.

- Uma execução por célula, um modelo, um punhado de produtos. Isto mostra uma direção, não um resultado estatístico.
- Os agentes com a skill rodaram o verificador e se avaliaram sozinhos, então essas colunas os favorecem. A minha própria avaliação foi a de um único revisor, e no benchmark eu conseguia distinguir as condições pelo estilo, então não foi realmente cega. Trate meio ponto como ruído. Olhei as primeiras telas das páginas, não todos os estados.
- **A skill não é mais barata do que um prompt simples.** Ela troca tokens e tempo por confiabilidade: menos defeitos, nenhum fato inventado, um plano declarado, um resultado medido. Com um prompt rico, o ganho visual dela sobre não usar a skill foi pequeno.
- Ela pode deixar uma página mais limpa e mais simples. Um prompt básico não chega ao topo, porque a skill precisa adivinhar. Nada nos testes teve fotografia real.
- Ela reescreve o texto que considera defeituoso (exagero, afirmações não verificáveis, marcadores) e lista cada mudança. Leia o relatório se você queria manter um título.
- Os arquivos de stack para Next.js, Nuxt, SvelteKit, shadcn/ui, MUI, Chakra, Mantine, Ant Design, Angular e as stacks renderizadas no servidor foram escritos a partir do conhecimento dessas APIs e não foram executados em projetos reais.
- O verificador e o probe não substituem olhar. Não testados: outras ferramentas de IA além do Claude Code, dispositivos reais, leitores de tela reais.

## Idiomas

Completo em inglês, português do Brasil e espanhol. A pasta indica o idioma, os nomes dos arquivos ficam em inglês e o agente responde no idioma do seu pedido. Se as traduções divergirem, confie no inglês.

## Funciona com o RoundTable

O [RoundTable](https://github.com/Terra47/RoundTable) é um conjunto de regras separado para trabalhar de forma organizada com um assistente de IA. Se um projeto o usa, a âncora de design dele (cores, identidade, sensação geral) vale mais do que qualquer escolha desta skill, e o Atelier segue o fluxo dele: perguntar, planejar, uma etapa por vez, relatar.

## Contribuir

Issues e pull requests são bem-vindos. Leia antes o [CONTRIBUTING.md](CONTRIBUTING.md). A contribuição mais útil é um relatório de teste: execute uma tarefa com e sem a skill e compartilhe os números, seguindo [docs/protocol.md](docs/protocol.md).

## Licença

Criado por Terra47. Conteúdo aberto sob [CC BY-NC 4.0](LICENSE). Você pode usar, copiar e adaptar, desde que dê crédito a Terra47 e não use comercialmente nem venda o material ou seus derivados. Vale o texto completo do arquivo `LICENSE`, que cobre os arquivos da skill e os scripts. Como a licença restringe o uso comercial, ela não atende à definição técnica de código aberto da OSI, e por isso este README diz conteúdo aberto.
