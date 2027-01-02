/* MOTOR DE LABORATORIOS · Cibernética y Computación I y II (window.CIB).
   Se apoya en js/labs/motor-mat.js (window.MX: ejemplo, banco, opcion, R, $, el…).
   Contiene: tarjetas de código (.code-card, tema oscuro/blanco, resaltado Java, salida esperada),
   prueba de escritorio (traza línea a línea), sistemas de numeración (escalera de divisiones,
   valor posicional, agrupación), aritmética en columnas con acarreos/préstamos, álgebra de Boole
   (analizador, tabla de verdad, mintérminos, Quine-McCluskey, mapas de Karnaugh), compuertas y
   circuitos en SVG, diagramas de sistema, diagramas de flujo, UML y ventanas Swing simuladas. */
(function () {
  'use strict';
  var X = window.MX, $ = X.$, $$ = X.$$, el = X.el, esc = X.esc, R = X.R;
  var CIB = {};
  var NS = 'http://www.w3.org/2000/svg';

  /* =====================================================================
     1. TARJETAS DE CÓDIGO (COD) — tema oscuro #1E1E1E / blanco #FFFFFF solo con clases;
        white-space:pre y tab-size:4 se definen en CSS y no se tocan desde aquí.
     ===================================================================== */
  var KW = 'abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while var record true false null'.split(' ');
  var TIPOS = /^(String|System|Scanner|Math|Integer|Double|Arrays|ArrayList|List|Object|JFrame|JPanel|JLabel|JTextField|JTextArea|JButton|JCheckBox|JRadioButton|ButtonGroup|JMenuBar|JMenu|JMenuItem|JOptionPane|ActionListener|ActionEvent|ChangeListener|ChangeEvent|SwingUtilities|Exception|InputMismatchException|NumberFormatException|ArithmeticException|ArrayIndexOutOfBoundsException|Character|Boolean|Long|Float|JComponent|Container|Component|Window|Frame|BorderLayout|FlowLayout|GridLayout|Color|Font|JScrollPane|AbstractButton|JToggleButton|JTextComponent|IllegalArgumentException|IllegalStateException|NullPointerException|RuntimeException|Throwable|Error|ItemListener|Override)$/;
  var KWP = /^(Algoritmo|FinAlgoritmo|Proceso|FinProceso|Definir|Como|Entero|Real|Logico|Caracter|Cadena|Leer|Escribir|Si|Entonces|SiNo|FinSi|Mientras|Hacer|FinMientras|Para|Hasta|Con|Paso|FinPara|Repetir|Que|Segun|FinSegun|De|Otro|Modo|Y|O|NO|MOD|Verdadero|Falso)$/;
  function resaltar(txt, lang) {
    var out = '', re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?[fFdDlL]?\b|[A-Za-zÁÉÍÓÚáéíóúñÑ_$][\w$ÁÉÍÓÚáéíóúñÑ]*|@\w+)/g, m, last = 0;
    while ((m = re.exec(txt))) {
      out += esc(txt.slice(last, m.index)); var t = m[0], c = '';
      if (t.slice(0, 2) === '//' || t.slice(0, 2) === '/*') c = 'tk-com';
      else if (t[0] === '"' || t[0] === "'") c = 'tk-str';
      else if (/^\d/.test(t)) c = 'tk-num';
      else if (t[0] === '@') c = 'tk-ann';
      else if (lang === 'pseudo' ? KWP.test(t) : KW.indexOf(t) >= 0) c = 'tk-kw';
      else if (lang !== 'pseudo' && TIPOS.test(t)) c = 'tk-tipo';
      out += c ? '<span class="' + c + '">' + esc(t) + '</span>' : esc(t);
      last = re.lastIndex;
    }
    return out + esc(txt.slice(last));
  }
  function temaGuardado() { try { return localStorage.getItem('nequiz:tema-codigo'); } catch (e) { return null; } }
  function guardarTema(t) { try { localStorage.setItem('nequiz:tema-codigo', t); } catch (e) { /* sin almacenamiento */ } }
  function aplicarTema(card, t) { card.classList.toggle('code-card--oscuro', t !== 'claro'); card.classList.toggle('code-card--claro', t === 'claro');
    var b = $('[data-accion="tema"]', card); if (b) { b.setAttribute('aria-pressed', t === 'claro' ? 'true' : 'false'); b.innerHTML = t === 'claro' ? '<i class="bi bi-moon-stars" aria-hidden="true"></i><span>Oscuro</span>' : '<i class="bi bi-sun" aria-hidden="true"></i><span>Blanco</span>'; } }
  /* Prepara una tarjeta: numera líneas, resalta y agrega barra (tema / copiar). */
  function codigo(card) {
    if (card.dataset.listo) return; card.dataset.listo = '1';
    var code = $('pre.code-card__pre code', card); if (!code) return;
    var lang = card.getAttribute('data-lang') || 'java', fuente = code.textContent.replace(/\n$/, '');
    card._fuente = fuente;
    code.innerHTML = fuente.split('\n').map(function (l, i) { return '<span class="ln" data-l="' + (i + 1) + '">' + (resaltar(l, lang) || ' ') + '</span>'; }).join('\n');
    var cab = $('.code-card__cab', card);
    if (cab && !$('.code-card__acc', cab)) {
      cab.insertAdjacentHTML('beforeend', '<span class="code-card__acc"><button type="button" class="code-btn" data-accion="tema" aria-label="Cambiar tema del código" aria-pressed="false"></button>' +
        '<button type="button" class="code-btn" data-accion="copiar" aria-label="Copiar código"><i class="bi bi-clipboard" aria-hidden="true"></i><span>Copiar</span></button></span>');
      $('[data-accion="tema"]', cab).addEventListener('click', function () { var t = card.classList.contains('code-card--claro') ? 'oscuro' : 'claro'; guardarTema(t); $$('.code-card').forEach(function (c) { aplicarTema(c, t); }); });
      $('[data-accion="copiar"]', cab).addEventListener('click', function (e) {
        var b = e.currentTarget, ok = function () { b.innerHTML = '<i class="bi bi-check2" aria-hidden="true"></i><span>Copiado</span>'; setTimeout(function () { b.innerHTML = '<i class="bi bi-clipboard" aria-hidden="true"></i><span>Copiar</span>'; }, 1500); };
        try { navigator.clipboard.writeText(fuente).then(ok, function () {}); } catch (x) { /* sin portapapeles */ }
      });
    }
    aplicarTema(card, temaGuardado() || 'oscuro');
  }
  function marcarLinea(card, n) { $$('.ln', card).forEach(function (s) { s.classList.toggle('ln--on', +s.dataset.l === n); }); var on = $('.ln--on', card); var pre = $('pre', card); if (on && pre) { var top = on.offsetTop - pre.clientHeight / 2; pre.scrollTop = Math.max(0, top); } }
  CIB.codigo = codigo; CIB.marcarLinea = marcarLinea; CIB.resaltar = resaltar;

  /* =====================================================================
     2. PRUEBA DE ESCRITORIO (traza) — un programa de la página se simula en JS y produce
        pasos {l: línea, vars: {...}, out: 'consola', nota}. Se monta con MX.ejemplo.
     ===================================================================== */
  function Traza() { this.pasos = []; this.v = {}; this.out = ''; this.orden = []; this._asig = []; }
  Traza.prototype.set = function (k, val) { if (!(k in this.v)) this.orden.push(k); this.v[k] = val; this._asig.push(k); return val; };
  Traza.prototype.print = function (s) { this.out += String(s); };
  Traza.prototype.println = function (s) { this.out += (s === undefined ? '' : String(s)) + '\n'; };
  Traza.prototype.l = function (linea, nota, nodo) { var o = {}; var self = this; this.orden.forEach(function (k) { o[k] = self.v[k]; }); this.pasos.push({ l: linea, vars: o, out: this.out, nota: nota || "", nodo: nodo || null, asig: this._asig }); this._asig = []; if (this.pasos.length > 400) throw new Error('traza demasiado larga'); };
  CIB.Traza = Traza;
  function vbVal(v) { return typeof v === 'string' && (v === '—' || /^-?\d+$/.test(v)) ? v : fmtVal(v); }
  function fmtVal(v) { if (typeof v === 'string') return '"' + v + '"'; if (typeof v === 'number' && !Number.isInteger(v)) return String(Math.round(v * 1e6) / 1e6); if (Array.isArray(v)) return '[' + v.map(fmtVal).join(', ') + ']'; return String(v); }
  /* op: { raiz, id, propuesta, validar, programa(v) -> Traza, card: selector de la tarjeta de código, resumen? } */
  function traza(op) {
    var raiz = typeof op.raiz === 'string' ? $(op.raiz) : op.raiz; if (!raiz) return null;
    var card = $(op.card || '.code-card', raiz), vars = $('.traza-vars', raiz), cons = $('.traza-consola', raiz), ult = null;
    if (card) codigo(card);
    var vb = null;
    if (op.bloques) { var tz = $('.traza', raiz); vb = document.createElement('div'); vb.className = 'vb'; vb.innerHTML = '<span class="vb__t"><i class="bi bi-boxes" aria-hidden="true"></i> Variables como cajas: se ilumina la que recibe un valor; el número es el orden de la asignación</span><div class="vb__fila" aria-live="polite"></div>'; if (tz) tz.parentNode.insertBefore(vb, tz); }
    function bloques(i) {
      if (!vb) return; var fila = $('.vb__fila', vb);
      if (!ult || i < 0) { fila.innerHTML = '<span class="vb__vac">Las cajas aparecen cuando se declaran las variables.</span>'; return; }
      var p = ult.pasos[i], n = 0, num = {}, prev = i > 0 ? ult.pasos[i - 1].vars : {};
      for (var j = 0; j <= i; j++) (ult.pasos[j].asig || []).forEach(function (k) { n++; num[k] = n; });
      var ahora = p.asig || [], viejo = fila.dataset.paso;
      fila.innerHTML = Object.keys(p.vars).map(function (k) { var on = ahora.indexOf(k) >= 0, antes = (k in prev) && prev[k] !== p.vars[k] ? vbVal(prev[k]) : null;
        return '<div class="vb__c' + (on ? ' on' : '') + '"><span class="vb__n"><code>' + esc(k) + '</code></span><b class="vb__v">' + esc(vbVal(p.vars[k])) + '</b>' + (on && antes !== null ? '<s class="vb__a" aria-label="valor anterior">' + esc(antes) + '</s>' : '') + (num[k] ? '<span class="vb__o" title="Orden de asignación" aria-label="asignación número ' + num[k] + '">' + num[k] + '</span>' : '') + '</div>'; }).join('');
      fila.dataset.paso = i;
    }
    function pintar(i) {
      bloques(i);
      if (!ult) return; var p = ult.pasos[i < 0 ? 0 : i]; if (!p) return;
      if (i < 0) { if (card) marcarLinea(card, 0); if (vars) vars.innerHTML = '<p class="mx-nota mb-0">Pulsa «Siguiente» (<i class="bi bi-skip-end-fill" aria-hidden="true"></i>) o «Reproducir» (<i class="bi bi-play-fill" aria-hidden="true"></i>) para seguir el programa línea por línea.</p>'; if (cons) cons.textContent = ''; return; }
      if (card) marcarLinea(card, p.l);
      if (vars) { var ks = Object.keys(p.vars); vars.innerHTML = ks.length ? X.htable(['Variable', 'Valor'], ks.map(function (k) { return ['<code>' + esc(k) + '</code>', { v: '<code>' + esc(fmtVal(p.vars[k])) + '</code>', c: (i > 0 && ult.pasos[i - 1].vars[k] !== p.vars[k]) ? 'hl' : '' }]; }), 'tabla-eq tabla-mx traza-tabla') : '<p class="mx-nota mb-0">Aún no hay variables.</p>'; }
      if (cons) cons.textContent = p.out;
    }
    return X.ejemplo({
      raiz: raiz, id: op.id, propuesta: op.propuesta, validar: op.validar, alCambiar: false,
      preparar: function (d) { var t; try { t = op.programa(d); } catch (e) { t = new Traza(); t.println('(La traza se detuvo: ' + e.message + ')'); t.l(1); } ult = t; return { d: d, t: t }; },
      resumen: op.resumen ? function (v) { return op.resumen(v.d, v.t); } : function (v) { return '<span class="mx-nota">' + v.t.pasos.length + ' pasos en la prueba de escritorio.</span>'; },
      pasos: function (v) { return v.t.pasos.map(function (p) { return ['Línea ' + p.l, esc(p.nota || '') + (p.out && p.nota.indexOf('Imprime') === 0 ? '' : '')]; }); },
      dibujar: function (v, i) { pintar(i); if (op.alPaso) op.alPaso(ult, i, raiz); }
    });
  }
  CIB.traza = traza;

  /* =====================================================================
     3. SISTEMAS DE NUMERACIÓN
     ===================================================================== */
  var DIG = '0123456789ABCDEF';
  CIB.DIG = DIG;
  CIB.nombreBase = function (b) { return { 2: 'binario', 8: 'octal', 10: 'decimal', 16: 'hexadecimal' }[b] || ('base ' + b); };
  CIB.valido = function (s, b) { s = String(s).trim().toUpperCase(); if (!s) return false; for (var i = 0; i < s.length; i++) { var k = DIG.indexOf(s[i]); if (k < 0 || k >= b) return false; } return true; };
  CIB.valor = function (s, b) { s = String(s).trim().toUpperCase(); var v = 0; for (var i = 0; i < s.length; i++) v = v * b + DIG.indexOf(s[i]); return v; };
  CIB.aBase = function (n, b) { if (n === 0) return '0'; var s = ''; while (n > 0) { s = DIG[n % b] + s; n = Math.floor(n / b); } return s; };
  /* divisiones sucesivas: [{n, q, r}] */
  CIB.divisiones = function (n, b) { var L = []; if (n === 0) return [{ n: 0, q: 0, r: 0 }]; while (n > 0) { L.push({ n: n, q: Math.floor(n / b), r: n % b }); n = Math.floor(n / b); } return L; };
  /* Escalera (HTML): cada renglón «n ÷ b = q, residuo r» y flecha de lectura de abajo hacia arriba */
  CIB.escalera = function (n, b, hasta) {
    var L = CIB.divisiones(n, b), k = hasta == null ? L.length : hasta;
    return '<div class="escalera" role="img" aria-label="Divisiones sucesivas de ' + n + ' entre ' + b + '"><table class="escalera__t"><thead><tr><th>Dividendo</th><th>÷ ' + b + '</th><th>Cociente</th><th>Residuo</th></tr></thead><tbody>' +
      L.map(function (d, i) { return '<tr class="' + (i < k ? 'on' : '') + '" style="--i:' + i + '"><td>' + d.n + '</td><td>÷ ' + b + '</td><td>' + d.q + '</td><td class="escalera__r">' + DIG[d.r] + (b === 16 && d.r > 9 ? ' <small>(' + d.r + ')</small>' : '') + '</td></tr>'; }).join('') +
      '</tbody></table><div class="escalera__flecha" aria-hidden="true"><span>Se lee</span><i class="bi bi-arrow-up"></i><span>de abajo hacia arriba</span></div></div>';
  };
  /* Valor posicional: TeX de la expansión s_b = Σ d·b^k */
  CIB.posicionalTex = function (s, b) {
    s = String(s).toUpperCase(); var n = s.length, t = [], v = [];
    for (var i = 0; i < n; i++) { var d = DIG.indexOf(s[i]), p = n - 1 - i; t.push((b === 16 && d > 9 ? '\\underset{' + s[i] + '}{' + d + '}' : d) + '\\cdot ' + b + '^{' + p + '}'); v.push(d * Math.pow(b, p)); }
    return { tex: s + '_{' + b + '} = ' + t.join(' + ') + ' = ' + v.join(' + ') + ' = ' + CIB.valor(s, b) + '_{10}', partes: v };
  };
  /* Tabla de pesos con «focos» para binario */
  CIB.tablaPesos = function (s, b) {
    s = String(s).toUpperCase(); var n = s.length;
    return '<div class="tabla-wrap"><table class="tabla-eq pesos"><thead><tr><th scope="row">Posición</th>' + s.split('').map(function (c, i) { return '<th>' + (n - 1 - i) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      '<tr><th scope="row">Peso</th>' + s.split('').map(function (c, i) { return '<td>' + b + '<sup>' + (n - 1 - i) + '</sup> = ' + Math.pow(b, n - 1 - i) + '</td>'; }).join('') + '</tr>' +
      '<tr><th scope="row">Dígito</th>' + s.split('').map(function (c) { return '<td class="pesos__d' + (c !== '0' ? ' on' : '') + '">' + c + '</td>'; }).join('') + '</tr>' +
      '<tr><th scope="row">Aporta</th>' + s.split('').map(function (c, i) { return '<td>' + DIG.indexOf(c) * Math.pow(b, n - 1 - i) + '</td>'; }).join('') + '</tr></tbody></table></div>';
  };
  /* Agrupación de bits de derecha a izquierda (k = 3 octal, 4 hexadecimal) */
  CIB.grupos = function (bin, k) { bin = String(bin); while (bin.length % k) bin = '0' + bin; var g = []; for (var i = 0; i < bin.length; i += k) g.push(bin.slice(i, i + k)); return g; };
  CIB.gruposHTML = function (bin, k) {
    var g = CIB.grupos(bin, k), b = k === 3 ? 8 : 16;
    return '<div class="grupos" role="img" aria-label="' + bin + ' en grupos de ' + k + ' bits">' + g.map(function (x, i) { return '<div class="grupo" style="--i:' + i + '"><code>' + x + '</code><i class="bi bi-arrow-down" aria-hidden="true"></i><b>' + DIG[parseInt(x, 2)] + '</b></div>'; }).join('') + '</div><p class="mx-nota">Se completan con ceros a la izquierda hasta tener grupos de ' + k + ' bits; cada grupo equivale a un dígito ' + CIB.nombreBase(b) + '.</p>';
  };

  /* =====================================================================
     4. ARITMÉTICA EN COLUMNAS (base 2, 8, 16)
     ===================================================================== */
  function pad(s, n) { s = String(s); while (s.length < n) s = '0' + s; return s; }
  /* suma: {res, acarreos[] por columna (de izq. a der.), pasos[]} */
  CIB.suma = function (a, b, base) {
    a = a.toUpperCase(); b = b.toUpperCase(); var n = Math.max(a.length, b.length); a = pad(a, n); b = pad(b, n);
    var c = 0, res = '', acc = new Array(n + 1).fill(''), pasos = [];
    for (var i = n - 1; i >= 0; i--) {
      var da = DIG.indexOf(a[i]), db = DIG.indexOf(b[i]), s = da + db + c, d = s % base, nc = Math.floor(s / base);
      pasos.push({ col: n - 1 - i, da: da, db: db, c: c, s: s, d: d, nc: nc });
      res = DIG[d] + res; c = nc; if (c) acc[i] = String(c);
    }
    if (c) res = DIG[c] + res;
    return { a: a, b: b, res: res, acarreos: acc, pasos: pasos, n: n };
  };
  /* resta a − b (a ≥ b): préstamos */
  CIB.resta = function (a, b, base) {
    a = a.toUpperCase(); b = b.toUpperCase(); var n = Math.max(a.length, b.length); a = pad(a, n); b = pad(b, n);
    var p = 0, res = '', pres = new Array(n).fill(''), pasos = [];
    for (var i = n - 1; i >= 0; i--) {
      var da = DIG.indexOf(a[i]) - p, db = DIG.indexOf(b[i]), np = 0;
      if (da < db) { da += base; np = 1; }
      pasos.push({ col: n - 1 - i, da: DIG.indexOf(a[i]), db: db, p: p, presta: np, d: da - db, base: base });
      res = DIG[da - db] + res; p = np; if (np && i > 0) pres[i - 1] = '1';
    }
    res = res.replace(/^0+(?=.)/, '');
    return { a: a, b: b, res: res, prestamos: pres, pasos: pasos, n: n };
  };
  /* Tabla en columnas: filas [{et, d: string, cls}] alineadas a la derecha */
  CIB.columnas = function (filas, ancho, op) {
    op = op || {}; var w = ancho || Math.max.apply(null, filas.map(function (f) { return f.d.length; }));
    return '<div class="tabla-wrap"><table class="columnas' + (op.cls ? ' ' + op.cls : '') + '" role="img" aria-label="' + esc(op.aria || 'Operación en columnas') + '"><tbody>' + filas.map(function (f) {
      var d = f.d; while (d.length < w) d = ' ' + d;
      return '<tr class="' + (f.cls || '') + '"><th scope="row">' + (f.et || '') + '</th>' + d.split('').map(function (c, i) { var on = op.col != null && (w - 1 - i) === op.col; return '<td class="' + (on ? 'col-on' : '') + '">' + (c === ' ' ? '' : esc(c)) + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
  };
  CIB.sumaHTML = function (S, base, col) {
    var w = S.res.length; var acc = S.acarreos.slice(0, S.n).map(function (x) { return x || ' '; }).join('');
    return CIB.columnas([{ et: 'Acarreo', d: acc + ' ', cls: 'fila-acc' }, { et: '', d: S.a }, { et: '+', d: S.b, cls: 'fila-op' }, { et: '=', d: S.res, cls: 'fila-res' }], Math.max(w, S.n + 1), { col: col, aria: 'Suma en base ' + base });
  };
  CIB.restaHTML = function (S, base, col) {
    var pr = S.prestamos.map(function (x) { return x ? '1' : ' '; }).join('');
    return CIB.columnas([{ et: 'Préstamo', d: pr, cls: 'fila-acc' }, { et: '', d: S.a }, { et: '−', d: S.b, cls: 'fila-op' }, { et: '=', d: pad(S.res, S.n), cls: 'fila-res' }], S.n, { col: col, aria: 'Resta en base ' + base });
  };
  /* multiplicación binaria: productos parciales desplazados */
  CIB.multBin = function (a, b) {
    var parc = [], w = a.length + b.length;
    for (var i = b.length - 1, k = 0; i >= 0; i--, k++) parc.push((b[i] === '1' ? a : a.replace(/1/g, '0')) + new Array(k + 1).join(' '));
    var res = CIB.aBase(parseInt(a, 2) * parseInt(b, 2), 2);
    var filas = [{ et: '', d: a }, { et: '×', d: b, cls: 'fila-op' }].concat(parc.map(function (p, i) { return { et: i === 0 ? '' : '+', d: p, cls: i === parc.length - 1 ? 'fila-op' : '' }; })).concat([{ et: '=', d: res, cls: 'fila-res' }]);
    return { res: res, parciales: parc, html: CIB.columnas(filas, Math.max(w, res.length), { aria: 'Multiplicación binaria' }) };
  };
  /* división binaria larga: pasos de «baja un bit, ¿cabe el divisor?» */
  CIB.divBin = function (a, b) {
    var dv = parseInt(b, 2), r = 0, q = '', pasos = [];
    for (var i = 0; i < a.length; i++) {
      r = r * 2 + (+a[i]); var cabe = r >= dv;
      pasos.push({ baja: a[i], parcial: CIB.aBase(r, 2), cabe: cabe, resta: cabe ? CIB.aBase(r - dv, 2) : null });
      q += cabe ? '1' : '0'; if (cabe) r -= dv;
    }
    return { q: q.replace(/^0+(?=.)/, ''), r: CIB.aBase(r, 2), pasos: pasos };
  };
  /* complemento a dos con n bits */
  CIB.comp2 = function (v, n) { var m = Math.pow(2, n); return pad(CIB.aBase(((v % m) + m) % m, 2), n); };

  /* =====================================================================
     5. ÁLGEBRA DE BOOLE — analizador: NOT (¬ ! ~ y apóstrofo postfijo), AND (· * & o yuxtaposición),
        XOR (⊕ ^), OR (+ |); variables A–Z, constantes 0 y 1, paréntesis.
     ===================================================================== */
  function parse(src) {
    var s = String(src).replace(/\s+/g, '').replace(/[’`´]/g, "'"), i = 0;
    function peek() { return s[i]; }
    function err(m) { throw new Error(m + (i < s.length ? ' (cerca de «' + s.slice(i, i + 3) + '»)' : '')); }
    function prim() {
      var c = peek(), n;
      if (c === '(') { i++; n = orE(); if (peek() !== ')') err('Falta cerrar un paréntesis'); i++; }
      else if (c === '¬' || c === '!' || c === '~') { i++; n = { t: 'not', a: prim() }; }
      else if (c === '0' || c === '1') { i++; n = { t: 'c', v: +c }; }
      else if (c && /[A-Za-z]/.test(c)) { i++; n = { t: 'v', n: c.toUpperCase() }; }
      else err(c ? 'Símbolo no válido' : 'La expresión está incompleta');
      while (peek() === "'") { i++; n = { t: 'not', a: n }; }
      return n;
    }
    function andE() { var n = prim(); for (;;) { var c = peek(); if (c === '·' || c === '*' || c === '&' || c === '.') { i++; n = { t: 'and', a: n, b: prim() }; } else if (c && (/[A-Za-z01(¬!~]/.test(c))) n = { t: 'and', a: n, b: prim() }; else return n; } }
    function xorE() { var n = andE(); while (peek() === '⊕' || peek() === '^') { i++; n = { t: 'xor', a: n, b: andE() }; } return n; }
    function orE() { var n = xorE(); while (peek() === '+' || peek() === '|') { i++; n = { t: 'or', a: n, b: xorE() }; } return n; }
    if (!s) throw new Error('Escribe una expresión');
    var r = orE(); if (i < s.length) err('Sobra un símbolo'); return r;
  }
  function ev(n, env) { switch (n.t) { case 'c': return n.v; case 'v': return env[n.n] ? 1 : 0; case 'not': return 1 - ev(n.a, env); case 'and': return ev(n.a, env) & ev(n.b, env); case 'or': return ev(n.a, env) | ev(n.b, env); case 'xor': return ev(n.a, env) ^ ev(n.b, env); } return 0; }
  function vars(n, acc) { acc = acc || []; if (n.t === 'v' && acc.indexOf(n.n) < 0) acc.push(n.n); ['a', 'b'].forEach(function (k) { if (n[k]) vars(n[k], acc); }); return acc.sort(); }
  var PREC = { or: 1, xor: 2, and: 3, not: 4, v: 5, c: 5 };
  function btex(n, padre) {
    var t;
    switch (n.t) {
      case 'c': return String(n.v); case 'v': return n.n;
      case 'not': return '\\overline{' + btex(n.a, null) + '}';
      case 'and': t = btex(n.a, 'and') + (n.a.t === 'c' || n.b.t === 'c' ? '\\cdot ' : '\\,') + btex(n.b, 'and'); break;
      case 'or': t = btex(n.a, 'or') + '+' + btex(n.b, 'or'); break;
      case 'xor': t = btex(n.a, 'xor') + '\\oplus ' + btex(n.b, 'xor'); break;
    }
    return padre && PREC[padre] > PREC[n.t] ? '\\left(' + t + '\\right)' : t;
  }
  function bstr(n, padre) {
    var t;
    switch (n.t) {
      case 'c': return String(n.v); case 'v': return n.n;
      case 'not': return (n.a.t === 'v' || n.a.t === 'c' || n.a.t === 'not') ? bstr(n.a, 'not') + "'" : '(' + bstr(n.a, null) + ")'";
      case 'and': t = bstr(n.a, 'and') + '·' + bstr(n.b, 'and'); break;
      case 'or': t = bstr(n.a, 'or') + ' + ' + bstr(n.b, 'or'); break;
      case 'xor': t = bstr(n.a, 'xor') + ' ⊕ ' + bstr(n.b, 'xor'); break;
    }
    return padre && PREC[padre] > PREC[n.t] ? '(' + t + ')' : t;
  }
  /* subexpresiones (de dentro hacia fuera) para columnas intermedias */
  function subs(n, acc) { acc = acc || []; ['a', 'b'].forEach(function (k) { if (n[k]) subs(n[k], acc); }); if (n.t !== 'v' && n.t !== 'c') { var k2 = bstr(n); if (!acc.some(function (x) { return bstr(x) === k2; })) acc.push(n); } return acc; }
  CIB.parse = parse; CIB.ev = ev; CIB.vars = vars; CIB.btex = btex; CIB.bstr = bstr; CIB.subs = subs;
  /* filas de la tabla de verdad (orden binario, la primera variable es el bit más significativo) */
  CIB.filas = function (vs) { var n = vs.length, F = []; for (var m = 0; m < (1 << n); m++) { var env = {}; vs.forEach(function (v, k) { env[v] = (m >> (n - 1 - k)) & 1; }); F.push({ m: m, env: env }); } return F; };
  /* Tabla de verdad HTML: op.sub (columnas intermedias), op.marca (fila resaltada), op.vars */
  CIB.tablaVerdad = function (ast, op) {
    op = op || {}; var vs = op.vars || vars(ast), F = CIB.filas(vs), S = op.sub ? subs(ast).slice(0, -1) : [];
    var head = ['<span class="mx-nota">m</span>'].concat(vs).concat(S.map(function (s) { return X.M(btex(s)); })).concat([op.f ? op.f : X.M(btex(ast))]);
    var rows = F.map(function (r) { var f = ev(ast, r.env); return [{ v: r.m, c: 'tv-m' }].concat(vs.map(function (v) { return { v: r.env[v], c: 'tv-' + r.env[v] }; })).concat(S.map(function (s) { var x = ev(s, r.env); return { v: x, c: 'tv-' + x + ' tv-sub' }; })).concat([{ v: f, c: 'tv-f tv-' + f + (op.marca === r.m ? ' mx-on' : '') }]); });
    return X.htable(head, rows, 'tabla-eq tabla-mx tabla-verdad');
  };
  CIB.minterminos = function (ast, vs) { vs = vs || vars(ast); return CIB.filas(vs).filter(function (r) { return ev(ast, r.env); }).map(function (r) { return r.m; }); };
  /* término producto (mintérmino) en TeX: 1 → variable, 0 → negada */
  CIB.minTex = function (m, vs) { var n = vs.length; return vs.map(function (v, k) { return ((m >> (n - 1 - k)) & 1) ? v : '\\overline{' + v + '}'; }).join(''); };
  CIB.sopTex = function (mins, vs) { return mins.length ? mins.map(function (m) { return CIB.minTex(m, vs); }).join(' + ') : '0'; };
  CIB.sumaM = function (mins) { return '\\sum m(' + mins.join(',') + ')'; };

  /* ---------- Quine-McCluskey (n ≤ 4): implicantes primos y cobertura mínima ---------- */
  function bits(x) { var c = 0; while (x) { c += x & 1; x >>= 1; } return c; }
  CIB.qm = function (n, mins, dcs) {
    dcs = dcs || []; var todos = mins.concat(dcs), full = (1 << n) - 1;
    if (!mins.length) return { primos: [], sol: [] };
    if (mins.length + dcs.length === (1 << n)) return { primos: [{ v: 0, d: full }], sol: [{ v: 0, d: full }] };
    var cur = todos.map(function (m) { return { v: m, d: 0 }; }), primos = [];
    while (cur.length) {
      var usado = cur.map(function () { return false; }), sig = [], vistos = {};
      for (var i = 0; i < cur.length; i++) for (var j = i + 1; j < cur.length; j++) {
        var a = cur[i], b = cur[j]; if (a.d !== b.d) continue; var x = a.v ^ b.v; if (bits(x) !== 1) continue;
        usado[i] = usado[j] = true; var nv = { v: a.v & ~x, d: a.d | x }, k = nv.v + '/' + nv.d; if (!vistos[k]) { vistos[k] = 1; sig.push(nv); }
      }
      cur.forEach(function (c, i2) { if (!usado[i2] && !primos.some(function (p) { return p.v === c.v && p.d === c.d; })) primos.push(c); });
      cur = sig;
    }
    function cubre(p, m) { return (m & ~p.d) === p.v; }
    function lits(p) { return n - bits(p.d); }
    /* búsqueda exhaustiva de la cobertura con menos términos y, en empate, menos literales */
    var mejor = null, P = primos.length;
    if (P <= 18) {
      for (var mask = 1; mask < (1 << P); mask++) {
        var sel = []; for (var q = 0; q < P; q++) if (mask & (1 << q)) sel.push(primos[q]);
        if (mejor && sel.length > mejor.length) continue;
        if (!mins.every(function (m) { return sel.some(function (p) { return cubre(p, m); }); })) continue;
        var L = sel.reduce(function (s, p) { return s + lits(p); }, 0);
        if (!mejor || sel.length < mejor.length || (sel.length === mejor.length && L < mejor.L)) { mejor = sel; mejor.L = L; }
      }
    } else mejor = primos;
    return { primos: primos, sol: mejor || [] };
  };
  CIB.impTex = function (p, vs) { var n = vs.length, t = ''; vs.forEach(function (v, k) { var bit = 1 << (n - 1 - k); if (p.d & bit) return; t += (p.v & bit) ? v : '\\overline{' + v + '}'; }); return t || '1'; };
  CIB.impStr = function (p, vs) { var n = vs.length, t = []; vs.forEach(function (v, k) { var bit = 1 << (n - 1 - k); if (p.d & bit) return; t.push((p.v & bit) ? v : v + "'"); }); return t.join('') || '1'; };
  CIB.solTex = function (sol, vs) { return sol.length ? sol.map(function (p) { return CIB.impTex(p, vs); }).join(' + ') : '0'; };
  CIB.cubre = function (p, m) { return (m & ~p.d) === p.v; };

  /* ---------- Mapa de Karnaugh (2, 3 o 4 variables) con orden Gray ---------- */
  var GRAY = { 1: [0, 1], 2: [0, 1, 3, 2] };
  var GCOL = ['#C62828', '#1565C0', '#2E7D32', '#EF6C00', '#6A1B9A', '#00838F', '#AD1457', '#4E342E'];
  CIB.GCOL = GCOL;
  /* disposición: filas = primeras variables, columnas = últimas */
  CIB.kmapDisp = function (n) { var fr = n === 2 ? 1 : n === 3 ? 1 : 2, fc = n - fr; return { fr: fr, fc: fc, rows: GRAY[fr], cols: GRAY[fc] }; };
  CIB.kmapHTML = function (n, vals, vs, grupos, op) {
    op = op || {}; var D = CIB.kmapDisp(n), rv = vs.slice(0, D.fr).join(''), cv = vs.slice(D.fr).join('');
    var lab = function (x, k) { return pad(x.toString(2), k); };
    var h = '<div class="tabla-wrap"><table class="kmap' + (op.editable ? ' kmap--edit' : '') + '" aria-label="Mapa de Karnaugh de ' + n + ' variables"><thead><tr><th class="kmap__esq"><span>' + rv + '</span>\\<span>' + cv + '</span></th>' + D.cols.map(function (c) { return '<th>' + lab(c, D.fc) + '</th>'; }).join('') + '</tr></thead><tbody>';
    D.rows.forEach(function (r) {
      h += '<tr><th>' + lab(r, D.fr) + '</th>';
      D.cols.forEach(function (c) {
        var m = (r << D.fc) | c, v = vals[m], gs = (grupos || []).map(function (p, gi) { return CIB.cubre(p, m) ? gi : -1; }).filter(function (g) { return g >= 0; });
        h += '<td class="kmap__c kmap--' + (v === 'X' ? 'x' : v) + '" data-m="' + m + '"' + (op.editable ? ' tabindex="0" role="button" aria-label="Celda m' + m + ', valor ' + v + '"' : '') + '><span class="kmap__v">' + v + '</span><small class="kmap__m">m' + m + '</small>' +
          (gs.length ? '<span class="kmap__gs">' + gs.map(function (g) { return '<i style="--gc:' + GCOL[g % GCOL.length] + '"></i>'; }).join('') + '</span>' : '') + '</td>';
      });
      h += '</tr>';
    });
    return h + '</tbody></table></div>';
  };

  /* =====================================================================
     6. COMPUERTAS Y CIRCUITOS (SVG)
     ===================================================================== */
  /* Paleta común (css/main.css): NAND, NOR y XNOR llevan el color de su operación y la burbuja de negación, el de NOT */
  CIB.OPCOL = { AND: '#0E7490', OR: '#A8327A', NOT: '#C0392B', XOR: '#8A5A00' };
  CIB.opcol = function (t) { return CIB.OPCOL[t.replace(/^N(?=AND|OR)/, '').replace('XNOR', 'XOR')]; };
  /* dibuja una compuerta con salida en (x, y); ancho 56, alto 40 */
  CIB.compuerta = function (g, tipo, x, y, on) {
    var w = 56, h = 40, x0 = x - w, y0 = y - h / 2, stroke = CIB.opcol(tipo), fill = on ? '#E8F6EF' : '#FFFFFF', p;
    var base = tipo.replace(/^N(?=AND|OR)/, '').replace('XNOR', 'XOR'), neg = /^(NAND|NOR|XNOR|NOT)$/.test(tipo), xs = neg ? x - 8 : x;
    if (base === 'AND') p = 'M' + x0 + ' ' + y0 + ' H' + (xs - h / 2) + ' A' + h / 2 + ' ' + h / 2 + ' 0 0 1 ' + (xs - h / 2) + ' ' + (y0 + h) + ' H' + x0 + ' Z';
    else if (base === 'OR' || base === 'XOR') p = 'M' + x0 + ' ' + y0 + ' Q' + (x0 + 14) + ' ' + y + ' ' + x0 + ' ' + (y0 + h) + ' Q' + (xs - 18) + ' ' + (y0 + h) + ' ' + xs + ' ' + y + ' Q' + (xs - 18) + ' ' + y0 + ' ' + x0 + ' ' + y0 + ' Z';
    else p = 'M' + x0 + ' ' + y0 + ' L' + xs + ' ' + y + ' L' + x0 + ' ' + (y0 + h) + ' Z';
    el('path', { d: p, fill: fill, stroke: stroke, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, g);
    if (base === 'XOR') el('path', { d: 'M' + (x0 - 7) + ' ' + y0 + ' Q' + (x0 + 7) + ' ' + y + ' ' + (x0 - 7) + ' ' + (y0 + h), fill: 'none', stroke: stroke, 'stroke-width': 2.5 }, g);
    if (neg) el('circle', { cx: x - 4, cy: y, r: 4, fill: '#fff', stroke: CIB.OPCOL.NOT, 'stroke-width': 2.2 }, g);
    return { x0: x0, y0: y0, w: w, h: h };
  };
  /* Circuito a partir del árbol de la expresión: entradas a la izquierda, salida (LED) a la derecha */
  CIB.circuito = function (svg, ast, env, op) {
    op = op || {}; X.clear(svg);
    /* aplana cadenas del mismo operador (AND/OR de varias entradas) */
    function flat(n) { if (n.t === 'xor') return { t: 'xor', h: [flat(n.a), flat(n.b)], src: n };
      if (n.t === 'and' || n.t === 'or') { var hs = []; (function f(m) { if (m.t === n.t) { f(m.a); f(m.b); } else hs.push(flat(m)); })(n); return { t: n.t, h: hs, src: n }; } if (n.t === 'not') return { t: 'not', h: [flat(n.a)], src: n }; return { t: n.t, n: n.n, v: n.v, src: n }; }
    var T = flat(ast), hojas = [], prof = 0;
    (function lay(n, d) { prof = Math.max(prof, d); n.d = d; if (n.h) n.h.forEach(function (c) { lay(c, d + 1); }); else hojas.push(n); })(T, 0);
    var GAP = 46, colW = 92, W = 90 + (prof + 1) * colW + 70, H = Math.max(120, hojas.length * GAP + 30);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    hojas.forEach(function (n, i) { n.y = 25 + i * GAP + GAP / 2 - 8; });
    (function posY(n) { if (n.h) { n.h.forEach(posY); n.y = n.h.reduce(function (s, c) { return s + c.y; }, 0) / n.h.length; } })(T);
    var xOf = function (d) { return W - 70 - d * colW; }, gW = el('g', {}, svg), gG = el('g', {}, svg);
    function val(n) { return ev(n.src, env); }
    function wire(x1, y1, x2, y2, on) { var mx = x2 - 14; el('path', { d: 'M' + x1 + ' ' + y1 + ' H' + mx + ' V' + y2 + ' H' + x2, fill: 'none', stroke: on ? '#2E7D32' : '#94A3B8', 'stroke-width': on ? 3.2 : 2.4, class: on ? 'cable cable--on' : 'cable' }, gW); }
    (function draw(n) {
      var x = xOf(n.d), on = val(n);
      if (!n.h) { /* entrada */
        var lx = 46; el('rect', { x: 8, y: n.y - 13, width: 40, height: 26, rx: 7, fill: on ? '#FFF3C4' : '#F1F5F9', stroke: on ? '#C9A227' : '#94A3B8', 'stroke-width': 2 }, gG);
        el('text', { x: 28, y: n.y + 5, 'text-anchor': 'middle', class: 'circ-lbl', text: n.t === 'c' ? String(n.v) : n.n + '=' + on }, gG);
        n.xo = lx + 2; return;
      }
      var tipo = n.t === 'not' ? 'NOT' : n.t.toUpperCase(), g = el('g', { class: 'circ-gate' }, gG);
      var cajaH = Math.max(40, (n.h.length - 1) * 16 + 24);
      CIB.compuerta(g, tipo, x, n.y, on);
      if (cajaH > 40) g.setAttribute('transform', 'translate(0 ' + 0 + ')');
      n.xo = x;
      n.h.forEach(function (c, k) {
        draw(c); var yin = n.h.length === 1 ? n.y : n.y - 12 + (24 * k) / (n.h.length - 1);
        wire(c.xo, c.y, x - 56 + (tipo === 'OR' || tipo === 'XOR' ? 6 : 0), yin, val(c));
      });
      el('text', { x: x - 30, y: n.y - 24, 'text-anchor': 'middle', class: 'circ-tipo', style: 'fill:' + CIB.opcol(tipo), text: tipo }, gG);
    })(T);
    var on = val(T), xr = xOf(0);
    el('path', { d: 'M' + xr + ' ' + T.y + ' H' + (W - 38), fill: 'none', stroke: on ? '#2E7D32' : '#94A3B8', 'stroke-width': 3 }, gW);
    el('circle', { cx: W - 24, cy: T.y, r: 14, fill: on ? '#FFD54F' : '#E2E8F0', stroke: on ? '#C9A227' : '#94A3B8', 'stroke-width': 3, class: on ? 'led led--on' : 'led' }, gG);
    el('text', { x: W - 24, y: T.y + 34, 'text-anchor': 'middle', class: 'circ-lbl', text: (op.salida || 'F') + '=' + on }, gG);
    return on;
  };

  /* =====================================================================
     7. DIAGRAMAS: sistema (entrada → proceso → salida, ambiente, retroalimentación)
     ===================================================================== */
  CIB.sistemaSVG = function (svg, s) {
    X.clear(svg); svg.setAttribute('viewBox', '0 0 640 300');
    var defs = el('defs', {}, svg), mk = el('marker', { id: 'fl-' + (s.id || 'x'), viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
    el('path', { d: 'M0 0 L10 5 L0 10 z', fill: '#475569' }, mk);
    var M = 'url(#fl-' + (s.id || 'x') + ')';
    el('rect', { x: 6, y: 6, width: 628, height: 288, rx: 22, fill: '#F3E8FF', stroke: '#C39BD3', 'stroke-width': 2, 'stroke-dasharray': '8 6' }, svg);
    el('text', { x: 22, y: 30, class: 'sis-amb', text: 'Ambiente: ' + (s.ambiente || '') }, svg);
    el('rect', { x: 230, y: 92, width: 180, height: 96, rx: 14, fill: '#fff', stroke: '#7B3FA0', 'stroke-width': 3 }, svg);
    el('text', { x: 320, y: 125, 'text-anchor': 'middle', class: 'sis-tit', text: 'Proceso' }, svg);
    wrap(svg, s.proceso || '', 320, 146, 24, 'sis-txt');
    (s.entradas || []).slice(0, 3).forEach(function (t, i, a) { var y = 140 + (i - (a.length - 1) / 2) * 34; el('line', { x1: 40, y1: y, x2: 228, y2: y, stroke: '#475569', 'stroke-width': 2.5, 'marker-end': M, class: 'flujo' }, svg); el('text', { x: 44, y: y - 7, class: 'sis-txt', text: t }, svg); });
    (s.salidas || []).slice(0, 3).forEach(function (t, i, a) { var y = 140 + (i - (a.length - 1) / 2) * 34; el('line', { x1: 412, y1: y, x2: 600, y2: y, stroke: '#475569', 'stroke-width': 2.5, 'marker-end': M, class: 'flujo' }, svg); el('text', { x: 596, y: y - 7, 'text-anchor': 'end', class: 'sis-txt', text: t }, svg); });
    el('text', { x: 40, y: 72, class: 'sis-et', text: 'ENTRADAS' }, svg); el('text', { x: 600, y: 72, 'text-anchor': 'end', class: 'sis-et', text: 'SALIDAS' }, svg);
    if (s.retro) {
      el('path', { d: 'M520 160 V250 H120 V164', fill: 'none', stroke: '#C62828', 'stroke-width': 2.5, 'stroke-dasharray': '7 5', 'marker-end': M, class: 'flujo flujo--retro' }, svg);
      el('text', { x: 320, y: 272, 'text-anchor': 'middle', class: 'sis-retro', text: 'Retroalimentación: ' + s.retro }, svg);
    }
  };
  function wrap(svg, txt, x, y, max, cls) { var ws = String(txt).split(' '), ln = '', k = 0; ws.forEach(function (w) { if ((ln + ' ' + w).trim().length > max) { el('text', { x: x, y: y + k * 16, 'text-anchor': 'middle', class: cls, text: ln.trim() }, svg); k++; ln = w; } else ln += ' ' + w; }); if (ln.trim()) el('text', { x: x, y: y + k * 16, 'text-anchor': 'middle', class: cls, text: ln.trim() }, svg); }
  CIB.wrap = wrap;

  /* =====================================================================
     8. DIAGRAMA DE FLUJO (ISO 5807 simplificado): ini, fin, pro, ent, sal, dec{si,no}, mientras{cuerpo}, repetir{cuerpo, vuelve}
        Cada nodo puede llevar id para resaltarlo durante la prueba de escritorio.
     ===================================================================== */
  var FW = 170, FH = 42, FG = 26;
  function medir(L) {
    var w = FW, h = 0;
    L.forEach(function (n) {
      var m;
      if (n.t === 'dec') { var a = medir(n.si || []), b = medir(n.no || []); m = { w: Math.max(FW, a.w + b.w + 40), h: 56 + FG + Math.max(a.h, b.h) + FG }; n._a = a; n._b = b; }
      else if (n.t === 'mientras') { var c = medir(n.cuerpo || []); m = { w: c.w + 90, h: 56 + FG + c.h + FG + 10 }; n._c = c; }
      else if (n.t === 'repetir') { var r = medir(n.cuerpo || []); m = { w: Math.max(r.w, FW) + 90, h: 10 + r.h + FG + 56 + FG }; n._c = r; }
      else m = { w: FW, h: FH };
      n._m = m; w = Math.max(w, m.w); h += m.h + FG;
    });
    return { w: w, h: Math.max(0, h - FG) };
  }
  function flecha(g, d, M, cls) { el('path', { d: d, fill: 'none', stroke: '#475569', 'stroke-width': 2, 'marker-end': M, class: cls || '' }, g); }
  function caja(g, n, cx, y) {
    var t = n.t, gg = el('g', { class: 'fl-n', 'data-id': n.id || '' }, g), x = cx - FW / 2, s = { fill: '#fff', stroke: '#7B3FA0', 'stroke-width': 2.2 };
    if (t === 'ini' || t === 'fin') el('rect', Object.assign({ x: x + 20, y: y, width: FW - 40, height: FH, rx: FH / 2 }, s, { fill: '#F3E8FF' }), gg);
    else if (t === 'ent' || t === 'sal') el('path', Object.assign({ d: 'M' + (x + 14) + ' ' + y + ' H' + (x + FW) + ' L' + (x + FW - 14) + ' ' + (y + FH) + ' H' + x + ' Z' }, s, { fill: t === 'ent' ? '#E8F1FA' : '#E8F6EF' }), gg);
    else el('rect', Object.assign({ x: x, y: y, width: FW, height: FH, rx: 4 }, s), gg);
    var txt = n.x || (t === 'ini' ? 'Inicio' : t === 'fin' ? 'Fin' : '');
    el('text', { x: cx, y: y + FH / 2 + 5, 'text-anchor': 'middle', class: 'fl-txt', text: txt.length > 24 ? txt.slice(0, 23) + '…' : txt }, gg).appendChild(document.createElementNS(NS, 'title')).textContent = txt;
  }
  function rombo(g, n, cx, y) {
    var gg = el('g', { class: 'fl-n', 'data-id': n.id || '' }, g), w = FW, h = 56;
    el('path', { d: 'M' + cx + ' ' + y + ' L' + (cx + w / 2) + ' ' + (y + h / 2) + ' L' + cx + ' ' + (y + h) + ' L' + (cx - w / 2) + ' ' + (y + h / 2) + ' Z', fill: '#FDF6E3', stroke: '#B7791F', 'stroke-width': 2.2 }, gg);
    var txt = n.x || ''; el('text', { x: cx, y: y + h / 2 + 5, 'text-anchor': 'middle', class: 'fl-txt', text: txt.length > 20 ? txt.slice(0, 19) + '…' : txt }, gg).appendChild(document.createElementNS(NS, 'title')).textContent = txt;
  }
  function dibLista(g, L, cx, y, M) {
    L.forEach(function (n, i) {
      if (i > 0) { flecha(g, 'M' + cx + ' ' + (y - FG) + ' V' + (y - 2), M); }
      if (n.t === 'dec') {
        rombo(g, n, cx, y); var a = n._a, b = n._b, xl = cx - (n._m.w / 2) + a.w / 2, xr = cx + (n._m.w / 2) - b.w / 2, yb = y + 56 + FG, yj = yb + Math.max(a.h, b.h) + FG / 2;
        if (!(n.si || []).length) xl = cx - FW / 2 - 10; if (!(n.no || []).length) xr = cx + FW / 2 + 10;
        el('text', { x: cx - FW / 2 - 4, y: y + 22, 'text-anchor': 'end', class: 'fl-si', text: 'Sí' }, g); el('text', { x: cx + FW / 2 + 4, y: y + 22, class: 'fl-no', text: 'No' }, g);
        flecha(g, 'M' + (cx - FW / 2) + ' ' + (y + 28) + ' H' + xl + ' V' + (yb - 2), (n.si || []).length ? M : '');
        flecha(g, 'M' + (cx + FW / 2) + ' ' + (y + 28) + ' H' + xr + ' V' + (yb - 2), (n.no || []).length ? M : '');
        var ya = dibLista(g, n.si || [], xl, yb, M), yb2 = dibLista(g, n.no || [], xr, yb, M);
        flecha(g, 'M' + xl + ' ' + ((n.si || []).length ? ya : yb - 2) + ' V' + yj + ' H' + cx);
        flecha(g, 'M' + xr + ' ' + ((n.no || []).length ? yb2 : yb - 2) + ' V' + yj + ' H' + cx);
        el('circle', { cx: cx, cy: yj, r: 4, fill: '#475569' }, g);
        flecha(g, 'M' + cx + ' ' + yj + ' V' + (y + n._m.h));
        y += n._m.h + FG;
      } else if (n.t === 'mientras') {
        rombo(g, n, cx, y); var yc = y + 56 + FG, c = n._c, yf = dibLista(g, n.cuerpo || [], cx, yc, M), xL = cx - c.w / 2 - 22, xR = cx + Math.max(c.w / 2, FW / 2) + 26, yfin = y + n._m.h;
        flecha(g, 'M' + cx + ' ' + (y + 56) + ' V' + (yc - 2), M); el('text', { x: cx + 6, y: y + 56 + 16, class: 'fl-si', text: 'Sí' }, g);
        flecha(g, 'M' + cx + ' ' + yf + ' V' + (yf + 10) + ' H' + xL + ' V' + (y + 28) + ' H' + (cx - FW / 2 - 2), M, 'fl-ciclo');
        flecha(g, 'M' + (cx + FW / 2) + ' ' + (y + 28) + ' H' + xR + ' V' + (yfin - 6) + ' H' + cx);
        el('text', { x: cx + FW / 2 + 4, y: y + 22, class: 'fl-no', text: 'No' }, g);
        flecha(g, 'M' + cx + ' ' + (yfin - 6) + ' V' + yfin);
        y = yfin + FG;
      } else if (n.t === 'repetir') {
        /* G25 (2026-12-29): ciclo con la condición al final (Repetir … Hasta Que, do … while): el cuerpo va primero y
           el rombo después; la salida «Sí» (n.vuelve, por omisión «Sí») regresa al inicio del cuerpo */
        var c2 = n._c, y0 = y + 10, yF = dibLista(g, n.cuerpo || [], cx, y0, M), yd = yF + FG, xL2 = cx - Math.max(c2.w, FW) / 2 - 22, vu = n.vuelve || 'Sí', sa = vu === 'Sí' ? 'No' : 'Sí';
        el('circle', { cx: cx, cy: y + 4, r: 4, fill: '#475569' }, g); flecha(g, 'M' + cx + ' ' + (y + 4) + ' V' + (y0 - 2), M);
        flecha(g, 'M' + cx + ' ' + yF + ' V' + (yd - 2), M);
        rombo(g, n, cx, yd);
        flecha(g, 'M' + (cx - FW / 2) + ' ' + (yd + 28) + ' H' + xL2 + ' V' + (y + 4) + ' H' + (cx - 4), M, 'fl-ciclo');
        el('text', { x: cx - FW / 2 - 4, y: yd + 22, 'text-anchor': 'end', class: vu === 'Sí' ? 'fl-si' : 'fl-no', text: vu }, g);
        el('text', { x: cx + 6, y: yd + 56 + 16, class: sa === 'Sí' ? 'fl-si' : 'fl-no', text: sa }, g);
        flecha(g, 'M' + cx + ' ' + (yd + 56) + ' V' + (y + n._m.h));
        y += n._m.h + FG;
      } else { caja(g, n, cx, y); y += FH + FG; }
    });
    return y - FG;
  }
  CIB.flujo = function (svg, L) {
    X.clear(svg); var m = medir(L), W = m.w + 120, H = m.h + 24;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var id = 'ff' + Math.random().toString(36).slice(2, 7), defs = el('defs', {}, svg), mk = el('marker', { id: id, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, defs);
    el('path', { d: 'M0 0 L10 5 L0 10 z', fill: '#475569' }, mk);
    dibLista(el('g', {}, svg), L, W / 2, 12, 'url(#' + id + ')');
  };
  CIB.flujoMarca = function (svg, id) { $$('.fl-n', svg).forEach(function (g) { g.classList.toggle('fl-on', !!id && g.getAttribute('data-id') === id); }); };

  /* =====================================================================
     9. UML (diagrama de clases y de objetos)
     ===================================================================== */
  CIB.uml = function (svg, clases, rels, op) {
    op = op || {}; X.clear(svg);
    var id = 'um' + Math.random().toString(36).slice(2, 7), defs = el('defs', {}, svg);
    var tri = el('marker', { id: id + 't', viewBox: '0 0 12 12', refX: 11, refY: 6, markerWidth: 12, markerHeight: 12, orient: 'auto' }, defs); el('path', { d: 'M0 0 L12 6 L0 12 z', fill: '#fff', stroke: '#334155', 'stroke-width': 1.5 }, tri);
    var fl = el('marker', { id: id + 'f', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 8, markerHeight: 8, orient: 'auto' }, defs); el('path', { d: 'M0 0 L10 5 L0 10', fill: 'none', stroke: '#334155', 'stroke-width': 1.6 }, fl);
    var dia = el('marker', { id: id + 'd', viewBox: '0 0 14 10', refX: 1, refY: 5, markerWidth: 14, markerHeight: 10, orient: 'auto' }, defs); el('path', { d: 'M1 5 L7 1 L13 5 L7 9 z', fill: '#334155' }, dia); var dia2 = el('marker', { id: id + 'h', viewBox: '0 0 14 10', refX: 1, refY: 5, markerWidth: 14, markerHeight: 10, orient: 'auto' }, defs); el('path', { d: 'M1 5 L7 1 L13 5 L7 9 z', fill: '#fff', stroke: '#334155', 'stroke-width': 1.4 }, dia2);
    var cajas = {}, maxX = 0, maxY = 0;
    clases.forEach(function (c) {
      var lines = [c.nombre].concat(c.atributos || [], c.metodos || []), w = c.w || Math.max(130, 16 + 7.3 * Math.max.apply(null, lines.map(function (l) { return l.length; }))), lh = 18;
      var h1 = 30 + (c.estereotipo ? 14 : 0), h2 = Math.max(10, (c.atributos || []).length * lh + 8), h3 = c.objeto ? 0 : Math.max(10, (c.metodos || []).length * lh + 8), H = h1 + h2 + h3;
      var g = el('g', { class: 'uml-c' + (c.objeto ? ' uml-o' : ''), 'data-c': c.nombre }, svg);
      el('rect', { x: c.x, y: c.y, width: w, height: H, rx: c.objeto ? 10 : 3, fill: c.objeto ? '#E8F6EF' : '#fff', stroke: '#334155', 'stroke-width': 1.8 }, g);
      el('rect', { x: c.x, y: c.y, width: w, height: h1, rx: c.objeto ? 10 : 3, fill: c.objeto ? '#C8EBD5' : '#F3E8FF', stroke: '#334155', 'stroke-width': 1.8 }, g);
      if (c.estereotipo) el('text', { x: c.x + w / 2, y: c.y + 13, 'text-anchor': 'middle', class: 'uml-est', text: '«' + c.estereotipo + '»' }, g);
      var tn = el('text', { x: c.x + w / 2, y: c.y + h1 - 10, 'text-anchor': 'middle', class: 'uml-nom' + (c.abstracta ? ' uml-abs' : ''), text: c.nombre }, g);
      if (c.objeto) tn.setAttribute('text-decoration', 'underline');
      tn.setAttribute('data-pop', c.objeto ? 'obj' : c.abstracta ? 'clsabs' : 'cls');
      el('rect', { x: c.x, y: c.y + h1, width: w, height: h2, fill: 'transparent', class: 'uml-zona', 'data-pop': c.objeto ? 'zobj' : 'zat' }, g);
      if (!c.objeto) el('rect', { x: c.x, y: c.y + h1 + h2, width: w, height: h3, fill: 'transparent', class: 'uml-zona', 'data-pop': 'zme' }, g);
      (c.atributos || []).forEach(function (a, i) { umlLinea(el('text', { x: c.x + 8, y: c.y + h1 + 16 + i * lh, class: 'uml-txt' }, g), a, c.objeto ? 'v' : 'a', c.nombre); });
      if (!c.objeto) { el('line', { x1: c.x, y1: c.y + h1 + h2, x2: c.x + w, y2: c.y + h1 + h2, stroke: '#334155', 'stroke-width': 1.5 }, g); (c.metodos || []).forEach(function (m, i) { var st = /^\s*\S*\s*static|_$/.test(m); umlLinea(el('text', { x: c.x + 8, y: c.y + h1 + h2 + 16 + i * lh, class: 'uml-txt' + (st ? ' uml-static' : '') }, g), m.replace(/_$/, ''), 'm', c.nombre, st); }); }
      cajas[c.nombre] = { x: c.x, y: c.y, w: w, h: H }; maxX = Math.max(maxX, c.x + w); maxY = Math.max(maxY, c.y + H);
    });
    (rels || []).forEach(function (r) {
      var a = cajas[r.de], b = cajas[r.a]; if (!a || !b) return;
      var ax = a.x + a.w / 2, ay = a.y + a.h / 2, bx = b.x + b.w / 2, by = b.y + b.h / 2, p1, p2;
      if (Math.abs(ay - by) > Math.abs(ax - bx)) { p1 = [ax, ay < by ? a.y + a.h : a.y]; p2 = [bx, ay < by ? b.y : b.y + b.h]; } else { p1 = [ax < bx ? a.x + a.w : a.x, ay]; p2 = [ax < bx ? b.x : b.x + b.w, by]; }
      var at = { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: '#334155', 'stroke-width': 1.8, class: 'uml-rel' };
      if (r.tipo === 'hereda' || r.tipo === 'implementa') at['marker-end'] = 'url(#' + id + 't)';
      if (r.tipo === 'usa' || r.tipo === 'asocia' || r.tipo === 'instancia') at['marker-end'] = 'url(#' + id + 'f)';
      if (r.tipo === 'compone') at['marker-start'] = 'url(#' + id + 'd)'; if (r.tipo === 'agrega') at['marker-start'] = 'url(#' + id + 'h)';
      if (r.tipo === 'usa' || r.tipo === 'implementa' || r.tipo === 'instancia') at['stroke-dasharray'] = '6 4';
      at['data-pop'] = 'r-' + r.tipo; el('line', at, svg); el('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: 'transparent', 'stroke-width': 14, class: 'uml-hit', 'data-pop': 'r-' + r.tipo }, svg);
      if (r.et) el('text', { x: (p1[0] + p2[0]) / 2 + 6, y: (p1[1] + p2[1]) / 2 - 6, class: 'uml-et', text: r.et }, svg);
    });
    if (!op.vb) svg.setAttribute('viewBox', '0 0 ' + (maxX + 20) + ' ' + (maxY + 20));
    if (op.pop !== false) umlPops(svg);
    return cajas;
  };

  /* Popovers del diagrama UML (punto 72, REGLA «Diagrama UML con popovers»): cada símbolo,
     nombre, parámetro y tipo es un tspan con data-pop; al pasar el cursor, enfocar o tocar
     se explica qué significa. */
  var UML_VIS = { '+': ['+ público (public)', 'Se puede usar desde cualquier otra clase.'], '-': ['− privado (private)', 'Solo se usa dentro de la propia clase: es el encapsulamiento.'], '#': ['# protegido (protected)', 'Lo usan la clase, sus subclases y las clases del mismo paquete.'], '~': ['~ de paquete (sin modificador)', 'Lo usan solo las clases del mismo paquete.'] };
  var UML_POP = {
    cls: ['Nombre de la clase', 'Compartimento superior. Sustantivo en singular que empieza con mayúscula (Rectangulo, Alumno). En Java: <code>public class Nombre</code>.'],
    clsabs: ['Clase abstracta (nombre en cursiva)', 'No se pueden crear objetos de ella con <code>new</code>; sirve como molde para sus subclases. En Java: <code>abstract class</code>.'],
    obj: ['Objeto (nombre subrayado)', '<code>objeto : Clase</code>: una instancia concreta creada con <code>new</code>. En UML los objetos se subrayan.'],
    zat: ['Compartimento de atributos', 'Los datos que guarda cada objeto, con el formato <code>visibilidad nombre: Tipo</code>.'],
    zme: ['Compartimento de métodos', 'Lo que la clase sabe hacer, con el formato <code>visibilidad nombre(parámetros): TipoDeRetorno</code>.'],
    zobj: ['Valores del objeto', 'El estado de esta instancia: cada atributo con el valor que tiene en este momento.'],
    'r-hereda': ['Herencia (generalización)', 'Línea continua con triángulo hueco que apunta a la superclase. Se lee «es un». En Java: <code>extends</code>.'],
    'r-implementa': ['Implementación (realización)', 'Línea punteada con triángulo hueco hacia la interfaz. En Java: <code>implements</code>.'],
    'r-usa': ['Uso (dependencia)', 'Flecha punteada abierta: una clase usa a otra temporalmente, por ejemplo como parámetro.'],
    'r-asocia': ['Asociación', 'Línea continua: una clase conoce a otra y la guarda como atributo.'],
    'r-instancia': ['Instancia de', 'Flecha punteada del objeto a su clase: el objeto fue creado con <code>new Clase(…)</code>.'],
    'r-compone': ['Composición', 'Rombo relleno del lado del todo: las partes no existen sin el todo.'],
    'r-agrega': ['Agregación', 'Rombo hueco del lado del todo: las partes pueden existir sin el todo.']
  };
  function umlTs(t, txt, k, d) { var s = el('tspan', { 'data-pop': k, text: txt }, t); if (d) s.setAttribute('data-pd', d); return s; }
  function umlLinea(t, s, tipo, clase, st) {
    var m = /^\s*([+\-#~])?\s*(.*)$/.exec(s), vis = m[1], r = m[2], q;
    if (vis) umlTs(t, vis === '-' ? '−' : vis, 'vis', vis);
    if (tipo === 'v' && (q = /^(\w+)\s*=\s*(.*)$/.exec(r))) { umlTs(t, q[1], 'an', q[1]); umlTs(t, ' = ', 'igual'); umlTs(t, q[2], 'val', q[2]); return; }
    if (tipo === 'm' && (q = /^(?:static\s+)?([\wÁÉÍÓÚáéíóúñÑ]+)\s*\(([^)]*)\)\s*(?::\s*(.+))?$/.exec(r))) {
      var n = q[1], k = n === clase ? 'ctor' : /^(get|is)[A-Z]/.test(n) ? 'get' : /^set[A-Z]/.test(n) ? 'set' : n === 'main' ? 'main' : 'met';
      umlTs(t, n, k, n + (st ? '|s' : '')); umlTs(t, '(', 'par', q[2]);
      if (q[2].trim()) q[2].split(',').forEach(function (p, i) { if (i) umlTs(t, ', ', 'par', q[2]); umlTs(t, p.trim(), 'p1', p.trim()); });
      umlTs(t, ')', 'par', q[2]); if (q[3]) { umlTs(t, ': ', 'ret', q[3]); umlTs(t, q[3], 'ret', q[3]); }
      return;
    }
    if ((q = /^([\wÁÉÍÓÚáéíóúñÑ]+)\s*:\s*(.+)$/.exec(r))) { umlTs(t, q[1], tipo === 'm' ? 'met' : 'an', q[1]); umlTs(t, ': ', 'tipo', q[2]); umlTs(t, q[2], 'tipo', q[2]); return; }
    umlTs(t, r, tipo === 'm' ? 'met' : 'an', r);
  }
  function umlTexto(k, d) {
    var c = function (x) { return '<code>' + esc(x) + '</code>'; }, tp = function (x) { return { 'int': 'número entero', 'double': 'número con decimales', 'float': 'número con decimales', 'boolean': 'verdadero o falso', 'String': 'texto', 'char': 'un carácter', 'void': 'no devuelve nada', 'long': 'entero grande' }[String(x).replace(/\[\]$/, '')] || 'objeto de la clase ' + x; };
    if (k === 'vis') return UML_VIS[d];
    if (UML_POP[k]) return UML_POP[k];
    if (k === 'an') return ['Atributo ' + c(d), 'Dato que guarda cada objeto. En Java se declara dentro de la clase: modificador · tipo · nombre.'];
    if (k === 'tipo') return ['Tipo ' + c(d), 'Clase de dato que se guarda: ' + tp(d) + '. En UML va después de los dos puntos; en Java va antes del nombre.'];
    if (k === 'val') return ['Valor actual ' + c(d), 'Lo que vale el atributo en este objeto en este momento.'];
    if (k === 'igual') return ['Asignación del valor', 'En el diagrama de objetos cada atributo muestra su valor con =.'];
    var n = String(d).split('|')[0], st = /\|s$/.test(d) ? ' Está <b>subrayado</b>: es <code>static</code> (método de clase).' : '';
    if (k === 'ctor') return ['Constructor ' + c(n + '(…)'), 'Mismo nombre que la clase y sin tipo de retorno. Se ejecuta con <code>new</code> para inicializar el objeto.'];
    if (k === 'get') return ['Getter ' + c(n + '()'), 'Método de acceso: <b>devuelve</b> el valor de un atributo privado sin dejar que lo cambien.' + st];
    if (k === 'set') return ['Setter ' + c(n + '(…)'), 'Método modificador: <b>recibe</b> un valor nuevo, lo puede validar y lo guarda en el atributo privado.' + st];
    if (k === 'main') return ['Método ' + c('main'), 'Punto de entrada del programa: es lo primero que se ejecuta.' + st];
    if (k === 'met') return ['Método ' + c(n), 'Operación que la clase sabe hacer.' + st];
    if (k === 'par') return d.trim() ? ['Parámetros ( … )', 'Datos que recibe el método, cada uno como ' + c('nombre: Tipo') + ', separados por comas.'] : ['Paréntesis vacíos ( )', 'El método no recibe parámetros.'];
    if (k === 'p1') { var p = d.split(':'); return ['Parámetro ' + c(p[0].trim()), 'Dato que entra al método' + (p[1] ? ', de tipo ' + c(p[1].trim()) + ' (' + tp(p[1].trim()) + ')' : '') + '.']; }
    if (k === 'ret') return ['Tipo de retorno ' + c(d), d === 'void' ? 'void: el método hace algo pero no devuelve ningún valor.' : 'El método devuelve un valor de este tipo: ' + tp(d) + '.'];
    return null;
  }
  var umlPop = null, umlFijo = null;
  /* El globo se crea al preparar el diagrama (verificación 129): así el aria-describedby="uml-pop" de cada texto
     apunta a un elemento que ya existe, aunque todavía no se haya mostrado. */
  function umlCreaPop() { if (!umlPop) { umlPop = document.createElement('div'); umlPop.className = 'uml-pop'; umlPop.id = 'uml-pop'; umlPop.setAttribute('role', 'tooltip'); document.body.appendChild(umlPop); } return umlPop; }
  function umlMuestra(t, x, y) {
    var k = t.getAttribute('data-pop'), inf = umlTexto(k, t.getAttribute('data-pd') || '');
    if (!inf) return;
    umlCreaPop();
    umlPop.innerHTML = '<b>' + inf[0] + '</b><span>' + inf[1] + '</span>'; umlPop.classList.add('on');
    var svg = t.ownerSVGElement || t; $$('.uml-hl', svg).forEach(function (e) { e.classList.remove('uml-hl'); });
    var grupo = k === 'par' || k === 'ret' || k === 'tipo' ? [].filter.call(t.parentNode.children, function (e) { return e.getAttribute('data-pop') === k; }) : [t];
    grupo.forEach(function (e) { e.classList.add('uml-hl'); });
    /* G41: con la figura en 3D, el globo va donde se ve la pieza (js/3d/c3d-cib2.js) */
    var b = (CIB.umlPos && CIB.umlPos(t)) || t.getBoundingClientRect(), W = umlPop.offsetWidth, H = umlPop.offsetHeight, px = x == null ? b.left + b.width / 2 : x, py = b.top;
    var L = Math.max(8, Math.min(window.innerWidth - W - 8, px - W / 2)), T = py - H - 10; if (T < 8) T = b.bottom + 10;
    umlPop.style.left = (L + window.scrollX) + 'px'; umlPop.style.top = (T + window.scrollY) + 'px';
  }
  function umlOculta() { if (umlPop) umlPop.classList.remove('on'); $$('.uml-hl').forEach(function (e) { e.classList.remove('uml-hl'); }); umlFijo = null; }
  /* D13 punto 1 (decisión de Nekiz, 2026-12-31: «Botones bajo cada diagrama»): en celular, bajo cada diagrama UML,
     un botón de 44 px por renglón (nombre de la clase, atributo o método) que abre la misma explicación que el
     renglón al recorrerlo con Tab. css/main.css solo los muestra hasta 576 px: en la PC no cambia nada. */
  function umlLista(svg) {
    var fig = svg.closest('figure'), ref = fig || svg, sig = ref.nextElementSibling;
    var vieja = fig ? fig.querySelector('.uml-lista') : (sig && sig.classList.contains('uml-lista') ? sig : null);
    if (vieja) vieja.remove();
    var filas = $$('text.uml-nom, text.uml-txt', svg); if (!filas.length) return;
    var caja = document.createElement('div'); caja.className = 'uml-lista' + ($$('text.uml-txt', svg).length ? ' uml-lista--miembros' : ''); caja.setAttribute('role', 'group'); caja.setAttribute('aria-label', 'Elementos del diagrama: toca uno para ver qué significa');
    filas.forEach(function (t) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'uml-lista__b' + (t.classList.contains('uml-nom') ? ' uml-lista__b--c' : ''); b.textContent = t.textContent;
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var s = t.querySelector('[data-pop]:not([data-pop="vis"])'), obj = t.classList.contains('uml-nom') ? t : (s || t);
        if (umlFijo === obj) { umlOculta(); return; }
        umlMuestra(obj); umlFijo = obj;
        if (umlPop && umlPop.classList.contains('on')) { var r = b.getBoundingClientRect(), W = umlPop.offsetWidth, H = umlPop.offsetHeight, L = Math.max(8, Math.min(window.innerWidth - W - 8, r.left + r.width / 2 - W / 2)), T = r.top - H - 8; if (T < 8) T = r.bottom + 8; umlPop.style.left = (L + window.scrollX) + 'px'; umlPop.style.top = (T + window.scrollY) + 'px'; }
      });
      caja.appendChild(b);
    });
    if (fig) fig.appendChild(caja); else svg.parentNode.insertBefore(caja, svg.nextSibling);
  }
  function umlPops(svg) {
    umlCreaPop();
    svg.classList.add('uml-pops'); if (svg.getAttribute('role') === 'img') svg.setAttribute('role', 'group');
    $$('text.uml-txt, text.uml-nom', svg).forEach(function (t) { t.setAttribute('tabindex', '0'); t.setAttribute('aria-describedby', 'uml-pop'); t.setAttribute('aria-label', t.textContent); });
    umlLista(svg);
    if (svg.dataset.pops) return; svg.dataset.pops = '1';
    var obj = function (e) { var t = e.target; return t && t.closest ? t.closest('[data-pop]') : null; };
    svg.addEventListener('mouseover', function (e) { var t = obj(e); if (t && !umlFijo) umlMuestra(t); });
    svg.addEventListener('mouseleave', function () { if (!umlFijo) umlOculta(); });
    svg.addEventListener('click', function (e) { var t = obj(e); if (t) { umlFijo = t; umlMuestra(t); e.stopPropagation(); } });
    svg.addEventListener('focusin', function (e) { var t = e.target, s = t.querySelector && t.querySelector('[data-pop]:not([data-pop="vis"])'); umlMuestra(t.classList.contains('uml-nom') ? t : (s || t)); });
    svg.addEventListener('focusout', umlOculta);
    if (!umlPops.doc) { umlPops.doc = 1; document.addEventListener('click', function () { if (umlFijo) umlOculta(); }); document.addEventListener('keydown', function (e) { if (e.key === 'Escape') umlOculta(); }); window.addEventListener('scroll', function () { if (!umlFijo) umlOculta(); }, { passive: true }); }
    var fig = svg.closest('figure');
    if (fig && !fig.querySelector('.uml-ayuda')) { var p = document.createElement('figcaption'); p.className = 'uml-ayuda'; p.innerHTML = '<i class="bi bi-hand-index" aria-hidden="true"></i> Pasa el cursor, toca o recorre con <kbd>Tab</kbd> cada elemento del diagrama (− + # · nombres · parámetros · tipos · flechas) para ver qué significa.'; fig.appendChild(p); }
  }


  /* =====================================================================
     10. ARREGLOS Y MATRICES (HTML)
     ===================================================================== */
  CIB.arreglo = function (vals, op) {
    op = op || {}; return '<div class="arr" role="img" aria-label="Arreglo ' + esc(op.nombre || '') + ' con ' + vals.length + ' elementos">' + (op.nombre ? '<span class="arr__n">' + esc(op.nombre) + '</span>' : '') +
      vals.map(function (v, i) { return '<div class="arr__c' + (op.on === i ? ' on' : '') + (op.ok && op.ok.indexOf(i) >= 0 ? ' ok' : '') + '"><b>' + esc(fmtVal(v)) + '</b><small>[' + i + ']</small></div>'; }).join('') + '</div>';
  };
  CIB.matriz = function (m, op) {
    op = op || {}; return '<div class="tabla-wrap"><table class="matriz" aria-label="Matriz ' + esc(op.nombre || '') + '"><thead><tr><th></th>' + m[0].map(function (c, j) { return '<th>[' + j + ']</th>'; }).join('') + '</tr></thead><tbody>' +
      m.map(function (r, i) { return '<tr><th>[' + i + ']</th>' + r.map(function (v, j) { var on = op.f === i && op.c === j, fila = op.fila === i, col = op.col === j; return '<td class="' + (on ? 'on' : '') + (fila ? ' fila' : '') + (col ? ' colm' : '') + '">' + esc(fmtVal(v)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  };
  CIB.fmtVal = fmtVal;

  /* =====================================================================
     REGLA «Casillero» (puntos 81 a 83): animación de arreglos. Cada casilla es una caja con su índice;
     un número nuevo cae y «llena» la caja, un popover compara el valor anterior con el nuevo, el
     puntero i recorre las casillas y un sonido corto marca cada paso (se puede silenciar).
     ===================================================================== */
  var SND = { ctx: null };
  function sonOn() { try { return localStorage.getItem('cib-sonido') !== '0'; } catch (e) { return true; } }
  CIB.sonido = function (tipo) {
    if (!sonOn()) return;
    var ua = navigator.userActivation; if (ua && !ua.hasBeenActive) return; /* solo tras un clic o tecla */
    try {
      var A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      SND.ctx = SND.ctx || new A(); var c = SND.ctx; if (c.state === 'suspended') c.resume();
      var o = c.createOscillator(), g = c.createGain(), t = c.currentTime, f = { paso: 520, llena: 780, ok: 990, error: 180, crea: 660 }[tipo] || 520;
      o.type = tipo === 'error' ? 'sawtooth' : 'sine'; o.frequency.setValueAtTime(f, t); if (tipo === 'llena') o.frequency.exponentialRampToValueAtTime(f * 1.5, t + .09);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(tipo === 'error' ? .05 : .07, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + (tipo === 'error' ? .3 : .13));
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + .32);
    } catch (e) { /* sin audio */ }
  };
  CIB.sonidoBoton = function () {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'cas-son';
    var pinta = function () { var on = sonOn(); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.setAttribute('aria-label', on ? 'Sonido de paso activado: pulsa para silenciar' : 'Sonido de paso silenciado: pulsa para activarlo'); b.title = on ? 'Silenciar' : 'Activar sonido'; b.innerHTML = '<i class="bi ' + (on ? 'bi-volume-up-fill' : 'bi-volume-mute-fill') + '" aria-hidden="true"></i>'; };
    b.addEventListener('click', function () { try { localStorage.setItem('cib-sonido', sonOn() ? '0' : '1'); } catch (e) { /* sin almacenamiento */ } $$('.cas-son').forEach(function (x) { x.dispatchEvent(new Event('cas-son')); }); if (sonOn()) CIB.sonido('ok'); });
    b.addEventListener('cas-son', pinta); pinta(); return b;
  };
  function rmCas() { return (window.Util && Util.reduceMotion) || matchMedia('(prefers-reduced-motion: reduce)').matches; }
  /* cont: elemento; op: { nombre, titulo, acc: [{n, v}] acumuladores, boton: función para «Avanzar» } */
  CIB.casillero = function (cont, op) {
    op = op || {}; var self = { vals: [], ptr: null }, F = op.fmt || fmtVal, LEN = op.len || "length";
    cont.innerHTML = '<div class="cas"><div class="cas__cab"><span class="cas__tit"><code>' + esc(op.nombre || 'a') + '</code>' + (op.titulo ? ' ' + op.titulo : '') + '</span><span class="cas__len"></span><span class="cas__acc-btn"></span></div><div class="cas__fila" role="list" aria-label="Casillas del arreglo ' + esc(op.nombre || 'a') + '"></div><div class="cas__accs"></div><p class="cas__msg" aria-live="polite"></p></div>';
    var fila = $('.cas__fila', cont), len = $('.cas__len', cont), accs = $('.cas__accs', cont), msg = $('.cas__msg', cont), ab = $('.cas__acc-btn', cont);
    if (op.avanzar) { var b = document.createElement('button'); b.type = 'button'; b.className = 'btn-lab cas-av'; b.innerHTML = '<i class="bi bi-arrow-right-circle-fill" aria-hidden="true"></i> Avanzar'; b.setAttribute('aria-label', 'Avanzar un paso en el recorrido'); b.addEventListener('click', op.avanzar); ab.appendChild(b); self.btnAv = b; }
    ab.appendChild(CIB.sonidoBoton());
    function celda(v, i, cls) { return '<div class="cas__c ' + (cls || '') + '" role="listitem" data-i="' + i + '" aria-label="' + esc((op.nombre || 'a') + '[' + i + '] = ' + F(v)) + '"><span class="cas__agua" aria-hidden="true"></span><b class="cas__v">' + esc(v === undefined ? '' : F(v)) + '</b><span class="cas__i">[' + i + ']</span></div>'; }
    function pinta(cls) { fila.innerHTML = self.vals.map(function (v, i) { return celda(v, i, cls ? cls(i) : ''); }).join(''); len.textContent = LEN + ' = ' + self.vals.length; }
    self.msg = function (h) { msg.innerHTML = h || ''; };
    /* crea las casillas (una por una si anima) con sus valores iniciales */
    self.crear = function (vals, anima, desde) {
      self.vals = vals.slice(); self.ptr = null; pinta(function () { return anima && !rmCas() ? 'cas--nace' : ''; });
      if (anima && !rmCas()) $$('.cas__c', fila).forEach(function (c, i) { c.style.animationDelay = (i * 110) + 'ms'; setTimeout(function () { CIB.sonido('crea'); }, i * 110); });
      else if (anima) CIB.sonido('crea');
    };
    /* el número cae y llena la casilla i; popover con antes → ahora */
    self.llenar = function (i, v, anima, etq) {
      var antes = self.vals[i]; self.vals[i] = v; var c = fila.children[i]; if (!c) return;
      $('.cas__v', c).textContent = F(v); c.setAttribute('aria-label', (op.nombre || 'a') + '[' + i + '] = ' + F(v));
      c.classList.remove('cas--llena'); void c.offsetWidth; c.classList.add('cas--llena', 'cas--on');
      popover(c, (etq || ((op.nombre || 'a') + '[' + i + ']')) + ': <s>' + esc(antes === undefined ? '—' : F(antes)) + '</s> → <b>' + esc(F(v)) + '</b>');
      if (anima) CIB.sonido('llena');
    };
    /* el puntero i visita la casilla */
    self.visitar = function (i, anima) {
      $$('.cas__c', fila).forEach(function (c, k) { c.classList.toggle('cas--on', k === i); c.classList.toggle('cas--hecha', i != null && k < i); });
      self.ptr = i; if (i != null && i >= 0 && i < self.vals.length && anima) CIB.sonido('paso');
    };
    self.fuera = function (i) { var g = document.createElement('div'); g.className = 'cas__c cas--fuera'; g.innerHTML = '<b class="cas__v">✗</b><span class="cas__i">[' + i + ']</span>'; fila.appendChild(g); CIB.sonido('error'); };
    self.agregar = function (v, anima) { self.vals.push(v); fila.insertAdjacentHTML('beforeend', celda(v, self.vals.length - 1, anima && !rmCas() ? 'cas--nace cas--on' : 'cas--on')); len.textContent = LEN + ' = ' + self.vals.length; if (anima) CIB.sonido('llena'); };
    /* acumuladores (suma, m…) como cajas aparte */
    self.acc = function (n, v, anima) {
      var c = $('[data-acc="' + n + '"]', accs);
      if (!c) { accs.insertAdjacentHTML('beforeend', '<div class="cas__c cas__c--acc" data-acc="' + esc(n) + '"><span class="cas__agua" aria-hidden="true"></span><b class="cas__v"></b><span class="cas__i">' + esc(n) + '</span></div>'); c = $('[data-acc="' + n + '"]', accs); c.dataset.v = ''; }
      var antes = c.dataset.v, nuevo = F(v); $('.cas__v', c).textContent = nuevo;
      if (antes !== '' && antes !== nuevo) { c.classList.remove('cas--llena'); void c.offsetWidth; c.classList.add('cas--llena'); popover(c, esc(n) + ': <s>' + esc(antes) + '</s> → <b>' + esc(nuevo) + '</b>'); if (anima) CIB.sonido('llena'); }
      c.dataset.v = nuevo;
    };
    self.limpiaAcc = function () { accs.innerHTML = ''; };
    function popover(c, h) { $$('.cas__pop', cont).forEach(function (p) { p.remove(); }); var p = document.createElement('span'); p.className = 'cas__pop'; p.setAttribute('role', 'status'); p.innerHTML = h; c.appendChild(p); }
    self.quitaPop = function () { $$('.cas__pop', cont).forEach(function (p) { p.remove(); }); };
    return self;
  };

  /* Casillero de matriz (punto 83): filas y columnas con encabezados [f] y [c], banda de fila o columna,
     casilla actual, casillas ya visitadas, llenado con popover y acumuladores. op: { nombre, titulo, avanzar } */
  CIB.casMatriz = function (cont, op) {
    op = op || {}; var self = { m: [] }, F = op.fmt || fmtVal, N = op.nombre || 'm';
    cont.innerHTML = '<div class="cas cas--mat"><div class="cas__cab"><span class="cas__tit"><code>' + esc(N) + '</code>' + (op.titulo ? ' ' + op.titulo : '') + '</span><span class="cas__len"></span><span class="cas__acc-btn"></span></div><div class="casm" role="grid"></div><div class="cas__accs"></div><p class="cas__msg" aria-live="polite"></p></div>';
    var g = $('.casm', cont), len = $('.cas__len', cont), accs = $('.cas__accs', cont), msg = $('.cas__msg', cont), ab = $('.cas__acc-btn', cont);
    g.setAttribute('aria-label', 'Casillas de la matriz ' + N);
    if (op.avanzar) { var b = document.createElement('button'); b.type = 'button'; b.className = 'btn-lab cas-av'; b.innerHTML = '<i class="bi bi-arrow-right-circle-fill" aria-hidden="true"></i> Avanzar'; b.setAttribute('aria-label', 'Avanzar un paso'); b.addEventListener('click', op.avanzar); ab.appendChild(b); self.btnAv = b; }
    if (op.sonido !== false) ab.appendChild(CIB.sonidoBoton());
    function cel(f, c) { return $('[data-f="' + f + '"][data-c="' + c + '"]', g); }
    self.msg = function (h) { msg.innerHTML = h || ''; };
    self.crear = function (m, anima) {
      self.m = m.map(function (r) { return r.slice(); }); var Fs = m.length, Cs = Fs ? m[0].length : 0, h = '<span class="casm__h casm__esq" aria-hidden="true"></span>';
      g.style.setProperty('--cols', Cs);
      for (var c = 0; c < Cs; c++) h += '<span class="casm__h casm__hc" data-hc="' + c + '" aria-hidden="true">[' + c + ']</span>';
      m.forEach(function (r, f) {
        h += '<span class="casm__h casm__hf" data-hf="' + f + '" aria-hidden="true">[' + f + ']</span>';
        r.forEach(function (v, c) { h += '<div class="cas__c' + (anima && !rmCas() ? ' cas--nace' : '') + '" role="gridcell" data-f="' + f + '" data-c="' + c + '" style="animation-delay:' + ((f * Cs + c) * 60) + 'ms" aria-label="' + esc(N + '[' + f + '][' + c + '] = ' + F(v)) + '"><span class="cas__agua" aria-hidden="true"></span><b class="cas__v">' + esc(v === undefined ? '' : F(v)) + '</b></div>'; });
      });
      g.innerHTML = h; len.textContent = N + '.length = ' + Fs + ' · ' + N + '[0].length = ' + Cs;
      if (anima) CIB.sonido('crea');
    };
    /* o: { f, c, fila, col, hechas: [[f, c]…], marca: [[f, c]…] } */
    self.marcar = function (o, anima) {
      o = o || {}; var H = {}, K = {};
      (o.hechas || []).forEach(function (p) { H[p[0] + ',' + p[1]] = 1; }); (o.marca || []).forEach(function (p) { K[p[0] + ',' + p[1]] = 1; });
      $$('.cas__c', g).forEach(function (x) {
        var f = +x.dataset.f, c = +x.dataset.c, k = f + ',' + c;
        x.classList.toggle('cas--on', f === o.f && c === o.c); x.classList.toggle('cas--hecha', !!H[k] && !(f === o.f && c === o.c));
        x.classList.toggle('cas--banda', (o.fila != null && f === o.fila) || (o.col != null && c === o.col)); x.classList.toggle('cas--marca', !!K[k]);
      });
      $$('.casm__hf', g).forEach(function (x) { x.classList.toggle('on', +x.dataset.hf === (o.fila != null ? o.fila : o.f)); });
      $$('.casm__hc', g).forEach(function (x) { x.classList.toggle('on', +x.dataset.hc === (o.col != null ? o.col : o.c)); });
      if (anima && (o.f != null || o.fila != null || o.col != null)) CIB.sonido('paso');
    };
    self.llenar = function (f, c, v, anima) {
      var x = cel(f, c); if (!x) return; var antes = self.m[f][c]; self.m[f][c] = v;
      $('.cas__v', x).textContent = F(v); x.setAttribute('aria-label', N + '[' + f + '][' + c + '] = ' + F(v));
      x.classList.remove('cas--llena'); void x.offsetWidth; x.classList.add('cas--llena');
      if (anima) { pop(x, N + '[' + f + '][' + c + ']: <s>' + esc(antes === undefined || antes === '·' ? '—' : F(antes)) + '</s> → <b>' + esc(F(v)) + '</b>'); CIB.sonido('llena'); }
    };
    /* acumulador: popH = texto del popover (opcional) */
    self.acc = function (n, v, anima, popH) {
      var c = $('[data-acc="' + n + '"]', accs);
      if (!c) { accs.insertAdjacentHTML('beforeend', '<div class="cas__c cas__c--acc" data-acc="' + esc(n) + '"><span class="cas__agua" aria-hidden="true"></span><b class="cas__v"></b><span class="cas__i">' + esc(n) + '</span></div>'); c = $('[data-acc="' + n + '"]', accs); c.dataset.v = ''; }
      var antes = c.dataset.v, nuevo = F(v); $('.cas__v', c).textContent = nuevo; c.dataset.v = nuevo;
      if (anima && (popH || (antes !== '' && antes !== nuevo))) { c.classList.remove('cas--llena'); void c.offsetWidth; c.classList.add('cas--llena'); pop(c, popH || esc(n) + ': <s>' + esc(antes) + '</s> → <b>' + esc(nuevo) + '</b>'); CIB.sonido('llena'); }
    };
    self.limpiaAcc = function () { accs.innerHTML = ''; };
    function pop(c, h) { self.quitaPop(); var p = document.createElement('span'); p.className = 'cas__pop'; p.setAttribute('role', 'status'); p.innerHTML = h; c.appendChild(p); }
    self.quitaPop = function () { $$('.cas__pop', cont).forEach(function (p) { p.remove(); }); };
    return self;
  };

  /* =====================================================================
     REGLA «Laboratorio de parámetros» (puntos 86 y 87): lista desplegable para elegir el método o componente,
     un control por argumento (deslizador, texto o lista) que redibuja en tiempo real, el código con los
     argumentos actualizándose y, debajo, la descripción de cada argumento. Al enfocar o pasar sobre un
     argumento se iluminan a la vez su control, su valor en el código, su descripción y su guía en el dibujo.
     op: { titulo, items: { clave: { t, args: [{ n, tipo:'r'|'t'|'s', min, max, paso, v, ops, d }], nota } },
           dibujar(clave, vals, vista), codigo(clave, vals) → HTML con <span class="lp-a" data-a="n"> }
     ===================================================================== */
  CIB.labParam = function (raiz, op) {
    raiz = typeof raiz === 'string' ? $(raiz) : raiz; if (!raiz) return null;
    var K = Object.keys(op.items), uid = raiz.id || ('lp' + Math.random().toString(36).slice(2, 7)), cur = null, vals = {};
    var box = document.createElement('div'); box.className = 'lp';
    box.innerHTML = '<div class="lp__top"><label class="lp__eleg">' + esc(op.etiqueta || 'Elige') + ' <select class="lp__sel">' + K.map(function (k) { return '<option value="' + k + '">' + esc(op.items[k].t) + '</option>'; }).join('') + '</select></label><button type="button" class="btn-lab btn-lab--sec lp__rei"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Valores iniciales</button></div>' +
      '<div class="lp__dos"><div class="lp__vista" aria-live="off"></div><div class="lp__args" role="group" aria-label="Argumentos"></div></div>' +
      '<div class="lp__codw"><span class="lp__codt">Código (se actualiza en vivo)</span><pre class="lp__cod" aria-live="polite"></pre></div><p class="lp__nota mx-nota"></p><dl class="lp__desc"></dl>';
    raiz.appendChild(box);
    var sel = $('.lp__sel', box), args = $('.lp__args', box), vista = $('.lp__vista', box), cod = $('.lp__cod', box), desc = $('.lp__desc', box), nota = $('.lp__nota', box);
    function marca(n) { $$('[data-a]', box).forEach(function (e) { e.classList.toggle('on', !!n && (' ' + e.getAttribute('data-a') + ' ').indexOf(' ' + n + ' ') >= 0); }); }
    function pinta() { var it = op.items[cur]; op.dibujar(cur, vals, vista); cod.innerHTML = op.codigo(cur, vals); $$('.lp__out', args).forEach(function (o) { o.textContent = vals[o.dataset.n]; }); nota.innerHTML = it.nota ? (typeof it.nota === 'function' ? it.nota(vals) : it.nota) : ''; var a = box.dataset.act; if (a) marca(a); }
    function arma(k) {
      if (!op.items[k]) k = K[0]; cur = k; sel.value = k; var it = op.items[k]; vals = {}; it.args.forEach(function (a) { vals[a.n] = a.v; });
      args.innerHTML = it.args.map(function (a, j) {
        var id = uid + '-' + k + '-' + j, ctl;
        if (a.tipo === 's') ctl = '<select id="' + id + '" data-n="' + a.n + '">' + a.ops.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === a.v ? ' selected' : '') + '>' + esc(o[1] || o[0]) + '</option>'; }).join('') + '</select>';
        else if (a.tipo === 't') ctl = '<input id="' + id + '" type="text" data-n="' + a.n + '" value="' + esc(a.v) + '" maxlength="' + (a.max || 30) + '" autocomplete="off" spellcheck="false">';
        else ctl = '<input id="' + id + '" type="range" data-n="' + a.n + '" min="' + a.min + '" max="' + a.max + '" step="' + (a.paso || 1) + '" value="' + a.v + '"><output class="lp__out" data-n="' + a.n + '" for="' + id + '">' + a.v + '</output>';
        return '<div class="lp__arg" data-a="' + a.n + '"><label for="' + id + '"><code>' + esc(a.n) + '</code>' + (a.tipoJ ? ' <small>' + esc(a.tipoJ) + '</small>' : '') + '</label>' + ctl + '</div>';
      }).join('');
      desc.innerHTML = it.args.map(function (a) { return '<div class="lp__d" data-a="' + a.n + '"><dt><code>' + esc(a.n) + '</code>' + (a.tipoJ ? ' <small>' + esc(a.tipoJ) + '</small>' : '') + '</dt><dd>' + a.d + '</dd></div>'; }).join('');
      box.dataset.act = ''; pinta();
    }
    args.addEventListener('input', function (e) { var n = e.target.dataset.n; if (!n) return; var a = op.items[cur].args.filter(function (x) { return x.n === n; })[0]; vals[n] = a.tipo === 'r' || !a.tipo ? +e.target.value : e.target.value; box.dataset.act = n; pinta(); });
    args.addEventListener('change', function (e) { var n = e.target.dataset.n; if (n && e.target.tagName === 'SELECT') { vals[n] = e.target.value; box.dataset.act = n; pinta(); } });
    function enfoca(e) { var a = e.target.closest('[data-a]'); if (!a || !box.contains(a)) return; box.dataset.act = a.getAttribute('data-a').split(' ')[0]; marca(box.dataset.act); }
    args.addEventListener('focusin', enfoca); box.addEventListener('mouseover', function (e) { if (e.target.closest('.lp__args,.lp__desc,.lp__cod')) enfoca(e); });
    sel.addEventListener('change', function () { arma(sel.value); });
    $('.lp__rei', box).addEventListener('click', function () { arma(cur); });
    arma(K[0]);
    return { elegir: function (k) { sel.value = k; arma(k); }, vals: function () { return vals; }, poner: function (n, v) { vals[n] = v; var c = $('[data-n="' + n + '"]', args); if (c) c.value = v; box.dataset.act = n; pinta(); } };
  };

  /* =====================================================================
     11. VENTANA SWING SIMULADA (HTML): marco tipo JFrame con barra de título, menú opcional y panel
     ===================================================================== */
  CIB.ventana = function (titulo, cuerpo, op) {
    op = op || {};
    return '<div class="jf" style="' + (op.w ? '--jw:' + op.w + 'px;' : '') + '" role="group" aria-label="Ventana simulada: ' + esc(titulo) + '"><div class="jf__barra"><span class="jf__ico" aria-hidden="true">☕</span><span class="jf__tit">' + esc(titulo) + '</span><span class="jf__btns" aria-hidden="true"><i>—</i><i>▢</i><i>✕</i></span></div>' +
      (op.menu ? '<div class="jf__menu">' + op.menu + '</div>' : '') + '<div class="jf__panel' + (op.abs ? ' jf__panel--abs' : '') + '" ' + (op.h ? 'style="height:' + op.h + 'px"' : '') + '>' + cuerpo + '</div></div>';
  };

  /* =====================================================================
     12. GRÁFICA DE LÍNEAS (series en el tiempo)
     series: [{pts:[[x,y]], color, nombre, escalon?}], op: {x0,x1,y0,y1,xl,yl,ref:{y,et}, marcas:[{x,et}]}
     ===================================================================== */
  CIB.grafica = function (svg, series, op) {
    X.clear(svg); var W = 640, H = +(svg.getAttribute('viewBox') || '0 0 640 300').split(' ')[3] || 300, L = 52, Rm = 14, T = 14, B = 40;
    var x0 = op.x0, x1 = op.x1, y0 = op.y0, y1 = op.y1, sx = function (x) { return L + (x - x0) / (x1 - x0) * (W - L - Rm); }, sy = function (y) { return H - B - (y - y0) / (y1 - y0) * (H - T - B); };
    var sxS = X.niceStep(x1 - x0) * 2, syS = X.niceStep(y1 - y0) * 2;
    for (var gx = Math.ceil(x0 / sxS) * sxS; gx <= x1 + 1e-9; gx += sxS) { el('line', { x1: sx(gx), x2: sx(gx), y1: T, y2: H - B, class: 'mx-grid' }, svg); el('text', { x: sx(gx), y: H - B + 16, 'text-anchor': 'middle', class: 'mx-tick', text: X.fmt(gx, 2) }, svg); }
    for (var gy = Math.ceil(y0 / syS) * syS; gy <= y1 + 1e-9; gy += syS) { el('line', { x1: L, x2: W - Rm, y1: sy(gy), y2: sy(gy), class: 'mx-grid' }, svg); el('text', { x: L - 6, y: sy(gy) + 4, 'text-anchor': 'end', class: 'mx-tick', text: X.fmt(gy, 2) }, svg); }
    el('line', { x1: L, x2: W - Rm, y1: H - B, y2: H - B, class: 'mx-ax' }, svg); el('line', { x1: L, x2: L, y1: T, y2: H - B, class: 'mx-ax' }, svg);
    if (op.xl) el('text', { x: W - Rm, y: H - 6, 'text-anchor': 'end', class: 'mx-lbl', text: op.xl }, svg);
    if (op.yl) el('text', { x: L + 4, y: T + 10, class: 'mx-lbl', text: op.yl }, svg);
    if (op.ref) { el('line', { x1: L, x2: W - Rm, y1: sy(op.ref.y), y2: sy(op.ref.y), stroke: '#C62828', 'stroke-width': 2, 'stroke-dasharray': '7 5' }, svg); el('text', { x: W - Rm - 4, y: sy(op.ref.y) - 6, 'text-anchor': 'end', class: 'mx-lbl', fill: '#C62828', text: op.ref.et }, svg); }
    (op.marcas || []).forEach(function (m) { el('line', { x1: sx(m.x), x2: sx(m.x), y1: T, y2: H - B, stroke: '#64748B', 'stroke-width': 1.5, 'stroke-dasharray': '3 4' }, svg); el('text', { x: sx(m.x) + 4, y: T + 12, class: 'mx-tick', text: m.et }, svg); });
    series.forEach(function (s) {
      var d = s.pts.map(function (p, i) { return (i ? 'L' : 'M') + sx(p[0]).toFixed(1) + ' ' + sy(Math.max(y0, Math.min(y1, p[1]))).toFixed(1); }).join(' ');
      var p = el('path', { d: d, fill: 'none', stroke: s.color, 'stroke-width': 3, 'stroke-linejoin': 'round' }, svg); X.animatePath(p, 1200);
    });
    return { sx: sx, sy: sy };
  };


  /* =====================================================================
     13. DIAGRAMA DE SECUENCIA (UML): participantes con línea de vida y mensajes numerados.
         part: [{id, n}], msgs: [{de, a, t, ret}], i: mensaje resaltado (-1 = todos sin resaltar)
     ===================================================================== */
  CIB.secuencia = function (svg, part, msgs, i) {
    X.clear(svg); var W = Math.max(640, part.length * 170), dx = W / part.length, H = 90 + msgs.length * 44 + 30, P = {};
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var id = 'sq' + Math.random().toString(36).slice(2, 7), defs = el('defs', {}, svg), mk = el('marker', { id: id, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 8, markerHeight: 8, orient: 'auto' }, defs);
    el('path', { d: 'M0 0 L10 5 L0 10 z', fill: '#334155' }, mk);
    part.forEach(function (p, k) {
      var x = dx * k + dx / 2; P[p.id] = x;
      el('line', { x1: x, y1: 56, x2: x, y2: H - 10, stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, svg);
      var w = Math.min(dx - 16, Math.max(96, p.n.length * 8 + 20));
      el('rect', { x: x - w / 2, y: 12, width: w, height: 40, rx: 8, fill: p.actor ? '#FFF4E0' : '#F3E8FF', stroke: p.actor ? '#EF6C00' : '#7B3FA0', 'stroke-width': 2 }, svg);
      el('text', { x: x, y: 37, 'text-anchor': 'middle', class: 'uml-nom', text: p.n }, svg);
    });
    msgs.forEach(function (m, k) {
      var y = 84 + k * 44, x1 = P[m.de], x2 = P[m.a], on = k === i, futuro = i >= 0 && k > i, g = el('g', { class: 'sq-m' + (on ? ' on' : '') + (futuro ? ' fut' : '') }, svg);
      if (x1 === x2) el('path', { d: 'M' + x1 + ' ' + y + ' h40 v18 h-38', fill: 'none', stroke: on ? '#C62828' : '#334155', 'stroke-width': on ? 3 : 1.8, 'marker-end': 'url(#' + id + ')' }, g);
      else el('line', { x1: x1, y1: y, x2: x2 + (x2 > x1 ? -3 : 3), y2: y, stroke: on ? '#C62828' : '#334155', 'stroke-width': on ? 3 : 1.8, 'stroke-dasharray': m.ret ? '6 4' : null, 'marker-end': 'url(#' + id + ')' }, g);
      el('text', { x: x1 === x2 ? x1 + 46 : (x1 + x2) / 2, y: y - 7, 'text-anchor': x1 === x2 ? 'start' : 'middle', class: 'sq-t', text: (k + 1) + ': ' + m.t }, g);
    });
  };

  /* ---------- utilidades varias ---------- */
  /* número double como lo imprime Java (Double.toString) */
  CIB.jd = function (x) {
    if (isNaN(x)) return 'NaN'; if (x === Infinity) return 'Infinity'; if (x === -Infinity) return '-Infinity';
    if (x === 0) return 1 / x < 0 ? '-0.0' : '0.0';
    var a = Math.abs(x); if (a >= 1e-3 && a < 1e7) { var s = String(x); return /[.e]/.test(s) ? s : s + '.0'; }
    var p = x.toExponential().split('e'); return (p[0].indexOf('.') < 0 ? p[0] + '.0' : p[0]) + 'E' + p[1].replace('+', '');
  };
  /* actividad de clasificación: items [[texto(html), correcta]], opciones [texto] */
  CIB.clasificar = function (box, items, opciones, btn, msg, fin) {
    box = typeof box === 'string' ? $(box) : box; var pre = box.id || 'cl';
    box.innerHTML = items.map(function (it, k) { return '<div class="simb-fila"><span>' + it[0] + '</span><select id="' + pre + '-' + k + '" aria-label="Respuesta ' + (k + 1) + '"><option value="">Elige…</option>' + opciones.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select>' + (it[2] ? '<small class="err-exp" hidden>' + it[2] + '</small>' : '') + '</div>'; }).join('');
    $(btn).addEventListener('click', function () {
      var b = 0; items.forEach(function (it, k) { var s = $('#' + pre + '-' + k), ok = s.value === it[1]; s.classList.toggle('is-ok', ok); s.classList.toggle('is-mal', !ok); if (ok) b++; var ex = s.parentNode.querySelector('.err-exp'); if (ex) ex.hidden = false; });
      (b === items.length ? X.okMsg : X.aviso)($(msg), b + ' de ' + items.length + ' correctos.' + (b === items.length && fin ? ' ' + fin : ''));
    });
  };

  CIB.pista = function (txt) { return '<span class="mx-nota">' + txt + '</span>'; };
  CIB.code = function (s) { return '<code>' + esc(s) + '</code>'; };
  CIB.pre = function (s) { return '<pre class="mini-pre">' + esc(s) + '</pre>'; };
  /* ejercicio de texto con varias respuestas aceptadas */
  /* reactivos de opción múltiple: lista [{p, ok, no:[...], r}] → generador que elige uno al azar */
  CIB.preg = function (lista, tag) { var g = function () { var it = R.pick(lista); return X.opcion(it.p, it.ok, it.no, [['Explicación', it.r]], { tag: tag }); }; return g; };
  CIB.texto = function (enun, et, acept, resp, extra) { return Object.assign({ enun: enun, campos: [{ et: et, texto: acept, ph: '' }], resp: resp }, extra || {}); };

  /* Arranque: prepara todas las tarjetas de código de la página */

  /* =====================================================================
     REGLA «Ventana IDE» (punto 75): varias clases de un programa en una sola ventana con pestañas,
     ▶ ejecutar, ↺ reiniciar, 🐞 depurar paso a paso, variables y consola.
     ===================================================================== */
  function ideTab(fig, i) {
    var b = $$('.ide__tabs .nav-link', fig)[i]; if (!b) return;
    if (window.bootstrap && bootstrap.Tab) bootstrap.Tab.getOrCreateInstance(b).show();
    else { $$('.ide__tabs .nav-link', fig).forEach(function (x, j) { x.classList.toggle('active', j === i); x.setAttribute('aria-selected', j === i); }); $$('.tab-pane', fig).forEach(function (p, j) { p.classList.toggle('active', j === i); p.classList.toggle('show', j === i); }); }
  }
  function ideInit(fig) {
    if (fig.dataset.listo) return; fig.dataset.listo = '1';
    var D = {}; try { D = JSON.parse($('.ide-data', fig).textContent); } catch (e) { /* sin datos */ }
    var T = D.traza || [], out = $('.ide__out', fig), vars = $('.ide__vars', fig), vl = $('.ide__vlist', fig), nota = $('.ide__nota', fig);
    var bRun = $('[data-ide="run"]', fig), bDbg = $('[data-ide="debug"]', fig), bStep = $('[data-ide="step"]', fig), timers = [], paso = -1;
    var cards = $$('.ide__card', fig), rm = function () { return (window.Util && Util.reduceMotion) || matchMedia('(prefers-reduced-motion: reduce)').matches; };
    var principal = (D.archivos || []).filter(function (a) { return /main/i.test(a); })[0] || (D.archivos || [])[0] || '';
    function alto() { timers.forEach(clearTimeout); timers = []; fig.classList.remove('ide--corre'); }
    function lineas(n) { cards.forEach(function (c) { marcarLinea(c, -1); }); if (n) marcarLinea(cards[n[0]], n[1]); }
    function depura(on) {
      fig.classList.toggle('ide--dbg', on); if (bDbg) bDbg.setAttribute('aria-pressed', on); if (bStep) { bStep.hidden = !on; bStep.disabled = false; }
      vars.hidden = !on; paso = -1; if (!on) { lineas(null); vl.innerHTML = ''; nota.textContent = ''; }
    }
    function reinicia() { alto(); depura(false); out.textContent = bRun.disabled ? 'Estos archivos no tienen main: se usan desde otro programa.' : ''; ideTab(fig, 0); }
    function verVars(v) { var k = Object.keys(v || {}); vl.innerHTML = k.length ? k.map(function (n) { return '<span class="ide__var"><code>' + esc(n) + '</code> = <b>' + esc(String(v[n])) + '</b></span>'; }).join('') : '<span class="ide__var ide__var--vac">(sin variables todavía)</span>'; }
    function siguiente() {
      if (paso >= T.length - 1) return; paso++; var s = T[paso];
      ideTab(fig, s[0]); lineas([s[0], s[1]]); verVars(s[3]); nota.innerHTML = '<b>Paso ' + (paso + 1) + ' de ' + T.length + '</b> · ' + esc(D.archivos[s[0]]) + ', línea ' + s[1] + ': ' + s[2];
      if (s[4]) out.textContent += s[4] + '\n';
      if (paso === T.length - 1) { nota.innerHTML += ' <b>Fin de la depuración.</b>'; if (bStep) bStep.disabled = true; }
    }
    bRun.addEventListener('click', function () {
      alto(); depura(false); fig.classList.add('ide--corre'); out.textContent = '$ java ' + principal.replace(/\.java.*$/, '').replace(/\s.*$/, '') + '\n';
      var L = String(D.salida || '').split('\n'), t = rm() ? 0 : 450;
      L.forEach(function (l, i) { timers.push(setTimeout(function () { out.textContent += l + '\n'; }, t * (i + 1))); });
      timers.push(setTimeout(function () { out.textContent += '\nProceso terminado (código de salida 0)'; fig.classList.remove('ide--corre'); }, t * (L.length + 1)));
    });
    $('[data-ide="reset"]', fig).addEventListener('click', reinicia);
    if (bDbg) bDbg.addEventListener('click', function () { var on = !fig.classList.contains('ide--dbg'); alto(); out.textContent = on ? '🐞 Depurando ' + principal + ' paso a paso\n' : ''; depura(on); if (on) siguiente(); });
    if (bStep) bStep.addEventListener('click', siguiente);
    $('[data-ide="copiar"]', fig).addEventListener('click', function (e) {
      var b = e.currentTarget, c = $('.tab-pane.active .ide__card', fig); if (!c) return;
      try { navigator.clipboard.writeText(c._fuente || $('code', c).textContent).then(function () { b.innerHTML = '<i class="bi bi-check2" aria-hidden="true"></i>'; setTimeout(function () { b.innerHTML = '<i class="bi bi-clipboard" aria-hidden="true"></i>'; }, 1500); }, function () {}); } catch (x) { /* sin portapapeles */ }
    });
  }
  CIB.ide = ideInit;
  document.addEventListener('DOMContentLoaded', function () {
    $$('.ide').forEach(function (f) { try { ideInit(f); } catch (e) { console.error(e); } });
    var abre = function (h) { var p = h && h.length > 1 ? document.getElementById(h.slice(1)) : null, fig = p && p.closest('.ide'); if (fig && p.classList.contains('tab-pane')) { ideTab(fig, $$('.tab-pane', fig).indexOf(p)); return fig; } };
    document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href^="#cod-"]'); if (!a) return; var fig = abre(a.getAttribute('href')); if (fig) { e.preventDefault(); fig.scrollIntoView({ behavior: rm0() ? 'auto' : 'smooth', block: 'start' }); } });
    if (location.hash) abre(location.hash);
  });
  function rm0() { return matchMedia('(prefers-reduced-motion: reduce)').matches; }

  document.addEventListener('DOMContentLoaded', function () { $$('.code-card').forEach(function (c) { try { codigo(c); } catch (e) { console.error(e); } }); });

  /* Mapa de pasos en SVG: un nodo por paso; el actual se resalta, los anteriores quedan hechos.
     i < 0 muestra el recorrido completo. pasos = [[título, html], …] */
  CIB.mapaPasos = function (svg, pasos, i, color, ops) {
    if (!svg) return; ops = ops || {}; color = color || '#7B3FA0';
    var n = pasos.length, porFila = ops.porFila || (n <= 4 ? n : Math.ceil(n / 2)), filas = Math.ceil(n / porFila);
    var W = 640, bw = Math.min(150, (W - 40 - (porFila - 1) * 26) / porFila), bh = 74, gx = (W - porFila * bw) / (porFila + 1), H = 30 + filas * (bh + 46);
    var corta = function (t, m) { var p = String(t).replace(/<[^>]+>/g, '').split(' '), L = [''], k = 0; p.forEach(function (w) { if ((L[k] + ' ' + w).trim().length > m && L[k]) { L[++k] = w; } else L[k] = (L[k] + ' ' + w).trim(); }); return L.slice(0, 3); };
    var pos = function (k) { var f = Math.floor(k / porFila), c = k % porFila; if (f % 2) c = porFila - 1 - c; return { x: gx + c * (bw + gx), y: 24 + f * (bh + 46), f: f }; };
    var o = '<defs><marker id="mp-fl-' + (ops.id || 'x') + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#64748b"/></marker></defs>';
    for (var k = 0; k < n - 1; k++) {
      var a = pos(k), b = pos(k + 1), d;
      if (a.f === b.f) d = a.x < b.x ? 'M' + (a.x + bw) + ' ' + (a.y + bh / 2) + ' H' + (b.x - 4) : 'M' + a.x + ' ' + (a.y + bh / 2) + ' H' + (b.x + bw + 4);
      else d = 'M' + (a.x + bw / 2) + ' ' + (a.y + bh) + ' V' + (b.y - 4);
      o += '<path d="' + d + '" stroke="#64748b" stroke-width="2.5" fill="none" marker-end="url(#mp-fl-' + (ops.id || 'x') + ')"/>';
    }
    pasos.forEach(function (p, k) {
      var q = pos(k), act = k === i, hecho = i < 0 || k < i, L = corta(p[0], Math.max(12, Math.floor(bw / 8.2)));
      o += '<g class="mp-nodo' + (act ? ' mp-nodo--on' : '') + '"><rect x="' + q.x + '" y="' + q.y + '" width="' + bw + '" height="' + bh + '" rx="12" fill="' + (act ? color : hecho ? '#fff' : '#f8fafc') + '" stroke="' + (act || hecho ? color : '#cbd5e1') + '" stroke-width="' + (act ? 3 : 2) + '"' + (act || hecho ? '' : ' stroke-dasharray="5 4"') + '/>' +
        '<circle cx="' + (q.x + 16) + '" cy="' + (q.y + 16) + '" r="11" fill="' + (act ? '#fff' : hecho ? color : '#cbd5e1') + '"/><text x="' + (q.x + 16) + '" y="' + (q.y + 20) + '" text-anchor="middle" font-size="12" font-weight="800" fill="' + (act ? color : '#fff') + '">' + (k + 1) + '</text>' +
        L.map(function (t, j) { return '<text x="' + (q.x + bw / 2 + 8) + '" y="' + (q.y + bh / 2 + 4 + (j - (L.length - 1) / 2) * 15) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + (act ? '#fff' : hecho ? '#1e293b' : '#94a3b8') + '">' + esc(t) + '</text>'; }).join('') + '</g>';
    });
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.innerHTML = o;
  };
  /* Ejemplo interactivo guiado por datos: un select (campo) elige una entrada de D; cada entrada trae
     { n: nombre, res?: resumen html, pasos: [[título, html], …] }. dibujar opcional; por defecto, mapa de pasos. */
  CIB.ejDatos = function (op) {
    var campo = op.campo || 'k', pr = {}; pr[campo] = op.propuesta;
    return X.ejemplo({
      raiz: op.raiz, id: op.id, propuesta: pr,
      preparar: function (d) { var v = op.datos[d[campo]] || op.datos[op.propuesta]; v._k = d[campo] in op.datos ? d[campo] : op.propuesta; return v; },
      resumen: function (v) { return v.res || '<b>' + v.n + '</b>'; },
      pasos: function (v) { return v.pasos; },
      dibujar: function (v, i, raiz) { if (op.dibujar) op.dibujar(v, i, raiz); else CIB.mapaPasos($('svg', raiz), v.pasos, i, op.color, { id: op.id }); }
    });
  };

  /* =====================================================================
     RETOS «Inténtalo tú mismo» (checklist.json, verificación 56).
     PHP: reto($id, $intro, $items) escribe <div class="reto" data-reto="[…]">. Cada elemento es
     { p, ok, no:[…], r } (opción múltiple fija) o { g:'nombre' } (generado y resuelto por código: botón «Otro»).
     Retroalimentación inmediata y conteo de aciertos; nada se guarda.
     ===================================================================== */
  function nrm(v, tipo) {
    v = String(v == null ? '' : v).trim().toUpperCase().replace(/\s+/g, '');
    if (tipo === 'base') return v.replace(/^0+(?=.)/, '');
    if (tipo === 'int') return v.replace(/^\+/, '').replace(/^(-?)0+(?=\d)/, '$1');
    if (tipo === 'vf') return /^(V|VERDADERO|1|T|TRUE)$/.test(v) ? 'V' : /^(F|FALSO|0|FALSE)$/.test(v) ? 'F' : v;
    if (tipo === 'lista') { var L = v.replace(/^M\(|\)$/g, '').split(/[,;]/).filter(function (x) { return x !== ''; }).map(Number); if (L.some(isNaN)) return v; return L.filter(function (x, i) { return L.indexOf(x) === i; }).sort(function (a, b) { return a - b; }).join(','); }
    return v;
  }
  function tablaTV(vs, f) { return X.htable(vs.concat(['Salida']), CIB.filas(vs).map(function (r) { return vs.map(function (v) { return r.env[v]; }).concat([f(r.env)]); }), 'tabla-eq tabla-mx tabla-verdad'); }
  var EXPR3 = ["A·B + C'", "A' + B·C", "(A + B)·C", "A·B' + B·C'", "A ⊕ B + C", "(A + C')·B", "A'·B' + C"];
  var GATES = { AND: function (a, b) { return a & b; }, OR: function (a, b) { return a | b; }, XOR: function (a, b) { return a ^ b; }, NAND: function (a, b) { return 1 - (a & b); }, NOR: function (a, b) { return 1 - (a | b); } };
  /* simplificaciones: [expresión, forma simplificada, distractores, ley]; se comprueban con la tabla de verdad al generarse */
  var SIMP = [["A·B + A·B'", 'A', ['B', 'A·B', '1'], 'factor común A·(B + B′) = A·1 = A'], ['A + A·B', 'A', ['A·B', 'B', 'A + B'], 'absorción: A + A·B = A·(1 + B) = A'], ["A + A'·B", 'A + B', ['A·B', 'B', "A'·B"], 'A + A′·B = (A + A′)·(A + B) = A + B'], ['A·(A + B)', 'A', ['A·B', 'A + B', 'B'], 'absorción: A·A + A·B = A + A·B = A'], ["(A + B)·(A + B')", 'A', ['B', 'A·B', '0'], 'A + B·B′ = A + 0 = A'], ["A·B·C + A·B·C'", 'A·B', ['A·C', 'C', 'A·B·C'], 'A·B·(C + C′) = A·B'], ["A'·B' + A'·B", "A'", ['B', "A'·B", '1'], 'A′·(B′ + B) = A′']];
  var PROP = [['p ∧ q', function (p, q) { return p && q; }], ['p ∨ q', function (p, q) { return p || q; }], ['¬p ∨ q', function (p, q) { return !p || q; }], ['p → q', function (p, q) { return !p || q; }], ['p ↔ q', function (p, q) { return p === q; }], ['p ∧ ¬q', function (p, q) { return p && !q; }], ['¬(p ∨ q)', function (p, q) { return !(p || q); }]];
  var VF = function (b) { return b ? 'V' : 'F'; };
  function binAl(n) { return CIB.aBase(n, 2); }
  function pr(e) { return String(e).replace(/'/g, '′'); } /* apóstrofo del analizador → símbolo prima al mostrar */
  var GEN = {
    binSuma: function () { var a = R.int(5, 45), b = R.int(5, 45); return { p: 'Suma en binario: <b class="mono">' + binAl(a) + ' + ' + binAl(b) + '</b>', a: binAl(a + b), n: 'base', r: binAl(a) + '₂ = ' + a + ' y ' + binAl(b) + '₂ = ' + b + '; ' + a + ' + ' + b + ' = ' + (a + b) + ' = <b>' + binAl(a + b) + '₂</b>.' }; },
    binResta: function () { var a = R.int(20, 60), b = R.int(3, a - 1); return { p: 'Resta en binario: <b class="mono">' + binAl(a) + ' − ' + binAl(b) + '</b>', a: binAl(a - b), n: 'base', r: a + ' − ' + b + ' = ' + (a - b) + ' = <b>' + binAl(a - b) + '₂</b>.' }; },
    binMult: function () { var a = R.int(3, 7), b = R.int(2, 7); return { p: 'Multiplica en binario: <b class="mono">' + binAl(a) + ' × ' + binAl(b) + '</b>', a: binAl(a * b), n: 'base', r: a + ' × ' + b + ' = ' + (a * b) + ' = <b>' + binAl(a * b) + '₂</b>.' }; },
    octSuma: function () { var a = R.int(20, 400), b = R.int(20, 400), f = function (x) { return CIB.aBase(x, 8); }; return { p: 'Suma en octal: <b class="mono">' + f(a) + '₈ + ' + f(b) + '₈</b>', a: f(a + b), n: 'base', r: f(a) + '₈ = ' + a + ', ' + f(b) + '₈ = ' + b + '; suma ' + (a + b) + ' = <b>' + f(a + b) + '₈</b>.' }; },
    hexSuma: function () { var a = R.int(30, 3000), b = R.int(30, 3000), f = function (x) { return CIB.aBase(x, 16); }; return { p: 'Suma en hexadecimal: <b class="mono">' + f(a) + '₁₆ + ' + f(b) + '₁₆</b>', a: f(a + b), n: 'base', r: f(a) + '₁₆ = ' + a + ', ' + f(b) + '₁₆ = ' + b + '; suma ' + (a + b) + ' = <b>' + f(a + b) + '₁₆</b>.' }; },
    hexResta: function () { var a = R.int(300, 4000), b = R.int(20, a - 1), f = function (x) { return CIB.aBase(x, 16); }; return { p: 'Resta en hexadecimal: <b class="mono">' + f(a) + '₁₆ − ' + f(b) + '₁₆</b>', a: f(a - b), n: 'base', r: a + ' − ' + b + ' = ' + (a - b) + ' = <b>' + f(a - b) + '₁₆</b>.' }; },
    bool1: function () {
      var A = R.int(0, 1), B = R.int(0, 1), k = R.pick([["A · B", A & B], ["A + B", A | B], ["A'", 1 - A], ["(A + B)'", 1 - (A | B)], ["A · B'", A & (1 - B)], ["A' + B", (1 - A) | B]]);
      return { p: 'Si <b>A = ' + A + '</b> y <b>B = ' + B + '</b>, ¿cuánto vale <b class="mono">' + pr(k[0]) + '</b>?', a: String(k[1]), n: 'int', r: 'Sustituye y aplica NOT (′) primero, luego AND (·) y al final OR (+): ' + pr(k[0]).replace(/A/g, A).replace(/B/g, B) + ' = <b>' + k[1] + '</b>.' };
    },
    nfilas: function () { var n = R.int(2, 6); return { p: '¿Cuántas filas tiene la tabla de verdad de una función con <b>' + n + '</b> variables?', a: String(1 << n), n: 'int', r: 'Cada variable vale 0 o 1: 2<sup>' + n + '</sup> = <b>' + (1 << n) + '</b> combinaciones.' }; },
    fila: function () {
      var e = R.pick(EXPR3), t = CIB.parse(e), m = R.int(0, 7), env = { A: (m >> 2) & 1, B: (m >> 1) & 1, C: m & 1 }, v = CIB.ev(t, env);
      return { p: 'Para <b class="mono">f = ' + e + '</b>, ¿cuánto vale f en la fila <b>A = ' + env.A + ', B = ' + env.B + ', C = ' + env.C + '</b>?', a: String(v), n: 'int', r: 'Sustituye: ' + pr(e).replace(/A/g, env.A).replace(/B/g, env.B).replace(/C/g, env.C) + ' = <b>' + v + '</b>.' };
    },
    cajaNegra: function () {
      var nom = R.pick(Object.keys(GATES)), f = GATES[nom];
      return { p: 'Una caja negra con entradas A y B produce esta tabla. ¿Qué compuerta hay dentro?' + tablaTV(['A', 'B'], function (env) { return f(env.A, env.B); }), ok: nom, no: Object.keys(GATES).filter(function (k) { return k !== nom; }).slice(0, 3), r: 'Solo la compuerta <b>' + nom + '</b> produce exactamente esas cuatro salidas.' };
    },
    mins: function () {
      var e = R.pick(EXPR3), t = CIB.parse(e), m = CIB.minterminos(t, ['A', 'B', 'C']);
      return { p: 'Escribe los mintérminos (filas donde f = 1, separados por comas) de <b class="mono">f(A, B, C) = ' + pr(e) + '</b>.', a: m.join(','), n: 'lista', ph: 'p. ej. 1,3,5', r: 'Evaluando las 8 filas, f = 1 en m(<b>' + m.join(', ') + '</b>).' };
    },
    simp: function () {
      var s = R.pick(SIMP), vs = ['A', 'B', 'C'], eq = function (x, y) { var a = CIB.parse(x), b = CIB.parse(y); return CIB.filas(vs).every(function (r) { return CIB.ev(a, r.env) === CIB.ev(b, r.env); }); };
      if (!eq(s[0], s[1]) || s[2].some(function (d) { return eq(s[0], d); })) throw new Error('Simplificación mal planteada: ' + s[0]);
      return { p: '¿A qué expresión se simplifica <b class="mono">' + pr(s[0]) + '</b>?', ok: pr(s[1]), no: s[2].map(pr), r: s[3] + '. Se comprueba con la tabla de verdad: ambas expresiones coinciden en todas las filas.' };
    },
    circ: function () {
      var e = R.pick(["A·B + C", "(A + B)'·C", "A ⊕ B", "(A·B)' + C'", "A·(B + C)"]), t = CIB.parse(e), env = { A: R.int(0, 1), B: R.int(0, 1), C: R.int(0, 1) }, v = CIB.ev(t, env);
      return { p: 'Un circuito realiza <b class="mono">' + pr(e) + '</b>. Con los interruptores en <b>A = ' + env.A + ', B = ' + env.B + ', C = ' + env.C + '</b>, ¿el LED de salida enciende (1) o no (0)?', a: String(v), n: 'int', r: 'Sustituye: ' + pr(e).replace(/A/g, env.A).replace(/B/g, env.B).replace(/C/g, env.C) + ' = <b>' + v + '</b> (' + (v ? 'enciende' : 'apagado') + ').' };
    },
    sumador: function () {
      var A = R.int(0, 1), B = R.int(0, 1), Ci = R.int(0, 1), s = A ^ B ^ Ci, c = (A & B) | (Ci & (A ^ B)), q = R.pick(['S', 'Cout']);
      return { p: 'Un <b>sumador completo</b> recibe A = ' + A + ', B = ' + B + ', C<sub>in</sub> = ' + Ci + '. ¿Cuánto vale <b>' + (q === 'S' ? 'la suma S' : 'el acarreo C<sub>out</sub>') + '</b>?', a: String(q === 'S' ? s : c), n: 'int', r: 'S = A ⊕ B ⊕ C<sub>in</sub> = ' + s + ' y C<sub>out</sub> = A·B + C<sub>in</sub>·(A ⊕ B) = ' + c + ' (en decimal, ' + A + ' + ' + B + ' + ' + Ci + ' = ' + (A + B + Ci) + ' = ' + c + '' + s + '₂, es decir, C<sub>out</sub> = ' + c + ' y S = ' + s + ').' };
    },
    prop: function () {
      var p = !!R.int(0, 1), q = !!R.int(0, 1), k = R.pick(PROP), v = k[1](p, q);
      return { p: 'Si <b>p es ' + (p ? 'verdadera' : 'falsa') + '</b> y <b>q es ' + (q ? 'verdadera' : 'falsa') + '</b>, ¿la proposición <b>' + k[0] + '</b> es V o F?', a: VF(v), n: 'vf', ph: 'V o F', r: 'Con p = ' + VF(p) + ' y q = ' + VF(q) + ': ' + k[0] + ' = <b>' + VF(v) + '</b>.' };
    },
    forSuma: function () {
      var a = R.int(1, 5), b = a + R.int(4, 12), s = R.pick([1, 2, 3]), suma = 0, n = 0; for (var i = a; i <= b; i += s) { suma += i; n++; }
      return { p: '¿Qué imprime este código?' + CIB.pre('int suma = 0;\nfor (int i = ' + a + '; i <= ' + b + '; i += ' + s + ') {\n    suma += i;\n}\nSystem.out.println(suma);'), a: String(suma), n: 'int', r: 'El ciclo se repite ' + n + ' veces con i = ' + (function () { var L = []; for (var i = a; i <= b; i += s) L.push(i); return L.join(', '); })() + '; la suma es <b>' + suma + '</b>.' };
    },
    veces: function () {
      var t = R.pick(['for', 'while', 'do']), a = R.int(0, 12), b = R.int(0, 12), n = 0, x, cod;
      if (t === 'for') { for (x = a; x < b; x++) n++; cod = 'for (int i = ' + a + '; i < ' + b + '; i++) {\n    System.out.println(i);\n}'; }
      else if (t === 'while') { x = a; while (x < b) { n++; x += 2; } cod = 'int i = ' + a + ';\nwhile (i < ' + b + ') {\n    System.out.println(i);\n    i += 2;\n}'; }
      else { x = a; do { n++; x += 3; } while (x < b); cod = 'int i = ' + a + ';\ndo {\n    System.out.println(i);\n    i += 3;\n} while (i < ' + b + ');'; }
      return { p: '¿Cuántas líneas imprime este código?' + CIB.pre(cod), a: String(n), n: 'int', r: (t === 'do' ? '<code>do-while</code> evalúa la condición al final: el cuerpo se ejecuta al menos una vez. ' : 'La condición se evalúa antes de cada vuelta; si es falsa desde el inicio, no se ejecuta ninguna. ') + 'Imprime <b>' + n + '</b> líneas.' };
    }
  };
  CIB.GEN_RETO = GEN;
  function retoItem(box, it, k, sc) {
    var d = it.g ? GEN[it.g]() : it, id = box.id + '-r' + k, cont = box.querySelector('[data-k="' + k + '"]');
    var h = '<p class="reto__p"><b>' + (k + 1) + '.</b> ' + d.p + '</p>';
    if (d.ok !== undefined) h += '<div class="mx-opciones" role="group" aria-label="Opciones de la pregunta ' + (k + 1) + '">' + R.shuffle([d.ok].concat(d.no)).map(function (o) { return '<button type="button" class="chipx mx-op" data-v="' + esc(o) + '">' + o + '</button>'; }).join('') + '</div>';
    else h += '<form class="reto__f" novalidate><label class="form-label" for="' + id + '">Tu respuesta</label><div class="reto__fila"><input class="form-control mono" id="' + id + '" autocomplete="off" spellcheck="false" placeholder="' + (d.ph || '') + '"><button type="submit" class="btn-lab">Comprobar</button></div></form>';
    h += '<p class="lab-msg reto__msg" aria-live="polite"></p>' + (it.g ? '<button type="button" class="btn-lab btn-lab--sec reto__otro">Otro</button>' : '');
    cont.innerHTML = h; sc[k] = false; cont._d = d;
  }
  CIB.reto = function (box) {
    var L; try { L = JSON.parse(box.dataset.reto); } catch (e) { return; }
    var sc = [], cuenta = document.createElement('p'); cuenta.className = 'reto__cuenta'; cuenta.setAttribute('aria-live', 'polite');
    box.innerHTML = L.map(function (x, k) { return '<div class="reto__it" data-k="' + k + '"></div>'; }).join('');
    box.appendChild(cuenta);
    var pinta = function () { var n = sc.filter(Boolean).length; cuenta.innerHTML = 'Aciertos: <b>' + n + '</b> de ' + L.length + (n === L.length ? ' · ¡Muy bien!' : ''); };
    L.forEach(function (it, k) { retoItem(box, it, k, sc); });
    var dar = function (cont, ok, d) { var k = +cont.dataset.k, m = cont.querySelector('.reto__msg'); sc[k] = ok; cont.classList.toggle('reto--ok', ok); cont.classList.toggle('reto--mal', !ok);
      m.innerHTML = (ok ? '<b>¡Correcto!</b> ' : '<b>Aún no.</b> ') + (ok || d.ok !== undefined || cont._int > 1 ? d.r : 'Revisa tu procedimiento e inténtalo otra vez; al segundo intento verás la solución.'); pinta(); };
    box.addEventListener('click', function (e) {
      var o = e.target.closest('.mx-op'), cont = e.target.closest('.reto__it'); if (!cont) return;
      if (o) { $$('.mx-op', cont).forEach(function (x) { x.classList.remove('ok', 'mal'); x.setAttribute('aria-pressed', 'false'); }); var ok = o.dataset.v === String(cont._d.ok); o.classList.add(ok ? 'ok' : 'mal'); o.setAttribute('aria-pressed', 'true'); dar(cont, ok, cont._d); return; }
      if (e.target.closest('.reto__otro')) { var k = +cont.dataset.k; cont.classList.remove('reto--ok', 'reto--mal'); cont._int = 0; retoItem(box, L[k], k, sc); pinta(); var f = cont.querySelector('input, .mx-op'); if (f) f.focus(); }
    });
    box.addEventListener('submit', function (e) {
      e.preventDefault(); var cont = e.target.closest('.reto__it'), d = cont._d, inp = cont.querySelector('input');
      if (!inp.value.trim()) { cont.querySelector('.reto__msg').textContent = 'Escribe una respuesta.'; inp.focus(); return; }
      cont._int = (cont._int || 0) + 1; dar(cont, nrm(inp.value, d.n) === nrm(d.a, d.n), d);
    });
    pinta();
  };
  document.addEventListener('DOMContentLoaded', function () { $$('.reto[data-reto]').forEach(CIB.reto); });

  /* Actividades «Inténtalo tú mismo» (README §9.3): botón con aria-expanded que muestra u oculta su contenido */
  document.addEventListener('click', function (e) {
    var amp = e.target.closest && e.target.closest('.fig-ampliar');
    if (amp) {
      var cont = amp.closest('figure, .lab-dos__fig'), svg = cont && cont.querySelector('svg'); if (!svg || !window.bootstrap) return;
      var m = document.getElementById('modal-fig');
      if (!m) { m = document.createElement('div'); m.className = 'modal fade modal-fig'; m.id = 'modal-fig'; m.tabIndex = -1; m.setAttribute('aria-labelledby', 'modal-fig-t'); m.setAttribute('aria-hidden', 'true');
        m.innerHTML = '<div class="modal-dialog modal-xl modal-dialog-scrollable"><div class="modal-content"><div class="modal-header"><h2 class="modal-title fs-5" id="modal-fig-t">Diagrama ampliado</h2><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div><div class="modal-body"></div></div></div>';
        document.body.appendChild(m); }
      var cap = cont.querySelector('figcaption'), c = svg.cloneNode(true); c.removeAttribute('id'); [].forEach.call(c.querySelectorAll('[id]'), function (x) { x.setAttribute('id', x.id + '-amp'); });
      [].forEach.call(c.querySelectorAll('[marker-end]'), function (x) { x.setAttribute('marker-end', x.getAttribute('marker-end').replace(/\)$/, '-amp)')); });
      m.querySelector('#modal-fig-t').textContent = (cap ? cap.textContent : 'Diagrama') + ' · ampliado';
      var b = m.querySelector('.modal-body'); b.innerHTML = ''; b.appendChild(c);
      window.bootstrap.Modal.getOrCreateInstance(m).show(); return;
    }
    var tr = e.target.closest && e.target.closest('.tabla-conv tbody tr');
    if (tr) { [].forEach.call(tr.parentNode.children, function (x) { x.classList.toggle('on', x === tr && !tr.classList.contains('on')); }); return; }
    var b = e.target.closest && e.target.closest('.intenta__btn'); if (!b) return;
    var cu = document.getElementById(b.getAttribute('aria-controls')); if (!cu) return;
    var abrir = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', abrir ? 'true' : 'false'); cu.hidden = !abrir;
    var s = b.closest('.intenta'); if (s) s.classList.toggle('abierta', abrir);
  });

  /* Registro de laboratorios por página: CIB.pagina('CIB1-U2-T01', fn) se ejecuta solo en esa página */
  var regs = [];
  CIB.pagina = function (codigoPag, fn) { regs.push([codigoPag, fn]); };
  document.addEventListener('DOMContentLoaded', function () {
    var c = document.body.dataset.codigo;
    regs.forEach(function (r) { if (r[0] === c) { try { r[1](); } catch (e) { console.error(e); } } });
  });

  /* =====================================================================
     PESTAÑAS TIPO PILL POR APRENDIZAJE (G92, pedido de Nekiz el 2 de enero de 2027)
     En cada lección (.leccion__body) con «Conceptos y descripciones formales» se agrupan los bloques
     (cada h3.seccion-titulo con lo que sigue hasta el siguiente) en pestañas:
       · Ejemplo (abierta por defecto): los «Ejemplo interactivo…», directo a la solución paso a paso.
       · Reglas: la parte textual (el recuadro de definición, los conceptos y los bloques sin controles).
       · Explora: simuladores, laboratorios y galerías que no son el ejemplo (solo si hay).
     La actividad «Inténtalo tú mismo» queda debajo de las pestañas, siempre visible.
     Se arma después de que los laboratorios se dibujaron (así miden su tamaño visibles).
     Una página o lección puede quedar fuera con data-sin-pills (Karnaugh ya trae las suyas).
     ===================================================================== */
  var PILL = { ej: ['Ejemplo', 'bi-play-circle'], reg: ['Reglas', 'bi-journal-text'], exp: ['Explora', 'bi-sliders'] };
  function bloqueInteractivo(els) {
    return els.some(function (el) {
      if (el.matches && el.matches('.tarjeta--lab, form, canvas')) return true;
      return !!(el.querySelector && el.querySelector('form, input, select, textarea, canvas, .tarjeta--lab, [role="slider"]'));
    });
  }
  function armaPills(body, n) {
    if (body.hasAttribute('data-sin-pills') || body.closest('[data-sin-pills]') || $('.ku-pills, .pills-apr', body)) return;
    var hijos = [].slice.call(body.children), grupos = [], antes = [], resto = [], g = null;
    hijos.forEach(function (el) {
      if (resto.length || el.matches('section.intenta, .intenta')) { resto.push(el); return; }
      if (el.matches('h3.seccion-titulo')) { g = { h: el, els: [el], t: el.textContent.trim() }; grupos.push(g); return; }
      if (g) g.els.push(el); else antes.push(el);
    });
    if (!grupos.some(function (x) { return /^Conceptos y descripciones formales/.test(x.t); })) return;
    grupos.forEach(function (x) {
      x.k = /^Ejemplo interactivo/.test(x.t) ? 'ej' : /^Conceptos y descripciones formales/.test(x.t) ? 'reg' : bloqueInteractivo(x.els.slice(1)) ? 'exp' : 'reg';
    });
    if (!grupos.some(function (x) { return x.k === 'ej'; })) grupos.forEach(function (x) { if (x.k === 'exp') x.k = 'ej'; });
    var usa = { ej: 0, reg: 0, exp: 0 }; grupos.forEach(function (x) { usa[x.k]++; });
    if (!usa.ej || !usa.reg) return;
    var sec = body.closest('section'), base = 'pa-' + ((sec && sec.id) || ('l' + n)), caja = document.createElement('div');
    caja.className = 'pills-apr';
    var tabs = document.createElement('div'); tabs.className = 'pills-apr__tabs'; tabs.setAttribute('role', 'tablist'); tabs.setAttribute('aria-label', 'Partes de este aprendizaje');
    caja.appendChild(tabs);
    var paneles = {};
    ['ej', 'reg', 'exp'].forEach(function (k) {
      if (!usa[k]) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'pill-apr'; b.id = base + '-t-' + k; b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', base + '-' + k); b.dataset.pill = k;
      b.innerHTML = '<i class="bi ' + PILL[k][1] + '" aria-hidden="true"></i><span>' + PILL[k][0] + '</span>';
      tabs.appendChild(b);
      var p = document.createElement('div'); p.className = 'pills-apr__panel'; p.id = base + '-' + k; p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', b.id);
      paneles[k] = p; caja.appendChild(p);
    });
    var ancla = antes[0] || grupos[0].h;
    body.insertBefore(caja, ancla);
    antes.forEach(function (el) { paneles.reg.appendChild(el); });
    ['ej', 'reg', 'exp'].forEach(function (k) { grupos.forEach(function (x) { if (x.k === k) x.els.forEach(function (el) { paneles[k].appendChild(el); }); }); });
    var lista = $$('[role="tab"]', tabs);
    function ir(t, foco) {
      lista.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on ? 'true' : 'false'); x.tabIndex = on ? 0 : -1; x.classList.toggle('on', on); var p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; });
      if (foco) t.focus();
      try { window.dispatchEvent(new Event('resize')); } catch (e) { /* navegador viejo */ }
    }
    lista.forEach(function (t, k) {
      t.addEventListener('click', function () { ir(t); });
      t.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (e.key === 'Home') d = -k; if (e.key === 'End') d = lista.length - 1 - k; if (!d) return; e.preventDefault(); ir(lista[(k + d + lista.length) % lista.length], true); });
    });
    caja._ir = function (k) { var t = $('[data-pill="' + k + '"]', tabs); if (t) ir(t); };
    ir(lista[0]);
  }
  /* Si un enlace o el # de la dirección lleva a algo dentro de una pestaña cerrada, se abre esa pestaña */
  function abrePillDe(el) {
    var p = el && el.closest && el.closest('.pills-apr__panel'); if (!p || !p.hidden) return;
    var caja = p.closest('.pills-apr'), t = caja && $('[aria-controls="' + p.id + '"]', caja); if (t) t.click();
  }
  CIB.pills = function () { $$('.leccion__body').forEach(function (b, i) { try { armaPills(b, i); } catch (e) { console.error(e); } }); };
  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () {
      CIB.pills();
      if (location.hash && location.hash.length > 1) { var d = document.getElementById(location.hash.slice(1)); if (d) { abrePillDe(d); } }
    }, 0);
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
      var h = a.getAttribute('href'); if (h.length < 2) return;
      abrePillDe(document.getElementById(h.slice(1)));
    }, true);
  });

  window.CIB = CIB;
})();
