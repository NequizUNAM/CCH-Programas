/* EVALUADOR DE EXPRESIONES DE JAVA paso a paso (tipos int, long, double, boolean y String).
   Reproduce precedencia, división entera, promoción, concatenación, cortocircuito y operador ternario (JLS cap. 15).
   Lo usan Cibernética I (3.4, 3.9) y Cibernética II (2.1). Expone window.EVJ. */
(function () {
  'use strict';
  var X = window.MX, C = window.CIB, $ = X.$, el = X.el, esc = X.esc;
  var code = function (s) { return '<code>' + esc(s) + '</code>'; };
  var J = (function () {
    var NUM = { int: 1, long: 1, double: 1 };
    function Err(msg, tipo) { var e = new Error(msg); e.tipo = tipo || 'compila'; return e; }
    function jd(x) {
      if (isNaN(x)) return 'NaN'; if (x === Infinity) return 'Infinity'; if (x === -Infinity) return '-Infinity';
      if (x === 0) return 1 / x < 0 ? '-0.0' : '0.0';
      var a = Math.abs(x);
      if (a >= 1e-3 && a < 1e7) { var s = String(x); return /[.e]/.test(s) ? s : s + '.0'; }
      var p = x.toExponential().split('e'), m = p[0].indexOf('.') < 0 ? p[0] + '.0' : p[0];
      return m + 'E' + p[1].replace('+', '');
    }
    function fmt(v, ty) { if (ty === 'double') return jd(v); if (ty === 'String') return '"' + v + '"'; return String(v); }
    function str(n) { return n.ty === 'String' ? n.v : fmt(n.v, n.ty); }
    /* ---- léxico ---- */
    function tokens(s) {
      var re = /\s*(?:(\d+\.\d*|\.\d+|\d+)([dDfFlL]?)|("(?:[^"\\]|\\.)*")|(Math\.[A-Za-z]+|[A-Za-zÁÉÍÓÚáéíóúñÑ_$][\w$ÁÉÍÓÚáéíóúñÑ]*)|(&&|\|\||<=|>=|==|!=|[-+*\/%<>!(),?:]))/y, T = [], m, i = 0;
      s = String(s);
      while (i < s.length) {
        if (/^\s*$/.test(s.slice(i))) break;
        re.lastIndex = i; m = re.exec(s);
        if (!m) { var ch = s.slice(i).trim()[0]; throw Err('Símbolo no válido: «' + ch + '»' + (ch === '=' ? '. Para comparar se usa ==.' : ch === '&' || ch === '|' ? '. En Java se escribe && o ||.' : ch === '^' ? '. Java no tiene operador de potencia: usa Math.pow(a, b).' : '.')); }
        i = re.lastIndex;
        if (m[1] !== undefined) T.push({ k: 'num', s: m[1], suf: m[2] });
        else if (m[3] !== undefined) T.push({ k: 'str', s: m[3].slice(1, -1) });
        else if (m[4] !== undefined) T.push({ k: 'id', s: m[4] });
        else T.push({ k: 'op', s: m[5] });
      }
      return T;
    }
    /* ---- sintaxis (descenso recursivo por niveles de precedencia) ---- */
    function parse(src) {
      var T = tokens(src), p = 0, id = 0;
      var ver = function (s) { return T[p] && T[p].k === 'op' && T[p].s === s; };
      var nodo = function (o) { o.id = ++id; return o; };
      function bin(sig, ops) { return function () { var a = sig(); while (T[p] && T[p].k === 'op' && ops.indexOf(T[p].s) >= 0) { var op = T[p++].s; a = nodo({ t: 'bin', op: op, a: a, b: sig() }); } return a; }; }
      function prim() {
        var t = T[p];
        if (!t) throw Err('La expresión está incompleta.');
        if (t.k === 'op' && t.s === '(') {
          if (T[p + 1] && T[p + 1].k === 'id' && /^(int|double|long)$/.test(T[p + 1].s) && T[p + 2] && T[p + 2].s === ')') { p += 3; return nodo({ t: 'cast', ty: T[p - 2].s, a: un() }); }
          p++; var e = tern(); if (!ver(')')) throw Err('Falta cerrar un paréntesis «)».'); p++; e.par = true; return e;
        }
        if (t.k === 'num') { p++; var dbl = /[.]/.test(t.s) || /[dDfF]/.test(t.suf), v = parseFloat(t.s), ty = dbl ? 'double' : (/[lL]/.test(t.suf) ? 'long' : 'int'); if (ty === 'int' && v > 2147483647) throw Err('El literal ' + t.s + ' es demasiado grande para int (agrega L para long).'); return nodo({ t: 'lit', v: v, ty: ty }); }
        if (t.k === 'str') { p++; return nodo({ t: 'lit', v: t.s, ty: 'String' }); }
        if (t.k === 'id') {
          p++;
          if (t.s === 'true' || t.s === 'false') return nodo({ t: 'lit', v: t.s === 'true', ty: 'boolean' });
          if (t.s === 'Math.PI' || t.s === 'Math.E') return nodo({ t: 'var', n: t.s });
          if (/^Math\./.test(t.s)) {
            if (!ver('(')) throw Err('Después de ' + t.s + ' van paréntesis con los argumentos.');
            p++; var args = []; if (!ver(')')) { args.push(tern()); while (ver(',')) { p++; args.push(tern()); } }
            if (!ver(')')) throw Err('Falta «)» al final de ' + t.s + '(…).'); p++;
            return nodo({ t: 'call', f: t.s, args: args });
          }
          return nodo({ t: 'var', n: t.s });
        }
        throw Err('No se esperaba «' + t.s + '».');
      }
      function un() { if (ver('-') && T[p + 1] && T[p + 1].k === 'num') { p++; var l = prim(); if (l.t === 'lit' && !l.par) { l.v = l.ty === 'int' ? (-l.v) | 0 : -l.v; return l; } return nodo({ t: 'un', op: '-', a: l }); } if (ver('!') || ver('-')) { var op = T[p++].s; return nodo({ t: 'un', op: op, a: un() }); } if (ver('+')) { p++; return un(); } return prim(); }
      var mul = bin(un, ['*', '/', '%']), add = bin(mul, ['+', '-']), rel = bin(add, ['<', '>', '<=', '>=']), eq = bin(rel, ['==', '!=']), and = bin(eq, ['&&']), or = bin(and, ['||']);
      function tern() { var c = or(); if (!ver('?')) return c; p++; var a = tern(); if (!ver(':')) throw Err('Al operador ternario le falta «:».'); p++; return nodo({ t: 'tern', c: c, a: a, b: tern() }); }
      var raiz = tern(); if (p < T.length) throw Err('Sobra «' + T[p].s + '» al final de la expresión.');
      return raiz;
    }
    /* ---- variables: «a=7, b=4.5, ok=true, nombre="Ana"» ---- */
    function env(s) {
      var E = {}; String(s || '').split(/[,;]\s*(?=[A-Za-zÁÉÍÓÚáéíóúñÑ_$][\w$ÁÉÍÓÚáéíóúñÑ]*\s*=)/).forEach(function (par) {
        par = par.trim(); if (!par) return; var m = /^([A-Za-zÁÉÍÓÚáéíóúñÑ_$][\w$ÁÉÍÓÚáéíóúñÑ]*)\s*=\s*(.+)$/.exec(par);
        if (!m) throw Err('Escribe las variables como nombre=valor, separadas por comas.');
        var v = m[2].trim();
        if (v === 'true' || v === 'false') E[m[1]] = { v: v === 'true', ty: 'boolean' };
        else if (/^".*"$/.test(v)) E[m[1]] = { v: v.slice(1, -1), ty: 'String' };
        else if (/^-?\d+$/.test(v)) E[m[1]] = { v: parseInt(v, 10), ty: 'int' };
        else if (/^-?(\d+\.\d*|\.\d+)$/.test(v)) E[m[1]] = { v: parseFloat(v), ty: 'double' };
        else throw Err('Valor no válido para ' + m[1] + ': «' + v + '».');
      });
      return E;
    }
    function render(n, hl) {
      var s;
      if (n.t === 'lit') s = esc(fmt(n.v, n.ty));
      else if (n.t === 'var') s = esc(n.n);
      else if (n.t === 'bin') s = render(n.a, hl) + ' ' + esc(n.op) + ' ' + render(n.b, hl);
      else if (n.t === 'un') s = esc(n.op) + render(n.a, hl);
      else if (n.t === 'cast') s = '(' + n.ty + ') ' + render(n.a, hl);
      else if (n.t === 'tern') s = render(n.c, hl) + ' ? ' + render(n.a, hl) + ' : ' + render(n.b, hl);
      else s = esc(n.f) + '(' + n.args.map(function (a) { return render(a, hl); }).join(', ') + ')';
      if (n.par && n.t !== 'lit') s = '(' + s + ')';
      return n.id === hl ? '<mark class="ev-hl">' + s + '</mark>' : s;
    }
    function copia(n) { return JSON.parse(JSON.stringify(n)); }
    function ids(n, acc) { acc = acc || []; acc.push(n.id); ['c', 'a', 'b'].forEach(function (k) { if (n[k]) ids(n[k], acc); }); (n.args || []).forEach(function (x) { ids(x, acc); }); return acc; }
    var NOMBRE = { '*': 'Multiplicación', '/': 'División', '%': 'Residuo (módulo)', '+': 'Suma', '-': 'Resta', '<': 'Comparación «menor que»', '>': 'Comparación «mayor que»', '<=': 'Comparación «menor o igual»', '>=': 'Comparación «mayor o igual»', '==': 'Igualdad', '!=': 'Desigualdad', '&&': 'Y lógico (&&)', '||': 'O lógico (||)' };
    function promo(a, b) { return a === 'double' || b === 'double' ? 'double' : a === 'long' || b === 'long' ? 'long' : 'int'; }
    function evaluar(src, E) {
      var raiz = parse(src), arbol = copia(raiz), pasos = [], vs = [], inicial = render(raiz);
      E = E || {};
      (function sust(n) { if (n.t === 'var') vs.push(n); ['c', 'a', 'b'].forEach(function (k) { if (n[k]) sust(n[k]); }); (n.args || []).forEach(sust); })(raiz);
      if (vs.length) {
        var antes = render(raiz);
        vs.forEach(function (n) {
          var val = n.n === 'Math.PI' ? { v: Math.PI, ty: 'double' } : n.n === 'Math.E' ? { v: Math.E, ty: 'double' } : E[n.n];
          if (!val) throw Err('La variable «' + n.n + '» no tiene valor: agrégala en el campo de variables.');
          n.t = 'lit'; n.v = val.v; n.ty = val.ty;
        });
        pasos.push({ regla: 'Sustituir las variables', antes: antes, despues: render(raiz), ids: vs.map(function (n) { return n.id; }), nota: vs.filter(function (n, i, A) { return A.map(function (x) { return x.n; }).indexOf(n.n) === i; }).map(function (n) { return n.n + ' es ' + n.ty; }).join(', ') });
      }
      function poner(n, v, ty, regla, nota, salto) {
        var antes = render(raiz, n.id);
        var keep = { id: n.id, par: false }; Object.keys(n).forEach(function (k) { delete n[k]; }); Object.assign(n, keep, { t: 'lit', v: v, ty: ty });
        pasos.push({ regla: regla, antes: antes, despues: render(raiz, n.id), id: n.id, nota: nota || '', salto: salto || [] });
      }
      function arit(n) {
        var a = n.a, b = n.b, op = n.op;
        if (op === '+' && (a.ty === 'String' || b.ty === 'String')) return poner(n, str(a) + str(b), 'String', 'Concatenación', 'Si un operando de + es texto (String), el otro se convierte a texto y se pegan.');
        if (!NUM[a.ty] || !NUM[b.ty]) throw Err('El operador ' + op + ' no se aplica a ' + a.ty + ' y ' + b.ty + '.');
        var ty = promo(a.ty, b.ty), x = a.v, y = b.v, v, nota = '';
        if (a.ty !== b.ty) nota = 'Promoción: el operando ' + (a.ty === ty ? b.ty : a.ty) + ' se convierte a ' + ty + '. ';
        if (ty === 'double') { v = op === '+' ? x + y : op === '-' ? x - y : op === '*' ? x * y : op === '/' ? x / y : x % y; }
        else {
          if ((op === '/' || op === '%') && y === 0) throw Err('ArithmeticException: / by zero (división entera entre cero).', 'ejecuta');
          if (op === '+') v = x + y; else if (op === '-') v = x - y; else if (op === '*') v = ty === 'int' ? Math.imul(x, y) : x * y; else if (op === '/') v = Math.trunc(x / y); else v = x % y;
          if (ty === 'int') v = v | 0;
          if (op === '/') nota += 'Los dos son enteros: división entera, se descarta la parte decimal.';
        }
        poner(n, v, ty, NOMBRE[op] + ' (' + ty + ')', nota);
      }
      function red(n) {
        if (n.t === 'lit') return;
        if (n.t === 'tern') { red(n.c); if (n.c.ty !== 'boolean') throw Err('La condición del operador ternario debe ser boolean.'); var si = n.c.v, el2 = si ? n.a : n.b, otro = si ? n.b : n.a; red(el2); return poner(n, el2.v, el2.ty, 'Operador ternario ? :', 'La condición es ' + si + ': se toma el valor ' + (si ? 'después de ?' : 'después de :') + '; la otra rama no se evalúa.', ids(otro)); }
        if (n.t === 'bin' && (n.op === '&&' || n.op === '||')) {
          red(n.a); if (n.a.ty !== 'boolean') throw Err('El operador ' + n.op + ' necesita valores boolean y recibió ' + n.a.ty + '.');
          if ((n.op === '&&' && !n.a.v) || (n.op === '||' && n.a.v)) return poner(n, n.a.v, 'boolean', NOMBRE[n.op] + ' · cortocircuito', 'El lado izquierdo ya decide: ' + (n.op === '&&' ? 'false && … es false' : 'true || … es true') + '; el lado derecho NO se evalúa.', ids(n.b));
          red(n.b); if (n.b.ty !== 'boolean') throw Err('El operador ' + n.op + ' necesita valores boolean y recibió ' + n.b.ty + '.');
          return poner(n, n.op === '&&' ? (n.a.v && n.b.v) : (n.a.v || n.b.v), 'boolean', NOMBRE[n.op]);
        }
        if (n.t === 'bin') {
          red(n.a); red(n.b); var a = n.a, b = n.b, op = n.op;
          if (['+', '-', '*', '/', '%'].indexOf(op) >= 0) return arit(n);
          if (['<', '>', '<=', '>='].indexOf(op) >= 0) { if (!NUM[a.ty] || !NUM[b.ty]) throw Err('El operador ' + op + ' compara números; recibió ' + a.ty + ' y ' + b.ty + '.'); return poner(n, op === '<' ? a.v < b.v : op === '>' ? a.v > b.v : op === '<=' ? a.v <= b.v : a.v >= b.v, 'boolean', NOMBRE[op]); }
          if (a.ty === 'String' || b.ty === 'String') throw Err('Para comparar textos (String) en Java se usa .equals(), no ' + op + '.');
          if ((NUM[a.ty] && NUM[b.ty]) || (a.ty === 'boolean' && b.ty === 'boolean')) return poner(n, op === '==' ? a.v === b.v : a.v !== b.v, 'boolean', NOMBRE[op]);
          throw Err('No se pueden comparar ' + a.ty + ' y ' + b.ty + '.');
        }
        if (n.t === 'un') {
          red(n.a);
          if (n.op === '!') { if (n.a.ty !== 'boolean') throw Err('El operador ! necesita un boolean.'); return poner(n, !n.a.v, 'boolean', 'Negación (!)'); }
          if (!NUM[n.a.ty]) throw Err('El signo − necesita un número.');
          return poner(n, n.a.ty === 'int' ? (-n.a.v) | 0 : -n.a.v, n.a.ty, 'Signo negativo');
        }
        if (n.t === 'cast') {
          red(n.a); if (!NUM[n.a.ty]) throw Err('Solo se pueden convertir números con (' + n.ty + ').');
          var v = n.ty === 'double' ? n.a.v : (isNaN(n.a.v) ? 0 : Math.trunc(n.a.v)); if (n.ty === 'int') v = Math.max(-2147483648, Math.min(2147483647, v));
          return poner(n, v, n.ty, 'Conversión (' + n.ty + ')', n.ty === 'double' ? 'El valor pasa a punto flotante.' : 'Se descarta la parte decimal (trunca hacia cero).');
        }
        if (n.t === 'call') {
          n.args.forEach(red); var A = n.args, f = n.f.slice(5), k = { sqrt: 1, abs: 1, round: 1, ceil: 1, floor: 1, cbrt: 1, pow: 2, max: 2, min: 2, hypot: 2 }[f];
          if (!k) throw Err('Este simulador no conoce Math.' + f + '; usa sqrt, pow, abs, max, min, round, ceil, floor, cbrt o hypot.');
          if (A.length !== k) throw Err('Math.' + f + ' recibe ' + k + ' argumento' + (k > 1 ? 's' : '') + '.');
          A.forEach(function (x) { if (!NUM[x.ty]) throw Err('Math.' + f + ' necesita números.'); });
          var x = A[0].v, y = A[1] ? A[1].v : 0, r, ty = 'double';
          if (f === 'sqrt') r = Math.sqrt(x); else if (f === 'cbrt') r = Math.cbrt(x); else if (f === 'pow') r = Math.pow(x, y); else if (f === 'hypot') r = Math.hypot(x, y);
          else if (f === 'ceil') r = Math.ceil(x); else if (f === 'floor') r = Math.floor(x);
          else if (f === 'abs') { ty = A[0].ty; r = ty === 'int' ? Math.abs(x) | 0 : Math.abs(x); }
          else if (f === 'max' || f === 'min') { ty = promo(A[0].ty, A[1].ty); r = Math[f](x, y); }
          else { if (A[0].ty === 'double') { ty = 'long'; r = Math.floor(x + 0.5); } else { ty = A[0].ty; r = x; } }
          return poner(n, r, ty, 'Math.' + f + ' → ' + ty, f === 'round' && A[0].ty === 'double' ? 'Math.round(double) devuelve long: redondea al entero más cercano (los .5 hacia arriba).' : '');
        }
      }
      var error = null;
      try { red(raiz); } catch (e) { if (e.tipo === 'ejecuta') error = e.message; else throw e; }
      return { pasos: pasos, arbol: arbol, res: error ? null : raiz, error: error, inicial: inicial };
    }
    function valor(src, E) { var r = evaluar(src, E); if (r.error) throw Err(r.error, 'ejecuta'); return r.res; }
    /* árbol SVG: hojas en orden, nodos internos centrados; i = paso visible */
    function arbol(svg, R0, i) {
      X.clear(svg); var A = R0.arbol, hojas = 0, prof = 0, P = {};
      (function lay(n, d) { prof = Math.max(prof, d); var hs = n.t === 'tern' ? [n.c, n.a, n.b] : n.t === 'bin' ? [n.a, n.b] : n.t === 'un' || n.t === 'cast' ? [n.a] : n.t === 'call' ? n.args : [];
        if (!hs.length) { P[n.id] = { x: hojas++, d: d }; } else { hs.forEach(function (h) { lay(h, d + 1); }); P[n.id] = { x: hs.reduce(function (s, h) { return s + P[h.id].x; }, 0) / hs.length, d: d }; }
        n._h = hs; })(A, 0);
      var W = Math.max(640, hojas * 112), H = 60 + prof * 74 + 40, sx = function (x) { return 50 + x * (W - 100) / Math.max(1, hojas - 1); }, sy = function (d) { return 34 + d * 74; };
      if (hojas === 1) sx = function () { return W / 2; };
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var hecho = {}, actual = null, salto = {}, orden = {};
      R0.pasos.forEach(function (p, k) { (p.ids || [p.id]).forEach(function (id) { orden[id] = k + 1; if (k <= i) hecho[id] = p; }); if (k === i) actual = p; if (k <= i) (p.salto || []).forEach(function (id) { salto[id] = 1; }); });
      (function lin(n) { n._h.forEach(function (h) { el('line', { x1: sx(P[n.id].x), y1: sy(P[n.id].d), x2: sx(P[h.id].x), y2: sy(P[h.id].d), class: 'ev-arista' + (salto[h.id] ? ' ev-salto' : '') }, svg); lin(h); }); })(A);
      (function nod(n) {
        var x = sx(P[n.id].x), y = sy(P[n.id].d), et = n.t === 'tern' ? '? :' : n.t === 'bin' ? n.op : n.t === 'un' ? n.op : n.t === 'cast' ? '(' + n.ty + ')' : n.t === 'call' ? n.f.replace('Math.', '') : n.t === 'var' ? n.n.replace('Math.', '') : fmt(n.v, n.ty);
        var on = actual && ((actual.ids || [actual.id]).indexOf(n.id) >= 0), g = el('g', { class: 'ev-n' + (n._h.length ? ' ev-op' : ' ev-hoja') + (on ? ' ev-on' : '') + (hecho[n.id] ? ' ev-ok' : '') + (salto[n.id] ? ' ev-salto' : '') }, svg);
        et = et.length > 12 ? et.slice(0, 11) + '…' : et; var w = Math.max(76, et.length * 8.6 + 18);
        el('rect', { x: x - w / 2, y: y - 17, width: w, height: 34, rx: 10 }, g);
        el('text', { x: x, y: y + 5, 'text-anchor': 'middle', class: 'ev-et', text: et }, g);
        if (orden[n.id] && n._h.length) el('text', { x: x + w / 2 + 2, y: y - 12, 'text-anchor': 'middle', class: 'ev-ord', text: orden[n.id] }, g);
        if (hecho[n.id] && n._h.length) { var r = hecho[n.id], lit = r.despues.replace(/<[^>]+>/g, ''); var m = /<mark class="ev-hl">([^<]*)<\/mark>/.exec(r.despues); el('text', { x: x, y: y + 32, 'text-anchor': 'middle', class: 'ev-val', text: m ? m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>') : lit }, g); }
        n._h.forEach(nod);
      })(A);
    }
    /* monta el EJ de evaluación */
    function ej(raiz, id, prop) {
      return X.ejemplo({
        raiz: raiz, id: id, propuesta: prop,
        validar: function (d) { if (!String(d.e || '').trim()) return 'Escribe una expresión.'; try { evaluar(d.e, env(d.vars)); return null; } catch (e) { return 'Error de compilación: ' + e.message; } },
        preparar: function (d) { return evaluar(d.e, env(d.vars)); },
        resumen: function (r) { return r.error ? '<b class="text-danger">Se lanza una excepción:</b> ' + code(r.error) : 'Resultado: <b class="ev-res">' + code(fmt(r.res.v, r.res.ty)) + '</b> · tipo <code>' + r.res.ty + '</code> · ' + r.pasos.length + ' paso' + (r.pasos.length === 1 ? '' : 's'); },
        pasos: function (r) {
          var L = r.pasos.map(function (p, k) { return [(k + 1) + '. ' + p.regla, '<div class="ev-paso"><code>' + p.antes + '</code><span aria-hidden="true">⟶</span><code>' + p.despues + '</code></div>' + (p.nota ? '<p class="mx-nota mb-0">' + esc(p.nota) + '</p>' : '')]; });
          L.push(r.error ? ['Excepción en tiempo de ejecución', code(r.error) + '<p class="mx-nota mb-0">El programa compila, pero al ejecutarse se detiene con este error.</p>'] : ['Resultado', 'Valor ' + code(fmt(r.res.v, r.res.ty)) + ' de tipo <code>' + r.res.ty + '</code>.']);
          return L;
        },
        dibujar: function (r, i, rz) { var k = Math.min(i, r.pasos.length - 1), s = $('.ev-arbol', rz); if (s) arbol(s, r, k); var ln = $('.ev-linea', rz); if (ln) { var p = r.pasos[k]; ln.innerHTML = '<code>' + (p ? p.despues : r.inicial) + '</code>'; } }
      });
    }
    return { parse: parse, env: env, evaluar: evaluar, valor: valor, fmt: fmt, jd: jd, ej: ej, Err: Err };
  })();
  window.EVJ = J;
})();
