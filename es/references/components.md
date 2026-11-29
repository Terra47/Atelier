# Componentes

Construye cada componente una sola vez a partir de los tokens, dale todos sus estados y reutilízalo. Mismo rol, misma apariencia.

## Botones

- Un solo primario por vista. Un secundario va a su lado, más discreto. Todo lo demás es un botón de texto o un enlace.
- Alturas de 32 (compacto), 40 (predeterminado), 48 (hero o táctil). Relleno lateral de 1,5 a 2 veces el relleno vertical.
- Primario: relleno de acento con `accent-ink`, o el color del texto como relleno en diseños neutros. Secundario: superficie con un borde fino.
- Estados: hover es un pequeño paso de superficie o de color; active se desplaza 1px o escala a 0,98; focus-visible muestra un anillo de 2px con desplazamiento de 2px; disabled reduce el contraste y establece `aria-disabled` o `disabled`; loading conserva el ancho y muestra un spinner o un cambio de etiqueta.
- La etiqueta es un verbo más un objeto: `Guardar cambios`, `Iniciar prueba`. Sin punto final.

## Formularios

- Etiqueta encima del campo, siempre visible. El placeholder muestra un ejemplo, nunca reemplaza a la etiqueta.
- Altura del campo de 40 a 48, radio tomado del token de controles, texto de 16px para que los navegadores móviles no hagan zoom.
- Texto de ayuda debajo, en `text-2`. El error lo reemplaza, con el color de error, un ícono y palabras, nunca solo con color.
- Valida al perder el foco y, una vez mostrado un error, en vivo. Indica qué hacer: `Usa al menos 8 caracteres`.
- Define correctamente `type`, `autocomplete`, `inputmode` y `required`. Agrupa los formularios largos en secciones con títulos.
- Una columna por defecto. Combina dos campos cortos solo cuando van juntos (ciudad y código postal).

## Navegación

- Barra superior: logotipo, los enlaces reales, una acción. Iniciar sesión es un enlace de texto. Altura de 56 a 64.
- Barra lateral: de 240 a 280 de ancho, filas de 32 a 36 de alto con 2 a 4 entre ellas, íconos en una sola columna, etiquetas de sección con 24 por encima y 8 por debajo.
- Elemento activo: un paso de superficie y una línea fina, no un degradado. Márcalo con `aria-current`.
- Móvil: los enlaces se contraen en un único control de menú, o en una barra inferior de cinco elementos como máximo con etiquetas.

## Tarjetas y superficies

- Un paso de superficie y una línea fina, o una sombra neutra pequeña. No ambos con intensidad.
- Las tarjetas de una misma fila comparten relleno (20 a 24) y radio. El contenido interior sigue la regla del radio anidado.
- Las tarjetas interactivas se pueden pulsar por completo, muestran un paso de superficie en hover y tienen anillo de foco. Las tarjetas estáticas no fingen ser pulsables.

## Tablas y listas

- El encabezado es discreto: pequeño, `text-2`, en minúsculas con mayúscula inicial. Filas de 40 a 48 con una línea fina entre ellas, sin cebra marcada.
- El texto se alinea a la izquierda; los números, a la derecha con cifras tabulares, con un formato por columna. Las unidades van en el encabezado.
- Encabezado fijo en tablas largas. El hover de fila es un paso tenue de superficie. Las filas seleccionadas y las enfocadas deben verse distintas entre sí.
- Tabla vacía: una razón breve y la siguiente acción. Nunca un marco vacío.

## Gráficos

- Un gráfico principal, claramente el elemento de datos más grande. Los demás datos usan otra forma: una lista ordenada con barras delgadas, o una tabla corta.
- Elige el tipo según los datos: tendencia como línea, comparación como barras, proporción como una barra apilada o una lista, meta como barra de progreso.
- Un acento por gráfico para la serie que importa; todo lo demás en pasos neutros. Varios tonos solo cuando hay que distinguir las series.
- Cuadrícula tenue, etiquetas tenues, etiquetas directas en lugar de leyenda cuando sea posible, unidades en el eje.

## Tarjetas de estadísticas

- Etiqueta, cifra grande, variación con su referencia (`+12 % frente al mes anterior`). Nada más.
- Las tarjetas de una misma fila comparten altura. Varía los anchos entre filas para que la cuadrícula tenga ritmo.

## Superposiciones y retroalimentación

- Modal: un solo propósito, un título, una acción primaria, se cierra con Escape y al hacer clic fuera, con el foco atrapado y restaurado.
- Los menús y popovers se abren donde se activaron, con un fundido y un ascenso de 6 a 10px.
- Toast: breve, en una esquina, de 4 a 6 segundos, con opción de deshacer cuando la acción se pueda deshacer.

## Estados que toda vista necesita

| Estado | Regla |
| --- | --- |
| Vacío | Explica por qué está vacío y ofrece la siguiente acción |
| Carga | Esqueleto con la composición final, sin desplazamiento de diseño |
| Error | Indica qué falló y qué intentar, ofrece reintentar |
| Parcial | Muestra lo que cargó, marca lo que no |
| Éxito | Confirma con discreción, conserva el lugar del usuario |

## Íconos

Un set, un tamaño (16 o 20), un trazo (1,5), en el color del rol de texto. Los íconos que no aportan nada se eliminan. Los botones con solo ícono tienen un nombre accesible.
