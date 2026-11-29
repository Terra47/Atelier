# Component libraries

Theme the library. Do not fight it with overrides and do not leave its default look. Each library ships a recognizable default, and shipping that default is the most common sign of unstyled output.

| Library | Theme it through | Default look to replace |
| --- | --- | --- |
| **shadcn/ui** (Radix and Tailwind) | CSS variables in `globals.css` (`--background`, `--foreground`, `--primary`, `--radius`, and the rest), the components copied into your repo, `components.json` | The zinc or slate neutral theme, default radius, default fonts |
| **Radix Themes** | `<Theme accentColor grayColor radius scaling>` and CSS variables | The default accent and gray scales |
| **Radix Primitives, Headless UI, React Aria, Ark UI** | Unstyled. You write all styling from the tokens, and the library gives behavior and accessibility | Nothing to replace, but every state still needs styling |
| **MUI** | `createTheme` (`palette`, `typography`, `shape.borderRadius`, `components.*.styleOverrides` and `defaultProps`) | Blue `#1976d2`, Roboto, heavy elevation shadows, uppercase buttons |
| **Chakra UI** | v3 `createSystem` and `defineConfig` tokens and recipes, v2 `extendTheme` | Default teal and blue schemes, default radius |
| **Mantine** | `createTheme` (`primaryColor`, `colors`, `fontFamily`, `defaultRadius`, `components`) | The default blue and the default radius |
| **Ant Design** | `ConfigProvider theme={{ token, components, algorithm }}` | The default blue `#1677ff`, compact enterprise density |
| **Bootstrap** | Sass variables before import (`$primary`, `$font-family-base`, `$border-radius`) or `--bs-*` variables | The default blue `#0d6efd`, default radii, shadows and utility look |
| **DaisyUI** | A custom theme in the Tailwind config or CSS plugin config | The stock themes |
| **PrimeVue, PrimeNG, Vuetify, Quasar, Angular Material, Nuxt UI** | Their preset or theme API (design tokens or theme config) | The stock preset |

## Rules
- Set the direction's palette, radius, font, density and shadow once in the theme, then use components without per-instance overrides.
- Keep the library's accessibility behavior (focus management, keyboard, ARIA). Never remove it to restyle.
- If a needed look cannot be reached through the theme API, wrap the component once in a small local component, instead of scattering overrides.
- Use the library's own icon set or one set (lucide, Phosphor, Tabler), not several.
- Both themes (light and dark) go through the library's color-mode feature, not duplicated CSS.

## Slop to watch for
- A page that is recognizable as a library's demo, every button the default size and color, library default shadows on every card, `!important` overrides, three icon sets in one screen.
