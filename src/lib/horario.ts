/**
 * Horario del grupo 1º IA y Big Data (IES La Marisma, curso 2026-27), profesores y días sin clase.
 * Sacado del "Horario IABD 26-27.pdf" y del "Calendario_escolar_2026_27.pdf" del Moodle.
 * Sin dependencias de React Native.
 */

/** Código de un módulo del grupo activo (MIA, SAA… en IA y Big Data; BDAT, PRDA… en DAM). */
export type ModuloId = string;

export type InfoModulo = {
  nombre: string;
  corto: string;
  profesor: string;
  /** Trozos de texto que identifican el curso de Moodle o el evento de Google (sin tildes, en minúsculas). */
  claves: string[];
};

export const MODULOS: Record<string, InfoModulo> = {
  MIA: {
    nombre: 'Modelos de Inteligencia Artificial',
    corto: 'Modelos de IA',
    profesor: 'Carlos Basulto Pardo',
    claves: ['modelos de inteligencia', 'modelos de ia', 'miart'],
  },
  SAA: {
    nombre: 'Sistemas de Aprendizaje Automático',
    corto: 'Aprendizaje Automático',
    profesor: 'José Carlos del Arco Prieto',
    claves: ['aprendizaje automatico', 'saaut'],
  },
  BDA: {
    nombre: 'Big Data Aplicado',
    corto: 'Big Data Aplicado',
    profesor: 'Francisco de Asís Azcárate Llanes',
    claves: ['big data aplicado'],
  },
  PIA: {
    nombre: 'Programación de Inteligencia Artificial',
    corto: 'Programación de IA',
    profesor: 'Jesús María Prieto',
    claves: ['programacion de inteligencia', 'programacion de ia', 'priar'],
  },
  SBD: {
    nombre: 'Sistemas de Big Data',
    corto: 'Sistemas de Big Data',
    profesor: 'José Manuel González Rodríguez',
    claves: ['sistemas de big data', 'sbigd'],
  },
};

/** Los módulos del grupo de serie (IA y Big Data), para volver a ellos o para validar. */
const MODULOS_INCLUIDOS: Record<string, InfoModulo> = JSON.parse(JSON.stringify(MODULOS));

/** Colores para los módulos de otros grupos, por orden (los de IA y Big Data los da el tema). */
const COLORES_MODULO = [
  '#C98A84',
  '#7FA6BD',
  '#C2A66F',
  '#92AB78',
  '#A592BD',
  '#6FB3A8',
  '#D08FB5',
  '#B0A8A0',
];

/** Color de un módulo: el del tema si lo tiene y, si no, uno por orden dentro del grupo. */
export function colorModulo(tema: object, id: ModuloId): string {
  const c = (tema as Record<string, unknown>)[id];
  if (typeof c === 'string' && c.startsWith('#')) return c;
  const i = Object.keys(MODULOS).indexOf(id);
  return COLORES_MODULO[(i < 0 ? 0 : i) % COLORES_MODULO.length];
}

export let AULA = 'TI4';
const AULA_INCLUIDA = AULA;
export const NOMBRE_INCLUIDO = '1º IA y Big Data · IES La Marisma';
/** Nombre del grupo activo, y si no hay ninguno (no se sabe de qué grupo es el alumno). */
export let NOMBRE_GRUPO = NOMBRE_INCLUIDO;
export let SIN_GRUPO = false;

export type Franja = { inicio: string; fin: string };

/** Las franjas de cada día. Se pueden cambiar con el horario publicado (public/horario.json). */
export const FRANJAS: Franja[] = [
  { inicio: '15:45', fin: '16:45' },
  { inicio: '16:45', fin: '17:45' },
  { inicio: '18:15', fin: '19:15' },
  { inicio: '19:15', fin: '20:15' },
];

/** Por día de la semana (1 = lunes … 5 = viernes), el módulo de cada franja. */
export const HORARIO: Record<number, ModuloId[]> = {
  1: ['MIA', 'MIA', 'MIA', 'SAA'],
  2: ['SAA', 'SAA', 'BDA', 'BDA'],
  3: ['PIA', 'PIA', 'BDA', 'BDA'],
  4: ['SBD', 'PIA', 'PIA', 'PIA'],
  5: ['SBD', 'SBD', 'PIA', 'PIA'],
};

