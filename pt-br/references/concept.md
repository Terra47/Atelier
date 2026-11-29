# Conceito e plano

Escolha uma ideia antes de escolher um estilo e depois escreva o plano que o usuário aprova. Um conceito é uma resposta a "para que serve esta tela e qual é a única coisa de que as pessoas vão se lembrar", não uma paleta.

## Quando executar

| Profundidade | Ambição | O que fazer |
| --- | --- | --- |
| Rápida | qualquer | Pule. Escreva a ideia em três linhas dentro do cartão de direção |
| Padrão | 1 | Pule os conceitos. Vá direto ao cartão de direção |
| Padrão | 2 ou 3 | Um conceito e a principal alternativa que você descartou, depois o plano |
| Estúdio | qualquer | Três conceitos, o usuário escolhe, depois o plano |

## 0. Abra o playbook

Escolha o playbook do que está sendo construído (`playbooks/`: landing, app-dashboard, auth-onboarding, ecommerce, portfolio-editorial, docs-blog, mobile-app, local-business). Use sua anatomia como estrutura inicial, seus padrões como a prateleira de onde os conceitos escolhem, e seus erros frequentes e verificações como o critério mínimo. Se o trabalho abrange dois domínios, leia os dois. Se nenhum serve, diga isso e raciocine a partir da função.

## 1. Pense nesta ordem

Escreva uma linha para cada item. Elas alimentam todos os conceitos.

1. **A função.** "Uma pessoa [quem] precisa [fazer o quê] para que [resultado]." Uma frase.
2. **O mínimo.** O que precisa estar nesta tela para a função ser cumprida? Liste o que a tela atual pede ou mostra, marque cada item como "necessário agora", "pode esperar" ou "pode sair" e diga o que pede os itens adiados mais tarde.
3. **O momento.** A única coisa dominante: uma imagem, um objeto, um número, uma frase, uma interação. Diga o que é e onde o texto fica em relação a ela.
4. **A frase.** Um título com ponto de vista, na voz do produto. Teste: troque o nome do produto pelo de um concorrente. Se ainda servir, reescreva.
5. **O mundo.** O lugar ou o material a que o produto pertence. Ele dá a metáfora, o tom da paleta, a tipografia e os visuais.
6. **A estrutura.** As seções ou etapas, em ordem, cada uma com uma única função.

## 2. Três conceitos, realmente diferentes

Os conceitos diferem em pelo menos dois destes itens: o momento, a estrutura, a voz, o mundo. Três paletas sobre um mesmo layout são um único conceito.

```
Conceito <A | B | C>: <nome>
Ideia:       <uma frase>
Função e mínimo:  <o que fica nesta tela, o que vai para depois, o que sai>
Momento:     <o quê, e onde o texto fica>
Frase:       <o título e as palavras do botão principal>
Mundo:       <lugar ou material>
Estrutura:   <seções ou etapas em ordem>
Precisa de:  <imagens, dados, bibliotecas, qualquer coisa que não esteja em mãos>
Risco:       <o jeito como pode falhar>
```

Não escreva um conceito que você não toparia construir.

## 3. Escolha

Dê a cada conceito uma nota de 0 a 2 em cada critério. O usuário escolhe na profundidade Estúdio. Na Padrão, escolha, diga por quê e nomeie a alternativa descartada.

| Critério | Pergunta |
| --- | --- |
| Atende à função | Torna a função mais fácil, mais rápida ou mais clara? |
| Distinto | Passa no teste da troca de nome na frase, e o momento pertence a este produto? |
| Viável | Pode ser construído bem com os recursos, a stack e o tempo disponíveis? Não escolha um conceito que dependa de uma foto que ninguém tem, a menos que o briefing preveja uma |
| Risco | O pior caso é aceitável? |
| Adequação | Respeita as âncoras da marca e o nível de ambição? |

Um conceito que tira 2 em "distinto" e 0 em "viável" é um desejo. Prefira o melhor entre os viáveis.

## 4. Escolha o estilo

O estilo vem do mundo do conceito, não de uma tendência. Escolha uma família e depois defina os dials e os tokens a partir dela (`direction.md`, `foundations.md`).

