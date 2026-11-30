# Como escrever um prompt para o Atelier

A skill faz perguntas, audita, decide e constrói. O seu prompt define quanto ela pode decidir por você. Um prompt que deixa lacunas recebe padrões seguros. Um prompt que as preenche recebe um design com as suas digitais.

Nos testes (`tests/results/RESULTS-r11-benchmark.md`), a mesma skill tirou, em média, 9,0, 10,0 e 11,0 de 12 para um prompt simples, um médio e um completo. A maior parte da diferença foi o prompt.

## 1. Os quatro níveis

| Nível | O que você fornece | O que você recebe |
| --- | --- | --- |
| **Vazio** | O produto e o tipo de página | Uma página cuidadosa e honesta, construída sobre suposições, com marcadores onde faltam fatos. A skill faz até cinco perguntas |
| **Básico** | Mais para quem é, a tarefa e o tom | Uma boa página. A skill pergunta sobre duas ou três coisas |
| **Completo** | Mais marca, fatos, voz, imagens, stack e até onde ela pode ir | Uma página distintiva. A skill quase não pergunta nada |
| **Rico** | Mais referências, com o que aprender de cada uma | O mesmo, com uma direção visual tirada do que você gosta |

Você não precisa escrever a versão rica toda vez. Precisa saber o que cada peça ausente custa.

## 2. As dez coisas que vale dizer

Diga cada uma em uma frase. Pule uma linha só se realmente não se importar.

1. **O produto e a tarefa.** O que é, e a única coisa que um visitante precisa fazer ou entender. "Uma ferramenta que rastreia encomendas para pequenas lojas online. O dono da loja deve entender em cinco segundos que ela acaba com os e-mails de 'cadê meu pedido?'."
2. **Quem e quando.** "Donos de loja que enviam de 20 a 200 encomendas por semana e abrem a ferramenta toda manhã." Para apps, acrescente onde a pessoa está: ao ar livre, com uma mão só, com as mãos molhadas, com pressa.
3. **Até onde a skill pode ir.** A linha mais importante. Veja a seção 3.
4. **O clima, em três palavras concretas.** "Seco, específico, um pouco irônico." Evite limpo, moderno, elegante, minimalista, premium: elas descrevem todo template.
5. **O que deve permanecer.** O nome, o logo, as cores da marca em hex, as fontes. "Mantenha o azul #1F4FD8. Fontes: Instrument Sans para a interface e Instrument Serif para os títulos."
6. **Os fatos a usar, e só esses.** Preços, horários, números, funcionalidades. Escreva "Fatos a usar, e mais nenhum". Tudo o que você deixar de fora vira um marcador identificado, nunca uma invenção.
7. **A voz.** "Sem pontos de exclamação. Frases curtas. Nunca diga 'seamless' nem 'supercharge'."
8. **As imagens.** "As fotos existem, mas não estão em mãos, deixe espaços reservados", ou "sem fotos, desenhe tudo em código", ou "aqui estão seis arquivos".
9. **A stack e o formato.** "HTML puro, CSS e um pouco de JavaScript em um único arquivo", ou "React com Tailwind, mantenha a configuração existente", "página em português do Brasil".
10. **Referências, com o que aprender.** Veja a seção 5.

Duas opcionais que poupam uma rodada de perguntas: se o texto é final ou pode ser reescrito, e como você vai julgar o resultado.

## 3. Diga até onde ela pode ir

O Atelier trabalha em três níveis de ambição. Se você não disser, ele pergunta. Se você disser "só faça", ele escolhe o intermediário para uma página nova ou um redesign e o mais leve para um reparo.

| Você quer | Diga algo como |
| --- | --- |
| Manter tudo, deixar com aparência profissional | "Poli isto. Mantenha a estrutura, o conteúdo e o fluxo. Corrija o visual, os estados e os defeitos." |
| Mesmo objetivo e fatos, nova composição | "Retrabalhe. Mantenha o objetivo e os fatos. Você pode mudar o layout, a hierarquia, o texto e o que aparece primeiro." |
| Começar a partir da tarefa | "Reinvente a partir da tarefa. Mantenha o produto e o que a pessoa precisa conseguir fazer. Todo o resto pode mudar, inclusive o número de etapas." |

**As palavras "mantenha as seções e o conteúdo" travam o resultado em Polir.** Em um teste, a mesma skill devolveu um cadastro de nove campos quando foi instruída a manter as seções e um de três opções quando pôde repensar. Não escreva "mantenha o conteúdo" a menos que seja isso mesmo que você quer.

Diga também a profundidade que você está disposto a pagar:

