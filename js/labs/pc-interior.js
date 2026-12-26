/* COMPONENTES POR DENTRO (G51) · anexo A.3: cada pieza de la computadora se separa en capas numeradas y se vuelve a unir.
   Visor y piezas básicas: js/3d/despiece.js. Modelos didácticos: no están a escala entre sí. */
(function () {
  'use strict';
  var raiz = document.getElementById('pc-interior'); if (!raiz || !window.DESPIECE) return;
  var D = DESPIECE, M = D.mat, ME = D.METAL, P;
  function caja(g, w, h, d, c, x, y, z, o) { return D.caja(g, w, h, d, M(c, o), x, y, z); }
  function cil(g, r, h, c, x, y, z, o, eje) { return D.cil(g, r, r, h, M(c, o), x, y, z, eje); }
  function rep(n, f) { for (var i = 0; i < n; i++) f(i, i - (n - 1) / 2); }
  var PCB = '#1F6B45', NEG = '#1E293B', PLATA = '#C7CDD6', ORO = '#C9A227', GRIS = '#64748B';
  function aspas(g, r, y, n) { cil(g, r * 0.32, 0.7, '#334155', 0, y, 0); rep(n, function (i) { var a = i / n * Math.PI * 2, b = caja(g, r * 0.66, 0.1, r * 0.42, '#475569', Math.cos(a) * r * 0.62, y, Math.sin(a) * r * 0.62); b.rotation.set(0.45, -a, 0, 'YXZ'); }); }
  function marco(g, l, y, h) { [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (s) { caja(g, s[0] ? 0.3 : l, h, s[0] ? l : 0.3, NEG, s[0] * l / 2, y, s[1] * l / 2); }); }
  var C = {
    gab: ['Gabinete', { eje: 'x', gap: 3.2, capas: [
      ['Tapa lateral trasera', 'cierra el lado por donde pasan los cables.', function (g) { caja(g, 0.2, 9, 8, '#475569', -2.2, 0, 0); }],
      ['Estructura', 'chasis metálico que sostiene todas las piezas y sirve de tierra.', function (g) { [[4.4, 0], [-4.4, 0]].forEach(function (p) { caja(g, 4, 0.2, 8, '#94A3B8', 0, p[0], 0, ME); }); [-4, 4].forEach(function (z) { [-1.9, 1.9].forEach(function (x) { caja(g, 0.25, 8.8, 0.25, '#94A3B8', x, 0, z, ME); }); }); caja(g, 0.12, 6, 6, '#CBD5E1', -1.7, 1, 0, ME); caja(g, 3.8, 0.15, 7.8, '#94A3B8', 0, -2.4, 0, ME); }],
      ['Tapa lateral', 'se quita para limpiar o cambiar piezas; muchas son de vidrio templado.', function (g) { caja(g, 0.2, 9, 8, '#93C5FD', 2.2, 0, 0, { op: 0.4 }); [-3.6, 3.6].forEach(function (z) { [-4.1, 4.1].forEach(function (y) { cil(g, 0.18, 0.4, PLATA, 2.3, y, z, ME, 'x'); }); }); }]] }],
    mb: ['Tarjeta madre', { gap: 3.2, capas: [
      ['Placa de circuito impreso', 'varias capas de fibra de vidrio y cobre; sus pistas comunican a todos los componentes.', function (g) { caja(g, 10, 0.25, 10, PCB, 0, 0, 0); rep(9, function (i, c) { caja(g, 0.07, 0.03, 8, '#7FB899', c * 0.9, 0.14, 0); }); }],
      ['Zócalo y ranuras', 'aquí se conectan el procesador, la memoria RAM y las tarjetas PCI Express.', function (g) { caja(g, 2.6, 0.4, 2.6, '#E2E8F0', -1, 0.35, -2.2); caja(g, 2, 0.1, 2, ORO, -1, 0.58, -2.2, ME); rep(4, function (i, c) { caja(g, 0.28, 0.5, 5, i % 2 ? '#1D4ED8' : NEG, 3.2 + c * 0.55, 0.4, -2); }); rep(2, function (i) { caja(g, 5.5, 0.5, 0.35, NEG, -1.6, 0.4, 1.6 + i * 1.8); }); }],
      ['Chipset, pila y conectores', 'el chipset coordina las comunicaciones; la pila conserva la hora; los puertos salen a la parte trasera.', function (g) { caja(g, 1.6, 0.5, 1.6, GRIS, 3.2, 0.4, 2.6, ME); cil(g, 0.6, 0.18, PLATA, 1.6, 0.35, 0.6, ME); caja(g, 1.2, 1.3, 4.5, '#94A3B8', -4.4, 0.8, -2, ME); caja(g, 0.6, 0.6, 2.6, NEG, 4.6, 0.45, -1.4); }]] }],
    cpu: ['Procesador', { gap: 2.4, capas: [
      ['Contactos', 'llevan energía y datos entre el procesador y la tarjeta madre.', function (g) { rep(9, function (i, a) { rep(9, function (j, b) { if (Math.abs(a) > 1.2 || Math.abs(b) > 1.2) caja(g, 0.28, 0.08, 0.28, ORO, a * 0.55, -0.3, b * 0.55, ME); }); }); }],
      ['Sustrato', 'placa que une los contactos con el chip.', function (g) { caja(g, 5.6, 0.25, 5.6, PCB, 0, 0, 0); }],
      ['Chip de silicio', 'contiene los núcleos que ejecutan instrucciones y la memoria caché.', function (g) { caja(g, 2.6, 0.2, 2, '#5B7DB1', 0, 0.25, 0, ME); rep(4, function (i, c) { caja(g, 0.5, 0.03, 0.7, '#A5C0E8', c * 0.6, 0.37, -0.5); caja(g, 0.5, 0.03, 0.5, '#7C3AED', c * 0.6, 0.37, 0.45); }); }],
      ['Tapa metálica', 'reparte el calor del chip hacia el disipador.', function (g) { caja(g, 4.6, 0.4, 4.6, PLATA, 0, 0.62, 0, ME); caja(g, 3.8, 0.12, 3.8, '#D8DEE6', 0, 0.86, 0, ME); }]] }],
    pasta: ['Pasta térmica', { gap: 2.4, capas: [
      ['Tapa del procesador', 'parece lisa, pero tiene irregularidades microscópicas.', function (g) { caja(g, 5, 0.6, 5, PLATA, 0, -0.4, 0, ME); }],
      ['Pasta térmica', 'capa delgada que llena los huecos de aire, porque el aire conduce mal el calor.', function (g) { cil(g, 1.9, 0.12, '#9CA3AF', 0, 0, 0); }],
      ['Base del disipador', 'recibe el calor y lo lleva a las aletas.', function (g) { caja(g, 5, 0.6, 5, '#B87333', 0, 0.4, 0, ME); }]] }],
    dis: ['Disipador del procesador', { gap: 3, capas: [
      ['Base', 'toca al procesador a través de la pasta térmica.', function (g) { caja(g, 3, 0.5, 3, '#B87333', 0, -3, 0, ME); }],
      ['Tubos de calor', 'transportan el calor desde la base hasta las aletas.', function (g) { rep(3, function (i, c) { D.tubo(g, [[-2, 2, c * 0.8], [-2, -1.8, c * 0.8], [-1, -2.6, c * 0.8], [1, -2.6, c * 0.8], [2, -1.8, c * 0.8], [2, 2, c * 0.8]], 0.2, M('#B87333', ME)); }); }],
      ['Aletas', 'mucha superficie en contacto con el aire para soltar el calor.', function (g) { rep(12, function (i, c) { caja(g, 5.2, 0.08, 3, PLATA, 0, c * 0.32, 0, ME); }); }],
      ['Ventilador', 'empuja aire fresco entre las aletas.', function (g) { marco(g, 5, 2.8, 0.9); aspas(g, 2.2, 2.8, 7); }]] }],
    ram: ['Memoria RAM', { eje: 'z', gap: 2.6, capas: [
      ['Disipador trasero', 'algunos módulos llevan placas metálicas para repartir el calor.', function (g) { caja(g, 10, 2.4, 0.15, GRIS, 0, 0.4, -0.5, ME); }],
      ['Placa y contactos', 'los contactos dorados entran en la ranura; la muesca evita colocarla al revés.', function (g) { caja(g, 10, 2.6, 0.18, PCB, 0, 0, 0); rep(30, function (i, c) { if (i !== 17) caja(g, 0.22, 0.45, 0.22, ORO, c * 0.32, -1.2, 0, ME); }); }],
      ['Chips de memoria', 'guardan los datos en uso; se borran al apagar el equipo.', function (g) { rep(8, function (i, c) { caja(g, 0.9, 1.3, 0.2, NEG, c * 1.18, 0.3, 0.22); }); }],
      ['Disipador frontal', 'protege los chips y ayuda a enfriarlos.', function (g) { caja(g, 10, 2.4, 0.15, GRIS, 0, 0.4, 0.55, ME); }]] }],
    gpu: ['Tarjeta de video', { gap: 2.8, capas: [
      ['Placa y conector PCI Express', 'se inserta en la tarjeta madre; atrás lleva las salidas de video.', function (g) { caja(g, 11, 0.22, 5, PCB, 0, 0, 0); caja(g, 4.5, 0.16, 0.6, ORO, -1.5, 0, 2.75, ME); caja(g, 0.15, 2, 5.4, PLATA, -5.6, 0.4, 0, ME); }],
      ['Chip gráfico y memoria de video', 'el chip calcula las imágenes; la memoria a su alrededor las guarda.', function (g) { caja(g, 2, 0.3, 2, '#5B7DB1', 0, 0.3, 0, ME); [[-2, -1.2], [-2, 0], [-2, 1.2], [2, -1.2], [2, 0], [2, 1.2]].forEach(function (p) { caja(g, 0.9, 0.2, 0.9, NEG, p[0], 0.25, p[1]); }); }],
      ['Disipador', 'aletas de metal que sacan el calor del chip.', function (g) { rep(24, function (i, c) { caja(g, 0.08, 1.1, 4.6, PLATA, c * 0.42, 1.2, 0, ME); }); }],
      ['Cubierta con ventiladores', 'dirigen el aire hacia el disipador.', function (g) { caja(g, 11, 0.2, 5.2, NEG, 0, 2, 0); [-2.8, 2.8].forEach(function (x) { var q = D.capa(g, [0, 0, 0]); aspas(q, 2.1, 2.4, 9); q.position.x = x; }); }]] }],
    psu: ['Fuente de poder', { gap: 3, capas: [
      ['Caja', 'aísla la parte de alto voltaje. No se abre: puede guardar carga aun desconectada.', function (g) { caja(g, 7, 0.2, 7, NEG, 0, -1.8, 0); [-3.4, 3.4].forEach(function (z) { caja(g, 7, 1.5, 0.2, NEG, 0, -1, z); }); }],
      ['Placa', 'rectifica la corriente alterna del enchufe y la vuelve continua.', function (g) { caja(g, 6.2, 0.2, 6.2, '#8A6D3B', 0, -1.3, 0); }],
      ['Transformador y capacitores', 'reducen el voltaje y suavizan la salida: 12 V, 5 V y 3.3 V.', function (g) { caja(g, 1.8, 1.5, 1.6, ORO, 0, -0.4, 0); cil(g, 0.8, 1.9, '#1D4ED8', -2, -0.2, -1.6); [[1.8, -1.8], [2.3, 0], [1.8, 1.8], [-0.4, 2.2]].forEach(function (p) { cil(g, 0.38, 1.1, '#111827', p[0], -0.6, p[1]); }); [-2.2, -1.4].forEach(function (x) { caja(g, 0.2, 1.6, 2, PLATA, x, -0.4, 1.4, ME); }); }],
      ['Ventilador y tapa', 'saca el aire caliente por la rejilla.', function (g) { marco(g, 6.8, 1.2, 0.5); aspas(g, 2.8, 1.2, 9); }]] }],
    hdd: ['Disco duro', { gap: 2.4, capas: [
      ['Placa controladora', 'recibe los datos por SATA y controla el motor y las cabezas.', function (g) { caja(g, 5, 0.18, 6, PCB, 0, -0.9, 0); caja(g, 1.2, 0.2, 1.2, NEG, 0.8, -1.05, 0); }],
      ['Base y motor', 'el motor hace girar los platos a velocidad constante.', function (g) { caja(g, 6, 0.6, 8.4, '#94A3B8', 0, -0.4, 0, ME); cil(g, 0.7, 0.7, PLATA, 0, 0.1, -1.2, ME); }],
      ['Platos', 'discos con cubierta magnética donde se guardan los datos.', function (g) { [0, 0.4].forEach(function (y) { cil(g, 2.7, 0.08, '#E2E8F0', 0, 0.3 + y, -1.2, { r: 0.1, m: 0.9 }); }); cil(g, 0.6, 0.8, GRIS, 0, 0.5, -1.2, ME); }],
      ['Brazo y cabezas', 'leen y escriben muy cerca del plato, sin tocarlo.', function (g) { cil(g, 0.5, 0.9, GRIS, 1.6, 0.6, 2.6, ME); var b = caja(g, 0.4, 0.12, 3.6, ORO, 1, 0.95, 1, ME); b.rotation.y = 0.35; caja(g, 0.5, 0.15, 0.4, NEG, 0.35, 0.9, -0.7); }],
      ['Tapa', 'sella el interior: el polvo daña los platos.', function (g) { caja(g, 6, 0.2, 8.4, PLATA, 0, 1.5, 0, ME); }]] }],
    ssd: ['SSD SATA', { gap: 2.2, capas: [
      ['Carcasa inferior', 'da el tamaño de 2.5 pulgadas.', function (g) { caja(g, 5, 0.25, 7, NEG, 0, -0.5, 0); }],
      ['Placa y conector SATA', 'une la memoria con el conector de datos y energía.', function (g) { caja(g, 4.4, 0.16, 5, PCB, 0, -0.1, 0.6); caja(g, 3, 0.35, 0.7, '#111827', 0, -0.1, 3.3); }],
      ['Controlador y memoria flash', 'el controlador reparte los datos entre los chips; no hay piezas móviles.', function (g) { caja(g, 1.3, 0.25, 1.3, '#5B7DB1', 0, 0.15, 1.9); [[-1, 0], [1, 0], [-1, -1.4], [1, -1.4]].forEach(function (p) { caja(g, 1.5, 0.25, 1.1, NEG, p[0], 0.15, p[1]); }); }],
      ['Tapa', 'protege la placa.', function (g) { caja(g, 5, 0.2, 7, GRIS, 0, 0.6, 0, ME); }]] }],
    nvme: ['SSD NVMe', { gap: 2, capas: [
      ['Placa M.2 y contactos', 'mide 22 mm × 80 mm y se conecta directo a la tarjeta madre.', function (g) { caja(g, 9, 0.18, 2.5, PCB, 0, 0, 0); rep(14, function (i, c) { if (i !== 10) caja(g, 0.5, 0.2, 0.1, ORO, 4.4, 0, c * 0.17, ME); }); }],
      ['Controlador y memoria flash', 'el controlador se comunica por PCI Express; los chips guardan los datos.', function (g) { caja(g, 1.3, 0.25, 1.4, '#5B7DB1', 2.6, 0.22, 0); [-2.6, 0].forEach(function (x) { caja(g, 1.9, 0.25, 1.8, NEG, x, 0.22, 0); }); }],
      ['Etiqueta o disipador', 'ayuda a repartir el calor.', function (g) { caja(g, 8, 0.12, 2.3, '#CBD5E1', -0.3, 0.45, 0, ME); }]] }],
    fan: ['Ventilador', { gap: 2.4, capas: [
      ['Marco', 'se atornilla al gabinete y dirige el aire.', function (g) { marco(g, 6, 0, 1.2); caja(g, 5.8, 0.15, 0.3, NEG, 0, -0.5, 0); caja(g, 0.3, 0.15, 5.8, NEG, 0, -0.5, 0); cil(g, 0.9, 0.2, NEG, 0, -0.5, 0); }],
      ['Motor', 'sus bobinas crean un campo magnético que hace girar las aspas.', function (g) { rep(4, function (i) { var a = i * Math.PI / 2; cil(g, 0.28, 0.5, '#B87333', Math.cos(a) * 0.45, -0.1, Math.sin(a) * 0.45, ME); }); cil(g, 0.14, 0.9, PLATA, 0, 0, 0, ME); }],
      ['Aspas', 'mueven el aire; dentro del centro llevan un imán.', function (g) { aspas(g, 2.7, 0.3, 9); }]] }],
    cab: ['Cable de datos SATA', { eje: 'x', gap: 3, capas: [
      ['Conector', 'su forma de L evita conectarlo al revés.', function (g) { caja(g, 1.6, 0.9, 3, NEG, -4, 0, 0); caja(g, 0.5, 0.3, 2.2, ORO, -4.9, 0, 0, ME); }],
      ['Conductores', 'siete en total: dos pares de datos y tres tierras.', function (g) { rep(7, function (i, c) { cil(g, 0.13, 6, i % 3 ? '#B87333' : PLATA, -0.2, 0, c * 0.34, ME, 'x'); }); }],
      ['Cubierta', 'aísla y protege los conductores.', function (g) { caja(g, 4.5, 0.6, 2.8, '#C62828', 0.4, 0, 0, { op: 0.6 }); }]] }],
    pan: ['Pantalla de laptop', { eje: 'z', gap: 2.4, capas: [
      ['Tapa', 'protege la pantalla y lleva las bisagras.', function (g) { caja(g, 9, 5.6, 0.25, GRIS, 0, 0, -0.6, ME); }],
      ['Retroiluminación', 'LED que producen luz blanca.', function (g) { caja(g, 8.4, 5, 0.12, '#F8FAFC', 0, 0, -0.25); rep(10, function (i, c) { caja(g, 0.4, 0.15, 0.15, '#FDE68A', c * 0.8, -2.4, -0.15); }); }],
      ['Panel LCD', 'cada pixel deja pasar luz roja, verde y azul en distinta cantidad.', function (g) { ['#EF4444', '#22C55E', '#3B82F6'].forEach(function (c, i) { rep(5, function (j, k) { caja(g, 0.5, 5, 0.08, c, k * 1.65 + (i - 1) * 0.55, 0, 0.05, { op: 0.75 }); }); }); }],
      ['Marco frontal', 'cubre los bordes y aloja la cámara.', function (g) { [2.65, -2.65].forEach(function (y) { caja(g, 9, 0.35, 0.2, NEG, 0, y, 0.4); }); [4.35, -4.35].forEach(function (x) { caja(g, 0.35, 5.6, 0.2, NEG, x, 0, 0.4); }); }]] }],
    bat: ['Batería de laptop', { gap: 2.2, capas: [
      ['Carcasa inferior', 'mantiene las celdas en su lugar.', function (g) { caja(g, 9, 0.2, 3.6, NEG, 0, -0.5, 0); }],
      ['Celdas de litio', 'guardan la energía. Si se inflan, deja de usar el equipo y no las perfores.', function (g) { rep(3, function (i, c) { caja(g, 2.7, 0.6, 2.6, '#94A3B8', c * 2.9, 0, -0.3, ME); }); }],
      ['Circuito de protección', 'evita la sobrecarga y mide la temperatura.', function (g) { caja(g, 8.4, 0.16, 0.5, PCB, 0, 0.1, 1.35); caja(g, 1.2, 0.35, 0.4, '#111827', 2.8, 0.2, 1.6); }],
      ['Cubierta', 'aísla las celdas.', function (g) { caja(g, 9, 0.15, 3.6, GRIS, 0, 0.55, 0); }]] }]
  };
  var IGUAL = { mbL: 'mb', cpuL: 'cpu', disL: 'dis', ramL: 'ram', fanL: 'fan', hddL: 'hdd', cabL: 'cab' };
  var L = document.createElement('div'), V = document.createElement('div'); L.className = 'pb-comps'; L.setAttribute('role', 'group'); L.setAttribute('aria-label', 'Componente'); raiz.appendChild(L); raiz.appendChild(V);
  L.innerHTML = Object.keys(C).map(function (k) { return '<button type="button" data-in="' + k + '" aria-pressed="false">' + C[k][0] + '</button>'; }).join('');
  P = D.panel(V); raiz.classList.add('pb-raiz');
  function ver(k, abrir) { [].forEach.call(L.children, function (b) { b.setAttribute('aria-pressed', b.dataset.in === k); }); return P.pon(function () { return D.modelo(C[k][1]); }, abrir); }
  L.addEventListener('click', function (e) { var b = e.target.closest('[data-in]'); if (b) ver(b.dataset.in, true); });
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-interior]'); if (!b) return; ver(b.dataset.interior, true); raiz.scrollIntoView({ behavior: 'smooth', block: 'start' }); var q = L.querySelector('[data-in="' + b.dataset.interior + '"]'); if (q) q.focus({ preventScroll: true }); });
  window.PCINT = { C: C, ver: ver, P: P, de: function (info) { var k = IGUAL[info] || info; return C[k] ? k : null; } };
  ver('cpu', false);
})();
