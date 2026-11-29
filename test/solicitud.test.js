import { test } from 'node:test';
import assert from 'node:assert/strict';
import { crearSolicitud } from '../src/solicitud.js';

test('acepta el tipo sin importar mayúsculas ni espacios', () => {
  const s = crearSolicitud({ titulo: 'Corregir login', tipo: ' Correctivo ' });
  assert.equal(s.tipo, 'correctivo');
});

test('sigue rechazando un tipo desconocido', () => {
  assert.throws(() => crearSolicitud({ titulo: 'X', tipo: 'otro' }), /no válido/);
});
