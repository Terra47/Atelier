# Recursos visuales

Para la escalera de fuentes, los briefs de arte, el dibujo en código y el texto sobre imágenes, lee también `imagery.md`.

Un recurso visual se gana su lugar mostrando algo verdadero sobre el producto. La decoración que no dice nada se elimina.

## Decide

1. ¿Necesita esta pantalla un recurso visual? Las pantallas de aplicación, los ajustes y las tablas casi nunca lo necesitan. Los heroes de landing y los estados vacíos normalmente sí.
2. ¿Qué muestra? Dilo en una oración sencilla. Si no puedes, todavía no está listo.
3. ¿Se puede construir en código? Una vista previa del producto, un gráfico o un objeto hecho con HTML, CSS y SVG se mantiene nítido, con el tema aplicado y ligero. Prefiérelo.

## Orden de preferencia

1. **El producto mismo.** Una vista previa verosímil de la pantalla principal, de una tarjeta clave o del resultado que produce el producto, con datos plausibles. Muestra un momento que pruebe el titular, no toda la aplicación.
2. **Material real del usuario.** Fotos, capturas de pantalla, logotipos y avatares proporcionados por el usuario o que ya estén en el proyecto.
3. **Gráficos dibujados en código.** Ilustración SVG, gráficos, diagramas, patrones con la paleta.
4. **Imágenes generadas o de stock**, solo cuando muestren algo específico y verdadero, y solo con la aprobación del usuario sobre el prompt y el costo.

## Qué evitar

- Manchas 3D brillantes, esferas, nebulosas, cromo líquido, cubos flotantes, cuadrículas luminosas.
- Robots, cerebros luminosos, líneas de circuito y hologramas para cualquier cosa de IA.
- Fotos de stock de personas señalando laptops.
- Un recurso visual en cada sección. Uno solo donde ayude es suficiente.
- Interfaz falsa, logotipos falsos o texto incrustado en una imagen.

## Colocar un recurso visual

- Usa la paleta, de modo que pertenezca a la página. Los bordes se funden con el fondo mediante una máscara o un color coincidente, nunca un rectángulo duro de otro negro.
- Ancho y alto fijos o `aspect-ratio`, para que nada se desplace durante la carga.
- WebP o AVIF al doble del tamaño de visualización, `loading="lazy"` debajo del pliegue, prioridad alta para el hero, un `alt` real.
- Estático, o con un único movimiento lento y sutil. Sin parallax.
- Todo lo que hay dentro de un recurso visual cuenta una sola historia: los mismos nombres, importes y fechas.

## Íconos y marcas

- Un solo set de íconos. Lucide, Phosphor o Tabler son buenas opciones por defecto cuando el proyecto no tiene ninguno.
- El logotipo es el nombre del producto en la familia de la interfaz más una marca plana sencilla, si existe. Sin logotipo con degradado, sin mosaico con chispa.
- Las ilustraciones, si se usan, comparten un estilo, un trazo y la paleta.

## Espacios vacíos

Cuando se necesita un recurso visual y no se puede hacer, deja una superficie lisa con el tamaño y el radio exactos, sin texto en su interior, y pon el prompt y el nombre del archivo en el informe. Nada inconcluso debe publicarse por accidente.
