// Funciones de una versión anterior. Ningún archivo las importa.
export function formatearFechaVieja(fecha) {
  return `${fecha.getDate()}/${fecha.getMonth() + 1}/${fecha.getFullYear()}`;
}

export function contarVieja(lista) {
  let n = 0;
  for (let i = 0; i < lista.length; i++) n++;
  return n;
}
