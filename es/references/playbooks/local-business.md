# Playbook: negocios locales (restaurantes, clínicas, tiendas, servicios)

Para un sitio cuya función es decirle a una persona cercana, en segundos, si debe ir y cómo.

## Función y qué medir
Responder las cuatro preguntas de alguien que decide desde un teléfono: qué es, si está abierto, dónde queda, cómo pedir o reservar. Juzga el sitio por esto: esas cuatro respuestas se ven en la primera pantalla y las acciones de contacto funcionan con un toque.

## Anatomía
1. **Hero:** el nombre, una línea sobre lo que hace de este lugar lo que es, el estado de abierto o cerrado, la acción principal (llamar, escribir, reservar, pedir).
2. **La oferta:** el menú, los servicios o los productos, con precios reales cuando se conocen.
3. **Horarios y lugar:** una tabla de horarios, la dirección, un enlace al mapa, cómo llegar.
4. **Cómo pedir o reservar:** los canales reales, en el orden que prefiere el negocio.
5. **La historia:** dos o tres líneas honestas sobre el lugar. Opcional.
6. **Pie de página:** contacto, enlaces a redes sociales, aspectos legales.

En un teléfono, una barra fija contiene las dos acciones que más se usan (llamar y escribir, o cómo llegar).

## Patrones
| Patrón | Cuándo |
| --- | --- |
| **Hero con el estado primero** | El visitante quiere saber "¿está abierto ahora?". Un estado que cambia con el reloj |
| **Página de menú** | Restaurantes. Secciones, precios, marcas dietéticas, una versión descargable solo como extra |
| **Lista de servicios con reserva** | Clínicas, salones, reparaciones. Cada servicio con duración y precio, una acción de reserva |
| **Historia de un solo objeto** | Un lugar con algo que lo define (el horno de leña, la tostaduría). El dibujo o la foto de ese objeto es el momento |
| **Bloque de mapa y horarios** | Siempre. No escondido a tres clics de profundidad |

## Texto
Específico y cálido. Di la calle, los días, los números. "Terça a domingo, 18h às 23h30". Evita "el mejor de la ciudad". Explica cómo pedir como lo haría una persona en el mostrador.

## Componentes y estados
Estado de abierto o cerrado (con un valor por defecto cuando los scripts están desactivados), tabla de horarios que marca el día de hoy, botones de llamar y escribir con enlaces reales (`tel:`, `https://wa.me/`), enlace al mapa con la dirección, secciones del menú con anclas, formulario de reserva con un mensaje de éxito, aviso de feriados u horarios especiales, marcas de idioma cuando la audiencia es mixta.

## Errores frecuentes
Horarios y teléfono como imagen; un menú en PDF como único menú; video con reproducción automática; una foto de stock de otro tipo de lugar; el mapa incrustado y lento; falta la dirección; todo el sitio dentro de un slider; textos sobre la "pasión" y nada sobre la oferta; reseñas inventadas; ningún botón de llamada en el móvil.

## Verificaciones para este ámbito
- El número de teléfono, la dirección y los horarios son texto real, no imágenes.
- Los enlaces de llamar, escribir y cómo llegar funcionan en un teléfono.
- El estado de abierto o cerrado usa la zona horaria correcta y un respaldo sin scripts.
- La página carga rápido en una conexión lenta, con un dibujo o una imagen pequeña como recurso visual principal.

## Qué se necesita del usuario
Los horarios, la dirección, el teléfono y los números de mensajería reales, la oferta con precios, el método de reserva o de pedido, las reglas especiales que haya (sin apps de reparto, solo efectivo) e imágenes solo si existen. Deja marcadores visibles para todo lo que falte. Nunca inventes un dato.
