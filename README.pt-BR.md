# Atelier

[English](README.md) · Português · [Español](README.es.md)

Atelier é uma skill de agente que ensina um assistente de IA a construir front-ends como um estúdio de design: decidir o design primeiro, registrar a decisão como tokens, construir apenas a partir desses tokens e comprovar o resultado com uma verificação. Funciona para uma interface nova do zero, para um redesign e para consertar interfaces com cara de geradas por IA.

É só markdown mais dois pequenos scripts Node. Você pode ler todas as regras que a IA segue e alterar qualquer uma delas.

**Nesta página:** [Por que](#por-que) · [Antes e depois](#antes-e-depois) · [Como funciona](#como-funciona) · [Instalação](#instalacao) · [Uso](#uso) · [O que há dentro](#o-que-ha-dentro) · [Resultados](#resultados) · [Limites](#limites) · [Idiomas](#idiomas) · [Funciona com o RoundTable](#funciona-com-o-roundtable) · [Contribuindo](#contribuindo) · [Licença](#licenca)

## Por que

Peça a uma IA uma landing page e você recebe sempre a mesma página: gradiente roxo, brilho, emoji no lugar de ícones, "Supercharge your workflow", lorem ipsum, três botões iguais, espaçamentos que são o que o modelo digitou naquele dia. O modelo pode fazer melhor, mas nada no pedido diz a ele para decidir antes de desenhar, então ele preenche as lacunas com padrões.

O Atelier preenche essas lacunas com um processo:

- **Decidir antes de desenhar.** Um cartão de direção curto (produto, três adjetivos concretos, quatro dials, paleta, tipografia, um detalhe assinatura) que você aprova.
- **Tokens primeiro.** Espaçamento, cor, tipografia, raio, sombra e movimento ficam em um único lugar, e a construção lê apenas dele.
- **Todos os estados.** Hover, focus, active e disabled nos controles. Vazio, carregando e erro nas telas de dados.
- **Uma verificação, não uma impressão.** O `verify.mjs` aponta os sinais de interface gerada, e o agente examina uma captura de tela renderizada para ver o que um script não enxerga.
- **Sua stack, não a nossa.** Detecta Tailwind, React, Vue, Svelte, Astro, Angular, bibliotecas de componentes, templates renderizados no servidor e CSS puro, e constrói com o que o projeto já usa.

## Antes e depois

A mesma landing page gerada (esquerda), redesenhada a partir do prompt "make it professional" sem o Atelier (meio) e com ele (direita).

| Antes | Sem o Atelier | Com o Atelier |
| --- | --- | --- |
| <img src="docs/images/flowai-before-desktop.png" alt="Uma landing page com texto em gradiente, botões brilhantes, emoji e copy exagerada"> | <img src="docs/images/flowai-without-desktop.png" alt="A mesma página com novo estilo, mas ainda com o título exagerado, texto em gradiente e lorem ipsum"> | <img src="docs/images/flowai-with-desktop.png" alt="Uma página redesenhada com um novo título, superfícies planas e uma prévia do produto construída em código"> |

Sem o Atelier, o agente restilizou a página e deixou os problemas que eram o motivo da tarefa: o título exagerado, o texto em gradiente, "Trusted by 10,000+ teams" e o lorem ipsum. Com ele, o texto foi reescrito, a imagem quebrada foi substituída por uma prévia desenhada em código e nada foi inventado sem um rótulo. Esta é uma execução em uma página. Veja [Resultados](#resultados) para todas elas e para o custo.

## Como funciona

Três modos, um fluxo.

| Modo | Quando | Resultado |
| --- | --- | --- |
| **Create** | Ainda não existe interface | Um novo design system e as telas construídas sobre ele |
| **Redesign** | Existe uma interface e o usuário quer um visual novo | Mesmo conteúdo e fluxo, novo sistema visual |
| **Repair** | Existe uma interface, mas ela parece gerada | Só os defeitos encontrados na auditoria são corrigidos |

1. **Entender** o pedido e olhar a tela ou o código. Detectar a stack.
2. **Auditar** (Redesign e Repair): listar cada defeito com seu local, classificado como P0, P1 ou P2.
3. **Direção:** preencher o cartão de direção e aguardar sua aprovação.
4. **Sistema:** escrever os tokens no formato que a stack já usa.
5. **Construir** camada por camada: estrutura e espaçamento, cor, tipografia, componentes, estados, copy, visuais, movimento.
6. **Verificar:** rodar o `verify.mjs`, renderizar em 1440, 768 e 390 pixels, olhar as imagens, rodar o gate de acessibilidade.
7. **Relatar:** a direção, o que mudou, o resultado da verificação e o que não foi verificado.

Trabalhos pequenos leem menos. Uma folha rápida no `SKILL.md` cobre uma única tela ou alguns defeitos, e as referências só são lidas quando uma etapa precisa delas.

## Instalação

Você precisa do Node 18 ou mais recente para o verificador. O instalador não usa rede e nunca sobrescreve uma instalação existente, a menos que você passe a flag de força.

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

Opções: idioma `en`, `pt-br` ou `es`. Escopo `project` (padrão) ou `user`. Ferramenta `claude` (padrão, grava em `.claude/skills/atelier`), `agents` (grava em `.agents/skills/atelier`, lido pelo Codex e por outros agentes que usam essa pasta) ou `all`. Adicione uma flag de simulação (dry-run) para ver o que aconteceria.

**Manualmente:** copie `en/SKILL.md` e `en/references/` mais a pasta `scripts/` para uma pasta chamada `atelier` dentro da pasta de skills da sua ferramenta. Para uma ferramenta de chat sem pasta de skills, cole o `SKILL.md` na conversa e anexe as referências de que precisar.

O Claude Code é a ferramenta usada nos testes. Espera-se que outros agentes funcionem, porque a skill é markdown puro no layout Agent Skills, mas eles não foram testados.

## Uso

Peça com suas próprias palavras ou cite a skill.

```
Build a landing page for my uptime monitor. Use atelier.
Redesign this dashboard so it stops looking generated.
Fix what looks AI-made in this React component, keep the rest.
```

O agente mostra uma auditoria e um cartão de direção antes de editar, para que você possa guiar cedo. Se a tela já estiver boa, ele avisa e para.

## O que há dentro

```
en/ pt-br/ es/
  SKILL.md                      the workflow, quick sheet and hard rules
  references/
    audit.md  direction.md  foundations.md  components.md  layouts.md
    copy.md  accessibility.md  visuals.md  methods.md
    stacks/                     detect, tailwind, react-next, vue-nuxt, svelte-kit, astro, angular,
                                solid-qwik-lit, component-libraries, css-architecture,
                                server-rendered, tokens-formats
scripts/
  verify.mjs                    static checker, no dependencies
  shoot.mjs                     desktop and mobile screenshots with headless Edge or Chrome
tests/                          checker tests, fixtures, and every test run with its screenshots
docs/protocol.md                how the tests were run, so you can repeat them
```

O `verify.mjs` lê arquivos HTML, CSS, JSX, TSX, Vue, Svelte e Astro e executa 27 verificações: gradientes de matiz a matiz, texto em gradiente, brilhos coloridos, ícones em emoji, `transition: all`, movimento em loop, pesos de fonte muito pesados e muito finos, rótulos em maiúsculas com espaçamento entre letras, espaçamento fora da escala, texto minúsculo, tokens de baixo contraste, foco removido, `alt`, `lang` e viewport ausentes, `div`s clicáveis, links para arquivos que não existem, palavras de marketing exagerado, dados de exemplo e afirmações não verificáveis.

```bash
node scripts/verify.mjs path/to/file-or-folder      # exit code 1 on any P0 or P1
node scripts/verify.mjs path --json                 # machine-readable
node scripts/shoot.mjs index.html                   # index-desktop.png and index-mobile.png
npm test                                            # the checker's own tests
```

## Resultados

Vinte execuções por agentes novos (Claude Sonnet) em quatro rodadas, cada tarefa com e sem a skill, salvas em [`tests/results`](tests/results). Tarefas: uma landing page a partir de um prompt de uma linha, a partir de um briefing completo, uma tela de aplicativo com e sem referências de marca, um redesign e um reparo de uma página gerada, projetos React com Tailwind, Vue, Svelte e Bootstrap, e um briefing em português.

| O que foi medido | Resultado |
| --- | --- |
| Passou no verificador sem P0 nem P1 | Com a skill: 12 de 12. Sem ela: 0 de 8. Os agentes com a skill rodaram o verificador por conta própria, então isso mostra que o ciclo funciona mais do que mostra um design melhor. |
| Conteúdo inventado | Sem: uma execução inventou um depoimento com nome, estatísticas e três preços que ninguém forneceu, duas execuções mantiveram "Trusted by 10,000+", títulos exagerados e lorem ipsum, e uma acrescentou uma fatura de exemplo com nomes e valores sem identificá-la como exemplo. Com: os agentes registraram no relatório os dados de exemplo que inventaram e os rotularam na página. |
| Links para arquivos que não existem | Sem: 2 execuções deixaram uma imagem ausente na página. Com: nenhuma. |
| Construído na stack do projeto | Os projetos React, Vue e Svelte compilaram sem erros. Os tokens do Tailwind v4 foram para o `@theme`, o Bootstrap foi tematizado com as próprias variáveis e sem `!important`. |
| Custo | A skill usou mais tokens em todos os pares, de 14 a 56 por cento a mais, cerca de 35 por cento em média. Depois da regra para trabalhos pequenos, o redesign de uma tela custou 19 por cento a mais. O tempo foi de 2 a 6 vezes maior. |
| Qualidade visual | Mais limpa e mais consistente com a skill. Nem sempre mais marcante: em uma execução com Bootstrap, a versão sem a skill foi a mais chamativa. |

Os detalhes, as capturas de tela e a tabela de custos estão em [`tests/results/RESULTS-final.md`](tests/results/RESULTS-final.md).

## Limites

Leia isto antes de confiar nos números.

- Uma execução por célula, um modelo, alguns produtos. Isso mostra uma direção, não um resultado estatístico.
- Os agentes com a skill rodaram o verificador por conta própria, então a coluna do verificador os favorece por construção. A revisão visual foi feita por uma pessoa, não às cegas.
- O custo é o ponto fraco. A skill não é mais barata que um prompt simples. Ela troca tokens por menos defeitos.
- Ela pode deixar uma página mais limpa e mais simples. Não garante um resultado marcante.
- A skill reescreve o texto que considera defeituoso (exagero, afirmações não verificáveis, placeholders) e lista cada mudança. Ela pode alterar um título que você queria manter, então leia o relatório.
- Os arquivos para Next.js, Nuxt, SvelteKit, shadcn/ui, MUI, Chakra, Mantine, Ant Design, Angular e as stacks renderizadas no servidor foram escritos a partir do conhecimento dessas APIs e não foram executados em projetos reais. Detalhes de versão podem estar desatualizados.
- O verificador é estático. Ele não enxerga um card cortado, um bloco flutuando ou uma composição feia, por isso a etapa de renderizar e olhar importa.
- Não testado: outras ferramentas de IA além do Claude Code, temas claro e escuro em todas as execuções e leitores de tela reais.

## Idiomas

A skill está completa em inglês, português do Brasil e espanhol. A pasta indica o idioma, os nomes dos arquivos continuam em inglês e o agente responde no idioma do seu pedido. Os arquivos em inglês são a fonte. Se as traduções divergirem, confie no inglês.

## Funciona com o RoundTable

O [RoundTable](https://github.com/Terra47/RoundTable) é um conjunto separado de regras para trabalhar de forma organizada com um assistente de IA. Eles são independentes e se complementam: se um projeto usa o RoundTable, sua âncora de design (cores, identidade, sensação geral) vale mais do que qualquer escolha desta skill, e o Atelier segue o fluxo dele: pedir, planejar, um passo, relatar.

## Contribuindo

Issues e pull requests são bem-vindos. Leia o [CONTRIBUTING.md](CONTRIBUTING.md) primeiro. A contribuição mais útil é um relatório de teste: execute uma tarefa com e sem a skill e compartilhe os números, seguindo o [docs/protocol.md](docs/protocol.md).

## Licença

Criado por Terra47. Conteúdo aberto sob a licença [CC BY-NC 4.0](LICENSE). Você pode usar, copiar e adaptar, desde que dê crédito a Terra47 e não use comercialmente nem venda o material ou os derivados. Vale o texto completo do arquivo `LICENSE`, que cobre os arquivos da skill e os scripts. Como a licença restringe o uso comercial, ela não atende à definição técnica de código aberto da OSI, e por isso este README diz conteúdo aberto.
