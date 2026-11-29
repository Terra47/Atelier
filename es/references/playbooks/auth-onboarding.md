# Playbook: registro, inicio de sesión, onboarding y formularios

Para cualquier pantalla o flujo cuya función es hacer entrar a una persona o recopilar información de ella.

## Función y qué medir
Llevar a la persona al valor pidiendo la mínima información. Juzga el flujo por esto: la cantidad de campos y decisiones antes de llegar al valor, el tiempo hasta el primer logro y lo que ocurre cuando algo sale mal.

## La regla de la reducción
Para cada campo pregunta: ¿es necesario para crear esta cuenta ahora? Si no, aplázalo hasta el momento en que haga falta (perfilado progresivo), dedúcelo (idioma, zona horaria) o elimínalo. El nombre del pasaporte se necesita en la reserva, no en el registro. Un número de teléfono se necesita cuando hay algo que enviar por mensaje. Confirmar la contraseña se convierte en un interruptor para mostrarla.

## Anatomía de un registro
1. **Primero las opciones:** las vías más rápidas de entrada (Apple, Google, una passkey o un enlace mágico) por encima del formulario de correo. Una de ellas se destaca, las demás quedan discretas.
2. **Vía del correo:** correo, contraseña con una regla visible, un interruptor para mostrarla, un botón.
3. **La línea de consentimiento:** una oración breve con enlaces reales.
4. **El camino de regreso:** "¿Ya tienes cuenta? Inicia sesión", y una forma de explorar primero cuando el producto lo permita.

## Patrones
| Patrón | Cuándo |
| --- | --- |
| **Hoja sobre una imagen** | Una marca con un mundo visual fuerte. La imagen aporta el ambiente, la hoja aporta las acciones |
| **Columna única de opciones** | Apps de consumo. Tres botones iguales, uno destacado |
| **Pantalla dividida** | Productos pensados primero para escritorio. El formulario a un lado, la prueba del producto al otro |
| **Asistente por pasos** | Onboarding que de verdad necesita varios datos. Una pregunta por pantalla, un progreso visible, una forma de volver |
| **Expansión en línea** | El correo se abre en el mismo lugar en vez de en una pantalla nueva |

## Formularios en general
- Etiqueta sobre el campo, siempre visible. El placeholder muestra un ejemplo, no la etiqueta.
- Altura del campo de 48, texto de 16 px para que los teléfonos no hagan zoom. Define `type`, `autocomplete`, `inputmode` y `name`.
- Valida al salir del campo y luego en vivo. Di qué hacer: "Usa al menos 8 caracteres". Nunca borres un campo por un error.
- Muestra las reglas de la contraseña junto al campo, en una sola línea o en una lista de verificación en vivo, no en un párrafo.
- Los campos obligatorios son lo predeterminado. Marca los opcionales en lugar de los obligatorios.
- Los botones de terceros siguen las guías de la plataforma. El estilo neutro es una decisión de diseño que puede requerir una revisión de marca.
- Una casilla de consentimiento obligatoria, o el consentimiento por continuar, es una decisión legal. Señálala, no la decidas.

## Texto
Los titulares de registro enuncian un beneficio o un punto de vista, no el formulario ("Consigue tu primer sello", "Planea el viaje antes de la parada"). Los botones dicen "Continuar con X". Los errores son específicos y no culpan a nadie. El éxito confirma y muestra qué sigue.

## Estados
Predeterminado, foco, completado, error, válido, deshabilitado y cargando para los campos y el botón. Los errores del servidor (correo ya registrado, sin red) tienen su propio texto. Los límites de intentos y los bloqueos explican cuánto hay que esperar.

## Errores frecuentes
Seis campos obligatorios antes de cualquier valor; el inicio de sesión social colocado al final; las reglas de la contraseña a tres campos de distancia de la contraseña; un encabezado más pequeño que el banner; el placeholder como etiqueta; un asterisco en todos los campos; un "Omitir" sin sentido; los términos como texto plano sin enlace; estados de error solo con color; el autocompletado bloqueado.

## Verificaciones para este ámbito
- Cuenta los campos de la primera pantalla y justifica cada uno.
- El autocompletado y los gestores de contraseñas funcionan. Se permite pegar.
- La zona del pulgar contiene las acciones en un teléfono.
- El orden del foco sigue el orden de lectura. Los errores se anuncian y se vinculan con `aria-describedby`.

## Qué se necesita del usuario
Qué campos exige realmente el backend, la política de contraseñas, los proveedores disponibles, el texto legal y sus enlaces, y qué ocurre después del registro.
