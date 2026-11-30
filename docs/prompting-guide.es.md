# Cómo escribir un prompt para Atelier

La skill hace preguntas, audita, decide y construye. Tu prompt define cuánto puede decidir por ti. Un prompt que deja vacíos obtiene valores por defecto seguros. Un prompt que los llena obtiene un diseño con tu huella.

En las pruebas (`tests/results/RESULTS-r11-benchmark.md`), la misma skill obtuvo en promedio 9,0, 10,0 y 11,0 de 12 para un prompt simple, uno medio y uno completo. La mayor parte de la diferencia fue el prompt.

## 1. Los cuatro niveles

| Nivel | Qué entregas | Qué obtienes |
| --- | --- | --- |
| **Vacío** | El producto y el tipo de página | Una página cuidadosa y honesta construida sobre suposiciones, con marcadores donde faltan datos. La skill hace hasta cinco preguntas |
| **Básico** | Además, para quién es, el trabajo por hacer y el tono | Una buena página. La skill pregunta por dos o tres cosas |
| **Completo** | Además, marca, datos, voz, imágenes, stack y hasta dónde puede llegar | Una página distintiva. La skill casi no pregunta nada |
| **Rico** | Además, referencias, con lo que se debe aprender de cada una | Lo mismo, con una dirección visual tomada de lo que te gusta |

No necesitas escribir la versión rica todas las veces. Necesitas saber qué te cuesta cada pieza que falta.

## 2. Las diez cosas que vale la pena decir

Di cada una en una frase. Omite una línea solo si de verdad no te importa.

1. **El producto y el trabajo por hacer.** Qué es y lo único que un visitante debe hacer o entender. "Una herramienta que rastrea paquetes para pequeñas tiendas en línea. Un dueño de tienda debe entender en cinco segundos que acaba con los correos de '¿dónde está mi pedido?'."
2. **Quién y cuándo.** "Dueños de tiendas que envían de 20 a 200 paquetes por semana y la abren cada mañana." En el caso de las apps, agrega dónde están: al aire libre, con una sola mano, con las manos mojadas, con prisa.
3. **Hasta dónde puede llegar la skill.** La línea más importante. Consulta la sección 3.
4. **La sensación, en tres palabras concretas.** "Seco, específico, un poco irónico." Evita limpio, moderno, elegante, minimalista, premium: describen cualquier plantilla.
5. **Lo que debe conservarse.** El nombre, el logotipo, los colores de marca en hex, las tipografías. "Conserva el azul #1F4FD8. Tipografías: Instrument Sans para la interfaz e Instrument Serif para los titulares."
6. **Los datos que se deben usar, y solo esos.** Precios, horarios, números, funciones. Escribe "Datos que se deben usar, y nada más". Todo lo que omitas se convierte en un marcador etiquetado, nunca en una invención.
7. **La voz.** "Sin signos de exclamación. Frases cortas. Nunca digas 'sin fricciones' ni 'potencia tu flujo'."
8. **Las imágenes.** "Las fotos existen pero no las tengo a mano, deja espacios", o "sin fotos, dibuja todo en código", o "aquí van seis archivos".
9. **El stack y el formato.** "HTML simple, CSS y un poco de JavaScript en un solo archivo", o "React con Tailwind, conserva la configuración existente", "página en español".
10. **Referencias, con lo que se debe aprender.** Consulta la sección 5.

Dos opcionales que ahorran una ronda de preguntas: si el texto es final o se puede reescribir, y cómo vas a juzgar el resultado.

## 3. Di hasta dónde puede llegar

Atelier trabaja en tres niveles de ambición. Si no dices nada, pregunta. Si dices "solo hazlo", elige el intermedio para una página nueva o un rediseño y el más ligero para una reparación.

| Quieres | Di algo como |
| --- | --- |
| Conservar todo y que se vea profesional | "Pule esto. Conserva la estructura, el contenido y el flujo. Corrige el aspecto, los estados y los defectos." |
| Mismo objetivo y mismos datos, composición nueva | "Retrabájalo. Conserva el objetivo y los hechos. Puedes cambiar el diseño, la jerarquía, la redacción y lo que se muestra primero." |
| Partir del trabajo por hacer | "Reinvéntalo a partir del trabajo por hacer. Conserva el producto y lo que una persona debe poder hacer. Todo lo demás puede cambiar, incluso el número de pasos." |

**Las palabras "conserva las secciones y el contenido" dejan el resultado en Pulir.** En una prueba, la misma skill devolvió un formulario de registro de nueve campos cuando se le pidió conservar las secciones y uno de tres opciones cuando se le permitió replantearlo. No escribas "conserva el contenido" a menos que lo digas en serio.

Indica también la profundidad que estás dispuesto a pagar:

