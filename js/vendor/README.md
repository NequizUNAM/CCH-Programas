# Librerías locales

## three.js 0.188.0 (licencia MIT, https://threejs.org/)
Carpeta `three-0.188.0/`. Descargado el 2026-12-26, con autorización de Nekiz, de
`https://cdn.jsdelivr.net/npm/three@0.188.0/build/` (`three.module.min.js` y `three.core.min.js`).

Único cambio: `three.module.min.js` importaba `./three.core.js`; ahora importa `./three.core.min.js`.

La usan `js/3d/c3d.js` y `js/views/glosario.js`, solo al elegir 3D o en los anexos 3D (A.1 y A.3 de Cibernética I).
Si la página se abre como archivo (`file://`), el navegador no permite importar módulos locales y se usa jsDelivr.
