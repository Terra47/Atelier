# Angular

## Estrutura
- Componentes standalone com template e folha de estilos do componente (`styleUrl`). Construa os primitivos em uma pasta compartilhada e componha as telas de cada funcionalidade a partir deles. Use a convenção `.scss` ou `.css` do projeto.
- Os tokens são propriedades personalizadas CSS em `src/styles.scss`, lidas pelos estilos dos componentes. Os estilos de componente são encapsulados por padrão. Passe o design por variáveis, não por `::ng-deep`.
- Use o novo control flow (`@if`, `@for`) e signals quando a versão do projeto os tiver, e siga a versão já em uso.

## Angular Material
- Aplique o tema pela API de theming do Material (v18 em diante: o mixin `mat.theme` com `color`, `typography` e `density`; versões antigas: `mat.define-light-theme`). Defina ali a paleta, a tipografia e a densidade da direção, e use `--mat-sys-*` e os tokens de componente para ajuste fino.
- Não deixe o roxo ou azul padrão do Material, as sombras de elevação padrão e o Roboto padrão se a direção escolheu outra coisa.

## Estados e acessibilidade
- Use o CDK para focus trap, overlay e primitivos de a11y. Formulários reativos com `mat-error` ou texto de erro próprio ligado ao campo. Use `NgOptimizedImage` com dimensões e `alt`.
- Estados de carregamento e vazio com `@if` sobre o estado da requisição, e um estado de erro com ação de tentar de novo.

## Vícios a evitar
- Sobrescritas com `::ng-deep` por toda parte, `!important`, um tema Material deixado no padrão, `(click)` em uma `div`.
