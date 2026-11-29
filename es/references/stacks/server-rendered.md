# Aplicaciones renderizadas en servidor y temas de CMS

La página se construye en el servidor. Mantén el marcado semántico y los estilos en los recursos propios del proyecto, y agrega comportamiento con la herramienta más pequeña que el proyecto ya use.

| Stack | Dónde va el diseño |
| --- | --- |
| **Rails (ERB, ViewComponent)** | Tokens en la hoja de estilos principal servida por Propshaft o Sprockets, o por el empaquetador de CSS del proyecto. El marcado repetido se vuelve un partial o un ViewComponent. |
| **Django y Jinja** | Tokens en un archivo CSS estático cargado en `base.html`. Usa herencia de plantillas para la composición y `{% include %}` para los componentes. Los widgets de formulario reciben clases mediante la clase del formulario o una sobrescritura de plantilla. |
| **Laravel Blade** | Componentes Blade (`<x-button>`) para las primitivas, tokens en el CSS compilado con Vite. Livewire y Alpine agregan estado sin cambiar las reglas de marcado. |
| **Phoenix (HEEx)** | Componentes de función para las primitivas, tokens en el CSS de la aplicación. |
| **htmx y Alpine** | Mejora progresiva. Cada acción `hx-*` funciona primero como un enlace o formulario normal, y los fragmentos intercambiados conservan el foco y muestran un indicador de carga (`htmx-indicator`). |
| **Shopify Liquid** | Tokens en el CSS del tema impulsados por `settings_schema.json`, para que los comerciantes puedan cambiar colores y fuentes. Usa secciones y bloques y mantén pocos y significativos los ajustes del esquema. |
| **Temas de bloques de WordPress** | Tokens en `theme.json` (`settings.color.palette`, `typography.fontSizes`, `spacing.spacingSizes`, `styles`). Da estilo a los bloques primero mediante `theme.json` y luego con CSS. |
| **Temas clásicos de WordPress** | Tokens como propiedades personalizadas en `style.css`, template parts para los bloques repetidos. |

## Reglas
- Respeta el escapado de las plantillas y los ayudantes de formularios y CSRF del framework. Nunca insertes datos del usuario en los estilos.
- Los formularios conservan los mensajes de validación del framework. Dales estilo, no los reemplaces con falsas comprobaciones solo en el cliente.
- La paginación y las páginas vacías y de error (404, 500) son parte del diseño. Dales estilo.
- Las plantillas de correo y los PDF son aparte: tablas, estilos en línea y fuentes del sistema.

## Señales de interfaz genérica a evitar
- Estilos en línea en las plantillas, el aspecto predeterminado de los formularios del framework, páginas de error sin estilo, marcado duplicado en lugar de partials.
