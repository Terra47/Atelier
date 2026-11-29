# Astro

## Estructura
- Los componentes `.astro` se renderizan como HTML estático con `<style>` con ámbito. Layouts en `src/layouts`, primitivas en `src/components`, páginas en `src/pages`.
- Los tokens son propiedades personalizadas de CSS en una hoja de estilos global importada por el layout base. Los estilos con ámbito las leen con `var(--token)`. Usa `<style is:global>` solo para el archivo de tokens y los resets.
- Agrega interactividad solo donde haga falta, como islas (`client:visible`, `client:idle`), y prefiere unas pocas líneas de script o CSS puro antes que una isla de framework para un menú o un interruptor.

## Contenido e imágenes
- Usa `astro:assets` (`<Image>`) para imágenes adaptables, con dimensiones, carga diferida y `alt`. Las colecciones de contenido aportan el contenido real y verosímil que piden las reglas de textos.
- Fuentes: la Fonts API o un `@font-face` autoalojado con `font-display: swap`.

## Islas de framework
- Cuando existe una isla de React, Vue o Svelte, sigue el archivo de ese framework para la isla y comparte los tokens mediante variables CSS para que la isla y la página coincidan.

## Señales de interfaz genérica a evitar
- Hidratar toda la página con `client:load`, una isla de framework para contenido estático, valores de tokens duplicados en varios bloques con ámbito.
