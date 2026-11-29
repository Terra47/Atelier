# Apps renderizados no servidor e temas de CMS

A página é montada no servidor. Mantenha a marcação semântica e o estilo nos assets do próprio projeto, e adicione comportamento com a menor ferramenta que o projeto já usa.

| Stack | Onde vai o design |
| --- | --- |
| **Rails (ERB, ViewComponent)** | Tokens na folha de estilos principal servida pelo Propshaft ou Sprockets, ou pelo empacotador de CSS do projeto. A marcação repetida vira um partial ou um ViewComponent. |
| **Django e Jinja** | Tokens em um arquivo CSS estático carregado em `base.html`. Use herança de template para o layout e `{% include %}` para componentes. Os widgets de formulário recebem classes pela classe do formulário ou por uma sobrescrita de template. |
| **Laravel Blade** | Componentes Blade (`<x-button>`) para primitivos, tokens no CSS gerado pelo Vite. Livewire e Alpine acrescentam estado sem alterar as regras de marcação. |
| **Phoenix (HEEx)** | Function components para primitivos, tokens no CSS do app. |
| **htmx e Alpine** | Melhoria progressiva. Toda ação `hx-*` funciona primeiro como link ou formulário normal, e os fragmentos trocados mantêm o foco e mostram um indicador de carregamento (`htmx-indicator`). |
| **Shopify Liquid** | Tokens no CSS do tema guiados por `settings_schema.json`, para que os lojistas possam mudar cores e fontes. Use sections e blocks e mantenha poucas configurações de schema, todas significativas. |
| **Temas de blocos do WordPress** | Tokens em `theme.json` (`settings.color.palette`, `typography.fontSizes`, `spacing.spacingSizes`, `styles`). Estilize os blocos primeiro pelo `theme.json`, depois por CSS. |
| **Temas clássicos do WordPress** | Tokens como propriedades personalizadas em `style.css`, template parts para blocos repetidos. |

## Regras
- Respeite o escape de templates e os helpers de formulário e CSRF do framework. Nunca insira dados do usuário em estilos.
- Os formulários mantêm as mensagens de validação do framework. Estilize-as, não as substitua por falsas verificações só no cliente.
- Paginação e páginas vazias e de erro (404, 500) fazem parte do design. Estilize-as.
- Templates de e-mail e PDFs são casos à parte: tabelas, estilos inline e fontes do sistema.

## Vícios a evitar
- Estilos inline nos templates, o visual padrão de formulário do framework, páginas de erro sem estilo, marcação duplicada em vez de partials.
