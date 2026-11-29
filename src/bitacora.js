import { crearSolicitud, TIPOS } from './solicitud.js';

export class Bitacora {
  #solicitudes = [];

  agregar(datos) {
    const solicitud = crearSolicitud(datos);
    this.#solicitudes.push(solicitud);
    return solicitud;
  }

  listar() {
    return [...this.#solicitudes].sort((a, b) => b.fecha - a.fecha);
  }

  filtrarPorTipo(tipo) {
    return this.#solicitudes.filter((s) => s.tipo === tipo);
  }

  cerrar(id) {
    const solicitud = this.#solicitudes.find((s) => s.id === id);
    if (!solicitud) throw new Error(`No existe la solicitud ${id}`);
    solicitud.estado = 'cerrada';
    return solicitud;
  }

  resumen() {
    const conteo = Object.fromEntries(TIPOS.map((t) => [t, 0]));
    for (const s of this.#solicitudes) conteo[s.tipo] += 1;
    return conteo;
  }
}
