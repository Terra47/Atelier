# Fundamentos

Valores predeterminados para el archivo de tokens. Los diales de la ficha de dirección los modifican. Cuando el proyecto ya tiene un buen sistema, conserva sus valores y corrige solo cómo se usan.

## Espaciado

Unidad base de 4px, con pasos en una escala: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.

- Dentro de los controles: 8 a 16. Entre elementos relacionados: 4 a 12. Entre grupos: 16 a 32. Entre secciones: 48 a 96 (landing de 96 a 160).
- El espacio dentro de un grupo es siempre menor que el espacio entre grupos.
- Cosas iguales reciben espacio igual. Todas las filas de una lista comparten una misma altura y una misma separación.
- Dial de densidad: 1 usa los valores altos, 5 los valores bajos y alturas de fila compactas.

## Composición

- Ancho del contenido: prosa de 60 a 72 caracteres, columna de lectura de 680px como máximo, contenido de aplicaciones de 1200 a 1440px, contenedor de landing de 1120 a 1200px.
- Márgenes laterales: 16 en móvil, 24 en tableta, 32 a 48 en escritorio.
- Breakpoints: 480, 768, 1024, 1280.
- Las aplicaciones llenan el viewport: barra lateral de 240 a 280px, contenido fluido, encabezado de 56 a 64px.

## Color

Roles de la rampa, tanto en claro como en oscuro: `bg`, `surface`, `raised`, `border`, `text`, `text-2`, `text-3`. Un `accent`, un `accent-ink` para el texto sobre el acento y cuatro colores semánticos apagados.

- Tiñe la rampa hacia el mundo con una saturación de 2 a 6 por ciento. Las superficies nunca deben leerse como un color.
- Los bordes son el color del texto con una opacidad de 8 a 12 por ciento.
- Contraste del texto: 4,5 a 1 para el cuerpo y para el texto sobre el acento; 3 a 1 para texto grande y para bordes de interfaz que transmiten significado.
- El acento cubre unos pocos puntos porcentuales de la pantalla: la acción principal, la selección, una cifra clave.
- El tema oscuro construye profundidad con pasos de superficie y líneas finas. El tema claro usa sombras neutras pequeñas.

## Tipografía

Elige según el carácter, todas gratuitas:

| Carácter | Interfaz | Compañera |
| --- | --- | --- |
| Exacto, técnico | Inter, Geist, IBM Plex Sans | una monoespaciada para cifras |
| Cálido, humano | DM Sans, Figtree, Instrument Sans | una serif solo para títulos |
| Editorial, artesanal | Source Sans 3, Inter | Newsreader, Fraunces para titulares |
| Lúdico, atrevido | Space Grotesk, Bricolage Grotesque | una monoespaciada para etiquetas pequeñas |

Escala con una razón de 1,2 (denso) a 1,333 (aireado): 12, 14, 16, 18, 22, 28, 36, 48, 64.

- Cuerpo de 16 en páginas de contenido, 14 en aplicaciones densas. Interlineado de 1,5 a 1,65 para el cuerpo, de 1,1 a 1,25 para los títulos.
- Dos pesos, 400 y 500. Un tercero (600) para énfasis poco frecuentes. La jerarquía viene del tamaño y del color.
- El cuerpo va en 400. Los títulos van en 500. Un título en 400 es solo para texto de display de 56px o más, y el resultado debe revisarse a simple vista, porque las tipografías sans-serif en 400 se ven delgadas.
- Espaciado de letras 0 por debajo de 20px. Espaciado ajustado (-0,01 a -0,03em) solo en texto de display grande.
- Cifras tabulares para todo número que se compare o se alinee.
- Usa `clamp()` para titulares fluidos. Carga como máximo dos familias, con `font-display: swap`.

## Forma y profundidad

Escala de radios: 4, 8, 12, 16, 24, full. El dial de forma 1 favorece de 2 a 6; el dial 5 favorece de 12 a 24.

- Radio anidado: el radio interior es igual al exterior menos el relleno que hay entre ambos.
- Mismo rol, mismo radio. Botones, campos y selectores comparten uno.
- La elevación tiene tres niveles: plano, elevado, flotante. Las sombras son neutras, suaves y pequeñas.

## Movimiento

- Una sola curva de easing para todo el producto, por ejemplo `cubic-bezier(0.22, 1, 0.36, 1)`.
- Duraciones: 120 a 180ms para retroalimentación, 200 a 280ms para menús y popovers, 300 a 450ms para entradas.
- Anima solo `transform`, `opacity`, `color`, `background-color`, `border-color`. Nómbralas en `transition`.
- Como máximo una animación de entrada al cargar. Respeta `prefers-reduced-motion`.

## Archivo de tokens

```css
:root {
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-6: 24px; --space-8: 32px; --space-12: 48px; --space-16: 64px;
  --radius-sm: 4px; --radius-md: 8px; --radius-lg: 12px; --radius-xl: 16px;
  --bg: #…; --surface: #…; --raised: #…; --border: color-mix(in srgb, var(--text) 10%, transparent);
  --text: #…; --text-2: #…; --text-3: #…; --accent: #…; --accent-ink: #…;
  --font-ui: …; --font-mono: …;
  --ease: cubic-bezier(0.22, 1, 0.36, 1); --dur-fast: 150ms; --dur-base: 240ms;
}
```

En un proyecto con Tailwind, con un tema propio o con una biblioteca de componentes, coloca los mismos tokens en la configuración de ese sistema en lugar de crear un archivo nuevo.
