# Política de imágenes

De dónde vienen las imágenes, cómo pedirlas, cómo dibujar lo que no puedes conseguir y cómo poner texto sobre ellas. Extiende `visuals.md`.

## 1. La escalera de fuentes

Toma el primer peldaño disponible y di cuál usaste.

1. **El material del propio usuario.** Fotos, tomas de producto, capturas de pantalla, ilustraciones, un logo. Pídelos en el intake (la pregunta sobre imágenes). Úsalos tal como vienen y no los restilices más allá del recorte, la máscara y el tono.
2. **Stock con licencia que el usuario aprueba.** Nombra la fuente, la licencia y los archivos exactos. Márcalos como muestra en el informe. No enlaces directo en una página publicada: descárgalos, optimízalos y alójalos. Nunca uses una imagen cuya licencia no puedas confirmar.
3. **Una herramienta de imágenes que el usuario haya conectado.** Muestra el prompt, el modelo y el tamaño, y pregunta antes de generar, porque puede costar dinero. Ejecuta una vez, júzgala frente a la idea, cambia el prompt en lugar de repetir el sorteo y guarda el resultado en el proyecto.
4. **Dibujada en código.** SVG en línea y CSS. Es la opción por defecto cuando no hay nada más a mano. Ver la sección 3.
5. **Solo tipografía y composición.** Un titular fuerte, una cifra o un objeto hecho con HTML. A menudo es mejor que una imagen débil.
6. **Un espacio vacío etiquetado.** Una superficie lisa del tamaño y el radio exactos, sin texto dentro, y un brief de arte en el informe. Nada inconcluso puede publicarse por accidente.

## 2. El brief de arte

Cuando falta una imagen o hay que crearla, escribe el brief de modo que cualquiera, o una herramienta, pueda entregarla.

```
Espacio:      <dónde va, su tamaño y proporción, el tamaño de visualización y 2x>
Idea:         <una oración simple: qué muestra y por qué pertenece a este producto>
Sujeto:       <una sola cosa, concreta y física>
Escenario:    <simple>
Luz:          <dirección y calidad, acordes con la paleta>
Paleta:       <los colores de la página y el color exacto del fondo si los bordes deben fundirse>
Composición:  <dónde se ubica el sujeto y dónde está la zona calma para el texto; mantén calmo el quinto inferior si una hoja lo cubre>
Estilo:       <una sola familia: foto cinematográfica, 3D suave, ilustración editorial, pintura, arte lineal>
Excluir:      <sin texto, sin letras, sin logos, sin UI, sin marca de agua, sin abstracciones brillantes en morado y azul>
Uso:          <el texto alternativo, el nombre del archivo, el formato>
```

## 3. Dibujar en código

Recurre a estas técnicas antes de renunciar a un recurso visual. Mantén un solo grosor de trazo, formas planas y la paleta de la página. Se descartan los degradados de un tono a otro, los destellos y el vidrio. Una escala de tintes de un solo tono es válida.

| Técnica | Sirve para | Notas |
| --- | --- | --- |
| **Paisajes en capas** | Viajes, aire libre, bienestar | Entre tres y cinco trazados de cresta u onda en tintes de un solo tono, un sol o una luna como círculo, el texto sobre el cielo |
| **Curvas de nivel y mapas** | Viajes, logística, lugares | Trazados orgánicos anidados, una ruta punteada, un punto marcado |
| **Sellos, estampas, insignias** | Patrimonio, pasaportes, artesanía | Anillos concéntricos, `textPath` para texto circular, un glifo central, recorte por el borde a propósito y el texto completo |
| **Objetos** | Negocio local, páginas de producto | Un objeto construido con formas básicas (un arco de horno con formas de llama, una taza, una llave) |
| **Vistas previas de producto** | Software | Una pantalla creíble en HTML y CSS con datos verosímiles, marcada como muestra |
| **Arte de datos** | Herramientas con datos | Una tira de barras de disponibilidad, un sparkline usado una vez como adorno, un libro contable dibujado como tabla |
| **Patrones** | Fondos, separadores | Puntos, líneas de cuaderno, cuadrículas en un tinte de la superficie, nunca más ruidosos que el contenido |
| **Tipografía como imagen** | Editorial, crudo | Letras, números o una cita en tamaño gigante como elemento visual |
| **Textura** | Calidez | Grano y papel hechos con CSS o un filtro SVG, no pidiéndole grano a un modelo |

Revisa el dibujo en el tamaño más grande y en el más pequeño, con el texto encima, en ambos temas. Un dibujo torpe es peor que ninguno: recurre a una forma más simple.

## 4. Texto sobre imágenes

- El texto se ubica en una zona calma de la imagen, planeada en el brief o en el dibujo. No pelees con una zona cargada usando una superposición pesada.
- Si hace falta una superposición, usa un velo neutro que se desvanece hacia el color de la página, nunca un degradado de un tono a otro.
- Mide el contraste contra la zona que queda detrás del texto, en el punto más pequeño y más cargado. El texto necesita 4,5 a 1 y el texto grande, 3 a 1. Verifica en 390 y en 1440, porque el recorte cambia.
- No pongas texto sobre el límite entre dos tonos. Muévelo o mueve la forma.
- Mantén el texto real. Nunca incrustes palabras, botones ni UI dentro de la imagen.

## 5. Recortes y tratamiento

- Dirección de arte por punto de quiebre: `<picture>` con recortes distintos, o `object-position` que mantiene al sujeto en el encuadre en un teléfono.
- Unifica un conjunto de imágenes con un solo tratamiento: la misma proporción de recorte, el mismo tono, un duotono o un nivel de contraste. Un conjunto mezclado parece de stock.
- Funde los bordes con la página mediante una máscara o un color equivalente, nunca con un rectángulo duro en un negro distinto.

## 6. Entrega

- Formato: AVIF o WebP al doble del tamaño de visualización, con un respaldo cuando la audiencia lo necesite.
- `width` y `height` fijos o `aspect-ratio`, para que nada se desplace. Imagen del hero: alta prioridad, `fetchpriority="high"`, nunca diferida. Bajo el pliegue: `loading="lazy"`.
- Un color sólido o un diminuto marcador desenfocado mientras carga.
- `alt` dice qué se muestra y por qué importa, o va vacío si es decorativa. Los íconos que transmiten significado tienen un nombre accesible.
- Menos de 200 KB para la mayoría de las imágenes y menos de 400 KB para un hero. Elimina los metadatos.

## 7. Qué decir en el informe

Nombra la fuente de cada imagen, la licencia cuando es de stock, los espacios que quedaron vacíos y el brief de arte de cada uno, y cuáles dibujos son originales. Di qué no pudiste verificar, como el contraste sobre una imagen en cada recorte.
