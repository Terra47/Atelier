---
name: atelier
description: Diseña y construye front-ends de nivel profesional. Úsalo para crear una interfaz desde cero con un sistema de diseño real, para rediseñar una pantalla existente o para reparar una interfaz generada sin criterio (degradados por defecto, emojis como íconos, espaciado irregular, textos de plantilla, estados faltantes). Funciona con HTML y CSS puros y con cualquier framework de componentes.
license: CC-BY-NC-4.0
---

# Atelier

Atelier hace que una IA construya front-ends como lo hace un estudio de diseño: primero decide el diseño, escribe esa decisión como tokens, construye únicamente a partir de esos tokens y comprueba el resultado con una verificación en lugar de una impresión. El objetivo es una pantalla que se vea diseñada para un solo producto y que no tenga ninguna de las señales habituales de una interfaz generada.

## Elige el modo

| Modo | Cuándo | Resultado |
| --- | --- | --- |
| **Crear** (Create) | Todavía no hay interfaz | Un nuevo sistema de diseño y las pantallas construidas sobre él |
| **Rediseñar** (Redesign) | Existe una interfaz y el usuario quiere un nuevo aspecto | Un nuevo sistema visual. Hasta dónde llega lo define el nivel de ambición de más abajo |
| **Reparar** (Repair) | Existe una interfaz que en general funciona, pero parece generada | Solo se corrigen los defectos encontrados en la auditoría |

Si el modo no está claro, haz una sola pregunta. Si una interfaz existente ya es buena, dilo y detente. Cambiar una pantalla buena es un defecto.

## Ambición e intake

Hasta dónde llegar decide el resultado más que cualquier otra cosa. Lee primero `references/intake.md`. Califica el prompt de L0 (vacío) a L3 (rico), hace la pregunta de ambición antes que cualquier otra y termina en un brief que el usuario confirma.

| Ambición | Conserva | Cambia |
| --- | --- | --- |
| **1 Pulir** | Estructura, contenido, flujo | Sistema visual, defectos, estados |
| **2 Retrabajar** | El objetivo, los hechos, las anclas de marca | Composición, jerarquía, redacción, lo que se elimina |
| **3 Reinventar** | El producto y la función | Todo lo demás |

Nunca des por hecha la ambición 1 cuando el usuario pida algo "profesional", "como esta referencia" o "tan bueno como el después". Pregunta. Si el usuario dice que se siga adelante, usa los valores por defecto del archivo de intake y márcalos como suposiciones. Las referencias que entregue el usuario pasan por `references/references.md`.

## Dimensiona el trabajo

Ajusta el esfuerzo a la solicitud. Leerlo todo para un trabajo pequeño desperdicia el dinero del usuario.

| Solicitud | Leer | Omitir |
| --- | --- | --- |
| Pequeña: una pantalla, un componente, unos pocos defectos | Este archivo y `foundations.md`. Agrega `audit.md` en Rediseñar y Reparar. | Las demás referencias, salvo que un paso necesite alguna. Mantén la ficha de dirección en cinco líneas y déjala en el informe, no en un archivo aparte. |
| Grande: varias páginas, un producto nuevo, un sistema completo | El flujo de trabajo completo de abajo | Nada |

Mantén la salida ligera: el menor HTML y CSS que sostenga el diseño. Nada de tokens, componentes ni secciones sin uso.

**Ficha rápida para trabajos pequeños** (suficiente para empezar sin abrir otros archivos):

- Dirección en cinco líneas: producto, tres adjetivos concretos, tinte neutro, un acento, un detalle distintivo.
- Espaciado 4, 8, 12, 16, 24, 32, 48, 64, 96. Radio 4, 8, 12, 16. Tipografía 12, 14, 16, 18, 22, 28, 36, 48, 64 con pesos 400 y 500. Una sola curva de easing.
- Una rampa de neutros con tinte, tres roles de texto, un acento, bordes a cerca del 10 por ciento del color del texto, texto con contraste de 4.5 a 1 o mejor.
- Una acción primaria por vista. Todo control tiene hover, focus-visible, active y disabled. Toda vista de datos tiene estados vacío, de carga y de error.
- Nunca: degradados de un tono a otro, texto con degradado, resplandores, emojis como íconos, textos de bombo, afirmaciones inventadas, `transition: all`, movimiento en bucle, etiquetas en mayúsculas con espaciado amplio, `alt` faltante, enlaces a archivos que no existen.
- Termina con `verify.mjs` y luego mira la página a 1440 y 390 de ancho.

