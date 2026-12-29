/* LABORATORIOS · Cibernética y Computación I · Unidad 3 (temáticas 3.1 a 3.12).
   Metodología, algoritmos, diagramas de flujo, pseudocódigo (PSeInt) y Java de consola.
   Incluye un evaluador de expresiones de Java (tipos int, long, double, boolean y String) que reproduce
   la precedencia, la división entera, la concatenación y el cortocircuito descritos en la JLS. */
(function () {
  'use strict';
  var X = window.MX, C = window.CIB, $ = X.$, $$ = X.$$, el = X.el, esc = X.esc, R = X.R, M = X.M, MD = X.MD;
  var banco = function (gens) { X.banco('#banco-ejercicios', gens, { color: '#7B3FA0' }); };
  var code = function (s) { return '<code>' + esc(s) + '</code>'; };
  /* número como lo muestra PSeInt en casos sencillos (enteros sin punto) */
  var ps = function (x) { return Number.isInteger(x) ? String(x) : String(Math.round(x * 1e6) / 1e6); };
  var num = function (s) { var v = parseFloat(String(s).replace(',', '.')); return isFinite(v) ? v : NaN; };
  function marcarRuta(svg, ids) { $$('.fl-n', svg).forEach(function (g) { g.classList.toggle('fl-on', ids.indexOf(g.getAttribute('data-id')) >= 0); }); }
  function trazaFlujo(op, svgSel, nodos) {
    var svg = $(svgSel); if (svg) C.flujo(svg, nodos);
    op.alPaso = function (t, i) { if (svg) C.flujoMarca(svg, i < 0 || !t ? null : t.pasos[i].nodo); };
    return C.traza(op);
  }

  /* =====================================================================
     EVALUADOR DE EXPRESIONES DE JAVA (paso a paso)
     ===================================================================== */
  var J = window.EVJ;

  /* reto de traducción: expresión del alumnado probada con varios valores */
  function reto(op) {
    var i = 0, box = $(op.reto), inp = $(op.input), msg = $(op.msg), tab = $(op.tabla);
    function poner() { var r = op.lista[i]; box.innerHTML = '<p class="mb-1"><b>Reto ' + (i + 1) + ' de ' + op.lista.length + ':</b> ' + r.t + '</p><p class="mx-nota">Variables: ' + Object.keys(r.pruebas[0]).map(function (k) { return '<code>' + k + '</code> (' + r.tipos[k] + ')'; }).join(', ') + '</p>'; inp.value = ''; msg.className = 'lab-msg'; msg.textContent = ''; tab.innerHTML = ''; }
    $(op.form).addEventListener('submit', function (e) {
      e.preventDefault(); var r = op.lista[i], filas = [], bien = 0;
      try {
        r.pruebas.forEach(function (pr) {
          var E = {}; Object.keys(pr).forEach(function (k) { E[k] = { v: pr[k], ty: r.tipos[k] }; });
          var tu = J.valor(inp.value, E), ok = J.valor(r.ok, E), igual = op.comparar(tu, ok);
          if (igual) bien++;
          filas.push([Object.keys(pr).map(function (k) { return k + ' = ' + J.fmt(pr[k], r.tipos[k]); }).join(', '), code(J.fmt(tu.v, tu.ty)), code(J.fmt(ok.v, ok.ty)), igual ? '✔' : '✘']);
        });
      } catch (x) { X.aviso(msg, x.message); return; }
      tab.innerHTML = X.htable(['Prueba', 'Tu expresión', 'Esperado', ''], filas);
      if (bien === r.pruebas.length) X.okMsg(msg, '¡Correcto en las ' + bien + ' pruebas! Una respuesta posible: ' + r.ok); else X.aviso(msg, 'Coincide en ' + bien + ' de ' + r.pruebas.length + ' pruebas. ' + (r.pista || ''));
    });
    $(op.otro).addEventListener('click', function () { i = (i + 1) % op.lista.length; poner(); });
    poner();
  }

  /* ================= 3.1 El problema ================= */
  C.pagina('CIB1-U3-T01', function () {
    var P = {
      area: { n: 'Área de un terreno rectangular', amb: 'medición de terrenos', ent: ['largo (m)', 'ancho (m)'], pro: 'A = largo × ancho', sal: ['área (m²)'], det: 1, est: 'secuencial', por: 'Se leen dos datos, se hace un cálculo y se muestra el resultado, sin decisiones ni repeticiones.' },
      aprueba: { n: '¿Aprueba el alumno?', amb: 'escuela', ent: ['calificación final'], pro: '¿calificación ≥ 6?', sal: ['«Aprobado» o «No aprobado»'], det: 1, est: 'condicional', por: 'La salida depende de que se cumpla una condición.' },
      ventas: { n: 'Total de ventas del mes', amb: 'tienda', ent: ['número de ventas n', 'importe de cada venta'], pro: 'sumar los n importes', sal: ['total del mes'], det: 1, est: 'cíclico', por: 'El paso «leer un importe y sumarlo» se repite n veces.' },
      dado: { n: 'Juego de dados', amb: 'juego de mesa', ent: ['orden de lanzar'], pro: 'número al azar de 1 a 6', sal: ['cara obtenida'], det: 0, est: 'secuencial', por: 'Un lanzamiento es un paso; si se lanzara varias veces sería cíclico.' },
      lluvia: { n: '¿Lloverá mañana?', amb: 'meteorología', ent: ['humedad', 'presión', 'temperatura', 'registros históricos'], pro: 'modelo estadístico del clima', sal: ['probabilidad de lluvia (%)'], det: 0, est: 'condicional y cíclico (el modelo compara y repite cálculos)', por: 'El pronóstico combina decisiones y muchas repeticiones de cálculo.' },
      pasaje: { n: 'Cobro de pasaje con descuento', amb: 'transporte', ent: ['tarifa', '¿es estudiante?'], pro: 'si es estudiante, aplicar descuento', sal: ['monto a cobrar'], det: 1, est: 'condicional', por: 'Hay dos caminos según la credencial.' }
    };
    X.ejemplo({
      raiz: '#ej-eps', id: 'CIB1-U3-T01-eps', propuesta: { p: 'area' },
      preparar: function (d) { return P[d.p] || P.area; },
      resumen: function (p) { return '<b>' + esc(p.n) + '</b> · ' + (p.det ? 'determinístico' : 'probabilístico') + ' · ' + p.est; },
      pasos: function (p) { return [['Entradas', p.ent.map(esc).join(', ') + '.'], ['Proceso', esc(p.pro) + '.'], ['Salida', p.sal.map(esc).join(', ') + '.'], ['¿Determinístico o probabilístico?', p.det ? '<b>Determinístico:</b> con los mismos datos siempre da el mismo resultado.' : '<b>Probabilístico:</b> interviene el azar o la incertidumbre; el resultado puede variar.'], ['Estructura de la solución', '<b>' + esc(p.est) + '</b>. ' + esc(p.por)]]; },
      dibujar: function (p, i, raiz) { C.sistemaSVG($('svg', raiz), { id: 'eps', ambiente: p.amb, entradas: p.ent, proceso: p.pro, salidas: p.sal }); }
    });

    /* ----- Computadora de Von Neumann (1945): entrada, memoria, unidad de control, ALU y salida ----- */
    var VN = {
      area: { n: 'Área de un triángulo', ins: ['MULT b,h → t', 'DIV t,2 → A', 'MOSTRAR A'], dat: ['b', 'h', 't', 'A'], st: [
        { u: 'E', bus: 'EM', tok: '6, 4', set: { b: 6, h: 4 }, t: ['Entrada', 'La persona escribe la base b = 6 y la altura h = 4. La <b>unidad de entrada</b> (teclado) los lleva a la <b>memoria</b>.'] },
        { u: 'M', pc: 0, t: ['Programa almacenado', 'La memoria guarda también las <b>instrucciones</b> del programa: multiplicar, dividir y mostrar. Datos e instrucciones viven en la misma memoria.'] },
        { u: 'UC', bus: 'MU', tok: 'MULT', pc: 1, ir: 0, t: ['La unidad de control busca', 'La <b>unidad de control</b> trae la instrucción 0 (MULT b,h → t) desde la memoria y la interpreta: hay que multiplicar b por h.'] },
        { u: 'ALU', bus: 'MA', tok: '6, 4', ir: 0, alu: '6 × 4 = 24', t: ['La ALU calcula', 'Por orden de la unidad de control, los datos 6 y 4 viajan a la <b>ALU</b>, que hace la operación: 6 × 4 = 24.'] },
        { u: 'M', bus: 'AM', tok: '24', ir: 0, set: { t: 24 }, alu: '6 × 4 = 24', t: ['Se guarda el resultado parcial', 'El 24 regresa a la memoria y se guarda en t.'] },
        { u: 'ALU', bus: 'MA', tok: '24, 2', pc: 2, ir: 1, alu: '24 ÷ 2 = 12', t: ['Siguiente instrucción', 'La unidad de control trae DIV t,2 → A; la ALU divide 24 ÷ 2 = 12.'] },
        { u: 'M', bus: 'AM', tok: '12', ir: 1, set: { A: 12 }, alu: '24 ÷ 2 = 12', t: ['Se guarda el área', 'El 12 se guarda en A.'] },
        { u: 'S', bus: 'MS', tok: '12', pc: 3, ir: 2, scr: 'A = 12', t: ['Salida', 'La instrucción MOSTRAR A envía el dato a la <b>unidad de salida</b> (pantalla): <b>A = 12</b>. Entrada (b, h) → Proceso (CPU y memoria) → Salida (A).'] }] },
      aprueba: { n: '¿Aprueba el alumno?', ins: ['CMP cal ≥ 6', 'SI V: MOSTRAR «Aprobado»', 'SI F: MOSTRAR «No aprobado»'], dat: ['cal'], st: [
        { u: 'E', bus: 'EM', tok: '7.5', set: { cal: 7.5 }, t: ['Entrada', 'Se teclea la calificación final 7.5; la unidad de entrada la guarda en la memoria como cal.'] },
        { u: 'M', pc: 0, t: ['Programa almacenado', 'En la memoria están las instrucciones: comparar y, según el resultado, mostrar un mensaje u otro.'] },
        { u: 'UC', bus: 'MU', tok: 'CMP', pc: 1, ir: 0, t: ['La unidad de control busca', 'La unidad de control trae la instrucción CMP cal ≥ 6: hay que <b>comparar</b>.'] },
        { u: 'ALU', bus: 'MA', tok: '7.5, 6', ir: 0, alu: '7.5 ≥ 6 → V', t: ['La ALU compara', 'La ALU no solo calcula: también <b>compara</b>. 7.5 ≥ 6 es verdadero (V).'] },
        { u: 'UC', bus: 'AU', tok: 'V', pc: 2, ir: 1, alu: '7.5 ≥ 6 → V', t: ['La unidad de control decide', 'La ALU avisa que la condición es verdadera; la unidad de control salta a la instrucción «Aprobado» y omite la otra. Por eso el problema es <b>condicional</b>.'] },
        { u: 'S', bus: 'MS', tok: 'Aprobado', ir: 1, scr: 'Aprobado', t: ['Salida', 'La pantalla muestra <b>Aprobado</b>. Si la calificación fuera 5, la ALU daría F y la salida sería «No aprobado».'] }] },
      ventas: { n: 'Total de 3 ventas', ins: ['SUMAR v1,v2 → T', 'SUMAR T,v3 → T', 'MOSTRAR T'], dat: ['v1', 'v2', 'v3', 'T'], st: [
        { u: 'E', bus: 'EM', tok: '120, 85, 240', set: { v1: 120, v2: 85, v3: 240 }, t: ['Entrada', 'Se capturan las tres ventas: 120, 85 y 240. Quedan en la memoria como v1, v2 y v3.'] },
        { u: 'M', pc: 0, t: ['Programa almacenado', 'Las instrucciones también están en la memoria: sumar, volver a sumar y mostrar.'] },
        { u: 'UC', bus: 'MU', tok: 'SUMAR', pc: 1, ir: 0, t: ['La unidad de control busca', 'Trae la instrucción SUMAR v1,v2 → T.'] },
        { u: 'ALU', bus: 'MA', tok: '120, 85', ir: 0, alu: '120 + 85 = 205', t: ['La ALU suma', 'La ALU calcula 120 + 85 = 205.'] },
        { u: 'M', bus: 'AM', tok: '205', ir: 0, set: { T: 205 }, alu: '120 + 85 = 205', t: ['Se guarda el acumulado', 'El 205 se guarda en T (el total acumulado).'] },
        { u: 'UC', bus: 'MU', tok: 'SUMAR', pc: 2, ir: 1, alu: '120 + 85 = 205', t: ['Se repite la suma', 'La unidad de control trae SUMAR T,v3 → T: el mismo paso «sumar una venta al total» se <b>repite</b> (estructura cíclica).'] },
        { u: 'ALU', bus: 'MA', tok: '205, 240', ir: 1, alu: '205 + 240 = 445', t: ['La ALU suma otra vez', '205 + 240 = 445.'] },
        { u: 'M', bus: 'AM', tok: '445', ir: 1, set: { T: 445 }, alu: '205 + 240 = 445', t: ['Se actualiza el total', 'T ahora vale 445.'] },
        { u: 'S', bus: 'MS', tok: '445', pc: 3, ir: 2, scr: 'Total = 445', t: ['Salida', 'MOSTRAR T: la pantalla muestra <b>Total = 445</b>.'] }] }
    };
    var VC = { E: '#1565C0', M: '#00838F', UC: '#7B3FA0', ALU: '#EF6C00', S: '#2E7D32' };
    var VBUS = { EM: 'M140 205 H158 V320 H175', MS: 'M545 320 H562 V190 H580', MU: 'M262 222 V170', MA: 'M420 222 V170', AM: 'M492 170 V222', AU: 'M378 140 H347' };
    var VBC = { EM: 'E', MS: 'S', MU: 'UC', MA: 'ALU', AM: 'M', AU: 'UC' };
    function vnSVG(svg, p, i) {
      X.clear(svg);
      var s = i >= 0 ? p.st[i] : {}, mem = {}, txt = function (x, y, t, o) { o = o || {}; return el('text', Object.assign({ x: x, y: y, 'text-anchor': 'middle', 'font-size': 13, fill: '#0F172A', text: t }, o), svg); };
      var pc = 0; for (var k = 0; k <= i; k++) { Object.assign(mem, p.st[k].set || {}); if (p.st[k].pc != null) pc = p.st[k].pc; }
      var caja = function (u, x, y, w, h, tit, fondo) { var on = s.u === u; el('rect', { x: x, y: y, width: w, height: h, rx: 12, fill: on ? fondo : '#FFFFFF', stroke: VC[u], 'stroke-width': on ? 4 : 2 }, svg); txt(x + w / 2, y + 20, tit, { 'font-weight': 700, fill: VC[u] }); };
      /* bandas E · P · S */
      [[20, 140, 'E · Entrada', VC.E], [175, 545, 'P · Proceso (CPU + memoria)', VC.UC], [580, 700, 'S · Salida', VC.S]].forEach(function (b) { el('rect', { x: b[0], y: 0, width: b[1] - b[0], height: 4, fill: b[3] }, svg); });
      txt(80, 120, 'E', { 'font-size': 30, 'font-weight': 800, fill: VC.E, opacity: .35 }); txt(640, 120, 'S', { 'font-size': 30, 'font-weight': 800, fill: VC.S, opacity: .35 });
      /* buses */
      Object.keys(VBUS).forEach(function (b) { el('path', { d: VBUS[b], fill: 'none', stroke: s.bus === b ? VC[VBC[b]] : '#CBD5E1', 'stroke-width': s.bus === b ? 7 : 5, 'stroke-linecap': 'round', opacity: s.bus === b ? 1 : .8 }, svg); });
      /* CPU */
      el('rect', { x: 175, y: 14, width: 370, height: 160, rx: 14, fill: '#F8F5FC', stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }, svg);
      txt(360, 30, 'CPU (procesador) · P', { 'font-size': 12, fill: '#475569', 'font-weight': 700 });
      caja('UC', 188, 40, 160, 126, 'Unidad de control', '#F3E8FA');
      txt(268, 82, 'Instrucción actual:', { 'font-size': 12, fill: '#475569' });
      txt(268, 104, s.ir >= 0 ? p.ins[s.ir] : '—', { 'font-size': 12.5, 'font-weight': 700, 'font-family': 'Consolas,monospace' });
      txt(268, 140, 'Siguiente instrucción: ' + pc, { 'font-size': 12, fill: '#475569' });
      caja('ALU', 378, 40, 155, 126, 'ALU', '#FFF1E0');
      el('path', { d: 'M410 64 H500 L486 100 H466 L455 88 L444 100 H424 Z', fill: s.u === 'ALU' ? '#FFE0B2' : '#F8FAFC', stroke: VC.ALU, 'stroke-width': 1.5 }, svg);
      txt(455.5, 82, '+ − × ÷ ≥', { 'font-size': 11, fill: VC.ALU });
      txt(455.5, 128, s.alu || 'calcula y compara', { 'font-size': s.alu ? 15 : 12, 'font-weight': s.alu ? 800 : 400, fill: s.alu ? '#C62828' : '#64748B' });
      txt(363, 128, '⇄', { 'font-size': 14, fill: '#94A3B8' });
      /* memoria */
      caja('M', 175, 222, 370, 160, 'Memoria (programa y datos)', '#E0F4F6');
      p.ins.forEach(function (t, j) { var x = 187 + j * 117, on = s.ir === j; el('rect', { x: x, y: 252, width: 111, height: 50, rx: 6, fill: on ? '#EDE7F6' : '#F8FAFC', stroke: on ? VC.UC : '#CBD5E1', 'stroke-width': on ? 2.5 : 1 }, svg); txt(x + 8, 266, String(j), { 'font-size': 10, fill: '#64748B', 'text-anchor': 'start' }); txt(x + 55.5, 288, t, { 'font-size': t.length > 16 ? 9.5 : 11, 'font-family': 'Consolas,monospace', 'font-weight': 700, fill: '#4A148C' }); });
      p.dat.forEach(function (d, j) { var x = 187 + j * 88, nuevo = s.set && d in s.set; el('rect', { x: x, y: 312, width: 82, height: 54, rx: 6, fill: nuevo ? '#FFF3C4' : '#F8FAFC', stroke: nuevo ? '#C9A227' : '#CBD5E1', 'stroke-width': nuevo ? 2.5 : 1 }, svg); txt(x + 41, 330, d, { 'font-size': 12, fill: '#00838F', 'font-weight': 700 }); txt(x + 41, 354, d in mem ? String(mem[d]) : '·', { 'font-size': 15, 'font-weight': 800, 'font-family': 'Consolas,monospace' }); });
      /* entrada: teclado */
      caja('E', 20, 140, 120, 130, 'Entrada', '#E3F0FB');
      el('rect', { x: 32, y: 196, width: 96, height: 44, rx: 6, fill: '#F1F5F9', stroke: '#475569' }, svg);
      for (var f = 0; f < 3; f++) for (var c = 0; c < 6; c++) el('rect', { x: 37 + c * 15, y: 200 + f * 12, width: 12, height: 9, rx: 2, fill: s.u === 'E' && (f + c) % 3 === 0 ? '#90CAF9' : '#CBD5E1' }, svg);
      txt(80, 260, 'teclado', { 'font-size': 11, fill: '#475569' });
      /* salida: monitor */
      caja('S', 580, 140, 120, 130, 'Salida', '#E6F4EA');
      el('rect', { x: 592, y: 170, width: 96, height: 60, rx: 5, fill: '#0F172A' }, svg);
      txt(640, 206, s.scr || '_', { 'font-size': s.scr && s.scr.length > 8 ? 12 : 15, 'font-weight': 800, fill: '#A5D6A7', 'font-family': 'Consolas,monospace' });
      el('rect', { x: 628, y: 232, width: 24, height: 8, fill: '#475569' }, svg); el('rect', { x: 614, y: 240, width: 52, height: 6, rx: 3, fill: '#475569' }, svg);
      txt(640, 262, 'pantalla', { 'font-size': 11, fill: '#475569' });
      /* ficha de datos que viaja por el bus activo */
      if (s.bus) {
        var col = VC[VBC[s.bus]], w = Math.max(34, s.tok.length * 8 + 14), g = el('g', {}, svg);
        el('rect', { x: -w / 2, y: -12, width: w, height: 24, rx: 12, fill: col, stroke: '#fff', 'stroke-width': 2 }, g);
        el('text', { x: 0, y: 5, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 800, fill: '#fff', text: s.tok }, g);
        if (Util.reduceMotion) { var pa = el('path', { d: VBUS[s.bus], fill: 'none' }, svg), q = pa.getPointAtLength(pa.getTotalLength()); g.setAttribute('transform', 'translate(' + q.x + ' ' + q.y + ')'); pa.remove(); }
        else el('animateMotion', { dur: '1.8s', repeatCount: 'indefinite', path: VBUS[s.bus], calcMode: 'linear' }, g);
      }
    }
    C.ejDatos({ raiz: '#ej-vn', id: 'CIB1-U3-T01-vn', campo: 'p', propuesta: 'area', color: '#7B3FA0',
      datos: Object.keys(VN).reduce(function (o, k) { var p = VN[k]; p.pasos = p.st.map(function (s) { return s.t; }); o[k] = p; return o; }, {}),
      dibujar: function (p, i, raiz) { vnSVG($('svg', raiz), p, i); } });
    $$('[data-azar]').forEach(function (b) {
      b.addEventListener('click', function () {
        var det = b.dataset.azar === 'det', L = [];
        for (var k = 0; k < 5; k++) L.push(det ? 4 * 3 : R.int(1, 6));
        $(det ? '#azar-det' : '#azar-pro').innerHTML = L.map(function (v) { return '<span class="grupo-chip">' + v + '</span>'; }).join(' ') + '<br><span class="mx-nota">' + (det ? 'Siempre 12: el resultado está determinado por los datos.' : 'Resultados distintos con la misma acción: hay azar.') + '</span>';
      });
    });
    var gT = C.preg([
      { p: 'Calcular el IVA de un precio con una tasa fija es un problema…', ok: 'determinístico', no: ['probabilístico', 'imposible de resolver', 'cíclico necesariamente'], r: 'Con el mismo precio siempre se obtiene el mismo IVA.' },
      { p: 'Estimar cuántos clientes llegarán mañana a una tienda es un problema…', ok: 'probabilístico', no: ['determinístico', 'secuencial sin entradas', 'sin salida'], r: 'La llegada de clientes tiene incertidumbre.' },
      { p: 'Elegir el precio de un boleto según si la persona es menor de edad es un problema…', ok: 'condicional', no: ['cíclico', 'secuencial', 'probabilístico'], r: 'Hay una decisión que separa dos caminos.' },
      { p: 'Calcular el promedio de las 40 calificaciones de un grupo es un problema…', ok: 'cíclico', no: ['condicional', 'probabilístico', 'sin proceso'], r: 'Leer y sumar una calificación se repite 40 veces.' },
      { p: 'Convertir una temperatura de °C a °F con F = 9C/5 + 32 es un problema…', ok: 'secuencial', no: ['cíclico', 'condicional', 'probabilístico'], r: 'Leer, calcular y mostrar, en ese orden.' },
      { p: 'Simular el lanzamiento de una moneda es un problema…', ok: 'probabilístico', no: ['determinístico', 'condicional', 'cíclico necesariamente'], r: 'El resultado (águila o sol) depende del azar.' }
    ], 'tipo de problema');
    var gE = C.preg([
      { p: 'En «calcular el área de un círculo de radio r», el radio es…', ok: 'una entrada', no: ['el proceso', 'la salida', 'el ambiente'], r: 'Es un dato que se necesita para resolver.' },
      { p: 'En «obtener el total a pagar con descuento», el total a pagar es…', ok: 'la salida', no: ['una entrada', 'el proceso', 'una restricción'], r: 'Es el resultado que se busca.' },
      { p: 'En «ordenar alfabéticamente una lista de nombres», comparar y reacomodar los nombres es…', ok: 'el proceso', no: ['la entrada', 'la salida', 'el ambiente'], r: 'Es la transformación de la entrada en la salida.' },
      { p: 'Según Pólya, lo que se busca en un problema se llama…', ok: 'incógnita', no: ['dato', 'condición', 'algoritmo'], r: 'Incógnita = lo que se busca; datos = lo que se conoce; condición = la relación entre ambos.' }
    ], 'EPS');
    var gD = function () { var l = R.int(5, 40), a = R.int(3, 25); return { enun: 'Un terreno mide ' + l + ' m de largo y ' + a + ' m de ancho. Identifica la salida del problema y calcúlala.', campos: [{ et: 'Área (m²)', v: l * a }], resp: [['Entradas', 'largo = ' + l + ' m, ancho = ' + a + ' m'], ['Proceso', MD('A=' + l + '\\times ' + a)], ['Salida', 'A = ' + (l * a) + ' m²']], tag: 'EPS' }; };
    banco([gT, gE, gD]);
  });

  /* ================= 3.2 Metodología ================= */
  C.pagina('CIB1-U3-T02', function () {
    var E = ['Planteamiento', 'Análisis', 'Diseño', 'Algoritmo', 'Representación', 'Prueba de escritorio'];
    var mini = $('#etapas-mini'); mini.innerHTML = E.map(function (e, k) { return '<span data-k="' + k + '">' + (k + 1) + '. ' + e + '</span>'; }).join('');
    var P = {
      tri: { pl: 'Calcular el área de un triángulo conociendo su base y su altura.', ent: 'base y altura (reales positivos)', sal: 'área', rel: 'A=\\dfrac{b\\,h}{2}', res: 'b > 0 y h > 0', dis: 'Problema <b>secuencial</b>: leer, calcular, mostrar.', alg: ['Inicio.', 'Leer la base.', 'Leer la altura.', 'Calcular área = base × altura ÷ 2.', 'Mostrar el área.', 'Fin.'],
        ps: 'Algoritmo Triangulo\n\tDefinir b, h, a Como Real\n\tLeer b, h\n\ta <- b * h / 2\n\tEscribir "Área = ", a\nFinAlgoritmo', fl: [{ t: 'ini' }, { t: 'ent', x: 'Leer b, h' }, { t: 'pro', x: 'a <- b * h / 2' }, { t: 'sal', x: 'Escribir a' }, { t: 'fin' }],
        pr: [['b = 6, h = 4', ['b', 'h', 'a'], [['6', '4', '—'], ['6', '4', '12']], 'Área = 12']] },
      prom: { pl: 'Obtener el promedio de tres calificaciones de un alumno.', ent: 'c1, c2, c3 (de 0 a 10)', sal: 'promedio', rel: 'p=\\dfrac{c_1+c_2+c_3}{3}', res: '0 ≤ c ≤ 10', dis: 'Problema <b>secuencial</b>: sumar y dividir entre 3.', alg: ['Inicio.', 'Leer c1, c2, c3.', 'Calcular p = (c1 + c2 + c3) ÷ 3.', 'Mostrar p.', 'Fin.'],
        ps: 'Algoritmo Promedio3\n\tDefinir c1, c2, c3, p Como Real\n\tLeer c1, c2, c3\n\tp <- (c1 + c2 + c3) / 3\n\tEscribir "Promedio = ", p\nFinAlgoritmo', fl: [{ t: 'ini' }, { t: 'ent', x: 'Leer c1, c2, c3' }, { t: 'pro', x: 'p <- (c1+c2+c3)/3' }, { t: 'sal', x: 'Escribir p' }, { t: 'fin' }],
        pr: [['8, 9 y 7', ['c1', 'c2', 'c3', 'p'], [['8', '9', '7', '—'], ['8', '9', '7', '8']], 'Promedio = 8']] },
      temp: { pl: 'Convertir una temperatura de grados Celsius a grados Fahrenheit.', ent: 'temperatura C en °C', sal: 'temperatura F en °F', rel: 'F=\\dfrac{9}{5}\\,C+32', res: 'cualquier real (≥ −273.15 °C)', dis: 'Problema <b>secuencial</b>: una fórmula.', alg: ['Inicio.', 'Leer C.', 'Calcular F = 9 ÷ 5 × C + 32.', 'Mostrar F.', 'Fin.'],
        ps: 'Algoritmo Temperatura\n\tDefinir c, f Como Real\n\tLeer c\n\tf <- 9 / 5 * c + 32\n\tEscribir "F = ", f\nFinAlgoritmo', fl: [{ t: 'ini' }, { t: 'ent', x: 'Leer c' }, { t: 'pro', x: 'f <- 9/5 * c + 32' }, { t: 'sal', x: 'Escribir f' }, { t: 'fin' }],
        pr: [['C = 25', ['c', 'f'], [['25', '—'], ['25', '77']], 'F = 77'], ['C = 100', ['c', 'f'], [['100', '—'], ['100', '212']], 'F = 212']] }
    };
    var svg = $('#fl-metodo');
    X.ejemplo({
      raiz: '#ej-metodo', id: 'CIB1-U3-T02-met', propuesta: { p: 'tri' },
      preparar: function (d) { return P[d.p] || P.tri; },
      resumen: function (p) { return esc(p.pl); },
      pasos: function (p) {
        return [
          ['1. Planteamiento', esc(p.pl)],
          ['2. Análisis', '<b>Entradas:</b> ' + esc(p.ent) + '<br><b>Salida:</b> ' + esc(p.sal) + '<br><b>Relación:</b> ' + MD(p.rel) + '<b>Restricción:</b> ' + esc(p.res)],
          ['3. Diseño', p.dis],
          ['4. Algoritmo', '<ol class="mb-0">' + p.alg.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>'],
          ['5. Representación', 'Pseudocódigo (PSeInt):' + C.pre(p.ps) + 'El diagrama de flujo aparece abajo.'],
          ['6. Prueba de escritorio', p.pr.map(function (t) { return '<p class="mb-1">Datos: ' + t[0] + '</p>' + X.htable(t[1], t[2]) + '<p class="mb-2">Pantalla: <code>' + esc(t[3]) + '</code> ✔ coincide con el valor esperado.</p>'; }).join('')]
        ];
      },
      dibujar: function (p, i) { $$('span', mini).forEach(function (s) { s.classList.toggle('on', +s.dataset.k === i); s.classList.toggle('ok', +s.dataset.k < i || i < 0); }); svg.toggleAttribute('hidden', i >= 0 && i < 4); C.flujo(svg, p.fl); }
    });
    /* actividad: ordenar las etapas */
    var ch = $('#orden-chips'), res = $('#orden-res'), msg = $('#orden-msg'), sig = 0;
    function revolver() { sig = 0; res.innerHTML = ''; msg.className = 'lab-msg'; msg.textContent = ''; ch.innerHTML = R.shuffle(E.map(function (e, k) { return k; })).map(function (k) { return '<button type="button" class="chipx" data-k="' + k + '">' + E[k] + '</button>'; }).join(''); }
    ch.addEventListener('click', function (e) {
      var b = e.target.closest('[data-k]'); if (!b || b.disabled) return;
      if (+b.dataset.k === sig) { b.disabled = true; b.classList.add('on'); res.insertAdjacentHTML('beforeend', '<li>' + E[sig] + '</li>'); sig++; if (sig === E.length) X.okMsg(msg, '¡Orden correcto! Así se avanza del problema a una solución comprobada.'); else { msg.className = 'lab-msg'; msg.textContent = ''; } }
      else X.aviso(msg, '«' + E[+b.dataset.k] + '» todavía no va. ¿Qué etapa sigue después de ' + (sig ? '«' + E[sig - 1] + '»' : 'empezar') + '?');
    });
    $('#orden-otra').addEventListener('click', revolver); revolver();
    var gQ = C.preg([
      { p: '¿En qué etapa se identifican las entradas, las salidas y la fórmula que las relaciona?', ok: 'Análisis del problema', no: ['Planteamiento del problema', 'Prueba de escritorio', 'Representación'], r: 'El análisis descompone el problema en datos, resultados y relaciones.' },
      { p: '¿En qué etapa se ejecuta el algoritmo a mano con datos cuyo resultado se conoce?', ok: 'Prueba de escritorio', no: ['Diseño de la solución', 'Análisis del problema', 'Planteamiento'], r: 'Sirve para encontrar errores de lógica antes de programar.' },
      { p: '¿Qué etapa produce el pseudocódigo y el diagrama de flujo?', ok: 'Representación del algoritmo', no: ['Planteamiento', 'Análisis', 'Prueba de escritorio'], r: 'Se representa el algoritmo ya elaborado.' },
      { p: '«Examinar la solución obtenida» es la cuarta fase de Pólya; en la metodología corresponde a…', ok: 'la prueba de escritorio', no: ['el planteamiento', 'el diseño', 'el análisis'], r: 'Ambas verifican que el resultado sea correcto.' },
      { p: '¿Qué etapa va inmediatamente después del análisis?', ok: 'Diseño de la solución', no: ['Prueba de escritorio', 'Planteamiento', 'Representación'], r: 'Orden: planteamiento, análisis, diseño, algoritmo, representación, prueba.' }
    ], 'etapas');
    var gP = function () { var c = [R.int(5, 10), R.int(5, 10), R.int(5, 10)], s = c[0] + c[1] + c[2]; return { enun: 'Prueba de escritorio del algoritmo «promedio de tres calificaciones» con ' + c.join(', ') + '. ¿Qué valor muestra?', campos: [{ et: 'p =', v: s / 3, tol: 0.01 }], resp: [['Suma', M(c.join('+') + '=' + s)], ['División', MD('p=\\dfrac{' + s + '}{3}=' + X.fmt(s / 3, 4))]], tag: 'prueba' }; };
    banco([gQ, gP]);
  });

  /* ================= 3.3 Algoritmo, diagrama y pseudocódigo ================= */
  C.pagina('CIB1-U3-T03', function () {
    var FL = [{ t: 'ini', id: 'i' }, { t: 'sal', x: 'Escribir "Base:"', id: 's1' }, { t: 'ent', x: 'Leer base', id: 'l1' }, { t: 'sal', x: 'Escribir "Altura:"', id: 's2' }, { t: 'ent', x: 'Leer altura', id: 'l2' }, { t: 'pro', x: 'area <- base*altura/2', id: 'p' }, { t: 'sal', x: 'Escribir "Área = ", area', id: 's3' }, { t: 'fin', id: 'f' }];
    trazaFlujo({
      raiz: '#ej-tri', id: 'CIB1-U3-T03-tri', propuesta: { base: '6', altura: '4' },
      validar: function (d) { return num(d.base) > 0 && num(d.altura) > 0 ? null : 'La base y la altura deben ser números positivos.'; },
      programa: function (d) {
        var t = new C.Traza(), b = num(d.base), h = num(d.altura);
        t.l(1, 'Inicio del algoritmo.', 'i');
        t.set('base', '—'); t.set('altura', '—'); t.set('area', '—'); t.l(2, 'Se reservan tres variables reales (aún sin valor).', 'i');
        t.println('Base:'); t.l(3, 'Se muestra el mensaje «Base:».', 's1');
        t.set('base', b); t.println('> ' + ps(b)); t.l(4, 'La persona teclea ' + ps(b) + ' y se guarda en base.', 'l1');
        t.println('Altura:'); t.l(5, 'Se muestra «Altura:».', 's2');
        t.set('altura', h); t.println('> ' + ps(h)); t.l(6, 'Se lee ' + ps(h) + ' y se guarda en altura.', 'l2');
        var a = b * h / 2; t.set('area', a); t.l(7, 'area ← ' + ps(b) + ' × ' + ps(h) + ' / 2 = ' + ps(a) + '.', 'p');
        t.println('Área = ' + ps(a)); t.l(8, 'Se muestra el resultado.', 's3');
        t.l(9, 'Fin del algoritmo.', 'f');
        return t;
      },
      resumen: function (d, t) { return 'Área = <b class="ev-res">' + ps(num(d.base) * num(d.altura) / 2) + '</b> · ' + t.pasos.length + ' pasos'; }
    }, '#fl-tri', FL);
    /* actividad: símbolos */
    var S = [['Inicio', 'ter'], ['Leer c (grados Celsius)', 'io'], ['f <- 9 / 5 * c + 32', 'pro'], ['Escribir f', 'io'], ['Fin', 'ter']], OP = [['', 'Elige…'], ['ter', 'Terminal'], ['io', 'Datos (entrada/salida)'], ['pro', 'Proceso'], ['dec', 'Decisión']];
    $('#simb-lista').innerHTML = S.map(function (s, k) { return '<label class="simb-fila" for="simb-' + k + '"><span><b>' + (k + 1) + '.</b> ' + esc(s[0]) + '</span><select id="simb-' + k + '">' + OP.map(function (o) { return '<option value="' + o[0] + '">' + o[1] + '</option>'; }).join('') + '</select></label>'; }).join('');
    $('#simb-rev').addEventListener('click', function () {
      var bien = 0; S.forEach(function (s, k) { var sel = $('#simb-' + k), ok = sel.value === s[1]; sel.classList.toggle('is-ok', ok); sel.classList.toggle('is-mal', !ok); if (ok) bien++; });
      var svg = $('#fl-simb');
      if (bien === S.length) { X.okMsg($('#simb-msg'), '¡Correcto! Así queda el diagrama.'); svg.removeAttribute('hidden'); C.flujo(svg, [{ t: 'ini' }, { t: 'ent', x: 'Leer c' }, { t: 'pro', x: 'f <- 9/5 * c + 32' }, { t: 'sal', x: 'Escribir f' }, { t: 'fin' }]); }
      else { X.aviso($('#simb-msg'), bien + ' de ' + S.length + ' correctos. Recuerda: leer y escribir usan el mismo símbolo de datos.'); svg.setAttribute('hidden', ''); }
    });
    var gS = C.preg([
      { p: '¿Qué símbolo del diagrama de flujo representa una asignación como <code>t &lt;- a + b</code>?', ok: 'Rectángulo (proceso)', no: ['Rombo (decisión)', 'Paralelogramo (datos)', 'Óvalo (terminal)'], r: 'Los cálculos y asignaciones van en el rectángulo de proceso.' },
      { p: '¿Qué símbolo se usa para <code>Leer edad</code>?', ok: 'Paralelogramo (datos)', no: ['Rectángulo (proceso)', 'Rombo (decisión)', 'Círculo (conector)'], r: 'Entrada y salida de datos: paralelogramo.' },
      { p: 'Un algoritmo que nunca termina viola la propiedad de…', ok: 'finitud', no: ['entrada', 'salida', 'definición'], r: 'Knuth: un algoritmo termina tras un número finito de pasos.' },
      { p: '«Agregar sal al gusto» no es un buen paso de algoritmo porque viola la propiedad de…', ok: 'definición (precisión)', no: ['finitud', 'entrada', 'salida'], r: 'Cada paso debe ser preciso, sin ambigüedad.' },
      { p: 'En PSeInt, la instrucción que muestra un mensaje en pantalla es…', ok: '<code>Escribir</code>', no: ['<code>Leer</code>', '<code>Definir</code>', '<code>Algoritmo</code>'], r: '<code>Escribir</code> = salida; <code>Leer</code> = entrada.' },
      { p: '¿Qué norma internacional define los símbolos de los diagramas de flujo?', ok: 'ISO 5807', no: ['IEEE 754', 'ISO 9001', 'IEC 60062'], r: 'ISO 5807:1985, confirmada en 2019.' }
    ], 'símbolos');
    var gT = function () { var a = R.int(2, 9), b = R.int(2, 9); return { enun: 'Prueba de escritorio:' + C.pre('x <- ' + a + '\ny <- ' + b + '\nx <- x + y\ny <- x - y\nx <- x - y') + '¿Qué valores tienen x y y al final?', campos: [{ et: 'x =', v: b }, { et: 'y =', v: a }], resp: [['Tabla', X.htable(['Paso', 'x', 'y'], [['1', a, '—'], ['2', a, b], ['3', a + b, b], ['4', a + b, a], ['5', b, a]])], ['Observación', 'El algoritmo intercambia los valores sin usar otra variable.']], tag: 'prueba de escritorio' }; };
    var gA = function () { var b = R.int(2, 20), h = R.int(2, 20); return { enun: 'Con el algoritmo AreaTriangulo, ¿qué muestra PSeInt si la base es ' + b + ' y la altura ' + h + '?', campos: [{ et: 'Área =', v: b * h / 2 }], resp: [['Proceso', MD('area=\\dfrac{' + b + '\\cdot ' + h + '}{2}=' + ps(b * h / 2))]], tag: 'secuencial' }; };
    banco([gS, gT, gA]);
  });

  /* ================= 3.4 Operadores relacionales y lógicos ================= */
  C.pagina('CIB1-U3-T04', function () {
    J.ej('#ej-eval', 'CIB1-U3-T04-eval', { e: 'edad >= 18 && credencial || acompañado', vars: 'edad=16, credencial=true, acompañado=true' });
    reto({ reto: '#cond-reto', input: '#cond-in', msg: '#cond-msg', tabla: '#cond-tabla', form: '#cond-form', otro: '#cond-otro', comparar: function (a, b) { return a.ty === 'boolean' && a.v === b.v; }, lista: [
      { t: 'La persona es adolescente: tiene de 13 a 19 años (inclusive).', tipos: { edad: 'int' }, ok: 'edad >= 13 && edad <= 19', pruebas: [{ edad: 12 }, { edad: 13 }, { edad: 16 }, { edad: 19 }, { edad: 20 }], pista: 'Revisa los extremos 13 y 19.' },
      { t: 'Puede votar: tiene 18 años o más <b>y</b> tiene credencial.', tipos: { edad: 'int', credencial: 'boolean' }, ok: 'edad >= 18 && credencial', pruebas: [{ edad: 17, credencial: true }, { edad: 18, credencial: true }, { edad: 30, credencial: false }, { edad: 15, credencial: false }] },
      { t: 'El número x está <b>fuera</b> del intervalo de 1 a 10.', tipos: { x: 'int' }, ok: 'x < 1 || x > 10', pruebas: [{ x: 0 }, { x: 1 }, { x: 5 }, { x: 10 }, { x: 11 }], pista: 'Un número no puede ser a la vez menor que 1 y mayor que 10: usa ||.' },
      { t: 'n es par y positivo.', tipos: { n: 'int' }, ok: 'n % 2 == 0 && n > 0', pruebas: [{ n: -4 }, { n: -3 }, { n: 0 }, { n: 3 }, { n: 8 }], pista: 'Par: el residuo de dividir entre 2 es 0.' },
      { t: 'Aprueba: calificación de 6 o más y asistencia de 80 % o más.', tipos: { cal: 'double', asistencia: 'int' }, ok: 'cal >= 6 && asistencia >= 80', pruebas: [{ cal: 5.9, asistencia: 95 }, { cal: 6, asistencia: 80 }, { cal: 9, asistencia: 70 }, { cal: 10, asistencia: 100 }] },
      { t: 'El día (1 = lunes … 7 = domingo) <b>no</b> es fin de semana.', tipos: { dia: 'int' }, ok: 'dia != 6 && dia != 7', pruebas: [{ dia: 1 }, { dia: 3 }, { dia: 5 }, { dia: 6 }, { dia: 7 }], pista: 'También funciona dia <= 5 o !(dia == 6 || dia == 7).' }
    ] });
    var PL = [
      function (a, b) { return [a + ' > ' + b + ' && ' + b + ' > 0']; }, function (a, b) { return [a + ' == ' + b + ' || ' + a + ' < 3']; }, function (a, b) { return ['!(' + a + ' >= ' + b + ')']; },
      function (a, b) { return [a + ' % 2 == 0 && ' + b + ' % 2 != 0']; }, function (a, b) { return ['!(' + a + ' < 5) || ' + b + ' == ' + a]; }, function (a, b) { return [a + ' != ' + b + ' && !(' + b + ' > 6)']; }
    ];
    var gV = function () { var a = R.int(0, 9), b = R.int(0, 9), e = R.pick(PL)(a, b)[0], r = J.evaluar(e, {}); return X.opcion('¿Qué valor tiene la expresión de Java ' + code(e) + '?', code(String(r.res.v)), [code(String(!r.res.v))], r.pasos.map(function (p) { return [p.regla, '<code>' + p.antes + '</code> ⟶ <code>' + p.despues + '</code>']; }), { tag: 'evaluar' }); };
    var gC = function () { var n = R.pick([0, 0, 2, 5]), e = 'n != 0 && 10 / n > 2', r = J.evaluar(e, { n: { v: n, ty: 'int' } }); return X.opcion('Con <code>n = ' + n + '</code>, ¿qué ocurre al evaluar ' + code(e) + '?', n === 0 ? 'Da <code>false</code> sin dividir (cortocircuito)' : 'Da <code>' + r.res.v + '</code>', n === 0 ? ['Lanza ArithmeticException por dividir entre 0', 'Da <code>true</code>', 'No compila'] : ['Da <code>' + !r.res.v + '</code>', 'Lanza ArithmeticException', 'No compila'], r.pasos.map(function (p) { return [p.regla, '<code>' + p.antes + '</code> ⟶ <code>' + p.despues + '</code>' + (p.nota ? '<br>' + esc(p.nota) : '')]; }), { tag: 'cortocircuito' }); };
    var gO = C.preg([
      { p: 'En Java, el operador «distinto de» se escribe…', ok: '<code>!=</code>', no: ['<code>&lt;&gt;</code>', '<code>=!</code>', '<code>~=</code>'], r: '<code>&lt;&gt;</code> es la forma de PSeInt.' },
      { p: '¿Qué se evalúa primero en <code>a || b &amp;&amp; c</code>?', ok: '<code>b &amp;&amp; c</code>', no: ['<code>a || b</code>', 'Depende del valor de a', 'Lo que esté más a la izquierda'], r: '&& tiene mayor prioridad que ||, como el producto lógico sobre la suma lógica.' },
      { p: 'En Java, <code>x = 5</code> dentro de un <code>if</code> con x de tipo int…', ok: 'es un error de compilación: = asigna, == compara', no: ['compara x con 5', 'siempre es true', 'siempre es false'], r: 'La condición de un if debe ser boolean; para comparar se usa ==.' },
      { p: 'La expresión «x está entre 0 y 100» se escribe en Java como…', ok: '<code>x &gt;= 0 &amp;&amp; x &lt;= 100</code>', no: ['<code>0 &lt;= x &lt;= 100</code>', '<code>x &gt;= 0 || x &lt;= 100</code>', '<code>x &gt;= 0, x &lt;= 100</code>'], r: 'Java no permite encadenar comparaciones; se unen con &&.' },
      { p: 'Por la ley de De Morgan, <code>!(a &amp;&amp; b)</code> equivale a…', ok: '<code>!a || !b</code>', no: ['<code>!a &amp;&amp; !b</code>', '<code>a || b</code>', '<code>!a &amp;&amp; b</code>'], r: 'La negación de un producto es la suma de las negaciones (Unidad 2).' }
    ], 'operadores');
    banco([gV, gC, gO]);
  });

  /* ================= 3.5 Condicionales (algoritmos) ================= */
  C.pagina('CIB1-U3-T05', function () {
    $$('.fl-mini').forEach(function (s) {
      if (s.dataset.mini === 'simple') C.flujo(s, [{ t: 'dec', x: 'cal >= 6', si: [{ t: 'sal', x: '"Aprobado"' }], no: [] }]);
      else C.flujo(s, [{ t: 'dec', x: 'n MOD 2 = 0', si: [{ t: 'sal', x: '"Par"' }], no: [{ t: 'sal', x: '"Impar"' }] }]);
    });
    var FL = [{ t: 'ini', id: 'i' }, { t: 'sal', x: 'Escribir "Peso (kg):"', id: 's1' }, { t: 'ent', x: 'Leer peso', id: 'l1' }, { t: 'sal', x: 'Escribir "Estatura (m):"', id: 's2' }, { t: 'ent', x: 'Leer estatura', id: 'l2' }, { t: 'pro', x: 'imc <- peso/estatura²', id: 'p' },
      { t: 'dec', x: 'imc < 18.5', id: 'd1', si: [{ t: 'sal', x: '"Bajo peso"', id: 'o1' }], no: [{ t: 'dec', x: 'imc < 25', id: 'd2', si: [{ t: 'sal', x: '"Peso normal"', id: 'o2' }], no: [{ t: 'dec', x: 'imc < 30', id: 'd3', si: [{ t: 'sal', x: '"Sobrepeso"', id: 'o3' }], no: [{ t: 'sal', x: '"Obesidad"', id: 'o4' }] }] }] }, { t: 'fin', id: 'f' }];
    trazaFlujo({
      raiz: '#ej-imc', id: 'CIB1-U3-T05-imc', propuesta: { peso: '70', est: '1.75' },
      validar: function (d) { var p = num(d.peso), e = num(d.est); return p > 0 && p < 400 && e > 0.3 && e < 2.6 ? null : 'Escribe un peso en kg (mayor que 0) y una estatura en metros (por ejemplo 1.65).'; },
      programa: function (d) {
        var t = new C.Traza(), p = num(d.peso), e = num(d.est), imc = p / (e * e);
        t.l(1, 'Inicio.', 'i'); t.set('peso', '—'); t.set('estatura', '—'); t.set('imc', '—'); t.l(2, 'Se definen tres variables reales.', 'i');
        t.println('Peso (kg):'); t.l(3, 'Mensaje.', 's1'); t.set('peso', p); t.println('> ' + ps(p)); t.l(4, 'Se lee el peso.', 'l1');
        t.println('Estatura (m):'); t.l(5, 'Mensaje.', 's2'); t.set('estatura', e); t.println('> ' + ps(e)); t.l(6, 'Se lee la estatura.', 'l2');
        t.set('imc', Math.round(imc * 1e4) / 1e4); t.l(7, 'imc ← ' + ps(p) + ' / (' + ps(e) + ' × ' + ps(e) + ') ≈ ' + imc.toFixed(2) + '.', 'p');
        var c1 = imc < 18.5; t.l(8, '¿imc < 18.5? ' + (c1 ? 'Sí (verdadero)' : 'No (falso)') + '.', 'd1');
        if (c1) { t.println('Bajo peso'); t.l(9, 'Rama Sí: se muestra «Bajo peso».', 'o1'); }
        else {
          t.l(10, 'Se toma la rama SiNo.', 'd1'); var c2 = imc < 25; t.l(11, '¿imc < 25? ' + (c2 ? 'Sí' : 'No') + '.', 'd2');
          if (c2) { t.println('Peso normal'); t.l(12, 'Se muestra «Peso normal».', 'o2'); }
          else { t.l(13, 'Rama SiNo.', 'd2'); var c3 = imc < 30; t.l(14, '¿imc < 30? ' + (c3 ? 'Sí' : 'No') + '.', 'd3'); if (c3) { t.println('Sobrepeso'); t.l(15, 'Se muestra «Sobrepeso».', 'o3'); } else { t.l(16, 'Rama SiNo.', 'd3'); t.println('Obesidad'); t.l(17, 'Se muestra «Obesidad».', 'o4'); } }
        }
        t.l(21, 'Fin del algoritmo.', 'f'); return t;
      },
      resumen: function (d, t) { var imc = num(d.peso) / Math.pow(num(d.est), 2); return 'IMC ≈ <b>' + imc.toFixed(2) + '</b> · ' + t.out.trim().split('\n').pop(); }
    }, '#fl-imc', FL);
    /* actividad: discriminante */
    var DF = [{ t: 'ini' }, { t: 'ent', x: 'Leer a, b, c', id: 'l' }, { t: 'pro', x: 'd <- b^2 - 4*a*c', id: 'p' }, { t: 'dec', x: 'd < 0', id: 'd1', si: [{ t: 'sal', x: '"Sin raíces reales"', id: 'o1' }], no: [{ t: 'dec', x: 'd = 0', id: 'd2', si: [{ t: 'pro', x: 'x <- -b/(2*a)', id: 'p1' }, { t: 'sal', x: '"Una raíz:" x', id: 'o2' }], no: [{ t: 'pro', x: 'x1, x2 <- (-b ± √d)/(2a)', id: 'p2' }, { t: 'sal', x: '"Dos raíces:" x1, x2', id: 'o3' }] }] }, { t: 'fin' }];
    var dsvg = $('#fl-disc'); C.flujo(dsvg, DF);
    function disc() {
      var a = num($('#disc-a').value), b = num($('#disc-b').value), c = num($('#disc-c').value), out = $('#disc-res');
      if (!isFinite(a) || !isFinite(b) || !isFinite(c) || a === 0) { out.innerHTML = '<span class="text-danger">Escribe tres números con a ≠ 0.</span>'; return; }
      var d = b * b - 4 * a * c, ruta = ['l', 'p', 'd1'], txt;
      if (d < 0) { ruta.push('o1'); txt = 'Sin raíces reales'; }
      else if (d === 0) { ruta.push('d2', 'p1', 'o2'); txt = 'Una raíz: x = ' + X.fmt(-b / (2 * a), 4); }
      else { ruta.push('d2', 'p2', 'o3'); txt = 'Dos raíces: x₁ = ' + X.fmt((-b + Math.sqrt(d)) / (2 * a), 4) + ', x₂ = ' + X.fmt((-b - Math.sqrt(d)) / (2 * a), 4); }
      marcarRuta(dsvg, ruta); out.innerHTML = M('d=(' + b + ')^2-4(' + a + ')(' + c + ')=' + X.fmt(d, 4)) + ' → <b>' + txt + '</b>';
    }
    $('#disc-form').addEventListener('submit', function (e) { e.preventDefault(); disc(); }); disc();
    var CL = function (i) { return i < 18.5 ? 'Bajo peso' : i < 25 ? 'Peso normal' : i < 30 ? 'Sobrepeso' : 'Obesidad'; };
    var gI = function () { var e = R.pick([1.55, 1.6, 1.65, 1.7, 1.75, 1.8]), p = R.int(45, 105), i = p / (e * e), c = CL(i); return X.opcion('Con el algoritmo IMC, ¿qué muestra si peso = ' + p + ' y estatura = ' + e + '?', c, ['Bajo peso', 'Peso normal', 'Sobrepeso', 'Obesidad'].filter(function (x) { return x !== c; }), [['Cálculo', MD('imc=\\dfrac{' + p + '}{' + e + '^2}\\approx ' + i.toFixed(2))], ['Ruta', i < 18.5 ? '¿imc < 18.5? Sí.' : i < 25 ? '¿< 18.5? No → ¿< 25? Sí.' : i < 30 ? '¿< 18.5? No → ¿< 25? No → ¿< 30? Sí.' : 'Las tres condiciones son falsas: rama final.']], { tag: 'anidada' }); };
    var DIA = { 5: 'lunes', 6: 'lunes', 7: 'martes', 8: 'martes', 3: 'miércoles', 4: 'miércoles', 1: 'jueves', 2: 'jueves', 9: 'viernes', 0: 'viernes' };
    var gH = function () { var d = R.int(0, 9); return X.opcion('Con el algoritmo HoyNoCircula, ¿qué día no circula un auto cuya placa termina en ' + d + '?', DIA[d], ['lunes', 'martes', 'miércoles', 'jueves', 'viernes'].filter(function (x) { return x !== DIA[d]; }), [['Segun', 'El valor ' + d + ' coincide con el caso que lo incluye: ' + DIA[d] + '.']], { tag: 'múltiple' }); };
    var gR = C.preg([
      { p: 'Para decidir si un número es par o impar conviene una condicional…', ok: 'doble', no: ['simple', 'múltiple', 'cíclica'], r: 'Hay exactamente dos caminos excluyentes.' },
      { p: 'Para elegir una acción según la opción 1, 2, 3 o 4 de un menú conviene una condicional…', ok: 'múltiple (Segun)', no: ['simple', 'doble', 'ninguna'], r: 'Los valores son atómicos: Segun / switch.' },
      { p: 'Para clasificar el IMC en cuatro intervalos se usan condicionales…', ok: 'anidadas', no: ['simples sin relación', 'múltiples con Segun', 'cíclicas'], r: 'Se comparan rangos de un valor real: Si dentro de SiNo.' },
      { p: 'En un diagrama de flujo, una condición se dibuja con…', ok: 'un rombo con salidas Sí y No', no: ['un rectángulo', 'un paralelogramo', 'un óvalo'], r: 'El rombo es el símbolo de decisión.' },
      { p: '¿Cuántos casos de prueba mínimos necesita una condicional doble para recorrer todas sus rutas?', ok: '2', no: ['1', '3', '4'], r: 'Uno en que la condición sea verdadera y otro en que sea falsa.' }
    ], 'tipo de condicional');
    banco([gI, gH, gR]);
  });

  /* ================= 3.6 Ciclos (algoritmos) ================= */
  C.pagina('CIB1-U3-T06', function () {
    var FL = [{ t: 'ini', id: 'i' }, { t: 'sal', x: '"¿Cuántas calificaciones?"', id: 's1' }, { t: 'ent', x: 'Leer n', id: 'l1' }, { t: 'pro', x: 'suma <- 0', id: 'p1' }, { t: 'pro', x: 'i <- 1', id: 'p2' },
      { t: 'mientras', x: 'i <= n', id: 'm', cuerpo: [{ t: 'sal', x: '"Calificación ", i', id: 's2' }, { t: 'ent', x: 'Leer cal', id: 'l2' }, { t: 'pro', x: 'suma <- suma + cal', id: 'p3' }, { t: 'pro', x: 'i <- i + 1', id: 'p4' }] }, { t: 'sal', x: '"Promedio = ", suma/n', id: 's3' }, { t: 'fin', id: 'f' }];
    var lista = function (s) { return String(s || '').split(/[,;\s]+/).filter(Boolean).map(num); };
    trazaFlujo({
      raiz: '#ej-prom', id: 'CIB1-U3-T06-prom', propuesta: { cals: '8, 9, 10' },
      validar: function (d) { var L = lista(d.cals); return L.length && L.length <= 8 && L.every(function (x) { return x >= 0 && x <= 10; }) ? null : 'Escribe de 1 a 8 calificaciones entre 0 y 10, separadas por comas.'; },
      programa: function (d) {
        var L = lista(d.cals), n = L.length, t = new C.Traza(), suma = 0, i = 1;
        t.l(1, 'Inicio.', 'i'); t.set('n', '—'); t.set('i', '—'); t.set('cal', '—'); t.set('suma', '—'); t.l(3, 'Se definen las variables.', 'i');
        t.println('¿Cuántas calificaciones?'); t.l(4, 'Mensaje.', 's1'); t.set('n', n); t.println('> ' + n); t.l(5, 'Se lee n = ' + n + '.', 'l1');
        t.set('suma', 0); t.l(6, 'Acumulador en 0 (valor inicial).', 'p1'); t.set('i', 1); t.l(7, 'Contador (variable de control) en 1.', 'p2');
        while (true) {
          var c = i <= n; t.l(8, '¿i <= n? ' + i + ' <= ' + n + ' → ' + (c ? 'verdadero: se ejecuta el cuerpo.' : 'falso: termina el ciclo.'), 'm');
          if (!c) break;
          t.println('Calificación ' + i + ':'); t.l(9, 'Mensaje con el número de vuelta.', 's2');
          t.set('cal', L[i - 1]); t.println('> ' + ps(L[i - 1])); t.l(10, 'Se lee cal = ' + ps(L[i - 1]) + '.', 'l2');
          suma += L[i - 1]; t.set('suma', Math.round(suma * 1e6) / 1e6); t.l(11, 'Acumulador: suma ← suma + cal = ' + ps(suma) + '.', 'p3');
          i++; t.set('i', i); t.l(12, 'Contador: i ← i + 1 = ' + i + ' (modificación de estado).', 'p4');
          t.l(13, 'FinMientras: se regresa a evaluar la condición.', 'm');
        }
        t.println('Promedio = ' + ps(suma / n)); t.l(14, 'Se muestra suma / n = ' + ps(suma) + ' / ' + n + ' (PSeInt puede mostrar más o menos decimales).', 's3');
        t.l(15, 'Fin.', 'f'); return t;
      },
      resumen: function (d, t) { var L = lista(d.cals), s = L.reduce(function (a, b) { return a + b; }, 0); return L.length + ' vueltas · suma = ' + ps(s) + ' · promedio = <b class="ev-res">' + ps(s / L.length) + '</b>'; }
    }, '#fl-prom', FL);
    /* actividad: contador, acumulador y bandera */
    function ccb() {
      var L = lista($('#ccb-in').value), out = $('#ccb-res');
      if (!L.length || L.some(isNaN)) { out.innerHTML = '<p class="text-danger">Escribe números separados por comas.</p>'; return; }
      var c = 0, s = 0, b = false, F = [['inicio', '—', '0', '0', 'Falso']];
      L.forEach(function (x, k) { if (x >= 6) c++; s += x; if (x < 6) b = true; F.push([k + 1, ps(x), { v: String(c), c: x >= 6 ? 'hl' : '' }, { v: ps(Math.round(s * 1e6) / 1e6), c: 'hl' }, { v: b ? 'Verdadero' : 'Falso', c: x < 6 ? 'hl' : '' }]); });
      out.innerHTML = X.htable(['Vuelta', 'cal', 'aprobados (contador)', 'suma (acumulador)', 'hayReprobado (bandera)'], F) + '<p class="mb-0">Al final: ' + c + ' aprobado' + (c === 1 ? '' : 's') + ', suma ' + ps(s) + ', ' + (b ? 'sí' : 'no') + ' hubo reprobados.</p>';
    }
    $('#ccb-form').addEventListener('submit', function (e) { e.preventDefault(); ccb(); }); ccb();
    var gN = function () { var a = R.int(0, 5), p = R.pick([1, 2, 3, 5]), b = a + p * R.int(2, 8) + R.int(0, p - 1), k = Math.floor((b - a) / p) + 1; return { enun: '¿Cuántas veces se ejecuta el cuerpo de <code>Para i &lt;- ' + a + ' Hasta ' + b + ' Con Paso ' + p + ' Hacer</code>?', campos: [{ et: 'Vueltas', v: k }], resp: [['Valores de i', Array.from({ length: k }, function (_, j) { return a + j * p; }).join(', ')], ['Fórmula', MD('\\left\\lfloor\\dfrac{' + b + '-' + a + '}{' + p + '}\\right\\rfloor+1=' + k)]], tag: 'Para' }; };
    var gS = function () { var n = R.int(3, 8), op = R.pick(['suma', 'producto']), v = op === 'suma' ? n * (n + 1) / 2 : Array.from({ length: n }, function (_, j) { return j + 1; }).reduce(function (a, b) { return a * b; }, 1); return { enun: '¿Qué muestra?' + C.pre('s <- ' + (op === 'suma' ? 0 : 1) + '\nPara i <- 1 Hasta ' + n + ' Hacer\n\ts <- s ' + (op === 'suma' ? '+' : '*') + ' i\nFinPara\nEscribir s'), campos: [{ et: 's =', v: v }], resp: [['Acumulador', 'Inicia en ' + (op === 'suma' ? '0 (neutro de la suma)' : '1 (neutro del producto)') + '.'], ['Vueltas', M(Array.from({ length: n }, function (_, j) { return j + 1; }).join(op === 'suma' ? '+' : '\\cdot ') + '=' + v)]], tag: 'acumulador' }; };
    var gC = C.preg([
      { p: 'Una variable que aumenta de 1 en 1 cada vez que se encuentra un aprobado es un…', ok: 'contador', no: ['acumulador', 'bandera', 'centinela'], r: 'Incremento fijo.' },
      { p: 'Una variable lógica que indica si ya se encontró un valor buscado es una…', ok: 'bandera', no: ['constante', 'contador', 'acumulador'], r: 'Recuerda que un evento ocurrió.' },
      { p: '¿Qué ciclo ejecuta su cuerpo al menos una vez?', ok: '<code>Repetir … Hasta Que</code>', no: ['<code>Mientras … Hacer</code>', '<code>Para … Hacer</code>', 'Ninguno'], r: 'Evalúa la condición al final.' },
      { p: 'Si en un Mientras se olvida la modificación de estado (<code>i &lt;- i + 1</code>)…', ok: 'el ciclo puede no terminar nunca (ciclo infinito)', no: ['no se ejecuta', 'se ejecuta una sola vez', 'PSeInt la agrega automáticamente'], r: 'La condición nunca llega a ser falsa.' },
      { p: 'Un acumulador para un producto debe iniciar en…', ok: '1', no: ['0', '-1', 'cualquier valor'], r: 'Con 0 el producto siempre daría 0.' }
    ], 'conceptos');
    banco([gN, gS, gC]);
  });

  /* ---- 3.7 · Línea del tiempo de lenguajes con modal: historia + «Hola mundo» en consola simulada ---- */
  var LG = [
    { n: 'FORTRAN', a: '1957', s: 'F', c: '#5C6BC0', h: '<b>FORmula TRANslation.</b> Lo creó en IBM un equipo encabezado por <b>John Backus</b>; su compilador, liberado en 1957, fue de los primeros lenguajes de alto nivel de uso amplio. Se sigue usando en cálculo científico y de ingeniería.', f: 'hola.f', k: '      PROGRAM HOLA\n      PRINT *, \'Hola mundo\'\n      END', cmd: ['gfortran hola.f -o hola', './hola'], o: ' Hola mundo', p: 'imperativo, compilado' },
    { n: 'COBOL', a: '1959', s: 'CB', c: '#00838F', h: '<b>COmmon Business-Oriented Language.</b> Lo diseñó en 1959 el comité CODASYL, con gran influencia del trabajo de <b>Grace Hopper</b> (FLOW-MATIC). Se pensó para aplicaciones administrativas y todavía opera en bancos y gobiernos.', f: 'hola.cob', k: '       IDENTIFICATION DIVISION.\n       PROGRAM-ID. HOLA.\n       PROCEDURE DIVISION.\n           DISPLAY \'Hola mundo\'.\n           STOP RUN.', cmd: ['cobc -x hola.cob', './hola'], o: 'Hola mundo', p: 'imperativo, compilado' },
    { n: 'BASIC', a: '1964', s: 'B', c: '#2E7D32', h: '<b>Beginner\'s All-purpose Symbolic Instruction Code.</b> Lo crearon <b>John G. Kemeny</b> y <b>Thomas E. Kurtz</b> en Dartmouth College para que estudiantes de cualquier carrera pudieran programar. Fue muy popular en las microcomputadoras de los años 80.', f: '(intérprete)', k: '10 PRINT "HOLA MUNDO"\n20 END', cmd: ['RUN'], o: 'HOLA MUNDO', p: 'imperativo, interpretado' },
    { n: 'Pascal', a: '1970', s: 'Pa', c: '#6D4C41', h: 'Lo diseñó <b>Niklaus Wirth</b> para enseñar <b>programación estructurada</b>; lleva el nombre del matemático Blaise Pascal. Se usó mucho en escuelas y universidades.', f: 'hola.pas', k: "program Hola;\nbegin\n  writeln('Hola mundo')\nend.", cmd: ['fpc hola.pas', './hola'], o: 'Hola mundo', p: 'imperativo estructurado, compilado' },
    { n: 'C', a: '1972', s: 'C', c: '#1565C0', h: 'Lo creó <b>Dennis Ritchie</b> en los Laboratorios Bell; con él se reescribió el sistema operativo <b>Unix</b>. Su sintaxis influyó en C++, Java, C#, JavaScript y muchos otros.', f: 'hola.c', k: '#include <stdio.h>\n\nint main(void) {\n    printf("Hola mundo\\n");\n    return 0;\n}', cmd: ['gcc hola.c -o hola', './hola'], o: 'Hola mundo', p: 'imperativo, compilado' },
    { n: 'C++', a: '1983', s: 'C++', c: '#0D47A1', h: '<b>Bjarne Stroustrup</b> (Laboratorios Bell) agregó clases al lenguaje C («C with Classes», 1979); en 1983 tomó el nombre C++ y en 1985 salió su primera versión comercial. Se usa en videojuegos, navegadores y sistemas de alto rendimiento.', f: 'hola.cpp', k: '#include <iostream>\n\nint main() {\n    std::cout << "Hola mundo" << std::endl;\n    return 0;\n}', cmd: ['g++ hola.cpp -o hola', './hola'], o: 'Hola mundo', p: 'multiparadigma (orientado a objetos), compilado' },
    { n: 'Python', a: '1991', s: 'Py', c: '#F9A825', h: '<b>Guido van Rossum</b> publicó la primera versión en 1991. Su sintaxis legible, con sangría obligatoria, lo volvió popular en educación, ciencia de datos y automatización.', f: 'hola.py', k: 'print("Hola mundo")', cmd: ['python hola.py'], o: 'Hola mundo', p: 'multiparadigma, interpretado' },
    { n: 'Java', a: '1995', s: 'J', c: '#C62828', h: 'Sun Microsystems (equipo de <b>James Gosling</b>) lo presentó en 1995 con la idea «escribe una vez, ejecútalo en cualquier lugar»: se compila a <i>bytecode</i> y la máquina virtual (JVM) lo ejecuta. Es el lenguaje de esta unidad.', f: 'Hola.java', k: 'public class Hola {\n    public static void main(String[] args) {\n        System.out.println("Hola mundo");\n    }\n}', cmd: ['javac Hola.java', 'java Hola'], o: 'Hola mundo', p: 'orientado a objetos, compilado a bytecode' },
    { n: 'JavaScript', a: '1995', s: 'JS', c: '#EF6C00', h: '<b>Brendan Eich</b> lo creó en Netscape en 1995 para dar interactividad a las páginas web. A pesar del nombre, no es Java. Hoy funciona en todos los navegadores y también en servidores (Node.js).', f: 'hola.js', k: 'console.log("Hola mundo");', cmd: ['node hola.js'], o: 'Hola mundo', p: 'multiparadigma, interpretado (con compilación JIT)' },
    { n: 'C#', a: '2000', s: 'C#', c: '#7B3FA0', h: 'Microsoft lo presentó en 2000 junto con la plataforma <b>.NET</b>; su diseño lo dirigió <b>Anders Hejlsberg</b>. Se parece a Java y se usa en aplicaciones de escritorio, web y videojuegos.', f: 'Program.cs', k: 'using System;\n\nclass Hola {\n    static void Main() {\n        Console.WriteLine("Hola mundo");\n    }\n}', cmd: ['dotnet run'], o: 'Hola mundo', p: 'orientado a objetos, compilado a código intermedio' }
  ];
  function lineaLenguajes() {
    var riel = $('#lgt-riel'); if (!riel) return;
    riel.innerHTML = LG.map(function (l, i) { return '<li><button type="button" class="lgt__it" data-lg="' + i + '" aria-haspopup="dialog" style="--lc:' + l.c + '"><span class="lgt__ins" aria-hidden="true">' + esc(l.s) + '</span><span class="lgt__a">' + l.a + '</span><span class="lgt__n">' + esc(l.n) + '</span></button></li>'; }).join('');
    var m = document.createElement('div'); m.className = 'modal fade lgt-modal'; m.id = 'lgt-modal'; m.tabIndex = -1; m.setAttribute('aria-labelledby', 'lgt-t'); m.setAttribute('aria-hidden', 'true');
    m.innerHTML = '<div class="modal-dialog modal-xl modal-dialog-scrollable"><div class="modal-content"><div class="modal-header"><h2 class="modal-title fs-5" id="lgt-t"></h2><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div><div class="modal-body"><p id="lgt-h"></p><p class="mx-nota" id="lgt-p"></p><div class="lgt-dos"><div><p class="lgt-arch" id="lgt-f"></p><pre class="lgt-code"><code id="lgt-k"></code></pre></div><div><p class="lgt-arch">Consola (simulación)</p><div class="lgt-cons" id="lgt-c" role="log" aria-live="polite"></div><div class="lgt-bt"><button type="button" class="btn-lab" id="lgt-run"><i class="bi bi-play-fill" aria-hidden="true"></i> Ejecutar</button><button type="button" class="btn-lab btn-lab--sec" id="lgt-clr"><i class="bi bi-eraser" aria-hidden="true"></i> Limpiar</button></div></div></div></div></div></div>';
    document.body.appendChild(m);
    var actual = 0, timers = [];
    function limpia() { timers.forEach(clearTimeout); timers = []; $('#lgt-c').innerHTML = '<span class="lgt-cur">▌</span>'; $('#lgt-run').disabled = false; }
    function abre(i) {
      var l = LG[i]; actual = i; $('#lgt-t').innerHTML = '<span class="lgt__ins lgt__ins--sm" style="--lc:' + l.c + '" aria-hidden="true">' + esc(l.s) + '</span> ' + esc(l.n) + ' · ' + l.a;
      $('#lgt-h').innerHTML = l.h; $('#lgt-p').innerHTML = '<b>Tipo:</b> ' + l.p + '.'; $('#lgt-f').textContent = 'Archivo: ' + l.f; $('#lgt-k').textContent = l.k; limpia();
      window.bootstrap.Modal.getOrCreateInstance(m).show();
    }
    function ejecuta() {
      limpia(); $('#lgt-run').disabled = true; var l = LG[actual], c = $('#lgt-c'), cur = c.querySelector('.lgt-cur'), t = 0, rap = Util.reduceMotion;
      var pon = function (html, cls) { var s = document.createElement('span'); s.className = cls || ''; s.innerHTML = html; c.insertBefore(s, cur); return s; };
      l.cmd.forEach(function (cmd) {
        timers.push(setTimeout(function () { pon('&gt; ', 'lgt-pr'); }, t));
        var sp; timers.push(setTimeout(function () { sp = pon('', 'lgt-cmd'); }, t + 1));
        cmd.split('').forEach(function (ch, j) { timers.push(setTimeout(function () { sp.textContent += ch; }, t + 2 + (rap ? 0 : j * 45))); });
        t += 2 + (rap ? 0 : cmd.length * 45 + 350);
        timers.push(setTimeout(function () { pon('\n'); }, t)); t += rap ? 1 : 250;
      });
      timers.push(setTimeout(function () { pon(esc(l.o) + '\n', 'lgt-out'); pon('&gt; ', 'lgt-pr'); $('#lgt-run').disabled = false; }, t + (rap ? 0 : 300)));
    }
    riel.addEventListener('click', function (e) { var b = e.target.closest('[data-lg]'); if (b) abre(+b.dataset.lg); });
    $('#lgt-run').addEventListener('click', ejecuta); $('#lgt-clr').addEventListener('click', limpia);
    m.addEventListener('shown.bs.modal', ejecuta); m.addEventListener('hidden.bs.modal', function () { timers.forEach(clearTimeout); var b = riel.querySelector('[data-lg="' + actual + '"]'); if (b) b.focus(); });
  }
  /* ================= 3.7 Lenguajes y Java ================= */
  C.pagina('CIB1-U3-T07', function () {
    lineaLenguajes();
    var KW = 'abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while'.split(' ');
    var CAT = { kw: ['Palabra reservada', 'tiene un significado fijo en el lenguaje (JLS §3.9).'], id: ['Identificador', 'nombre que elige quien programa (variable, clase, método).'], lit: ['Literal', 'valor escrito directamente: número, texto, carácter, true/false o null.'], op: ['Operador', 'indica una operación.'], sep: ['Separador', 'agrupa o separa partes del código: ( ) { } [ ] ; , .'], com: ['Comentario', 'texto para personas; el compilador lo ignora.'] };
    function lex(s) {
      var re = /\s*(\/\/.*|\/\*[\s\S]*?\*\/|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)'|\d+(?:\.\d+)?[fFdDlL]?|[A-Za-zÁÉÍÓÚáéíóúñÑ_$][\w$ÁÉÍÓÚáéíóúñÑ]*|>>>=|<<=|>>=|>>>|&&|\|\||\+\+|--|[+\-*\/%&|^!=<>]=?|::|->|[?:~]|[(){}\[\];,.@])/y, T = [], m, i = 0;
      while (i < s.length) { if (/^\s*$/.test(s.slice(i))) break; re.lastIndex = i; m = re.exec(s); if (!m) return { err: 'Carácter no reconocido: «' + s.slice(i).trim()[0] + '»' }; i = re.lastIndex; var t = m[1], k;
        if (/^\/[\/*]/.test(t)) k = 'com'; else if (/^["'\d]/.test(t) || t === 'true' || t === 'false' || t === 'null') k = 'lit'; else if (/^[A-Za-zÁÉÍÓÚáéíóúñÑ_$]/.test(t)) k = KW.indexOf(t) >= 0 ? 'kw' : 'id'; else if (/^[(){}\[\];,.@]$|^::$/.test(t)) k = 'sep'; else k = 'op';
        T.push({ t: t, k: k }); }
      return { T: T };
    }
    X.ejemplo({
      raiz: '#ej-lex', id: 'CIB1-U3-T07-lex', propuesta: { l: 'int total = precio * 2 + 15;' },
      validar: function (d) { var r = lex(String(d.l || '')); return r.err || (!r.T.length ? 'Escribe una línea de código.' : r.T.length > 30 ? 'Usa una línea más corta (máximo 30 tokens).' : null); },
      preparar: function (d) { return lex(String(d.l)).T; },
      resumen: function (T) { var c = {}; T.forEach(function (x) { c[x.k] = (c[x.k] || 0) + 1; }); return T.length + ' tokens: ' + Object.keys(c).map(function (k) { return '<span class="lex lex--' + k + '">' + CAT[k][0] + ' × ' + c[k] + '</span>'; }).join(' '); },
      pasos: function (T) { return T.map(function (x, k) { return ['Token ' + (k + 1) + ': ' + esc(x.t), '<span class="lex lex--' + x.k + '">' + CAT[x.k][0] + '</span>: ' + CAT[x.k][1]]; }); },
      dibujar: function (T, i, raiz) { $('#lex-tokens', raiz).innerHTML = T.map(function (x, k) { return '<span class="lex lex--' + x.k + (k === i ? ' on' : '') + (i >= 0 && k > i ? ' pend' : '') + '" title="' + CAT[x.k][0] + '">' + esc(x.t) + '</span>'; }).join(''); }
    });
    var H = [['1991', 'Green Project', 'En Sun Microsystems, un equipo encabezado por James Gosling crea un lenguaje para aparatos electrónicos; lo llama Oak.'], ['1995', 'Presentación de Java', 'Oak cambia de nombre a Java (el nombre Oak ya estaba registrado). En mayo de 1995 Sun presenta Java públicamente.'], ['1996', 'JDK 1.0', 'En enero de 1996 se publica el primer kit de desarrollo de Java. Ese año aparece el libro blanco de Gosling y McGilton.'], ['2006', 'Java libre', 'Sun anuncia que libera Java como software libre (licencia GPL); nace el proyecto OpenJDK.'], ['2010', 'Oracle', 'Oracle adquiere Sun Microsystems y desde entonces mantiene Java.'], ['2014', 'Java 8', 'Llegan las expresiones lambda y los streams (estilo funcional).'], ['2018', 'Ritmo semestral', 'Desde Java 10 se publica una versión nueva cada seis meses; algunas son de soporte extendido (LTS).'], ['2023', 'Java 21 (LTS)', 'Versión de soporte extendido usada como referencia en estas páginas.']];
    var lt = $('#ltiempo'), hi = $('#hito');
    lt.innerHTML = H.map(function (h, k) { return '<button type="button" data-k="' + k + '" aria-pressed="false"><span>' + h[0] + '</span>' + h[1] + '</button>'; }).join('');
    lt.addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (!b) return; var h = H[+b.dataset.k]; $$('button', lt).forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); hi.innerHTML = '<b>' + h[0] + ' · ' + h[1] + '.</b> ' + h[2]; });
    lt.querySelector('button').click();
    /* animación JVM */
    var js = $('#jvm-svg'), jt = $('#jvm-txt');
    function caja(x, y, w, h, t, sub, col, on) { var g = el('g', { class: 'jvm-c' + (on ? ' on' : '') }, js); el('rect', { x: x, y: y, width: w, height: h, rx: 10, fill: on ? col : '#fff', stroke: col, 'stroke-width': 2.5 }, g); el('text', { x: x + w / 2, y: y + h / 2 - (sub ? 2 : -5), 'text-anchor': 'middle', class: 'jvm-t', fill: on ? '#fff' : '#1e293b', text: t }, g); if (sub) el('text', { x: x + w / 2, y: y + h / 2 + 16, 'text-anchor': 'middle', class: 'jvm-s', fill: on ? '#fff' : '#475569', text: sub }, g); }
    function jvm(k) {
      X.clear(js); var on = function (n) { return k >= n; };
      var dm = el('defs', {}, js), mk = el('marker', { id: 'jv-f', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto' }, dm); el('path', { d: 'M0 0 L10 5 L0 10 z', fill: '#475569' }, mk);
      caja(10, 100, 130, 60, 'Hola.java', 'código fuente', '#7B3FA0', on(0));
      caja(200, 100, 110, 60, 'javac', 'compilador', '#1565C0', on(1));
      caja(370, 100, 120, 60, 'Hola.class', 'bytecode', '#00838F', on(1));
      ['Windows', 'macOS', 'Linux'].forEach(function (s, j) { caja(530, 20 + j * 80, 100, 60, 'JVM', s, '#2E7D32', on(2)); if (k >= 2) { var p = el('path', { d: 'M490 130 C510 130 510 ' + (50 + j * 80) + ' 528 ' + (50 + j * 80), fill: 'none', stroke: '#2E7D32', 'stroke-width': 2.5, 'marker-end': 'url(#jv-f)', class: 'flujo' }, js); X.animatePath(p, 700); } });
      if (k >= 1) { [[140, 200], [310, 370]].forEach(function (a) { var p = el('path', { d: 'M' + a[0] + ' 130 H' + (a[1] - 2), fill: 'none', stroke: '#1565C0', 'stroke-width': 2.5, 'marker-end': 'url(#jv-f)', class: 'flujo' }, js); X.animatePath(p, 600); }); }
      jt.textContent = ['Se escribe el código fuente en un archivo .java (texto).', 'javac revisa la sintaxis y traduce el fuente a bytecode (.class). Si hay errores sintácticos, no se genera el .class.', 'El mismo .class se ejecuta en cualquier sistema que tenga una JVM: arquitectura neutral y portabilidad.'][k];
      $$('[data-jvm]').forEach(function (b) { b.classList.toggle('on', +b.dataset.jvm === k); });
    }
    $$('[data-jvm]').forEach(function (b) { b.addEventListener('click', function () { jvm(+b.dataset.jvm); }); }); jvm(0);
    $$('.carac').forEach(function (c) { c.addEventListener('click', function () { c.classList.toggle('on'); }); });
    var gF = C.preg([
      { p: 'Que un mismo archivo .class funcione en Windows, macOS y Linux se debe a que Java es…', ok: 'de arquitectura neutral', no: ['distribuido', 'robusto', 'orientado a objetos'], r: 'El bytecode no depende del procesador; cada sistema tiene su JVM.' },
      { p: 'La verificación estricta de tipos y la recolección automática de memoria hacen a Java…', ok: 'robusto', no: ['distribuido', 'interpretado', 'neutral'], r: 'Así lo describe el libro blanco de 1996.' },
      { p: 'El programa que traduce <code>Hola.java</code> a <code>Hola.class</code> es…', ok: 'el compilador <code>javac</code>', no: ['la JVM', 'el IDE', 'el intérprete de PSeInt'], r: 'javac genera bytecode.' },
      { p: '¿Cómo se llamaba originalmente el lenguaje Java?', ok: 'Oak', no: ['Green', 'C++ ++', 'Duke'], r: 'Oak cambió a Java porque el nombre ya estaba registrado.' },
      { p: '¿Qué empresa creó Java?', ok: 'Sun Microsystems', no: ['Oracle', 'Microsoft', 'IBM'], r: 'Oracle adquirió Sun en 2010.' },
      { p: 'Un programa que traduce TODO el código antes de ejecutarlo es un…', ok: 'compilador', no: ['intérprete', 'editor', 'depurador'], r: 'El intérprete ejecuta instrucción por instrucción.' },
      { p: 'Java es principalmente un lenguaje del paradigma…', ok: 'orientado a objetos', no: ['lógico', 'puramente funcional', 'ensamblador'], r: 'Se organiza en clases y objetos.' },
      { p: 'En el código, <code>precio</code> en <code>total = precio * 2;</code> es un…', ok: 'identificador', no: ['literal', 'operador', 'palabra reservada'], r: 'Es un nombre elegido por quien programa.' }
    ], 'Java');
    var RQ = [['La aplicación debe calcular el promedio del grupo.', 'funcional'], ['El sistema debe responder en menos de 2 segundos.', 'no funcional'], ['El programa debe registrar a un alumno con nombre y número de cuenta.', 'funcional'], ['La aplicación debe funcionar en Windows y Linux.', 'no funcional'], ['Solo el profesorado puede modificar calificaciones (contraseña).', 'no funcional'], ['El sistema debe imprimir la boleta del alumno.', 'funcional'], ['La interfaz debe poder usarse con lector de pantalla.', 'no funcional']];
    var gR = function () { var r = R.pick(RQ); return X.opcion('«' + r[0] + '» es un requerimiento…', r[1], [r[1] === 'funcional' ? 'no funcional' : 'funcional'], [['Criterio', 'Funcional: qué hace el sistema. No funcional: cómo lo hace (rendimiento, seguridad, portabilidad, usabilidad).']], { tag: 'requerimientos' }); };
    banco([gF, gR]);
  });

  /* ================= 3.8 Entorno de desarrollo ================= */
  C.pagina('CIB1-U3-T08', function () {
    var s = $('#jdk-svg');
    el('rect', { x: 10, y: 10, width: 620, height: 210, rx: 18, fill: '#F3E8FF', stroke: '#7B3FA0', 'stroke-width': 2.5 }, s); el('text', { x: 28, y: 38, class: 'jvm-t', fill: '#5B2C83', text: 'JDK · kit de desarrollo' }, s);
    [['javac', 'compilador'], ['java', 'lanzador'], ['javadoc', 'documentación'], ['jshell', 'pruebas rápidas']].forEach(function (h, k) { el('rect', { x: 28 + k * 100, y: 56, width: 90, height: 50, rx: 8, fill: '#fff', stroke: '#1565C0', 'stroke-width': 2 }, s); el('text', { x: 73 + k * 100, y: 78, 'text-anchor': 'middle', class: 'jvm-t', text: h[0] }, s); el('text', { x: 73 + k * 100, y: 96, 'text-anchor': 'middle', class: 'jvm-s', text: h[1] }, s); });
    el('rect', { x: 28, y: 122, width: 584, height: 84, rx: 12, fill: '#E8F6EF', stroke: '#2E7D32', 'stroke-width': 2 }, s); el('text', { x: 44, y: 146, class: 'jvm-t', fill: '#1B5E20', text: 'Entorno de ejecución' }, s);
    el('rect', { x: 44, y: 156, width: 250, height: 40, rx: 8, fill: '#fff', stroke: '#2E7D32' }, s); el('text', { x: 169, y: 181, 'text-anchor': 'middle', class: 'jvm-t', text: 'JVM (máquina virtual)' }, s);
    el('rect', { x: 310, y: 156, width: 286, height: 40, rx: 8, fill: '#fff', stroke: '#2E7D32' }, s); el('text', { x: 453, y: 181, 'text-anchor': 'middle', class: 'jvm-t', text: 'Biblioteca estándar (API)' }, s);
    el('text', { x: 470, y: 90, class: 'jvm-s', text: 'El IDE usa estas' }, s); el('text', { x: 470, y: 106, class: 'jvm-s', text: 'herramientas por ti.' }, s);
    /* print / println dinámico */
    var raiz = $('#ej-print'), card = $('.code-card', raiz);
    var jstr = function (t) { return '"' + String(t).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"'; };
    C.traza({
      raiz: raiz, id: 'CIB1-U3-T08-print', propuesta: { t1: 'Nombre: ', m1: 'print', t2: 'Ana', m2: 'println', t3: 'Grupo 301', m3: 'println' },
      programa: function (d) {
        var L = [[d.t1, d.m1], [d.t2, d.m2], [d.t3, d.m3]].filter(function (x) { return x[0] !== ''; });
        var src = 'public class Salida {\n    public static void main(String[] args) {\n' + L.map(function (x) { return '        System.out.' + x[1] + '(' + jstr(x[0]) + ');'; }).join('\n') + '\n    }\n}';
        var cd = $('pre.code-card__pre code', card); cd.textContent = src; delete card.dataset.listo; C.codigo(card);
        var t = new C.Traza(); t.l(1, 'Se declara la clase pública Salida (archivo Salida.java).'); t.l(2, 'Inicia el método main: aquí empieza la ejecución.');
        L.forEach(function (x, k) { if (x[1] === 'println') t.println(x[0]); else t.print(x[0]); t.l(3 + k, x[1] === 'println' ? 'println muestra «' + x[0] + '» y salta de línea.' : 'print muestra «' + x[0] + '»; el cursor queda en la misma línea.'); });
        t.l(3 + L.length, 'Termina main y el programa.'); return t;
      },
      resumen: function (d, t) { var n = t.out.split('\n').length - (t.out.slice(-1) === '\n' ? 1 : 0); return 'La consola muestra ' + n + ' línea' + (n === 1 ? '' : 's') + '.'; }
    });
    /* errores */
    var ER = [['int x = 5', 's', 'Falta el punto y coma: «\';\' expected».'], ['double prom = a + b / 2;   // promedio de a y b', 'l', 'Compila, pero divide solo b entre 2. Debe ser (a + b) / 2.'], ['System.out.printn("Hola");', 's', 'El método printn no existe: «cannot find symbol».'], ['if (edad > 18) { /* mayores de edad, incluye 18 */ }', 'l', 'Deja fuera a quien tiene 18. Debe ser edad >= 18.'], ['String nombre = "Ana;', 's', 'Falta cerrar la comilla: «unclosed string literal».'], ['double total = precio * 1.6;   // precio con IVA del 16 %', 'l', 'Multiplica por 1.6 en vez de 1.16.']];
    $('#err-lista').innerHTML = ER.map(function (e, k) { return '<div class="simb-fila"><code>' + esc(e[0]) + '</code><select id="err-' + k + '" aria-label="Tipo de error del fragmento ' + (k + 1) + '"><option value="">Elige…</option><option value="s">Sintáctico</option><option value="l">Lógico</option></select><small class="err-exp" hidden>' + esc(e[2]) + '</small></div>'; }).join('');
    $('#err-rev').addEventListener('click', function () { var b = 0; ER.forEach(function (e, k) { var s2 = $('#err-' + k), ok = s2.value === e[1]; s2.classList.toggle('is-ok', ok); s2.classList.toggle('is-mal', !ok); if (ok) b++; s2.parentNode.querySelector('.err-exp').hidden = false; }); (b === ER.length ? X.okMsg : X.aviso)($('#err-msg'), b + ' de ' + ER.length + ' correctos. Lee la explicación de cada uno.'); });
    var gL = function () {
      var T = ['Hola', 'mundo', 'CCH', 'Java', '2026', 'UNAM'], L = [0, 1, 2].map(function () { return [R.pick(T), R.pick(['print', 'println'])]; }), out = '';
      L.forEach(function (x) { out += x[0] + (x[1] === 'println' ? '\n' : ''); });
      var lineas = out.replace(/\n$/, '').split('\n').length;
      return { enun: '¿Cuántas líneas se ven en la consola?' + C.pre(L.map(function (x) { return 'System.out.' + x[1] + '("' + x[0] + '");'; }).join('\n')), campos: [{ et: 'Líneas', v: lineas }], resp: [['Consola', C.pre(out)], ['Regla', 'Solo println salta de línea al final.']], tag: 'print/println' };
    };
    var gQ = C.preg([
      { p: '¿Qué componente ejecuta el bytecode de un archivo .class?', ok: 'la JVM', no: ['javac', 'el IDE', 'javadoc'], r: 'La máquina virtual carga, verifica y ejecuta el bytecode.' },
      { p: 'Si la clase se llama <code>Promedio</code> y es pública, el archivo debe llamarse…', ok: '<code>Promedio.java</code>', no: ['<code>promedio.java</code>', '<code>Promedio.class</code>', '<code>main.java</code>'], r: 'El nombre del archivo coincide con la clase pública (mayúsculas incluidas).' },
      { p: 'La ejecución de un programa de Java empieza en…', ok: 'el método <code>main</code>', no: ['la primera línea del archivo', 'el método <code>println</code>', 'la clase Scanner'], r: '<code>public static void main(String[] args)</code>.' },
      { p: 'Un programa que compila pero calcula mal tiene un error…', ok: 'lógico', no: ['sintáctico', 'de compilación', 'léxico'], r: 'Se detecta con la prueba de escritorio.' },
      { p: '<code>System.out.println();</code> sin argumentos…', ok: 'solo salta de línea', no: ['no compila', 'imprime «null»', 'termina el programa'], r: 'Imprime un fin de línea.' },
      { p: 'Para PROGRAMAR en Java se instala…', ok: 'el JDK', no: ['solo la JVM', 'solo el navegador', 'PSeInt'], r: 'El JDK trae el compilador y las herramientas.' }
    ], 'entorno');
    banco([gL, gQ]);
  });

  /* ================= 3.9 Expresiones aritméticas ================= */
  C.pagina('CIB1-U3-T09', function () {
    J.ej('#ej-eval', 'CIB1-U3-T09-eval', { e: '(a + b) / 2 + a % 3 * 2', vars: 'a=7, b=4' });
    reto({ reto: '#form-reto', input: '#form-in', msg: '#form-msg', tabla: '#form-tabla', form: '#form-form', otro: '#form-otro',
      comparar: function (a, b) { return a.ty !== 'boolean' && a.ty !== 'String' && Math.abs(a.v - b.v) <= 1e-9 * Math.max(1, Math.abs(b.v)); },
      lista: [
        { t: 'Área del triángulo ' + M('A=\\dfrac{b\\,h}{2}'), tipos: { b: 'double', h: 'double' }, ok: 'b * h / 2', pruebas: [{ b: 6, h: 4 }, { b: 5, h: 3 }, { b: 2.5, h: 8 }], pista: 'Cuidado: 1 / 2 * b * h da 0 porque 1 / 2 es división entera.' },
        { t: 'Promedio de tres números ' + M('p=\\dfrac{a+b+c}{3}'), tipos: { a: 'double', b: 'double', c: 'double' }, ok: '(a + b + c) / 3', pruebas: [{ a: 8, b: 9, c: 7 }, { a: 10, b: 6, c: 5 }, { a: 7.5, b: 8, c: 9 }], pista: 'Sin paréntesis solo se divide c.' },
        { t: 'Hipotenusa ' + M('c=\\sqrt{x^2+y^2}'), tipos: { x: 'double', y: 'double' }, ok: 'Math.sqrt(x * x + y * y)', pruebas: [{ x: 3, y: 4 }, { x: 5, y: 12 }, { x: 1, y: 1 }], pista: 'Usa Math.sqrt y Math.pow(x, 2) o x * x.' },
        { t: 'Fórmula general ' + M('x=\\dfrac{-b+\\sqrt{b^2-4ac}}{2a}'), tipos: { a: 'double', b: 'double', c: 'double' }, ok: '(-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a)', pruebas: [{ a: 1, b: -3, c: 2 }, { a: 2, b: 5, c: 2 }, { a: 1, b: 2, c: 1 }], pista: 'El denominador completo 2 * a va entre paréntesis.' },
        { t: 'Área del círculo ' + M('A=\\pi r^2'), tipos: { r: 'double' }, ok: 'Math.PI * r * r', pruebas: [{ r: 1 }, { r: 2.5 }, { r: 10 }], pista: 'Usa Math.PI.' },
        { t: 'Celsius a Fahrenheit ' + M('F=\\dfrac{9}{5}\\,C+32'), tipos: { C: 'double' }, ok: '9.0 / 5 * C + 32', pruebas: [{ C: 0 }, { C: 25 }, { C: 100 }, { C: -40 }], pista: '9 / 5 es división entera (vale 1). Escribe 9.0 / 5 o 1.8.' },
        { t: 'Punto medio ' + M('m=\\dfrac{x_1+x_2}{2}'), tipos: { x1: 'double', x2: 'double' }, ok: '(x1 + x2) / 2', pruebas: [{ x1: 2, x2: 8 }, { x1: -3, x2: 4 }, { x1: 1.5, x2: 2.5 }] }
      ] });
    var PL = [['a / b', 1], ['a % b', 1], ['a + b * c', 0], ['(a + b) * c', 0], ['a / b * b + a % b', 1], ['a / 2.0', 0], ['(double) a / b', 1], ['a - b - c', 0], ['Math.max(a, b) % c', 1], ['Math.pow(a, 2) + b', 0], ['Math.sqrt(a * a)', 0], ['a + b / c', 1], ['"R = " + a + b', 0], ['"R = " + (a + b)', 0]];
    var gE = function () {
      var p = R.pick(PL), a = R.int(7, 30), b = R.int(2, 6), c = R.int(2, 5), E = { a: { v: a, ty: 'int' }, b: { v: b, ty: 'int' }, c: { v: c, ty: 'int' } }, r = J.evaluar(p[0], E), out = J.fmt(r.res.v, r.res.ty), imp = r.res.ty === 'String' ? r.res.v : out;
      return { enun: 'Con <code>int a = ' + a + ', b = ' + b + ', c = ' + c + ';</code> ¿qué imprime <code>System.out.println(' + esc(p[0]) + ');</code>? Escríbelo como Java lo muestra (por ejemplo <code>8.5</code>, <code>3.0</code> o <code>7</code>).', campos: [{ et: 'Salida', texto: [imp] }], resp: r.pasos.map(function (q) { return [q.regla, '<code>' + q.antes + '</code> ⟶ <code>' + q.despues + '</code>' + (q.nota ? '<br><span class="mx-nota">' + esc(q.nota) + '</span>' : '')]; }).concat([['Salida', C.pre(imp)]]), tag: 'evaluar' };
    };
    var gT = function () { var p = R.pick([['7 / 2', 'int'], ['7 / 2.0', 'double'], ['7 % 2', 'int'], ['Math.sqrt(16)', 'double'], ['Math.abs(-3)', 'int'], ['Math.round(2.6)', 'long'], ['Math.pow(2, 3)', 'double'], ['(int) 7.9', 'int'], ['"7" + 2', 'String'], ['Math.max(3, 4.5)', 'double']]), r = J.evaluar(p[0], {}); return X.opcion('¿De qué tipo es el resultado de <code>' + esc(p[0]) + '</code>?', '<code>' + p[1] + '</code>', ['int', 'double', 'long', 'String'].filter(function (x) { return x !== p[1]; }).map(function (x) { return '<code>' + x + '</code>'; }), [['Valor', code(J.fmt(r.res.v, r.res.ty)) + ' de tipo <code>' + r.res.ty + '</code>'], ['Regla', r.pasos.map(function (q) { return esc(q.regla) + (q.nota ? ': ' + esc(q.nota) : ''); }).join('<br>')]], { tag: 'tipos' }); };
    var gJ = C.preg([
      { p: '¿Cómo se escribe ' + M('\\dfrac{a+b}{c+d}') + ' en Java?', ok: '<code>(a + b) / (c + d)</code>', no: ['<code>a + b / c + d</code>', '<code>(a + b) / c + d</code>', '<code>a + b / (c + d)</code>'], r: 'Numerador y denominador completos van entre paréntesis.' },
      { p: '¿Cómo se escribe ' + M('x^3') + ' en Java?', ok: '<code>Math.pow(x, 3)</code> o <code>x * x * x</code>', no: ['<code>x ^ 3</code>', '<code>x ** 3</code>', '<code>pow x 3</code>'], r: 'En Java ^ es XOR, no potencia.' },
      { p: 'Después de <code>int x = 5; x += 3; x++;</code> x vale…', ok: '9', no: ['8', '6', '5'], r: '5 + 3 = 8; luego x++ suma 1: 9.' },
      { p: '<code>Math.round(-2.5)</code> devuelve…', ok: '<code>-2</code>', no: ['<code>-3</code>', '<code>-2.5</code>', '<code>-3.0</code>'], r: 'round redondea los .5 hacia arriba (hacia +∞): ⌊−2.5 + 0.5⌋ = −2.' }
    ], 'traducción');
    banco([gE, gT, gJ]);
  });

  /* ================= 3.10 Scanner ================= */
  C.pagina('CIB1-U3-T10', function () {
    C.traza({
      raiz: '#ej-area', id: 'CIB1-U3-T10-area', propuesta: { base: '6', altura: '4' },
      validar: function (d) { return isFinite(num(d.base)) && isFinite(num(d.altura)) && String(d.base).trim() && String(d.altura).trim() ? null : 'Escribe dos números (usa punto decimal).'; },
      programa: function (d) {
        var t = new C.Traza(), b = num(d.base), h = num(d.altura), J2 = J.jd;
        t.l(1, 'Se importa la clase Scanner del paquete java.util.'); t.l(3, 'Declaración de la clase AreaTriangulo.'); t.l(4, 'Inicia main.');
        t.set('entrada', 'Scanner(System.in)'); t.l(5, 'Se instancia el objeto entrada, conectado al teclado.');
        t.print('Base: '); t.l(6, 'print deja el cursor en la misma línea para que se escriba ahí.');
        t.set('base', b); t.println(String(d.base).trim()); t.l(7, 'nextDouble() espera; se teclea ' + String(d.base).trim() + ' + Enter y se guarda como double: ' + J2(b) + '.');
        t.print('Altura: '); t.l(8, 'Mensaje para la altura.');
        t.set('altura', h); t.println(String(d.altura).trim()); t.l(9, 'nextDouble() lee ' + J2(h) + '.');
        var a = b * h / 2; t.set('area', a); t.l(10, 'area = ' + J2(b) + ' * ' + J2(h) + ' / 2 = ' + J2(a) + '.');
        t.println('Área = ' + J2(a)); t.l(11, 'Concatenación: "Área = " + ' + J2(a) + '. Un double siempre muestra punto decimal.');
        t.l(12, 'Se cierra el Scanner.'); return t;
      },
      resumen: function (d, t) { return 'Consola final: <code>' + esc(t.out.trim().split('\n').pop()) + '</code>'; }
    });
    var TI = [['Edad de una persona (0 a 120)', ['byte']], ['Año de nacimiento (por ejemplo 2009)', ['short']], ['Habitantes de la CDMX (unos 9 millones)', ['int']], ['Habitantes del mundo (unos 8 mil millones)', ['long']], ['¿Tiene beca?', ['boolean']], ['Letra del grupo', ['char']], ['Estatura en metros (1.68)', ['float', 'double']]], TT = ['byte', 'short', 'int', 'long', 'float', 'double', 'boolean', 'char'];
    $('#tipo-lista').innerHTML = TI.map(function (x, k) { return '<label class="simb-fila" for="tipo-' + k + '"><span>' + esc(x[0]) + '</span><select id="tipo-' + k + '"><option value="">Elige…</option>' + TT.map(function (t) { return '<option>' + t + '</option>'; }).join('') + '</select></label>'; }).join('');
    $('#tipo-rev').addEventListener('click', function () { var b = 0; TI.forEach(function (x, k) { var s = $('#tipo-' + k), ok = x[1].indexOf(s.value) >= 0; s.classList.toggle('is-ok', ok); s.classList.toggle('is-mal', !ok); if (ok) b++; }); (b === TI.length ? X.okMsg : X.aviso)($('#tipo-msg'), b + ' de ' + TI.length + ' correctos.' + (b < TI.length ? ' Revisa los rangos de la tabla: byte hasta 127, short hasta 32 767, int hasta unos 2 147 millones.' : ' Para la estatura sirven float o double; en la práctica se usa double.')); });
    var gM = C.preg([
      { p: 'Para leer un número con decimales se usa…', ok: '<code>sc.nextDouble()</code>', no: ['<code>sc.nextInt()</code>', '<code>sc.nextChar()</code>', '<code>sc.readDouble()</code>'], r: 'nextDouble devuelve double.' },
      { p: 'Para leer el nombre completo «Ana López» (con espacio) se usa…', ok: '<code>sc.nextLine()</code>', no: ['<code>sc.next()</code>', '<code>sc.nextString()</code>', '<code>sc.nextChar()</code>'], r: 'next() lee solo hasta el espacio; nextLine() lee el resto de la línea.' },
      { p: 'Para leer un carácter se escribe…', ok: '<code>sc.next().charAt(0)</code>', no: ['<code>sc.nextChar()</code>', '<code>sc.nextLine(0)</code>', '<code>sc.char()</code>'], r: 'Scanner no tiene nextChar.' },
      { p: '¿Qué instrucción va antes de la clase para poder usar Scanner?', ok: '<code>import java.util.Scanner;</code>', no: ['<code>import Scanner;</code>', '<code>include java.util.Scanner</code>', '<code>using Scanner;</code>'], r: 'Scanner está en el paquete java.util.' },
      { p: 'Si se teclea <code>hola</code> cuando el programa espera <code>nextInt()</code>…', ok: 'se lanza <code>InputMismatchException</code>', no: ['se guarda 0', 'se guarda «hola»', 'el compilador marca error'], r: 'Es un error en tiempo de ejecución (excepción).' },
      { p: '¿Cuál es el valor máximo de un <code>byte</code>?', ok: '127', no: ['255', '128', '32 767'], r: '8 bits con signo: −128 a 127.' }
    ], 'Scanner');
    var RG = [['byte', -128, 127], ['short', -32768, 32767], ['int', -2147483648, 2147483647]];
    var gR = function () { var v = R.pick([R.int(0, 127), R.int(128, 32767), R.int(32768, 2000000), -R.int(1, 128), -R.int(129, 32768)]), t = RG.filter(function (r) { return v >= r[1] && v <= r[2]; })[0][0]; return X.opcion('¿Cuál es el tipo entero más pequeño que puede guardar ' + v + '?', '<code>' + t + '</code>', ['byte', 'short', 'int', 'long'].filter(function (x) { return x !== t; }).map(function (x) { return '<code>' + x + '</code>'; }), [['Rangos', 'byte: −128 a 127 · short: −32 768 a 32 767 · int: −2 147 483 648 a 2 147 483 647']], { tag: 'tipos' }); };
    var gA = function () { var b = R.int(2, 15), h = R.int(2, 15); return { enun: 'Se ejecuta <code>AreaTriangulo</code> y se teclean ' + b + ' y ' + h + '. ¿Qué muestra la última línea?', campos: [{ et: 'Salida', texto: ['Área = ' + J.jd(b * h / 2)] }], resp: [['Cálculo', M('\\dfrac{' + b + '\\cdot ' + h + '}{2}=' + (b * h / 2))], ['Formato', 'area es double: se imprime ' + J.jd(b * h / 2) + ' (con punto decimal).']], tag: 'salida' }; };
    banco([gM, gR, gA]);
  });

  /* ================= 3.11 Condicionales en Java ================= */
  C.pagina('CIB1-U3-T11', function () {
    C.traza({
      raiz: '#ej-imcj', id: 'CIB1-U3-T11-imc', propuesta: { peso: '70', est: '1.75' },
      validar: function (d) { var p = num(d.peso), e = num(d.est); return p > 0 && e > 0.3 && e < 2.6 ? null : 'Escribe un peso (kg) y una estatura en metros.'; },
      programa: function (d) {
        var t = new C.Traza(), p = num(d.peso), e = num(d.est), imc = p / (e * e), f = function (x) { return J.jd(x); };
        t.l(5, 'Se crea el Scanner.'); t.print('Peso (kg): '); t.l(6, 'Mensaje.'); t.set('peso', p); t.println(String(d.peso).trim()); t.l(7, 'Se lee el peso.');
        t.print('Estatura (m): '); t.l(8, 'Mensaje.'); t.set('estatura', e); t.println(String(d.est).trim()); t.l(9, 'Se lee la estatura.');
        t.set('imc', imc); t.l(10, 'imc = ' + f(p) + ' / (' + f(e) + ' * ' + f(e) + ') = ' + f(imc) + '.');
        var C2 = [[11, 18.5, 12, 'Bajo peso'], [13, 25, 14, 'Peso normal'], [15, 30, 16, 'Sobrepeso']], hecho = false;
        for (var k = 0; k < C2.length; k++) { var ok = imc < C2[k][1]; t.l(C2[k][0], '¿imc < ' + C2[k][1] + '? ' + (ok ? 'true: se ejecuta este bloque y se saltan los demás.' : 'false: se pasa al siguiente else.')); if (ok) { t.println(C2[k][3]); t.l(C2[k][2], 'Se imprime «' + C2[k][3] + '».'); hecho = true; break; } }
        if (!hecho) { t.l(17, 'Ninguna condición fue verdadera: se ejecuta el else final.'); t.println('Obesidad'); t.l(18, 'Se imprime «Obesidad».'); }
        t.l(20, 'Fin de main.'); return t;
      },
      resumen: function (d, t) { return 'Rama ejecutada: <b>' + esc(t.out.trim().split('\n').pop()) + '</b>'; }
    });
    var CASOS = [[[5, 6], 'Lunes · engomado amarillo'], [[7, 8], 'Martes · engomado rosa'], [[3, 4], 'Miércoles · engomado rojo'], [[1, 2], 'Jueves · engomado verde'], [[9, 0], 'Viernes · engomado azul']];
    function brk() {
      var d = parseInt($('#brk-d').value, 10), sin = $('#brk-sin').checked, out = 'Último dígito de la placa: ' + (isNaN(d) ? '' : d) + '\n', k = CASOS.findIndex(function (c) { return c[0].indexOf(d) >= 0; });
      if (isNaN(d)) { $('#brk-out').textContent = 'Escribe un dígito.'; return; }
      if (k < 0) out += 'Dígito no válido\n';
      else if (!sin) out += CASOS[k][1] + '\n';
      else { for (var j = k; j < CASOS.length; j++) out += CASOS[j][1] + '\n'; out += 'Dígito no válido\n'; }
      $('#brk-out').textContent = out + (sin && k >= 0 ? '\n// Sin break, la ejecución «cae» por todos los casos siguientes y el default.' : '');
    }
    $('#brk-form').addEventListener('submit', function (e) { e.preventDefault(); brk(); }); brk();
    var gP = function () { var n = R.int(-20, 40), tipo = R.int(0, 2), src, out;
      if (tipo === 0) { src = 'if (n % 2 == 0) {\n    System.out.println("par");\n} else {\n    System.out.println("impar");\n}'; out = n % 2 === 0 ? 'par' : 'impar'; }
      else if (tipo === 1) { src = 'if (n > 0) {\n    System.out.println("positivo");\n} else if (n < 0) {\n    System.out.println("negativo");\n} else {\n    System.out.println("cero");\n}'; out = n > 0 ? 'positivo' : n < 0 ? 'negativo' : 'cero'; }
      else { src = 'if (n >= 10 && n <= 20) {\n    System.out.println("dentro");\n}\nSystem.out.println("fin");'; out = (n >= 10 && n <= 20 ? 'dentro\n' : '') + 'fin'; }
      return { enun: 'Con <code>int n = ' + n + ';</code> ¿qué imprime? (si son varias líneas, sepáralas con un espacio)' + C.pre(src), campos: [{ et: 'Salida', texto: [out.replace(/\n/g, ' ')] }], resp: [['Consola', C.pre(out)]], tag: 'if' }; };
    var gS = function () { var d = R.int(0, 9), k = CASOS.findIndex(function (c) { return c[0].indexOf(d) >= 0; }), sin = R.pick([false, true]), L = sin ? CASOS.slice(k).map(function (c) { return c[1]; }).concat(['Dígito no válido']) : [CASOS[k][1]];
      return { enun: 'En <code>NoCircula</code>' + (sin ? ' <b>sin ningún break</b>' : '') + ', con el dígito ' + d + ', ¿cuántas líneas se imprimen después del mensaje de entrada?', campos: [{ et: 'Líneas', v: L.length }], resp: [['Salida', C.pre(L.join('\n'))], ['Regla', sin ? 'Sin break la ejecución continúa por todos los casos siguientes, incluido default.' : 'El break termina el switch.']], tag: 'switch' }; };
    var gN = C.preg([
      { p: '¿Qué imprime <code>int n = -5; if (n &gt; 0); System.out.println("positivo");</code>?', ok: 'positivo (siempre se imprime)', no: ['nada', 'no compila', 'negativo'], r: 'El ; después del paréntesis es una sentencia vacía: el if controla esa sentencia nula.' },
      { p: 'En un <code>switch</code>, la palabra que atiende cualquier valor no listado es…', ok: '<code>default</code>', no: ['<code>else</code>', '<code>otherwise</code>', '<code>case *</code>'], r: 'Equivale a «De Otro Modo» de PSeInt.' },
      { p: 'Para clasificar una calificación real en rangos (0–5.9, 6–7.9, 8–10) conviene…', ok: '<code>if-else-if</code>', no: ['<code>switch</code>', 'un if simple', 'un do-while'], r: 'switch compara valores exactos, no rangos de números reales.' },
      { p: '¿Qué tipo NO puede usarse en la expresión de un switch clásico?', ok: '<code>double</code>', no: ['<code>int</code>', '<code>char</code>', '<code>String</code>'], r: 'switch admite enteros (salvo long), char, String y enumeraciones.' }
    ], 'sentencias');
    banco([gP, gS, gN]);
  });

  /* ================= 3.12 Ciclos en Java ================= */
  C.pagina('CIB1-U3-T12', function () {
    /* G25 (2026-12-29): diagramas de flujo de los ciclos (condición antes y después) */
    $$('.fl-ciclo-fig').forEach(function (s) {
      var cuerpo = [{ t: 'sal', x: 'Imprimir i' }, { t: 'pro', x: 'i <- i + 1' }];
      C.flujo(s, s.dataset.ciclo === 'despues'
        ? [{ t: 'ini' }, { t: 'pro', x: 'i <- 1' }, { t: 'repetir', x: 'i <= 5', cuerpo: cuerpo }, { t: 'fin' }]
        : [{ t: 'ini' }, { t: 'pro', x: 'i <- 1' }, { t: 'mientras', x: 'i <= 5', cuerpo: cuerpo }, { t: 'fin' }]);
    });
    var CMP = { '<=': function (a, b) { return a <= b; }, '<': function (a, b) { return a < b; }, '>=': function (a, b) { return a >= b; }, '>': function (a, b) { return a > b; }, '!=': function (a, b) { return a !== b; } };
    X.ejemplo({
      raiz: '#ej-for', id: 'CIB1-U3-T12-for', propuesta: { ini: '1', op: '<=', lim: '10', inc: '3' },
      validar: function (d) { return [d.ini, d.lim, d.inc].every(function (x) { return /^-?\d+$/.test(String(x).trim()); }) ? null : 'Usa números enteros.'; },
      preparar: function (d) {
        var i = +d.ini, lim = +d.lim, inc = +d.inc, V = [], out = '', inf = false;
        while (true) { var c = CMP[d.op](i, lim); V.push({ i: i, c: c }); if (!c) break; out += i + ' '; if (V.length > 20) { inf = true; break; } i += inc; }
        return { d: d, V: V, out: out, inf: inf, src: 'for (int i = ' + d.ini + '; i ' + d.op + ' ' + d.lim + '; i += ' + d.inc + ') {\n    System.out.print(i + " ");\n}' };
      },
      resumen: function (r) { var n = r.V.filter(function (v) { return v.c; }).length; return r.inf ? '<b class="text-danger">Ciclo infinito:</b> la condición nunca se vuelve falsa (se muestran las primeras 20 vueltas).' : n + ' vuelta' + (n === 1 ? '' : 's') + ' · consola: <code>' + esc(r.out || '(nada)') + '</code>'; },
      pasos: function (r) {
        var L = [['Inicialización', 'Se ejecuta una sola vez: <code>i = ' + r.d.ini + '</code>.']];
        r.V.forEach(function (v, k) { L.push([v.c ? 'Vuelta ' + (k + 1) : 'Salida del ciclo', '¿' + v.i + ' ' + esc(r.d.op) + ' ' + r.d.lim + '? <b>' + v.c + '</b>' + (v.c ? ' → imprime <code>' + v.i + ' </code> y actualiza <code>i += ' + r.d.inc + '</code> → ' + (v.i + +r.d.inc) : ' → termina el for.')]); });
        if (r.inf) L.push(['Ciclo infinito', 'Con este incremento la variable de control nunca hace falsa la condición. Revisa la actualización.']);
        return L;
      },
      dibujar: function (r, i, raiz) { $('#for-code', raiz).textContent = r.src; }
    });
    C.traza({
      raiz: '#ej-suma', id: 'CIB1-U3-T12-suma', propuesta: { xs: '4, 6, 5, 0' },
      validar: function (d) { var L = String(d.xs || '').split(/[,;\s]+/).filter(Boolean); if (!L.length || L.some(function (x) { return !/^-?\d+$/.test(x); })) return 'Escribe enteros separados por comas.'; if (L.indexOf('0') < 0) return 'Agrega el 0 (centinela); si no, el programa seguiría esperando datos.'; if (L.length > 10) return 'Máximo 10 datos.'; return null; },
      programa: function (d) {
        var L = String(d.xs).split(/[,;\s]+/).filter(Boolean).map(Number), t = new C.Traza(), k = 0, suma = 0, cuenta = 0;
        t.set('suma', 0); t.set('cuenta', 0); t.l(6, 'Acumulador y contador inician en 0.');
        t.print('Número (0 para terminar): '); t.l(7, 'Mensaje.'); var x = L[k++]; t.set('x', x); t.println(x); t.l(8, 'Se lee el primer dato: x = ' + x + '.');
        while (true) {
          var c = x !== 0; t.l(9, '¿x != 0? ' + x + ' != 0 → ' + c + '.');
          if (!c) break;
          suma += x; t.set('suma', suma); t.l(10, 'Acumulador: suma = ' + suma + '.');
          cuenta++; t.set('cuenta', cuenta); t.l(11, 'Contador: cuenta = ' + cuenta + '.');
          t.print('Número (0 para terminar): '); t.l(12, 'Mensaje.'); x = L[k++]; t.set('x', x); t.println(x); t.l(13, 'Se lee x = ' + x + ' (modificación de estado).');
        }
        t.println('Datos: ' + cuenta + ', suma: ' + suma); t.l(15, 'Se muestra el resultado; el 0 no se cuenta.');
        return t;
      },
      resumen: function (d, t) { return 'Última línea: <code>' + esc(t.out.trim().split('\n').pop()) + '</code>'; }
    });
    var gF = function () { var a = R.int(0, 5), b = a + R.int(3, 15), inc = R.pick([1, 2, 3]), op = R.pick(['<', '<=']), n = 0; for (var i = a; op === '<' ? i < b : i <= b; i += inc) n++; return { enun: '¿Cuántas veces se ejecuta el cuerpo de <code>for (int i = ' + a + '; i ' + op + ' ' + b + '; i += ' + inc + ')</code>?', campos: [{ et: 'Vueltas', v: n }], resp: [['Valores de i', Array.from({ length: n }, function (_, j) { return a + j * inc; }).join(', ') + (n ? '' : '(ninguno)')], ['Fin', 'Con i = ' + (a + n * inc) + ' la condición es falsa.']], tag: 'for' }; };
    var gW = function () { var n = R.int(2, 6), s = 0, i = 1; while (i <= n) { s += i * i; i++; } return { enun: '¿Qué imprime?' + C.pre('int i = 1, s = 0;\nwhile (i <= ' + n + ') {\n    s += i * i;\n    i++;\n}\nSystem.out.println(s);'), campos: [{ et: 'Salida', v: s }], resp: [['Acumulador', M(Array.from({ length: n }, function (_, j) { return (j + 1) + '^2'; }).join('+') + '=' + s)]], tag: 'while' }; };
    var gD = C.preg([
      { p: '¿Cuántas veces se imprime «Hola»? <code>int i = 10; do { System.out.println("Hola"); i++; } while (i &lt; 5);</code>', ok: '1', no: ['0', '5', 'infinitas'], r: 'do-while ejecuta el cuerpo antes de evaluar la condición.' },
      { p: '¿Cuántas veces se imprime «Hola»? <code>int i = 10; while (i &lt; 5) { System.out.println("Hola"); i++; }</code>', ok: '0', no: ['1', '5', 'infinitas'], r: 'La condición es falsa desde el principio.' },
      { p: '¿Qué ocurre con <code>for (int i = 0; i &lt; 10; i--)</code>?', ok: 'es un ciclo (prácticamente) infinito: i se aleja del límite', no: ['se ejecuta 10 veces', 'no se ejecuta', 'no compila'], r: 'La actualización hace a i cada vez más pequeño; la condición i < 10 sigue siendo verdadera.' },
      { p: '<code>Repetir … Hasta Que x = 0</code> se traduce a Java como…', ok: '<code>do { … } while (x != 0);</code>', no: ['<code>do { … } while (x == 0);</code>', '<code>while (x == 0) { … }</code>', '<code>for (x = 0;;) { … }</code>'], r: 'Repetir termina cuando la condición es verdadera; do-while sigue mientras es verdadera: se niega.' },
      { p: 'Para un menú que debe mostrarse al menos una vez conviene…', ok: '<code>do-while</code>', no: ['<code>for</code>', '<code>while</code>', '<code>switch</code> solo'], r: 'El cuerpo se ejecuta antes de evaluar.' }
    ], 'ciclos');
    banco([gF, gW, gD]);
  });
  /* ===== Ejemplos agregados (README §11.0): 3.1 A1 y A3, 3.3 A5, 3.7 A11 y A12 ===== */
  C.pagina('CIB1-U3-T01', function () {
    C.ejDatos({ raiz: '#ej-prob', id: 'CIB1-U3-T01-prob', campo: 'p', propuesta: 'pasto', color: '#7B3FA0', datos: {
      pasto: { n: 'Pasto para un terreno', pasos: [
        ['Situación', 'Se quiere sembrar pasto en un terreno rectangular de 12 m de largo y 8 m de ancho. El pasto se vende por metro cuadrado.'],
        ['Estado inicial (datos)', 'Se conocen el largo (12 m) y el ancho (8 m).'],
        ['Meta (incógnita)', 'Saber cuántos metros cuadrados de pasto hay que comprar.'],
        ['Condición', 'El área de un rectángulo es largo × ancho y el pasto se compra en m².'],
        ['Camino de solución', 'Multiplicar: 12 × 8 = <b>96 m²</b>.'],
        ['¿Lo resuelve una computadora?', 'Sí: basta una secuencia finita de instrucciones precisas (leer el largo, leer el ancho, multiplicar y mostrar).']] },
      cambio: { n: 'Cambio de un billete', pasos: [
        ['Situación', 'Una persona paga con un billete de 200 pesos una compra de 135 pesos.'],
        ['Estado inicial (datos)', 'Se conocen lo que se paga (200) y lo que cuesta la compra (135).'],
        ['Meta (incógnita)', 'Cuánto cambio entregar y con qué billetes o monedas.'],
        ['Condición', 'El cambio es lo pagado menos el precio, y debe darse con las piezas disponibles.'],
        ['Camino de solución', '200 − 135 = <b>65 pesos</b>: un billete de 50, una moneda de 10 y una de 5.'],
        ['¿Lo resuelve una computadora?', 'Sí: una caja registradora resta y elige piezas de mayor a menor valor.']] },
      promedio: { n: '¿Mi promedio alcanza 8?', pasos: [
        ['Situación', 'Un alumno tiene 7, 9 y 8.5 en tres exámenes y quiere saber si su promedio llega a 8.'],
        ['Estado inicial (datos)', 'Las tres calificaciones: 7, 9 y 8.5.'],
        ['Meta (incógnita)', 'Saber si el promedio es mayor o igual que 8.'],
        ['Condición', 'Promedio = suma de las calificaciones entre el número de calificaciones.'],
        ['Camino de solución', M('\\dfrac{7+9+8.5}{3}=\\dfrac{24.5}{3}\\approx 8.17') + '; como 8.17 ≥ 8, <b>sí alcanza</b>.'],
        ['¿Lo resuelve una computadora?', 'Sí: sumar, dividir y comparar son instrucciones precisas.']] },
      ruta: { n: 'Llegar al plantel a tiempo', pasos: [
        ['Situación', 'Una alumna sale de su casa a las 6:10 y debe entrar al plantel antes de las 7:00.'],
        ['Estado inicial (datos)', 'Hora de salida 6:10; camina 10 min a la parada y el transporte tarda 35 min.'],
        ['Meta (incógnita)', 'Saber si llega antes de las 7:00.'],
        ['Condición', 'Hora de llegada = salida + tiempo caminando + tiempo en transporte.'],
        ['Camino de solución', '6:10 + 10 min + 35 min = <b>6:55</b>: llega a tiempo, con 5 minutos de margen.'],
        ['¿Lo resuelve una computadora?', 'Sí, como una aplicación de mapas; pero el tráfico cambia, así que el resultado real tiene incertidumbre.']] }
    } });
    var T = function (n, det, dec, rep, cl) { return { n: n, pasos: [['El problema', n + '.'], ['¿Mismas entradas, misma salida?', det], ['¿Hay decisiones?', dec], ['¿Hay pasos que se repiten?', rep], ['Clasificación', cl]] }; };
    C.ejDatos({ raiz: '#ej-tipo', id: 'CIB1-U3-T01-tipo', campo: 'p', propuesta: 'iva', color: '#00838F', datos: {
      iva: T('Calcular el IVA de un precio', 'Sí: con el mismo precio siempre sale el mismo IVA (precio × 0.16).', 'No.', 'No.', '<b>Determinístico y secuencial.</b>'),
      clientes: T('Estimar los clientes de mañana', 'No: la llegada de clientes tiene incertidumbre; solo se estima.', 'No necesariamente.', 'Sí, si se estima con el promedio de días anteriores: «sumar un día» se repite.', '<b>Probabilístico y cíclico.</b>'),
      boleto: T('Precio del boleto según la edad', 'Sí: con la misma edad siempre sale el mismo precio.', 'Sí: ¿la persona es menor de edad?', 'No.', '<b>Determinístico y condicional.</b>'),
      promedio: T('Promedio de las 40 calificaciones de un grupo', 'Sí: con las mismas 40 calificaciones sale el mismo promedio.', 'No.', 'Sí: «leer una calificación y sumarla» se repite 40 veces.', '<b>Determinístico y cíclico.</b>'),
      moneda: T('Simular el lanzamiento de una moneda', 'No: el resultado (águila o sol) depende del azar.', 'No.', 'No (un solo lanzamiento).', '<b>Probabilístico y secuencial.</b>'),
      clave: T('Pedir la contraseña hasta que sea correcta', 'Sí: con los mismos intentos el programa responde igual.', 'Sí: ¿la contraseña es correcta?', 'Sí: se vuelve a pedir mientras sea incorrecta.', '<b>Determinístico, condicional y cíclico.</b>')
    } });
  });
  C.pagina('CIB1-U3-T03', function () {
    var ps = function (s) { return C.pre(s); };
    var D = {
      cf: { n: 'Convertir °C a °F', fl: [{ t: 'ini' }, { t: 'sal', x: 'Escribir "Grados Celsius:"' }, { t: 'ent', x: 'Leer c' }, { t: 'pro', x: 'f <- 9/5*c + 32' }, { t: 'sal', x: 'Escribir f' }, { t: 'fin' }], pasos: [
        ['Algoritmo', '<ol class="mb-0"><li>Inicio.</li><li>Pedir y leer los grados Celsius (c).</li><li>Calcular ' + M('f=\\dfrac{9}{5}c+32') + '.</li><li>Mostrar f.</li><li>Fin.</li></ol>'],
        ['Propiedades de Knuth', 'Finito (5 pasos), definido (cada paso tiene un solo significado), con una entrada (c), una salida (f) y efectivo (solo aritmética).'],
        ['Diagrama de flujo', 'Terminal → paralelogramo (pedir y leer c) → rectángulo (cálculo) → paralelogramo (mostrar f) → terminal.'],
        ['Pseudocódigo (PSeInt)', ps('Algoritmo CelsiusAFahrenheit\n\tDefinir c, f Como Real\n\tEscribir "Grados Celsius:"\n\tLeer c\n\tf <- 9/5 * c + 32\n\tEscribir "Fahrenheit: ", f\nFinAlgoritmo')],
        ['Prueba con datos', 'c = 25 → f = 77; c = 100 → f = 212 (punto de ebullición del agua): resultados conocidos, el algoritmo es correcto.']] },
      prom: { n: 'Promedio de tres calificaciones', fl: [{ t: 'ini' }, { t: 'ent', x: 'Leer a, b, c' }, { t: 'pro', x: 'p <- (a + b + c)/3' }, { t: 'sal', x: 'Escribir p' }, { t: 'fin' }], pasos: [
        ['Algoritmo', '<ol class="mb-0"><li>Inicio.</li><li>Leer las tres calificaciones a, b y c.</li><li>Calcular ' + M('p=\\dfrac{a+b+c}{3}') + '.</li><li>Mostrar p.</li><li>Fin.</li></ol>'],
        ['Propiedades de Knuth', 'Finito (5 pasos), definido, con tres entradas, una salida y efectivo.'],
        ['Diagrama de flujo', 'Terminal → paralelogramo (leer a, b, c) → rectángulo (promedio) → paralelogramo (mostrar) → terminal.'],
        ['Pseudocódigo (PSeInt)', ps('Algoritmo Promedio\n\tDefinir a, b, c, p Como Real\n\tLeer a, b, c\n\tp <- (a + b + c) / 3\n\tEscribir "Promedio: ", p\nFinAlgoritmo')],
        ['Prueba con datos', '7, 9 y 8.5 → ' + M('p=\\dfrac{24.5}{3}\\approx 8.17') + '; 10, 10 y 10 → p = 10.']] },
      iva: { n: 'Precio con IVA', fl: [{ t: 'ini' }, { t: 'ent', x: 'Leer precio' }, { t: 'pro', x: 'total <- precio*1.16' }, { t: 'sal', x: 'Escribir total' }, { t: 'fin' }], pasos: [
        ['Algoritmo', '<ol class="mb-0"><li>Inicio.</li><li>Leer el precio sin IVA.</li><li>Calcular total = precio × 1.16 (precio más 16 %).</li><li>Mostrar total.</li><li>Fin.</li></ol>'],
        ['Propiedades de Knuth', 'Finito, definido, con una entrada (precio), una salida (total) y efectivo.'],
        ['Diagrama de flujo', 'Terminal → paralelogramo (leer precio) → rectángulo (total) → paralelogramo (mostrar) → terminal.'],
        ['Pseudocódigo (PSeInt)', ps('Algoritmo PrecioConIVA\n\tDefinir precio, total Como Real\n\tLeer precio\n\ttotal <- precio * 1.16\n\tEscribir "Total: ", total\nFinAlgoritmo')],
        ['Prueba con datos', 'precio = 250 → total = 290; precio = 99.5 → total = 115.42.']] }
    };
    C.ejDatos({ raiz: '#ej-tres', id: 'CIB1-U3-T03-tres', campo: 'p', propuesta: 'cf', datos: D,
      dibujar: function (v, i, raiz) { var svg = $('svg', raiz); C.flujo(svg, v.fl); svg.classList.toggle('fl-tenue', i >= 0 && i < 2); } });
  });
  C.pagina('CIB1-U3-T07', function () {
    var V = [['j10', '1.0', '1996'], ['j5', '5.0', '2004'], ['j8', '8', '2014'], ['j11', '11', '2018'], ['j17', '17', '2021'], ['j21', '21', '2023']];
    var D = {
      j10: { n: 'JDK 1.0', pasos: [['Fecha', 'Enero de 1996: Sun publica el primer kit de desarrollo de Java.'], ['Novedad principal', 'El lenguaje, la JVM, el bytecode y las bibliotecas iniciales (AWT para ventanas, applets para el navegador).'], ['Ejemplo de código', C.pre('public class Hola {\n    public static void main(String[] args) {\n        System.out.println("Hola, mundo");\n    }\n}')], ['Por qué importa', '«Escribe una vez, ejecuta en cualquier lugar»: el mismo .class corre en cualquier sistema con JVM.']] },
      j5: { n: 'J2SE 5.0', pasos: [['Fecha', 'Septiembre de 2004.'], ['Novedad principal', 'Genéricos, ciclo for mejorado, autoboxing, enum, argumentos variables y anotaciones.'], ['Ejemplo de código', C.pre('ArrayList<String> nombres = new ArrayList<String>();\nnombres.add("Ana");\nfor (String n : nombres) {\n    System.out.println(n);\n}')], ['Por qué importa', 'Las colecciones indican el tipo de sus elementos y el compilador lo verifica (Cibernética II, temática 2.8).']] },
      j8: { n: 'Java SE 8', pasos: [['Fecha', 'Marzo de 2014.'], ['Novedad principal', 'Expresiones lambda, streams y la nueva API de fechas (java.time).'], ['Ejemplo de código', C.pre('List<Integer> xs = Arrays.asList(3, 8, 5);\nxs.forEach(x -> System.out.println(x * 2));')], ['Por qué importa', 'Agrega un estilo funcional; las lambdas se usan, por ejemplo, para atender botones en Swing (Cibernética II, Unidad 4).']] },
      j11: { n: 'Java SE 11', pasos: [['Fecha', 'Septiembre de 2018: versión de soporte extendido (LTS).'], ['Novedad principal', 'Ejecutar un archivo fuente sin compilarlo antes (java Hola.java) y cliente HTTP estándar; var (desde Java 10) se admite en parámetros de lambdas.'], ['Ejemplo de código', C.pre('// sin javac previo:\n//   java Hola.java\nvar saludo = "Hola";   // el tipo String se infiere\nSystem.out.println(saludo);')], ['Por qué importa', 'Primera LTS con el ritmo de una versión nueva cada seis meses.']] },
      j17: { n: 'Java SE 17', pasos: [['Fecha', 'Septiembre de 2021: versión LTS.'], ['Novedad principal', 'Clases selladas; es la primera LTS con records (Java 16) y bloques de texto (Java 15).'], ['Ejemplo de código', C.pre('record Punto(int x, int y) { }\n\nPunto p = new Punto(3, 4);\nSystem.out.println(p);   // Punto[x=3, y=4]')], ['Por qué importa', 'Un record crea en una línea una clase con atributos, constructor, getters, equals y toString.']] },
      j21: { n: 'Java SE 21', pasos: [['Fecha', 'Septiembre de 2023: versión LTS (la usada como referencia en estas páginas).'], ['Novedad principal', 'Hilos virtuales, coincidencia de patrones en switch y patrones de record.'], ['Ejemplo de código', C.pre('Object o = 42;\nString s = switch (o) {\n    case Integer i -> "entero " + i;\n    case String t  -> "texto " + t;\n    default        -> "otro";\n};')], ['Por qué importa', 'Programas concurrentes más sencillos y decisiones por tipo más legibles.']] }
    };
    C.ejDatos({ raiz: '#ej-jver', id: 'CIB1-U3-T07-jver', campo: 'v', propuesta: 'j21', datos: D, dibujar: function (v, i, raiz) {
      var svg = $('svg', raiz), o = '<line x1="50" y1="80" x2="590" y2="80" stroke="#cbd5e1" stroke-width="6" stroke-linecap="round"/>';
      V.forEach(function (x, k) { var cx = 50 + k * 108, on = x[0] === v._k; o += '<g class="' + (on ? 'jv-on' : '') + '"><circle cx="' + cx + '" cy="80" r="' + (on ? 22 : 14) + '" fill="' + (on ? '#1565C0' : '#fff') + '" stroke="#1565C0" stroke-width="4"/><text x="' + cx + '" y="' + (on ? 86 : 85) + '" text-anchor="middle" font-size="' + (on ? 15 : 12) + '" font-weight="800" fill="' + (on ? '#fff' : '#1565C0') + '">' + x[1] + '</text><text x="' + cx + '" y="130" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">' + x[2] + '</text></g>'; });
      o += '<text x="320" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1565C0">' + esc(v.n) + (i >= 0 ? ' · ' + esc(v.pasos[i][0]) : '') + '</text>';
      svg.innerHTML = o; } });
    var S = function (n, cod, car, por) { return { n: n, pasos: [['Situación', n + '.'], ['Código', C.pre(cod)], ['Característica', '<b>' + car + '</b>'], ['Por qué', por]] }; };
    C.ejDatos({ raiz: '#ej-carac', id: 'CIB1-U3-T07-carac', campo: 's', propuesta: 'neutral', color: '#2E7D32', datos: {
      neutral: S('El mismo Hola.class corre en Windows y en Linux', 'javac Hola.java      → genera Hola.class (bytecode)\njava Hola            → en Windows\njava Hola            → en Linux o macOS', 'Arquitectura neutral y portable', 'El compilador no genera código de un procesador, sino bytecode; cada sistema tiene su propia JVM que lo ejecuta.'),
      robusto: S('Asignar un texto a una variable int', 'int edad = "quince";\n// error: incompatible types:\n// String cannot be converted to int', 'Robusto', 'La verificación estricta de tipos detecta el error al compilar, antes de que el programa se ejecute.'),
      biblio: S('Leer un número del teclado y sacar su raíz', 'Scanner sc = new Scanner(System.in);\ndouble x = sc.nextDouble();\nSystem.out.println(Math.sqrt(x));', 'Amplio conjunto de bibliotecas', 'Scanner y Math ya vienen en la API estándar: no hay que programar la lectura ni la raíz cuadrada.'),
      objetos: S('Crear dos alumnos con nombre y promedio', 'Alumno a = new Alumno("Ana", 8.7);\nAlumno b = new Alumno("Luis", 5.4);\nSystem.out.println(a.esRegular());', 'Orientado a objetos', 'El programa se organiza en clases (Alumno) y objetos (a, b) que reciben mensajes (esRegular).'),
      interp: S('La JVM ejecuta el bytecode', 'java Hola\n// la JVM interpreta el bytecode y compila\n// a código máquina las partes que más se usan (JIT)', 'Interpretado (con compilación JIT)', 'El bytecode se interpreta; la compilación «justo a tiempo» le da buen rendimiento.'),
      distrib: S('Leer una página web desde un programa', 'var in = URI.create("https://www.unam.mx")\n             .toURL().openStream();\n// se lee como si fuera un archivo', 'Distribuido', 'Las bibliotecas de red permiten abrir un recurso de internet casi igual que un archivo local.')
    } });
  });

})();
