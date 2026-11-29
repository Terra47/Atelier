# Playbook: telas de apps mobile e web apps mobile

Para telas projetadas primeiro para o celular, com sensação nativa ou no navegador.

## Função e o que medir
Permitir que uma pessoa faça uma coisa com um polegar, muitas vezes interrompida, muitas vezes na rua. Julgue por: a ação primária está ao alcance, a tela sobrevive a uma conexão ruim e a uma distração, e nada exige duas mãos.

## Anatomia
1. **Áreas seguras:** respeite a barra de status, o notch e o indicador de início. O conteúdo nunca fica sob eles.
2. **Cabeçalho:** um título, no máximo uma ou duas ações. Voltar fica sempre onde a plataforma espera.
3. **Conteúdo:** uma única coluna, uma primeira leitura clara.
4. **Ação primária:** na zona do polegar, na parte de baixo, com 48 px ou mais, com um estado pressionado visível.
5. **Navegação:** uma tab bar de 3 a 5 destinos com rótulos, ou uma pilha com um caminho de volta claro. Não as duas competindo.

## Padrões
| Padrão | Quando |
| --- | --- |
| **Bottom sheet** | Tarefas secundárias e escolhas sem sair da tela. Uma alça de arrastar, uma ação de fechar, um corpo rolável |
| **Tab bar** | Destinos de mesmo nível usados com frequência |
| **Pilha e detalhe** | Uma lista que abre um item |
| **Hero de largura total com uma sheet** | Onboarding e cadastro com um mundo visual forte |
| **Puxar para atualizar, ações por deslize** | Listas. Sempre com uma alternativa visível |
| **Stepper** | Uma tarefa curta com um indicador de progresso |
| **Ação flutuante** | Uma ação de criação dominante por tela, nunca duas |

## Regras para polegares
- Alvos de 44 por 44 pontos no iOS e 48 por 48 dp no Android, com espaço entre eles.
- Coloque ações destrutivas longe da primária e peça confirmação ou ofereça desfazer.
- Texto de 16 px ou mais nos campos, corpo de 15 a 17, nada abaixo de 12. Suporte fontes maiores do sistema sem cortar.
- Teclados cobrem metade da tela: o campo em foco rola até ficar visível e a ação continua ao alcance.
- Gestos são atalhos. Todo gesto tem um controle visível.

## Convenções da plataforma
Siga a plataforma em que o produto vive: as Human Interface Guidelines da Apple para iOS, o Material para Android. Use controles nativos onde a stack permitir (seletores de data, share sheets, `inputmode`, `autocomplete`). Um web app no celular segue as convenções da plataforma em que é aberto, com meta viewport, safe-area insets e sem recursos que dependam só de hover.

## Texto
Curto. Botões são verbos. Estados vazios dizem o que fazer. Pedidos de permissão explicam o benefício antes de o aviso do sistema aparecer e são feitos no momento em que são necessários.

## Estados
Offline e rede lenta (o que está salvo, o que será sincronizado), skeletons de carregamento, vazio, erro com tentar de novo, puxar para atualizar em andamento, permissão negada (como alterar), primeiro uso, nomes longos e fontes grandes, paisagem.

## Erros frequentes
A ação principal no topo, fora de alcance; alvos de 30 px; uma tab bar com sete itens; estados de hover que nunca aparecem; modais que não podem ser dispensados pelo gesto da plataforma; um teclado que esconde o campo; texto que não escala; pedir todas as permissões na abertura; conteúdo web que rola na horizontal.

## Verificações para este domínio
- Renderize em 390 por 844, 360 por 640 e 320 de largura, com o teclado aberto nos formulários.
- A ação primária é alcançável com um polegar.
- As áreas seguras são respeitadas e o zoom não é desabilitado.
- Todo gesto tem uma alternativa visível.

## O que pedir ao usuário
A plataforma, os fluxos e permissões reais, os arquivos da marca e quais recursos nativos o app usa.
