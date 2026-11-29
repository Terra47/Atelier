# Crítica

Una página puede pasar todas las comprobaciones y aun así ser anodina. Cuando la construcción pasa `verify.mjs`, juzga el render contra el estándar de calidad, corrige lo que esté débil y di con honestidad dónde terminó.

## Cuándo

| Profundidad | Crítica |
| --- | --- |
| Rápida | Una mirada al render y al verificador. Sin puntuación |
| Estándar | Una pasada con puntuación y una ronda de correcciones |
| Estudio, o ambición 2 o 3 | Hasta dos rondas: puntuar, corregir, volver a puntuar |

## 1. Mira antes de leer

Renderiza con `node scripts/shoot.mjs <archivo>` a 1440, 768 y 390, además de los estados que cambian la imagen (un menú abierto, el camino del correo, un error). Mira las imágenes durante cinco segundos antes de leer una sola línea de código. Anota qué viste primero, segundo y tercero.

## 2. Las pruebas

| Prueba | Qué hacer | Qué encuentra |
| --- | --- | --- |
| **Parpadeo** | Mira durante cinco segundos y luego di para qué sirve la página y qué hay que hacer | Una primera lectura débil |
| **Entornar los ojos** | Desenfoca la vista o mira la captura en tamaño pequeño. ¿Hay una sola forma dominante? | Falta de jerarquía, falta de momento |
| **Escala de grises** | Imagínala sin color. ¿Sigue funcionando? | Estado o significado que depende solo del color |
| **Intercambio** | Pon el nombre de un competidor en el titular | Una línea sin punto de vista |
| **Quitar** | Quita un elemento a la vez. ¿Se pierde algo? | Decoración y relleno |
| **Pulgar** | En la vista de 390, ¿se llega a la acción principal con un solo pulgar? | Acciones fuera de alcance |
| **Zoom** | Texto al 200 por ciento. ¿Algo se corta o se superpone? | Tamaños fijos que se rompen |

## 3. Mide lo que el ojo no puede

`scripts/probe.mjs` lee una captura de pantalla. Las capturas móviles miden 500 de ancho y tienen una banda gris a la derecha, así que agrega `--crop=0,0,390,<alto>`.

```
node scripts/probe.mjs contrast <png> <x,y,w,h> <colorDelTexto>   texto sobre una imagen o una forma
node scripts/probe.mjs bands <png> [alturaMínima]                  franjas vacías de un solo color plano
node scripts/probe.mjs palette <png> [cantidad]                    colores dominantes y área cromática
```

- **Contraste:** úsalo en cada titular o etiqueta que esté sobre una imagen, un degradado o una forma dibujada, en el punto más pequeño y en el más cargado. El percentil 5 necesita 4.5 a 1 para texto de cuerpo y 3 a 1 para texto grande. Pasa la región donde está el texto y su color. Las letras en sí se ignoran.
- **Franjas:** una franja plana más alta que el espaciado entre secciones es una franja muerta. Ignora la franja que termina en la parte inferior de la captura cuando la página es más corta que la ventana.
- **Paleta:** si el área cromática es grande fuera de un momento deliberado a sangre completa, vuelve a mirar. El acento debería cubrir unos pocos puntos porcentuales de la pantalla.

## 4. La rúbrica

Puntúa cada criterio con 0, 1 o 2 y escribe la evidencia al lado.

| Criterio | 0 | 1 | 2 |
| --- | --- | --- | --- |
| **Función** | No queda claro para qué sirve la pantalla | Clara después de leer | Clara en cinco segundos, la acción es obvia |
| **Reducción** | Todo lo de la pantalla anterior sigue ahí | Se quitó algo | Cada elemento se gana su lugar, y lo que se pospuso tiene un lugar posterior |
| **Momento** | Ninguno | Existe, pero comparte la atención | Una sola cosa dominante y memorable que pertenece a este producto |
| **Voz** | Genérica, no pasa la prueba de intercambio | Palabras específicas, sin punto de vista | Un punto de vista, con una sola voz |
| **Moderación** | Muchos acentos, efectos o colores | Mayormente sobria, con excepciones | Un solo acento, marco discreto, riqueza solo en el momento |
| **Oficio** | Defectos visibles: cortes, ilegibilidad, desalineación, franja muerta | Defectos menores | Limpia en todos los anchos, con estados presentes y contraste medido |

## 5. La barrera

| Ambición | Puntuación | Aprobado |
| --- | --- | --- |
| 1 Pulir | Función, Moderación y Oficio (6 puntos) | 5 o más y ningún 0 |
| 2 Retrabajar o 3 Reinventar | Los seis (12 puntos) | 10 o más y ningún 0 |

Si se cumple la barrera, detente. No pulas una página que ya aprueba.

## 6. Corregir y volver a puntuar

1. Enumera los hallazgos con su evidencia, en el orden de su efecto sobre la puntuación.
2. Corrige los principales. Cada corrección indica qué criterio mejora.
3. Vuelve a renderizar, vuelve a ejecutar `verify.mjs` y el probe, y puntúa de nuevo.
4. Detente cuando se cumpla la barrera o se agoten las rondas.

Trampas:
- **No decores para subir Momento o Voz.** Agregar efectos baja Moderación. Si Momento o Voz sigue en 0 en la ambición 2 o 3 después de la primera ronda, el concepto es débil. Vuelve al paso de concepto y dilo, en lugar de pulir.
- **No subas Oficio eliminando la idea.** Corregir un defecto no debe aplanar el diseño.
- **No ocultes un fallo.** Si un criterio sigue bajo, repórtalo.

## 7. Informe

```
Crítica:    rondas <n>   Barrera: <cumplida | no cumplida>
Puntuación: función <n>  reducción <n>  momento <n>  voz <n>  moderación <n>  oficio <n>   (total <n> de <6 o 12>)
Evidencia:  <una línea por criterio>
Medido:     <resultados del probe: contraste, franjas, paleta>
Corregido:  <qué cambió en cada ronda>
Pendiente:  <qué sigue débil y por qué>
No visto:   <estados, anchos o temas que no se renderizaron>
```
