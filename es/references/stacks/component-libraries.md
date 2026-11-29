# Bibliotecas de componentes

Aplícale un tema a la biblioteca. No luches contra ella con sobrescrituras ni dejes su aspecto predeterminado. Cada biblioteca trae un aspecto por defecto reconocible, y entregar ese aspecto es la señal más común de una salida sin diseñar.

| Biblioteca | Aplicar el tema mediante | Aspecto predeterminado a reemplazar |
| --- | --- | --- |
| **shadcn/ui** (Radix y Tailwind) | Variables CSS en `globals.css` (`--background`, `--foreground`, `--primary`, `--radius` y las demás), los componentes copiados a tu repositorio, `components.json` | El tema neutro zinc o slate, el radio predeterminado, las fuentes predeterminadas |
| **Radix Themes** | `<Theme accentColor grayColor radius scaling>` y variables CSS | Las escalas de acento y de gris predeterminadas |
| **Radix Primitives, Headless UI, React Aria, Ark UI** | Sin estilos. Escribes todo el estilo a partir de los tokens, y la biblioteca aporta el comportamiento y la accesibilidad | Nada que reemplazar, pero cada estado sigue necesitando estilo |
| **MUI** | `createTheme` (`palette`, `typography`, `shape.borderRadius`, `components.*.styleOverrides` y `defaultProps`) | El azul `#1976d2`, Roboto, sombras de elevación pesadas, botones en mayúsculas |
| **Chakra UI** | v3 `createSystem` y los tokens y recetas de `defineConfig`, v2 `extendTheme` | Los esquemas teal y azul predeterminados, el radio predeterminado |
| **Mantine** | `createTheme` (`primaryColor`, `colors`, `fontFamily`, `defaultRadius`, `components`) | El azul predeterminado y el radio predeterminado |
| **Ant Design** | `ConfigProvider theme={{ token, components, algorithm }}` | El azul predeterminado `#1677ff`, la densidad compacta de aspecto empresarial |
| **Bootstrap** | Variables Sass antes de la importación (`$primary`, `$font-family-base`, `$border-radius`) o variables `--bs-*` | El azul predeterminado `#0d6efd`, los radios, las sombras y el aspecto de las utilidades predeterminados |
| **DaisyUI** | Un tema propio en la configuración de Tailwind o en la configuración del plugin CSS | Los temas de fábrica |
| **PrimeVue, PrimeNG, Vuetify, Quasar, Angular Material, Nuxt UI** | Su API de presets o de temas (tokens de diseño o configuración de tema) | El preset de fábrica |

## Reglas
- Define una sola vez en el tema la paleta, el radio, la fuente, la densidad y la sombra de la dirección, y luego usa los componentes sin sobrescrituras por instancia.
- Conserva el comportamiento de accesibilidad de la biblioteca (gestión del foco, teclado, ARIA). Nunca lo quites para cambiar el estilo.
- Si un aspecto necesario no se alcanza con la API de temas, envuelve el componente una sola vez en un pequeño componente local, en lugar de esparcir sobrescrituras.
- Usa el set de íconos de la propia biblioteca o un único set (lucide, Phosphor, Tabler), no varios.
- Ambos temas (claro y oscuro) pasan por la función de modo de color de la biblioteca, no por CSS duplicado.

## Señales de interfaz genérica a evitar
- Una página que se reconoce como la demo de una biblioteca, todos los botones con el tamaño y el color predeterminados, sombras predeterminadas de la biblioteca en cada tarjeta, sobrescrituras con `!important`, tres sets de íconos en una misma pantalla.
