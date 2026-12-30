/* ==========================================================================
   Cifras que ruedan (contador tipo odómetro) · Estadística I y II
   Idea y movimiento tomados de «Number Ticker» de affectUI (MIT, (c) 2026 Florian Höller,
   https://github.com/flohoeller/affectui), reescrito en JS sin React ni dependencias.

   Qué hace: cuando un laboratorio escribe un resultado en una tarjeta de resultado
   (.kpi .kv, .est-kpi .kv) o en una píldora de datos (.stat-pill b), cada dígito rueda
   hasta su valor: sube si el número crece y baja si disminuye. La primera vez cuenta
   desde 0, cuando la tarjeta llega a la pantalla. Solo se mueven los dígitos: el signo,
   el punto decimal, la coma y el % se quedan quietos. El texto final es exactamente el que
   escribió el laboratorio (Regla 10.2 intacta) y al terminar se deja como texto normal.

   No anima: con «menos movimiento» (prefers-reduced-motion), al imprimir, ni valores que no
   sean un número simple (fracciones con KaTeX, «—», texto). El lector de pantalla lee el
   número final desde el inicio.
   ========================================================================== */
(function () {
  'use strict';
  if (!window.MutationObserver || !document.querySelectorAll) return;
  var mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;
  var SEL = '.kpi .kv, .est-kpi .kv, .stat-pill b';
  var NUM = /^[−-]?\d[\d,]*(\.\d+)?\s?%?$/;
  var DUR = 900;
  var previos = {};               /* último valor mostrado en cada lugar, para rodar desde ahí */
  var css = '.cf-roll{display:inline-flex;align-items:flex-end;white-space:nowrap}' +
    '.cf-col{display:inline-block;height:1.2em;line-height:1.2em;overflow:hidden;vertical-align:bottom}' +
    '.cf-pila{display:flex;flex-direction:column;will-change:transform}' +
    '.cf-pila>span,.cf-ch{display:block;height:1.2em;line-height:1.2em;text-align:center}' +
    '.cf-ch{display:inline-block}' +
    '.cf-oc{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}';

  function quieto() { return !!(mq && mq.matches) || document.documentElement.classList.contains('no-anim'); }
  function clave(el) {
    var c = el.closest('[id]'), p = el.closest('.kpi, .est-kpi, .stat-pill'), l = p && p.querySelector('.kl');
    var hermanos = c ? Array.prototype.indexOf.call(c.querySelectorAll(SEL), el) : -1;
    return (c ? c.id : '') + '|' + (l ? l.textContent : (p ? p.firstChild && p.firstChild.textContent : '')) + '|' + hermanos;
  }
  /* dígitos de derecha a izquierda (el de las unidades conserva su lugar aunque el número crezca) */
  function digitos(t) { var d = []; for (var i = t.length - 1; i >= 0; i--) if (t[i] >= '0' && t[i] <= '9') d.push(+t[i]); return d; }

  function rodar(el, txt, antes) {
    var nuevos = digitos(txt), viejos = antes ? digitos(antes) : [], baja = antes && parseFloat(antes.replace('−', '-').replace(/,/g, '')) > parseFloat(txt.replace('−', '-').replace(/,/g, ''));
    var html = '<span class="cf-oc">' + txt + '</span><span class="cf-roll" aria-hidden="true">', k = nuevos.length;
    for (var i = 0; i < txt.length; i++) {
      var c = txt[i];
      if (c >= '0' && c <= '9') {
        k--;
        /* pila 0…9 y otra vez 0…9: rueda siempre en el sentido del cambio */
        var pila = ''; for (var j = 0; j < 20; j++) pila += '<span>' + (j % 10) + '</span>';
        html += '<span class="cf-col"><span class="cf-pila" data-a="' + (viejos[k] == null ? 0 : viejos[k]) + '" data-b="' + nuevos[k] + '" data-n="' + k + '">' + pila + '</span></span>';
      } else html += '<span class="cf-ch">' + (c === ' ' ? '&nbsp;' : c) + '</span>';
    }
    el.__cf = txt;
    el.innerHTML = html + '</span>';
    var pilas = el.querySelectorAll('.cf-pila');
    Array.prototype.forEach.call(pilas, function (p) {
      var a = +p.dataset.a, b = +p.dataset.b;
      /* posición de salida y de llegada dentro de las 20 casillas */
      var de = baja ? a + 10 : a, a2 = baja ? (b > a ? b : b + 10) : (b >= a ? b : b + 10);
      if (a === b && antes) de = a2 = b;
      p.style.transform = 'translateY(' + (-de * 5) + '%)';
      p.__fin = 'translateY(' + (-a2 * 5) + '%)';
      p.style.transition = 'transform ' + DUR + 'ms cubic-bezier(.2,.8,.2,1) ' + (+p.dataset.n * 45) + 'ms';
    });
    el.getBoundingClientRect();   /* fija la posición de salida antes de rodar */
    requestAnimationFrame(function () { Array.prototype.forEach.call(pilas, function (p) { p.style.transform = p.__fin; }); });
    clearTimeout(el.__cfT);
    el.__cfT = setTimeout(function () { if (el.__cf === txt) { el.textContent = txt; } }, DUR + pilas.length * 45 + 80);
  }

  var io = window.IntersectionObserver ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); iniciar(e.target); } });
  }, { threshold: 0.4 }) : null;

  function iniciar(el) {
    var txt = el.__cfPend; el.__cfPend = null;
    if (txt == null || !el.isConnected) return;
    var k = clave(el), antes = previos[k];
    previos[k] = txt;
    if (antes === txt) return;
    rodar(el, txt, antes);
  }
  function revisar(el) {
    if (el.__cfRodando || el.querySelector('.katex, .cf-roll')) return;
    var txt = (el.textContent || '').trim();
    if (!NUM.test(txt) || el.__cf === txt) return;
    if (quieto()) { previos[clave(el)] = txt; return; }
    el.__cfPend = txt;
    if (io) io.observe(el); else iniciar(el);
  }
  function buscar(n) {
    if (n.nodeType !== 1) n = n.parentElement;
    if (!n || (n.closest && n.closest('.cf-roll'))) return;
    if (n.matches && n.matches(SEL)) revisar(n);
    if (n.querySelectorAll) Array.prototype.forEach.call(n.querySelectorAll(SEL), revisar);
    else if (n.closest) { var c = n.closest(SEL); if (c) revisar(c); }
  }

  function arrancar() {
    var st = document.createElement('style'); st.id = 'cf-estilos'; st.textContent = css; document.head.appendChild(st);
    Array.prototype.forEach.call(document.querySelectorAll(SEL), revisar);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'characterData') { var p = m.target.parentElement, c = p && p.closest(SEL); if (c) revisar(c); return; }
        Array.prototype.forEach.call(m.addedNodes, buscar);
        var t = m.target, c2 = t.closest && t.closest(SEL); if (c2) revisar(c2);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    /* al imprimir, todo queda en su texto final */
    window.addEventListener('beforeprint', function () {
      Array.prototype.forEach.call(document.querySelectorAll('.cf-roll'), function (r) { var el = r.parentNode; if (el && el.__cf) el.textContent = el.__cf; });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar); else arrancar();
})();
