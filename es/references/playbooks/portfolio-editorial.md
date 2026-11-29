# Playbook: portafolios, estudios, sitios personales y editorial

Para un sitio cuya función es mostrar trabajo y un punto de vista, y lograr que las personas indicadas se pongan en contacto.

## Función y qué medir
Hacer que un desconocido entienda quién es esta persona, crea en el trabajo y sepa cómo contactarla. Juzga el sitio por esto: el primer proyecto se ve en la primera pantalla, cada proyecto se entiende sin leer un manual y el camino de contacto requiere un solo paso.

## Anatomía
1. **Línea de identidad:** el nombre, qué haces y para quién, en una línea con punto de vista.
2. **El trabajo:** de tres a nueve proyectos, elegidos, no todo. El más fuerte primero.
3. **Un caso de estudio:** problema, rol, las decisiones, el resultado, con material real (pantallas, proceso, citas).
4. **Acerca de:** un párrafo breve y humano y una imagen de una persona o un lugar.
5. **Contacto:** una vía clara (correo, un formulario, un calendario), además de dónde estás y cuándo respondes.

## Patrones
| Patrón | Cuándo |
| --- | --- |
| **Cuadrícula centrada en el trabajo** | Trabajo visual. Las miniaturas son la página. Los tamaños desiguales dan ritmo |
| **Lista índice** | Muchos proyectos, trabajo basado en texto. Una lista tipográfica con año, cliente y rol, una vista previa al pasar el cursor |
| **Guiado por la tipografía** | Escritores, estrategas, estudios con actitud. Tipografía grande, poca imagen, una cuadrícula fuerte |
| **Una sola página larga** | Un conjunto pequeño de trabajos. Las secciones se desplazan en orden con una navegación discreta |
| **Plantilla de caso de estudio** | Portada, fila resumen (rol, año, herramientas), la historia en bloques, el resultado, siguiente proyecto |
| **Revista** | Editorial: una nota principal, una cuadrícula con el resto, una columna de lectura clara, las secciones como navegación |

## Lectura editorial
- Columna de lectura de 60 a 72 caracteres, cuerpo de 17 a 20 px, interlineado de 1,5 a 1,65, espacio generoso entre bloques.
- Una jerarquía real: antetítulo, titular, bajada, firma y fecha, cuerpo, cita destacada usada con moderación, pies de foto.
- Imágenes con pies de foto y créditos, cortes a sangre completa entre bloques de texto.

## Texto
La línea de identidad dice algo específico ("Diseño herramientas para quienes dirigen restaurantes"). Los títulos de los proyectos dicen qué cambió. Los casos de estudio enuncian resultados con su alcance y nunca inventan cifras. La línea de contacto dice qué enviar.

## Componentes y estados
Tarjeta o fila de proyecto con un hover que agrega información, un filtro por tipo cuando hay muchos, una galería o lightbox con control por teclado y pies de foto, un formulario de contacto con un estado de éxito, un tema que se sostenga en modo oscuro, transiciones de página que se mantengan breves.

## Errores frecuentes
Mostrarlo todo; miniaturas sin contexto; una animación en el hero que esconde el trabajo; un "Acerca de" que es un currículum; un formulario de contacto sin confirmación; un cursor personalizado y efectos de scroll que ralentizan la página; texto sobre imágenes sin contraste; imágenes de 4 MB cada una; una navegación que obliga a adivinar.

## Verificaciones para este ámbito
- El primer proyecto se ve sin desplazarse en 1440 y en 390.
- Cada imagen tiene dimensiones fijas, un formato moderno, carga diferida bajo el pliegue y un `alt` que dice qué muestra.
- La vía de contacto funciona desde todas las páginas y se enuncia en una línea.
- El movimiento respeta `prefers-reduced-motion`.

## Qué se necesita del usuario
El trabajo (imágenes, títulos, año, rol, resultado), el texto real de los casos de estudio, la vía de contacto, una foto o retrato y la autorización para mostrar a cada cliente.
