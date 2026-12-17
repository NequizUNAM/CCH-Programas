/* Utilidades de las secciones agregadas a las apps Aula de Estadística (window.EX).
   Usan las funciones globales de cada app (fd, fi, math) para que las fórmulas se vean igual que en el resto de la página. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  /* número sin ceros sobrantes; d decimales como máximo */
  var f = function (x, d) { if (!isFinite(x)) return '—'; var s = String(+(+x).toFixed(d === undefined ? 4 : d)); return s === '-0' ? '0' : s; };
  /* Regla 10.2: resultado a EST_DEC decimales (2 por defecto); si saldría 0.00 usa 2 cifras significativas. f() sin d conserva la precisión de los datos */
  var DEC = window.EST_DEC == null ? 2 : window.EST_DEC;
  var r = function (x) { if (!isFinite(x)) return '—'; x = +x; var s = x.toFixed(DEC); if (+s === 0 && x !== 0) return String(+x.toPrecision(2)); return /^-0\.?0*$/.test(s) ? s.slice(1) : s; };
  window.EX = {
    reduce: reduce, esc: esc, f: f, r: r, dec: DEC,
    nums: function (t) { return String(t).split(/[,;\s]+/).map(function (s) { return parseFloat(s.replace(',', '.')); }).filter(isFinite); },
    cats: function (t) { return String(t).split(/[,;\n]+/).map(function (s) { return s.trim(); }).filter(Boolean); },
    /* paso con su tipo: d datos · f fórmula · c cálculo · v comprobación · r respuesta */
    st: function (i, k, tit, cuerpo) { return '<div class="est-st" data-k="' + k + '" style="--i:' + i + '"><span class="sn">' + (i + 1) + '</span><div class="sb"><div class="st">' + tit + '</div>' + cuerpo + '</div></div>'; },
    kpi: function (l, v, c) { return '<span class="est-kpi" style="--c:' + (c || '#7048e8') + '"><span class="kl">' + l + '</span><span class="kv">' + v + '</span></span>'; },
    /* fd, fi y math son declaraciones globales de la app (const/function): se leen por nombre, no como window.fd */
    fd: function (t) { return typeof fd === 'function' ? fd(t) : '<div>' + esc(t) + '</div>'; },
    fi: function (t) { return typeof fi === 'function' ? fi(t) : '<span>' + esc(t) + '</span>'; },
    math: function (el) { if (typeof math === 'function' && el) math(el); },
    pastel: function (i) { return 'hsl(' + ((i * 67 + 200) % 360) + ' 85% 90%)'; },
    fuerte: function (i) { return ['#1c7ed6', '#e8590c', '#2f9e44', '#7048e8', '#d6336c', '#0c8599', '#f08c00', '#5f3dc4', '#e03131', '#74b816'][i % 10]; },
    /* ejemplos: se guardan en localStorage (README §11.1) */
    lee: function (id) { try { return JSON.parse(localStorage.getItem('nequiz:ej:' + id)); } catch (e) { return null; } },
    guarda: function (id, v) { try { localStorage.setItem('nequiz:ej:' + id, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } },
    /* tabla de frecuencias para datos no agrupados */
    conteo: function (datos, orden) {
      var m = {}; datos.forEach(function (v) { m[v] = (m[v] || 0) + 1; });
      var claves = orden ? orden.filter(function (k) { return m[k]; }).concat(Object.keys(m).filter(function (k) { return orden.indexOf(k) < 0; })) : Object.keys(m);
      return claves.map(function (k) { return [k, m[k]]; });
    },
    /* repetir una animación CSS: quita y pone la clase */
    replay: function (el, cls) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  };
})();
