# Auditoría

Enumera cada defecto indicando dónde se encuentra. Márcalo como P0 (rompe el uso o la confianza), P1 (claramente parece generado o inconsistente) o P2 (pulido). Corrige en ese orden.

## Color y superficie

- P1: Degradados de un tono a otro en fondos, tarjetas, botones o elementos activos, sobre todo de morado a azul o a rosa.
- P1: Texto con degradado en títulos, números o logotipos.
- P1: Resplandores de color, sombras de color, bordes de neón, manchas difuminadas detrás del contenido.
- P1: Tarjetas de vidrio con un borde interior brillante.
- P1: Cinco matices casi idénticos para el texto. Tres roles bastan.
- P1: Todo está resaltado, así que nada destaca.
- P2: Superficies de negro puro o blanco puro sin tinte cuando el producto tiene un mundo.

## Tipografía

- P1: Peso 800 o 900 en los títulos, o negrita en todas partes.
- P1: Peso 300 o más ligero en el cuerpo o en los títulos, o títulos en 400 que se ven delgados para su tamaño.
- P1: Etiquetas en mayúsculas con espaciado amplio usadas para etiquetas comunes.
- P1: Espaciado de letras negativo en texto pequeño.
- P1: Más de cuatro tamaños o tres pesos en una misma vista.
- P2: Números en formatos mezclados, o sin cifras tabulares en columnas.
- P2: Cursiva usada para enfatizar.
- P0: Texto de cuerpo menor de 14px, o longitud de línea superior a 80 caracteres.

## Espaciado y composición

- P1: Valores fuera de la escala (13px, 7px, 31px) y márgenes aislados.
- P1: Filas de una misma lista con alturas o separaciones distintas.
- P1: Un grupo más cerca de sus vecinos que de sus propios elementos.
- P1: Tarjetas de una misma fila con relleno distinto.
- P1: Todo centrado y apilado: titular, texto, botones, imagen.
- P1: Una aplicación comprimida en una columna central angosta.
- P0: Desplazamiento horizontal a 390px, elementos superpuestos, texto cortado.
- P1: Una vista previa o tarjeta cortada en un borde, que muestra media línea de texto.
- P1: Un bloque flotando solo junto a un espacio vacío, o una franja vacía más alta que el espaciado entre secciones.

## Íconos e imágenes

- P1: Emojis usados como íconos o viñetas.
- P1: Mezcla de sets de íconos, tamaños o grosores de trazo.
- P1: Manchas 3D brillantes, esferas, cubos flotantes, líneas de circuito, robots, cerebros.
- P1: Texto, logotipos falsos o interfaz falsa incrustados en una imagen.
- P2: Bordes de imagen que no se integran con la página.

## Componentes

- P0: Controles sin foco visible, o color como única señal de estado.
- P1: Faltan estados hover, active, disabled, vacío, de carga o de error.
- P1: Todos los elementos son píldoras completas.
- P1: Varios botones primarios en una misma vista.
- P1: Barras arcoíris en un mismo gráfico, barras brillantes, gráficos iguales uno junto a otro.
- P1: Tarjetas de estadísticas rellenadas con sparklines, íconos, mosaicos de íconos de color o minibarras.
- P1: Insignias en forma de píldora como `Nuevo`, `Beta` o `PRO` en todo.
- P2: Un logotipo hecho de un mosaico con degradado y una chispa.

## Textos

- P1: Titulares de saludo, signos de exclamación, palabras de bombo (potencia, sin fricciones, desbloquea, magia, revoluciona).
- P1: Un titular que serviría para cualquier producto.
- P1: Datos de relleno, lorem ipsum, `[X]`, `123,456`.
- P1: Afirmaciones no verificables (`Con la confianza de más de 10.000 equipos`, `10 veces más rápido`), cinco estrellas sin fuente.
- P2: Puntos finales en etiquetas cortas, `Busca lo que sea...` donde `Buscar` basta.

## Movimiento

- P1: Pulso, ping, shimmer, flotación o parallax en bucle sobre elementos que no están en vivo.
- P1: `transition: all`, rebote o sobreimpulso, escala en hover sobre tarjetas.
- P1: Animar width, height, top, left o desenfoques grandes.
- P2: Muchas curvas de easing y duraciones distintas.

## Salud del código

- P0: Imágenes, fuentes, scripts o estilos que apuntan a archivos que no existen.
- P1: Una biblioteca de componentes dejada con su tema predeterminado, o sobrescrita con `!important` en lugar de aplicarle un tema.
- P1: Colores, tamaños o sombras escritos a mano fuera del archivo de tokens.
- P1: `div` usado como botón o enlace, etiquetas faltantes, `alt` faltante.
- P1: Anchos fijos en píxeles que se rompen en otros viewports.
- P2: CSS sin usar, reglas duplicadas, `!important` usado para ganar conflictos.

## Decide cuánto cambiar

- Muchos P1 en color, tipografía y textos: revisión completa.
- Unos pocos P1 y P2 en una pantalla diseñada: repara solo esos y conserva el sistema.
- Nada por encima de P2: di que la pantalla está bien, sugiere como máximo tres refinamientos con valores exactos y detente.
