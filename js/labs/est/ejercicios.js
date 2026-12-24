/* Bloque 6 · «Actividades y autoevaluación» común de las páginas de Estadística.
   EJP.monta({ titulo, sub, ejercicios: [...] }) dibuja, antes de las Fuentes, una sección plegada (#ejercicios)
   con tarjetas: enunciado (V.A. en negritas), figura opcional, casillas de respuesta con «Comprobar»
   y solución paso a paso («Siguiente paso» / «Mostrar todo»). Cada paso lleva el color de su tipo
   (f fórmula, d datos, c cálculo, v comprobación, r respuesta). Las cifras se verifican con PHP antes de publicarse.
   Ejercicio: { t, tema, c (color), enun (HTML, admite $TeX$ en línea), fig (HTML opcional),
                qs: [{ l: etiqueta, a: número, tol (opcional) }], pasos: [[k, título, TeX | [TeX, TeX…] (renglones) | '<html>', nota]], res: HTML } */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var tex = function (t, disp) {
    if (window.katex) { try { return katex.renderToString(t, { displayMode: !!disp, throwOnError: false, strict: 'ignore' }); } catch (e) { /* cae al texto */ } }
    return '<code>' + String(t).replace(/</g, '&lt;') + '</code>';
  };
  var inl = function (h) { return String(h).replace(/\$([^$]+)\$/g, function (m, t) { return tex(t, false); }); };
  var cuerpo = function (b) { return !b ? '' : Array.isArray(b) ? b.map(cuerpo).join('') : /^\s*</.test(b) ? inl(b) : '<div class="ejp-fx">' + tex(b, true) + '</div>'; };
  var num = function (s) {
    s = String(s).trim().replace(/\s+/g, '').replace(',', '.').replace('%', '');
    var m = s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/); if (m) return +m[1] / +m[2];
    return s === '' ? NaN : Number(s);
  };
  var paso = function (i, p) {
    return '<div class="est-st ejp-st" data-k="' + p[0] + '" style="--i:0"><span class="sn">' + (i + 1) + '</span><div class="sb"><div class="st">' + inl(p[1]) + '</div>'
      + cuerpo(p[2]) + (p[3] ? '<div class="ejp-nt">' + inl(p[3]) + '</div>' : '') + '</div></div>';
  };

  /* si una fórmula no cabe (celular), se reduce hasta 0.72 em antes de dejar el desplazamiento horizontal */
  function ajusta(raiz) {
    [].forEach.call(raiz.querySelectorAll('.ejp-fx .katex-display'), function (k) {
      var t = 1; k.style.fontSize = '';
      var no = function () { return k.scrollWidth > k.clientWidth + 1 || k.parentNode.scrollWidth > k.parentNode.clientWidth + 1; };
      while (no() && t > 0.72) { t -= 0.04; k.style.fontSize = t + 'em'; }
    });
  }
  var todas = function () { [].forEach.call(document.querySelectorAll('.ejp-sol:not([hidden])'), ajusta); };
  var tmr; window.addEventListener('resize', function () { clearTimeout(tmr); tmr = setTimeout(todas, 150); });
  /* las fuentes de KaTeX llegan después: al cargar, las fórmulas crecen y se vuelven a ajustar */
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', todas);

  function tarjeta(e, n) {
    var id = 'ejp' + n;
    return '<div class="col-lg-6"><article class="ejp-card" id="' + id + '" style="--c:' + (e.c || '#7048e8') + '">'
      + '<header class="ejp-h"><span class="ejp-n">' + (n + 1) + '</span><div class="ejp-t">' + inl(e.t) + '</div>' + (e.tema ? '<span class="ejp-tag">' + e.tema + '</span>' : '') + '</header>'
      + '<div class="ejp-enun">' + inl(e.enun) + '</div>' + (e.fig ? '<div class="ejp-fig">' + e.fig + '</div>' : '')
      + '<div class="ejp-qs">' + e.qs.map(function (q, j) {
        return '<div class="ejp-q"><label for="' + id + 'q' + j + '">' + inl(q.l) + '</label><input class="form-control form-control-sm" id="' + id + 'q' + j + '" data-ejq="' + j + '" inputmode="decimal" autocomplete="off" aria-describedby="' + id + 'm' + j + '"><span class="ejp-mk" id="' + id + 'm' + j + '" aria-live="polite"></span></div>';
      }).join('') + '</div>'
      + '<p class="ejp-ayuda">Escribe decimales con punto o fracciones como 3/8; se aceptan redondeos a dos decimales.</p>'
      + '<div class="ejp-btns"><button type="button" class="btn btn-sm btn-success rounded-pill" data-ejp="chk" data-n="' + n + '"><i class="bi bi-check2-circle me-1"></i>Comprobar</button>'
      + '<button type="button" class="btn btn-sm btn-primary rounded-pill" data-ejp="ver" data-n="' + n + '" aria-expanded="false" aria-controls="' + id + 's"><i class="bi bi-play-circle-fill me-1"></i>Ver paso a paso</button>'
      + '<span class="ejp-fb" id="' + id + 'fb" aria-live="polite"></span></div>'
      + '<div class="ejp-sol" id="' + id + 's" hidden><div class="ejp-pasos"></div><div class="ejp-ctl"><button type="button" class="btn btn-sm btn-dark rounded-pill" data-ejp="sig" data-n="' + n + '"><i class="bi bi-skip-forward-fill me-1"></i>Siguiente paso</button>'
      + '<button type="button" class="btn btn-sm btn-outline-dark rounded-pill" data-ejp="todo" data-n="' + n + '"><i class="bi bi-list-check me-1"></i>Mostrar todo</button><span class="ejp-cnt small text-muted"></span></div></div>'
      + '</article></div>';
  }

  window.EJP = {
    /* color de un elemento dentro de TeX */
    c: function (col, t) { return '\\textcolor{' + col + '}{' + t + '}'; },
    monta: function (cfg) {
      var EJ = cfg.ejercicios; EJP.lista = EJ; var fu = document.getElementById('fuentes'), anc = fu ? fu.closest('.container') : null;
      var w = document.createElement('div'); w.className = 'container'; w.id = 'ejp-wrap';
      w.innerHTML = '<section class="ejp" id="ejercicios" aria-labelledby="ejp-tit"><h2 class="ejp-head" id="ejp-tit"><button type="button" class="ejp-tog" aria-expanded="false" aria-controls="ejp-body">'
        + '<span class="ejp-ico" aria-hidden="true"><i class="bi bi-pencil-square"></i></span><span class="ejp-ht"><span>' + (cfg.titulo || 'Actividades y autoevaluación') + '</span><small>' + (cfg.sub || 'Resuelve, comprueba tu respuesta y mira la solución paso a paso') + '</small></span>'
        + '<span class="ejp-chev" aria-hidden="true"></span><span class="visually-hidden ejp-est"> (plegado: pulsa para desplegar)</span></button></h2>'
        + '<div class="ejp-body" id="ejp-body" hidden>' + (cfg.intro ? '<div class="ejp-intro">' + inl(cfg.intro) + '</div>' : '') + '<div class="row g-3">' + EJ.map(tarjeta).join('') + '</div></div></section>';
      if (anc) anc.parentNode.insertBefore(w, anc); else (document.getElementById('content') || document.querySelector('main') || document.body).appendChild(w);
      var S = EJ.map(function () { return 0; }), tog = $('.ejp-tog', w), body = $('#ejp-body', w), sec = $('#ejercicios', w);
      var abre = function (ab) {
        tog.setAttribute('aria-expanded', ab ? 'true' : 'false'); body.hidden = !ab; sec.classList.toggle('abierta', ab);
        $('.ejp-est', w).textContent = ab ? '' : ' (plegado: pulsa para desplegar)';
      };
      tog.addEventListener('click', function () { abre(tog.getAttribute('aria-expanded') !== 'true'); });
      var porHash = function () { if (location.hash === '#ejercicios') { abre(true); setTimeout(function () { sec.scrollIntoView({ block: 'start' }); }, 60); } };
      window.addEventListener('hashchange', porHash); porHash();
      /* enlace en la barra de secciones; los motores con grupos lo dejan siempre visible */
      var nav = document.getElementById('sec-nav');
      if (nav && !nav.querySelector('a[href="#ejercicios"]')) {
        var a = document.createElement('a'); a.href = '#ejercicios'; a.className = 'ejp-navl'; a.innerHTML = '<i class="bi bi-pencil-square me-1" aria-hidden="true"></i>Ejercicios';
        (nav.querySelector('.contenedor') || nav).appendChild(a);
        if (window.MutationObserver) new MutationObserver(function () { if (a.hidden) a.hidden = false; }).observe(a, { attributes: true, attributeFilter: ['hidden'] });
      }
      document.addEventListener('click', function (ev) {
        var l = ev.target.closest && ev.target.closest('a[href="#ejercicios"]');
        if (l) { ev.preventDefault(); abre(true); if (history.replaceState) history.replaceState(null, '', '#ejercicios'); setTimeout(function () { sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 40); return; }
        var b = ev.target.closest && ev.target.closest('[data-ejp]'); if (!b || !w.contains(b)) return;
        var n = +b.dataset.n, e = EJ[n], card = $('#ejp' + n), sol = $('#ejp' + n + 's'), lst = $('.ejp-pasos', sol), tot = e.pasos.length + 1;
        var pinta = function (k) {
          S[n] = Math.min(k, tot);
          var todos = e.pasos.concat([['r', 'Respuesta', '<div class="ejp-ans">' + e.res + '</div>']]);
          lst.innerHTML = todos.slice(0, S[n]).map(function (p, i) { return paso(i, p); }).join('');
          var ult = lst.lastElementChild; if (ult) ult.classList.add('ejp-nuevo');
          ajusta(lst); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ajusta(lst); });
          $('.ejp-cnt', sol).textContent = 'Paso ' + S[n] + ' de ' + tot;
          $('[data-ejp="sig"]', sol).disabled = $('[data-ejp="todo"]', sol).disabled = S[n] >= tot;
        };
        if (b.dataset.ejp === 'chk') {
          var ok = 0;
          e.qs.forEach(function (q, j) {
            var inp = $('#ejp' + n + 'q' + j), mk = $('#ejp' + n + 'm' + j), v = num(inp.value), tol = q.tol != null ? q.tol : Math.max(0.011, Math.abs(q.a) * 0.005);
            var bien = isFinite(v) && Math.abs(v - q.a) <= tol;
            inp.classList.toggle('is-valid', bien); inp.classList.toggle('is-invalid', !bien && inp.value !== '');
            mk.textContent = bien ? '✓' : inp.value === '' ? '' : '✗'; mk.className = 'ejp-mk ' + (bien ? 'ok' : 'mal'); if (bien) ok++;
          });
          var fb = $('#ejp' + n + 'fb'); fb.textContent = ok === e.qs.length ? '¡Todo correcto!' : ok + ' de ' + e.qs.length + ' correctas. Revisa el paso a paso si lo necesitas.';
          fb.className = 'ejp-fb ' + (ok === e.qs.length ? 'ok' : 'mal'); card.classList.toggle('ok', ok === e.qs.length);
        } else if (b.dataset.ejp === 'ver') {
          var ab = sol.hidden; sol.hidden = !ab; b.setAttribute('aria-expanded', ab ? 'true' : 'false');
          b.innerHTML = ab ? '<i class="bi bi-eye-slash me-1"></i>Ocultar solución' : '<i class="bi bi-play-circle-fill me-1"></i>Ver paso a paso';
          if (ab && !S[n]) pinta(1);
        } else if (b.dataset.ejp === 'sig') pinta(S[n] + 1);
        else if (b.dataset.ejp === 'todo') pinta(tot);
      });
      document.addEventListener('keydown', function (ev) {
        if (ev.key !== 'Enter') return; var i = ev.target.closest && ev.target.closest('.ejp-q input'); if (!i) return;
        var c = i.closest('.ejp-card'); $('[data-ejp="chk"]', c).click();
      });
    }
  };
})();