| Profundidad | Di | Costo |
| --- | --- | --- |
| Rápido | "Hazlo rápido." | La más barata. Una dirección, sin puntajes |
| Estándar | nada | La predeterminada |
| Estudio | "Profundidad Estudio: muéstrame tres conceptos." | La más cara. Tres conceptos, un plan que tú apruebas, una pasada de crítica |

## 4. Datos: di qué es verdad y qué se desconoce

- Da los números con exactitud: "de R$ 48 a R$ 78", "abierto de martes a domingo de 18:00 a 23:30".
- Di lo que no sabes: "Precio sin definir." La página llevará un marcador visible.
- Di lo que no debe aparecer: "Sin reseñas, sin línea de 'confían en nosotros'."
- Si quieres que la skill proponga el texto, di "puedes escribir el texto, enumera cada cambio", y espera que señale cada afirmación que no pudo verificar.

## 5. Referencias: cómo darlas

Una referencia funciona cuando dices qué tomar de ella.

| Débil | Fuerte |
| --- | --- |
| "Como Apple." | "Los números grandes y la interfaz discreta de la app Fitness de Apple. No sus colores." |
| "Que destaque." | "Un elemento dominante en la primera pantalla y todo lo demás discreto." |
| "Moderno y limpio." | "Neutros cálidos color papel, un solo acento verde oliva, titulares con serifa, mucho espacio." |
| "Aquí hay un sitio que me gusta." | "Aquí hay un sitio que me gusta. Me gusta cómo el titular se apoya en la parte tranquila de la imagen y que solo hay tres botones." |

**Los pares de antes y después son la mejor referencia.** Envía ambas pantallas y di "encuentra qué cambió y aplícalo a la mía, no copies el después". La skill lee el par, enumera los movimientos (menos campos, una imagen dominante, un titular con punto de vista) y traduce cada uno a tu pantalla.

Agrega siempre: "Aprende los principios, no copies."

## 6. Reemplaza las palabras vagas por otras precisas

| Vago | Di en su lugar |
| --- | --- |
| "Hazlo profesional." | "Retrabájalo al nivel de un antes y después de un estudio de diseño." Luego indica la ambición |
| "Conserva el contenido." | "El texto es final" o "Puedes reescribir el texto débil y enumerar cada cambio" |
| "Apto para móviles." | "Diseñado primero para teléfono a 390 px, usado con una sola mano, con la acción principal al alcance del pulgar" |
| "Agrega una buena imagen principal." | "Una escena dibujada en código, con el titular sobre su zona tranquila" o "Deja un espacio, yo te enviaré la foto" |
| "Que no parezca de IA." | "Sin degradados, sin íconos de emojis, sin palabras exageradas, sin afirmaciones inventadas" |
| "Agrega testimonios." | "Deja un marcador para una cita de un cliente, yo te enviaré una real" |
| "Rápido." | "Menos de 200 KB por imagen, sin saltos de diseño, que funcione con una conexión lenta" |
| "Accesible." | "WCAG 2.2 AA, foco visible, áreas táctiles de 44 px, que funcione con zoom al 200 por ciento" |

## 7. Plantillas para copiar y completar

**Página nueva, completa**

```
Crea [tipo de página] para [nombre], [qué es] para [quién].
Lo único que un visitante debe hacer o entender: [trabajo por hacer].
Sensación: [tres palabras concretas]. Voz: [reglas, por ejemplo: seca, sin signos de exclamación].
Ambición: [retrabajar | reinventar]. Profundidad: [estándar | estudio].
Conserva: [nombre, colores en hex, tipografías].
Secciones, en orden: [lista].
Datos que se deben usar, y nada más: [precios, horarios, números, funciones].
Se desconoce, deja un marcador: [lo que no está definido].
Imágenes: [espacios | dibujadas en código | archivos adjuntos].
Stack y formato: [HTML simple en un solo archivo | el stack del proyecto], en [idioma].
Referencias: [qué aprender de cada una]. Aprende los principios, no copies.
```

**Rediseño**

```
Rediseña [pantalla o página] (adjunta o en [ruta]). Es para [quién] y la usan para [trabajo por hacer].
Ambición: [pulir | retrabajar | reinventar]. [Para pulir: conserva la estructura y el contenido.]
Conserva: [anclas de marca]. El texto es [final | reescribible, enumera cada cambio].
Sensación: [tres palabras]. Referencias: [qué aprender]. Stack: [el del proyecto].
```

**Reparación**

```
Esta [pantalla] parece generada por IA. Corrige solo lo que parezca generado o poco profesional.
Conserva la estructura y el significado del contenido. Enumera lo que cambiaste y lo que inventaste.
```

**Solo auditoría**

```
Audita [archivo o URL https]. No cambies nada. Dime qué está roto, qué es débil
y hasta dónde debería llegar un rediseño, con las razones y el costo.
```

