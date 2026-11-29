# Tailwind

## Tokens
- v4: define los tokens en CSS con `@theme { --color-*: ...; --spacing: ...; --radius-*: ...; --font-*: ... }`. v3: `theme.extend` en `tailwind.config`.
- Reemplaza los nombres de la paleta predeterminada que estén en uso por los roles de la dirección (`bg`, `surface`, `text`, `accent`), o asígnalos como variables CSS semánticas para que los temas claro y oscuro cambien variables y no clases.
- Mantén la escala de espaciado sobre la base de 4px. Elimina o evita los pasos que el diseño no usa.

## Escribir clases
- Nada de valores arbitrarios (`mt-[13px]`, `w-[347px]`, `bg-[#7c3aed]`) cuando existe un token. Agrega el token.
- Agrupa las clases en un orden consistente: composición, caja, tipografía, color, estado, responsive.
- Las cadenas de clases repetidas se vuelven un componente o una variante de `cva`, no copiar y pegar.
- Usa anillos `focus-visible:`, variantes `motion-reduce:`, `tabular-nums`, `text-balance` y `transition-colors` (nunca `transition-all`).
- Modo oscuro: elige una sola estrategia (`class` o `media`) y úsala en todas partes.

## Señales de interfaz genérica a evitar
- `bg-gradient-to-r from-purple-500 to-pink-500`, `bg-clip-text text-transparent`, `shadow-purple-500/50`, `animate-pulse`, `hover:scale-105`, `rounded-full` en todos los elementos, `font-extrabold`, `tracking-widest uppercase` en las etiquetas, `indigo` o `violet` predeterminados como acento.

## Comprobaciones
`verify.mjs` lee las clases de Tailwind en busca de degradados, resplandores, bucles, escala en hover, pesos, espaciado de mayúsculas y valores arbitrarios fuera de la escala.
