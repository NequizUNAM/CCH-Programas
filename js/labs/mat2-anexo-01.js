/* MAT2-AX01 · Todo Matemáticas II (repaso interactivo). Usa js/labs/est/motor-est.js y js/labs/mat/anexo-mat.js.
   Cifras de los ejemplos verificadas con PHP el 2026-12-22 (verificación 115). */
(() => {
  const { K, col, tc, hc, g, nota, tabla, P, lab, chip, plano, setLab, arco } = AX;
  MOTOR.clave = 'mat2-ax01';
  MOTOR.grupos = [['c', 'Mapa', '#e8590c', 'bi-signpost-split-fill'], ['u1', 'Unidad 1', '#1c7ed6', 'bi-1-circle-fill'], ['u2', 'Unidad 2', '#2f9e44', 'bi-2-circle-fill'], ['u3', 'Unidad 3', '#7048e8', 'bi-3-circle-fill'], ['u4', 'Unidad 4', '#c2255c', 'bi-4-circle-fill'], ['t', 'Resumen', '#0f172a', 'bi-journal-richtext'], ['all', 'Todo', '#334155', 'bi-grid-fill']];
  MOTOR.formCats = [['u1', 'Unidad 1', '#1c7ed6'], ['u2', 'Unidad 2', '#2f9e44'], ['u3', 'Unidad 3', '#7048e8'], ['u4', 'Unidad 4', '#c2255c']];
  const R = Math.PI / 180, sgn = v => (v < 0 ? ' - ' : ' + '), ab = v => g(Math.abs(v));
  /* ax² + bx + c en TeX, con a, b y c de colores */
  const cuadT = (a, b, c, ca = 'a', cb = 'b', cc = 'c') => (a === 1 ? '' : a === -1 ? '-' : tc(ca, g(a))) + 'x^2' + (b ? sgn(b) + (Math.abs(b) === 1 ? '' : tc(cb, ab(b))) + 'x' : '') + (c ? sgn(c) + tc(cc, ab(c)) : '');

  /* ===================== U1 · Fórmula general (laboratorio) ===================== */
  lab('fg', { v: { a: 2, b: 3, c: -5 }, ctl: [['a', 'a', -4, 4, 1, 'a'], ['b', 'b', -8, 8, 1, 'b'], ['c', 'c', -10, 10, 1, 'c']],
    extra: () => `<div class="d-flex flex-wrap gap-2 my-2"><button type="button" class="ax-chipb" data-a="fgP" data-v="2,3,-5">Δ &gt; 0</button><button type="button" class="ax-chipb" data-a="fgP" data-v="1,-6,9">Δ = 0</button><button type="button" class="ax-chipb" data-a="fgP" data-v="1,2,5">Δ &lt; 0</button></div>`,
    out: v => {
      const { a, b, c } = v; if (a === 0) return `<div class="tip-box" style="--c:${K.r}">Con <b>a = 0</b> no hay término cuadrático: la ecuación ya no es de segundo grado.</div>`;
      const D = b * b - 4 * a * c, s = D >= 0 ? Math.sqrt(D) : NaN, x1 = (-b + s) / (2 * a), x2 = (-b - s) / (2 * a);
      const p = plano({ x0: -8, x1: 8, y0: -12, y1: 12, sty: 4, stx: 2 }); let sv = p.curva(x => a * x * x + b * x + c, 'd', 3);
      if (D >= 0) sv += p.punto(x1, 0, 'r', g(x1, 3), 0, -10, 'middle') + (D > 0 ? p.punto(x2, 0, 'r', g(x2, 3), 0, -10, 'middle') : '');
      const B = `(${tc('b', g(b))})`, pasos = fd(`x = \\frac{-${B} \\pm \\sqrt{${B}^2 - 4(${tc('a', g(a))})(${tc('c', g(c))})}}{2(${tc('a', g(a))})}`) + fd(`\\Delta = ${tc('b', g(b))}^2 - 4(${tc('a', g(a))})(${tc('c', g(c))}) = ${tc('r', g(D))}`);
      const res = D > 0 ? `<b>Δ &gt; 0:</b> dos soluciones reales distintas.${fd(`x_1 = \\frac{${g(-b)} + ${g(s, 4)}}{${g(2 * a)}} = ${tc('r', g(x1))} \\qquad x_2 = \\frac{${g(-b)} - ${g(s, 4)}}{${g(2 * a)}} = ${tc('r', g(x2))}`)}` : D === 0 ? `<b>Δ = 0:</b> una solución real (doble).${fd(`x = \\frac{${g(-b)}}{${g(2 * a)}} = ${tc('r', g(x1))}`)}` : '<b>Δ &lt; 0:</b> no hay soluciones reales (la raíz cuadrada de un negativo no es real); la parábola no corta al eje x.';
      return `<div class="row g-3"><div class="col-lg-6"><div class="ax-vis">${p.svg(sv, 'Parábola y = ' + a + 'x² + ' + b + 'x + ' + c)}</div></div><div class="col-lg-6">${fd(cuadT(a, b, c) + ' = 0')}${pasos}<div class="tip-box mt-2" style="--c:${D > 0 ? K.c : D === 0 ? K.b : K.r}">${res}</div></div></div>`;
    } });
  ACT.fgP = el => { const [a, b, c] = el.dataset.v.split(',').map(Number); setLab('fg', { a, b, c }); };

  /* ===================== U1 · Completar el trinomio (modelo de área) ===================== */
  function areaComp(k) {
    const u = 26, x = 150, s = x + 3 * u; let h = `<rect x="20" y="20" width="${x}" height="${x}" fill="${K.a}" fill-opacity=".2" stroke="${K.a}" stroke-width="2"/><text x="${20 + x / 2}" y="${20 + x / 2 + 6}" text-anchor="middle" font-size="18" font-weight="800" fill="${K.a}">x²</text>`
      + `<rect x="${20 + x}" y="20" width="${3 * u}" height="${x}" fill="${K.b}" fill-opacity=".2" stroke="${K.b}" stroke-width="2"/><text x="${20 + x + 1.5 * u}" y="${20 + x / 2 + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="${K.b}">3x</text>`
      + `<rect x="20" y="${20 + x}" width="${x}" height="${3 * u}" fill="${K.b}" fill-opacity=".2" stroke="${K.b}" stroke-width="2"/><text x="${20 + x / 2}" y="${20 + x + 1.5 * u + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="${K.b}">3x</text>`
      + `<rect class="${k >= 3 ? 'ax-hl' : ''}" x="${20 + x}" y="${20 + x}" width="${3 * u}" height="${3 * u}" fill="${k >= 3 ? K.c : '#fff'}" fill-opacity="${k >= 3 ? .35 : 1}" stroke="${K.c}" stroke-width="2" stroke-dasharray="${k >= 3 ? '' : '5 4'}"/><text x="${20 + x + 1.5 * u}" y="${20 + x + 1.5 * u + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="${K.c}">${k >= 3 ? '9' : '?'}</text>`
      + `<text x="${20 + x / 2}" y="14" text-anchor="middle" font-size="13" font-weight="800" fill="#334155">x</text><text x="${20 + x + 1.5 * u}" y="14" text-anchor="middle" font-size="13" font-weight="800" fill="#334155">3</text>`;
    if (k >= 4) h += `<path d="M${s + 32} 20 v${s}" stroke="${K.r}" stroke-width="2.5"/><text x="${s + 40}" y="${20 + s / 2}" font-size="14" font-weight="800" fill="${K.r}">x + 3</text>`;
    return `<svg class="ax-svg" viewBox="0 0 ${s + 110} ${s + 30}" role="img" aria-label="Modelo de área para completar el cuadrado de x² + 6x">${h}</svg>`;
  }
  P.comp = { tit: 'Factorización y completar el trinomio cuadrado perfecto', enun: 'a) Resuelve x² − 5x + 6 = 0 por factorización. b) Resuelve x² + 6x − 7 = 0 completando el trinomio cuadrado perfecto.',
    vis: k => k <= 2 ? `<div class="w-100">${fd(`x^2 - 5x + 6 = (x - ${tc('a', '2')})(x - ${tc('b', '3')})`)}${tabla(['Pares que multiplican 6', 'Suma'], [['1 · 6', 7], ['(−1)(−6)', '−7'], ['2 · 3', 5], [hc('r', '(−2)(−3)'), hc('r', '−5')]])}</div>` : areaComp(k),
    pasos: [
      ['d', 'a) Buscar dos números', 'Se buscan dos números cuyo <b>producto</b> sea 6 y cuya <b>suma</b> sea −5: son ' + hc('a', '−2') + ' y ' + hc('b', '−3') + '.'],
      ['c', 'a) Factorizar e igualar a cero', fd(`(x - ${tc('a', '2')})(x - ${tc('b', '3')}) = 0 \\Rightarrow x - 2 = 0 \\text{ o } x - 3 = 0 \\Rightarrow ${tc('r', 'x_1 = 2, \\; x_2 = 3')}`) + nota('Si un producto vale cero, alguno de sus factores vale cero.')],
      ['f', 'b) Completar el cuadrado', 'En el modelo de área, x² + 6x es un cuadrado de lado x más dos rectángulos de 3x. Falta la esquina de 3 × 3 = ' + hc('c', '9') + ':' + fd(`x^2 + 6x ${tc('c', '+ 9')} = 7 ${tc('c', '+ 9')}`) + nota('Se suma (b/2)² = (6/2)² = 9 en ambos lados.')],
      ['c', 'b) Escribir como cuadrado', fd('(x + 3)^2 = 16')],
      ['c', 'b) Raíz cuadrada en ambos lados', fd(`x + 3 = \\pm 4 \\Rightarrow ${tc('r', 'x_1 = 1, \\; x_2 = -7')}`)],
      ['v', 'Comprobación', fd('2^2 - 5(2) + 6 = 0 \\qquad 3^2 - 5(3) + 6 = 0 \\; \\checkmark') + fd('1^2 + 6(1) - 7 = 0 \\qquad (-7)^2 + 6(-7) - 7 = 49 - 42 - 7 = 0 \\; \\checkmark')],
      ['r', 'Respuesta', ans('a) x = 2 o x = 3 · b) x = 1 o x = −7')]
    ] };

  /* ===================== U1 · Problema con fórmula general ===================== */
  P.jar = { tit: 'El huerto escolar', enun: 'Un huerto rectangular (ficticio) mide 3 m más de largo que de ancho y su área es de 40 m². Sea <b>x = ancho del huerto (m)</b>. ¿Cuáles son sus dimensiones?',
    vis: k => { const w = 5 * 30, l = 8 * 30; return `<svg class="ax-svg" viewBox="0 0 330 220" role="img" aria-label="Huerto rectangular de x por x + 3"><rect x="45" y="25" width="${l}" height="${w}" rx="6" fill="${K.c}" fill-opacity=".18" stroke="${K.c}" stroke-width="2.5"/>${[...Array(7)].map((_, i) => `<path d="M${70 + i * 32} ${60 + (i % 2) * 40} q8 -14 16 0" stroke="${K.c}" stroke-width="2" fill="none"/>`).join('')}<text x="${45 + l / 2}" y="${25 + w / 2 + 6}" text-anchor="middle" font-size="18" font-weight="800" fill="#0f172a">40 m²</text><text x="${45 + l / 2}" y="${25 + w + 24}" text-anchor="middle" font-size="15" font-weight="800" fill="${K.b}">${k >= 6 ? '8 m' : 'x + 3'}</text><text x="32" y="${25 + w / 2 + 5}" text-anchor="end" font-size="15" font-weight="800" fill="${K.a}">${k >= 6 ? '5 m' : 'x'}</text></svg>`; },
    pasos: [
      ['d', 'Plantear', `Ancho ${hc('a', 'x')}, largo ${hc('b', 'x + 3')}; área = largo × ancho:` + fd(`x(x + 3) = 40 \\Rightarrow x^2 + 3x - 40 = 0`)],
      ['d', 'Identificar a, b y c', fd(`${tc('a', 'a = 1')} \\qquad ${tc('b', 'b = 3')} \\qquad ${tc('c', 'c = -40')}`)],
      ['c', 'Discriminante', fd(`\\Delta = ${tc('b', '3')}^2 - 4(${tc('a', '1')})(${tc('c', '-40')}) = 9 + 160 = ${tc('r', '169')}`) + nota('Δ > 0: hay dos soluciones reales.')],
      ['f', 'Fórmula general', fd(`x = \\frac{-${tc('b', '3')} \\pm \\sqrt{169}}{2(${tc('a', '1')})} = \\frac{-3 \\pm 13}{2}`)],
      ['c', 'Las dos soluciones', fd(`x_1 = \\frac{-3 + 13}{2} = ${tc('r', '5')} \\qquad x_2 = \\frac{-3 - 13}{2} = -8`)],
      ['v', 'Interpretar y comprobar', 'Un ancho no puede ser negativo: se descarta x = −8. Con x = 5, el largo es 8 y ' + fd('5 \\times 8 = 40 \\; \\checkmark')],
      ['r', 'Respuesta', ans('El huerto mide 5 m de ancho y 8 m de largo.')]
    ] };

  /* ===================== U2 · Función cuadrática (laboratorio) ===================== */
  lab('cua', { v: { a: 2, h: 1, k: -8 }, ctl: [['a', 'a', -3, 3, .5, 'd'], ['h', 'h', -4, 4, .5, 'a'], ['k', 'k', -8, 8, 1, 'b']],
    out: v => {
      const { a, h, k } = v; if (a === 0) return `<div class="tip-box" style="--c:${K.r}">Con <b>a = 0</b> la gráfica es una recta horizontal, no una parábola.</div>`;
      const b = -2 * a * h, c = a * h * h + k, D = -4 * a * k, f = x => a * (x - h) ** 2 + k, q = -k / a;
      const p = plano({ x0: -8, x1: 8, y0: -10, y1: 10, sty: 2, stx: 2 }); let s = p.seg(h, -10, h, 10, 'a', 2, '6 4') + p.curva(f, 'd', 3) + p.punto(h, k, 'b', `V(${g(h)}, ${g(k)})`, 8, k > 7 ? 14 : -8);
      let rc = '';
      if (q >= 0) { const r = Math.sqrt(q), r1 = h - r, r2 = h + r; s += p.punto(r1, 0, 'r') + (r > 0 ? p.punto(r2, 0, 'r') : ''); rc = r > 0 ? `x = ${g(r1, 3)} y x = ${g(r2, 3)}` : `x = ${g(h)} (una sola)`; } else rc = 'no tiene (no corta al eje x)';
      s += p.punto(0, c, 'c', `(0, ${g(c)})`, 6, 14);
      const fil = [['Forma estándar', `y = ${a === 1 ? '' : g(a)}(x ${h < 0 ? '+' : '−'} ${ab(h)})² ${k < 0 ? '−' : '+'} ${ab(k)}`], ['Forma general', `y = ${g(a)}x² ${b < 0 ? '−' : '+'} ${ab(b)}x ${c < 0 ? '−' : '+'} ${ab(c)}`], ['Vértice', hc('b', `(${g(h)}, ${g(k)})`)], ['Eje de simetría', hc('a', `x = ${g(h)}`)], ['Concavidad', a > 0 ? 'abre hacia arriba (a &gt; 0): el vértice es un mínimo' : 'abre hacia abajo (a &lt; 0): el vértice es un máximo'], ['Ordenada al origen', hc('c', g(c))], ['Discriminante', `Δ = b² − 4ac = ${g(D)}`], ['Raíces', hc('r', rc)]];
      return `<div class="row g-3"><div class="col-lg-7"><div class="ax-vis">${p.svg(s, 'Parábola con vértice en (' + h + ', ' + k + ')')}</div></div><div class="col-lg-5">${fd(`y = ${tc('d', g(a))}(x ${h < 0 ? '+' : '-'} ${tc('a', ab(h))})^2 ${k < 0 ? '-' : '+'} ${tc('b', ab(k))}`)}${tabla(['Elemento', 'Valor'], fil)}</div></div>`;
    } });

  /* ===================== U2 · Máximo de una función cuadrática ===================== */
  P.max = { tit: 'El corral de mayor área', enun: 'Con 40 m de malla se quiere cercar un corral rectangular. Sea <b>x = ancho del corral (m)</b>. ¿Qué medidas dan el área máxima y cuánto vale?',
    vis: k => { const p = plano({ x0: 0, x1: 20, y0: 0, y1: 110, stx: 2, sty: 20, l: 34 }); let s = p.curva(x => x * (20 - x), 'd', 3, 0, 20, 'ax-draw');
      if (k >= 3) [2, 5, 8, 12, 15, 18].forEach(x => { s += p.punto(x, x * (20 - x), 'a'); });
      if (k >= 5) s += p.seg(10, 0, 10, 100, 'b', 2, '5 4') + p.punto(10, 100, 'r', 'V(10, 100)', 8, -6);
      return p.svg(s, 'Área A(x) = x(20 − x)'); },
    pasos: [
      ['d', 'Plantear el perímetro', `Si el ancho es ${hc('a', 'x')}, dos anchos y dos largos suman 40: el largo es ${hc('b', '20 − x')}.`],
      ['f', 'Función del área', fd(`A(x) = ${tc('a', 'x')}(${tc('b', '20 - x')}) = -x^2 + 20x`) + nota('Es una función cuadrática con a = −1 < 0: abre hacia abajo y su vértice es un máximo.')],
      ['c', 'Tabla de valores', tabla(['x (m)', '2', '5', '8', '10', '12', '15', '18'], [['A (m²)', 36, 75, 96, hc('r', 100), 96, 75, 36]]) + nota('Los valores son simétricos respecto a x = 10.')],
      ['c', 'Abscisa del vértice', fd(`h = -\\frac{b}{2a} = -\\frac{20}{2(-1)} = ${tc('r', '10')}`)],
      ['c', 'Área máxima', fd(`A(10) = 10(20 - 10) = ${tc('r', '100')}`)],
      ['r', 'Respuesta', ans('El corral de área máxima es un cuadrado de 10 m × 10 m, con 100 m².')]
    ] };

  /* ===================== U3 · Paralelas cortadas por una transversal (laboratorio) ===================== */
  const REL = { corr: ['Correspondientes', [[1, 5], [2, 6], [3, 7], [4, 8]], 'son iguales'], ai: ['Alternos internos', [[3, 6], [4, 5]], 'son iguales'], ae: ['Alternos externos', [[1, 8], [2, 7]], 'son iguales'], op: ['Opuestos por el vértice', [[1, 4], [2, 3], [5, 8], [6, 7]], 'son iguales'], ci: ['Conjugados internos', [[3, 5], [4, 6]], 'suman 180°'] };
  lab('par', { v: { t: 65, r: 'corr' }, ctl: [['t', 'ángulo θ', 30, 150, 5, 'a']], extra: () => `<div class="d-flex flex-wrap gap-2 my-2">${Object.entries(REL).map(([k, x]) => chip('par', 'r', k, x[0], k === 'corr')).join('')}</div>`, fmt: { t: v => v + '°' },
    out: v => {
      const t = v.t, Y = [80, 200], d = 1 / Math.tan(t * R), X0 = 230, cx = Y.map(y => X0 + (140 - y) * d), rel = REL[v.r], pal = ['a', 'b', 'c', 'e'];
      const val = n => ([1, 4, 5, 8].includes(n) ? 180 - t : t), rng = [[t, 180], [0, t], [180, 180 + t], [180 + t, 360]];
      const par = {}; rel[1].forEach((pr, i) => pr.forEach(n => { par[n] = pal[i]; }));
      let s = Y.map(y => `<line x1="10" x2="450" y1="${y}" y2="${y}" stroke="#334155" stroke-width="2.5"/>`).join('') + `<line x1="${X0 + 140 * d}" y1="0" x2="${X0 - 140 * d}" y2="280" stroke="#0f172a" stroke-width="2.5"/>`;
      [0, 1].forEach(j => [0, 1, 2, 3].forEach(q => { const n = j * 4 + q + 1, [a1, a2] = rng[q], on = par[n], m = (a1 + a2) / 2 * R, rr = 30 + (on ? 6 : 0);
        s += arco(cx[j], Y[j], rr, a1, a2, on || 'g', on || 'g', on ? .4 : .12) + `<text x="${cx[j] + (rr + 16) * Math.cos(m)}" y="${Y[j] - (rr + 16) * Math.sin(m) + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="${on ? col(on) : '#64748b'}">${n}</text>`; }));
      s += `<text x="440" y="${Y[0] - 8}" text-anchor="end" font-size="12" font-weight="700" fill="#334155">ℓ₁</text><text x="440" y="${Y[1] - 8}" text-anchor="end" font-size="12" font-weight="700" fill="#334155">ℓ₂ ∥ ℓ₁</text>`;
      const pares = rel[1].map((pr, i) => `<span style="color:${col(pal[i])}">∠${pr[0]} y ∠${pr[1]}: ${val(pr[0])}° ${v.r === 'ci' ? '+' : 'y'} ${val(pr[1])}°${v.r === 'ci' ? ' = 180°' : ''}</span>`).join('<br>');
      return `<div class="row g-3"><div class="col-lg-7"><div class="ax-vis"><svg class="ax-svg" viewBox="0 0 460 280" role="img" aria-label="Dos paralelas cortadas por una transversal con ángulo de ${t} grados">${s}</svg></div></div><div class="col-lg-5"><div class="tip-box" style="--c:${col(pal[0])}"><b>${rel[0]}</b> ${rel[2]}.<div class="mt-2 fw-bold">${pares}</div></div><div class="small mt-2">Con θ = ${t}°: los ángulos 2, 3, 6 y 7 miden <b>${t}°</b>; los ángulos 1, 4, 5 y 8 miden <b>${180 - t}°</b> (son suplementarios: ${t}° + ${180 - t}° = 180°).</div></div></div>`;
    } });

  /* ===================== U3 · Ángulos de triángulos y polígonos ===================== */
  P.ang = { tit: 'Suma de ángulos interiores', enun: 'a) En un triángulo, dos ángulos miden 48° y 75°. ¿Cuánto mide el tercero? b) ¿Cuánto suman los ángulos interiores de un hexágono y cuánto mide cada uno si es regular?',
    vis: k => {
      if (k <= 3) { const A = [60, 190], B = [230, 190], C = [191, 44.5]; return `<svg class="ax-svg" viewBox="0 0 370 220" role="img" aria-label="Triángulo con ángulos de 48, 75 y 57 grados"><polygon points="${[A, B, C].map(p => p.join(',')).join(' ')}" fill="#f8fafc" stroke="#0f172a" stroke-width="2.5"/>${arco(A[0], A[1], 34, 0, 47, 'a')}${arco(B[0], B[1], 34, 105, 180, 'b')}${k >= 2 ? arco(C[0], C[1], 30, 228, 285, 'r', 'r', .35) : ''}<text x="${A[0] + 46}" y="${A[1] - 10}" font-size="14" font-weight="800" fill="${K.a}">48°</text><text x="${B[0] - 40}" y="${B[1] - 12}" text-anchor="end" font-size="14" font-weight="800" fill="${K.b}">75°</text><text x="${C[0]}" y="${C[1] + 48}" text-anchor="middle" font-size="14" font-weight="800" fill="${K.r}">${k >= 2 ? '57°' : '?'}</text></svg>`; }
      const n = 6, cx = 185, cy = 115, r = 95, pt = i => [cx + r * Math.cos((90 + i * 60) * R), cy - r * Math.sin((90 + i * 60) * R)], V = [...Array(n)].map((_, i) => pt(i)), pal = ['a', 'b', 'c', 'd'];
      let s = [1, 2, 3, 4].map(i => `<polygon points="${[V[0], V[i], V[i + 1]].map(p => p.join(',')).join(' ')}" fill="${col(pal[i - 1])}" fill-opacity=".2" stroke="${col(pal[i - 1])}" stroke-width="1.5"/>`).join('') + `<polygon points="${V.map(p => p.join(',')).join(' ')}" fill="none" stroke="#0f172a" stroke-width="2.5"/>`;
      return `<svg class="ax-svg" viewBox="0 0 370 230" role="img" aria-label="Hexágono dividido en 4 triángulos desde un vértice">${s}<text x="${cx}" y="226" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">6 − 2 = 4 triángulos</text></svg>`;
    },
    pasos: [
      ['f', 'Teorema', 'La suma de los ángulos interiores de cualquier triángulo es <b>180°</b> (se demuestra trazando una paralela a un lado por el vértice opuesto: aparecen ángulos alternos internos).'],
      ['c', 'a) Tercer ángulo', fd(`180° - ${tc('a', '48°')} - ${tc('b', '75°')} = ${tc('r', '57°')}`)],
      ['v', 'a) Comprobación', fd('48° + 75° + 57° = 180° \\; \\checkmark')],
      ['f', 'b) Polígono de n lados', 'Desde un vértice, el polígono se divide en <b>n − 2</b> triángulos, y cada uno aporta 180°:' + fd('S = (n - 2) \\cdot 180°')],
      ['c', 'b) Hexágono', fd(`S = (6 - 2) \\cdot 180° = ${tc('r', '720°')} \\qquad \\text{cada ángulo} = \\frac{720°}{6} = ${tc('r', '120°')}`)],
      ['r', 'Respuesta', ans('a) 57° · b) 720° en total; 120° cada uno en el hexágono regular.')]
    ] };

  /* ===================== U4 · Pitágoras, tipos de triángulo y notación (laboratorio) ===================== */
  const LET = { g: ['α', 'β', 'γ'], v: ['∠A', '∠B', '∠C'] }, VX = ['A', 'B', 'C'], LD = ['a', 'b', 'c'], CL = ['a', 'b', 'c'];
  lab('tri', { v: { a: 3, b: 4, c: 5, not: 'g', sq: 1 }, ctl: [['a', 'lado a', 1, 12, .5, 'a'], ['b', 'lado b', 1, 12, .5, 'b'], ['c', 'lado c', 1, 12, .5, 'c']],
    extra: () => `<div class="d-flex flex-wrap gap-2 align-items-center my-2"><span class="small fw-bold">Notación de los ángulos:</span>${chip('tri', 'not', 'g', 'α, β, γ', true)}${chip('tri', 'not', 'v', 'A, B, C')}${chip('tri', 'not', 'ab', 'Ambas')}<span class="small fw-bold ms-2">Cuadrados:</span>${chip('tri', 'sq', 1, 'Sí', true)}${chip('tri', 'sq', 0, 'No')}</div><div class="d-flex flex-wrap gap-2 mb-2"><span class="small fw-bold">Ejemplos:</span>${[['3,4,5', '3-4-5'], ['5,12,13', '5-12-13'], ['5,3,4', 'recto en A'], ['5,5,5', 'equilátero'], ['4,4,6', 'isósceles obtuso'], ['5,6,7', 'acutángulo'], ['3,5,7', 'obtusángulo']].map(([v, t]) => `<button type="button" class="ax-chipb" data-a="triP" data-v="${v}">${t}</button>`).join('')}</div>`,
    out: v => {
      const L = [v.a, v.b, v.c], [a, b, c] = L;
      if (a + b <= c || a + c <= b || b + c <= a) return `<div class="tip-box" style="--c:${K.r}"><b>No se puede formar un triángulo.</b> Por la desigualdad del triángulo, cada lado debe ser menor que la suma de los otros dos: ${a} + ${b} ${a + b > c ? '&gt;' : '≤'} ${c}, ${a} + ${c} ${a + c > b ? '&gt;' : '≤'} ${b}, ${b} + ${c} ${b + c > a ? '&gt;' : '≤'} ${a}.</div>`;
      const cosA = (b * b + c * c - a * a) / (2 * b * c), cosB = (a * a + c * c - b * b) / (2 * a * c), A = Math.acos(cosA) / R, B = Math.acos(cosB) / R, Cg = 180 - A - B, ANG = [A, B, Cg];
      /* vértices: A en el origen, B sobre el eje x (lado c = AB), C arriba */
      const Cx = (b * b + c * c - a * a) / (2 * c), Cy = Math.sqrt(Math.max(0, b * b - Cx * Cx)), PT = [[0, 0], [c, 0], [Cx, Cy]];
      /* cuadrados hacia afuera sobre cada lado (lado i opuesto al vértice i) */
      const SQ = [0, 1, 2].map(i => { const [p, q] = [PT[(i + 1) % 3], PT[(i + 2) % 3]], o = PT[i], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); let nx = -dy / l, ny = dx / l; if (nx * (o[0] - p[0]) + ny * (o[1] - p[1]) > 0) { nx = -nx; ny = -ny; } return [p, q, [q[0] + nx * l, q[1] + ny * l], [p[0] + nx * l, p[1] + ny * l]]; });
      const all = v.sq ? PT.concat(...SQ) : PT, xs = all.map(p => p[0]), ys = all.map(p => p[1]), W = 460, H = 380, m = v.sq ? 30 : 50, mnx = Math.min(...xs), mxx = Math.max(...xs), mny = Math.min(...ys), mxy = Math.max(...ys);
      const sc = Math.min((W - 2 * m) / (mxx - mnx), (H - 2 * m) / (mxy - mny)), ox = m - mnx * sc + (W - 2 * m - (mxx - mnx) * sc) / 2, oy = m + mxy * sc + (H - 2 * m - (mxy - mny) * sc) / 2;
      const X = p => ox + p[0] * sc, Y = p => oy - p[1] * sc, pts = arr => arr.map(p => X(p).toFixed(1) + ',' + Y(p).toFixed(1)).join(' ');
      const srt = [0, 1, 2].sort((i, j) => L[i] - L[j]), mx = srt[2], s2 = L[srt[0]] ** 2 + L[srt[1]] ** 2, t2 = L[mx] ** 2, tipoA = Math.abs(s2 - t2) < 1e-9 ? 'rectángulo' : s2 > t2 ? 'acutángulo' : 'obtusángulo';
      let s = !v.sq ? '' : SQ.map((q, i) => { const cxq = q.reduce((u, p) => u + X(p), 0) / 4, cyq = q.reduce((u, p) => u + Y(p), 0) / 4; return `<polygon points="${pts(q)}" fill="${col(CL[i])}" fill-opacity="${i === mx && tipoA === 'rectángulo' ? .28 : .14}" stroke="${col(CL[i])}" stroke-width="1.5" stroke-dasharray="4 3"/><text x="${cxq}" y="${cyq + 5}" text-anchor="middle" font-size="13" font-weight="800" fill="${col(CL[i])}">${LD[i]}² = ${g(L[i] ** 2)}</text>`; }).join('');
      s += `<polygon points="${pts(PT)}" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>`;
      const G = [(PT[0][0] + PT[1][0] + PT[2][0]) / 3, (PT[0][1] + PT[1][1] + PT[2][1]) / 3];
      PT.forEach((p, i) => {
        const q1 = PT[(i + 1) % 3], q2 = PT[(i + 2) % 3], a1 = Math.atan2(-(Y(q1) - Y(p)), X(q1) - X(p)) / R, a2 = Math.atan2(-(Y(q2) - Y(p)), X(q2) - X(p)) / R;
        let st = a1, dd = ((a2 - a1) % 360 + 360) % 360; if (dd > 180) { st = a2; dd = 360 - dd; }
        const rr = Math.min(28, sc * Math.min(L[(i + 1) % 3], L[(i + 2) % 3]) * .35), mid = (st + dd / 2) * R;
        if (Math.abs(ANG[i] - 90) < 1e-6) { const u1 = [Math.cos(st * R), -Math.sin(st * R)], u2 = [Math.cos((st + 90) * R), -Math.sin((st + 90) * R)], z = 14; s += `<path d="M${X(p) + u1[0] * z} ${Y(p) + u1[1] * z} L${X(p) + (u1[0] + u2[0]) * z} ${Y(p) + (u1[1] + u2[1]) * z} L${X(p) + u2[0] * z} ${Y(p) + u2[1] * z}" fill="${col(CL[i])}" fill-opacity=".3" stroke="${col(CL[i])}" stroke-width="2"/>`; }
        else s += arco(X(p), Y(p), rr, st, st + dd, CL[i], CL[i], .35);
        const lab = v.not === 'v' ? LET.v[i] : LET.g[i];
        s += `<text x="${X(p) + (rr + 14) * Math.cos(mid)}" y="${Y(p) - (rr + 14) * Math.sin(mid) + 4}" text-anchor="middle" font-size="13" font-weight="800" fill="${col(CL[i])}">${lab}</text>`;
        if (v.not !== 'g') { const dx = X(p) - X(G), dy = Y(p) - Y(G), l = Math.hypot(dx, dy) || 1; s += `<text x="${X(p) + dx / l * 18}" y="${Y(p) + dy / l * 18 + 6}" text-anchor="middle" font-size="16" font-weight="900" fill="#0f172a">${VX[i]}</text>`; }
        const q = [q1, q2], mxp = (X(q[0]) + X(q[1])) / 2, myp = (Y(q[0]) + Y(q[1])) / 2, ddx = X(G) - mxp, ddy = Y(G) - myp, ll = Math.hypot(ddx, ddy) || 1;
        s += `<text x="${mxp - ddx / ll * 16}" y="${myp - ddy / ll * 16 + 5}" text-anchor="middle" font-size="14" font-weight="900" fill="${col(CL[i])}">${LD[i]} = ${g(L[i])}</text>`;
      });
      const tipoL = a === b && b === c ? 'equilátero' : a === b || b === c || a === c ? 'isósceles' : 'escaleno', nomA = i => v.not === 'g' ? LET.g[i] : v.not === 'v' ? LET.v[i] : `${LET.g[i]} (${LET.v[i]})`;
      const fil = [0, 1, 2].map(i => [hc(CL[i], VX[i]), hc(CL[i], nomA(i)), hc(CL[i], `${LD[i]} = ${g(L[i])}`), hc(CL[i], g(ANG[i], 2) + '°')]);
      const rect = tipoA === 'rectángulo' ? `El ángulo recto es ${hc(CL[mx], nomA(mx))} y la <b>hipotenusa</b> es el lado opuesto, ${hc(CL[mx], LD[mx])}; los otros dos lados son los <b>catetos</b>.` : '';
      const pit = fd(`${tc(CL[srt[0]], LD[srt[0]] + '^2')} + ${tc(CL[srt[1]], LD[srt[1]] + '^2')} = ${g(L[srt[0]] ** 2)} + ${g(L[srt[1]] ** 2)} = ${g(s2)} \\qquad ${tc(CL[mx], LD[mx] + '^2')} = ${g(t2)}`);
      return `<div class="row g-3"><div class="col-lg-7"><div class="ax-vis"><svg class="ax-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Triángulo de lados ${a}, ${b} y ${c} con cuadrados sobre sus lados">${s}</svg></div></div><div class="col-lg-5">${tabla(['Vértice', 'Ángulo', 'Lado opuesto', 'Medida'], fil, ['', 'Suma', '', g(A + B + Cg, 2) + '°'])}`
        + `<div class="tip-box mt-2" style="--c:${tipoA === 'rectángulo' ? K.r : K.d}"><b>Comparación con Pitágoras</b> (el lado mayor contra los otros dos):${pit}<b>${s2 === t2 ? 'Son iguales' : s2 > t2 ? 'La suma es mayor' : 'La suma es menor'}</b> → triángulo <b>${tipoA}</b>. ${rect}</div>`
        + `<div class="ax-kp mt-2"><div style="--c:${K.d}">Por sus lados<b>${tipoL}</b></div><div style="--c:${K.r}">Por sus ángulos<b>${tipoA}</b></div></div><div class="small mt-2">Convención: el lado <b>a</b> se opone al vértice <b>A</b>, cuyo ángulo se llama <b>α</b> o <b>∠A</b>; lo mismo con b, B, β y c, C, γ.</div></div></div>`;
    } });
  ACT.triP = el => { const [a, b, c] = el.dataset.v.split(',').map(Number); setLab('tri', { a, b, c }); };

  /* ===================== U4 · Problema de Pitágoras ===================== */
  P.pit = { tit: 'La escalera y la pared', enun: 'Una escalera de 6.5 m se apoya en una pared vertical. Su pie queda a 2.5 m de la pared. ¿A qué altura toca la pared?',
    vis: k => `<svg class="ax-svg" viewBox="0 0 340 260" role="img" aria-label="Escalera apoyada en una pared formando un triángulo rectángulo"><rect x="250" y="10" width="22" height="226" fill="#cbd5e1"/><line x1="20" y1="236" x2="320" y2="236" stroke="#334155" stroke-width="3"/><line x1="165" y1="236" x2="250" y2="32" stroke="${K.c}" stroke-width="5" stroke-linecap="round"/><path d="M236 236 v-14 h14" fill="none" stroke="${K.r}" stroke-width="2"/><text x="207" y="256" text-anchor="middle" font-size="14" font-weight="800" fill="${K.a}">a = 2.5 m</text><text x="198" y="134" text-anchor="end" font-size="14" font-weight="800" fill="${K.c}">c = 6.5 m</text><text x="280" y="160" font-size="14" font-weight="800" fill="${k >= 5 ? K.r : K.b}">b = ${k >= 5 ? '6 m' : '?'}</text></svg>`,
    pasos: [
      ['d', 'Identificar', `La pared y el piso forman un ángulo recto: la escalera es la ${hc('c', 'hipotenusa c = 6.5')}; la distancia al pie es el ${hc('a', 'cateto a = 2.5')} y la altura es el ${hc('b', 'cateto b')}.`],
      ['f', 'Teorema de Pitágoras', fd(`${tc('a', 'a^2')} + ${tc('b', 'b^2')} = ${tc('c', 'c^2')}`)],
      ['c', 'Sustituir', fd(`${tc('a', '2.5^2')} + ${tc('b', 'b^2')} = ${tc('c', '6.5^2')} \\Rightarrow 6.25 + b^2 = 42.25`)],
      ['c', 'Despejar', fd(`b^2 = 42.25 - 6.25 = 36`)],
      ['c', 'Raíz cuadrada', fd(`b = \\sqrt{36} = ${tc('r', '6')}`) + nota('Se toma la raíz positiva porque es una longitud.')],
      ['v', 'Comprobación', fd('2.5^2 + 6^2 = 6.25 + 36 = 42.25 = 6.5^2 \\; \\checkmark')],
      ['r', 'Respuesta', ans('La escalera toca la pared a 6 m de altura.')]
    ] };

  /* ===================== U4 · Semejanza y teorema de Tales ===================== */
  P.sem = { tit: 'Sombras y teorema de Tales', enun: 'a) A la misma hora, un poste de 2 m proyecta una sombra de 1.5 m y un árbol, una sombra de 6 m. ¿Cuánto mide el árbol? b) Tres paralelas cortan a dos transversales. En una se forman segmentos de 3 cm y 5 cm; en la otra, el segmento que corresponde al de 3 cm mide 4.5 cm. ¿Cuánto mide el otro?',
    vis: k => k <= 4 ? `<svg class="ax-svg" viewBox="0 0 440 230" role="img" aria-label="Dos triángulos semejantes formados por el poste, el árbol y sus sombras"><line x1="10" y1="210" x2="430" y2="210" stroke="#334155" stroke-width="2"/><polygon points="40,210 40,${210 - 2 * 24} ${40 + 1.5 * 24},210" fill="${K.a}" fill-opacity=".18" stroke="${K.a}" stroke-width="2"/><polygon points="180,210 180,${210 - 8 * 24} ${180 + 6 * 24},210" fill="${K.b}" fill-opacity=".14" stroke="${K.b}" stroke-width="2"/><line x1="40" y1="210" x2="40" y2="${210 - 48}" stroke="#0f172a" stroke-width="4"/><text x="34" y="${210 - 24}" text-anchor="end" font-size="13" font-weight="800" fill="${K.a}">2 m</text><text x="${40 + 18}" y="226" text-anchor="middle" font-size="13" font-weight="800" fill="${K.a}">1.5 m</text><text x="172" y="110" text-anchor="end" font-size="13" font-weight="800" fill="${k >= 4 ? K.r : K.b}">${k >= 4 ? '8 m' : 'h'}</text><text x="${180 + 72}" y="226" text-anchor="middle" font-size="13" font-weight="800" fill="${K.b}">6 m</text><circle cx="400" cy="30" r="14" fill="#fcc419"/>${arco(40 + 36, 210, 20, 126.9, 180, 'c')}${arco(180 + 144, 210, 20, 126.9, 180, 'c')}</svg>`
      : `<svg class="ax-svg" viewBox="0 0 440 230" role="img" aria-label="Tres paralelas cortadas por dos transversales">${[50, 104, 194].map(y => `<line x1="10" x2="430" y1="${y}" y2="${y}" stroke="#334155" stroke-width="2"/>`).join('')}<line x1="90" y1="20" x2="150" y2="220" stroke="#0f172a" stroke-width="2.5"/><line x1="260" y1="20" x2="380" y2="220" stroke="#0f172a" stroke-width="2.5"/><line x1="${90 + 9}" y1="50" x2="${90 + 25.2}" y2="104" stroke="${K.a}" stroke-width="5"/><line x1="${90 + 25.2}" y1="104" x2="${90 + 52.2}" y2="194" stroke="${K.b}" stroke-width="5"/><line x1="${260 + 18}" y1="50" x2="${260 + 50.4}" y2="104" stroke="${K.a}" stroke-width="5"/><line x1="${260 + 50.4}" y1="104" x2="${260 + 104.4}" y2="194" stroke="${K.b}" stroke-width="5"/><text x="96" y="82" text-anchor="end" font-size="13" font-weight="800" fill="${K.a}">3</text><text x="114" y="155" text-anchor="end" font-size="13" font-weight="800" fill="${K.b}">5</text><text x="304" y="80" font-size="13" font-weight="800" fill="${K.a}">4.5</text><text x="346" y="152" font-size="13" font-weight="800" fill="${k >= 6 ? K.r : K.b}">${k >= 6 ? '7.5' : 'x'}</text></svg>`,
    pasos: [
      ['d', 'a) Triángulos semejantes', 'Los rayos del sol llegan paralelos: el ángulo de la sombra es el mismo (en verde) y los dos triángulos son rectángulos. Por el criterio <b>AA</b> son semejantes y sus lados son proporcionales.'],
      ['f', 'a) Proporción', fd(`\\frac{${tc('a', '2')}}{${tc('a', '1.5')}} = \\frac{${tc('b', 'h')}}{${tc('b', '6')}}`)],
      ['c', 'a) Despejar', fd(`h = \\frac{2 \\cdot 6}{1.5} = \\frac{12}{1.5} = ${tc('r', '8')}`)],
      ['v', 'a) Comprobación', fd('\\frac{2}{1.5} = 1.\\overline{3} \\qquad \\frac{8}{6} = 1.\\overline{3} \\; \\checkmark')],
      ['f', 'b) Teorema de Tales', 'Si tres o más paralelas cortan a dos transversales, los segmentos que se forman en una son <b>proporcionales</b> a los que se forman en la otra:' + fd(`\\frac{${tc('a', '3')}}{${tc('b', '5')}} = \\frac{${tc('a', '4.5')}}{${tc('b', 'x')}}`)],
      ['c', 'b) Despejar', fd(`x = \\frac{5 \\cdot 4.5}{3} = \\frac{22.5}{3} = ${tc('r', '7.5')}`)],
      ['r', 'Respuesta', ans('a) El árbol mide 8 m. · b) El segmento mide 7.5 cm.')]
    ] };

  /* ===================== U4 · Criterios de congruencia (figuras) ===================== */
  function triCrit(id, marks) {
    const A = [20, 120], B = [180, 120], C = [70, 25], seg = (p, q, c, w) => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    let s = `<polygon points="${[A, B, C].map(p => p.join(',')).join(' ')}" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>`;
    marks.forEach(([t, i, c]) => { if (t === 'l') { const p = [A, B, C][i], q = [A, B, C][(i + 1) % 3]; s += seg(p, q, col(c), 5); } else { const [v, a1, a2] = [[A, 0, 62], [B, 139, 180], [C, 242, 319]][i]; s += arco(v[0], v[1], 22, a1, a2, c, c, .45); } });
    return `<svg class="ax-svg" viewBox="0 0 200 135" role="img" aria-label="Criterio ${id}">${s}</svg>`;
  }
  AX.crit = () => [['LLL', 'Los tres lados respectivamente iguales.', [['l', 0, 'a'], ['l', 1, 'b'], ['l', 2, 'c']]], ['LAL', 'Dos lados y el ángulo comprendido entre ellos.', [['l', 0, 'a'], ['a', 0, 'r'], ['l', 2, 'c']]], ['ALA', 'Un lado y los dos ángulos adyacentes a él.', [['a', 0, 'r'], ['l', 0, 'a'], ['a', 1, 'd']]]].map(([n, t, m]) => `<div class="col-md-4"><div class="ex-card h-100 text-center"><div class="fw-bold">${n}</div>${triCrit(n, m)}<div class="small">${t}</div></div></div>`).join('');
  RENDERS.push(() => { const el = document.getElementById('ax-crit'); if (el) el.innerHTML = AX.crit(); });

  /* ===================== Fórmulas y teoremas (modal y formulario) ===================== */
  MOTOR.manual = () => [
    { k: 'fg', cat: 'u1', t: 'Ecuación cuadrática y fórmula general', c: '#1c7ed6', def: 'Ecuación de la forma ax² + bx + c = 0 con a ≠ 0.', thm: ['El discriminante Δ = b² − 4ac decide cuántas soluciones reales hay: Δ > 0 dos, Δ = 0 una (doble), Δ < 0 ninguna.'], f: ['x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}', '\\Delta = b^2 - 4ac'], use: 'Primero se iguala a cero y se identifican a, b y c (con su signo).', ex: () => 'x² + 3x − 40 = 0 → Δ = 169 → x = 5 o x = −8.' },
    { k: 'comp', cat: 'u1', t: 'Factorización y trinomio cuadrado perfecto', c: '#1c7ed6', def: 'Métodos para resolver ecuaciones cuadráticas sin la fórmula general.', thm: ['Si un producto es cero, alguno de los factores es cero.', 'x² + bx se completa sumando (b/2)².'], f: ['x^2 + (p + q)x + pq = (x + p)(x + q)', 'x^2 + bx + \\left(\\frac{b}{2}\\right)^2 = \\left(x + \\frac{b}{2}\\right)^2'], use: 'Para factorizar x² + bx + c busca dos números que multipliquen c y sumen b.', ex: () => 'x² + 6x − 7 = 0 → (x + 3)² = 16 → x = 1 o x = −7.' },
    { k: 'cua', cat: 'u2', t: 'Función cuadrática y su parábola', c: '#2f9e44', def: 'f(x) = ax² + bx + c (a ≠ 0); su gráfica es una parábola.', thm: ['Si a > 0 abre hacia arriba (mínimo); si a < 0, hacia abajo (máximo).', 'La parábola es simétrica respecto a su eje x = h.'], f: ['y = a(x - h)^2 + k \\qquad V(h, k)', 'h = -\\frac{b}{2a} \\qquad k = f(h)'], use: 'Las raíces son los cortes con el eje x; c es el corte con el eje y.', ex: () => 'A(x) = −x² + 20x → V(10, 100): área máxima 100 m².' },
    { k: 'par', cat: 'u3', t: 'Ángulos entre paralelas', c: '#7048e8', def: 'Una transversal que corta a dos paralelas forma 8 ángulos.', thm: ['Correspondientes, alternos internos, alternos externos y opuestos por el vértice son iguales.', 'Conjugados internos (colaterales) suman 180°.'], f: ['\\theta + (180° - \\theta) = 180°'], use: 'Basta conocer un ángulo para obtener los ocho.', ex: () => 'Con θ = 65°: cuatro ángulos de 65° y cuatro de 115°.' },
    { k: 'ang', cat: 'u3', t: 'Suma de ángulos interiores', c: '#7048e8', def: 'Suma de los ángulos interiores de un polígono de n lados.', thm: ['En todo triángulo, α + β + γ = 180°.'], f: ['S = (n - 2) \\cdot 180°', '\\text{ángulo de un polígono regular} = \\frac{(n - 2) \\cdot 180°}{n}'], use: 'Desde un vértice el polígono se divide en n − 2 triángulos.', ex: () => 'Hexágono: 720°; regular: 120° cada ángulo.' },
    { k: 'tri', cat: 'u3', t: 'Clasificación y notación de triángulos', c: '#7048e8', def: 'Por sus lados: equilátero, isósceles, escaleno. Por sus ángulos: acutángulo, rectángulo, obtusángulo.', thm: ['Desigualdad del triángulo: cada lado es menor que la suma de los otros dos.', 'Convención: el lado a se opone al vértice A (ángulo α o ∠A); b a B (β); c a C (γ).'], f: ['a + b > c \\qquad a + c > b \\qquad b + c > a'], use: 'Al lado mayor se opone el ángulo mayor.', ex: () => '3-5-7: escaleno y obtusángulo (γ = 120°).' },
    { k: 'cong', cat: 'u4', t: 'Congruencia y semejanza', c: '#c2255c', def: 'Congruentes: misma forma y tamaño. Semejantes: misma forma, lados proporcionales y ángulos iguales.', thm: ['Criterios de congruencia: LLL, LAL, ALA.', 'Criterios de semejanza: AA, LAL (proporcionales con el ángulo igual), LLL (proporcionales).'], f: ['\\frac{a}{a\'} = \\frac{b}{b\'} = \\frac{c}{c\'} = k'], use: 'k es la razón de semejanza.', ex: () => 'Poste 2 m / sombra 1.5 m = árbol 8 m / sombra 6 m.' },
    { k: 'tales', cat: 'u4', t: 'Teorema de Tales', c: '#c2255c', def: 'Paralelas que cortan a dos transversales determinan segmentos proporcionales.', thm: ['Una paralela a un lado de un triángulo forma otro triángulo semejante al primero.'], f: ['\\frac{AB}{BC} = \\frac{A\'B\'}{B\'C\'}'], use: 'Iguala las razones de segmentos correspondientes y despeja.', ex: () => '3/5 = 4.5/x → x = 7.5.' },
    { k: 'pit', cat: 'u4', t: 'Teorema de Pitágoras y su recíproco', c: '#c2255c', def: 'En un triángulo rectángulo, el cuadrado de la hipotenusa es igual a la suma de los cuadrados de los catetos.', thm: ['Recíproco: si a² + b² = c², el triángulo es rectángulo (ángulo recto opuesto a c).', 'Si a² + b² > c² (c el mayor) es acutángulo; si a² + b² < c², obtusángulo.'], f: ['a^2 + b^2 = c^2', 'c = \\sqrt{a^2 + b^2} \\qquad b = \\sqrt{c^2 - a^2}'], use: 'Identifica primero la hipotenusa: es el lado opuesto al ángulo recto y el mayor.', ex: () => 'Escalera: b = √(6.5² − 2.5²) = 6 m.' }
  ];
})();
