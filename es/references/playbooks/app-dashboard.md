# Playbook: apps, dashboards y herramientas de administración

Para una pantalla que las personas usan de forma repetida para monitorear, decidir u operar algo.

## Función y qué medir
La persona la abre con una pregunta ("¿hay algo mal?", "¿cómo nos fue?", "¿qué me necesita?"). Juzga la pantalla por esto: qué tan rápido responde la primera pregunta, qué tan rápido se llega a la siguiente acción y qué tan bien maneja los estados desfavorables.

## Anatomía
1. **Estructura base:** barra lateral o navegación superior, un encabezado con búsqueda y cuenta, área de contenido. La estructura llena el viewport. Barra lateral de 240 a 280 de ancho, encabezado de 56 a 64 de alto.
2. **El veredicto:** la primera lectura responde la pregunta inicial en una oración o una cifra. Una oración generada a partir de los datos ("Dos sitios de clientes están caídos, uno está lento") supera a una cuadrícula de tarjetas de métricas iguales.
3. **Qué requiere atención:** la lista corta de elementos que necesitan una decisión, los peores primero, cada uno con la siguiente acción.
4. **La vista principal:** un gráfico o una tabla, claramente el elemento de datos más grande.
5. **Detalle de apoyo:** más pequeño, de otra naturaleza (una lista ordenada, una tabla corta), nunca un segundo gráfico del mismo tamaño.
6. **Cromo discreto:** ajustes, plan y facturación, ayuda. Fuera del camino.

## Patrones
| Patrón | Cuándo |
| --- | --- |
| **Veredicto y luego lista** | Monitoreo y operaciones. La página está en calma cuando todo va bien |
| **Resumen y luego detalle** | Analítica. Unas pocas cifras clave, un gráfico principal, enlaces al detalle |
| **Bandeja de entrada** | Trabajo que llega (tickets, reseñas, aprobaciones). Una lista, un panel de detalle, el teclado para moverse entre ellos |
| **Tabla primero** | Registros (clientes, facturas, pedidos). Barra de filtros, columnas ordenables, acciones en lote, vistas guardadas |
| **Constructor** | Edición de algo (un formulario, un flujo, una página). Lienzo, panel de propiedades, deshacer |

## Presentación de datos
- Elige el tipo según los datos: una tendencia es una línea, una comparación son barras, una proporción es una barra apilada o una lista, una meta es una barra de progreso.
- Un solo acento por gráfico para lo que importa, el resto en pasos neutros. Etiquetas directas en lugar de leyenda. Unidades en el eje. Una cuadrícula atenuada.
- Las cifras usan numerales tabulares, un formato por columna y una comparación que nombra su referencia ("vs. el mes pasado").
- Las tarjetas de métricas son una etiqueta, una cifra y una variación. Sin íconos ni sparklines para llenar espacio.
- Tablas: encabezado discreto, números alineados a la derecha, altura de fila de 40 a 48, encabezado fijo, resaltado al pasar el cursor, filas seleccionadas y con foco distintas, un estado vacío claro.

## Los estados son la mitad del diseño
Carga (un esqueleto con el diseño final), vacío (por qué y la siguiente acción), error (qué falló, reintentar, los últimos datos conocidos con su antigüedad), parcial, sin conexión, sin permiso, texto largo y muchas filas. Diseña el estado de "todo en orden" con el mismo cuidado que el estado de mucha actividad.

## Componentes
Navegación con `aria-current`, filtros y búsqueda, tablas, gráficos, pestañas, menús, modales con trampa de foco, toasts, formularios, tooltips que aportan información, una paleta de comandos cuando la audiencia son usuarios avanzados.

## Errores frecuentes
Cuatro tarjetas de métricas iguales con recuadros de íconos de colores; un gráfico con barras detrás de una línea; series de arcoíris; un modal para todo; una página de ajustes que es una lista de interruptores sin grupos; texto denso por debajo de 12 px; el color como única señal de estado; ningún recorrido con teclado por la tabla; un dashboard que exige que el dueño calcule la respuesta.

## Verificaciones para este ámbito
- La primera lectura responde la pregunta inicial en 1440 y en 390.
- El estado se muestra con una palabra o una forma además del color.
- Cada lista y cada gráfico tienen estados de carga, vacío y error.
- Teclado: orden de tabulación, un anillo de foco visible, flechas en los menús, Escape cierra las superposiciones.

## Qué se necesita del usuario
Qué intenta saber o hacer la persona, los campos reales y su significado, los umbrales que hacen que algo esté "mal" y qué acciones existen en el producto. No inventes acciones que el producto no tiene.
