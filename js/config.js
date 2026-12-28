/* Configuración global. No poner credenciales aquí (usar env.js fuera del repo si hay backend). */
window.APP = {
  nombre: 'Programas de Estudio 2024 · CCH Plantel Oriente',
  marca: 'NEQUIZ',
  autor: 'Prof. Pedro Ernesto Nequiz Medina',
  edicion: 'Primera edición, julio de 2024',
  datos: { catalogo: 'data/catalogo.json', programa: 'data/programa-2024-unificado.json' },
  /* Candado de interfaz (js/acceso.js): huella MD5 de la contraseña, no la contraseña.
     Para cambiarla: py -3 -c "import hashlib; print(hashlib.md5('NUEVA'.encode()).hexdigest())" y pega el resultado aquí.
     Deja '' para quitar el candado. */
  accesoMd5: '64de014b67ccbba2980763c1618e8482',
  /* Contraseñas de prueba (2026-12-27, petición del autor): también abren el candado. Solo su huella MD5.
     Para quitar una, borra su huella de la lista. */
  accesoPrueba: ['cc66bc63aa72adbc8b22ff56c8d2c99d']
};
/* Estado del candado: abierto mientras dure la sesión de la pestaña (sessionStorage). */
(function (A) {
  var CLAVE = 'cch-acceso', memoria = null;
  A.claveValida = function (h) { return !!h && (h === A.accesoMd5 || (A.accesoPrueba || []).indexOf(h) >= 0); };
  A.abierto = function () { if (!A.accesoMd5) return true; var v = memoria; try { v = sessionStorage.getItem(CLAVE) || v; } catch (e) { /* sin almacenamiento */ } return A.claveValida(v); };
  A.abrir = function (h) { memoria = h; try { sessionStorage.setItem(CLAVE, h); } catch (e) { /* sin almacenamiento */ } };
  A.cerrar = function () { memoria = null; try { sessionStorage.removeItem(CLAVE); } catch (e) { /* sin almacenamiento */ } };
})(window.APP);
