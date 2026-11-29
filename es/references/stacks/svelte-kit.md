# Svelte y SvelteKit

## Estructura
- Los componentes son archivos `.svelte` con marcado, script y un `<style>` con ámbito. Construye las primitivas en `src/lib/components` y compón las rutas en `src/routes`.
- Los tokens son propiedades personalizadas de CSS en una hoja de estilos global importada en el `+layout.svelte` raíz. Los estilos con ámbito usan `var(--token)`. Usa `:global()` solo para el archivo de tokens y los resets.
- Usa `class:name={cond}` y `style:--x={value}` para pasar el estado al CSS, en lugar de armar cadenas de clases.

## SvelteKit
- Carga las fuentes con un `<link>` en `app.html` o con un `@font-face` autoalojado, y define `lang` y el atributo del tema en `app.html` para evitar un destello.
- Estados de carga, vacío y error: `{#await}`, `{#if}`/`{:else}`, `+error.svelte` y `navigating` de `$app/stores` para la interfaz pendiente.
- Transiciones: `transition:fade`, `fly` con distancias pequeñas y el easing del proyecto. Evita los easings con rebote.

## Accesibilidad
- El compilador de Svelte advierte de problemas de a11y (falta de `alt`, elementos no interactivos clicables, etiquetas faltantes). Trata esas advertencias como defectos, no como ruido. Usa `<button>`, `<a>` y `<dialog>`.

## Señales de interfaz genérica a evitar
- Colores escritos a mano y repetidos en el `<style>` de cada componente, `on:click` en un `div`, emojis usados como íconos, una transición en cada elemento.