export let INICIO_CURSO = '2026-09-28';
export let FIN_CURSO = '2027-05-12';

/** Días sin clase (fechas "YYYY-MM-DD", ambos extremos incluidos). */
export type TipoSinClase = 'festivo' | 'vacaciones' | 'formacion' | 'excursion' | 'huelga' | 'otro';
export const TIPOS_SIN_CLASE: Record<TipoSinClase, string> = {
  festivo: 'Festivo',
  vacaciones: 'Vacaciones',
  formacion: 'Formación',
  excursion: 'Excursión',
  huelga: 'Huelga',
  otro: 'Sin clase',
};
/** Un examen (u otra fecha señalada) de un módulo: sale en el calendario y no cambia las clases. */
export type Examen = {
  fecha: string;
  modulo: ModuloId;
  titulo: string;
  hora?: string;
  /** Qué entra o cómo es el examen. */
  descripcion?: string;
  /** Unidades del curso de Moodle de ese módulo que entran (número o parte del nombre): sus archivos salen con el examen. */
  contenido?: string[];
  /** Archivos concretos del curso que entran, con las páginas si no es entero. */
  archivos?: { nombre: string; paginas?: string }[];
};

/**
 * Una presentación o defensa de un trabajo/práctica: no es un día fijo, sino una ventana
 * (entre `desde` y `hasta`, solo días de clase) en la que se va defendiendo. `sin` son los días
 * de esa ventana en los que no toca (p. ej. una formación).
 */
export type Presentacion = {
  desde: string;
  hasta?: string;
  modulo: ModuloId;
  titulo: string;
  sin?: string[];
};

export const PRESENTACIONES: Presentacion[] = [];

/** Una charla que se da en horario de clase: sale en el calendario y no quita ninguna clase. */
export type Charla = {
  fecha: string;
  titulo: string;
  inicio: string;
  fin: string;
  modulo?: ModuloId;
};

export const CHARLAS: Charla[] = [];

export const EXAMENES: Examen[] = [
  { fecha: '2026-11-12', modulo: 'PIA', titulo: 'Examen de Programación' },
];

export type DiaSinClase = {
  desde: string;
  hasta?: string;
  motivo: string;
  tipo?: TipoSinClase;
  /** Si hay un evento ese día (formación, excursión…): hora de inicio y fin «HH:MM», texto y enlace. */
  inicio?: string;
  fin?: string;
  descripcion?: string;
  enlace?: string;
};

export const DIAS_SIN_CLASE: DiaSinClase[] = [
  { desde: '2026-10-12', motivo: 'Fiesta Nacional de España' },
  {
    desde: '2026-10-29',
    tipo: 'formacion',
    motivo: 'Jornada de formación FIWARE',
    inicio: '17:00',
    fin: '18:00',
    descripcion: 'Formación FIWARE básico IES La Marisma y visita',
    enlace: 'https://maps.app.goo.gl/wrgeFcjzqmPnG7o68',
  },
  {
    desde: '2026-11-05',
    tipo: 'formacion',
    motivo: 'Formación FIWARE (nivel avanzado)',
    inicio: '17:00',
    fin: '19:00',
    descripcion: 'Formación FIWARE Avanzada IES La Marisma y visita',
    enlace: 'https://maps.app.goo.gl/wrgeFcjzqmPnG7o68',
  },
  { desde: '2026-11-02', motivo: 'Lunes siguiente al Día de Todos los Santos' },
  { desde: '2026-12-07', motivo: 'Lunes siguiente al Día de la Constitución' },
  { desde: '2026-12-08', motivo: 'Día de la Inmaculada Concepción' },
  { desde: '2026-12-23', hasta: '2027-01-05', motivo: 'Vacaciones de Navidad' },
  { desde: '2027-01-06', motivo: 'Día de la Epifanía' },
  { desde: '2027-01-07', motivo: 'Vacaciones de Navidad' },
  { desde: '2027-02-26', motivo: 'Día de la Comunidad Educativa' },
  { desde: '2027-03-01', motivo: 'Lunes siguiente al Día de Andalucía' },
  { desde: '2027-03-22', hasta: '2027-03-24', motivo: 'Vacaciones de Semana Santa' },
  { desde: '2027-03-25', motivo: 'Jueves Santo' },
  { desde: '2027-03-26', motivo: 'Viernes Santo' },
  { desde: '2027-05-13', hasta: '2027-05-14', motivo: 'Romería del Rocío (fiesta local)' },
  { desde: '2027-05-17', motivo: 'Romería del Rocío (fiesta local)' },
];

