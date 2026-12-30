# Librerías locales

## three.js 0.188.0 (licencia MIT, https://threejs.org/)
Carpeta `three-0.188.0/`. Descargado el 2026-12-26, con autorización de Nekiz, de
`https://cdn.jsdelivr.net/npm/three@0.188.0/build/` (`three.module.min.js` y `three.core.min.js`).

Único cambio: `three.module.min.js` importaba `./three.core.js`; ahora importa `./three.core.min.js`.

La usan `js/3d/c3d.js` y `js/views/glosario.js`, solo al elegir 3D o en los anexos 3D (A.1 y A.3 de Cibernética I).
Si la página se abre como archivo (`file://`), el navegador no permite importar módulos locales y se usa jsDelivr.

## Motion 15.0.3 (licencia MIT, https://motion.dev/)
Carpeta `motion-15.0.3/`. Generado el 2026-12-30, con autorización de Nekiz, desde el paquete de npm
`motion@15.0.3` (instalado con `--ignore-scripts`) y empaquetado con esbuild en un solo archivo IIFE
(`motion-mini.min.js`, 11 KB; 4.4 KB comprimido) que expone `window.Motion = { animate, stagger, inView }`.
`animate` es la versión mini (WAAPI, sin React). Entrada usada:

```js
import { animate } from "motion/mini"; import { stagger, inView } from "motion";
window.Motion = { animate: animate, stagger: stagger, inView: inView, version: "15.0.3" };
```

Lo carga `infografias/assets/ig.js` cuando el navegador ya está libre (después de pintar), solo en las
páginas de infografías y solo si no se pidió menos movimiento. Si no carga, todo se ve igual, sin animar.
Se eligió 15.0.3 (15 de dic) y no 15.0.4 (publicada el mismo 30 de dic) para no usar una versión recién salida.
