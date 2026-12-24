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
  if (window.MutationObserver) new MutationObserver(function (ms) {
    var nodos = [], solos = new Set();
    ms.forEach(function (m) { if (m.type === 'attributes') { if (m.target.isConnected) solos.add(m.target); } else [].push.apply(nodos, m.addedNodes); });
    revisaTonos(nodos, Array.from(solos));
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });

  window.Util = { tex: tex, ejemplo: ejemplo, Pasos: Pasos, reduceMotion: reduce, tono: tono,
    esc: function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); } };
})();