/** Días en que un módulo concreto no tuvo clase (falta del profesor u otro motivo). */
export const SIN_CLASE_MODULO: { fecha: string; modulo: ModuloId; motivo: string }[] = [
  { fecha: '2026-10-13', modulo: 'SAA', motivo: 'Sin clase de Aprendizaje Automático' },
  { fecha: '2026-10-19', modulo: 'SAA', motivo: 'Sin clase de Aprendizaje Automático' },
  { fecha: '2026-10-20', modulo: 'SAA', motivo: 'Sin clase de Aprendizaje Automático' },
];

/** Motivo por el que ese módulo no tuvo clase ese día (fecha «YYYY-MM-DD»), o null si sí la tuvo. */
export function sinClaseDeModulo(fecha: string, modulo: ModuloId): string | null {
  return SIN_CLASE_MODULO.find((x) => x.fecha === fecha && x.modulo === modulo)?.motivo ?? null;
}

export type Trimestre = { id: 1 | 2 | 3 | 'curso'; nombre: string; desde: string; hasta: string };

export const TRIMESTRES: Trimestre[] = [
  { id: 1, nombre: '1.er trimestre', desde: '2026-09-28', hasta: '2027-02-18' },
  { id: 2, nombre: '2.º trimestre', desde: '2027-02-19', hasta: '2027-05-12' },
];

const NOMBRES_TRIMESTRE = ['1.er trimestre', '2.º trimestre', '3.er trimestre'];

/** Todo el curso, de seguido: la Orden de la Junta cuenta sobre la duración total del módulo. */
export const CURSO_COMPLETO: Trimestre = {
  id: 'curso',
  nombre: 'Curso completo',
  desde: '2026-09-28',
  hasta: '2027-05-12',
};

/** Los trimestres de este grupo y el curso entero, para el selector de faltas (se actualiza solo). */
export const PERIODOS: Trimestre[] = [...TRIMESTRES, CURSO_COMPLETO];

/** Cambios de un día concreto: otro reparto de módulos por franja (null = sin clase) y/o otras horas. */
export type CambioDia = {
  fecha: string;
  motivo?: string;
  horario?: (ModuloId | null)[];
  franjas?: Franja[];
};

/** Días en que cambia el horario normal (se rellena con el horario publicado). */
export const CAMBIOS: CambioDia[] = [];

/* ─────────────── Horario publicado (public/horario.json) ───────────────
 * El horario de arriba es el que lleva la app. Si hay uno publicado en la web de Hermes, se
 * descarga y sustituye a este (ver horario-remoto.ts). Aquí solo se valida y se aplica. */

export type ConfigHorario = {
  v: 1;
  /** Nombre del grupo y su aula; sus módulos (si no, los de IA y Big Data). */
  grupo?: string;
  aula?: string;
  modulos?: Record<string, InfoModulo>;
  inicio: string;
  fin: string;
  franjas: Franja[];
  horario: Record<string, ModuloId[]>;
  trimestres: { desde: string; hasta: string }[];
  sinClase: DiaSinClase[];
  sinClaseModulo: { fecha: string; modulo: ModuloId; motivo: string }[];
  cambios: CambioDia[];
  examenes?: Examen[];
  presentaciones?: Presentacion[];
  charlas?: Charla[];
};

