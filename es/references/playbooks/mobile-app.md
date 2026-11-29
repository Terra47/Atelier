# Playbook: pantallas de app móvil y web apps móviles

Para pantallas diseñadas primero para un teléfono, con aspecto nativo o en un navegador.

## Función y qué medir
Permitir que una persona haga una cosa con un pulgar, a menudo con interrupciones, a menudo en la calle. Juzga la pantalla por esto: la acción principal está al alcance, la pantalla resiste una mala conexión y una distracción, y nada requiere dos manos.

## Anatomía
1. **Áreas seguras:** respeta la barra de estado, el notch y el indicador de inicio. El contenido nunca queda debajo de ellos.
2. **Encabezado:** un título, como máximo una o dos acciones. Volver está siempre donde la plataforma lo espera.
3. **Contenido:** una sola columna, una primera lectura clara.
4. **Acción principal:** en la zona del pulgar, abajo, de 48 px o más, con un estado presionado visible.
5. **Navegación:** una barra de pestañas de 3 a 5 destinos con etiquetas, o una pila con un camino de regreso claro. No ambas compitiendo.

## Patrones
| Patrón | Cuándo |
| --- | --- |
| **Hoja inferior** | Tareas secundarias y opciones sin salir de la pantalla. Un tirador para arrastrar, una acción de cierre, un cuerpo desplazable |
| **Barra de pestañas** | Destinos de igual jerarquía que se usan con frecuencia |
| **Pila y detalle** | Una lista que abre un elemento |
| **Hero a sangre completa con una hoja** | Onboarding y registro con un mundo visual fuerte |
| **Tirar para actualizar, acciones por deslizamiento** | Listas. Siempre con una alternativa visible |
| **Asistente por pasos** | Una tarea corta con un indicador de progreso |
| **Acción flotante** | Una acción de creación dominante por pantalla, nunca dos |

## Reglas para pulgares
- Áreas táctiles de 44 por 44 puntos en iOS y de 48 por 48 dp en Android, con espacio entre ellas.
- Pon las acciones destructivas lejos de la principal y pide confirmación u ofrece deshacer.
- Texto de 16 px o más en los campos, cuerpo de 15 a 17, nada por debajo de 12. Admite fuentes del sistema más grandes sin recortes.
- Los teclados cubren la mitad de la pantalla: el campo con foco se desplaza hasta quedar a la vista y la acción sigue al alcance.
- Los gestos son atajos. Cada gesto tiene un control visible.

## Convenciones de la plataforma
Sigue la plataforma en la que vive el producto: las Human Interface Guidelines de Apple para iOS, Material para Android. Usa controles nativos donde el stack lo permita (selectores de fecha, hojas para compartir, `inputmode`, `autocomplete`). Una web app en un teléfono sigue las convenciones de la plataforma en la que se abre, con la meta viewport, los márgenes de área segura y sin funciones que dependan solo del hover.

## Texto
Corto. Los botones son verbos. Los estados vacíos dicen qué hacer. Las solicitudes de permisos explican el beneficio antes de que aparezca el aviso del sistema y se piden en el momento en que hacen falta.

## Estados
Sin conexión y red lenta (qué se guardó, qué se sincronizará), esqueletos de carga, vacío, error con reintento, tirar para actualizar en curso, permiso denegado (cómo cambiarlo), primer uso, nombres largos y fuentes grandes, horizontal.

## Errores frecuentes
La acción principal arriba, fuera de alcance; áreas táctiles de 30 px; una barra de pestañas con siete elementos; estados hover que nunca se muestran; modales que no se pueden descartar con el gesto de la plataforma; un teclado que oculta el campo; texto que no escala; pedir todos los permisos al iniciar; contenido web que se desplaza en horizontal.

## Verificaciones para este ámbito
- Renderiza en 390 por 844, 360 por 640 y 320 de ancho, con el teclado abierto en los formularios.
- La acción principal se alcanza con un solo pulgar.
- Se respetan las áreas seguras y no se deshabilita el zoom.
- Cada gesto tiene una alternativa visible.

## Qué se necesita del usuario
La plataforma, los flujos y permisos reales, los archivos de marca y qué capacidades nativas usa la app.
