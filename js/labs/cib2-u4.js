/* LABORATORIOS · Cibernética y Computación II · Unidad 4 (4.1 a 4.7).
   Ventanas Swing simuladas (CIB.ventana), diagramas de secuencia, coordenadas, jerarquía de Swing, eventos y menús. */
(function () {
  'use strict';
  var X = window.MX, C = window.CIB, $ = X.$, $$ = X.$$, esc = X.esc, R = X.R;
  var banco = function (gens) { X.banco('#banco-ejercicios', gens, { color: '#7B3FA0' }); };
  var code = function (s) { return '<code>' + esc(s) + '</code>'; };
  var NS = 'http://www.w3.org/2000/svg';
  function clasif(pre, items, ops) { C.clasificar('#' + pre + '-lista', items, ops, '#' + pre + '-rev', '#' + pre + '-msg'); }
  function win(sel, titulo, cuerpo, op) { var b = typeof sel === 'string' ? $(sel) : sel; if (!b) return null; b.innerHTML = C.ventana(titulo, cuerpo, op || {}); return b; }
  function logger(sel) { var el = $(sel); return { add: function (s) { el.textContent += (el.textContent ? '\n' : '') + s; el.scrollTop = el.scrollHeight; }, set: function (s) { el.textContent = s; }, el: el }; }
  /* Conversión como Java: Double.parseDouble recorta espacios; Integer.parseInt no. */
  function parseDouble(s) { var t = String(s).trim(); if (t === '') throw new Error('NumberFormatException: empty String'); if (!/^[+-]?(NaN|Infinity|((\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)[fFdD]?)$/.test(t)) throw new Error('NumberFormatException: For input string: "' + s + '"'); return Number(t.replace(/[fFdD]$/, '')); }
  function parseInt(s) { s = String(s); if (!/^[+-]?\d+$/.test(s) || Math.abs(Number(s)) > 2147483648 || Number(s) > 2147483647) throw new Error('NumberFormatException: For input string: "' + s + '"'); return Number(s); }
  function cadena(box, L, titulo) {
    box.innerHTML = (titulo ? '<p class="cadena__tit">' + titulo + '</p>' : '') + '<ol class="cadena__l">' + L.map(function (x) { return '<li class="cadena__c cadena__c--' + x.est + '"><b>' + esc(x.c) + '</b><span>' + x.nota + '</span></li>'; }).join('<li class="cadena__f" aria-hidden="true">▲</li>') + '</ol>';
  }
  /* barra de menús simulada: spec [{n, items:[texto|'-']}] */
  function menuHTML(spec) { return spec.map(function (m, k) { return '<div class="jmenu"><button type="button" aria-haspopup="true" aria-expanded="false" data-mk="' + k + '">' + esc(m.n) + '</button><ul hidden>' + m.items.map(function (it) { return it === '-' ? '<li role="separator"><hr></li>' : '<li><button type="button" data-item="' + esc(it) + '" data-menu="' + esc(m.n) + '">' + esc(it) + '</button></li>'; }).join('') + '</ul></div>'; }).join(''); }
  function menuWire(box, onItem) {
    function cerrar() { $$('.jmenu>button', box).forEach(function (b) { b.setAttribute('aria-expanded', 'false'); b.nextElementSibling.hidden = true; }); }
    box.addEventListener('click', function (e) {
      var mb = e.target.closest('.jmenu>button'), it = e.target.closest('[data-item]');
      if (mb) { var abierto = mb.getAttribute('aria-expanded') === 'true'; cerrar(); if (!abierto) { mb.setAttribute('aria-expanded', 'true'); mb.nextElementSibling.hidden = false; var f = $('button', mb.nextElementSibling); if (f) f.focus(); } return; }
      if (it) { cerrar(); onItem(it.dataset.menu, it.dataset.item); }
    });
    box.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var ab = $('.jmenu>button[aria-expanded="true"]', box); cerrar(); if (ab) ab.focus(); } });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) cerrar(); });
  }

  /* ================= 4.1 ================= */
  C.pagina('CIB2-U4-T01', function () {
    /* Punto 86 · Laboratorio de figuras de Graphics (firmas de java.awt.Graphics, Java SE 21) */
    (function () {
      var COL = [['RED', 'Color.RED', '#FF0000'], ['BLUE', 'Color.BLUE', '#0000FF'], ['GREEN', 'Color.GREEN', '#00FF00'], ['ORANGE', 'Color.ORANGE', '#FFC800'], ['MAGENTA', 'Color.MAGENTA', '#FF00FF'], ['BLACK', 'Color.BLACK', '#000000']];
      var HEX = {}; COL.forEach(function (c) { HEX[c[0]] = c[2]; });
      var cC = { n: 'color', tipo: 's', v: 'RED', tipoJ: 'Color', ops: COL.map(function (c) { return [c[0], c[1]]; }), d: 'Argumento de <code>g.setColor(Color c)</code>: el color actual. Todas las figuras que se dibujen después usan este color, hasta el siguiente <code>setColor</code>. Constantes de <code>java.awt.Color</code> (por ejemplo, <code>Color.ORANGE</code> = RGB 255, 200, 0).' };
      var dX = function (q) { return 'Coordenada <b>x</b> de la esquina superior izquierda ' + q + ': píxeles desde el borde <b>izquierdo</b> del panel.'; };
      var dY = function (q) { return 'Coordenada <b>y</b> de la esquina superior izquierda ' + q + ': píxeles desde el borde <b>superior</b> del panel (en Swing, y crece hacia abajo).'; };
      var dW = 'Ancho en píxeles. El borde derecho queda en <code>x + width</code>.', dH = 'Alto en píxeles. El borde inferior queda en <code>y + height</code>.';
      var caja = function (q, w, h) { return [{ n: 'x', min: 0, max: 380, v: 60, tipoJ: 'int', d: dX(q) }, { n: 'y', min: 0, max: 240, v: 50, tipoJ: 'int', d: dY(q) }, { n: 'width', min: 0, max: 380, v: w, tipoJ: 'int', d: dW }, { n: 'height', min: 0, max: 240, v: h, tipoJ: 'int', d: dH }]; };
      var arcW = { n: 'arcWidth', min: 0, max: 200, v: 40, tipoJ: 'int', d: 'Diámetro <b>horizontal</b> del arco de cada esquina (no el radio). Con 0 la esquina queda recta.' };
      var arcH = { n: 'arcHeight', min: 0, max: 200, v: 40, tipoJ: 'int', d: 'Diámetro <b>vertical</b> del arco de cada esquina.' };
      var aS = { n: 'startAngle', min: -360, max: 360, v: 0, tipoJ: 'int', d: 'Ángulo inicial en <b>grados</b>. 0° está a la derecha (las 3 en punto); los ángulos positivos giran en sentido <b>antihorario</b>.' };
      var aA = { n: 'arcAngle', min: -360, max: 360, v: 90, tipoJ: 'int', d: 'Extensión del arco en grados, medida desde <code>startAngle</code>: positiva = antihorario, negativa = horario. Con 360 se dibuja el óvalo completo.' };
      var I = {
        drawLine: { t: 'drawLine: línea', args: [{ n: 'x1', min: 0, max: 400, v: 40, tipoJ: 'int', d: 'Coordenada x del <b>primer</b> extremo.' }, { n: 'y1', min: 0, max: 260, v: 40, tipoJ: 'int', d: 'Coordenada y del primer extremo (desde arriba).' }, { n: 'x2', min: 0, max: 400, v: 320, tipoJ: 'int', d: 'Coordenada x del <b>segundo</b> extremo.' }, { n: 'y2', min: 0, max: 260, v: 200, tipoJ: 'int', d: 'Coordenada y del segundo extremo.' }, cC], nota: 'Dibuja una línea entre (x1, y1) y (x2, y2) con el color actual.' },
        drawRect: { t: 'drawRect: rectángulo (contorno)', args: caja('del rectángulo', 200, 120).concat([cC]), nota: 'Solo el contorno. Los bordes izquierdo y derecho están en x y x + width, así que la figura ocupa width + 1 píxeles de ancho (y height + 1 de alto).' },
        fillRect: { t: 'fillRect: rectángulo relleno', args: caja('del rectángulo', 200, 120).concat([cC]), nota: 'Rellena un área de exactamente width × height píxeles.' },
        drawRoundRect: { t: 'drawRoundRect: rectángulo redondeado', args: caja('del rectángulo', 220, 130).concat([arcW, arcH, cC]), nota: 'Las esquinas son cuartos de un óvalo de arcWidth × arcHeight (el óvalo punteado).' },
        fillRoundRect: { t: 'fillRoundRect: redondeado relleno', args: caja('del rectángulo', 220, 130).concat([arcW, arcH, cC]), nota: 'Igual que drawRoundRect, pero relleno.' },
        drawOval: { t: 'drawOval: óvalo o círculo', args: caja('del rectángulo que encierra al óvalo', 200, 120).concat([cC]), nota: function (v) { return 'El óvalo queda inscrito en el rectángulo punteado.' + (v.width === v.height ? ' Como width = height, es un <b>círculo</b> de diámetro ' + v.width + '.' : ' Si width = height, es un círculo.'); } },
        fillOval: { t: 'fillOval: óvalo relleno', args: caja('del rectángulo que encierra al óvalo', 160, 160).concat([cC]), nota: 'Rellena el óvalo inscrito en el rectángulo x, y, width, height.' },
        drawArc: { t: 'drawArc: arco', args: caja('del rectángulo que encierra al óvalo', 200, 140).concat([aS, aA, cC]), nota: 'El arco es una parte del óvalo inscrito en el rectángulo punteado; la línea gris marca 0°.' },
        fillArc: { t: 'fillArc: sector (rebanada)', args: caja('del rectángulo que encierra al óvalo', 180, 180).concat([{ n: 'startAngle', min: -360, max: 360, v: 30, tipoJ: 'int', d: aS.d }, { n: 'arcAngle', min: -360, max: 360, v: 300, tipoJ: 'int', d: aA.d }, cC]), nota: 'Rellena el sector entre el centro y el arco (como una rebanada de pastel).' },
        drawString: { t: 'drawString: texto', args: [{ n: 'str', tipo: 't', v: 'Hola, Swing', max: 24, tipoJ: 'String', d: 'El texto que se dibuja, con la fuente y el color actuales.' }, { n: 'x', min: 0, max: 380, v: 60, tipoJ: 'int', d: 'Coordenada x donde empieza el <b>primer carácter</b>.' }, { n: 'y', min: 10, max: 260, v: 120, tipoJ: 'int', d: 'Coordenada y de la <b>línea base</b> (baseline): las letras quedan <b>encima</b> de ella; solo bajan las colas como la de la «g».' }, cC], nota: 'Atención: (x, y) no es la esquina superior izquierda del texto, sino el inicio de su línea base (línea punteada).' }
      };
      var orden = ['drawLine', 'drawRect', 'fillRect', 'drawRoundRect', 'fillRoundRect', 'drawOval', 'fillOval', 'drawArc', 'fillArc', 'drawString'];
      var items = {}; orden.forEach(function (k) { items[k] = I[k]; });
      var A = function (n, v) { return '<span class="lp-a" data-a="' + n + '">' + esc(String(v)) + '</span>'; };
      function pt(cx, cy, rx, ry, g) { var r = g * Math.PI / 180; return [cx + rx * Math.cos(r), cy - ry * Math.sin(r)]; }
      function arco(v, rel) {
        var cx = v.x + v.width / 2, cy = v.y + v.height / 2, rx = v.width / 2, ry = v.height / 2, a = Math.max(-360, Math.min(360, v.arcAngle));
        if (Math.abs(a) >= 360) return rel ? '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"/>' : '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="none"/>';
        if (!a) return '';
        var p = pt(cx, cy, rx, ry, v.startAngle), q = pt(cx, cy, rx, ry, v.startAngle + a), lg = Math.abs(a) > 180 ? 1 : 0, sw = a > 0 ? 0 : 1;
        return '<path d="' + (rel ? 'M' + cx + ' ' + cy + ' L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ' A' + rx + ' ' + ry + ' 0 ' + lg + ' ' + sw + ' ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + (rel ? ' Z' : '') + '"' + (rel ? '' : ' fill="none"') + '/>';
      }
      function dibujar(k, v, vista) {
        var c = HEX[v.color], o = '<svg class="gx-svg" data-c3d-el="60" data-c3d-az="-8" viewBox="-34 -26 446 300" role="img" aria-label="Panel de 400 × 260 píxeles con la figura de ' + k + '"><defs><pattern id="gx-rej" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#E2E8F0" stroke-width="1"/></pattern><marker id="gx-fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#64748b"/></marker></defs>';
        o += '<rect x="0" y="0" width="400" height="260" fill="#fff" stroke="#94A3B8"/><rect x="0" y="0" width="400" height="260" fill="url(#gx-rej)"/>';
        o += '<line x1="0" y1="-12" x2="80" y2="-12" class="gx-eje" marker-end="url(#gx-fl)"/><text x="86" y="-8" class="gx-et">x</text><line x1="-12" y1="0" x2="-12" y2="70" class="gx-eje" marker-end="url(#gx-fl)"/><text x="-16" y="84" class="gx-et">y</text><text x="-30" y="-14" class="gx-et">(0,0)</text>';
        var G = '', F = '', mk = function (x, y, a, et, abajo) { return '<g class="gx-g" data-a="' + a + '"><circle cx="' + x + '" cy="' + y + '" r="4.5" class="gx-p"/><text x="' + (x + 7) + '" y="' + (abajo ? y + 18 : y - 7) + '" class="gx-et gx-et--p">' + et + '</text></g>'; };
        var bb = function () { return '<rect class="gx-g gx-bb" data-a="width height" x="' + v.x + '" y="' + v.y + '" width="' + v.width + '" height="' + v.height + '"/><line class="gx-g gx-dim" data-a="width" x1="' + v.x + '" y1="' + (v.y + v.height + 12) + '" x2="' + (v.x + v.width) + '" y2="' + (v.y + v.height + 12) + '"/><text class="gx-et" x="' + (v.x + v.width / 2) + '" y="' + (v.y + v.height + 25) + '" text-anchor="middle">width = ' + v.width + '</text><line class="gx-g gx-dim" data-a="height" x1="' + (v.x - 10) + '" y1="' + v.y + '" x2="' + (v.x - 10) + '" y2="' + (v.y + v.height) + '"/>'; };
        if (k === 'drawLine') { F = '<line x1="' + v.x1 + '" y1="' + v.y1 + '" x2="' + v.x2 + '" y2="' + v.y2 + '" stroke="' + c + '" stroke-width="2"/>'; G = mk(v.x1, v.y1, 'x1 y1', '(x1, y1) = (' + v.x1 + ', ' + v.y1 + ')') + mk(v.x2, v.y2, 'x2 y2', '(x2, y2) = (' + v.x2 + ', ' + v.y2 + ')'); }
        else if (k === 'drawString') { F = '<text x="' + v.x + '" y="' + v.y + '" fill="' + c + '" class="gx-str">' + esc(v.str) + '</text>'; G = '<line class="gx-g gx-base" data-a="y" x1="0" y1="' + v.y + '" x2="400" y2="' + v.y + '"/><text class="gx-et" x="396" y="' + (v.y - 4) + '" text-anchor="end">línea base</text>' + mk(v.x, v.y, 'x y', '(x, y) = (' + v.x + ', ' + v.y + ')', true); }
        else {
          G = bb() + mk(v.x, v.y, 'x y', '(x, y) = (' + v.x + ', ' + v.y + ')');
          var fill = k.indexOf('fill') === 0, st = fill ? 'fill="' + c + '"' : 'fill="none" stroke="' + c + '" stroke-width="2"';
          if (/Rect$/.test(k) && !/Round/.test(k)) F = '<rect x="' + v.x + '" y="' + v.y + '" width="' + v.width + '" height="' + v.height + '" ' + st + '/>';
          else if (/RoundRect$/.test(k)) { F = '<rect x="' + v.x + '" y="' + v.y + '" width="' + v.width + '" height="' + v.height + '" rx="' + Math.min(v.arcWidth / 2, v.width / 2) + '" ry="' + Math.min(v.arcHeight / 2, v.height / 2) + '" ' + st + '/>'; G += '<ellipse class="gx-g gx-bb2" data-a="arcWidth arcHeight" cx="' + (v.x + v.arcWidth / 2) + '" cy="' + (v.y + v.arcHeight / 2) + '" rx="' + v.arcWidth / 2 + '" ry="' + v.arcHeight / 2 + '"/>'; }
          else if (/Oval$/.test(k)) F = '<ellipse cx="' + (v.x + v.width / 2) + '" cy="' + (v.y + v.height / 2) + '" rx="' + v.width / 2 + '" ry="' + v.height / 2 + '" ' + st + '/>';
          else {
            var cx = v.x + v.width / 2, cy = v.y + v.height / 2, p0 = pt(cx, cy, v.width / 2, v.height / 2, 0), ps = pt(cx, cy, v.width / 2, v.height / 2, v.startAngle);
            F = '<g ' + st + '>' + arco(v, fill) + '</g>';
            G += '<line class="gx-g gx-cero" data-a="startAngle" x1="' + cx + '" y1="' + cy + '" x2="' + (cx + v.width / 2 + 14) + '" y2="' + cy + '"/><text class="gx-et" x="' + (p0[0] + 16) + '" y="' + (cy + 4) + '">0°</text>' +
              '<line class="gx-g gx-ini" data-a="startAngle" x1="' + cx + '" y1="' + cy + '" x2="' + ps[0].toFixed(1) + '" y2="' + ps[1].toFixed(1) + '"/><g class="gx-g" data-a="arcAngle"><path class="gx-arcg" d="' + (function () { var vv = { x: cx - 22, y: cy - 22, width: 44, height: 44, startAngle: v.startAngle, arcAngle: v.arcAngle }; var s = arco(vv, false); var m = /d="([^"]+)"/.exec(s); return m ? m[1] : ''; })() + '" fill="none"/></g>';
          }
        }
        vista.innerHTML = o + F + G + '</svg>';
      }
      function codigo(k, v) {
        var it = I[k], L = it.args.filter(function (a) { return a.n !== 'color'; }).map(function (a) { return a.tipo === 't' ? '"' + A(a.n, v[a.n]) + '"' : A(a.n, v[a.n]); }).join(', ');
        return '<span class="tk-k">@Override</span>\n<span class="tk-k">protected void</span> paintComponent(Graphics g) {\n    <span class="tk-k">super</span>.paintComponent(g);   <span class="tk-c">// limpia el fondo del panel</span>\n    g.setColor(Color.' + A('color', v.color) + ');\n    g.' + k + '(' + L + ');\n}';
      }
      C.labParam('#gx-lab', { etiqueta: 'Figura (método de Graphics):', items: items, dibujar: dibujar, codigo: codigo });
    })();
    var aF = function (c) { return c * 9 / 5 + 32; };
    win('#vc-win', 'Conversor', '<div class="jfila"><span class="jlabel">°C:</span><input class="jtext" id="vc-c" value="25" style="width:7ch" aria-label="campo (JTextField)" inputmode="decimal"><button type="button" class="jbutton" id="vc-b">Convertir</button><span class="jlabel" id="vc-r">—</span></div>', { w: 380 });
    var lg = logger('#vc-log');
    $('#vc-b').addEventListener('click', function () {
      var s = $('#vc-c').value; lg.set('1. Usuario: clic en «Convertir» → el JButton crea un ActionEvent\n2. Se ejecuta la lambda registrada con addActionListener\n3. campo.getText() → "' + s + '"');
      try { var c = parseDouble(s), f = aF(c); lg.add('4. Double.parseDouble("' + s + '") → ' + C.jd(c)); lg.add('5. Conversor.aFahrenheit(' + C.jd(c) + ') → ' + C.jd(f) + '   (lógica)'); lg.add('6. resultado.setText("' + C.jd(f) + ' °F")   (presentación)'); $('#vc-r').textContent = C.jd(f) + ' °F'; }
      catch (x) { lg.add('4. Exception in thread "AWT-EventQueue-0" java.lang.' + x.message); lg.add('   La excepción no se atrapó: se imprime en la consola, la etiqueta no cambia y la ventana sigue abierta.'); }
    });
    lg.set('Ventana visible. Esperando eventos…');
    var PC = [{ id: 'u', n: 'Usuario', actor: true }, { id: 'p', n: 'ConversorConsola' }, { id: 'c', n: 'Conversor' }], PG = [{ id: 'u', n: 'Usuario', actor: true }, { id: 'v', n: 'VentanaConversor' }, { id: 'c', n: 'Conversor' }];
    X.ejemplo({
      raiz: '#ej-dos', id: 'CIB2-U4-T01-dos', propuesta: { t: 'con', c: '25' },
      validar: function (d) { return isFinite(parseFloat(d.c)) ? null : 'Escribe una temperatura.'; },
      preparar: function (d) {
        var c = parseFloat(d.c), f = aF(c), cs = String(d.c).trim(), M;
        if (d.t === 'con') M = [
          { de: 'p', a: 'u', t: 'print("Grados Celsius: ")', h: 'El programa toma la iniciativa: escribe la pregunta.' },
          { de: 'u', a: 'p', t: 'teclea ' + cs + ' + Enter', h: 'La persona responde; el programa estaba detenido esperando.' },
          { de: 'p', a: 'p', t: 'sc.nextDouble() → ' + C.jd(c), h: 'Scanner convierte el texto en double.' },
          { de: 'p', a: 'c', t: 'aFahrenheit(' + C.jd(c) + ')', h: 'Mensaje a la lógica.' },
          { de: 'c', a: 'p', t: C.jd(f), ret: 1, h: 'La lógica devuelve el resultado.' },
          { de: 'p', a: 'u', t: 'println("' + C.jd(f) + ' °F")', h: 'El programa escribe el resultado y termina.' }];
        else M = [
          { de: 'v', a: 'u', t: 'setVisible(true)', h: 'Se muestra la ventana; el programa no pregunta nada: espera eventos.' },
          { de: 'u', a: 'v', t: 'escribe ' + cs + ' en campo', h: 'La persona escribe cuando quiere (puede borrar, corregir…). Aún no hay cálculo.' },
          { de: 'u', a: 'v', t: 'clic en «Convertir»', h: 'Aquí la persona toma la iniciativa: el clic genera un ActionEvent.' },
          { de: 'v', a: 'v', t: 'campo.getText() → "' + cs + '"', h: 'El escuchador lee el campo: obtiene una cadena.' },
          { de: 'v', a: 'v', t: 'Double.parseDouble(…) → ' + C.jd(c), h: 'Conversión de cadena a double (paso que en consola hacía Scanner).' },
          { de: 'v', a: 'c', t: 'aFahrenheit(' + C.jd(c) + ')', h: 'Mismo mensaje a la misma lógica.' },
          { de: 'c', a: 'v', t: C.jd(f), ret: 1, h: 'Mismo resultado.' },
          { de: 'v', a: 'u', t: 'resultado.setText("' + C.jd(f) + ' °F")', ret: 1, h: 'La ventana sigue abierta esperando más eventos.' }];
        return { M: M, P: d.t === 'con' ? PC : PG };
      },
      resumen: function (r) { return r.M.length + ' mensajes · ' + (r.P === PC ? 'el <b>programa</b> dirige la secuencia' : 'la <b>persona usuaria</b> dispara la acción con un evento'); },
      pasos: function (r) { return r.M.map(function (m, k) { return [(k + 1) + '. ' + esc(m.t), m.h]; }); },
      dibujar: function (r, i, raiz) { C.secuencia($('#seq-dos', raiz), r.P, r.M, i); }
    });
    clasif('int', [
      ['<code>System.out.print("Grados Celsius: ")</code>', 'Usuario ⇄ principal'], ['<code>double c = sc.nextDouble();</code>', 'Usuario ⇄ principal'], ['<code>Conversor.aFahrenheit(c)</code>', 'Principal ⇄ lógica'], ['<code>campo.getText()</code>', 'Usuario ⇄ principal', 'Lee lo que la persona escribió en la ventana.'], ['<code>resultado.setText(t)</code>', 'Usuario ⇄ principal'], ['<code>calc.interpretar(imc)</code>', 'Principal ⇄ lógica']
    ], ['Usuario ⇄ principal', 'Principal ⇄ lógica']);
    var gN = function () { var n = R.int(1, 5), m = R.int(1, 3); return { enun: 'Un programa de consola pide ' + n + ' dato' + (n > 1 ? 's' : '') + ' (cada uno con su pregunta) y al final muestra ' + m + ' resultado' + (m > 1 ? 's' : '') + ' con <code>println</code>. ¿Cuántas instrucciones de interacción entre la persona usuaria y el programa principal tiene?', campos: [{ et: 'Instrucciones', v: 2 * n + m }], resp: [['Por dato', 'Una escritura (pregunta) + una lectura = 2 → ' + 2 * n], ['Resultados', m + ' escrituras'], ['Total', (2 * n) + ' + ' + m + ' = ' + (2 * n + m)]], tag: 'consola' }; };
    var gQ = C.preg([
      { p: 'En una interfaz de formulario, ¿quién decide cuándo se hace el cálculo?', ok: 'la persona usuaria, con un evento (clic)', no: ['el programa, en orden fijo', 'el sistema operativo', 'la clase de la lógica'], r: 'Programa dirigido por eventos.' },
      { p: 'En un diagrama de secuencia, los mensajes de retorno se dibujan…', ok: 'con línea punteada', no: ['con línea gruesa', 'en vertical', 'sin flecha'], r: 'Las llamadas van con línea continua.' },
      { p: 'En un diagrama de secuencia, el tiempo avanza…', ok: 'de arriba hacia abajo', no: ['de izquierda a derecha', 'de abajo hacia arriba', 'no se representa'], r: 'Los mensajes se numeran en orden.' },
      { p: 'Al pasar de consola a formulario, ¿qué clase NO cambia?', ok: 'la de la lógica (Conversor)', no: ['la principal', 'ninguna se conserva', 'todas cambian'], r: 'Solo cambia la presentación.' }
    ], 'interfaces');
    banco([gN, gQ]);
  });

  /* ================= 4.2 ================= */
  C.pagina('CIB2-U4-T02', function () {
    var OX = 50, OY = 40, PW = 400, PH = 260;
    function base(svg) {
      X.clear(svg); var el = X.el;
      el('rect', { x: OX, y: OY, width: PW, height: PH, fill: '#EEEEEE', stroke: '#8A8A8A', 'stroke-width': 1.5 }, svg);
      for (var gx = 0; gx <= PW; gx += 50) { el('line', { x1: OX + gx, x2: OX + gx, y1: OY, y2: OY + PH, stroke: '#D7D7D7' }, svg); el('text', { x: OX + gx, y: OY - 8, 'text-anchor': 'middle', class: 'mx-tick', text: gx }, svg); }
      for (var gy = 0; gy <= PH; gy += 50) { el('line', { x1: OX, x2: OX + PW, y1: OY + gy, y2: OY + gy, stroke: '#D7D7D7' }, svg); el('text', { x: OX - 8, y: OY + gy + 4, 'text-anchor': 'end', class: 'mx-tick', text: gy }, svg); }
      el('text', { x: OX + PW + 6, y: OY + 4, class: 'mx-lbl', text: 'x →' }, svg); el('text', { x: OX - 4, y: OY + PH + 22, 'text-anchor': 'middle', class: 'mx-lbl', text: 'y ↓' }, svg);
      el('circle', { cx: OX, cy: OY, r: 5, fill: '#C62828' }, svg);
    }
    X.ejemplo({
      raiz: '#ej-coord', id: 'CIB2-U4-T02-coord', propuesta: { x: '120', y: '80', w: '140', h: '40' },
      validar: function (d) { var v = ['x', 'y', 'w', 'h'].map(function (k) { return String(d[k]).trim(); }); if (!v.every(function (s) { return /^-?\d+$/.test(s); })) return 'Usa enteros (píxeles).'; if (+d.w <= 0 || +d.h <= 0) return 'Ancho y alto deben ser positivos.'; if (v.some(function (s) { return Math.abs(+s) > 600; })) return 'Usa valores entre −600 y 600.'; return null; },
      preparar: function (d) { var x = +d.x, y = +d.y, w = +d.w, h = +d.h, cabe = x >= 0 && y >= 0 && x + w <= PW && y + h <= PH; return { x: x, y: y, w: w, h: h, cabe: cabe }; },
      resumen: function (r) { return code('boton.setBounds(' + r.x + ', ' + r.y + ', ' + r.w + ', ' + r.h + ');') + ' · esquina inferior derecha (' + (r.x + r.w) + ', ' + (r.y + r.h) + ') · ' + (r.cabe ? 'cabe completo en el panel' : '<span class="text-danger">una parte queda fuera y no se ve</span>'); },
      pasos: function (r) { return [['Origen', '(0, 0) es la esquina superior izquierda del panel.'], ['x = ' + r.x, 'Se avanza ' + r.x + ' px hacia la ' + (r.x >= 0 ? 'derecha' : 'izquierda (negativo: fuera del panel)') + '.'], ['y = ' + r.y, 'Se avanza ' + r.y + ' px hacia ' + (r.y >= 0 ? 'abajo (y crece hacia abajo)' : 'arriba (negativo: fuera del panel)') + '.'], ['ancho = ' + r.w + ', alto = ' + r.h, 'El componente ocupa de x = ' + r.x + ' a ' + (r.x + r.w) + ' y de y = ' + r.y + ' a ' + (r.y + r.h) + '.'], ['¿Cabe?', r.cabe ? 'Sí: ' + (r.x + r.w) + ' ≤ 400 y ' + (r.y + r.h) + ' ≤ 260.' : 'No: el panel mide 400 × 260; con posicionamiento absoluto lo que sale se recorta.']]; },
      dibujar: function (r, i, raiz) {
        var svg = $('#coord-svg', raiz), el = X.el, k = i < 0 ? 9 : i; base(svg);
        if (k >= 1) { el('line', { x1: OX, y1: OY, x2: OX + r.x, y2: OY, stroke: '#1565C0', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, svg); el('text', { x: OX + r.x / 2, y: OY + 16, 'text-anchor': 'middle', class: 'mx-lbl', fill: '#1565C0', text: 'x = ' + r.x }, svg); }
        if (k >= 2) { el('line', { x1: OX + r.x, y1: OY, x2: OX + r.x, y2: OY + r.y, stroke: '#EF6C00', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, svg); el('text', { x: OX + r.x + 6, y: OY + r.y / 2, class: 'mx-lbl', fill: '#EF6C00', text: 'y = ' + r.y }, svg); el('circle', { cx: OX + r.x, cy: OY + r.y, r: 4, fill: '#334155' }, svg); }
        if (k >= 3) { el('rect', { x: OX + r.x, y: OY + r.y, width: r.w, height: r.h, rx: 4, fill: r.cabe ? 'rgba(123,63,160,.25)' : 'rgba(198,40,40,.18)', stroke: r.cabe ? '#7B3FA0' : '#C62828', 'stroke-width': 2 }, svg); el('text', { x: OX + r.x + r.w / 2, y: OY + r.y + r.h / 2 + 5, 'text-anchor': 'middle', class: 'mx-lbl', text: 'JButton' }, svg); }
        if (k >= 4 && !r.cabe) el('rect', { x: OX, y: OY, width: PW, height: PH, fill: 'none', stroke: '#C62828', 'stroke-width': 3 }, svg);
      }
    });
    var cs = $('#clic-svg'), pt = { x: 200, y: 130 }, n = 0;
    function pintaClic(marcar) { X.clear(cs); var el = X.el; el('rect', { x: 0, y: 0, width: 400, height: 260, fill: '#EEEEEE' }, cs); for (var g = 50; g < 400; g += 50) el('line', { x1: g, x2: g, y1: 0, y2: 260, stroke: '#DDD' }, cs); for (g = 50; g < 260; g += 50) el('line', { x1: 0, x2: 400, y1: g, y2: g, stroke: '#DDD' }, cs); el('text', { x: 4, y: 14, class: 'mx-tick', text: '(0, 0)' }, cs); el('line', { x1: pt.x - 8, x2: pt.x + 8, y1: pt.y, y2: pt.y, stroke: '#C62828', 'stroke-width': 2 }, cs); el('line', { x1: pt.x, x2: pt.x, y1: pt.y - 8, y2: pt.y + 8, stroke: '#C62828', 'stroke-width': 2 }, cs); if (marcar) { n++; $('#clic-out').innerHTML = 'Clic ' + n + ': ' + code('e.getX() = ' + pt.x) + ', ' + code('e.getY() = ' + pt.y) + (pt.y > 130 ? ' · mitad inferior: y grande' : ' · mitad superior: y pequeña'); } }
    cs.addEventListener('click', function (e) { var p = cs.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; var q = p.matrixTransform(cs.getScreenCTM().inverse()); pt = { x: Math.max(0, Math.min(399, Math.round(q.x))), y: Math.max(0, Math.min(259, Math.round(q.y))) }; pintaClic(true); });
    cs.addEventListener('keydown', function (e) { var d = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key]; if (d) { e.preventDefault(); pt = { x: Math.max(0, Math.min(399, pt.x + d[0])), y: Math.max(0, Math.min(259, pt.y + d[1])) }; pintaClic(false); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pintaClic(true); } });
    cs.setAttribute('aria-label', 'Panel de 400 por 260: haz clic o usa las flechas y Enter'); pintaClic(false);
    $('#conv-form').addEventListener('submit', function (e) {
      e.preventDefault(); var s = $('#conv-s').value, m = $('#conv-m').value, o = $('#conv-out');
      try { if (m === 'int') o.textContent = 'Integer.parseInt("' + s + '") → ' + parseInt(s) + '   (int)'; else if (m === 'double') o.textContent = 'Double.parseDouble("' + s + '") → ' + C.jd(parseDouble(s)) + '   (double)'; else o.textContent = 'Boolean.parseBoolean("' + s + '") → ' + (s.toLowerCase() === 'true') + '   (boolean; solo "true", sin importar mayúsculas, da true)'; }
      catch (x) { o.textContent = 'java.lang.' + x.message + '\n→ Atrápala con try { … } catch (NumberFormatException ex) { … }'; }
    });
    $('#conv-form').dispatchEvent(new Event('submit'));
    clasif('tipo', [['<code>campo.getText()</code>', 'String'], ['<code>casilla.isSelected()</code>', 'boolean'], ['<code>sc.nextInt()</code>', 'int'], ['<code>Double.parseDouble(s)</code>', 'double'], ['<code>area.getText()</code>', 'String'], ['<code>String.valueOf(3.5)</code>', 'String'], ['<code>Integer.parseInt(s)</code>', 'int'], ['<code>opcion.isSelected()</code>', 'boolean']], ['String', 'boolean', 'int', 'double']);
    var gC = function () { var a = R.int(2, 40), b = R.int(1, 9), tipo = R.pick(['suma', 'concat', 'mixto']), e, out, ex; if (tipo === 'suma') { e = 'Integer.parseInt("' + a + '") + ' + b; out = String(a + b); ex = 'parseInt da el int ' + a + '; luego suma aritmética.'; } else if (tipo === 'concat') { e = '"' + a + '" + ' + b; out = String(a) + b; ex = 'Cadena + número = concatenación.'; } else { e = 'String.valueOf(' + a + ' + ' + b + ') + 1'; out = String(a + b) + '1'; ex = 'Primero ' + a + ' + ' + b + ' = ' + (a + b) + ' (int), luego se convierte a cadena y se concatena 1.'; } return { enun: '¿Qué imprime <code>System.out.println(' + esc(e) + ');</code>?', campos: [{ et: 'Salida', texto: [out] }], resp: [['Regla', ex], ['Salida', code(out)]], tag: 'conversiones' }; };
    var gB = function () { var x = R.int(0, 30) * 10, y = R.int(0, 25) * 10, w = R.int(5, 20) * 10, h = R.int(2, 8) * 10, cabe = x + w <= 400 && y + h <= 260; return { enun: 'En un panel de 400 × 260 sin administrador de diseño: <code>c.setBounds(' + x + ', ' + y + ', ' + w + ', ' + h + ');</code> ¿Cuáles son las coordenadas de la esquina inferior derecha del componente?', campos: [{ et: 'x', v: x + w }, { et: 'y', v: y + h }], resp: [['Esquina', '(' + x + ' + ' + w + ', ' + y + ' + ' + h + ') = (' + (x + w) + ', ' + (y + h) + ')'], ['¿Cabe?', cabe ? 'Sí, completo.' : 'No: una parte queda fuera del panel.']], tag: 'coordenadas' }; };
    banco([gC, gB]);
  });

  /* ================= 4.3 ================= */
  C.pagina('CIB2-U4-T03', function () {
    var P = { Component: 'Object', Container: 'Component', Window: 'Container', Frame: 'Window', JFrame: 'Frame', JComponent: 'Container', JLabel: 'JComponent', JPanel: 'JComponent', JMenuBar: 'JComponent', JTextComponent: 'JComponent', JTextField: 'JTextComponent', JTextArea: 'JTextComponent', AbstractButton: 'JComponent', JButton: 'AbstractButton', JToggleButton: 'AbstractButton', JCheckBox: 'JToggleButton', JRadioButton: 'JToggleButton', JMenuItem: 'AbstractButton', JMenu: 'JMenuItem' };
    var PKG = { Object: 'java.lang', Component: 'java.awt', Container: 'java.awt', Window: 'java.awt', Frame: 'java.awt' };
    var MET = {
      Object: 'toString(), getClass(), equals(o)', Component: 'setBounds(x, y, w, h), setVisible(b), setBackground(c), setFont(f), addMouseListener(l)', Container: 'add(comp), setLayout(lm)', Window: 'pack(), setLocationRelativeTo(c), dispose()', Frame: 'setTitle(s), setResizable(b)', JFrame: 'setDefaultCloseOperation(op), setJMenuBar(barra), setContentPane(c)',
      JComponent: 'setToolTipText(s), setBorder(b), setOpaque(b)', JLabel: 'setText(s), setIcon(i), setHorizontalAlignment(a)', JPanel: 'contenedor ligero (sus métodos vienen de Container y JComponent)', JMenuBar: 'add(menu)', JTextComponent: 'getText(), setText(s), setEditable(b)', JTextField: 'setColumns(n), addActionListener(l) (Enter)', JTextArea: 'append(s), setLineWrap(b), setRows(n)',
      AbstractButton: 'setText(s), getText(), addActionListener(l), isSelected(), setSelected(b), addChangeListener(l), addItemListener(l)', JButton: 'botón de acción (casi todo lo hereda de AbstractButton)', JToggleButton: 'botón de dos estados: seleccionado o no', JCheckBox: 'casilla independiente', JRadioButton: 'opción exclusiva dentro de un ButtonGroup', JMenuItem: 'setAccelerator(atajo)', JMenu: 'add(elemento), addSeparator()'
    };
    var hijos = function (p) { return Object.keys(P).filter(function (c) { return P[c] === p; }); }, pos = {}, slot = 0;
    (function lay(c, d) { var hs = hijos(c); if (!hs.length) { pos[c] = { x: slot++, d: d }; return; } hs.forEach(function (h) { lay(h, d + 1); }); pos[c] = { x: (pos[hs[0]].x + pos[hs[hs.length - 1]].x) / 2, d: d }; })('Object', 0);
    C.uml($('#uml-swing'), Object.keys(pos).map(function (c) { return { nombre: c, x: 10 + pos[c].x * 132, y: 10 + pos[c].d * 78, atributos: [], metodos: [] }; }), Object.keys(P).map(function (c) { return { de: c, a: P[c], tipo: 'hereda' }; }));
    function chain(c) { var L = [c]; while (P[c]) { c = P[c]; L.push(c); } return L; }
    X.ejemplo({
      raiz: '#ej-swh', id: 'CIB2-U4-T03-swh', propuesta: { c: 'JButton' },
      preparar: function (d) { return { L: chain(d.c), c: d.c }; },
      resumen: function (r) { return code(r.c) + ' tiene ' + (r.L.length - 1) + ' ancestros: ' + r.L.slice(1).join(' → '); },
      pasos: function (r) { return r.L.map(function (c, k) { return [(k ? 'Superclase: ' : 'Clase: ') + c, '<span class="mx-nota">' + (PKG[c] || 'javax.swing') + '</span> · ' + esc(MET[c])]; }); },
      dibujar: function (r, i, raiz) { var n = i < 0 ? r.L.length : i + 1, L = r.L.slice(0, n).map(function (c, k) { return { c: (PKG[c] || 'javax.swing') + '.' + c, est: k === n - 1 && i >= 0 ? 'ok' : 'no', nota: esc(MET[c]) }; }); cadena($('.cadena', raiz), L.reverse(), 'Lo que tiene un ' + code(r.c) + ' (de arriba hacia abajo: de lo general a lo particular)'); }
    });
    clasif('inst', [['<code>new JButton() instanceof Container</code>', 'true', 'JComponent hereda de Container.'], ['<code>new JLabel() instanceof AbstractButton</code>', 'false'], ['<code>new JMenu() instanceof JMenuItem</code>', 'true'], ['<code>new JFrame() instanceof JComponent</code>', 'false', 'JFrame viene de Frame y Window (AWT).'], ['<code>new JCheckBox() instanceof JToggleButton</code>', 'true'], ['<code>new JTextArea() instanceof JTextComponent</code>', 'true']], ['true', 'false']);
    var gS = function () { var c = R.pick(Object.keys(P)), ok = P[c], otros = R.shuffle(Object.keys(P).concat(['Object']).filter(function (x) { return x !== ok && x !== c; })).slice(0, 3); return X.opcion('¿Cuál es la superclase directa de <code>' + c + '</code>?', code(ok), otros.map(code), [['Cadena', chain(c).join(' → ')]], { tag: 'jerarquía' }); };
    var gM = function () { var c = R.pick(['JButton', 'JTextField', 'JCheckBox', 'JFrame', 'JLabel', 'JMenu']), m = R.pick([['setBounds', 'Component'], ['add', 'Container'], ['addActionListener', 'AbstractButton'], ['getText', 'JTextComponent'], ['setTitle', 'Frame']]), L = chain(c), tiene = L.indexOf(m[1]) >= 0 || (m[0] === 'getText' && (L.indexOf('AbstractButton') >= 0 || c === 'JLabel')) || (m[0] === 'addActionListener' && c === 'JTextField'); return X.opcion('¿Tiene <code>' + c + '</code> el método <code>' + m[0] + '</code>?', tiene ? 'Sí' : 'No', [tiene ? 'No' : 'Sí'], [['Cadena', L.join(' → ')], ['Dónde se define', code(m[0]) + ' está en ' + m[1] + (m[0] === 'getText' ? ' (también en AbstractButton y JLabel)' : m[0] === 'addActionListener' ? ' (también en JTextField)' : '') + '.']], { tag: 'herencia' }); };
    banco([gS, gM]);
  });

  /* ================= 4.4 ================= */
  C.pagina('CIB2-U4-T04', function () {
    /* Punto 87 · Laboratorio de parámetros: JPanel, JLabel, JTextField y JTextArea en un contenedor sin layout (setLayout(null)) */
    (function () {
      if (!$('#cp-lab')) return;
      var COL = { WHITE: '#FFFFFF', LIGHT_GRAY: '#C0C0C0', CYAN: '#00FFFF', YELLOW: '#FFFF00', PINK: '#FFAFAF', ORANGE: '#FFC800', BLACK: '#000000', BLUE: '#0000FF', RED: '#FF0000', DARK_GRAY: '#404040' };
      var ops = function (L) { return L.map(function (c) { return [c, 'Color.' + c]; }); };
      var B = function (n, max, v, d) { return { n: n, min: 0, max: max, v: v, tipoJ: 'int', d: d }; };
      var bounds = function (w, h, x, y) { return [B('x', 380, x || 40, 'En <code>setBounds(x, y, width, height)</code>: distancia desde el borde <b>izquierdo</b> del contenedor hasta el componente.'), B('y', 240, y || 40, 'Distancia desde el borde <b>superior</b> del contenedor (y crece hacia abajo).'), B('width', 400, w, 'Ancho del componente en píxeles. Sin layout, si no se llama a <code>setBounds</code> el componente mide 0 × 0 y <b>no se ve</b>.'), B('height', 260, h, 'Alto del componente en píxeles.')]; };
      var tam = { n: 'size', min: 8, max: 36, v: 16, tipoJ: 'int', d: 'Tercer argumento de <code>new Font(nombre, estilo, tamaño)</code>: tamaño en puntos.' };
      var est = { n: 'style', tipo: 's', v: 'PLAIN', tipoJ: 'int', ops: [['PLAIN', 'Font.PLAIN'], ['BOLD', 'Font.BOLD'], ['ITALIC', 'Font.ITALIC']], d: 'Segundo argumento de <code>new Font</code>: <code>Font.PLAIN</code> (normal), <code>Font.BOLD</code> (negritas) o <code>Font.ITALIC</code> (cursiva).' };
      var ali = function (cls) { return { n: 'align', tipo: 's', v: 'LEFT', tipoJ: 'int', ops: [['LEFT', cls + '.LEFT'], ['CENTER', cls + '.CENTER'], ['RIGHT', cls + '.RIGHT']], d: 'Argumento de <code>setHorizontalAlignment(int)</code>: alinea el texto a la izquierda, al centro o a la derecha <b>dentro</b> de los límites del componente.' }; };
      var edi = { n: 'editable', tipo: 's', v: 'true', tipoJ: 'boolean', ops: [['true'], ['false']], d: '<code>setEditable(boolean)</code> (heredado de <code>JTextComponent</code>): con <code>false</code> el usuario puede leer y seleccionar, pero no escribir; el programa todavía puede usar <code>setText</code>.' };
      var I = {
        JPanel: { t: 'JPanel: subcontenedor', args: bounds(240, 150, 60, 50).concat([
          { n: 'bg', tipo: 's', v: 'CYAN', tipoJ: 'Color', ops: ops(['WHITE', 'LIGHT_GRAY', 'CYAN', 'YELLOW', 'PINK', 'ORANGE']), d: '<code>setBackground(Color)</code>: color de fondo. Un <code>JPanel</code> es opaco, así que el color se ve.' },
          { n: 'borde', tipo: 's', v: 'linea', tipoJ: 'Border', ops: [['ninguno', 'sin borde'], ['linea', 'BorderFactory.createLineBorder'], ['titulo', 'BorderFactory.createTitledBorder']], d: '<code>setBorder(Border)</code>: el borde se pide a <code>BorderFactory</code>. <code>createLineBorder(Color, int)</code> dibuja una línea del grosor indicado; <code>createTitledBorder(String)</code> agrega un título sobre el contorno.' },
          { n: 'grosor', min: 1, max: 10, v: 3, tipoJ: 'int', d: 'Segundo argumento de <code>createLineBorder(Color color, int thickness)</code>: grosor de la línea en píxeles (solo con el borde de línea).' },
          { n: 'titulo', tipo: 't', v: 'Datos', max: 20, tipoJ: 'String', d: 'Argumento de <code>createTitledBorder(String title)</code> (solo con el borde con título).' }]), nota: 'El panel se coloca dentro del contenedor gris de 400 × 260 con <code>setBounds</code>; los componentes que se agreguen al panel usan coordenadas relativas a <b>su</b> esquina.' },
        JLabel: { t: 'JLabel: etiqueta', args: [{ n: 'text', tipo: 't', v: 'Nombre:', max: 24, tipoJ: 'String', d: '<code>setText(String)</code>: el texto que muestra la etiqueta. El usuario no puede editarlo.' }].concat(bounds(200, 40, 40, 40), [tam, est,
          { n: 'fg', tipo: 's', v: 'BLUE', tipoJ: 'Color', ops: ops(['BLACK', 'BLUE', 'RED', 'DARK_GRAY']), d: '<code>setForeground(Color)</code>: color del texto.' }, ali('SwingConstants'),
          { n: 'opaque', tipo: 's', v: 'false', tipoJ: 'boolean', ops: [['false'], ['true']], d: '<code>setOpaque(boolean)</code>: un <code>JLabel</code> es <b>transparente</b> por omisión, por eso <code>setBackground(Color.YELLOW)</code> no se nota hasta llamar a <code>setOpaque(true)</code>.' }]), nota: 'El texto queda centrado verticalmente dentro de los límites; la alineación horizontal se elige con setHorizontalAlignment.' },
        JTextField: { t: 'JTextField: campo de una línea', args: [{ n: 'text', tipo: 't', v: '401', max: 24, tipoJ: 'String', d: '<code>setText(String)</code>: texto inicial del campo; <code>getText()</code> devuelve lo que haya escrito el usuario.' }].concat(bounds(160, 30, 40, 60), [ali('JTextField'), edi]), nota: 'Sin layout, el tamaño lo da setBounds: el número de columnas de new JTextField(columnas) solo sirve como tamaño preferido cuando hay un administrador de diseño.' },
        JTextArea: { t: 'JTextArea: texto multirrenglón', args: [{ n: 'text', tipo: 't', v: 'Este curso me gustó porque aprendí a programar ventanas', max: 80, tipoJ: 'String', d: '<code>setText(String)</code>: el contenido completo; <code>append(String)</code> agregaría al final.' }].concat(bounds(200, 90, 40, 40), [
          { n: 'lineWrap', tipo: 's', v: 'true', tipoJ: 'boolean', ops: [['true'], ['false']], d: '<code>setLineWrap(boolean)</code>: con <code>true</code> los renglones largos continúan abajo; con <code>false</code> (por omisión) el texto sigue a la derecha y se corta.' },
          { n: 'wrapStyleWord', tipo: 's', v: 'true', tipoJ: 'boolean', ops: [['true'], ['false']], d: '<code>setWrapStyleWord(boolean)</code>: con <code>true</code> el renglón se parte entre <b>palabras</b>; con <code>false</code>, en cualquier carácter. Solo influye si lineWrap es true.' }, edi]), nota: 'JTextArea no tiene barra de desplazamiento propia: para textos largos se coloca dentro de un JScrollPane.' }
      };
      var A = function (n, v) { return '<span class="lp-a" data-a="' + n + '">' + esc(String(v)) + '</span>'; };
      var Q = function (n, v) { return '"' + A(n, v) + '"'; };
      function codigo(k, v) {
        var L = ['contenedor.setLayout(<span class="tk-k">null</span>);   <span class="tk-c">// sin layout: se usa setBounds</span>'], b = 'setBounds(' + A('x', v.x) + ', ' + A('y', v.y) + ', ' + A('width', v.width) + ', ' + A('height', v.height) + ');';
        if (k === 'JPanel') { L.push('JPanel panel = <span class="tk-k">new</span> JPanel(<span class="tk-k">null</span>);', 'panel.' + b, 'panel.setBackground(Color.' + A('bg', v.bg) + ');'); if (v.borde === 'linea') L.push('panel.setBorder(BorderFactory.createLineBorder(Color.BLACK, ' + A('grosor', v.grosor) + '));'); else if (v.borde === 'titulo') L.push('panel.setBorder(BorderFactory.createTitledBorder(' + Q('titulo', v.titulo) + '));'); else L.push('<span class="tk-c">// sin setBorder: el panel no tiene borde</span>'); L.push('contenedor.add(panel);'); }
        if (k === 'JLabel') { L.push('JLabel etiqueta = <span class="tk-k">new</span> JLabel(' + Q('text', v.text) + ');', 'etiqueta.' + b, 'etiqueta.setFont(<span class="tk-k">new</span> Font("SansSerif", Font.' + A('style', v.style) + ', ' + A('size', v.size) + '));', 'etiqueta.setForeground(Color.' + A('fg', v.fg) + ');', 'etiqueta.setHorizontalAlignment(SwingConstants.' + A('align', v.align) + ');', 'etiqueta.setBackground(Color.YELLOW);', 'etiqueta.setOpaque(' + A('opaque', v.opaque) + ');', 'contenedor.add(etiqueta);'); }
        if (k === 'JTextField') L.push('JTextField campo = <span class="tk-k">new</span> JTextField();', 'campo.setText(' + Q('text', v.text) + ');', 'campo.' + b, 'campo.setHorizontalAlignment(JTextField.' + A('align', v.align) + ');', 'campo.setEditable(' + A('editable', v.editable) + ');', 'contenedor.add(campo);');
        if (k === 'JTextArea') L.push('JTextArea area = <span class="tk-k">new</span> JTextArea();', 'area.setText(' + Q('text', v.text) + ');', 'area.' + b, 'area.setLineWrap(' + A('lineWrap', v.lineWrap) + ');', 'area.setWrapStyleWord(' + A('wrapStyleWord', v.wrapStyleWord) + ');', 'area.setEditable(' + A('editable', v.editable) + ');', 'contenedor.add(area);');
        return L.join('\n');
      }
      function dibujar(k, v, vista) {
        var o = '<svg class="gx-svg" data-c3d-el="60" data-c3d-az="-8" viewBox="-34 -26 446 300" role="img" aria-label="Contenedor de 400 × 260 con el componente ' + k + '"><defs><marker id="cp-fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#64748b"/></marker></defs>';
        o += '<rect x="0" y="0" width="400" height="260" fill="#EEEEEE" stroke="#8A8A8A"/><line x1="0" y1="-12" x2="80" y2="-12" class="gx-eje" marker-end="url(#cp-fl)"/><text x="86" y="-8" class="gx-et">x</text><line x1="-12" y1="0" x2="-12" y2="70" class="gx-eje" marker-end="url(#cp-fl)"/><text x="-16" y="84" class="gx-et">y</text><text x="-30" y="-14" class="gx-et">(0,0)</text>';
        var st = 'position:absolute;inset:0;box-sizing:border-box;overflow:hidden;font-family:Dialog,\'Segoe UI\',Arial,sans-serif;', h = '';
        if (k === 'JPanel') {
          var bd = v.borde === 'linea' ? 'border:' + v.grosor + 'px solid #000;' : v.borde === 'titulo' ? 'border:2px groove #B8B8B8;' : '';
          h = '<div class="cp-c" data-a="bg" style="' + st + 'background:' + COL[v.bg] + ';' + (v.borde === 'titulo' ? 'inset:8px 0 0 0;' : '') + bd + '"></div>' + (v.borde === 'titulo' ? '<span class="cp-tit" data-a="titulo" style="position:absolute;left:8px;top:0;padding:0 3px;font:12px Dialog,\'Segoe UI\',sans-serif;color:#333;background:' + COL[v.bg] + '">' + esc(v.titulo) + '</span>' : '');
        }
        if (k === 'JLabel') h = '<div class="cp-c" style="' + st + 'display:flex;align-items:center;justify-content:' + { LEFT: 'flex-start', CENTER: 'center', RIGHT: 'flex-end' }[v.align] + ';white-space:nowrap;color:' + COL[v.fg] + ';font-size:' + v.size + 'px;font-weight:' + (v.style === 'BOLD' ? 700 : 400) + ';font-style:' + (v.style === 'ITALIC' ? 'italic' : 'normal') + ';' + (v.opaque === 'true' ? 'background:#FFFF00;' : '') + '">' + esc(v.text) + '</div>';
        if (k === 'JTextField') h = '<div class="cp-c" style="' + st + 'display:flex;align-items:center;padding:0 4px;white-space:nowrap;justify-content:' + { LEFT: 'flex-start', CENTER: 'center', RIGHT: 'flex-end' }[v.align] + ';font-size:13px;color:#000;border:1px solid #7A8A99;background:' + (v.editable === 'true' ? '#fff' : '#EEEEEE') + ';">' + esc(v.text) + (v.editable === 'true' ? '<span class="cp-cur" aria-hidden="true"></span>' : '') + '</div>';
        if (k === 'JTextArea') h = '<div class="cp-c" style="' + st + 'padding:2px;font-size:13px;line-height:1.3;color:#000;background:#fff;white-space:' + (v.lineWrap === 'true' ? 'pre-wrap' : 'pre') + ';' + (v.lineWrap === 'true' && v.wrapStyleWord === 'false' ? 'word-break:break-all;' : 'overflow-wrap:break-word;') + '">' + esc(v.text) + '</div>';
        o += '<foreignObject x="' + v.x + '" y="' + v.y + '" width="' + Math.max(0, v.width) + '" height="' + Math.max(0, v.height) + '"><div xmlns="http://www.w3.org/1999/xhtml" style="position:relative;width:100%;height:100%">' + h + '</div></foreignObject>';
        var fuera = v.x + v.width > 400 || v.y + v.height > 260;
        o += '<rect class="gx-g gx-bb" data-a="width height" x="' + v.x + '" y="' + v.y + '" width="' + v.width + '" height="' + v.height + '"/><g class="gx-g" data-a="x y"><circle cx="' + v.x + '" cy="' + v.y + '" r="4.5" class="gx-p"/><text x="' + (v.x + 6) + '" y="' + (v.y - 7) + '" class="gx-et gx-et--p">(' + v.x + ', ' + v.y + ')</text></g>' +
          '<text class="gx-et" x="' + (v.x + v.width / 2) + '" y="' + Math.min(272, v.y + v.height + 13) + '" text-anchor="middle">' + v.width + ' × ' + v.height + '</text>' + (fuera ? '<text class="gx-et cp-fuera" x="200" y="272" text-anchor="middle">Una parte queda fuera del contenedor: no se ve</text>' : '');
        vista.innerHTML = o + '</svg>';
      }
      C.labParam('#cp-lab', { etiqueta: 'Componente:', items: I, dibujar: dibujar, codigo: codigo });
    })();
    var PW = 400;
    function absHTML(L, PH) { return '<div class="jabs-panel" style="aspect-ratio:' + PW + '/' + PH + '">' + L.map(function (c) { var st = 'left:' + (c.x / PW * 100) + '%;top:' + (c.y / PH * 100) + '%;width:' + (c.w / PW * 100) + '%;height:' + (c.h / PH * 100) + '%'; return c.t === 'JLabel' ? '<span class="jlabel jabs" style="' + st + '">' + esc(c.s) + '</span>' : c.t === 'JTextField' ? '<input class="jtext jabs" style="' + st + '" value="' + esc(c.s) + '" aria-label="JTextField (vista previa)" readonly tabindex="-1">' : '<textarea class="jtext jabs" style="' + st + '" aria-label="JTextArea (vista previa)" readonly tabindex="-1">' + esc(c.s) + '</textarea>'; }).join('') + '</div>'; }
    win('#fd-win', 'Datos del alumno', absHTML([{ t: 'JLabel', x: 20, y: 20, w: 100, h: 25, s: 'Nombre:' }, { t: 'JTextField', x: 130, y: 20, w: 220, h: 25, s: '' }, { t: 'JLabel', x: 20, y: 60, w: 100, h: 25, s: 'Comentarios:' }, { t: 'JTextArea', x: 130, y: 60, w: 220, h: 100, s: 'Escribe aquí...' }], 190), { w: 400, abs: true });
    function leer(s) { var L = [], err = null; String(s || '').split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean).forEach(function (l) { if (err) return; var m = l.match(/^(JLabel|JTextField|JTextArea)\s+(-?\d+)\s+(-?\d+)\s+(\d+)\s+(\d+)\s*(.*)$/); if (!m) { err = 'Renglón no válido: «' + l + '». Forma: Tipo x y ancho alto texto'; return; } L.push({ t: m[1], x: +m[2], y: +m[3], w: +m[4], h: +m[5], s: m[6] }); }); return { L: L, err: err }; }
    var VAR = { JLabel: 'et', JTextField: 'txt', JTextArea: 'area' };
    X.ejemplo({
      raiz: '#ej-form', id: 'CIB2-U4-T04-form', propuesta: { spec: 'JLabel 20 20 100 25 Nombre:\nJTextField 130 20 220 25\nJLabel 20 60 100 25 Comentarios:\nJTextArea 130 60 220 100 Escribe aquí...' },
      validar: function (d) { var r = leer(d.spec); if (r.err) return r.err; if (!r.L.length) return 'Escribe al menos un componente.'; if (r.L.length > 10) return 'Máximo 10 componentes.'; if (r.L.some(function (c) { return !c.w || !c.h; })) return 'Ancho y alto deben ser mayores que 0.'; return null; },
      preparar: function (d) { var r = leer(d.spec), cnt = {}; r.L.forEach(function (c) { cnt[c.t] = (cnt[c.t] || 0) + 1; c.v = VAR[c.t] + cnt[c.t]; c.fuera = c.x < 0 || c.y < 0 || c.x + c.w > PW || c.y + c.h > 260; c.code = c.t + ' ' + c.v + ' = new ' + c.t + '(' + (c.s || c.t !== 'JTextField' ? '"' + c.s + '"' : '') + ');\n' + c.v + '.setBounds(' + c.x + ', ' + c.y + ', ' + c.w + ', ' + c.h + ');\npanel.add(' + c.v + ');'; }); return r; },
      resumen: function (r) { var f = r.L.filter(function (c) { return c.fuera; }).length; return r.L.length + ' componentes' + (f ? ' · <span class="text-danger">' + f + ' fuera del panel de 400 × 260</span>' : ' dentro del panel'); },
      pasos: function (r) { return [['Contenedor', code('JPanel panel = new JPanel(null);') + ' sin administrador de diseño: cada componente necesita setBounds.']].concat(r.L.map(function (c) { return [c.t + ' ' + c.v, '<pre class="mini-pre">' + esc(c.code) + '</pre>' + (c.fuera ? '<span class="text-danger">Se sale del panel: la parte exterior no se verá.</span>' : '')]; })).concat([['Ventana', code('setContentPane(panel); setVisible(true);')]]); },
      dibujar: function (r, i, raiz) { var n = i < 0 ? r.L.length : Math.max(0, Math.min(r.L.length, i)); $('#form-code', raiz).textContent = 'JPanel panel = new JPanel(null);\n\n' + r.L.slice(0, n).map(function (c) { return c.code; }).join('\n\n') + (n === r.L.length ? '\n\nsetContentPane(panel);\nsetSize(400, 300);\nsetVisible(true);' : ''); win($('#form-win', raiz), 'Mi formulario', absHTML(r.L.slice(0, n), 260), { w: 400, abs: true }); }
    });
    var ta = $('#ta-area'), lg = logger('#ta-log');
    $$('[data-ta]').forEach(function (b) { b.addEventListener('click', function () { var t = $('#ta-t').value, k = b.dataset.ta; if (k === 'set') { ta.value = t; lg.add('area.setText("' + t + '");  // reemplaza todo'); } else if (k === 'append') { ta.value += t; lg.add('area.append("' + t + '");  // agrega al final'); } else if (k === 'nl') { ta.value += '\n'; lg.add('area.append("\\n");  // salto de renglón'); } else lg.add('area.getText() → "' + ta.value.replace(/\n/g, '\\n') + '"  (' + ta.value.length + ' caracteres)'); }); });
    var gS = function () { var a = [R.int(0, 20) * 10, R.int(0, 15) * 10, R.int(5, 15) * 10, R.int(2, 6) * 10], b = [R.int(0, 20) * 10, R.int(0, 15) * 10, R.int(5, 15) * 10, R.int(2, 6) * 10], tr = a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3]; return X.opcion('Con <code>a.setBounds(' + a.join(', ') + ')</code> y <code>b.setBounds(' + b.join(', ') + ')</code>, ¿se enciman los componentes?', tr ? 'Sí' : 'No', [tr ? 'No' : 'Sí'], [['a ocupa', 'x de ' + a[0] + ' a ' + (a[0] + a[2]) + ', y de ' + a[1] + ' a ' + (a[1] + a[3])], ['b ocupa', 'x de ' + b[0] + ' a ' + (b[0] + b[2]) + ', y de ' + b[1] + ' a ' + (b[1] + b[3])], ['Regla', 'Se enciman si sus intervalos se cruzan en x <b>y</b> en y.']], { tag: 'coordenadas' }); };
    var gQ = C.preg([
      { p: '¿Qué componente sirve para que el usuario escriba varios renglones?', ok: '<code>JTextArea</code>', no: ['<code>JTextField</code>', '<code>JLabel</code>', '<code>JPanel</code>'], r: 'JTextField es de un renglón.' },
      { p: '¿Qué administrador de diseño usa un JPanel por omisión?', ok: '<code>FlowLayout</code>', no: ['<code>BorderLayout</code>', 'ninguno (null)', '<code>GridLayout</code>'], r: 'El panel de contenido de JFrame usa BorderLayout.' },
      { p: '<code>area.append("x")</code>…', ok: 'agrega x al final del texto', no: ['reemplaza todo el texto', 'borra el área', 'devuelve el texto'], r: 'setText reemplaza.' },
      { p: 'Para que el programa cambie lo que muestra una etiqueta se usa…', ok: '<code>etiqueta.setText(…)</code>', no: ['<code>etiqueta.getText()</code>', '<code>etiqueta.append(…)</code>', '<code>System.out.println(…)</code>'], r: 'JLabel no se edita por el usuario.' },
      { p: '¿Qué hace <code>setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE)</code>?', ok: 'termina el programa al cerrar la ventana', no: ['oculta el botón de cerrar', 'minimiza la ventana', 'nada'], r: 'Por omisión solo se oculta la ventana.' }
    ], 'componentes');
    banco([gS, gQ]);
  });

  /* ================= 4.5 ================= */
  C.pagina('CIB2-U4-T05', function () {
    /* Punto 88 · Eventos en tiempo real: nombre del evento en Java, su escuchador, su equivalente conocido,
       popover con lo que hizo la persona usuaria y el código del listener generado */
    (function () {
      var raiz = $('#ev-lab'); if (!raiz) return;
      var cuerpo = '<div class="jfila"><button type="button" class="jbutton ev-t" id="ev-btn" data-comp="boton" aria-label="JButton Aceptar">Aceptar</button><label class="jlabel" for="ev-txt">Nombre:</label><input class="jtext ev-t" id="ev-txt" data-comp="campo" style="width:12ch" autocomplete="off" spellcheck="false" aria-label="JTextField nombre"></div>' +
        '<div class="jfila"><label class="jlabel ev-chk"><input type="checkbox" class="ev-t" id="ev-chk" data-comp="casilla"> Acepto</label><label class="jlabel" for="ev-cmb">Grupo:</label><select class="jtext ev-t ev-cmb" id="ev-cmb" data-comp="combo"><option>401</option><option>402</option><option>403</option></select></div>' +
        '<div class="ev-panel ev-t" id="ev-pan" data-comp="panel" tabindex="0" role="application" aria-label="JPanel: mueve el cursor o arrastra aquí">JPanel · mueve o arrastra el cursor aquí</div>';
      raiz.insertAdjacentHTML('beforeend', '<div class="ev-dos"><div class="ev-win"><div id="ev-vent"></div><span class="ev-pop" role="status" hidden></span></div><div class="ev-info"><div class="ev-card" aria-live="polite"><p class="ev-vacio">Interactúa con la ventana: pasa el cursor, haz clic, escribe, cambia de campo…</p></div>' +
        '<label class="ev-mov"><input type="checkbox" id="ev-mov"> Registrar <code>mouseMoved</code> / <code>mouseDragged</code> en el JPanel</label><ol class="ev-log" aria-label="Últimos eventos"></ol></div></div><div class="lp__codw"><span class="lp__codt">Escuchador del último evento</span><pre class="lp__cod ev-cod"></pre></div>');
      win('#ev-vent', 'Eventos en vivo', cuerpo, { w: 440 });
      var card = $('.ev-card', raiz), pop = $('.ev-pop', raiz), log = $('.ev-log', raiz), cod = $('.ev-cod', raiz), cont = $('.ev-win', raiz), tPop = null, n = 0;
      /* interfaz, clase del evento, adaptador y equivalente web */
      var IF = { Mouse: ['MouseListener', 'MouseEvent', 'MouseAdapter'], Motion: ['MouseMotionListener', 'MouseEvent', 'MouseMotionAdapter'], Key: ['KeyListener', 'KeyEvent', 'KeyAdapter'], Focus: ['FocusListener', 'FocusEvent', 'FocusAdapter'], Action: ['ActionListener', 'ActionEvent'], Item: ['ItemListener', 'ItemEvent'], Doc: ['DocumentListener', 'DocumentEvent'] };
      var WEB = { mouseEntered: 'mouseenter (onmouseover)', mouseExited: 'mouseleave (onmouseout)', mousePressed: 'mousedown', mouseReleased: 'mouseup', mouseClicked: 'click (onclick)', mouseMoved: 'mousemove', mouseDragged: 'mousemove con el botón presionado', keyPressed: 'keydown', keyReleased: 'keyup', keyTyped: 'keypress (obsoleto) / beforeinput', focusGained: 'focus (onfocus)', focusLost: 'blur (onblur)', actionPerformed: 'click / submit', itemStateChanged: 'change (onchange)', insertUpdate: 'input (oninput)', removeUpdate: 'input (oninput)' };
      var GRP = { mouseEntered: 'Mouse', mouseExited: 'Mouse', mousePressed: 'Mouse', mouseReleased: 'Mouse', mouseClicked: 'Mouse', mouseMoved: 'Motion', mouseDragged: 'Motion', keyPressed: 'Key', keyReleased: 'Key', keyTyped: 'Key', focusGained: 'Focus', focusLost: 'Focus', actionPerformed: 'Action', itemStateChanged: 'Item', insertUpdate: 'Doc', removeUpdate: 'Doc' };
      var NOM = { boton: 'JButton «Aceptar»', campo: 'JTextField', casilla: 'JCheckBox «Acepto»', combo: 'JComboBox', panel: 'JPanel' };
      function vk(e) { var k = e.key; if (/^[a-z]$/i.test(k)) return 'VK_' + k.toUpperCase(); if (/^\d$/.test(k)) return 'VK_' + k; return { Enter: 'VK_ENTER', Backspace: 'VK_BACK_SPACE', Shift: 'VK_SHIFT', ' ': 'VK_SPACE', ArrowLeft: 'VK_LEFT', ArrowRight: 'VK_RIGHT', ArrowUp: 'VK_UP', ArrowDown: 'VK_DOWN', Delete: 'VK_DELETE', Escape: 'VK_ESCAPE', Control: 'VK_CONTROL', Alt: 'VK_ALT', CapsLock: 'VK_CAPS_LOCK', Home: 'VK_HOME', End: 'VK_END' }[k] || null; }
      function codigo(ev, comp, cuerpoJ) {
        var g = GRP[ev], f = IF[g], c = comp;
        if (g === 'Action') return c + '.addActionListener(e -> {\n    <span class="lp-a on">' + cuerpoJ + '</span>\n});   <span class="tk-c">// método: actionPerformed(ActionEvent e)</span>';
        if (g === 'Item') return c + '.addItemListener(e -> {   <span class="tk-c">// itemStateChanged(ItemEvent e)</span>\n    <span class="lp-a on">' + cuerpoJ + '</span>\n});';
        if (g === 'Doc') return c + '.getDocument().addDocumentListener(<span class="tk-k">new</span> DocumentListener() {\n    <span class="tk-k">public void</span> ' + (ev === 'insertUpdate' ? '<span class="lp-a on">insertUpdate</span>' : 'insertUpdate') + '(DocumentEvent e) { ' + (ev === 'insertUpdate' ? cuerpoJ : '…') + ' }\n    <span class="tk-k">public void</span> ' + (ev === 'removeUpdate' ? '<span class="lp-a on">removeUpdate</span>' : 'removeUpdate') + '(DocumentEvent e) { ' + (ev === 'removeUpdate' ? cuerpoJ : '…') + ' }\n    <span class="tk-k">public void</span> changedUpdate(DocumentEvent e) { }   <span class="tk-c">// cambios de estilo</span>\n});';
        return c + '.add' + f[0] + '(<span class="tk-k">new</span> ' + f[2] + '() {   <span class="tk-c">// el adaptador evita escribir los demás métodos</span>\n    <span class="tk-k">@Override</span>\n    <span class="tk-k">public void</span> <span class="lp-a on">' + ev + '</span>(' + f[1] + ' e) {\n        ' + cuerpoJ + '\n    }\n});';
      }
      function evento(ev, el, que, cuerpoJ) {
        var g = GRP[ev], f = IF[g], comp = el.dataset.comp; n++;
        card.innerHTML = '<p class="ev-nom"><code>' + ev + '</code></p><dl class="ev-dl"><dt>Componente</dt><dd>' + NOM[comp] + '</dd><dt>Escuchador</dt><dd><code>' + f[0] + '</code></dd><dt>Objeto evento</dt><dd><code>' + f[1] + '</code></dd><dt>Se parece a (web)</dt><dd><code>' + WEB[ev] + '</code></dd><dt>Qué hiciste</dt><dd>' + que + '</dd></dl>';
        log.insertAdjacentHTML('afterbegin', '<li><b>' + n + '.</b> <code>' + ev + '</code> · ' + NOM[comp] + '</li>'); while (log.children.length > 8) log.lastChild.remove();
        cod.innerHTML = codigo(ev, comp, cuerpoJ);
        var r = el.getBoundingClientRect(), rc = cont.getBoundingClientRect(); pop.hidden = false; pop.innerHTML = '<code>' + ev + '</code> · ' + que;
        pop.style.left = Math.max(4, Math.min(rc.width - 8, r.left - rc.left + r.width / 2)) + 'px'; pop.style.top = (r.top - rc.top) + 'px';
        pop.classList.remove('ev-pop--in'); void pop.offsetWidth; pop.classList.add('ev-pop--in'); clearTimeout(tPop); tPop = setTimeout(function () { pop.hidden = true; }, 2600);
      }
      var P = function (t) { return 'System.out.println("' + t + '");'; };
      $$('.ev-t', raiz).forEach(function (el) {
        var nm = NOM[el.dataset.comp];
        el.addEventListener('mouseenter', function () { evento('mouseEntered', el, 'El cursor <b>entró</b> a ' + nm + '.', P('Entró el cursor')); });
        el.addEventListener('mouseleave', function () { evento('mouseExited', el, 'El cursor <b>salió</b> de ' + nm + '.', P('Salió el cursor')); });
        el.addEventListener('mousedown', function (e) { evento('mousePressed', el, 'Presionaste el botón ' + (e.button === 2 ? 'derecho' : e.button === 1 ? 'central' : 'izquierdo') + ' del ratón en (' + Math.round(e.offsetX) + ', ' + Math.round(e.offsetY) + ').', P('x = " + e.getX() + ", y = " + e.getY() + "') + '   <span class="tk-c">// x = ' + Math.round(e.offsetX) + ', y = ' + Math.round(e.offsetY) + '</span>'); });
        el.addEventListener('mouseup', function () { evento('mouseReleased', el, 'Soltaste el botón del ratón.', P('Botón soltado')); });
        el.addEventListener('focus', function () { evento('focusGained', el, nm + ' <b>recibió el foco</b> (clic o Tab).', el.dataset.comp + '.setBackground(Color.YELLOW);   <span class="tk-c">// resaltar el campo activo</span>'); });
        el.addEventListener('blur', function () { evento('focusLost', el, nm + ' <b>perdió el foco</b>: saliste de él (≈ onblur). Momento típico para validar lo escrito.', 'validar(' + el.dataset.comp + ');   <span class="tk-c">// al salir del campo</span>'); });
      });
      var btn = $('#ev-btn'), txt = $('#ev-txt'), chk = $('#ev-chk'), cmb = $('#ev-cmb'), pan = $('#ev-pan'), clics = 0;
      btn.addEventListener('click', function (e) { clics++; var tecla = e.detail === 0; evento('actionPerformed', btn, (tecla ? 'Activaste el botón con la barra espaciadora' : 'Clic en «Aceptar»') + ': el botón generó un <code>ActionEvent</code> (clic n.º ' + clics + ').', 'etiqueta.setText("Clics: " + (++clics));   <span class="tk-c">// clics = ' + clics + '</span>'); if (!tecla) setTimeout(function () { evento('mouseClicked', btn, 'Clic completo (presionar y soltar en el mismo lugar): <code>e.getClickCount()</code> = ' + e.detail + '.', P('Clics seguidos: " + e.getClickCount() + "') + '   <span class="tk-c">// ' + e.detail + '</span>'); }, 250); });
      btn.addEventListener('keydown', function (e) { if (e.key === 'Enter') e.preventDefault(); });
      txt.addEventListener('keydown', function (e) { var v = vk(e); evento('keyPressed', txt, 'Presionaste la tecla <kbd>' + esc(e.key === ' ' ? 'Espacio' : e.key) + '</kbd>' + (v ? ' → <code>e.getKeyCode()</code> = <code>KeyEvent.' + v + '</code>' : ' (su código depende de la distribución del teclado)') + '.', 'int codigo = e.getKeyCode();   <span class="tk-c">// ' + (v ? 'KeyEvent.' + v : '…') + '</span>');
        if (e.key === 'Enter') setTimeout(function () { evento('actionPerformed', txt, 'Presionaste <kbd>Enter</kbd> en el JTextField: también genera un <code>ActionEvent</code>.', 'procesar(campo.getText());   <span class="tk-c">// "' + esc(txt.value) + '"</span>'); }, 300); });
      txt.addEventListener('keypress', function (e) { if (e.key.length === 1) { var k = e.key; setTimeout(function () { evento('keyTyped', txt, 'Se tecleó el carácter <kbd>' + esc(k === ' ' ? '␣' : k) + '</kbd>: <code>keyTyped</code> solo ocurre con teclas que producen un carácter.', 'char c = e.getKeyChar();   <span class="tk-c">// \'' + esc(k) + '\'</span>'); }, 100); } });
      txt.addEventListener('input', function (e) { var del = /^delete/.test(e.inputType || ''); setTimeout(function () { evento(del ? 'removeUpdate' : 'insertUpdate', txt, 'El <b>contenido</b> cambió (' + (del ? 'se borró texto' : 'se insertó texto') + '): ahora dice «' + esc(txt.value) + '».', 'etiqueta.setText(campo.getText());   <span class="tk-c">// "' + esc(txt.value) + '"</span>'); }, 180); });
      txt.addEventListener('keyup', function (e) { setTimeout(function () { evento('keyReleased', txt, 'Soltaste la tecla <kbd>' + esc(e.key === ' ' ? 'Espacio' : e.key) + '</kbd>.', P('Tecla soltada')); }, 0); });
      chk.addEventListener('change', function () { var s = chk.checked ? 'SELECTED' : 'DESELECTED'; evento('itemStateChanged', chk, 'La casilla quedó ' + (chk.checked ? '<b>marcada</b>' : '<b>desmarcada</b>') + ': <code>e.getStateChange()</code> = <code>ItemEvent.' + s + '</code>.', '<span class="tk-k">boolean</span> ok = e.getStateChange() == ItemEvent.SELECTED;   <span class="tk-c">// ' + chk.checked + '</span>'); });
      var antes = cmb.value;
      cmb.addEventListener('change', function () { var v = cmb.value, a = antes; antes = v; evento('itemStateChanged', cmb, 'Cambiaste de grupo: primero llega <code>ItemEvent.DESELECTED</code> para «' + a + '» y luego <code>ItemEvent.SELECTED</code> para «' + v + '» (dos eventos).', '<span class="tk-k">if</span> (e.getStateChange() == ItemEvent.SELECTED)\n        grupo = (String) e.getItem();   <span class="tk-c">// "' + v + '"</span>'); setTimeout(function () { evento('actionPerformed', cmb, 'El JComboBox también avisa con un <code>ActionEvent</code> al elegir «' + v + '».', 'String g = (String) combo.getSelectedItem();   <span class="tk-c">// "' + v + '"</span>'); }, 300); });
      var tMov = 0;
      pan.addEventListener('mousemove', function (e) { if (!$('#ev-mov').checked) return; var t = Date.now(); if (t - tMov < 120) return; tMov = t; var arr = e.buttons & 1; evento(arr ? 'mouseDragged' : 'mouseMoved', pan, (arr ? 'Arrastras' : 'Mueves') + ' el cursor en (' + Math.round(e.offsetX) + ', ' + Math.round(e.offsetY) + ').', P('(" + e.getX() + ", " + e.getY() + ")') + '   <span class="tk-c">// (' + Math.round(e.offsetX) + ', ' + Math.round(e.offsetY) + ')</span>'); });
    })();
    var n = 0;
    win('#cc-win', 'Eventos', '<div class="jfila cc-panel" id="cc-panel"><button type="button" class="jbutton" data-c="rojo">Rojo</button><button type="button" class="jbutton" data-c="azul">Azul</button><span class="jlabel jlabel--pill" id="cc-l">Clics: 0</span></div>', { w: 340 });
    var lg = logger('#cc-log'); lg.set('rojo.addActionListener(this); azul.addActionListener(this);  // escuchadores registrados');
    $$('#cc-win [data-c]').forEach(function (b) { b.addEventListener('click', function () { n++; var r = b.dataset.c === 'rojo'; $('#cc-l').textContent = 'Clics: ' + n; $('#cc-panel').style.background = r ? '#FF0000' : '#0000FF'; lg.add('ActionEvent(source = ' + b.dataset.c + ', actionCommand = "' + b.textContent + '") → actionPerformed: n = ' + n + ', fondo = Color.' + (r ? 'RED' : 'BLUE')); }); });
    C.traza({
      raiz: '#ej-evt', id: 'CIB2-U4-T05-evt', propuesta: { s: 'R A R' },
      validar: function (d) { var L = String(d.s || '').toUpperCase().split(/[\s,]+/).filter(Boolean); return L.length && L.length <= 8 && L.every(function (x) { return x === 'R' || x === 'A'; }) ? null : 'Escribe de 1 a 8 clics con R o A separados por espacios.'; },
      programa: function (d) {
        var L = String(d.s).toUpperCase().split(/[\s,]+/).filter(Boolean), t = new C.Traza(), k = 0;
        t.l(37, 'invokeLater crea la ventana en el hilo de eventos.'); t.set('n', 0); t.set('clics', 'Clics: 0'); t.set('fondo', 'gris (por omisión)'); t.l(14, 'Constructor: título «Eventos». Los atributos ya se inicializaron (n = 0).');
        t.l(15, 'Se registra la propia ventana (this) como escuchador del botón Rojo.'); t.l(16, '…y del botón Azul: un escuchador para dos fuentes.'); t.l(20, 'Se agregan los componentes y el panel.'); t.l(22, 'Ventana lista; el programa ya no hace nada hasta que haya un evento.');
        L.forEach(function (c) {
          k++; var rojo = c === 'R'; t.set('e.getSource()', rojo ? 'rojo' : 'azul');
          t.l(26, 'Clic ' + k + ' en ' + (rojo ? 'Rojo' : 'Azul') + ': el botón crea un ActionEvent y llama a actionPerformed(e) del escuchador registrado.');
          t.set('n', k); t.l(27, 'n++ → ' + k + '.'); t.set('clics', 'Clics: ' + k); t.l(28, 'La etiqueta cambia su texto.');
          t.l(29, '¿e.getSource() == rojo? ' + rojo + '.'); t.set('fondo', rojo ? 'Color.RED' : 'Color.BLUE'); t.l(rojo ? 30 : 32, 'Fondo del panel: ' + (rojo ? 'rojo' : 'azul') + '. El método termina y la ventana vuelve a esperar.');
        });
        return t;
      },
      resumen: function (d, t) { var v = t.pasos[t.pasos.length - 1].vars; return 'Al final: ' + code(String(v.clics)) + ' · fondo ' + code(String(v.fondo)); }
    });
    win('#calc-win', 'Calculadora', '<div class="jfila"><input class="jtext" id="ca-a" value="12" style="width:8ch" aria-label="Primer número"><input class="jtext" id="ca-b" value="4" style="width:8ch" aria-label="Segundo número"></div><div class="jfila">' + ['+', '−', '×', '÷'].map(function (o) { return '<button type="button" class="jbutton" data-op="' + o + '">' + o + '</button>'; }).join('') + '</div><span class="jlabel" id="ca-r">Resultado: —</span>', { w: 340 });
    var cl = logger('#calc-log'); cl.set('Cada botón tiene su escuchador: suma.addActionListener(e -> operar(\'+\')); …');
    $$('#calc-win [data-op]').forEach(function (b) { b.addEventListener('click', function () { var o = b.dataset.op, sa = $('#ca-a').value, sb = $('#ca-b').value; cl.add('— ActionEvent de «' + o + '»'); try { var a = parseDouble(sa), c = parseDouble(sb), r = o === '+' ? a + c : o === '−' ? a - c : o === '×' ? a * c : a / c; cl.add('  Double.parseDouble("' + sa + '") = ' + C.jd(a) + ', Double.parseDouble("' + sb + '") = ' + C.jd(c)); cl.add('  resultado.setText("Resultado: ' + C.jd(r) + '")' + (o === '÷' && c === 0 ? '  // double entre 0 no lanza excepción: ' + C.jd(r) : '')); $('#ca-r').textContent = 'Resultado: ' + C.jd(r); } catch (x) { cl.add('  catch (NumberFormatException ex) → resultado.setText("Escribe números")'); $('#ca-r').textContent = 'Escribe números'; } }); });
    var gE = function () { var L = Array.from({ length: R.int(2, 6) }, function () { return R.pick(['R', 'A']); }), u = L[L.length - 1]; return { enun: 'En <code>CambiaColor</code> se hace clic en este orden: <b>' + L.map(function (c) { return c === 'R' ? 'Rojo' : 'Azul'; }).join(', ') + '</b>. ¿Qué texto muestra la etiqueta y de qué color queda el fondo?', campos: [{ et: 'Etiqueta', texto: ['Clics: ' + L.length] }, { et: 'Color (rojo o azul)', texto: [u === 'R' ? 'rojo' : 'azul', u === 'R' ? 'Rojo' : 'Azul', u === 'R' ? 'RED' : 'BLUE'] }], resp: [['n', 'Cada clic en cualquier botón ejecuta n++: ' + L.length + '.'], ['Fondo', 'Lo decide el último clic (' + (u === 'R' ? 'Rojo' : 'Azul') + ').']], tag: 'eventos' }; };
    var gQ = C.preg([
      { p: '¿Qué método debe implementar un <code>ActionListener</code>?', ok: '<code>actionPerformed(ActionEvent e)</code>', no: ['<code>stateChanged(ChangeEvent e)</code>', '<code>run()</code>', '<code>main(String[] args)</code>'], r: 'Es su único método.' },
      { p: 'Si un escuchador atiende dos botones, ¿cómo sabe cuál se presionó?', ok: 'con <code>e.getSource()</code> o <code>e.getActionCommand()</code>', no: ['no puede saberlo', 'con <code>this</code>', 'con un Scanner'], r: 'El evento informa su fuente.' },
      { p: 'Sin <code>addActionListener</code>, al hacer clic en el botón…', ok: 'el botón se ve presionado pero no se ejecuta ninguna acción', no: ['el programa termina', 'se lanza una excepción', 'se ejecuta main otra vez'], r: 'Nadie escucha el evento.' },
      { p: 'La lambda <code>e -&gt; panel.setBackground(Color.RED)</code> es válida porque…', ok: 'ActionListener tiene un solo método abstracto', no: ['es una clase', 'Color es una interfaz', 'JButton es abstracta'], r: 'Interfaz funcional.' }
    ], 'eventos');
    banco([gE, gQ]);
  });

  /* ================= 4.6 ================= */
  C.pagina('CIB2-U4-T06', function () {
    function confirmar(r, a, m, ves) { var t = ''; if (r) t += 'Robótica '; if (a) t += 'Ajedrez '; if (m) t += 'Música '; var el = ves ? 'vespertino' : 'matutino'; return { t: t, el: el, res: t === '' ? 'Sin talleres' : t + '(' + el + ')' }; }
    win('#tal-win', 'Inscripción a talleres', '<div class="jfila"><label><input type="checkbox" id="tw-r"> Robótica</label><label><input type="checkbox" id="tw-a"> Ajedrez</label><label><input type="checkbox" id="tw-m"> Música</label></div><div class="jfila" role="radiogroup" aria-label="Turno"><label><input type="radio" name="tw-t" id="tw-mat" checked> Matutino</label><label><input type="radio" name="tw-t" id="tw-ves"> Vespertino</label></div><div class="jfila"><button type="button" class="jbutton" id="tw-b">Confirmar</button><span class="jlabel" id="tw-l">Elige tus talleres</span></div>', { w: 440 });
    var lg = logger('#tal-log'), vesPrev = false;
    lg.set('Escuchadores: ActionListener en «Confirmar» y ChangeListener en «Vespertino». Las casillas no tienen escuchador.');
    ['tw-r', 'tw-a', 'tw-m'].forEach(function (id) { $('#' + id).addEventListener('change', function (e) { lg.add('(' + e.target.parentNode.textContent.trim() + ' ahora isSelected() = ' + e.target.checked + '; ningún escuchador avisa)'); }); });
    var ves = $('#tw-ves');
    ves.addEventListener('pointerdown', function () { lg.add('ChangeEvent en Vespertino; seleccionado: ' + ves.checked + '   ← armado/presionado'); });
    $$('input[name="tw-t"]').forEach(function (r) { r.addEventListener('change', function () { if (ves.checked !== vesPrev) { lg.add('ChangeEvent en Vespertino; seleccionado: ' + ves.checked + '   ← ' + (ves.checked ? 'seleccionado' : 'deseleccionado por el ButtonGroup')); vesPrev = ves.checked; } }); });
    $('#tw-b').addEventListener('click', function () { var c = confirmar($('#tw-r').checked, $('#tw-a').checked, $('#tw-m').checked, ves.checked); $('#tw-l').textContent = c.res; lg.add('ActionEvent en Confirmar → resumen.setText("' + c.res + '")'); });
    X.ejemplo({
      raiz: '#ej-chk', id: 'CIB2-U4-T06-chk', propuesta: { r: '1', a: '0', m: '1', t: 'mat' },
      preparar: function (d) { var r = d.r === '1', a = d.a === '1', m = d.m === '1', v = d.t === 'ves', c = confirmar(r, a, m, v), S = [], t = ''; S.push(['String t = "";', 't = ""']); [['robotica', r, 'Robótica '], ['ajedrez', a, 'Ajedrez '], ['musica', m, 'Música ']].forEach(function (x) { if (x[1]) t += x[2]; S.push(['if (' + x[0] + '.isSelected())', x[1] ? 'true → t += "' + x[2] + '" → t = "' + t + '"' : 'false → t sigue igual: "' + t + '"']); }); S.push(['matutino.isSelected() ? … : …', 'matutino.isSelected() = ' + !v + ' → elegido = "' + c.el + '"']); S.push(['t.isEmpty() ? … : …', 't.isEmpty() = ' + (t === '') + ' → setText("' + c.res + '")']); return { S: S, c: c }; },
      resumen: function (r) { return 'resumen: ' + code('"' + r.c.res + '"'); },
      pasos: function (r) { return r.S.map(function (s) { return [code(s[0]), esc(s[1])]; }); },
      dibujar: function (r, i, raiz) { var s = r.S[i < 0 ? r.S.length - 1 : i]; $('#chk-out', raiz).textContent = (i < 0 ? 'Etiqueta final: ' + r.c.res : s[0] + '\n  ' + s[1]); }
    });
    clasif('cr', [['Talleres a los que te inscribes', 'JCheckBox'], ['Turno (matutino o vespertino)', 'JRadioButton'], ['Ingredientes extra de una torta', 'JCheckBox'], ['Respuesta de opción múltiple con una sola correcta', 'JRadioButton'], ['«Acepto los términos»', 'JCheckBox', 'Una sola casilla que se marca o no.'], ['Tamaño de la bebida: chico, mediano o grande', 'JRadioButton']], ['JCheckBox', 'JRadioButton']);
    /* ChangeListener vs ActionListener vs ItemListener */
    win('#cl-win', 'Escuchadores', '<div class="jfila" role="radiogroup" aria-label="Turno"><label class="cl-op"><input type="radio" name="cl-t" value="Matutino" checked> Matutino</label><label class="cl-op"><input type="radio" name="cl-t" value="Vespertino"> Vespertino</label></div>', { w: 340 });
    var lc = logger('#cl-change'), la = logger('#cl-action'), li = logger('#cl-item'), sel = 'Matutino';
    $$('#cl-win .cl-op').forEach(function (lab) {
      var inp = $('input', lab), n = inp.value;
      lab.addEventListener('pointerenter', function () { lc.add(n + ': rollover = true'); });
      lab.addEventListener('pointerleave', function () { lc.add(n + ': rollover = false'); });
      lab.addEventListener('pointerdown', function () { lc.add(n + ': armed = true'); lc.add(n + ': pressed = true'); });
      inp.addEventListener('click', function () { lc.add(n + ': pressed = false'); la.add('actionPerformed: «' + n + '»'); if (sel !== n) { li.add(sel + ': DESELECTED'); lc.add(sel + ': selected = false'); li.add(n + ': SELECTED'); lc.add(n + ': selected = true'); sel = n; } });
    });
    $('#cl-limpia').addEventListener('click', function () { lc.set(''); la.set(''); li.set(''); });
    var gT = function () { var r = R.pick([true, false]), a = R.pick([true, false]), m = R.pick([true, false]), v = R.pick([true, false]), c = confirmar(r, a, m, v), mk = function (b, s) { return (b ? '☑ ' : '☐ ') + s; }; return { enun: 'En la ventana de talleres está: ' + [mk(r, 'Robótica'), mk(a, 'Ajedrez'), mk(m, 'Música')].join(' · ') + ' y el turno <b>' + (v ? 'Vespertino' : 'Matutino') + '</b>. ¿Qué texto muestra la etiqueta al pulsar Confirmar?', campos: [{ et: 'Etiqueta', texto: [c.res, c.res.replace(/\s+/g, ' ')] }], resp: [['Casillas', 't = "' + c.t + '"'], ['Turno', 'elegido = "' + c.el + '"'], ['Resultado', code(c.res)]], tag: 'isSelected' }; };
    var gQ = C.preg([
      { p: '¿Qué hace un <code>ButtonGroup</code>?', ok: 'permite que solo un botón del grupo esté seleccionado', no: ['dibuja un marco', 'agrega los botones al panel', 'selecciona todos'], r: 'No es visual: también hay que agregar los botones al panel.' },
      { p: '¿Qué devuelve <code>casilla.isSelected()</code>?', ok: 'un boolean', no: ['un String', 'un int', 'el texto de la casilla'], r: 'true si está marcada.' },
      { p: '¿Por qué un ChangeListener en un botón recibe varios avisos con un solo clic?', ok: 'avisa de cualquier cambio del modelo (armado, presionado, seleccionado…)', no: ['por un error de Swing', 'porque cuenta los clics dobles', 'porque se registró varias veces'], r: 'Para la selección conviene ItemListener o ActionListener.' },
      { p: 'Para elegir varias opciones a la vez se usan…', ok: 'JCheckBox', no: ['JRadioButton en un ButtonGroup', 'JLabel', 'JMenuBar'], r: 'Las casillas son independientes.' }
    ], 'selección');
    banco([gT, gQ]);
  });

  /* ================= 4.7 ================= */
  C.pagina('CIB2-U4-T07', function () {
    var NS0 = [{ n: 'Archivo', items: ['Nuevo', '-', 'Salir'] }, { n: 'Edición', items: ['Mayúsculas', 'Contar palabras'] }];
    var box = $('#no-win'), lg = logger('#no-log');
    function abrir() {
      win(box, 'Notas', '<textarea class="jtext no-area" id="no-area" rows="6" aria-label="Área de texto (JTextArea)">La programación orientada a objetos organiza el código en clases</textarea>', { w: 420, menu: menuHTML(NS0) });
      lg.add('Ventana abierta: setJMenuBar(barra) con los menús Archivo y Edición.');
    }
    menuWire(box, function (menu, it) {
      var a = $('#no-area');
      if (it === 'Nuevo') { a.value = ''; lg.add('ActionEvent «Nuevo» → area.setText("")'); }
      else if (it === 'Salir') { lg.add('ActionEvent «Salir» → dispose(): la ventana se cierra'); box.innerHTML = '<p class="mx-nota">La ventana se cerró con <code>dispose()</code>. <button type="button" class="btn-lab btn-lab--sec" id="no-re">Volver a abrir</button></p>'; $('#no-re').addEventListener('click', abrir); }
      else if (it === 'Mayúsculas') { a.value = a.value.toUpperCase(); lg.add('ActionEvent «Mayúsculas» → area.setText(area.getText().toUpperCase())'); }
      else { var t = a.value.trim(), n = t === '' ? 0 : t.split(/\s+/).length; $('.jf__tit', box).textContent = 'Notas · ' + n + ' palabras'; lg.add('ActionEvent «Contar palabras» → setTitle("Notas · ' + n + ' palabras")'); }
    });
    abrir();
    function leer(s) { var M = [], err = null; String(s || '').split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean).forEach(function (l) { if (err) return; var m = l.match(/^([^:]+):\s*(.+)$/); if (!m) { err = 'Renglón no válido: «' + l + '». Forma: Menú: elemento, elemento'; return; } var it = m[2].split(',').map(function (x) { return x.trim(); }).filter(Boolean); if (!it.length) { err = 'El menú ' + m[1] + ' no tiene elementos.'; return; } M.push({ n: m[1].trim(), items: it }); }); return { M: M, err: err }; }
    function ident(s, pre) { var t = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9 ]/g, '').trim().split(/\s+/).map(function (w, k) { w = w.toLowerCase(); return k ? w.charAt(0).toUpperCase() + w.slice(1) : w; }).join(''); return pre + (t ? t.charAt(0).toUpperCase() + t.slice(1) : 'X'); }
    var ml = logger('#menu-log');
    X.ejemplo({
      raiz: '#ej-menu', id: 'CIB2-U4-T07-menu', propuesta: { spec: 'Archivo: Nuevo, -, Salir\nEdición: Mayúsculas, Contar palabras' },
      validar: function (d) { var r = leer(d.spec); if (r.err) return r.err; if (!r.M.length) return 'Escribe al menos un menú.'; if (r.M.length > 5) return 'Máximo 5 menús.'; return null; },
      preparar: function (d) {
        var r = leer(d.spec), S = [['JMenuBar barra = new JMenuBar();', 'La barra (contenedor de los menús).']], usados = {};
        var uniq = function (v) { var b = v, k = 2; while (usados[v]) v = b + k++; usados[v] = 1; return v; };
        r.M.forEach(function (m) {
          var vm = uniq(ident(m.n, 'm')); S.push(['JMenu ' + vm + ' = new JMenu("' + m.n + '");', 'Menú «' + m.n + '».']);
          m.items.forEach(function (it) { if (it === '-') S.push([vm + '.addSeparator();', 'Línea separadora (no es un objeto que se cree aparte).']); else { var vi = uniq(ident(it, 'i')); S.push(['JMenuItem ' + vi + ' = new JMenuItem("' + it + '");\n' + vi + '.addActionListener(e -> { /* acción */ });\n' + vm + '.add(' + vi + ');', 'Elemento «' + it + '» con su escuchador.']); } });
          S.push(['barra.add(' + vm + ');', 'El menú se agrega a la barra.']);
        });
        S.push(['setJMenuBar(barra);', 'La barra se coloca en la ventana (no con add).']);
        var nI = 0, nS = 0; r.M.forEach(function (m) { m.items.forEach(function (x) { if (x === '-') nS++; else nI++; }); });
        return { M: r.M, S: S, nI: nI, nS: nS };
      },
      resumen: function (r) { return '1 JMenuBar · ' + r.M.length + ' JMenu · ' + r.nI + ' JMenuItem' + (r.nS ? ' · ' + r.nS + ' separador' + (r.nS > 1 ? 'es' : '') : ''); },
      pasos: function (r) { return r.S.map(function (s) { return [esc(s[0].split('\n')[0]), '<pre class="mini-pre">' + esc(s[0]) + '</pre>' + esc(s[1])]; }); },
      dibujar: function (r, i, raiz) { var n = i < 0 ? r.S.length : i + 1; $('#menu-code', raiz).textContent = r.S.slice(0, n).map(function (s) { return s[0]; }).join('\n'); var b = $('#menu-win', raiz); if (!b.dataset.w) { b.dataset.w = '1'; menuWire(b, function (m, it) { ml.add('ActionEvent: «' + m + ' › ' + it + '»'); }); } win(b, 'Mi aplicación', '<p class="mx-nota mb-0">Abre los menús de la barra.</p>', { w: 420, menu: menuHTML(r.M) }); }
    });
    var gN = function () { var M = Array.from({ length: R.int(2, 4) }, function (_, k) { return { n: ['Archivo', 'Editar', 'Ver', 'Ayuda'][k], items: Array.from({ length: R.int(1, 4) }, function (_, j) { return 'Op' + (k + 1) + '.' + (j + 1); }) }; }); M.forEach(function (m) { if (m.items.length > 2 && R.int(0, 1)) m.items.splice(1, 0, '-'); }); var nI = 0; M.forEach(function (m) { m.items.forEach(function (x) { if (x !== '-') nI++; }); }); return { enun: 'Se quiere esta barra de menús:<pre class="mini-pre">' + esc(M.map(function (m) { return m.n + ': ' + m.items.join(', '); }).join('\n')) + '</pre>(el guion es un separador). ¿Cuántos objetos <code>JMenu</code> y <code>JMenuItem</code> se crean con <code>new</code>?', campos: [{ et: 'JMenu', v: M.length }, { et: 'JMenuItem', v: nI }], resp: [['JMenu', 'Uno por menú: ' + M.length], ['JMenuItem', 'Uno por elemento, sin contar separadores (se agregan con addSeparator): ' + nI], ['JMenuBar', 'Además, una sola barra.']], tag: 'menús' }; };
    var gQ = C.preg([
      { p: '¿Cómo se coloca la barra de menús en un JFrame?', ok: '<code>setJMenuBar(barra)</code>', no: ['<code>add(barra)</code>', '<code>barra.setVisible(true)</code>', '<code>panel.add(barra)</code>'], r: 'Así queda en su lugar, arriba del panel de contenido.' },
      { p: '¿Qué evento genera un JMenuItem al elegirlo?', ok: '<code>ActionEvent</code>', no: ['<code>MenuEvent</code> únicamente', '<code>ChangeEvent</code> únicamente', 'ninguno'], r: 'Se atiende con addActionListener, como un botón.' },
      { p: '<code>JMenu</code> hereda de…', ok: '<code>JMenuItem</code>', no: ['<code>JMenuBar</code>', '<code>JFrame</code>', '<code>JPanel</code>'], r: 'Por eso un menú puede ir dentro de otro (submenú).' },
      { p: 'Para separar grupos de elementos dentro de un menú se usa…', ok: '<code>menu.addSeparator()</code>', no: ['<code>new JSeparatorItem()</code>', 'un JMenuItem vacío', '<code>barra.add("-")</code>'], r: 'Dibuja una línea divisoria.' }
    ], 'menús');
    banco([gN, gQ]);
  });
  /* ===== Ejemplo agregado (README §11.0): 4.6 A6, eventos de un JRadioButton ===== */
  C.pagina('CIB2-U4-T06', function () {
    var D = {
      mv: { n: 'Matutino → clic en Vespertino', est: [[1, 0, []], [1, 0, ['clic en Vespertino']], [0, 0, ['Matutino: ItemEvent DESELECTED']], [0, 1, ['Matutino: ItemEvent DESELECTED', 'Vespertino: ItemEvent SELECTED']], [0, 1, ['Matutino: ItemEvent DESELECTED', 'Vespertino: ItemEvent SELECTED', 'Vespertino: ActionEvent']], [0, 1, ['Matutino: ItemEvent DESELECTED', 'Vespertino: ItemEvent SELECTED', 'Vespertino: ActionEvent']]],
        pasos: [['Estado inicial', 'Matutino está seleccionado; los dos botones pertenecen al mismo <code>ButtonGroup</code>.'], ['Clic en Vespertino', 'El modelo del botón le pide al grupo seleccionarlo (<code>ButtonGroup.setSelected</code>).'], ['El grupo desmarca el anterior', 'Matutino deja de estar seleccionado: su <code>ItemListener</code> recibe <code>ItemEvent.DESELECTED</code>.'], ['Se marca el nuevo', 'Vespertino queda seleccionado: <code>ItemEvent.SELECTED</code>. (Los <code>ChangeListener</code> reciben además avisos al armar, presionar y soltar.)'], ['ActionEvent', 'Al soltar el clic, solo el botón presionado (Vespertino) avisa a su <code>ActionListener</code>.'], ['Estado final', 'Vespertino seleccionado; nunca hubo dos seleccionados a la vez.']] },
      vv: { n: 'Vespertino → clic en Vespertino', est: [[0, 1, []], [0, 1, ['clic en Vespertino']], [0, 1, ['(sin ItemEvent)']], [0, 1, ['(sin ItemEvent)', 'Vespertino: ActionEvent']]],
        pasos: [['Estado inicial', 'Vespertino ya está seleccionado.'], ['Clic en Vespertino', 'El botón pide cambiar su estado, pero el grupo no permite dejar el grupo sin selección.'], ['Sin cambio de selección', 'Como la selección no cambia, <b>no</b> se genera ningún <code>ItemEvent</code>.'], ['ActionEvent', 'El <code>ActionListener</code> sí recibe un <code>ActionEvent</code>: hubo un clic, aunque nada cambió. Por eso conviene consultar <code>isSelected()</code>.']] },
      nm: { n: 'Ninguno → clic en Matutino', est: [[0, 0, []], [0, 0, ['clic en Matutino']], [1, 0, ['Matutino: ItemEvent SELECTED']], [1, 0, ['Matutino: ItemEvent SELECTED', 'Matutino: ActionEvent']]],
        pasos: [['Estado inicial', 'Ningún botón está seleccionado (así inicia un grupo si no se llama a <code>setSelected</code>).'], ['Clic en Matutino', 'El grupo no tenía selección, así que no hay que desmarcar a nadie.'], ['Se marca Matutino', 'Su <code>ItemListener</code> recibe <code>ItemEvent.SELECTED</code>.'], ['ActionEvent', 'Al soltar, Matutino avisa a su <code>ActionListener</code>. Desde ahora el grupo siempre tendrá uno seleccionado.']] }
    };
    var radio = function (y, txt, on) { return '<circle cx="60" cy="' + y + '" r="11" fill="#fff" stroke="#1565C0" stroke-width="2.5"/>' + (on ? '<circle cx="60" cy="' + y + '" r="5.5" fill="#1565C0"/>' : '') + '<text x="80" y="' + (y + 5) + '" font-size="14" fill="#1e293b" font-weight="' + (on ? 700 : 400) + '">' + txt + '</text>'; };
    C.ejDatos({ raiz: '#ej-radio', id: 'CIB2-U4-T06-radio', campo: 'c', propuesta: 'mv', datos: D, dibujar: function (v, i, raiz) {
      var e = v.est[i < 0 ? v.est.length - 1 : Math.min(i, v.est.length - 1)], o = '<rect x="20" y="20" width="230" height="130" rx="10" fill="#f8fafc" stroke="#94a3b8"/><text x="40" y="44" font-size="12" fill="#64748b">ButtonGroup turno</text>' + radio(78, 'Matutino', e[0]) + radio(118, 'Vespertino', e[1]);
      o += '<text x="300" y="44" font-size="13" font-weight="700" fill="#1565C0">Eventos generados (en orden)</text>';
      e[2].forEach(function (t, k) { var y = 60 + k * 32, col = /Action/.test(t) ? '#2E7D32' : /clic|sin/.test(t) ? '#64748b' : '#EF6C00'; o += '<rect x="300" y="' + y + '" width="320" height="26" rx="13" fill="#fff" stroke="' + col + '" stroke-width="2"/><text x="314" y="' + (y + 17) + '" font-size="12.5" fill="' + col + '" font-weight="700">' + (k + 1) + '. ' + esc(t) + '</text>'; });
      $('svg', raiz).innerHTML = o; } });
  });


  /* 4.4 · Card «JFrame en tres capas» (pedida por Pedro Nequiz, 2026-12-22): las capas empiezan separadas y vacías,
     se unen como un emparedado y al final aparecen los componentes con popover y un clic que solo anima el pulsado. */
  C.pagina('CIB2-U4-T04', function () {
    var card = document.getElementById('jf-capas'); if (!card || card.dataset.iniciado) return; card.dataset.iniciado = '1';
    var comps = card.querySelector('.jf-comps'), est = card.querySelector('.jf-estado'), tms = [], pops = [];
    var quieto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function limpiar() { tms.forEach(clearTimeout); tms = []; pops.forEach(function (p) { p.dispose(); }); pops = []; }
    function final() {
      card.classList.remove('jf--separado'); card.classList.add('jf--unido', 'jf--listo'); comps.hidden = false;
      est.textContent = 'Listo: JFrame + content pane + componentes forman la ventana. Toca cada componente.';
      if (window.bootstrap && bootstrap.Popover) comps.querySelectorAll('[data-bs-toggle="popover"]').forEach(function (b) { pops.push(new bootstrap.Popover(b, { trigger: 'click', container: 'body' })); });
    }
    function correr() {
      limpiar(); comps.hidden = true; card.classList.remove('jf--unido', 'jf--listo'); card.classList.add('jf--separado');
      est.textContent = 'Las tres capas aparecen separadas y se van uniendo como un emparedado.';
      if (quieto) { final(); return; }
      tms.push(setTimeout(function () { card.classList.remove('jf--separado'); card.classList.add('jf--unido'); est.textContent = 'Uniendo: el content pane entra a la ventana y los componentes se colocan encima…'; }, 1400));
      tms.push(setTimeout(final, 1400 + 1700));
    }
    /* un solo popover abierto a la vez; el pulsado es solo visual */
    comps.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      pops.forEach(function (p) { if (p._element !== b) p.hide(); });
      b.classList.remove('jf--pulso'); void b.offsetWidth; b.classList.add('jf--pulso');
      if (b.classList.contains('jf-jc')) b.classList.toggle('jf-jc--abierto');
    });
    document.addEventListener('click', function (e) { if (!card.contains(e.target) && !(e.target.closest && e.target.closest('.popover'))) pops.forEach(function (p) { p.hide(); }); });
    card.querySelector('.jf-repetir').addEventListener('click', correr);
    /* empieza al cargar la página; si la card no está a la vista, espera a que aparezca */
    if ('IntersectionObserver' in window) {
      card.classList.add('jf--separado');
      var io = new IntersectionObserver(function (en) { if (en.some(function (x) { return x.isIntersecting; })) { io.disconnect(); correr(); } }, { threshold: .35 });
      io.observe(card);
    } else correr();
  });

})();
