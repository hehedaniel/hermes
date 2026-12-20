# Cambios

Todos los cambios de Hermes, de lo más nuevo a lo más antiguo.
Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y versiones [SemVer](https://semver.org/lang/es/).
Las notas de cada release del APK salen de aquí.

## [Sin publicar]

## [2.11.0] - 2026-12-20

### Añadido
- **Hermes en Navidad.** Del 1 de diciembre al 6 de enero la app se viste de fiesta sola: los fondos, las tarjetas y las líneas se tiñen de verde pino, el color de acento pasa del verde lima al rojo navideño con detalles dorados, cae nieve suave, una tira de luces de colores parpadea en el borde de arriba, Papá Noel cruza la pantalla en su trineo con los renos de vez en cuando y Pendientes te felicita las fiestas de parte del equipo de Hermes. Los adornos no tapan ni bloquean nada y la nieve se apaga si tienes activada la opción de reducir animaciones del sistema. Pasada la fecha vuelve todo a la normalidad.

## [2.10.0] - 2026-12-10

### Añadido
- **Descripción y contenido en los exámenes.** Un examen del calendario puede llevar una descripción y las unidades del módulo que entran. Al elegir el día, el examen enseña la descripción y los archivos de esas unidades de Moodle, que se abren con un toque. En `horario.json` se escribe con `descripcion`, `contenido` (lista de unidades, por número o parte del nombre) y `archivos` (un archivo concreto del curso y, si hace falta, sus páginas). Ya está el examen de Sistemas de Big Data del 17 de diciembre, con las págs. 13-22 de la presentación de la UD1.

## [2.9.1] - 2026-12-03

### Cambiado
- **Faltas: dos trimestres en vez de tres para el curso de IA y Big Data.** El primero va desde el inicio de curso hasta el 18 de febrero (la evaluación) y el segundo desde el 19 hasta el 12 de mayo. Un horario ya puede tener 1, 2 o 3 trimestres, y el selector de faltas se adapta; el grupo de DAM sigue con tres.

## [2.9.0] - 2026-11-30

### Añadido
- **Charlas en clase en el calendario.** Las charlas que se dan en horario de clase salen en azul, con su hora, y no quitan ninguna clase. Ya está la charla sobre IA del 1 de diciembre (16:30–17:30).

### Cambiado
- **La tarjeta de la clase actual o siguiente, en Pendientes, se puede tocar** y te lleva al curso de ese módulo.

## [2.8.1] - 2026-11-24

### Cambiado
- **Las presentaciones salen con el color de su asignatura** (antes eran violeta).

### Arreglado
- **Una presentación solo cuenta los días en que hay clase de ese módulo.** Antes salía en todos los días de la ventana, también cuando esa asignatura no tenía clase.

## [2.8.0] - 2026-11-24

### Añadido
- **Presentaciones y defensas en el calendario.** Las presentaciones de prácticas y proyectos salen en violeta, con borde discontinuo y el rótulo «Present.», distintas de los exámenes en rojo. Cubren una ventana de días de clase (sin fines de semana ni los días que no toquen, como una formación). Ya están la del Business Case de Sistemas de Big Data (19–27 nov) y la de la práctica I de Programación (2–11 dic).

## [2.7.1] - 2026-11-14

### Añadido
- **Subapartados dentro de cada unidad.** Los títulos que pone el profesor en Moodle («Ejercicios y Ejemplos de Python y R», «Prácticas Evaluables», «Contenido adicional»…) ahora se ven como encabezados dentro de la unidad, en lugar de una lista plana.

### Arreglado
- Tocar una notificación con la app cerrada ya no la cierra con un error («Maximum update depth exceeded»): Hermes espera a estar cargado y abre la pantalla del aviso una sola vez.

## [2.7.0] - 2026-11-12

### Añadido
- **Cambiar o borrar una entrega ya hecha.** Mientras Moodle lo permita (plazo abierto, sin corregir ni bloquear), en la tarea salen *Cambiar entrega* y *Borrar entrega* (o *Borrar borrador*), con confirmación antes, igual que en Moodle.

### Cambiado
- **Avisos y confirmaciones con diseño propio.** Los diálogos de la app (entregar, borrar, descargas, ajustes…) usan el mismo modal que el aviso de actualización y las novedades, en lugar de los del navegador o del sistema.

### Arreglado
- Una tarea vencida cuyo cierre de Moodle aún no ha llegado ya deja **entregar con retraso** desde la app; antes el formulario desaparecía en cuanto pasaba la fecha de entrega.

## [2.6.0] - 2026-11-09

### Añadido
- **Grupos de horario.** Hermes ya no es solo para IA y Big Data: reconoce tu grupo por las asignaturas de tu Moodle (o lo eliges en *Ajustes → Grupo y horario*) y enseña su horario, aula, profesores, calendario y cuentas de faltas. Primer grupo nuevo: **1º DAM-B (tarde)**, con sus fechas de curso. Sin grupo reconocido, Hermes te pide que elijas el tuyo.
- **Descripción de cada unidad.** En la pantalla de la asignatura, al desplegar una unidad ves el texto que el profesor escribe en ella, con las listas bien ordenadas.

### Cambiado
- **Obsidiana es el único diseño**, también en la primera pantalla: la bienvenida, la primera sincronización y *Conectar con Moodle* tienen su versión Obsidiana, y se quita el selector de temas de Ajustes. Los widgets de Android también usan Obsidiana.
- Textos de la app sin signos de exclamación.

### Arreglado
- Al cambiar de grupo, el calendario, las faltas y los colores de las asignaturas se actualizan al momento.
- Las horas del trimestre y las faltas permitidas se calculan con el horario y las fechas del grupo de cada alumno.

## [2.5.6] - 2026-10-30

### Cambiado
- **Resumen del inicio en el móvil.** Las cuatro tarjetas se ven en cuadrícula de 2×2 en vez de en lista, para que ocupen menos y la lista de tareas quede más arriba.
- La tarjeta «Próxima entrega» solo muestra el título y lo que falta, sin el recuento de abiertas, urgentes y vencidas.

## [2.5.5] - 2026-10-30

### Añadido
- **Resumen en el inicio.** Arriba de Pendientes, cuatro tarjetas con lo más importante: la próxima clase (con hora y aula), la próxima entrega (con cuánto falta y cuántas tienes abiertas, urgentes y vencidas), el próximo examen en rojo con su cuenta atrás y cómo vas de faltas en el trimestre (en ámbar al acercarte al límite y en rojo si te pasas). Cada una abre su pantalla.

### Cambiado
- Las cifras sueltas del inicio y la tarjeta «Ahora mismo» pasan a esta franja.

## [2.5.4] - 2026-10-30

### Añadido
- **Entregar desde la app.** En cada tarea pendiente, «Entregar desde la app»: eliges tus archivos o escribes el texto y se entregan en Moodle, con confirmación antes. Comprueba el tipo, el tamaño y el número de archivos que admite la tarea. Funciona en el móvil y en la web.
- **Copiar el token.** En Ajustes → Cuenta, «Copiar token» (con aviso de que es como una contraseña) para pasarlo a otro dispositivo; se borra del portapapeles a los 60 segundos.
- **Tu rol en cada asignatura.** En la pantalla de la asignatura sale si eres alumno o profesor.

### Cambiado
- Si eres profesor en alguna asignatura, la app oculta lo de la IA y los trabajos con IA (botón Asistente, «Hacer con IA» y los ajustes de IA y plantillas).

## [2.5.3] - 2026-10-30

### Cambiado
- **Exámenes más visibles.** El día del examen sale en rojo fosforito: casilla teñida y rótulo «Examen» en el mes, y tarjeta roja «¡Examen!» al abrir el día, para que no se confunda con el color de una asignatura.

## [2.5.2] - 2026-10-30

### Añadido
- **Exámenes en el calendario.** Se apuntan en `examenes` de `public/horario.json`: salen con una marca violeta y una tarjeta «Examen» al abrir el día, sin quitar clases. El 12 de noviembre, examen de Programación.
- **Tipos de día sin clase.** Festivo, vacaciones, formación, excursión u otro, cada uno con su etiqueta en el calendario.
- **Eventos con hora y enlace.** Un día sin clase puede llevar hora de inicio y fin, descripción y enlace al mapa. Las formaciones FIWARE del 29 de octubre (básico) y del 5 de noviembre (avanzada) salen con su horario y lugar.

### Corregido
- El aviso de novedades ya no ocupa todo el ancho en pantallas grandes.

## [2.5.1] - 2026-10-29

### Añadido
- **Novedades al actualizar.** Después de instalar una versión nueva, una pantalla corta cuenta lo más importante (una vez); en Ajustes → «Novedades de esta versión» se vuelve a ver. Las novedades de cada versión se escriben en `src/lib/que-hay-de-nuevo.ts` y un test avisa si falta la de la versión actual.
- El 29 de octubre, sin clase por la jornada de formación FIWARE (en `public/horario.json`).

## [2.5.0] - 2026-10-29

### Añadido
- **Horario compartido.** El horario, los días sin clase, las clases canceladas y los cambios de hora viven ahora en `public/horario.json`, que se publica con la web. La app lo descarga al abrirse y cada 10 minutos, lo guarda para usarlo sin conexión y lo aplica al calendario, el horario, los widgets y la calculadora de faltas. Un cambio llega a todos (tú y tus compañeros) sin sacar una versión nueva; cómo editarlo está en `docs/horario.md`. Si el archivo está mal escrito, la app lo ignora y `npm test` avisa antes de publicar.
- Faltas: botón «Borrar todas mis marcas» (también en tus otros dispositivos al sincronizar).

### Cambiado
- El calendario ya no retrocede más allá de septiembre (el mes en que empieza el curso).

## [2.4.0] - 2026-10-29

### Añadido
- **Sincronización móvil ↔ web.** Tus faltas, el límite 10/20 %, las plantillas y tu estilo de escritura se guardan en tus Archivos privados de Moodle (`hermes-datos.json`) y se ven en todos tus dispositivos. Sincroniza al abrir la app, al volver a ella y poco después de cada cambio; funciona sin conexión y los errores solo salen en Ajustes → Cuenta, donde hay un botón «Sincronizar datos». Las claves de API no se sincronizan.
- **Plantillas Word con tu formato.** Si subes una plantilla .docx hecha con estilos (Título 1, Título 2…), la app guarda el Word y, al pedir un trabajo, la IA solo escribe el contenido: la app lo vuelca en tu documento con su portada, índice, tipografías, pies de página y estilos. El documento sale como .docx (botón «Abrir»), que también se puede entregar en Moodle. Las capturas quedan como hueco con su «Figura n.». Los PDF y los textos siguen sirviendo como guía de apartados.

### Corregido
- Subir archivos desde el móvil (entregas con IA y sincronización) fallaba con «unsupported formdatapart implementation».

### Nota
- Las plantillas que ya tenías guardadas solo conservan el texto: vuelve a subir el Word para que se use con su formato.

## [2.3.0] - 2026-10-28

### Añadido
- **Calculadora de faltas** (diseño Obsidiana): una pantalla «Faltas» con una tarjeta por asignatura que dice cuántas horas has faltado, cuántas te quedan y el porcentaje sobre el total, con barra y color. Se calcula por trimestre o sobre el curso completo, y puedes elegir si el límite es el 10 % o el 20 %.
- Registro por días para marcar cada hora como «Asistí», «Falté» o «Sin clase» (o «Falté todo el día»). Las horas sin clase no cuentan y bajan el total y, con él, las faltas permitidas.
- El 12 de octubre y los días 13, 19 y 20 de octubre sin clase de Aprendizaje Automático, ya en el calendario y el horario.

### Cambiado
- El curso empieza el 28 de septiembre: antes de esa fecha ya no hay clases en el horario.
- Ajustes → Apariencia solo muestra Obsidiana, el diseño completo; «más diseños vendrán en el futuro».

## [2.2.0] - 2026-10-28

### Añadido
- **Plantillas de entrega con IA.** En Ajustes → Inteligencia artificial subes tu plantilla (Word, PDF, texto) o pegas el texto, y la IA hace el trabajo siguiendo ese formato. Puedes dejar una por defecto y, en el chat de cada tarea, elegir otra o ninguna.
- **Tu estilo de escritura.** Sube un texto tuyo y la IA imitará tu forma de escribir; se activa o desactiva en Ajustes y por tarea («Mi estilo»).
- **Buscador** de archivos y tareas por nombre, sin conexión, en la barra lateral de la versión de escritorio y la web (el campo lateral y el de la pantalla Buscar muestran siempre lo mismo).
- Notas: si el profesor no publica cuánto vale cada tarea, se muestra una **nota aproximada** (indicada como tal); el test de evaluación inicial no cuenta.

### Nota
- Para subir archivos desde el móvil hace falta esta versión de la app (usa un componente nuevo).

## [2.1.1] - 2026-10-28

### Añadido
- Tu foto de perfil de Moodle en la barra lateral y en Ajustes → Cuenta (si no tienes, tus iniciales).
- El logo de Hermes en la cabecera de la barra lateral y como icono de la pestaña del navegador en la versión web.

### Arreglado
- Calendario en móvil (iPhone y web móvil): ahora se puede deslizar la pantalla para ver lo que hay en el día seleccionado.
- Los índices de unidad («UD 1», «UD 2»…) de cada asignatura ya no se parten ni se montan sobre el nombre.
- Pendientes: los filtros por asignatura ya no salen cortados por arriba en la web.
- Un poco más de espacio entre las asignaturas de la barra lateral.

## [2.1.0] - 2026-10-28

### Añadido
- **Tema «Obsidiana»** (Ajustes → Apariencia), ahora el tema por defecto: oscuro, editorial, con letra serif en los títulos y el verde lima como acento. Disponible en todas las pantallas, también en móvil.
- Nueva pantalla de **Notas** con tus calificaciones por asignatura.
- Foto del profesor, tal y como la tiene en Moodle, en el detalle de cada asignatura.
- Asignaturas con su propia lista y detalle de tarea rediseñado, y el asistente de IA, los ajustes de IA y los documentos generados con el mismo estilo.
- En móvil, la barra de abajo deja Pendientes y Calendario y reúne el resto (Novedades, Asignaturas, Asistente, Notas y Ajustes) en un botón central que se abre en abanico.

### Cambiado
- Se elimina el diseño de tableta: ahora solo hay móvil y escritorio.
- Si falta el módulo de notificaciones en una versión antigua de la app, esta arranca igualmente, sin avisos.

## [2.0.0] - 2026-10-26

### Cambiado
- **Rediseño completo («Andén»)**: papel cálido, tinta casi negra y un verde de señal para la acción importante de cada pantalla; tipografía Space Grotesk; cada asignatura es una «línea» con su color en toda la app; estados con color, icono y palabra. Modo oscuro dibujado aparte.
- Pantallas pensadas para cada tamaño: en el móvil, barra de pestañas abajo; en tableta, raíl de iconos; en escritorio, barra lateral con contadores. Pendientes muestra la lista y la tarea elegida a la vez; el calendario, el mes entero con el día al lado; la asignatura y el chat de IA, un panel de contexto.
- Pendientes: resumen de cifras (entregas, vencidas, urgentes, cerradas), secciones numeradas y bienvenida nueva sin cuenta. El detalle de la tarea, con tira de fechas, corrección con la nota en grande y tu entrega.
- Novedades, Calendario/Horario, Asignaturas, Ajustes y el chat de IA con el nuevo diseño. *Ajustes → Inteligencia artificial* pasa a su propia pantalla.
- Las tablas de las respuestas de la IA se ven como tablas.
- Icono, pantalla de carga y widgets con el nuevo estilo.
- Dentro de cada asignatura, los apartados (Unidad 1, Unidad 2…) empiezan plegados y dicen qué tienen: actividades, archivos, lo que queda por entregar, lo vencido y lo nuevo. Al tocarlos se despliegan.

## [1.3.0] - 2026-10-26

### Añadido
- **Hacer tareas con IA.** Botón *Hacer con IA* en cada tarea: un chat que ya conoce el enunciado, la asignatura y la fecha. Le pasas los archivos de la tarea (PDF, imágenes, código, CSV…), le pides lo que quieras y la conversación se guarda para seguir otro día.
- Los trabajos que genera la IA salen como documentos dentro del chat: los **PDF** se maquetan solos y se ven en el visor de la app; el código y los textos, como archivo.
- **Entregar en Moodle** desde el chat, con confirmación antes: sube el archivo a la tarea (o lo pega como texto en línea si la tarea es de texto) y avisa si sustituye lo que ya tenías entregado.
- *Ajustes → Inteligencia artificial*: eliges la IA de una lista (**Gemini**, **OpenRouter**, **ChatGPT**, **Claude**, **DeepSeek**, **Mistral** y **Groq**) y al tocar cada una ves qué puede y qué no (si es gratis, si lee PDF, si ve imágenes…). Cada una con tu clave, el modelo que prefieras e indicaciones para todas las tareas.
- A las IA que no leen PDF (DeepSeek, Mistral, Groq) Hermes les pasa el texto del PDF; si el PDF es escaneado, avisa.

### Cambiado
- Horario: nuevo profesor de Sistemas de Aprendizaje Automático, José Carlos del Arco Prieto.
- Ajustes muestra el número de versión correcto (se había quedado en 1.0.1).

## [1.2.0] - 2026-10-22

### Añadido
- **Notificaciones**: nota publicada, apuntes nuevos o actualizados, entregas nuevas y cambios de fecha. Hermes mira Moodle en segundo plano cada media hora más o menos, aunque esté cerrada.
- **Recordatorios** 1 día y 2 horas antes de cada entrega pendiente (avisando si solo tienes un borrador).
- Al tocar una notificación se abre la entrega o las Novedades.
- *Ajustes → Notificaciones*: activar o desactivar cada tipo de aviso y probar una notificación.
- El detalle de cada entrega muestra la **corrección** (nota, fecha, comentario y archivos del profesor) y **tu envío** (fecha, archivos y si está pendiente de corregir).

### Corregido
- Al abrir una entrega desde el widget ya se puede volver atrás.
- Las lecciones SCORM y los cuestionarios salen como hechos cuando los terminas (antes siempre aparecían pendientes). Un SCORM empezado y sin terminar sale como borrador.

## [1.1.0] - 2026-10-22

### Añadido
- Widgets para la pantalla de inicio (Android): **Próximas entregas**, con cuánto falta para cada una, y **Clases de hoy**, con la clase que toca ahora, cuánto dura cada una y cuáles ya han acabado. Si las clases ya han acabado, enseñan las del siguiente día lectivo. Se actualizan solos cada 30 minutos y al sincronizar.
- La versión de la app aparece al final de Ajustes, con un enlace a esta lista de cambios.

### Interno
- Pruebas automáticas (`npm test`) del token, el horario, las novedades y los widgets.
- Comprobaciones en GitHub (tipos, lint, pruebas y detección de secretos) antes de publicar la web o un APK.

## [1.0.1] - 2026-10-21

### Añadido
- Versión web instalable en iPhone desde Safari (*Compartir → Añadir a pantalla de inicio*), publicada en GitHub Pages.
- En la web, los archivos se abren en el navegador y Ajustes explica cómo conseguir el token desde un ordenador.
- Releases automáticas del APK al subir una etiqueta de versión.

### Cambiado
- El script de Google tiene interruptores para usar solo Google Tasks, solo Google Calendar o ninguno.

## [1.0.0] - 2026-10-21

Primera versión para compañeros.

### Añadido
- Pendientes, Novedades, Calendario con horario de clases, Asignaturas con descargas y visor de PDF.
- Inicio de sesión desde el móvil con el usuario de la Junta.
- Google Tasks y Google Calendar con Apps Script, y tu Google Calendar dentro de la app.

### Corregido
- La app ya no se queda "sincronizando" para siempre si Moodle no responde: cada petición se corta a los 25 s.

[Sin publicar]: https://github.com/hehedaniel/hermes/compare/v1.3.0...HEAD
[1.3.0]: https://github.com/hehedaniel/hermes/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/hehedaniel/hermes/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/hehedaniel/hermes/compare/v1.0.1...v1.1.0
[1.0.1]: https://github.com/hehedaniel/hermes/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/hehedaniel/hermes/releases/tag/v1.0.0