const FECHA = /^\d{4}-\d{2}-\d{2}$/;
const HORA = /^([01]\d|2[0-3]):[0-5]\d$/;
const esModulo = (x: unknown, ids: Set<string>): x is ModuloId =>
  typeof x === 'string' && ids.has(x);
const esFecha = (x: unknown): x is string =>
  typeof x === 'string' &&
  FECHA.test(x) &&
  !Number.isNaN(Date.parse(`${x}T12:00:00Z`)) &&
  new Date(`${x}T12:00:00Z`).toISOString().slice(0, 10) === x;
const esObjeto = (x: unknown): x is Record<string, unknown> =>
  !!x && typeof x === 'object' && !Array.isArray(x);

function validarFranjas(x: unknown, n?: number): string | null {
  if (!Array.isArray(x) || !x.length || (n !== undefined && x.length !== n))
    return `franjas: tiene que haber ${n ?? 'al menos 1'}`;
  for (const f of x) {
    if (!esObjeto(f) || !HORA.test(String(f.inicio)) || !HORA.test(String(f.fin)))
      return 'franjas: cada una necesita inicio y fin con formato HH:MM';
    if (String(f.inicio) >= String(f.fin)) return 'franjas: el inicio tiene que ser antes del fin';
  }
  return null;
}

function validarModulos(m: unknown, aula: unknown, grupo: unknown): string | null {
  if (aula !== undefined && typeof aula !== 'string') return 'aula: tiene que ser texto';
  if (grupo !== undefined && typeof grupo !== 'string') return 'grupo: tiene que ser texto';
  if (m === undefined) return null;
  if (!esObjeto(m) || !Object.keys(m).length) return 'modulos: hace falta al menos uno';
  for (const [id, x] of Object.entries(m)) {
    if (!/^[A-Za-z0-9_]{1,10}$/.test(id)) return `modulos: el código "${id}" no es válido`;
    if (
      !esObjeto(x) ||
      typeof x.nombre !== 'string' ||
      !x.nombre ||
      typeof x.corto !== 'string' ||
      !x.corto ||
      typeof x.profesor !== 'string' ||
      !Array.isArray(x.claves) ||
      !x.claves.every((c) => typeof c === 'string')
    )
      return `modulos (${id}): necesita nombre, corto, profesor y claves (lista de textos)`;
  }
  return null;
}