| Profundidade | Diga | Custo |
| --- | --- | --- |
| Rápido | "Faça rápido." | O mais barato. Uma direção, sem notas |
| Padrão | nada | O padrão |
| Estúdio | "Profundidade Estúdio: mostre três conceitos." | O mais caro. Três conceitos, um plano que você aprova, uma rodada de crítica |

## 4. Fatos: diga o que é verdade e o que é desconhecido

- Dê os números exatamente: "de R$ 48 a R$ 78", "aberto de terça a domingo, das 18h00 às 23h30".
- Diga o que você não sabe: "Preço não definido." A página terá um marcador visível.
- Diga o que não deve aparecer: "Sem avaliações, sem a linha 'confiado por'."
- Se quiser que a skill proponha o texto, diga "você pode escrever o texto, liste cada mudança", e espere que ela sinalize toda afirmação que não conseguiu verificar.

## 5. Referências: como fornecê-las

Uma referência funciona quando você diz o que tirar dela.

| Fraca | Forte |
| --- | --- |
| "Como a Apple." | "Os números grandes e a interface discreta do app Fitness da Apple. Não as cores." |
| "Faça chamar atenção." | "Um elemento dominante na primeira tela, e todo o resto discreto." |
| "Moderno e limpo." | "Neutros de papel quente, um único destaque em verde-oliva, títulos com serifa, espaço generoso." |
| "Aqui está um site de que gosto." | "Aqui está um site de que gosto. Gosto de como o título fica na parte calma da imagem e de haver só três botões." |

**Pares de antes e depois são a melhor referência.** Envie as duas telas e diga "descubra o que mudou e aplique na minha, não copie o depois". A skill lê o par, lista os movimentos (menos campos, uma imagem dominante, um título com um ponto de vista) e traduz cada um para a sua tela.

Sempre acrescente: "Aprenda os princípios, não copie."

## 6. Troque palavras vagas por precisas

| Vago | Diga em vez disso |
| --- | --- |
| "Deixe profissional." | "Retrabalhe no nível de um antes e depois de estúdio de design." Depois indique a ambição |
| "Mantenha o conteúdo." | "O texto é final" ou "Você pode reescrever o texto fraco e listar cada mudança" |
| "Responsivo para celular." | "Projetado primeiro para o celular em 390 px, usado com uma mão, ação principal ao alcance do polegar" |
| "Adicione uma bela imagem de destaque." | "Uma cena desenhada em código, com o título na área calma dela" ou "Deixe um espaço reservado, eu envio a foto" |
| "Que não pareça IA." | "Sem gradientes, sem ícones de emoji, sem palavras exageradas, sem afirmações inventadas" |
| "Adicione depoimentos." | "Deixe um espaço reservado para a citação de um cliente, eu envio uma real" |
| "Rápido." | "Menos de 200 KB por imagem, sem mudança de layout, funciona em conexão lenta" |
| "Acessível." | "WCAG 2.2 AA, foco visível, alvos de 44 px, funciona com zoom de 200 por cento" |

## 7. Modelos para copiar e preencher

**Página nova, completa**

```
Crie [tipo de página] para [nome], [o que é] para [quem].
A única coisa que um visitante precisa fazer ou entender: [tarefa].
Clima: [três palavras concretas]. Voz: [regras, por exemplo: seca, sem pontos de exclamação].
Ambição: [retrabalhar | reinventar]. Profundidade: [padrão | estúdio].
Manter: [nome, cores em hex, fontes].
Seções, em ordem: [lista].
Fatos a usar, e mais nenhum: [preços, horários, números, funcionalidades].
Desconhecido, deixe um marcador: [o que não está definido].
Imagens: [espaços reservados | desenhadas em código | arquivos anexados].
Stack e formato: [HTML puro em um arquivo | a stack do projeto], em [idioma].
Referências: [o que aprender de cada uma]. Aprenda os princípios, não copie.
```

**Redesign**

```
Faça o redesign desta [tela ou página] (anexada ou em [caminho]). É para [quem] e a pessoa a usa para [tarefa].
Ambição: [polir | retrabalhar | reinventar]. [Para polir: mantenha a estrutura e o conteúdo.]
Manter: [âncoras da marca]. O texto é [final | reescrevível, liste cada mudança].
Clima: [três palavras]. Referências: [o que aprender]. Stack: [a do projeto].
```

**Reparo**

```
Esta [tela] parece gerada por IA. Corrija apenas o que parece gerado ou pouco profissional.
Mantenha a estrutura e o sentido do conteúdo. Liste o que você mudou e o que você inventou.
```

**Somente auditoria**

```
Audite [arquivo ou URL https]. Não altere nada. Diga o que está quebrado, o que está fraco
e até onde um redesign deve ir, com as razões e o custo.
```

## 8. Prompts usados nos testes

