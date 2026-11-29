# Atelier

[English](README.md) · [Português](README.pt-BR.md) · Español

Atelier es una skill para agentes que enseña a un asistente de IA a construir front-ends como lo hace un estudio de diseño: decidir primero el diseño, escribir la decisión como tokens, construir solo a partir de esos tokens y demostrar el resultado con una verificación. Funciona para una interfaz nueva desde cero, para un rediseño y para reparar una interfaz que parece generada.

Es markdown simple más dos pequeños scripts de Node. Puedes leer cada regla que sigue la IA y cambiar cualquiera de ellas.

**En esta página:** [Por qué](#por-que) · [Antes y después](#antes-y-despues) · [Cómo funciona](#como-funciona) · [Instalación](#instalacion) · [Uso](#uso) · [Qué contiene](#que-contiene) · [Resultados](#resultados) · [Límites](#limites) · [Idiomas](#idiomas) · [Funciona con RoundTable](#funciona-con-roundtable) · [Contribuir](#contribuir) · [Licencia](#licencia)

## Por qué

Pídele a una IA una landing page y obtendrás siempre la misma página: un degradado morado, resplandor, emojis como íconos, "Supercharge your workflow", lorem ipsum, tres botones iguales, espacios que son lo que el modelo escribió ese día. El modelo puede hacerlo mejor, pero nada en la solicitud le indica que decida antes de dibujar, así que llena los vacíos con valores por defecto.

Atelier llena esos vacíos con un proceso:

- **Decidir antes de dibujar.** Una ficha de dirección breve (producto, tres adjetivos concretos, cuatro diales, paleta, tipografía, un detalle distintivo) que tú apruebas.
- **Primero los tokens.** Espaciado, color, tipografía, radio, sombra y movimiento viven en un solo lugar, y la construcción lee solo de ahí.
- **Todos los estados.** Hover, focus, active y disabled en los controles. Vacío, carga y error en las vistas de datos.
- **Una verificación, no una impresión.** `verify.mjs` señala los rasgos de una interfaz generada, y el agente revisa una captura renderizada para ver lo que un script no puede ver.
- **Tu stack, no el nuestro.** Detecta Tailwind, React, Vue, Svelte, Astro, Angular, bibliotecas de componentes, plantillas renderizadas en el servidor y CSS simple, y construye con lo que el proyecto ya usa.

## Antes y después

La misma landing page generada (izquierda), rediseñada a partir del prompt "hazlo profesional" sin Atelier (centro) y con él (derecha).

| Antes | Sin Atelier | Con Atelier |
| --- | --- | --- |
| <img src="docs/images/flowai-before-desktop.png" alt="Una landing page con texto en degradado, botones con resplandor, emojis y textos exagerados"> | <img src="docs/images/flowai-without-desktop.png" alt="La misma página con otro estilo, pero aún con el titular exagerado, el texto en degradado y lorem ipsum"> | <img src="docs/images/flowai-with-desktop.png" alt="Una página rediseñada con un titular nuevo, superficies planas y una vista previa del producto construida en código"> |

Sin Atelier, el agente cambió el estilo de la página y dejó los problemas que motivaban la tarea: el titular exagerado, el texto en degradado, "Trusted by 10,000+ teams" y lorem ipsum. Con Atelier, se reescribió el texto, la imagen rota se reemplazó por una vista previa dibujada en código y nada se inventó sin una etiqueta. Esta es una ejecución sobre una página. Consulta [Resultados](#resultados) para ver todas y conocer el costo.

## Cómo funciona

Tres modos, un solo flujo.

| Modo | Cuándo | Resultado |
| --- | --- | --- |
| **Crear** | Aún no hay interfaz | Un nuevo sistema de diseño y las pantallas construidas sobre él |
| **Rediseñar** | Existe una interfaz y el usuario quiere una nueva apariencia | Mismo contenido y flujo, nuevo sistema visual |
| **Reparar** | Existe una interfaz pero parece generada | Solo se corrigen los defectos encontrados en la auditoría |

1. **Entender** la solicitud y observar la pantalla o el código. Detectar el stack.
2. **Auditar** (Rediseñar y Reparar): listar cada defecto con su ubicación, calificado como P0, P1 o P2.
3. **Dirección:** completar la ficha de dirección y esperar tu aprobación.
4. **Sistema:** escribir los tokens en el formato que el stack ya usa.
5. **Construir** capa por capa: estructura y espaciado, color, tipografía, componentes, estados, textos, elementos visuales, movimiento.
6. **Verificar:** ejecutar `verify.mjs`, renderizar a 1440, 768 y 390 píxeles, mirar las imágenes, ejecutar el control de accesibilidad.
7. **Informar:** la dirección, qué cambió, el resultado de la verificación y qué no se verificó.

Los trabajos pequeños leen menos. Una hoja rápida en `SKILL.md` cubre una sola pantalla o unos pocos defectos, y las referencias se leen solo cuando un paso las necesita.

## Instalación

Necesitas Node 18 o superior para el verificador. El instalador no usa la red y nunca sobrescribe una instalación existente a menos que pases la opción de forzar.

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

Opciones: idioma `en`, `pt-br` o `es`. Alcance `project` (predeterminado) o `user`. Herramienta `claude` (predeterminada, escribe `.claude/skills/atelier`), `agents` (escribe `.agents/skills/atelier`, que leen Codex y otros agentes que usan esa carpeta) o `all`. Agrega una opción de simulación para ver qué ocurriría.

**A mano:** copia `en/SKILL.md` y `en/references/` junto con la carpeta `scripts/` en una carpeta llamada `atelier` dentro de la carpeta de skills de tu herramienta. Para una herramienta de chat sin carpeta de skills, pega `SKILL.md` en la conversación y adjunta las referencias que necesites.

Claude Code es la herramienta usada en las pruebas. Se espera que otros agentes funcionen porque la skill es markdown simple con el formato de Agent Skills, pero no se probaron.

## Uso

Pídelo con tus propias palabras, o nombra la skill.

```
Build a landing page for my uptime monitor. Use atelier.
Redesign this dashboard so it stops looking generated.
Fix what looks AI-made in this React component, keep the rest.
```

El agente muestra una auditoría y una ficha de dirección antes de editar, para que puedas guiarlo desde el principio. Si la pantalla ya está bien, lo dice y se detiene.

## Qué contiene

```
en/ pt-br/ es/
  SKILL.md                      the workflow, quick sheet and hard rules
  references/
    audit.md  direction.md  foundations.md  components.md  layouts.md
    copy.md  accessibility.md  visuals.md  methods.md
    stacks/                     detect, tailwind, react-next, vue-nuxt, svelte-kit, astro, angular,
                                solid-qwik-lit, component-libraries, css-architecture,
                                server-rendered, tokens-formats
scripts/
  verify.mjs                    static checker, no dependencies
  shoot.mjs                     desktop and mobile screenshots with headless Edge or Chrome
tests/                          checker tests, fixtures, and every test run with its screenshots
docs/protocol.md                how the tests were run, so you can repeat them
```

`verify.mjs` lee archivos HTML, CSS, JSX, TSX, Vue, Svelte y Astro y ejecuta 27 verificaciones: degradados de un tono a otro, texto en degradado, resplandores de color, emojis como íconos, `transition: all`, movimiento en bucle, pesos tipográficos muy gruesos y muy finos, etiquetas en mayúsculas con espaciado amplio, espaciado fuera de la escala, texto diminuto, tokens de bajo contraste, foco eliminado, falta de `alt`, `lang` y viewport, `div`s clicables, enlaces a archivos que no existen, palabras exageradas, datos de relleno y afirmaciones no verificables.

```bash
node scripts/verify.mjs path/to/file-or-folder      # exit code 1 on any P0 or P1
node scripts/verify.mjs path --json                 # machine-readable
node scripts/shoot.mjs index.html                   # index-desktop.png and index-mobile.png
npm test                                            # the checker's own tests
```

## Resultados

Veinte ejecuciones realizadas por agentes nuevos (Claude Sonnet) a lo largo de cuatro rondas, cada tarea con y sin la skill, guardadas en [`tests/results`](tests/results). Tareas: una landing page a partir de un prompt de una línea, a partir de un brief completo, una pantalla de aplicación con y sin referencias de marca, un rediseño y una reparación de una página generada, proyectos con React y Tailwind, Vue, Svelte y Bootstrap, y un brief en portugués.

| Qué se midió | Resultado |
| --- | --- |
| Pasó el verificador sin P0 ni P1 | Con la skill: 12 de 12. Sin ella: 0 de 8. Los agentes con la skill ejecutaron el verificador por su cuenta, así que esto muestra que el ciclo funciona más de lo que muestra un mejor diseño. |
| Contenido inventado | Sin la skill: una ejecución inventó un testimonio con nombre, estadísticas y tres precios que nadie indicó, dos ejecuciones conservaron "Trusted by 10,000+", titulares exagerados y lorem ipsum, y una agregó una factura de ejemplo con nombres e importes que no está etiquetada como ejemplo. Con la skill: los agentes escribieron en el informe los datos de ejemplo que inventaron y los etiquetaron en la página. |
| Enlaces a archivos que no existen | Sin la skill: 2 ejecuciones dejaron una imagen faltante en la página. Con la skill: ninguna. |
| Construido en el stack del proyecto | Los proyectos con React, Vue y Svelte se construyeron sin errores. Los tokens de Tailwind v4 fueron a `@theme`, Bootstrap se personalizó con sus propias variables y sin `!important`. |
| Costo | La skill usó más tokens en cada par, entre 14 y 56 por ciento más, alrededor de 35 por ciento en promedio. Tras la regla de trabajos pequeños, el rediseño de una sola pantalla costó 19 por ciento más. El tiempo fue de 2 a 6 veces mayor. |
| Calidad visual | Más limpia y más coherente con la skill. No siempre más llamativa: en una ejecución con Bootstrap, la versión sin la skill fue la más atractiva a la vista. |

Los detalles, las capturas de pantalla y la tabla de costos están en [`tests/results/RESULTS-final.md`](tests/results/RESULTS-final.md).

## Límites

Lee esto antes de confiar en los números.

- Una ejecución por celda, un modelo, un puñado de productos. Esto muestra una tendencia, no un resultado estadístico.
- Los agentes con la skill ejecutaron el verificador por su cuenta, así que la columna del verificador los favorece por diseño. La revisión visual la hizo una sola persona, no fue a ciegas.
- El costo es el punto débil. La skill no es más barata que un prompt simple. Cambia tokens por menos defectos.
- Puede dejar una página más limpia y más sencilla. No garantiza un resultado llamativo.
- La skill reescribe el texto que considera defectuoso (exageraciones, afirmaciones no verificables, texto de relleno) y enumera cada cambio. Puede cambiar un titular que querías conservar, así que lee el informe.
- Los archivos para Next.js, Nuxt, SvelteKit, shadcn/ui, MUI, Chakra, Mantine, Ant Design, Angular y los stacks renderizados en el servidor se escribieron a partir del conocimiento de esas APIs y no se ejecutaron en proyectos reales. Los detalles de versión pueden estar desactualizados.
- El verificador es estático. No puede ver una tarjeta recortada, un bloque flotante ni una composición fea, por eso el paso de renderizar y mirar es importante.
- No se probaron: otras herramientas de IA además de Claude Code, los temas claro y oscuro en cada ejecución, ni lectores de pantalla reales.

## Idiomas

La skill está completa en inglés, portugués de Brasil y español. La carpeta indica el idioma, los nombres de archivo se mantienen en inglés y el agente responde en el idioma de tu solicitud. Los archivos en inglés son la fuente. Si las traducciones difieren, confía en el inglés.

## Funciona con RoundTable

[RoundTable](https://github.com/Terra47/RoundTable) es un conjunto independiente de reglas para trabajar de forma ordenada con un asistente de IA. Son independientes y encajan bien: si un proyecto usa RoundTable, su ancla de diseño (colores, identidad, sensación general) prevalece sobre cualquier decisión de esta skill, y Atelier sigue su flujo de pedir, planificar, un paso, informar.

## Contribuir

Los issues y pull requests son bienvenidos. Lee primero [CONTRIBUTING.md](CONTRIBUTING.md). La contribución más útil es un informe de pruebas: ejecuta una tarea con y sin la skill y comparte los números, siguiendo [docs/protocol.md](docs/protocol.md).

## Licencia

Creado por Terra47. Contenido abierto bajo la licencia [CC BY-NC 4.0](LICENSE). Puedes usarlo, copiarlo y adaptarlo, siempre que des crédito a Terra47 y no lo uses comercialmente ni vendas el material o sus derivados. Rige el texto completo del archivo `LICENSE`, que cubre los archivos de la skill y los scripts. Como la licencia restringe el uso comercial, no cumple la definición técnica de código abierto de la OSI, y por eso este README dice contenido abierto.
