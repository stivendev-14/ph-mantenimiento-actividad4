export const TIPOS = ['correctivo', 'adaptativo', 'perfectivo', 'preventivo'];

let contador = 0;

export function crearSolicitud({ titulo, tipo: tipoOriginal, fecha = new Date() }) {
  const tipo = String(tipoOriginal).trim().toLowerCase();
  if (!titulo || !titulo.trim()) {
    throw new Error('El título es obligatorio');
  }
  if (!TIPOS.includes(tipo)) {
    throw new Error(`Tipo de mantenimiento no válido: ${tipo}`);
  }
  contador += 1;
  return { id: contador, titulo: titulo.trim(), tipo, fecha, estado: 'abierta' };
}
