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

  /* ---------- Paso 2 de la guía: explorador del tablero ---------- */
  const KX = { n: 4 };
  function vecinas(m, n) {
    const L = lay(n), p = L.pos(m), out = new Map();
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => {
      const q = L.idx((p.r + dr + L.R) % L.R, (p.c + dc + L.C) % L.C);
      if (q !== m && !out.has(q)) out.set(q, V[n - 1 - Math.log2(q ^ m)]);
    });
    return out;
  }
  function kxRender() {
    cerrarPops();
    $('#kx-block').innerHTML = mapa(KX.n, null, { prefix: 'kx', label: true }) + tira(KX.n, null, 'kx');
    $$('#kx-n [data-n]').forEach(b => { const on = +b.dataset.n === KX.n; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    kxRead(null);
  }
  function kxRead(m) {
    const n = KX.n, box = $('#kx-read'); if (!box) return;
    $$('#kx-block .km-nb').forEach(x => x.classList.remove('km-nb'));
    if (m === null) { box.innerHTML = '<div>Cada celda muestra su número <b>m</b> y su <b>valor binario</b>. Toca o pasa el cursor sobre una: se marcan sus <span class="nb">vecinas</span> (también las del otro lado del borde) y verás que entre vecinas <b>solo cambia un bit</b>.</div>'; return; }
    const b = bin(m, n).split(''), nb = vecinas(m, n);
    nb.forEach((v, q) => $$(`#kx-block [data-m="${q}"]`).forEach(x => x.classList.add('km-nb')));
    box.innerHTML = `${bitsH(m, n)}<div class="fw-bold fs-5 mono mt-1">m${m} = ${b.join('')}₂</div>
      <div class="mono small">${pesos(m, n)}</div>
      <div class="mt-1">Término: <span class="mono fw-bold">${termH(m, n)}</span></div>
      <div class="mt-2 small">Vecinas (cambia un bit): ${Array.from(nb).map(([q, v]) => `<span class="nb">m${q} · cambia ${v}</span>`).join('')}</div>`;
  }

  /* ---------- Paso 3 de la guía: «pon los 1s» ---------- */
  const KP = { n: 3, tt: [] };
  function kpSet(n, ones) { KP.n = n; KP.tt = Array.from({ length: 1 << n }, (_, m) => (ones.includes(m) ? 1 : 0)); }
  function kpRender(drop) {
    cerrarPops();
    const n = KP.n, tt = KP.tt;
    $('#kp-tt').innerHTML = `<table class="kp-tt"><caption class="visually-hidden">Tabla de verdad: toca F para cambiarla</caption><thead><tr><th scope="col">m</th>${V.slice(0, n).map(v => `<th scope="col">${v}</th>`).join('')}<th scope="col">F</th></tr></thead><tbody>` +
      tt.map((v, m) => `<tr data-row="${m}"><td>${m}</td>${bin(m, n).split('').map(b => `<td>${b}</td>`).join('')}<td><button type="button" class="kp-f${v ? ' one' : ''}" data-tog="${m}" aria-pressed="${!!v}" aria-label="Salida de m${m}: ${v}">${v}</button></td></tr>`).join('') + '</tbody></table>';
    $('#kp-block').innerHTML = mapa(n, tt, { prefix: 'kp', drop }) + tira(n, tt, 'kp');
    $$('#kp-n [data-n]').forEach(b => { const on = +b.dataset.n === n; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    const ones = tt.map((v, m) => (v ? m : -1)).filter(m => m >= 0);
    $('#kp-read').innerHTML = ones.length
      ? `<div>${T(`F(${vars(n)})=\\sum m(${ones.join(',')})`)}</div><div class="small">${ones.length} ${ones.length === 1 ? 'uno' : 'unos'} de ${tt.length} celdas. Cada 1 de la tabla cae en la celda con su mismo número <b>m</b>.</div>`
      : '<div class="small">Todavía no hay unos: la función vale 0 en todas las combinaciones. Toca la columna <b>F</b> o una celda del mapa.</div>';
    pintaTex($('#kp-read'));
  }
  function kpToggle(m, desde) {
    const foco = document.activeElement && document.activeElement.closest && document.activeElement.closest('#kp-tt, #kp-block');
    KP.tt[m] = KP.tt[m] ? 0 : 1; kpRender(false);
    const t = desde === 'tt' ? $(`#kp-tt [data-tog="${m}"]`) : $(`#kp-c-${m}`);
    if (t && foco) t.focus({ preventScroll: true });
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
  /* columnas: una por grupo, con los negados (valen 0) y los afirmados (valen 1) por separado; dl(k, x) = retraso o null si ya está */
  function columnas(n, gs, dl) {
    const rb = lay(n).rb;
    const lista = (g, k, p) => literales(g).filter(x => x.p === p).map(x => {
      const d = dl(k, x);
      return `<span class="wz-elem${d === null ? ' ya' : ''}" style="--d:${d || 0}ms">${T(lit(x.v, x.p))}<small>${x.v < rb ? 'fila' : 'columna'}</small></span>`;
    }).join('') || '<span class="wz-nada">ninguno</span>';
    return `<div class="wz-cols" role="group" aria-label="Elementos de cada grupo">${gs.map((g, k) => `<div class="wz-col" style="--c:${g.color}"><b class="wz-col-t">Grupo ${k + 1}</b>` +
      `<span class="wz-col-s">Negados <small>(valen 0)</small></span><div class="wz-col-l">${lista(g, k, 0)}</div>` +
      `<span class="wz-col-s">Afirmados <small>(valen 1)</small></span><div class="wz-col-l">${lista(g, k, 1)}</div></div>`).join('')}</div>`;
  }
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
  /* suma de mintérminos del grupo: cada m entra al iluminarse su celda */
  function ecGrupo(n, g, k) {
    const dt = ritmo(g.size), o = enOrden(n, g.cov);
    return ecuacion(pieza(`\\text{Grupo }${k + 1}=`, null) + `<span class="wz-term wz-term--suma" style="--c:${tinta(g.color)}">${o.map((m, i) => pieza((i ? '+' : '') + `m_{${m}}`, INI + Math.round(i * dt))).join('')}</span>`,
      INI + o.length * dt + 400, `Grupo ${k + 1} igual a ${o.map(m => 'm' + m).join(' más ')}`);
  }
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
  /* ---------- Paso 6: laboratorio animado por cuadros ---------- */
  const WZ = { src: 'ejemplo', n: 4, vals: [], sol: null, frames: [], i: 0, timer: null };
  function wzLoad(src) {
    let n, vals;
    if (src === 'mia' && KMX.vals.length) { n = KMX.n; vals = KMX.vals.slice(); WZ.src = 'mia'; }
    else { n = 4; vals = Array.from({ length: 16 }, (_, m) => (EJ[4].includes(m) ? 1 : 0)); WZ.src = 'ejemplo'; }
    WZ.n = n; WZ.vals = vals; WZ.sol = resolver(n, vals);
    const G = WZ.sol.groups;
    WZ.frames = [{ t: 'tabla' }, { t: 'mapa' }].concat(G.map((_, g) => ({ t: 'grupo', g })), G.map((_, g) => ({ t: 'extrae', g })), [{ t: 'final' }]);
    WZ.i = 0; wzStop(); wzRender();
  }
  function wzStop() { clearInterval(WZ.timer); WZ.timer = null; const b = $('#wz-play'); if (b) { b.innerHTML = '<i class="bi bi-play-fill me-1"></i>Reproducir'; b.setAttribute('aria-pressed', 'false'); } }
  function wzGo(i) { WZ.i = Math.max(0, Math.min(WZ.frames.length - 1, i)); wzRender(); }
  function wzPlay() {
    if (WZ.timer) { wzStop(); return; }
    if (WZ.i >= WZ.frames.length - 1) WZ.i = -1;
    const b = $('#wz-play'); b.innerHTML = '<i class="bi bi-pause-fill me-1"></i>Pausar'; b.setAttribute('aria-pressed', 'true');
    const tick = () => { if (WZ.i >= WZ.frames.length - 1) { wzStop(); return; } wzGo(WZ.i + 1); };
    tick(); WZ.timer = setInterval(tick, 3600);
  }
  const wzChip = (m, color) => `<span class="wz-chip" style="--c:${color || '#6f42c1'}">m${m}</span>`;
  function wzRender() {
    const stage = $('#wz-stage'), panel = $('#wz-panel'); if (!stage || !WZ.sol) return;
    cerrarPops(); limpiaTurnos();
    const { n, vals, sol, frames, i } = WZ, f = frames[i], G = sol.groups.length, N = 1 << n, ones = sol.ones, dcs = sol.dcs;
    $$('[data-wzsrc]').forEach(b => { const on = b.dataset.wzsrc === WZ.src; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('#wz-prev').disabled = i === 0; $('#wz-next').disabled = i === frames.length - 1;
    $('#wz-count').textContent = `Animación: paso ${i + 1} de ${frames.length}`;
    $('#wz-fn').innerHTML = T(`F(${vars(n)})=\\sum m(${ones.join(',') || '\\,'})` + (dcs.length ? `+d(${dcs.join(',')})` : ''));
    const icono = fr => ({ tabla: '<i class="bi bi-table"></i>', mapa: '<i class="bi bi-grid-3x3"></i>', final: '<i class="bi bi-flag-fill"></i>' }[fr.t] || (fr.t === 'grupo' ? fr.g + 1 : '<i class="bi bi-scissors"></i>'));
    $('#wz-progress').innerHTML = frames.map((fr, k) => {
      const col = fr.g !== undefined ? sol.groups[fr.g].color : '#6f42c1';
      const ttl = { tabla: 'Mintérminos', mapa: 'Colocar los 1', grupo: 'Agrupar ' + ((fr.g || 0) + 1), extrae: 'Extraer el término del grupo ' + ((fr.g || 0) + 1), final: 'Función final' }[fr.t];
      return `<button type="button" class="wz-dot${k === i ? ' on' : k < i ? ' done' : ''}" style="--c:${col}" data-jump="${k}" title="${ttl}" aria-label="Paso ${k + 1}: ${ttl}"${k === i ? ' aria-current="step"' : ''}>${icono(fr)}</button>`;
    }).join('');
    const g = f.g !== undefined ? sol.groups[f.g] : null;
    let st = '', body = '', title = '', color = '#6f42c1';
    const tF = { ini: [], dur: [], lit: {} };
    if (f.t === 'tabla') {
      title = '1 · De la tabla de verdad a los mintérminos';
      let k = 0;
      st = `<table class="wz-tt"><thead><tr><th scope="col">m</th>${V.slice(0, n).map(v => `<th scope="col">${v}</th>`).join('')}<th scope="col">F</th></tr></thead><tbody>` +
        vals.map((v, m) => `<tr class="${v === 1 ? 'wz-on' : v === 'X' ? 'wz-x' : ''}" style="--d:${v === 1 ? (k++) * 140 : 0}ms"><td>${m}</td>${bin(m, n).split('').map(b => `<td>${b}</td>`).join('')}<td>${vtx(v)}</td></tr>`).join('') + '</tbody></table>' + ecSuma(n, ones, dcs, m => Math.max(0, ones.indexOf(m)) * 140);
      body = `<p>Cada fila de la tabla es un <b>mintérmino</b> m<sub>i</sub>: el número <i>i</i> es el valor decimal de las entradas. Solo interesan las filas donde <b>F = 1</b>${dcs.length ? ' (y las X, que se pueden usar si ayudan)' : ''}.</p>
        <div class="small">${ones.map(m => `${wzChip(m)} <span class="mono">${bin(m, n)}</span> → ${T(term(bin(m, n).split('').map(Number)))}`).join('<br>') || 'No hay ningún 1.'}</div>
        ${ones.length ? `<p class="small mt-3 mb-0"><i class="bi bi-calculator me-1"></i>Sin simplificar: ${ones.length} ${ones.length === 1 ? 'término' : 'términos'} × ${n} variables = <b>${ones.length * n} literales</b>. Veamos cuánto se reduce.</p>` : ''}`;
    } else if (f.t === 'mapa') {
      title = '2 · Colocar los 1s en el mapa';
      const Lm = lay(n), caen = [].concat(...Lm.ro.map((_, r) => Lm.co.map((__, c) => Lm.idx(r, c)))).filter(m => vals[m] === 1); /* orden en que caen los 1 */
      st = `<div class="km-block" id="wz-block">${mapa(n, vals, { prefix: 'wz', drop: !quieto() })}${ecSuma(n, ones, dcs, m => Math.max(0, caen.indexOf(m)) * 130)}${tira(n, vals, 'wz')}</div><div class="wz-hover" id="wz-hover" aria-live="polite">Pasa el cursor sobre una celda…</div>`;
      body = `<p>Cada celda del mapa es un mintérmino: m<sub>i</sub> ya trae su lugar. Los encabezados usan <b>código Gray</b> (00, 01, 11, 10) para que <i>entre vecinas solo cambie un bit</i>.</p>
        <p>Los <b>${ones.length} ${ones.length === 1 ? 'uno cae' : 'unos caen'}</b> en: ${ones.map(m => wzChip(m)).join('') || '—'}</p>
        ${dcs.length ? `<p>Las <b>indiferentes</b> (X) ${dcs.map(m => wzChip(m, '#64748b')).join('')} se marcan con X: valen 0 o 1, lo que más convenga.</p>` : ''}
        <div class="wz-nota"><i class="bi bi-hand-index-thumb me-1"></i><b>Interactivo:</b> toca o pasa el cursor sobre una celda para ver su mintérmino y el valor de cada variable.</div>`;
    } else if (f.t === 'grupo') {
      color = g.color; title = `3 · Agrupar — Grupo ${f.g + 1} de ${G}`;
      st = `${rotulo(n, g, f.g)}${mapa(n, vals, { prefix: 'wz' })}${ecGrupo(n, g, f.g)}<div class="wz-hover" id="wz-hover" aria-live="polite"></div>`;
      const L = lay(n), fm = forma(n, g.cov), vuelta = fm.vuelta;
      const fijas = desde => { const h = desde ? L.cb : L.rb, v0 = desde ? L.rb : 0; return V.slice(v0, v0 + h).join(' y ') + (h > 1 ? ' no cambian' : ' no cambia'); };
      const porque = { sola: 'no tiene vecinas con 1, así que conserva todas las variables.', fila: `todas sus celdas están en la fila ${bin(L.ro[fm.rs[0]], L.rb)}: ${fijas(0)}.`,
        columna: `todas sus celdas están en la columna ${bin(L.co[fm.cs[0]], L.cb)}: ${fijas(1)}.`, cuadricula: `abarca ${fm.R} filas y ${fm.C} columnas.` }[fm.t];
      const comp = sol.groups.slice(0, f.g).map((h, hi) => ({ hi, h, s: g.cov.filter(m => h.cov.includes(m)) })).filter(x => x.s.length);
      body = `<p>Encerramos un bloque rectangular de <b style="color:${tinta(color)}">${g.size} ${g.size === 1 ? 'celda' : 'celdas'}</b> (2<sup>${g.p}</sup>), sin diagonales.</p>
        <div class="wz-eq"><div class="small mb-1">Este grupo equivale a la suma de mintérminos:</div><div>${g.cov.map(m => wzChip(m, vals[m] === 'X' ? '#64748b' : color)).join(' + ')}</div>
          <div class="small mt-2">${T(`=\\sum m(${g.cov.join(',')})`)}</div></div>
        <ul class="small mb-0 lh-lg">
          <li><i class="bi ${fm.ic} me-1" aria-hidden="true"></i><b>${fm.txt}:</b> ${porque}</li>
          ${vuelta ? '<li>🟡 <b>Efecto Pac-Man:</b> cruza el borde del mapa (recuadro punteado): los extremos son vecinos porque solo cambia un bit.</li>' : ''}
          ${comp.map(x => `<li>🔗 Comparte ${x.s.map(m => 'm' + m).join(', ')} con el <span class="wz-chip" style="--c:${x.h.color}">grupo ${x.hi + 1}</span>. Solapar está permitido si agranda el grupo.</li>`).join('')}
          ${g.x.length ? `<li>Usa ${g.x.length === 1 ? 'la indiferente' : 'las indiferentes'} ${g.x.map(m => 'm' + m).join(', ')} como si valiera${g.x.length === 1 ? '' : 'n'} 1, para que el grupo sea más grande.</li>` : ''}
          ${g.unique.length ? `<li>⭐ <b>Esencial:</b> ${g.unique.map(m => 'm' + m).join(', ')} solo ${g.unique.length > 1 ? 'pueden' : 'puede'} cubrirse con este grupo.</li>` : ''}
          <li>Al agrupar 2<sup>${g.p}</sup> ${g.size === 1 ? 'celda' : 'celdas'} se ${g.p === 1 ? 'podrá' : 'podrán'} eliminar <b>${g.p}</b> variable${g.p === 1 ? '' : 's'}.</li>
        </ul>`;
    } else if (f.t === 'extrae') {
      color = g.color; title = `4 · Extraer el término — Grupo ${f.g + 1} de ${G}`;
      const ec = ecExtrae(sol, f.g);
      st = `${rotulo(n, g, f.g)}${mapa(n, vals, { prefix: 'wz' })}${ec}<div class="wz-origen" id="wz-origen"></div>`;
      body = `<p>Revisamos qué bits <b>cambian</b> y cuáles <b>permanecen constantes</b> dentro del grupo:</p>${tablaExtrae(n, g.cov, color, true)}
        <p class="small mb-2"><span class="wz-keep px-2 rounded">verde</span> = constante, se conserva (1 → afirmada, 0 → negada) · <span class="wz-drop px-2 rounded">rojo</span> = cambia, <b>se elimina</b>.</p>
        ${columnas(n, sol.groups.slice(0, f.g + 1), (k, x) => (k < f.g ? null : retraso(x.v) + VUELO))}`;
    } else {
      title = '5 · Función final simplificada'; color = '#212529';
      /* turno de cada pieza: +, literales de un grupo y, a la vez, su recuadro y sus celdas en el mapa */
      const lits = sol.groups.reduce((s, x) => s + x.lits, 0), dt = Math.max(120, Math.min(260, 4200 / (lits + G + 1)));
      let q = 1, final = ecuacion(T('F=0'), 0, 'F igual a cero', ' wz-final');
      if (G) {
        const piezas = sol.groups.map((x, k) => {
          const mas = k ? pieza('+', Math.round(dt * q++)) : ''; tF.ini[k] = Math.round(dt * q);
          const t = literales(x).map(l => { const d = Math.round(dt * q++); tF.lit[k + '-' + l.v] = d; return pieza(lit(l.v, l.p), d); }).join('') || pieza('1', Math.round(dt * q++));
          tF.dur[k] = Math.round(dt * q) - tF.ini[k]; return `${mas}<span class="wz-term" style="--c:${tinta(x.color)}">${t}</span>`;
        }).join('');
        final = ecuacion(pieza('F=', 0) + piezas, dt * q + 400, leeF(sol.groups), ' wz-final');
      }
      st = `${mapa(n, vals, { prefix: 'wz' })}${final}<div class="wz-hover" id="wz-hover" aria-live="polite">Pasa el cursor sobre un término para ver su grupo.</div>`;
      if (!G) body = `<p class="small mb-0">No hay ningún 1: la función siempre vale 0.</p>`;
      else {
        body = `<p class="small text-center mt-2 mb-2">Pasa el cursor o toca un término para ver cómo se obtuvo ↓</p>
          <div class="text-center mb-2">${sol.groups.map((x, k) => `<button type="button" class="wz-chip" style="--c:${x.color}" data-kg data-g="${k}" data-target="#wz-stage" data-jump="${2 + G + k}" aria-label="Grupo ${k + 1}">${T(x.term)}</button>`).join('')}</div>
          ${columnas(n, sol.groups, (k, l) => tF.lit[k + '-' + l.v])}
          <table class="wz-tabla"><thead><tr><th scope="col">Grupo</th><th scope="col">Forma</th><th scope="col">Mintérminos</th><th scope="col" class="text-center">Término</th></tr></thead><tbody>
            ${sol.groups.map((x, k) => `<tr><td><span class="wz-chip" style="--c:${x.color}">${k + 1}</span></td><td><i class="bi ${forma(n, x.cov).ic} me-1" aria-hidden="true"></i><span class="fo-t">${{ sola: 'Celda sola', fila: 'Fila', columna: 'Columna', cuadricula: 'Cuadrícula' }[forma(n, x.cov).t]}</span></td><td class="mono">${x.cov.map(m => 'm' + m + (vals[m] === 'X' ? '(X)' : '')).join(' + ')}</td><td class="text-center">${T(x.term)}</td></tr>`).join('')}
          </tbody></table>
          <div class="wz-nota"><i class="bi bi-graph-down-arrow me-1"></i>De <b>${ones.length} ${ones.length === 1 ? 'mintérmino' : 'mintérminos'} (${ones.length * n} literales)</b> a <b>${G} ${G === 1 ? 'término' : 'términos'} (${lits} ${lits === 1 ? 'literal' : 'literales'})</b>.</div>
          <button type="button" class="mbtn" style="--c:#1e293b" data-act="verifica"><i class="bi bi-patch-check me-1"></i>Verificar con la tabla de verdad</button>
          <div id="wz-verify" class="mt-2 small" aria-live="polite"></div>`;
      }
    }
    stage.innerHTML = st;
    panel.style.setProperty('--c', color);
    panel.style.animation = 'none'; void panel.offsetWidth; panel.style.animation = '';
    panel.innerHTML = `<h4 style="color:${color === '#212529' ? '#0f172a' : `color-mix(in srgb,${color} 78%,#000)`}">${title}</h4>${body}`;
    const wrap = stage.querySelector('.km-wrap');
    if (wrap) {
      const all = sol.groups.map((_, k) => k);
      if (f.t === 'grupo') dibujar(wrap, n, sol.groups, { show: all.filter(k => k <= f.g), active: f.g, dim: all.filter(k => k < f.g) });
      else if (f.t === 'extrae') dibujar(wrap, n, sol.groups, { show: [f.g], active: f.g });
      else if (f.t === 'final') dibujar(wrap, n, sol.groups, { stagger: true, turnos: tF.ini });
      else dibujar(wrap, n, [], {});
      if (g) {
        const L = lay(n), mix = a => `color-mix(in srgb, ${g.color} ${a}%, #fff)`;
        /* las celdas se iluminan una tras otra, al mismo tiempo que su mintérmino entra en la fórmula */
        const dt = f.t === 'grupo' ? ritmo(g.size) : 0;
        enOrden(n, g.cov).forEach((m, k) => { const td = $(`#wz-c-${m}`); td.style.background = mix(28); if (dt) { td.classList.add('wz-tinte'); td.style.setProperty('--b', g.color); td.style.setProperty('--d', INI + Math.round(k * dt) + 'ms'); } });
        if (f.t === 'extrae') {
          new Set(g.cov.map(m => L.pos(m).r)).forEach(r => { const th = stage.querySelector(`th[data-r="${r}"]`); th.style.background = mix(35); th.style.color = `color-mix(in srgb,${g.color} 75%,#000)`; });
          new Set(g.cov.map(m => L.pos(m).c)).forEach(c => { const th = stage.querySelector(`th[data-c="${c}"]`); th.style.background = mix(35); th.style.color = `color-mix(in srgb,${g.color} 75%,#000)`; });
        }
      }
    }
    const blk = $('#wz-block'); if (blk) blk._sol = sol;
    pintaTex(stage); pintaTex(panel); pintaTex($('#wz-fn'));
    if (f.t === 'extrae') origen(stage, n, g);
    if (f.t === 'final') sol.groups.forEach((x, k) => barre(stage, n, x, tF.ini[k], Math.max(tF.dur[k], 300)));
  }
  function wzVerifica() {
    const { n, vals, sol } = WZ, N = 1 << n; let ok = 0, def = 0;
    for (let m = 0; m < N; m++) { if (vals[m] === 'X') continue; def++; if (evalua(sol, m) === vals[m]) ok++; }
    const el = $('#wz-verify'), x = N - def;
    el.className = 'mt-2 small ' + (ok === def ? 'wz-ok' : 'wz-mal');
    el.textContent = (ok === def ? '✔ ' : '✘ ') + `${ok} de ${def} combinaciones coinciden con la tabla de verdad` + (x ? ` (las ${x} indiferentes pueden valer 0 o 1).` : '.');
  }

  /* ---------- Mapa de tu función (actividad) ---------- */
  const KMX = { n: 4, vals: [], sol: null };
  function kmxSet(n, ones) { KMX.n = n; KMX.vals = Array.from({ length: 1 << n }, (_, m) => (ones.includes(m) ? 1 : 0)); }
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
    kmxRender(m);
    const td = $(`#kmx-c-${m}`); if (td && foco) td.focus({ preventScroll: true });
  }

  /* ---------- Guía en pasos ---------- */
  const KG = { i: 0, visto: new Set(), pasos: [['¿Qué es?', '#6f42c1'], ['Tablero', '#1c7ed6'], ['Colocar 1s', '#2f9e44'], ['Agrupar', '#6f42c1'], ['Ecuación', '#212529'], ['Laboratorio', '#0d6efd']] };
  const btnN = (id, ns, c) => `<div class="kg-ctl" role="group" aria-label="Número de variables" id="${id}"><span class="small fw-bold">Variables:</span>${ns.map(n => `<button type="button" class="mbtn" style="--c:${c}" data-n="${n}" aria-pressed="false">${n}</button>`).join('')}</div>`;
  const mini = (filas, extra) => `<table class="kg-mini" aria-hidden="true">${filas.map(f => `<tr>${f.map(c => `<td${c[1] ? ` class="u" style="${c[1]}"` : ''}>${c[0]}</td>`).join('')}</tr>`).join('')}</table>${extra || ''}`;
  function guiaHTML() {
    const verde = 'background:#d3f9d8;box-shadow:inset 0 0 0 3px #2f9e44', rojo = 'background:#ffe3e3;box-shadow:inset 0 0 0 2px #e03131', az = 'background:#d0ebff;box-shadow:inset 0 0 0 2px #1c7ed6', am = 'background:#fff3bf;box-shadow:inset 0 0 0 3px #f08c00';
    const casos = [
      ['✔ Permitido: bloque de 2×2', mini([[['1', verde], ['1', verde], ['0']], [['1', verde], ['1', verde], ['0']]])],
      ['✘ Prohibido: en diagonal', '<div class="position-relative d-inline-block">' + mini([[['1', rojo], ['0']], [['0'], ['1', rojo]]]) + '<span class="position-absolute top-50 start-50 translate-middle fw-bold" style="font-size:2rem;color:#c92a2a;pointer-events:none">✘</span></div>'],
      ['✔ Compartir (solapamiento)', mini([[['1', az], ['1', 'background:linear-gradient(135deg,#d0ebff 50%,#ffe3e3 50%);box-shadow:inset 0 0 0 2px #7048e8']], [['0'], ['1', rojo]]])],
      ['✔ Dar la vuelta por el borde', mini([[['1', am], ['0'], ['0'], ['1', am]], [['0'], ['0'], ['0'], ['0']]])],
      ['✔ Las cuatro esquinas (4 variables)', mini([[['1', am], ['0'], ['0'], ['1', am]], [['0'], ['0'], ['0'], ['0']], [['0'], ['0'], ['0'], ['0']], [['1', am], ['0'], ['0'], ['1', am]]])]
    ];
    const ejCov = [0, 1, 8, 9];
    return `<nav class="kg-steps" id="kg-steps" aria-label="Pasos de la guía de Karnaugh"></nav>
<div class="kg-body" id="kg-scroll">
<article class="kg-step" data-step="0" hidden>
  <header class="kg-head"><span class="kg-num" style="--c:#6f42c1">1</span><div><h4>¿Qué es un mapa de Karnaugh?</h4><p>Primero la definición y después la explicación.</p></div></header>
  <div class="kg-def"><span class="kg-tag def"><i class="bi bi-book-fill"></i>Definición</span>
    <p class="mb-0">El <b>mapa de Karnaugh</b> es una cuadrícula donde cada celda representa una combinación de las variables de entrada (un <i>mintérmino</i>). Las celdas se ordenan de modo que <b>dos vecinas difieren en un solo bit</b>. Sirve para simplificar funciones booleanas de forma visual; en este curso se usa con 2, 3 y 4 variables.</p></div>
  <div class="kg-exp"><span class="kg-tag exp"><i class="bi bi-lightbulb-fill"></i>Explicación</span>
    <p>En lugar de aplicar las leyes del álgebra de Boole una por una, se pasan los 1 de la tabla de verdad al mapa, se <b>agrupan las celdas vecinas</b> y cada grupo da un término sencillo. Agrupar dos vecinas es aplicar ${T('XY+X\\overline{Y}=X')} a simple vista. El resultado es la <b>expresión mínima en suma de productos</b>: menos compuertas y menos conexiones en el circuito.</p>
    <div class="kg-route" aria-label="Ruta de trabajo"><span><i class="bi bi-table"></i>Tabla de verdad</span><i class="bi bi-chevron-right"></i><span><i class="bi bi-grid-3x3"></i>Mapa</span><i class="bi bi-chevron-right"></i><span><i class="bi bi-bounding-box"></i>Grupos</span><i class="bi bi-chevron-right"></i><span><i class="bi bi-flag-fill"></i>Ecuación mínima</span></div></div>
</article>
<article class="kg-step" data-step="1" hidden>
  <header class="kg-head"><span class="kg-num" style="--c:#1c7ed6">2</span><div><h4>El tablero: mintérminos y código Gray</h4><p>Cada celda es una fila de la tabla de verdad.</p></div></header>
  <div class="kg-def"><span class="kg-tag def"><i class="bi bi-book-fill"></i>Definición</span>
    <p>Un <b>mintérmino</b> m<sub>i</sub> es el producto (AND) de <i>todas</i> las variables, cada una directa o negada, que vale 1 en una sola combinación. El subíndice <i>i</i> es el <b>valor decimal</b> de esa combinación. Ejemplo: ABC = 101 → ${T('m_5=A\\overline{B}C')}.</p>
    <p class="mb-0">El <b>código Gray</b> es una secuencia binaria en la que de un valor al siguiente cambia <b>un solo bit</b>: 00, 01, 11, 10.</p></div>
  <div class="kg-exp"><span class="kg-tag exp"><i class="bi bi-lightbulb-fill"></i>Explicación</span>
    <p class="mb-0">Los encabezados del mapa no van en orden natural (00, 01, 10, 11) sino en Gray. Por eso m<sub>3</sub> aparece antes que m<sub>2</sub>. Gracias a esto, <b>dos celdas vecinas cambian solo una variable</b>, y esa variable es justo la que se elimina al agruparlas. Las orillas opuestas también son vecinas: el mapa «da la vuelta», como si su hoja se enrollara.</p></div>
  <div class="kg-lab"><span class="kg-tag lab"><i class="bi bi-joystick"></i>Practica · Explorador</span>
    ${btnN('kx-n', [2, 3, 4], '#1c7ed6')}
    <div class="kg-dos"><div class="text-center"><div class="km-block" id="kx-block"></div></div><div class="kg-read" id="kx-read" aria-live="polite"></div></div></div>
</article>
<article class="kg-step" data-step="2" hidden>
  <header class="kg-head"><span class="kg-num" style="--c:#2f9e44">3</span><div><h4>Colocar los 1 en el mapa</h4><p>De la tabla de verdad al tablero.</p></div></header>
  <div class="kg-def"><span class="kg-tag def"><i class="bi bi-book-fill"></i>Definición</span>
    <p class="mb-0">Pasar la tabla de verdad al mapa consiste en escribir un 1 en la celda de cada mintérmino donde la salida <b>F</b> vale 1 y un 0 donde vale 0. La función queda descrita como ${T('F=\\sum m(\\dots)')}, la suma de los mintérminos que valen 1.</p></div>
  <div class="kg-exp"><span class="kg-tag exp"><i class="bi bi-lightbulb-fill"></i>Explicación</span>
    <p class="mb-0">Solo interesan los 1: son los que se encierran en grupos. Lo importante es colocar cada 1 en la celda correcta; para eso sirve el número <b>m</b> de cada celda.</p></div>
  <div class="kg-lab"><span class="kg-tag lab"><i class="bi bi-joystick"></i>Practica · Pon los 1 tú mismo</span>
    <div class="kg-ctl">${btnN('kp-n', [2, 3, 4], '#2f9e44').replace('<div class="kg-ctl" ', '<div class="d-flex flex-wrap align-items-center gap-2" ')}<button type="button" class="mbtn" style="--c:#475569" id="kp-ex"><i class="bi bi-bookmark-star me-1"></i>Ejemplo</button><button type="button" class="mbtn" style="--c:#475569" id="kp-clear"><i class="bi bi-eraser me-1"></i>Limpiar</button></div>
    <p class="kg-ayuda small">Toca un valor de <b>F</b> en la tabla o una celda del mapa para cambiarlo.</p>
    <div class="kg-dos kg-dos--tt"><div class="kp-tt-wrap" id="kp-tt"></div><div class="text-center"><div class="km-block" id="kp-block"></div><div class="kg-read mt-3 text-start" id="kp-read" aria-live="polite"></div></div></div></div>
</article>
<article class="kg-step" data-step="3" hidden>
  <header class="kg-head"><span class="kg-num" style="--c:#6f42c1">4</span><div><h4>Agrupar: reglas y casos</h4><p>Encierra todos los 1 con los grupos más grandes posibles.</p></div></header>
  <div class="kg-def"><span class="kg-tag def"><i class="bi bi-book-fill"></i>Definición</span>
    <p class="mb-0">Un <b>grupo</b> (implicante) es un bloque rectangular de celdas con 1 adyacentes cuyo tamaño es una potencia de 2 (1, 2, 4, 8 o 16). Un grupo que no se puede agrandar más sin incluir ceros se llama <b>implicante primo</b>. Los grupos pueden compartir unos (<i>solapamiento</i>).</p></div>
  <div class="kg-exp"><span class="kg-tag exp"><i class="bi bi-lightbulb-fill"></i>Explicación</span>
    <p>La misión es cubrir <b>todos</b> los unos con la menor cantidad de grupos, y que cada grupo sea lo más grande posible: cada vez que el grupo duplica su tamaño, <b>se elimina una variable</b>.</p>
    <p class="small mb-2">Casos permitidos y prohibidos:</p>
    <div class="kg-casos">${casos.map(c => `<div class="kg-caso"><b>${c[0]}</b>${c[1]}</div>`).join('')}</div>
    <div class="kg-reglas4">
      <div class="kg-regla"><i class="bi bi-aspect-ratio" style="color:#1c7ed6"></i><h5>Tamaños exactos</h5><p>Los grupos solo tienen <b>1, 2, 4, 8 o 16</b> celdas (potencias de 2). Nunca 3, 5 o 6.</p></div>
      <div class="kg-regla"><i class="bi bi-arrows-move" style="color:#e03131"></i><h5>Sin diagonales</h5><p>Los grupos son rectángulos <b>horizontales o verticales</b>; dos celdas en diagonal difieren en dos bits.</p></div>
      <div class="kg-regla"><i class="bi bi-arrows-angle-expand" style="color:#2f9e44"></i><h5>Lo más grande</h5><p>Un grupo de 4 es mejor que dos grupos de 2: mientras más grande el grupo, <b>más se simplifica</b>.</p></div>
      <div class="kg-regla"><i class="bi bi-arrow-repeat" style="color:#f08c00"></i><h5>Dar la vuelta</h5><p>Las orillas izquierda y derecha (y arriba y abajo) son vecinas, así que un grupo puede cruzar el borde.</p></div>
      <div class="kg-regla"><i class="bi bi-question-square" style="color:#475569"></i><h5>Indiferentes (X)</h5><p>Una X se puede incluir como si fuera 1 cuando agranda un grupo, pero no hace falta cubrirla.</p></div>
    </div></div>
</article>
<article class="kg-step" data-step="4" hidden>
  <header class="kg-head"><span class="kg-num" style="--c:#212529">5</span><div><h4>Extraer la ecuación final</h4><p>De cada grupo sale un término; todos se suman.</p></div></header>
  <div class="kg-def"><span class="kg-tag def"><i class="bi bi-book-fill"></i>Definición</span>
    <p class="mb-0">La <b>suma de productos</b> es una expresión formada por términos AND unidos con OR. Cada grupo del mapa produce <b>un término producto</b>, y la función simplificada es la suma (OR) de esos términos.</p></div>
  <div class="kg-exp"><span class="kg-tag exp"><i class="bi bi-lightbulb-fill"></i>Explicación</span>
    <p class="mb-2">Para cada grupo, observa los valores de las variables en las celdas que abarca:</p>
    <ul class="kg-rules">
      <li><span class="kg-pill drop">cambia</span> Si una variable pasa de 0 a 1 dentro del grupo, <b>se elimina</b>.</li>
      <li><span class="kg-pill keep">1 constante</span> Si vale siempre 1, se escribe <b>directa</b> (por ejemplo, ${T('A')}).</li>
      <li><span class="kg-pill keep">0 constante</span> Si vale siempre 0, se escribe <b>negada</b> (por ejemplo, ${T('\\overline{A}')}).</li>
    </ul>
    <div class="kg-example"><div class="small fw-bold mb-1">Ejemplo: grupo de 4 celdas con ${ejCov.map(m => 'm<sub>' + m + '</sub>').join(', ')} (4 variables)</div>${tablaExtrae(4, ejCov, '#212529')}</div></div>
</article>
<article class="kg-step" data-step="5" hidden>
  <header class="kg-head"><span class="kg-num" style="--c:#0d6efd">6</span><div><h4>Laboratorio paso a paso</h4><p>Todo el proceso animado, con el ejemplo guiado o con tu función.</p></div></header>
  <div id="wz-root" class="wz-card">
    <div class="wz-fuente" role="group" aria-label="Función a resolver"><span class="small fw-bold">Función a resolver:</span>
      <button type="button" class="mbtn" style="--c:#0d6efd" data-wzsrc="ejemplo" aria-pressed="true"><i class="bi bi-bookmark-star me-1"></i>Ejemplo guiado</button>
      <button type="button" class="mbtn" style="--c:#0d6efd" data-wzsrc="mia" aria-pressed="false"><i class="bi bi-pencil-square me-1"></i>Mi función (actividad)</button></div>
    <div class="wz-eq small mb-3"><span id="wz-fn"></span> <span class="d-block mt-1">El ejemplo guiado incluye grupos de 4 y de 2, <b>solapamiento</b> y <b>efecto Pac-Man</b>. «Mi función» toma el mapa que llenas en la actividad de abajo. Usa los controles o toca los círculos para navegar.</span></div>
    <div class="wz-progress" id="wz-progress" aria-label="Cuadros de la animación"></div>
    <div class="wz-grid"><div class="wz-stage" id="wz-stage"></div><div class="wz-panel" id="wz-panel" aria-live="polite"></div></div>
    <div class="wz-ctl">
      <button type="button" class="mbtn" style="--c:#475569" id="wz-restart" title="Reiniciar" aria-label="Reiniciar"><i class="bi bi-skip-start-fill"></i></button>
      <button type="button" class="mbtn" style="--c:#0d6efd" id="wz-prev"><i class="bi bi-chevron-left me-1"></i>Atrás</button>
      <button type="button" class="mbtn on" style="--c:#0d6efd" id="wz-next">Avanzar<i class="bi bi-chevron-right ms-1"></i></button>
      <button type="button" class="mbtn on" style="--c:#1e293b" id="wz-play" aria-pressed="false"><i class="bi bi-play-fill me-1"></i>Reproducir</button>
      <span class="wz-count" id="wz-count" aria-live="polite"></span>
    </div>
    <p class="wz-pie">Autor: Pedro Nequiz · 2026</p>
  </div>
</article>
</div>
<div class="kg-nav"><button type="button" class="mbtn" style="--c:#475569" id="kg-prev"><i class="bi bi-chevron-left me-1"></i>Anterior</button><span class="kg-count" id="kg-count" aria-live="polite"></span><button type="button" class="mbtn on" style="--c:#0d6efd" id="kg-next">Siguiente<i class="bi bi-chevron-right ms-1"></i></button></div>`;
  }
  function kgGo(i, desplaza) {
    i = Math.max(0, Math.min(KG.pasos.length - 1, i)); KG.i = i;
    $$('#kg .kg-step').forEach(a => { a.hidden = +a.dataset.step !== i; });
    const nav = $('#kg-steps');
    nav.innerHTML = KG.pasos.map(([t, c], k) => `<button type="button" class="kg-pill-step${k === i ? ' on' : k < i ? ' done' : ''}" style="--c:${c}" data-kgo="${k}"${k === i ? ' aria-current="step"' : ''} aria-label="Paso ${k + 1}: ${t}"><span class="n">${k < i ? '<i class="bi bi-check-lg"></i>' : k + 1}</span><span class="t">${t}</span></button>`).join('');
    const on = nav.querySelector('.on'); if (on) nav.scrollLeft = on.offsetLeft - (nav.clientWidth - on.offsetWidth) / 2;
    $('#kg-count').textContent = `Paso ${i + 1} de ${KG.pasos.length}`;
    $('#kg-prev').disabled = i === 0;
    $('#kg-next').innerHTML = i === KG.pasos.length - 1 ? '<i class="bi bi-arrow-up-circle me-1"></i>Al inicio' : 'Siguiente<i class="bi bi-chevron-right ms-1"></i>';
    if (i !== 5) { wzStop(); limpiaTurnos(); }
    if (i === 1 && !KG.visto.has(1)) kxRender();
    if (i === 2 && !KG.visto.has(2)) { kpSet(3, []); kpRender(false); }
    if (i === 5) wzRender();
    if (!KG.visto.has(i)) pintaTex($(`#kg .kg-step[data-step="${i}"]`));
    KG.visto.add(i);
    if (desplaza) { const kg = $('#kg'), r = kg.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * 0.6) kg.scrollIntoView({ behavior: quieto() ? 'auto' : 'smooth', block: 'start' }); }
  }

  /* ---------- Eventos ---------- */
  function eventos() {
    document.addEventListener('click', e => {
      const t = e.target.closest && e.target.closest('.km-chip[data-m], td[data-m]'); if (!t) return;
      const block = t.closest('.km-block'); if (!block) return;
      const m = +t.dataset.m;
      if (block.id === 'kmx-block' && t.tagName === 'TD') { kmxToggle(m); return; }
      if (block.id === 'kp-block' && t.tagName === 'TD') { kpToggle(m, 'mapa'); return; }
      if (block.id === 'kx-block') kxRead(m);
      selecciona(block, m);
    });
    document.addEventListener('keydown', e => {
      const t = e.target.closest && e.target.closest('td[data-m]'); if (!t || (e.key !== 'Enter' && e.key !== ' ')) return;
      if (!t.closest('.km-block')) return; e.preventDefault(); t.click();
    });
    ['mouseover', 'focusin'].forEach(ev => document.addEventListener(ev, e => {
      const el = e.target.closest && e.target.closest('[data-m]');
      if (el && el.closest('.km-block, .wz-stage')) {
        resalta(el, true);
        if (el.closest('#kx-block')) kxRead(+el.dataset.m);
        if (el.closest('#kp-block')) { const tr = $(`#kp-tt tr[data-row="${el.dataset.m}"]`); if (tr) tr.classList.add('hl'); }
        const info = $('#wz-hover');
        if (info && el.closest('.wz-stage')) { const m = +el.dataset.m, b = bin(m, WZ.n).split(''); info.innerHTML = `m${m} → ${V.slice(0, WZ.n).map((v, k) => `${v}=${b[k]}`).join(' ')} → <b>F=${vtx(WZ.vals[m])}</b>`; }
      }
      const g = e.target.closest && e.target.closest('[data-kg]');
      $$('.km-box.pulse').forEach(b => b.classList.remove('pulse'));
      if (g) $$(`${g.dataset.target} .km-box[data-g="${g.dataset.g}"]`).forEach(b => b.classList.add('pulse'));
    }));
    ['mouseout', 'focusout'].forEach(ev => document.addEventListener(ev, e => {
      const el = e.target.closest && e.target.closest('[data-m]');
      if (el && el.closest('.km-block, .wz-stage')) { resalta(el, false); const tr = $(`#kp-tt tr[data-row="${el.dataset.m}"]`); if (tr) tr.classList.remove('hl'); }
    }));
  }
  function iniciaGuia() {
    const raiz = $('#kg'); if (!raiz) return;
    raiz.innerHTML = guiaHTML();
    $('#kg-prev').onclick = () => kgGo(KG.i - 1, true);
    $('#kg-next').onclick = () => kgGo(KG.i === KG.pasos.length - 1 ? 0 : KG.i + 1, true);
    $('#kg-steps').addEventListener('click', e => { const b = e.target.closest('[data-kgo]'); if (b) kgGo(+b.dataset.kgo, true); });
    $('#kx-n').addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) { KX.n = +b.dataset.n; kxRender(); } });
    $('#kp-n').addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) { kpSet(+b.dataset.n, []); kpRender(false); } });
    $('#kp-ex').onclick = () => { kpSet(KP.n, EJ[KP.n]); kpRender(!quieto()); };
    $('#kp-clear').onclick = () => { kpSet(KP.n, []); kpRender(false); };
    $('#kp-tt').addEventListener('click', e => { const b = e.target.closest('[data-tog]'); if (b) kpToggle(+b.dataset.tog, 'tt'); });
    $('#wz-root').addEventListener('click', e => {
      const j = e.target.closest('[data-jump]'); if (j) { wzStop(); wzGo(+j.dataset.jump); return; }
      const s = e.target.closest('[data-wzsrc]'); if (s) { wzLoad(s.dataset.wzsrc); return; }
      if (e.target.closest('[data-act="verifica"]')) wzVerifica();
    });
    $('#wz-prev').onclick = () => { wzStop(); wzGo(WZ.i - 1); };
    $('#wz-next').onclick = () => { wzStop(); wzGo(WZ.i + 1); };
    $('#wz-restart').onclick = () => { wzStop(); wzGo(0); };
    $('#wz-play').onclick = wzPlay;
    wzLoad('ejemplo');
    kgGo(0, false);
  }
  function iniciaActividad() {
    const raiz = $('#kmx-fn'); if (!raiz) return;
    raiz.innerHTML = `<div class="d-flex flex-wrap align-items-center gap-2">${btnN('kmx-n', [2, 3, 4], '#00838F').replace('<div class="kg-ctl" ', '<div class="d-flex flex-wrap align-items-center gap-2" ')}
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
    $('#kmx-guia').onclick = () => { if (!$('#kg')) return; wzLoad('mia'); kgGo(5, false); $('#kg').scrollIntoView({ behavior: quieto() ? 'auto' : 'smooth', block: 'start' }); };
    kmxSet(4, [1, 5, 7, 13, 15]); kmxRender();
  }

  /* ---------- Tabla de verdad del ejemplo interactivo (solo computadora, G87 · 2027-01-01) ----------
     Pedido de Nekiz: en computadora la tabla de verdad se arma de forma asíncrona. En «Acomodar» entran, fila por fila,
     el binario, la ecuación que da el número de la fila (bit × peso), la salida F y el mintérmino; los 1 caen al mapa al
     mismo tiempo que su mintérmino. Cada «Grupo» agrega su columna y la «Expresión mínima» agrega la comprobación.
     Todo con retrasos de CSS (sin temporizadores ni bibliotecas). En celular (< 992 px) la figura no cambia. */
  const ES_PC = () => !!(window.matchMedia && matchMedia('(min-width: 992px)').matches);
  function ritmoTT(n, N, unos) {
    const fila = N > 8 ? 110 : 170, ec = N > 8 ? 130 : 200, fF = N > 8 ? 80 : 120, tok = 55, uno = 170;
    const a0 = 200, b0 = a0 + N * fila + 250, c0 = b0 + N * ec + (n + 1) * tok + 300, d0 = c0 + N * fF + 250;
    return { fila, ec, fF, tok, uno, a0, b0, c0, d0, fin: d0 + unos * uno + 600 };
  }
  const GR0 = 300, GRP = 200, VER0 = 250, VERP = 70;
  /* d = retraso en ms, o null si ya está (sin animación) */
  const at = d => (d === null || d === undefined ? { c: '', s: '' } : { c: ' ejk-a', s: ` style="--d:${Math.round(d)}ms"` });
  const litTT = (v, b) => (b ? `<span class="ejk-l">${V[v]}</span>` : `<span class="ejk-l ov">${V[v]}</span>`);
  const termTT = pat => pat.map((p, v) => (p === 2 ? '' : litTT(v, p))).join('') || '1';
  function tablaVerdad(n, vals, groups, paso) {
    const N = 1 << n, G = groups.length, ones = [], R = ritmoTT(n, N, vals.filter(v => v === 1).length);
    for (let m = 0; m < N; m++) if (vals[m] === 1) ones.push(m);
    const a0 = paso === 0, k = paso < 0 ? G : Math.min(G, Math.max(0, paso)), gAct = paso >= 1 && paso <= G ? paso - 1 : -1, ver = paso < 0 || paso > G;
    const orden = gAct >= 0 ? groups[gAct].cov.slice().sort((x, y) => x - y) : [];
    const th = (txt, cls, d, extra) => { const a = at(d); return `<th scope="col" class="${cls}${a.c}"${a.s}${extra || ''}>${txt}</th>`; };
    let h = `<table class="ejk-tabla" aria-label="Tabla de verdad de F con ${N} filas"><caption>Tabla de verdad: cada bit se multiplica por su peso y la suma da el número <b>m</b> de la fila</caption><thead><tr>` +
      th('m', 'ejk-hm', a0 ? R.a0 - 120 : null) +
      V.slice(0, n).map((x, v) => th(`${x}<small>×${1 << (n - 1 - v)}</small>`, 'ejk-hbin', a0 ? R.a0 - 120 + v * 35 : null)).join('') +
      th('Valor decimal', 'ejk-hdec', a0 ? R.b0 - 150 : null) + th('F', 'ejk-hf', a0 ? R.c0 - 150 : null) + th('Mintérmino', 'ejk-hmin', a0 ? R.d0 - 150 : null) +
      th('Grupo', 'ejk-hg' + (k ? '' : ' ejk-oculta'), paso === 1 && k ? GR0 - 150 : null, k ? '' : ' aria-hidden="true"') +
      th('F mínima', 'ejk-hver' + (ver ? '' : ' ejk-oculta'), paso === G + 1 ? VER0 - 150 : null, ver ? '' : ' aria-hidden="true"') + '</tr></thead><tbody>';
    for (let m = 0; m < N; m++) {
      const b = bin(m, n), f = vals[m], rk = ones.indexOf(m), enAct = orden.indexOf(m);
      const cls = (f === 1 ? ' ejk-uno' : f === 'X' ? ' ejk-x' : '') + (a0 && f === 1 ? ' ejk-ua' : '') + (enAct >= 0 ? ' ejk-gact' : '');
      const st = [a0 && f === 1 ? `--df:${R.c0 + m * R.fF}ms` : '', enAct >= 0 ? `--gc:${groups[gAct].color};--dg:${GR0 + enAct * GRP}ms` : ''].filter(Boolean).join(';');
      const am = at(a0 ? R.a0 + m * R.fila : null);
      h += `<tr data-fila="${m}" class="${cls.trim()}"${st ? ` style="${st}"` : ''}><td class="ejk-m${am.c}"${am.s}>${m}</td>`;
      b.split('').forEach((x, v) => { const a = at(a0 ? R.a0 + m * R.fila + v * 35 : null); h += `<td class="ejk-bit${x === '1' ? ' uno' : ''}${a.c}"${a.s}>${x}</td>`; });
      const t0 = R.b0 + m * R.ec, ec = b.split('').map((x, v) => {
        const a = at(a0 ? t0 + v * R.tok : null);
        return `<span class="ejk-t${x === '1' ? ' on' : ''}${a.c}"${a.s}>${v ? '<span class="ejk-mas">+</span>' : ''}<b>${x}</b>·<i>${1 << (n - 1 - v)}</i></span>`;
      }).join(''), ar = at(a0 ? t0 + n * R.tok : null);
      h += `<td class="ejk-ec">${ec}<span class="ejk-t ejk-res${ar.c}"${ar.s}>= <b>${m}</b></span></td>`;
      const af = at(a0 ? R.c0 + m * R.fF : null);
      h += `<td class="ejk-f ejk-f${f === 'X' ? 'x' : f}${af.c}"${af.s}>${vtx(f)}</td>`;
      const an = at(a0 && f === 1 ? R.d0 + rk * R.uno : null);
      h += `<td class="ejk-min${an.c}"${an.s}>${f === 1 ? termTT(b.split('').map(Number)) : f === 'X' ? '<span class="ejk-nada">indiferente</span>' : ''}</td>`;
      h += `<td class="ejk-g${k ? '' : ' ejk-oculta'}">${groups.slice(0, k).map((g, gi) => {
        if (!g.cov.includes(m)) return '';
        const a = at(gi === gAct ? GR0 + enAct * GRP : null);
        return `<span class="ejk-gchip${a.c}"${a.s ? a.s.replace('"', `"--c:${g.color};`) : ` style="--c:${g.color}"`} title="Grupo ${gi + 1}">${termTT(g.pat)}</span>`;
      }).join('')}</td>`;
      if (ver) {
        const e = evalua({ groups }, m), ok = f === 'X' ? null : e === f, a = at(paso === G + 1 ? VER0 + m * VERP : null);
        h += `<td class="ejk-ver${a.c}"${a.s}>${e}${ok === null ? '<small> (X)</small>' : ok ? ' <span class="ejk-ok" aria-label="coincide">✔</span>' : ' <span class="ejk-no" aria-label="no coincide">✘</span>'}</td>`;
      } else h += '<td class="ejk-ver ejk-oculta"></td>';
      h += '</tr>';
    }
    h += '</tbody></table>';
    const fin = paso === 0 ? R.fin : gAct >= 0 ? GR0 + orden.length * GRP + 500 : 0;
    return { html: h, R, ones, fin };
  }
  /* enlace tabla ↔ mapa: pasar por una fila marca su celda y al revés; tocar una fila la selecciona en el mapa */
  function enlazaTT(el) {
    if (el._ejk) return; el._ejk = 1;
    const marca = (m, on) => {
      const td = el.querySelector(`#ejk-c-${m}`), tr = el.querySelector(`tr[data-fila="${m}"]`);
      if (td) td.classList.toggle('km-hl', on); if (tr) tr.classList.toggle('ejk-hl', on);
    };
    const de = e => { const tr = e.target.closest && e.target.closest('tr[data-fila]'); if (tr) return +tr.dataset.fila; const td = e.target.closest && e.target.closest('.ejk-dos td[data-m]'); return td ? +td.dataset.m : null; };
    el.addEventListener('mouseover', e => { const m = de(e); if (m !== null) marca(m, true); });
    el.addEventListener('mouseout', e => { const m = de(e); if (m !== null) marca(m, false); });
    el.addEventListener('click', e => { const tr = e.target.closest('tr[data-fila]'); if (!tr) return; const blk = el.querySelector('.km-block'); if (blk) selecciona(blk, +tr.dataset.fila); });
  }
  const FIG = { ult: null, pausa: 1600 };
  if (window.matchMedia) { const mq = matchMedia('(min-width: 992px)'), cb = () => { if (FIG.ult && FIG.ult[0].isConnected) figura.apply(null, FIG.ult); }; if (mq.addEventListener) mq.addEventListener('change', cb); else if (mq.addListener) mq.addListener(cb); }

  /* Figura del ejemplo interactivo (cib1-u2.js): paso < 0 = todos los grupos; si no, los primeros «paso» con el último activo.
     En computadora va acompañada de la tabla de verdad que se arma por pasos (tablaVerdad). */
  function figura(el, n, vals, solQM, paso) {
    cerrarPops();
    FIG.ult = [el, n, vals, solQM, paso];
    const groups = desdeQM(n, vals, solQM), k = paso < 0 ? groups.length : Math.min(groups.length, Math.max(0, paso));
    const show = groups.map((_, i) => i).filter(i => i < k), act = paso >= 0 && paso <= groups.length && k ? k - 1 : undefined;
    const pc = ES_PC(), tt = pc ? tablaVerdad(n, vals, groups, paso) : null, cae = !!tt && paso === 0 && !quieto();
    const blk = `<div class="km-block">${mapa(n, vals, { prefix: 'ejk', bin: true, drop: cae })}<div class="km-sel-out" aria-live="polite">${PISTA}</div></div>` +
      (k ? `<div class="mt-2 text-center">${groups.slice(0, k).map(g => chipG(g)).join('')}</div>` : '');
    el.innerHTML = tt ? `<div class="ejk-dos"><div class="ejk-tt">${tt.html}</div><div class="ejk-mapa">${blk}</div></div>` : blk;
    /* cada 1 cae en su celda cuando aparece su mintérmino en la tabla */
    if (cae) tt.ones.forEach((m, i) => { const td = el.querySelector(`#ejk-c-${m}`); if (td) td.style.setProperty('--d', `${tt.R.d0 + i * tt.R.uno}ms`); });
    if (tt) enlazaTT(el);
    FIG.pausa = tt && !quieto() ? Math.max(1600, tt.fin + 1200) : 1600;
    const kb = el.querySelector('.km-block'); kb._sol = { groups: groups.slice(0, k) };
    dibujar(kb.querySelector('.km-wrap'), n, groups, { show, active: act, dim: act === undefined ? [] : show.filter(i => i < act) });
    pintaTex(el);
  }
  /* tiempo que «Reproducir» deja en el paso recién mostrado: en computadora, lo que tarda en armarse la tabla */
  const pausa = () => FIG.pausa;

  window.KMAPA = { resolver, evalua, desdeQM, lay, segs, term, forma, figura, pausa };
  function inicia() { eventos(); iniciaGuia(); iniciaActividad(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicia); else inicia();
})();
