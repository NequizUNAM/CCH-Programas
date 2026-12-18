/* LABORATORIOS · Cibernética y Computación II · Unidad 1 (1.1 a 1.5). Programación orientada a objetos con Java:
   clases y objetos, UML (clase, objetos, secuencia), generación de código, colaboración y métodos. */
(function () {
  'use strict';
  var X = window.MX, C = window.CIB, $ = X.$, $$ = X.$$, esc = X.esc, R = X.R, M = X.M, MD = X.MD;
  var banco = function (gens) { X.banco('#banco-ejercicios', gens, { color: '#7B3FA0' }); };
  var code = function (s) { return '<code>' + esc(s) + '</code>'; };
  var num = function (s) { var v = parseFloat(String(s).replace(',', '.')); return isFinite(v) ? v : NaN; };
  var jstr = function (s) { return '"' + String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"'; };

  /* ================= 1.1 ================= */
  C.pagina('CIB2-U1-T01', function () {
    X.ejemplo({
      raiz: '#ej-obj', id: 'CIB2-U1-T01-obj', propuesta: { var: 'a', nombre: 'Ana', prom: '8.7' },
      validar: function (d) { if (!/^[a-zA-Z_]\w*$/.test(d.var)) return 'El nombre de la variable debe empezar con letra y no llevar espacios.'; if (!String(d.nombre).trim()) return 'Escribe un nombre.'; var p = num(d.prom); return p >= 0 && p <= 10 ? null : 'El promedio va de 0 a 10.'; },
      preparar: function (d) { return { v: d.var, n: String(d.nombre).trim(), p: num(d.prom), ref: '@' + (0x1b6d3586 + d.nombre.length * 4099 + Math.round(num(d.prom) * 97)).toString(16) }; },
      resumen: function (o) { return code('Alumno ' + o.v + ' = new Alumno(' + jstr(o.n) + ', ' + C.jd(o.p) + ');') + ' → ' + o.v + '.esRegular() es <b>' + (o.p >= 6) + '</b>'; },
      pasos: function (o) {
        return [
          ['1. Clase', 'La clase <code>Alumno</code> describe a todos los alumnos: atributos <code>nombre</code> y <code>promedio</code>, métodos <code>getNombre()</code> y <code>esRegular()</code>.'],
          ['2. new reserva memoria', '<code>new Alumno(…)</code> crea un objeto nuevo con sus atributos en valores por omisión (<code>null</code> y <code>0.0</code>).'],
          ['3. Constructor', 'Se ejecuta el constructor: <code>this.nombre = ' + esc(jstr(o.n)) + '</code>, <code>this.promedio = ' + C.jd(o.p) + '</code>.'],
          ['4. Referencia', 'La variable <code>' + esc(o.v) + '</code> guarda la <b>referencia</b> al objeto (su identidad), no el objeto mismo.'],
          ['5. Mensaje', code(o.v + '.esRegular()') + ' evalúa ' + code(C.jd(o.p) + ' >= 6') + ' → <b>' + (o.p >= 6) + '</b>.']
        ];
      },
      dibujar: function (o, i, raiz) {
        var svg = $('svg', raiz), cl = [{ nombre: 'Alumno', x: 20, y: 30, atributos: ['-nombre: String', '-promedio: double'], metodos: ['+Alumno(nombre: String, promedio: double)', '+getNombre(): String', '+esRegular(): boolean'] }];
        if (i < 0 || i >= 1) cl.push({ nombre: o.v + ' : Alumno', objeto: true, x: 420, y: 40, atributos: i === 1 ? ['nombre = null', 'promedio = 0.0'] : ['nombre = "' + o.n + '"', 'promedio = ' + C.jd(o.p)] });
        C.uml(svg, cl, cl.length > 1 ? [{ de: o.v + ' : Alumno', a: 'Alumno', tipo: 'instancia', et: '«instanceOf»' }] : []);
      }
    });
    C.clasificar('#princ-lista', [
      ['Una clase Alumno guarda solo nombre, cuenta y promedio, aunque una persona tiene muchas más características.', 'Abstracción'],
      ['El atributo saldo es private y solo cambia con depositar() y retirar().', 'Encapsulamiento'],
      ['Estudiante y Profesor reciben nombre y edad de la clase Persona.', 'Herencia'],
      ['El método area() se llama igual en Circulo y en Rectangulo, pero cada uno calcula distinto.', 'Polimorfismo'],
      ['Un control remoto ofrece botones y oculta sus circuitos internos.', 'Encapsulamiento']
    ], ['Abstracción', 'Encapsulamiento', 'Herencia', 'Polimorfismo'], '#princ-rev', '#princ-msg');
    var gO = function () {
      var L = ['Alumno a = new Alumno("Ana", 9);'], objs = 1, vars = ['a'], alias = {};
      for (var k = 0; k < 3; k++) { var v = 'bcd'[k]; if (Math.random() < 0.5) { var src = R.pick(vars); L.push('Alumno ' + v + ' = ' + src + ';'); alias[v] = alias[src] || src; } else { L.push('Alumno ' + v + ' = new Alumno("X' + k + '", 7);'); objs++; alias[v] = v; } vars.push(v); }
      alias.a = 'a'; var p = R.pick(vars.slice(1)), q = R.pick(vars.filter(function (x) { return x !== p; })), igual = alias[p] === alias[q];
      return { enun: '¿Cuántos objetos Alumno se crean y qué imprime <code>' + p + ' == ' + q + '</code>?' + C.pre(L.join('\n')), campos: [{ et: 'Objetos', v: objs }, { et: p + ' == ' + q + ' (true/false)', texto: [String(igual)] }], resp: [['Regla', 'Solo <code>new</code> crea objetos; asignar una variable a otra copia la <b>referencia</b> (ambas apuntan al mismo objeto).'], ['Conteo', objs + ' llamada' + (objs > 1 ? 's' : '') + ' a new.'], ['Comparación', '<code>==</code> compara referencias: ' + igual + '.']], tag: 'objetos' };
    };
    var gC = C.preg([
      { p: 'Los atributos de un objeto representan su…', ok: 'estado', no: ['comportamiento', 'identidad', 'paquete'], r: 'Estado = valores de los atributos; comportamiento = métodos.' },
      { p: 'La palabra que crea un objeto en Java es…', ok: '<code>new</code>', no: ['<code>class</code>', '<code>this</code>', '<code>create</code>'], r: '<code>new</code> reserva memoria y llama al constructor.' },
      { p: 'La instrucción <code>package escuela;</code> indica…', ok: 'el paquete al que pertenece la clase', no: ['que se importa la clase escuela', 'el nombre del objeto', 'el método principal'], r: 'Un paquete agrupa clases relacionadas.' },
      { p: 'Ocultar los atributos con private y ofrecer métodos públicos es…', ok: 'encapsulamiento', no: ['herencia', 'polimorfismo', 'abstracción'], r: 'Protege el estado del objeto.' },
      { p: 'Dos objetos con los mismos datos…', ok: 'siguen siendo objetos distintos (identidad diferente)', no: ['son el mismo objeto', 'no pueden existir', 'comparten sus atributos'], r: 'La identidad no depende del estado.' }
    ], 'conceptos');
    banco([gO, gC]);
  });

  /* ================= 1.2 ================= */
  C.pagina('CIB2-U1-T02', function () {
    var VIS = { '+': 'public', '-': 'private', '#': 'protected', '~': 'paquete (sin modificador)' };
    var partes = function (s) { return String(s || '').split(';').map(function (x) { return x.trim(); }).filter(Boolean); };
    X.ejemplo({
      raiz: '#ej-uml', id: 'CIB2-U1-T02-uml', propuesta: { nom: 'Libro', at: '-titulo: String; -paginas: int; -prestado: boolean', me: '+Libro(titulo: String, paginas: int); +getTitulo(): String; +prestar(): void; +estaPrestado(): boolean; +contarLibros(): int_' },
      validar: function (d) { if (!/^[A-ZÁÉÍÓÚÑ]\w*$/.test(String(d.nom).trim())) return 'El nombre de la clase empieza con mayúscula y no lleva espacios.'; var mal = partes(d.at).concat(partes(d.me)).filter(function (x) { return !/^[+\-#~]/.test(x); }); return mal.length ? 'Cada elemento empieza con su visibilidad (+, -, # o ~): «' + mal[0] + '».' : null; },
      preparar: function (d) { return { n: String(d.nom).trim(), at: partes(d.at), me: partes(d.me) }; },
      resumen: function (c) { return 'Clase <b>' + esc(c.n) + '</b>: ' + c.at.length + ' atributos y ' + c.me.length + ' métodos.'; },
      pasos: function (c) {
        var L = [['Nombre', 'Primer compartimento: <b>' + esc(c.n) + '</b> (sustantivo en singular, con mayúscula inicial).']];
        c.at.forEach(function (a) { var m = /^([+\-#~])\s*(\w+)\s*:\s*(.+)$/.exec(a); L.push(['Atributo', code(a) + (m ? ' → visibilidad <b>' + VIS[m[1]] + '</b>, nombre <code>' + m[2] + '</code>, tipo <code>' + esc(m[3]) + '</code>. En Java: <code>' + (m[1] === '~' ? '' : VIS[m[1]] + ' ') + esc(m[3]) + ' ' + m[2] + ';</code>' : '')]); });
        c.me.forEach(function (a) { var st = /_$/.test(a), s = a.replace(/_$/, ''), m = /^([+\-#~])\s*(\w+)\s*\(([^)]*)\)\s*(?::\s*(.+))?$/.exec(s); L.push(['Método' + (st ? ' estático' : ''), code(s) + (m ? ' → <b>' + VIS[m[1]] + '</b>' + (st ? ', <b>static</b> (subrayado)' : '') + (m[2] === c.n ? ', es el <b>constructor</b> (mismo nombre que la clase, sin retorno)' : ', devuelve <code>' + esc(m[4] || 'void') + '</code>') : '')]); });
        return L;
      },
      dibujar: function (c, i, raiz) { C.uml($('svg', raiz), [{ nombre: c.n, x: 20, y: 20, atributos: c.at, metodos: c.me }], []); }
    });
    C.clasificar('#vis-lista', [
      ['<code>private String nombre;</code>', '-nombre: String'], ['<code>public int getEdad()</code>', '+getEdad(): int'], ['<code>protected double saldo;</code>', '#saldo: double'], ['<code>public static int contar()</code>', '+contar(): int (subrayado)'], ['<code>void calcular()</code>', '~calcular(): void']
    ], ['-nombre: String', '+getEdad(): int', '#saldo: double', '+contar(): int (subrayado)', '~calcular(): void'], '#vis-rev', '#vis-msg');
    var D = [['-', 'private'], ['+', 'public'], ['#', 'protected']], TY = ['int', 'double', 'String', 'boolean'], NM = ['edad', 'precio', 'nombre', 'activo', 'total', 'clave'];
    var gV = function () { var v = R.pick(D), t = R.pick(TY), n = R.pick(NM), ok = v[1] + ' ' + t + ' ' + n + ';'; return X.opcion('¿Qué declaración de Java corresponde al atributo UML <code>' + esc(v[0] + n + ': ' + t) + '</code>?', code(ok), D.filter(function (x) { return x !== v; }).map(function (x) { return code(x[1] + ' ' + t + ' ' + n + ';'); }).concat([code(t + ' ' + v[1] + ' ' + n + ';')]), [['Visibilidad', '<code>' + v[0] + '</code> = ' + v[1] + '.'], ['Orden en Java', 'modificador · tipo · nombre.']], { tag: 'visibilidad' }); };
    var gU = C.preg([
      { p: 'En un diagrama de objetos, la identificación <code>a : Alumno</code> se escribe…', ok: 'subrayada', no: ['en cursiva', 'entre comillas', 'en mayúsculas'], r: 'Las instancias se subrayan en UML.' },
      { p: 'Un método abstracto se representa en UML…', ok: 'en cursiva', no: ['subrayado', 'con #', 'con un rombo'], r: 'Abstracto: cursiva; estático: subrayado.' },
      { p: '¿Qué organización publica la especificación de UML?', ok: 'Object Management Group (OMG)', no: ['Oracle', 'ISO 5807', 'IEEE 754'], r: 'UML 2.5.1 (2017) es de la OMG.' },
      { p: 'Un atributo sin modificador en Java es visible…', ok: 'solo dentro del mismo paquete', no: ['en todas partes', 'solo en la clase', 'solo en las subclases'], r: 'En UML se indica con ~.' },
      { p: 'El tercer compartimento de un diagrama de clase contiene…', ok: 'los métodos', no: ['los atributos', 'el nombre', 'los objetos'], r: 'Nombre · atributos · métodos.' }
    ], 'UML');
    banco([gV, gU]);
  });

  /* ================= 1.3 ================= */
  C.pagina('CIB2-U1-T03', function () {
    C.uml($('#uml-rect'), [{ nombre: 'Rectangulo', x: 20, y: 20, atributos: ['-base: double', '-altura: double'], metodos: ['+Rectangulo()', '+Rectangulo(base: double, altura: double)', '+getBase(): double', '+getAltura(): double', '+setBase(base: double): void', '+setAltura(altura: double): void', '+area(): double', '+perimetro(): double'] }], []);
    var cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
    var card = $('#gen-card');
    X.ejemplo({
      raiz: '#ej-gen', id: 'CIB2-U1-T03-gen', propuesta: { nom: 'Mascota', at: 'nombre: String; edad: int; vacunada: boolean' },
      validar: function (d) { if (!/^[A-ZÁÉÍÓÚÑ]\w*$/.test(String(d.nom).trim())) return 'El nombre de la clase empieza con mayúscula y no lleva espacios.'; var L = String(d.at).split(';').map(function (x) { return x.trim(); }).filter(Boolean); if (!L.length) return 'Escribe al menos un atributo.'; var mal = L.filter(function (x) { return !/^[a-z]\w*\s*:\s*[A-Za-z][\w<>\[\]]*$/.test(x); }); return mal.length ? 'Escribe cada atributo como nombre: Tipo (por ejemplo edad: int). Revisa «' + mal[0] + '».' : null; },
      preparar: function (d) {
        var n = String(d.nom).trim(), A = String(d.at).split(';').map(function (x) { return x.trim(); }).filter(Boolean).map(function (x) { var p = x.split(':'); return { n: p[0].trim(), t: p[1].trim() }; });
        var P = [];
        P.push(['Declaración de la clase', 'public class ' + n + ' {']);
        P.push(['Atributos privados', A.map(function (a) { return '    private ' + a.t + ' ' + a.n + ';'; }).join('\n')]);
        P.push(['Constructor', '\n    public ' + n + '(' + A.map(function (a) { return a.t + ' ' + a.n; }).join(', ') + ') {\n' + A.map(function (a) { return '        this.' + a.n + ' = ' + a.n + ';'; }).join('\n') + '\n    }']);
        P.push(['Getters', A.map(function (a) { return '\n    public ' + a.t + ' ' + (a.t === 'boolean' ? 'is' : 'get') + cap(a.n) + '() {\n        return ' + a.n + ';\n    }'; }).join('\n')]);
        P.push(['Setters', A.map(function (a) { return '\n    public void set' + cap(a.n) + '(' + a.t + ' ' + a.n + ') {\n        this.' + a.n + ' = ' + a.n + ';\n    }'; }).join('\n')]);
        return { n: n, A: A, P: P };
      },
      resumen: function (g) { return 'Clase <b>' + esc(g.n) + '</b>: ' + g.A.length + ' atributos, 1 constructor, ' + g.A.length + ' getters y ' + g.A.length + ' setters.'; },
      pasos: function (g) { var ex = { 'Declaración de la clase': 'Archivo <code>' + esc(g.n) + '.java</code>; la clase pública se llama igual que el archivo.', 'Atributos privados': 'Encapsulamiento: nadie fuera de la clase los modifica directamente.', 'Constructor': 'Mismo nombre que la clase, sin tipo de retorno; <code>this.x = x</code> copia cada parámetro al atributo.', 'Getters': 'Devuelven el valor; para <code>boolean</code> se acostumbra <code>isX()</code>.', 'Setters': '<code>void</code>; aquí se puede validar el dato antes de guardarlo.' }; return g.P.map(function (p) { return [p[0], ex[p[0]]]; }); },
      dibujar: function (g, i) { var k = i < 0 ? g.P.length - 1 : i, src = g.P.slice(0, k + 1).map(function (p) { return p[1]; }).join('\n') + '\n}'; $('pre code', card).textContent = src; delete card.dataset.listo; C.codigo(card); }
    });
    /* Punto 73 · get y set en acción: navegador ↔ IDE con dos líneas de flujo */
    (function () {
      var lab = $('#gs-lab'); if (!lab) return;
      var COD = ['public class Rectangulo {', '    private double base = 4;', '', '    public void setBase(double base) {', '        if (base > 0) {', '            this.base = base;', '        }', '    }', '', '    public double getBase() {', '        return base;', '    }', '}'];
      var ol = $('#gs-cod'); ol.innerHTML = COD.map(function (l) { return '<li><code>' + (C.resaltar ? C.resaltar(l, 'java') : esc(l)) + '</code></li>'; }).join('');
      var lis = $$('li', ol), base = 4, ocupado = false, msg = $('#gs-msg'), pant = $('#gs-pant'), p1 = $('#gs-p1'), p2 = $('#gs-p2'), bEl = $('#gs-base');
      var rm = function () { return (window.Util && Util.reduceMotion) || matchMedia('(prefers-reduced-motion: reduce)').matches; };
      function linea(ix) { lis.forEach(function (li, i) { li.classList.toggle('on', ix.indexOf(i) >= 0); }); }
      function espera(ms) { return new Promise(function (r) { setTimeout(r, rm() ? 0 : ms); }); }
      function viaja(p, txt, cls, dir) {
        p.textContent = txt; p.className = 'gs-pkt on ' + (cls || '');
        if (rm() || !p.animate) return espera(0);
        var vert = getComputedStyle(lab).getPropertyValue('--gs-vert').trim() === '1', prop = vert ? 'top' : 'left', a = dir > 0 ? ['0%', '100%'] : ['100%', '0%'];
        var k1 = {}, k2 = {}; k1[prop] = a[0]; k2[prop] = a[1];
        return new Promise(function (r) { var hecho = false, fin = function () { if (!hecho) { hecho = true; r(); } }, an = p.animate([k1, k2], { duration: 1100, easing: 'ease-in-out', fill: 'forwards' }); an.onfinish = fin; setTimeout(fin, 1250); });
      }
      function limpia() { [p1, p2].forEach(function (p) { if (p.getAnimations) p.getAnimations().forEach(function (a) { a.cancel(); }); p.className = 'gs-pkt'; }); }
      function guardado(ok) { bEl.textContent = C.jd(base); var o = $('.gs-obj', lab); o.classList.remove('gs-ok', 'gs-no'); void o.offsetWidth; o.classList.add(ok ? 'gs-ok' : 'gs-no'); }
      function bloquea(b) { ocupado = b; $('#gs-set').disabled = $('#gs-get').disabled = b; }
      $('#gs-set').addEventListener('click', function () {
        if (ocupado) return; var v = parseFloat(String($('#gs-v').value).replace(',', '.'));
        if (isNaN(v)) { msg.innerHTML = 'Escribe un número: <code>setBase</code> recibe un <code>double</code>.'; return; }
        bloquea(true); limpia(); linea([]);
        msg.innerHTML = '1) El navegador <b>envía</b> el valor ' + C.jd(v) + ' por la línea de arriba…';
        viaja(p1, C.jd(v), 'env', 1).then(function () { linea([3]); msg.innerHTML = '2) Llega al programa: se ejecuta <code>r.setBase(' + C.jd(v) + ')</code>.'; return espera(1000); })
          .then(function () { linea([4]); msg.innerHTML = '3) El setter <b>valida</b>: ¿' + C.jd(v) + ' &gt; 0? ' + (v > 0 ? '<b>Sí</b>.' : '<b>No</b>.'); return espera(1100); })
          .then(function () {
            if (v > 0) { linea([5]); base = v; guardado(true); msg.innerHTML = '4) <code>this.base = base;</code> guarda ' + C.jd(v) + ' en el atributo <b>privado</b>.'; }
            else { linea([6]); guardado(false); msg.innerHTML = '4) El valor no pasa la validación: el atributo <b>no cambia</b> (sigue en ' + C.jd(base) + ').'; }
            return espera(1000);
          })
          .then(function () { msg.innerHTML = '5) El programa responde por la línea de abajo (<b>recepción</b>).'; return viaja(p2, v > 0 ? '✔ guardado' : '✋ rechazado', v > 0 ? 'ok' : 'no', -1); })
          .then(function () { pant.innerHTML = v > 0 ? '✔ Se guardó la base <b>' + C.jd(v) + '</b>.' : '✋ El programa rechazó <b>' + C.jd(v) + '</b>: la base debe ser mayor que 0.'; msg.innerHTML = '<b>set</b> = enviar y modificar. El navegador nunca toca <code>base</code> directamente: pasa por el setter, que decide si el dato es válido. Eso es el <b>encapsulamiento</b>.'; bloquea(false); });
      });
      $('#gs-get').addEventListener('click', function () {
        if (ocupado) return; bloquea(true); limpia(); linea([]);
        msg.innerHTML = '1) El navegador <b>pide</b> el dato: envía la solicitud <code>getBase()</code>.';
        viaja(p1, 'getBase()', 'pide', 1).then(function () { linea([9]); msg.innerHTML = '2) Se ejecuta <code>r.getBase()</code>.'; return espera(900); })
          .then(function () { linea([10]); msg.innerHTML = '3) <code>return base;</code> lee el atributo privado: vale ' + C.jd(base) + '.'; return espera(1000); })
          .then(function () { msg.innerHTML = '4) El valor viaja de regreso por la línea de abajo (<b>recepción</b>).'; return viaja(p2, C.jd(base), 'ok', -1); })
          .then(function () { pant.innerHTML = 'Base guardada: <b>' + C.jd(base) + '</b>'; msg.innerHTML = '<b>get</b> = recibir y consultar. Devuelve el valor; el objeto no cambia.'; bloquea(false); });
      });
    })();
    var base = 4, res = $('#set-res');
    function pinta(t) { res.innerHTML = t + '<br>Estado del objeto <code>r</code>: base = <b>' + C.jd(base) + '</b>, área = ' + C.jd(base * 2.5); }
    $('#set-form').addEventListener('submit', function (e) { e.preventDefault(); var v = num($('#set-v').value); if (isNaN(v)) return pinta('Escribe un número.'); if (v > 0) { base = v; pinta('✔ <code>setBase(' + C.jd(v) + ')</code>: el valor es positivo y se guarda.'); } else pinta('✋ <code>setBase(' + C.jd(v) + ')</code>: el setter rechaza valores ≤ 0; el objeto no cambia.'); });
    $('#set-dir').addEventListener('click', function () { pinta('<span class="text-danger">Error de compilación:</span> <code>error: base has private access in Rectangulo</code>. El atributo privado no se puede usar fuera de su clase.'); });
    pinta('Objeto inicial <code>new Rectangulo(4, 2.5)</code>.');
    var gR = function () { var b = R.int(1, 12), h = R.pick([1.5, 2, 2.5, 3, 4, 5]), q = R.pick(['area', 'perimetro']), v = q === 'area' ? b * h : 2 * (b + h); return { enun: '¿Qué imprime <code>System.out.println(new Rectangulo(' + b + ', ' + h + ').' + q + '());</code>?', campos: [{ et: 'Salida', texto: [C.jd(v)] }], resp: [['Método', q === 'area' ? MD('A=' + b + '\\cdot ' + h + '=' + v) : MD('P=2(' + b + '+' + h + ')=' + v)], ['Formato', 'El resultado es double: se imprime <code>' + C.jd(v) + '</code>.']], tag: 'objetos' }; };
    var gS = function () { var b0 = R.int(2, 9), v = R.pick([-5, 0, 3, 7, -1]), fin = v > 0 ? v : b0; return { enun: '<code>Rectangulo r = new Rectangulo(' + b0 + ', 1); r.setBase(' + v + ');</code> ¿Qué devuelve <code>r.getBase()</code>?', campos: [{ et: 'getBase()', texto: [C.jd(fin)] }], resp: [['Setter', v > 0 ? 'El valor ' + v + ' es positivo: se guarda.' : 'El valor ' + v + ' no es positivo: el setter no cambia la base.'], ['Resultado', code(C.jd(fin))]], tag: 'setter' }; };
    var gK = C.preg([
      { p: 'Un constructor…', ok: 'se llama igual que la clase y no tiene tipo de retorno', no: ['devuelve void', 'se llama con nombre libre', 'solo puede haber uno por clase'], r: 'Puede sobrecargarse (varios con distintos parámetros).' },
      { p: 'En <code>this.base = base;</code>, <code>this.base</code> es…', ok: 'el atributo del objeto', no: ['el parámetro', 'una variable local', 'un método'], r: '<code>this</code> se refiere al objeto actual.' },
      { p: 'El getter de un atributo <code>boolean activo</code> se acostumbra llamar…', ok: '<code>isActivo()</code>', no: ['<code>getactivo()</code>', '<code>activo()</code>', '<code>setActivo()</code>'], r: 'Convención de JavaBeans.' },
      { p: 'Si no se escribe ningún constructor, Java…', ok: 'proporciona uno por omisión sin parámetros', no: ['marca un error', 'no permite usar new', 'crea uno con todos los atributos'], r: 'El constructor por omisión deja los atributos en sus valores por defecto.' }
    ], 'constructores');
    banco([gR, gS, gK]);
  });

  /* ================= 1.4 ================= */
  C.pagina('CIB2-U1-T04', function () {
    /* Punto 74 · estructurada vs POO: simular un cambio y árbol MVC que abre pestañas del IDE */
    (function () {
      var lab = $('#ep-lab'); if (!lab) return;
      var msg = $('#ep-msg'), t = [], rmv = function () { return (window.Util && Util.reduceMotion) || matchMedia('(prefers-reduced-motion: reduce)').matches; };
      function limpia() { t.forEach(clearTimeout); t = []; $$('[data-ep]', lab).forEach(function (e) { e.classList.remove('ep-mal', 'ep-bien'); }); }
      $('#ep-cambio').addEventListener('click', function () {
        limpia(); var d = rmv() ? 0 : 380, malo = ['g', '2', '3', '4'];
        msg.innerHTML = 'Cambio: <b>el precio ahora se guarda con IVA incluido</b>.';
        malo.forEach(function (k, i) { t.push(setTimeout(function () { $('[data-ep="' + k + '"]', lab).classList.add('ep-mal'); }, d * (i + 1))); });
        t.push(setTimeout(function () { $('[data-ep="p"]', lab).classList.add('ep-mal'); $('[data-ep="t"]', lab).classList.add('ep-bien'); $('[data-ep="m"]', lab).classList.add('ep-bien'); $('[data-ep="1"]', lab).classList.add('ep-bien'); }, d * 5));
        t.push(setTimeout(function () { msg.innerHTML = '<b>Estructurada:</b> el dato global <code>precio</code> lo usan <code>calcularTotal</code>, <code>aplicarDescuento</code> e <code>imprimirTicket</code>: el cambio baja <b>en cascada</b> y hay que revisar 3 funciones más los datos. <b>POO:</b> solo cambia la clase <code>Producto</code> (su <code>getPrecio()</code>); Ticket y Tienda siguen pidiendo el precio igual que antes.'; }, d * 5 + 50));
      });
      $('#ep-rei').addEventListener('click', function () { limpia(); msg.textContent = 'Pulsa el botón y observa cuántas partes de cada programa hay que revisar cuando cambia la forma de guardar el precio.'; });
      var fig = $('.ep-ide .ide');
      $$('.ep-a').forEach(function (b) {
        b.addEventListener('click', function () {
          $$('.ep-a').forEach(function (x) { x.classList.toggle('on', x === b); });
          var tab = $$('.ide__tabs .nav-link', fig)[+b.dataset.tab]; if (tab) { if (window.bootstrap && bootstrap.Tab) bootstrap.Tab.getOrCreateInstance(tab).show(); else tab.click(); }
        });
      });
      $$('.ide__tabs .nav-link', fig).forEach(function (tab, i) { tab.addEventListener('shown.bs.tab', function () { $$('.ep-a').forEach(function (x) { x.classList.toggle('on', +x.dataset.tab === i); }); }); });
    })();
    var PART = [{ id: 'm', n: 'Tienda (main)', actor: 1 }, { id: 'c', n: 'cuaderno : Producto' }, { id: 'l', n: 'lapiz : Producto' }, { id: 't', n: 't : Ticket' }];
    X.ejemplo({
      raiz: '#ej-seq', id: 'CIB2-U1-T04-seq', propuesta: { nc: '2', nl: '3' },
      validar: function (d) { return [d.nc, d.nl].every(function (x) { return /^\d+$/.test(String(x).trim()) && +x <= 20; }) ? null : 'Escribe cantidades enteras de 0 a 20.'; },
      preparar: function (d) {
        var nc = +d.nc, nl = +d.nl, tot = 0, art = 0, S = [];
        var m = function (de, a, t, ret, nota) { S.push({ de: de, a: a, t: t, ret: ret, nota: nota, tot: tot, art: art }); };
        m('m', 'c', 'new Producto("Cuaderno", 35.5)', 0, 'Se crea el objeto cuaderno con su estado.');
        m('m', 'l', 'new Producto("Lápiz", 8)', 0, 'El entero 8 se convierte a double: precio = 8.0.');
        m('m', 't', 'new Ticket()', 0, 'total = 0.0, articulos = 0 (valores por omisión).');
        m('m', 't', 'agregar(cuaderno, ' + nc + ')', 0, 'Tienda envía el mensaje agregar al ticket.');
        m('t', 'c', 'getPrecio()', 0, 'El ticket colabora: pide el precio al producto.');
        tot += 35.5 * nc; art += nc; m('c', 't', '35.5', 1, 'total += 35.5 × ' + nc + ' → ' + C.jd(tot) + '; articulos = ' + art + '.');
        m('m', 't', 'agregar(lapiz, ' + nl + ')', 0, 'Segundo mensaje agregar.');
        m('t', 'l', 'getPrecio()', 0, 'Pide el precio del lápiz.');
        tot += 8 * nl; art += nl; m('l', 't', '8.0', 1, 'total += 8.0 × ' + nl + ' → ' + C.jd(tot) + '; articulos = ' + art + '.');
        m('m', 't', 'getArticulos()', 0, 'Tienda consulta el ticket.'); m('t', 'm', String(art), 1, 'Devuelve ' + art + '.');
        m('m', 't', 'getTotal()', 0, 'Consulta el total.'); m('t', 'm', C.jd(tot), 1, 'Devuelve ' + C.jd(tot) + '.');
        return { S: S, tot: tot, art: art };
      },
      resumen: function (r) { return 'Consola: <code>Artículos: ' + r.art + '</code> · <code>Total: ' + C.jd(r.tot) + ' pesos</code>'; },
      pasos: function (r) { return r.S.map(function (s, k) { return [(k + 1) + '. ' + (s.ret ? 'retorno' : 'mensaje'), code(s.t) + ' — ' + esc(s.nota)]; }); },
      dibujar: function (r, i, raiz) { C.secuencia($('svg', raiz), PART, r.S, i); var s = r.S[i < 0 ? r.S.length - 1 : i]; $('#seq-estado', raiz).innerHTML = X.htable(['Objeto t : Ticket', 'Valor'], [['total', C.jd(s.tot)], ['articulos', String(s.art)]]); }
    });
    C.clasificar('#mvc-lista', [
      ['Guardar las calificaciones y calcular el promedio', 'Modelo'], ['Mostrar el promedio en una etiqueta de la ventana', 'Vista'], ['Al pulsar «Calcular», pedir el promedio al modelo y actualizar la pantalla', 'Controlador'], ['Validar que una calificación esté entre 0 y 10', 'Modelo'], ['Dibujar los botones y campos de texto', 'Vista'], ['Recibir el clic del botón «Guardar»', 'Controlador']
    ], ['Modelo', 'Vista', 'Controlador'], '#mvc-rev', '#mvc-msg');
    var gT = function () { var pc = R.pick([12.5, 18, 35.5, 42]), pl = R.pick([6, 8, 9.5, 15]), a = R.int(1, 6), b = R.int(1, 6), tot = pc * a + pl * b; return { enun: 'Con <code>Producto x = new Producto("X", ' + pc + ');</code> y <code>Producto y = new Producto("Y", ' + pl + ');</code> se ejecuta <code>t.agregar(x, ' + a + '); t.agregar(y, ' + b + ');</code> sobre un ticket nuevo. ¿Qué devuelven <code>t.getArticulos()</code> y <code>t.getTotal()</code>?', campos: [{ et: 'Artículos', v: a + b }, { et: 'Total', v: tot, tol: 0.001 }], resp: [['Primer agregar', M(pc + '\\times ' + a + '=' + pc * a)], ['Segundo agregar', M(pl + '\\times ' + b + '=' + pl * b)], ['Total', M(pc * a + '+' + pl * b + '=' + tot) + ' → se imprime <code>' + C.jd(tot) + '</code>']], tag: 'colaboración' }; };
    var gQ = C.preg([
      { p: 'En un diagrama de secuencia, el tiempo avanza…', ok: 'de arriba hacia abajo', no: ['de izquierda a derecha', 'de abajo hacia arriba', 'no se representa'], r: 'Los mensajes se ordenan verticalmente.' },
      { p: 'La flecha punteada en un diagrama de secuencia representa…', ok: 'un mensaje de retorno', no: ['una herencia', 'un error', 'un objeto nuevo'], r: 'El valor devuelto vuelve al emisor.' },
      { p: 'Según el principio de responsabilidad única, una clase debe tener…', ok: 'una sola razón para cambiar', no: ['un solo método', 'un solo atributo', 'un solo objeto'], r: 'Robert C. Martin, cap. 8.' },
      { p: 'En MVC, la parte que contiene las reglas y los datos del problema es…', ok: 'el Modelo', no: ['la Vista', 'el Controlador', 'el main'], r: 'La vista presenta y el controlador coordina.' },
      { p: '<code>t.agregar(p, 2)</code> en terminología de objetos es…', ok: 'enviar un mensaje al objeto t', no: ['crear un objeto', 'declarar una clase', 'heredar de Ticket'], r: 'Llamar a un método = enviar un mensaje.' }
    ], 'colaboración');
    banco([gT, gQ]);
  });

  /* ================= 1.5 ================= */
  C.pagina('CIB2-U1-T05', function () {
    C.uml($('#uml-rel'), [
      { nombre: 'Ticket', x: 10, y: 10, atributos: [], metodos: ['+agregar(p: Producto, n: int)'] }, { nombre: 'Producto', x: 400, y: 10, atributos: ['-precio: double'], metodos: [] },
      { nombre: 'Estudiante', x: 10, y: 120, atributos: [], metodos: [] }, { nombre: 'Persona', x: 330, y: 120, atributos: [], metodos: [] },
      { nombre: 'Fijo', x: 10, y: 230, atributos: [], metodos: [] }, { nombre: 'Imprimible', estereotipo: 'interface', x: 330, y: 220, atributos: [], metodos: ['+ficha(): String'] },
      { nombre: 'Grupo', x: 560, y: 120, atributos: ['-alumnos: ArrayList'], metodos: [] }, { nombre: 'Alumno', x: 580, y: 260, atributos: [], metodos: [] }
    ], [{ de: 'Ticket', a: 'Producto', tipo: 'usa', et: 'uso' }, { de: 'Estudiante', a: 'Persona', tipo: 'hereda', et: 'herencia' }, { de: 'Fijo', a: 'Imprimible', tipo: 'implementa', et: 'implementación' }, { de: 'Grupo', a: 'Alumno', tipo: 'agrega', et: 'agregación' }]);
    var RE = /^\s*((?:public|private|protected)\s+)?((?:(?:static|final|abstract|synchronized)\s+)*)([A-Za-z][\w<>\[\],]*)\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*;?\s*$/;
    X.ejemplo({
      raiz: '#ej-firma', id: 'CIB2-U1-T05-firma', propuesta: { h: 'public static double promedio(double a, double b)' },
      validar: function (d) { var m = RE.exec(String(d.h || '')); if (!m) return 'Escribe un encabezado como: public static double promedio(double a, double b)'; var bad = m[5].trim() && m[5].split(',').some(function (p) { return !/^\s*[A-Za-z][\w<>\[\]]*\s+[a-zA-Z_]\w*\s*$/.test(p); }); return bad ? 'Cada parámetro lleva tipo y nombre: double a, String nombre…' : null; },
      preparar: function (d) { var m = RE.exec(String(d.h)), ps = m[5].trim() ? m[5].split(',').map(function (p) { var q = p.trim().split(/\s+/); return { t: q[0], n: q[1] }; }) : []; return { acc: (m[1] || '').trim(), otros: (m[2] || '').trim(), ret: m[3], id: m[4], ps: ps, firma: m[4] + '(' + ps.map(function (p) { return p.t; }).join(', ') + ')' }; },
      resumen: function (f) { return 'Firma: <b>' + code(f.firma) + '</b> · método de ' + (/static/.test(f.otros) ? '<b>clase</b> (static)' : '<b>instancia</b>'); },
      pasos: function (f) {
        return [['Modificador de acceso', f.acc ? code(f.acc) + ' → ' + { public: 'visible desde cualquier clase.', private: 'solo dentro de su clase.', protected: 'paquete y subclases.' }[f.acc] : 'Ninguno → visible solo en el paquete.'],
          ['Otros modificadores', f.otros ? code(f.otros) + (/static/.test(f.otros) ? ' → pertenece a la clase; se llama con <code>Clase.' + esc(f.id) + '(…)</code>.' : '') : 'Ninguno → es un método de instancia; se llama con <code>objeto.' + esc(f.id) + '(…)</code>.'],
          ['Tipo de retorno', code(f.ret) + (f.ret === 'void' ? ' → no devuelve nada.' : ' → el cuerpo debe terminar con <code>return</code> de un valor ' + esc(f.ret) + '.')],
          ['Identificador', code(f.id) + ' (empieza con minúscula; suele ser un verbo).'],
          ['Parámetros', f.ps.length ? f.ps.map(function (p) { return code(p.t + ' ' + p.n); }).join(', ') : 'Sin parámetros.'],
          ['Firma', code(f.firma) + ': nombre + tipos de los parámetros. No incluye el retorno, los modificadores ni los nombres de los parámetros.']];
      },
      dibujar: function (f, i, raiz) { var ch = [['lex--kw', f.acc, 0], ['lex--kw', f.otros, 1], ['lex--lit', f.ret, 2], ['lex--id', f.id, 3], ['lex--op', '(' + f.ps.map(function (p) { return p.t + ' ' + p.n; }).join(', ') + ')', 4]]; $('#firma-vis', raiz).innerHTML = ch.filter(function (c) { return c[1]; }).map(function (c) { return '<span class="lex ' + c[0] + (c[2] === i || (i === 5 && (c[2] === 3 || c[2] === 4)) ? ' on' : '') + '">' + esc(c[1]) + '</span>'; }).join(''); }
    });
    C.clasificar('#rel-lista', [
      ['Un método imprimir(Ticket t) recibe un ticket como parámetro.', 'Uso'], ['Un Perro es un Animal.', 'Herencia'], ['Un Grupo tiene una lista de Alumnos que existen aunque el grupo desaparezca.', 'Agregación'], ['La clase Fijo cumple el contrato de la interfaz Imprimible.', 'Implementación'], ['Un Auto es un Vehículo.', 'Herencia'], ['Una Biblioteca tiene Libros.', 'Agregación']
    ], ['Uso', 'Herencia', 'Implementación', 'Agregación'], '#rel-rev', '#rel-msg');
    var gC = function () { var na = R.int(1, 5), nb = R.int(0, 4), extra = R.int(0, 2); return { enun: '¿Qué imprime?' + C.pre('Contador a = new Contador();\nContador b = new Contador();\n' + (extra ? 'Contador c = new Contador();\n'.repeat(1) : '') + Array(na + 1).join('a.incrementar();\n') + Array(nb + 1).join('b.incrementar();\n') + 'System.out.println(a.getValor() + " " + b.getValor() + " " + Contador.getCreados());'), campos: [{ et: 'Salida', texto: [na + ' ' + nb + ' ' + (2 + (extra ? 1 : 0))] }], resp: [['Instancia', '<code>valor</code> es de cada objeto: a = ' + na + ', b = ' + nb + '.'], ['Clase', '<code>creados</code> es static (compartido): cuenta los constructores ejecutados = ' + (2 + (extra ? 1 : 0)) + '.']], tag: 'static' }; };
    var H = [['public double area()', 'area()'], ['public static int sumar(int a, int b)', 'sumar(int, int)'], ['private void setNombre(String nombre)', 'setNombre(String)'], ['public boolean equals(Object o)', 'equals(Object)'], ['protected static double promedio(double[] datos)', 'promedio(double[])']];
    var gF = function () { var h = R.pick(H), dis = H.filter(function (x) { return x !== h; }).map(function (x) { return code(x[1]); }).slice(0, 2).concat([code(h[0].replace(/^(public|private|protected)\s+/, ''))]); return X.opcion('¿Cuál es la firma del método <code>' + esc(h[0]) + '</code>?', code(h[1]), dis, [['Firma', 'Nombre + tipos de los parámetros, sin modificadores ni tipo de retorno.']], { tag: 'firma' }); };
    var gQ = C.preg([
      { p: '<code>Math.sqrt(2)</code> se llama con el nombre de la clase porque sqrt es…', ok: 'un método de clase (static)', no: ['un constructor', 'un método privado', 'un atributo'], r: 'Los métodos static no necesitan un objeto.' },
      { p: 'Un método static NO puede…', ok: 'usar directamente atributos de instancia', no: ['recibir parámetros', 'devolver valores', 'ser público'], r: 'No hay un objeto «this» en un método de clase.' },
      { p: 'Dos métodos <code>sumar(int, int)</code> y <code>sumar(double, double)</code> en la misma clase son un ejemplo de…', ok: 'sobrecarga', no: ['sobrescritura', 'herencia', 'error de compilación'], r: 'Mismo nombre, firmas distintas.' },
      { p: 'En UML, la agregación se dibuja con…', ok: 'un rombo hueco del lado del todo', no: ['un triángulo hueco', 'una flecha punteada', 'un círculo'], r: 'Triángulo = herencia; rombo = agregación/composición.' }
    ], 'métodos');
    banco([gC, gF, gQ]);
  });
  /* ===== Ejemplos agregados (README §11.0): 1.1 A2 y 1.2 A3 ===== */
  C.pagina('CIB2-U1-T01', function () {
    var P = function (n, L) { return { n: n, pasos: L.map(function (x) { return [x[0], x[1] + (x[2] ? C.pre(x[2]) : '')]; }) }; };
    C.ejDatos({ raiz: '#ej-org', id: 'CIB2-U1-T01-org', campo: 'p', propuesta: 'alumno', color: '#1565C0', datos: {
      alumno: P('Alumno y Principal', [
        ['Paquete', 'Ambas clases están en el paquete escuela; es la primera línea de cada archivo.', 'package escuela;'],
        ['Importaciones', 'No hacen falta: String pertenece a java.lang, que se importa automáticamente.'],
        ['Declaración de la clase', 'Va en el archivo Alumno.java, con el mismo nombre que la clase pública.', 'public class Alumno { … }'],
        ['Atributos', 'Privados (encapsulamiento).', 'private String nombre;\nprivate double promedio;'],
        ['Constructor', 'Mismo nombre que la clase y sin tipo de retorno.', 'public Alumno(String nombre, double promedio) {\n    this.nombre = nombre;\n    this.promedio = promedio;\n}'],
        ['Métodos', 'Comportamiento del objeto.', 'public String getNombre() { return nombre; }\npublic boolean esRegular() { return promedio >= 6; }'],
        ['Clase principal (main)', 'Otra clase crea los objetos y les envía mensajes.', 'Alumno a = new Alumno("Ana", 8.7);\nSystem.out.println(a.getNombre() + " regular: " + a.esRegular());']]),
      saludo: P('Saludo con Scanner', [
        ['Paquete', 'Sin línea package: la clase queda en el paquete por omisión (sin nombre).'],
        ['Importaciones', 'Scanner está en java.util, así que se importa.', 'import java.util.Scanner;'],
        ['Declaración de la clase', 'Archivo Saludo.java.', 'public class Saludo { … }'],
        ['Atributos', 'Ninguno: el programa solo usa variables locales dentro de main.'],
        ['Constructor', 'No se escribe; Java agrega el constructor por omisión (sin parámetros).'],
        ['Métodos', 'Solo main.'],
        ['Clase principal (main)', 'La misma clase tiene main: lee un nombre y saluda.', 'Scanner sc = new Scanner(System.in);\nString n = sc.nextLine();\nSystem.out.println("Hola, " + n);']]),
      cuenta: P('CuentaBancaria en el paquete banco', [
        ['Paquete', 'El archivo va en la carpeta banco/.', 'package banco;'],
        ['Importaciones', 'Ninguna: solo usa String y double.'],
        ['Declaración de la clase', 'Archivo banco/CuentaBancaria.java.', 'public class CuentaBancaria { … }'],
        ['Atributos', 'Privados: nadie cambia el saldo sin pasar por un método.', 'private String titular;\nprivate double saldo;'],
        ['Constructor', 'El saldo inicia en 0 (valor por omisión de double).', 'public CuentaBancaria(String titular) {\n    this.titular = titular;\n}'],
        ['Métodos', 'depositar valida el monto antes de cambiar el saldo.', 'public void depositar(double m) {\n    if (m > 0) saldo += m;\n}\npublic double getSaldo() { return saldo; }'],
        ['Clase principal (main)', 'Una clase Banco del mismo paquete la usa; se muestra 500.0.', 'CuentaBancaria c = new CuentaBancaria("Ana");\nc.depositar(500);\nSystem.out.println(c.getSaldo());']])
    } });
  });
  C.pagina('CIB2-U1-T02', function () {
    var D = {
      alumno: { n: 'a : Alumno', cls: 'Alumno', at: ['-nombre: String', '-promedio: double'], me: ['+Alumno(nombre: String, promedio: double)', '+esRegular(): boolean'], obj: 'a : Alumno', val: ['nombre = "Ana"', 'promedio = 8.7'], java: 'Alumno a = new Alumno("Ana", 8.7);' },
      libro: { n: 'l : Libro', cls: 'Libro', at: ['-titulo: String', '-paginas: int', '-prestado: boolean'], me: ['+Libro(titulo: String, paginas: int)', '+prestar(): void'], obj: 'l : Libro', val: ['titulo = "Cálculo"', 'paginas = 320', 'prestado = false'], java: 'Libro l = new Libro("Cálculo", 320);' },
      celular: { n: 'c : Celular', cls: 'Celular', at: ['-marca: String', '-bateria: int', '#encendido: boolean'], me: ['+Celular(marca: String, bateria: int)', '+encender(): void'], obj: 'c : Celular', val: ['marca = "Nova"', 'bateria = 80', 'encendido = true'], java: 'Celular c = new Celular("Nova", 80);\nc.encender();' }
    };
    Object.keys(D).forEach(function (k) { var d = D[k]; d.pasos = [
      ['Diagrama de clase', 'Tres compartimentos: nombre <b>' + d.cls + '</b>, atributos con visibilidad y tipo, y métodos.'],
      ['Identificación del objeto', '<u>' + esc(d.obj) + '</u>: nombre del objeto, dos puntos y su clase, <b>subrayado</b>.'],
      ['Datos (atributo = valor)', 'El objeto muestra el valor actual de cada atributo: ' + d.val.map(function (x) { return '<code>' + esc(x) + '</code>'; }).join(', ') + '.'],
      ['¿Y los métodos?', 'No se dibujan en el objeto: son los de su clase y todos sus objetos los comparten.'],
      ['Código Java', 'Así se crea ese objeto:' + C.pre(d.java)]]; });
    C.ejDatos({ raiz: '#ej-objuml', id: 'CIB2-U1-T02-objuml', campo: 'o', propuesta: 'alumno', datos: D, dibujar: function (d, i, raiz) {
      var svg = $('svg', raiz), on = function (k) { return i === k || i < 0; }, col = '#7B3FA0', o = '', y;
      var caja = function (x, w, filas, hl) { var h = 30 + filas.reduce(function (s, f) { return s + f.length * 18 + 10; }, 0), yy = 20, r = '<rect x="' + x + '" y="20" width="' + w + '" height="' + h + '" rx="6" fill="#fff" stroke="' + (hl ? col : '#475569') + '" stroke-width="' + (hl ? 3 : 2) + '"/>'; return { h: h, svg: r }; };
      // clase
      var hc = 30 + (d.at.length + d.me.length) * 18 + 20;
      o += '<rect x="20" y="20" width="290" height="' + hc + '" rx="6" fill="' + (on(0) || on(3) ? '#f5effa' : '#fff') + '" stroke="' + (on(0) ? col : '#475569') + '" stroke-width="' + (on(0) ? 3 : 2) + '"/>';
      o += '<text x="165" y="40" text-anchor="middle" font-weight="800" font-size="14" fill="#1e293b">' + d.cls + '</text><line x1="20" y1="50" x2="310" y2="50" stroke="#475569"/>';
      y = 68; d.at.forEach(function (a) { o += '<text x="30" y="' + y + '" font-size="12.5" font-family="Consolas,monospace" fill="#1e293b">' + esc(a) + '</text>'; y += 18; });
      o += '<line x1="20" y1="' + (y - 8) + '" x2="310" y2="' + (y - 8) + '" stroke="#475569"/>'; y += 8;
      d.me.forEach(function (m) { o += '<text x="30" y="' + y + '" font-size="12" font-family="Consolas,monospace" fill="' + (i === 3 ? col : '#1e293b') + '" font-weight="' + (i === 3 ? 700 : 400) + '">' + esc(m) + '</text>'; y += 18; });
      // objeto
      var ho = 50 + d.val.length * 18;
      o += '<rect x="410" y="40" width="210" height="' + ho + '" rx="6" fill="' + (on(1) || on(2) ? '#eef6ff' : '#fff') + '" stroke="' + (on(1) || on(2) ? '#1565C0' : '#94a3b8') + '" stroke-width="' + (on(1) || on(2) ? 3 : 2) + '"' + (i >= 0 && i < 1 ? ' stroke-dasharray="5 4"' : '') + '/>';
      o += '<text x="515" y="60" text-anchor="middle" font-weight="800" font-size="14" text-decoration="underline" fill="' + (on(1) ? '#1565C0' : '#1e293b') + '">' + esc(d.obj) + '</text><line x1="410" y1="70" x2="620" y2="70" stroke="#94a3b8"/>';
      y = 88; d.val.forEach(function (v) { o += '<text x="420" y="' + y + '" font-size="12.5" font-family="Consolas,monospace" fill="' + (on(2) ? '#1565C0' : '#64748b') + '">' + esc(v) + '</text>'; y += 18; });
      o += '<path d="M410 ' + (40 + ho / 2) + ' H314" stroke="#64748b" stroke-dasharray="6 4" stroke-width="2" fill="none"/><text x="360" y="' + (24 + ho / 2) + '" text-anchor="middle" font-size="11" fill="#64748b">instancia</text><text x="360" y="' + (56 + ho / 2) + '" text-anchor="middle" font-size="11" fill="#64748b">de</text>';
      if (on(4)) o += '<text x="515" y="' + (70 + ho) + '" text-anchor="middle" font-size="12" font-family="Consolas,monospace" fill="#2E7D32" font-weight="700">' + esc(d.java.split('\n')[0]) + '</text>';
      svg.setAttribute('viewBox', '0 0 640 ' + Math.max(hc + 40, ho + 100)); svg.innerHTML = o; } });
  });

})();
