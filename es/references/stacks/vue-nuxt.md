# Vue y Nuxt

## Estructura
- Componentes de archivo único con `<script setup>`, una plantilla y `<style scoped>`. Primero las primitivas y luego las pantallas, en `components/` (Nuxt las importa automáticamente).
- Los tokens viven en propiedades personalizadas de CSS dentro de una hoja de estilos global (`assets/css/tokens.css`, importada desde `nuxt.config` o `main.ts`). Los estilos con ámbito leen `var(--token)`.
- Usa `v-bind()` en CSS solo para valores que deban venir del estado. Todo lo demás es un token.
- Para dar estilo a las partes internas de un componente hijo, usa `:deep()` con moderación. Prefiere props, slots o variables CSS.

## Nuxt
- Fuentes mediante `@nuxtjs/google-fonts` o `@nuxt/fonts`, imágenes mediante `@nuxt/image` con dimensiones y `alt`.
- Tema: `@nuxtjs/color-mode` gestiona el atributo antes del primer pintado. Nuxt UI se tematiza mediante `app.config.ts`, así que define allí los colores y el radio de la dirección en lugar de sobrescribir clases.
- Estados de carga y de error: `<NuxtLoadingIndicator>`, `error.vue` y `status` de `useFetch` para la interfaz pendiente y de error.

## Accesibilidad y estados
- Usa `<button>` y `<NuxtLink>`, nunca un `div` clicable. Vincula los atributos `aria-*` de forma explícita. Usa `<Teleport>` para los modales, atrapa el foco y restáuralo al cerrar. Usa `<Transition>` con clases con nombre que animen solo opacity y transform.

## Señales de interfaz genérica a evitar
- Decenas de valores aislados en estilos con ámbito, `!important` para vencer a una biblioteca, objetos `:style` con colores escritos a mano, botones de ícono sin etiqueta.