## Flujo de trabajo

1. **Entender y hacer el intake.** Califica el prompt, define la ambición y la profundidad, y escribe el brief (`references/intake.md`). Di en una frase qué quiere el usuario. Mira la pantalla o el código antes de juzgarlos. Renderízala si puedes. Detecta el stack con `references/stacks/detect.md` y lee solo los archivos de stack que indique.
2. **Auditar** (cualquier interfaz que exista, y una página en vivo después de `scripts/snapshot.mjs`). Sigue `references/audit.md`: ejecuta `verify.mjs` e `inspect.mjs`, mira las capturas de pantalla, puntúa las tres capas (defectos, experiencia y estructura, estrategia y contenido), arma el mapa de oportunidades y recomienda un nivel de ambición. Muestra el informe y deja que el usuario elija la ambición. Cuando la pantalla ya está bien, dilo y detente.
3. **Concepto y plan** (ambición 2 o 3, o profundidad Estudio). Sigue `references/concept.md`: piensa en el orden función, mínimo, momento, línea, mundo, estructura; escribe un concepto en profundidad Estándar o tres distintos en Estudio; elige con los criterios; escoge la familia de estilo, el stack y los métodos de diseño; escribe el plan. Muestra el plan y espera la aprobación.
4. **Dirección** (todos los modos). Completa la ficha de dirección de `references/direction.md`: producto, audiencia, tres adjetivos concretos, cuatro diales, paleta, tipografía, un detalle distintivo. Muéstrasela al usuario y espera su aprobación. Omite la espera solo si el usuario dijo que se siguiera adelante sin consultar.
5. **Sistema.** Escribe los tokens en un único archivo de propiedades personalizadas de CSS (o en el formato de tokens del propio proyecto). Los valores salen de `references/foundations.md`, ajustados por los diales. Ningún valor usado en la construcción puede vivir fuera de este archivo.
6. **Construir.** Trabaja en este orden y termina cada capa en toda la pantalla antes de pasar a la siguiente: estructura y espaciado, color, tipografía, componentes, estados, textos, recursos visuales, movimiento. Usa `references/components.md` y `references/layouts.md`.
7. **Verificar.** Ejecuta `node scripts/verify.mjs <ruta>` y corrige todo lo que reporte. Luego renderiza con `node scripts/shoot.mjs <archivo>` (o cualquier navegador) con 1440, 768 y 390 píxeles de ancho y revisa cada imagen. El verificador no ve estas cosas, así que búscalas a simple vista:
   - contenido cortado en un borde, o una línea de texto a medio ver
   - un bloque solo, con espacio vacío alrededor
   - una franja vacía más alta que el espaciado entre secciones
   - ambos temas, cuando la página define dos
   - títulos que se ven delgados, o texto que se ve apretado

   Para una página de una sola pantalla que ocupa toda la altura del viewport, pasa alturas cortas, por ejemplo `--heights=900,844`, porque la captura alta por defecto estira esa página hasta convertirla en una enorme y vacía.

   Corrige lo que veas. Mide el texto sobre imágenes y formas, las franjas vacías y la paleta con `scripts/probe.mjs`. Luego juzga el render contra el estándar de calidad de `references/critique.md` (la rúbrica de seis puntos, la barrera según el nivel de ambición, hasta dos rondas de correcciones en profundidad Estudio). Termina con `references/accessibility.md` como última barrera.
8. **Informar.** Entrega la ficha de dirección, lo que cambió en cada capa, el resultado de la verificación y lo que no pudiste comprobar.

