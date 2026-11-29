# Angular

## Estructura
- Componentes standalone con una plantilla y una hoja de estilos del componente (`styleUrl`). Construye las primitivas en una carpeta compartida y compón las pantallas de cada funcionalidad a partir de ellas. Usa la convención `.scss` o `.css` del proyecto.
- Los tokens son propiedades personalizadas de CSS en `src/styles.scss`, leídas desde los estilos de los componentes. Los estilos de componente están encapsulados por defecto. Pasa el diseño mediante variables, no con `::ng-deep`.
- Usa el nuevo control de flujo (`@if`, `@for`) y signals donde la versión del proyecto los tenga, y sigue la versión que ya está en uso.

## Angular Material
- Aplícale un tema mediante la API de temas de Material (v18 en adelante: el mixin `mat.theme` con `color`, `typography` y `density`; versiones anteriores: `mat.define-light-theme`). Define allí la paleta, la tipografía y la densidad de la dirección, y usa `--mat-sys-*` y los tokens de componente para el ajuste fino.
- No dejes el morado o azul predeterminado de Material, las sombras de elevación predeterminadas ni el Roboto predeterminado si la dirección eligió otra cosa.

## Estados y accesibilidad
- Usa el CDK para el atrapado de foco, el overlay y las primitivas de a11y. Formularios reactivos con `mat-error` o un texto de error propio ligado al campo. Usa `NgOptimizedImage` con dimensiones y `alt`.
- Estados de carga y vacío con `@if` sobre el estado de la solicitud, y un estado de error con una acción para reintentar.

## Señales de interfaz genérica a evitar
- Sobrescrituras con `::ng-deep` por todas partes, `!important`, un tema de Material dejado con sus valores predeterminados, `(click)` en un `div`.
