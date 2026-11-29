# Concepto y plan

Elige una idea antes de elegir un estilo y luego escribe el plan que el usuario aprueba. Un concepto es la respuesta a "para qué sirve esta pantalla y cuál es lo único que la gente recordará", no una paleta.

## Cuándo aplicarlo

| Profundidad | Ambición | Qué hacer |
| --- | --- | --- |
| Rápida | cualquiera | Omitir. Escribe la idea en tres líneas dentro de la ficha de dirección |
| Estándar | 1 | Omitir los conceptos. Pasa a la ficha de dirección |
| Estándar | 2 o 3 | Un concepto y la alternativa principal que descartaste, luego el plan |
| Estudio | cualquiera | Tres conceptos, el usuario elige, luego el plan |

## 0. Abre el playbook

Elige el playbook de lo que se está construyendo (`playbooks/`: landing, app-dashboard, auth-onboarding, ecommerce, portfolio-editorial, docs-blog, mobile-app, local-business). Usa su anatomía como estructura inicial, sus patrones como el estante del que eligen los conceptos, y sus errores frecuentes y verificaciones como el listón. Si el trabajo abarca dos ámbitos, lee ambos. Si ninguno encaja, dilo y razona a partir de la función.

## 1. Piensa en este orden

Escribe una línea para cada punto. Alimentan a todos los conceptos.

1. **La función.** "Una persona [quién] necesita [hacer qué] para [lograr qué resultado]." Una sola oración.
2. **Lo mínimo.** ¿Qué debe haber en esta pantalla para que la función se cumpla? Enumera lo que la pantalla actual pide o muestra, marca cada elemento como "necesario ahora", "puede esperar" o "puede salir", y indica qué pide los elementos diferidos más adelante.
3. **El momento.** Lo único dominante: una imagen, un objeto, una cifra, una frase, una interacción. Indica qué es y dónde se ubica el texto respecto a él.
4. **La línea.** Un titular con punto de vista, en la voz del producto. Pruébalo: cambia el nombre del producto por el de un competidor. Si todavía encaja, reescríbelo.
5. **El mundo.** El lugar o el material al que pertenece el producto. De él salen la metáfora, el tinte de la paleta, la tipografía y los recursos visuales.
6. **La estructura.** Las secciones o los pasos, en orden, cada uno con una sola función.

## 2. Tres conceptos, realmente distintos

Los conceptos se diferencian en al menos dos de estos aspectos: el momento, la estructura, la voz, el mundo. Tres paletas sobre un mismo diseño son un solo concepto.

```
Concepto <A | B | C>: <nombre>
Idea:       <una oración>
Función y mínimo:  <qué se queda en esta pantalla, qué pasa a después, qué sale>
Momento:    <qué es, y dónde se ubica el texto>
Línea:      <el titular y las palabras del botón principal>
Mundo:      <lugar o material>
Estructura: <secciones o pasos en orden>
Requiere:   <imágenes, datos, bibliotecas, todo lo que no se tenga a mano>
Riesgo:     <la forma en que puede fallar>
```

No escribas un concepto que no estarías dispuesto a construir.

## 3. Elegir

Puntúa cada concepto de 0 a 2 en cada criterio. El usuario elige en profundidad Estudio. En Estándar, elige tú, explica por qué y nombra la alternativa descartada.

| Criterio | Pregunta |
| --- | --- |
| Sirve a la función | ¿Hace la función más fácil, más rápida o más clara? |
| Distintivo | ¿Pasa la prueba del cambio de nombre en la línea y el momento pertenece a este producto? |
| Factible | ¿Se puede construir bien con los recursos, el stack y el tiempo disponibles? No elijas un concepto que dependa de una foto que nadie tiene, salvo que el brief prevea conseguirla |
| Riesgo | ¿Es aceptable el peor caso? |
| Encaje | ¿Respeta las anclas de marca y el nivel de ambición? |

Un concepto que obtiene 2 en "distintivo" y 0 en "factible" es un deseo. Prefiere el mejor de los factibles.

## 4. Elegir el estilo

El estilo sale del mundo del concepto, no de una tendencia. Elige una familia y luego define los diales y los tokens a partir de ella (`direction.md`, `foundations.md`).

