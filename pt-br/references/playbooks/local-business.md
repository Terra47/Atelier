# Playbook: negócios locais (restaurantes, clínicas, lojas, serviços)

Para um site cuja função é dizer a uma pessoa próxima, em segundos, se deve ir e como.

## Função e o que medir
Responder às quatro perguntas de quem está decidindo pelo celular: o que é, está aberto, onde fica, como peço ou agendo. Julgue o site por: essas quatro respostas estão visíveis na primeira tela e as ações de contato funcionam com um toque.

## Anatomia
1. **Hero:** o nome, uma linha sobre o que faz o lugar ser este lugar, o status de aberto ou fechado, a ação principal (ligar, mensagem, agendar, pedir).
2. **A oferta:** o cardápio, os serviços ou os produtos, com preços reais quando conhecidos.
3. **Horários e local:** uma tabela de horários, o endereço, um link para o mapa, como chegar.
4. **Como pedir ou agendar:** os canais reais, na ordem que o negócio prefere.
5. **A história:** duas ou três linhas honestas sobre o lugar. Opcional.
6. **Rodapé:** contato, redes sociais, jurídico.

No celular, uma barra fixa reúne as duas ações mais usadas (ligar e mensagem ou como chegar).

## Padrões
| Padrão | Quando |
| --- | --- |
| **Hero com status em primeiro lugar** | O visitante quer saber "aberto agora?" Um estado que muda com o relógio |
| **Página de cardápio** | Restaurantes. Seções, preços, marcações alimentares, uma versão para baixar apenas como extra |
| **Lista de serviços com agendamento** | Clínicas, salões, consertos. Cada serviço com duração e preço, uma ação de agendar |
| **História de um único objeto** | Um lugar com uma coisa que o define (o forno a lenha, a torrefação). O desenho ou a foto dele é o momento |
| **Bloco de mapa e horários** | Sempre. Não escondido a três cliques de distância |

## Texto
Específico e acolhedor. Diga a rua, os dias, os números. "Terça a domingo, 18h às 23h30". Evite "o melhor da cidade". Diga como pedir do jeito que uma pessoa no balcão diria.

## Componentes e estados
Status de aberto ou fechado (com um valor padrão quando os scripts estão desligados), tabela de horários que marca o dia de hoje, botões de ligar e de mensagem com links reais (`tel:`, `https://wa.me/`), link de mapa com o endereço, seções do cardápio com âncoras, formulário de agendamento com mensagem de sucesso, faixa de feriado ou horário especial, marcas de idioma quando o público é misto.

## Erros frequentes
Horários e telefone como imagem; um cardápio em PDF como único cardápio; vídeo com autoplay; uma foto de banco de imagens de outro tipo de lugar; o mapa incorporado e lento; o endereço ausente; o site inteiro dentro de um slider; texto sobre "paixão" e nada sobre a oferta; avaliações inventadas; nenhum botão de ligar no celular.

## Verificações para este domínio
- O telefone, o endereço e os horários são texto real, não imagens.
- Os links de ligar, mensagem e como chegar funcionam no celular.
- O status de aberto ou fechado usa o fuso horário correto e um fallback sem script.
- A página carrega rápido em uma conexão lenta, com um desenho ou uma imagem pequena como visual principal.

## O que pedir ao usuário
Os horários, endereço, telefone e números de mensagem reais, a oferta com preços, o método de agendamento ou pedido, quaisquer regras especiais (sem apps de entrega, só dinheiro) e imagens apenas se existirem. Deixe espaços reservados visíveis para tudo que faltar. Nunca invente um fato.