Hazle una pregunta al usuario solo cuando la respuesta cambie el diseño. Agrupa las preguntas en un solo mensaje y ofrece una respuesta sugerida para cada una.

## Qué referencias leer

Lee cada archivo una sola vez, cuando comience su paso. No los leas todos por adelantado.

| Paso | Archivo |
| --- | --- |
| Intake y brief | `references/intake.md` |
| Referencias que dio el usuario | `references/references.md` |
| Auditoría | `references/audit.md` |
| Concepto y plan | `references/concept.md` |
| Dirección | `references/direction.md` |
| Sistema y construcción | `references/foundations.md` |
| Componentes y estados | `references/components.md` |
| Composición de páginas | `references/layouts.md` |
| Texto | `references/copy.md` |
| Imágenes e íconos | `references/visuals.md`, y `references/imagery.md` para la escalera de fuentes, los briefs de arte, el dibujo en código y el texto sobre imágenes |
| El tipo de cosa que se construye | Un archivo de `references/playbooks/`: `landing`, `app-dashboard`, `auth-onboarding`, `ecommerce`, `portfolio-editorial`, `docs-blog`, `mobile-app` o `local-business`. Léelo en el paso de concepto y de nuevo en las verificaciones |
| Stack y herramientas | `references/stacks/detect.md`, luego el archivo de stack que corresponda, luego `stacks/tokens-formats.md` al escribir los tokens |
| Justificar una decisión o encontrar un problema | `references/methods.md` |
| Crítica y el estándar de calidad | `references/critique.md` |
| Barrera final | `references/accessibility.md` |

## Reglas innegociables

- Decide antes de dibujar. No se escribe código antes de que se apruebe la ficha de dirección, salvo que el usuario haya renunciado a ella.
- Solo tokens. Cada color, tamaño, espacio, radio, sombra y duración sale del archivo de tokens.
- Usa el stack del proyecto. Construye con su framework, su método de estilos y su biblioteca de componentes, aplica un tema a la biblioteca en lugar de sobrescribirla y no agregues ningún framework ni dependencia sin preguntar.
- Conserva lo que es real. Los colores de marca, los logotipos, los hechos y la función del producto siempre se conservan, y un color de marca es un ancla, no una sugerencia. El contenido, las funciones, el orden de las secciones y el flujo existentes se conservan en la ambición 1. En la ambición 2 se conservan el objetivo y los hechos. En la ambición 3 solo se conservan el producto y la función.
- Un solo acento, usado con intención. La riqueza visual se concentra en uno o dos momentos que importan, nunca en el marco de la interfaz.
- Todo elemento interactivo tiene todos sus estados: predeterminado, hover, focus-visible, active y disabled. Toda vista de datos tiene estados vacío, de carga y de error.
- Contenido real. Nada de lorem ipsum, ni `[X]`, ni `123,456`. Si los datos son inventados, hazlos verosímiles y dilo en el informe.
- No reemplaces una tendencia por otra. Quitar los degradados morados para agregar vidrio o neón es el mismo defecto.
- No inventes funciones, afirmaciones ni testimonios.
- Di lo que no verificaste. Nunca informes una comprobación que no ejecutaste.

## Formato del informe

```
Modo: Crear | Rediseñar | Reparar      Nivel: L0 a L3      Ambición: 1 a 3      Profundidad: rápida | estándar | estudio
Supuesto: <cada suposición hecha sin preguntar>
Dirección: <la ficha, cinco líneas>
Cambios: <una línea por capa>
Verificación: <resultado de verify.mjs, revisiones por viewport>
Crítica: <rondas, las seis puntuaciones, la barrera, lo que sigue débil>
Sin comprobar: <lista honesta>
```

## Con RoundTable

Si el proyecto usa RoundTable, el ancla de diseño del proyecto prevalece sobre cualquier decisión de esta skill. Sigue su flujo de pregunta, plan, un paso, balance, y ofrece registrar los tokens aprobados en la memoria solo después de que el usuario esté de acuerdo.
