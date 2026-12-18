/* LABORATORIOS · Cibernética y Computación II · Unidad 2 (2.1 a 2.9).
   Condicionales y ternario, excepciones, ciclos en métodos, arreglos, for-each, matrices, ArrayList y proyecto integrador. */
(function () {
  'use strict';
  var X = window.MX, C = window.CIB, J = window.EVJ, $ = X.$, $$ = X.$$, esc = X.esc, R = X.R, M = X.M, MD = X.MD;
  var banco = function (gens) { X.banco('#banco-ejercicios', gens, { color: '#7B3FA0' }); };
  var code = function (s) { return '<code>' + esc(s) + '</code>'; };
  var num = function (s) { var v = parseFloat(String(s).replace(',', '.')); return isFinite(v) ? v : NaN; };
  var ent = function (s) { return /^\s*-?\d+\s*$/.test(String(s)); };
  var lista = function (s) { return String(s || '').split(/[,;\s]+/).filter(Boolean); };
  var arrVis = function (raiz, vals, on, nombre, ok) { var b = $('.arr-vis', raiz); if (b) b.innerHTML = C.arreglo(vals, { nombre: nombre, on: on, ok: ok }); };

  /* ================= 2.1 ================= */
  C.pagina('CIB2-U2-T01', function () {
    C.traza({
      raiz: '#ej-clas', id: 'CIB2-U2-T01-clas', propuesta: { n: '7', c: '8.5', d: '3' },
      validar: function (d) { return ent(d.n) && ent(d.d) && isFinite(num(d.c)) ? null : 'n y d deben ser enteros; c un número.'; },
      programa: function (d) {
        var t = new C.Traza(), n = +d.n, c = num(d.c), di = +d.d, r;
        t.set('n', n); t.l(2, 'Se llama paridad(' + n + ').'); r = n % 2 === 0 ? 'par' : 'impar';
        t.l(3, n + ' % 2 == 0 es ' + (n % 2 === 0) + ' → el ternario devuelve "' + r + '".'); t.println(r);
        t.set('c', c); t.l(6, 'Se llama calificacion(' + C.jd(c) + ').');
        var C2 = [[7, 9, 8, 'MB'], [9, 8, 10, 'B'], [11, 6, 12, 'S']], hecho = false;
        for (var k = 0; k < C2.length; k++) { var ok = c >= C2[k][1]; t.l(C2[k][0], '¿c >= ' + C2[k][1] + '? ' + ok + '.'); if (ok) { t.l(C2[k][2], 'return "' + C2[k][3] + '": el método termina aquí.'); t.println(C2[k][3]); hecho = true; break; } }
        if (!hecho) { t.l(13, 'Ninguna condición se cumplió: else.'); t.l(14, 'return "NA".'); t.println('NA'); }
        t.set('d', di); t.l(18, 'Se llama diaSemana(' + di + ').'); t.l(19, 'switch compara d = ' + di + ' con cada case.');
        var D = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes'];
        if (di >= 1 && di <= 5) { t.l(19 + di, 'Coincide case ' + di + ': return "' + D[di - 1] + '".'); t.println(D[di - 1]); } else { t.l(25, 'Ningún case coincide: default → "fin de semana".'); t.println('fin de semana'); }
        return t;
      }
    });
    /* reto ternario */
    var RT = [
      { t: 'if (edad >= 18) { tipo = "adulto"; } else { tipo = "menor"; }', tipos: { edad: 'int' }, ok: 'edad >= 18 ? "adulto" : "menor"', pr: [{ edad: 17 }, { edad: 18 }, { edad: 40 }] },
      { t: 'if (a > b) { mayor = a; } else { mayor = b; }', tipos: { a: 'int', b: 'int' }, ok: 'a > b ? a : b', pr: [{ a: 3, b: 9 }, { a: 9, b: 3 }, { a: 5, b: 5 }] },
      { t: 'if (x < 0) { abs = -x; } else { abs = x; }', tipos: { x: 'int' }, ok: 'x < 0 ? -x : x', pr: [{ x: -7 }, { x: 0 }, { x: 4 }] },
      { t: 'if (cal >= 6) { r = "aprobado"; } else { r = "no aprobado"; }', tipos: { cal: 'double' }, ok: 'cal >= 6 ? "aprobado" : "no aprobado"', pr: [{ cal: 5.9 }, { cal: 6 }, { cal: 10 }] }
    ];
    var ti = 0;
    function poner() { var r = RT[ti]; $('#tern-reto').innerHTML = '<p class="mb-1"><b>Reto ' + (ti + 1) + ' de ' + RT.length + ':</b> escribe solo la expresión que va a la derecha del <code>=</code>.</p>' + C.pre(r.t); $('#tern-in').value = ''; $('#tern-msg').textContent = ''; $('#tern-msg').className = 'lab-msg'; $('#tern-tabla').innerHTML = ''; }
    $('#tern-form').addEventListener('submit', function (e) {
      e.preventDefault(); var r = RT[ti], F = [], b = 0;
      try { r.pr.forEach(function (p) { var E = {}; Object.keys(p).forEach(function (k) { E[k] = { v: p[k], ty: r.tipos[k] }; }); var tu = J.valor($('#tern-in').value, E), ok = J.valor(r.ok, E), igual = tu.ty === ok.ty && tu.v === ok.v || (tu.ty !== 'String' && ok.ty !== 'String' && tu.v === ok.v); if (igual) b++; F.push([Object.keys(p).map(function (k) { return k + ' = ' + J.fmt(p[k], r.tipos[k]); }).join(', '), code(J.fmt(tu.v, tu.ty)), code(J.fmt(ok.v, ok.ty)), igual ? '✔' : '✘']); }); }
      catch (x) { X.aviso($('#tern-msg'), x.message); return; }
      $('#tern-tabla').innerHTML = X.htable(['Prueba', 'Tu expresión', 'Esperado', ''], F);
      (b === r.pr.length ? X.okMsg : X.aviso)($('#tern-msg'), b === r.pr.length ? '¡Equivalente! Respuesta posible: ' + r.ok : 'Coincide en ' + b + ' de ' + r.pr.length + '. Forma: condición ? valorSiVerdadero : valorSiFalso');
    });
    $('#tern-otro').addEventListener('click', function () { ti = (ti + 1) % RT.length; poner(); }); poner();
    var gT = function () { var n = R.int(-9, 30), e = R.pick(['n % 2 == 0 ? "par" : "impar"', 'n > 10 ? n - 10 : n + 10', 'n >= 0 ? "positivo o cero" : "negativo"', 'n % 3 == 0 ? n / 3 : n * 2']), r = J.evaluar(e, { n: { v: n, ty: 'int' } }), out = r.res.ty === 'String' ? r.res.v : J.fmt(r.res.v, r.res.ty); return { enun: 'Con <code>int n = ' + n + ';</code> ¿qué imprime <code>System.out.println(' + esc(e) + ');</code>?', campos: [{ et: 'Salida', texto: [out] }], resp: r.pasos.map(function (p) { return [p.regla, '<code>' + p.antes + '</code> ⟶ <code>' + p.despues + '</code>' + (p.nota ? '<br><span class="mx-nota">' + esc(p.nota) + '</span>' : '')]; }), tag: 'ternario' }; };
    var gC = function () { var c = R.pick([5, 5.5, 6, 7.9, 8, 8.9, 9, 10]), l = c >= 9 ? 'MB' : c >= 8 ? 'B' : c >= 6 ? 'S' : 'NA'; return X.opcion('¿Qué devuelve <code>calificacion(' + C.jd(c) + ')</code>?', l, ['MB', 'B', 'S', 'NA'].filter(function (x) { return x !== l; }), [['Ruta', c >= 9 ? 'c >= 9 es true.' : c >= 8 ? 'c >= 9 false → c >= 8 true.' : c >= 6 ? 'c >= 9 false → c >= 8 false → c >= 6 true.' : 'Todas falsas: else.']], { tag: 'anidadas' }); };
    var gS = C.preg([
      { p: 'En un switch clásico, si se omite el <code>break</code> de un case…', ok: 'la ejecución continúa con el siguiente case', no: ['no compila', 'se sale del switch', 'se repite el case'], r: 'Efecto «cascada» (fall-through).' },
      { p: 'El operador ternario devuelve…', ok: 'un valor (es una expresión)', no: ['nada (es una sentencia)', 'siempre un boolean', 'siempre un String'], r: '<code>c ? a : b</code> vale a o b.' },
      { p: 'Un <code>return</code> dentro de un if…', ok: 'termina el método en ese momento', no: ['termina solo el if', 'continúa con el else', 'reinicia el método'], r: 'Por eso no se necesitan break en calificacion.' },
      { p: '¿Qué tipo NO se permite en la expresión de un switch clásico?', ok: '<code>double</code>', no: ['<code>int</code>', '<code>char</code>', '<code>String</code>'], r: 'Se permiten int (y menores), char, String y enum.' }
    ], 'condicionales');
    banco([gT, gC, gS]);
  });

  /* ================= 2.2 ================= */
  C.pagina('CIB2-U2-T02', function () {
    C.uml($('#uml-exc'), [
      { nombre: 'Throwable', x: 250, y: 6, atributos: [], metodos: ['+getMessage(): String'] },
      { nombre: 'Error', x: 60, y: 100, atributos: [], metodos: [] }, { nombre: 'Exception', x: 420, y: 100, atributos: [], metodos: [] },
      { nombre: 'IOException', x: 210, y: 190, atributos: [], metodos: [] }, { nombre: 'RuntimeException', x: 560, y: 190, atributos: [], metodos: [] },
      { nombre: 'ArithmeticException', x: 10, y: 300, atributos: [], metodos: [] }, { nombre: 'IndexOutOfBoundsException', x: 210, y: 300, atributos: [], metodos: [] }, { nombre: 'NullPointerException', x: 450, y: 300, atributos: [], metodos: [] },
      { nombre: 'IllegalArgumentException', x: 660, y: 300, atributos: [], metodos: [] }, { nombre: 'NoSuchElementException', x: 890, y: 300, atributos: [], metodos: [] }
    ], [{ de: 'Error', a: 'Throwable', tipo: 'hereda' }, { de: 'Exception', a: 'Throwable', tipo: 'hereda' }, { de: 'IOException', a: 'Exception', tipo: 'hereda', et: 'verificada' }, { de: 'RuntimeException', a: 'Exception', tipo: 'hereda', et: 'no verificadas' }, { de: 'ArithmeticException', a: 'RuntimeException', tipo: 'hereda' }, { de: 'IndexOutOfBoundsException', a: 'RuntimeException', tipo: 'hereda' }, { de: 'NullPointerException', a: 'RuntimeException', tipo: 'hereda' }, { de: 'IllegalArgumentException', a: 'RuntimeException', tipo: 'hereda' }, { de: 'NoSuchElementException', a: 'RuntimeException', tipo: 'hereda' }]);
    $('#uml-exc').insertAdjacentHTML('afterend', '<p class="mx-nota">Subclases directas que aparecen en la tabla: <code>ArrayIndexOutOfBoundsException</code> hereda de <code>IndexOutOfBoundsException</code>; <code>NumberFormatException</code> de <code>IllegalArgumentException</code>; <code>InputMismatchException</code> de <code>NoSuchElementException</code>.</p>');
    C.traza({
      raiz: '#ej-edad', id: 'CIB2-U2-T02-edad', propuesta: { x: '16' },
      validar: function (d) { return String(d.x).trim() && !/\s/.test(String(d.x).trim()) ? null : 'Escribe una sola palabra o número (sin espacios).'; },
      programa: function (d) {
        var t = new C.Traza(), x = String(d.x).trim(), ok = /^[+-]?\d+$/.test(x) && Math.abs(+x) <= 2147483647;
        t.l(6, 'Se crea el Scanner.'); t.l(7, 'Inicia el bloque try.'); t.print('Edad: '); t.l(8, 'Mensaje.');
        t.println(x);
        if (ok) { t.set('edad', +x); t.l(9, 'nextInt() lee «' + x + '»: es un entero válido.'); t.println('En 5 años tendrás ' + (+x + 5)); t.l(10, 'Se imprime el cálculo; el bloque try termina sin errores y el catch se salta.'); }
        else { t.l(9, 'nextInt() recibe «' + x + '», que no es un int: lanza InputMismatchException. Las líneas restantes del try NO se ejecutan.'); t.l(11, 'El catch atrapa la excepción (el tipo coincide).'); t.println('Eso no es un número entero.'); t.l(12, 'Se ejecuta el manejo del error.'); }
        t.l(13, 'finally: se ejecuta siempre.'); t.println('Fin de la lectura.'); t.l(14, 'Mensaje final.'); return t;
      }
    });
    C.clasificar('#exc-lista', [
      ['<code>int r = 10 / 0;</code>', 'ArithmeticException'], ['<code>int[] a = new int[3]; a[3] = 1;</code>', 'ArrayIndexOutOfBoundsException'], ['<code>String s = null; s.length();</code>', 'NullPointerException'], ['<code>Integer.parseInt("12a");</code>', 'NumberFormatException'], ['<code>sc.nextInt()</code> cuando se teclea «hola»', 'InputMismatchException'], ['<code>double r = 10.0 / 0;</code>', 'Ninguna (da Infinity)', 'En punto flotante la división entre cero no lanza excepción: el resultado es Infinity (IEEE 754).']
    ], ['ArithmeticException', 'ArrayIndexOutOfBoundsException', 'NullPointerException', 'NumberFormatException', 'InputMismatchException', 'Ninguna (da Infinity)'], '#exc-rev', '#exc-msg');
    var gF = function () { var falla = R.pick([true, false]), conF = R.pick([true, false]), L = ['try {', '    System.out.println("A");', falla ? '    int x = 5 / 0;' : '    int x = 5 / 1;', '    System.out.println("B");', '} catch (ArithmeticException e) {', '    System.out.println("C");', '}' + (conF ? ' finally {' : '')].concat(conF ? ['    System.out.println("D");', '}'] : []).concat(['System.out.println("E");']); var out = ['A'].concat(falla ? ['C'] : ['B']).concat(conF ? ['D'] : []).concat(['E']); return { enun: '¿Qué letras imprime, en orden? (escríbelas juntas, por ejemplo ABDE)' + C.pre(L.join('\n')), campos: [{ et: 'Letras', texto: [out.join(''), out.join(' ')] }], resp: [['Flujo', falla ? 'La división entre 0 lanza la excepción: se salta «B» y se ejecuta el catch.' : 'No hay excepción: se ejecuta todo el try y se salta el catch.'], ['finally', conF ? 'El finally se ejecuta siempre.' : 'No hay finally.'], ['Salida', C.pre(out.join('\n'))]], tag: 'flujo' }; };
    var gQ = C.preg([
      { p: 'El bloque <code>finally</code> se ejecuta…', ok: 'siempre, haya o no excepción', no: ['solo si hubo excepción', 'solo si no hubo excepción', 'nunca si hay return'], r: 'Se usa para liberar recursos.' },
      { p: 'Para avisar que un método recibió un argumento inválido se usa…', ok: '<code>throw new IllegalArgumentException("…")</code>', no: ['<code>catch new Exception()</code>', '<code>return -1</code> siempre', '<code>System.exit(0)</code>'], r: 'Se lanza una excepción formal con un mensaje claro.' },
      { p: 'Las excepciones que el compilador obliga a atrapar o declarar se llaman…', ok: 'verificadas (checked)', no: ['no verificadas', 'errores', 'de ejecución'], r: 'Por ejemplo IOException.' },
      { p: '<code>e.getMessage()</code> devuelve…', ok: 'el texto que describe la excepción', no: ['el número de línea', 'el tipo de la excepción', 'true o false'], r: 'Es el mensaje pasado al constructor.' },
      { p: '¿De qué clase heredan todas las excepciones no verificadas?', ok: '<code>RuntimeException</code>', no: ['<code>Error</code>', '<code>IOException</code>', '<code>Object</code> directamente'], r: 'RuntimeException y sus subclases.' }
    ], 'excepciones');
    banco([gF, gQ]);
  });

  /* ================= 2.3 ================= */
  C.pagina('CIB2-U2-T03', function () {
    C.traza({
      raiz: '#ej-series', id: 'CIB2-U2-T03-series', propuesta: { m: 'mcd', n: '5', a: '48', b: '18' },
      validar: function (d) { if (d.m === 'mcd') return ent(d.a) && ent(d.b) && +d.a > 0 && +d.b > 0 && +d.a < 1e6 && +d.b < 1e6 ? null : 'a y b deben ser enteros positivos (menores que un millón).'; if (d.m === 'fact') return ent(d.n) && +d.n >= 0 && +d.n <= 20 ? null : 'Para factorial usa n de 0 a 20 (21! no cabe en long).'; return ent(d.n) && +d.n >= 0 && +d.n <= 2147483647 ? null : 'Para sumaDigitos usa un entero no negativo.'; },
      programa: function (d) {
        var t = new C.Traza();
        if (d.m === 'fact') {
          var n = +d.n, f = 1n; t.set('n', n); t.l(2, 'factorial(' + n + ')'); t.set('f', '1'); t.l(3, 'Acumulador f = 1 (neutro del producto).');
          for (var i = 2; ; i++) { t.set('i', i); var c = i <= n; t.l(4, '¿i <= n? ' + i + ' <= ' + n + ' → ' + c + '.'); if (!c) break; f *= BigInt(i); t.set('f', f.toString()); t.l(5, 'f *= ' + i + ' → ' + f + '.'); }
          t.l(7, 'return ' + f + '.'); t.println(f.toString());
        } else if (d.m === 'dig') {
          var m = +d.n, s = 0; t.set('n', m); t.l(10, 'sumaDigitos(' + m + ')'); t.set('s', 0); t.l(11, 'Acumulador s = 0.');
          while (true) { var c2 = m > 0; t.l(12, '¿n > 0? ' + m + ' → ' + c2 + '.'); if (!c2) break; var dg = m % 10; s += dg; t.set('s', s); t.l(13, 'Último dígito: ' + m + ' % 10 = ' + dg + '; s = ' + s + '.'); m = Math.floor(m / 10); t.set('n', m); t.l(14, 'n /= 10 quita ese dígito → n = ' + m + '.'); }
          t.l(16, 'return ' + s + '.'); t.println(String(s));
        } else {
          var a = +d.a, b = +d.b, r; t.set('a', a); t.set('b', b); t.l(19, 'mcd(' + a + ', ' + b + ')'); t.set('r', '—'); t.l(20, 'Se declara r.');
          do { t.l(21, 'do: el cuerpo se ejecuta al menos una vez.'); r = a % b; t.set('r', r); t.l(22, 'r = ' + a + ' % ' + b + ' = ' + r + '.'); a = b; t.set('a', a); t.l(23, 'a = ' + a + '.'); b = r; t.set('b', b); t.l(24, 'b = ' + b + '.'); t.l(25, '¿r != 0? ' + (r !== 0) + '.'); } while (r !== 0);
          t.l(26, 'return ' + a + '.'); t.println(String(a));
        }
        return t;
      },
      resumen: function (d, t) { return 'Resultado: <b class="ev-res"><code>' + esc(t.out.trim()) + '</code></b> · ' + t.pasos.length + ' pasos'; }
    });
    var gF = function () { var n = R.int(0, 12), f = 1; for (var i = 2; i <= n; i++) f *= i; return { enun: '¿Qué devuelve <code>factorial(' + n + ')</code>?', campos: [{ et: 'Resultado', v: f }], resp: [['Producto', n < 2 ? 'El ciclo no se ejecuta: f = 1.' : M(Array.from({ length: n - 1 }, function (_, k) { return k + 2; }).join('\\cdot ') + '=' + f)]], tag: 'for' }; };
    var gD = function () { var n = R.int(10, 99999), s = String(n).split('').reduce(function (a, b) { return a + +b; }, 0); return { enun: '¿Qué devuelve <code>sumaDigitos(' + n + ')</code>?', campos: [{ et: 'Resultado', v: s }], resp: [['Dígitos', M(String(n).split('').join('+') + '=' + s)]], tag: 'while' }; };
    var gM = function () { var g = R.int(2, 15), a = g * R.int(2, 12), b = g * R.int(2, 12), x = a, y = b, rows = []; var r; do { r = x % y; rows.push([x, y, r]); x = y; y = r; } while (r !== 0); return { enun: '¿Qué devuelve <code>mcd(' + a + ', ' + b + ')</code>? ¿Cuántas vueltas da el do-while?', campos: [{ et: 'mcd', v: x }, { et: 'Vueltas', v: rows.length }], resp: [['Euclides', X.htable(['a', 'b', 'r = a % b'], rows)], ['Resultado', 'Cuando r = 0, a = ' + x + '.']], tag: 'do-while' }; };
    banco([gF, gD, gM]);
  });

  /* ================= 2.4 ================= */
  C.pagina('CIB2-U2-T04', function () {
    var EJ = $('#ej-arr');
    C.traza({
      raiz: EJ, id: 'CIB2-U2-T04-arr', propuesta: { xs: '8.5, 6.0, 9.5, 7.0, 10.0', m: 'prom' },
      validar: function (d) { var L = lista(d.xs); return L.length && L.length <= 10 && L.every(function (x) { return isFinite(num(x)); }) ? null : 'Escribe de 1 a 10 números separados por comas.'; },
      programa: function (d) {
        var x = lista(d.xs).map(num), t = new C.Traza(); t.set('x', x); t.set('x.length', x.length);
        if (d.m === 'prom') {
          t.l(4, 'promedio recibe la referencia al arreglo.'); var s = 0; t.set('suma', 0); t.l(5, 'suma = 0.');
          for (var i = 0; ; i++) { t.set('i', i); var c = i < x.length; t.l(6, '¿i < x.length? ' + i + ' < ' + x.length + ' → ' + c + '.'); if (!c) break; s += x[i]; t.set('suma', Math.round(s * 1e9) / 1e9); t.l(7, 'suma += x[' + i + '] (' + C.jd(x[i]) + ') → ' + C.jd(Math.round(s * 1e9) / 1e9) + '.'); }
          t.l(9, 'return suma / x.length = ' + C.jd(s / x.length) + '.'); t.println('Promedio: ' + C.jd(s / x.length));
        } else {
          t.l(12, 'maximo recibe el arreglo.'); var m = x[0]; t.set('m', m); t.l(13, 'Se supone que el primero es el mayor: m = x[0] = ' + C.jd(m) + '.');
          for (var j = 1; ; j++) { t.set('i', j); var c2 = j < x.length; t.l(14, '¿i < x.length? ' + j + ' < ' + x.length + ' → ' + c2 + '.'); if (!c2) break; var may = x[j] > m; if (may) { m = x[j]; t.set('m', m); } t.l(15, '¿x[' + j + '] > m? ' + C.jd(x[j]) + ' > ' + (may ? 'anterior' : C.jd(m)) + ' → ' + may + (may ? '; m = ' + C.jd(m) + '.' : '.')); }
          t.l(17, 'return m = ' + C.jd(m) + '.'); t.println('Máximo: ' + C.jd(m));
        }
        return t;
      },
      alPaso: function (t, i, raiz) { if (!t || !t.pasos.length) return; var v = t.pasos[i < 0 ? 0 : i].vars; if (Array.isArray(v.x)) arrVis(raiz, v.x, i < 0 ? null : v.i, 'x'); }
    });
    var cal = [8.5, 6.0, 9.5, 7.0, 10.0], ia = $('#idx-arr'), io = $('#idx-out');
    function leer(i) { ia.innerHTML = C.arreglo(cal, { nombre: 'cal', on: i >= 0 && i < cal.length ? i : null }); io.textContent = i >= 0 && i < cal.length ? 'cal[' + i + '] = ' + C.jd(cal[i]) : 'Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index ' + i + ' out of bounds for length ' + cal.length; }
    ia.addEventListener('click', function (e) { var c = e.target.closest('.arr__c'); if (!c) return; var k = $$('.arr__c', ia).indexOf(c); $('#idx-i').value = k; leer(k); });
    $('#idx-form').addEventListener('submit', function (e) { e.preventDefault(); var v = $('#idx-i').value; if (!ent(v)) { io.textContent = 'Escribe un índice entero.'; return; } leer(+v); }); leer(2);
    var gL = function () { var n = R.int(3, 8), a = Array.from({ length: n }, function () { return R.int(1, 50); }), k = R.int(0, n - 1); return { enun: 'Con <code>int[] a = {' + a.join(', ') + '};</code> ¿cuánto valen <code>a.length</code>, el último índice válido y <code>a[' + k + ']</code>?', campos: [{ et: 'a.length', v: n }, { et: 'Último índice', v: n - 1 }, { et: 'a[' + k + ']', v: a[k] }], resp: [['Arreglo', C.arreglo(a, { nombre: 'a', on: k })], ['Regla', 'Los índices van de 0 a length − 1.']], tag: 'índices' }; };
    var gS = function () { var a = Array.from({ length: R.int(4, 6) }, function () { return R.int(-9, 30); }), s = a.slice().sort(function (x, y) { return x - y; }); return { enun: '¿Qué imprime?' + C.pre('int[] a = {' + a.join(', ') + '};\nArrays.sort(a);\nSystem.out.println(Arrays.toString(a));'), campos: [{ et: 'Salida', texto: ['[' + s.join(', ') + ']'] }], resp: [['sort', 'Ordena de menor a mayor.'], ['toString', 'Formato <code>[x, y, z]</code> con coma y espacio.']], tag: 'Arrays' }; };
    var gQ = C.preg([
      { p: '¿Qué contiene <code>new boolean[3]</code>?', ok: '<code>[false, false, false]</code>', no: ['<code>[true, true, true]</code>', '<code>[null, null, null]</code>', 'no compila'], r: 'Valores por omisión: false para boolean.' },
      { p: 'Un arreglo de Java es una estructura…', ok: 'estática: su tamaño no cambia después de crearlo', no: ['dinámica', 'que crece al agregar', 'sin índices'], r: '<code>length</code> es fijo.' },
      { p: 'El ciclo <code>for (int i = 0; i &lt;= a.length; i++)</code>…', ok: 'lanza ArrayIndexOutOfBoundsException en la última vuelta', no: ['recorre bien el arreglo', 'no entra al ciclo', 'omite el primer elemento'], r: 'Debe ser <code>i &lt; a.length</code>.' },
      { p: 'Para comparar el contenido de dos arreglos se usa…', ok: '<code>Arrays.equals(a, b)</code>', no: ['<code>a == b</code>', '<code>a.equals(b)</code> siempre', '<code>Arrays.sort(a, b)</code>'], r: '<code>==</code> compara referencias.' }
    ], 'arreglos');
    banco([gL, gS, gQ]);
  });

  /* ================= 2.5 ================= */
  C.pagina('CIB2-U2-T05', function () {
    var EJ = $('#ej-fe');
    C.traza({
      raiz: EJ, id: 'CIB2-U2-T05-fe', propuesta: { xs: '14, 18, 22, 25, 19', u: '20' },
      validar: function (d) { var L = lista(d.xs); return L.length && L.length <= 10 && L.every(ent) && ent(d.u) ? null : 'Escribe de 1 a 10 enteros y un umbral entero.'; },
      programa: function (d) {
        var L = lista(d.xs).map(Number), u = +d.u, t = new C.Traza(), n = 0;
        t.set('datos', L); t.set('umbral', u); t.l(2, 'contarDesde recibe el arreglo y el umbral.'); t.set('n', 0); t.l(3, 'Contador n = 0.');
        L.forEach(function (x, k) { t.set('x', x); t.set('(vuelta)', k); t.l(4, 'for-each: x toma el elemento ' + (k + 1) + ' → x = ' + x + '.'); var ok = x >= u; if (ok) { n++; t.set('n', n); } t.l(5, '¿x >= ' + u + '? ' + ok + (ok ? ' → n = ' + n + '.' : '.')); });
        t.l(4, 'Ya no hay más elementos: termina el for-each.'); t.l(7, 'return ' + n + '.'); t.println(String(n)); return t;
      },
      resumen: function (d, t) { return 'contarDesde devuelve <b class="ev-res"><code>' + esc(t.out.trim()) + '</code></b>'; },
      alPaso: function (t, i, raiz) { if (!t || !t.pasos.length) return; var v = t.pasos[i < 0 ? 0 : i].vars, L = v.datos, u = v.umbral, k = i < 0 ? null : v['(vuelta)']; if (!Array.isArray(L)) return; if (k === undefined) k = null; arrVis(raiz, L, k, 'datos', L.map(function (x, j) { return k !== null && j <= k && x >= u ? j : -1; }).filter(function (j) { return j >= 0; })); }
    });
    C.clasificar('#fe-lista', [
      ['Sumar todos los elementos de un arreglo', 'Sí'], ['Imprimir cada elemento con su posición: «a[2] = 7»', 'No', 'Se necesita el índice.'], ['Duplicar cada elemento guardándolo en el mismo arreglo', 'No', 'Asignar a x no cambia la casilla.'], ['Contar cuántos elementos son pares', 'Sí'], ['Recorrer el arreglo del último al primero', 'No', 'El for-each siempre va del primero al último.'], ['Buscar el mayor elemento', 'Sí']
    ], ['Sí', 'No'], '#fe-rev', '#fe-msg');
    var gS = function () { var a = Array.from({ length: R.int(4, 7) }, function () { return R.int(1, 20); }), u = R.int(5, 15), s = 0, c = 0; a.forEach(function (x) { s += x; if (x > u) c++; }); return { enun: '¿Qué imprime?' + C.pre('int[] a = {' + a.join(', ') + '};\nint s = 0, c = 0;\nfor (int x : a) {\n    s += x;\n    if (x > ' + u + ') c++;\n}\nSystem.out.println(s + " " + c);'), campos: [{ et: 'Salida', texto: [s + ' ' + c] }], resp: [['Suma', M(a.join('+') + '=' + s)], ['Contador', 'Mayores que ' + u + ': ' + (a.filter(function (x) { return x > u; }).join(', ') || 'ninguno') + ' → ' + c]], tag: 'for-each' }; };
    var gQ = C.preg([
      { p: 'En <code>for (double c : cal)</code>, la variable c es…', ok: 'una copia de cada elemento, uno por vuelta', no: ['el índice', 'el arreglo completo', 'la última casilla'], r: 'El for-each entrega valores, no posiciones.' },
      { p: 'Después de <code>for (int x : t) x = 0;</code> el arreglo t…', ok: 'no cambia', no: ['queda lleno de ceros', 'se vacía', 'lanza una excepción'], r: 'x es una copia; la casilla no se modifica.' },
      { p: 'El for-each también sirve para recorrer…', ok: 'un ArrayList', no: ['solo arreglos de int', 'solo cadenas', 'nada más que arreglos'], r: 'Funciona con cualquier colección iterable.' }
    ], 'for-each');
    banco([gS, gQ]);
  });

  /* ================= 2.6 ================= */
  C.pagina('CIB2-U2-T06', function () {
    X.ejemplo({
      raiz: '#ej-rec', id: 'CIB2-U2-T06-rec', propuesta: { f: '3', c: '4', o: 'f' },
      validar: function (d) { return ent(d.f) && ent(d.c) && +d.f >= 1 && +d.f <= 5 && +d.c >= 1 && +d.c <= 6 ? null : 'Usa de 1 a 5 filas y de 1 a 6 columnas.'; },
      preparar: function (d) { var F = +d.f, Cc = +d.c, m = [], V = []; for (var i = 0; i < F; i++) { m.push([]); for (var j = 0; j < Cc; j++) m[i].push(i * Cc + j + 1); } if (d.o === 'f') { for (i = 0; i < F; i++) for (j = 0; j < Cc; j++) V.push([i, j]); } else { for (j = 0; j < Cc; j++) for (i = 0; i < F; i++) V.push([i, j]); } return { m: m, V: V, o: d.o, F: F, C: Cc }; },
      resumen: function (r) { return r.F + ' × ' + r.C + ' = ' + (r.F * r.C) + ' casillas · orden de visita: ' + r.V.map(function (p) { return r.m[p[0]][p[1]]; }).join(', '); },
      pasos: function (r) { return r.V.map(function (p, k) { return ['Visita ' + (k + 1), code('m[' + p[0] + '][' + p[1] + ']') + ' = ' + r.m[p[0]][p[1]] + (r.o === 'f' ? (p[1] === r.C - 1 ? ' · fin de la fila ' + p[0] : '') : (p[0] === r.F - 1 ? ' · fin de la columna ' + p[1] : ''))]; }); },
      dibujar: function (r, i, raiz) { var p = r.V[i < 0 ? 0 : i]; $('#rec-mat', raiz).innerHTML = C.matriz(r.m, i < 0 ? {} : { f: p[0], c: p[1], fila: r.o === 'f' ? p[0] : null, col: r.o === 'c' ? p[1] : null }); $('#rec-code', raiz).textContent = r.o === 'f' ? 'for (int f = 0; f < m.length; f++)          // filas\n    for (int c = 0; c < m[f].length; c++)   // columnas\n        visitar(m[f][c]);' : 'for (int c = 0; c < m[0].length; c++)       // columnas\n    for (int f = 0; f < m.length; f++)      // filas\n        visitar(m[f][c]);'; }
    });
    var M0 = [[7, 3, 9, 1], [4, 8, 2, 6], [5, 0, 11, 10]], cm = $('#celda-mat');
    function pinta(f, c) { cm.innerHTML = C.matriz(M0, f === null ? {} : { f: f, c: c, fila: f, col: c }); $('#celda-res').innerHTML = f === null ? 'Toca una casilla.' : code('m[' + f + '][' + c + ']') + ' = <b>' + M0[f][c] + '</b> · fila ' + f + ' (' + (f + 1) + '.ª), columna ' + c + ' (' + (c + 1) + '.ª)'; $$('td', cm).forEach(function (td, k) { td.tabIndex = 0; td.dataset.f = Math.floor(k / 4); td.dataset.c = k % 4; }); }
    cm.addEventListener('click', function (e) { var td = e.target.closest('td'); if (td) pinta(+td.dataset.f, +td.dataset.c); });
    cm.addEventListener('keydown', function (e) { var td = e.target.closest('td'); if (td && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pinta(+td.dataset.f, +td.dataset.c); } });
    pinta(null);
    var gI = function () { var F = R.int(2, 4), Cc = R.int(2, 5), m = Array.from({ length: F }, function () { return Array.from({ length: Cc }, function () { return R.int(0, 30); }); }), f = R.int(0, F - 1), c = R.int(0, Cc - 1); return { enun: 'Con la matriz <code>m</code> de abajo, ¿cuánto valen <code>m.length</code>, <code>m[0].length</code> y <code>m[' + f + '][' + c + ']</code>?' + C.matriz(m), campos: [{ et: 'm.length', v: F }, { et: 'm[0].length', v: Cc }, { et: 'm[' + f + '][' + c + ']', v: m[f][c] }], resp: [['Tamaño', F + ' filas, ' + Cc + ' columnas.'], ['Casilla', C.matriz(m, { f: f, c: c })]], tag: 'acceso' }; };
    var gD = C.preg([
      { p: '<code>int[][] m = new int[3][5];</code> tiene…', ok: '3 filas y 5 columnas (15 casillas)', no: ['5 filas y 3 columnas', '8 casillas', '35 casillas'], r: 'Primero filas, luego columnas.' },
      { p: 'En el recorrido por filas, el ciclo externo controla…', ok: 'la fila', no: ['la columna', 'el valor', 'el tamaño'], r: 'El interno recorre las columnas de esa fila.' },
      { p: 'La última casilla de <code>int[4][6]</code> es…', ok: '<code>m[3][5]</code>', no: ['<code>m[4][6]</code>', '<code>m[6][4]</code>', '<code>m[5][3]</code>'], r: 'Índices desde 0.' }
    ], 'matrices');
    banco([gI, gD]);
  });

  /* ================= 2.7 ================= */
  C.pagina('CIB2-U2-T07', function () {
    var leerM = function (s) { var F = String(s || '').split(';').map(function (r) { return r.trim(); }).filter(Boolean).map(function (r) { return r.split(/[\s,]+/).filter(Boolean).map(Number); }); return F; };
    X.ejemplo({
      raiz: '#ej-mat', id: 'CIB2-U2-T07-mat', propuesta: { m: '12 15 9; 8 11 14; 20 18 16', op: 'filas' },
      validar: function (d) { var m = leerM(d.m); if (!m.length || m.some(function (r) { return !r.length || r.some(function (x) { return !Number.isInteger(x); }); })) return 'Escribe enteros; separa las filas con ; y los valores con espacios.'; if (m.some(function (r) { return r.length !== m[0].length; })) return 'Todas las filas deben tener el mismo número de columnas.'; if (m.length > 6 || m[0].length > 6) return 'Máximo 6 × 6.'; if (d.op === 'diag' && m.length !== m[0].length) return 'La diagonal principal requiere una matriz cuadrada.'; return null; },
      preparar: function (d) {
        var m = leerM(d.m), F = m.length, Cc = m[0].length, S = [];
        if (d.op === 'filas') m.forEach(function (r, f) { var s = r.reduce(function (a, b) { return a + b; }, 0); S.push({ t: 'Fila ' + f, h: code('totalFila(v, ' + f + ')') + ': ' + M(r.join('+') + '=' + s), o: { fila: f } }); });
        else if (d.op === 'cols') for (var c = 0; c < Cc; c++) { var col = m.map(function (r) { return r[c]; }), s2 = col.reduce(function (a, b) { return a + b; }, 0); S.push({ t: 'Columna ' + c, h: code('totalColumna(v, ' + c + ')') + ': ' + M(col.join('+') + '=' + s2), o: { col: c } }); }
        else if (d.op === 'diag') { var acc = 0; for (var i = 0; i < F; i++) { acc += m[i][i]; S.push({ t: 'v[' + i + '][' + i + ']', h: 'Se suma ' + m[i][i] + ' → acumulado ' + acc, o: { f: i, c: i } }); } }
        else { for (var f = 0; f < F; f++) for (var c2 = 0; c2 < Cc; c2++) S.push({ t: 't[' + c2 + '][' + f + '] = v[' + f + '][' + c2 + ']', h: 'Copia ' + m[f][c2] + ' a la fila ' + c2 + ', columna ' + f + ' de la transpuesta.', o: { f: f, c: c2 }, tr: [f, c2] }); }
        return { m: m, S: S, op: d.op };
      },
      resumen: function (r) { var m = r.m; if (r.op === 'filas') return 'Totales por fila: ' + m.map(function (x) { return x.reduce(function (a, b) { return a + b; }, 0); }).join(', '); if (r.op === 'cols') return 'Totales por columna: ' + m[0].map(function (_, c) { return m.reduce(function (a, x) { return a + x[c]; }, 0); }).join(', '); if (r.op === 'diag') return 'Suma de la diagonal: ' + m.reduce(function (a, x, i) { return a + x[i]; }, 0); return 'Transpuesta de ' + m.length + ' × ' + m[0].length + ' → ' + m[0].length + ' × ' + m.length; },
      pasos: function (r) { return r.S.map(function (s) { return [s.t, s.h]; }); },
      dibujar: function (r, i, raiz) {
        var s = r.S[i < 0 ? r.S.length - 1 : i], h = C.matriz(r.m, i < 0 ? {} : s.o);
        if (r.op === 'tr') { var T = r.m[0].map(function () { return r.m.map(function () { return '·'; }); }), k = i < 0 ? r.S.length - 1 : i; r.S.slice(0, k + 1).forEach(function (p) { T[p.tr[1]][p.tr[0]] = r.m[p.tr[0]][p.tr[1]]; }); h += '<p class="mb-1 mt-2"><b>Transpuesta t</b></p>' + X.htable(T[0].map(function (_, j) { return '[' + j + ']'; }), T.map(function (row) { return row.map(String); })); }
        $('#mat-vis', raiz).innerHTML = h;
      }
    });
    /* gato */
    var tab, turno, fin, G = $('#gato'), LOG = $('#gato-log');
    function gana(p) { var L = [[0, 0, 0, 1, 0, 2], [1, 0, 1, 1, 1, 2], [2, 0, 2, 1, 2, 2], [0, 0, 1, 0, 2, 0], [0, 1, 1, 1, 2, 1], [0, 2, 1, 2, 2, 2], [0, 0, 1, 1, 2, 2], [0, 2, 1, 1, 2, 0]]; return L.some(function (l) { return tab[l[0]][l[1]] === p && tab[l[2]][l[3]] === p && tab[l[4]][l[5]] === p; }); }
    function dib() { G.innerHTML = tab.map(function (r, f) { return r.map(function (v, c) { return '<button type="button" role="gridcell" data-f="' + f + '" data-c="' + c + '" aria-label="Fila ' + f + ', columna ' + c + (v ? ': ' + v : '') + '"' + (v || fin ? ' disabled' : '') + '>' + (v || '') + '</button>'; }).join(''); }).join(''); }
    function nuevo() { tab = [[0, 0, 0], [0, 0, 0], [0, 0, 0]].map(function (r) { return r.map(function () { return ''; }); }); turno = 'X'; fin = false; LOG.textContent = 'char[][] t = new char[3][3];  // casillas vacías\n'; dib(); }
    G.addEventListener('click', function (e) { var b = e.target.closest('[data-f]'); if (!b || fin) return; var f = +b.dataset.f, c = +b.dataset.c; if (tab[f][c]) return; tab[f][c] = turno; LOG.textContent += "t[" + f + "][" + c + "] = '" + turno + "';\n"; if (gana(turno)) { LOG.textContent += 'hayGanador(t, \'' + turno + '\') → true: gana ' + turno + '\n'; fin = true; } else if (tab.every(function (r) { return r.every(Boolean); })) { LOG.textContent += 'Tablero lleno: empate\n'; fin = true; } else turno = turno === 'X' ? 'O' : 'X'; dib(); LOG.scrollTop = LOG.scrollHeight; });
    $('#gato-reini').addEventListener('click', nuevo); nuevo();
    var gT = function () { var m = Array.from({ length: 3 }, function () { return Array.from({ length: 3 }, function () { return R.int(1, 20); }); }), q = R.pick(['f', 'c']), k = R.int(0, 2), s = q === 'f' ? m[k].reduce(function (a, b) { return a + b; }, 0) : m.reduce(function (a, r) { return a + r[k]; }, 0); return { enun: 'Con la matriz de abajo, ¿qué devuelve <code>' + (q === 'f' ? 'totalFila(v, ' + k + ')' : 'totalColumna(v, ' + k + ')') + '</code>?' + C.matriz(m), campos: [{ et: 'Resultado', v: s }], resp: [['Casillas', C.matriz(m, q === 'f' ? { fila: k } : { col: k })], ['Suma', M((q === 'f' ? m[k] : m.map(function (r) { return r[k]; })).join('+') + '=' + s)]], tag: 'totales' }; };
    var gD = function () { var n = R.int(2, 4), m = Array.from({ length: n }, function () { return Array.from({ length: n }, function () { return R.int(0, 9); }); }), s = m.reduce(function (a, r, i) { return a + r[i]; }, 0); return { enun: '¿Cuánto suma la diagonal principal (<code>v[i][i]</code>)?' + C.matriz(m), campos: [{ et: 'Suma', v: s }], resp: [['Diagonal', M(m.map(function (r, i) { return r[i]; }).join('+') + '=' + s)]], tag: 'diagonal' }; };
    banco([gT, gD]);
  });

  /* ================= 2.8 ================= */
  C.pagina('CIB2-U2-T08', function () {
    function correr(ops) {
      var L = [], S = [], err = null;
      ops.split(';').map(function (x) { return x.trim(); }).filter(Boolean).forEach(function (o) {
        if (err) return; var p = o.split(/\s+/), cmd = p[0], a = p.slice(1), out = '', jc = '';
        var idx = function (i, max) { if (i < 0 || i >= max) { err = 'IndexOutOfBoundsException: Index ' + i + ' out of bounds for length ' + max; return false; } return true; };
        if (cmd === 'add' && a.length >= 2 && ent(a[0])) { var i = +a[0], v = a.slice(1).join(' '); jc = 'lista.add(' + i + ', "' + v + '");'; if (i < 0 || i > L.length) err = 'IndexOutOfBoundsException: Index: ' + i + ', Size: ' + L.length; else L.splice(i, 0, v); }
        else if (cmd === 'add' && a.length) { jc = 'lista.add("' + a.join(' ') + '");'; L.push(a.join(' ')); }
        else if (cmd === 'get' && ent(a[0])) { jc = 'lista.get(' + a[0] + ')'; if (idx(+a[0], L.length)) out = L[+a[0]]; }
        else if (cmd === 'set' && ent(a[0]) && a.length > 1) { jc = 'lista.set(' + a[0] + ', "' + a.slice(1).join(' ') + '");'; if (idx(+a[0], L.length)) { out = L[+a[0]] + '  (devuelve el valor reemplazado)'; L[+a[0]] = a.slice(1).join(' '); } }
        else if (cmd === 'remove' && a.length === 1 && ent(a[0])) { jc = 'lista.remove(' + a[0] + ');'; if (idx(+a[0], L.length)) out = L.splice(+a[0], 1)[0] + '  (elemento eliminado)'; }
        else if (cmd === 'remove' && a.length) { var vv = a.join(' '), k = L.indexOf(vv); jc = 'lista.remove("' + vv + '");'; out = String(k >= 0); if (k >= 0) L.splice(k, 1); }
        else if (cmd === 'size') { jc = 'lista.size()'; out = String(L.length); }
        else if (cmd === 'contains') { jc = 'lista.contains("' + a.join(' ') + '")'; out = String(L.indexOf(a.join(' ')) >= 0); }
        else if (cmd === 'indexOf') { jc = 'lista.indexOf("' + a.join(' ') + '")'; out = String(L.indexOf(a.join(' '))); }
        else if (cmd === 'clear') { jc = 'lista.clear();'; L = []; }
        else if (cmd === 'isEmpty') { jc = 'lista.isEmpty()'; out = String(!L.length); }
        else { err = 'Operación no reconocida: «' + o + '»'; jc = o; }
        S.push({ jc: jc, L: L.slice(), out: out, err: err });
      });
      return S;
    }
    X.ejemplo({
      raiz: '#ej-al', id: 'CIB2-U2-T08-al', propuesta: { ops: 'add Ana; add Luis; add Sofía; add 1 Iván; remove Luis; set 0 Andrea; get 1; size' },
      validar: function (d) { var n = String(d.ops || '').split(';').filter(function (x) { return x.trim(); }).length; return n && n <= 20 ? null : 'Escribe de 1 a 20 operaciones separadas por ;'; },
      preparar: function (d) { return correr(String(d.ops)); },
      resumen: function (S) { var u = S[S.length - 1]; return u.err ? '<span class="text-danger">Se lanzó <code>' + esc(u.err) + '</code></span>' : 'Lista final: <code>[' + esc(u.L.join(', ')) + ']</code> · size() = ' + u.L.length; },
      pasos: function (S) { return S.map(function (s, k) { return [(k + 1) + '. ' + (s.err ? 'Excepción' : 'Operación'), code(s.jc) + (s.out ? ' → <b>' + esc(s.out) + '</b>' : '') + (s.err ? '<br><span class="text-danger">' + esc(s.err) + '</span>' : '') + '<br><span class="mx-nota">Lista: [' + esc(s.L.join(', ')) + ']</span>']; }); },
      dibujar: function (S, i, raiz) { var s = S[i < 0 ? S.length - 1 : i]; $('.arr-vis', raiz).innerHTML = s.L.length ? C.arreglo(s.L, { nombre: 'lista' }) : '<p class="mx-nota">Lista vacía (size() = 0)</p>'; }
    });
    var V = ['Ana', 'Luis'], va = $('#viva-arr'), vl = $('#viva-log');
    function pv(msg) { va.innerHTML = V.length ? C.arreglo(V, { nombre: 'lista' }) : '<p class="mx-nota">Lista vacía</p>'; vl.textContent = msg + '\nsize() = ' + V.length; }
    $$('[data-al]').forEach(function (b) { b.addEventListener('click', function () { var v = $('#viva-v').value.trim() || 'X', i = parseInt($('#viva-i').value, 10), op = b.dataset.al;
      if (op === 'add') { V.push(v); return pv('lista.add("' + v + '");'); }
      if (isNaN(i)) return pv('Escribe un índice.');
      if (op === 'addi') { if (i < 0 || i > V.length) return pv('lista.add(' + i + ', "' + v + '") → IndexOutOfBoundsException: Index: ' + i + ', Size: ' + V.length); V.splice(i, 0, v); return pv('lista.add(' + i + ', "' + v + '");  // los demás se recorren a la derecha'); }
      if (i < 0 || i >= V.length) return pv('lista.' + (op === 'get' ? 'get' : 'remove') + '(' + i + ') → IndexOutOfBoundsException: Index ' + i + ' out of bounds for length ' + V.length);
      if (op === 'get') return pv('lista.get(' + i + ') → "' + V[i] + '"');
      var r = V.splice(i, 1)[0]; pv('lista.remove(' + i + ') → "' + r + '"  // los demás se recorren a la izquierda'); }); });
    pv('ArrayList<String> lista = new ArrayList<>();  // con Ana y Luis');
    var NM = ['Ana', 'Luis', 'Sofía', 'Iván', 'Eva', 'Raúl'];
    var gO = function () { var ops = ['add ' + NM[0], 'add ' + NM[1], 'add ' + NM[2]], extra = R.shuffle([['add 0 ' + NM[3]], ['remove 1'], ['add ' + NM[4]], ['set 1 ' + NM[5]], ['remove ' + NM[0]]]).slice(0, 3).map(function (x) { return x[0]; }); ops = ops.concat(extra); var S = correr(ops.join(';')), u = S[S.length - 1]; return { enun: '¿Cómo queda la lista y cuál es su tamaño?' + C.pre(ops.map(function (o) { return correr(o).length && o; }).map(function (o, k) { return S[k].jc; }).join('\n')), campos: [{ et: 'Lista (separa con comas)', texto: [u.L.join(', '), u.L.join(','), '[' + u.L.join(', ') + ']'] }, { et: 'size()', v: u.L.length }], resp: S.map(function (s) { return [esc(s.jc), '[' + esc(s.L.join(', ')) + ']']; }), tag: 'ArrayList' }; };
    var gQ = C.preg([
      { p: '¿Qué método da el número de elementos de un ArrayList?', ok: '<code>size()</code>', no: ['<code>length</code>', '<code>length()</code>', '<code>count()</code>'], r: 'Arreglo: length; String: length(); ArrayList: size().' },
      { p: '<code>ArrayList&lt;int&gt;</code>…', ok: 'no compila: se usa <code>ArrayList&lt;Integer&gt;</code>', no: ['es correcto', 'crea un arreglo', 'equivale a int[]'], r: 'Los genéricos solo aceptan clases.' },
      { p: 'Después de <code>add(1, x)</code> en una lista de 3 elementos, el tamaño es…', ok: '4', no: ['3', '1', '2'], r: 'Se inserta y los demás se recorren.' },
      { p: 'Una estructura de datos dinámica…', ok: 'cambia de tamaño durante la ejecución', no: ['tiene tamaño fijo', 'solo guarda números', 'no usa memoria'], r: 'Como ArrayList.' }
    ], 'ArrayList');
    banco([gO, gQ]);
  });

  /* ================= 2.9 ================= */
  C.pagina('CIB2-U2-T09', function () {
    C.uml($('#uml-proy'), [
      { nombre: 'Registro', x: 10, y: 20, atributos: [], metodos: ['+main(args: String[]): void_'] },
      { nombre: 'Grupo', x: 380, y: 20, atributos: ['-alumnos: ArrayList<Alumno>'], metodos: ['+inscribir(a: Alumno): void', '+mejor(): Alumno', '+aprobados(): int', '+tamano(): int'] },
      { nombre: 'Alumno', x: 400, y: 200, atributos: ['-nombre: String', '-calificaciones: double[]'], metodos: ['+getNombre(): String', '+promedio(): double'] }
    ], [{ de: 'Registro', a: 'Grupo', tipo: 'usa', et: 'usa' }, { de: 'Grupo', a: 'Alumno', tipo: 'agrega', et: '0..*' }]);
    function simular(src) {
      var T = String(src || '').trim().split(/\s+/).filter(Boolean), p = 0, out = '', G = [], op = -1, S = [], vueltas = 0, fin = null;
      var isInt = function (s) { return /^[+-]?\d+$/.test(s); }, isDbl = function (s) { return /^[+-]?(\d+\.?\d*|\.\d+)$/.test(s); };
      function lee(tipo) { if (p >= T.length) throw { nse: 1 }; var s = T[p]; if (tipo === 'int' && !isInt(s)) throw { ime: s }; if (tipo === 'dbl' && !isDbl(s)) throw { ime: s }; p++; out += s + '\n'; return tipo === 'str' ? s : +s; }
      var prom = function (a) { return a.c.reduce(function (x, y) { return x + y; }, 0) / a.c.length; };
      try {
        do {
          if (++vueltas > 25) { fin = 'Se detuvo la simulación tras 25 vueltas del menú.'; break; }
          var ini = out.length, nota = '';
          out += '1. Inscribir  2. Reporte  0. Salir\nOpción: ';
          try {
            op = lee('int');
            if (op === 1) { out += 'Nombre: '; var nom = lee('str'), cal = []; for (var i = 0; i < 3; i++) { out += 'Calificación ' + (i + 1) + ': '; cal.push(lee('dbl')); } G.push({ n: nom, c: cal }); nota = 'case 1: se crea new Alumno("' + nom + '", {' + cal.map(C.jd).join(', ') + '}) y se inscribe (ArrayList con ' + G.length + ').'; }
            else if (op === 2) { if (!G.length) { out += 'Sin alumnos.\n'; nota = 'case 2: el grupo está vacío.'; } else { var ap = G.filter(function (a) { return prom(a) >= 6; }).length, m = G[0]; G.forEach(function (a) { if (prom(a) > prom(m)) m = a; }); out += 'Aprobados: ' + ap + ' de ' + G.length + '\nMejor promedio: ' + m.n + '\n'; nota = 'case 2: for-each sobre el ArrayList; promedios ' + G.map(function (a) { return a.n + ' = ' + C.jd(prom(a)); }).join(', ') + '.'; } }
            else if (op === 0) { out += 'Hasta luego.\n'; nota = 'case 0: se despide; la condición op != 0 será falsa.'; }
            else { out += 'Opción no válida.\n'; nota = 'default: opción ' + op + ' no existe.'; }
          } catch (e) { if (!e.ime) throw e; out += e.ime + '\nEscribe un número.\n'; p++; nota = 'Se tecleó «' + e.ime + '» donde se esperaba un número: InputMismatchException → catch; sc.next() descarta el texto. op conserva su valor (' + op + ').'; }
          S.push({ t: out.slice(ini), nota: nota, out: out });
        } while (op !== 0);
      } catch (e) { if (e.nse) { out += '\nException in thread "main" java.util.NoSuchElementException\n'; fin = 'Se acabaron los datos de entrada antes de elegir 0: Scanner lanza NoSuchElementException, que nadie atrapa, y el programa termina.'; S.push({ t: '', nota: fin, out: out }); } else throw e; }
      return { S: S, out: out, fin: fin, G: G };
    }
    X.ejemplo({
      raiz: '#ej-proy', id: 'CIB2-U2-T09-proy', propuesta: { in: '1 Ana 9 8 10 1 Luis 5 6 4 2 x 0' },
      validar: function (d) { return String(d.in || '').trim() ? null : 'Escribe la entrada.'; },
      preparar: function (d) { return simular(d.in); },
      resumen: function (r) { return r.S.length + ' vueltas del menú · ' + r.G.length + ' alumno' + (r.G.length === 1 ? '' : 's') + ' inscrito' + (r.G.length === 1 ? '' : 's') + (r.fin ? ' · <span class="text-danger">' + esc(r.fin) + '</span>' : ''); },
      pasos: function (r) { return r.S.map(function (s, k) { return ['Vuelta ' + (k + 1) + ' del do-while', esc(s.nota)]; }); },
      dibujar: function (r, i, raiz) { var s = r.S[i < 0 ? r.S.length - 1 : i]; $('#proy-out', raiz).textContent = s ? s.out : ''; }
    });
    var RB = ['Tiene al menos dos clases con responsabilidades separadas (datos y presentación).', 'Los atributos son privados y se usan getters o métodos.', 'Usa un arreglo o una matriz.', 'Usa un ArrayList.', 'Usa for, while o do-while (y for-each donde convenga).', 'Usa if/else o switch para decidir.', 'Atrapa al menos una excepción (try-catch).', 'Incluye una sesión de prueba con su salida esperada.', 'Tiene diagrama de clases UML.'];
    var rb = $('#rub'); rb.innerHTML = RB.map(function (t, k) { return '<label class="mx-check"><input type="checkbox" data-k="' + k + '"> ' + esc(t) + '</label>'; }).join('<br>');
    rb.addEventListener('change', function () { var n = $$('input:checked', rb).length; $('#rub-res').textContent = n + ' de ' + RB.length + ' criterios cumplidos' + (n === RB.length ? ': ¡proyecto completo!' : '.'); }); rb.dispatchEvent(new Event('change'));
    var gP = function () { var a = [R.int(4, 10), R.int(4, 10), R.int(4, 10)], b = [R.int(4, 10), R.int(4, 10), R.int(4, 10)], pa = (a[0] + a[1] + a[2]) / 3, pb = (b[0] + b[1] + b[2]) / 3, ap = (pa >= 6) + (pb >= 6), mj = pb > pa ? 'Luis' : 'Ana'; return { enun: 'Se ejecuta Registro con <code>1 Ana ' + a.join(' ') + ' 1 Luis ' + b.join(' ') + ' 2 0</code>. ¿Qué imprime el reporte?', campos: [{ et: 'Aprobados', v: ap }, { et: 'Mejor promedio', texto: [mj] }], resp: [['Promedios', 'Ana: ' + X.fmt(pa, 4) + ' · Luis: ' + X.fmt(pb, 4)], ['mejor()', 'Se queda con el primero y solo cambia si otro es estrictamente mayor' + (pa === pb ? ' (empate: queda Ana).' : '.')]], tag: 'proyecto' }; };
    var gQ = C.preg([
      { p: 'En el proyecto, ¿qué clase tiene la responsabilidad de calcular el promedio de un alumno?', ok: '<code>Alumno</code>', no: ['<code>Registro</code>', '<code>Grupo</code>', '<code>Scanner</code>'], r: 'Cada clase se encarga de sus propios datos.' },
      { p: '¿Por qué se usa ArrayList para los alumnos y un arreglo para las calificaciones?', ok: 'el número de alumnos cambia; siempre hay 3 calificaciones', no: ['ArrayList es más rápido siempre', 'los arreglos no guardan double', 'por costumbre'], r: 'Dinámico frente a estático.' },
      { p: '¿Qué ocurre si se teclea «x» en «Opción:»?', ok: 'se atrapa InputMismatchException y el menú se repite', no: ['el programa termina', 'se toma como 0', 'se inscribe a x'], r: 'catch + sc.next() descartan el texto.' }
    ], 'diseño');
    banco([gP, gQ]);
  });
  /* ===== Ejemplos agregados (README §11.0): 2.4 A4 y A5, 2.8 A10 ===== */
  C.pagina('CIB2-U2-T04', function () {
    var celda = function (x, y, w, txt, st) { st = st || {}; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="40" rx="5" fill="' + (st.f || '#fff') + '" stroke="' + (st.s || '#1565C0') + '" stroke-width="2"' + (st.d ? ' stroke-dasharray="5 4"' : '') + '/><text x="' + (x + w / 2) + '" y="' + (y + 25) + '" text-anchor="middle" font-size="14" font-weight="700" fill="' + (st.t || '#1e293b') + '">' + esc(txt) + '</text>'; };
    var idx = function (x, y, w, t) { return '<text x="' + (x + w / 2) + '" y="' + (y + 58) + '" text-anchor="middle" font-size="11" fill="#64748b">' + t + '</text>'; };
    var E = {
      arr: { n: 'Arreglo', pasos: [['Organización en memoria', 'Casillas <b>contiguas</b> del mismo tipo; su número se fija al crearlo.'], ['Operación rápida', 'Leer o escribir <code>a[i]</code>: se llega directo a la casilla por su índice.'], ['Operación costosa', 'Cambiar el tamaño: hay que crear otro arreglo y copiar (<code>Arrays.copyOf</code>); insertar en medio obliga a recorrer los demás.'], ['Declaración en Java', C.pre('int[] a = new int[5];\na[2] = 5;')], ['Úsalo cuando…', 'Conoces de antemano cuántos datos hay (7 días, 12 meses, 5 calificaciones).']],
        fig: function () { var o = ''; [8, 3, 5, 9, 1].forEach(function (v, k) { o += celda(150 + k * 66, 60, 60, v) + idx(150 + k * 66, 60, 60, 'a[' + k + ']'); }); return o + '<text x="320" y="40" text-anchor="middle" font-size="13" fill="#1565C0" font-weight="700">5 casillas contiguas · length = 5</text>'; } },
      al: { n: 'ArrayList', pasos: [['Organización en memoria', 'Un arreglo interno con espacio de sobra (capacidad); <code>size()</code> cuenta solo las casillas usadas.'], ['Operación rápida', '<code>get(i)</code> y <code>set(i, x)</code>; <code>add(x)</code> al final también, salvo cuando debe crecer.'], ['Operación costosa', '<code>add(i, x)</code> o <code>remove(i)</code> en medio: recorre los elementos siguientes.'], ['Declaración en Java', C.pre('ArrayList<Integer> l = new ArrayList<>();\nl.add(8); l.add(3);')], ['Úsalo cuando…', 'No sabes cuántos datos habrá y casi siempre agregas al final.']],
        fig: function () { var o = ''; for (var k = 0; k < 8; k++) o += celda(100 + k * 56, 60, 50, k < 5 ? [8, 3, 5, 9, 1][k] : '', k < 5 ? {} : { d: 1, s: '#94a3b8' }) + idx(100 + k * 56, 60, 50, k); return o + '<text x="320" y="40" text-anchor="middle" font-size="13" fill="#1565C0" font-weight="700">size() = 5 · capacidad = 8 (espacio libre punteado)</text>'; } },
      ll: { n: 'LinkedList', pasos: [['Organización en memoria', 'Lista <b>doblemente enlazada</b>: cada nodo guarda su dato y referencias al nodo anterior y al siguiente; los nodos pueden estar dispersos en memoria.'], ['Operación rápida', 'Agregar o quitar en los extremos: <code>addFirst</code>, <code>addLast</code>, <code>removeFirst</code>.'], ['Operación costosa', '<code>get(i)</code>: recorre nodo por nodo desde el extremo más cercano.'], ['Declaración en Java', C.pre('LinkedList<String> fila = new LinkedList<>();\nfila.addLast("Ana");\nfila.removeFirst();')], ['Úsala cuando…', 'Modelas una fila (cola) o una pila donde se entra y sale por los extremos.']],
        fig: function () { var o = '<defs><marker id="ll-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="#475569"/></marker></defs>'; ['Ana', 'Luis', 'Sofía', 'Iván'].forEach(function (v, k) { var x = 60 + k * 140; o += celda(x, 60, 80, v, { f: '#eef6ff' }); if (k < 3) o += '<path d="M' + (x + 84) + ' 72 H' + (x + 136) + '" stroke="#475569" stroke-width="2" marker-end="url(#ll-f)"/><path d="M' + (x + 136) + ' 88 H' + (x + 84) + '" stroke="#475569" stroke-width="2" marker-end="url(#ll-f)"/>'; }); return o + '<text x="320" y="40" text-anchor="middle" font-size="13" fill="#1565C0" font-weight="700">nodos enlazados en los dos sentidos</text><text x="100" y="130" text-anchor="middle" font-size="11" fill="#64748b">primero</text><text x="520" y="130" text-anchor="middle" font-size="11" fill="#64748b">último</text>'; } },
      hm: { n: 'HashMap', pasos: [['Organización en memoria', 'Una tabla de casillas (cubetas) con pares <b>clave → valor</b>; la casilla se calcula con el <code>hashCode()</code> de la clave.'], ['Operación rápida', '<code>get(clave)</code> y <code>put(clave, valor)</code>: tiempo promedio constante si las claves se dispersan bien (documentación de la API).'], ['Operación costosa', 'Buscar por valor (<code>containsValue</code>) recorre todo; además, no conserva el orden de inserción.'], ['Declaración en Java', C.pre('HashMap<String, Integer> cal = new HashMap<>();\ncal.put("Ana", 9);\nint x = cal.get("Ana");   // 9')], ['Úsalo cuando…', 'Buscas datos por una clave (número de cuenta, nombre de usuario).']],
        fig: function () { var o = '', E2 = { 1: 'Ana → 9', 3: 'Luis → 7', 4: 'Sofía → 10' }; for (var c = 0; c < 6; c++) o += celda(70 + c * 86, 70, 80, E2[c] || '', E2[c] ? { f: '#fff7e6', s: '#EF6C00' } : { d: 1, s: '#94a3b8' }) + idx(70 + c * 86, 70, 80, 'cubeta ' + c); return o + '<text x="320" y="45" text-anchor="middle" font-size="13" fill="#EF6C00" font-weight="700">la cubeta depende del hashCode() de la clave</text>'; } }
    };
    C.ejDatos({ raiz: '#ej-estr', id: 'CIB2-U2-T04-estr', campo: 'e', propuesta: 'arr', datos: E, dibujar: function (v, i, raiz) { $('svg', raiz).innerHTML = v.fig(); } });
    var S = function (n, tam, ele, dec, extra, k, fijo) { return { n: n, k: k, fijo: fijo, pasos: [['Situación', n + '.'], ['¿Se conoce el tamaño al crearla?', tam], ['Elección', ele], ['Declaración', C.pre(dec)], ['Llega un elemento más', extra]] }; };
    var D = {
      dias: S('Los 7 días de la semana', 'Sí: siempre son 7.', '<b>Arreglo</b> (estructura estática).', 'String[] dias = new String[7];', 'No existe un octavo día: aquí el tamaño fijo es una ventaja.', 7, 1),
      cal: S('5 calificaciones de un alumno', 'Sí: el curso tiene 5 evaluaciones.', '<b>Arreglo</b> (estructura estática).', 'double[] cal = new double[5];', '<code>cal[5] = 9;</code> lanza <code>ArrayIndexOutOfBoundsException</code>; habría que crear otro arreglo con <code>Arrays.copyOf(cal, 6)</code>.', 5, 1),
      asis: S('Asistentes a una feria', 'No: no se sabe cuántas personas llegarán.', '<b>ArrayList</b> (estructura dinámica).', 'ArrayList<String> asistentes = new ArrayList<>();', '<code>asistentes.add("Nueva persona");</code>: la lista crece sola.', 4, 0),
      carrito: S('Carrito de compras', 'No: se agregan y se quitan productos.', '<b>ArrayList</b> (estructura dinámica).', 'ArrayList<String> carrito = new ArrayList<>();\ncarrito.add("pan");\ncarrito.remove("pan");', '<code>carrito.add("leche");</code>: crece; con <code>remove</code> se reduce.', 3, 0)
    };
    C.ejDatos({ raiz: '#ej-estat', id: 'CIB2-U2-T04-estat', campo: 's', propuesta: 'cal', datos: D, dibujar: function (v, i, raiz) {
      var o = '', n = v.k, w = Math.min(64, 520 / (n + 1)), x0 = 320 - (n + 1) * (w + 6) / 2, ult = i < 0 || i === 4;
      for (var k = 0; k < n; k++) o += celda(x0 + k * (w + 6), 50, w, k, v.fijo ? {} : { s: '#2E7D32', f: '#eef8ef' });
      if (ult) o += celda(x0 + n * (w + 6), 50, w, v.fijo ? '✗' : '+1', v.fijo ? { s: '#C62828', f: '#fdecea', t: '#C62828', d: 1 } : { s: '#2E7D32', f: '#d3f0d6', t: '#2E7D32' });
      o += '<text x="320" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="' + (v.fijo ? '#1565C0' : '#2E7D32') + '">' + (v.fijo ? 'Arreglo: ' + n + ' casillas fijas' : 'ArrayList: crece según se necesita') + '</text>';
      o += '<text x="320" y="125" text-anchor="middle" font-size="12" fill="#64748b">' + (ult ? (v.fijo ? 'el elemento extra no cabe' : 'el elemento extra se agrega al final') : 'los números son los índices') + '</text>';
      $('svg', raiz).innerHTML = o; } });
  });
  C.pagina('CIB2-U2-T08', function () {
    function simula(n) {
      var cap = 0, size = 0, cop = 0, pasos = [['Lista vacía', '<code>new ArrayList&lt;&gt;()</code> empieza sin casillas reservadas (capacidad 0 en OpenJDK).']], est = [{ cap: 0, size: 0 }];
      for (var k = 1; k <= n; k++) {
        if (size === cap) { var nueva = cap === 0 ? 10 : cap + (cap >> 1); pasos.push([cap === 0 ? 'Primer add: reserva 10' : 'Se llena: ' + cap + ' → ' + nueva, cap === 0 ? 'Al agregar el primer elemento se crea un arreglo de 10 casillas.' : 'Para agregar el elemento ' + k + ' no hay espacio: se crea un arreglo de ' + cap + ' + ' + (cap >> 1) + ' = <b>' + nueva + '</b> casillas y se copian los ' + size + ' elementos.']); cop += size; cap = nueva; est.push({ cap: cap, size: k }); }
        size = k;
      }
      est[est.length - 1].size = size;
      pasos.push(['Resultado', '<code>size()</code> = <b>' + size + '</b> · capacidad = <b>' + cap + '</b> · elementos copiados en total: <b>' + cop + '</b>. La política exacta de crecimiento no la fija la especificación; estos números son los de OpenJDK.']); est.push({ cap: cap, size: size });
      return { pasos: pasos, est: est, n: n };
    }
    var D = {}; ['5', '10', '11', '16', '23', '34'].forEach(function (k) { D[k] = simula(+k); D[k].res = '<b>' + k + ' elementos</b> · capacidad final ' + D[k].est[D[k].est.length - 1].cap; });
    C.ejDatos({ raiz: '#ej-cap', id: 'CIB2-U2-T08-cap', campo: 'n', propuesta: '11', datos: D, dibujar: function (v, i, raiz) {
      var e = v.est[i < 0 ? v.est.length - 1 : Math.min(i, v.est.length - 1)], o = '', cw = Math.min(40, 600 / Math.max(e.cap, 1)), x0 = 320 - e.cap * cw / 2;
      for (var k = 0; k < e.cap; k++) o += '<rect x="' + (x0 + k * cw + 1) + '" y="70" width="' + (cw - 2) + '" height="40" rx="3" fill="' + (k < e.size ? '#7B3FA0' : '#fff') + '" stroke="' + (k < e.size ? '#5B2C83' : '#94a3b8') + '"' + (k < e.size ? '' : ' stroke-dasharray="3 3"') + '/>';
      if (!e.cap) o += '<text x="320" y="95" text-anchor="middle" font-size="13" fill="#94a3b8">(sin casillas)</text>';
      o += '<text x="320" y="40" text-anchor="middle" font-size="14" font-weight="700" fill="#5B2C83">size() = ' + e.size + ' · capacidad = ' + e.cap + '</text><text x="320" y="140" text-anchor="middle" font-size="12" fill="#64748b">morado: ocupadas · punteado: reservadas sin usar</text>';
      $('svg', raiz).innerHTML = o; } });
  });

})();
