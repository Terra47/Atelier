# Intake

Obtenha, com o menor número de perguntas, as informações que mudam o design e decida até onde ir. O resultado é um briefing que o usuário pode aprovar antes de qualquer trabalho de design começar.

## 1. Avalie o pedido

Conte o que o pedido ou o projeto já informa.

Sinais: o produto e a função da tela, o público, o tom ou a sensação, âncoras da marca (cores, fontes, logotipo), conteúdo (texto, seções, preços), referências (imagens, links, concorrentes), restrições (stack, dispositivos, acessibilidade, prazo).

| Nível | Sinais presentes | Nome |
| --- | --- | --- |
| L0 | 0 ou 1 | Vazio |
| L1 | 2 ou 3 | Básico |
| L2 | 4 ou 5, incluindo marca, tipografia ou conteúdo | Completo |
| L3 | 6 ou 7, incluindo referências ou tipografia | Rico |

O resultado melhora com o nível, porque cada sinal ausente é algo que a skill precisa adivinhar. Diga o nível em uma linha e diga o que uma resposta a mais liberaria. Um pedido vazio recebe um resultado seguro e bom. Um pedido rico pode receber um resultado distintivo.

## 2. A ambição vem primeiro

Pergunte até onde ir antes de qualquer outra coisa, a menos que o usuário já tenha dito.

| Ambição | Significado | Mantém | Muda |
| --- | --- | --- | --- |
| **1 Polir** | Fazer o que existe parecer profissional | Estrutura, conteúdo, ordem, fluxo | Sistema visual, defeitos, estados |
| **2 Retrabalhar** | Mesmo objetivo e mesmo sentido do conteúdo, nova composição | O objetivo, os fatos, as âncoras da marca | Layout, hierarquia, texto, o que aparece primeiro, o que é removido |
| **3 Reinventar** | Partir da função, não da tela | Somente o produto e a função | Todo o resto, inclusive o fluxo e o número de etapas |

Para uma UI nova (Criar), a mesma escala fica assim: 1 convencional (padrões familiares com cores e tipografia próprias), 2 distinto (estrutura familiar com uma ideia própria e um momento memorável), 3 ousado (quebrar os hábitos da categoria onde isso ajudar a função).

Padrões quando o usuário manda seguir em frente sem responder: Reparar é 1, Redesenhar é 2, Criar é 2. Quando o usuário pede "profissional", "como esta referência" ou "tão bom quanto o depois", a resposta é 2 ou 3. Não deduza 1 a partir das palavras "mantenha o produto". Pergunte. No diagnóstico do Wayfare, a mesma skill produziu um formulário de nove campos com ambição 1 e um formulário de dois campos com ambição 3, então esta escolha decide o resultado mais do que qualquer outra.

## 3. Faça poucas perguntas, e boas

- Pergunte em uma única mensagem. Numere as perguntas. Dê a cada uma uma resposta sugerida entre colchetes, para que um "ok" funcione, e diga em poucas palavras o que ela muda.
- Máximo por nível: L0 cinco, L1 três, L2 duas, L3 nenhuma ou duas (confirmar o que você extraiu).
- Nunca pergunte o que você pode ler no código, ver na tela ou deduzir. Registre isso como suposição no briefing.
- Ordem: ambição, função e público, voz, âncoras, imagens, restrições.
- Se o usuário mandar seguir em frente, não pergunte nada. Escreva as suposições no briefing e marque cada uma.

| Tema | Pergunta | Perguntar quando |
| --- | --- | --- |
| Ambição | "Até onde posso ir: polir o que existe, retrabalhar a composição ou reinventar a partir da função? [retrabalhar]" | Sempre, a menos que já dito |
| Função | "Qual é a única coisa que um visitante deve fazer ou entender nesta tela? [a ação principal que você citou]" | A função não está clara |
| Público | "Quem usa, onde, com que frequência? [um palpite a partir do produto]" | L0 e L1 |
| Voz | "Três palavras para como deve parecer, que não sejam limpo, moderno ou premium. [duas ou três tiradas do produto]" | Nenhum tom informado |
| Âncoras | "Você tem cores da marca, logotipo ou fontes para manter? [nenhuma, você escolhe]" | Nenhuma marca encontrada no código |
| Imagens | "De onde vêm as imagens: você fornece, imagens de exemplo por URL marcadas como exemplo, ou desenhadas em código? [desenhadas em código]" | Um hero ou o conteúdo precisa de imagens |
| Conteúdo | "O texto é final, ou posso reescrever textos fracos e listar cada mudança? [reescrever e listar]" | Redesenhar e Reparar com texto existente |
| Stack | "Qual stack e qual método de estilização? [o que encontrei no projeto]" | Não detectável |
| Referências | "Algum site, app ou tela de que você goste, e o que exatamente você gosta neles? [nenhuma]" | L0 a L2 |

## 4. O briefing

Escreva-o e peça ao usuário que confirme ou edite. Marque cada palpite com um asterisco.

```
Nível: L0 a L3      Ambição: 1, 2 ou 3      Profundidade: rápida, padrão ou estúdio
Produto e função:   <uma frase cada>
Público:            <quem, onde, quando>
Voz:                <três palavras>
Âncoras mantidas:   <cores, fontes, logotipo, ou nenhuma>
Imagens:            <fornecidas | URLs de exemplo marcadas como exemplo | desenhadas em código>
Política de texto:  <final | reescrever e listar cada mudança>
Stack:              <detectada>
Referências:        <o que cada uma forneceu, ver references.md>
Supostos:           <cada palpite, marcado com *>
```

## 5. Profundidade

Escolha a partir da ambição, do nível e do tamanho. Diga a escolha e o seu custo antes de começar.

| Profundidade | Quando | Executa |
| --- | --- | --- |
| **Rápida** | Um trabalho pequeno, ou L0 com ordem de seguir em frente | A folha rápida, uma direção, a construção, `verify.mjs` e uma olhada na renderização |
| **Padrão** | O padrão | Auditoria quando já existe UI, cartão de direção, sistema, construção, verificação e a checagem da renderização |
| **Estúdio** | Ambição 3, várias páginas, um pedido rico com referências, ou o usuário pede | Tudo do padrão, mais a folha de referências, três conceitos para o usuário escolher, um plano escrito para aprovação e uma rodada de crítica sobre a renderização |

O estúdio é o que mais gasta tokens. Nunca o escolha em silêncio.

## 6. Depois das respostas

Atualize o briefing. Se houve referências, leia `references.md` e escreva a folha de referências. Depois continue para a auditoria ou para o cartão de direção. Mudar a ambição mais tarde no trabalho é mudar o plano: diga isso e confirme.
