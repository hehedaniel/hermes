import assert from 'node:assert/strict';
import { test } from 'node:test';

import * as h from '@/lib/horario';
import { horarioDelDia, moduloDe, motivoSinClase } from '@/lib/horario';

const dia = (y: number, m: number, d: number) => new Date(y, m - 1, d, 12);

test('el lunes junta las horas seguidas del mismo módulo', () => {
  const h = horarioDelDia(dia(2026, 10, 26));
  assert.equal(h.tipo, 'clases');
  if (h.tipo !== 'clases') return;
  assert.deepEqual(
    h.clases.map((c) => `${c.inicio}-${c.fin} ${c.modulo}`),
    ['15:45-17:45 MIA', '18:15-19:15 MIA', '19:15-20:15 SAA'],
  );
});

test('días sin clase: el 12 de octubre y SAA el 13, 19 y 20', () => {
  assert.equal(horarioDelDia(dia(2026, 10, 12)).tipo, 'sin-clase');
  for (const [d, resto] of [
    [13, ['BDA']],
    [19, ['MIA']],
    [20, ['BDA']],
  ] as const) {
    const h = horarioDelDia(dia(2026, 10, d));
    assert.equal(h.tipo, 'clases');
    if (h.tipo === 'clases') assert.deepEqual([...new Set(h.clases.map((c) => c.modulo))], resto);
  }
});

test('fines de semana, festivos y fuera de curso', () => {
  assert.equal(horarioDelDia(dia(2026, 10, 24)).tipo, 'fin-de-semana');
  const navidad = horarioDelDia(dia(2026, 12, 28));
  assert.equal(navidad.tipo, 'sin-clase');
  assert.equal(motivoSinClase(dia(2026, 12, 8)), 'Día de la Inmaculada Concepción');
  assert.equal(motivoSinClase(dia(2027, 5, 14)), 'Romería del Rocío (fiesta local)');
  assert.equal(horarioDelDia(dia(2026, 9, 25)).tipo, 'fuera-de-curso');
  assert.equal(horarioDelDia(dia(2027, 6, 23)).tipo, 'fuera-de-curso');
});

test('moduloDe reconoce cursos de Moodle y eventos de Google', () => {
  assert.equal(moduloDe('Big Data Aplicado'), 'BDA');
  assert.equal(moduloDe('S A A (Sistemas de Aprendizaje Automático)'), 'SAA');
  assert.equal(moduloDe('Clase: Programación de Inteligencia Artificial'), 'PIA');
  assert.equal(moduloDe('Punto de encuentro del I.E.S. La Marisma'), null);
});

test('presentaciones: solo los días de la ventana en que hay clase de ese módulo', () => {
  const base = h.horarioIncluido();
  const cfg = {
    ...base,
    presentaciones: [
      {
        desde: '2026-11-19',
        hasta: '2026-11-27',
        modulo: 'SBD',
        titulo: 'Business Case',
        sin: ['2026-11-26'],
      },
    ],
  };
  assert.equal(h.aplicarHorario(cfg), null);
  let con = 0;
  for (let d = 16; d <= 30; d++) {
    const k = `2026-11-${d}`;
    const dd = new Date(2026, 10, d, 12);
    const dia = h.horarioDelDia(dd);
    const hayClase = dia.tipo === 'clases' && dia.clases.some((c) => c.modulo === 'SBD');
    const dentro = k >= '2026-11-19' && k <= '2026-11-27' && k !== '2026-11-26';
    const esperado = hayClase && dentro;
    assert.equal(h.presentacionesDelDia(k).length > 0, esperado, k);
    if (esperado) con++;
  }
  assert.ok(con > 0);
  assert.equal(h.presentacionesDelDia('2026-11-21').length, 0); // sábado
  assert.equal(h.presentacionesDelDia('2026-11-26').length, 0); // formación
  assert.notEqual(
    h.aplicarHorario({
      ...base,
      presentaciones: [{ desde: '2026-11-19', hasta: '2026-11-01', modulo: 'SBD', titulo: 'x' }],
    }),
    null,
  );
  h.aplicarHorario(base);
});

test('charlas: salen ese día, ordenadas, y no cambian las clases', () => {
  const base = h.horarioIncluido();
  const cfg = {
    ...base,
    charlas: [
      { fecha: '2026-12-01', titulo: 'B', inicio: '17:00', fin: '17:30' },
      { fecha: '2026-12-01', titulo: 'A', inicio: '16:30', fin: '17:00' },
    ],
  };
  const antes = JSON.stringify(h.horarioDelDia(new Date(2026, 11, 1, 12)));
  assert.equal(h.aplicarHorario(cfg), null);
  assert.deepEqual(
    h.charlasDelDia('2026-12-01').map((x) => x.titulo),
    ['A', 'B'],
  );
  assert.equal(h.charlasDelDia('2026-12-02').length, 0);
  assert.equal(JSON.stringify(h.horarioDelDia(new Date(2026, 11, 1, 12))), antes);
  assert.notEqual(
    h.aplicarHorario({
      ...base,
      charlas: [{ fecha: '2026-12-01', titulo: 'x', inicio: '18:00', fin: '17:00' }],
    }),
    null,
  );
  h.aplicarHorario(base);
});
