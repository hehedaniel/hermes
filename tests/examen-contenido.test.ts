import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { Bloque } from '../src/lib/contents';
import { archivoDelExamen, bloquesDelExamen } from '../src/lib/examen-contenido';

const b = (id: number, numero: number, nombre: string): Bloque => ({
  id,
  numero,
  nombre,
  modulos: [],
});
const bloques = [
  b(1, 1, 'Introducción'),
  b(2, 2, 'Unidad 2: Redes neuronales'),
  b(3, 3, 'Visión artificial'),
];

test('las unidades del examen se encuentran por número, «Unidad N» o parte del nombre', () => {
  assert.deepEqual(
    bloquesDelExamen(bloques, ['2']).map((x) => x.id),
    [2],
  );
  assert.deepEqual(
    bloquesDelExamen(bloques, ['Unidad 3']).map((x) => x.id),
    [3],
  );
  assert.deepEqual(
    bloquesDelExamen(bloques, ['vision', 'redes']).map((x) => x.id),
    [3, 2],
  );
  assert.deepEqual(
    bloquesDelExamen(bloques, ['2', 'unidad 2']).map((x) => x.id),
    [2],
  );
  assert.deepEqual(bloquesDelExamen(bloques, ['inexistente']), []);
});

test('un archivo del examen se encuentra por su nombre en cualquier unidad', () => {
  const f = {
    nombre: 'SBD_UD1_RA1_Presentacion_v3.pdf',
    fileurl: 'x',
    size: 1,
    timemodified: 0,
    cursoId: 1,
    cmid: 5,
  };
  const con: Bloque[] = [
    { ...b(1, 1, 'U1'), modulos: [{ cmid: 5, nombre: 'P', tipo: 'resource', archivos: [f] }] },
  ];
  assert.equal(archivoDelExamen(con, 'sbd_ud1_ra1_presentacion_v3.PDF').length, 1);
  assert.equal(archivoDelExamen(con, 'otro.pdf').length, 0);
});
