import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Bitacora } from '../src/bitacora.js';

test('agrega y lista solicitudes', () => {
  const b = new Bitacora();
  b.agregar({ titulo: 'Corregir login', tipo: 'correctivo' });
  assert.equal(b.listar().length, 1);
});

test('rechaza un tipo desconocido', () => {
  const b = new Bitacora();
  assert.throws(() => b.agregar({ titulo: 'X', tipo: 'otro' }), /no válido/);
});

test('resumen cuenta por tipo', () => {
  const b = new Bitacora();
  b.agregar({ titulo: 'A', tipo: 'correctivo' });
  b.agregar({ titulo: 'B', tipo: 'correctivo' });
  b.agregar({ titulo: 'C', tipo: 'preventivo' });
  assert.deepEqual(b.resumen(), { correctivo: 2, adaptativo: 0, perfectivo: 0, preventivo: 1 });
});

test('cerrar cambia el estado', () => {
  const b = new Bitacora();
  const s = b.agregar({ titulo: 'A', tipo: 'adaptativo' });
  assert.equal(b.cerrar(s.id).estado, 'cerrada');
});