| Família | Sinais | Combina com | Cuidado com |
| --- | --- | --- | --- |
| **Editorial** (Editorial) | Display serifado, medida larga, filetes, cor discreta | Conteúdo, cultura, ofício, finanças com voz própria | Leitura dinâmica lenta, botões fracos |
| **Técnico** | Detalhes em mono, grade justa, escuro ou claro neutro, dados precisos | Ferramentas para desenvolvedores, monitoramento, infraestrutura | Frio, intercambiável |
| **Caloroso e humano** | Neutros suaves, formas arredondadas, sans amigável, imagens reais | Saúde, alimentação, educação, comunidade | Ficar infantil |
| **Instrumento** | Denso, algarismos tabulares, tipografia pequena, cor de status com significado | Dashboards, operações, trading | Apertado, baixo contraste |
| **Guiado por foto** | Uma imagem grande carrega a cor e o clima, cromo discreto, texto em área calma | Viagens, hotelaria, moda, eventos | Exige imagens reais |
| **Ilustrado** | Um sistema desenhado, um único traço, formas chapadas | Onboarding, crianças, ferramentas com personalidade | Desenho inconsistente |
| **Cru** | Arestas duras, alto contraste, tipografia grande, poucas cores | Estúdios, cultura, produtos com atitude | Difícil de ler, cansativo |
| **Luxo discreto** | Escuro ou claro, espaço generoso, tipografia fina, um metal ou uma cor | Bens e serviços premium | Parecer vazio ou frio |
| **Lúdico** | Formas ousadas, destaque saturado, raio grande, movimento com significado | Apps de consumo, jogos, público jovem | Ruído, acessibilidade |

Combine no máximo duas famílias e diga qual lidera.

## 5. Escolha a stack e os métodos

- **Primeiro, a stack do projeto** (`stacks/detect.md`). Nunca mude um projeto para outra stack.
- **Projeto novo sem stack definida**: escolha pela função e pergunte apenas se isso mudar o resultado:

| Projeto | Padrão |
| --- | --- |
| Uma página ou poucas páginas estáticas | HTML e CSS puros, tokens como propriedades personalizadas |
| Site de conteúdo com várias páginas e pouco estado | Astro |
| App com estado, rotas e formulários | React com Next ou Vite, Vue com Nuxt, ou Svelte com SvelteKit, conforme a preferência do usuário |
| Precisa de velocidade e de uma base de componentes | Tailwind com um conjunto de componentes copiáveis (shadcn/ui ou similar) |
| Dados corporativos densos | Uma biblioteca completa como MUI ou Ant Design, com tema aplicado |
| Conteúdo gerenciado por outras pessoas | O sistema de temas do CMS (`stacks/server-rendered.md`) |

- **Não adicione nenhuma dependência** que a plataforma já cubra.
- **Métodos de design** (`methods.md`): nomeie os dois ou três que decidem este plano e o que cada um decide. Por exemplo, a lei de Hick para o número de escolhas, a Gestalt para o agrupamento, a lei de Fitts para as áreas de toque, as heurísticas de Nielsen para a lista de estados.

## 6. O plano

O plano é o que o usuário aprova. Mantenha-o em uma página na profundidade Padrão e mais completo na Estúdio. Cada linha responde a uma pergunta que a construção, de outro modo, resolveria no palpite.

```
1  Briefing:     nível, ambição, profundidade, suposições (do intake)
2  Auditoria:    as notas e as oportunidades aproveitadas (se já existe UI)
3  Conceito:     o escolhido, as alternativas descartadas, por quê
4  Fluxo:        telas ou seções em ordem, cada uma com sua função e o que ela pede
5  Estilo:       família, dials, paleta, tipografia, assinatura, momento
6  Stack:        framework, método de estilização, biblioteca e os métodos usados
7  Tokens:       os nomes dos tokens e os valores principais
8  Componentes:  a lista, com os estados de que cada um precisa
9  Imagens:      a origem de cada imagem, os espaços, o texto alternativo, prompts para as que faltam
10 Texto:        o título e as regras de voz, o que é escrito do zero, quais afirmações exigem prova
11 Construção:   a ordem e os pontos de controle
12 Verificação:  o que é checado e em quais larguras
13 Riscos:       o que pode falhar e o plano B
14 Custo:        a profundidade e o esforço em palavras simples
15 Preciso de você: os fatos, arquivos, números e decisões que não estão em mãos (endereços, telefones, nomes reais, arquivos de imagem, checagens legais ou de marca). Deixe um espaço reservado visível ou deixe o item de fora. Nunca os invente
```

## 7. Aprovação e mudança

Mostre o plano e espere a aprovação, a menos que o usuário tenha dito para seguir em frente. Depois da aprovação, uma mudança de conceito, de ambição ou de stack é uma nova decisão: diga isso, diga quanto custa e confirme. Escolhas pequenas dentro do plano não precisam de confirmação.