/** Texto del primer error del horario publicado, o null si es válido. */
export function validarHorario(d: unknown): string | null {
  if (!esObjeto(d) || d.v !== 1) return 'Falta "v": 1';
  const errModulos = validarModulos(d.modulos, d.aula, d.grupo);
  if (errModulos) return errModulos;
  const ids = new Set(Object.keys(esObjeto(d.modulos) ? d.modulos : MODULOS_INCLUIDOS));
  if (!esFecha(d.inicio) || !esFecha(d.fin) || d.inicio > d.fin)
    return 'inicio/fin: fechas AAAA-MM-DD';
  const ef = validarFranjas(d.franjas);
  if (ef) return ef;
  const n = (d.franjas as unknown[]).length;
  if (!esObjeto(d.horario)) return 'horario: falta';
  for (let dia = 1; dia <= 5; dia++) {
    const h = d.horario[String(dia)];
    if (!Array.isArray(h) || h.length !== n || !h.every((m) => esModulo(m, ids)))
      return `horario["${dia}"]: ${n} módulos válidos (${[...ids].join(', ')})`;
  }
  if (!Array.isArray(d.trimestres) || d.trimestres.length < 1 || d.trimestres.length > 3)
    return 'trimestres: tiene que haber 1, 2 o 3';
  let previo = '';
  for (const t of d.trimestres) {
    if (
      !esObjeto(t) ||
      !esFecha(t.desde) ||
      !esFecha(t.hasta) ||
      t.desde > t.hasta ||
      t.desde <= previo
    )
      return 'trimestres: desde/hasta en orden, AAAA-MM-DD';
    previo = String(t.hasta);
  }
  if (!Array.isArray(d.sinClase)) return 'sinClase: falta';
  for (const x of d.sinClase) {
    if (
      !esObjeto(x) ||
      !esFecha(x.desde) ||
      (x.hasta !== undefined && !esFecha(x.hasta)) ||
      typeof x.motivo !== 'string'
    )
      return 'sinClase: cada uno necesita desde, motivo y (opcional) hasta';
    if (x.tipo !== undefined && !(typeof x.tipo === 'string' && x.tipo in TIPOS_SIN_CLASE))
      return `sinClase (${x.desde}): tipo tiene que ser ${Object.keys(TIPOS_SIN_CLASE).join(', ')}`;
    for (const c of ['inicio', 'fin'] as const)
      if (x[c] !== undefined && !(typeof x[c] === 'string' && /^\d{2}:\d{2}$/.test(x[c] as string)))
        return `sinClase (${x.desde}): ${c} tiene que ser HH:MM`;
    for (const c of ['descripcion', 'enlace'] as const)
      if (x[c] !== undefined && typeof x[c] !== 'string')
        return `sinClase (${x.desde}): ${c} tiene que ser texto`;
    if (x.enlace !== undefined && !/^https?:\/\//.test(x.enlace as string))
      return `sinClase (${x.desde}): enlace tiene que empezar por http(s)://`;
  }
  if (!Array.isArray(d.sinClaseModulo)) return 'sinClaseModulo: falta';
  for (const x of d.sinClaseModulo) {
    if (
      !esObjeto(x) ||
      !esFecha(x.fecha) ||
      !esModulo(x.modulo, ids) ||
      typeof x.motivo !== 'string'
    )
      return 'sinClaseModulo: cada uno necesita fecha, modulo y motivo';
  }
  if (d.examenes !== undefined) {
    if (!Array.isArray(d.examenes)) return 'examenes: tiene que ser una lista';
    for (const x of d.examenes) {
      if (
        !esObjeto(x) ||
        !esFecha(x.fecha) ||
        !esModulo(x.modulo, ids) ||
        typeof x.titulo !== 'string' ||
        !x.titulo
      )
        return 'examenes: cada uno necesita fecha, modulo y titulo';
      if (x.hora !== undefined && !HORA.test(String(x.hora)))
        return `examenes (${x.fecha}): hora con formato HH:MM`;
      if (x.descripcion !== undefined && typeof x.descripcion !== 'string')
        return `examenes (${x.fecha}): descripcion tiene que ser texto`;
      if (
        x.archivos !== undefined &&
        (!Array.isArray(x.archivos) ||
          !x.archivos.every(
            (a) =>
              esObjeto(a) &&
              typeof a.nombre === 'string' &&
              a.nombre &&
              (a.paginas === undefined || typeof a.paginas === 'string'),
          ))
      )
        return `examenes (${x.fecha}): archivos tiene que ser una lista con nombre (y páginas)`;
      if (
        x.contenido !== undefined &&
        (!Array.isArray(x.contenido) || !x.contenido.every((c) => typeof c === 'string' && c))
      )
        return `examenes (${x.fecha}): contenido tiene que ser una lista de unidades`;
    }
  }
  if (d.presentaciones !== undefined) {
    if (!Array.isArray(d.presentaciones)) return 'presentaciones: tiene que ser una lista';
    for (const x of d.presentaciones) {
      if (
        !esObjeto(x) ||
        !esFecha(x.desde) ||
        !esModulo(x.modulo, ids) ||
        typeof x.titulo !== 'string' ||
        !x.titulo
      )
        return 'presentaciones: cada una necesita desde, modulo y titulo';
      if (x.hasta !== undefined && (!esFecha(x.hasta) || String(x.hasta) < String(x.desde)))
        return `presentaciones (${x.desde}): hasta tiene que ser una fecha igual o posterior`;
      if (x.sin !== undefined && (!Array.isArray(x.sin) || !x.sin.every(esFecha)))
        return `presentaciones (${x.desde}): sin tiene que ser una lista de fechas`;
    }
  }
  if (d.charlas !== undefined) {
    if (!Array.isArray(d.charlas)) return 'charlas: tiene que ser una lista';
    for (const x of d.charlas) {
      if (
        !esObjeto(x) ||
        !esFecha(x.fecha) ||
        typeof x.titulo !== 'string' ||
        !x.titulo ||
        !HORA.test(String(x.inicio)) ||
        !HORA.test(String(x.fin))
      )
        return 'charlas: cada una necesita fecha, titulo, inicio y fin (HH:MM)';
      if (String(x.fin) <= String(x.inicio))
        return `charlas (${x.fecha}): el fin tiene que ser después del inicio`;
      if (x.modulo !== undefined && !esModulo(x.modulo, ids))
        return `charlas (${x.fecha}): módulo desconocido`;
    }
  }
  if (!Array.isArray(d.cambios)) return 'cambios: falta';
  for (const x of d.cambios) {
    if (!esObjeto(x) || !esFecha(x.fecha)) return 'cambios: cada uno necesita fecha';
    if (
      x.horario !== undefined &&
      (!Array.isArray(x.horario) ||
        x.horario.length !== n ||
        !x.horario.every((m) => m === null || esModulo(m, ids)))
    )
      return `cambios (${x.fecha}): horario con ${n} módulos o null`;
    if (x.franjas !== undefined) {
      const e = validarFranjas(x.franjas, n);
      if (e) return `cambios (${x.fecha}): ${e}`;
    }
  }
  return null;
}

const reemplazar = <T>(destino: T[], nuevo: T[]) => {
  destino.length = 0;
  destino.push(...nuevo);
};

const clonar = <T>(x: T): T => JSON.parse(JSON.stringify(x)) as T;

const HORARIO_INCLUIDO: ConfigHorario = {
  v: 1,
  grupo: NOMBRE_INCLUIDO,
  aula: AULA_INCLUIDA,
  modulos: clonar(MODULOS_INCLUIDOS),
  inicio: INICIO_CURSO,
  fin: FIN_CURSO,
  franjas: clonar(FRANJAS),
  horario: Object.fromEntries(Object.entries(HORARIO).map(([k, v]) => [k, [...v]])),
  trimestres: TRIMESTRES.map((t) => ({ desde: t.desde, hasta: t.hasta })),
  sinClase: clonar(DIAS_SIN_CLASE),
  sinClaseModulo: clonar(SIN_CLASE_MODULO),
  cambios: [],
  examenes: clonar(EXAMENES),
  presentaciones: clonar(PRESENTACIONES),
  charlas: clonar(CHARLAS),
};

/** El horario que lleva la app de serie (el mismo que public/horario.json al publicarlo). */
export const horarioIncluido = (): ConfigHorario => clonar(HORARIO_INCLUIDO);

let version = 0;
const oyentes = new Set<() => void>();
export const versionHorario = () => version;
export const suscribirHorario = (fn: () => void) => {
  oyentes.add(fn);
  return () => void oyentes.delete(fn);
};

/** Pone este horario como el activo. Devuelve el error si no es válido (y no cambia nada). */
export function aplicarHorario(d: unknown): string | null {
  const error = validarHorario(d);
  if (error) return error;
  const c = clonar(d as ConfigHorario);
  ponerModulos(c.modulos ?? MODULOS_INCLUIDOS);
  AULA = c.aula ?? AULA_INCLUIDA;
  NOMBRE_GRUPO = c.grupo ?? NOMBRE_INCLUIDO;
  SIN_GRUPO = false;
  INICIO_CURSO = c.inicio;
  FIN_CURSO = c.fin;
  reemplazar(FRANJAS, c.franjas);
  for (let dia = 1; dia <= 5; dia++) HORARIO[dia] = c.horario[String(dia)];
  reemplazar(DIAS_SIN_CLASE, c.sinClase);
  reemplazar(SIN_CLASE_MODULO, c.sinClaseModulo);
  reemplazar(CAMBIOS, c.cambios);
  reemplazar(EXAMENES, c.examenes ?? []);
  reemplazar(PRESENTACIONES, c.presentaciones ?? []);
  reemplazar(CHARLAS, c.charlas ?? []);
  reemplazar(
    TRIMESTRES,
    c.trimestres.map((t, i) => ({
      id: (i + 1) as 1 | 2 | 3,
      nombre: NOMBRES_TRIMESTRE[i],
      desde: t.desde,
      hasta: t.hasta,
    })),
  );
  CURSO_COMPLETO.desde = c.inicio;
  CURSO_COMPLETO.hasta = c.fin;
  TRIMESTRES[0].desde = c.inicio;
  TRIMESTRES[TRIMESTRES.length - 1].hasta = c.fin;
  reemplazar(PERIODOS, [...TRIMESTRES, CURSO_COMPLETO]);
  version++;
  oyentes.forEach((f) => f());
  return null;
}

function ponerModulos(m: Record<string, InfoModulo>) {
  for (const k of Object.keys(MODULOS)) delete MODULOS[k];
  Object.assign(MODULOS, clonar(m));
}

/** Avisa a las pantallas de que algo del horario o del grupo ha cambiado. */
export function notificarHorario() {
  version++;
  oyentes.forEach((f) => f());
}

/** No se sabe de qué grupo es el alumno: sin módulos ni horario, hasta que elija uno. */
export function aplicarSinGrupo() {
  ponerModulos({});
  NOMBRE_GRUPO = '';
  SIN_GRUPO = true;
  for (let dia = 1; dia <= 5; dia++) HORARIO[dia] = [];
  reemplazar(DIAS_SIN_CLASE, []);
  reemplazar(SIN_CLASE_MODULO, []);
  reemplazar(CAMBIOS, []);
  reemplazar(EXAMENES, []);
  reemplazar(PRESENTACIONES, []);
  reemplazar(CHARLAS, []);
  notificarHorario();
}

/** El mes en que empieza el curso: de ahí hacia atrás el calendario no tiene nada que enseñar. */
export function limitarMes(mes: Date): Date {
  const [a, m] = INICIO_CURSO.split('-').map(Number);
  const primero = new Date(a, m - 1, 1);
  return mes < primero ? primero : mes;
}

/** Cada franja de un día con su módulo (null = sin clase) y su hora, con los cambios de ese día. */
export type Slot = { modulo: ModuloId | null; inicio: string; fin: string };
export function slotsDelDia(fecha: string, dow: number): Slot[] {
  const c = CAMBIOS.find((x) => x.fecha === fecha);
  const base = HORARIO[dow] ?? [];
  return FRANJAS.map((f, i) => ({
    modulo: c?.horario ? (c.horario[i] ?? null) : (base[i] ?? null),
    inicio: c?.franjas?.[i]?.inicio ?? f.inicio,
    fin: c?.franjas?.[i]?.fin ?? f.fin,
  }));
}

const pad = (n: number) => String(n).padStart(2, '0');
export const claveDia = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

const normalizar = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ');

/** ¿Qué módulo es este nombre de curso (Moodle) o título de evento (Google)? */
export function moduloDe(texto?: string): ModuloId | null {
  if (!texto) return null;
  const t = normalizar(texto);
  for (const [id, m] of Object.entries(MODULOS) as [ModuloId, InfoModulo][]) {
    if (m.claves.some((c) => t.includes(c))) return id;
  }
  return null;
}

export function motivoSinClase(d: Date): string | null {
  const k = claveDia(d);
  for (const f of DIAS_SIN_CLASE) {
    if (k >= f.desde && k <= (f.hasta ?? f.desde)) return f.motivo;
  }
  return null;
}

/** El evento (hora, descripción, enlace) de un día sin clase, si lo tiene. */
export function eventoSinClase(d: Date): DiaSinClase | null {
  const k = claveDia(d);
  const f = DIAS_SIN_CLASE.find((x) => k >= x.desde && k <= (x.hasta ?? x.desde));
  return f && (f.inicio || f.descripcion || f.enlace) ? f : null;
}

/** Los exámenes de un día (fecha «YYYY-MM-DD»). */
export const examenesDelDia = (fecha: string): Examen[] =>
  EXAMENES.filter((x) => x.fecha === fecha);

/** Las charlas de un día (fecha «YYYY-MM-DD»), por hora de inicio. */
export const charlasDelDia = (fecha: string): Charla[] =>
  CHARLAS.filter((x) => x.fecha === fecha).sort((a, b) => a.inicio.localeCompare(b.inicio));

/**
 * Las presentaciones de un día (fecha «YYYY-MM-DD»): solo dentro de su ventana y solo si ese día
 * hay clase de ese módulo (con los cambios y los días sin clase ya aplicados).
 */
export const presentacionesDelDia = (fecha: string): Presentacion[] => {
  const [y, m, d] = fecha.split('-').map(Number);
  const dia = new Date(y, m - 1, d, 12);
  const candidatas = PRESENTACIONES.filter(
    (x) => fecha >= x.desde && fecha <= (x.hasta ?? x.desde) && !x.sin?.includes(fecha),
  );
  if (!candidatas.length) return [];
  const h = horarioDelDia(dia);
  if (h.tipo !== 'clases') return [];
  return candidatas.filter((x) => h.clases.some((c) => c.modulo === x.modulo));
};

/** Qué tipo de día sin clase es (por defecto, vacaciones si el motivo lo dice y festivo si no). */
export function tipoSinClase(d: Date): TipoSinClase | null {
  const k = claveDia(d);
  const f = DIAS_SIN_CLASE.find((x) => k >= x.desde && k <= (x.hasta ?? x.desde));
  if (!f) return null;
  return f.tipo ?? (/vacaciones/i.test(f.motivo) ? 'vacaciones' : 'festivo');
}

export type Clase = { modulo: ModuloId; inicio: string; fin: string };

export type DiaHorario =
  | { tipo: 'clases'; clases: Clase[]; descanso?: { inicio: string; fin: string } }
  | { tipo: 'sin-clase'; motivo: string }
  | { tipo: 'fin-de-semana' }
  | { tipo: 'fuera-de-curso'; motivo: string };

/** Clases de un día, juntando las horas seguidas del mismo módulo. */
export function horarioDelDia(d: Date): DiaHorario {
  const k = claveDia(d);
  const dow = d.getDay(); // 0 = domingo
  if (dow === 0 || dow === 6) return { tipo: 'fin-de-semana' };
  if (SIN_GRUPO)
    return { tipo: 'sin-clase', motivo: 'Elige tu grupo en Ajustes para ver el horario' };
  if (k < INICIO_CURSO)
    return { tipo: 'fuera-de-curso', motivo: 'Las clases empiezan el 28 de septiembre' };
  if (k > FIN_CURSO) return { tipo: 'fuera-de-curso', motivo: 'Fin de curso' };
  const motivo = motivoSinClase(d);
  if (motivo) return { tipo: 'sin-clase', motivo };

  const clases: Clase[] = [];
  for (const f of slotsDelDia(k, dow)) {
    const modulo = f.modulo;
    if (!modulo || sinClaseDeModulo(k, modulo)) continue;
    const ultima = clases[clases.length - 1];
    if (ultima && ultima.modulo === modulo && ultima.fin === f.inicio) ultima.fin = f.fin;
    else clases.push({ modulo, inicio: f.inicio, fin: f.fin });
  }
  if (!clases.length)
    return { tipo: 'sin-clase', motivo: CAMBIOS.find((x) => x.fecha === k)?.motivo ?? 'Sin clase' };
  // El descanso es el primer hueco entre dos franjas seguidas
  const corte = FRANJAS.findIndex(
    (f, i) => i < FRANJAS.length - 1 && f.fin !== FRANJAS[i + 1].inicio,
  );
  const descanso =
    corte >= 0 ? { inicio: FRANJAS[corte].fin, fin: FRANJAS[corte + 1].inicio } : undefined;
  return { tipo: 'clases', clases, descanso };
}

/** "16:45" -> minutos desde medianoche. */
export const minutos = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};
