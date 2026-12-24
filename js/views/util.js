/* Utilidades compartidas por vistas y laboratorios: KaTeX, almacenamiento de ejemplos, pasos animados. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* KaTeX: pinta todo elemento con data-tex dentro de raiz (display si data-display). */
  function tex(raiz) {
    if (!window.katex) return;
    (raiz || document).querySelectorAll('[data-tex]').forEach(function (el) {
      try { katex.render(el.getAttribute('data-tex'), el, { throwOnError: false, displayMode: el.hasAttribute('data-display') }); }
      catch (e) { el.textContent = el.getAttribute('data-tex'); }
    });
  }

  /* Ejemplos: se guardan en localStorage (README §11.1). Los ejercicios NO usan esto. */
  var PRE = 'nequiz:ej:';
  var ejemplo = {
    leer: function (id) { try { return JSON.parse(localStorage.getItem(PRE + id)); } catch (e) { return null; } },
    guardar: function (id, datos) { try { localStorage.setItem(PRE + id, JSON.stringify(datos)); } catch (e) { /* sin almacenamiento */ } },
    borrar: function (id) { try { localStorage.removeItem(PRE + id); } catch (e) { /* nada */ } }
  };

  /* Pasos: <div class="pasos"><ol><li class="paso">…</li></ol> + botones [data-paso="prev|next|play"] */
  function Pasos(raiz, opciones) {
    this.raiz = raiz; this.op = opciones || {}; this.i = -1; this.timer = null;
    /* op.ctl: contenedor de los botones fuera de la caja de pasos; op.pausar: el botón de reproducir alterna con pausa (Cib II, checklist.json, verificación 71) */
    this.ctl = this.op.ctl || raiz;
    this.items = function () { return raiz.querySelectorAll('.paso'); };
    var self = this;
    this.ctl.querySelectorAll('[data-paso]').forEach(function (b) {
      b.addEventListener('click', function () {
        var a = b.getAttribute('data-paso');
        if (a === 'prev') self.ir(self.i - 1);
        if (a === 'next') self.ir(self.i + 1);
        if (a === 'play') self.reproducir();
      });
    });
  }
  Pasos.prototype.total = function () { return this.items().length; };
  Pasos.prototype.ir = function (n) {
    var it = this.items(), t = it.length;
    n = Math.max(-1, Math.min(n, t - 1)); this.i = n;
    it.forEach(function (li, k) {
      li.classList.toggle('visible', k <= n);
      li.classList.toggle('actual', k === n);
      li.setAttribute('aria-hidden', k <= n ? 'false' : 'true');
    });
    var c = this.ctl.querySelector('.pasos__contador') || this.raiz.querySelector('.pasos__contador');
    if (c) c.textContent = n < 0 ? 'Listo para comenzar' : 'Paso ' + (n + 1) + ' de ' + t;
    var p = this.ctl.querySelector('[data-paso="prev"]'), s = this.ctl.querySelector('[data-paso="next"]');
    if (p) p.disabled = n < 0; if (s) s.disabled = n >= t - 1;
    if (this.op.alPaso) this.op.alPaso(n);
  };
  Pasos.prototype.reiniciar = function () { this.detener(); this.ir(-1); };
  Pasos.prototype.detener = function () { clearTimeout(this.timer); this.timer = null; this.icono(false); };
  Pasos.prototype.icono = function (on) {
    var b = this.ctl.querySelector('[data-paso="play"][data-ico]'); if (!b) return;
    b.innerHTML = '<i class="bi ' + (on ? 'bi-pause-fill' : 'bi-play-fill') + '" aria-hidden="true"></i>';
    b.setAttribute('aria-label', on ? 'Pausar los pasos' : 'Reproducir los pasos'); b.title = on ? 'Pausar' : 'Reproducir'; b.setAttribute('aria-pressed', on ? 'true' : 'false');
  };
  Pasos.prototype.reproducir = function () {
    var self = this, seguir = this.op.pausar;
    if (seguir && this.timer) { this.detener(); return; }
    this.detener();
    if (reduce) { this.ir(this.total() - 1); return; }
    if (!seguir || this.i >= this.total() - 1) this.ir(-1);
    this.icono(true);
    (function sig() {
      if (self.i >= self.total() - 1) { self.timer = null; self.icono(false); return; }
      self.ir(self.i + 1);
      self.timer = setTimeout(sig, self.op.pausa ? self.op.pausa(self.i) : 1600);
    })();
  };

  /* V-130 (D11): tono AA de un color: mismo matiz y saturación (HSL) con menos luminosidad, hasta 4.6:1 contra el blanco
     y contra el pastel más oscuro de las cajas (#DFEDF9). Es el tono del texto de color y de los fondos con texto blanco;
     las figuras (fill, stroke) y las muestras de color conservan el suyo (LEC-026). Mismo cálculo que en PHP; el rojo de
     resultados es el del sitio (#C62828). Los colores que ya cumplen se devuelven igual; var(), rgb() y nombres, también. */
  var TONO = { '#E03131': '#C62828' };
  function canal(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
  function lumHex(h) { return 0.2126 * canal(parseInt(h.substr(1, 2), 16)) + 0.7152 * canal(parseInt(h.substr(3, 2), 16)) + 0.0722 * canal(parseInt(h.substr(5, 2), 16)); }
  var REF = [lumHex('#FFFFFF'), lumHex('#DFEDF9')];
  function minCr(h) { var y = lumHex(h); return Math.min.apply(null, REF.map(function (r) { return (Math.max(y, r) + 0.05) / (Math.min(y, r) + 0.05); })); }
  function aHex(c) { return '#' + c.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join('').toUpperCase(); }
  function hsl2rgb(h, s, l) {
    if (s === 0) return [l * 255, l * 255, l * 255];
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    function t(x) { if (x < 0) x += 1; if (x > 1) x -= 1; if (x < 1 / 6) return p + (q - p) * 6 * x; if (x < 1 / 2) return q; if (x < 2 / 3) return p + (q - p) * (2 / 3 - x) * 6; return p; }
    return [t(h + 1 / 3) * 255, t(h) * 255, t(h - 1 / 3) * 255];
  }
  function tono(c) {
    var h = String(c == null ? '' : c).trim();
    if (/^#[0-9a-f]{3}$/i.test(h)) h = '#' + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2) + h.charAt(3) + h.charAt(3);
    if (!/^#[0-9a-f]{6}$/i.test(h)) return c;
    h = h.toUpperCase(); if (TONO[h]) return TONO[h];
    var t = h;
    if (minCr(h) < 4.6) {
      var r = parseInt(h.substr(1, 2), 16) / 255, g = parseInt(h.substr(3, 2), 16) / 255, b = parseInt(h.substr(5, 2), 16) / 255;
      var M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m, s = 0, hu = 0;
      if (d) { s = l > 0.5 ? d / (2 - M - m) : d / (M + m); hu = (M === r ? (g - b) / d + (g < b ? 6 : 0) : M === g ? (b - r) / d + 2 : (r - g) / d + 4) / 6; }
      for (var L = l; L > 0; L -= 0.0025) { t = aHex(hsl2rgb(hu, s, L)); if (minCr(t) >= 4.6) break; }
    }
    return (TONO[h] = t);
  }
  /* --ct, --gt, --mct…: tono AA del acento (--c, --g, --mc…) que un componente trae en línea, también cuando el laboratorio
     lo crea después. El CSS los usa como var(--ct, var(--c)) solo en el texto y en los fondos con texto blanco. El tono se
     escribe siempre, aunque sea el mismo color, para que el componente no herede el tono del acento de un ancestro; si el
     acento se quita, se quita también el tono que puso este código. */
  var ACENTOS = [['--c', '--ct'], ['--g', '--gt'], ['--mc', '--mct'], ['--k', '--kt'], ['--sc', '--sct'], ['--u', '--ut'], ['--ec', '--ect']];
  var puestos = new WeakMap();
  function ponTono(el) {
    var st = el.style; if (!st) return;
    var mios = puestos.get(el);
    ACENTOS.forEach(function (p) {
      var v = st.getPropertyValue(p[0]).trim();
      if (!v) { if (mios && mios[p[1]] && st.getPropertyValue(p[1]).trim() === mios[p[1]]) { st.removeProperty(p[1]); delete mios[p[1]]; } return; }
      if (v.charAt(0) !== '#') v = getComputedStyle(el).getPropertyValue(p[0]).trim();
      var t = tono(v); if (!t || !/^#/.test(t)) return;
      var hoy = st.getPropertyValue(p[1]).trim();
      if (hoy && !(mios && mios[p[1]] === hoy)) return;   // un tono escrito por el autor se respeta
      if (hoy !== t) { st.setProperty(p[1], t); if (!mios) puestos.set(el, mios = {}); mios[p[1]] = t; }
    });
  }
  /* Colores en línea (style="color:…" o "background:…" que escriben los laboratorios, KaTeX con \color o el HTML): el
     texto de color sobre fondo claro toma su tono AA, y el fondo de color con texto blanco también. Se dejan como están
     las figuras (SVG), los elementos sin texto propio (muestras e íconos de leyenda, que deben coincidir con la figura),
     los colores claros (van sobre fondo oscuro) y lo que está sobre un fondo oscuro, un degradado o una imagen. */
  function hex6(v) {
    var m = /^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:\s*[,\/]\s*([\d.]+)(%?))?\s*\)$/.exec(v || '');
    if (m) return m[4] != null && parseFloat(m[4]) < (m[5] ? 100 : 1) ? null : aHex([+m[1], +m[2], +m[3]]);
    v = String(v || '').trim();
    if (/^#[0-9a-f]{3}$/i.test(v)) v = '#' + v.charAt(1) + v.charAt(1) + v.charAt(2) + v.charAt(2) + v.charAt(3) + v.charAt(3);
    return /^#[0-9a-f]{6}$/i.test(v) ? v.toUpperCase() : null;
  }
  function fondoDe(el, memo) {
    var vistos = [], f = '#FFFFFF';
    for (var n = el; n && n.nodeType === 1; n = n.parentElement) {
      if (memo.has(n)) { f = memo.get(n); break; }
      vistos.push(n);
      var cs = getComputedStyle(n);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') { f = null; break; }
      var h = hex6(cs.backgroundColor); if (h) { f = h; break; }
    }
    vistos.forEach(function (v) { memo.set(v, f); });
    return f;
  }
  function tonosEnLinea(lista) {
    var memo = new Map(), cambios = [];
    lista.forEach(function (el) {
      var st = el.style; if (!st || el instanceof SVGElement || !(st.color || st.backgroundColor || st.background)) return;
      if (!el.textContent || !el.textContent.trim()) return;
      /* con var(…) el valor en línea no dice el color: se toma el calculado (en el atajo background, el
         background-color en línea queda vacío mientras no se sustituye la variable) */
      var cs = null, cal = function () { return cs || (cs = getComputedStyle(el)); };
      var c = hex6(st.color) || (/var\(/.test(st.color) ? hex6(cal().color) : null);
      var b = hex6(st.backgroundColor) || (/var\(/.test(st.backgroundColor || st.background || '') ? hex6(cal().backgroundColor) : null), t;
      if (c && lumHex(c) <= 0.4 && (t = tono(c)) !== c) { var f = fondoDe(el, memo); if (f && lumHex(f) >= 0.5) cambios.push([st, 'color', t]); }
      if (b && (t = tono(b)) !== b) { var k = hex6(cal().color); if (k && lumHex(k) >= 0.85) cambios.push([st, 'background-color', t]); }
    });
    cambios.forEach(function (x) { x[0].setProperty(x[1], x[2], x[0].getPropertyPriority(x[1])); });
  }
  /* nodos: los que se agregaron (se revisa todo su contenido); solos: aquellos cuyo style cambió (solo ellos) */
  function revisaTonos(nodos, solos) {
    var lista = (solos || []).slice();
    nodos.forEach(function (n) { if (!n || n.nodeType !== 1) return; lista.push(n); [].push.apply(lista, n.querySelectorAll('[style]')); });
    lista.forEach(ponTono); tonosEnLinea(lista);
  }
  revisaTonos([document.documentElement]);

  /* V-130 (D12) · Área táctil de las piezas de figura (SVG) en el celular (hasta 576 px; Filosofía queda fuera).
     Cada grupo interactivo (role="button", "slider"…, o tabindex="0") recibe como último hijo un rectángulo
     transparente (rect.tt-hit) que mide al menos MIN_T px de pantalla. Crece desde el centro de la pieza, no pasa de
     la mitad del hueco que la separa de otra pieza interactiva (así no le quita los toques a su vecina) y no sale de
     la figura. La figura no cambia: el rectángulo no se pinta y hereda pointer-events del grupo. En la PC no se pone.
     Se recalcula cuando la figura se dibuja de nuevo, cambia de tamaño (girar el teléfono, vista ampliada) o se
     mueve una pieza (Util.tactil()). */
  var CEL = window.matchMedia ? window.matchMedia('(max-width:576px)') : null, MIN_T = 46, pendT = 0, nHitsT = 0;
  var ROLES_T = ['button', 'slider', 'tab', 'checkbox', 'radio', 'switch', 'option', 'link', 'menuitem', 'spinbutton'];
  var OBJ_T = ROLES_T.map(function (r) { return '[role="' + r + '"]'; }).concat('[tabindex="0"]', 'a[href]').join(',');
  var OBJ_SVG = OBJ_T.split(',').map(function (x) { return 'svg ' + x; }).join(',');
  var RO_T = window.ResizeObserver ? new ResizeObserver(function () { programaT(); }) : null, vigiladosT = new WeakSet(), esperaT = new WeakMap();
  function conTactil() { var c = (document.body && document.body.getAttribute('data-codigo')) || ''; return !!(CEL && CEL.matches) && !/^FIL/i.test(c); }
  function programaT() { if (!pendT) pendT = setTimeout(function () { pendT = 0; tactil(); }, 120); }
  function esHitT(n) { return n.nodeType === 1 && n.classList && n.classList.contains('tt-hit'); }
  /* px de pantalla por unidad de la figura según su caja (sin las transformaciones CSS de sus ancestros, p. ej. una
     animación de entrada de la tarjeta) y la parte visible de la figura en sus unidades */
  function escalaT(s) {
    var cw = s.clientWidth, ch = s.clientHeight; if (!cw || !ch) return null;
    var vb = s.viewBox && s.viewBox.baseVal;
    if (!vb || !vb.width || !vb.height) return { kx: 1, ky: 1, clip: { l: 0, t: 0, r: cw, b: ch } };
    var kx = cw / vb.width, ky = ch / vb.height, par = s.preserveAspectRatio && s.preserveAspectRatio.baseVal;
    if (!par || par.align !== 1) kx = ky = Math.min(kx, ky);   // align 1 = none (se estira); si no, «meet»
    return { kx: kx, ky: ky, clip: { l: vb.x, t: vb.y, r: vb.x + vb.width, b: vb.y + vb.height } };
  }
  /* caja de la geometría de el en unidades de la figura (inv: inversa de la matriz de pantalla de la figura) y la
     matriz que lleva de las unidades de el a las de la figura */
  function cajaT(el, inv) {
    var b, m; try { b = el.getBBox(); m = el.getScreenCTM(); } catch (e) { return null; }
    if (!m || !b || !(b.width || b.height)) return null;
    m = inv.multiply(m);
    var xs = [], ys = [];
    [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]].forEach(function (q) { xs.push(m.a * q[0] + m.c * q[1] + m.e); ys.push(m.b * q[0] + m.d * q[1] + m.f); });
    return { l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys), m: m };
  }
  /* las piezas que aún cambian de forma o de lugar (entrada con escala, transición corta de transform…) se miden cuando
     terminan; no se esperan las animaciones que no mueven la geometría (opacidad, color, trazo que se dibuja), las
     infinitas ni las largas, y una figura que se anima sin parar no se espera más de una vez cada 5 s */
  var GEOM_T = /^(transform|translate|scale|rotate|d|r|rx|ry|cx|cy|x|y|width|height|font-?size|offset-?distance|offsetDistance)$/i;
  function mueveT(a) {
    if (a.transitionProperty) return GEOM_T.test(a.transitionProperty);
    var kf = []; try { kf = a.effect.getKeyframes(); } catch (e) { return true; }
    return kf.some(function (k) { return Object.keys(k).some(function (p) { return GEOM_T.test(p); }); });
  }
  function animadaT(s) {
    if (!s.getAnimations) return false;
    var hoy = Date.now(), w = esperaT.get(s); if (w && (w.pend || hoy - w.t < 5000)) return !!w.pend;
    var an = s.getAnimations({ subtree: true }).filter(function (a) {
      if (a.playState !== 'running' || !a.effect || !a.effect.getComputedTiming) return false;
      var t = a.effect.getComputedTiming(), falta = t.endTime - (t.localTime || 0);
      return isFinite(t.endTime) && falta > 0 && falta < 4000 && mueveT(a);
    });
    if (!an.length) return false;
    var e = { pend: true, t: hoy }; esperaT.set(s, e);
    Promise.all(an.map(function (a) { return a.finished.catch(function () {}); })).then(function () { e.pend = false; e.t = Date.now(); programaT(); });
    return true;
  }
  /* un eje: [v0, v1] es la pieza y [m0, m1] los límites; mide al menos min sin salir de los límites */
  function tramoT(v0, v1, m0, m1, min) {
    var S = Math.max(v1 - v0, min), c = (v0 + v1) / 2, a = c - S / 2, b = c + S / 2;
    if (a < m0) { b = Math.min(m1, b + (m0 - a)); a = m0; }
    if (b > m1) { a = Math.max(m0, a - (b - m1)); b = m1; }
    return [Math.min(a, v0), Math.max(b, v1)];
  }
  /* límites de cada pieza: con cada vecina se elige el eje que las separa (el que no estorba a ninguna de las dos o,
     si no, el de mayor hueco) y la frontera queda a la mitad del hueco; la elección es la misma para las dos. Dos
     piezas que se tocan (o se enciman menos de 1 px, por redondeo) quedan separadas por su borde común. Todo va en
     unidades de la figura: mx, my son MIN_T px y tx, ty 1 px. */
  function planT(ts, clip, mx, my, tx, ty) {
    ts.forEach(function (T) { var b = T.b; T.ex = T.crece ? Math.max(0, mx - (b.r - b.l)) / 2 : 0; T.ey = T.crece ? Math.max(0, my - (b.b - b.t)) / 2 : 0; });
    ts.forEach(function (T) {
      if (!T.crece || (!T.ex && !T.ey)) return;
      var b = T.b, L = { l: clip.l, r: clip.r, t: clip.t, b: clip.b };
      ts.forEach(function (N) {
        if (N === T) return; var n = N.b;
        var der = n.l >= b.r - tx, izq = !der && b.l >= n.r - tx, aba = n.t >= b.b - ty, arr = !aba && b.t >= n.b - ty;
        var gx = der ? Math.max(0, n.l - b.r) : izq ? Math.max(0, b.l - n.r) : -1, gy = aba ? Math.max(0, n.t - b.b) : arr ? Math.max(0, b.t - n.b) : -1;
        if (gx < 0 && gy < 0) return;   // se enciman: nada que separar
        var okX = gx >= 0 && Math.max(T.ex, N.ex) <= gx / 2, okY = gy >= 0 && Math.max(T.ey, N.ey) <= gy / 2;
        var ejeX = okX && !okY ? true : okY && !okX ? false : gx * my >= gy * mx;   // huecos comparados en px
        if (ejeX) { if (der) L.r = Math.min(L.r, (b.r + n.l) / 2); else L.l = Math.max(L.l, (b.l + n.r) / 2); }
        else { if (aba) L.b = Math.min(L.b, (b.b + n.t) / 2); else L.t = Math.max(L.t, (b.t + n.b) / 2); }
      });
      var x = tramoT(b.l, b.r, Math.min(L.l, b.l), Math.max(L.r, b.r), mx), y = tramoT(b.t, b.b, Math.min(L.t, b.t), Math.max(L.b, b.b), my);
      T.H = { l: x[0], r: x[1], t: y[0], b: y[1] };
    });
  }
  function tactil() {
    var hits = [].slice.call(document.querySelectorAll('rect.tt-hit'));
    if (!conTactil()) { hits.forEach(function (h) { if (h.parentNode) h.parentNode.removeChild(h); }); nHitsT = 0; return; }
    hits.forEach(function (h) { h.setAttribute('display', 'none'); });   // para medir solo la pieza
    var por = new Map();
    [].forEach.call(document.querySelectorAll(OBJ_SVG), function (el) {
      if (el.closest('header, footer')) return;
      var s = el.ownerSVGElement; while (s && s.ownerSVGElement) s = s.ownerSVGElement;
      if (!s) return; if (!por.has(s)) por.set(s, []); por.get(s).push(el);
    });
    var planes = [];
    por.forEach(function (els, s) {
      if (RO_T && !vigiladosT.has(s)) { vigiladosT.add(s); RO_T.observe(s); }
      var k = escalaT(s), ms = s.getScreenCTM(), inv; if (!k || !ms) return;
      try { inv = ms.inverse(); } catch (e) { return; }
      if (animadaT(s)) return;
      var ts = [];
      els.forEach(function (el) { var b = cajaT(el, inv); if (b) ts.push({ el: el, b: b, crece: el.tagName.toLowerCase() === 'g' }); });
      planT(ts, k.clip, MIN_T / k.kx, MIN_T / k.ky, 1 / k.kx, 1 / k.ky);
      ts.forEach(function (T) { if (T.H) planes.push(T); });
    });
    planes.forEach(function (T) {
      var inv, H = T.H, xs = [], ys = []; try { inv = T.b.m.inverse(); } catch (e) { return; }
      [[H.l, H.t], [H.r, H.t], [H.l, H.b], [H.r, H.b]].forEach(function (q) { xs.push(inv.a * q[0] + inv.c * q[1] + inv.e); ys.push(inv.b * q[0] + inv.d * q[1] + inv.f); });
      var x = Math.min.apply(null, xs), y = Math.min.apply(null, ys), g = T.el, h = null;
      for (var c = g.lastElementChild; c; c = c.previousElementSibling) if (esHitT(c)) { h = c; break; }
      if (!h) { h = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); h.setAttribute('class', 'tt-hit'); h.setAttribute('aria-hidden', 'true'); h.setAttribute('style', 'fill:transparent!important;stroke:none!important'); }
      h.setAttribute('x', x.toFixed(2)); h.setAttribute('y', y.toFixed(2));
      h.setAttribute('width', (Math.max.apply(null, xs) - x).toFixed(2)); h.setAttribute('height', (Math.max.apply(null, ys) - y).toFixed(2));
      h.removeAttribute('display');
      if (g.lastElementChild !== h) g.appendChild(h);
    });
    hits.forEach(function (h) { if (h.getAttribute('display') === 'none' && h.parentNode) h.parentNode.removeChild(h); });
    nHitsT = document.querySelectorAll('rect.tt-hit').length;
  }
  /* ¿la mutación agrega o quita piezas de una figura con piezas interactivas? (los rect.tt-hit no cuentan) */
  function tocaFiguraT(m) {
    var ns = [].slice.call(m.addedNodes).concat([].slice.call(m.removedNodes)).filter(function (n) { return n.nodeType === 1; });
    if (!ns.length || ns.every(esHitT)) return false;
    var s = m.target.closest ? m.target.closest('svg') : null;
    if (s) return !!s.querySelector(OBJ_T);
    return ns.some(function (n) { return n.tagName && (n.tagName.toLowerCase() === 'svg' ? !!n.querySelector(OBJ_T) : !!(n.querySelector && n.querySelector(OBJ_SVG))); });
  }
  /* para las figuras que cambian su trazo en el celular: unidades del viewBox (de ancho W) que ocupan px pixeles de
     pantalla (MIN_T si no se dice); 0 en la PC, en Filosofía o si la figura aún no se ve */
  function unidadesTactiles(svg, W, px) {
    if (!conTactil() || !svg) return 0; var w = svg.getBoundingClientRect().width;
    return w > 0 ? (px || MIN_T) * W / w : 0;
  }
  /* fn() cuando cambia el ancho de la figura (se ve por primera vez, se gira el teléfono, vista ampliada) */
  function alCambiarAncho(svg, fn) {
    if (!svg || !window.ResizeObserver || svg.__ttRO) return;
    svg.__ttW = Math.round(svg.getBoundingClientRect().width);
    svg.__ttRO = new ResizeObserver(function () { var w = Math.round(svg.getBoundingClientRect().width); if (Math.abs(w - svg.__ttW) > 1) { svg.__ttW = w; fn(); } });
    svg.__ttRO.observe(svg);
  }
  if (CEL) { if (CEL.addEventListener) CEL.addEventListener('change', programaT); else if (CEL.addListener) CEL.addListener(programaT); }
  window.addEventListener('load', programaT);
  programaT();

  if (window.MutationObserver) new MutationObserver(function (ms) {
    var nodos = [], solos = new Set(), vigila = nHitsT > 0 || conTactil(), fig = false;
    ms.forEach(function (m) { if (m.type === 'attributes') { if (m.target.isConnected) solos.add(m.target); } else { [].push.apply(nodos, m.addedNodes); if (vigila && !fig && tocaFiguraT(m)) fig = true; } });
    revisaTonos(nodos, Array.from(solos));
    if (fig) programaT();
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });

  window.Util = { tex: tex, ejemplo: ejemplo, Pasos: Pasos, reduceMotion: reduce, tono: tono,
    tactil: programaT, unidadesTactiles: unidadesTactiles, alCambiarAncho: alCambiarAncho,
    esc: function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); } };
})();
