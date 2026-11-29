# Componentes

Construa cada componente uma vez a partir dos tokens, dê a ele todos os estados e reutilize. Mesmo papel, mesma aparência.

## Botões

- Um primário por visualização. Um secundário fica ao lado, mais discreto. Todo o resto é botão de texto ou link.
- Alturas 32 (compacto), 40 (padrão), 48 (hero ou toque). Padding lateral de 1,5 a 2 vezes o padding vertical.
- Primário: fundo no destaque com `accent-ink`, ou a cor do texto como fundo em designs neutros. Secundário: superfície com borda fina.
- Estados: o hover é um pequeno degrau de superfície ou de cor, o active se move 1px ou escala para 0,98, o focus-visible mostra um anel de 2px com deslocamento de 2px, o disabled reduz o contraste e define `aria-disabled` ou `disabled`, o loading mantém a largura e mostra um spinner ou troca o rótulo.
- O rótulo é verbo mais objeto: `Salvar alterações`, `Iniciar teste`. Sem ponto final.

## Formulários

- Rótulo acima do campo, sempre visível. O placeholder mostra um exemplo, nunca substitui o rótulo.
- Altura do campo de 40 a 48, raio vindo do token de controle, texto de 16px para que navegadores mobile não deem zoom.
- Texto de ajuda abaixo, em `text-2`. O erro o substitui, na cor de erro, com ícone e palavras, nunca só com cor.
- Valide no blur e, depois que um erro aparecer, valide ao vivo. Diga o que fazer: `Use pelo menos 8 caracteres`.
- Defina `type`, `autocomplete`, `inputmode` e `required` corretamente. Agrupe formulários longos em seções com títulos.
- Uma coluna por padrão. Coloque dois campos curtos lado a lado apenas quando pertencerem um ao outro (cidade e CEP).

## Navegação

- Barra superior: logotipo, os links reais, uma ação. Entrar é um link de texto. Altura de 56 a 64.
- Sidebar: 240 a 280 de largura, linhas de 32 a 36 de altura com 2 a 4 entre elas, ícones em uma só coluna, rótulos de seção com 24 acima e 8 abaixo.
- Item ativo: um degrau de superfície e uma borda fina, não um gradiente. Marque-o com `aria-current`.
- Mobile: os links se recolhem em um único controle de menu, ou em uma barra inferior com no máximo cinco itens com rótulos.

## Cards e superfícies

- Um degrau de superfície e uma borda fina, ou uma pequena sombra neutra. Não os dois pesados.
- Cards em uma fileira compartilham padding (20 a 24) e raio. O conteúdo interno segue a regra do raio aninhado.
- Cards interativos são totalmente clicáveis, mostram um degrau de superfície no hover e têm anel de foco. Cards estáticos não fingem ser clicáveis.

## Tabelas e listas

- O cabeçalho é discreto: pequeno, `text-2`, em caixa de frase. Linhas de 40 a 48 com uma linha fina entre elas, sem zebrado pesado.
- O texto se alinha à esquerda, os números à direita com algarismos tabulares, um formato por coluna. As unidades vão no cabeçalho.
- Cabeçalho fixo em tabelas longas. O hover da linha é um degrau tênue de superfície. Linhas selecionadas e linhas com foco devem ser diferentes entre si.
- Tabela vazia: um motivo curto e a próxima ação. Nunca uma moldura vazia.

## Gráficos

- Um gráfico principal, claramente o maior elemento de dados. Os demais dados usam outra forma: uma lista ranqueada com barras finas ou uma tabela curta.
- Escolha o tipo pelos dados: tendência em linha, comparação em barras, proporção em uma barra empilhada ou lista, meta em barra de progresso.
- Um destaque por gráfico para a série que importa, todo o resto em degraus neutros. Várias matizes somente quando as séries precisam ser distinguidas.
- Grade atenuada, rótulos atenuados, rótulos diretos em vez de legenda sempre que possível, unidades no eixo.

## Cards de estatística

- Rótulo, número grande, variação com sua referência (`+12% vs mês passado`). Nada além disso.
- Cards em uma fileira compartilham a altura. Varie as larguras entre fileiras para que a grade tenha ritmo.

## Sobreposições e feedback

- Modal: um propósito, um título, uma ação primária, fecha com Escape e com clique fora, foco preso e restaurado.
- Menus e popovers abrem no ponto onde foram acionados, com fade e subida de 6 a 10px.
- Toast: curto, no canto, de 4 a 6 segundos, com desfazer quando a ação puder ser desfeita.

## Estados que toda visualização precisa

| Estado | Regra |
| --- | --- |
| Vazio | Diga por que está vazio e dê a próxima ação |
| Carregando | Skeleton com o layout final, sem mudança de layout |
| Erro | Diga o que falhou e o que tentar, ofereça nova tentativa |
| Parcial | Mostre o que carregou, marque o que não carregou |
| Sucesso | Confirme com discrição, mantenha o lugar do usuário |

## Ícones

Um conjunto, um tamanho (16 ou 20), um traço (1,5), na cor do papel de texto. Ícones que não acrescentam nada são removidos. Botões só com ícone têm nome acessível.
