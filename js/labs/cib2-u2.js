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
  /* Punto 83 · regla «Casillero» para trazas que recorren un arreglo (2.5 for-each).
     op: { nombre, titulo, arr(vars), idx(vars, i), accs: ['n', …], marca(vars, j, idx, i) } */
  function casTraza(op) {
    var cas = null, ultT = null, ultI = null, tms = [];
    return function (t, i, raiz) {
      if (!t || !t.pasos.length) return;
      if (!cas) {
        var div = document.createElement('div'); div.className = 'cas-wrap'; var ref = $('.lab-msg', raiz); ref.parentNode.insertBefore(div, ref.nextSibling);
        cas = C.casillero(div, { nombre: op.nombre, titulo: op.titulo, avanzar: function () { var n = $('[data-paso="next"]', raiz); if (n && !n.disabled) n.click(); } });
        var ov = $('.arr-vis', raiz); if (ov) ov.hidden = true;
      }
      var k = i < 0 ? t.pasos.length - 1 : i, p = t.pasos[k], v = p.vars, x = op.arr(v), nuevo = t !== ultT, adelante = !nuevo && ultI !== null && k === ultI + 1;
      if (!Array.isArray(x)) return;
      tms.forEach(clearTimeout); tms = [];
      var pinta = function () {
        cas.quitaPop();
        if (cas.vals.length !== x.length || cas.vals.some(function (val, j) { return val !== x[j]; })) cas.crear(x, false);
        var ii = op.idx(v, i); cas.visitar(ii == null ? null : ii, adelante);
        if (op.marca) $$('.cas__fila .cas__c', div0()).forEach(function (c, j) { c.classList.toggle('cas--cuenta', !!op.marca(v, j, ii, i)); });
        if (!adelante) cas.limpiaAcc();
        op.accs.forEach(function (n) { if (n in v) cas.acc(n, v[n], adelante); });
        if (!adelante) cas.quitaPop();
        cas.msg(i < 0 ? 'Recorrido completo. Usa ⏮ o «Avanzar» para verlo paso a paso.' : '<b>Línea ' + p.l + ':</b> ' + esc(p.nota || ''));
      };
      var div0 = function () { return $('.cas-wrap', raiz); };
      if (nuevo) {
        cas.limpiaAcc(); cas.crear(x.map(function () { return undefined; }), true); cas.msg('Se reciben los valores: cada número entra en su casilla.');
        var rmv = (window.Util && Util.reduceMotion) || matchMedia('(prefers-reduced-motion: reduce)').matches;
        x.forEach(function (val, j) { tms.push(setTimeout(function () { cas.llenar(j, val, true); }, rmv ? 0 : x.length * 110 + 250 + j * 380)); });
        tms.push(setTimeout(function () { cas.quitaPop(); pinta(); }, rmv ? 0 : x.length * 110 + 450 + x.length * 380));
      } else pinta();
      ultT = t; ultI = k;
    };
  }
  /* Casillero de matriz para X.ejemplo: devuelve el objeto (se crea una vez por contenedor) */
  function casMat(cont, raiz, nombre, titulo) {
    if (!cont._cas) cont._cas = C.casMatriz(cont, { nombre: nombre, titulo: titulo, avanzar: function () { var n = $('[data-paso="next"]', raiz); if (n && !n.disabled) n.click(); } });
    return cont._cas;
  }
  var mismaM = function (a, b) { return a.length === b.length && a.every(function (r, f) { return r.length === b[f].length && r.every(function (v, c) { return v === b[f][c]; }); }); };
  var qStr = function (v) { return v === undefined ? '' : '"' + v + '"'; };

  /* ================= 2.1 ================= */
  C.pagina('CIB2-U2-T01', function () {
    /* Punto 78 · Conceptos en botones: entradas validadas como las lee Scanner, sintaxis a la izquierda y salida a la derecha */
    (function () {
      var lab = $('#cnd-lab'); if (!lab) return;
      var LEE = { 'int': 'sc.nextInt()', 'double': 'sc.nextDouble()', 'String': 'sc.nextLine()' };
      function leer(t, s) {
        s = String(s);
        if (t === 'String') return { ok: true, v: s };
        var x = s.trim();
        if (x === '') return { ok: false, msg: '<code>' + LEE[t] + '</code> se queda esperando: escribe un valor.' };
        if (t === 'int') {
          if (!/^[+-]?\d+$/.test(x)) return { ok: false, ex: 'java.util.InputMismatchException', msg: '«' + esc(x) + '» no es un <code>int</code>: ' + (/^[+-]?\d*[.,]\d+$/.test(x) ? 'un entero no lleva punto decimal.' : 'solo se aceptan dígitos con signo opcional.') };
          var n = parseInt(x, 10); if (n > 2147483647 || n < -2147483648) return { ok: false, ex: 'java.util.InputMismatchException', msg: 'Fuera del rango de <code>int</code> (−2 147 483 648 a 2 147 483 647).' };
          return { ok: true, v: n };
        }
        if (/^[+-]?\d+,\d+$/.test(x)) return { ok: false, ex: 'java.util.InputMismatchException', msg: 'En el curso el decimal se escribe con <b>punto</b> (8.5), no con coma.' };
        if (!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(x)) return { ok: false, ex: 'java.util.InputMismatchException', msg: '«' + esc(x) + '» no es un número <code>double</code>.' };
        return { ok: true, v: parseFloat(x) };
      }
      var jv = function (t, v) { return t === 'double' ? C.jd(v) : String(v); };
      var B = function (c) { return c ? 'true' : 'false'; };
      function cmpTo(a, b) { var n = Math.min(a.length, b.length); for (var i = 0; i < n; i++) if (a.charCodeAt(i) !== b.charCodeAt(i)) return { r: a.charCodeAt(i) - b.charCodeAt(i), i: i }; return { r: a.length - b.length, i: -1 }; }
      function ignCase(a, b) { if (a.length !== b.length) return false; for (var i = 0; i < a.length; i++) { var x = a[i], y = b[i]; if (x === y) continue; var u1 = x.toUpperCase(), u2 = y.toUpperCase(); if (u1.length === 1 && u1 === u2) continue; if (u1.length === 1 && u2.length === 1 && u1.toLowerCase() === u2.toLowerCase()) continue; return false; } return true; }
      var K = [
        { k: 'if', b: 'if', t: 'if simple', d: 'Hace algo <b>solo si</b> la condición es verdadera; si es falsa, se salta el bloque y sigue.', in: [['edad', 'int', '17'], ['mayoria', 'int', '18']], ej: [['17 y 18', ['17', '18']], ['18 y 18', ['18', '18']], ['21 y 18', ['21', '18']]],
          cod: ['int edad = sc.nextInt();', 'int mayoria = sc.nextInt();', 'if (edad >= mayoria) {', '    System.out.println("Puede votar");', '}', 'System.out.println("Fin");'],
          run: function (v) { var c = v[0] >= v[1]; return { l: [2].concat(c ? [3] : [], [5]), o: (c ? 'Puede votar\n' : '') + 'Fin', e: '<code>edad &gt;= mayoria</code> → ' + v[0] + ' &gt;= ' + v[1] + ' → <b>' + B(c) + '</b>' + (c ? ': se ejecuta el bloque.' : ': se salta el bloque.') + ' «Fin» se imprime siempre.' }; } },
        { k: 'else', b: 'if-else', t: 'if-else (compuesta)', d: 'Dos caminos que se excluyen: si la condición es verdadera va por el <code>if</code>; si no, por el <code>else</code>.', in: [['n', 'int', '12'], ['d', 'int', '4']], ej: [['12 y 4', ['12', '4']], ['10 y 3', ['10', '3']], ['7 y 0', ['7', '0']]],
          cod: ['int n = sc.nextInt();', 'int d = sc.nextInt();', 'if (n % d == 0) {', '    System.out.println(n + " es múltiplo de " + d);', '} else {', '    System.out.println(n + " no es múltiplo de " + d);', '}'],
          run: function (v) { if (v[1] === 0) return { l: [], err: 2, o: 'Exception in thread "main" java.lang.ArithmeticException: / by zero', e: '<code>n % 0</code>: en enteros, dividir o sacar residuo entre 0 lanza <code>ArithmeticException</code> (lo verás en la página 2.2).' }; var r = v[0] % v[1], c = r === 0; return { l: [2, c ? 3 : 5], o: v[0] + (c ? ' es múltiplo de ' : ' no es múltiplo de ') + v[1], e: '<code>n % d == 0</code> → ' + v[0] + ' % ' + v[1] + ' = ' + r + ' → ' + r + ' == 0 → <b>' + B(c) + '</b>: camino del <code>' + (c ? 'if' : 'else') + '</code>.' }; } },
        { k: 'elif', b: 'else if', t: 'if-else-if (anidada)', d: 'Revisa las condiciones <b>en orden</b> y ejecuta solo la primera verdadera; útil para rangos.', in: [['cal', 'double', '8.5'], ['asistencia', 'int', '95']], ej: [['8.5 y 95', ['8.5', '95']], ['9.2 y 70', ['9.2', '70']], ['5.9 y 100', ['5.9', '100']]],
          cod: ['double cal = sc.nextDouble();', 'int asistencia = sc.nextInt();', 'if (asistencia < 80) {', '    System.out.println("Sin derecho a calificación");', '} else if (cal >= 9) {', '    System.out.println("MB");', '} else if (cal >= 8) {', '    System.out.println("B");', '} else if (cal >= 6) {', '    System.out.println("S");', '} else {', '    System.out.println("NA");', '}'],
          run: function (v) {
            var C2 = [['asistencia < 80', v[1] < 80, 2, 3, 'Sin derecho a calificación', v[1] + ' &lt; 80'], ['cal >= 9', v[0] >= 9, 4, 5, 'MB', jv('double', v[0]) + ' &gt;= 9'], ['cal >= 8', v[0] >= 8, 6, 7, 'B', jv('double', v[0]) + ' &gt;= 8'], ['cal >= 6', v[0] >= 6, 8, 9, 'S', jv('double', v[0]) + ' &gt;= 6']];
            var l = [], e = [];
            for (var i = 0; i < C2.length; i++) { l.push(C2[i][2]); e.push('<code>' + esc(C2[i][0]) + '</code> → ' + C2[i][5] + ' → <b>' + B(C2[i][1]) + '</b>'); if (C2[i][1]) { l.push(C2[i][3]); return { l: l, o: C2[i][4], e: e.join('; ') + '. Las condiciones siguientes ya no se revisan.' }; } }
            l.push(10, 11); return { l: l, o: 'NA', e: e.join('; ') + ': ninguna fue verdadera, se ejecuta el <code>else</code>.' };
          } },
        { k: 'tern', b: '? :', t: 'Operador ternario', d: '<code>condición ? valor1 : valor2</code> es una <b>expresión</b>: produce un valor que se puede guardar en una variable.', in: [['a', 'int', '3'], ['b', 'int', '9']], ej: [['3 y 9', ['3', '9']], ['15 y 4', ['15', '4']], ['7 y 7', ['7', '7']]],
          cod: ['int a = sc.nextInt();', 'int b = sc.nextInt();', 'int mayor = (a > b) ? a : b;', 'System.out.println("Mayor: " + mayor);'],
          run: function (v) { var c = v[0] > v[1]; return { l: [2, 3], o: 'Mayor: ' + (c ? v[0] : v[1]), e: '<code>(a &gt; b)</code> → (' + v[0] + ' &gt; ' + v[1] + ') → <b>' + B(c) + '</b> → se toma <code>' + (c ? 'a' : 'b') + '</code> = ' + (c ? v[0] : v[1]) + '.' + (v[0] === v[1] ? ' Si son iguales, <code>a &gt; b</code> es false y se toma b (el mismo valor).' : '') }; } },
        { k: 'sw', b: 'switch', t: 'switch (múltiple)', d: 'Compara una variable con <b>valores exactos</b> (int, char, String, enum). <code>break</code> evita que la ejecución «caiga» al siguiente caso.', in: [['mes', 'int', '2'], ['anio', 'int', '2024']], ej: [['febrero 2024', ['2', '2024']], ['febrero 1900', ['2', '1900']], ['abril 2026', ['4', '2026']], ['mes 13', ['13', '2026']]],
          cod: ['int mes = sc.nextInt();', 'int anio = sc.nextInt();', 'int dias;', 'switch (mes) {', '    case 2:', '        boolean bisiesto = (anio % 4 == 0 && anio % 100 != 0) || anio % 400 == 0;', '        dias = bisiesto ? 29 : 28;', '        break;', '    case 4: case 6: case 9: case 11:', '        dias = 30;', '        break;', '    case 1: case 3: case 5: case 7: case 8: case 10: case 12:', '        dias = 31;', '        break;', '    default:', '        dias = 0;   // mes no válido', '}', 'System.out.println("Días: " + dias);'],
          run: function (v) {
            var m = v[0], a = v[1];
            if (m === 2) { var bi = (a % 4 === 0 && a % 100 !== 0) || a % 400 === 0; return { l: [3, 4, 5, 6, 7, 17], o: 'Días: ' + (bi ? 29 : 28), e: '<code>mes</code> = 2 coincide con <code>case 2</code>. Bisiesto: (' + a + ' % 4 == 0 && ' + a + ' % 100 != 0) || ' + a + ' % 400 == 0 → <b>' + B(bi) + '</b>, así que dias = ' + (bi ? 29 : 28) + '. <code>break</code> sale del switch.' }; }
            if ([4, 6, 9, 11].indexOf(m) >= 0) return { l: [3, 8, 9, 10, 17], o: 'Días: 30', e: '<code>mes</code> = ' + m + ' coincide con un <code>case</code> del grupo 4, 6, 9, 11: dias = 30 y <code>break</code>.' };
            if ([1, 3, 5, 7, 8, 10, 12].indexOf(m) >= 0) return { l: [3, 11, 12, 13, 17], o: 'Días: 31', e: '<code>mes</code> = ' + m + ' coincide con el grupo de meses de 31 días.' };
            return { l: [3, 14, 15, 17], o: 'Días: 0', e: 'Ningún <code>case</code> vale ' + m + ': se ejecuta <code>default</code> (mes no válido).' };
          } },
        { k: 'eq', b: 'equals', t: 'Comparar texto: equals', d: '<code>a.equals(b)</code> compara el <b>contenido</b> carácter por carácter y distingue mayúsculas, minúsculas y espacios. Con <code>String</code> no se usa <code>==</code>: compara referencias.', in: [['a', 'String', 'Hola'], ['b', 'String', 'hola']], ej: [['Hola / Hola', ['Hola', 'Hola']], ['Hola / hola', ['Hola', 'hola']], ['«Hola » / Hola', ['Hola ', 'Hola']]],
          cod: ['String a = sc.nextLine();', 'String b = sc.nextLine();', 'if (a.equals(b)) {', '    System.out.println("Iguales");', '} else {', '    System.out.println("Distintos");', '}'],
          run: function (v) { var c = v[0] === v[1], cp = cmpTo(v[0], v[1]); return { l: [2, c ? 3 : 5], o: c ? 'Iguales' : 'Distintos', e: '<code>a.equals(b)</code> → <b>' + B(c) + '</b>.' + (c ? ' Mismo texto, carácter por carácter.' : cp.i >= 0 ? ' Difieren en la posición ' + cp.i + ': «' + esc(v[0][cp.i]) + '» frente a «' + esc(v[1][cp.i]) + '».' : ' Tienen distinta longitud (' + v[0].length + ' y ' + v[1].length + ' caracteres; los espacios cuentan).') }; } },
        { k: 'ign', b: 'equalsIgnoreCase', t: 'Mayúsculas y minúsculas: equalsIgnoreCase', d: '<code>a.equalsIgnoreCase(b)</code> compara el contenido <b>sin importar</b> mayúsculas o minúsculas.', in: [['a', 'String', 'CCH'], ['b', 'String', 'cch']], ej: [['CCH / cch', ['CCH', 'cch']], ['Ñandú / ñANDÚ', ['Ñandú', 'ñANDÚ']], ['sol / sal', ['sol', 'sal']]],
          cod: ['String a = sc.nextLine();', 'String b = sc.nextLine();', 'if (a.equalsIgnoreCase(b)) {', '    System.out.println("Iguales sin importar mayúsculas");', '} else {', '    System.out.println("Distintos");', '}'],
          run: function (v) { var c = ignCase(v[0], v[1]), e = v[0] === v[1]; return { l: [2, c ? 3 : 5], o: c ? 'Iguales sin importar mayúsculas' : 'Distintos', e: '<code>a.equalsIgnoreCase(b)</code> → <b>' + B(c) + '</b>. Compáralo con <code>a.equals(b)</code> → ' + B(e) + '.' }; } },
        { k: 'cmp', b: 'compareTo', t: 'Orden alfabético: compareTo', d: '<code>a.compareTo(b)</code> devuelve un número: <b>negativo</b> si a va antes, <b>0</b> si son iguales y <b>positivo</b> si va después. Compara los códigos de los caracteres: las mayúsculas (A = 65) van antes que las minúsculas (a = 97).', in: [['a', 'String', 'ana'], ['b', 'String', 'beto']], ej: [['ana / beto', ['ana', 'beto']], ['Zoe / ana', ['Zoe', 'ana']], ['casa / casas', ['casa', 'casas']], ['sol / sol', ['sol', 'sol']]],
          cod: ['String a = sc.nextLine();', 'String b = sc.nextLine();', 'int r = a.compareTo(b);', 'if (r < 0) {', '    System.out.println(a + " va antes que " + b);', '} else if (r > 0) {', '    System.out.println(a + " va después de " + b);', '} else {', '    System.out.println("Son iguales");', '}'],
          run: function (v) { var c = cmpTo(v[0], v[1]), r = c.r, d = c.i >= 0 ? 'Primera diferencia en la posición ' + c.i + ': «' + esc(v[0][c.i]) + '» (' + v[0].charCodeAt(c.i) + ') − «' + esc(v[1][c.i]) + '» (' + v[1].charCodeAt(c.i) + ') = ' + r + '.' : (r === 0 ? 'Mismos caracteres y misma longitud: 0.' : 'Una es el inicio de la otra: se restan las longitudes ' + v[0].length + ' − ' + v[1].length + ' = ' + r + '.');
            return { l: r < 0 ? [2, 3, 4] : r > 0 ? [2, 3, 5, 6] : [2, 3, 5, 7, 8], o: r < 0 ? v[0] + ' va antes que ' + v[1] : r > 0 ? v[0] + ' va después de ' + v[1] : 'Son iguales', e: '<code>a.compareTo(b)</code> = <b>' + r + '</b>. ' + d }; } },
        { k: 'mix', b: 'texto + número', t: 'Texto y número: && y concatenación', d: 'Una condición puede combinar texto y números con <code>&&</code> (y), <code>||</code> (o) y <code>!</code> (no). Con <code>+</code>, un <code>String</code> se <b>concatena</b> con números.', in: [['usuario', 'String', 'Ana'], ['edad', 'int', '16']], ej: [['Ana, 16', ['Ana', '16']], ['vacío, 16', ['', '16']], ['Luis, 12', ['Luis', '12']]],
          cod: ['String usuario = sc.nextLine();', 'int edad = sc.nextInt();', 'if (!usuario.isEmpty() && edad >= 15) {', '    System.out.println("Hola, " + usuario + ". Tienes " + edad + " años.");', '} else {', '    System.out.println("Datos incompletos o menor de 15");', '}'],
          run: function (v) { var a = v[0].length > 0, c = a && v[1] >= 15; return { l: [2, c ? 3 : 5], o: c ? 'Hola, ' + v[0] + '. Tienes ' + v[1] + ' años.' : 'Datos incompletos o menor de 15', e: '<code>!usuario.isEmpty()</code> → <b>' + B(a) + '</b>' + (a ? '; <code>edad &gt;= 15</code> → ' + v[1] + ' &gt;= 15 → <b>' + B(v[1] >= 15) + '</b>' : ': con <code>&&</code>, si la primera parte es false ya no se evalúa la segunda (cortocircuito)') + ' → la condición es <b>' + B(c) + '</b>.' + (c ? ' El <code>+</code> concatena texto y número.' : '') }; } }
      ];
      var tabs = $('.cnd-tabs', lab), cur = 0;
      tabs.innerHTML = K.map(function (c, i) { return '<button type="button" role="tab" class="cnd-tab" id="cnd-t' + i + '" aria-controls="cnd-panel" aria-selected="false" tabindex="-1"><code>' + esc(c.b) + '</code></button>'; }).join('');
      var TB = $$('.cnd-tab', tabs);
      function pinta() {
        var c = K[cur], ins = $$('.cnd-in input', lab), R2 = [], err = null, l = [], o = '', e = '';
        ins.forEach(function (inp, i) { var r = leer(c.in[i][1], inp.value); R2.push(r); inp.setAttribute('aria-invalid', r.ok ? 'false' : 'true'); inp.closest('.cnd-campo').classList.toggle('mal', !r.ok); $('.cnd-err', inp.closest('.cnd-campo')).innerHTML = r.ok ? '' : r.msg; if (!r.ok && err === null) err = i; });
        if (err !== null) { var r = R2[err]; l = []; o = r.ex ? 'Exception in thread "main" ' + r.ex : '(el programa espera la entrada…)'; e = 'Se detiene en la línea ' + (err + 1) + ': ' + r.msg; pintaCod(err ? [0] : [], err); }
        else { var vals = R2.map(function (r) { return r.v; }), res = c.run(vals); o = res.o; e = res.e; pintaCod([0, 1].concat(res.l), res.err); }
        $('.cnd-out', lab).textContent = o; $('.cnd-out', lab).classList.toggle('cnd-out--err', /^Exception/.test(o)); $('.cnd-exp', lab).innerHTML = e;
      }
      function pintaCod(on, errL) { $$('.cnd-cod li', lab).forEach(function (li, i) { li.classList.toggle('on', on.indexOf(i) >= 0 && i !== errL); li.classList.toggle('err', i === errL); }); }
      function abre(i, foco) {
        cur = i; var c = K[i];
        TB.forEach(function (b, j) { b.setAttribute('aria-selected', j === i ? 'true' : 'false'); b.tabIndex = j === i ? 0 : -1; b.classList.toggle('on', j === i); });
        if (foco) TB[i].focus();
        $('#cnd-panel').setAttribute('aria-labelledby', 'cnd-t' + i);
        $('.cnd-tit', lab).innerHTML = esc(c.t); $('.cnd-desc', lab).innerHTML = c.d;
        $('.cnd-in', lab).innerHTML = c.in.map(function (x, j) { return '<div class="cnd-campo"><label for="cnd-v' + j + '"><span class="cnd-tipo">' + x[1] + '</span> ' + esc(x[0]) + ' <small>(' + LEE[x[1]] + ')</small></label><input id="cnd-v' + j + '" type="text" value="' + esc(x[2]) + '" autocomplete="off" spellcheck="false" inputmode="' + (x[1] === 'String' ? 'text' : x[1] === 'int' ? 'numeric' : 'decimal') + '" aria-describedby="cnd-e' + j + '"><span class="cnd-err" id="cnd-e' + j + '" aria-live="polite"></span></div>'; }).join('') +
          '<div class="cnd-chips" role="group" aria-label="Ejemplos precargados">' + c.ej.map(function (x, j) { return '<button type="button" class="chipx" data-ej="' + j + '">' + esc(x[0]) + '</button>'; }).join('') + '</div>';
        $('.cnd-cod', lab).innerHTML = c.cod.map(function (s) { return '<li><code>' + C.resaltar(s, 'java') + '</code></li>'; }).join('');
        $$('.cnd-in input', lab).forEach(function (inp) { inp.addEventListener('input', pinta); });
        $$('.cnd-chips .chipx', lab).forEach(function (b) { b.addEventListener('click', function () { var v = c.ej[+b.dataset.ej][1]; $$('.cnd-in input', lab).forEach(function (inp, j) { inp.value = v[j]; }); pinta(); }); });
        pinta();
      }
      TB.forEach(function (b, i) {
        b.addEventListener('click', function () { abre(i); });
        b.addEventListener('keydown', function (e) { var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? K.length - 1 : null; if (n === null) return; e.preventDefault(); abre((n + K.length) % K.length, true); });
      });
      abre(0);
    })();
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
      raiz: '#ej-series', id: 'CIB2-U2-T03-series', bloques: true, propuesta: { m: 'mcd', n: '5', a: '48', b: '18' },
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
      alPaso: (function () {
        /* Punto 82 · «Casillero» del recorrido: arriba, debajo de los botones; llenado al crear, puntero i, acumulador con popover y sonido */
        var cas = null, ultT = null, ultI = null, tms = [];
        return function (t, i, raiz) {
          if (!t || !t.pasos.length) return;
          if (!cas) { var div = document.createElement('div'); div.className = 'cas-wrap'; var ref = $('.lab-msg', raiz); ref.parentNode.insertBefore(div, ref.nextSibling); cas = C.casillero(div, { nombre: 'x', titulo: '(el arreglo que recibe el método)', fmt: function (v) { return v === undefined ? '' : C.jd(v); }, avanzar: function () { var n = $('[data-paso="next"]', raiz); if (n && !n.disabled) n.click(); } }); var ov = $('.arr-vis', raiz); if (ov) ov.hidden = true; }
          var k = i < 0 ? 0 : i, p = t.pasos[k], x = p.vars.x, nuevo = t !== ultT, adelante = !nuevo && ultI !== null && k === ultI + 1;
          tms.forEach(clearTimeout); tms = [];
          if (nuevo) {
            cas.limpiaAcc(); cas.crear(x.map(function () { return undefined; }), true); cas.msg('Se reciben los valores: cada número entra en su casilla.');
            var rmv = (window.Util && Util.reduceMotion) || matchMedia('(prefers-reduced-motion: reduce)').matches;
            x.forEach(function (v, j) { tms.push(setTimeout(function () { cas.llenar(j, v, true); }, rmv ? 0 : x.length * 110 + 250 + j * 380)); });
            tms.push(setTimeout(function () { cas.quitaPop(); pinta(); }, rmv ? 0 : x.length * 110 + 450 + x.length * 380));
          } else pinta();
          function pinta() {
            cas.quitaPop();
            if (cas.vals.some(function (v, j) { return v !== x[j]; })) cas.crear(x, false);
            var ii = 'i' in p.vars ? p.vars.i : null; cas.visitar(ii === null ? null : ii, adelante);
            if (!('suma' in p.vars) && !('m' in p.vars)) cas.limpiaAcc(); if ('suma' in p.vars) cas.acc('suma', p.vars.suma, adelante); if ('m' in p.vars) cas.acc('m', p.vars.m, adelante);
            if (!adelante) cas.quitaPop();
            cas.msg('<b>Línea ' + p.l + ':</b> ' + esc(p.nota || ''));
          }
          ultT = t; ultI = k;
        };
      })()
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
      alPaso: casTraza({ nombre: 'datos', titulo: '(el arreglo que recorre el for-each)', arr: function (v) { return v.datos; }, idx: function (v, i) { return i < 0 || v['(vuelta)'] === undefined ? null : v['(vuelta)']; }, accs: ['x', 'n'], marca: function (v, j, ii, i) { return (i < 0 || (ii != null && j <= ii)) && v.datos[j] >= v.umbral; } })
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
      dibujar: function (r, i, raiz) {
        /* Punto 83 · Casillero de matriz: banda de la fila (o columna) que recorre el ciclo externo, casilla actual y visitadas */
        var cont = $('#rec-mat', raiz), cm = casMat(cont, raiz, 'm', '(matriz que se recorre)'), n = r.V.length, k = i < 0 ? n - 1 : i, p = r.V[k], fila = r.o === 'f';
        var nuevo = !cont._m || !mismaM(cont._m, r.m), adelante = !nuevo && cont._i != null && i >= 0 && i === cont._i + 1;
        if (nuevo) cm.crear(r.m, true);
        cm.quitaPop();
        cm.marcar(i < 0 ? { hechas: r.V } : { f: p[0], c: p[1], fila: fila ? p[0] : null, col: fila ? null : p[1], hechas: r.V.slice(0, k) }, adelante);
        cm.msg(i < 0 ? 'Recorrido ' + (fila ? 'por filas' : 'por columnas') + ' completo: ' + n + ' casillas visitadas. Usa ⏮ o «Avanzar» para verlo paso a paso.' : 'Visita ' + (k + 1) + ' de ' + n + ': ' + code('m[' + p[0] + '][' + p[1] + ']') + ' = <b>' + r.m[p[0]][p[1]] + '</b>' + (fila ? (p[1] === r.C - 1 ? ' · termina la fila ' + p[0] : ' · el ciclo interno avanza la columna') : (p[0] === r.F - 1 ? ' · termina la columna ' + p[1] : ' · el ciclo interno avanza la fila')));
        cont._m = r.m; cont._i = i;
        $('#rec-code', raiz).textContent = r.o === 'f' ? 'for (int f = 0; f < m.length; f++)          // filas\n    for (int c = 0; c < m[f].length; c++)   // columnas\n        visitar(m[f][c]);' : 'for (int c = 0; c < m[0].length; c++)       // columnas\n    for (int f = 0; f < m.length; f++)      // filas\n        visitar(m[f][c]);';
      }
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
        /* Punto 83 · Casillero de matriz: fila o columna que se suma, diagonal o transpuesta que se llena casilla por casilla */
        var cont = $('#mat-vis', raiz);
        if (!cont._hecho) { cont.innerHTML = '<div class="mv-a"></div><div class="mv-t" hidden></div>'; cont._hecho = 1; }
        var ca = $('.mv-a', cont), ct = $('.mv-t', cont), A = casMat(ca, raiz, 'v', '(matriz de datos)'), m = r.m, n = r.S.length, k = i < 0 ? n - 1 : i, s = r.S[k];
        var nuevo = !ca._m || !mismaM(ca._m, m) || ca._op !== r.op, adelante = !nuevo && ca._i != null && i >= 0 && i === ca._i + 1, o = {};
        if (nuevo) A.crear(m, true);
        A.quitaPop(); if (!adelante || k === 0) A.limpiaAcc();
        var suma = function (L) { return L.reduce(function (a, b) { return a + b; }, 0); };
        if (r.op === 'filas' || r.op === 'cols') {
          o = i < 0 ? {} : s.o;
          for (var j = 0; j <= k; j++) {
            var L = r.op === 'filas' ? m[j] : m.map(function (x) { return x[j]; }), tot = suma(L), ult = adelante && j === k;
            if (!adelante || ult) A.acc((r.op === 'filas' ? 'fila ' : 'col ') + j, tot, ult, ult ? code((r.op === 'filas' ? 'totalFila(v, ' : 'totalColumna(v, ') + j + ')') + ' = <b>' + tot + '</b>' : null);
          }
        } else if (r.op === 'diag') {
          var dg = m.map(function (_, j2) { return [j2, j2]; });
          o = i < 0 ? { hechas: dg, marca: dg } : { f: k, c: k, hechas: dg.slice(0, k), marca: dg };
          var sd = dg.slice(0, k + 1).reduce(function (a, q) { return a + m[q[0]][q[1]]; }, 0); A.acc('suma', sd, adelante, adelante && k === 0 ? 'suma = <b>' + sd + '</b>' : null);
        } else {
          o = i < 0 ? { hechas: r.S.map(function (q) { return q.tr; }) } : { f: s.tr[0], c: s.tr[1], hechas: r.S.slice(0, k).map(function (q) { return q.tr; }) };
        }
        A.marcar(o, adelante);
        if (r.op === 'tr') {
          ct.hidden = false; if (!ct._cas) ct._cas = C.casMatriz(ct, { nombre: 't', titulo: '(transpuesta: <code>t[c][f] = v[f][c]</code>)', sonido: false });
          var T = ct._cas, Tm = m[0].map(function () { return m.map(function () { return undefined; }); });
          r.S.slice(0, adelante ? k : k + 1).forEach(function (q) { Tm[q.tr[1]][q.tr[0]] = m[q.tr[0]][q.tr[1]]; });
          T.quitaPop(); T.crear(Tm, false);
          if (adelante) T.llenar(s.tr[1], s.tr[0], m[s.tr[0]][s.tr[1]], true);
          T.marcar(i < 0 ? {} : { f: s.tr[1], c: s.tr[0] });
        } else ct.hidden = true;
        A.msg(i < 0 ? 'Resultado completo. Usa ⏮ o «Avanzar» para verlo paso a paso.' : '<b>' + esc(s.t) + ':</b> ' + s.h);
        ca._m = m; ca._op = r.op; ca._i = i;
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
      dibujar: function (S, i, raiz) {
        /* Punto 83 · Casillero de lista: add crece, add(i) recorre a la derecha, remove recorre a la izquierda, set con popover, get visita */
        var w = $('.arr-vis', raiz);
        if (!w._cas) { w.removeAttribute('aria-live'); w._cas = C.casillero(w, { nombre: 'lista', titulo: '(ArrayList&lt;String&gt;)', len: 'size()', fmt: qStr, avanzar: function () { var b = $('[data-paso="next"]', raiz); if (b && !b.disabled) b.click(); } }); }
        var cas = w._cas, k = i < 0 ? S.length - 1 : i, s = S[k], prev = k > 0 ? S[k - 1].L : [], adelante = w._S === S && w._i != null && i >= 0 && i === w._i + 1;
        (w._tm || []).forEach(clearTimeout); w._tm = []; cas.quitaPop();
        var mm = /^lista\.(\w+)\((?:(-?\d+)(?:, )?)?(?:"(.*)")?\)/.exec(s.jc) || [], op = mm[1], ix = mm[2] != null ? +mm[2] : null, val = mm[3];
        var msg = code(s.jc) + (s.out ? ' → <b>' + esc(s.out) + '</b>' : '') + (s.err ? '<br><span class="text-danger">' + esc(s.err) + '</span>' : '');
        var rmv = matchMedia('(prefers-reduced-motion: reduce)').matches, celdas = function () { return $$('.cas__fila .cas__c', w); };
        if (s.err) { cas.crear(s.L, false); if (ix != null && adelante) cas.fuera(ix); else if (ix != null) { var g = document.createElement('div'); g.className = 'cas__c cas--fuera'; g.innerHTML = '<b class="cas__v">✗</b><span class="cas__i">[' + ix + ']</span>'; $('.cas__fila', w).appendChild(g); } }
        else if (adelante && op === 'add' && ix == null) { cas.crear(prev, false); cas.agregar(val, true); msg += '<br>Se agrega al final: la lista crece a <code>size() = ' + s.L.length + '</code>.'; }
        else if (adelante && op === 'add') { cas.crear(s.L, false); celdas().forEach(function (c, j) { if (j === ix) c.classList.add('cas--nace', 'cas--on'); else if (j > ix) c.classList.add('cas--recorre'); }); C.sonido('llena'); msg += '<br>Se inserta en <code>[' + ix + ']</code>; los de la derecha se recorren un lugar.'; }
        else if (adelante && op === 'set') { cas.crear(prev, false); cas.llenar(ix, val, true); }
        else if (adelante && op === 'remove' && prev.length !== s.L.length) {
          var quita = ix != null ? ix : prev.indexOf(val); cas.crear(prev, false); var c0 = celdas()[quita]; if (c0) c0.classList.add('cas--sale'); C.sonido('error');
          w._tm.push(setTimeout(function () { cas.crear(s.L, false); celdas().forEach(function (c, j) { if (j >= quita) c.classList.add('cas--recorre-i'); }); }, rmv ? 0 : 650));
          msg += '<br>Se elimina <code>[' + quita + ']</code>; los de la derecha se recorren a la izquierda.';
        } else {
          cas.crear(s.L, false);
          if (op === 'get' || op === 'set') { cas.visitar(ix, adelante); celdas().forEach(function (c) { c.classList.remove('cas--hecha'); }); }
          else if (op === 'add' && s.L.length) cas.visitar(ix == null ? s.L.length - 1 : ix, false);
          else if (adelante) C.sonido('paso');
        }
        if (!s.L.length && !s.err) msg += '<br>Lista vacía: <code>size() = 0</code>.';
        cas.msg(i < 0 ? 'Lista final después de ' + S.length + ' operaciones. Usa ⏮ o «Avanzar» para verla paso a paso.<br>' + msg : msg);
        w._S = S; w._i = i;
      }
    });
    var V = ['Ana', 'Luis'], va = $('#viva-arr'), vl = $('#viva-log'), vtm = null, vc = C.casillero(va, { nombre: 'lista', titulo: '(ArrayList&lt;String&gt;)', len: 'size()', fmt: qStr });
    function pv(msg, fx) { clearTimeout(vtm); vc.quitaPop(); vc.crear(V, false); if (fx) fx($$('.cas__fila .cas__c', va)); vc.msg(V.length ? '' : 'Lista vacía: <code>size() = 0</code>.'); vl.textContent = msg + '\nsize() = ' + V.length; }
    var vFuera = function (i) { return function () { vc.fuera(i); }; };
    $$('[data-al]').forEach(function (b) { b.addEventListener('click', function () { var v = $('#viva-v').value.trim() || 'X', i = parseInt($('#viva-i').value, 10), op = b.dataset.al;
      if (op === 'add') { V.push(v); return pv('lista.add("' + v + '");', function (c) { c[c.length - 1].classList.add('cas--nace', 'cas--on'); C.sonido('llena'); }); }
      if (isNaN(i)) return pv('Escribe un índice.');
      if (op === 'addi') { if (i < 0 || i > V.length) return pv('lista.add(' + i + ', "' + v + '") → IndexOutOfBoundsException: Index: ' + i + ', Size: ' + V.length, vFuera(i)); V.splice(i, 0, v); return pv('lista.add(' + i + ', "' + v + '");  // los demás se recorren a la derecha', function (c) { c.forEach(function (x, j) { if (j === i) x.classList.add('cas--nace', 'cas--on'); else if (j > i) x.classList.add('cas--recorre'); }); C.sonido('llena'); }); }
      if (i < 0 || i >= V.length) return pv('lista.' + (op === 'get' ? 'get' : 'remove') + '(' + i + ') → IndexOutOfBoundsException: Index ' + i + ' out of bounds for length ' + V.length, vFuera(i));
      if (op === 'get') return pv('lista.get(' + i + ') → "' + V[i] + '"', function (c) { vc.visitar(i, true); c.forEach(function (x) { x.classList.remove('cas--hecha'); }); });
      vc.quitaPop(); vc.crear(V, false); $$('.cas__fila .cas__c', va)[i].classList.add('cas--sale'); C.sonido('error');
      var r = V.splice(i, 1)[0], txt = 'lista.remove(' + i + ') → "' + r + '"  // los demás se recorren a la izquierda'; vl.textContent = txt + '\nsize() = ' + V.length; clearTimeout(vtm);
      vtm = setTimeout(function () { pv(txt, function (c) { c.forEach(function (x, j) { if (j >= i) x.classList.add('cas--recorre-i'); }); }); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 600); }); });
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
    /* Punto 80 · diagramas de estructuras más grandes, animados y sincronizados con cada paso */
    Object.keys(E).forEach(function (k) { E[k].k2 = k; });
    var bx = function (x, y, w, h, txt, cls, idxT, dl) { return '<g class="ef-c ' + (cls || '') + '"' + (dl ? ' style="animation-delay:' + dl + 'ms"' : '') + '><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9"/><text class="ef-v" x="' + (x + w / 2) + '" y="' + (y + h / 2 + 7) + '" text-anchor="middle">' + esc(String(txt)) + '</text>' + (idxT !== undefined && idxT !== null ? '<text class="ef-i" x="' + (x + w / 2) + '" y="' + (y + h + 20) + '" text-anchor="middle">' + idxT + '</text>' : '') + '</g>'; };
    var tit = function (t) { return '<text class="ef-t" x="320" y="30" text-anchor="middle">' + t + '</text>'; };
    var nota = function (t) { return '<text class="ef-n" x="320" y="242" text-anchor="middle">' + t + '</text>'; };
    var fl = function (x1, y1, x2, y2, cls, dl) { return '<line class="ef-fl ' + (cls || '') + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" marker-end="url(#ef-m)"' + (dl ? ' style="animation-delay:' + dl + 'ms"' : '') + '/>'; };
    var DEF = '<defs><marker id="ef-m" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="#C2410C"/></marker></defs>';
    var FIG = {
      arr: function (s) {
        var V = [8, 3, 5, 9, 1], o = '', x0 = 36;
        if (s === 2) { V.forEach(function (v, k) { o += bx(120 + k * 82, 52, 72, 50, v, '', 'a[' + k + ']'); }); for (var k = 0; k < 6; k++) { o += bx(80 + k * 82, 150, 72, 50, k < 5 ? V[k] : '', k < 5 ? 'ef-cae' : 'ef-vacia', 'b[' + k + ']', 300 + k * 180); if (k < 5) o += fl(156 + k * 82, 104, 116 + k * 82, 146, 'ef-dib', 200 + k * 180); } return tit('Cambiar el tamaño: crear otro arreglo y copiar cada casilla') + o; }
        V.forEach(function (v, k) {
          var cls = s === 0 ? 'ef-nace' : s === 1 && k === 2 ? 'ef-on' : s === 3 ? (k === 2 ? 'ef-cae ef-on' : 'ef-nace') : s === 4 ? 'ef-ok' : '';
          o += bx(x0 + k * 116, 90, 100, 76, s === 3 ? (k === 2 ? 5 : 0) : s === 4 ? [8.5, 6.0, 9.5, 7.0, 10.0][k].toFixed(1) : v, cls, s === 4 ? 'cal[' + k + ']' : 'a[' + k + ']', s === 0 || s === 3 ? (s === 3 && k === 2 ? 800 : k * 140) : 0);
        });
        if (s === 1) o += '<text class="ef-t ef-or" x="' + (x0 + 2 * 116 + 50) + '" y="62" text-anchor="middle">a[2]</text>' + fl(x0 + 2 * 116 + 50, 68, x0 + 2 * 116 + 50, 86, 'ef-dib');
        return [tit('Arreglo: 5 casillas contiguas en memoria · length = 5'), tit('Acceso directo: a[2] vale 5'), '', tit('int[] a = new int[5];   a[2] = 5;'), tit('Tamaño conocido de antemano: double[] cal = new double[5];')][s] + o +
          [nota('Los índices van de 0 a length − 1 = 4'), nota('No hay que recorrer: la posición se calcula con el índice'), '', nota('new llena con ceros; después se asigna solo la casilla 2'), nota('Las 5 casillas siempre existen: el tamaño no cambia')][s];
      },
      al: function (s) {
        var o = '', W = 66, G = 8, x0 = 28, V = [8, 3, 5, 9, 1], size = 5;
        var cel = function (k, txt, cls, dl, it) { return bx(x0 + k * (W + G), 100, W, 60, txt, cls, it === undefined ? k : it, dl); };
        if (s === 2) { var N = [8, 4, 3, 5, 9, 1]; for (var k = 0; k < 8; k++) o += cel(k, k < 6 ? N[k] : '', k === 1 ? 'ef-usa ef-cae ef-on' : k >= 2 && k < 6 ? 'ef-usa ef-mueve' : k < 6 ? 'ef-usa' : 'ef-vacia', k === 1 ? 700 : 0, k >= 2 && k < 6 ? '<tspan class="ef-or">' + (k - 1) + '→' + k + '</tspan>' : k); return tit('add(1, 4): los elementos se recorren y cambia su índice') + DEF + o + nota('size() = 6 · los índices de 3, 5, 9 y 1 aumentan en 1'); }
        if (s === 3) { for (var j = 0; j < 8; j++) o += cel(j, j === 0 ? 8 : j === 1 ? 3 : '', j < 2 ? 'ef-usa ef-cae' : 'ef-vacia', j * 500 + 300); return tit('new ArrayList<>() empieza vacía; luego add(8) y add(3)') + o + nota('size() = 2: solo cuentan las casillas usadas'); }
        if (s === 1) { V = V.concat([7]); size = 6; }
        for (var q = 0; q < 8; q++) o += cel(q, q < size ? V[q] : '', q < size ? 'ef-usa' + (s === 1 && q === 3 ? ' ef-on' : '') + (s === 1 && q === 5 ? ' ef-cae ef-on' : '') + (s === 0 ? ' ef-nace' : '') : 'ef-vacia' + (s === 4 ? ' ef-on' : ''), s === 0 ? q * 90 : s === 1 && q === 5 ? 500 : 0);
        return [tit('size() = 5 · capacidad = 8 (casillas punteadas: reservadas sin usar)'), tit('get(3) llega directo; add(7) llena la siguiente casilla libre'), '', '', tit('Crece sola cuando hace falta')][s] + o + [nota('El ArrayList guarda sus datos en un arreglo interno más grande'), nota('size() = 6'), '', '', nota('Las casillas libres se usan con add; al llenarse se crea un arreglo mayor (2.8)')][s];
      },
      ll: function (s) {
        var N = ['Ana', 'Luis', 'Sofía', 'Iván'], o = DEF;
        if (s === 3) return tit('fila.addLast("Ana");   fila.removeFirst();') + bx(270, 95, 100, 58, 'Ana', 'ef-cae ef-on ef-sale', 'nodo') + nota('Entra al final y sale por el frente: la fila queda vacía');
        N.forEach(function (v, k) {
          var x = 26 + k * 154, cls = s === 0 ? 'ef-nace' : s === 1 && (k === 0 || k === 3) ? 'ef-on' : s === 2 && k <= 2 ? 'ef-pasa' + (k === 2 ? ' ef-on' : '') : '';
          o += bx(x, 95, 100, 58, v, cls, 'nodo ' + k, s === 0 ? k * 200 : s === 2 ? k * 450 : 0);
          if (k < 3) o += fl(x + 102, 112, x + 150, 112, s === 0 ? 'ef-dib' : '', s === 0 ? k * 200 + 150 : 0) + fl(x + 150, 136, x + 102, 136, s === 0 ? 'ef-dib' : '', s === 0 ? k * 200 + 250 : 0);
        });
        if (s === 1) o += '<text class="ef-t ef-or" x="76" y="78" text-anchor="middle">addFirst</text><text class="ef-t ef-or" x="538" y="78" text-anchor="middle">addLast</text>';
        return [tit('Cada nodo guarda su dato y apunta al anterior y al siguiente'), tit('Rápido: agregar o quitar en los extremos'), tit('get(2): se recorre nodo por nodo hasta llegar'), '', tit('Úsala para filas: entrar por un extremo y salir por el otro')][s] + o + [nota('Los nodos pueden estar dispersos en memoria'), nota('Solo cambian las referencias del extremo'), nota('Cuantos más nodos, más tarda get(i)'), '', nota('LinkedList también implementa la interfaz Deque')][s];
      },
      hm: function (s) {
        var E2 = { 1: 'Ana → 9', 3: 'Luis → 7', 4: 'Sofía → 10' }, o = DEF, orden = { 1: 0, 3: 1, 4: 2 };
        for (var c = 0; c < 6; c++) {
          var lleno = !!E2[c], cls = lleno ? 'ef-mapa' : 'ef-vacia';
          if (s === 0) cls += ' ef-nace'; if (s === 1 && c === 1) cls += ' ef-on'; if (s === 2) cls += ' ef-pasa' + (c === 3 ? ' ef-on' : ''); if (s === 3 && lleno) cls += ' ef-cae';
          o += bx(24 + c * 100, 120, 92, 56, lleno ? E2[c] : '', cls, 'cubeta ' + c, s === 0 ? c * 110 : s === 2 ? c * 380 : s === 3 && lleno ? orden[c] * 600 + 200 : 0);
        }
        if (s === 1) o += bx(250, 46, 140, 40, '"Ana".hashCode()', 'ef-clave') + fl(300, 88, 150, 116, 'ef-dib', 300);
        return [tit('Cubetas con pares clave → valor (ejemplo ilustrativo)'), tit('put / get: la clave indica directamente su cubeta'), tit('containsValue(7): revisa todas las cubetas'), tit('cal.put("Ana", 9); cal.put("Luis", 7); cal.put("Sofía", 10);'), tit('No conserva el orden de inserción')][s] + o + [nota('La cubeta se calcula a partir del hashCode() de la clave'), nota('Tiempo promedio constante si las claves se dispersan bien'), nota('Buscar por valor no aprovecha el hashCode()'), nota('Cada par cae en la cubeta de su clave'), nota('Si importa el orden se usa LinkedHashMap')][s];
      }
    };
    $('#ej-estr').classList.add('lab-dos--ancho'); $('#ej-estat').classList.add('lab-dos--ancho');
    var estrFig = function (v, i, raiz) { var svg = $('svg', raiz); svg.setAttribute('viewBox', '0 0 640 255'); svg.classList.add('ef'); svg.innerHTML = FIG[v.k2](i < 0 ? 0 : Math.min(i, 4)); };
    C.ejDatos({ raiz: '#ej-estr', id: 'CIB2-U2-T04-estr', campo: 'e', propuesta: 'arr', datos: E, dibujar: estrFig });
    var S = function (n, tam, ele, dec, extra, k, fijo) { return { n: n, k: k, fijo: fijo, pasos: [['Situación', n + '.'], ['¿Se conoce el tamaño al crearla?', tam], ['Elección', ele], ['Declaración', C.pre(dec)], ['Llega un elemento más', extra]] }; };
    var D = {
      dias: S('Los 7 días de la semana', 'Sí: siempre son 7.', '<b>Arreglo</b> (estructura estática).', 'String[] dias = new String[7];', 'No existe un octavo día: aquí el tamaño fijo es una ventaja.', 7, 1),
      cal: S('5 calificaciones de un alumno', 'Sí: el curso tiene 5 evaluaciones.', '<b>Arreglo</b> (estructura estática).', 'double[] cal = new double[5];', '<code>cal[5] = 9;</code> lanza <code>ArrayIndexOutOfBoundsException</code>; habría que crear otro arreglo con <code>Arrays.copyOf(cal, 6)</code>.', 5, 1),
      asis: S('Asistentes a una feria', 'No: no se sabe cuántas personas llegarán.', '<b>ArrayList</b> (estructura dinámica).', 'ArrayList<String> asistentes = new ArrayList<>();', '<code>asistentes.add("Nueva persona");</code>: la lista crece sola.', 4, 0),
      carrito: S('Carrito de compras', 'No: se agregan y se quitan productos.', '<b>ArrayList</b> (estructura dinámica).', 'ArrayList<String> carrito = new ArrayList<>();\ncarrito.add("pan");\ncarrito.remove("pan");', '<code>carrito.add("leche");</code>: crece; con <code>remove</code> se reduce.', 3, 0)
    };
    /* Punto 81 · ¿estática o dinámica? con Casillero: desde la declaración, vacío o con valores, recorrido y sonido de paso */
    var VAL = { dias: { t: 'String', n: 'dias', v: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'] }, cal: { t: 'double', n: 'cal', v: [8.5, 6.0, 9.5, 7.0, 10.0] }, asis: { t: 'String', n: 'asistentes', v: ['Ana', 'Luis', 'Sofía', 'Iván'], extra: 'Eva' }, carrito: { t: 'String', n: 'carrito', v: ['pan', 'leche', 'huevo'], extra: 'café' } };
    var jfmt = function (x) { return x === undefined ? '' : x === null ? 'null' : typeof x === 'number' ? C.jd(x) : '"' + x + '"'; };
    var est = { cas: null, tm: [], k: null };
    var alto = function () { est.tm.forEach(clearTimeout); est.tm = []; };
    var luego = function (f, ms) { est.tm.push(setTimeout(f, (window.Util && Util.reduceMotion) || matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms)); };
    function estCas(raiz, key) {
      var fig = $('figure', raiz), d = VAL[key], fijo = D[key].fijo;
      if (!est.cas || est.k !== key) {
        var amp = $('.fig-ampliar', raiz); if (amp) amp.hidden = true;
        fig.innerHTML = '<div class="est-cas"></div><div class="est-ctl" role="group" aria-label="Animaciones de la declaración"></div>';
        est.cas = C.casillero($('.est-cas', fig), { nombre: d.n, titulo: fijo ? '(arreglo ' + d.t + '[])' : '(ArrayList&lt;' + d.t + '&gt;)', fmt: jfmt, len: fijo ? 'length' : 'size()' }); est.k = key;
        var B = fijo ? [['vacio', 'bi-box', 'new ' + d.t + '[' + d.v.length + '] y asignar'], ['llaves', 'bi-braces', 'Con valores {…}'], ['for', 'bi-arrow-repeat', 'Recorrer con for']] : [['lista', 'bi-plus-square', 'new ArrayList y add'], ['for', 'bi-arrow-repeat', 'Recorrer con for']];
        $('.est-ctl', fig).innerHTML = B.map(function (b) { return '<button type="button" class="btn-lab btn-lab--sec" data-anim="' + b[0] + '"><i class="bi ' + b[1] + '" aria-hidden="true"></i> ' + b[2] + '</button>'; }).join('');
        $$('.est-ctl button', fig).forEach(function (b) { b.addEventListener('click', function () { anima(key, b.dataset.anim); }); });
      }
      return est.cas;
    }
    function anima(key, que) {
      alto(); var d = VAL[key], c = est.cas, n = d.v.length, def = d.t === 'double' ? 0.0 : null, nm = d.n;
      if (que === 'vacio') {
        c.crear(d.v.map(function () { return def; }), true); c.msg('<code>' + d.t + '[] ' + nm + ' = new ' + d.t + '[' + n + '];</code> crea ' + n + ' casillas con su valor por omisión (<code>' + jfmt(def) + '</code>).');
        d.v.forEach(function (x, k) { luego(function () { c.visitar(k, false); c.llenar(k, x, true); c.msg('<code>' + nm + '[' + k + '] = ' + esc(jfmt(x)) + ';</code> el valor cae en la casilla ' + k + '.'); }, n * 110 + 500 + k * 750); });
        luego(function () { c.visitar(null); c.msg('Listo: las ' + n + ' casillas tienen valor. El tamaño (<code>length = ' + n + '</code>) no cambió.'); }, n * 110 + 500 + n * 750);
      } else if (que === 'llaves') {
        c.crear(d.v, true); c.msg('<code>' + d.t + '[] ' + nm + ' = {' + d.v.map(jfmt).map(esc).join(', ') + '};</code> las casillas nacen ya llenas: Java cuenta los valores y fija <code>length = ' + n + '</code>.');
      } else if (que === 'lista') {
        c.crear([], false); c.msg('<code>ArrayList&lt;' + d.t + '&gt; ' + nm + ' = new ArrayList&lt;&gt;();</code> empieza vacía: <code>size() = 0</code>.');
        d.v.forEach(function (x, k) { luego(function () { c.agregar(x, true); c.msg('<code>' + nm + '.add(' + esc(jfmt(x)) + ');</code> la lista crece: <code>size() = ' + (k + 1) + '</code>.'); }, 700 + k * 750); }); luego(function () { c.visitar(null); }, 700 + n * 750);
      } else if (que === 'for') {
        if (c.vals.length !== n || c.vals.some(function (x, k) { return x !== d.v[k]; })) c.crear(d.v, false);
        var L = D[key].fijo ? nm + '.length' : nm + '.size()', get = function (k) { return D[key].fijo ? nm + '[' + k + ']' : nm + '.get(' + k + ')'; };
        c.msg('<code>for (int i = 0; i &lt; ' + L + '; i++)</code> visita cada casilla en orden.');
        d.v.forEach(function (x, k) { luego(function () { c.visitar(k, true); c.msg('i = ' + k + ' → <code>' + get(k) + '</code> = ' + esc(jfmt(x))); }, 500 + k * 650); });
        luego(function () { c.visitar(n, false); c.msg('i = ' + n + ': <code>i &lt; ' + L + '</code> es false y el ciclo termina.'); }, 500 + n * 650);
      }
    }
    var estDibuja = function (v, i, raiz) {
      var key = Object.keys(D).filter(function (k) { return D[k] === v; })[0], d = VAL[key], s = i < 0 ? 4 : i, c = estCas(raiz, key), n = d.v.length, fijo = v.fijo;
      alto(); c.quitaPop();
      if (s <= 2) { c.crear(fijo && s > 0 ? d.v.map(function () { return undefined; }) : [], false); c.msg(s === 0 ? '¿Cuántos datos habrá? Los botones de abajo animan la declaración.' : fijo ? 'Se conoce el tamaño: ' + n + ' casillas.' : 'No se sabe cuántos: la lista irá creciendo.'); return; }
      if (s === 3) { anima(key, fijo ? 'vacio' : 'lista'); return; }
      c.crear(d.v, false);
      if (fijo) { c.fuera(n); c.msg('<code>' + d.n + '[' + n + '] = …;</code> → <code>ArrayIndexOutOfBoundsException: Index ' + n + ' out of bounds for length ' + n + '</code>'); }
      else { c.agregar(d.extra, true); c.msg('<code>' + d.n + '.add(' + esc(jfmt(d.extra)) + ');</code> la lista crece a <code>size() = ' + (n + 1) + '</code>.'); }
    };
    C.ejDatos({ raiz: '#ej-estat', id: 'CIB2-U2-T04-estat', campo: 's', propuesta: 'cal', datos: D, dibujar: estDibuja });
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
