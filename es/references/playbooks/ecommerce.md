# Playbook: tiendas, catálogos, páginas de producto y checkout

Para una pantalla cuya función es ayudar a una persona a encontrar, evaluar y comprar un producto.

## Función y qué medir
Ayudar a la persona a estar segura. Juzga cada pantalla por si responde las preguntas que el comprador se hace a continuación (qué es, cuánto cuesta, si le quedará bien, cuándo llega, qué pasa si es un error) y por si el camino hasta el pago es corto.

## Anatomía por pantalla
**Inicio o categoría**
1. Una entrada clara: las categorías o la oferta, no un slider.
2. Cuadrícula de productos: imagen, nombre, precio, una señal (calificación, cantidad de colores, existencias).
3. Filtros y orden, visibles en escritorio y en una hoja en los teléfonos, con los filtros activos mostrados como chips que se pueden quitar.

**Página de producto**
1. Galería: la primera imagen muestra el producto liso. Muestra escala, detalle y uso. Un zoom que funcione en pantallas táctiles.
2. Nombre, precio, disponibilidad y fecha estimada de entrega cerca de la acción.
3. Elección de variante (talla, color) como opciones visibles, con las no disponibles marcadas y una forma de recibir aviso.
4. Una acción principal: agregar al carrito. En los teléfonos es fija.
5. Los datos: materiales, dimensiones, qué incluye, cuidados, en una lista fácil de recorrer.
6. Confianza: devoluciones, costo y plazo de envío, medios de pago, reseñas reales con su fuente.
7. Artículos relacionados, al final.

**Carrito**
Artículos con cantidad y opción de quitar, el desglose del precio con envío e impuestos lo antes posible, una acción principal clara, compra como invitado.

**Checkout**
Tan pocos pasos como permitan la ley y la logística. Dirección con autocompletado, opciones de envío con costo y fecha, pago, una revisión que coincida con lo que la persona eligió. El total nunca cambia en el último paso sin una razón visible.

## Patrones
| Patrón | Cuándo |
| --- | --- |
| **Cuadrícula guiada por la imagen** | Moda, hogar, objetos. La foto del producto es el diseño |
| **Lista guiada por las especificaciones** | Productos técnicos. Se compara por los atributos que importan |
| **Página de producto único** | Un producto estrella. La página es una larga historia del producto que termina en la acción |
| **Comercio editorial** | Una marca con voz propia. Historias y productos intercalados |

## Texto
Los nombres dicen qué es la cosa. Los precios muestran la moneda, si incluyen impuestos y el precio por unidad cuando importa. La disponibilidad dice cuándo, no solo "en existencia". Las líneas de devolución y envío son específicas. Los errores por agotado ofrecen una alternativa.

## Estados
Agotado, pocas existencias, esqueletos de carga con la cuadrícula final, sin resultados (sugiere qué flexibilizar), pago fallido (qué ocurrió y qué intentar), carrito vacío, artículos guardados, validación de dirección.

## Errores frecuentes
Carruseles con reproducción automática; un precio que se muestra tarde o cambia al final; costo de envío oculto; filtros que se reinician al volver; muestras de color sin etiqueta; cuenta obligatoria antes de pagar; áreas táctiles diminutas en los selectores de talla; fotos de stock de un producto equivocado; una barra promocional fija sobre la acción; reseñas sin fuente.

## Verificaciones para este ámbito
- El precio, la disponibilidad y la acción de agregar al carrito se ven juntos en 390.
- Las dimensiones de las imágenes son fijas, la imagen del hero tiene alta prioridad y el resto se carga de forma diferida.
- El total del carrito coincide en todos los pasos.
- Los selectores tienen áreas de 44 px y un estado seleccionado visible que no depende solo del color.

## Qué se necesita del usuario
Productos con nombres, precios, variantes e imágenes reales, la política de envíos y devoluciones, los medios de pago, las reglas de impuestos y en qué se basa una reseña. No inventes reseñas, calificaciones ni existencias.
