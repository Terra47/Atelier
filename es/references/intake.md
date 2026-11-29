# Intake

Obtén la información que cambia el diseño con el menor número de preguntas y decide hasta dónde llegar. El resultado es un brief que el usuario puede aprobar antes de que empiece cualquier trabajo de diseño.

## 1. Califica el prompt

Cuenta lo que la solicitud o el proyecto ya te dicen.

Señales: el producto y la función de la pantalla, la audiencia, el tono o la sensación, las anclas de marca (colores, fuentes, logotipo), el contenido (textos, secciones, precios), las referencias (imágenes, enlaces, competidores), las restricciones (stack, dispositivos, accesibilidad, plazo).

| Nivel | Señales presentes | Nombre |
| --- | --- | --- |
| L0 | 0 o 1 | Vacío |
| L1 | 2 o 3 | Básico |
| L2 | 4 o 5, con marca, tipografía o contenido entre ellas | Completo |
| L3 | 6 o 7, con referencias o tipografía entre ellas | Rico |

El resultado mejora con el nivel, porque cada señal ausente es algo que la skill tiene que adivinar. Indica el nivel en una línea y di qué desbloquearía una respuesta más. Un prompt vacío obtiene un resultado seguro y bueno. Uno rico puede obtener un resultado distintivo.

## 2. Primero, la ambición

Pregunta hasta dónde llegar antes que cualquier otra cosa, a menos que el usuario ya lo haya dicho.

| Ambición | Significado | Conserva | Cambia |
| --- | --- | --- | --- |
| **1 Pulir** | Hacer que lo que existe se vea profesional | Estructura, contenido, orden, flujo | Sistema visual, defectos, estados |
| **2 Retrabajar** | Mismo objetivo y mismo sentido del contenido, nueva composición | El objetivo, los hechos, las anclas de marca | Composición, jerarquía, redacción, qué se muestra primero, qué se elimina |
| **3 Reinventar** | Partir de la función, no de la pantalla | Solo el producto y la función | Todo lo demás, incluido el flujo y el número de pasos |

Para una interfaz nueva (Crear) la misma escala se lee así: 1 convencional (patrones familiares con colores y tipografía propios), 2 distintiva (estructura familiar con una idea propia y un momento memorable), 3 audaz (romper los hábitos de la categoría donde eso ayude a la función).

Valores por defecto cuando el usuario dice que se siga adelante sin responder: Reparar es 1, Rediseñar es 2, Crear es 2. Cuando el usuario pide algo "profesional", "como esta referencia" o "tan bueno como el después", la respuesta es 2 o 3. No infieras 1 a partir de las palabras "mantener el producto". Pregunta. En el diagnóstico de Wayfare la misma skill produjo un formulario de nueve campos con ambición 1 y uno de dos campos con ambición 3, así que esta decisión determina el resultado más que cualquier otra.

## 3. Haz pocas preguntas, y buenas

- Pregunta en un solo mensaje. Numera las preguntas. Da a cada una una respuesta sugerida entre corchetes, para que un "ok" sirva, y di en pocas palabras qué cambia.
- Máximo por nivel: L0 cinco, L1 tres, L2 dos, L3 ninguna o dos (confirmar lo que extrajiste).
- Nunca preguntes lo que puedes leer en el código, ver en la pantalla o inferir. En su lugar, exprésalo como una suposición en el brief.
- Orden: ambición, función y audiencia, voz, anclas, imágenes, restricciones.
- Si el usuario dice que se siga adelante, no preguntes nada. Escribe las suposiciones en el brief y marca cada una.

| Tema | Pregunta | Preguntar cuando |
| --- | --- | --- |
| Ambición | "¿Hasta dónde puedo llegar: pulir lo que hay, retrabajar la composición o reinventar a partir de la función? [retrabajar]" | Siempre, salvo que ya se haya dicho |
| Función | "¿Qué es lo único que un visitante debe hacer o entender en esta pantalla? [la acción principal que mencionaste]" | La función no está clara |
| Audiencia | "¿Quién lo usa, dónde y con qué frecuencia? [una estimación a partir del producto]" | L0 y L1 |
| Voz | "Tres palabras para describir cómo debería sentirse, sin usar limpio, moderno ni premium. [dos o tres tomadas del producto]" | No se indicó el tono |
| Anclas | "¿Tienes colores de marca, un logotipo o fuentes que haya que conservar? [ninguno, tú eliges]" | No se encontró marca en el código |
| Imágenes | "¿De dónde vienen las imágenes: las proporcionas tú, imágenes de muestra por URL marcadas como muestra, o dibujadas en código? [dibujadas en código]" | Un hero o el contenido necesita imágenes |
| Contenido | "¿El texto es definitivo, o puedo reescribir los textos débiles y listar cada cambio? [reescribir y listar]" | Rediseñar y Reparar con textos existentes |
| Stack | "¿Qué stack y qué método de estilos usas? [lo que encontré en el proyecto]" | No se puede detectar |
| Referencias | "¿Algún sitio, app o pantalla que te guste, y qué es exactamente lo que te gusta de ellos? [ninguna]" | L0 a L2 |

## 4. El brief

Escríbelo y luego pide al usuario que lo confirme o lo edite. Marca cada suposición con un asterisco.

```
Nivel: L0 a L3      Ambición: 1, 2 o 3      Profundidad: rápida, estándar o estudio
Producto y función: <una oración cada uno>
Audiencia:          <quién, dónde, cuándo>
Voz:                <tres palabras>
Anclas conservadas: <colores, fuentes, logotipo, o ninguna>
Imágenes:           <proporcionadas | URL de muestra marcadas como muestra | dibujadas en código>
Política de texto:  <definitivo | reescribir y listar cada cambio>
Stack:              <detectado>
Referencias:        <qué aportó cada una, ver references.md>
Supuesto:           <cada suposición, marcada con *>
```

## 5. Profundidad

Elígela según la ambición, el nivel y el tamaño. Di la elección y su costo antes de empezar.

| Profundidad | Cuándo | Ejecuta |
| --- | --- | --- |
| **Rápida** | Un trabajo pequeño, o L0 con luz verde para seguir | La ficha rápida, una dirección, la construcción, `verify.mjs` y una mirada al render |
| **Estándar** | Es la opción por defecto | Auditoría cuando existe una interfaz, ficha de dirección, sistema, construcción, verificación y revisión del render |
| **Estudio** | Ambición 3, varias páginas, un prompt rico con referencias, o lo pide el usuario | Todo lo de la estándar, más la hoja de referencias, tres conceptos para que el usuario elija, un plan escrito para aprobar y una pasada de crítica sobre el render |

Estudio es la que más tokens consume. Nunca la elijas en silencio.

## 6. Después de las respuestas

Actualiza el brief. Si se dieron referencias, lee `references.md` y escribe la hoja de referencias. Luego continúa con la auditoría o la ficha de dirección. Un cambio de ambición más adelante en el trabajo es un cambio de plan: dilo y confírmalo.
