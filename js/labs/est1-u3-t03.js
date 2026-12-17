/* EST1-U3-T03 · Cálculo de la probabilidad de eventos simples y compuestos: secciones agregadas a la app «Probabilidad».
   sEM  Espacio muestral de tres monedas y de dos dados (6 × 6): lanzamiento animado, eventos coloreados, negación y
        patrones de cardinalidad n(E).
   sEP  Ejercicios propuestos del profesor, resueltos paso a paso (inician colapsados, README §9.3). No se guardan. */
(function () {
  'use strict';
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], X = window.EX;
  if (!$('#sEM') || !X) return;
  const quieto = () => document.body.classList.contains('no-anim') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const red = (m, n) => { const g = gcd(m, n) || 1; return [m / g, n / g]; };
  const fT = (m, n) => `\\frac{${m}}{${n}}`;
  /* fracción, su forma simplificada (si cambia) y decimal según la Regla 10.2 */
  const pT = (m, n) => { const r = red(m, n); return fT(m, n) + (m && r[1] !== n ? ` = ${fT(r[0], r[1])}` : ''); };
  const dec = (m, n) => X.r(m / n), pc = (m, n) => X.f(100 * m / n, 1);

  /* ---------- espacios muestrales ---------- */
  const MON = []; for (let m = 0; m < 8; m++) { const t = [4, 2, 1].map(b => m & b ? 'A' : 'S').join(''); MON.push({ t, s: [...t].filter(c => c === 'S').length }); }
  const DAD = []; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) DAD.push({ i, j, s: i + j, t: `(${i}, ${j})` });
  const NSUMA = s => 6 - Math.abs(s - 7);
  const EXP = {
    mon: { t: '🪙 Tres monedas', c: '#f08c00', om: MON, n: 8, nT: 'n(\\Omega) = 2 \\cdot 2 \\cdot 2 = 2^{3} = 8',
      ev: [
        { k: 'c3', l: 'A', t: '3 soles', c: '#e8590c', f: o => o.s === 3 },
        { k: 'c2', l: 'B', t: '2 soles', c: '#f08c00', f: o => o.s === 2 },
        { k: 'c1', l: 'C', t: '1 sol', c: '#1c7ed6', f: o => o.s === 1 },
        { k: 'c0', l: 'D', t: '0 soles', c: '#7048e8', f: o => o.s === 0 },
        { k: 'g2', l: 'E', t: 'Al menos 2 soles', c: '#2f9e44', f: o => o.s >= 2 },
        { k: 'g1', l: 'E', t: 'Al menos un sol', c: '#0c8599', f: o => o.s >= 1 },
        { k: 'om', l: '\\Omega', t: 'Evento seguro (Ω)', c: '#334155', f: () => true },
        { k: 'im', l: 'E', t: '4 soles (imposible)', c: '#868e96', f: () => false }] },
    dad: { t: '🎲 Dos dados', c: '#1c7ed6', om: DAD, n: 36, nT: 'n(\\Omega) = 6 \\cdot 6 = 36',
      ev: [
        { k: 's6', l: 'E', t: 'Suma = 6', c: '#2f9e44', f: o => o.s === 6 },
        { k: 's7', l: 'A', t: 'Suma = 7', c: '#e8590c', f: o => o.s === 7 },
        { k: 'le3', l: 'B', t: 'Suma a lo más 3', sub: 'suma ≤ 3', c: '#1c7ed6', f: o => o.s <= 3 },
        { k: 'le7', l: 'E', t: 'Suma a lo más 7', sub: 'suma ≤ 7', c: '#7048e8', f: o => o.s <= 7 },
        { k: 'lt3', l: 'E', t: 'Suma menor que 3', sub: 'suma < 3', c: '#d6336c', f: o => o.s < 3 },
        { k: 'd1', l: 'C', t: 'Primer dado 4', c: '#1864ab', f: o => o.i === 4 },
        { k: 'd2', l: 'D', t: 'Segundo dado 4', c: '#c2410c', f: o => o.j === 4 },
        { k: 'cud', l: 'C \\cup D', t: 'C ∪ D', sub: 'C o D', c: '#7048e8', par: ['d1', 'd2'], op: 'or' },
        { k: 'cnd', l: 'C \\cap D', t: 'C ∩ D', sub: 'C y D', c: '#7048e8', par: ['d1', 'd2'], op: 'and' },
        { k: 'aub', l: 'A \\cup B', t: 'A ∪ B', sub: 'excluyentes', c: '#7048e8', par: ['s7', 'le3'], op: 'or' }] }
  };
  const EM = { x: 'mon', k: { mon: 'c2', dad: 's7' }, neg: false, ver: 'suma', h: { mon: [], dad: [] }, busy: false, rc: [0, 0, 0], rd: [{ x: 0, y: 0 }, { x: 0, y: 0 }], vset: new Set(), vlab: '', vcol: '#7048e8', pick: null };
  /* evento que llega desde una región del Venn cuando no coincide con ninguno de los botones */
  const VEV = x => ({ k: 'venn', l: 'E', t: EM.vlab, c: EM.vcol, f: o => EM.vset.has(EXP[x].om.indexOf(o)) });
  const evOf = (x, k) => k === 'venn' ? VEV(x) : EXP[x].ev.find(e => e.k === k);
  const cur = () => EXP[EM.x], ev = () => evOf(EM.x, EM.k[EM.x]);
  /* pertenencia al evento base (sin negación) */
  function enBase(e, o) { if (!e.par) return e.f(o); const a = evOf(EM.x, e.par[0]).f(o), b = evOf(EM.x, e.par[1]).f(o); return e.op === 'or' ? a || b : a && b; }
  const enEv = o => EM.neg ? !enBase(ev(), o) : enBase(ev(), o);
  /* color de cada resultado: en los eventos compuestos se ven las dos partes (C, D y su cruce) */
  function celda(o) {
    const e = ev(), inn = enEv(o);
    if (EM.neg) return { inn, col: inn ? '#495057' : e.c, soft: !inn };
    if (!e.par) return { inn, col: e.c, soft: false };
    const A = evOf(EM.x, e.par[0]), B = evOf(EM.x, e.par[1]), a = A.f(o), b = B.f(o);
    return { inn, col: a && b ? '#7048e8' : a ? A.c : B.c, soft: !inn && (a || b) };
  }
  const nombre = () => { const e = ev(); return EM.neg ? (e.par ? `(${e.l})'` : `${e.l}'`) : e.l; };

  /* ---------- figuras: dado 3D y monedas ---------- */
  const PIP = { 1: [5], 2: [1, 9], 3: [1, 5, 9], 4: [1, 3, 7, 9], 5: [1, 3, 5, 7, 9], 6: [1, 3, 4, 6, 7, 9] };
  const cara = v => `<div class="u33-pips">${Array.from({ length: 9 }, (_, i) => `<i class="${PIP[v].includes(i + 1) ? 'on' : ''}"></i>`).join('')}</div>`;
  const CUBO = [[1, 'rotateY(0deg)'], [6, 'rotateY(180deg)'], [2, 'rotateY(90deg)'], [5, 'rotateY(-90deg)'], [3, 'rotateX(90deg)'], [4, 'rotateX(-90deg)']];
  const MUESTRA = { 1: { x: 0, y: 0 }, 6: { x: 0, y: -180 }, 2: { x: 0, y: -90 }, 5: { x: 0, y: 90 }, 3: { x: -90, y: 0 }, 4: { x: 90, y: 0 } };
  const dado3d = (id, col, lab) => `<div class="u33-dw"><div class="u33-dpers"><div class="u33-die" id="${id}" style="--dc:${col}">${CUBO.map(c => `<div class="u33-df" style="transform:${c[1]} translateZ(var(--h))">${cara(c[0])}</div>`).join('')}</div></div><small style="color:${col}">${lab}</small></div>`;
  const dadoMini = (v, col) => `<svg viewBox="0 0 30 30" class="u33-mini" aria-hidden="true"><rect x="1.5" y="1.5" width="27" height="27" rx="6" fill="#fff" stroke="${col}" stroke-width="2.5"/>${PIP[v].map(p => { const r = Math.floor((p - 1) / 3), c = (p - 1) % 3; return `<circle cx="${8 + c * 7}" cy="${8 + r * 7}" r="2.4" fill="${col}"/>`; }).join('')}</svg>`;
  const moneda3d = i => `<div class="u33-coin" id="u33-c${i}"><div class="u33-cf s"><span>☀️</span><small>Sol</small></div><div class="u33-cf a"><span>🦅</span><small>Águila</small></div></div>`;

  /* ---------- render ---------- */
  function tabs() { $('#em-tabs').innerHTML = Object.entries(EXP).map(([k, x]) => `<button type="button" style="--c:${x.c}" class="${EM.x === k ? 'on' : ''}" data-emx="${k}"${EM.busy ? ' disabled' : ''}>${x.t}</button>`).join(''); }
  function escenario() {
    $('#em-stage').innerHTML = EM.x === 'mon'
      ? `<div class="u33-coins">${[0, 1, 2].map(moneda3d).join('')}</div>`
      : `<div class="u33-dice">${dado3d('u33-d0', '#1864ab', '1.er dado')}${dado3d('u33-d1', '#c2410c', '2.º dado')}</div>`;
    if (EM.x === 'mon') EM.rc.forEach((r, i) => { $('#u33-c' + i).style.transform = `rotateX(${r}deg)`; });
    else EM.rd.forEach((r, i) => { $('#u33-d' + i).style.transform = `rotateX(${r.x}deg) rotateY(${r.y}deg)`; });
  }
  function eventos() {
    $('#em-evs').innerHTML = cur().ev.map(e => `<button type="button" class="em-eb${EM.k[EM.x] === e.k ? ' on' : ''}" style="--c:${e.c}" data-ek="${e.k}" aria-pressed="${EM.k[EM.x] === e.k}">${e.par ? '' : `<b>${e.l === '\\Omega' ? 'Ω' : e.l === 'E' ? '' : e.l + ':'}</b> `}${e.t}${e.sub ? `<small>${e.sub}</small>` : ''}</button>`).join('')
      + (EM.k[EM.x] === 'venn' ? `<span class="em-eb on u33-fromv" style="--c:${EM.vcol}"><i class="bi bi-link-45deg"></i> Del Venn: ${EM.vlab}</span>` : '');
    $('#em-neg').checked = EM.neg; $('#em-verw').hidden = EM.x !== 'dad';
    $$('#em-ver button').forEach(b => { const on = b.dataset.ver === EM.ver; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  }
  function omega(ola) {
    const H = EM.h[EM.x], last = H[H.length - 1]; let k = 0, h;
    if (EM.x === 'mon') {
      h = `<div class="em-mon">${[3, 2, 1, 0].map(s => { const g = MON.filter(o => o.s === s);
        return `<div class="em-col"><div class="em-ch">${s} sol${s === 1 ? '' : 'es'}<span>n = ${g.length}</span></div>${g.map(o => { const ix = MON.indexOf(o), c = celda(o), cnt = H.filter(x => x === ix).length;
          return `<div class="em-o${c.inn ? ' in' : ''}${c.soft ? ' soft' : ''}${last === ix ? ' hit' : ''}${EM.pick === ix ? ' pk' : ''}" data-ix="${ix}" tabindex="0" role="button" aria-label="Resultado ${o.t}" style="--ec:${c.col};--k:${c.inn ? k++ : 0}"><span class="em-oc">${[...o.t].map(ch => `<i class="${ch}">${ch === 'S' ? '☀️' : '🦅'}</i>`).join('')}</span><b>${o.t}</b>${cnt ? `<small>×${cnt}</small>` : ''}</div>`; }).join('')}</div>`; }).join('')}</div>`;
    } else {
      h = `<div class="em-grid" role="table" aria-label="Espacio muestral de dos dados: filas, primer dado; columnas, segundo dado"><div class="em-gh em-corner" role="columnheader"><span style="color:#1864ab">1.º ↓</span><span style="color:#c2410c">2.º →</span></div>`;
      for (let j = 1; j <= 6; j++) h += `<div class="em-gh" role="columnheader">${dadoMini(j, '#c2410c')}</div>`;
      for (let i = 1; i <= 6; i++) { h += `<div class="em-gh" role="rowheader">${dadoMini(i, '#1864ab')}</div>`;
        for (let j = 1; j <= 6; j++) { const ix = (i - 1) * 6 + j - 1, o = DAD[ix], c = celda(o), cnt = H.filter(x => x === ix).length;
          h += `<div class="em-cell${c.inn ? ' in' : ''}${c.soft ? ' soft' : ''}${last === ix ? ' hit' : ''}${EM.pick === ix ? ' pk' : ''}" role="cell" data-ix="${ix}" tabindex="0" style="--ec:${c.col};--k:${c.inn ? k++ : 0}" title="(${i}, ${j}) · suma ${o.s}">${EM.ver === 'suma' ? `<b>${o.s}</b><small>(${i},${j})</small>` : `<b class="pr">(${i},${j})</b><small>suma ${o.s}</small>`}${cnt ? `<em>${cnt}</em>` : ''}</div>`; } }
      h += '</div>';
    }
    const box = $('#em-om'); box.innerHTML = h; if (ola && !quieto()) X.replay(box.firstElementChild, 'ola');
  }
  function tipo(m, N) { return m === 0 ? ['Evento imposible (∅)', '#868e96'] : m === 1 ? ['Evento simple o elemental: un solo resultado', '#2f9e44'] : m === N ? ['Evento seguro: es todo Ω', '#334155'] : ['Evento compuesto: varios resultados', '#1c7ed6']; }
  function lista(E) { const t = E.map(o => o.t.replace(/ /g, '')); return t.length ? `\\{${(t.length > 9 ? t.slice(0, 7).concat(['\\dots']) : t).join(',\\ ')}\\}` : '\\emptyset'; }
  function calculo() {
    const x = cur(), e = ev(), N = x.n, E = x.om.filter(enEv), m = E.length, nm = nombre(), ty = tipo(m, N); let i = 0, h = '';
    h += X.st(i++, 'd', 'Espacio muestral', X.fd(x.nT));
    h += X.st(i++, 'd', `Evento ${EM.neg ? '(negación: lo que NO está en el evento)' : ''}`, X.fd(`${nm} = ${lista(E)}`) + X.fd(`n(${nm}) = ${m}`) + `<span class="badge rounded-pill" style="background:${ty[1]}">${ty[0]}</span>`);
    if (EM.neg) {
      const mb = x.om.filter(o => enBase(e, o)).length, bn = e.par ? `(${e.l})` : e.l;
      h += X.st(i++, 'f', 'Regla del complemento (negación)', X.fd(`P(${bn}') = 1 - P(${bn})`));
      h += X.st(i++, 'c', 'Sustituye', X.fd(`P(${bn}') = 1 - ${fT(mb, N)} = ${pT(N - mb, N)}`));
      h += X.st(i++, 'v', 'Comprobación contando', X.fd(`n(${bn}') = n(\\Omega) - n(${bn}) = ${N} - ${mb} = ${m}`));
    } else if (e.par) {
      const A = evOf(EM.x, e.par[0]), B = evOf(EM.x, e.par[1]), na = x.om.filter(A.f).length, nb = x.om.filter(B.f).length, nab = x.om.filter(o => A.f(o) && B.f(o)).length;
      if (e.op === 'and') {
        h += X.st(i++, 'f', 'Intersección: los resultados que están en los dos eventos', X.fd(`${A.l} \\cap ${B.l} = \\{x \\mid x \\in ${A.l} \\text{ y } x \\in ${B.l}\\}`));
        h += X.st(i++, 'c', 'Probabilidad clásica', X.fd(`P(${A.l} \\cap ${B.l}) = \\frac{n(${A.l} \\cap ${B.l})}{n(\\Omega)} = ${pT(m, N)}`));
      } else {
        h += X.st(i++, 'f', `Tercer teorema (regla de la adición)${nab ? '' : ': como no se traslapan, no hay nada que restar'}`, X.fd(`P(${A.l} \\cup ${B.l}) = P(${A.l}) + P(${B.l}) - P(${A.l} \\cap ${B.l})`));
        h += X.st(i++, 'c', 'Sustituye', X.fd(`P(${A.l} \\cup ${B.l}) = ${fT(na, N)} + ${fT(nb, N)} - ${fT(nab, N)} = ${pT(m, N)}`));
        h += X.st(i++, 'v', nab ? `Comprobación contando: ${nab === 1 ? 'el resultado común se contó' : 'los resultados comunes se contaron'} dos veces al sumar` : 'Comprobación contando: son mutuamente excluyentes', X.fd(`n(${A.l} \\cup ${B.l}) = ${na} + ${nb} - ${nab} = ${m}`));
      }
    } else {
      h += X.st(i++, 'f', 'Probabilidad clásica (resultados igual de probables)', X.fd(`P(${nm}) = \\frac{n(${nm})}{n(\\Omega)}`));
      h += X.st(i++, 'c', 'Sustituye', X.fd(`P(${nm}) = ${pT(m, N)}`));
    }
    h += X.st(i++, 'r', 'Respuesta', `<div class="u33-ans">P(${nm.replace(/\\cup/g, '∪').replace(/\\cap/g, '∩').replace(/\\Omega/g, 'Ω')}) = ${red(m, N).join('/')} ≈ ${dec(m, N)} <span>(${pc(m, N)} %)</span></div>`);
    $('#em-calc').innerHTML = `<div class="demo"><div class="demo-t"><i class="bi bi-list-ol"></i>Cálculo paso a paso</div>${h}</div>`; X.math($('#em-calc'));
  }
  function patron() {
    const x = cur(), e = ev(), E = x.om.filter(enEv), m = E.length; let h = '', txt = '';
    if (EM.x === 'mon') {
      const g = [3, 2, 1, 0].map(s => ({ s, n: MON.filter(o => o.s === s).length, k: MON.filter(o => o.s === s && enEv(o)).length }));
      h = `<div class="em-bars">${g.map(b => `<div class="em-b"><div class="em-bt"><i style="height:${b.n / 3 * 100}%"></i><i class="on" style="height:${b.k / 3 * 100}%;--ec:${EM.neg ? '#495057' : e.c}"></i></div><b>${b.n}</b><small>${b.s} sol${b.s === 1 ? '' : 'es'}</small></div>`).join('')}</div>`;
      const usa = g.filter(b => b.k);
      txt = 'Las cardinalidades por número de soles son <b>1, 3, 3, 1</b> (un renglón del triángulo de Pascal) y suman 8 = 2³ resultados.';
      txt += m === 0 ? ' Ningún resultado tiene 4 soles: n = 0, es un <b>evento imposible</b> y su probabilidad es 0.' : ` Este evento toma ${usa.map(b => `${b.k} de «${b.s} sol${b.s === 1 ? '' : 'es'}»`).join(' + ')}: <b>n = ${usa.length > 1 ? usa.map(b => b.k).join(' + ') + ' = ' : ''}${m}</b>.`;
    } else {
      const g = Array.from({ length: 11 }, (_, q) => { const s = q + 2; return { s, n: NSUMA(s), k: DAD.filter(o => o.s === s && enEv(o)).length }; });
      h = `<div class="em-bars sm">${g.map(b => `<div class="em-b"><div class="em-bt"><i style="height:${b.n / 6 * 100}%"></i><i class="on" style="height:${b.k / 6 * 100}%;--ec:${EM.neg ? '#495057' : e.c}"></i></div><b>${b.k || ''}</b><small>${b.s}</small></div>`).join('')}</div><div class="small text-muted text-center">suma de los dos dados · en color, los resultados del evento</div>`;
      const k = e.k, usa = g.filter(b => b.k);
      if (EM.neg) txt = `<b>Negación:</b> se colorea todo lo que queda fuera del evento. n(${nombre().replace(/\\cup/g, '∪').replace(/\\cap/g, '∩')}) = 36 − ${36 - m} = ${m}.`;
      else if (k === 'd1') txt = 'Una <b>fila completa</b>: el primer dado queda fijo en 4 y el segundo puede caer de 6 formas, así que n(C) = 1 · 6 = 6.';
      else if (k === 'd2') txt = 'Una <b>columna completa</b>: el segundo dado queda fijo en 4 y el primero puede caer de 6 formas, así que n(D) = 6 · 1 = 6.';
      else if (k === 'cnd') txt = 'El <b>cruce</b> de la fila 4 y la columna 4: un solo resultado, (4, 4). Es un evento simple.';
      else if (k === 'cud') txt = 'Una <b>cruz</b>: fila 4 (6 casillas) más columna 4 (6 casillas). La casilla morada (4, 4) está en las dos: si sumas 6 + 6 la cuentas dos veces, por eso n(C ∪ D) = 6 + 6 − 1 = 11.';
      else if (k === 'aub') txt = 'A (diagonal de suma 7) y B (esquina de sumas 2 y 3) <b>no se tocan</b>: A ∩ B = ∅. Son mutuamente excluyentes y n(A ∪ B) = 6 + 3 = 9.';
      else if (k === 'venn') txt = `Este evento viene del <b>diagrama de Venn</b> (región ${EM.vlab}). En color, sus n = ${m} resultados; las barras cuentan cuántos hay de cada suma.`;
      else txt = `Las casillas con la misma suma forman <b>diagonales</b> ↙. Cada diagonal tiene n(suma = s) = 6 − |s − 7| casillas: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1. Este evento junta ${usa.length === 1 ? 'una diagonal' : `${usa.length} diagonales`}: <b>n = ${usa.length > 1 ? usa.map(b => b.k).join(' + ') + ' = ' : ''}${m}</b>.`;
    }
    $('#em-pat').innerHTML = `<div class="demo h-100"><div class="demo-t"><i class="bi bi-grid-3x3-gap-fill"></i>Patrón y cardinalidad</div>${h}<div class="tbox mt-2" style="--c:${EM.neg ? '#495057' : ev().c}">${txt}</div>${frecuencia()}</div>`;
  }
  function frecuencia() {
    const H = EM.h[EM.x], n = H.length; if (!n) return '<div class="small text-muted mt-2">Lanza para comparar con lo que observas.</div>';
    const x = cur(), m = x.om.filter(enEv).length, c = H.filter(ix => enEv(x.om[ix])).length;
    return `<div class="small mt-2"><b>Tus lanzamientos:</b> ${c} de ${n} cayeron en el evento → frecuencia relativa ${X.r(c / n)} (la probabilidad clásica es ${dec(m, x.n)}).</div>`;
  }
  function resultado() {
    const H = EM.h[EM.x], n = H.length, el = $('#em-res'); if (!n) { el.innerHTML = 'Pulsa «Lanzar» y ubica el resultado en Ω.'; return; }
    const o = cur().om[H[n - 1]], inn = enEv(o);
    el.innerHTML = `Salió <b>${o.t}</b>${EM.x === 'dad' ? ` (suma ${o.s})` : ` (${o.s} sol${o.s === 1 ? '' : 'es'})`}: ${inn ? '<span class="text-success fw-bold">✔ está en el evento</span>' : '<span class="text-muted fw-bold">✘ no está en el evento</span>'}.`;
  }
  function todo(ola) { tabs(); eventos(); omega(ola); calculo(); patron(); resultado(); enlaza(); }

  /* ---------- lanzamientos animados ---------- */
  function uno(dur) {
    return new Promise(done => {
      const anims = []; let ix;
      if (EM.x === 'mon') {
        const r = [0, 1, 2].map(() => Math.random() < .5 ? 'S' : 'A'); ix = MON.findIndex(o => o.t === r.join(''));
        r.forEach((c, i) => { const el = $('#u33-c' + i), from = EM.rc[i], to = Math.ceil((from + 1) / 360) * 360 + 360 * (2 + i % 2) + (c === 'A' ? 180 : 0); EM.rc[i] = to % 360;
          if (el && !quieto()) anims.push(el.animate([{ transform: `translateY(0) rotateX(${from}deg)` }, { transform: `translateY(-64px) rotateX(${(from + to) / 2}deg)`, offset: .48 }, { transform: `translateY(0) rotateX(${to}deg)`, offset: .86 }, { transform: `translateY(-8px) rotateX(${to}deg)`, offset: .93 }, { transform: `translateY(0) rotateX(${to}deg)` }], { duration: dur * (.86 + .08 * i), easing: 'cubic-bezier(.3,.6,.4,1)' }).finished);
          if (el) el.style.transform = `rotateX(${EM.rc[i]}deg)`; });
      } else {
        const v = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)]; ix = (v[0] - 1) * 6 + v[1] - 1;
        v.forEach((val, d) => { const el = $('#u33-d' + d), f = EM.rd[d], R = MUESTRA[val], tx = R.x + 360 * (Math.floor(f.x / 360) + 2 + d), ty = R.y + 360 * (Math.floor(f.y / 360) + 3 - d); EM.rd[d] = { x: R.x, y: R.y };
          const T = (y, a, b) => `translateY(${y}px) rotateX(${a}deg) rotateY(${b}deg)`;
          if (el && !quieto()) anims.push(el.animate([{ transform: T(0, f.x, f.y) }, { transform: T(-56, (f.x + tx) / 2, (f.y + ty) / 2), offset: .45 }, { transform: T(0, tx, ty), offset: .84 }, { transform: T(-7, tx, ty), offset: .92 }, { transform: T(0, tx, ty) }], { duration: dur * (.9 + .1 * d), easing: 'cubic-bezier(.3,.6,.4,1)' }).finished);
          if (el) el.style.transform = `rotateX(${R.x}deg) rotateY(${R.y}deg)`; });
      }
      $('#em-res').innerHTML = '<span class="text-muted fw-bold"><i class="bi bi-arrow-repeat u33-spin me-1"></i>En el aire…</span>';
      Promise.all(anims).catch(() => { }).then(() => { EM.h[EM.x].push(ix); EM.pick = ix; omega(false); patron(); resultado(); enlaza(); done(); });
    });
  }
  async function lanza(veces) {
    if (EM.busy) return; EM.busy = true; tabs(); $$('[data-eml]').forEach(b => { b.disabled = true; });
    for (let t = 0; t < veces; t++) await uno(veces === 1 ? 1400 : 650);
    EM.busy = false; tabs(); $$('[data-eml]').forEach(b => { b.disabled = false; });
  }

  /* ---------- 2. Ejercicios propuestos (material del profesor) ---------- */
  const FS = (m, n) => `${pT(m, n)} \\approx ${dec(m, n)}`;
  const EJ = [
    { t: 'Se lanza una moneda 3 veces', ir: ['mon', 'c3'], c: '#f08c00',
      inc: ['a) Que salgan 3 soles', 'b) Que salgan 2 soles', 'c) Que salga 1 sol', 'd) Que salgan 0 soles'],
      pasos: [['d', 'Espacio muestral (S = sol, A = águila)', '\\Omega = \\{SSS,\\ SSA,\\ SAS,\\ SAA,\\ ASS,\\ ASA,\\ AAS,\\ AAA\\} \\qquad n(\\Omega) = 2^{3} = 8'],
        ['c', 'a) A: 3 soles. Un solo resultado: evento simple', `A = \\{SSS\\} \\qquad P(A) = ${FS(1, 8)}`],
        ['c', 'b) B: 2 soles', `B = \\{SSA,\\ SAS,\\ ASS\\} \\qquad P(B) = ${FS(3, 8)}`],
        ['c', 'c) C: 1 sol', `C = \\{SAA,\\ ASA,\\ AAS\\} \\qquad P(C) = ${FS(3, 8)}`],
        ['c', 'd) D: 0 soles. Un solo resultado: evento simple', `D = \\{AAA\\} \\qquad P(D) = ${FS(1, 8)}`],
        ['v', 'Comprobación: A, B, C y D no comparten resultados y juntos forman Ω (evento seguro)', `P(A) + P(B) + P(C) + P(D) = \\frac{1}{8} + \\frac{3}{8} + \\frac{3}{8} + \\frac{1}{8} = 1 = P(\\Omega)`]],
      res: 'P(A) = 1/8 · P(B) = 3/8 · P(C) = 3/8 · P(D) = 1/8' },
    { t: 'Se lanza un par de dados. A: la suma de los puntos de las caras que caen hacia arriba es 7. B: la suma es a lo más 3', ir: ['dad', 's7'], c: '#e8590c',
      inc: ['a) P(A)', 'b) P(B)'],
      pasos: [['d', 'Espacio muestral: parejas (primer dado, segundo dado)', '\\Omega = \\{(1,1),\\ (1,2),\\ \\dots,\\ (6,6)\\} \\qquad n(\\Omega) = 6 \\cdot 6 = 36'],
        ['d', 'a) A: suma 7. Es la diagonal ↙ más larga de la tabla', 'A = \\{(1,6),\\ (2,5),\\ (3,4),\\ (4,3),\\ (5,2),\\ (6,1)\\} \\qquad n(A) = 6'],
        ['c', 'Probabilidad clásica', `P(A) = \\frac{n(A)}{n(\\Omega)} = ${FS(6, 36)}`],
        ['d', 'b) B: «a lo más 3» significa que la suma es 3 o menos (suma ≤ 3)', 'B = \\{(1,1),\\ (1,2),\\ (2,1)\\} \\qquad n(B) = 3'],
        ['c', 'Probabilidad clásica', `P(B) = \\frac{n(B)}{n(\\Omega)} = ${FS(3, 36)}`],
        ['v', 'Observa: ninguna pareja suma 7 y a la vez 3 o menos, así que A ∩ B = ∅ (mutuamente excluyentes)', `P(A \\cup B) = P(A) + P(B) = \\frac{6}{36} + \\frac{3}{36} = ${pT(9, 36)}`]],
      res: 'P(A) = 6/36 = 1/6 ≈ 0.17 · P(B) = 3/36 = 1/12 ≈ 0.08' },
    { t: 'Se lanza un par de dados. C: el primer dado cae 4. D: el segundo dado cae 4. Calcula P(C ∪ D) con el tercer teorema (regla de la adición)', ir: ['dad', 'cud'], c: '#7048e8',
      inc: ['a) P(C) y P(D)', 'b) P(C ∩ D)', 'c) P(C ∪ D)'],
      pasos: [['d', 'a) C es la fila del 4 y D la columna del 4 en la tabla de 6 × 6', `C = \\{(4,1),\\ \\dots,\\ (4,6)\\} \\quad P(C) = ${pT(6, 36)} \\qquad D = \\{(1,4),\\ \\dots,\\ (6,4)\\} \\quad P(D) = ${pT(6, 36)}`],
        ['d', 'b) Intersección: los resultados que están en C y también en D', `C \\cap D = \\{x \\mid x \\in C \\text{ y } x \\in D\\} = \\{(4,4)\\} \\qquad P(C \\cap D) = ${FS(1, 36)}`],
        ['f', 'c) Tercer teorema (regla de la adición) para dos eventos cualesquiera', 'P(C \\cup D) = P(C) + P(D) - P(C \\cap D)'],
        ['c', 'Sustituye', `P(C \\cup D) = \\frac{6}{36} + \\frac{6}{36} - \\frac{1}{36} = ${FS(11, 36)}`],
        ['v', 'Comprobación contando: la cruz de la fila 4 y la columna 4 tiene 11 casillas. Al sumar 6 + 6, (4, 4) se cuenta dos veces; por eso se resta una vez', 'n(C \\cup D) = 6 + 6 - 1 = 11']],
      res: 'P(C ∪ D) = 11/36 ≈ 0.31' },
    { t: 'Se lanza un par de dados. Calcula la probabilidad de que la suma sea: a) 6; b) a lo más 7; c) menor que 3; d) mayor que 7 (negación del inciso b)', ir: ['dad', 's6'], c: '#2f9e44',
      inc: ['a) suma = 6', 'b) suma ≤ 7', 'c) suma < 3', 'd) suma > 7'],
      pasos: [['c', 'a) La diagonal de suma 6 tiene 5 casillas', `E_1 = \\{(1,5),\\ (2,4),\\ (3,3),\\ (4,2),\\ (5,1)\\} \\qquad P(E_1) = ${FS(5, 36)}`],
        ['c', 'b) «A lo más 7» junta las diagonales de suma 2 a 7: 1 + 2 + 3 + 4 + 5 + 6 = 21 casillas', `P(E_2) = P(\\text{suma} \\le 7) = ${FS(21, 36)}`],
        ['c', 'c) «Menor que 3» solo deja la suma 2: un resultado, evento simple', `E_3 = \\{(1,1)\\} \\qquad P(E_3) = ${FS(1, 36)}`],
        ['f', 'd) «Mayor que 7» es la negación de «a lo más 7»: regla del complemento', `P(E_2') = 1 - P(E_2)`],
        ['c', 'Sustituye', `P(\\text{suma} > 7) = 1 - \\frac{21}{36} = ${FS(15, 36)}`],
        ['v', 'Comprobación contando: las diagonales de suma 8 a 12 tienen 5 + 4 + 3 + 2 + 1 = 15 casillas', 'n(E_2\') = 36 - 21 = 15']],
      res: 'a) 5/36 ≈ 0.14 · b) 21/36 = 7/12 ≈ 0.58 · c) 1/36 ≈ 0.03 · d) 15/36 = 5/12 ≈ 0.42' }
  ];
  function ejercicios() {
    $('#ep-list').innerHTML = EJ.map((e, n) => `<div class="col-lg-6"><div class="u33-ej" style="--c:${e.c}"><div class="u33-ejh"><span class="u33-ejn">${n + 1}</span><div class="u33-ejt">${e.t}</div></div>
      <div class="u33-inc">${e.inc.map(t => `<span>${t}</span>`).join('')}</div>
      <div class="d-flex flex-wrap gap-2 mt-2"><button type="button" class="btn btn-sm btn-dark rounded-pill ex-tog" data-bs-toggle="collapse" data-bs-target="#ep-s${n}" aria-expanded="false" aria-controls="ep-s${n}"><i class="bi bi-chevron-down me-1"></i><span>Ejercicio: Inténtalo tú mismo</span></button><button type="button" class="btn btn-sm btn-outline-dark rounded-pill" data-epgo="${e.ir.join(':')}"><i class="bi bi-grid-3x3 me-1"></i>Ver en el espacio muestral</button></div>
      <div class="collapse" id="ep-s${n}"><div class="pt-2">${e.pasos.map((p, i) => X.st(i, p[0], p[1], X.fd(p[2]))).join('')}${X.st(e.pasos.length, 'r', 'Respuesta', `<div class="u33-ans">${e.res}</div>`)}</div></div></div></div>`).join('');
    X.math($('#ep-list'));
  }

  /* ---------- eventos de la interfaz ---------- */
  document.addEventListener('click', ev0 => {
    const t = ev0.target;
    const bx = t.closest('[data-emx]'); if (bx && !EM.busy) { ponX(bx.dataset.emx); return; }
    const be = t.closest('[data-ek]'); if (be) { EM.k[EM.x] = be.dataset.ek; todo(true); vennDesdeEM(); return; }
    const bv = t.closest('[data-ver]'); if (bv) { EM.ver = bv.dataset.ver; eventos(); omega(false); return; }
    const bl = t.closest('[data-eml]'); if (bl) { const v = +bl.dataset.eml; if (v === 0) { if (!EM.busy) { EM.h[EM.x] = []; omega(false); patron(); resultado(); } } else lanza(v); return; }
    const bg = t.closest('[data-epgo]'); if (bg) {
      const [x, k] = bg.dataset.epgo.split(':'); if (EM.busy) return; EM.k[x] = k; EM.neg = false; ponX(x);
      const s = $('#sEM'); if (s.hidden && typeof setGroup === 'function') setGroup(s.dataset.g, false);
      setTimeout(() => s.scrollIntoView({ behavior: quieto() ? 'auto' : 'smooth', block: 'start' }), 40);
    }
  });
  $('#em-neg').addEventListener('change', e => { EM.neg = e.target.checked; todo(true); vennDesdeEM(); });

  /* ===================== Enlace: árbol (s3) ⇄ espacio muestral (sEM) ⇄ Venn (s5) =====================
     El estado de sEM (experimento, evento, negación y resultado elegido) es la fuente única. Usa por nombre las
     declaraciones globales de la app Probabilidad (TR, VN, ES, RG, setSpace, vnR, trSelHTML, f4Count). */
  const APP = typeof TR !== 'undefined' && typeof VN !== 'undefined' && typeof setSpace === 'function';
  const LK = { mon: { sp: 'moneda', k: 3, vsp: 'monedas3', n: 'Tres monedas' }, dad: { sp: 'dado', k: 2, vsp: 'dados2', n: 'Dos dados' } };
  /* compañero de cada evento simple en el Venn (B): subconjuntos, excluyentes o complementos que conviene comparar */
  const PAR = { s6: 'le7', s7: 'le3', le3: 's7', le7: 's6', lt3: 'le3', d1: 'd2', d2: 'd1', c3: 'g2', c2: 'g2', c1: 'g1', c0: 'g1', g2: 'c2', g1: 'c0', om: 'c3', im: 'c3', venn: null };
  const arbolOk = () => APP && ES.id === LK[EM.x].sp && TR.k === LK[EM.x].k;
  function arbolA(x) { if (!APP) return; const L = LK[x]; if (ES.id !== L.sp || TR.k !== L.k) { TR.k = L.k; setSpace(L.sp); } }
  function ponX(x) { EM.x = x; if (EM.k[x] === 'venn') EM.k[x] = x === 'mon' ? 'c2' : 's7'; EM.neg = false; EM.pick = null; if (APP) VN.sp = LK[x].vsp; arbolA(x); escenario(); todo(true); vennDesdeEM(); }
  /* sEM → Venn: A = evento elegido; B = su compañero (o las dos partes de C ∪ D, C ∩ D, A ∪ B) */
  function vennDesdeEM() {
    if (!APP || EM.k[EM.x] === 'venn') return;
    if (VN.mode !== 'el') { const t = $('#vn-tabs [data-vm="el"]'); if (t) t.click(); }
    VN.sp = LK[EM.x].vsp; const e = ev(), om = cur().om; let A, B, rg;
    if (e.par) { A = evOf(EM.x, e.par[0]); B = evOf(EM.x, e.par[1]); rg = EM.neg ? (e.op === 'or' ? 'none' : 'nand') : e.op; }
    else { A = e; B = evOf(EM.x, PAR[e.k]) || e; rg = EM.neg ? 'na' : 'a'; }
    VN.st = om.map(o => (A.f(o) ? 1 : 0) + (B.f(o) ? 2 : 0)); VN.rg = rg; vnR(); enlaza();
  }
  /* Venn → sEM: la región elegida se busca entre los eventos (o su negación); si no está, se colorea tal cual */
  function emDesdeVenn() {
    if (!APP || VN.mode !== 'el') return;
    const x = VN.sp === 'monedas3' ? 'mon' : 'dad'; if (x !== EM.x) { ponX(x); return; }
    const rg = RG.find(r => r[0] === VN.rg), om = cur().om, S = new Set();
    VN.st.forEach((st, i) => { if (rg[4](!!(st & 1), !!(st & 2))) S.add(i); });
    const igual = f => om.every((o, i) => !!f(o) === S.has(i)), evs = cur().ev;
    let hit = evs.find(e => igual(o => enBaseDe(e, o))), neg = false;
    if (!hit) { hit = evs.find(e => igual(o => !enBaseDe(e, o))); neg = !!hit; }
    if (hit) { EM.k[x] = hit.k; EM.neg = neg; } else { EM.k[x] = 'venn'; EM.neg = false; EM.vset = S; EM.vlab = rg[1]; EM.vcol = rg[3]; }
    todo(true);
  }
  function enBaseDe(e, o) { if (!e.par) return e.f(o); const a = evOf(EM.x, e.par[0]).f(o), b = evOf(EM.x, e.par[1]).f(o); return e.op === 'or' ? a || b : a && b; }
  /* índice del resultado ↔ camino del árbol */
  const ixDeCamino = p => EM.x === 'mon' ? MON.findIndex(o => o.t === p.map(i => i ? 'A' : 'S').join('')) : p[0] * 6 + p[1];
  const caminoDeIx = ix => EM.x === 'mon' ? [...MON[ix].t].map(c => c === 'A' ? 1 : 0) : [DAD[ix].i - 1, DAD[ix].j - 1];
  function elige(ix, desdeArbol) {
    EM.pick = ix; omega(false);
    if (APP && arbolOk() && !desdeArbol) { TR.sel = caminoDeIx(ix); const s = $('#tr-sel'); if (s) s.innerHTML = trSelHTML(); if (typeof f4Count === 'function') f4Count(); }
    enlaza();
  }
  /* decoraciones del árbol (hojas y ramas del evento; camino elegido) y del Venn (resultado elegido) */
  function arbolDeco() {
    const svg = $('#tr-svg svg'); if (!svg) return; const ok = arbolOk();
    svg.querySelectorAll('.u33-e,.u33-pk').forEach(el => el.classList.remove('u33-e', 'u33-pk'));
    svg.style.setProperty('--u33c', EM.neg ? '#495057' : ev().c);
    svg.querySelectorAll('.lf').forEach(g => {
      const ix = ok ? ixDeCamino(g.dataset.p.split(',').map(Number)) : -1, inn = ix >= 0 && enEv(cur().om[ix]), pk = ix >= 0 && ix === EM.pick;
      g.classList.toggle('u33-in', inn); g.classList.toggle('u33-pkl', pk);
      g.dataset.path.split(',').forEach(id => { const ed = svg.querySelector('#' + id); if (ed) { if (inn) ed.classList.add('u33-e'); if (pk) ed.classList.add('u33-pk'); } });
    });
  }
  function vennDeco() { $$('#vn-chips .u33-pick').forEach(c => c.classList.remove('u33-pick')); if (EM.pick != null && APP && VN.sp === LK[EM.x].vsp) { const c = $(`#vn-chips [data-i="${EM.pick}"]`); if (c) c.classList.add('u33-pick'); } }
  function banda() {
    const e = ev(), x = cur(), m = x.om.filter(enEv).length, nm = (EM.neg ? (e.par ? `(${e.t})′` : `no «${e.t}»`) : e.t);
    const pk = EM.pick != null ? ` · resultado elegido: <b>${x.om[EM.pick].t}</b>` : '';
    const ok = arbolOk(), aviso = APP && !ok ? ` <span class="u33-off">el árbol muestra otro experimento: pulsa «${LK[EM.x].n}» arriba del árbol para enlazarlo</span>` : '';
    return `<i class="bi bi-link-45deg"></i><span><b>Enlazado</b> · ${LK[EM.x].n} · evento <b style="color:${EM.neg ? '#495057' : e.c}">${nm}</b>: n = ${m} de ${x.n}${pk}.</span>${aviso}`;
  }
  function enlaza() {
    if (!APP) return; arbolDeco(); vennDeco();
    [['#s3', '#tr-ex'], ['#sEM', '#em-tabs'], ['#s5', '#vn-sp']].forEach(([sec, ref]) => {
      const S = $(sec); if (!S) return; let b = S.querySelector('.u33-link');
      if (!b) { b = document.createElement('div'); b.className = 'u33-link'; b.setAttribute('aria-live', 'polite'); const r = S.querySelector(ref); if (r) r.parentNode.insertBefore(b, r); else S.querySelector('.sec-h').after(b); }
      b.innerHTML = banda();
    });
  }
  if (APP) {
    /* el árbol y el Venn se vuelven a dibujar por su cuenta (animar, probabilidades, modo): se redecoran solos */
    const mo = (sel, fn) => { const el = $(sel); if (el) new MutationObserver(fn).observe(el, { childList: true }); };
    mo('#tr-svg', arbolDeco); mo('#vn-chips', vennDeco);
    document.addEventListener('click', e => {
      const t = e.target;
      /* los manejadores del árbol y del Venn redibujan sus botones antes de que el clic llegue aquí:
         el botón ya no está en el DOM y closest('#vn-rg …') falla; composedPath conserva la ruta original */
      const ruta = e.composedPath(), en = id => ruta.some(n => n.id === id);
      const tx = t.closest('[data-trx]'); if (tx) { const x = tx.dataset.trx === 'moneda' ? 'mon' : 'dad'; if (x !== EM.x && !EM.busy) ponX(x); else enlaza(); return; }
      if (t.closest('[data-k]') && en('tr-k')) { enlaza(); return; }
      const vs = t.closest('[data-vsp]'); if (vs) { const x = vs.dataset.vsp === 'monedas3' ? 'mon' : 'dad'; if (x !== EM.x && !EM.busy) ponX(x); else vennDesdeEM(); return; }
      if ((t.closest('[data-r]') && en('vn-rg')) || (t.closest('[data-i]') && en('vn-chips'))) { emDesdeVenn(); return; }
      const lf = en('tr-svg') && t.closest('.lf'); if (lf && arbolOk()) { elige(ixDeCamino(lf.dataset.p.split(',').map(Number)), true); return; }
      const cel = t.closest('#em-om [data-ix]'); if (cel) elige(+cel.dataset.ix, false);
    });
    document.addEventListener('keydown', e => { const cel = e.target.closest && e.target.closest('#em-om [data-ix]'); if (cel && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); elige(+cel.dataset.ix, false); } });
    document.addEventListener('change', e => { if (e.target.id === 'vn-qa' || e.target.id === 'vn-qb') emDesdeVenn(); });
  }

  escenario(); todo(false); ejercicios(); if (APP) { VN.sp = LK[EM.x].vsp; arbolA(EM.x); vennDesdeEM(); }
})();
