/* MAT1-AX01 · Todo Matemáticas I (repaso interactivo). Usa js/labs/est/motor-est.js y js/labs/mat/anexo-mat.js.
   Cifras de los ejemplos verificadas con PHP el 2026-12-22 (verificación 114). */
(() => {
  const { K, col, tc, hc, g, linT, nota, tabla, P, lab, chip, plano } = AX;
  MOTOR.clave = 'mat1-ax01';
  MOTOR.grupos = [['c', 'Mapa', '#e8590c', 'bi-signpost-split-fill'], ['u1', 'Unidad 1', '#1c7ed6', 'bi-1-circle-fill'], ['u2', 'Unidad 2', '#2f9e44', 'bi-2-circle-fill'], ['u3', 'Unidad 3', '#7048e8', 'bi-3-circle-fill'], ['u4', 'Unidad 4', '#c2255c', 'bi-4-circle-fill'], ['t', 'Resumen', '#0f172a', 'bi-journal-richtext'], ['all', 'Todo', '#334155', 'bi-grid-fill']];
  MOTOR.formCats = [['u1', 'Unidad 1', '#1c7ed6'], ['u2', 'Unidad 2', '#2f9e44'], ['u3', 'Unidad 3', '#7048e8'], ['u4', 'Unidad 4', '#c2255c']];

  /* ===================== U1 · Conjuntos numéricos (laboratorio) ===================== */
  const NUMS = [['5', 5, 'N', '5 es un número natural (sirve para contar).'], ['−3', -3, 'Z', '−3 es entero pero no natural.'], ['3/4', .75, 'Q', '3/4 = 0.75: cociente de enteros con decimal finito.'], ['−1.25', -1.25, 'Q', '−1.25 = −5/4: racional (decimal finito).'], ['2/3', 2 / 3, 'Q', '2/3 = 0.666…: racional con decimal periódico.'], ['√2', Math.SQRT2, 'I', '√2 = 1.41421356…: decimal infinito no periódico, irracional.'], ['π', Math.PI, 'I', 'π = 3.14159265…: irracional.']];
  const EN = { N: ['N', 'Z', 'Q', 'R'], Z: ['Z', 'Q', 'R'], Q: ['Q', 'R'], I: ['I', 'R'] };
  lab('num', { v: { i: 4 }, ctl: [], extra: () => `<div class="d-flex flex-wrap gap-2 mb-2">${NUMS.map((x, i) => chip('num', 'i', i, x[0], i === 4)).join('')}</div>`,
    out: v => {
      const [t, val, cj, ex] = NUMS[v.i], dentro = EN[cj], on = c => dentro.includes(c);
      const caja = (x, y, w, h, c, nom, txt) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${on(nom) ? col(c) : '#fff'}" fill-opacity="${on(nom) ? .16 : 1}" stroke="${col(c)}" stroke-width="${on(nom) ? 3 : 1.5}"/><text x="${x + 10}" y="${y + 20}" font-size="15" font-weight="800" fill="${col(c)}">${txt}</text>`;
      let s = caja(6, 6, 448, 196, 'k', 'R', 'ℝ reales') + caja(20, 34, 280, 160, 'a', 'Q', 'ℚ racionales') + caja(36, 62, 170, 124, 'c', 'Z', 'ℤ enteros') + caja(52, 92, 90, 86, 'b', 'N', 'ℕ naturales') + caja(314, 34, 128, 160, 'd', 'I', '𝕀 irracionales');
      const pos = { N: [97, 150], Z: [175, 150], Q: [255, 150], I: [378, 120] }, [px, py] = pos[cj];
      s += `<circle cx="${px}" cy="${py - 6}" r="22" fill="${K.r}" opacity=".15"/><text x="${px}" y="${py}" text-anchor="middle" font-size="18" font-weight="800" fill="${K.r}">${t}</text>`;
      const sx = x => 20 + (x + 3.5) / 9 * 420, Y = 70, srt = NUMS.map((x, i) => [x, i]).sort((a, b) => a[0][1] - b[0][1]);
      let rl = `<line x1="12" x2="448" y1="${Y}" y2="${Y}" stroke="#334155" stroke-width="1.6"/>` + [-3, -2, -1, 0, 1, 2, 3, 4, 5].map(n => `<line x1="${sx(n)}" x2="${sx(n)}" y1="${Y - 5}" y2="${Y + 5}" stroke="#334155"/><text x="${sx(n)}" y="${Y + 20}" text-anchor="middle" font-size="11" fill="#64748b">${AX.sg(n)}</text>`).join('');
      rl += srt.map(([x, i], r) => { const on = i === v.i, ly = Y - 14 - (r % 3) * 15; return `<line x1="${sx(x[1])}" x2="${sx(x[1])}" y1="${Y}" y2="${ly + 3}" stroke="${on ? K.r : '#cbd5e1'}" stroke-width="${on ? 2 : 1}"/><circle cx="${sx(x[1])}" cy="${Y}" r="${on ? 7 : 4.5}" fill="${on ? K.r : '#64748b'}"/><text x="${sx(x[1])}" y="${ly}" text-anchor="middle" font-size="${on ? 13 : 11}" font-weight="800" fill="${on ? K.r : '#334155'}">${x[0]}</text>`; }).join('');
      const ord = srt.map(([x]) => x[0]).join(' < ');
      return `<div class="row g-3"><div class="col-lg-7"><div class="ax-vis"><svg class="ax-svg" viewBox="0 0 460 208" role="img" aria-label="Conjuntos numéricos: ${t} pertenece a ${dentro.join(', ')}">${s}</svg></div></div><div class="col-lg-5"><div class="tip-box h-100" style="--c:${K.r}"><b>${t}</b> pertenece a: ${dentro.map(c => `<b>${{ N: 'ℕ', Z: 'ℤ', Q: 'ℚ', I: '𝕀', R: 'ℝ' }[c]}</b>`).join(', ')}.<div class="small mt-1">${ex}</div><div class="small mt-2">ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ y 𝕀 ⊂ ℝ; ℚ y 𝕀 no tienen elementos en común.</div></div></div></div>`
        + `<div class="ax-vis mt-2"><svg class="ax-svg" viewBox="0 0 460 98" role="img" aria-label="Recta numérica con los siete números ordenados">${rl}</svg></div><div class="small mt-1"><b>Relación de orden:</b> ${ord}</div>`;
    } });

  /* ===================== U1 · Fracción, decimal y porcentaje ===================== */
  function barra(nu, de, c, rot) {
    const W = 460, w = 420 / de; let s = '';
    for (let i = 0; i < de; i++) s += `<rect class="ax-bar-g" style="--i:${i}" x="${20 + i * w}" y="20" width="${w - 3}" height="46" rx="5" fill="${i < nu ? col(c) : '#f1f5f9'}" stroke="${col(c)}"/>`;
    s += `<line x1="20" x2="440" y1="92" y2="92" stroke="#334155"/>` + [0, 1].map(v => `<text x="${20 + v * 420}" y="110" text-anchor="middle" font-size="12" fill="#334155">${v}</text>`).join('') + `<circle cx="${20 + nu / de * 420}" cy="92" r="6" fill="${K.r}"/><text x="${20 + nu / de * 420}" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="${K.r}">${rot}</text>`;
    return `<svg class="ax-svg" viewBox="0 0 ${W} 118" role="img" aria-label="Modelo de barra de ${nu}/${de}">${s}</svg>`;
  }
  P.conv = { tit: 'Fracción ⇄ decimal ⇄ porcentaje', enun: 'a) Expresa 7/8 como decimal y como porcentaje. b) Escribe 5/11 como decimal. c) Convierte el decimal periódico 0.363636… en fracción.',
    vis: k => k <= 2 ? barra(7, 8, 'a', '0.875') : k === 3 ? barra(5, 11, 'c', '0.45…') : barra(4, 11, 'd', '0.36…'),
    pasos: [
      ['c', 'a) Fracción a decimal', fd(`\\frac{${tc('a', '7')}}{${tc('b', '8')}} = ${tc('a', '7')} \\div ${tc('b', '8')} = ${tc('r', '0.875')}`) + nota('El decimal es finito porque el denominador 8 = 2³ solo tiene factores 2 (y 5).')],
      ['c', 'a) Decimal a porcentaje', fd(`0.875 \\times 100 = ${tc('r', '87.5\\%')}`)],
      ['c', 'b) Decimal periódico', fd(`\\frac{5}{11} = 5 \\div 11 = 0.454545\\ldots = ${tc('r', '0.\\overline{45}')}`) + nota('El 11 no es 2 ni 5: el residuo se repite y el decimal es periódico.')],
      ['f', 'c) Periódico a fracción', fd(`x = 0.\\overline{36} \\qquad ${tc('d', '100x')} = 36.\\overline{36}`) + fd(`${tc('d', '100x')} - x = 36.\\overline{36} - 0.\\overline{36} \\Rightarrow 99x = 36`)],
      ['c', 'Despejar y simplificar', fd(`x = \\frac{36}{99} = \\frac{36 \\div 9}{99 \\div 9} = ${tc('r', '\\frac{4}{11}')}`)],
      ['v', 'Comprobación', fd('4 \\div 11 = 0.363636\\ldots \\; \\checkmark')],
      ['r', 'Respuesta', ans('7/8 = 0.875 = 87.5 % · 5/11 = 0.4545… · 0.3636… = 4/11')]
    ] };

  /* ===================== U1 · Jerarquía de operaciones ===================== */
  const EXP = [
    `\\left(${tc('a', '\\frac{3}{4} - \\frac{1}{6}')}\\right) \\div \\frac{5}{12} + 2 ${tc('d', '(-3)^2')}`,
    `${tc('a', '\\frac{7}{12}')} \\div \\frac{5}{12} + 2 ${tc('d', '(-3)^2')}`,
    `${tc('b', '\\frac{7}{12} \\div \\frac{5}{12}')} + ${tc('b', '2 \\cdot')} ${tc('d', '9')}`,
    `${tc('c', '\\frac{7}{5} + 18')}`, `${tc('r', '\\frac{97}{5} = 19.4')}`];
  P.ops = { tit: 'Operaciones combinadas y jerarquía', enun: 'Calcula, respetando la jerarquía de las operaciones: (3/4 − 1/6) ÷ 5/12 + 2(−3)².',
    vis: k => `<div class="w-100"><div class="ax-ley mb-2"><span style="--c:${K.a}">1 paréntesis</span><span style="--c:${K.d}">2 potencias</span><span style="--c:${K.b}">3 × y ÷</span><span style="--c:${K.c}">4 + y −</span></div>${EXP.slice(0, Math.min(k, 5)).map((e, i) => fd((i ? '= ' : '') + e)).join('')}</div>`,
    pasos: [
      ['d', 'Orden de las operaciones', 'Primero los <b style="color:#1c7ed6">paréntesis</b>, luego las <b style="color:#7048e8">potencias</b>, después <b style="color:#e8590c">multiplicaciones y divisiones</b> (de izquierda a derecha) y al final <b style="color:#2f9e44">sumas y restas</b>.'],
      ['c', '1. Paréntesis (resta de fracciones)', fd(`\\frac{3}{4} - \\frac{1}{6} = \\frac{9}{12} - \\frac{2}{12} = ${tc('a', '\\frac{7}{12}')}`) + nota('mcm(4, 6) = 12.')],
      ['c', '2. Potencia', fd(`(-3)^2 = (-3)(-3) = ${tc('d', '9')}`) + nota('Con paréntesis, el signo también se eleva: (−3)² = 9, pero −3² = −9.')],
      ['c', '3. División y multiplicación', fd(`\\frac{7}{12} \\div \\frac{5}{12} = \\frac{7}{12} \\cdot \\frac{12}{5} = ${tc('b', '\\frac{7}{5}')} \\qquad 2 \\cdot 9 = ${tc('b', '18')}`)],
      ['c', '4. Suma', fd(`\\frac{7}{5} + 18 = \\frac{7}{5} + \\frac{90}{5} = ${tc('r', '\\frac{97}{5}')} = ${tc('r', '19.4')}`)],
      ['r', 'Respuesta', ans('(3/4 − 1/6) ÷ 5/12 + 2(−3)² = 97/5 = 19.4')]
    ] };

  /* ===================== U1 · Potencias ===================== */
  const LEYES = [['a^m \\cdot a^n = a^{m + n}', 'Producto'], ['\\frac{a^m}{a^n} = a^{m - n}', 'Cociente'], ['(a^m)^n = a^{mn}', 'Potencia de potencia'], ['a^{-n} = \\frac{1}{a^n}', 'Exponente negativo'], ['a^{m/n} = \\sqrt[n]{a^m}', 'Exponente fraccionario']];
  const USO = [[], [3], [4], [3, 4], [2, 1, 3], []];
  P.pot = { tit: 'Leyes de los exponentes', enun: 'Simplifica: a) 2⁻³ b) 8^(2/3) c) 27^(−1/3) d) (x³y⁻²)² / x⁴.',
    vis: k => `<div class="w-100">${LEYES.map((l, i) => `<div class="ax-ley-f${(USO[k - 1] || []).includes(i) ? ' on' : ''}" style="--c:${[K.a, K.b, K.c, K.d, K.e][i]}"><span class="ax-ln">${l[1]}</span>${fi(l[0])}</div>`).join('')}</div>`,
    pasos: [
      ['f', 'Las leyes', 'A la derecha están las cinco leyes; en cada paso se resalta la que se usa (a ≠ 0).'],
      ['c', 'a) Exponente negativo', fd(`2^{-3} = \\frac{1}{2^3} = ${tc('r', '\\frac{1}{8}')}`)],
      ['c', 'b) Exponente fraccionario', fd(`8^{2/3} = \\left(\\sqrt[3]{8}\\right)^2 = 2^2 = ${tc('r', '4')}`)],
      ['c', 'c) Negativo y fraccionario', fd(`27^{-1/3} = \\frac{1}{27^{1/3}} = \\frac{1}{\\sqrt[3]{27}} = ${tc('r', '\\frac{1}{3}')}`)],
      ['c', 'd) Varias leyes', fd(`\\frac{(x^3 y^{-2})^2}{x^4} = \\frac{x^6 y^{-4}}{x^4} = x^{6 - 4} y^{-4} = ${tc('r', '\\frac{x^2}{y^4}')}`)],
      ['r', 'Respuesta', ans('a) 1/8 · b) 4 · c) 1/3 · d) x²/y⁴')]
    ] };

  /* ===================== U2 · Función lineal (laboratorio) ===================== */
  lab('lin', { v: { a: 1.5, b: 2 }, ctl: [['a', 'pendiente a', -3, 3, .5, 'a'], ['b', 'ordenada b', -4, 4, 1, 'b']],
    extra: () => `<div class="d-flex flex-wrap gap-2 my-2">${chip('lin', 'b', 0, 'Hacer b = 0 (proporcional)')}</div>`,
    out: v => {
      const p = plano({ x0: -5, x1: 5, y0: -10, y1: 10, sty: 2 }), f = x => v.a * x + v.b;
      let s = p.curva(f, 'k', 3, -5, 5) + p.seg(1, f(1), 2, f(1), 'a', 3) + p.seg(2, f(1), 2, f(2), 'b', 3) + p.txt(1.5, f(1) - (v.a >= 0 ? .9 : -1.4), 'Δx = 1', 'a', 'middle') + p.txt(2.15, (f(1) + f(2)) / 2, 'Δy = ' + g(v.a), 'b') + p.punto(0, v.b, 'b', 'b = ' + g(v.b), 6, 14);
      const fil = [0, 1, 2, 3, 4].map(x => [x, hc('k', g(f(x))), x ? hc('b', g(f(x) - f(x - 1))) : '—', x ? g(f(x) / x) : '—']);
      const prop = v.b === 0;
      return `<div class="row g-3"><div class="col-lg-7"><div class="ax-vis">${p.svg(s, 'Gráfica de ' + linT(v.a, v.b))}</div></div><div class="col-lg-5">${fd(linT(v.a, v.b, 'a', 'b'))}${tabla(['x', 'y', 'Δy', 'y/x'], fil)}<div class="tip-box mt-2" style="--c:${prop ? K.c : K.b}">${prop ? `<b>Variación directamente proporcional:</b> y = kx con k = ${g(v.a)}. La razón y/x es constante y la recta pasa por el origen.` : `<b>Variación lineal no proporcional:</b> Δy es constante (${g(v.a)}), pero y/x cambia porque b ≠ 0.`}</div></div></div>`;
    } });
  P.plan = { tit: 'Modelo lineal: un plan de datos', enun: 'Un plan de celular (ficticio) cobra 50 pesos fijos al mes más 8 pesos por cada GB usado. Sea <b>x = GB usados</b> y <b>y = costo mensual (pesos)</b>. a) Modela la situación. b) ¿Cuánto se paga con 6 GB? c) ¿Cuántos GB se usaron si se pagaron 130 pesos? d) ¿Es una variación directamente proporcional?',
    vis: k => { const p = plano({ x0: 0, x1: 12, y0: 0, y1: 160, sty: 20, stx: 2, l: 34 }), f = x => 8 * x + 50; let s = p.curva(f, 'k', 3, 0, 12, 'ax-draw');
      if (k >= 2) [0, 1, 2, 3, 4].forEach(x => { s += p.punto(x, f(x), 'a'); });
      if (k >= 2) s += p.seg(1, 58, 2, 58, 'a', 3) + p.seg(2, 58, 2, 66, 'b', 3) + p.txt(2.2, 56, 'Δy = 8', 'b');
      if (k >= 4) s += p.seg(6, 0, 6, 98, 'c', 2, '4 3') + p.seg(0, 98, 6, 98, 'c', 2, '4 3') + p.punto(6, 98, 'r', '(6, 98)', -6, -8, 'end');
      if (k >= 5) s += p.seg(10, 0, 10, 130, 'd', 2, '4 3') + p.seg(0, 130, 10, 130, 'd', 2, '4 3') + p.punto(10, 130, 'r', '(10, 130)', -6, -8, 'end');
      return p.svg(s, 'Recta y = 8x + 50'); },
    pasos: [
      ['d', 'Variables', `${hc('a', 'x')} (GB) es la variable <b>independiente</b>; ${hc('b', 'y')} (costo) es la <b>dependiente</b>: depende de cuántos GB se usen.`],
      ['c', 'Tabla y razón de cambio', tabla(['x (GB)', '0', '1', '2', '3', '4'], [['y (pesos)', 50, 58, 66, 74, 82], ['Δy', '—', 8, 8, 8, 8]]) + nota('La razón de cambio Δy/Δx = 8 es constante: la variación es lineal.')],
      ['f', 'Modelo', fd(`y = ${tc('a', '8')}x + ${tc('b', '50')}`) + nota('a = 8 (pesos por GB, la pendiente) y b = 50 (cargo fijo, la ordenada al origen).')],
      ['c', 'b) Con 6 GB', fd(`y = 8(6) + 50 = ${tc('r', '98')}`)],
      ['c', 'c) Si se pagaron 130 pesos', fd(`8x + 50 = 130 \\Rightarrow 8x = 80 \\Rightarrow x = ${tc('r', '10')}`)],
      ['v', 'd) ¿Proporcional?', 'No: con 0 GB se pagan 50 pesos (b ≠ 0) y y/x no es constante (58/1 ≠ 66/2). Sería proporcional si no hubiera cargo fijo: y = 8x.'],
      ['r', 'Respuesta', ans('y = 8x + 50 · 6 GB → 98 pesos · 130 pesos → 10 GB · variación lineal, no proporcional.')]
    ] };

  /* ===================== U3 · Ecuación de primer grado ===================== */
  function balanza(iz, de, inc = 0) {
    const a = inc * 6, cx = 230; let s = `<polygon points="${cx - 26},190 ${cx + 26},190 ${cx},120" fill="#cbd5e1"/><g style="transform-origin:${cx}px 120px;transform:rotate(${a}deg);transition:transform .6s"><line x1="${cx - 170}" x2="${cx + 170}" y1="120" y2="120" stroke="#334155" stroke-width="5" stroke-linecap="round"/>`
      + [[cx - 150, iz, K.a], [cx + 150, de, K.b]].map(([x, t, c]) => `<line x1="${x}" x2="${x}" y1="120" y2="78" stroke="#64748b" stroke-width="2"/><rect x="${x - 72}" y="40" width="144" height="38" rx="10" fill="#fff" stroke="${c}" stroke-width="2.5"/><text x="${x}" y="65" text-anchor="middle" font-size="17" font-weight="800" fill="${c}">${t}</text>`).join('') + '</g>';
    return `<svg class="ax-svg" viewBox="0 0 460 200" role="img" aria-label="Balanza en equilibrio: ${iz} = ${de}">${s}</svg>`;
  }
  P.ec = { tit: 'Ecuación de primer grado con una incógnita', enun: '«El doble de un número, aumentado en 7, es igual a cinco veces el número menos 11.» Plantea la ecuación, resuélvela, compruébala e interprétala con las gráficas de cada lado.',
    vis: k => k <= 1 ? balanza('2x + 7', '5x − 11') : k === 2 ? balanza('7', '3x − 11') : k === 3 ? balanza('18', '3x') : k <= 5 ? balanza('6', 'x') : (() => {
      const p = plano({ x0: -1, x1: 9, y0: -12, y1: 36, sty: 6 }); return p.svg(p.curva(x => 2 * x + 7, 'a', 3) + p.curva(x => 5 * x - 11, 'b', 3) + p.seg(6, 0, 6, 19, 'r', 2, '4 3') + p.punto(6, 19, 'r', '(6, 19)', -8, -8, 'end') + p.txt(-0.6, 9.5, 'y = 2x + 7', 'a') + p.txt(7.2, 31, 'y = 5x − 11', 'b', 'end'), 'Las rectas y = 2x + 7 y y = 5x − 11 se cruzan en x = 6'); })(),
    pasos: [
      ['d', 'Lenguaje algebraico', `Sea x el número. «El doble aumentado en 7» → ${hc('a', '2x + 7')}; «cinco veces el número menos 11» → ${hc('b', '5x − 11')}.` + fd(`${tc('a', '2x + 7')} = ${tc('b', '5x - 11')}`)],
      ['c', 'Términos con x de un lado', 'Se resta 2x en ambos lados (la balanza sigue en equilibrio):' + fd('2x + 7 - 2x = 5x - 11 - 2x \\Rightarrow 7 = 3x - 11')],
      ['c', 'Constantes del otro lado', 'Se suma 11 en ambos lados:' + fd('7 + 11 = 3x \\Rightarrow 18 = 3x')],
      ['c', 'Despejar', 'Se divide entre 3 en ambos lados:' + fd(`x = \\frac{18}{3} = ${tc('r', '6')}`)],
      ['v', 'Comprobación', fd(`${tc('a', '2(6) + 7 = 19')} \\qquad ${tc('b', '5(6) - 11 = 19')} \\; \\checkmark`)],
      ['v', 'Interpretación gráfica', 'Cada lado es una función lineal: la ecuación pide el valor de x donde valen lo mismo, es decir, donde se cruzan y = 2x + 7 y y = 5x − 11: el punto (6, 19).'],
      ['r', 'Respuesta', ans('El número es 6.')]
    ] };

  /* ===================== U4 · Tipos de sistemas (laboratorio) ===================== */
  lab('sis', { v: { m1: 1, b1: 1, m2: -0.5, b2: 4 }, ctl: [['m1', 'm₁', -3, 3, .5, 'a'], ['b1', 'b₁', -5, 5, 1, 'a'], ['m2', 'm₂', -3, 3, .5, 'b'], ['b2', 'b₂', -5, 5, 1, 'b']],
    extra: () => `<div class="d-flex flex-wrap gap-2 my-2"><button type="button" class="ax-chipb" data-a="sisP" data-v="1,1,-0.5,4">Una solución</button><button type="button" class="ax-chipb" data-a="sisP" data-v="1,1,1,-3">Paralelas</button><button type="button" class="ax-chipb" data-a="sisP" data-v="1,1,1,1">La misma recta</button></div>`,
    out: v => {
      const p = plano({ x0: -6, x1: 6, y0: -8, y1: 8, sty: 2, stx: 2 }); let s = p.curva(x => v.m1 * x + v.b1, 'a', 3) + p.curva(x => v.m2 * x + v.b2, 'b', 3, -6, 6) ;
      let tipo, txt, c;
      if (v.m1 !== v.m2) { const x = (v.b2 - v.b1) / (v.m1 - v.m2), y = v.m1 * x + v.b1; s += p.punto(x, y, 'r', `(${g(x, 2)}, ${g(y, 2)})`); tipo = 'Consistente determinado'; c = K.c; txt = `Pendientes distintas: las rectas se cortan en un solo punto, la única solución x = ${g(x, 4)}, y = ${g(y, 4)}.`; }
      else if (v.b1 !== v.b2) { tipo = 'Inconsistente'; c = K.r; txt = 'Misma pendiente y distinta ordenada: rectas paralelas, no se cortan; el sistema no tiene solución.'; }
      else { tipo = 'Consistente indeterminado'; c = K.d; txt = 'Las dos ecuaciones son la misma recta (sistemas equivalentes): hay una infinidad de soluciones.'; }
      return `<div class="row g-3"><div class="col-lg-7"><div class="ax-vis">${p.svg(s, 'Dos rectas del sistema')}</div></div><div class="col-lg-5">${fd(tc('a', linT(v.m1, v.b1)))}${fd(tc('b', linT(v.m2, v.b2)))}<div class="tip-box mt-2" style="--c:${c}"><b>${tipo}.</b><div class="small mt-1">${txt}</div></div></div></div>`;
    } });
  ACT.sisP = el => { const [a, b, c, d] = el.dataset.v.split(',').map(Number), o = AX.LAB.sis; Object.assign(o.v, { m1: a, b1: b, m2: c, b2: d }); ['m1', 'b1', 'm2', 'b2'].forEach(k => { const i = document.querySelector(`input[data-l="sis"][data-k="${k}"]`); if (i) i.value = o.v[k]; }); AX.labOut('sis'); };

  /* ===================== U4 · Sistema 2×2 (métodos) ===================== */
  P.s2 = { tit: 'Sistema 2 × 2: tortas y jugos', enun: 'En la cooperativa (precios ficticios), 3 tortas y 2 jugos cuestan 130 pesos; 2 tortas y 4 jugos cuestan 140 pesos. ¿Cuánto cuesta cada torta y cada jugo? Resuélvelo por suma y resta y compruébalo con determinantes (Cramer).',
    vis: k => { const p = plano({ x0: 0, x1: 50, y0: 0, y1: 70, stx: 10, sty: 10 }); let s = p.curva(x => (130 - 3 * x) / 2, 'a', 3) + p.curva(x => (140 - 2 * x) / 4, 'b', 3) + p.txt(3, 62, '3x + 2y = 130', 'a') + p.txt(48, 26, '2x + 4y = 140', 'b', 'end');
      if (k >= 4) s += p.seg(30, 0, 30, 20, 'r', 2, '4 3') + p.seg(0, 20, 30, 20, 'r', 2, '4 3') + p.punto(30, 20, 'r', '(30, 20)', 8, -8); return p.svg(s, 'Método gráfico: las rectas se cortan en (30, 20)'); },
    pasos: [
      ['d', 'Variables y sistema', `Sea ${hc('a', 'x')} = precio de una torta y ${hc('b', 'y')} = precio de un jugo (pesos).` + fd('\\begin{cases} 3x + 2y = 130 \\\\ 2x + 4y = 140 \\end{cases}')],
      ['c', 'Suma y resta: igualar coeficientes de y', 'Se multiplica la primera ecuación por 2:' + fd(`6x + ${tc('b', '4y')} = 260 \\qquad 2x + ${tc('b', '4y')} = 140`)],
      ['c', 'Restar para eliminar y', fd(`(6x + 4y) - (2x + 4y) = 260 - 140 \\Rightarrow 4x = 120 \\Rightarrow ${tc('a', 'x = 30')}`)],
      ['c', 'Sustituir', fd(`3(30) + 2y = 130 \\Rightarrow 2y = 40 \\Rightarrow ${tc('b', 'y = 20')}`)],
      ['f', 'Comprobación con Cramer', `<div class="d-flex flex-wrap gap-3 justify-content-center my-2">${[['Δ', [[3, 2], [2, 4]], -1], ['Δx', [[130, 2], [140, 4]], 0], ['Δy', [[3, 130], [2, 140]], 1]].map(([n, m, cj]) => `<div class="text-center"><div class="small fw-bold mb-1">${n}</div><table class="ax-mat"><tbody>${m.map(r => `<tr>${r.map((v, j) => `<td style="color:${j === cj ? K.r : [K.a, K.b][j]}">${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('')}</div>` + fd('\\Delta = 3(4) - 2(2) = 8') + fd('\\Delta_x = 130(4) - 2(140) = 240 \\qquad \\Delta_y = 3(140) - 130(2) = 160') + fd(`x = \\frac{\\Delta_x}{\\Delta} = \\frac{240}{8} = ${tc('a', '30')} \\qquad y = \\frac{\\Delta_y}{\\Delta} = \\frac{160}{8} = ${tc('b', '20')}`)],
      ['v', 'Comprobación en la segunda ecuación', fd('2(30) + 4(20) = 60 + 80 = 140 \\; \\checkmark')],
      ['r', 'Respuesta', ans('Cada torta cuesta 30 pesos y cada jugo 20 pesos. Δ ≠ 0: sistema consistente determinado.')]
    ] };

  /* ===================== U4 · Sistema 3×3 ===================== */
  const MAT = [[1, 1, 1, 6], [2, -1, 1, 3], [1, 2, -1, 2]];
  function matriz(cj, nom) { return `<div class="text-center"><div class="small fw-bold mb-1">${nom}</div><table class="ax-mat"><tbody>${MAT.map(r => `<tr>${[0, 1, 2].map(j => { const v = j === cj ? r[3] : r[j]; return `<td style="color:${j === cj ? K.r : [K.a, K.b, K.c][j]}">${AX.sg(v)}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>`; }
  P.s3 = { tit: 'Sistema 3 × 3', enun: 'Resuelve por eliminación y comprueba con la regla de Cramer: x + y + z = 6; 2x − y + z = 3; x + 2y − z = 2.',
    vis: k => k <= 4 ? `<div class="w-100">${fd(`\\begin{cases} ${tc('a', 'x')} + ${tc('b', 'y')} + ${tc('c', 'z')} = 6 & (E_1) \\\\ 2${tc('a', 'x')} - ${tc('b', 'y')} + ${tc('c', 'z')} = 3 & (E_2) \\\\ ${tc('a', 'x')} + 2${tc('b', 'y')} - ${tc('c', 'z')} = 2 & (E_3) \\end{cases}`)}</div>`
      : `<div class="d-flex flex-wrap gap-3 justify-content-center">${matriz(-1, 'Δ = 7')}${matriz(0, 'Δx = 7')}${matriz(1, 'Δy = 14')}${matriz(2, 'Δz = 21')}</div>`,
    pasos: [
      ['d', 'Plan', 'Se eliminan variables combinando ecuaciones hasta quedar con una sola incógnita (método de suma y resta).'],
      ['c', 'Eliminar y', fd(`E_1 + E_2: \\; 3${tc('a', 'x')} + 2${tc('c', 'z')} = 9 \\quad (E_4)`) + fd(`2E_2 + E_3: \\; 5${tc('a', 'x')} + ${tc('c', 'z')} = 8 \\quad (E_5)`)],
      ['c', 'Resolver el sistema 2 × 2', 'De E₅: z = 8 − 5x. En E₄:' + fd(`3x + 2(8 - 5x) = 9 \\Rightarrow -7x = -7 \\Rightarrow ${tc('a', 'x = 1')}`) + fd(`${tc('c', 'z')} = 8 - 5(1) = ${tc('c', '3')}`)],
      ['c', 'Despejar y', fd(`${tc('b', 'y')} = 6 - x - z = 6 - 1 - 3 = ${tc('b', '2')}`)],
      ['f', 'Cramer: determinantes', fd('\\Delta = 1(1 - 2) - 1(-2 - 1) + 1(4 + 1) = -1 + 3 + 5 = 7') + 'Para Δx, Δy y Δz se cambia la columna de la variable por los términos independientes (en rojo en la figura).' + fd(`x = \\frac{7}{7} = ${tc('a', '1')} \\qquad y = \\frac{14}{7} = ${tc('b', '2')} \\qquad z = \\frac{21}{7} = ${tc('c', '3')}`)],
      ['v', 'Comprobación', fd('1 + 2 + 3 = 6 \\qquad 2 - 2 + 3 = 3 \\qquad 1 + 4 - 3 = 2 \\; \\checkmark')],
      ['r', 'Respuesta', ans('x = 1, y = 2, z = 3')]
    ] };

  /* ===================== Fórmulas y teoremas (modal y formulario) ===================== */
  MOTOR.manual = () => [
    { k: 'num', cat: 'u1', t: 'Conjuntos numéricos', c: '#1c7ed6', def: 'ℕ naturales, ℤ enteros, ℚ racionales (cocientes a/b de enteros, b ≠ 0), 𝕀 irracionales y ℝ reales.', thm: ['ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ; ℚ ∪ 𝕀 = ℝ y ℚ ∩ 𝕀 = ∅.', 'Todo racional tiene decimal finito o periódico; un irracional, infinito no periódico.'], f: ['ℚ = \\left\\{ \\frac{a}{b} : a, b \\in ℤ, \\; b \\ne 0 \\right\\}'], use: 'Para ordenar, ubica cada número en la recta: el de la derecha es mayor.', ex: () => '−3 < −1.25 < 2/3 < 3/4 < √2 < π < 5.' },
    { k: 'conv', cat: 'u1', t: 'Fracción, decimal y porcentaje', c: '#1c7ed6', def: 'Una fracción se convierte en decimal dividiendo; el porcentaje es el decimal por 100.', thm: ['a/b tiene decimal finito si b (simplificada) solo tiene factores 2 y 5.'], f: ['\\frac{a}{b} = a \\div b \\qquad p\\% = \\frac{p}{100}', 'x = 0.\\overline{36} \\Rightarrow 100x - x = 36'], use: 'Para un periódico, multiplica por 10ⁿ (n = cifras del periodo) y resta.', ex: () => '0.3636… = 36/99 = 4/11.' },
    { k: 'jer', cat: 'u1', t: 'Jerarquía de operaciones', c: '#1c7ed6', def: 'Orden en que se efectúan las operaciones de una expresión.', thm: ['Paréntesis → potencias y raíces → multiplicación y división → suma y resta (de izquierda a derecha en cada nivel).'], f: ['\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}', '\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}'], use: 'Usa el mcm de los denominadores para sumar fracciones.', ex: () => '(3/4 − 1/6) ÷ 5/12 + 2(−3)² = 97/5.' },
    { k: 'pot', cat: 'u1', t: 'Leyes de los exponentes', c: '#1c7ed6', def: 'Reglas para operar potencias de la misma base (a ≠ 0).', thm: ['a⁰ = 1.'], f: ['a^m a^n = a^{m + n} \\qquad \\frac{a^m}{a^n} = a^{m - n} \\qquad (a^m)^n = a^{mn}', 'a^{-n} = \\frac{1}{a^n} \\qquad a^{m/n} = \\sqrt[n]{a^m}'], use: 'Un exponente negativo «manda» la potencia al denominador.', ex: () => '8^(2/3) = 4; 27^(−1/3) = 1/3.' },
    { k: 'lin', cat: 'u2', t: 'Razón de cambio y función lineal', c: '#2f9e44', def: 'En y = ax + b, a es la pendiente (razón de cambio) y b la ordenada al origen.', thm: ['La razón de cambio de una función lineal es constante.', 'Variación directamente proporcional: y = kx (b = 0); y/x = k constante.'], f: ['a = \\frac{\\Delta y}{\\Delta x} = \\frac{y_2 - y_1}{x_2 - x_1}', 'y = ax + b \\qquad y = kx'], use: 'x es la variable independiente; y, la dependiente.', ex: () => 'Plan de datos: y = 8x + 50.' },
    { k: 'ec', cat: 'u3', t: 'Ecuación de primer grado', c: '#7048e8', def: 'Igualdad ax + b = cx + d con una incógnita de exponente 1.', thm: ['Propiedades de la igualdad: si se suma, resta, multiplica o divide (≠ 0) lo mismo en ambos lados, la igualdad se conserva.'], f: ['ax + b = c \\Rightarrow x = \\frac{c - b}{a}'], use: 'Agrupa términos con x de un lado y constantes del otro; comprueba al final.', ex: () => '2x + 7 = 5x − 11 → x = 6.' },
    { k: 'sis', cat: 'u4', t: 'Sistemas 2 × 2: tipos y métodos', c: '#c2255c', def: 'Dos ecuaciones lineales con dos incógnitas; la solución es el punto común de las rectas.', thm: ['Pendientes distintas: una solución (consistente determinado).', 'Misma pendiente, distinta ordenada: sin solución (inconsistente).', 'Misma recta: infinitas soluciones (indeterminado).'], f: ['\\Delta = a_1 b_2 - a_2 b_1 \\qquad x = \\frac{\\Delta_x}{\\Delta} \\qquad y = \\frac{\\Delta_y}{\\Delta}'], use: 'Métodos: gráfico, suma y resta, sustitución, igualación y determinantes (Cramer).', ex: () => '3x + 2y = 130, 2x + 4y = 140 → (30, 20).' },
    { k: 's3', cat: 'u4', t: 'Sistemas 3 × 3 y regla de Cramer', c: '#c2255c', def: 'Tres ecuaciones lineales con tres incógnitas.', thm: ['Si Δ ≠ 0 hay solución única.'], f: ['\\Delta = a_1(b_2 c_3 - b_3 c_2) - b_1(a_2 c_3 - a_3 c_2) + c_1(a_2 b_3 - a_3 b_2)', 'x = \\frac{\\Delta_x}{\\Delta} \\qquad y = \\frac{\\Delta_y}{\\Delta} \\qquad z = \\frac{\\Delta_z}{\\Delta}'], use: 'En Δx se sustituye la columna de x por los términos independientes (igual con y y z).', ex: () => 'Δ = 7, Δx = 7, Δy = 14, Δz = 21 → (1, 2, 3).' }
  ];
})();
