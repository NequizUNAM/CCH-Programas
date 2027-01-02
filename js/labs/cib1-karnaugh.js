/* LABORATORIO · Cibernética y Computación I · 2.11 Mapas de Karnaugh (G83).
   Réplica adaptada de CCH-Docs «Cibernetica/compuertas_logicas.html», sección 5 (mismo autor), por petición del autor (2026-12-31):
   mapa con recuadros de grupo animados (punteados cuando dan la vuelta por el borde), fila de mintérminos con bits animados,
   guía de 6 pasos (¿Qué es? · Tablero Gray con vecinas · Colocar 1s · Agrupar · Ecuación · Laboratorio animado con verificación).
   Adaptaciones al sitio: condiciones indiferentes (X), resultados en rojo, controles de 44 px, sin desbordes a 390 px,
   KaTeX con Util.tex y la misma disposición de filas y columnas que CIB.kmapHTML (filas = primeras variables).
   G85 (2026-12-31): laboratorio igualado al original (textos, retrasos, colores por grupo) y ampliado: trama y rótulo según la forma
   del grupo (fila, columna o cuadrícula), origen de cada variable en los encabezados, literales que viajan a la ecuación uno por uno
   y columnas de negados y afirmados por grupo. Todo en 2D con CSS; con movimiento reducido se muestra el estado final.
   Expone window.KMAPA para el ejemplo interactivo de js/labs/cib1-u2.js. */