| Familia | Señales | Encaja con | Cuidado con |
| --- | --- | --- | --- |
| **Editorial** | Tipografía serif de display, medida amplia, filetes, color discreto | Contenidos, cultura, oficios, finanzas con voz propia | Lectura en diagonal lenta, botones débiles |
| **Técnico (Technical)** | Detalles monoespaciados, cuadrícula ajustada, neutro oscuro o claro, datos precisos | Herramientas para desarrolladores, monitoreo, infraestructura | Frío, intercambiable |
| **Cálido y humano (Warm and human)** | Neutros suaves, formas redondeadas, sans amigable, imágenes reales | Salud, alimentación, educación, comunidad | Se vuelve infantil |
| **Instrumento (Instrument)** | Denso, cifras tabulares, texto pequeño, color de estado con significado | Paneles, operaciones, trading | Apretado, poco contraste |
| **Guiado por fotografía (Photo-led)** | Una imagen grande aporta color y ambiente, marco discreto, texto sobre zonas calmas | Viajes, hotelería, moda, eventos | Requiere imágenes reales |
| **Ilustrado (Illustrated)** | Un sistema dibujado, un solo trazo, formas planas | Onboarding, público infantil, herramientas con personalidad | Dibujo inconsistente |
| **Crudo (Raw)** | Bordes duros, alto contraste, tipografía grande, pocos colores | Estudios, cultura, productos con actitud | Difícil de leer, cansador |
| **Lujo discreto (Quiet luxury)** | Oscuro o pálido, espacio generoso, tipografía fina, un metal o un color | Bienes y servicios premium | Se ve vacío o frío |
| **Lúdico (Playful)** | Formas atrevidas, acento saturado, radio grande, movimiento con sentido | Apps de consumo, juegos, público joven | Ruido, accesibilidad |

Combina como máximo dos familias y di cuál lidera.

## 5. Elegir el stack y los métodos

- **Primero el stack del proyecto** (`stacks/detect.md`). Nunca cambies un proyecto a otro stack.
- **Proyecto nuevo sin stack indicado**: elige según la función y pregunta solo si cambia el resultado:

| Proyecto | Opción por defecto |
| --- | --- |
| Una página o pocas páginas estáticas | HTML y CSS puros, tokens como propiedades personalizadas |
| Sitio de contenidos con varias páginas y poco estado | Astro |
| App con estado, rutas y formularios | React con Next o Vite, Vue con Nuxt, o Svelte con SvelteKit, según la preferencia del usuario |
| Necesita rapidez y una base de componentes | Tailwind con un conjunto de componentes que se copian al proyecto (shadcn/ui o similar) |
| Datos empresariales densos | Una biblioteca completa como MUI o Ant Design, con tema propio |
| Contenido gestionado por terceros | El sistema de temas del CMS (`stacks/server-rendered.md`) |

- **No agregues ninguna dependencia** que la plataforma ya cubra.
- **Métodos de diseño** (`methods.md`): nombra los dos o tres que deciden este plan y qué decide cada uno. Por ejemplo, la ley de Hick para el número de opciones, la Gestalt para el agrupamiento, la ley de Fitts para las áreas táctiles, las heurísticas de Nielsen para la lista de estados.

## 6. El plan

El plan es lo que el usuario aprueba. Mantenlo en una página en profundidad Estándar y más completo en Estudio. Cada línea responde una pregunta que la construcción tendría que adivinar.

```
1  Brief:        nivel, ambición, profundidad, suposiciones (del intake)
2  Auditoría:    las puntuaciones y las oportunidades aprovechadas (si existe una interfaz)
3  Concepto:     el elegido, las alternativas descartadas, por qué
4  Flujo:        pantallas o secciones en orden, cada una con su función y lo que pide
5  Estilo:       familia, diales, paleta, tipografía, detalle distintivo, momento
6  Stack:        framework, método de estilos, biblioteca y los métodos usados
7  Tokens:       los nombres de los tokens y los valores principales
8  Componentes:  la lista, con los estados que necesita cada uno
9  Imágenes:     el origen de cada imagen, los espacios, el texto alternativo, prompts para las que falten
10 Textos:       el titular y las reglas de voz, qué se escribe nuevo, qué afirmaciones necesitan respaldo
11 Construcción: el orden y los puntos de control
12 Verificación: qué se comprueba y con qué anchos
13 Riesgos:      qué podría fallar y la alternativa de respaldo
14 Costo:        la profundidad y el esfuerzo en palabras sencillas
15 Lo que necesito de ti: los datos, archivos, cifras y decisiones que no se tienen (direcciones, teléfonos, nombres reales, archivos de imagen, revisiones legales o de marca). Deja un marcador visible o deja fuera el elemento. Nunca los inventes
```

## 7. Aprobación y cambios

Muestra el plan y espera la aprobación, salvo que el usuario haya dicho que se siga adelante. Después de la aprobación, un cambio de concepto, de ambición o de stack es una nueva decisión: dilo, di cuánto cuesta y confírmalo. Las decisiones pequeñas dentro del plan no necesitan confirmación.
