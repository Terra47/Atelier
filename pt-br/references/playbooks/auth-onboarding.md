# Playbook: cadastro, login, onboarding e formulários

Para qualquer tela ou fluxo cuja função é colocar uma pessoa para dentro, ou coletar informações dela.

## Função e o que medir
Levar a pessoa ao valor com o mínimo de informação pedida. Julgue por: o número de campos e decisões antes do valor, o tempo até o primeiro sucesso e o que acontece quando algo dá errado.

## A regra da redução
Para cada campo, pergunte: ele é necessário para criar esta conta agora? Se não, adie para o momento em que for necessário (perfil progressivo), infira (idioma, fuso horário) ou elimine. O nome como no passaporte é necessário na reserva, não no cadastro. Um telefone é necessário quando houver algo a enviar por mensagem. Confirmar senha vira um botão de mostrar senha.

## Anatomia de um cadastro
1. **As opções primeiro:** as formas mais rápidas de entrar (Apple, Google, uma passkey ou um magic link) acima do formulário de e-mail. Uma delas em destaque, as demais discretas.
2. **Caminho por e-mail:** e-mail, senha com uma regra visível, um botão de mostrar, um botão de ação.
3. **A linha de consentimento:** uma frase pequena com links reais.
4. **O caminho de volta:** "Já tem conta? Entrar", e uma forma de conhecer antes quando o produto permite.

## Padrões
| Padrão | Quando |
| --- | --- |
| **Sheet sobre uma imagem** | Uma marca com um mundo visual forte. A imagem carrega o clima, a sheet carrega as ações |
| **Coluna única de opções** | Apps de consumo. Três botões iguais, um em destaque |
| **Tela dividida** | Produtos pensados primeiro para desktop. Formulário de um lado, prova do produto do outro |
| **Stepper** | Onboarding que realmente precisa de vários dados. Uma pergunta por tela, progresso visível, um caminho de volta |
| **Expansão inline** | O e-mail abre no mesmo lugar em vez de uma nova tela |

## Formulários em geral
- Rótulo acima do campo, sempre visível. O placeholder mostra um exemplo, não o rótulo.
- Altura do campo 48, texto 16 px para que celulares não deem zoom. Defina `type`, `autocomplete`, `inputmode` e `name`.
- Valide ao sair do campo (blur) e depois ao vivo. Diga o que fazer: "Use pelo menos 8 caracteres". Nunca limpe um campo por causa de um erro.
- Mostre as regras de senha junto ao campo, em uma única linha ou numa checklist ao vivo, não em um parágrafo.
- Campos obrigatórios são o padrão. Marque os opcionais em vez dos obrigatórios.
- Botões de terceiros seguem as diretrizes da plataforma. Um estilo neutro é uma escolha de design que pode precisar de revisão pela marca.
- Uma caixa de consentimento obrigatória, ou consentimento ao continuar, é uma decisão jurídica. Sinalize, não decida.

## Texto
Títulos de cadastro declaram um benefício ou um ponto de vista, não o formulário ("Ganhe seu primeiro carimbo", "Planeje a viagem antes da parada"). Botões dizem "Continuar com X". Erros são específicos e não culpam ninguém. O sucesso confirma e mostra o que acontece em seguida.

## Estados
Padrão, foco, preenchido, erro, válido, desabilitado e carregando para os campos e o botão. Erros vindos do servidor (e-mail já usado, rede fora do ar) têm texto próprio. Limites de tentativas e bloqueios explicam quanto tempo esperar.

## Erros frequentes
Seis campos obrigatórios antes de qualquer valor; login social colocado por último; as regras de senha a três campos de distância da senha; um título menor que o banner; placeholder como rótulo; um asterisco em todo campo; um "Pular" sem significado; termos como texto simples sem link; estados de erro só com cor; preenchimento automático bloqueado.

## Verificações para este domínio
- Conte os campos da primeira tela e justifique cada um.
- Preenchimento automático e gerenciadores de senha funcionam. Colar é permitido.
- A zona do polegar abriga as ações no celular.
- A ordem do foco segue a ordem de leitura. Os erros são anunciados e vinculados com `aria-describedby`.

## O que pedir ao usuário
Quais campos o backend realmente exige, a política de senha, os provedores disponíveis, o texto legal e os links, e o que acontece depois do cadastro.