(function () {
  'use strict';
  const V = ['A', 'B', 'C', 'D'];
  const COL = ['#e03131', '#1c7ed6', '#2f9e44', '#f08c00', '#7048e8', '#0c8599', '#d6336c', '#5c940d'];
  /* Ejemplo guiado de CCH-Docs: F(A,B,C,D) = Σm(0,1,2,5,8,9,10) (grupos de 4 y de 2, solapamiento y vuelta por el borde) */
  const EJ = { 2: [0, 1, 3], 3: [0, 2, 4, 5, 6], 4: [0, 1, 2, 5, 8, 9, 10] };
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const bin = (v, b) => v.toString(2).padStart(b, '0');
  const quieto = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const T = (t, d) => `<span data-tex="${esc(t)}"${d ? ' data-display' : ''}></span>`;
  const pintaTex = r => { if (window.Util && Util.tex) Util.tex(r); };
  const vtx = v => (v === 'X' ? 'X' : String(v));
  const vars = n => V.slice(0, n).join(',');

  /* ---------- Disposición: filas y columnas en código Gray ---------- */
  function lay(n) {
    const rb = n === 4 ? 2 : 1, cb = n - rb, gray = b => (b === 2 ? [0, 1, 3, 2] : [0, 1]);
    const ro = gray(rb), co = gray(cb);
    return { rb, cb, ro, co, R: ro.length, C: co.length,
      idx: (r, c) => (ro[r] << cb) | co[c],
      pos: m => ({ r: ro.indexOf(m >> cb), c: co.indexOf(m & ((1 << cb) - 1)) }) };
  }
  const lit = (v, val) => (val === 1 ? V[v] : `\\overline{${V[v]}}`);
  const term = pat => pat.map((p, v) => (p === 2 ? '' : lit(v, p))).join('') || '1';
  /* bits de un encabezado, uno por variable (desde = índice de la primera): permiten iluminar de dónde sale cada una */
  const bitsEnc = (txt, desde) => txt.split('').map((b, i) => `<span class="km-bit" data-v="${desde + i}">${b}</span>`).join('');
  const tinta = c => `color-mix(in srgb,${c} 75%,#000)`;
  const litH = (v, b) => (b === '1' ? V[v] : `<span class="ov">${V[v]}</span>`);
  const termH = (m, n) => bin(m, n).split('').map((b, v) => litH(v, b)).join('·');
  const cubre = (pat, m, n) => pat.every((p, v) => p === 2 || p === ((m >> (n - 1 - v)) & 1));
  const pesos = (m, n) => bin(m, n).split('').map((b, i) => `${b}·${1 << (n - 1 - i)}`).join(' + ') + ` = ${m}`;

  function combos(arr, k, fn) {
    const pick = [];
    (function rec(i) {
      if (pick.length === k) { fn(pick.slice()); return; }
      for (let j = i; j <= arr.length - (k - pick.length); j++) { pick.push(arr[j]); rec(j + 1); pick.pop(); }
    })(0);
  }

  /* ---------- Implicantes primos y cobertura mínima ----------
     vals[m] ∈ {0, 1, 'X'}. Un cubo es válido si no toca ningún 0 y cubre al menos un 1; los primos son los cubos maximales.
     Se eligen los esenciales y el resto se cubre con la menor cantidad de primos (en empate, la de menos literales). */
  function resolver(n, vals) {
    const N = 1 << n, ones = [], dcs = [];
    for (let m = 0; m < N; m++) { if (vals[m] === 1) ones.push(m); else if (vals[m] === 'X') dcs.push(m); }
    const R = { n, vals: vals.slice(), ones, dcs, groups: [], primes: [] };
    if (!ones.length) return R;
    const cubos = [];
    for (let k = 0; k < Math.pow(3, n); k++) {
      let t = k; const pat = [];
      for (let v = 0; v < n; v++) { pat.push(t % 3); t = Math.floor(t / 3); }
      const cov = []; for (let m = 0; m < N; m++) if (cubre(pat, m, n)) cov.push(m);
      if (cov.every(m => vals[m] !== 0) && cov.some(m => vals[m] === 1)) cubos.push({ pat, cov });
    }
    const primos = cubos.filter(a => !cubos.some(b => b.cov.length > a.cov.length && a.cov.every(m => b.cov.includes(m))));
    const lits = p => p.pat.filter(x => x !== 2).length, elegidos = [];
    ones.forEach(m => { const c = primos.filter(p => p.cov.includes(m)); if (c.length === 1 && !elegidos.includes(c[0])) elegidos.push(c[0]); });
    const resto = ones.filter(m => !elegidos.some(p => p.cov.includes(m)));
    if (resto.length) {
      const cand = primos.filter(p => !elegidos.includes(p) && p.cov.some(m => resto.includes(m)));
      let mejor = null;
      for (let k = 1; k <= cand.length && !mejor; k++) combos(cand, k, pick => {
        if (!resto.every(m => pick.some(p => p.cov.includes(m)))) return;
        const L = pick.reduce((s, p) => s + lits(p), 0);
        if (!mejor || L < mejor.L) mejor = { pick, L };
      });
      mejor.pick.forEach(p => elegidos.push(p));
    }
    R.primes = primos;
    R.groups = elegidos.sort((a, b) => b.cov.length - a.cov.length || a.cov[0] - b.cov[0]).map((g, i) => ({
      pat: g.pat, cov: g.cov, color: COL[i % COL.length], size: g.cov.length, p: Math.log2(g.cov.length), term: term(g.pat), lits: lits(g),
      unique: g.cov.filter(m => vals[m] === 1 && primos.filter(p => p.cov.includes(m)).length === 1),
      x: g.cov.filter(m => vals[m] === 'X')
    }));
    return R;
  }
  /* F evaluada con los grupos (para la verificación con la tabla de verdad) */
  const evalua = (sol, m) => (sol.groups.some(g => g.cov.includes(m)) ? 1 : 0);
  /* grupos de CIB.qm ({v, d}) con el formato de este archivo */
  function desdeQM(n, vals, sol) {
    return (sol || []).map((p, i) => {
      const pat = [], cov = [];
      for (let k = 0; k < n; k++) { const bit = 1 << (n - 1 - k); pat.push(p.d & bit ? 2 : (p.v & bit ? 1 : 0)); }
      for (let m = 0; m < (1 << n); m++) if ((m & ~p.d) === p.v) cov.push(m);
      return { pat, cov, color: COL[i % COL.length], size: cov.length, p: Math.log2(cov.length), term: term(pat), lits: pat.filter(x => x !== 2).length, unique: [], x: cov.filter(m => vals[m] === 'X') };
    });
  }

  /* ---------- Tabla del mapa ---------- */
  function tabla(n, vals, o) {
    o = o || {};
    const L = lay(n), pre = o.prefix || 'km', rv = V.slice(0, L.rb).join(''), cv = V.slice(L.rb, n).join('');
    let h = `<table class="kmap-table" aria-label="Mapa de Karnaugh de ${n} variables: filas ${rv}, columnas ${cv}"><tr><th class="km-corner">${bitsEnc(rv, 0)}<br>╲ ${bitsEnc(cv, L.rb)}</th>`;
    L.co.forEach((v, c) => { h += `<th data-c="${c}">${bitsEnc(bin(v, L.cb), L.rb)}</th>`; });
    h += '</tr>';
    let k = 0;
    L.ro.forEach((rr, r) => {
      h += `<tr><th data-r="${r}">${bitsEnc(bin(rr, L.rb), 0)}</th>`;
      L.co.forEach((cc, c) => {
        const m = L.idx(r, c), v = vals ? vals[m] : 0, b = bin(m, n);
        const cls = (o.label ? 'kmc-0 lbl' : 'kmc-' + (v === 'X' ? 'x' : v)) + (o.drop && v === 1 ? ' km-cell-drop' : '');
        const st = o.drop && v === 1 ? ` style="--d:${(k++) * 130}ms"` : '';
        const inner = o.label ? `<span class="km-v">m${m}</span><span class="km-b">${b}</span>`
          : `<span class="km-m">m${m}</span><span class="km-v">${vtx(v)}</span>${o.bin ? `<span class="km-bb">${b}</span>` : ''}`;
        const aria = `m${m}: ${b.split('').map((x, i) => V[i] + ' igual a ' + x).join(', ')}` + (o.label ? '' : `; F vale ${v === 'X' ? 'indiferente' : v}`);
        h += `<td id="${pre}-c-${m}" tabindex="0" role="button" aria-label="${aria}" data-r="${r}" data-c="${c}" data-m="${m}" data-n="${n}"${o.label ? '' : ` data-f="${vtx(v)}"`} class="${cls}"${st}>${inner}</td>`;
      });
      h += '</tr>';
    });
    return h + '</table>';
  }
  const mapa = (n, vals, o) => `<div class="km-wrap">${tabla(n, vals, o)}<div class="km-ov"></div></div>`;
  function tira(n, vals, pre) {
    let h = `<div class="km-strip" role="group" aria-label="Mintérminos en orden numérico"><span class="km-strip-l">Mintérminos en orden numérico <span>(toca uno para ver su binario)</span></span>`;
    for (let m = 0; m < (1 << n); m++) {
      const v = vals ? vals[m] : null;
      h += `<button type="button" class="km-chip${v === 1 ? ' one' : v === 'X' ? ' x' : ''}" data-m="${m}" data-n="${n}"${vals ? ` data-f="${vtx(v)}"` : ''} data-pre="${pre}">m${m}</button>`;
    }
    return h + '</div>';
  }

  /* ---------- Recuadros de los grupos ----------
     Se miden con offsetLeft/offsetTop (no les afectan las transformaciones de la página) y se vuelven a medir con ResizeObserver
     cuando el mapa aparece (pasos ocultos, actividad plegada) o cambia de tamaño (celdas de 46 px en el celular). */
  function segs(list, size) {
    list = Array.from(new Set(list)).sort((a, b) => a - b);
    if (list.length === size) return [[0, size - 1]];
    const start = list.find(p => !list.includes((p - 1 + size) % size)), end = start + list.length - 1;
    return end < size ? [[start, end]] : [[start, size - 1], [0, end - size]];
  }
  /* Forma del grupo en el mapa: fila (horizontal), columna (vertical), cuadrícula o celda sola */
  function forma(n, cov) {
    const L = lay(n), rs = Array.from(new Set(cov.map(m => L.pos(m).r))), cs = Array.from(new Set(cov.map(m => L.pos(m).c)));
    const R = rs.length, C = cs.length, t = R === 1 && C === 1 ? 'sola' : R === 1 ? 'fila' : C === 1 ? 'columna' : 'cuadricula';
    return { t, R, C, rs, cs,
      txt: { sola: 'Celda sola', fila: 'Por fila (horizontal)', columna: 'Por columna (vertical)', cuadricula: 'En cuadrícula' }[t],
      det: { sola: '1 × 1', fila: `1 fila × ${C} columnas`, columna: `${R} filas × 1 columna`, cuadricula: `${R} filas × ${C} columnas` }[t],
      ic: { sola: 'bi-square', fila: 'bi-arrow-left-right', columna: 'bi-arrow-down-up', cuadricula: 'bi-grid-fill' }[t],
      vuelta: segs(rs, L.R).length > 1 || segs(cs, L.C).length > 1 };
  }
  /* celdas del grupo una tras otra: a lo largo de la fila, hacia abajo en la columna, fila por fila en la cuadrícula */
  function enOrden(n, cov) {
    const L = lay(n), pos = m => { const p = L.pos(m); return p.r * L.C + p.c; };
    return cov.slice().sort((x, y) => pos(x) - pos(y));
  }
  const rotulo = (n, g, k) => { const f = forma(n, g.cov); return `<div class="wz-forma" style="--c:${g.color}"><i class="bi ${f.ic}" aria-hidden="true"></i><span>Grupo ${k + 1}: <b>${f.txt.toLowerCase()}</b> <small>${f.det}${f.vuelta ? ' · cruza el borde' : ''}</small></span></div>`; };
  function offset(el, top) { let x = 0, y = 0; while (el && el !== top) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; } return { x, y }; }
  function pinta(wrap, quietas) {
    const st = wrap._km; if (!st) return;
    const { n, groups, opts } = st, ov = wrap.querySelector('.km-ov'), t = wrap.querySelector('table'), L = lay(n);
    ov.innerHTML = '';
    if (!t || !t.offsetWidth) return;
    groups.forEach((g, gi) => {
      if (opts.show && !opts.show.includes(gi)) return;
      const rows = segs(g.cov.map(m => L.pos(m).r), L.R), cols = segs(g.cov.map(m => L.pos(m).c), L.C), pad = 3 + (gi % 3) * 3, fm = forma(n, g.cov).t;
      rows.forEach(rs => cols.forEach(cs => {
        const a = t.querySelector(`td[data-r="${rs[0]}"][data-c="${cs[0]}"]`), b = t.querySelector(`td[data-r="${rs[1]}"][data-c="${cs[1]}"]`);
        const pa = offset(a, wrap), pb = offset(b, wrap), d = document.createElement('div');
        d.className = 'km-box f-' + fm + (opts.active === gi ? ' active' : '') + (opts.dim && opts.dim.includes(gi) ? ' dim' : '') +
          (quietas || (opts.still && opts.active !== gi) ? ' still' : '') + (rows.length > 1 || cols.length > 1 ? ' split' : '');
        d.dataset.g = gi;
        d.style.cssText = `left:${pa.x + pad}px;top:${pa.y + pad}px;width:${pb.x + b.offsetWidth - pa.x - pad * 2}px;height:${pb.y + b.offsetHeight - pa.y - pad * 2}px;--c:${g.color};--dl:${opts.stagger ? (opts.turnos ? opts.turnos[gi] : gi * 350) : 0}ms`;
        ov.appendChild(d);
      }));
    });
    st.hecho = true; st.w = t.offsetWidth;
  }
  const RO = window.ResizeObserver ? new ResizeObserver(es => es.forEach(e => {
    const w = e.target; if (!w.isConnected) { RO.unobserve(w); return; }
    const st = w._km, t = w.querySelector('table'); if (!st || !t) return;
    if (st.hecho && st.w === t.offsetWidth) return;
    pinta(w, st.hecho);
  })) : null;
  if (!RO) window.addEventListener('resize', () => $$('.km-wrap').forEach(w => pinta(w, true)));
  function dibujar(wrap, n, groups, opts) {
    if (!wrap) return;
    wrap._km = { n, groups, opts: opts || {} };
    if (RO && !wrap._obs) { RO.observe(wrap); wrap._obs = 1; }
    pinta(wrap, false);
  }

  /* ---------- Ventanas emergentes (solo con ratón), resaltado cruzado y selección animada ---------- */
  const cerrarPops = () => $$('.km-pop').forEach(p => p.remove());
  const kmEl = (el, self) => (el && el.dataset ? el : self);
  if (window.bootstrap && bootstrap.Popover && window.matchMedia && matchMedia('(hover: hover)').matches) {
    try {
      new bootstrap.Popover(document.body, {
        selector: '.km-block td[data-m], .km-block .km-chip[data-m], .wz-stage td[data-m]', trigger: 'hover', container: 'body', html: true, placement: 'top', customClass: 'km-pop',
        title: function (el) { el = kmEl(el, this); return `m${el.dataset.m} = ${bin(+el.dataset.m, +el.dataset.n)}₂`; },
        content: function (el) {
          el = kmEl(el, this); const m = +el.dataset.m, n = +el.dataset.n, b = bin(m, n).split('');
          return `<div class="bits">${b.map((x, v) => `${V[v]}=${x}`).join(' ')}</div><div>Decimal: <b>${m}</b></div><div>Término: <span class="bits">${b.map((x, v) => litH(v, x)).join('·')}</span></div>` +
            (el.dataset.f !== undefined && el.dataset.f !== '' ? `<div>Salida <b>F = ${el.dataset.f}</b></div>` : '');
        }
      });
    } catch (e) { /* sin ventanas emergentes */ }
  }
  function resalta(el, on) {
    const box = el.closest('.km-block, .wz-stage'); if (!box) return;
    const m = el.dataset.m;
    $$(`[data-m="${m}"]`, box).forEach(x => x.classList.toggle('km-hl', on));
    $$('th.km-hl', box).forEach(x => x.classList.remove('km-hl'));
    const td = box.querySelector(`td[data-m="${m}"]`);
    if (on && td) { const t = td.closest('table'), a = t.querySelector(`th[data-r="${td.dataset.r}"]`), b = t.querySelector(`th[data-c="${td.dataset.c}"]`); if (a) a.classList.add('km-hl'); if (b) b.classList.add('km-hl'); }
  }
  const bitsH = (m, n) => `<div class="kb-row" aria-hidden="true">${bin(m, n).split('').map((x, v) => `<span class="kb" style="--i:${v}"><b class="${x === '1' ? 'one' : ''}">${x}</b><small>${V[v]}</small></span>`).join('')}</div>`;
  const PISTA = '<span class="kg-ayuda"><i class="bi bi-hand-index-thumb me-1"></i>Toca una celda o un <b>m</b> para ver cómo se forma su binario.</span>';
  const chipG = (g, extra) => `<span class="wz-chip" style="--c:${g.color}"${extra || ''}>${T(g.term)}</span>`;
  function selecciona(block, m) {
    const q = block.querySelector('[data-m]'); if (!q) return;
    const n = +q.dataset.n;
    $$('.km-sel', block).forEach(x => x.classList.remove('km-sel'));
    $$('th.km-sel-h', block).forEach(x => x.classList.remove('km-sel-h'));
    $$(`[data-m="${m}"]`, block).forEach(x => { x.classList.add('km-sel'); x.classList.remove('km-ping'); void x.offsetWidth; x.classList.add('km-ping'); });
    const td = block.querySelector(`td[data-m="${m}"]`);
    if (td) { const t = td.closest('table'); [`th[data-r="${td.dataset.r}"]`, `th[data-c="${td.dataset.c}"]`].forEach(s => { const h = t.querySelector(s); if (h) h.classList.add('km-sel-h'); }); }
    const sol = block._sol, gs = sol ? sol.groups.map((g, i) => (g.cov.includes(m) ? i : -1)).filter(i => i >= 0) : [];
    gs.forEach(gi => $$(`.km-box[data-g="${gi}"]`, block).forEach(bx => { bx.classList.add('pulse'); setTimeout(() => bx.classList.remove('pulse'), 1600); }));
    const out = block.querySelector('.km-sel-out'); if (!out) return;
    const src = td || block.querySelector(`[data-m="${m}"]`), f = src && src.dataset.f !== undefined && src.dataset.f !== '' ? src.dataset.f : null;
    const extra = gs.length ? ` · ${f === 'X' ? 'la usa' : 'está en'} ${gs.length > 1 ? 'los grupos' : 'el grupo'} ${gs.map(i => chipG(sol.groups[i])).join('')}`
      : f === '0' ? ' · vale 0: queda fuera de los grupos' : f === 'X' ? ' · indiferente: ningún grupo la necesita' : '';
    out.innerHTML = `${bitsH(m, n)}<div class="mono fw-bold mt-1">m${m} = ${bin(m, n)}₂ <span class="fw-normal">· ${pesos(m, n)}${f !== null ? ` · F = ${f}` : ''}</span></div>
      <div class="small mt-1">Término: <span class="mono fw-bold">${termH(m, n)}</span>${extra}</div>`;
    pintaTex(out);
  }


  /* ---------- Vecinas de una celda (cambia un bit, también al otro lado del borde) ---------- */
  function vecinas(m, n) {
    const L = lay(n), p = L.pos(m), out = new Map();
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => {
      const q = L.idx((p.r + dr + L.R) % L.R, (p.c + dc + L.C) % L.C);
      if (q !== m && !out.has(q)) out.set(q, V[n - 1 - Math.log2(q ^ m)]);
    });
    return out;
  }

  /* ---------- Tabla «qué cambia y qué queda» (paso 5 y laboratorio) ---------- */
  function tablaExtrae(n, cov, color, anima) {
    const dl = v => (anima ? ` data-v="${v}" style="--d:${retraso(v)}ms"` : '');
    const cols = V.slice(0, n).map((_, v) => new Set(cov.map(m => (m >> (n - 1 - v)) & 1)));
    const pat = cols.map(s => (s.size === 1 ? Array.from(s)[0] : 2));
    return `<table class="wz-bin"><thead><tr><th scope="col">m</th>${V.slice(0, n).map(v => `<th scope="col">${v}</th>`).join('')}</tr></thead><tbody>` +
      cov.map(m => `<tr><td><span class="wz-chip" style="--c:${color}">m${m}</span></td>${bin(m, n).split('').map((b, v) => `<td class="${cols[v].size === 1 ? 'wz-keep' : 'wz-drop'}"${dl(v)}>${b}</td>`).join('')}</tr>`).join('') +
      `<tr><th scope="row">Queda</th>${pat.map((p, v) => (p === 2 ? `<td class="wz-drop"${dl(v)}><span class="wz-q">—</span></td>` : `<td class="wz-keep"${dl(v)}><span class="wz-q">${T(lit(v, p))}</span></td>`)).join('')}</tr></tbody></table>` +
      (anima ? '' :
      `<div class="text-center fs-5 fw-bold mt-1" style="color:${color === '#212529' ? '#0f172a' : `color-mix(in srgb,${color} 75%,#000)`}">Término del grupo: ${T(term(pat))}</div>`);
  }

  /* ---------- Ecuación que se arma literal por literal, columnas de elementos y origen de cada variable ----------
     Cada variable ocupa un turno de PASO ms (con 4 variables termina antes de los 3.6 s de «Reproducir»). */
  const INI = 350, PASO = 620, VUELO = 480;
  const retraso = v => INI + v * PASO;
  const literales = g => g.pat.map((p, v) => ({ v, p })).filter(x => x.p !== 2);
  const pieza = (tex, d, extra) => `<span class="wz-tok${d === null ? ' ya' : ''}" style="--d:${d || 0}ms"${extra || ''}>${T(tex)}</span>`;
  const leeLit = x => (x.p ? '' : 'no ') + V[x.v];
  const leeF = gs => 'F igual a ' + gs.map(g => literales(g).map(leeLit).join(' ') || '1').join(', más ');
  /* ecuación acumulada del paso de extracción: lo anterior ya está; entran el + y los literales del grupo actual */
  const ecuacion = (html, fin, aria, cls) => `<div class="wz-eq wz-arma${cls || ''}" id="wz-arma" role="img" aria-label="${aria}" style="--fin:${Math.round(fin)}ms">${html}</div>`;
  /* F = Σm(…): cada número entra cuando se pinta su fila o cae su 1; dl(m) = retraso de ese mintérmino */
  function ecSuma(n, ones, dcs, dl) {
    const lista = a => a.map((m, i) => pieza(m + (i < a.length - 1 ? ',' : ''), dl(m))).join('');
    return ecuacion(pieza(`F(${vars(n)})=\\sum m(`, null) + lista(ones) + pieza(')', null) + (dcs.length ? pieza('+\\,d(', null) + lista(dcs) + pieza(')', null) : ''),
      Math.max(0, ...ones.map(dl)) + 450, `F es la suma de los mintérminos ${ones.join(', ') || 'ninguno'}`);
  }
  /* ritmo de las celdas de un grupo: una tras otra, sin pasar de 2.4 s */
  const ritmo = size => Math.min(300, 2400 / size);
  /* barrido: enciende las celdas del grupo una tras otra a partir de t0 */
  function barre(stage, n, g, t0, dur) {
    if (quieto()) return;
    const o = enOrden(n, g.cov), dt = dur / o.length;
    o.forEach((m, i) => turnos.push(setTimeout(() => {
      const td = stage.querySelector(`td[data-m="${m}"]`); if (!td) return;
      td.style.setProperty('--b', g.color); td.classList.remove('wz-brilla'); void td.offsetWidth; td.classList.add('wz-brilla');
    }, t0 + i * dt)));
  }
  function ecExtrae(sol, k) {
    const t = (g, dl) => `<span class="wz-term" style="--c:${tinta(g.color)}">${literales(g).map(x => pieza(lit(x.v, x.p), dl(x), ` data-v="${x.v}"`)).join('') || pieza('1', dl({ v: 0 }))}</span>`;
    return ecuacion(pieza('F=', null) +
      sol.groups.slice(0, k).map((g, i) => (i ? pieza('+', null) : '') + t(g, () => null)).join('') + (k ? pieza('+', 120) : '') +
      `<span class="wz-actual">${t(sol.groups[k], x => retraso(x.v) + VUELO)}</span>` + (k < sol.groups.length - 1 ? `<span class="wz-falta">${T('+\\cdots')}</span>` : ''), retraso(sol.n) + VUELO, leeF(sol.groups.slice(0, k + 1)));
  }
  let turnos = [];
  function limpiaTurnos() { turnos.forEach(clearTimeout); turnos = []; $$('.wz-vuela').forEach(x => x.remove()); }
  function vuela(desde, hasta, color) {
    if (!desde || !hasta || !desde.offsetWidth || !hasta.animate) return;
    const a = desde.getBoundingClientRect(), b = hasta.getBoundingClientRect(), d = document.createElement('div');
    d.className = 'wz-vuela'; d.setAttribute('aria-hidden', 'true'); d.style.setProperty('--c', tinta(color)); d.innerHTML = hasta.innerHTML;
    document.body.appendChild(d);
    const w = d.offsetWidth, h = d.offsetHeight, x0 = a.left + a.width / 2 - w / 2, y0 = a.top + a.height / 2 - h / 2, x1 = b.left + b.width / 2 - w / 2, y1 = b.top + b.height / 2 - h / 2;
    const en = (x, y, e) => `translate(${x}px,${y}px) scale(${e})`;
    d.animate([{ transform: en(x0, y0, .6), opacity: .4 }, { transform: en((x0 + x1) / 2, Math.min(y0, y1) + Math.abs(y1 - y0) * .35 - 18, 1.35), opacity: 1, offset: .5 }, { transform: en(x1, y1, 1), opacity: 1 }],
      { duration: VUELO, easing: 'ease-in-out', fill: 'both' });
    turnos.push(setTimeout(() => d.remove(), VUELO + 40));
  }
  /* recorre las variables: ilumina su bit en los encabezados del grupo y la manda a la ecuación (o la tacha si cambia) */
  function origen(stage, n, g) {
    const f = forma(n, g.cov), rb = lay(n).rb, info = $('#wz-origen'), quieta = quieto();
    const frase = v => {
      const p = g.pat[v], fila = v < rb, k = fila ? f.R : f.C, sit = (fila ? (k > 1 ? 'las filas' : 'la fila') : (k > 1 ? 'las columnas' : 'la columna'));
      return p === 2 ? `<b>${V[v]}</b> cambia entre ${sit}: <span class="wz-drop">se elimina</span>` : `<b>${V[v]}</b> sale de ${sit}: vale ${p} → <b class="wz-lit">${litH(v, String(p))}</b> ${p ? '(afirmada)' : '(negada)'}`;
    };
    const marca = v => {
      const fila = v < rb, bits = (fila ? f.rs : f.cs).map(i => stage.querySelector(`th[data-${fila ? 'r' : 'c'}="${i}"] .km-bit[data-v="${v}"]`));
      const esq = stage.querySelector(`.km-corner .km-bit[data-v="${v}"]`), cls = g.pat[v] === 2 ? 'fuera' : 'queda';
      bits.concat(esq).forEach(b => { b.style.setProperty('--c', g.color); b.classList.add(cls); });
      return bits[0];
    };
    const resumen = () => { info.innerHTML = g.pat.map((_, v) => `<span>${frase(v)}</span>`).join(''); };
    if (quieta) { g.pat.forEach((_, v) => marca(v)); resumen(); return; }
    info.innerHTML = '<span>¿De dónde sale cada variable?</span>';
    g.pat.forEach((p, v) => turnos.push(setTimeout(() => {
      $$('.ahora', stage).forEach(x => x.classList.remove('ahora'));
      const b = marca(v); $$(`.km-bit[data-v="${v}"].queda,.km-bit[data-v="${v}"].fuera`, stage).forEach(x => x.classList.add('ahora'));
      info.insertAdjacentHTML('beforeend', `<span class="nueva">${frase(v)}</span>`);
      if (v === 0) info.firstElementChild.remove();
      barre(stage, n, g, 0, VUELO);
      if (p !== 2) vuela(b, $(`#wz-arma .wz-actual .wz-tok[data-v="${v}"]`), g.color);
    }, retraso(v))));
    turnos.push(setTimeout(() => $$('.ahora', stage).forEach(x => x.classList.remove('ahora')), retraso(n) + 200));
  }

  /* ---------- Mapa de tu función (actividad) ---------- */
  const KMX = { n: 4, vals: [], sol: null };
  function kmxSet(n, ones, quieto) { KMX.n = n; KMX.vals = Array.from({ length: 1 << n }, (_, m) => (ones.includes(m) ? 1 : 0)); if (!quieto) alm.guardar(KMX_ID, { n, vals: KMX.vals }); }
  function kmxRender(sel) {
    const blk = $('#kmx-block'); if (!blk) return;
    cerrarPops();
    const n = KMX.n, sol = resolver(n, KMX.vals); KMX.sol = sol;
    blk.innerHTML = `${mapa(n, KMX.vals, { prefix: 'kmx', bin: true })}${tira(n, KMX.vals, 'kmx')}<div class="km-sel-out" aria-live="polite">${PISTA}</div>`;
    blk._sol = sol;
    dibujar($('.km-wrap', blk), n, sol.groups, {});
    $$('#kmx-n [data-n]').forEach(b => { const on = +b.dataset.n === n; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    const ec = `F(${vars(n)})=` + (sol.ones.length ? `\\sum m(${sol.ones.join(',')})` : '0') + (sol.dcs.length ? `+d(${sol.dcs.join(',')})` : '');
    $('#kmx-fn-txt').innerHTML = T(ec);
    if (!sol.groups.length) {
      $('#kmx-res').className = 'km-res km-res--vacio'; $('#kmx-res').innerHTML = T('F=0') + ' · no hay unos para agrupar.';
      $('#kmx-grupos').innerHTML = '<li>Toca una celda para escribir un 1.</li>';
    } else {
      $('#kmx-res').className = 'km-res'; $('#kmx-res').innerHTML = T('F=' + sol.groups.map(g => g.term).join('+'));
      $('#kmx-grupos').innerHTML = sol.groups.map((g, i) => `<li data-kg data-g="${i}" data-target="#kmx-block" tabindex="0" style="--c:${g.color}"><span class="pt" aria-hidden="true"></span><b>${T(g.term)}</b><span class="fo"><i class="bi ${forma(n, g.cov).ic}" aria-hidden="true"></i> ${forma(n, g.cov).txt}</span><span class="cv">${g.cov.map(m => 'm' + m + (KMX.vals[m] === 'X' ? '(X)' : '')).join(' + ')} <span class="tam">${g.size} ${g.size === 1 ? 'celda' : 'celdas'}</span></span></li>`).join('');
    }
    pintaTex($('#kmx-fn'));
    if (sel !== undefined) selecciona(blk, sel);
  }
  function kmxToggle(m) {
    const foco = document.activeElement && document.activeElement.closest && document.activeElement.closest('#kmx-block');
    const v = KMX.vals[m]; KMX.vals[m] = v === 0 ? 1 : v === 1 ? 'X' : 0;
    alm.guardar(KMX_ID, { n: KMX.n, vals: KMX.vals });
    kmxRender(m);
    const td = $(`#kmx-c-${m}`); if (td && foco) td.focus({ preventScroll: true });
  }


  /* ---------- Tabla de verdad que se arma por pasos (G87, reutilizada en la guía unificada G88) ----------
     Pedido de Nekiz (2027-01-01): la tabla se arma de forma asíncrona: binario fila por fila, la ecuación de cada fila
     (bit × peso = m), la salida F y el mintérmino; cada 1 cae en su celda del mapa al mismo tiempo que su mintérmino.
     Solo retrasos de CSS. En celular (< 992 px) la tabla es compacta: sin las columnas de ecuación y mintérmino. */
  const ES_PC = () => !!(window.matchMedia && matchMedia('(min-width: 992px)').matches);
  function ritmoTT(n, N, unos, compacto) {
    const fila = N > 8 ? 110 : 170, ec = compacto ? 0 : N > 8 ? 130 : 200, fF = N > 8 ? 80 : 120, tok = compacto ? 0 : 55, uno = 170;
    const a0 = 200, b0 = a0 + N * fila + 250, c0 = b0 + N * ec + (n + 1) * tok + (compacto ? 0 : 300), d0 = c0 + N * fF + 250;
    return { fila, ec, fF, tok, uno, a0, b0, c0, d0, fin: d0 + unos * uno + 600 };
  }
  const VER0 = 250, VERP = 70;
  /* d = retraso en ms, o null si ya está (sin animación) */
  const at = d => (d === null || d === undefined ? { c: '', s: '' } : { c: ' ejk-a', s: ` style="--d:${Math.round(d)}ms"` });
  const litTT = (v, b) => (b ? `<span class="ejk-l">${V[v]}</span>` : `<span class="ejk-l ov">${V[v]}</span>`);
  const termTT = pat => pat.map((p, v) => (p === 2 ? '' : litTT(v, p))).join('') || '1';
  /* modo 'unos': se arma (binario, ecuación, F, mintérmino); modo 'final': ya armada, con los grupos y la comprobación que entra fila por fila */
  function tablaVerdad(n, vals, groups, modo, compacto) {
    const N = 1 << n, ones = [], a0 = modo === 'unos', fin = modo === 'final';
    for (let m = 0; m < N; m++) if (vals[m] === 1) ones.push(m);
    const R = ritmoTT(n, N, ones.length, compacto);
    const th = (txt, cls, d) => { const a = at(d); return `<th scope="col" class="${cls}${a.c}"${a.s}>${txt}</th>`; };
    let h = `<table class="ejk-tabla${compacto ? ' ejk-compacta' : ''}" aria-label="Tabla de verdad de F con ${N} filas"><thead><tr>` +
      th('m', 'ejk-hm', a0 ? R.a0 - 120 : null) +
      V.slice(0, n).map((x, v) => th(`${x}<small>×${1 << (n - 1 - v)}</small>`, 'ejk-hbin', a0 ? R.a0 - 120 + v * 35 : null)).join('') +
      (compacto ? '' : th('Valor decimal', 'ejk-hdec', a0 ? R.b0 - 150 : null)) + th('F', 'ejk-hf', a0 ? R.c0 - 150 : null) +
      (compacto ? '' : th('Mintérmino', 'ejk-hmin', a0 ? R.d0 - 150 : null)) +
      (fin ? th('Grupo', 'ejk-hg', null) + th('F mínima', 'ejk-hver', VER0 - 150) : '') + '</tr></thead><tbody>';
    for (let m = 0; m < N; m++) {
      const b = bin(m, n), f = vals[m], rk = ones.indexOf(m);
      const cls = (f === 1 ? 'ejk-uno' : f === 'X' ? 'ejk-x' : '') + (a0 && f === 1 ? ' ejk-ua' : '');
      const am = at(a0 ? R.a0 + m * R.fila : null);
      h += `<tr data-fila="${m}" class="${cls.trim()}"${a0 && f === 1 ? ` style="--df:${R.c0 + m * R.fF}ms"` : ''}><td class="ejk-m${am.c}"${am.s}>${m}</td>`;
      b.split('').forEach((x, v) => { const a = at(a0 ? R.a0 + m * R.fila + v * 35 : null); h += `<td class="ejk-bit${x === '1' ? ' uno' : ''}${a.c}"${a.s}>${x}</td>`; });
      if (!compacto) {
        const t0 = R.b0 + m * R.ec, ec = b.split('').map((x, v) => {
          const a = at(a0 ? t0 + v * R.tok : null);
          return `<span class="ejk-t${x === '1' ? ' on' : ''}${a.c}"${a.s}>${v ? '<span class="ejk-mas">+</span>' : ''}<b>${x}</b>·<i>${1 << (n - 1 - v)}</i></span>`;
        }).join(''), ar = at(a0 ? t0 + n * R.tok : null);
        h += `<td class="ejk-ec">${ec}<span class="ejk-t ejk-res${ar.c}"${ar.s}>= <b>${m}</b></span></td>`;
      }
      const af = at(a0 ? R.c0 + m * R.fF : null);
      h += `<td class="ejk-f ejk-f${f === 'X' ? 'x' : f}${af.c}"${af.s}>${vtx(f)}</td>`;
      if (!compacto) {
        const an = at(a0 && f === 1 ? R.d0 + rk * R.uno : null);
        h += `<td class="ejk-min${an.c}"${an.s}>${f === 1 ? termTT(b.split('').map(Number)) : f === 'X' ? '<span class="ejk-nada">indiferente</span>' : ''}</td>`;
      }
      if (fin) {
        h += `<td class="ejk-g">${groups.map((g, gi) => (g.cov.includes(m) ? `<span class="ejk-gchip" style="--c:${g.color}" title="Grupo ${gi + 1}">${termTT(g.pat)}</span>` : '')).join('')}</td>`;
        const e = evalua({ groups }, m), ok = f === 'X' ? null : e === f, a = at(VER0 + m * VERP);
        h += `<td class="ejk-ver${a.c}"${a.s}>${e}${ok === null ? '<small> (X)</small>' : ok ? ' <span class="ejk-ok" aria-label="coincide">✔</span>' : ' <span class="ejk-no" aria-label="no coincide">✘</span>'}</td>`;
      }
      h += '</tr>';
    }
    h += '</tbody></table>';
    return { html: h, R, ones, fin: a0 ? R.fin : fin ? VER0 + N * VERP + 400 : 0 };
  }

  /* ---------- Tabla de verdad solo con los elementos del paso (G91 · 2027-01-01) ----------
     Pedido de Nekiz: en cada paso, a la derecha del mapa (en celular, debajo) va la tabla de verdad solo con las filas que
     ese paso usa, y entran una por una al mismo tiempo que su celda se ilumina en el mapa.
     filas = mintérminos en el orden en que entran; o.d(k) = retraso de la fila k (null = ya está); o.g = grupo (agrega su columna y tiñe);
     o.soloBin = sin columna F. */
  function ttParcial(n, vals, filas, o) {
    o = o || {};
    const d = k => (o.d ? o.d(k) : null), g = o.g;
    let h = `<table class="ejk-tabla ejk-parcial" aria-label="Tabla de verdad: ${filas.length} ${filas.length === 1 ? 'fila' : 'filas'} de este paso"><thead><tr><th scope="col" class="ejk-hm">m</th>` +
      V.slice(0, n).map((x, v) => `<th scope="col" class="ejk-hbin">${x}<small>×${1 << (n - 1 - v)}</small></th>`).join('') +
      (o.soloBin ? '' : '<th scope="col" class="ejk-hf">F</th>') + (g ? '<th scope="col" class="ejk-hg">Grupo</th>' : '') + '</tr></thead><tbody>';
    filas.forEach((m, k) => {
      const f = vals[m], a = at(d(k)), dg = d(k);
      const cls = g ? 'ejk-gact' + (dg === null ? ' ya' : '') : f === 1 ? 'ejk-uno' : f === 'X' ? 'ejk-x' : '';
      h += `<tr data-fila="${m}" class="${cls}"${g ? ` style="--gc:${g.color};--dg:${dg || 0}ms"` : ''}><td class="ejk-m${a.c}"${a.s}>${m}</td>` +
        bin(m, n).split('').map(x => `<td class="ejk-bit${x === '1' ? ' uno' : ''}${a.c}"${a.s}>${x}</td>`).join('') +
        (o.soloBin ? '' : `<td class="ejk-f ejk-f${f === 'X' ? 'x' : f}${a.c}"${a.s}>${vtx(f)}</td>`) +
        (g ? `<td class="ejk-g${a.c}"${a.s}><span class="ejk-gchip" style="--c:${g.color}">${termTT(g.pat)}</span></td>` : '') + '</tr>';
    });
    return `<div class="ku-tt">${h}</tbody></table></div>`;
  }

  /* ---------- Guía unificada (G88 · 2027-01-01) ----------
     Pedido de Nekiz: un solo ejemplo, en primera vista, con la estructura de la guía (¿Qué es? · Tablero · Colocar 1s ·
     Agrupar · Ecuación · Resultado), el diseño, los colores y la animación del antiguo ejemplo interactivo, el mapa fijo a
     la izquierda y el paso a paso a la derecha, en paralelo; poco texto y sin repetir. En celular se apila: mapa y después el paso. */
  const PASOS = [['¿Qué es?', '#6f42c1'], ['Tablero', '#1c7ed6'], ['Colocar 1s', '#2f9e44'], ['Agrupar', '#7048e8'], ['Ecuación', '#212529'], ['Resultado', '#0d6efd']];
  const KU_ID = 'CIB1-U2-T11-km', PROP = { n: '4', m: '0, 2, 5, 7, 8, 10, 13, 15', x: '' };
  const EJEMPLOS = [['Esquinas y centro', PROP], ['Mayoría', { n: '3', m: '3, 5, 6, 7', x: '' }], ['Con indiferentes', { n: '4', m: '1, 3, 7, 11, 15', x: '0, 2, 5' }], ['BCD > 4', { n: '4', m: '5, 6, 7, 8, 9', x: '10, 11, 12, 13, 14, 15' }]];
  const KU = { n: 4, vals: [], sol: null, frames: [], i: 0, timer: null, pausa: 1600 };
  const PISTA_NB = '<span class="kg-ayuda"><i class="bi bi-hand-index-thumb me-1"></i>Toca o pasa el cursor por una celda: se marcan sus <span class="nb">vecinas</span>.</span>';
  function nums(s, N) {
    const out = [];
    for (const x of String(s || '').split(/[\s,;]+/).filter(Boolean)) { if (!/^\d+$/.test(x) || +x >= N) return null; if (!out.includes(+x)) out.push(+x); }
    return out.sort((a, b) => a - b);
  }
  /* ---------- Guardado por día (G89, pedido de Nekiz por voz el 1 de enero de 2027) ----------
     «Los ejemplos, cuando yo los edite, que se guarden en el localStorage … por día». Lo que escribes se guarda al momento
     (último estado) y cada función que resuelves queda en un registro por fecha: hasta 20 por día y los últimos 60 días,
     solo en este navegador. Desde ahí se vuelve a cargar con un toque. */
  const DIA_ID = 'CIB1-U2-T11-km-dias', KMX_ID = 'CIB1-U2-T11-kmx', MAX_DIA = 20, MAX_DIAS = 60;
  const alm = { leer: id => (window.Util && Util.ejemplo ? Util.ejemplo.leer(id) : null), guardar: (id, v) => { if (window.Util && Util.ejemplo) Util.ejemplo.guardar(id, v); } };
  const dos = x => String(x).padStart(2, '0');
  const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`; };
  const diaTxt = k => { try { return new Date(k + 'T12:00:00').toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return k; } };
  function diasLeer() { const r = alm.leer(DIA_ID); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; }
  function diaAgrega(d) {
    const reg = diasLeer(), k = hoy(), t = new Date();
    reg[k] = [{ n: d.n, m: d.m, x: d.x, h: `${dos(t.getHours())}:${dos(t.getMinutes())}` }].concat((reg[k] || []).filter(e => !(e.n === d.n && e.m === d.m && e.x === d.x))).slice(0, MAX_DIA);
    Object.keys(reg).sort().reverse().slice(MAX_DIAS).forEach(x => { delete reg[x]; });
    alm.guardar(DIA_ID, reg); kuDias(k);
  }
  function kuDias(dia) {
    const box = $('#ku-dias'); if (!box) return;
    const reg = diasLeer(), dias = Object.keys(reg).filter(k => Array.isArray(reg[k]) && reg[k].length).sort().reverse();
    if (!dias.length) { box.innerHTML = '<span class="ku-dias__t"><i class="bi bi-clock-history me-1" aria-hidden="true"></i>Guardados por día</span><span class="ku-dias__vacio">Cada función que resuelvas se guarda aquí con su fecha, en este navegador.</span>'; return; }
    const k = dias.includes(dia) ? dia : dias[0];
    box.innerHTML = `<label class="ku-dias__t" for="ku-dia"><i class="bi bi-clock-history me-1" aria-hidden="true"></i>Guardados por día</label>
      <select id="ku-dia">${dias.map(x => `<option value="${x}"${x === k ? ' selected' : ''}>${diaTxt(x)} (${reg[x].length})</option>`).join('')}</select>
      <span class="ku-dias__l" role="group" aria-label="Funciones guardadas el ${diaTxt(k)}">${reg[k].map((e, j) => `<button type="button" class="chipx ku-dchip" data-kudia="${k}|${j}" title="Guardada a las ${esc(e.h || '')}">${esc(e.n)} var · Σm(${esc(e.m || '—')})${e.x ? ` + d(${esc(e.x)})` : ''}</button>`).join('')}</span>
      <button type="button" class="ku-dias__borra" id="ku-dia-borra" aria-label="Borrar las funciones guardadas el ${diaTxt(k)}" title="Borrar este día"><i class="bi bi-trash3" aria-hidden="true"></i></button>`;
  }
  function kuHTML() {
    return `<form class="ku-fn" id="ku-fn" novalidate>
  <div class="mx-chips" role="group" aria-label="Funciones de ejemplo">${EJEMPLOS.map((e, k) => `<button type="button" class="chipx" data-kuej="${k}">${e[0]}</button>`).join('')}</div>
  <div class="lab-form">
    <label for="ku-n">Variables<select id="ku-n" name="n"><option value="4">4 (A, B, C, D)</option><option value="3">3 (A, B, C)</option><option value="2">2 (A, B)</option></select></label>
    <label for="ku-m" class="mx-ancho" style="--w:22ch">Mintérminos<input id="ku-m" name="m" type="text" autocomplete="off" spellcheck="false"></label>
    <label for="ku-x" class="mx-ancho" style="--w:12ch">Indiferentes (opcional)<input id="ku-x" name="x" type="text" autocomplete="off" spellcheck="false"></label>
    <button type="submit" class="btn-lab">Resolver</button><button type="button" class="btn-lab btn-lab--sec" id="ku-reset">Restablecer propuesta</button>
  </div><p class="lab-msg" id="ku-msg" role="alert"></p><div class="ku-dias" id="ku-dias"></div></form>
<nav class="kg-steps" id="kg-steps" aria-label="Pasos de la guía de Karnaugh"></nav>
<div class="kg-nav ku-ctl">
  <button type="button" class="mbtn" style="--c:#475569" id="ku-prev"><i class="bi bi-chevron-left me-1"></i>Anterior</button>
  <span class="kg-count" id="ku-count" aria-live="polite"></span>
  <span class="d-flex gap-2"><button type="button" class="mbtn" style="--c:#1e293b" id="ku-play" aria-pressed="false"><i class="bi bi-play-fill me-1"></i>Reproducir</button>
  <button type="button" class="mbtn on" style="--c:#0d6efd" id="ku-next">Siguiente<i class="bi bi-chevron-right ms-1"></i></button></span>
</div>
<div class="ku-grid"><div class="ku-izq" id="ku-izq"></div><div class="ku-der" id="ku-der" aria-live="polite"></div></div>`;
  }
  function kuPoner(d) { $('#ku-n').value = d.n; $('#ku-m').value = d.m; $('#ku-x').value = d.x || ''; }
  function kuLeer(guardar, frame, registrar) {
    const d = { n: $('#ku-n').value, m: $('#ku-m').value, x: $('#ku-x').value }, n = +d.n, N = 1 << n, msg = $('#ku-msg');
    const L = nums(d.m, N), X = d.x.trim() ? nums(d.x, N) : [];
    const err = !L ? `Escribe mintérminos entre 0 y ${N - 1}, separados por comas.` : !X ? `Los indiferentes también deben estar entre 0 y ${N - 1}.` : L.some(m => X.includes(m)) ? 'Un número no puede ser mintérmino e indiferente a la vez.' : '';
    msg.textContent = err; msg.classList.toggle('lab-msg--err', !!err);
    if (err) return false;
    const dn = { n: d.n, m: L.join(', '), x: X.join(', ') };
    if (guardar) alm.guardar(KU_ID, dn);
    if (registrar) diaAgrega(dn);
    KU.n = n; KU.vals = Array.from({ length: N }, (_, m) => (L.includes(m) ? 1 : X.includes(m) ? 'X' : 0)); KU.sol = resolver(n, KU.vals);
    const G = KU.sol.groups.length;
    KU.frames = [{ t: 'que', p: 0 }, { t: 'tablero', p: 1 }, { t: 'unos', p: 2 }].concat(KU.sol.groups.map((_, g) => ({ t: 'grupo', g, p: 3 })), KU.sol.groups.map((_, g) => ({ t: 'ecuacion', g, p: 4 })), [{ t: 'final', p: 5 }]);
    kuStop(); KU.i = Math.min(frame || 0, KU.frames.length - 1); kuRender();
    return true;
  }
  function kuStop() { clearTimeout(KU.timer); KU.timer = null; const b = $('#ku-play'); if (b) { b.innerHTML = '<i class="bi bi-play-fill me-1"></i>Reproducir'; b.setAttribute('aria-pressed', 'false'); } }
  function kuGo(i, desplaza) {
    KU.i = Math.max(0, Math.min(KU.frames.length - 1, i)); kuRender();
    if (desplaza) { const c = $('#kg .ku-ctl'), r = c.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * 0.75) $('#kg-steps').scrollIntoView({ behavior: quieto() ? 'auto' : 'smooth', block: 'start' }); }
  }
  /* aqui = el paso que ya se ve cuenta como el primero (al resolver o elegir un ejemplo) */
  function kuPlay(aqui) {
    if (KU.timer) { kuStop(); return; }
    if (!aqui && KU.i >= KU.frames.length - 1) KU.i = -1;
    const b = $('#ku-play'); b.innerHTML = '<i class="bi bi-pause-fill me-1"></i>Pausar'; b.setAttribute('aria-pressed', 'true');
    const espera = () => (quieto() ? 1500 : KU.pausa);
    const tick = () => { if (KU.i >= KU.frames.length - 1) { kuStop(); return; } kuGo(KU.i + 1); KU.timer = setTimeout(tick, espera()); };
    if (aqui === true) KU.timer = setTimeout(tick, espera()); else tick();
  }
  /* código Gray de las columnas: de un valor al siguiente cambia un bit (se marca), y el último vuelve al primero */
  function grayTira(n) {
    const cb = n - lay(n).rb, seq = lay(n).co.map(v => bin(v, cb)), full = seq.concat([seq[0]]);
    return `<div class="ku-gray" aria-label="Código Gray de las columnas: ${seq.join(', ')}">${full.map((s, k) => {
      const prev = k ? full[k - 1] : null, d = 300 + k * 450;
      return (k ? `<i class="bi bi-arrow-right ejk-a" style="--d:${d - 200}ms" aria-hidden="true"></i>` : '') +
        `<span class="ku-g ejk-a${k === full.length - 1 ? ' vuelta' : ''}" style="--d:${d}ms">${s.split('').map((b, i) => `<b class="${prev && prev[i] !== b ? 'cambia' : ''}">${b}</b>`).join('')}</span>`;
    }).join('')}<span class="ku-g-nota">${V.slice(lay(n).rb, n).join('')}</span></div>`;
  }
  function kuVecinas(m) {
    const blk = $('#ku-block'); if (!blk) return;
    $$('.km-nb', blk).forEach(x => x.classList.remove('km-nb'));
    if (m === null || KU.frames[KU.i].t !== 'tablero') return;
    vecinas(m, KU.n).forEach((v, q) => $$(`[data-m="${q}"]`, blk).forEach(x => x.classList.add('km-nb')));
    const out = blk.querySelector('.km-sel-out'); if (!out) return;
    const nb = vecinas(m, KU.n);
    out.innerHTML = `${bitsH(m, KU.n)}<div class="mono fw-bold mt-1">m${m} = ${bin(m, KU.n)}₂ <span class="fw-normal">· ${pesos(m, KU.n)}</span></div>
      <div class="small mt-1">Vecinas: ${Array.from(nb).map(([q, v]) => `<span class="nb">m${q} · cambia ${v}</span>`).join('')}</div>`;
  }
  function kuRender() {
    const izq = $('#ku-izq'), der = $('#ku-der'); if (!izq || !KU.sol) return;
    cerrarPops(); limpiaTurnos();
    const { n, vals, sol, frames, i } = KU, f = frames[i], G = sol.groups.length, g = f.g !== undefined ? sol.groups[f.g] : null, pc = ES_PC();
    const primero = p => frames.findIndex(x => x.p === p);
    $('#kg-steps').innerHTML = PASOS.map(([t, c], p) => { const j = primero(p), on = p === f.p;
      return `<button type="button" class="kg-pill-step${on ? ' on' : p < f.p ? ' done' : ''}" style="--c:${c}" data-kugo="${j}"${j < 0 ? ' disabled' : ''}${on ? ' aria-current="step"' : ''} aria-label="Paso ${p + 1}: ${t}"><span class="n">${p < f.p ? '<i class="bi bi-check-lg"></i>' : p + 1}</span><span class="t">${t}</span></button>`; }).join('');
    const on = $('#kg-steps .on'); if (on) $('#kg-steps').scrollLeft = on.offsetLeft - ($('#kg-steps').clientWidth - on.offsetWidth) / 2;
    $('#ku-prev').disabled = i === 0; $('#ku-next').disabled = i === frames.length - 1;
    $('#ku-count').textContent = `Paso ${f.p + 1} de 6` + (g ? ` · grupo ${f.g + 1} de ${G}` : '');
    /* izquierda: el mapa */
    const lbl = f.t === 'que' || f.t === 'tablero', cae = f.t === 'unos' && !quieto();
    const tt = f.t === 'unos' || f.t === 'final' ? tablaVerdad(n, vals, sol.groups, f.t === 'unos' ? 'unos' : 'final', !pc) : null;
    izq.innerHTML = `<div class="km-block" id="ku-block">${mapa(n, vals, { prefix: 'ku', label: lbl, bin: !lbl, drop: cae })}` +
      (f.t === 'ecuacion' ? '<div class="wz-origen" id="wz-origen" aria-live="polite"></div>' : `<div class="km-sel-out" aria-live="polite">${f.t === 'tablero' ? PISTA_NB : PISTA}</div>`) + '</div>';
    /* derecha: el paso */
    let title = '', body = '', color = PASOS[f.p][1], fin = 2600;
    const tF = { ini: [], dur: [] };
    if (f.t === 'que') {
      title = '¿Qué es un mapa de Karnaugh?';
      const el = sol.ones.concat(sol.dcs); fin = 200 + el.length * 120;
      body = `${el.length ? ttParcial(n, vals, el, { d: k => 200 + k * 120 }) : ''}<p class="ku-nota">Estas son las filas de la tabla de verdad donde <b>F = 1</b>${sol.dcs.length ? ' (y las X)' : ''}. El mapa de Karnaugh las acomoda en una cuadrícula: los 1 que quedan juntos se <b>agrupan</b> y cada grupo da un término corto.</p>
        <div class="kg-route" aria-label="Ruta de trabajo"><span><i class="bi bi-table"></i>Tabla de verdad</span><i class="bi bi-chevron-right"></i><span><i class="bi bi-grid-3x3"></i>Mapa</span><i class="bi bi-chevron-right"></i><span><i class="bi bi-bounding-box"></i>Grupos</span><i class="bi bi-chevron-right"></i><span><i class="bi bi-flag-fill"></i>Ecuación mínima</span></div>
        ${ecSuma(n, sol.ones, sol.dcs, () => null)}`;
    } else if (f.t === 'tablero') {
      title = 'El tablero: mintérminos y código Gray'; fin = Math.max(300 + 450 * (lay(n).C + 1), 150 + (1 << n) * 110);
      body = `${ttParcial(n, vals, Array.from({ length: 1 << n }, (_, m) => m), { d: k => 150 + k * 110, soloBin: true })}<p class="ku-nota">Cada celda es una fila de la tabla de verdad: trae su número <b>m</b> y su binario. Filas y columnas siguen el <b>código Gray</b>: de una a la siguiente cambia <b>un solo bit</b>, también de una orilla a la otra.</p>${grayTira(n)}`;
    } else if (f.t === 'unos') {
      title = 'Colocar los 1: de la tabla de verdad al mapa'; fin = tt.fin;
      body = `<div class="ku-tt">${tt.html}</div><p class="ku-nota">${pc ? 'Cada fila: bit × peso, y la suma da su número <b>m</b>. ' : ''}Donde <b>F = 1</b>, su 1 cae en la celda <b>m</b> del mapa${sol.dcs.length ? '; las X son indiferentes' : ''}.</p>`;
    } else if (f.t === 'grupo') {
      color = g.color; title = `Agrupar · grupo ${f.g + 1} de ${G}`; fin = INI + g.size * ritmo(g.size) + 400;
      const fm = forma(n, g.cov), extra = [fm.vuelta ? 'cruza el borde: el mapa da la vuelta' : '', g.x.length ? `usa ${g.x.map(m => 'm' + m).join(', ')} (X) como 1` : '', sol.groups.slice(0, f.g).some(h => h.cov.some(m => g.cov.includes(m))) ? 'comparte celdas con otro grupo' : ''].filter(Boolean);
      body = `${rotulo(n, g, f.g)}${ttParcial(n, vals, enOrden(n, g.cov), { g, d: k => INI + Math.round(k * ritmo(g.size)) })}<p class="ku-nota">${g.size === 1 ? '1 celda sola: no se elimina ninguna variable' : `${g.size} = 2<sup>${g.p}</sup> celdas → se ${g.p === 1 ? 'elimina' : 'eliminan'} <b>${g.p}</b> variable${g.p === 1 ? '' : 's'}`}${extra.length ? ' · ' + extra.join(' · ') : ''}.</p>`;
    } else if (f.t === 'ecuacion') {
      color = g.color; title = `Ecuación · término del grupo ${f.g + 1}`; fin = retraso(n) + VUELO;
      body = `${tablaExtrae(n, g.cov, g.color, true)}<p class="ku-nota"><span class="wz-keep px-2 rounded">no cambia</span> se queda (1 → directa, 0 → <span class="ov ku-neg">negada</span>) · <span class="wz-drop px-2 rounded">cambia</span> se elimina</p>${ecExtrae(sol, f.g)}`;
    } else {
      title = 'Resultado: expresión mínima'; color = '#0d6efd';
      if (!G) { body = `${ecuacion(T('F=0'), 0, 'F igual a cero', ' wz-final')}<p class="ku-nota">No hay ningún 1: la función siempre vale 0.</p>`; fin = 800; }
      else {
        const lits = sol.groups.reduce((s, x) => s + x.lits, 0), dt = Math.max(120, Math.min(260, 4200 / (lits + G + 1)));
        let q = 1;
        const piezas = sol.groups.map((x, k) => {
          const mas = k ? pieza('+', Math.round(dt * q++)) : ''; tF.ini[k] = Math.round(dt * q);
          const t = literales(x).map(l => pieza(lit(l.v, l.p), Math.round(dt * q++))).join('') || pieza('1', Math.round(dt * q++));
          tF.dur[k] = Math.round(dt * q) - tF.ini[k]; return `${mas}<span class="wz-term" style="--c:${tinta(x.color)}">${t}</span>`;
        }).join('');
        body = `${ecuacion(pieza('F=', 0) + piezas, dt * q + 400, leeF(sol.groups), ' wz-final')}
          <div class="ku-tt">${tt.html}</div>
          <p class="ku-nota"><i class="bi bi-graph-down-arrow me-1"></i>De <b>${sol.ones.length} ${sol.ones.length === 1 ? 'mintérmino' : 'mintérminos'} (${sol.ones.length * n} literales)</b> a <b>${G} ${G === 1 ? 'término' : 'términos'} (${lits} ${lits === 1 ? 'literal' : 'literales'})</b>. La columna <b>F mínima</b> comprueba que coincide con la tabla.</p>`;
        fin = Math.max(dt * q + 400, tt.fin);
      }
    }
    der.style.setProperty('--c', color);
    der.innerHTML = `<h4 style="color:${color === '#212529' ? '#0f172a' : `color-mix(in srgb,${color} 78%,#000)`}">${title}</h4>${body}`;
    der.classList.remove('ku-entra'); void der.offsetWidth; der.classList.add('ku-entra');
    /* mapa: recuadros y celdas según el paso */
    const wrap = izq.querySelector('.km-wrap'), all = sol.groups.map((_, k) => k);
    if (f.t === 'grupo') dibujar(wrap, n, sol.groups, { show: all.filter(k => k <= f.g), active: f.g, dim: all.filter(k => k < f.g) });
    else if (f.t === 'ecuacion') dibujar(wrap, n, sol.groups, { show: [f.g], active: f.g });
    else if (f.t === 'final') dibujar(wrap, n, sol.groups, { stagger: true, turnos: tF.ini });
    else dibujar(wrap, n, [], {});
    if (f.t === 'que' && !quieto()) sol.ones.concat(sol.dcs).forEach((m, k) => { const td = $(`#ku-c-${m}`); if (td) { td.classList.add('wz-tinte'); td.style.setProperty('--b', '#2f9e44'); td.style.setProperty('--d', `${200 + k * 120}ms`); } });
    if (f.t === 'tablero' && !quieto()) for (let m = 0; m < 1 << n; m++) { const td = $(`#ku-c-${m}`); if (td) { td.classList.add('wz-tinte'); td.style.setProperty('--b', 'var(--rc2)'); td.style.setProperty('--d', `${150 + m * 110}ms`); } }
    if (cae) tt.ones.forEach((m, k) => { const td = $(`#ku-c-${m}`); if (td) td.style.setProperty('--d', `${tt.R.d0 + k * tt.R.uno}ms`); });
    if (g) {
      const L = lay(n), mix = a => `color-mix(in srgb, ${g.color} ${a}%, #fff)`, dt = f.t === 'grupo' ? ritmo(g.size) : 0;
      enOrden(n, g.cov).forEach((m, k) => { const td = $(`#ku-c-${m}`); td.style.background = mix(28); if (dt) { td.classList.add('wz-tinte'); td.style.setProperty('--b', g.color); td.style.setProperty('--d', INI + Math.round(k * dt) + 'ms'); } });
      if (f.t === 'ecuacion') {
        new Set(g.cov.map(m => L.pos(m).r)).forEach(r => { const th = izq.querySelector(`th[data-r="${r}"]`); th.style.background = mix(35); th.style.color = tinta(g.color); });
        new Set(g.cov.map(m => L.pos(m).c)).forEach(c => { const th = izq.querySelector(`th[data-c="${c}"]`); th.style.background = mix(35); th.style.color = tinta(g.color); });
      }
    }
    $('#ku-block')._sol = f.p >= 3 ? sol : null;
    pintaTex(izq); pintaTex(der);
    if (f.t === 'ecuacion') origen(izq, n, g);
    if (f.t === 'final') sol.groups.forEach((x, k) => barre(izq, n, x, tF.ini[k], Math.max(tF.dur[k], 300)));
    KU.pausa = Math.max(2200, fin + 1600);
  }
  /* enlace tabla ↔ mapa: pasar por una fila marca su celda y al revés; tocar una fila la selecciona en el mapa */
  function enlazaKU(raiz) {
    const marca = (m, on) => { const td = $(`#ku-c-${m}`), tr = raiz.querySelector(`tr[data-fila="${m}"]`); if (td) td.classList.toggle('km-hl', on); if (tr) tr.classList.toggle('ejk-hl', on); };
    const de = e => { const tr = e.target.closest && e.target.closest('tr[data-fila]'); if (tr) return +tr.dataset.fila; const td = e.target.closest && e.target.closest('#ku-block td[data-m]'); return td ? +td.dataset.m : null; };
    raiz.addEventListener('mouseover', e => { const m = de(e); if (m !== null) { marca(m, true); if (e.target.closest('#ku-block')) kuVecinas(m); } });
    raiz.addEventListener('mouseout', e => { const m = de(e); if (m !== null) marca(m, false); });
    raiz.addEventListener('click', e => {
      const tr = e.target.closest('tr[data-fila]'); if (tr) { const blk = $('#ku-block'); if (blk) selecciona(blk, +tr.dataset.fila); return; }
      const p = e.target.closest('[data-kugo]'); if (p && !p.disabled) { kuStop(); kuGo(+p.dataset.kugo, true); return; }
      const ej = e.target.closest('[data-kuej]'); if (ej) { kuPoner(EJEMPLOS[+ej.dataset.kuej][1]); if (kuLeer(true, 2)) kuPlay(true); }
    });
  }
  function iniciaGuia() {
    const raiz = $('#kg'); if (!raiz) return;
    raiz.innerHTML = kuHTML();
    kuPoner((window.Util && Util.ejemplo && Util.ejemplo.leer(KU_ID)) || PROP);
    $('#ku-fn').addEventListener('submit', e => { e.preventDefault(); if (kuLeer(true, 2, true)) kuPlay(true); });
    /* lo que escribes se guarda al momento, aunque no presiones Resolver */
    $('#ku-fn').addEventListener('input', e => { if (e.target.name === 'm' || e.target.name === 'x') alm.guardar(KU_ID, { n: $('#ku-n').value, m: $('#ku-m').value, x: $('#ku-x').value }); });
    $('#ku-dias').addEventListener('change', e => { if (e.target.id === 'ku-dia') kuDias(e.target.value); });
    $('#ku-dias').addEventListener('click', e => {
      const c = e.target.closest('[data-kudia]');
      if (c) { const [k, j] = c.dataset.kudia.split('|'), it = (diasLeer()[k] || [])[+j]; if (it) { kuPoner(it); if (kuLeer(true, 2)) kuPlay(true); } return; }
      if (e.target.closest('#ku-dia-borra')) { const k = $('#ku-dia').value; if (!window.confirm(`¿Borrar las funciones guardadas el ${diaTxt(k)}?`)) return; const reg = diasLeer(); delete reg[k]; alm.guardar(DIA_ID, reg); kuDias(); }
    });
    kuDias();
    $('#ku-n').addEventListener('change', () => kuLeer(true, KU.i));
    $('#ku-reset').onclick = () => { if (window.Util && Util.ejemplo && Util.ejemplo.borrar) Util.ejemplo.borrar(KU_ID); kuPoner(PROP); kuLeer(false, 0); };
    $('#ku-prev').onclick = () => { kuStop(); kuGo(KU.i - 1, true); };
    $('#ku-next').onclick = () => { kuStop(); kuGo(KU.i + 1, true); };
    $('#ku-play').onclick = () => kuPlay();
    enlazaKU(raiz);
    if (!kuLeer(false, 0)) { kuPoner(PROP); kuLeer(false, 0); }
    if (window.matchMedia) { const mq = matchMedia('(min-width: 992px)'), cb = () => kuRender(); if (mq.addEventListener) mq.addEventListener('change', cb); else if (mq.addListener) mq.addListener(cb); }
  }
  /* pestañas tipo pill de «Conceptos y reglas» (HTML del generador) */
  function iniciaPills() {
    $$('.ku-pills').forEach(box => {
      const tabs = $$('[role="tab"]', box), ir = t => tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; x.classList.toggle('on', on); const p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; });
      tabs.forEach((t, k) => { t.addEventListener('click', () => ir(t)); t.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); const n = tabs[(k + d + tabs.length) % tabs.length]; ir(n); n.focus(); }); });
    });
  }

  /* ---------- Eventos ---------- */
  function eventos() {
    document.addEventListener('click', e => {
      const t = e.target.closest && e.target.closest('.km-chip[data-m], td[data-m]'); if (!t) return;
      const block = t.closest('.km-block'); if (!block) return;
      const m = +t.dataset.m;
      if (block.id === 'kmx-block' && t.tagName === 'TD') { kmxToggle(m); return; }
      if (block.id === 'ku-block' && KU.frames[KU.i] && KU.frames[KU.i].t === 'tablero') { kuVecinas(m); return; }
      selecciona(block, m);
    });
    document.addEventListener('keydown', e => {
      const t = e.target.closest && e.target.closest('td[data-m]'); if (!t || (e.key !== 'Enter' && e.key !== ' ')) return;
      if (!t.closest('.km-block')) return; e.preventDefault(); t.click();
    });
    ['mouseover', 'focusin'].forEach(ev => document.addEventListener(ev, e => {
      const el = e.target.closest && e.target.closest('[data-m]');
      if (el && el.closest('.km-block')) resalta(el, true);
      const g = e.target.closest && e.target.closest('[data-kg]');
      $$('.km-box.pulse').forEach(b => b.classList.remove('pulse'));
      if (g) $$(`${g.dataset.target} .km-box[data-g="${g.dataset.g}"]`).forEach(b => b.classList.add('pulse'));
    }));
    ['mouseout', 'focusout'].forEach(ev => document.addEventListener(ev, e => {
      const el = e.target.closest && e.target.closest('[data-m]');
      if (el && el.closest('.km-block')) resalta(el, false);
    }));
  }
  function iniciaActividad() {
    const raiz = $('#kmx-fn'); if (!raiz) return;
    const btnN = (id, ns, c) => `<div class="d-flex flex-wrap align-items-center gap-2" role="group" aria-label="Número de variables" id="${id}"><span class="small fw-bold">Variables:</span>${ns.map(n => `<button type="button" class="mbtn" style="--c:${c}" data-n="${n}" aria-pressed="false">${n}</button>`).join('')}</div>`;
    raiz.innerHTML = `<div class="d-flex flex-wrap align-items-center gap-2">${btnN('kmx-n', [2, 3, 4], '#00838F')}
      <button type="button" class="mbtn" style="--c:#475569" id="kmx-ej"><i class="bi bi-bookmark-star me-1"></i>Ejemplo</button>
      <button type="button" class="mbtn" style="--c:#475569" id="kmx-clear"><i class="bi bi-eraser me-1"></i>Limpiar</button></div>
      <div class="kmx-grid"><div class="kmx-izq"><div class="km-block" id="kmx-block"></div></div>
      <div class="kmx-der"><h4><i class="bi bi-funnel-fill me-1"></i>Expresión mínima simplificada</h4><div class="km-res" id="kmx-res" aria-live="polite"></div>
        <div class="small" id="kmx-fn-txt"></div>
        <h5>Grupos identificados (suma de productos)</h5><ul class="kmx-grupos" id="kmx-grupos"></ul>
        <p class="kmx-nota">Cada color es un <b>grupo</b>; los recuadros punteados dan la vuelta por el borde. Pasa el cursor por la lista para resaltar un grupo.</p>
        <button type="button" class="mbtn on" style="--c:#0d6efd" id="kmx-guia"><i class="bi bi-play-circle-fill me-1"></i>Resolver esta función paso a paso</button></div></div>`;
    $('#kmx-n').addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) { kmxSet(+b.dataset.n, []); kmxRender(); } });
    $('#kmx-ej').onclick = () => { kmxSet(KMX.n, EJ[KMX.n]); kmxRender(); };
    $('#kmx-clear').onclick = () => { kmxSet(KMX.n, []); kmxRender(); };
    /* lleva la función de la actividad a la guía de arriba, en el paso «Colocar 1s» */
    $('#kmx-guia').onclick = () => {
      if (!$('#kg')) return;
      const uno = [], x = []; KMX.vals.forEach((v, m) => { if (v === 1) uno.push(m); else if (v === 'X') x.push(m); });
      if (!uno.length) return;
      kuPoner({ n: String(KMX.n), m: uno.join(', '), x: x.join(', ') }); kuLeer(true, 2, true);
      $('#kg').scrollIntoView({ behavior: quieto() ? 'auto' : 'smooth', block: 'start' });
    };
    /* G89: la actividad vuelve como la dejaste */
    const g = alm.leer(KMX_ID);
    if (g && [2, 3, 4].includes(g.n) && Array.isArray(g.vals) && g.vals.length === 1 << g.n && g.vals.every(v => v === 0 || v === 1 || v === 'X')) { KMX.n = g.n; KMX.vals = g.vals.slice(); }
    else kmxSet(4, [1, 5, 7, 13, 15], true);
    kmxRender();
  }

  window.KMAPA = { resolver, evalua, desdeQM, lay, segs, term, forma };
  function inicia() { eventos(); iniciaGuia(); iniciaPills(); iniciaActividad(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else inicia();
})();
