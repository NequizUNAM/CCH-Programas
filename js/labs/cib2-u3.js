/* LABORATORIOS · Cibernética y Computación II · Unidad 3 (3.1 a 3.5).
   Herencia, búsqueda de métodos en la jerarquía, polimorfismo, clases abstractas (Riemann), modelado y separación de capas. */
(function () {
  'use strict';
  var X = window.MX, C = window.CIB, $ = X.$, $$ = X.$$, esc = X.esc, R = X.R, M = X.M;
  var banco = function (gens) { X.banco('#banco-ejercicios', gens, { color: '#7B3FA0' }); };
  var code = function (s) { return '<code>' + esc(s) + '</code>'; };
  var num = function (s) { var v = parseFloat(String(s).replace(',', '.')); return isFinite(v) ? v : NaN; };
  /* cadena de búsqueda: [{c: clase, est: 'ok'|'no'|'pend', nota}] */
  function cadena(box, L, titulo) {
    if (typeof box === 'string') box = $(box); if (!box) return;
    box.innerHTML = (titulo ? '<p class="cadena__tit">' + titulo + '</p>' : '') + '<ol class="cadena__l">' + L.map(function (x) {
      return '<li class="cadena__c cadena__c--' + x.est + '"><b>' + esc(x.c) + '</b><span>' + (x.est === 'ok' ? '✔ ' : x.est === 'no' ? '✘ ' : '') + x.nota + '</span></li>';
    }).join('<li class="cadena__f" aria-hidden="true">▲</li>') + '</ol>';
  }
  function clasif(pre, items, ops) { C.clasificar('#' + pre + '-lista', items, ops, '#' + pre + '-rev', '#' + pre + '-msg'); }

  /* ================= 3.1 ================= */
  C.pagina('CIB2-U3-T01', function () {
    C.uml($('#uml-her'), [
      { nombre: 'Object', x: 230, y: 4, atributos: [], metodos: ['+toString(): String', '+getClass(): Class', '+equals(o: Object): boolean'] },
      { nombre: 'Persona', x: 210, y: 130, atributos: ['#nombre: String', '#edad: int'], metodos: ['+presentarse(): String'] },
      { nombre: 'Estudiante', x: 10, y: 270, atributos: ['-cuenta: String'], metodos: ['+getCuenta(): String'] },
      { nombre: 'Profesor', x: 420, y: 270, atributos: ['-materia: String'], metodos: ['+presentarse(): String'] }
    ], [{ de: 'Persona', a: 'Object', tipo: 'hereda' }, { de: 'Estudiante', a: 'Persona', tipo: 'hereda' }, { de: 'Profesor', a: 'Persona', tipo: 'hereda' }]);

    C.traza({
      raiz: '#ej-ctor', id: 'CIB2-U3-T01-ctor', propuesta: { n: 'Ana', e: '16', c: '323001234' },
      validar: function (d) { return String(d.n).trim() && /^\d{1,3}$/.test(String(d.e).trim()) && String(d.c).trim() ? null : 'Escribe nombre, una edad entera y la cuenta.'; },
      programa: function (d) {
        var t = new C.Traza(), n = String(d.n).trim(), e = +d.e, c = String(d.c).trim();
        t.set('e.nombre', null); t.set('e.edad', 0); t.set('e.cuenta', null);
        t.l(23, 'new reserva memoria para un Estudiante con TODOS sus atributos (los heredados de Persona y el propio) en sus valores por omisión: null y 0.');
        t.l(15, 'Se ejecuta el constructor de Estudiante con ("' + n + '", ' + e + ', "' + c + '").');
        t.l(16, 'Su primera instrucción es super(nombre, edad): pasa el control al constructor de Persona.');
        t.l(5, 'Constructor de Persona.');
        t.l(6, 'super() llama al constructor de Object (Java lo inserta aunque no se escriba). Object no tiene atributos que inicializar.');
        t.set('e.nombre', n); t.l(7, 'this.nombre = nombre: this es el mismo objeto que se está creando.');
        t.set('e.edad', e); t.l(8, 'this.edad = edad.');
        t.l(9, 'Termina el constructor de Persona: regresa al de Estudiante.');
        t.set('e.cuenta', c); t.l(17, 'Ahora se inicializa el atributo propio de la subclase.');
        t.l(18, 'Termina el constructor de Estudiante.');
        t.set('e', '→ Estudiante'); t.l(23, 'La variable e guarda la referencia al objeto ya construido.');
        t.println(n + ' (' + e + ')'); t.l(24, 'nombre y edad son protected: se accede desde una clase del mismo paquete.');
        return t;
      },
      resumen: function () { return 'Orden: <b>Object() → Persona(…) → Estudiante(…)</b>, de la raíz hacia la subclase.'; }
    });

    var H = { Object: { sup: null, m: ['toString()', 'getClass()'] }, Persona: { sup: 'Object', m: ['presentarse()'] }, Estudiante: { sup: 'Persona', m: ['getCuenta()'] }, Profesor: { sup: 'Persona', m: ['presentarse()'] } };
    var OB = { e: { c: 'Estudiante', v: 'e', d: 'new Estudiante("Ana", 16, "323001234")' }, p: { c: 'Profesor', v: 'p', d: 'new Profesor("Elena", 41, "Cibernética")' }, q: { c: 'Persona', v: 'q', d: 'new Persona("Rosa", 35)' } };
    var RES = {
      'presentarse()': { e: '"Soy Ana, tengo 16 años"', p: '"Soy Elena, tengo 41 años y doy Cibernética"', q: '"Soy Rosa, tengo 35 años"' },
      'getCuenta()': { e: '"323001234"' },
      'toString()': { e: '"Estudiante@…" (nombre de la clase, @ y el código hash en hexadecimal)', p: '"Profesor@…"', q: '"Persona@…"' },
      'getClass()': { e: 'class Estudiante', p: 'class Profesor', q: 'class Persona' }
    };
    /* Punto 85 · cajas con el contenido de cada clase (propios y heredados), a la par de la búsqueda del método */
    var CL = {
      Object: { sup: null, p: [['c', '+ Object()'], ['m', '+ toString(): String', 'toString()'], ['m', '+ getClass(): Class', 'getClass()'], ['m', '+ equals(o: Object): boolean', 'equals()'], ['m', '+ hashCode(): int', 'hashCode()']] },
      Persona: { sup: 'Object', p: [['a', '# nombre: String'], ['a', '# edad: int'], ['c', '+ Persona(nombre, edad)'], ['m', '+ presentarse(): String', 'presentarse()']] },
      Estudiante: { sup: 'Persona', p: [['a', '- cuenta: String'], ['c', '+ Estudiante(nombre, edad, cuenta)'], ['m', '+ getCuenta(): String', 'getCuenta()']] },
      Profesor: { sup: 'Persona', p: [['a', '- materia: String'], ['c', '+ Profesor(nombre, edad, materia)'], ['m', '+ presentarse(): String', 'presentarse()', 'redefine']] }
    };
    function heredados(c) {
      var propios = CL[c].p.filter(function (x) { return x[0] === 'm'; }).map(function (x) { return x[2]; }), L = [], k = CL[c].sup;
      while (k) { CL[k].p.forEach(function (x) { if (x[0] === 'c' || (x[0] === 'm' && propios.indexOf(x[2]) >= 0)) return; if (x[0] === 'm') propios.push(x[2]); L.push(x.concat([k])); }); k = CL[k].sup; }
      return L;
    }
    function dmCaja(c) {
      var li = function (x, her) { return '<li class="dm__li dm__li--' + x[0] + '"' + (x[0] === 'm' ? ' data-m="' + x[2] + '"' : '') + '><code>' + esc(x[1]) + '</code>' + (x[0] === 'c' ? ' <small>constructor: no se hereda</small>' : '') + (x[3] === 'redefine' ? ' <small>@Override: redefine el de Persona</small>' : '') + (her ? ' <small>de ' + her + '</small>' : '') + '</li>'; };
      var H = heredados(c);
      return '<div class="dm__c" data-c="' + c + '"><div class="dm__cab"><b>' + c + '</b>' + (CL[c].sup ? ' <small>extends ' + CL[c].sup + '</small>' : ' <small>raíz de la jerarquía</small>') + '<span class="dm__tag" aria-live="polite"></span></div>' +
        '<p class="dm__s">Propios</p><ul>' + CL[c].p.map(function (x) { return li(x); }).join('') + '</ul>' +
        (H.length ? '<p class="dm__s">Heredados</p><ul>' + H.map(function (x) { return li(x, x[x.length - 1]); }).join('') + '</ul>' : '') + '</div>';
    }
    function dmPinta(box, b, n) {
      if (!box.firstChild) box.innerHTML = '<p class="dm__tit">Lo que contiene cada clase</p><div class="dm__fila">' + dmCaja('Object') + '</div><div class="dm__fl" data-fl="Persona"><i class="bi bi-arrow-up" aria-hidden="true"></i> extends</div><div class="dm__fila">' + dmCaja('Persona') + '</div><div class="dm__fila dm__fila--fl"><div class="dm__fl" data-fl="Estudiante"><i class="bi bi-arrow-up" aria-hidden="true"></i> extends</div><div class="dm__fl" data-fl="Profesor"><i class="bi bi-arrow-up" aria-hidden="true"></i> extends</div></div><div class="dm__fila dm__fila--2">' + dmCaja('Estudiante') + dmCaja('Profesor') + '</div>';
      var en = {}, oc = OB[b.o].c; b.L.slice(0, n).forEach(function (x) { en[x.c] = x.est; });
      $$('.dm__c', box).forEach(function (c) {
        var k = c.dataset.c, st = en[k], tag = $('.dm__tag', c);
        c.classList.toggle('dm--obj', k === oc); c.classList.toggle('dm--no', st === 'no'); c.classList.toggle('dm--ok', st === 'ok'); c.classList.toggle('dm--fuera', n > 0 && !st);
        tag.textContent = st === 'ok' ? '✓ aquí está ' + b.m : st === 'no' ? '✗ no define ' + b.m + (CL[k].sup ? ' → sube' : '') : k === oc ? 'clase de ' + OB[b.o].v : '';
        var own = $('ul', c);
        $$('.dm__li', c).forEach(function (l) { var es = l.dataset.m === b.m; l.classList.toggle('dm__li--ok', es && st === 'ok' && l.parentNode === own); l.classList.toggle('dm__li--her', es && k === oc && n > 0 && !!b.hall && b.hall !== oc && en[b.hall] === 'ok' && l.parentNode !== own); });
      });
      $$('.dm__fl', box).forEach(function (f) { var k = f.dataset.fl; f.classList.toggle('on', en[k] === 'no' && !!en[CL[k].sup]); });
    }
    function buscar(o, m) { var L = [], k = OB[o].c, hall = null; while (k) { var tiene = H[k].m.indexOf(m) >= 0; L.push({ c: k, est: tiene ? 'ok' : 'no', nota: tiene ? 'define ' + m : 'no define ' + m }); if (tiene) { hall = k; break; } k = H[k].sup; } return { L: L, hall: hall }; }
    X.ejemplo({
      raiz: '#ej-busca', id: 'CIB2-U3-T01-busca', propuesta: { o: 'e', m: 'presentarse()' },
      preparar: function (d) { var b = buscar(d.o, d.m); b.o = d.o; b.m = d.m; return b; },
      resumen: function (b) { var ob = OB[b.o]; return b.hall ? code(ob.v + '.' + b.m) + ' se ejecuta en <b>' + b.hall + '</b> y devuelve ' + code(RES[b.m][b.o]) : '<span class="text-danger">Error de compilación: <code>cannot find symbol</code>. Ninguna clase de la cadena define ' + code(b.m) + '.</span>'; },
      pasos: function (b) {
        var P = b.L.map(function (x, k) { return [k === 0 ? 'Clase del objeto: ' + x.c : 'Sube a ' + x.c, x.est === 'ok' ? 'Encuentra ' + code(b.m) + ' en ' + x.c + '.' + (b.m === 'presentarse()' && x.c === 'Profesor' ? ' Dentro, ' + code('super.presentarse()') + ' ejecuta la versión de Persona y le agrega « y doy Cibernética».' : '') : x.c + ' no lo define; se busca en su superclase ' + (H[x.c].sup || '') + '.']; });
        if (!b.hall) P.push(['Fin de la cadena', 'Object es la raíz y tampoco lo tiene: el compilador rechaza la llamada. Un ' + OB[b.o].c + ' no «es un» Estudiante.']);
        return P;
      },
      dibujar: function (b, i, raiz) { var n = i < 0 ? 0 : Math.min(i + 1, b.L.length), L = b.L.map(function (x, k) { return k < n ? x : { c: x.c, est: 'pend', nota: '…' }; }); if (i < 0) L = [{ c: OB[b.o].c, est: 'pend', nota: OB[b.o].d }]; cadena($('.cadena', raiz), L.slice().reverse(), 'Búsqueda de ' + code(OB[b.o].v + '.' + b.m) + ' (de abajo hacia arriba)'); dmPinta($('.dm', raiz), b, n); }
    });
    clasif('esun', [
      ['Un <code>Auto</code> y un <code>Vehiculo</code>', 'Herencia'], ['Un <code>Grupo</code> y sus <code>Alumno</code>', 'Composición'], ['Un <code>Circulo</code> y una <code>Figura</code>', 'Herencia'], ['Un <code>Auto</code> y su <code>Motor</code>', 'Composición'], ['Un <code>Profesor</code> y una <code>Persona</code>', 'Herencia'], ['Un <code>Ticket</code> y sus <code>Producto</code>', 'Composición']
    ], ['Herencia', 'Composición']);
    var NOM = [['Animal', 'Mamifero', 'Perro'], ['Figura', 'Poligono', 'Triangulo'], ['Persona', 'Empleado', 'Gerente'], ['Vehiculo', 'Terrestre', 'Moto']];
    var gC = function () { var c = R.pick(NOM), k = R.int(2, 3), cl = c.slice(0, k), src = cl.map(function (n, j) { return 'class ' + n + (j ? ' extends ' + cl[j - 1] : '') + ' {\n    ' + n + '() { System.out.print("' + n.charAt(0) + '"); }\n}'; }).join('\n'), out = cl.map(function (n) { return n.charAt(0); }).join(''); return { enun: '¿Qué imprime <code>new ' + cl[k - 1] + '();</code>?' + C.pre(src), campos: [{ et: 'Salida', texto: [out] }], resp: [['Regla', 'Cada constructor llama primero a <code>super()</code> (implícito), así que se ejecutan de la raíz hacia la subclase.'], ['Salida', code(out)]], tag: 'constructores' }; };
    var gQ = C.preg([
      { p: '¿Cuántas superclases directas puede tener una clase en Java?', ok: 'una', no: ['ninguna', 'dos', 'todas las que quiera'], r: 'Herencia simple; con interfaces se logra algo parecido a la múltiple.' },
      { p: '¿Dónde debe ir <code>super(…)</code> dentro de un constructor?', ok: 'en la primera instrucción', no: ['al final', 'en cualquier parte', 'fuera del constructor'], r: 'Si no se escribe, Java inserta <code>super()</code>.' },
      { p: '¿Qué NO se hereda?', ok: 'los constructores', no: ['los métodos públicos', 'los atributos protected', 'toString()'], r: 'Cada clase define sus constructores.' },
      { p: '¿De qué clase descienden todas las clases de Java?', ok: '<code>Object</code>', no: ['<code>Main</code>', '<code>String</code>', '<code>System</code>'], r: 'Es la raíz de la jerarquía.' },
      { p: '¿Cuál es la clase envolvente de <code>int</code>?', ok: '<code>Integer</code>', no: ['<code>Int</code>', '<code>Number</code>', '<code>Long</code>'], r: 'char → Character, int → Integer; las demás coinciden con el primitivo en mayúscula.' },
      { p: 'En <code>this.nombre = nombre;</code>, <code>this.nombre</code> es…', ok: 'el atributo del objeto', no: ['el parámetro', 'una variable local', 'el nombre de la clase'], r: 'this distingue el atributo del parámetro homónimo.' }
    ], 'herencia');
    banco([gC, gQ]);
  });

  /* ================= 3.2 ================= */
  C.pagina('CIB2-U3-T02', function () {
    function parse(s) { return String(s || '').split(';').map(function (x) { return x.trim(); }).filter(Boolean).map(function (x) { var p = x.split(/\s+/), t = p[0].toUpperCase(), v = p.slice(1).map(num); if (t === 'R' && v.length === 2 && v.every(function (z) { return z > 0; })) return { c: 'Rectangulo', a: v[0] * v[1], txt: 'new Rectangulo(' + p[1] + ', ' + p[2] + ')', f: 'base * altura = ' + C.jd(v[0]) + ' × ' + C.jd(v[1]) }; if (t === 'C' && v.length === 1 && v[0] > 0) return { c: 'Circulo', a: Math.PI * v[0] * v[0], txt: 'new Circulo(' + p[1] + ')', f: 'Math.PI * radio * radio con radio = ' + C.jd(v[0]) }; return null; }); }
    X.ejemplo({
      raiz: '#ej-poli', id: 'CIB2-U3-T02-poli', propuesta: { figs: 'R 3 4; C 1; R 2 2.5' },
      validar: function (d) { var L = parse(d.figs); return L.length && L.length <= 8 && L.every(Boolean) ? null : 'Usa «R base altura» o «C radio» con números positivos, separados por ; (máximo 8).'; },
      preparar: function (d) {
        var L = parse(d.figs), S = [], out = '', tot = 0;
        L.forEach(function (f, k) {
          var lin = f.c + ' de área ' + C.jd(f.a);
          S.push({ k: k, t: 'figs[' + k + ']: ' + f.c, h: 'Tipo estático ' + code('Figura') + ' (la variable f); tipo dinámico ' + code(f.c) + ' (el objeto). ' + code('println(f)') + ' llama a ' + code('f.toString()') + '.', cad: [{ c: f.c, est: 'no', nota: 'no define toString()' }, { c: 'Figura', est: 'ok', nota: 'define toString()' }], out: out });
          out += lin + '\n';
          S.push({ k: k, t: 'getArea() dentro de toString()', h: 'Se busca otra vez desde la clase real: ' + code(f.c + '.getArea()') + ' → ' + f.f + ' = ' + C.jd(f.a) + '. Se imprime «' + esc(lin) + '».', cad: [{ c: f.c, est: 'ok', nota: 'define getArea()' }, { c: 'Figura', est: 'pend', nota: 'getArea() devolvería 0, pero no se usa' }], out: out });
          tot += f.a;
          S.push({ k: k, t: 'total += f.getArea()', h: 'total = ' + C.jd(tot) + '.', cad: [{ c: f.c, est: 'ok', nota: 'getArea() = ' + C.jd(f.a) }], out: out });
        });
        out += 'Área total: ' + C.jd(tot) + '\n';
        S.push({ k: -1, t: 'Fin del for-each', h: 'Un solo ciclo sirvió para todas las clases: ' + code('Área total: ' + C.jd(tot)) + '.', cad: [], out: out });
        return { L: L, S: S, tot: tot };
      },
      resumen: function (r) { return r.L.length + ' figuras · área total ' + code(C.jd(r.tot)); },
      pasos: function (r) { return r.S.map(function (s) { return [s.t, s.h]; }); },
      dibujar: function (r, i, raiz) {
        var s = r.S[i < 0 ? r.S.length - 1 : i], vis = $('.poli-vis', raiz);
        vis.innerHTML = '<p class="cadena__tit"><code>Figura[] figs</code></p><div class="obj-fila">' + r.L.map(function (f, k) { return '<span class="obj-chip' + (i >= 0 && s.k === k ? ' on' : '') + '"><small>[' + k + ']</small>' + esc(f.txt) + '</span>'; }).join('') + '</div><div class="cadena"></div>';
        if (i >= 0 && s.cad.length) cadena($('.cadena', vis), s.cad.slice().reverse(), 'Búsqueda del método (de abajo hacia arriba)');
        $('#poli-out', raiz).textContent = i < 0 ? '' : s.out;
      }
    });
    var con = false, tb = $('#ts-btn');
    function ts() {
      $('#ts-code').textContent = (con ? '// dentro de la clase Punto:\n@Override\npublic String toString() {\n    return "(" + x + ", " + y + ")";\n}\n\n' : '') + '// en main:\nSystem.out.println(new Punto(3, 4));';
      $('#ts-out').textContent = con ? '(3, 4)' : 'Punto@4e25154f\n\n(El número después de @ es el código hash en hexadecimal: cambia en cada ejecución.)';
      tb.textContent = con ? 'Quitar toString()' : 'Agregar toString()'; tb.setAttribute('aria-pressed', String(con));
    }
    tb.addEventListener('click', function () { con = !con; ts(); }); ts();
    clasif('sob', [
      ['<code>mover()</code> y <code>mover(int km)</code> en <code>Vehiculo</code>', 'Sobrecarga'], ['<code>getArea()</code> en <code>Figura</code> y en <code>Circulo</code>', 'Sobrescritura'], ['<code>toString()</code> en <code>Punto</code>', 'Sobrescritura', 'Redefine el de Object.'], ['<code>println(int)</code> y <code>println(String)</code>', 'Sobrecarga'], ['Dos constructores de <code>Rectangulo</code>', 'Sobrecarga'], ['<code>presentarse()</code> en <code>Persona</code> y en <code>Profesor</code>', 'Sobrescritura']
    ], ['Sobrecarga', 'Sobrescritura']);
    var gA = function () { var L = Array.from({ length: R.int(2, 4) }, function () { return [R.int(1, 9), R.int(1, 9)]; }), t = 0; L.forEach(function (r) { t += r[0] * r[1]; }); var k = R.int(0, L.length - 1); return { enun: 'Con <code>Figura[] figs = {' + L.map(function (r) { return 'new Rectangulo(' + r[0] + ', ' + r[1] + ')'; }).join(', ') + '};</code>, ¿qué imprime <code>System.out.println(figs[' + k + ']);</code> y cuánto vale el área total?', campos: [{ et: 'Salida', texto: ['Rectangulo de área ' + C.jd(L[k][0] * L[k][1])] }, { et: 'Área total', v: t }], resp: [['toString()', 'Heredado de Figura: ' + code('getClass().getSimpleName() + " de área " + getArea()') + '.'], ['getArea()', 'Por enlace dinámico: ' + L.map(function (r) { return r[0] + '·' + r[1]; }).join(' + ') + ' = ' + t + '.'], ['Formato', 'getArea() es double: se imprime con <code>.0</code>.']], tag: 'enlace dinámico' }; };
    var gQ = C.preg([
      { p: 'En <code>Figura f = new Circulo(2);</code>, el tipo dinámico de f es…', ok: '<code>Circulo</code>', no: ['<code>Figura</code>', '<code>Object</code>', '<code>double</code>'], r: 'Es la clase del objeto creado.' },
      { p: '¿Qué imprime <code>println(obj)</code> si la clase no sobrescribe <code>toString()</code>?', ok: 'Clase@código hash en hexadecimal', no: ['los atributos', 'null', 'nada'], r: 'Es la versión de Object.' },
      { p: '¿Para qué sirve <code>@Override</code>?', ok: 'para que el compilador verifique que se sobrescribe un método', no: ['para crear un método nuevo', 'para hacerlo privado', 'para sobrecargar'], r: 'Si la firma no coincide, marca error.' },
      { p: 'La sobrescritura se resuelve…', ok: 'en tiempo de ejecución', no: ['al compilar', 'al escribir el código', 'nunca'], r: 'Enlace dinámico.' }
    ], 'polimorfismo');
    banco([gA, gQ]);
  });

  /* ================= 3.3 ================= */
  C.pagina('CIB2-U3-T03', function () {
    var FN = {
      cuad: { f: function (x) { return x * x; }, n: 'x * x', cls: 'Cuadrado', I: function (a, b) { return (b * b * b - a * a * a) / 3; } },
      lin: { f: function (x) { return 2 * x + 1; }, n: '2 * x + 1', cls: 'anónima', I: function (a, b) { return b * b - a * a + b - a; } },
      cubo: { f: function (x) { return x * x * x; }, n: 'x * x * x', cls: 'Cubo', I: function (a, b) { return (Math.pow(b, 4) - Math.pow(a, 4)) / 4; } },
      inv: { f: function (x) { return 1 / x; }, n: '1 / x', cls: 'Inversa', I: function (a, b) { return Math.log(b / a); } }
    };
    X.ejemplo({
      raiz: '#ej-rie', id: 'CIB2-U3-T03-rie', propuesta: { f: 'cuad', a: '0', b: '2', n: '4' },
      validar: function (d) { var a = num(d.a), b = num(d.b), n = +d.n; if (!isFinite(a) || !isFinite(b) || !(b > a)) return 'Se necesita a < b.'; if (!/^\d+$/.test(String(d.n).trim()) || n < 1 || n > 40) return 'n debe ser un entero de 1 a 40.'; if (d.f === 'inv' && a <= 0) return 'Para 1/x usa un intervalo con a > 0.'; if (b - a > 20) return 'Usa un intervalo de longitud 20 o menor.'; return null; },
      preparar: function (d) {
        var F = FN[d.f], a = num(d.a), b = num(d.b), n = +d.n, h = (b - a) / n, suma = 0, S = [];
        for (var i = 0; i < n; i++) { var x = a + i * h, y = F.f(x); suma += y; S.push({ i: i, x: x, y: y, s: suma }); }
        return { F: F, a: a, b: b, n: n, h: h, S: S, r: suma * h, I: F.I(a, b) };
      },
      resumen: function (r) { var e = Math.abs(r.I - r.r); return 'riemann = ' + code(C.jd(r.r)) + ' · integral exacta ≈ ' + X.fmt(r.I, 6) + ' · error ≈ ' + X.fmt(e, 6); },
      pasos: function (r) { return [['h = (b − a) / n', code('h = (' + C.jd(r.b) + ' - ' + C.jd(r.a) + ') / ' + r.n + ' = ' + C.jd(r.h))]].concat(r.S.map(function (s) { return ['i = ' + s.i, code('f(' + C.jd(s.x) + ') = ' + C.jd(s.y)) + ' → suma = ' + C.jd(s.s) + '<br><span class="mx-nota">f es la versión de ' + esc(r.F.cls) + ': el método riemann es el mismo.</span>']; })).concat([['return suma * h', code(C.jd(r.S[r.S.length - 1].s) + ' * ' + C.jd(r.h) + ' = ' + C.jd(r.r))]]); },
      dibujar: function (r, i, raiz) {
        var svg = $('#rie-svg', raiz), pts = [], lo = 0, hi = 0;
        for (var k = 0; k <= 120; k++) { var x = r.a + (r.b - r.a) * k / 120, y = r.F.f(x); pts.push([x, y]); lo = Math.min(lo, y); hi = Math.max(hi, y); }
        if (hi === lo) hi = lo + 1; var pad = (hi - lo) * 0.08;
        var g = C.grafica(svg, [], { x0: r.a, x1: r.b, y0: lo - (lo < 0 ? pad : 0), y1: hi + pad, xl: 'x', yl: 'f(x) = ' + r.F.n }), hasta = i < 0 ? r.S.length - 1 : i - 1;
        r.S.forEach(function (s, k) { if (k > hasta) return; var y0 = g.sy(0), y1 = g.sy(s.y); X.el('rect', { x: g.sx(s.x), y: Math.min(y0, y1), width: Math.max(0.5, g.sx(s.x + r.h) - g.sx(s.x)), height: Math.abs(y1 - y0), class: 'rie-r' + (k === hasta && i >= 0 ? ' on' : '') }, svg); });
        var d = pts.map(function (p, k) { return (k ? 'L' : 'M') + g.sx(p[0]).toFixed(1) + ' ' + g.sy(p[1]).toFixed(1); }).join(' ');
        X.el('path', { d: d, fill: 'none', stroke: '#7B3FA0', 'stroke-width': 3 }, svg);
        var o = 'riemann(' + C.jd(r.a) + ', ' + C.jd(r.b) + ', ' + r.n + ')\n';
        if (i >= 1 && i <= r.S.length) o += 'suma parcial (' + i + ' rectángulo' + (i > 1 ? 's' : '') + ') = ' + C.jd(r.S[i - 1].s) + '\n';
        if (i < 0 || i > r.S.length) o += 'resultado = ' + C.jd(r.r);
        $('#rie-out', raiz).textContent = o;
      }
    });
    clasif('comp', [
      ['<code>Funcion g = new Funcion();</code> (Funcion es abstracta)', 'No compila', 'Una clase abstracta no se instancia.'], ['<code>Funcion g = new Cuadrado();</code>', 'Compila'], ['<code>class Raiz extends Funcion { }</code> sin definir f', 'No compila', 'Debe implementar f o declararse abstract.'], ['<code>class A implements Evaluable, Comparable&lt;A&gt; { … }</code> (con todos los métodos)', 'Compila', 'Se pueden implementar varias interfaces.'], ['<code>class A extends Persona, Figura { }</code>', 'No compila', 'Solo una superclase.'], ['<code>Evaluable e = new Evaluable() { public double f(double x) { return x; } };</code>', 'Compila', 'Clase anónima que implementa la interfaz.']
    ], ['Compila', 'No compila']);
    var gR = function () { var m = R.int(1, 4), b0 = R.int(0, 5), a = 0, bb = R.pick([1, 2, 4]), n = R.pick([2, 4]), h = (bb - a) / n, s = 0, L = []; for (var i = 0; i < n; i++) { var x = a + i * h, y = m * x + b0; s += y; L.push(C.jd(y)); } var r = s * h; return { enun: 'Una clase anónima define <code>f(x) = ' + m + ' * x + ' + b0 + '</code>. ¿Qué devuelve <code>riemann(' + a + ', ' + bb + ', ' + n + ')</code>?', campos: [{ et: 'Resultado', v: r, tol: 1e-9 }], resp: [['h', 'h = (' + bb + ' − ' + a + ') / ' + n + ' = ' + C.jd(h)], ['Suma', L.join(' + ') + ' = ' + C.jd(s)], ['Resultado', C.jd(s) + ' × ' + C.jd(h) + ' = ' + C.jd(r)]], tag: 'Riemann' }; };
    var gQ = C.preg([
      { p: 'Una clase abstracta…', ok: 'no se puede instanciar con new', no: ['no puede tener constructores', 'no puede tener métodos con cuerpo', 'no puede tener subclases'], r: 'Sirve como superclase.' },
      { p: 'Un método abstracto…', ok: 'no tiene cuerpo y termina en ;', no: ['tiene cuerpo vacío { }', 'es privado', 'es estático'], r: '<code>public abstract double f(double x);</code>' },
      { p: '¿Con qué palabra una clase cumple una interfaz?', ok: '<code>implements</code>', no: ['<code>extends</code>', '<code>interface</code>', '<code>super</code>'], r: 'extends es para heredar de una clase.' },
      { p: 'Una clase anónima…', ok: 'se declara y se instancia en una sola expresión', no: ['tiene nombre', 'no puede sobrescribir métodos', 'solo existe en interfaces'], r: '<code>new Funcion() { … }</code>' },
      { p: 'En la OMS, para personas de 5 a 19 años el IMC se interpreta con…', ok: 'la puntuación z del IMC para la edad', no: ['los mismos cortes de adultos', 'solo el peso', 'la estatura'], r: 'Por eso se especializa la subclase.' }
    ], 'abstracción');
    banco([gR, gQ]);
  });

  /* ================= 3.4 ================= */
  C.pagina('CIB2-U3-T04', function () {
    function leer(s) { var P = {}, ord = [], err = null; String(s || '').split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean).forEach(function (l) { if (err) return; var m = l.match(/^([A-Za-z_]\w*)\s*(?::\s*([A-Za-z_]\w*))?$/); if (!m) { err = 'Renglón no válido: «' + l + '». Usa «Clase: Superclase».'; return; } if (m[1] === 'Object') { err = 'Object ya es la raíz; no la escribas.'; return; } if (P[m[1]] !== undefined) { err = 'La clase ' + m[1] + ' aparece dos veces.'; return; } P[m[1]] = m[2] || 'Object'; ord.push(m[1]); }); return { P: P, ord: ord, err: err }; }
    function cadenaDe(P, c) { var L = [c], v = {}; while (c !== 'Object') { if (v[c]) return null; v[c] = 1; c = P[c]; if (c === undefined) return L.concat(['?']); L.push(c); } return L; }
    X.ejemplo({
      raiz: '#ej-jer', id: 'CIB2-U3-T04-jer', propuesta: { cls: 'Persona\nEstudiante: Persona\nProfesor: Persona\nFigura\nRectangulo: Figura\nCirculo: Figura\nVehiculo\nAuto: Vehiculo\nBicicleta: Vehiculo' },
      validar: function (d) { var r = leer(d.cls); if (r.err) return r.err; if (!r.ord.length) return 'Escribe al menos una clase.'; if (r.ord.length > 14) return 'Máximo 14 clases.'; for (var k = 0; k < r.ord.length; k++) { var L = cadenaDe(r.P, r.ord[k]); if (!L) return 'Hay un ciclo de herencia en ' + r.ord[k] + ': una clase no puede ser su propia superclase (el compilador lo rechaza).'; if (L[L.length - 1] === '?') return 'La superclase ' + r.P[L[L.length - 2]] + ' (de ' + L[L.length - 2] + ') no está en la lista.'; } return null; },
      preparar: function (d) { var r = leer(d.cls); r.cad = r.ord.map(function (c) { return cadenaDe(r.P, c); }); return r; },
      resumen: function (r) { var prof = Math.max.apply(null, r.cad.map(function (L) { return L.length - 1; })); return r.ord.length + ' clases · profundidad máxima ' + prof + ' (niveles debajo de Object)'; },
      pasos: function (r) { return r.ord.map(function (c, k) { var L = r.cad[k], hijos = r.ord.filter(function (x) { return r.P[x] === c; }); return [c, L.join(' → ') + (hijos.length ? '<br><span class="mx-nota">Subclases: ' + hijos.join(', ') + '. Lo que se defina en ' + c + ' lo heredan.</span>' : '<br><span class="mx-nota">Es una hoja del árbol (no tiene subclases).</span>')]; }); },
      dibujar: function (r, i, raiz) {
        var hijos = function (p) { return r.ord.filter(function (x) { return r.P[x] === p; }); }, pos = {}, slot = 0, prof = 0;
        (function lay(c, d) { prof = Math.max(prof, d); var hs = hijos(c); if (!hs.length) { pos[c] = { x: slot++, d: d }; return; } hs.forEach(function (h) { lay(h, d + 1); }); pos[c] = { x: (pos[hs[0]].x + pos[hs[hs.length - 1]].x) / 2, d: d }; })('Object', 0);
        var sel = i >= 0 ? r.cad[i] : [], cls = Object.keys(pos).map(function (c) { return { nombre: (sel.indexOf(c) >= 0 ? '» ' : '') + c, x: 10 + pos[c].x * 150, y: 10 + pos[c].d * 90, atributos: [], metodos: [] }; });
        var map = {}; Object.keys(pos).forEach(function (c, k) { map[c] = cls[k].nombre; });
        C.uml($('#jer-svg', raiz), cls, r.ord.map(function (c) { return { de: map[c], a: map[r.P[c]], tipo: 'hereda' }; }));
      }
    });
    var V = { veh: { c: 'Vehiculo', m: 'Río' }, auto: { c: 'Auto', m: 'Sol' }, bici: { c: 'Bicicleta', m: 'Luna' } };
    var DEF = { Vehiculo: ['mover()', 'mover(int)', 'toString()'], Auto: ['mover()'], Bicicleta: ['mover()'] };
    function look(c, m) { var L = [], k = c; while (k) { var t = (DEF[k] || []).indexOf(m) >= 0; L.push({ c: k, est: t ? 'ok' : 'no', nota: (t ? 'define ' : 'no define ') + m }); if (t) return L; k = k === 'Vehiculo' ? null : 'Vehiculo'; } return L; }
    function mov(o) { return o.c === 'Auto' ? o.m + ' avanza con motor' : o.m + ' se mueve' + (o.c === 'Bicicleta' ? ' con pedales' : ''); }
    function ejecutar(ok, call) {
      var o = V[ok], B = [], out;
      if (call === 'mover()') { B.push(['v.mover()', look(o.c, 'mover()')]); if (o.c === 'Bicicleta') B.push(['super.mover() (directo a la superclase)', [{ c: 'Vehiculo', est: 'ok', nota: 'versión de Vehiculo' }]]); out = '"' + mov(o) + '"'; }
      else if (call === 'mover(5)') { B.push(['v.mover(5)', look(o.c, 'mover(int)')]); B.push(['this.mover() dentro de mover(int)', look(o.c, 'mover()')]); if (o.c === 'Bicicleta') B.push(['super.mover()', [{ c: 'Vehiculo', est: 'ok', nota: 'versión de Vehiculo' }]]); out = '"' + mov(o) + ' 5 km"'; }
      else if (call === 'toString()') { B.push(['v.toString()', look(o.c, 'toString()')]); out = '"Vehículo ' + o.m + '"'; }
      else { B.push(['v instanceof Auto', [{ c: o.c, est: o.c === 'Auto' ? 'ok' : 'no', nota: o.c === 'Auto' ? 'es Auto' : 'no es Auto ni subclase de Auto' }]]); out = String(o.c === 'Auto'); }
      return { B: B, out: out };
    }
    $('#qm-form').addEventListener('submit', function (e) { e.preventDefault(); var r = ejecutar($('#qm-o').value, $('#qm-m').value); var box = $('#qm-cad'); box.innerHTML = r.B.map(function () { return '<div class="cadena"></div>'; }).join(''); $$('.cadena', box).forEach(function (c, k) { cadena(c, r.B[k][1].slice().reverse(), code(r.B[k][0])); }); $('#qm-out').textContent = r.out; });
    $('#qm-form').dispatchEvent(new Event('submit'));
    var gQM = function () { var ok = R.pick(['veh', 'auto', 'bici']), call = R.pick(['mover()', 'mover(5)', 'toString()']), r = ejecutar(ok, call), o = V[ok], todos = [mov(V.veh), mov(V.auto), mov(V.bici), mov(o) + ' 5 km', 'Vehículo ' + o.m, o.m + ' se mueve 5 km', o.m + ' avanza con motor 5 km', o.m + ' se mueve con pedales 5 km'].map(function (x) { return '"' + x + '"'; }).filter(function (x, k, A) { return A.indexOf(x) === k && x !== r.out; }); return X.opcion('Con las clases de la página y <code>Vehiculo v = new ' + o.c + '("' + o.m + '");</code>, ¿qué devuelve <code>v.' + call + '</code>?', code(r.out), R.shuffle(todos).slice(0, 3).map(code), r.B.map(function (b) { return [esc(b[0]), b[1].map(function (x) { return x.c + ': ' + x.nota; }).join(' → ')]; }), { tag: 'enlace dinámico' }); };
    var gQ = C.preg([
      { p: '<code>mover()</code> y <code>mover(int km)</code> en la misma clase son un ejemplo de…', ok: 'sobrecarga', no: ['sobrescritura', 'herencia', 'abstracción'], r: 'Mismo nombre, distinta firma.' },
      { p: 'Dentro de <code>Bicicleta</code>, <code>super.mover()</code> ejecuta…', ok: 'la versión de Vehiculo', no: ['la versión de Bicicleta', 'la de Object', 'la de Auto'], r: 'super va a la superclase inmediata.' },
      { p: 'Al generalizar, los atributos comunes se colocan en…', ok: 'la superclase', no: ['cada subclase repetidos', 'la clase main', 'una interfaz siempre'], r: 'Así se escriben una sola vez.' },
      { p: '<code>new Bicicleta("x") instanceof Vehiculo</code> vale…', ok: '<code>true</code>', no: ['<code>false</code>', 'error de compilación', '<code>null</code>'], r: 'Una Bicicleta es un Vehiculo.' }
    ], 'modelado');
    banco([gQM, gQ]);
  });

  /* ================= 3.5 ================= */
  C.pagina('CIB2-U3-T05', function () {
    function calcular(p, e) { if (p <= 0 || e <= 0) throw new Error('Peso y estatura deben ser positivos'); return p / (e * e); }
    function interp(i) { return i < 18.5 ? 'Bajo peso' : i < 25 ? 'Peso normal' : i < 30 ? 'Sobrepeso' : 'Obesidad'; }
    var redondeo = function (i) { return Math.round(i * 10) / 10; };
    var PART = [{ id: 'u', n: 'Persona usuaria', actor: true }, { id: 'v', n: 'VistaConsola' }, { id: 'c', n: 'calc : CalculadoraImc' }];
    X.ejemplo({
      raiz: '#ej-capas', id: 'CIB2-U3-T05-capas', propuesta: { p: '70', e: '1.75' },
      validar: function (d) { return isFinite(num(d.p)) && isFinite(num(d.e)) ? null : 'Escribe números (pueden ser 0 o negativos para ver la excepción).'; },
      preparar: function (d) {
        var p = num(d.p), e = num(d.e), M2 = [], O = [], base = 'Peso (kg): ' + String(d.p).trim() + '\nEstatura (m): ' + String(d.e).trim() + '\n';
        M2.push({ de: 'u', a: 'v', t: 'teclea ' + String(d.p).trim() + ' y ' + String(d.e).trim(), h: 'La vista lee con <code>nextDouble()</code>: peso = ' + C.jd(p) + ', est = ' + C.jd(e) + '.' }); O.push(base);
        M2.push({ de: 'v', a: 'c', t: 'calcular(' + C.jd(p) + ', ' + C.jd(e) + ')', h: 'La vista envía el mensaje a la lógica. La lógica no sabe si la llamó una consola o una ventana.' }); O.push(base);
        try {
          var imc = calcular(p, e);
          M2.push({ de: 'c', a: 'v', t: C.jd(imc), ret: 1, h: 'Valida (positivos) y devuelve peso / (estatura * estatura) = ' + C.jd(imc) + '.' }); O.push(base);
          M2.push({ de: 'v', a: 'c', t: 'interpretar(imc)', h: 'Segundo mensaje a la lógica.' }); O.push(base);
          M2.push({ de: 'c', a: 'v', t: '"' + interp(imc) + '"', ret: 1, h: 'Compara con los cortes de la OMS para adultos.' }); O.push(base);
          var out = base + 'IMC: ' + C.jd(redondeo(imc)) + '\n' + interp(imc) + '\n';
          M2.push({ de: 'v', a: 'u', t: 'muestra resultado', ret: 1, h: 'Solo la vista escribe: redondea a un decimal con <code>Math.round(imc * 10) / 10.0</code> = ' + C.jd(redondeo(imc)) + '.' }); O.push(out);
        } catch (x) {
          M2.push({ de: 'c', a: 'v', t: 'throw IllegalArgumentException', ret: 1, h: 'Datos inválidos: la lógica lanza la excepción y no devuelve ningún valor.' }); O.push(base);
          M2.push({ de: 'v', a: 'u', t: 'muestra el error', ret: 1, h: 'La vista atrapa la excepción en el catch y decide cómo mostrarla.' }); O.push(base + 'Error: ' + x.message + '\n');
        }
        return { M: M2, O: O };
      },
      resumen: function (r) { return r.M.length + ' mensajes entre objetos'; },
      pasos: function (r) { return r.M.map(function (m, k) { return [(k + 1) + '. ' + esc(m.t), m.h]; }); },
      dibujar: function (r, i, raiz) { C.secuencia($('#seq-imc', raiz), PART, r.M, i); $('#capas-out', raiz).textContent = r.O[i < 0 ? r.O.length - 1 : i]; }
    });
    var fb = $('#form-imc');
    fb.innerHTML = C.ventana('Calculadora de IMC', '<div class="jf-form"><label>Peso (kg) <input id="fi-p" value="70" inputmode="decimal" autocomplete="off"></label><label>Estatura (m) <input id="fi-e" value="1.75" inputmode="decimal" autocomplete="off"></label><button type="button" class="jf-btn" id="fi-b">Calcular</button><p class="jf-res" id="fi-r" aria-live="polite">IMC: —</p></div>', { w: 360 });
    var log = $('#form-log');
    $('#fi-b').addEventListener('click', function () {
      var ps = $('#fi-p').value.trim(), es = $('#fi-e').value.trim(), p = Number(ps), e = Number(es), L = ['Vista: se presionó «Calcular»'];
      if (!ps || !es || !isFinite(p) || !isFinite(e)) { $('#fi-r').textContent = 'Escribe números'; L.push('Vista: Double.parseDouble lanzaría NumberFormatException → la vista muestra el aviso (la lógica ni se llama)'); log.textContent = L.join('\n'); return; }
      L.push('Vista → calc.calcular(' + C.jd(p) + ', ' + C.jd(e) + ')');
      try { var imc = calcular(p, e); L.push('calc → ' + C.jd(imc)); L.push('Vista → calc.interpretar(imc)'); var t = interp(imc); L.push('calc → "' + t + '"'); $('#fi-r').textContent = 'IMC: ' + C.jd(redondeo(imc)) + ' · ' + t; L.push('Vista: actualiza la etiqueta del resultado'); }
      catch (x) { L.push('calc → throw IllegalArgumentException'); L.push('Vista: catch → muestra «' + x.message + '»'); $('#fi-r').textContent = x.message; }
      log.textContent = L.join('\n');
    });
    log.textContent = 'La ventana usa la MISMA lógica que VistaConsola. Presiona «Calcular».';
    var RB = ['La lógica está en clases sin Scanner, System.out ni componentes gráficos.', 'La interfaz gráfica (Swing) solo lee, llama a la lógica y muestra.', 'Usa al menos una jerarquía de herencia o una interfaz.', 'Aplica polimorfismo (un método redefinido que se llama desde la superclase o desde un arreglo).', 'Valida los datos con excepciones y la vista las atrapa.', 'Incluye el diagrama de clases UML.', 'Si usó IA generativa, documenta qué pidió, qué obtuvo, qué cambió y explica el código.', 'Presenta pruebas con datos válidos e inválidos.'];
    var rb = $('#rub3'); rb.innerHTML = RB.map(function (t) { return '<label class="mx-check"><input type="checkbox"> ' + esc(t) + '</label>'; }).join('<br>');
    rb.addEventListener('change', function () { var n = $$('input:checked', rb).length; $('#rub3-res').textContent = n + ' de ' + RB.length + ' criterios cumplidos' + (n === RB.length ? ': ¡listo para presentar!' : '.'); }); rb.dispatchEvent(new Event('change'));
    var gI = function () { var e = R.pick([1.5, 1.55, 1.6, 1.65, 1.7, 1.75, 1.8, 1.85]), p = R.int(40, 110), imc = p / (e * e); return { enun: 'En la vista se escriben <code>' + p + '</code> kg y <code>' + e + '</code> m. ¿Qué imprime en la línea del IMC y qué interpretación devuelve la lógica?', campos: [{ et: 'IMC (1 decimal)', v: redondeo(imc), tol: 0.001 }, { et: 'Interpretación', texto: [interp(imc)] }], resp: [['calcular', M('\\frac{' + p + '}{' + e + '^2}\\approx ' + X.fmt(imc, 4))], ['Redondeo', 'Math.round(imc * 10) / 10.0 = ' + C.jd(redondeo(imc))], ['interpretar', interp(imc) + ' (cortes de la OMS para adultos)']], tag: 'capas' }; };
    var gQ = C.preg([
      { p: '¿Qué clase debe contener <code>System.out.println</code>?', ok: 'la vista', no: ['la lógica', 'ambas', 'ninguna'], r: 'La lógica solo calcula y devuelve valores.' },
      { p: 'Si mañana se cambia la consola por una ventana Swing, ¿qué clase cambia?', ok: 'solo la vista', no: ['solo la lógica', 'las dos', 'ninguna'], r: 'Esa es la ventaja de separar capas.' },
      { p: 'Con estatura 0, <code>calcular</code>…', ok: 'lanza IllegalArgumentException', no: ['devuelve 0', 'devuelve Infinity sin avisar', 'imprime un error'], r: 'La lógica avisa con una excepción; la vista decide cómo mostrarla.' },
      { p: 'Según el programa, usar IA generativa en el proyecto se permite si…', ok: 'se documenta y explica el producto', no: ['nadie lo nota', 'se usa solo para el código', 'nunca se permite'], r: 'Documentar y explicar adecuadamente lo desarrollado.' }
    ], 'proyecto');
    banco([gI, gQ]);
  });
})();
