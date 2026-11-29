# Playbook: documentación, blogs y bases de conocimiento

Para un sitio cuya función es permitir que las personas lean, encuentren y entiendan.

## Función y qué medir
Llevar al lector hasta la respuesta. Juzga el sitio por esto: qué tan rápido encuentra el lector la página correcta (búsqueda y navegación), qué tan cómoda es la lectura y si el código y los ejemplos se pueden usar tal cual.

## Anatomía
**Documentación**
1. Barra superior: producto, versión, búsqueda (con foco mediante `/`), un enlace de regreso al producto, un interruptor de tema.
2. Navegación izquierda: secciones según la tarea del lector (Inicio, Guías, Referencia), con la página actual marcada.
3. La página: título, un resumen de una línea, el contenido, anterior y siguiente.
4. Columna derecha: en esta página (tabla de contenidos), enlace para editar, última actualización.

**Blog o base de conocimiento**
1. Índice: un artículo principal, una lista o cuadrícula con título, resumen, fecha, tiempo de lectura, etiqueta.
2. Artículo: antetítulo, titular, bajada, autor y fecha, cuerpo, relacionados, suscripción o siguiente paso.
3. Búsqueda y etiquetas que de verdad ayuden.

## Reglas de lectura
- Medida de 60 a 75 caracteres, cuerpo de 16 a 18 px, interlineado de 1,6, encabezados con espacio arriba y un salto de tamaño claro, anclas en los encabezados.
- Bloques de código: una tipografía monoespaciada, de 13 a 15 px, desplazamiento horizontal en lugar de saltos de línea, un botón de copiar, una etiqueta con el nombre del archivo o el lenguaje, colores de sintaxis tomados de la paleta con contraste de 4,5 a 1, líneas resaltadas cuando haga falta.
- Tablas y notas destacadas: discretas, con una etiqueta (nota, advertencia, consejo) que no dependa solo del color.
- Imágenes y diagramas: pies de foto, texto alternativo, una versión para modo oscuro cuando el diagrama tenga fondo blanco.

## Patrones
| Patrón | Cuándo |
| --- | --- |
| **Documentación de tres columnas** | Productos con mucha referencia. Navegación, contenido, tabla de contenidos |
| **Guiada por tutoriales** | Principiantes. Un camino de inicio con pasos y un progreso visible |
| **Referencia de API** | Endpoints a la izquierda, ejemplos de solicitud y respuesta fijos a la derecha |
| **Blog tipo revista** | Marketing de contenidos. Un índice potente, una plantilla de artículo serena |
| **Base de conocimiento con búsqueda primero** | Soporte. Una búsqueda grande, temas populares, una forma de contactar cuando la búsqueda falla |

## Texto
Los títulos dicen la tarea ("Despliega a producción"), no la función. La primera oración responde la pregunta. Los pasos están numerados y cada uno tiene una sola acción. Los errores en la documentación coinciden con el texto del error que verá la persona.

## Componentes y estados
Búsqueda con resultados agrupados y navegación por teclado, selectores de versión e idioma, pestañas para lenguajes o gestores de paquetes que recuerdan la elección, botones de copiar con confirmación, secciones plegables, un widget de comentarios, resultados de búsqueda vacíos con sugerencias, un 404 que enlaza a la búsqueda.

## Errores frecuentes
Texto de 12 px; una barra lateral que se desplaza con la página y pierde el lugar; una tabla de contenidos que no sigue el desplazamiento; una búsqueda que no devuelve nada útil; código sin botón de copiar; un modo oscuro donde se rompen los colores del código; encabezados usados por estilo; enlaces llamados "haz clic aquí"; un índice de blog con tarjetas idénticas y sin resumen.

## Verificaciones para este ámbito
- La búsqueda es accesible desde todas las páginas y funciona con el teclado.
- Los encabezados siguen el orden, la tabla de contenidos se genera a partir de ellos y las anclas son estables.
- Un lector puede imprimir la página.
- Las páginas largas se mantienen rápidas: imágenes diferidas, tipografías limitadas, sin desplazamiento de diseño.

## Qué se necesita del usuario
El contenido (o su esquema), las versiones e idiomas compatibles, el nivel de la audiencia, el backend de búsqueda si lo hay y las reglas de voz.