## 8. Prompts que se usaron en las pruebas

Estos son reales y se mantienen en inglés, tal como se usaron. Los resultados están en `tests/results/`.

**Vacío (una frase)**

> Create a landing page for Parcel, a tool that tracks packages for small online shops.

La skill respondió con una página cuidadosa, usó marcadores etiquetados para todo lo que no sabía y dejó vacíos los precios y las pruebas sociales.

**Básico**

> Create a landing page for Parcel, a tool that tracks packages for small online shops. It is for shop owners who ship 20 to 200 parcels a week and get the same 'where is my order?' emails every day. Parcel connects to the carriers, shows every parcel's status in one list, and emails the customer when it ships, is delayed or is delivered. Sections: hero, how it works, features, pricing, FAQ, final call to action. Plans: Solo $12 per month up to 100 parcels; Shop $29 per month up to 500 parcels; Studio $59 per month up to 2,000 parcels. Tone: reassuring and plain.

**Completo, con referencias**

> The basic prompt above, plus: Brand: the name Parcel and the blue #1F4FD8, keep both. Fonts: Instrument Sans for the interface and Instrument Serif for headlines. Voice: dry, specific, a little wry, no exclamation marks. Facts to use, and nothing else: it supports DHL, UPS, FedEx, USPS, Royal Mail and 35 more carriers; customer emails go out in 8 languages; 14-day free trial, no card needed; shipment data is kept 12 months. Imagery: draw it in code, no photos. Stack: plain HTML, CSS and a little JavaScript in one file. References: the calm density and quiet color of Linear's marketing pages, the clear data tables of Stripe's dashboard, and the serif headlines of Basecamp's site. Learn the principles, do not copy. I want it to look like a design studio made it.

**Conservar la estructura y luego permitir un replanteamiento (misma skill, misma pantalla)**

> Redesign it so it looks professional and polished. Keep the product, the sections and what the content says. → nine form fields, a better looking form.

> Redesign it to the quality of a top design studio's work. You may rethink what it asks for, in which order, how it is worded and how it is composed. Only two things must stay: the product (a travel app) and the job (a person can create an account, with Google, Apple or email). → a three-choice screen with a headline that has a point of view.

**Datos y marcadores (página de producto)**

> Create a product page for Verde, a small-batch olive oil. [facts] Facts to use, and nothing else: acidity below 0.3 percent, harvest of 2026, 2,400 bottles produced, dark glass bottle, delivery in 2 to 4 business days in Portugal, returns within 14 days if unopened. Imagery: there are photos but they are not in hand, so leave slots.

**Responder las preguntas de la skill**

La skill hace primero la pregunta de ambición, con una respuesta sugerida para cada pregunta. Puedes responder "ok" para aceptar todas las sugerencias, o responder solo las que importan: "1 retrabajar, 3 sereno seguro sin prisa, el resto ok".

## 9. Después de la primera respuesta

- Para cambiar hasta dónde llega: "Ve más lejos. Reinventa a partir del trabajo por hacer." O "Retrocede. Solo pulir."
- Para cambiar la profundidad: "Profundidad Estudio, muéstrame primero los tres conceptos."
- Para corregir algo específico: di lo que ves y lo que quieres, con el lugar. "El titular es difícil de leer sobre las colinas. Muévelo al cielo."
- Para que no reescriba tu texto: "Conserva el titular exactamente como lo escribí."
- Para obtener los números: "Informa el resultado del verificador y los puntajes."

## 10. Cuando el resultado no es el que querías

| Síntoma | Causa probable | Solución |
| --- | --- | --- |
| Limpio pero sobrio | Ambición 1 o un prompt vacío | Di "retrabaja" o "reinventa", y agrega palabras de sensación y referencias |
| El titular serviría para cualquier producto | No se dio voz ni punto de vista | Da la voz, el momento que quieres que se recuerde o una frase que te guste |
| Inventó un número o una afirmación | Los datos no estaban delimitados | Agrega "Datos que se deben usar, y nada más" |
| Cambió un texto que querías conservar | "Reescribir el texto débil" era lo predeterminado | Di "el texto es final" o "conserva el titular" |
| Stack equivocado o una dependencia nueva | No se nombró el stack | Nómbralo y di "no agregues ninguna dependencia" |
| Se parece a la referencia | "Como X" sin un límite | Di "solo los principios. Diferénciate en imágenes, color y titular" |
| Demasiado caro | Profundidad Estudio en un trabajo pequeño | Di "hazlo rápido" |
| Zonas de foto vacías | Las fotos no están a mano | Dibuja en código, o envía los archivos y di dónde va cada uno |
| Texto difícil de leer sobre una imagen | La imagen está recargada donde va el texto | Pide el texto sobre la zona tranquila y un contraste medido de 4,5 a 1 |
