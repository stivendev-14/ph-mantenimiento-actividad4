import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Bitacora } from '../src/bitacora.js';

test('listar devuelve primero las solicitudes más recientes', () => {
  const b = new Bitacora();
  b.agregar({ titulo: 'Antigua', tipo: 'preventivo', fecha: new Date('2026-01-10') });
  b.agregar({ titulo: 'Reciente', tipo: 'correctivo', fecha: new Date('2026-11-20') });
  assert.deepEqual(b.listar().map((s) => s.titulo), ['Reciente', 'Antigua']);
});
