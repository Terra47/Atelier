# Solid, Qwik y Lit (web components)

## Solid y SolidStart
- JSX como React, con `class` en lugar de `className` y reactividad de grano fino. Los componentes se ejecutan una sola vez, así que lee los signals dentro del JSX o de los efectos, no en el nivel superior del componente.
- Da estilo con el método del proyecto (CSS Modules, Tailwind, vanilla-extract). Los tokens permanecen en propiedades personalizadas de CSS.
- Usa `<Show>`, `<For>`, `<Suspense>` y `<ErrorBoundary>` para los estados vacío, de carga y de error.

## Qwik y Qwik City
- Los componentes son reanudables, así que evita trabajo en el momento de la carga. Estilos con `useStylesScoped$` o el método de CSS del proyecto. Mantén los tokens en una hoja de estilos global.
- Usa los datos de `routeLoader$` y los estados de `<Resource>` o `useTask$` para la interfaz de carga y de error. Mantén las imágenes con dimensiones y `alt`.

## Lit y web components nativos
- El Shadow DOM aísla los estilos, pero las propiedades personalizadas de CSS lo atraviesan. Define los tokens en `:root` y léelos en el `static styles` de cada componente con `var(--token)`.
- Expón ganchos de estilo de forma deliberada con `::part()` y propiedades personalizadas documentadas, y usa `<slot>` para el contenido.
- Los custom elements asociados a formularios necesitan etiquetas, `ElementInternals` y manejo del foco. Prefiere elementos nativos dentro de la shadow root.

## Señales de interfaz genérica a evitar
- Colores escritos a mano en los estilos de cada componente, botones hechos con `div`, ningún anillo de foco dentro de las shadow roots (`:focus-visible` hay que escribirlo también allí), animaciones que nunca se detienen.
