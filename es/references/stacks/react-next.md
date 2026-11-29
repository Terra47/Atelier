# React, Next.js, Remix y Vite React

## Estructura
- Un componente por archivo, con el nombre de su rol. Construye primero las primitivas (Button, Input, Card, Badge, Stack) y luego compón las pantallas. Las props expresan variantes (`variant`, `size`), no cadenas de clases aisladas.
- Mantén los tokens en propiedades personalizadas de CSS (`:root` y un selector `[data-theme]`), leídas por el método de estilos que use el proyecto. No dupliques los valores de los tokens en JS, salvo que un gráfico o un canvas los necesite.
- Respeta el método de estilos existente: CSS Modules, Tailwind, styled-components, Emotion, vanilla-extract o CSS puro.

## Next.js
- App Router: los componentes de servidor no pueden usar hooks ni APIs del navegador. Pon la interactividad (menús, modales, cambio de tema) en pequeños componentes `"use client"` y deja las páginas en el servidor.
- Usa `next/font` para las fuentes (sin saltos de composición, autoalojadas) y `next/image` con `width`, `height` y `alt` reales.
- Cambio de tema: define el atributo del tema antes del primer pintado para evitar un destello, por ejemplo con un script en línea en el layout raíz.
- Los estados de carga y de error tienen sus propios archivos (`loading.tsx`, `error.tsx`, `not-found.tsx`). Úsalos para los estados vacío, de carga y de error que exige la skill.

## Remix y React Router
- Usa `ErrorBoundary` a nivel de ruta y una interfaz pendiente basada en el estado de navegación para los mismos estados.

## Accesibilidad y estados
- Usa elementos nativos. Un `div` con `onClick` es un defecto. Gestiona el foco al cambiar de ruta y al abrir y cerrar un modal. Prefiere `dialog` o una primitiva probada para los modales y menús.
- Formularios: controlados o no controlados, pero con etiquetas, `aria-describedby` para los errores y un estado pendiente al enviar.

## Señales de interfaz genérica a evitar
- `style={{...}}` en línea lleno de valores escritos a mano, un bucle de animación en `useEffect`, emojis en el texto del JSX, un `Button` sin estado hover ni focus, un único `App.tsx` gigante.