Estes são reais. Os resultados estão em `tests/results/`.

**Vazio (uma frase)**

> Create a landing page for Parcel, a tool that tracks packages for small online shops.

A skill respondeu com uma página cuidadosa, usou marcadores identificados para tudo o que não sabia e deixou os preços e as provas em branco.

**Básico**

> Create a landing page for Parcel, a tool that tracks packages for small online shops. It is for shop owners who ship 20 to 200 parcels a week and get the same 'where is my order?' emails every day. Parcel connects to the carriers, shows every parcel's status in one list, and emails the customer when it ships, is delayed or is delivered. Sections: hero, how it works, features, pricing, FAQ, final call to action. Plans: Solo $12 per month up to 100 parcels; Shop $29 per month up to 500 parcels; Studio $59 per month up to 2,000 parcels. Tone: reassuring and plain.

**Completo, com referências**

> The basic prompt above, plus: Brand: the name Parcel and the blue #1F4FD8, keep both. Fonts: Instrument Sans for the interface and Instrument Serif for headlines. Voice: dry, specific, a little wry, no exclamation marks. Facts to use, and nothing else: it supports DHL, UPS, FedEx, USPS, Royal Mail and 35 more carriers; customer emails go out in 8 languages; 14-day free trial, no card needed; shipment data is kept 12 months. Imagery: draw it in code, no photos. Stack: plain HTML, CSS and a little JavaScript in one file. References: the calm density and quiet color of Linear's marketing pages, the clear data tables of Stripe's dashboard, and the serif headlines of Basecamp's site. Learn the principles, do not copy. I want it to look like a design studio made it.

**Manter a estrutura, depois permitir um novo olhar (mesma skill, mesma tela)**

> Redesign it so it looks professional and polished. Keep the product, the sections and what the content says. → nine form fields, a better looking form.

> Redesign it to the quality of a top design studio's work. You may rethink what it asks for, in which order, how it is worded and how it is composed. Only two things must stay: the product (a travel app) and the job (a person can create an account, with Google, Apple or email). → a three-choice screen with a headline that has a point of view.

**Fatos e marcadores (página de produto)**

> Create a product page for Verde, a small-batch olive oil. [facts] Facts to use, and nothing else: acidity below 0.3 percent, harvest of 2026, 2,400 bottles produced, dark glass bottle, delivery in 2 to 4 business days in Portugal, returns within 14 days if unopened. Imagery: there are photos but they are not in hand, so leave slots.

**Respondendo às perguntas da skill**

A skill faz primeiro a pergunta de ambição, com uma resposta sugerida para cada pergunta. Você pode responder "ok" para aceitar todas as sugestões, ou responder apenas às que importam: "1 retrabalhar, 3 calmo seguro sem pressa, o resto ok".

## 9. Depois da primeira resposta

- Para mudar até onde ela vai: "Vá além. Reinvente a partir da tarefa." Ou "Recue. Apenas polir."
- Para mudar a profundidade: "Profundidade Estúdio, mostre primeiro os três conceitos."
- Para corrigir algo específico: diga o que você vê e o que quer, com o lugar. "O título está difícil de ler sobre as colinas. Mova-o para o céu."
- Para impedir que ela reescreva o seu texto: "Mantenha o título exatamente como escrevi."
- Para obter os números: "Informe o resultado do verificador e as notas."

## 10. Quando o resultado não é o que você queria

| Sintoma | Causa provável | Correção |
| --- | --- | --- |
| Limpo, mas simples | Ambição 1 ou um prompt vazio | Diga "retrabalhe" ou "reinvente", e acrescente palavras de clima e referências |
| O título serviria para qualquer produto | Nenhuma voz ou ponto de vista informado | Informe a voz, o momento que você quer que seja lembrado ou uma frase de que goste |
| Inventou um número ou uma afirmação | Fatos sem cerca | Acrescente "Fatos a usar, e mais nenhum" |
| Mudou um texto que você queria manter | "Reescrever o texto fraco" era o padrão | Diga "o texto é final" ou "mantenha o título" |
| Stack errada ou uma nova dependência | A stack não foi nomeada | Nomeie-a e diga "não adicione dependências" |
| Parece a referência | "Como X" sem limite | Diga "só os princípios. Diferencie nas imagens, na cor e no título" |
| Caro demais | Profundidade Estúdio em um trabalho pequeno | Diga "faça rápido" |
| Áreas de foto vazias | Fotos não estão em mãos | Desenhe em código, ou envie os arquivos e diga onde cada um vai |
| Texto difícil de ler sobre uma imagem | A imagem está carregada onde o texto fica | Peça o texto na área calma e um contraste medido de 4,5 para 1 |
