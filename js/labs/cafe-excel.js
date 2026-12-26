/* EXCEL · SI, Y, O y NO (G47, G48). Colores: css/main.css, «Paleta común».
   #xl-mini (3.5): la misma decisión con Y y con O. · #cafe (3.11): ejercicio final «¿Puedo preparar un café?»: diagrama de flujo (el motor js/3d/c3d.js lo
   construye en 3D con three.js a partir de este SVG) y hoja de cálculo por pasos con las mismas cuatro celdas. */
(function () {
  'use strict';
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function vf(v) { return v ? 'VERDADERO' : 'FALSO'; }
  /* colorea las funciones de una fórmula */
  function pinta(f) { return esc(f).replace(/\b(SI|NO|Y|O)\(/g, function (m, k) { return '<b class="op-' + { SI: 'si', NO: 'not', Y: 'and', O: 'or' }[k] + '">' + k + '</b>('; }); }

  /* ---------- 3.5 · la misma decisión con Y y con O ---------- */
  function mini(r) {
    function calc() {
      var a = parseFloat($('[name="cal"]', r).value), b = parseFloat($('[name="asi"]', r).value), sal = $('.xl-sal', r);
      if (!(a >= 0 && a <= 10 && b >= 0 && b <= 100)) { sal.innerHTML = '<p class="xl-err">Escribe una calificación de 0 a 10 y una asistencia de 0 a 100.</p>'; return; }
      var c1 = a >= 6, c2 = b >= 80;
      sal.innerHTML = '<p>A2&gt;=6 es <b>' + vf(c1) + '</b> y B2&gt;=80 es <b>' + vf(c2) + '</b>.</p>' + [['and', 'Y', c1 && c2], ['or', 'O', c1 || c2]].map(function (x) {
        return '<div class="xl-f op-' + x[0] + '"><code>' + pinta('=SI(' + x[1] + '(A2>=6, B2>=80), "Aprobado", "No aprobado")') + '</code><b>' + (x[2] ? 'Aprobado' : 'No aprobado') + '</b></div>'; }).join('');
    }
    r.addEventListener('input', calc); calc();
  }

  /* ---------- 3.11 · café ---------- */
  var COND = ['¿Quieres café?', '¿Tienes azúcar?', '¿Tienes taza?', '¿Tienes cuchara?'], FALTA = ['Hoy no quieres', 'Consigue azúcar', 'Consigue taza', 'Consigue cuchara'];
  function todos(v, i, n) { for (; i < n; i++) if (!v[i]) return false; return true; }
  function alguno(v, i, n) { for (; i < n; i++) if (v[i]) return true; return false; }
  var PASOS = [
    { n: 2, t: 'Dos celdas y la función Y', f: '=SI(Y(B2, B3), "Café con azúcar", "Todavía no")', r: function (v) { return v[0] && v[1] ? 'Café con azúcar' : 'Todavía no'; }, par: 1, h: 'Cada condición vive en su propia celda: B2 y B3. <b class="op-and">Y</b> da VERDADERO solo si las dos lo son.' },
    { n: 2, t: 'Cambia Y por O', f: '=SI(O(B2, B3), "Se cumple al menos una", "No se cumple ninguna")', r: function (v) { return v[0] || v[1] ? 'Se cumple al menos una' : 'No se cumple ninguna'; }, par: 1, h: 'Con las mismas celdas, <b class="op-or">O</b> da VERDADERO si al menos una lo es. Pon una celda en FALSO y compara.' },
    { n: 3, t: 'Agrega la taza', f: '=SI(Y(B2, B3, B4), "Falta revisar la cuchara", "Todavía no")', r: function (v) { return todos(v, 0, 3) ? 'Falta revisar la cuchara' : 'Todavía no'; }, par: 1, h: 'Una celda nueva, B4, entra a la función <b class="op-and">Y</b>. Ahora se necesitan las tres.' },
    { n: 4, t: 'Agrega la cuchara', f: '=SI(Y(B2, B3, B4, B5), "Tienes todo", "Todavía no")', r: function (v) { return todos(v, 0, 4) ? 'Tienes todo' : 'Todavía no'; }, par: 1, h: 'Con cuatro condiciones, una sola en FALSO cambia el resultado de <b class="op-and">Y</b>.' },
    { n: 4, t: 'Usa NO', f: '=SI(NO(B2), "Hoy no quieres café", "Sí quieres: revisa lo demás")', r: function (v) { return !v[0] ? 'Hoy no quieres café' : 'Sí quieres: revisa lo demás'; }, h: '<b class="op-not">NO</b> invierte la celda: si B2 es FALSO, NO(B2) es VERDADERO.' },
    { n: 4, t: 'Junta O con NO', f: '=SI(O(NO(B3), NO(B4), NO(B5)), "Te falta algo", "No te falta nada")', r: function (v) { return !v[1] || !v[2] || !v[3] ? 'Te falta algo' : 'No te falta nada'; }, h: 'Basta con que falte una cosa: por eso se usa <b class="op-or">O</b> con tres <b class="op-not">NO</b>.' },
    { n: 4, t: 'La fórmula completa', f: '=SI(NO(B2), "Hoy no quieres café", SI(Y(B3, B4, B5), "¡Ya puedes preparar el café!", "Todavía no: te falta algo"))', r: function (v) { return !v[0] ? 'Hoy no quieres café' : todos(v, 1, 4) ? '¡Ya puedes preparar el café!' : 'Todavía no: te falta algo'; }, h: 'Un <b class="op-si">SI</b> dentro de otro sigue el mismo camino que el diagrama.' }
  ];
  function diagrama(svg, v) {
    var W = 460, cx = 160, h = 96, y0 = 70, paso = 128, on = '#2F855A', off = '#94A3B8', s = '', sigue = true, fin = y0 + 4 * paso + 6;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + (fin + 72));
    function linea(d, a) { return '<path d="' + d + '" fill="none" stroke="' + (a ? on : off) + '" stroke-width="' + (a ? 5 : 2.5) + '"/>'; }
    function punta(x, y, dir, a) { return '<path d="' + (dir ? 'M' + (x - 11) + ' ' + (y - 8) + ' L' + x + ' ' + y + ' L' + (x - 11) + ' ' + (y + 8) : 'M' + (x - 8) + ' ' + (y - 11) + ' L' + x + ' ' + y + ' L' + (x + 8) + ' ' + (y - 11)) + ' Z" fill="' + (a ? on : off) + '"/>'; }
    function caja(x, y, w, t, bg, b, a) { return '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="46" rx="12" fill="' + bg + '" stroke="' + b + '" stroke-width="' + (a ? 4.5 : 2) + '"/><text x="' + (x + w / 2) + '" y="' + (y + 30) + '" text-anchor="middle" class="cafe-t">' + t + '</text></g>'; }
    s += linea('M' + cx + ' 50 V' + (y0 - 8), true) + punta(cx, y0, 0, true) + caja(cx - 65, 6, 130, 'Inicio', '#ECEBFB', '#3730A3', true);
    COND.forEach(function (c, i) {
      var y = y0 + i * paso, m = y + h / 2, aqui = sigue, si = aqui && v[i], no = aqui && !v[i], q = c.replace('?', '').split(' ');
      s += linea('M' + cx + ' ' + (y + h) + ' V' + (y + paso - 8), si) + punta(cx, y + paso, 0, si) + linea('M' + (cx + 135) + ' ' + m + ' H' + (cx + 160), no) + punta(cx + 170, m, 1, no);
      s += '<g class="cafe-d" data-cafe="' + i + '" role="button" tabindex="0" aria-pressed="' + !!v[i] + '" aria-label="' + c + ' ' + (v[i] ? 'Sí' : 'No') + '. Activa para cambiar"><path d="M' + cx + ' ' + y + ' L' + (cx + 138) + ' ' + m + ' L' + cx + ' ' + (y + h) + ' L' + (cx - 138) + ' ' + m + ' Z" fill="' + (aqui ? '#ECEBFB' : '#F8FAFC') + '" stroke="#3730A3" stroke-width="' + (aqui ? 4.5 : 2) + '"/>' +
        '<text x="' + cx + '" y="' + (m - 4) + '" text-anchor="middle" class="cafe-t">' + q[0] + '</text><text x="' + cx + '" y="' + (m + 20) + '" text-anchor="middle" class="cafe-t">' + q[1] + '?</text></g>';
      s += '<text x="' + (cx + 12) + '" y="' + (y + h + 23) + '" class="cafe-t cafe-si">Sí</text><text x="' + (cx + 128) + '" y="' + (m - 16) + '" class="cafe-t cafe-no">No</text>';
      var p = FALTA[i].split(' '), corte = i ? 1 : 2, X = cx + 172, w = 120;
      s += '<g><rect x="' + X + '" y="' + (m - 32) + '" width="' + w + '" height="64" rx="10" fill="' + (no ? '#FCECEA' : '#fff') + '" stroke="#C0392B" stroke-width="' + (no ? 4.5 : 2) + '"/><text x="' + (X + w / 2) + '" y="' + (m - 5) + '" text-anchor="middle" class="cafe-t">' + p.slice(0, corte).join(' ') + '</text><text x="' + (X + w / 2) + '" y="' + (m + 19) + '" text-anchor="middle" class="cafe-t">' + p.slice(corte).join(' ') + '</text></g>';
      sigue = si;
    });
    s += caja(cx - 120, fin - 6, 240, 'Preparar el café', sigue ? '#D9F2E3' : '#fff', '#2F855A', sigue);
    svg.innerHTML = s;
  }
  function cafe(r) {
    var v = [true, true, false, true], k = 0, svg = $('#cafe-flujo', r), hoja = $('.xl-hoja', r), sal = $('.xl-sal', r), nav = $('.xl-pasos', r);
    nav.innerHTML = PASOS.map(function (p, i) { return '<button type="button" data-paso="' + i + '" aria-label="Paso ' + (i + 1) + ': ' + p.t + '">' + (i + 1) + '</button>'; }).join('');
    function dibuja() {
      var p = PASOS[k], res = p.r(v), f = p.n + 3;
      diagrama(svg, v);
      [].forEach.call(nav.children, function (b, i) { if (i === k) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
      $('.xl-tit', r).textContent = 'Paso ' + (k + 1) + ' de ' + PASOS.length + '. ' + p.t; $('.xl-exp', r).innerHTML = p.h;
      $('.xl-barra', r).innerHTML = '<span class="xl-ref">B' + f + '</span><code>' + pinta(p.f) + '</code>';
      hoja.innerHTML = '<thead><tr><td></td><th scope="col">A</th><th scope="col">B</th></tr></thead><tbody><tr><th scope="row">1</th><td><b>Condición</b></td><td><b>¿Se cumple?</b></td></tr>' + COND.slice(0, p.n).map(function (c, i) {
        return '<tr><th scope="row">' + (i + 2) + '</th><td>' + c + '</td><td><button type="button" class="xl-vf' + (v[i] ? ' si' : '') + '" data-celda="' + i + '" aria-pressed="' + v[i] + '" aria-label="Celda B' + (i + 2) + ', ' + c + ' ' + vf(v[i]) + '">' + vf(v[i]) + '</button></td></tr>'; }).join('') +
        '<tr><th scope="row">' + (f - 1) + '</th><td>&nbsp;</td><td></td></tr><tr class="xl-res"><th scope="row">' + f + '</th><td><b>Resultado</b></td><td><b>' + res + '</b></td></tr></tbody>';
      sal.innerHTML = p.par ? '<p>Con estas celdas:</p><div class="xl-par"><span class="op-and"><b>Y</b> = ' + vf(todos(v, 0, p.n)) + '</span><span class="op-or"><b>O</b> = ' + vf(alguno(v, 0, p.n)) + '</span></div>' : '';
      $('[data-ir="-1"]', r).disabled = !k; $('[data-ir="1"]', r).disabled = k === PASOS.length - 1;
    }
    function cambia(i, sel) { v[i] = !v[i]; dibuja(); var b = $(sel, r); if (b) b.focus({ preventScroll: true }); }
    r.addEventListener('click', function (e) {
      var c = e.target.closest('[data-celda]'), d = e.target.closest('[data-cafe]'), p = e.target.closest('[data-paso]'), a = e.target.closest('[data-ir]');
      if (c) cambia(+c.dataset.celda, '[data-celda="' + c.dataset.celda + '"]'); else if (d) cambia(+d.dataset.cafe, '[data-cafe="' + d.dataset.cafe + '"]');
      else if (p) { k = +p.dataset.paso; dibuja(); } else if (a) { k = Math.max(0, Math.min(PASOS.length - 1, k + +a.dataset.ir)); dibuja(); }
    });
    r.addEventListener('keydown', function (e) { var d = e.target.closest('[data-cafe]'); if (d && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); cambia(+d.dataset.cafe, '[data-cafe="' + d.dataset.cafe + '"]'); } });
    dibuja();
  }
  function inicia() { var a = $('#xl-mini'), b = $('#cafe'); if (a) mini(a); if (b) cafe(b); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else inicia();
})();
