# Auditoría

Una auditoría responde tres preguntas: qué está roto, qué es débil y hasta dónde debe llegar el trabajo. Tiene tres capas, una puntuación por cada dimensión, un mapa de oportunidades y un nivel de ambición recomendado. Aplícala a cualquier interfaz que exista, a una página en vivo (después de un snapshot) y a un competidor o una referencia cuando el usuario lo pida.

## Cómo ejecutarla

1. **Reúne el material.**
   - Código o un archivo: úsalo y renderízalo con `node scripts/shoot.mjs <archivo>`.
   - Una página en vivo: `node scripts/snapshot.mjs <url https> <carpeta>` guarda la página renderizada y dos capturas de pantalla. Mira la captura de la página en vivo, compárala con la página guardada y di qué perdió el snapshot (arte dibujado por scripts, contenido detrás de un inicio de sesión, contenido que carga al hacer scroll). Lee un sitio solo con el consentimiento de su propietario.
   - Solo una captura de pantalla: describe lo que ves, marca todo hallazgo a nivel de código como no verificado y dilo.
2. **Mide.** `node scripts/verify.mjs <ruta>` enumera los defectos de la capa 1. `node scripts/inspect.mjs <ruta>` cuenta campos, acciones, tamaños de texto, colores, valores de espaciado y estados, y genera las señales de la capa 2.
3. **Mira.** Abre las capturas a 1440 y 390 y anota lo que ves primero, segundo y tercero.
4. **Puntúa, mapea, recomienda.** Usa las secciones de abajo.

## Capa 1. Defectos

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
- P0: Texto menor de 12px, o longitud de línea superior a 80 caracteres.
- P1: Texto de cuerpo menor de 14px, o campos de entrada menores de 16px en un diseño para teléfono (los navegadores amplían la página al recibir el foco).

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

## Capa 2. Experiencia y estructura

La capa 1 encuentra lo que está mal. Esta capa encuentra lo que pesa más de lo necesario. Cada pregunta se responde primero a partir de la captura de pantalla y después a partir de `inspect.mjs`. Escribe la respuesta y la evidencia.

| Dimensión | Pregunta | Evidencia que usar |
| --- | --- | --- |
| **Claridad de la función** | ¿Puede un desconocido decir en cinco segundos para qué sirve esta pantalla y qué hacer? | La primera lectura en la captura, el h1, el número de acciones |
| **Jerarquía** | ¿Hay una primera lectura, una segunda y una tercera? ¿O todo compite? | Escalones de tamaño, peso y color, el número de tamaños distintos, el número de acentos |
| **Reducción** | ¿Todo lo que hay en la pantalla es necesario ahora? ¿Qué se puede quitar, combinar o pedir más tarde? | Controles de formulario, acciones, enlaces, secciones, palabras |
| **Flujo** | ¿Cuántos pasos, campos y decisiones hay entre la persona y su objetivo? | Controles y pasos contados, marcas de obligatorio, lo que se pide antes de dar valor |
| **Retroalimentación y estados** | ¿La interfaz dice lo que está pasando: hover, foco, carga, vacío, error, éxito? | Conteo de estados de `inspect.mjs`, los estados observados |
| **Adaptación** | ¿Funciona en un teléfono, con teclado, con una fuente más grande, en oscuro? | La captura a 390, los breakpoints, los estilos de foco, las reglas de tema |

Señales de `inspect.mjs` y lo que suelen significar:

| Señal | Suele significar |
| --- | --- |
| Más de 5 controles de formulario | Candidato a reducción. Pregunta qué campos se pueden posponer, inferir o eliminar |
| Más de 3 acciones en una vista | Acciones que compiten. Elige una primaria |
| Más de 7 tamaños de fuente, o 4 pesos | Una escala tipográfica suelta |
| Más de un tono cromático | Más de un acento, o colores de marcas de terceros a la vista |
| Espaciado fuera de la escala por encima del 20 por ciento | No hay sistema de espaciado |
| Sin estilos hover ni focus-visible | Estados faltantes |
| Un h1 de más de 12 o de menos de 2 palabras | Un titular débil o ausente |

Una señal es una pregunta, no un veredicto. Un panel con 12 controles puede estar bien.

## Capa 3. Estrategia y contenido

