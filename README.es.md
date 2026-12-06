# Atelier

[English](README.md) · [Português](README.pt-BR.md) · Español

**Una skill de agente que hace que una IA diseñe y construya interfaces front-end como lo hace un estudio de diseño.** Pregunta hasta dónde llegar, audita lo que ya existe, elige una idea antes que un estilo, escribe el diseño como tokens, construye a partir de esos tokens y juzga su propio render contra un estándar de calidad. Sirve para una interfaz nueva, un rediseño y la reparación de interfaces que parecen generadas.

Markdown simple más cinco scripts pequeños de Node. Puedes leer cada regla que sigue la IA y cambiar cualquiera de ellas.

[Instalación](#instalacion) · [Escribir un buen prompt](#escribir-un-buen-prompt) · [Ejemplos](#ejemplos) · [Cómo funciona](#como-funciona) · [Qué hay dentro](#que-hay-dentro) · [Resultados](#resultados) · [Límites](#limites) · [Licencia](#licencia)

<table>
  <tr>
    <th width="33%">Página generada</th>
    <th width="33%">Rediseñada sin Atelier</th>
    <th width="33%">Rediseñada con Atelier</th>
  </tr>
  <tr>
    <td><img src="docs/images/flowai-before-desktop.png" width="100%" alt="Una landing page con texto en degradado, botones con resplandor, emojis y textos exagerados"></td>
    <td><img src="docs/images/flowai-without-desktop.png" width="100%" alt="La misma página con otro estilo, pero con el titular exagerado, el texto en degradado y el lorem ipsum"></td>
    <td><img src="docs/images/flowai-with-desktop.png" width="100%" alt="Una página rediseñada con un titular nuevo, superficies planas y una vista previa del producto construida en código"></td>
  </tr>
</table>

La misma página, el mismo prompt ("hazlo profesional"). Sin Atelier, el agente cambió el estilo y conservó los problemas que eran el objetivo de la tarea: el titular exagerado, el texto en degradado, "Trusted by 10,000+ teams" y el lorem ipsum. Con Atelier, se reescribió el texto, la imagen rota pasó a ser una vista previa dibujada en código y no se inventó nada sin una etiqueta. Es una sola ejecución sobre una sola página: consulta [Resultados](#resultados) para ver todas y conocer el costo.

## Por qué

Pídele a una IA una landing page y obtendrás siempre la misma página: un degradado morado, resplandor, emojis como íconos, "Supercharge your workflow", lorem ipsum, tres botones iguales. Pídele que "lo haga profesional" y cambiará el estilo de la misma estructura conservando los mismos problemas. Atelier cambia eso con un proceso:

- **Pregunta hasta dónde llegar.** Pulir lo que existe, rehacer la composición o reinventar a partir de la tarea.
- **Audita antes de editar,** en tres capas (defectos, experiencia y estructura, estrategia y contenido), y avisa cuando una página ya está bien.
- **Decide antes de dibujar:** tres conceptos distintos, una elección con razones, una familia de estilo, un stack y un plan que tú apruebas.
- **Primero los tokens, todos los estados, una verificación y no una impresión.**
- **Tu stack, no el nuestro:** Tailwind, React, Vue, Svelte, Astro, Angular, librerías de componentes, plantillas renderizadas en el servidor, CSS simple.
- **Juzga su propio render** con una rúbrica de seis puntos y hasta dos rondas de correcciones.

## Instalación

Necesitas Node 18 o superior para los scripts. Los scripts de capturas de pantalla requieren Microsoft Edge o Google Chrome. El instalador no usa la red y nunca sobrescribe una instalación existente, a menos que pases la bandera de forzado.

**Windows (PowerShell)**

```powershell
git clone https://github.com/Terra47/Atelier.git
cd Atelier
.\install.ps1 -Target C:\projects\my-app -Lang en
```

**macOS, Linux, Git Bash**

```bash
git clone https://github.com/Terra47/Atelier.git
cd Atelier
./install.sh --target ~/projects/my-app --lang en
```

Opciones: idioma `en`, `pt-br` o `es`. Alcance `project` (predeterminado) o `user`. Herramienta `claude` (escribe `.claude/skills/atelier`), `agents` (escribe `.agents/skills/atelier`, que leen Codex y otros agentes que usan esa carpeta) o `all`. Agrega la bandera de simulación para ver una vista previa.

A mano: copia `en/SKILL.md`, `en/references/` y `scripts/` en una carpeta llamada `atelier` dentro de la carpeta de skills de tu herramienta. Para una herramienta de chat sin carpeta de skills, pega `SKILL.md` y adjunta las referencias que necesites.

Claude Code es la herramienta que se usó en las pruebas. Otros agentes deberían funcionar porque la skill es markdown simple con la estructura de Agent Skills, pero no se probaron.

## Escribir un buen prompt

Pide con tus propias palabras o nombra la skill:

```
Crea una landing page para mi monitor de uptime. Usa atelier.
Rediseña este dashboard para que deje de verse generado. Lo quiero a nivel de estudio.
Audita https://example.com y dime hasta dónde debería llegar un rediseño.
Corrige lo que parece hecho por IA en este componente de React, conserva el resto.
```

El agente muestra sus preguntas, la auditoría y el plan antes de construir. Si la pantalla ya está bien, lo dice y se detiene. Responde "ok" para aceptar todas las respuestas que sugiere.

**El prompt es la mayor palanca.** Con la skill, un prompt de una frase, uno con público y datos, y uno completo con marca y referencias obtuvieron en promedio 9.0, 10.0 y 11.0 de 12.

| Nivel | Lo que das | Lo que obtienes |
| --- | --- | --- |
| Mínimo | El producto y el tipo de página | Una página cuidadosa, marcadores de posición para los datos que faltan, hasta cinco preguntas |
| Básico | Más para quién es, la tarea y el tono | Una buena página, dos o tres preguntas |
| Completo | Más marca, datos, voz, imágenes, stack y hasta dónde puede llegar | Una página distintiva, casi sin preguntas |
| Enriquecido | Más referencias y qué aprender de cada una | Lo mismo, con una dirección tomada de lo que te gusta |

**Diez cosas que vale la pena decir:** el producto y la tarea en una frase, quién lo usa y cuándo, **hasta dónde puede llegar la skill** (pulir, retrabajar o reinventar), la sensación en tres palabras concretas, lo que debe permanecer (nombre, colores en hex, fuentes), los datos que se deben usar y nada más, la voz, de dónde vienen las imágenes, el stack y el idioma, y las referencias con lo que hay que aprender de cada una.

| En lugar de | Di |
| --- | --- |
| "Hazlo profesional. Conserva el contenido." | "Retrabájalo. Conserva el objetivo y los datos. Puedes cambiar el layout y la redacción, enumera cada cambio." |
| "Como Apple." | "Los números grandes y el cromo discreto de la app Fitness de Apple. Aprende el principio, no lo copies." |
| "Agrega una imagen hero y testimonios." | "Dibuja el hero en código. Deja un marcador de posición para la cita de un cliente, yo enviaré una real." |
| "Moderno y limpio." | "Neutros cálidos color papel, un solo acento oliva, titulares con serifa, mucho espacio." |

La **[guía de prompts](docs/prompting-guide.es.md)** incluye la lista de verificación completa, las palabras que fijan un resultado en pulir, cómo dar referencias, plantillas para completar (página nueva, rediseño, reparación, auditoría), los prompts reales usados en las pruebas y una tabla de qué cambiar cuando el resultado no es el que querías.

## Ejemplos

### La misma skill, otra instrucción

Una pantalla de registro con nueve campos. La skill es la misma en los tres resultados. Lo que cambió fue la frase que decía hasta dónde podía llegar.

<table>
  <tr>
    <th width="25%">Original</th>
    <th width="25%">"Conserva las secciones y el contenido"</th>
    <th width="25%">"Puedes replantear lo que pide"</th>
    <th width="25%">Concepto elegido, plan aprobado, construido</th>
  </tr>
  <tr>
    <td><img src="docs/images/wayfare-1-original.png" width="100%" alt="Un formulario de registro con nueve campos, texto diminuto y tres botones sociales de colores"></td>
    <td><img src="docs/images/wayfare-2-keep.png" width="100%" alt="El mismo formulario de nueve campos, más limpio, con la misma estructura"></td>
    <td><img src="docs/images/wayfare-3-rethink.png" width="100%" alt="Un registro de dos campos con Google y Apple primero y un titular sobre el viaje"></td>
    <td><img src="docs/images/wayfare-4-stamp.png" width="100%" alt="Un sello de pasaporte dibujado en código sobre un fondo verde azulado plano, un titular y tres opciones de registro en una hoja"></td>
  </tr>
</table>

"Conserva las secciones y el contenido" fijó el resultado en pulir: un formulario más bonito, los mismos nueve campos. Permitir un replanteamiento dio una pantalla que pide dos. La última pasó por el paso del concepto: tres conceptos distintos, uno elegido con razones, un plan aprobado y luego la construcción.

<details>
<summary>Los prompts, palabra por palabra</summary>

Conservar la estructura:

> Redesign it so it looks professional and polished. Keep the product, the sections and what the content says.

Puede replantear:

> Redesign it to the quality of a top design studio's work, so that a person would say it was designed with a point of view. You may rethink the screen: what it asks for, in which order, how it is worded and how it is composed. Only two things must stay: the product (a travel app) and the job (a person can create an account, with Google, Apple or email).

El último se ejecutó con profundidad Estudio, con la marca (verde azulado, Fraunces, Figtree), la sensación (segura, aventurera, serena), la regla de imágenes (dibujadas en código) y una lista breve de movimientos tomados de un antes y un después que aportó el usuario. El texto completo está en la [guía de prompts](docs/prompting-guide.es.md#8-prompts-que-se-usaron-en-las-pruebas) y en `tests/results/r8`.

</details>

### El mismo prompt, sin y con Atelier

Tres productos nuevos, a cada uno se le dio el mismo prompt completo (marca, datos, voz, referencias).

<table>
  <tr>
    <th width="50%">Sin Atelier</th>
    <th width="50%">Con Atelier</th>
  </tr>
  <tr>
    <td><img src="docs/images/parcel-without.png" width="100%" alt="Landing page de Parcel sin la skill: un hero grande con una tabla y etiquetas azules en mayúsculas"></td>
    <td><img src="docs/images/parcel-with.png" width="100%" alt="Landing page de Parcel con la skill: un titular con serifa y una lista de paquetes con el correo que dispara cada uno"></td>
  </tr>
  <tr>
    <td><img src="docs/images/verde-without.png" width="100%" alt="Página de producto de Verde sin la skill: tipografía muy fina y un espacio de foto rayado"></td>
    <td><img src="docs/images/verde-with.png" width="100%" alt="Página de producto de Verde con la skill: un fondo oliva, una botella dibujada, un titular grande y cifras"></td>
  </tr>
</table>

<table>
  <tr>
    <th width="25%">Lap, sin</th>
    <th width="25%">Lap, con</th>
    <th width="25%">Antes de la crítica</th>
    <th width="25%">Después de la crítica</th>
  </tr>
  <tr>
    <td><img src="docs/images/lap-without.png" width="100%" alt="Contador de largos de natación construido sin la skill"></td>
    <td><img src="docs/images/lap-with.png" width="100%" alt="Contador de largos de natación construido con la skill: un número de largo enorme y un único botón azul para tocar"></td>
    <td><img src="docs/images/critique-before.png" width="100%" alt="Una página de registro cuyo titular está sobre colinas oscuras y es difícil de leer"></td>
    <td><img src="docs/images/critique-after.png" width="100%" alt="La misma página con el titular sobre el cielo claro y un layout limpio"></td>
  </tr>
</table>

En estas primeras pantallas la diferencia es pequeña en la página de Parcel y mayor en la de Verde. Lo que sí queda claro en los números es la fiabilidad: todas las páginas construidas con la skill pasan el verificador y ninguna de las tres sin ella lo hace. Las dos imágenes de la derecha son una ronda de crítica: la página se construyó sin la skill, el paso de crítica le dio 8 de 12, movió el titular al cielo claro y corrigió lo que reportó el verificador, y luego le dio 11 de 12.

<details>
<summary>El prompt completo usado para Parcel</summary>

> Create a landing page for Parcel, a tool that tracks packages for small online shops. It is for shop owners who ship 20 to 200 parcels a week and get the same 'where is my order?' emails every day. Parcel connects to the carriers, shows every parcel's status in one list, and emails the customer when it ships, is delayed or is delivered. Sections: hero, how it works, features, pricing, FAQ, final call to action. Plans: Solo $12 per month up to 100 parcels; Shop $29 per month up to 500 parcels; Studio $59 per month up to 2,000 parcels. Tone: reassuring and plain. Brand: the name Parcel and the blue #1F4FD8, keep both. Fonts: Instrument Sans for the interface and Instrument Serif for headlines. Voice: dry, specific, a little wry, no exclamation marks. Facts to use, and nothing else: it supports DHL, UPS, FedEx, USPS, Royal Mail and 35 more carriers; customer emails go out in 8 languages; 14-day free trial, no card needed; shipment data is kept 12 months. Imagery: draw it in code, no photos. Stack: plain HTML, CSS and a little JavaScript in one file. References: the calm density and quiet color of Linear's marketing pages, the clear data tables of Stripe's dashboard, and the serif headlines of Basecamp's site. Learn the principles, do not copy. I want it to look like a design studio made it.

</details>

Hay más ejemplos, cada uno con su prompt y sus números, en [`tests/results`](tests/results).

## Cómo funciona

Tres modos, un solo flujo.

| Modo | Cuándo | Resultado |
| --- | --- | --- |
| **Create** | Todavía no hay interfaz | Un sistema de diseño nuevo y las pantallas construidas sobre él |
| **Redesign** | Hay una interfaz y el usuario quiere un aspecto nuevo | Un sistema visual nuevo, hasta donde lo permita la ambición elegida |
| **Repair** | Hay una interfaz, pero parece generada | Solo se corrigen los defectos encontrados en la auditoría |

La ambición decide qué se conserva: **1 Pulir** conserva la estructura, el contenido y el flujo. **2 Retrabajar** conserva el objetivo y los datos. **3 Reinventar** conserva solo el producto y la tarea. La profundidad escala el trabajo: **Rápido**, **Estándar** (predeterminado) o **Estudio**, que es la que más cuesta, y la skill lo avisa antes de elegirla.

1. **Intake.** Califica el prompt de L0 (mínimo) a L3 (enriquecido), hace primero la pregunta de ambición, hace algunas preguntas más con una respuesta sugerida cada una y escribe un brief con cada suposición marcada. Las referencias (imágenes, enlaces, pares de antes y después) se leen para convertirlas en una lista de movimientos y nunca se copian.
2. **Auditoría** de cualquier interfaz existente o página en vivo: defectos, experiencia y estructura, estrategia y contenido, con puntaje, un mapa de oportunidades y una ambición recomendada.
3. **Concepto y plan.** Tarea, mínimo, momento, línea, mundo, estructura. Un concepto o tres distintos. Una familia de estilo, el stack, los métodos de diseño y un plan de 15 puntos que enumera lo que se necesita de ti. Un playbook del dominio aporta la anatomía y los errores habituales.
4. **Tarjeta de dirección y luego tokens,** en el formato que tu stack ya usa.
5. **Construcción** capa por capa, con todos los estados y una política de imágenes (primero tu material, dibujadas en código cuando no hay nada más a mano).
6. **Verificación y crítica:** el verificador, renders a 1440, 768 y 390, mediciones de contraste sobre imágenes, bandas vacías y paleta, la rúbrica de seis criterios y hasta dos rondas de correcciones.
7. **Informe** con los puntajes, las suposiciones y lo que no se verificó.

## Qué hay dentro

```
en/ pt-br/ es/
  SKILL.md                      workflow, ambition levels, quick sheet and hard rules
  references/
    intake.md  references.md  audit.md  concept.md  direction.md  critique.md
    foundations.md  components.md  layouts.md  copy.md  accessibility.md  methods.md
    visuals.md  imagery.md
    playbooks/                  landing, app-dashboard, auth-onboarding, ecommerce,
                                portfolio-editorial, docs-blog, mobile-app, local-business
    stacks/                     detect, tailwind, react-next, vue-nuxt, svelte-kit, astro, angular,
                                solid-qwik-lit, component-libraries, css-architecture,
                                server-rendered, tokens-formats
scripts/
  verify.mjs    static checker, 39 checks
  inspect.mjs   counts inputs, actions, type sizes, colors, spacing and states
  snapshot.mjs  saves a live page (with its CSS) and two screenshots
  shoot.mjs     desktop and mobile screenshots with headless Edge or Chrome
  probe.mjs     measures a screenshot: contrast over images, empty bands, palette
tests/          checker tests, fixtures, and every test run with its screenshots and results
docs/           prompting guide, test protocol, README images
```

```bash
node scripts/verify.mjs path/to/file-or-folder      # exit code 1 on any P0 or P1
node scripts/inspect.mjs path                       # structure and system signals
node scripts/snapshot.mjs https://example.com out   # needs the owner's consent
node scripts/shoot.mjs index.html                   # index-desktop.png and index-mobile.png
node scripts/probe.mjs contrast shot.png 24,120,340,80 "#ffffff"
npm test                                            # the scripts' own tests
```

## Resultados

Cincuenta y una ejecuciones con agentes nuevos (Claude Sonnet) a lo largo de once rondas, guardadas en [`tests/results`](tests/results) con números y capturas de pantalla. El método está en [`docs/protocol.md`](docs/protocol.md), para que puedas repetirlo.

| Qué se midió | Resultado |
| --- | --- |
| Verificador | Todas las páginas construidas con la skill pasan `verify.mjs`. De las construidas sin ella, ninguna pasó (0 de 8 en las primeras cuatro rondas, 0 de 3 en el benchmark, con entre 9 y 31 hallazgos P1 cada una) |
| Contenido inventado | Sin la skill, una ejecución inventó un testimonio con nombre, estadísticas y tres precios, y dos conservaron "Trusted by 10,000+", textos exagerados y lorem ipsum. Con ella, los datos que faltaban pasaron a ser marcadores de posición etiquetados y los datos de ejemplo se etiquetaron |
| Ambición | La misma skill produjo un registro de nueve campos cuando se le dijo que conservara la estructura y uno de tres opciones cuando se le permitió replantear. La instrucción importó más que la skill |
| Riqueza del prompt | Con la skill, tres productos obtuvieron en promedio 9.0, 10.0 y 11.0 de 12 para un prompt simple, uno medio y uno completo |
| Skill contra sin skill | Con el prompt completo, 11.0 contra 10.3 de 12, una mejora pequeña, a cambio de un 81 por ciento más de tokens (unos 130,000 contra 72,000) |
| Auditoría | En un registro débil, un sitio en vivo y una página buena recomendó la ambición 2, 1 y 1, desaconsejó reinventar el sitio en vivo y encontró en la página buena problemas reales que el verificador pasó por alto |
| Crítica | En tres páginas construidas corrigió un titular ilegible y una imagen rota, y se detuvo en la página que ya pasaba. Una pasada de crítica cuesta entre 85,000 y 93,000 tokens |
| Concepto y plan | Un plan y una construcción con profundidad Estudio costaron 178,000 tokens, un 86 por ciento más que la mejor ejecución anterior, con el mismo puntaje de rúbrica y una imagen más sólida |
| Playbooks | Un playbook hizo el plan más completo y específico del dominio por un 10 por ciento más de tokens, con la misma idea central |
| Costo | En los primeros ocho pares la skill usó entre un 14 y un 56 por ciento más de tokens, cerca de un 35 por ciento en promedio, y tardó entre 2 y 12 veces más |

Detalles: [`RESULTS-final.md`](tests/results/RESULTS-final.md), un archivo por ronda junto a él, y [el benchmark](tests/results/RESULTS-r11-benchmark.md).

## Límites

Lee esto antes de confiar en los números.

- Una ejecución por celda, un modelo, un puñado de productos. Esto muestra una dirección, no un resultado estadístico.
- Los agentes con la skill ejecutaron el verificador y se puntuaron a sí mismos, así que esas columnas los favorecen. Mi propia puntuación fue la de un solo revisor y, en el benchmark, pude distinguir las condiciones por el estilo, por lo que no fue realmente ciega. Considera ruido media décima de diferencia. Miré las primeras pantallas de las páginas, no todos los estados.
- **La skill no es más barata que un prompt simple.** Cambia tokens y tiempo por fiabilidad: menos defectos, ningún dato inventado, un plan declarado, un resultado medido. Con un prompt rico, su ventaja visual sobre no usar skill fue pequeña.
- Puede hacer una página más limpia y más simple. Un prompt mínimo no puede llegar a lo mejor, porque la skill tiene que adivinar. Nada en las pruebas tenía fotografía real.
- Reescribe el texto que considera defectuoso (exageraciones, afirmaciones no verificables, marcadores de posición) y enumera cada cambio. Lee el informe si querías conservar un titular.
- Los archivos de stack para Next.js, Nuxt, SvelteKit, shadcn/ui, MUI, Chakra, Mantine, Ant Design, Angular y los stacks renderizados en el servidor se escribieron a partir del conocimiento de esas APIs y no se ejecutaron en proyectos reales.
- El verificador y el probe no reemplazan el mirar. No se probaron: otras herramientas de IA además de Claude Code, dispositivos reales ni lectores de pantalla reales.

## Idiomas

Completo en inglés, portugués de Brasil y español. La carpeta indica el idioma, los nombres de archivo siguen en inglés y el agente responde en el idioma de tu solicitud. Si las traducciones difieren, confía en el inglés.

## Funciona con RoundTable

[RoundTable](https://github.com/Terra47/RoundTable) es un conjunto independiente de reglas para trabajar de forma ordenada con un asistente de IA. Si un proyecto lo usa, su ancla de diseño (colores, identidad, sensación general) prevalece sobre cualquier elección de esta skill, y Atelier sigue su flujo de preguntar, planear, un paso y reportar.

## Contribuir

Los issues y los pull requests son bienvenidos. Lee primero [CONTRIBUTING.md](CONTRIBUTING.md). La contribución más útil es un informe de pruebas: ejecuta una tarea con y sin la skill y comparte los números, siguiendo [docs/protocol.md](docs/protocol.md).

## Licencia

Creado por Terra47. Contenido abierto bajo [CC BY-NC 4.0](LICENSE). Puedes usarlo, copiarlo y adaptarlo, siempre que des crédito a Terra47 y no lo uses comercialmente ni vendas el material o sus derivados. Se aplica el texto completo del archivo `LICENSE`, que cubre los archivos de la skill y los scripts. Como la licencia restringe el uso comercial, no cumple la definición técnica de código abierto de la OSI, por eso este README dice contenido abierto.
