/* ==========================================================================
   MOTOR DE PÁGINAS DE FILOSOFÍA Y TEMAS SELECTOS · js/labs/fil/fil-motor.js
   (verificación 120). Cada temática define sus datos con FIL.pagina({...}) y
   este motor arma los bloques 2 a 6 con la plantilla del sitio:
   2 hero (pregunta guía) + carta descriptiva (tema-view), 3 desarrollo teórico
   (citas con autor, obra y pasaje; tarjetas; tarjetas que giran en 3D; línea
   de tiempo), 4 figura acoplada 2D | 3D (FIG23 + motor 3D propio),
   5 laboratorio, 6 actividades y autoevaluación (#ejercicios, plegada por la
   regla 103) y Fuentes. Regla: no se inventa nada; cada cita trae su pasaje.
   ========================================================================== */
(function () {
  'use strict';
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sinAcento(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  var LISTA = [], INITS = [], NUM = 0;
  function uid(p) { return (p || 'fx') + '-' + (++NUM); }
  function parrafos(h) { return (Array.isArray(h) ? h : [h]).map(function (x) { return /^\s*<(p|ul|ol|div|table|figure|blockquote|h\d)/i.test(x) ? x : '<p>' + x + '</p>'; }).join(''); }

  /* ---------- bloques del desarrollo ---------- */
  var B = {
    p: function (b) { return parrafos(b.h); },
    h: function (b) { return '<h3 class="seccion-titulo">' + b.h + '</h3>'; },
    cita: function (b) {
      return '<figure class="fil-cita' + (b.par ? ' fil-cita--par' : '') + '"><blockquote><p>' + b.txt + '</p></blockquote>' +
        '<figcaption><span class="fil-cita__fuente"><span class="fil-cita__quien">' + esc(b.autor) + '</span>' + (b.obra ? ', <i>' + b.obra + '</i>' : '') + (b.ref ? ', ' + b.ref : '') + '</span>' +
        '<span class="fil-cita__tipo">' + (b.par ? 'Paráfrasis' : 'Cita textual') + '</span>' + (b.nota ? '<span class="fil-cita__nota">' + b.nota + '</span>' : '') + '</figcaption></figure>';
    },
    tarjetas: function (b) {
      return '<div class="fil-cards fil-cards--' + (b.cols || 3) + '">' + b.items.map(function (it, i) {
        return '<article class="fil-card revela" style="--k:' + (it.color || 'var(--c)') + ';--i:' + i + '">' + (it.ico ? '<span class="fil-card__ico" aria-hidden="true">' + it.ico + '</span>' : '') +
          '<h4 class="fil-card__t">' + it.tit + '</h4>' + (it.tag ? '<span class="fil-card__tag">' + it.tag + '</span>' : '') + parrafos(it.h) + '</article>';
      }).join('') + '</div>';
    },
    flip: function (b) {
      var id = uid('flip');
      INITS.push(function () {
        [].forEach.call(document.querySelectorAll('#' + id + ' .fil-flip'), function (c) {
          c.addEventListener('click', function () { var on = c.getAttribute('aria-pressed') !== 'true'; c.setAttribute('aria-pressed', on ? 'true' : 'false'); });
        });
      });
      return (b.intro ? parrafos(b.intro) : '') + '<div class="fil-flips" id="' + id + '">' + b.items.map(function (it) {
        return '<button type="button" class="fil-flip" aria-pressed="false" style="--k:' + (it.color || 'var(--c)') + '"><span class="fil-flip__in"><span class="fil-flip__cara fil-flip__f">' + it.f +
          '<span class="fil-flip__hint" aria-hidden="true">↻ Gira</span></span><span class="fil-flip__cara fil-flip__r">' + it.r + '</span></span><span class="visually-hidden"> (pulsa para girar la tarjeta y ver la respuesta)</span></button>';
      }).join('') + '</div>';
    },
    linea: function (b) {
      return '<ol class="fil-linea">' + b.items.map(function (it, i) {
        return '<li class="revela" style="--k:' + (it.color || 'var(--c)') + ';--i:' + i + '"><span class="fil-linea__a">' + it.a + '</span><div class="fil-linea__c"><h4>' + it.tit + '</h4>' + parrafos(it.h) + (it.tag ? '<span class="fil-linea__tag">' + it.tag + '</span>' : '') + '</div></li>';
      }).join('') + '</ol>';
    },
    tabla: function (b) {
      return '<div class="table-responsive fil-tabla"><table class="table table-sm align-middle"><thead><tr>' + b.cab.map(function (c) { return '<th scope="col">' + c + '</th>'; }).join('') + '</tr></thead><tbody>' +
        b.filas.map(function (f) { return '<tr>' + f.map(function (c, i) { return i === 0 ? '<th scope="row">' + c + '</th>' : '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>' + (b.pie ? '<p class="fil-tabla__pie">' + b.pie + '</p>' : '') + '</div>';
    },
    nota: function (b) { return '<div class="fil-nota fil-nota--' + (b.k || 'tip') + '">' + parrafos(b.h) + '</div>'; },
    acordeon: function (b) {
      return '<div class="fil-acor">' + b.items.map(function (it) { return '<details class="fil-acor__i"><summary>' + it.tit + '</summary><div class="fil-acor__c">' + parrafos(it.h) + '</div></details>'; }).join('') + '</div>';
    },
    dialogo: function (b) {
      return '<figure class="fil-dialogo">' + (b.tit ? '<figcaption class="fil-dialogo__t">' + b.tit + '</figcaption>' : '') + '<ol>' + b.lineas.map(function (l, i) {
        return '<li class="fil-dialogo__l' + (i % 2 ? ' fil-dialogo__l--b' : '') + '"><b>' + esc(l[0]) + '</b><span>' + l[1] + '</span></li>';
      }).join('') + '</ol>' + (b.ref ? '<p class="fil-dialogo__ref">' + b.ref + '</p>' : '') + '</figure>';
    },
    fig: function (b) {
      var id = uid('fig');
      INITS.push(function () { var el = document.getElementById(id); if (el && window.FIG23) FIL.figs[b.cfg.id || id] = FIG23.crea(el, b.cfg); });
      return '<div class="fil-fig" id="' + id + '"></div>';
    },
    lab: function (b) {
      var id = uid('lab');
      INITS.push(function () { var el = document.getElementById(id); if (el && b.init) b.init(el.querySelector('.fil-lab__c'), FIL); });
      return '<article class="tarjeta tarjeta--lab fil-lab" id="' + id + '"><h4 class="fil-lab__t">' + (b.tit || 'Laboratorio') + '</h4>' + (b.h ? parrafos(b.h) : '') + '<div class="fil-lab__c"></div></article>';
    },
    clasifica: function (b) {
      var id = uid('clas');
      INITS.push(function () { clasificador(document.getElementById(id), b); });
      return '<article class="tarjeta tarjeta--lab fil-lab fil-clas" id="' + id + '"><h4 class="fil-lab__t">' + (b.tit || 'Clasifica') + '</h4>' + (b.h ? parrafos(b.h) : '') +
        '<p class="fil-clas__marcador" aria-live="polite"></p><ol class="fil-clas__lista"></ol><button type="button" class="btn-lab btn-lab--sec fil-clas__reset">Reiniciar</button></article>';
    },
    intenta: function (b) {
      var id = uid('int');
      INITS.push(function () {
        var s = document.getElementById(id), bt = s.querySelector('.intenta__btn'), cu = s.querySelector('.intenta__cuerpo');
        bt.addEventListener('click', function () { var ab = bt.getAttribute('aria-expanded') !== 'true'; bt.setAttribute('aria-expanded', ab ? 'true' : 'false'); cu.hidden = !ab; s.classList.toggle('abierta', ab); });
      });
      return '<section class="intenta" id="' + id + '"><h3 class="intenta__h"><button type="button" class="intenta__btn" aria-expanded="false" aria-controls="' + id + '-c">' + (b.tit || 'Actividad: Inténtalo tú mismo') + '</button></h3><div class="intenta__cuerpo" id="' + id + '-c" hidden>' + parrafos(b.h) + '</div></section>';
    }
  };

  /* Clasificador genérico: cada tarjeta se asigna a una categoría y se explica el porqué */
  function clasificador(raiz, b) {
    var lista = raiz.querySelector('.fil-clas__lista'), marc = raiz.querySelector('.fil-clas__marcador'), hechos = {};
    function pinta() {
      lista.innerHTML = b.items.map(function (it, i) {
        return '<li class="fil-clas__i" data-i="' + i + '"><p class="fil-clas__txt">' + it.txt + '</p><div class="fil-clas__ops" role="group" aria-label="Elige la categoría">' +
          b.cats.map(function (c) { return '<button type="button" class="fil-clas__op" data-c="' + esc(c.id) + '" style="--k:' + (c.color || 'var(--c)') + '">' + c.nombre + '</button>'; }).join('') +
          '</div><div class="fil-clas__fb" aria-live="polite"></div></li>';
      }).join('');
      hechos = {}; cuenta();
    }
    function cuenta() {
      var n = Object.keys(hechos).length, ok = Object.keys(hechos).filter(function (k) { return hechos[k]; }).length;
      marc.textContent = n ? 'Aciertos al primer intento: ' + ok + ' de ' + n + ' (faltan ' + (b.items.length - n) + ')' : 'Elige una categoría en cada tarjeta.';
    }
    lista.addEventListener('click', function (e) {
      var op = e.target.closest('.fil-clas__op'); if (!op) return;
      var li = op.closest('.fil-clas__i'), i = +li.getAttribute('data-i'), it = b.items[i], ok = op.getAttribute('data-c') === it.cat;
      var cat = b.cats.filter(function (c) { return c.id === it.cat; })[0];
      if (!(i in hechos)) hechos[i] = ok;
      [].forEach.call(li.querySelectorAll('.fil-clas__op'), function (x) { x.classList.toggle('mal', x === op && !ok); x.classList.toggle('bien', x.getAttribute('data-c') === it.cat && ok); x.setAttribute('aria-pressed', x === op ? 'true' : 'false'); });
      li.classList.toggle('ok', ok); li.classList.toggle('no', !ok);
      li.querySelector('.fil-clas__fb').innerHTML = (ok ? '<b class="fil-ok">✓ Correcto.</b> ' : '<b class="fil-no">✗ Aún no.</b> Pertenece a <b>' + cat.nombre + '</b>. ') + (it.por || '');
      cuenta();
    });
    raiz.querySelector('.fil-clas__reset').addEventListener('click', pinta);
    pinta();
  }

  /* ---------- actividades y autoevaluación ---------- */
  var TIPO = { opcion: 'Opción múltiple', vf: 'Verdadero o falso', relaciona: 'Relaciona', ordena: 'Ordena', completa: 'Completa', abierta: 'Respuesta abierta', clasifica: 'Clasifica' };
  function ejercicio(e, n) {
    var id = 'fej-' + n, h = '<article class="fil-ej revela" id="' + id + '" data-tipo="' + e.t + '"><header class="fil-ej__cab"><span class="fil-ej__n">' + n + '</span><span class="fil-ej__tipo">' + TIPO[e.t] + '</span>' + (e.tema ? '<span class="fil-ej__tema">' + e.tema + '</span>' : '') + '</header>' +
      '<div class="fil-ej__q">' + parrafos(e.q) + '</div><div class="fil-ej__r">';
    if (e.t === 'opcion') h += '<fieldset><legend class="visually-hidden">Opciones</legend>' + e.ops.map(function (o, i) { return '<label class="fil-op"><input type="radio" name="' + id + '-o" value="' + i + '"> <span>' + String.fromCharCode(97 + i) + ') ' + o + '</span></label>'; }).join('') + '</fieldset>';
    else if (e.t === 'vf' || e.t === 'clasifica') {
      var cats = e.t === 'vf' ? [['v', 'Verdadero'], ['f', 'Falso']] : e.cats.map(function (c) { return [c.id, c.nombre]; });
      h += '<ol class="fil-vf">' + e.items.map(function (it, i) { return '<li><span class="fil-vf__t">' + it.txt + '</span><select aria-label="Respuesta del enunciado ' + (i + 1) + '"><option value="">Elige…</option>' + cats.map(function (c) { return '<option value="' + c[0] + '">' + c[1] + '</option>'; }).join('') + '</select><span class="fil-vf__fb" aria-live="polite"></span></li>'; }).join('') + '</ol>';
    } else if (e.t === 'relaciona') {
      var ds = e.pares.map(function (p) { return p[1]; }).slice().sort(function (a, b) { return sinAcento(a) < sinAcento(b) ? -1 : 1; });
      h += '<ol class="fil-vf">' + e.pares.map(function (p, i) { return '<li><span class="fil-vf__t">' + p[0] + '</span><select aria-label="Pareja de ' + esc(p[0].replace(/<[^>]+>/g, '')) + '"><option value="">Elige…</option>' + ds.map(function (d) { return '<option value="' + esc(d) + '">' + d + '</option>'; }).join('') + '</select><span class="fil-vf__fb" aria-live="polite"></span></li>'; }).join('') + '</ol>';
    } else if (e.t === 'ordena') {
      h += '<ol class="fil-vf">' + e.mostrar.map(function (m, i) { return '<li><span class="fil-vf__t">' + m + '</span><select aria-label="Posición de ' + esc(m.replace(/<[^>]+>/g, '')) + '"><option value="">#</option>' + e.mostrar.map(function (x, j) { return '<option value="' + (j + 1) + '">' + (j + 1) + '</option>'; }).join('') + '</select><span class="fil-vf__fb" aria-live="polite"></span></li>'; }).join('') + '</ol>';
    } else if (e.t === 'completa') h += e.huecos.map(function (x, i) { return '<label class="fil-hueco"><span>' + x.l + '</span><input type="text" autocomplete="off" spellcheck="false" aria-label="' + esc(x.l.replace(/<[^>]+>/g, '')) + '"></label>'; }).join('');
    else if (e.t === 'abierta') h += '<textarea class="fil-abierta" rows="5" aria-label="Tu respuesta" placeholder="Escribe aquí tu respuesta (no se guarda al recargar)."></textarea><p class="fil-crit-t">Revisa tu respuesta con estos criterios:</p><ul class="fil-crit">' + e.criterios.map(function (c, i) { return '<li><label><input type="checkbox"> ' + c + '</label></li>'; }).join('') + '</ul>';
    h += '</div><div class="fil-ej__acc">' + (e.t !== 'abierta' ? '<button type="button" class="btn-lab fil-ej__comp">Comprobar</button>' : '') + '<button type="button" class="btn-lab btn-lab--sec fil-ej__ver" aria-expanded="false" aria-controls="' + id + '-x">' + (e.t === 'abierta' ? 'Ver una respuesta modelo' : 'Ver explicación paso a paso') + '</button></div>' +
      '<div class="fil-ej__fb" aria-live="polite"></div><div class="fil-ej__x" id="' + id + '-x" hidden>' + explicacion(e) + '</div></article>';
    return h;
  }
  function explicacion(e) {
    var p = e.pasos || [];
    return '<ol class="fil-pasos">' + p.map(function (x, i) { return '<li style="--i:' + i + '"><b>' + x[0] + '</b> ' + x[1] + '</li>'; }).join('') + '</ol>' + (e.por ? '<p class="fil-ej__por">' + e.por + '</p>' : '');
  }
  function califica(art, e) {
    var fb = art.querySelector('.fil-ej__fb'), ok = 0, tot = 0;
    if (e.t === 'opcion') {
      var r = art.querySelector('input[type=radio]:checked'); tot = 1;
      [].forEach.call(art.querySelectorAll('.fil-op'), function (l) { l.classList.remove('bien', 'mal'); });
      if (!r) { fb.innerHTML = '<span class="fil-no">Elige una opción.</span>'; return null; }
      var bien = +r.value === e.ok; ok = bien ? 1 : 0;
      r.closest('.fil-op').classList.add(bien ? 'bien' : 'mal');
      fb.innerHTML = bien ? '<b class="fil-ok">✓ Correcto.</b> ' + (e.porOps && e.porOps[e.ok] || '') : '<b class="fil-no">✗ No es esa.</b> ' + (e.porOps && e.porOps[+r.value] || 'Vuelve a leer el enunciado y la explicación.');
    } else if (e.t === 'completa') {
      [].forEach.call(art.querySelectorAll('.fil-hueco input'), function (inp, i) {
        tot++; var v = sinAcento(inp.value), acepta = e.huecos[i].r.map(sinAcento), b2 = acepta.indexOf(v) >= 0;
        if (b2) ok++; inp.classList.toggle('bien', b2); inp.classList.toggle('mal', !b2 && v !== '');
      });
      fb.innerHTML = ok === tot ? '<b class="fil-ok">✓ Correcto: ' + ok + ' de ' + tot + '.</b>' : '<b class="fil-no">Llevas ' + ok + ' de ' + tot + '.</b> Revisa la explicación paso a paso.';
    } else {
      [].forEach.call(art.querySelectorAll('.fil-vf > li'), function (li, i) {
        tot++; var s = li.querySelector('select'), v = s.value, esp;
        if (e.t === 'vf') esp = e.items[i].v ? 'v' : 'f';
        else if (e.t === 'clasifica') esp = e.items[i].cat;
        else if (e.t === 'relaciona') esp = e.pares[i][1];
        else esp = String(e.orden[i]);
        var b3 = v === esp;
        if (b3) ok++;
        var f2 = li.querySelector('.fil-vf__fb'), por = e.items && e.items[i] && e.items[i].por;
        f2.innerHTML = v === '' ? '' : (b3 ? '<b class="fil-ok">✓</b>' : '<b class="fil-no">✗</b>') + (por && v !== '' ? ' <span>' + por + '</span>' : '');
        li.classList.toggle('bien', b3); li.classList.toggle('mal', !b3 && v !== '');
      });
      fb.innerHTML = ok === tot ? '<b class="fil-ok">✓ Todo correcto: ' + ok + ' de ' + tot + '.</b>' : '<b class="fil-no">Llevas ' + ok + ' de ' + tot + '.</b> Corrige las marcadas con ✗.';
    }
    art.classList.toggle('resuelto', ok === tot);
    return { ok: ok, tot: tot };
  }
  function montaEjercicios(sec, d) {
    var cuerpo = sec.querySelector('#ejercicios-cuerpo');
    cuerpo.innerHTML = (d.intro ? parrafos(d.intro) : '') + '<p class="fil-score" aria-live="polite">Resueltos: 0 de ' + d.items.filter(function (x) { return x.t !== 'abierta'; }).length + '</p><div class="fil-ejs">' + d.items.map(function (e, i) { LISTA.push(e); return ejercicio(e, i + 1); }).join('') + '</div>';
    var hechos = {};
    cuerpo.addEventListener('click', function (ev) {
      var art = ev.target.closest('.fil-ej'); if (!art) return;
      var n = +art.id.split('-')[1], e = d.items[n - 1];
      if (ev.target.closest('.fil-ej__comp')) {
        var r = califica(art, e); if (r) { hechos[n] = r.ok === r.tot; }
        var k = Object.keys(hechos).filter(function (x) { return hechos[x]; }).length;
        cuerpo.querySelector('.fil-score').textContent = 'Resueltos: ' + k + ' de ' + d.items.filter(function (x) { return x.t !== 'abierta'; }).length + (k ? ' · ¡sigue así!' : '');
      }
      var bv = ev.target.closest('.fil-ej__ver');
      if (bv) { var x = art.querySelector('.fil-ej__x'), ab = bv.getAttribute('aria-expanded') !== 'true'; bv.setAttribute('aria-expanded', ab ? 'true' : 'false'); x.hidden = !ab; x.classList.toggle('vivo', ab); }
    });
    cuerpo.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && ev.target.matches('.fil-hueco input')) { var a = ev.target.closest('.fil-ej'); a.querySelector('.fil-ej__comp').click(); } });
  }

  /* ---------- página ---------- */
  function pagina(d) {
    var raiz = document.getElementById('fil-raiz'); if (!raiz) return;
    var hero = document.querySelector('.tema-hero');
    if (hero) {
      hero.classList.add('tema-hero--fil'); if (d.area) hero.setAttribute('data-area', d.area);
      if (d.hero && d.hero.pregunta && !hero.querySelector('.fil-pregunta')) {
        var acc = hero.querySelector('.tema-hero__acciones');
        var pq = document.createElement('p'); pq.className = 'fil-pregunta'; pq.innerHTML = '<span class="fil-pregunta__k">Pregunta guía</span> ' + d.hero.pregunta;
        acc.parentNode.insertBefore(pq, acc);
      }
      if (!hero.querySelector('.fil-deco')) {
        var dc = document.createElement('div'); dc.className = 'fil-deco'; dc.setAttribute('aria-hidden', 'true');
        dc.innerHTML = (d.hero && d.hero.deco || ['φ', 'σοφία', '¿?', 'λόγος', '∴', 'ἀρχή', '∀', 'ἦθος']).map(function (g, i) { return '<span style="--i:' + i + ';--t:' + (i * 37 % 70) + '">' + g + '</span>'; }).join('');
        hero.insertBefore(dc, hero.firstChild);
      }
    }
    var html = '';
    d.secciones.forEach(function (s, i) {
      html += '<section class="leccion revela fil-sec" id="' + s.id + '" data-nav="' + esc(s.nav) + '" style="--c:' + (s.color || d.color || '#9A4A00') + '" aria-labelledby="' + s.id + '-t">' +
        '<div class="leccion__head"><span class="leccion__num" aria-hidden="true">' + (s.num || (i + 1)) + '</span><div><h2 class="leccion__tit" id="' + s.id + '-t">' + s.titulo + '</h2>' +
        (s.apr ? '<small class="fil-apr" data-aprendizaje="' + s.apr + '">Aprendizaje ' + s.apr + '</small>' : (s.sub ? '<small>' + s.sub + '</small>' : '')) + '</div></div>' +
        '<div class="leccion__body">' + s.bloques.map(function (b) { return B[b.t] ? B[b.t](b) : ''; }).join('') + '</div></section>';
    });
    html += '<section class="leccion revela" id="ejercicios" data-nav="Ejercicios" style="--c:#880E4F" aria-labelledby="tit-ejercicios"><div class="leccion__head"><span class="leccion__num" aria-hidden="true">✎</span><div><h2 class="leccion__tit" id="tit-ejercicios">Actividades y autoevaluación</h2><small>Tus respuestas no se guardan al recargar. «Comprobar» revisa cada ejercicio y «Ver explicación paso a paso» muestra el razonamiento.</small></div></div><div class="leccion__body" id="ejercicios-cuerpo"></div></section>';
    html += '<section id="fuentes" data-nav="Fuentes" aria-labelledby="fuentes-t"><h3 class="seccion-titulo" id="fuentes-t">Fuentes</h3><ol class="fuentes">' + d.fuentes.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ol></section>';
    raiz.innerHTML = html;
    if (d.ejercicios) montaEjercicios(document.getElementById('ejercicios'), d.ejercicios);
    if (d.glosario && d.glosario.length) {
      var t = document.createElement('template'); t.className = 'consulta';
      t.setAttribute('data-id', 'glosario'); t.setAttribute('data-titulo', 'Glosario de la temática'); t.setAttribute('data-corto', 'Glosario'); t.setAttribute('data-icono', 'bi-book');
      t.innerHTML = '<dl class="fil-glos">' + d.glosario.map(function (g) { return '<div class="fil-glos__i"><dt>' + g[0] + '</dt><dd>' + g[1] + (g[2] ? '<span class="fil-glos__f">' + g[2] + '</span>' : '') + '</dd></div>'; }).join('') + '</dl>';
      raiz.appendChild(t);
    }
    INITS.splice(0).forEach(function (fn) { try { fn(); } catch (err) { if (window.console) console.error('fil-motor:', err); } });
  }

  /* ---------- utilidades para figuras ---------- */
  function svgTexto(x, y, t, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'middle') + '" font-size="' + (o.s || 14) + '" font-weight="' + (o.w || 700) + '" fill="' + (o.c || '#0F172A') + '"' + (o.extra || '') + '>' + t + '</text>';
  }
  window.FIL = { pagina: pagina, lista: LISTA, figs: {}, esc: esc, sinAcento: sinAcento, svgTexto: svgTexto, parrafos: parrafos };
})();
