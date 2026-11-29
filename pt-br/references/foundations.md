# Fundamentos

Valores padrão para o arquivo de tokens. Os dials do cartão de direção os movem. Quando o projeto já tem um bom sistema, mantenha os valores dele e corrija apenas como são usados.

## Espaçamento

Unidade base de 4px, com passos em escala: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.

- Dentro de controles: 8 a 16. Entre itens relacionados: 4 a 12. Entre grupos: 16 a 32. Entre seções: 48 a 96 (landing page: 96 a 160).
- O espaço dentro de um grupo é sempre menor que o espaço entre grupos.
- Coisas iguais recebem espaço igual. Todas as linhas de uma lista compartilham uma altura e um intervalo.
- Dial de densidade: 1 usa os valores mais altos, 5 usa os mais baixos e alturas de linha compactas.

## Layout

- Largura do conteúdo: prosa de 60 a 72 caracteres, coluna de leitura de no máximo 680px, conteúdo de app de 1200 a 1440px, contêiner de landing de 1120 a 1200px.
- Margens laterais (gutters): 16 no mobile, 24 no tablet, 32 a 48 no desktop.
- Breakpoints: 480, 768, 1024, 1280.
- Apps preenchem o viewport: sidebar de 240 a 280px, conteúdo fluido, header de 56 a 64px.

## Cor

Papéis da rampa, tanto no tema claro quanto no escuro: `bg`, `surface`, `raised`, `border`, `text`, `text-2`, `text-3`. Um `accent`, um `accent-ink` para texto sobre o destaque e quatro cores semânticas atenuadas.

- Tinja a rampa na direção do mundo com 2 a 6 por cento de saturação. As superfícies nunca devem ser lidas como uma cor.
- As bordas são a cor do texto com 8 a 12 por cento de opacidade.
- Contraste de texto: 4,5 para 1 para o corpo e para texto sobre o destaque, 3 para 1 para texto grande e para bordas de UI que carregam significado.
- O destaque cobre poucos por cento da tela: a ação primária, a seleção, um número-chave.
- O tema escuro constrói profundidade com degraus de superfície e linhas finas. O tema claro usa sombras neutras pequenas.

## Tipografia

Escolha por caráter, todas gratuitas:

| Caráter | Interface | Parceira |
| --- | --- | --- |
| Exato, técnico | Inter, Geist, IBM Plex Sans | uma mono para números |
| Caloroso, humano | DM Sans, Figtree, Instrument Sans | uma serifada somente para títulos de destaque |
| Editorial, artesanal | Source Sans 3, Inter | Newsreader, Fraunces para títulos |
| Brincalhão, ousado | Space Grotesk, Bricolage Grotesque | uma mono para rótulos pequenos |

Escala com razão de 1,2 (denso) a 1,333 (arejado): 12, 14, 16, 18, 22, 28, 36, 48, 64.

- Corpo 16 em páginas de conteúdo, 14 em apps densos. Altura de linha de 1,5 a 1,65 no corpo, de 1,1 a 1,25 em títulos.
- Dois pesos, 400 e 500. Um terceiro (600) para ênfase rara. A hierarquia vem do tamanho e da cor.
- O corpo é 400. Os títulos são 500. Um título em 400 serve só para texto de display de 56px ou mais, e o resultado deve ser conferido a olho, porque fontes sans-serif em 400 parecem finas.
- Espaçamento entre letras 0 abaixo de 20px. Tracking apertado (-0.01 a -0.03em) somente em texto grande de destaque.
- Algarismos tabulares para qualquer número que seja comparado ou alinhado.
- Use `clamp()` para títulos fluidos. Carregue no máximo duas famílias, com `font-display: swap`.

## Forma e profundidade

Escala de raios: 4, 8, 12, 16, 24, full. O dial de forma 1 favorece 2 a 6, o dial 5 favorece 12 a 24.

- Raio aninhado: o interno é igual ao externo menos o padding entre eles.
- Mesmo papel, mesmo raio. Botões, inputs e selects compartilham um só.
- A elevação tem três níveis: plano, elevado, flutuante. As sombras são neutras, suaves e pequenas.

## Movimento

- Uma curva de easing para o produto, por exemplo `cubic-bezier(0.22, 1, 0.36, 1)`.
- Durações: 120 a 180ms para feedback, 200 a 280ms para menus e popovers, 300 a 450ms para entradas.
- Anime somente `transform`, `opacity`, `color`, `background-color`, `border-color`. Nomeie-as em `transition`.
- No máximo uma animação de entrada ao carregar. Respeite `prefers-reduced-motion`.

## Arquivo de tokens

```css
:root {
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-6: 24px; --space-8: 32px; --space-12: 48px; --space-16: 64px;
  --radius-sm: 4px; --radius-md: 8px; --radius-lg: 12px; --radius-xl: 16px;
  --bg: #…; --surface: #…; --raised: #…; --border: color-mix(in srgb, var(--text) 10%, transparent);
  --text: #…; --text-2: #…; --text-3: #…; --accent: #…; --accent-ink: #…;
  --font-ui: …; --font-mono: …;
  --ease: cubic-bezier(0.22, 1, 0.36, 1); --dur-fast: 150ms; --dur-base: 240ms;
}
```

Em um projeto com Tailwind, tema ou biblioteca de componentes, coloque os mesmos tokens na configuração própria desse sistema, em vez de criar um novo arquivo.
