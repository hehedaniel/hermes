/**
 * «Qué hay de nuevo»: lo más importante de cada versión, en pocas líneas, para enseñarlo una vez
 * después de actualizar. Sin dependencias de React Native. Las más nuevas, primero.
 * (Los cambios completos están en CHANGELOG.md.)
 */
import { versionIsNewer } from './app-update';

export type NovedadVersion = { version: string; titulo: string; puntos: string[] };

export const NOVEDADES_APP: NovedadVersion[] = [
  {
    version: '2.11.0',
    titulo: 'Hermes en Navidad',
    puntos: [
      'Hasta el 6 de enero la app tiene look navideño: fondos verde pino, acento rojo y dorado, nieve, luces y Papá Noel cruzando la pantalla.',
      'Se apaga sola después de Reyes.',
    ],
  },
  {
    version: '2.10.0',
    titulo: 'Qué entra en cada examen',
    puntos: [
      'Los exámenes del calendario pueden llevar una descripción y los archivos de las unidades que entran.',
    ],
  },
  {
    version: '2.9.1',
    titulo: 'Faltas por trimestres reales',
    puntos: [
      'En IA y Big Data hay dos trimestres: hasta el 18 de febrero (evaluación) y hasta el 12 de mayo.',
      'El selector de faltas se adapta a los trimestres de tu grupo.',
    ],
  },
  {
    version: '2.9.0',
    titulo: 'Charlas en el calendario',
    puntos: [
      'Las charlas que se dan en clase salen en azul con su hora, sin quitar ninguna clase.',
      'En Pendientes, tocar la clase actual o la siguiente abre ese módulo.',
    ],
  },
  {
    version: '2.8.1',
    titulo: 'Presentaciones más claras',
    puntos: [
      'Las presentaciones salen con el color de la asignatura.',
      'Solo aparecen los días en que hay clase de ese módulo.',
    ],
  },
  {
    version: '2.8.0',
    titulo: 'Presentaciones en el calendario',
    puntos: [
      'Las presentaciones y defensas de prácticas salen en el calendario en violeta, distintas de los exámenes.',
      'Cubren una ventana de días de clase, sin fines de semana ni días sin clase.',
    ],
  },
  {
    version: '2.7.1',
    titulo: 'Unidades más ordenadas',
    puntos: [
      'Dentro de cada unidad se ven los subapartados del profesor: ejercicios, prácticas evaluables, contenido adicional…',
      'Tocar un aviso con la app cerrada ya no cierra la app con un error.',
    ],
  },
  {
    version: '2.7.0',
    titulo: 'Cambia o borra tus entregas',
    puntos: [
      'Si Moodle lo permite, puedes cambiar o borrar lo que has entregado, igual que en Moodle.',
      'Si una entrega venció pero Moodle sigue abierto, ya puedes entregarla con retraso desde la app.',
      'Los avisos y las confirmaciones de la app tienen un diseño propio.',
    ],
  },
  {
    version: '2.6.0',
    titulo: 'Horario de tu grupo',
    puntos: [
      'Hermes reconoce tu grupo por tus asignaturas y muestra su horario, aula, calendario y faltas. Si no acierta, lo eliges en Ajustes.',
      'Nuevo grupo: 1º DAM-B (tarde).',
      'Obsidiana es el único diseño, también al abrir la app por primera vez.',
      'Al desplegar una unidad de la asignatura ves su descripción.',
    ],
  },
  {
    version: '2.5.6',
    titulo: 'Resumen del inicio más compacto',
    puntos: ['En el móvil, el resumen del inicio se ve en cuadrícula de 2×2 y ocupa menos.'],
  },
  {
    version: '2.5.5',
    titulo: 'Resumen en el inicio',
    puntos: [
      'El inicio muestra de un vistazo tu próxima clase, la próxima entrega, el próximo examen y cómo vas de faltas.',
    ],
  },
  {
    version: '2.5.4',
    titulo: 'Entregar desde la app',
    puntos: [
      'Entrega tus tareas desde la app o la web: eliges el archivo o escribes el texto.',
      'Ajustes → Cuenta: botón para copiar el token y pasarlo a otro dispositivo.',
      'Ves tu rol (alumno o profesor) en cada asignatura; los profesores no ven la parte de IA.',
    ],
  },
  {
    version: '2.5.3',
    titulo: 'Exámenes bien visibles',
    puntos: [
      'El día del examen sale en rojo fosforito en el calendario, para no pasarlo por alto.',
    ],
  },
  {
    version: '2.5.2',
    titulo: 'Exámenes y formaciones en el calendario',
    puntos: [
      'Los exámenes salen en el calendario (el 12 de noviembre, Programación).',
      'Los días sin clase tienen tipo: festivo, vacaciones, formación o excursión.',
      'Las formaciones FIWARE muestran su hora y un enlace al lugar.',
    ],
  },
  {
    version: '2.5.1',
    titulo: 'Novedades al actualizar',
    puntos: [
      'Esta pantalla: después de actualizar te cuenta lo nuevo, y la puedes volver a ver en Ajustes.',
      'El 29 de octubre, sin clase por la jornada de FIWARE.',
    ],
  },
  {
    version: '2.5.0',
    titulo: 'Horario compartido',
    puntos: [
      'El horario y los días sin clase se actualizan solos para todos, sin instalar una versión nueva.',
      'Faltas: botón para borrar todas tus marcas.',
      'El calendario ya no retrocede más allá de septiembre.',
    ],
  },
  {
    version: '2.4.0',
    titulo: 'Tus datos, en todos tus dispositivos',
    puntos: [
      'Faltas, plantillas y estilo de escritura se sincronizan entre móvil y web con tu Moodle.',
      'Plantillas Word: la IA escribe el contenido y se rellena tu propio documento, con su formato.',
      'Corregida la subida de archivos desde el móvil.',
    ],
  },
  {
    version: '2.3.0',
    titulo: 'Calculadora de faltas',
    puntos: [
      'Cuántas horas has faltado y cuántas te quedan en cada módulo, por trimestre o curso completo.',
      'Marca cada hora como asistida, faltada o sin clase.',
    ],
  },
  {
    version: '2.2.0',
    titulo: 'Plantillas y buscador',
    puntos: [
      'Sube tu plantilla de entrega y un texto tuyo para que la IA siga el formato y escriba como tú.',
      'Buscador de archivos y tareas, y nota aproximada cuando el profesor no pone el peso.',
    ],
  },
];

const MAX_VERSIONES = 3;

/**
 * Qué enseñar al abrir la app. `vista` es la última versión cuyas novedades se vieron (null si nunca):
 * en ese caso solo se enseñan las de la versión instalada.
 */
export function novedadesPendientes(vista: string | null, actual: string): NovedadVersion[] {
  if (!vista) return NOVEDADES_APP.filter((n) => n.version === actual);
  return NOVEDADES_APP.filter(
    (n) => versionIsNewer(n.version, vista) && !versionIsNewer(n.version, actual),
  ).slice(0, MAX_VERSIONES);
}

/** Las de la versión instalada (para volver a verlas desde Ajustes). */
export const novedadesDe = (actual: string) => NOVEDADES_APP.filter((n) => n.version === actual);
