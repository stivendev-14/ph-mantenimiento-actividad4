import { Bitacora } from './bitacora.js';

const bitacora = new Bitacora();
bitacora.agregar({ titulo: 'Error al guardar el formulario', tipo: 'correctivo' });
bitacora.agregar({ titulo: 'Actualizar a Node 22', tipo: 'adaptativo' });
bitacora.agregar({ titulo: 'Agregar filtro por fecha', tipo: 'perfectivo' });
bitacora.agregar({ titulo: 'Retirar código sin uso', tipo: 'preventivo' });

console.log('Resumen por tipo de mantenimiento:');
console.table(bitacora.resumen());
