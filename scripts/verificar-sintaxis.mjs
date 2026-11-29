// "Compilación" mínima: revisa que cada archivo de src/ tenga sintaxis válida.
import { readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const carpeta = new URL('../src/', import.meta.url).pathname;
let errores = 0;
for (const archivo of readdirSync(carpeta).filter((f) => f.endsWith('.js'))) {
  const r = spawnSync(process.execPath, ['--check', join(carpeta, archivo)], { encoding: 'utf8' });
  if (r.status !== 0) {
    errores += 1;
    console.error(`✗ ${archivo}\n${r.stderr}`);
  } else {
    console.log(`✓ ${archivo}`);
  }
}
process.exit(errores ? 1 : 0);
