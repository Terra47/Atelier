# Atelier

[English](README.md) · [Português](README.pt-BR.md) · Español

Atelier es una skill para agentes que enseña a un asistente de IA a diseñar y construir interfaces como lo hace un estudio de diseño: hacer las preguntas correctas, auditar lo que ya existe, elegir una idea antes que un estilo, escribir el diseño como tokens, construir solo a partir de esos tokens y juzgar el resultado renderizado contra un estándar de calidad. Sirve para una interfaz nueva, para un rediseño y para reparar una interfaz que parece generada.

Es markdown simple más cinco scripts pequeños de Node. Puedes leer cada regla que sigue la IA y cambiar cualquiera de ellas.

**En esta página:** [Por qué](#por-que) · [Antes y después](#antes-y-despues) · [Cómo funciona](#como-funciona) · [Instalación](#instalacion) · [Uso](#uso) · [Qué contiene](#que-contiene) · [Resultados](#resultados) · [Límites](#limites) · [Idiomas](#idiomas) · [Funciona con RoundTable](#funciona-con-roundtable) · [Cómo contribuir](#como-contribuir) · [Licencia](#licencia)

## Por qué

Pídele a una IA una landing page y obtendrás siempre la misma: un degradado morado, resplandor, emojis como íconos, "Supercharge your workflow", lorem ipsum, tres botones iguales y un espaciado que es lo que el modelo haya escrito ese día. Y si le pides que "lo haga profesional", rediseña el estilo de la misma estructura y conserva los mismos problemas.

En las pruebas aparecieron dos causas. El asistente llena cada vacío con valores por defecto y conserva la estructura de lo que recibe a menos que alguien le diga hasta dónde puede llegar. Atelier corrige ambas:

- **Pregunta hasta dónde llegar.** Pulir lo que existe, retrabajar la composición o reinventar a partir del trabajo por hacer. La misma skill produjo un formulario de registro de nueve campos cuando se le pidió conservar la estructura y uno de tres opciones cuando se le permitió replantearla.
- **Audita antes de editar,** en tres capas: defectos, experiencia y estructura, estrategia y contenido. Recomienda un nivel de ambición y avisa cuando una página ya está bien.
- **Decide antes de dibujar.** Tres conceptos distintos, una elección con razones, una familia de estilo, un stack y un plan que tú apruebas.
- **Primero los tokens, todos los estados, una verificación en lugar de una impresión.** Un archivo de tokens, estados de hover, focus, vacío, carga y error, y scripts que miden el resultado.
- **Tu stack, no el nuestro.** Detecta Tailwind, React, Vue, Svelte, Astro, Angular, librerías de componentes, plantillas renderizadas en el servidor y CSS simple, y construye con lo que el proyecto ya usa.
- **Juzga su propio render.** Una rúbrica de seis puntos, un umbral según el nivel de ambición y hasta dos rondas de correcciones, con mediciones tomadas de la captura de pantalla.

## Antes y después

La misma landing page generada (izquierda), rediseñada a partir del prompt "hazlo profesional" sin Atelier (centro) y con Atelier (derecha).

| Antes | Sin Atelier | Con Atelier |
| --- | --- | --- |
| <img src="docs/images/flowai-before-desktop.png" alt="Una landing page con texto en degradado, botones brillantes, emojis y textos exagerados"> | <img src="docs/images/flowai-without-desktop.png" alt="La misma página con otro estilo, pero con el titular exagerado, el texto en degradado y el lorem ipsum"> | <img src="docs/images/flowai-with-desktop.png" alt="Una página rediseñada con un titular nuevo, superficies planas y una vista previa del producto construida en código"> |

Sin Atelier, el agente cambió el estilo de la página y dejó los problemas que eran el objetivo de la tarea: el titular exagerado, el texto en degradado, "Trusted by 10,000+ teams" y el lorem ipsum. Con Atelier, el texto se reescribió, la imagen rota se reemplazó por una vista previa dibujada en código y nada se inventó sin una etiqueta. Esta es una sola ejecución sobre una sola página. Consulta [Resultados](#resultados) para ver todas y conocer el costo.

## Cómo funciona

Tres modos, un solo flujo.

| Modo | Cuándo | Resultado |
| --- | --- | --- |
| **Create** | Todavía no hay interfaz | Un sistema de diseño nuevo y las pantallas construidas sobre él |
| **Redesign** | Existe una interfaz y el usuario quiere un aspecto nuevo | Un sistema visual nuevo, hasta donde lo permita la ambición elegida |
| **Repair** | Existe una interfaz, pero parece generada | Solo se corrigen los defectos encontrados en la auditoría |

La ambición decide qué se conserva: **1 Pulir** conserva la estructura, el contenido y el flujo. **2 Retrabajar** conserva el objetivo y los hechos. **3 Reinventar** conserva solo el producto y el trabajo por hacer.

1. **Intake.** Califica el prompt de L0 (vacío) a L3 (rico), haz primero la pregunta de ambición, haz unas cuantas preguntas más con una respuesta sugerida para cada una y escribe un brief con cada suposición marcada. Las referencias que da el usuario (imágenes, enlaces, pares de antes y después) se leen para armar una hoja de referencias y una lista de movimientos, nunca se copian.
2. **Auditoría** de cualquier interfaz que exista, o de una página en vivo tras una captura: defectos, experiencia y estructura, estrategia y contenido, con puntaje por dimensión, un mapa de oportunidades y una ambición recomendada.
3. **Concepto y plan.** Piensa en este orden: trabajo, mínimo, momento, línea, mundo, estructura. Un concepto y su alternativa descartada, o tres distintos en profundidad Estudio. Elige según criterios, escoge una familia de estilo, el stack y los métodos de diseño, y escribe un plan de 15 puntos, que incluye lo que se necesita de ti. Un playbook del dominio (landing, app, registro, tienda, portafolio, documentación, app móvil, negocio local) aporta la anatomía, los patrones y los errores habituales.
4. **Tarjeta de dirección y luego tokens.** Carácter, diales, paleta, tipografía y un detalle distintivo, escritos en un solo archivo de tokens con el formato que el stack ya usa.
5. **Construcción** capa por capa, con todos los estados y la política de imágenes (primero tu material, dibujado en código cuando no hay nada más a mano).
6. **Verificación y crítica.** El verificador, el render a 1440, 768 y 390, mediciones de contraste sobre imágenes, franjas vacías y paleta, la rúbrica de seis criterios y hasta dos rondas de correcciones.
7. **Informe** con los puntajes, lo que se asumió y lo que no se verificó.

La profundidad ajusta el trabajo: **Rápido** para un trabajo pequeño, **Estándar** por defecto, **Estudio** para una ambición audaz, varias páginas o referencias ricas. Estudio es el que más cuesta, y la skill lo avisa antes de elegirlo.

## Instalación

Necesitas Node 18 o superior para los scripts. El instalador no usa la red y nunca sobrescribe una instalación existente a menos que pases la opción de forzar.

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

Opciones: idioma `en`, `pt-br` o `es`. Alcance `project` (por defecto) o `user`. Herramienta `claude` (por defecto, escribe `.claude/skills/atelier`), `agents` (escribe `.agents/skills/atelier`, que leen Codex y otros agentes que usan esa carpeta) o `all`. Agrega una opción de simulación (dry run) para ver qué pasaría.

**A mano:** copia `en/SKILL.md` y `en/references/` junto con la carpeta `scripts/` en una carpeta llamada `atelier` dentro de la carpeta de skills de tu herramienta. Para una herramienta de chat sin carpeta de skills, pega `SKILL.md` en la conversación y adjunta las referencias que necesites.

Claude Code es la herramienta usada en las pruebas. Se espera que otros agentes funcionen porque la skill es markdown simple con el formato de Agent Skills, pero no se probaron. Los scripts de capturas de pantalla necesitan Microsoft Edge o Google Chrome instalado.

## Uso

Pide en tus propias palabras, o nombra la skill. Cuanto más rica sea la solicitud, mejor será el resultado: indica para quién es, la sensación que buscas, los colores y las tipografías de la marca, los datos que se deben usar y lo que te gusta de otros productos.

```
Build a landing page for my uptime monitor. Use atelier.
Redesign this dashboard so it stops looking generated. I want it at studio level.
Audit https://example.com and tell me how far a redesign should go.
Fix what looks AI-made in this React component, keep the rest.
```

El agente muestra sus preguntas, la auditoría y el plan antes de construir, para que puedas orientarlo desde el principio. Si la pantalla ya está bien, lo dice y se detiene.

## Qué contiene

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
  verify.mjs    static checker, 39 checks, no dependencies
  inspect.mjs   counts inputs, actions, type sizes, colors, spacing and states, and raises signals
  snapshot.mjs  saves a live page (with its CSS) and two screenshots
  shoot.mjs     desktop and mobile screenshots with headless Edge or Chrome
  probe.mjs     measures a screenshot: contrast over images, empty bands, palette
tests/          checker tests, fixtures, and every test run with its screenshots and results
docs/protocol.md  how the tests were run, so you can repeat them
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

Cincuenta y una ejecuciones de prueba con agentes nuevos (Claude Sonnet) a lo largo de once rondas, guardadas en [`tests/results`](tests/results), cada una con sus números y capturas de pantalla. Las tareas incluyeron landing pages, pantallas de apps, registro, un rediseño y la reparación de una página generada, proyectos con React y Tailwind, Vue, Svelte y Bootstrap, auditorías de una página débil, de un sitio en vivo y de una página buena, planes de concepto, un ciclo de crítica y un benchmark de nueve páginas construidas con la skill y tres sin ella.

| Qué se midió | Resultado |
| --- | --- |
| Verificador | Todas las páginas construidas con la skill pasan `verify.mjs`. De las páginas construidas sin ella, ninguna pasó en las primeras cuatro rondas (0 de 8), y ninguna en el benchmark (0 de 3, con entre 9 y 31 hallazgos P1 cada una) |
| Contenido inventado | Sin la skill, una ejecución inventó un testimonio con nombre, estadísticas y tres precios, y dos conservaron "Trusted by 10,000+", textos exagerados y lorem ipsum. Con ella, los datos faltantes pasaron a ser marcadores etiquetados, y los datos de ejemplo se etiquetaron como ejemplo |
| Ambición | La misma skill produjo un registro de nueve campos cuando se le pidió conservar la estructura y uno de tres opciones cuando se le permitió replantearla. La instrucción importó más que la skill |
| Riqueza del prompt | Con la skill, tres productos obtuvieron en promedio 9,0, 10,0 y 11,0 de 12 para un prompt simple, uno medio y uno completo |
| Skill frente a sin skill | Con el prompt completo, la skill obtuvo 11,0 frente a 10,3 de 12, una ganancia pequeña, y usó 81 por ciento más tokens (unos 130 000 frente a 72 000) |
| Auditoría | En un registro débil, un sitio en vivo y una página buena recomendó la ambición 2, 1 y 1, dijo que no se debía reinventar el sitio en vivo y encontró problemas reales en la página buena que el verificador no detectó |
| Crítica | En tres páginas construidas corrigió un titular ilegible y una imagen rota, y se detuvo en la página que ya pasaba. Una pasada de crítica cuesta entre 85 000 y 93 000 tokens |
| Concepto y plan | Un plan y una construcción en profundidad Estudio costaron 178 000 tokens, 86 por ciento más que la mejor ejecución de una ronda anterior, con el mismo puntaje de rúbrica y una imagen más sólida |
| Playbooks | Un playbook hizo el plan más completo y más específico del dominio por cerca de 10 por ciento más tokens, con la misma idea central que el plan sin él |
| Costo | En los primeros ocho pares, la skill usó entre 14 y 56 por ciento más tokens, cerca de 35 por ciento en promedio, y tardó de 2 a 12 veces más |

Los detalles están en [`tests/results/RESULTS-final.md`](tests/results/RESULTS-final.md) y en un archivo por ronda junto a él, incluido [el benchmark](tests/results/RESULTS-r11-benchmark.md).

## Límites

Lee esto antes de confiar en los números.

- Una ejecución por celda, un modelo, un puñado de productos. Esto muestra una tendencia, no un resultado estadístico.
- Los agentes con la skill ejecutaron el verificador y se calificaron a sí mismos con la rúbrica, así que esas columnas los favorecen por diseño. Mi propia calificación fue la de un solo revisor, y en el benchmark podía distinguir las condiciones por el estilo, así que no fue realmente ciega. Trata medio punto como ruido.
- Revisé las primeras pantallas de las páginas, no las secciones inferiores ni todos los estados.
- **La skill no es más barata que un prompt simple.** Cambia tokens y tiempo por fiabilidad: menos defectos, ningún dato inventado, un plan explícito, un resultado medido. Con un prompt rico, su ganancia visual frente a no usar la skill fue pequeña en el benchmark.
- Puede dejar una página más limpia y más sobria. No garantiza un resultado llamativo, y un prompt vacío no puede llegar a lo más alto, porque la skill tiene que adivinar.
- Ninguna de estas pruebas incluyó fotografía real. Las imágenes se dibujaron en código o se dejaron como espacios etiquetados.
- La skill reescribe el texto que considera defectuoso (exageraciones, afirmaciones no verificables, marcadores de posición) y enumera cada cambio. Puede cambiar un titular que querías conservar, así que lee el informe.
- Los archivos de Next.js, Nuxt, SvelteKit, shadcn/ui, MUI, Chakra, Mantine, Ant Design, Angular y los stacks renderizados en el servidor se escribieron a partir del conocimiento de esas APIs y no se ejecutaron en proyectos reales. Es posible que los detalles de versión estén desactualizados.
- El verificador y el probe no reemplazan el mirar con tus propios ojos. El probe tuvo una falla falsa con bordes suaves de letras que se encontró en las pruebas y se corrigió, y el ancho de 768 px y los estados interactivos casi no se renderizaron.
- No se probó: otras herramientas de IA además de Claude Code, dispositivos reales, lectores de pantalla reales.

## Idiomas

La skill está completa en inglés, portugués brasileño y español. La carpeta indica el idioma, los nombres de archivo se mantienen en inglés y el agente responde en el idioma de tu solicitud. Los archivos en inglés son la fuente. Si las traducciones difieren, confía en el inglés.

## Funciona con RoundTable

[RoundTable](https://github.com/Terra47/RoundTable) es un conjunto independiente de reglas para trabajar de forma ordenada con un asistente de IA. Son independientes y encajan bien: si un proyecto usa RoundTable, su ancla de diseño (colores, identidad, sensación general) prevalece sobre cualquier elección de esta skill, y Atelier sigue su flujo de preguntar, planificar, dar un paso e informar.

## Cómo contribuir

Los issues y los pull requests son bienvenidos. Lee primero [CONTRIBUTING.md](CONTRIBUTING.md). La contribución más útil es un informe de pruebas: ejecuta una tarea con y sin la skill y comparte los números, siguiendo [docs/protocol.md](docs/protocol.md).

## Licencia

Creado por Terra47. Contenido abierto bajo [CC BY-NC 4.0](LICENSE). Puedes usarlo, copiarlo y adaptarlo, siempre que des crédito a Terra47 y no lo uses comercialmente ni vendas el material o sus derivados. Se aplica el texto completo del archivo `LICENSE`, que cubre los archivos de la skill y los scripts. Como la licencia restringe el uso comercial, no cumple la definición técnica de código abierto de la OSI, por eso este README dice contenido abierto.
