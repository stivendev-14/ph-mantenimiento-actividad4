# Bitácora de mantenimiento

Pequeña biblioteca en Node.js para registrar solicitudes de mantenimiento de software y clasificarlas en los cuatro tipos clásicos: correctivo, adaptativo, perfectivo y preventivo.

Es el proyecto de práctica de la Actividad 4 (Mantenimiento de software, Ibero). No tiene dependencias externas.

## Uso rápido

```bash
npm ci
npm run build
npm test
npm run start
```

## Estructura

- `src/solicitud.js`: crea y valida una solicitud.
- `src/bitacora.js`: guarda, filtra, cierra y resume solicitudes.
- `src/cli.js`: ejemplo que imprime el resumen por tipo.
- `test/`: pruebas con el ejecutor nativo de Node (`node --test`).
