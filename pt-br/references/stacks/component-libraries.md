# Bibliotecas de componentes

Aplique o tema da biblioteca. Não lute contra ela com sobrescritas e não deixe o visual padrão. Cada biblioteca traz um padrão reconhecível, e entregar esse padrão é o sinal mais comum de resultado sem acabamento.

| Biblioteca | Tema por meio de | Visual padrão a substituir |
| --- | --- | --- |
| **shadcn/ui** (Radix e Tailwind) | Variáveis CSS em `globals.css` (`--background`, `--foreground`, `--primary`, `--radius` e as demais), os componentes copiados para o seu repositório, `components.json` | O tema neutro zinc ou slate, o raio padrão, as fontes padrão |
| **Radix Themes** | `<Theme accentColor grayColor radius scaling>` e variáveis CSS | As escalas padrão de destaque e de cinza |
| **Radix Primitives, Headless UI, React Aria, Ark UI** | Sem estilo. Você escreve todo o estilo a partir dos tokens, e a biblioteca fornece comportamento e acessibilidade | Nada a substituir, mas todo estado ainda precisa de estilo |
| **MUI** | `createTheme` (`palette`, `typography`, `shape.borderRadius`, `components.*.styleOverrides` e `defaultProps`) | Azul `#1976d2`, Roboto, sombras de elevação pesadas, botões em caixa alta |
| **Chakra UI** | v3 `createSystem` e tokens e recipes de `defineConfig`, v2 `extendTheme` | Esquemas teal e azul padrão, raio padrão |
| **Mantine** | `createTheme` (`primaryColor`, `colors`, `fontFamily`, `defaultRadius`, `components`) | O azul padrão e o raio padrão |
| **Ant Design** | `ConfigProvider theme={{ token, components, algorithm }}` | O azul padrão `#1677ff`, densidade compacta de aplicação corporativa |
| **Bootstrap** | Variáveis Sass antes da importação (`$primary`, `$font-family-base`, `$border-radius`) ou variáveis `--bs-*` | O azul padrão `#0d6efd`, raios, sombras e aparência de utilitários padrão |
| **DaisyUI** | Um tema personalizado na configuração do Tailwind ou na configuração do plugin CSS | Os temas de fábrica |
| **PrimeVue, PrimeNG, Vuetify, Quasar, Angular Material, Nuxt UI** | A API de preset ou tema de cada uma (design tokens ou configuração de tema) | O preset de fábrica |

## Regras
- Defina uma única vez no tema a paleta, o raio, a fonte, a densidade e a sombra da direção, e depois use os componentes sem sobrescritas por instância.
- Preserve o comportamento de acessibilidade da biblioteca (gerenciamento de foco, teclado, ARIA). Nunca o remova para reestilizar.
- Se um visual necessário não puder ser alcançado pela API de tema, envolva o componente uma vez em um pequeno componente local, em vez de espalhar sobrescritas.
- Use o conjunto de ícones da própria biblioteca ou um único conjunto (lucide, Phosphor, Tabler), não vários.
- Os dois temas (claro e escuro) passam pelo recurso de modo de cor da biblioteca, não por CSS duplicado.

## Vícios a evitar
- Uma página que se reconhece como demo de uma biblioteca, todos os botões com tamanho e cor padrão, sombras padrão da biblioteca em todo card, sobrescritas com `!important`, três conjuntos de ícones na mesma tela.
