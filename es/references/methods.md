# Métodos

Marcos y leyes de diseño establecidos, y la decisión exacta que cada uno impulsa en Atelier. Úsalos para justificar una elección o para encontrar un problema. No los menciones por nombre en la interfaz.

## Estructura y nombres
- **Atomic Design:** átomos (botón, campo), moléculas (campo de búsqueda), organismos (encabezado, tabla de precios), plantillas, páginas. Úsalo para ordenar la construcción y para nombrar los componentes.
- **Tokens de diseño en tres niveles:** primitivo, semántico, de componente. Consulta `stacks/tokens-formats.md`.
- **Jobs to be done:** el "trabajo de la pantalla" de la ficha sale de lo que la persona intenta lograr, no de la lista de funciones.

## Percepción y composición
- **Gestalt:** proximidad (agrupar por distancia), semejanza (mismo rol, mismo aspecto), región común (una tarjeta agrupa su contenido), continuidad y alineación (bordes compartidos), figura y fondo (el punto focal destaca). Por eso el espacio dentro de un grupo es menor que el espacio entre grupos.
- **Jerarquía visual:** tamaño, peso, color, espacio y posición, en ese orden de fuerza. Una pantalla tiene una primera lectura, una segunda y una tercera.
- **Patrones de lectura:** patrón en F para páginas con mucho texto, patrón en Z para páginas escasas. Pon el titular y la acción sobre el recorrido.
- **Efecto Von Restorff (aislamiento):** el único elemento distinto es el que se recuerda. Por eso hay un solo acento y una sola acción primaria.
- **Retículas y escalas:** retícula de espaciado de 4 u 8 puntos, una escala tipográfica modular, una retícula de composición de 12 columnas, la proporción de color 60-30-10 (neutro, secundario, acento).

## Comportamiento
- **Ley de Fitts:** los objetivos más grandes y cercanos se alcanzan más rápido. Áreas táctiles de 44px, acciones primarias donde ya está el puntero o el pulgar.
- **Ley de Hick:** más opciones toman más tiempo. Una acción primaria, menús cortos, pocos planes.
- **Agrupación de Miller:** agrupa las listas largas en bloques de unos cinco a nueve elementos.
- **Ley de Jakob:** las personas esperan que tu sitio funcione como los demás que usan. Respeta las convenciones de navegación, formularios, carritos e íconos.
- **Umbral de Doherty:** una respuesta en unos 400ms se siente instantánea. Pasado ese tiempo, muestra estados pendientes y skeletons.
- **Heurísticas de Nielsen:** visibilidad del estado del sistema (cargando, guardado, error), coincidencia con el mundo real (palabras sencillas), control del usuario (deshacer, cancelar), consistencia, prevención de errores (validación, confirmación), reconocimiento antes que memoria, flexibilidad, diseño minimalista, ayuda para recuperarse (mensajes de error claros), ayuda y documentación. De aquí sale la lista de "estados que toda vista necesita".

## Estándares de calidad
- **WCAG 2.2 AA:** la barrera de accesibilidad de `accessibility.md`. El contraste APCA es una segunda opinión útil para tipografía grande, nunca un reemplazo de la comprobación de 4.5 a 1.
- **Core Web Vitals:** LCP menor de 2.5s, INP menor de 200ms, CLS menor de 0.1. Reserva espacio para imágenes y fuentes, mantén la imagen principal con prioridad alta y evita los saltos de composición.
- **Guías de plataforma:** Material para Android y aplicaciones web basadas en Material, las Human Interface Guidelines de Apple para las plataformas de Apple, Fluent para Windows. Sigue la que corresponda al producto.

## Organización del CSS
BEM, ITCSS y CUBE CSS están en `stacks/css-architecture.md`.
