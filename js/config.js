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
  accesoMd5: '64de014b67ccbba2980763c1618e8482'
};
/* Estado del candado: abierto mientras dure la sesión de la pestaña (sessionStorage). */
(function (A) {
  var CLAVE = 'cch-acceso', memoria = null;
  A.abierto = function () { if (!A.accesoMd5) return true; var v = memoria; try { v = sessionStorage.getItem(CLAVE) || v; } catch (e) { /* sin almacenamiento */ } return v === A.accesoMd5; };
  A.abrir = function (h) { memoria = h; try { sessionStorage.setItem(CLAVE, h); } catch (e) { /* sin almacenamiento */ } };
  A.cerrar = function () { memoria = null; try { sessionStorage.removeItem(CLAVE); } catch (e) { /* sin almacenamiento */ } };
})(window.APP);