| Dimensión | Pregunta | Evidencia que usar |
| --- | --- | --- |
| **Punto de vista** | ¿El titular dice algo que solo este producto podría decir? Cambia el nombre del producto por el de un competidor: ¿sigue sirviendo? | El h1, las palabras de los botones, el primer párrafo |
| **Pruebas y confianza** | ¿Las afirmaciones son específicas y tienen fuente? ¿Hay algo inventado? | Números, testimonios, logotipos, líneas de "con la confianza de" |
| **Momento** | ¿Hay algo que la gente recordará: una imagen, un objeto, un número, una frase? | La captura de pantalla, los recursos visuales |
| **Diferenciación** | ¿Se parece a la plantilla de la categoría? | La composición, la paleta, la tipografía frente a las habituales |
| **Arquitectura de la información** | ¿Las secciones siguen el orden de las preguntas de la persona? ¿Cada una tiene una sola función? | La lista de secciones |
| **Voz** | ¿Los textos tienen una sola voz, y es la del producto? | Saludos, bombo, puntuación, redacción de los botones |

## Puntuaciones

Da a cada dimensión de las capas 2 y 3 una puntuación de 0 a 5 y cita la evidencia. Da a la capa 1 una puntuación de oficio a partir del conteo de P. No las promedies. Muestra el perfil.

| Puntuación | Significado |
| --- | --- |
| 0 | Roto o ausente |
| 1 | Débil, perjudica la pantalla |
| 2 | Por debajo de lo que entregaría un estudio competente |
| 3 | Competente, sin nada notable |
| 4 | Bueno, con algunos detalles por refinar |
| 5 | Distintivo y bien hecho |

Oficio a partir de la capa 1: 5 significa ningún P0 y ningún P1, 4 significa ningún P0 y uno o dos P1, 3 significa de tres a seis P1, 2 significa de siete a quince P1, 1 significa dieciséis o más P1, y cualquier P0 limita la puntuación a 2.

## Mapa de oportunidades

Enumera los hallazgos que vale la pena atender. Para cada uno indica: qué, qué dimensión, impacto (alto, medio, bajo), esfuerzo (pequeño, medio, grande) y el nivel de ambición que lo requiere (1 Pulir, 2 Retrabajar, 3 Reinventar).

| Cuadrante | Impacto y esfuerzo | Acción |
| --- | --- | --- |
| **Hacer ya** | Impacto alto, esfuerzo pequeño o medio | En el plan |
| **Planificar** | Impacto alto, esfuerzo grande | En el plan si la ambición lo permite; si no, como sugerencia |
| **Victorias rápidas** | Impacto bajo o medio, esfuerzo pequeño | Hazlas junto con el resto |
| **Omitir** | Impacto bajo, esfuerzo medio o grande | No se recomienda |

## Recomienda una ambición

Lee los elementos de "Hacer ya" y "Planificar" y toma el nivel de ambición más alto que requiera alguno de ellos.

- Solo importan los hallazgos de la capa 1, y las capas 2 y 3 puntúan 4 o más: recomienda **1 Pulir**.
- Un hallazgo de alto impacto en jerarquía, reducción, punto de vista o momento, con el objetivo todavía correcto: recomienda **2 Retrabajar**.
- La función misma está mal planteada o enterrada, el flujo pide mucho más de lo que da, o la pantalla es la plantilla de la categoría sin nada propio: recomienda **3 Reinventar**.

Presenta la recomendación con su motivo y su costo, y deja que el usuario elija. Nunca decidas la ambición por él.

## Cuando la pantalla ya está bien

Si no hay ningún P0 ni P1 y todas las dimensiones puntúan 4 o más, dilo con claridad, sugiere como máximo tres refinamientos con valores exactos, aplícalos solo si el usuario está de acuerdo y detente. Cambiar una pantalla buena es un defecto.

## Informe de auditoría

```
Target:       <file, url or screenshot>     Material: <code | live snapshot | screenshot only>
Craft:        <0 to 5>   P0 <n>  P1 <n>  P2 <n>
Experience:   job <n>  hierarchy <n>  reduction <n>  flow <n>  states <n>  adaptation <n>
Strategy:     point of view <n>  proof <n>  moment <n>  differentiation <n>  structure <n>  voice <n>
First read:   <what the eye sees first, second, third>
Findings:     <grouped by layer, each with its place and evidence>
Opportunities: <the map: what, dimension, impact, effort, ambition needed>
Recommend:    ambition <1 | 2 | 3>, because <reason>. Cost: <depth and what it adds>
Not checked:  <honest list>
```
