/* LIBRERÍA «Swing en tu celular» · Cibernética y Computación II · Anexo A.1 (CIB2-AX01).
   Lienzo táctil que imita el JPanel de Java Swing: el alumno coloca figuras, las mueve y redimensiona con el dedo
   o con deslizadores, y ve en tiempo real el método de Graphics con sus argumentos dentro de paintComponent.
   Coordenadas como en Java: origen (0, 0) arriba a la izquierda, x crece a la derecha y y crece hacia abajo.
   Uso: SwingMovil.crear(contenedor, { ancho: 300, alto: 300 }). Sin dependencias; si existe window.CIB usa su resaltado Java.
   G61 (2026-12-27): en PC (992 px o más), tres columnas: catálogo, JPanel con esquina ◢ para cambiar ancho y alto (escala 1:1) y
   pestañas Métodos y Retos, y a la derecha argumentos y código; en celular, tipo app con barra superior y hoja inferior con pestañas. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';

  /* ---------------- utilidades ---------------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function lim(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ent(v) { return Math.round(v); }
  function svg(tag, at) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); return e; }
  /* Resaltado Java con la paleta del estándar IDE del sitio (infografias/spec/sistema-diseno.json, estilo_v2.grafica_ide) */
  var KW = /^(import|public|protected|private|class|extends|void|int|new|static|super|return|true|false|null|final)$/;
  function resaltar(t) {
    var out = '', re = /(\/\/[^\n]*|"(?:\\.|[^"\\])*"|\b\d+\b|@\w+|[A-Za-z_$][\w$]*)/g, m, last = 0, c, w;
    while ((m = re.exec(t))) {
      out += esc(t.slice(last, m.index)); w = m[0]; c = '';
      if (w.slice(0, 2) === '//') c = 'ide-com';
      else if (w[0] === '"') c = 'ide-str';
      else if (/^\d/.test(w)) c = 'ide-num';
      else if (w[0] === '@') c = 'ide-ann';
      else if (KW.test(w)) c = 'ide-kw';
      else if (/^[A-Z]/.test(w)) c = 'ide-cls';
      else if (t.charAt(re.lastIndex) === '(') c = 'ide-met';
      out += c ? '<span class="' + c + '">' + esc(w) + '</span>' : esc(w);
      last = re.lastIndex;
    }
    return out + esc(t.slice(last));
  }

  /* Colores de cada argumento: el mismo en la llamada, en el deslizador y en las guías del lienzo */
  var ARG = { x: '#0d6efd', y: '#198754', x1: '#0d6efd', y1: '#198754', x2: '#6f42c1', y2: '#c2185b',
    ancho: '#e8590c', alto: '#7b3fa0', arcAncho: '#0f766e', arcAlto: '#a16207', inicio: '#c2185b', arco: '#0f766e',
    lados: '#a16207', radio: '#e8590c', tam: '#7b3fa0' };
  /* Texto con el color de su argumento: los cuatro tonos más claros se oscurecen un poco para llegar a 4.5:1 sobre blanco
     y sobre el tinte de las fichas (comprobado con PHP); las líneas y guías del lienzo conservan el color original. */
  var TINTA = { '#0d6efd': '#0C62E1', '#198754': '#16784B', '#e8590c': '#B74609', '#a16207': '#975C07' };
  function tinta(c) { return TINTA[c] || c; }

  var COLORES = [
    { n: 'Azul', rgb: [13, 110, 253] }, { n: 'Rojo', rgb: [220, 53, 69] }, { n: 'Verde', rgb: [25, 135, 84] },
    { n: 'Naranja', rgb: [232, 89, 12] }, { n: 'Morado', rgb: [111, 66, 193] }, { n: 'Negro', rgb: [33, 37, 41] }];
  function rgb(c) { return 'rgb(' + c.join(',') + ')'; }

  /* ---------------- catálogo de figuras ----------------
     Cada figura: nombre, ícono, método draw/fill, argumentos con su rango, explicación y cómo se dibuja en SVG. */
  var FIG = {
    linea: { nombre: 'Línea', icono: 'bi-slash-lg', draw: 'drawLine', fill: null,
      args: [['x1', 'x del punto inicial'], ['y1', 'y del punto inicial'], ['x2', 'x del punto final'], ['y2', 'y del punto final']],
      nuevo: function () { return { x1: 40, y1: 60, x2: 220, y2: 200 }; } },
    rect: { nombre: 'Rectángulo', icono: 'bi-square', draw: 'drawRect', fill: 'fillRect',
      args: [['x', 'distancia del borde izquierdo a la esquina superior izquierda'], ['y', 'distancia del borde superior a esa esquina'],
        ['ancho', 'ancho del rectángulo'], ['alto', 'alto del rectángulo']],
      nuevo: function () { return { x: 50, y: 70, ancho: 160, alto: 100 }; } },
    redondo: { nombre: 'Rectángulo redondeado', corto: 'Rect. redondeado', icono: 'bi-app', draw: 'drawRoundRect', fill: 'fillRoundRect',
      args: [['x', 'esquina superior izquierda (x)'], ['y', 'esquina superior izquierda (y)'], ['ancho', 'ancho del rectángulo'], ['alto', 'alto del rectángulo'],
        ['arcAncho', 'diámetro horizontal de la curva de cada esquina'], ['arcAlto', 'diámetro vertical de la curva de cada esquina']],
      nuevo: function () { return { x: 50, y: 70, ancho: 180, alto: 110, arcAncho: 40, arcAlto: 40 }; } },
    ovalo: { nombre: 'Óvalo o círculo', icono: 'bi-circle', draw: 'drawOval', fill: 'fillOval', circulo: true,
      args: [['x', 'esquina superior izquierda del rectángulo que encierra al óvalo (x)'], ['y', 'esquina superior izquierda de ese rectángulo (y)'],
        ['ancho', 'ancho del óvalo; si es igual al alto, es un círculo'], ['alto', 'alto del óvalo']],
      nuevo: function () { return { x: 80, y: 80, ancho: 120, alto: 120, bloqueo: true }; } },
    arco: { nombre: 'Arco', icono: 'bi-pie-chart', draw: 'drawArc', fill: 'fillArc',
      args: [['x', 'esquina superior izquierda del rectángulo que encierra al arco (x)'], ['y', 'esquina superior izquierda de ese rectángulo (y)'],
        ['ancho', 'ancho del óvalo completo'], ['alto', 'alto del óvalo completo'],
        ['inicio', 'ángulo inicial en grados; 0 está a las 3 en punto y crece contra las manecillas'], ['arco', 'cuántos grados abarca el arco']],
      nuevo: function () { return { x: 60, y: 60, ancho: 180, alto: 180, inicio: 30, arco: 270 }; } },
    poligono: { nombre: 'Polígono', icono: 'bi-pentagon', draw: 'drawPolygon', fill: 'fillPolygon',
      args: [['xs', 'arreglo con la x de cada vértice'], ['ys', 'arreglo con la y de cada vértice'], ['n', 'número de vértices']],
      ctl: [['x', 'centro (x)'], ['y', 'centro (y)'], ['radio', 'distancia del centro a cada vértice'], ['lados', 'número de lados']],
      nuevo: function () { return { x: 150, y: 150, radio: 90, lados: 5 }; } },
    texto: { nombre: 'Texto', icono: 'bi-fonts', draw: 'drawString', fill: null,
      args: [['"texto"', 'el texto entre comillas'], ['x', 'inicio del texto (x)'], ['y', 'línea base del texto (y): la letra se apoya ahí']],
      ctl: [['x', 'inicio (x)'], ['y', 'línea base (y)'], ['tam', 'tamaño de la letra en puntos']],
      nuevo: function () { return { x: 60, y: 160, tam: 32, texto: 'Hola' }; } },
    /* Modo libre: cada trazo del dedo o del lápiz es un drawPolyline; un toque sin arrastrar es un punto (fillOval) */
    trazo: { nombre: 'Trazo libre', icono: 'bi-pencil', draw: 'drawPolyline', fill: null, libre: true,
      args: [['xs', 'arreglo con la x de cada punto del trazo'], ['ys', 'arreglo con la y de cada punto'], ['n', 'número de puntos']],
      ctl: [], nuevo: function () { return { pts: [] }; } }
  };
  /* Límites para que el navegador del celular no se trabe: figuras, trazos libres y puntos por trazo */
  var MAXFIG = 8, MAXTRAZOS = 40, MAXPTS = 60;

  function rango(campo, W, H) {
    return { x: [0, W], y: [0, H], x1: [0, W], y1: [0, H], x2: [0, W], y2: [0, H], ancho: [4, W], alto: [4, H],
      arcAncho: [0, 120], arcAlto: [0, 120], inicio: [0, 359], arco: [1, 360], radio: [10, Math.min(W, H) / 2], lados: [3, 10], tam: [10, 80] }[campo];
  }

  function vertices(f) {
    var p = [], i, a;
    for (i = 0; i < f.lados; i++) { a = -Math.PI / 2 + 2 * Math.PI * i / f.lados; p.push([ent(f.x + f.radio * Math.cos(a)), ent(f.y + f.radio * Math.sin(a))]); }
    return p;
  }

  /* Punto de un óvalo en un ángulo de Java (grados, contra las manecillas, y hacia abajo en pantalla) */
  function punto(f, g) { var r = g * Math.PI / 180, cx = f.x + f.ancho / 2, cy = f.y + f.alto / 2; return [cx + f.ancho / 2 * Math.cos(r), cy - f.alto / 2 * Math.sin(r)]; }

  /* ---------------- código Java ---------------- */
  function llamada(f, i) {
    var d = FIG[f.tipo], m = (f.relleno && d.fill) ? d.fill : d.draw, c = ARG;
    function a(k, v) { return { k: k, v: v, c: c[k] }; }
    switch (f.tipo) {
      case 'linea': return { m: m, a: [a('x1', f.x1), a('y1', f.y1), a('x2', f.x2), a('y2', f.y2)] };
      case 'rect': case 'ovalo': return { m: m, a: [a('x', f.x), a('y', f.y), a('ancho', f.ancho), a('alto', f.alto)] };
      case 'redondo': return { m: m, a: [a('x', f.x), a('y', f.y), a('ancho', f.ancho), a('alto', f.alto), a('arcAncho', f.arcAncho), a('arcAlto', f.arcAlto)] };
      case 'arco': return { m: m, a: [a('x', f.x), a('y', f.y), a('ancho', f.ancho), a('alto', f.alto), a('inicio', f.inicio), a('arco', f.arco)] };
      case 'poligono': return { m: m, a: [{ k: 'xs', v: 'xs' + i }, { k: 'ys', v: 'ys' + i }, { k: 'n', v: f.lados, c: ARG.lados }] };
      case 'trazo': if (f.pts.length === 1) return { m: 'fillOval', a: [{ k: 'x', v: f.pts[0][0] - 3, c: ARG.x }, { k: 'y', v: f.pts[0][1] - 3, c: ARG.y }, { k: 'ancho', v: 6, c: ARG.ancho }, { k: 'alto', v: 6, c: ARG.alto }] };
        return { m: m, a: [{ k: 'xs', v: 'xs' + i }, { k: 'ys', v: 'ys' + i }, { k: 'n', v: f.pts.length, c: ARG.lados }] };
      case 'texto': return { m: m, a: [{ k: 'texto', v: '"' + f.texto.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"' }, a('x', f.x), a('y', f.y)] };
    }
  }
  function lineasFigura(f, i) {
    var d = FIG[f.tipo], L = [], ll = llamada(f, i), nom = f.tipo === 'ovalo' && f.ancho === f.alto ? 'Círculo' : (f.tipo === 'trazo' && f.pts.length === 1 ? 'Punto (modo libre)' : d.nombre);
    L.push('        // ' + i + '. ' + nom);
    L.push('        g.setColor(new Color(' + f.color.join(', ') + '));');
    if (f.tipo === 'poligono') {
      var v = vertices(f);
      L.push('        int[] xs' + i + ' = {' + v.map(function (p) { return p[0]; }).join(', ') + '};');
      L.push('        int[] ys' + i + ' = {' + v.map(function (p) { return p[1]; }).join(', ') + '};');
    }
    if (f.tipo === 'trazo' && f.pts.length > 1) {
      L.push('        int[] xs' + i + ' = {' + f.pts.map(function (p) { return p[0]; }).join(', ') + '};');
      L.push('        int[] ys' + i + ' = {' + f.pts.map(function (p) { return p[1]; }).join(', ') + '};');
    }
    if (f.tipo === 'texto') L.push('        g.setFont(new Font("SansSerif", Font.BOLD, ' + f.tam + '));');
    L.push('        g.' + ll.m + '(' + ll.a.map(function (x) { return x.v; }).join(', ') + ');');
    return L;
  }
  function programa(figs, completo, W, H) {
    var L = ['import java.awt.*;', 'import javax.swing.*;', '', 'public class MiDibujo extends JPanel {', '',
      '    @Override', '    protected void paintComponent(Graphics g) {', '        super.paintComponent(g);',
      '        // Tamaño del panel ahora: getWidth() = ' + W + ', getHeight() = ' + H], mapa = [];
    if (!figs.length) L.push('        // Coloca una figura o dibuja en modo libre para ver aquí su método');
    if (figs.some(function (f) { return f.tipo === 'trazo'; })) L.push('        ((Graphics2D) g).setStroke(new BasicStroke(3)); // grosor de los trazos');
    figs.forEach(function (f, i) { var desde = L.length + 1; L.push(''); lineasFigura(f, i + 1).forEach(function (l) { L.push(l); }); mapa.push([desde + 1, L.length]); });
    L.push('    }');
    if (completo) {
      L.push('', '    public static void main(String[] args) {', '        JFrame ventana = new JFrame("Mi dibujo");',
        '        MiDibujo panel = new MiDibujo();', '        panel.setPreferredSize(new Dimension(' + W + ', ' + H + ')); // ancho, alto', '        panel.setBackground(Color.WHITE);',
        '        ventana.add(panel);', '        ventana.pack();', '        ventana.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);', '        ventana.setVisible(true);', '    }');
    }
    L.push('}');
    return { texto: L.join('\n'), lineas: L, mapa: mapa };
  }

  /* ---------------- dibujo en SVG (laboratorio y ejemplos de la referencia) ---------------- */
  /* fondo: rejilla cada 50 px con números, como un JPanel blanco */
  function fondoSvg(W, H) {
    var g = svg('g', { class: 'sw-fondo', 'aria-hidden': 'true' });
    g.appendChild(svg('rect', { x: 0, y: 0, width: W, height: H, class: 'sw-panel-bg' }));
    for (var x = 50; x < W; x += 50) g.appendChild(svg('line', { x1: x, y1: 0, x2: x, y2: H, class: 'sw-rej' }));
    for (var y = 50; y < H; y += 50) g.appendChild(svg('line', { x1: 0, y1: y, x2: W, y2: y, class: 'sw-rej' }));
    g.appendChild(svg('line', { x1: 0, y1: H + 8, x2: W, y2: H + 8, class: 'sw-dim sw-dim--w' }));
    g.appendChild(svg('line', { x1: W + 8, y1: 0, x2: W + 8, y2: H, class: 'sw-dim sw-dim--h' }));
    for (x = 0; x <= W; x += 100) { var t = svg('text', { x: x, y: -4, class: 'sw-num', 'text-anchor': 'middle' }); t.textContent = x; g.appendChild(t); }
    for (y = 100; y <= H; y += 100) { var u = svg('text', { x: -4, y: y + 3, class: 'sw-num', 'text-anchor': 'end' }); u.textContent = y; g.appendChild(u); }
    g.appendChild(svg('circle', { cx: 0, cy: 0, r: 3, class: 'sw-origen' }));
    return g;
  }

  function figSvg(f, i, elegida) {
    var g = svg('g', { class: 'sw-fig' + (elegida ? ' sw-fig--sel' : ''), 'data-i': i }), col = rgb(f.color), lleno = f.relleno && FIG[f.tipo].fill;
    var est = lleno ? { fill: col, stroke: 'none' } : { fill: 'none', stroke: col, 'stroke-width': 3 };
    var e;
    switch (f.tipo) {
      case 'linea': e = svg('line', { x1: f.x1, y1: f.y1, x2: f.x2, y2: f.y2, stroke: col, 'stroke-width': 3, 'stroke-linecap': 'round' });
        g.appendChild(svg('line', { x1: f.x1, y1: f.y1, x2: f.x2, y2: f.y2, class: 'sw-toque', 'stroke-width': 26 })); break;
      case 'rect': e = svg('rect', Object.assign({ x: f.x, y: f.y, width: f.ancho, height: f.alto }, est)); break;
      case 'redondo': e = svg('rect', Object.assign({ x: f.x, y: f.y, width: f.ancho, height: f.alto, rx: Math.min(f.arcAncho / 2, f.ancho / 2), ry: Math.min(f.arcAlto / 2, f.alto / 2) }, est)); break;
      case 'ovalo': e = svg('ellipse', Object.assign({ cx: f.x + f.ancho / 2, cy: f.y + f.alto / 2, rx: f.ancho / 2, ry: f.alto / 2 }, est)); break;
      case 'arco':
        var a0 = f.inicio, a1 = f.inicio + f.arco, p0 = punto(f, a0), p1 = punto(f, a1), grande = f.arco > 180 ? 1 : 0, cx = f.x + f.ancho / 2, cy = f.y + f.alto / 2, d;
        if (f.arco >= 360) d = 'M' + (f.x + f.ancho) + ' ' + cy + 'A' + f.ancho / 2 + ' ' + f.alto / 2 + ' 0 1 0 ' + f.x + ' ' + cy + 'A' + f.ancho / 2 + ' ' + f.alto / 2 + ' 0 1 0 ' + (f.x + f.ancho) + ' ' + cy;
        else d = 'M' + p0[0] + ' ' + p0[1] + 'A' + f.ancho / 2 + ' ' + f.alto / 2 + ' 0 ' + grande + ' 0 ' + p1[0] + ' ' + p1[1];
        if (lleno && f.arco < 360) d = 'M' + cx + ' ' + cy + 'L' + p0[0] + ' ' + p0[1] + d.slice(d.indexOf('A')) + 'Z';
        e = svg('path', Object.assign({ d: d }, est));
        if (!lleno) g.appendChild(svg('ellipse', { cx: cx, cy: cy, rx: f.ancho / 2, ry: f.alto / 2, class: 'sw-toque', 'stroke-width': 26 }));
        break;
      case 'poligono': e = svg('polygon', Object.assign({ points: vertices(f).map(function (p) { return p.join(','); }).join(' ') }, est)); break;
      case 'trazo':
        if (f.pts.length === 1) { e = svg('circle', { cx: f.pts[0][0], cy: f.pts[0][1], r: 3, fill: col }); g.appendChild(svg('circle', { cx: f.pts[0][0], cy: f.pts[0][1], r: 12, class: 'sw-toque-lleno' })); break; }
        var pts = f.pts.map(function (p) { return p.join(','); }).join(' ');
        e = svg('polyline', { points: pts, fill: 'none', stroke: col, 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
        g.appendChild(svg('polyline', { points: pts, class: 'sw-toque', 'stroke-width': 24 })); break;
      case 'texto': e = svg('text', { x: f.x, y: f.y, fill: col, 'font-size': f.tam, 'font-weight': 700, 'font-family': 'Arial, Helvetica, sans-serif' }); e.textContent = f.texto || ' '; break;
    }
    if (!lleno && f.tipo !== 'linea' && f.tipo !== 'texto' && f.tipo !== 'arco' && f.tipo !== 'trazo') {
      /* área de toque invisible para tomar figuras de contorno por dentro */
      var t = e.cloneNode(true); t.setAttribute('class', 'sw-toque-lleno'); g.appendChild(t);
    }
    g.appendChild(e);
    return g;
  }

  /* guías como datos (las usan el 2D y el 3D): cada tramo con su argumento, la etiqueta del 2D (posición y anclaje) y su texto;
     caja punteada alrededor de las figuras que no son rectángulos. e escala la separación de las etiquetas (1 en el laboratorio,
     1.5 en los ejemplos) */
  function guiasDatos(f, W, H, e) {
    e = e || 1;
    var L = [], R = { segs: L, caja: null };
    function seg(x1, y1, x2, y2, k, lx, ly, anc) {
      var v = f[k] !== undefined ? f[k] : (k === 'x' ? x2 : y2);
      L.push({ x1: x1, y1: y1, x2: x2, y2: y2, k: k, lx: lx, ly: ly, anc: anc || 'middle', texto: (f.tipo === 'trazo' ? k + '[0]' : k) + ' = ' + v });
    }
    if (f.tipo === 'linea') {
      seg(0, f.y1, f.x1, f.y1, 'x1', f.x1 / 2, f.y1 - 5 * e); seg(f.x1, 0, f.x1, f.y1, 'y1', f.x1 + 4 * e, f.y1 / 2, 'start');
      seg(0, f.y2, f.x2, f.y2, 'x2', f.x2 / 2, f.y2 + 13 * e); seg(f.x2, 0, f.x2, f.y2, 'y2', f.x2 + 4 * e, f.y2 / 2 + 12 * e, 'start');
      return R;
    }
    if (f.tipo === 'trazo') { var q = f.pts[0]; seg(0, q[1], q[0], q[1], 'x', q[0] / 2, q[1] - 5 * e); seg(q[0], 0, q[0], q[1], 'y', q[0] + 4 * e, Math.max(12 * e, q[1] / 2), 'start'); return R; }
    if (f.tipo === 'poligono' || f.tipo === 'texto') {
      seg(0, f.y, f.x, f.y, 'x', f.x / 2, f.y - 5 * e); seg(f.x, 0, f.x, f.y, 'y', f.x + 4 * e, Math.max(12 * e, f.y / 2), 'start');
      if (f.tipo === 'poligono') { var v = vertices(f)[0]; seg(f.x, f.y, v[0], v[1], 'radio', f.x + 4 * e, (f.y + v[1]) / 2, 'start'); }
      return R;
    }
    seg(0, f.y, f.x, f.y, 'x', f.x / 2, f.y - 5 * e); seg(f.x, 0, f.x, f.y, 'y', f.x + 4 * e, Math.max(12 * e, f.y / 2), 'start');
    var by = f.y + f.alto + 12 + 16 * (e - 1) > H ? f.y - 10 : f.y + f.alto + 12;
    /* la etiqueta del alto va a la derecha si cabe antes del borde (W + 14), contando 0.6 em por carácter;
       si no cabe, va del lado con más espacio (antes podía cortarse cerca del borde derecho) */
    var nec = 4 * e + 6 * e * ('alto = ' + f.alto).length, der = W + 14 - (f.x + f.ancho + 6), izq = f.x - 6 + 14;
    var bx = der >= nec || der >= izq ? f.x + f.ancho + 6 : f.x - 6;
    seg(f.x, by, f.x + f.ancho, by, 'ancho', f.x + f.ancho / 2, by + (by > f.y ? 12 * e : -4 * e));
    seg(bx, f.y, bx, f.y + f.alto, 'alto', bx + (bx > f.x ? 4 * e : -4 * e), f.y + f.alto / 2, bx > f.x ? 'start' : 'end');
    if (f.tipo !== 'rect') R.caja = { x: f.x, y: f.y, w: f.ancho, h: f.alto };
    return R;
  }
  /* guías en SVG con el color de cada argumento */
  function guiasSvg(f, W, H, e) {
    var d = guiasDatos(f, W, H, e), g = svg('g', { class: 'sw-guias', 'aria-hidden': 'true' });
    d.segs.forEach(function (s) {
      g.appendChild(svg('line', { x1: s.x1, y1: s.y1, x2: s.x2, y2: s.y2, stroke: ARG[s.k], class: 'sw-guia' }));
      var t = svg('text', { x: s.lx, y: s.ly, fill: tinta(ARG[s.k]), class: 'sw-guia-txt', 'text-anchor': s.anc }); t.textContent = s.texto; g.appendChild(t);
    });
    if (d.caja) g.appendChild(svg('rect', { x: d.caja.x, y: d.caja.y, width: d.caja.w, height: d.caja.h, class: 'sw-caja' }));
    return g;
  }

  /* Llamada al método con una ficha por argumento: nombre arriba y valor abajo, en el color del argumento */
  function chipsLlamada(ll) {
    return '<span class="sw-llamada__g">g.</span><b>' + ll.m + '</b>(' + ll.a.map(function (a) {
      return '<span class="sw-arg"' + (a.c ? ' style="--a:' + a.c + ';--at:' + tinta(a.c) + '"' : '') + '><small>' + esc(a.k) + '</small>' + esc(a.v) + '</span>'; }).join('<span class="sw-coma">,</span>') + ');';
  }

  /* ---------------- vista 3D (motor propio del sitio: js/3d/motor3d.js) ----------------
     Regla del sitio (G23): la figura 2D queda por defecto y el botón «2D | 3D» la cambia a su modelo 3D.
     Es el mismo panel en perspectiva: el JPanel es una placa blanca con su marco, su rejilla y sus números; cada relleno (fill)
     es una placa gruesa y cada contorno (draw), un tubo del mismo color; las guías y sus valores son los del 2D. Si una figura se
     encima a otra pintada antes, se apoya sobre ella: en Java, lo último que se pinta queda encima. Java dibuja en 2D: la vista 3D
     no cambia el código. El lado mayor del panel mide 5 unidades del mundo; el grosor, los tubos, el marco y la letra se dan en
     unidades del mundo para que se vean igual con cualquier tamaño de panel. */
  var M3 = { lado: 5, fondo: 0.22, tubo: 0.04, toque: 0.17, letra: 0.4, etq: 13, guias: 100, yaw: 1.25 };
  /* marco alrededor del panel (unidades del mundo): a la izquierda caben los números del eje y («300») y arriba los del eje x */
  function marco3d(le) { return { iz: 0.14 + 2 * le, ar: 0.2 + le, de: 0.36, ab: 0.34 }; }
  var FUENTE3D = '700 100px system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';   /* la del motor para el texto de las caras */
  var ctxMide = null;
  function anchoTexto(t) {
    if (!ctxMide) { var c = document.createElement('canvas'); ctxMide = c.getContext ? c.getContext('2d') : null; }
    if (!ctxMide) return 60 * String(t).length;
    ctxMide.font = FUENTE3D; return ctxMide.measureText(String(t)).width;
  }
  function hay3d() { var c = document.createElement('canvas'); return !!(window.M3D && c.getContext && c.getContext('2d')); }
  /* de coordenadas de Java (x a la derecha, y hacia abajo, z hacia quien mira; en píxeles del panel) al mundo del motor (y hacia arriba) */
  function mundo(W, H) {
    var k = M3.lado / Math.max(W, H);
    return { k: k, W: W, H: H, p: function (x, y, z) { return [(x - W / 2) * k, (H / 2 - y) * k, (z || 0) * k]; } };
  }
  /* recorte al panel: en Java, lo que queda fuera del panel no se ve (el 2D lo recorta igual). Polígonos con Sutherland–Hodgman */
  function recortaPol(p, W, H) {
    [[0, 1, 0], [0, -1, W], [1, 1, 0], [1, -1, H]].forEach(function (c) {   /* eje, signo, límite: dentro si signo · (v[eje] − límite) ≥ 0 */
      var q = [], i, a, b, da, db;
      for (i = 0; i < p.length; i++) {
        a = p[i]; b = p[(i + 1) % p.length]; da = c[1] * (a[c[0]] - c[2]); db = c[1] * (b[c[0]] - c[2]);
        if (da >= 0) q.push(a);
        if ((da >= 0) !== (db >= 0)) { var u = da / (da - db); q.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); }
      }
      p = q;
    });
    return p;
  }
  function enPanel(q, W, H) { return q[0] >= 0 && q[0] <= W && q[1] >= 0 && q[1] <= H; }
  /* contornos y trazos con Liang–Barsky: devuelve los tramos que quedan dentro ({pts, cerrado}) */
  function recortaLinea(p, cerrado, W, H) {
    if (p.every(function (q) { return enPanel(q, W, H); })) return [{ pts: p, cerrado: cerrado }];
    var tramos = [], act = null, n = p.length, m = cerrado ? n : n - 1, i;
    for (i = 0; i < m; i++) {
      var a = p[i], b = p[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], t0 = 0, t1 = 1, ok = true;
      [[-dx, a[0]], [dx, W - a[0]], [-dy, a[1]], [dy, H - a[1]]].forEach(function (c) {
        if (!ok) return;
        if (c[0] === 0) { if (c[1] < 0) ok = false; return; }
        var r = c[1] / c[0];
        if (c[0] < 0) { if (r > t1) ok = false; else if (r > t0) t0 = r; } else { if (r < t0) ok = false; else if (r < t1) t1 = r; }
      });
      if (!ok) { act = null; continue; }
      var A = [a[0] + dx * t0, a[1] + dy * t0], B = [a[0] + dx * t1, a[1] + dy * t1];
      if (act && t0 === 0) act.push(B); else { act = [A, B]; tramos.push(act); }
      if (t1 < 1) act = null;
    }
    /* figura cerrada que empieza dentro del panel: el último tramo termina donde empieza el primero y se unen */
    if (cerrado && tramos.length > 1 && enPanel(p[0], W, H)) { var u = tramos.pop(); tramos[0] = u.concat(tramos[0].slice(1)); }
    return tramos.map(function (r) { return { pts: r, cerrado: false }; });
  }
  /* quita puntos repetidos seguidos (y el último si repite al primero en una figura cerrada) */
  function limpia(p, cerrado) {
    var q = [];
    p.forEach(function (a) { var b = q[q.length - 1]; if (!b || Math.abs(a[0] - b[0]) > 1e-6 || Math.abs(a[1] - b[1]) > 1e-6) q.push(a); });
    if (cerrado && q.length > 2) { var u = q[q.length - 1], v = q[0]; if (Math.abs(u[0] - v[0]) < 1e-6 && Math.abs(u[1] - v[1]) < 1e-6) q.pop(); }
    return q;
  }
  function elipse(cx, cy, rx, ry, n) { var p = [], i, a; for (i = 0; i < n; i++) { a = 2 * Math.PI * i / n; p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); } return p; }
  /* contorno de drawRoundRect: rx y ry son la mitad de arcAncho y arcAlto, sin pasar de la mitad del ancho y del alto (como el 2D) */
  function redondeado(x, y, w, h, rx, ry) {
    if (rx <= 0 || ry <= 0) return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    var p = [];
    [[x + w - rx, y + ry, -90], [x + w - rx, y + h - ry, 0], [x + rx, y + h - ry, 90], [x + rx, y + ry, 180]].forEach(function (c) {
      for (var j = 0; j <= 8; j++) { var a = (c[2] + 90 * j / 8) * Math.PI / 180; p.push([c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a)]); }
    });
    return limpia(p, true);
  }
  /* puntos del arco con los ángulos de Java (contra las manecillas desde las 3), los mismos del 2D */
  function arcoPts(f) { var n = Math.max(6, Math.ceil(f.arco / 6)), p = [], i; for (i = 0; i <= n; i++) p.push(punto(f, f.inicio + f.arco * i / n)); return p; }
  /* placa: polígono de Java extruido hacia quien mira, de z0 a z0 + d (en píxeles del panel). El prisma del motor extruye en y;
     al girarlo 90° en x, la z local pasa a ser −y del mundo, así que la figura no se refleja */
  function placa3d(M, w, pol, d, z0, o) {
    o = o || {}; o.rot = [Math.PI / 2, 0, 0]; o.pos = [0, 0, (z0 + d / 2) * w.k];
    return M.prisma(pol.map(function (q) { var p = w.p(q[0], q[1]); return [p[0], -p[1]]; }), d * w.k, o);
  }
  /* rectángulo de color uniforme (sin sombra) frente a quien mira */
  function plano3d(M, w, x0, y0, x1, y1, z, o) {
    var a = w.p(x0, y0, z), b = w.p(x1, y1, z);
    o = o || {}; o.rot = [Math.PI / 2, 0, 0]; o.pos = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2]]; o.plano = true;
    return M.plano(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]), o);
  }
  /* texto sobre una placa invisible (el motor lo pinta en la cara de enfrente). alto: tamaño de la letra en unidades del mundo.
     ancla 'i' (empieza en x), 'd' (termina en x) o centrado; base: y es la línea base, como en drawString (el centro de la letra
     queda 0.3 em arriba). El motor ajusta el texto al 85 % del ancho de la cara: la placa es un poco más ancha que el texto. */
  function texto3d(M, w, txt, x, y, alto, color, op) {
    op = op || {};
    var em = alto / w.k, ancho = anchoTexto(txt) / 100 * em, pw = ancho / 0.85 + 2, ph = em * 1.25;
    var cx = op.ancla === 'i' ? x + ancho / 2 : op.ancla === 'd' ? x - ancho / 2 : x, cy = op.base ? y - 0.3 * em : y;
    var z = op.z == null ? 0.6 : op.z, zc = z + 0.002 / w.k;   /* la cara de enfrente: 0.002 del mundo arriba del centro */
    return M.caja(pw * w.k, ph * w.k, 0.004, { pos: w.p(cx, cy, z), alfa: 0, textos: [null, null, null, null, String(txt), null],
      textoColor: color, textoAlto: alto, capa: op.capa || 0, selec: false,
      recorte: op.recorte ? [w.p(0, 0, zc), w.p(w.W, 0, zc), w.p(w.W, w.H, zc), w.p(0, w.H, zc)] : null });
  }
  /* el JPanel: placa con grosor, marco claro, panel blanco con rejilla cada 50 px, borde, medidas (azul el ancho, verde el alto),
     números cada 100 px y el origen (0, 0), como en el 2D */
  function panel3d(M, w, W, H, le) {
    var k = w.k, m = marco3d(le), L = [], x, y, z = 0.5;
    var x0 = -m.iz / k, y0 = -m.ar / k, x1 = W + m.de / k, y1 = H + m.ab / k, c = w.p((x0 + x1) / 2, (y0 + y1) / 2);
    function linea(pts, color, ancho, cerrada) { L.push(M.linea(pts, { color: color, ancho: ancho, cerrada: !!cerrada, capa: -2, selec: false })); }
    L.push(M.caja((x1 - x0) * k, (y1 - y0) * k, 0.12, { pos: [c[0], c[1], -0.06], color: '#CBD5E1', capa: -5, selec: false }));
    L.push(plano3d(M, w, x0, y0, x1, y1, 0, { color: '#EEF2F7', capa: -4, selec: false }));
    L.push(plano3d(M, w, 0, 0, W, H, 0.3, { color: '#FFFFFF', capa: -3, selec: false }));
    for (x = 50; x < W; x += 50) linea([w.p(x, 0, z), w.p(x, H, z)], '#E2E8F0', 1);
    for (y = 50; y < H; y += 50) linea([w.p(0, y, z), w.p(W, y, z)], '#E2E8F0', 1);
    linea([w.p(0, 0, z), w.p(W, 0, z), w.p(W, H, z), w.p(0, H, z)], '#CBD5E1', 1, true);
    linea([w.p(0, H + 8, z), w.p(W, H + 8, z)], '#0d6efd', 2);
    linea([w.p(W + 8, 0, z), w.p(W + 8, H, z)], '#198754', 2);
    for (x = 0; x <= W; x += 100) L.push(texto3d(M, w, x, x, y0 / 2, le, '#475569', { capa: -2 }));
    for (y = 100; y <= H; y += 100) L.push(texto3d(M, w, y, -0.12 / k, y, le, '#475569', { capa: -2, ancla: 'd' }));
    L.push(M.punto(w.p(0, 0, 1.5), 0.06, { color: '#C2185B', capa: -1, selec: false }));
    return L;
  }
  /* caja de cada figura en píxeles del panel, para saber cuáles se enciman */
  function caja2d(f) {
    var xs, ys, v;
    switch (f.tipo) {
      case 'linea': xs = [f.x1, f.x2]; ys = [f.y1, f.y2]; break;
      case 'poligono': v = vertices(f); xs = v.map(function (p) { return p[0]; }); ys = v.map(function (p) { return p[1]; }); break;
      case 'trazo': xs = f.pts.map(function (p) { return p[0]; }); ys = f.pts.map(function (p) { return p[1]; }); if (f.pts.length === 1) { xs = [xs[0] - 3, xs[0] + 3]; ys = [ys[0] - 3, ys[0] + 3]; } break;
      case 'texto': xs = [f.x, f.x + anchoTexto(f.texto || ' ') / 100 * f.tam]; ys = [f.y - f.tam, f.y + 0.25 * f.tam]; break;
      default: xs = [f.x, f.x + f.ancho]; ys = [f.y, f.y + f.alto];
    }
    return [Math.min.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, xs), Math.max.apply(null, ys)];
  }
  /* grosor de cada figura en píxeles del panel: placa (relleno), tubo (contorno, trazo y punto) o lámina (texto) */
  function grosor3d(f, k) { return (f.relleno && FIG[f.tipo].fill) ? M3.fondo / k : f.tipo === 'texto' ? 1 : 2 * M3.tubo / k; }
  /* altura de la base de cada figura: si su caja se encima a la de figuras anteriores, se apoya sobre la más alta de ellas */
  function bases3d(figs, k) {
    var r = M3.tubo / k, cs = figs.map(caja2d), base = [], tope = [];
    figs.forEach(function (f, i) {
      var b = 0, c = cs[i];
      for (var j = 0; j < i; j++) { var d = cs[j]; if (c[0] - r < d[2] + r && c[2] + r > d[0] - r && c[1] - r < d[3] + r && c[3] + r > d[1] - r) b = Math.max(b, tope[j]); }
      base.push(b); tope.push(b + grosor3d(f, k));
    });
    return base;
  }
  /* una figura: relleno = placa gruesa; contorno = tubo (con esferas en las esquinas y en las puntas); un área invisible para
     tocarla, como en el 2D (por dentro en las figuras cerradas, a lo largo del trazo en las abiertas). op.base: altura de su base;
     op.capa: orden de pintado (el de las llamadas de Java) */
  function fig3d(M, w, f, i, op) {
    op = op || {};
    var d = FIG[f.tipo], col = f.color, lleno = !!(f.relleno && d.fill), z0 = op.base || 0, capa = op.capa || 0;
    var R = M3.tubo / w.k, Z = z0 + R, fondo = M3.fondo / w.k;
    var g = M.grupo([], { id: 'f' + i, nombre: d.nombre, selec: op.selec !== false });
    function esfera(q) { g.agrega(M.esfera(M3.tubo, 4, 6, { pos: w.p(q[0], q[1], Z), color: col, capa: capa })); }
    function camino(pts, cerrado) { return (cerrado ? pts.concat([pts[0]]) : pts).map(function (q) { return w.p(q[0], q[1], Z); }); }
    /* todo se recorta al panel, como en Java y en el 2D */
    function tubo(pts, cerrado, todas) {
      recortaLinea(limpia(pts, cerrado), cerrado, w.W, w.H).forEach(function (r) {
        var q = limpia(r.pts, r.cerrado);
        if (q.length < 2) { if (q.length) esfera(q[0]); return; }
        g.agrega(M.tubo(camino(q, r.cerrado), M3.tubo, 6, { color: col, capa: capa }));
        if (todas) q.forEach(esfera); else if (r.cerrado) esfera(q[0]); else { esfera(q[0]); esfera(q[q.length - 1]); }
      });
    }
    function toque(pts, cerrado) {
      recortaLinea(limpia(pts, cerrado), cerrado, w.W, w.H).forEach(function (r) { var q = limpia(r.pts, r.cerrado); if (q.length > 1) g.agrega(M.tubo(camino(q, r.cerrado), M3.toque, 4, { color: col, alfa: 0, capa: capa })); });
    }
    function placa(pol, d, o) { var q = limpia(recortaPol(limpia(pol, true), w.W, w.H), true); if (q.length >= 3) g.agrega(placa3d(M, w, q, d, z0, o)); }
    function relleno(pol) { placa(pol, fondo, { color: col, capa: capa }); }
    function dentro(pol) { placa(pol, 1, { color: col, alfa: 0, capa: capa }); }
    var cx, cy, q, p4;
    switch (f.tipo) {
      case 'linea': p4 = [[f.x1, f.y1], [f.x2, f.y2]]; tubo(p4, false); toque(p4, false); break;
      case 'rect': p4 = [[f.x, f.y], [f.x + f.ancho, f.y], [f.x + f.ancho, f.y + f.alto], [f.x, f.y + f.alto]];
        if (lleno) relleno(p4); else { tubo(p4, true, true); dentro(p4); } break;
      case 'redondo':
        var rx = Math.min(f.arcAncho / 2, f.ancho / 2), ry = Math.min(f.arcAlto / 2, f.alto / 2), rr = redondeado(f.x, f.y, f.ancho, f.alto, rx, ry);
        if (lleno) relleno(rr); else { tubo(rr, true, !(rx > 0 && ry > 0)); dentro(rr); } break;
      case 'ovalo': var el = elipse(f.x + f.ancho / 2, f.y + f.alto / 2, f.ancho / 2, f.alto / 2, 48);
        if (lleno) relleno(el); else { tubo(el, true); dentro(el); } break;
      case 'arco':
        /* como en el 2D, el área para tocar un arco de contorno es el óvalo completo */
        cx = f.x + f.ancho / 2; cy = f.y + f.alto / 2;
        var ov = elipse(cx, cy, f.ancho / 2, f.alto / 2, 48);
        if (f.arco >= 360) { if (lleno) relleno(ov); else { tubo(ov, true); toque(ov, true); } }
        else { var ap = arcoPts(f); if (lleno) relleno([[cx, cy]].concat(ap)); else { tubo(ap, false); toque(ov, true); } }
        break;
      case 'poligono': var vs = vertices(f); if (lleno) relleno(vs); else { tubo(vs, true, true); dentro(vs); } break;
      case 'trazo':
        if (f.pts.length === 1) {
          /* un toque sin arrastrar es g.fillOval(x − 3, y − 3, 6, 6): un disco de 6 px, del grosor de los trazos */
          q = f.pts[0]; if (!enPanel(q, w.W, w.H)) break;
          g.agrega(M.cilindro(3 * w.k, 3 * w.k, 2 * M3.tubo, 16, { color: col, rot: [Math.PI / 2, 0, 0], pos: w.p(q[0], q[1], Z), capa: capa }));
          g.agrega(M.cilindro(12 * w.k, 12 * w.k, 0.02, 8, { color: col, alfa: 0, rot: [Math.PI / 2, 0, 0], pos: w.p(q[0], q[1], z0 + 1), capa: capa }));
        } else { tubo(f.pts, false); toque(f.pts, false); }
        break;
      case 'texto': q = caja2d(f); if (q[2] < 0 || q[0] > w.W || q[3] < 0 || q[1] > w.H) break;   /* fuera del panel: no se ve */
        g.agrega(texto3d(M, w, f.texto || ' ', f.x, f.y, f.tam * w.k, col, { ancla: 'i', base: true, z: z0 + 1, capa: capa, recorte: true })); break;
    }
    return g;
  }
  /* guías del 2D sobre el panel (a la altura de la figura): líneas punteadas con el color de cada argumento y su valor en una etiqueta */
  function guias3d(M, w, f, W, H, e, z0) {
    var d = guiasDatos(f, W, H, e), L = [], z = (z0 || 0) + 0.8;
    d.segs.forEach(function (s) {
      L.push(M.linea([w.p(s.x1, s.y1, z), w.p(s.x2, s.y2, z)], { color: ARG[s.k], ancho: 2, guion: [5, 4], capa: M3.guias, selec: false }));
      /* como en el 2D: el valor de una guía horizontal va arriba o abajo de ella; el de una vertical, a su derecha o a su izquierda */
      var hor = Math.abs(s.y2 - s.y1) <= Math.abs(s.x2 - s.x1), o = { color: ARG[s.k], etqColor: ARG[s.k], etqTexto: tinta(ARG[s.k]), etqTam: M3.etq, siempre: true, selec: false };
      if (hor) o.etqDy = s.ly > s.y1 ? 14 : -14; else { o.etqDy = 0; o.etqLado = s.anc === 'end' ? -1 : 1; }
      /* las guías que salen del borde izquierdo (x, x1, x2) llevan el valor desde ese borde: así no tapa los números del eje y */
      var izq = hor && Math.min(s.x1, s.x2) <= 0.5; if (izq) o.etqLado = 1;
      L.push(M.etiqueta(hor ? w.p(izq ? 0 : s.lx, s.y1, z) : w.p(s.x1, s.ly, z), s.texto, o));
    });
    if (d.caja) { var c = d.caja; L.push(M.linea([w.p(c.x, c.y, z), w.p(c.x + c.w, c.y, z), w.p(c.x + c.w, c.y + c.h, z), w.p(c.x, c.y + c.h, z)], { color: '#94A3B8', ancho: 1, guion: [2, 3], cerrada: true, capa: M3.guias, selec: false })); }
    return L;
  }
  /* cámara: mira al centro del marco desde una distancia proporcional a su lado mayor */
  function encuadre3d(w, W, H, le) {
    var k = w.k, m = marco3d(le), x0 = -m.iz / k, y0 = -m.ar / k, x1 = W + m.de / k, y1 = H + m.ab / k;
    return { obj: w.p((x0 + x1) / 2, (y0 + y1) / 2, 0), dist: 1.55 * Math.max((x1 - x0) * k, (y1 - y0) * k) };
  }
  /* letra de los números de los ejes: 0.4 del mundo o más, para que midan al menos 12.5 px en la esquina más lejana (abajo a la
     izquierda) con la cámara inicial; en lienzos chicos (celular acostado, tarjetas angostas) crece hasta 0.75. Se mide con las
     mismas fórmulas del motor (giro, inclinación, perspectiva y f = píxeles por unidad a la distancia 1) */
  function letra3d(e, W, H) {
    if (!e.W || !e.H) return M3.letra;
    var w = mundo(W, H), f = Math.min(e.W, e.H * 1.25) * 0.5 / Math.tan(e.cam.fov / 2), c = e.ini, le = M3.letra, i;
    var cy = Math.cos(c.yaw), sy = Math.sin(c.yaw), cp = Math.cos(c.pitch), sp = Math.sin(c.pitch);
    for (i = 0; i < 3; i++) {
      /* número más bajo del eje y: a la izquierda del panel; se mide un trazo vertical de una unidad con la proyección del motor */
      var en = encuadre3d(w, W, H, le), T = en.obj, D = en.dist, P = w.p(0, Math.floor(H / 100) * 100);
      P[0] -= 0.12 + 0.87 * le;
      var pr = function (v) { var x = v[0] - T[0], y = v[1] - T[1], z = v[2] - T[2], x1 = x * cy - z * sy, z1 = x * sy + z * cy, y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp, zc = Math.max(0.15, D - z2); return [f * x1 / zc, -f * y2 / zc]; };
      var a = pr([P[0], P[1] + 0.5, P[2]]), b = pr([P[0], P[1] - 0.5, P[2]]);
      le = lim(12.5 / Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])), M3.letra, 0.75);
    }
    return le;
  }
  /* visor del motor (lienzo, botones y ayuda) con tope de giro: el panel se ve de frente o de lado, nunca por detrás */
  function visor3d(cont, op) {
    if (!hay3d()) return null;
    var e = window.M3D.visor(cont, { desc: op.desc, yaw: 0.4, pitch: 0.32, dist: 9, fov: 0.82, pitchMin: -0.9, pitchMax: 1.0, zoomMin: 0.6, zoomMax: 2.5,
      atenua: false, rotulosEvitanTexto: true, aspectoMovil: op.aspecto, aspectoTableta: op.aspecto, aspecto: op.aspecto, alSeleccionar: op.alSeleccionar });
    if (!e) return null;
    var dib = e.dibuja;
    e.dibuja = function () { var c = this.cam, y = lim(c.yaw, -M3.yaw, M3.yaw); if (y !== c.yaw) { c.yaw = y; this.vel[0] = 0; } return dib.call(this); };
    var v = e.envoltura, r = v.querySelector('.m3d__raton'), t = v.querySelector('.m3d__tactil');
    v.classList.add('sw-m3d'); if (op.ejemplo) v.classList.add('sw-m3d--ej');
    if (r) r.textContent = op.ejemplo ? 'Arrastra para girar · teclado: flechas · ◎ vuelve a la vista inicial' : 'Arrastra para girar · haz clic en una figura para elegirla · teclado: flechas, + y −, Intro';
    if (t) t.textContent = op.ejemplo ? 'Desliza de lado para girar · usa ▲ ▼ para inclinar · ◎ vuelve a la vista inicial' : 'Desliza de lado para girar · toca una figura para elegirla · usa ▲ ▼ para inclinar';
    return e;
  }
  /* arma la escena: panel, figuras (en el orden de las llamadas) y, si se pide, las guías de una figura (op.guia); el encuadre
     cambia solo si cambia el tamaño del panel */
  function llena3d(e, figs, sel, W, H, op) {
    var M = window.M3D, w = mundo(W, H), le = letra3d(e, W, H), L = panel3d(M, w, W, H, le), base = bases3d(figs, w.k);
    figs.forEach(function (f, i) { L.push(fig3d(M, w, f, i, { base: base[i], capa: i, selec: op.selec })); });
    if (op.guia >= 0 && figs[op.guia]) L = L.concat(guias3d(M, w, figs[op.guia], W, H, op.e, base[op.guia]));
    e.raiz.hijos = []; e.agrega(L);
    var clave = W + 'x' + H + ':' + le.toFixed(3);
    if (e._swClave !== clave) { e._swClave = clave; var c = encuadre3d(w, W, H, le); e.cam.obj = c.obj.slice(); e.cam.dist = c.dist; e.ini.obj = c.obj.slice(); e.ini.dist = c.dist; }
    e.selecciona(op.selec !== false && sel >= 0 ? 'f' + sel : null, true);
    if (op.desc) e.cv.setAttribute('aria-label', op.desc);
    e.pide();
  }
  /* interruptor 2D | 3D (el mismo de Filosofía, css/3d.css).
     G60 (2026-12-27): por petición del autor esta página ya no ofrece la vista 3D: no se dibuja el interruptor
     y la página ya no carga js/3d/motor3d.js (sin M3D, hay3d() es falso). El código 3D se conserva por si se vuelve a pedir. */
  function modoBotones(et, cls) {
    if (!hay3d()) return '';
    return '<div class="f23__modo' + (cls ? ' ' + cls : '') + '" role="group" aria-label="' + et + '"><button type="button" data-m="2d" aria-pressed="true">2D</button>' +
      '<button type="button" data-m="3d" aria-pressed="false"' + (hay3d() ? '' : ' disabled title="Tu navegador no puede mostrar la vista 3D"') + '>3D</button></div>';
  }

  /* ---------------- componente ---------------- */
  function crear(host, op) {
    op = op || {};
    if (host.dataset.swListo) return host._sw; host.dataset.swListo = '1';
    var W = op.ancho || 300, H = op.alto || 300, figs = [], tema = 'oscuro', sel = -1, completo = false, guias = true, cuenta = 0;
    host.classList.add('sw');
    host.innerHTML =
      /* G61: una sola estructura para dos diseños. PC (992 px o más): catálogo | JPanel con esquina ◢ y pestañas Métodos y Retos |
         argumentos y código. Celular (y celular acostado): barra con la figura y «Colocar», JPanel a todo el ancho y hoja inferior
         con Editar, Código, Métodos y Retos. Las clases sw--pc y sw--app las pone medir(); la hoja usa display:contents en PC. */
      '<div class="sw-elegir"><h3 class="sw-tit sw-solo-pc">Figuras</h3><label class="sw-elegir__l" for="' + host.id + '-fig">Figura de Java Swing</label>' +
        '<div class="sw-elegir__fila"><select id="' + host.id + '-fig" class="sw-sel">' + Object.keys(FIG).filter(function (k) { return !FIG[k].libre; }).map(function (k) {
          var d = FIG[k]; return '<option value="' + k + '">' + d.nombre + ' · ' + d.draw + '</option>'; }).join('') +
        '<option value="libre">Modo libre · dibuja con el dedo o el lápiz</option></select>' +
        '<button type="button" class="btn-lab sw-colocar"><i class="bi bi-plus-lg" aria-hidden="true"></i> Colocar</button></div>' +
        '<div class="sw-cat sw-solo-pc" role="group" aria-label="Catálogo de figuras: toca una para colocarla en el panel">' + Object.keys(FIG).filter(function (k) { return !FIG[k].libre; }).map(function (k) {
          var d = FIG[k]; return '<button type="button" class="sw-cat__b" data-poner="' + k + '"><i class="bi ' + d.icono + '" aria-hidden="true"></i><span><b>' + (d.corto || d.nombre) + '</b><code>' + d.draw + '</code></span></button>'; }).join('') +
          '<button type="button" class="sw-cat__b sw-cat__libre" data-poner="libre" aria-pressed="false"><i class="bi bi-pencil" aria-hidden="true"></i><span><b>Modo libre</b><code>drawPolyline</code></span></button></div>' +
        '<div class="sw-libre" hidden><p class="sw-libre__aviso"><i class="bi bi-pencil" aria-hidden="true"></i> Dibuja sobre el panel. Cada trazo se escribe como <code>g.drawPolyline(...)</code> y un toque como <code>g.fillOval(...)</code>.</p>' +
          '<div class="sw-fila" role="group" aria-label="Herramienta del modo libre"><button type="button" class="sw-tog sw-herr" data-h="lapiz" aria-pressed="true"><i class="bi bi-pencil" aria-hidden="true"></i> Lápiz</button>' +
          '<button type="button" class="sw-tog sw-herr" data-h="borrador" aria-pressed="false"><i class="bi bi-eraser" aria-hidden="true"></i> Borrador</button>' +
          '<button type="button" class="sw-tog sw-deshacer"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Deshacer</button></div>' +
          '<div class="sw-fila sw-colores-libre" role="group" aria-label="Color del lápiz">' + COLORES.map(function (c, i) {
            return '<button type="button" class="sw-color sw-color-libre" data-c="' + i + '" style="--sw:' + rgb(c.rgb) + '" aria-label="Lápiz ' + c.n + '" aria-pressed="' + (i === 5 ? 'true' : 'false') + '"></button>'; }).join('') + '</div>' +
          '<p class="sw-libre__cuenta" aria-live="polite"></p></div></div>' +
      '<div class="sw-lienzo-col" data-f23>' +
        (hay3d() ? '<div class="sw-vista"><span class="sw-vista__txt" aria-hidden="true">Vista del panel</span>' + modoBotones('Vista del panel', 'sw-vista3d') + '</div>' : '') +
        '<div class="sw-ventana"><div class="sw-ventana__barra"><span class="sw-ventana__tit">JPanel</span><span class="sw-medida" aria-live="polite"></span></div>' +
        '<div class="sw-lienzo-wrap"><svg class="sw-lienzo" viewBox="-14 -14 ' + (W + 28) + ' ' + (H + 28) + '" role="application" tabindex="0" aria-label="Lienzo de ' + W + ' por ' + H + ' píxeles. Toca una figura para elegirla; arrástrala para moverla y arrastra el punto naranja para cambiar su tamaño. Con el teclado, las flechas la mueven."></svg>' +
        '<button type="button" class="sw-redim sw-solo-pc" aria-label="Cambiar el tamaño del panel: arrastra esta esquina o usa las flechas (de 10 en 10 píxeles; con Mayús, de 1 en 1)" title="Arrastra para cambiar el ancho y el alto del panel"><span aria-hidden="true">◢</span></button></div><div class="sw-3d" hidden></div></div>' +
        '<p class="sw-coord" aria-live="off"><span>(0, 0) arriba a la izquierda · 1 unidad = 1 píxel de tu pantalla</span><span class="sw-dedo"></span></p>' +
        '<p class="sw-nota3d" hidden><i class="bi bi-box" aria-hidden="true"></i> Vista 3D del mismo panel: cada relleno (<code>fill</code>) es una placa y cada contorno (<code>draw</code>), un tubo. Lo que Java pinta después queda encima. Toca una figura para elegirla; para moverla o dibujar, vuelve a 2D.</p>' +
        '<p class="sw-giro"><span class="sw-solo-app">Gira el celular: el panel cambia su <b class="sw-w">ancho</b> y su <b class="sw-h">alto</b>, como cuando alguien redimensiona la ventana. Las figuras conservan sus coordenadas y lo que queda fuera del panel no se ve.</span>' +
          '<span class="sw-solo-pc">Arrastra la esquina <b aria-hidden="true">◢</b> del panel para cambiar su <b class="sw-w">ancho</b> y su <b class="sw-h">alto</b>, como cuando alguien redimensiona la ventana. Las figuras conservan sus coordenadas y lo que queda fuera del panel no se ve.</span></p>' +
      '</div>' +
      '<div class="sw-fila sw-pie"><label class="sw-check"><input type="checkbox" class="sw-guias" checked> Ver guías de medidas</label><button type="button" class="btn-lab btn-lab--sec sw-limpiar"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Empezar de nuevo</button></div>' +
      '<div class="sw-hoja"><button type="button" class="sw-hoja__asa sw-solo-app" aria-expanded="false" aria-label="Agrandar la hoja de abajo"><span aria-hidden="true"></span></button>' +
        '<div class="sw-tabs" role="group" aria-label="Qué ver">' + [['edit', 'bi-sliders', 'Editar'], ['code', 'bi-code-slash', 'Código'], ['met', 'bi-list-ol', 'Métodos'], ['retos', 'bi-trophy', 'Retos']].map(function (t) {
          return '<button type="button" class="sw-tab sw-tab--' + t[0] + '" data-tab="' + t[0] + '" aria-pressed="false"><i class="bi ' + t[1] + '" aria-hidden="true"></i> ' + t[2] + '</button>'; }).join('') + '</div>' +
        '<div class="sw-hoja__cuerpo">' +
        '<div class="sw-panel"><h3 class="sw-tit sw-solo-pc">Argumentos</h3>' +
          '<div class="sw-vacio">Toca una figura de arriba para colocarla en el lienzo.</div>' +
          '<div class="sw-edit" hidden>' +
            '<div class="sw-llamada" aria-live="polite"></div>' +
            '<div class="sw-fila sw-modo" role="group" aria-label="Contorno o relleno"><button type="button" class="sw-tog" data-modo="draw" aria-pressed="true">Contorno <code>draw</code></button><button type="button" class="sw-tog" data-modo="fill" aria-pressed="false">Relleno <code>fill</code></button></div>' +
            '<label class="sw-check sw-circ"><input type="checkbox" class="sw-bloqueo"> Círculo: ancho = alto</label>' +
            '<label class="sw-texto">Texto <input type="text" maxlength="20" class="sw-texto-in" autocomplete="off"></label>' +
            '<div class="sw-sliders"></div>' +
            '<div class="sw-fila sw-colores" role="group" aria-label="Color (setColor)">' + COLORES.map(function (c, i) {
              return '<button type="button" class="sw-color" data-c="' + i + '" style="--sw:' + rgb(c.rgb) + '" aria-label="' + c.n + '" aria-pressed="false"></button>'; }).join('') + '</div>' +
            '<div class="sw-fila sw-acc"><button type="button" class="btn-lab btn-lab--sec sw-dup"><i class="bi bi-copy" aria-hidden="true"></i> Duplicar</button><button type="button" class="btn-lab btn-lab--sec sw-quitar"><i class="bi bi-trash" aria-hidden="true"></i> Quitar</button></div>' +
            '<details class="sw-que"><summary>¿Qué significa cada argumento?</summary><ul class="sw-args"></ul></details>' +
          '</div>' +
        '</div>' +
        '<div class="sw-ide"><div class="sw-ide__barra"><span class="sw-ide__puntos" aria-hidden="true"><i></i><i></i><i></i></span>' +
          '<span class="sw-ide__tab">MiDibujo.java</span>' +
          '<span class="sw-ide__acc"><button type="button" class="sw-ide__btn sw-tema" aria-pressed="false"><i class="bi bi-sun" aria-hidden="true"></i><span>Claro</span></button><button type="button" class="sw-ide__btn sw-completo" aria-pressed="false"><i class="bi bi-file-earmark-code" aria-hidden="true"></i><span>Con main</span></button>' +
          '<button type="button" class="sw-ide__btn sw-copiar"><i class="bi bi-clipboard" aria-hidden="true"></i><span>Copiar</span></button></span></div>' +
          '<pre class="sw-ide__pre" tabindex="0" aria-label="Código Java generado"><code></code></pre>' +
          '<div class="sw-ide__estado"><span>Java</span><span class="sw-ide__pos"></span></div></div>' +
        '<div class="sw-met"></div><div class="sw-retos"></div>' +
        '</div></div>';

    var $ = function (s) { return host.querySelector(s); };
    var lienzo = $('.sw-lienzo'), codeEl = $('.sw-ide code'), pre = $('.sw-ide__pre');
    var vista3d = false, esc3 = null, c3 = $('.sw-3d'), nota3 = $('.sw-nota3d');   /* vista 3D del panel: el visor se crea al pedirla */
    /* G61: pestaña en celular (tabM) y en PC (tabP), tamaño elegido con la esquina ◢ (tam) y última figura de la lista */
    var tabM = 'edit', tabP = 'met', tam = null, ultFig = 'ovalo', pcMq = window.matchMedia ? window.matchMedia('(min-width: 992px)') : null;

    function fondo() { return fondoSvg(W, H); }
    function dibujaFig(f, i) { return figSvg(f, i, i === sel); }
    function guiasDe(f) { return guiasSvg(f, W, H); }
    /* vista 3D: la misma escena que el 2D (figuras, figura elegida y sus guías); tocar una figura la elige */
    function desc3d() {
      var n = figs.length, t = 'Vista 3D del panel de ' + W + ' por ' + H + ' píxeles con ' + n + (n === 1 ? ' figura' : ' figuras');
      if (sel >= 0 && figs[sel]) t += '; elegida: figura ' + (sel + 1) + ', ' + FIG[figs[sel].tipo].nombre.toLowerCase();
      return t + '. Arrastra para girarla; toca una figura para elegirla.';
    }
    function pinta3d() { if (vista3d && esc3) llena3d(esc3, figs, sel, W, H, { guia: guias ? sel : -1, e: 1, desc: desc3d() }); }
    function horizontal() { return !!(window.matchMedia && window.matchMedia('(orientation: landscape) and (max-height: 520px)').matches); }
    /* lienzo 3D cuadrado; con el celular acostado, algo más bajo (0.8) para que quepa más de la vista */
    function aspecto3d() { return horizontal() ? 0.8 : 1; }
    function cambiaVista(m) {
      var a3 = m === '3d' && hay3d();
      host.querySelectorAll('.sw-vista3d button').forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.m === '3d') === a3 ? 'true' : 'false'); });
      if (a3 === vista3d) return;
      vista3d = a3; host.classList.toggle('sw--3d', a3);
      wrap.hidden = a3; c3.hidden = !a3; $('.sw-coord').hidden = a3; nota3.hidden = !a3;
      if (a3 && !esc3) {
        esc3 = visor3d(c3, { aspecto: 1, desc: desc3d(), alSeleccionar: function (id) { var i = id ? +id.slice(1) : -1; if (i !== sel && (i < 0 || figs[i])) { sel = i; todo(); } } });
        if (!esc3) c3.innerHTML = '<p class="m3d__sin">Tu navegador no puede dibujar la vista 3D; usa la vista 2D.</p>';
      }
      if (esc3) esc3.visible = a3;
      medir();
      if (a3) pinta3d();
    }

    /* asas: puntos que se arrastran para cambiar el tamaño */
    function asas(f) {
      var l = [];
      if (f.tipo === 'linea') l = [['p1', f.x1, f.y1], ['p2', f.x2, f.y2]];
      else if (f.tipo === 'poligono') { var v = vertices(f)[0]; l = [['radio', v[0], v[1]]]; }
      else if (f.tipo === 'texto' || f.tipo === 'trazo') l = [];
      else l = [['esq', f.x + f.ancho, f.y + f.alto]];
      if (f.tipo === 'arco') { var p = punto(f, f.inicio + f.arco); l.push(['fin', p[0], p[1]]); }
      var g = svg('g', { class: 'sw-asas' });
      l.forEach(function (a) { var c = svg('g', { class: 'sw-asa', 'data-asa': a[0] }); c.appendChild(svg('circle', { cx: a[1], cy: a[2], r: 24, class: 'sw-asa-toque' })); c.appendChild(svg('circle', { cx: a[1], cy: a[2], r: 9, class: 'sw-asa-punto' + (a[0] === 'fin' ? ' sw-asa-punto--fin' : '') })); g.appendChild(c); });
      return g;
    }

    function pintar() {
      lienzo.innerHTML = ''; lienzo.appendChild(fondo());
      figs.forEach(function (f, i) { lienzo.appendChild(dibujaFig(f, i)); });
      if (sel >= 0) { if (guias) lienzo.appendChild(guiasDe(figs[sel])); lienzo.appendChild(asas(figs[sel])); }
      pinta3d();
    }

    function codigo() {
      var p = programa(figs, completo, W, H), on = sel >= 0 ? p.mapa[sel] : null;
      codeEl.innerHTML = p.lineas.map(function (l, i) {
        var n = i + 1, act = on && n >= on[0] && n <= on[1];
        return '<span class="ln' + (act ? ' ln--on' : '') + '" data-l="' + n + '"' + (act ? ' style="--m:' + rgb(figs[sel].color) + '"' : '') + '>' + (resaltar(l) || ' ') + '</span>';
      }).join('');   /* G61: sin \n entre líneas: dentro de <pre> cada salto entre bloques agregaba una línea vacía */
      $('.sw-ide__pos').textContent = on ? 'Líneas ' + on[0] + '–' + on[1] + ' · figura ' + (sel + 1) : p.lineas.length + ' líneas';
      codeEl._texto = p.texto;
      var x = codeEl.querySelector('.ln--on');
      if (x && pre.scrollHeight > pre.clientHeight) { var top = x.offsetTop - 40; if (top < pre.scrollTop || top > pre.scrollTop + pre.clientHeight - 60) pre.scrollTop = Math.max(0, top); }
    }

    function sliders() {
      var f = figs[sel], d = FIG[f.tipo], cont = $('.sw-sliders'), lista = (d.ctl || d.args).filter(function (a) { return f[a[0]] !== undefined; });
      cont.innerHTML = lista.map(function (a) {
        var r = rango(a[0], W, H), id = host.id + '-s-' + a[0];
        return '<div class="sw-sl" style="--a:' + ARG[a[0]] + ';--at:' + tinta(ARG[a[0]] || '#334155') + '"><label for="' + id + '"><code>' + a[0] + '</code> <span class="sw-sl-v">' + f[a[0]] + '</span></label>' +
          '<input type="range" id="' + id + '" data-k="' + a[0] + '" min="' + r[0] + '" max="' + r[1] + '" step="1" value="' + f[a[0]] + '"></div>';
      }).join('');
      $('.sw-args').innerHTML = d.args.map(function (a) { return '<li><code style="color:' + tinta(ARG[a[0]] || '#334155') + '">' + esc(a[0]) + '</code>: ' + esc(a[1]) + '.</li>'; }).join('') +
        (f.tipo === 'poligono' ? '<li>Los vértices se calculan a partir del centro, el radio y el número de lados; en el código quedan en los arreglos <code>xs</code> y <code>ys</code>.</li>' : '') +
        (f.tipo === 'texto' ? '<li><code>setFont</code> cambia la letra y su tamaño antes de <code>drawString</code>.</li>' : '') +
        '<li><code>setColor</code> elige el color con sus componentes rojo, verde y azul (0 a 255).</li>';
    }

    function llamadaHtml() {
      $('.sw-llamada').innerHTML = chipsLlamada(llamada(figs[sel], sel + 1));
    }

    function panel() {
      var hay = sel >= 0; $('.sw-vacio').hidden = hay; $('.sw-edit').hidden = !hay;
      $('.sw-vacio').textContent = libre ? 'Modo libre: dibuja en el panel con el dedo o el lápiz.' : (host.classList.contains('sw--pc') ? 'Toca una figura del catálogo para colocarla. Toca una figura del panel para editarla.' : 'Elige una figura en la lista y toca «Colocar». Toca una figura del panel para editarla.');
      if (!hay) return;
      var f = figs[sel], d = FIG[f.tipo];
      $('.sw-modo').hidden = !d.fill;
      host.querySelectorAll('.sw-modo .sw-tog').forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.modo === 'fill') === !!f.relleno ? 'true' : 'false'); });
      $('.sw-circ').hidden = !d.circulo; $('.sw-bloqueo').checked = !!f.bloqueo;
      $('.sw-texto').hidden = f.tipo !== 'texto'; if (f.tipo === 'texto') $('.sw-texto-in').value = f.texto;
      host.querySelectorAll('.sw-colores .sw-color').forEach(function (b, i) { b.setAttribute('aria-pressed', COLORES[i].rgb.join() === f.color.join() ? 'true' : 'false'); });
      $('.sw-dup').disabled = f.tipo === 'trazo' ? nTrazos() >= MAXTRAZOS : nFig() >= MAXFIG;
      sliders(); llamadaHtml();
    }

    function nFig() { return figs.filter(function (f) { return f.tipo !== 'trazo'; }).length; }
    function nTrazos() { return figs.length - nFig(); }
    function cuentaLibre() {
      var n = nTrazos(), c = $('.sw-libre__cuenta');
      c.textContent = 'Trazos: ' + n + ' de ' + MAXTRAZOS + (n >= MAXTRAZOS ? '. Llegaste al límite: borra o deshaz un trazo para seguir dibujando.' : '');
      c.classList.toggle('sw-limite', n >= MAXTRAZOS);
    }
    function todo() { pintar(); codigo(); panel(); $('.sw-colocar').disabled = nFig() >= MAXFIG; host.querySelectorAll('.sw-cat__b:not(.sw-cat__libre)').forEach(function (b) { b.disabled = nFig() >= MAXFIG; }); cuentaLibre(); }
    var libre = false, herr = 'lapiz', colorLibre = COLORES[5].rgb.slice();
    function modoLibre(on) {
      if (on && vista3d) cambiaVista('2d');   /* se dibuja con el dedo sobre el panel 2D */
      libre = on; host.classList.toggle('sw--libre', on); host.classList.toggle('sw--borrar', on && herr === 'borrador');
      $('.sw-libre').hidden = !on; $('.sw-colocar').hidden = on;
      var cl = host.querySelector('.sw-cat__libre'), ls = $('.sw-sel'); if (cl) cl.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) ls.value = 'libre'; else if (ls.value === 'libre') ls.value = ultFig;
      sel = -1; todo();
    }
    /* G61: botón del catálogo (PC): coloca la figura o entra y sale del modo libre */
    function poner(k) {
      if (k === 'libre') { modoLibre(!libre); return; }
      ultFig = k; $('.sw-sel').value = k; if (libre) modoLibre(false); agregar(k);
    }
    /* Un solo repintado por cuadro de animación mientras se arrastra o se dibuja */
    var pend = false;
    function pronto(fn) { if (pend) return; pend = true; (window.requestAnimationFrame || setTimeout)(function () { pend = false; fn(); }); }
    /* actualización rápida mientras se arrastra o se mueve un deslizador */
    function vivo() {
      pintar(); codigo(); llamadaHtml();
      var f = figs[sel];
      host.querySelectorAll('.sw-sl input').forEach(function (s) { var k = s.dataset.k; if (document.activeElement !== s) s.value = f[k]; s.parentNode.querySelector('.sw-sl-v').textContent = f[k]; });
    }

    function ajustar(f) {
      var k, r;
      for (k in f) { r = rango(k, W, H); if (r && typeof f[k] === 'number') f[k] = ent(lim(f[k], r[0], r[1])); }
      if (f.ancho !== undefined) { f.x = Math.min(f.x, W - 4); f.ancho = Math.min(f.ancho, W - f.x); }
      if (f.alto !== undefined) { f.y = Math.min(f.y, H - 4); f.alto = Math.min(f.alto, H - f.y); }
      if (f.pts) f.pts = f.pts.map(function (p) { return [ent(lim(p[0], 0, W)), ent(lim(p[1], 0, H))]; });
      if (f.bloqueo) { var m = Math.min(f.ancho, f.alto, W - f.x, H - f.y); if (f.ancho !== f.alto) { f.ancho = f.alto = Math.max(4, m); } }
    }

    function agregar(tipo) {
      if (tipo === 'libre') { modoLibre(true); return; }
      if (nFig() >= MAXFIG) return;
      var f = FIG[tipo].nuevo(); f.tipo = tipo; f.relleno = false; f.color = COLORES[cuenta % COLORES.length].rgb.slice(); cuenta++;
      var dx = (figs.length % 4) * 12; ['x', 'x1', 'x2'].forEach(function (k) { if (f[k] !== undefined) f[k] += dx; }); ['y', 'y1', 'y2'].forEach(function (k) { if (f[k] !== undefined) f[k] += dx; });
      ajustar(f); figs.push(f); sel = figs.length - 1; todo(); tabM = 'edit'; tabs();
    }

    /* ---------------- eventos del panel ---------------- */
    host.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !host.contains(b)) return;
      if (b.closest('.m3d')) return;   /* botones de la vista 3D: los atiende el motor */
      if (b.closest('.sw-vista3d')) { cambiaVista(b.dataset.m); return; }
      if (b.dataset.poner) { poner(b.dataset.poner); return; }
      if (b.dataset.tab) { if (host.classList.contains('sw--pc')) tabP = b.dataset.tab; else tabM = b.dataset.tab; tabs(); return; }
      if (b.classList.contains('sw-hoja__asa')) { var hj = $('.sw-hoja'), al = !hj.classList.contains('sw-hoja--alta'); hj.classList.toggle('sw-hoja--alta', al); b.setAttribute('aria-expanded', al ? 'true' : 'false'); b.setAttribute('aria-label', al ? 'Achicar la hoja de abajo' : 'Agrandar la hoja de abajo'); return; }
      if (b.classList.contains('sw-redim')) return;
      if (b.classList.contains('sw-colocar')) return agregar($('.sw-sel').value);
      if (b.classList.contains('sw-herr')) { if (vista3d) cambiaVista('2d'); herr = b.dataset.h; host.querySelectorAll('.sw-herr').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); host.classList.toggle('sw--borrar', herr === 'borrador'); return; }
      if (b.classList.contains('sw-deshacer')) { for (var j = figs.length - 1; j >= 0; j--) if (figs[j].tipo === 'trazo') { figs.splice(j, 1); sel = -1; todo(); break; } return; }
      if (b.classList.contains('sw-color-libre')) { colorLibre = COLORES[+b.dataset.c].rgb.slice(); host.querySelectorAll('.sw-color-libre').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); return; }
      if (sel < 0 && !b.matches('.sw-completo,.sw-copiar,.sw-limpiar,.sw-tema')) return;
      var f = figs[sel];
      if (b.classList.contains('sw-tog')) { f.relleno = b.dataset.modo === 'fill'; todo(); }
      else if (b.classList.contains('sw-color')) { f.color = COLORES[+b.dataset.c].rgb.slice(); todo(); }
      else if (b.classList.contains('sw-quitar')) { figs.splice(sel, 1); sel = figs.length ? figs.length - 1 : -1; todo(); }
      else if (b.classList.contains('sw-dup')) { if (f.tipo === 'trazo' ? nTrazos() >= MAXTRAZOS : nFig() >= MAXFIG) return; var c = JSON.parse(JSON.stringify(f)); if (c.pts) c.pts = c.pts.map(function (q) { return [q[0] + 15, q[1] + 15]; }); ['x', 'x1', 'x2'].forEach(function (k) { if (c[k] !== undefined) c[k] += 15; }); ['y', 'y1', 'y2'].forEach(function (k) { if (c[k] !== undefined) c[k] += 15; }); ajustar(c); figs.push(c); sel = figs.length - 1; todo(); }
      else if (b.classList.contains('sw-tema')) { aplicarTema(tema === 'oscuro' ? 'claro' : 'oscuro'); }
      else if (b.classList.contains('sw-completo')) { completo = !completo; b.setAttribute('aria-pressed', completo ? 'true' : 'false'); b.querySelector('span').textContent = completo ? 'Sin main' : 'Con main'; codigo(); }
      else if (b.classList.contains('sw-copiar')) {
        var ok = function () { b.querySelector('span').textContent = 'Copiado'; setTimeout(function () { b.querySelector('span').textContent = 'Copiar'; }, 1500); };
        try { navigator.clipboard.writeText(codeEl._texto).then(ok, function () {}); } catch (x) { /* sin portapapeles */ }
      }
      else if (b.classList.contains('sw-limpiar')) { figs = []; sel = -1; cuenta = 0; todo(); }
    });
    host.addEventListener('input', function (e) {
      var t = e.target;
      if (t.matches('.sw-sel')) { if (t.value !== 'libre') ultFig = t.value; modoLibre(t.value === 'libre'); return; }
      if (sel < 0) return; var f = figs[sel];
      if (t.matches('.sw-sl input')) {
        var k = t.dataset.k; f[k] = +t.value;
        if (f.bloqueo && (k === 'ancho' || k === 'alto')) { f.ancho = f.alto = +t.value; }
        ajustar(f); vivo();
      } else if (t.matches('.sw-texto-in')) { f.texto = t.value.slice(0, 20); vivo(); }
    });
    host.addEventListener('change', function (e) {
      var t = e.target;
      if (t.matches('.sw-bloqueo') && sel >= 0) { var f = figs[sel]; f.bloqueo = t.checked; if (t.checked) f.alto = f.ancho; ajustar(f); todo(); }
      if (t.matches('.sw-guias')) { guias = t.checked; pintar(); }
    });

    /* ---------------- toque y arrastre en el lienzo ---------------- */
    var arr = null;
    function pos(ev) { var p = lienzo.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; var m = lienzo.getScreenCTM(); if (!m) return { x: 0, y: 0 }; p = p.matrixTransform(m.inverse()); return { x: p.x, y: p.y }; }
    function dedo(p) { $('.sw-dedo').textContent = 'Dedo en (' + ent(lim(p.x, 0, W)) + ', ' + ent(lim(p.y, 0, H)) + ')'; }
    lienzo.addEventListener('pointerdown', function (ev) {
      var p = pos(ev), asa = ev.target.closest('.sw-asa'), g = ev.target.closest('.sw-fig');
      if (libre) {
        dedo(p); ev.preventDefault(); lienzo.setPointerCapture(ev.pointerId);
        if (herr === 'borrador') { arr = { modo: 'borrar' }; borrarEn(ev); return; }
        if (nTrazos() >= MAXTRAZOS) { arr = null; cuentaLibre(); return; }
        var f = FIG.trazo.nuevo(); f.tipo = 'trazo'; f.relleno = false; f.color = colorLibre.slice();
        f.pts.push([ent(lim(p.x, 0, W)), ent(lim(p.y, 0, H))]); figs.push(f); sel = -1; arr = { modo: 'trazar', i: figs.length - 1 };
        pintar(); codigoPronto(); return;
      }
      if (asa && sel >= 0) arr = { modo: asa.dataset.asa, ini: p, f0: JSON.parse(JSON.stringify(figs[sel])) };
      else if (g) { var i = +g.dataset.i; if (i !== sel) { sel = i; todo(); } arr = { modo: 'mover', ini: p, f0: JSON.parse(JSON.stringify(figs[sel])) }; }
      else { if (sel !== -1) { sel = -1; todo(); } arr = null; }
      if (arr) { lienzo.setPointerCapture(ev.pointerId); ev.preventDefault(); }
      dedo(p);
    });
    lienzo.addEventListener('pointermove', function (ev) {
      var p = pos(ev); dedo(p); if (!arr) return;
      if (arr.modo === 'borrar') { borrarEn(ev); return; }
      if (arr.modo === 'trazar') {
        var tr = figs[arr.i]; if (!tr) return; var u = tr.pts[tr.pts.length - 1], q = [ent(lim(p.x, 0, W)), ent(lim(p.y, 0, H))];
        if (Math.hypot(q[0] - u[0], q[1] - u[1]) >= 6) {
          if (tr.pts.length >= MAXPTS) {
            /* trazo muy largo: sigue en un trazo nuevo para que los arreglos no crezcan sin límite */
            if (nTrazos() < MAXTRAZOS) { var nt = FIG.trazo.nuevo(); nt.tipo = 'trazo'; nt.relleno = false; nt.color = tr.color.slice(); nt.pts.push(u.slice(), q); figs.push(nt); arr.i = figs.length - 1; }
            else { arr = null; cuentaLibre(); }
          } else tr.pts.push(q);
          trazoVivo();
        }
        return;
      }
      if (sel < 0) return;
      var f = figs[sel], o = arr.f0, dx = p.x - arr.ini.x, dy = p.y - arr.ini.y, k;
      if (arr.modo === 'mover') {
        if (o.pts) f.pts = o.pts.map(function (q) { return [q[0] + dx, q[1] + dy]; });
        for (k in o) if (typeof o[k] === 'number' && /^(x|x1|x2)$/.test(k)) f[k] = o[k] + dx;
        for (k in o) if (typeof o[k] === 'number' && /^(y|y1|y2)$/.test(k)) f[k] = o[k] + dy;
        if (f.ancho !== undefined) { f.x = lim(f.x, 0, W - f.ancho); f.y = lim(f.y, 0, H - f.alto); }
        if (f.tipo === 'linea') { var mx = Math.min(0, Math.min(o.x1, o.x2) + dx), Mx = Math.max(W, Math.max(o.x1, o.x2) + dx), my = Math.min(0, Math.min(o.y1, o.y2) + dy), My = Math.max(H, Math.max(o.y1, o.y2) + dy);
          var cx = mx < 0 ? -mx : (Mx > W ? W - Mx : 0), cy = my < 0 ? -my : (My > H ? H - My : 0); f.x1 += cx; f.x2 += cx; f.y1 += cy; f.y2 += cy; }
      } else if (arr.modo === 'p1') { f.x1 = p.x; f.y1 = p.y; }
      else if (arr.modo === 'p2') { f.x2 = p.x; f.y2 = p.y; }
      else if (arr.modo === 'esq') { f.ancho = Math.max(4, o.ancho + dx); f.alto = Math.max(4, o.alto + dy); if (f.bloqueo) f.ancho = f.alto = Math.max(f.ancho, f.alto); }
      else if (arr.modo === 'radio') f.radio = Math.hypot(p.x - f.x, p.y - f.y);
      else if (arr.modo === 'fin') { var cx2 = f.x + f.ancho / 2, cy2 = f.y + f.alto / 2, ang = Math.atan2(-(p.y - cy2) / (f.alto / 2), (p.x - cx2) / (f.ancho / 2)) * 180 / Math.PI; f.arco = ((ang - f.inicio) % 360 + 360) % 360 || 360; }
      ajustar(f); pronto(vivo);
    });
    function soltar() { if (arr) { arr = null; todo(); } }
    /* Mientras se dibuja: solo se actualizan los puntos del trazo actual (sin repintar todo) y el código como máximo cada 120 ms */
    var ultCod = 0, codPend = null;
    function codigoPronto() {
      var ahora = Date.now(); if (ahora - ultCod > 120) { ultCod = ahora; codigo(); return; }
      if (!codPend) codPend = setTimeout(function () { codPend = null; ultCod = Date.now(); codigo(); }, 120);
    }
    function trazoVivo() {
      pronto(function () {
        if (!arr || arr.modo !== 'trazar') return; var f = figs[arr.i], g = lienzo.querySelector('.sw-fig[data-i="' + arr.i + '"]');
        if (!f) return;
        if (!g || f.pts.length < 3 || g.querySelector('circle')) { pintar(); }
        else { var pts = f.pts.map(function (p) { return p.join(','); }).join(' '); g.querySelectorAll('polyline').forEach(function (pl) { pl.setAttribute('points', pts); }); }
        codigoPronto();
      });
    }
    /* Borrador: quita el trazo libre que toca el dedo (solo trazos; las figuras se quitan con «Quitar») */
    function borrarEn(ev) {
      var t = document.elementFromPoint ? document.elementFromPoint(ev.clientX, ev.clientY) : ev.target, g = t && t.closest ? t.closest('.sw-fig') : null;
      if (!g || !lienzo.contains(g)) return; var i = +g.dataset.i; if (figs[i] && figs[i].tipo === 'trazo') { figs.splice(i, 1); sel = -1; todo(); }
    }
    lienzo.addEventListener('pointerup', soltar); lienzo.addEventListener('pointercancel', soltar);
    lienzo.addEventListener('keydown', function (ev) {
      if (sel < 0) return; var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key]; if (!d) return;
      ev.preventDefault(); var f = figs[sel], s = ev.shiftKey ? 10 : 1, k;
      if (ev.altKey && f.ancho !== undefined) { f.ancho += d[0] * s; f.alto += d[1] * s; if (f.bloqueo) f.alto = f.ancho = Math.max(f.ancho, f.alto); }
      else if (f.pts) f.pts = f.pts.map(function (q) { return [q[0] + d[0] * s, q[1] + d[1] * s]; });
      else for (k in f) { if (/^(x|x1|x2)$/.test(k)) f[k] += d[0] * s; if (/^(y|y1|y2)$/.test(k)) f[k] += d[1] * s; }
      ajustar(f); vivo();
    });

    function aplicarTema(t) {
      tema = t; var ide = $('.sw-ide'), b = $('.sw-tema');
      ide.classList.toggle('sw-ide--claro', t === 'claro');
      b.setAttribute('aria-pressed', t === 'claro' ? 'true' : 'false');
      b.innerHTML = t === 'claro' ? '<i class="bi bi-moon-stars" aria-hidden="true"></i><span>Oscuro</span>' : '<i class="bi bi-sun" aria-hidden="true"></i><span>Claro</span>';
      try { localStorage.setItem('nequiz:tema-codigo', t); } catch (e) { /* sin almacenamiento */ }
    }
    function medida() { $('.sw-medida').innerHTML = '<span class="sw-w">getWidth() = ' + W + '</span> · <span class="sw-h">getHeight() = ' + H + '</span>'; }
    function esPC() { return !!(pcMq && pcMq.matches) && !horizontal(); }
    /* pestañas: en celular, Editar · Código · Métodos · Retos en la hoja inferior; en PC solo Métodos · Retos bajo el panel */
    function tabs() {
      var pc = host.classList.contains('sw--pc'), t = pc ? tabP : tabM;
      host.setAttribute('data-tm', tabM); host.setAttribute('data-tp', tabP);
      host.querySelectorAll('.sw-tab').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.tab === t ? 'true' : 'false'); });
    }
    /* El panel mide lo que mide en tu pantalla. Celular: en vertical es un poco más alto que ancho; en horizontal usa el alto disponible.
       PC (G61): escala 1:1 con el tamaño elegido con la esquina ◢ (480 de ancho al empezar), sin pasar del ancho de su columna. */
    var wrap = $('.sw-lienzo-wrap'), red = $('.sw-redim'), col = $('.sw-lienzo-col');
    function medir() {
      var pc = esPC(), antes = host.classList.contains('sw--pc');
      host.classList.toggle('sw--pc', pc); host.classList.toggle('sw--app', !pc);
      if (pc !== antes || !host.hasAttribute('data-tm')) { tabs(); if (sel < 0) panel(); }
      var w = (vista3d ? c3 : (pc ? col : wrap)).clientWidth; if (!w) { medida(); return; }
      var horiz = horizontal(), fila = $('.sw-vista'), extra = horiz && fila ? fila.offsetHeight + 6 : 0, nw, nh;
      if (pc) {
        var max = Math.max(160, Math.round(w) - 30);
        nw = tam ? lim(tam.w, 160, max) : Math.min(max, 480);
        nh = tam ? lim(tam.h, 140, 900) : lim(Math.round(nw * 0.9), 240, Math.max(240, window.innerHeight - 320));
      } else {
        nw = Math.max(160, Math.round(w) - 28); nh = horiz ? Math.max(140, Math.round(window.innerHeight - 150 - extra)) : Math.round(nw * 1.15);
      }
      lienzo.style.width = pc ? (nw + 28) + 'px' : '';
      if (nw !== W || nh !== H) {
        W = nw; H = nh; lienzo.setAttribute('viewBox', '-14 -14 ' + (W + 28) + ' ' + (H + 28));
        lienzo.setAttribute('aria-label', 'Lienzo de ' + W + ' por ' + H + ' píxeles. Toca una figura para elegirla; arrástrala para moverla y arrastra el punto naranja para cambiar su tamaño. Con el teclado, las flechas la mueven.');
        todo();
      }
      /* esquina ◢: su lado inferior derecho coincide con el del lienzo (el panel está 14 px adentro) */
      if (red) { red.style.left = (W - 16) + 'px'; red.style.top = (H - 16) + 'px'; }
      medida();
      if (vista3d && esc3) { var a = aspecto3d(); esc3.o.aspectoMovil = esc3.o.aspectoTableta = esc3.o.aspecto = a; esc3.medir(); pinta3d(); }
    }
    /* arrastre de la esquina ◢ (un repintado por cuadro) y flechas del teclado */
    var rz = null;
    if (red) {
      red.addEventListener('pointerdown', function (ev) { if (!host.classList.contains('sw--pc')) return; ev.preventDefault(); try { red.setPointerCapture(ev.pointerId); } catch (x) { /* sin captura */ } rz = { x: ev.clientX, y: ev.clientY, w: W, h: H, cx: ev.clientX, cy: ev.clientY }; });
      red.addEventListener('pointermove', function (ev) { if (!rz) return; rz.cx = ev.clientX; rz.cy = ev.clientY; pronto(function () { if (rz) { tam = { w: ent(rz.w + rz.cx - rz.x), h: ent(rz.h + rz.cy - rz.y) }; medir(); } }); });
      /* al soltar se aplica la última posición (si se suelta antes del siguiente cuadro, el arrastre no se pierde) */
      var finRz = function (ev) { if (!rz) return; if (ev) { rz.cx = ev.clientX; rz.cy = ev.clientY; } tam = { w: ent(rz.w + rz.cx - rz.x), h: ent(rz.h + rz.cy - rz.y) }; rz = null; medir(); tam = { w: W, h: H }; };
      red.addEventListener('pointerup', finRz); red.addEventListener('pointercancel', function () { finRz(); });
      red.addEventListener('keydown', function (ev) { var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key]; if (!d) return; ev.preventDefault(); var s = ev.shiftKey ? 1 : 10; tam = { w: W + d[0] * s, h: H + d[1] * s }; medir(); tam = { w: W, h: H }; });
    }
    if (window.ResizeObserver) { var ro = new ResizeObserver(function () { medir(); }); ro.observe(wrap); ro.observe(c3); ro.observe(col); }
    if (pcMq) { if (pcMq.addEventListener) pcMq.addEventListener('change', medir); else if (pcMq.addListener) pcMq.addListener(medir); }
    window.addEventListener('orientationchange', function () { setTimeout(medir, 250); });
    var guardado = null; try { guardado = localStorage.getItem('nequiz:tema-codigo'); } catch (e) { /* sin almacenamiento */ }
    aplicarTema(guardado === 'claro' ? 'claro' : 'oscuro');
    todo(); medir();
    host._sw = { agregar: agregar, figuras: function () { return figs; }, codigo: function () { return programa(figs, completo, W, H).texto; }, seleccionar: function (i) { sel = i; todo(); },
      vista: function (m) { if (m) cambiaVista(m); return vista3d ? '3d' : '2d'; }, escena3d: function () { return esc3; },
      tam: function (w, h) { if (w) tam = { w: w, h: h }; medir(); return { w: W, h: H, pc: host.classList.contains('sw--pc') }; } };
    return host._sw;
  }

  window.SwingMovil = { crear: crear, figuras: FIG, programa: programa, vertices: vertices };

  /* Vistas de la página: el inicio muestra las cards; al tocar una, el contenido se reemplaza por ese apartado
     y aparece arriba el botón «Inicio». El botón Atrás del celular también regresa (historial con #figuras, #eventos, #componentes). */
  var TITULOS = { figuras: 'Swing: figuras', eventos: 'Eventos en Swing', componentes: 'Componentes de Swing' };
  function vistas() {
    var barra = document.getElementById('sw-volver'), btn = document.getElementById('sw-volver-btn'), tit = document.getElementById('sw-volver-tit');
    if (!barra || barra.dataset.listo) return; barra.dataset.listo = '1';
    var base = document.title;
    function mostrar(v, foco) {
      if (!TITULOS[v]) v = 'inicio';
      document.querySelectorAll('[data-vista]').forEach(function (el) { el.hidden = el.getAttribute('data-vista').split(' ').indexOf(v) < 0; });
      document.body.classList.toggle('sw-subvista', v !== 'inicio');
      barra.hidden = v === 'inicio'; tit.textContent = TITULOS[v] || '';
      document.title = v === 'inicio' ? base : TITULOS[v] + ' · ' + base;
      document.querySelectorAll('.revela[data-vista]').forEach(function (el) { if (!el.hidden) el.classList.add('visto'); });
      window.scrollTo(0, 0);
      if (foco) { var h = v === 'inicio' ? document.querySelector('.sw-entrada') : document.querySelector('[data-vista~="' + v + '"] h2'); if (h) { if (!h.hasAttribute('tabindex') && h.tagName === 'H2') h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
    }
    function actual() { return (location.hash || '').replace('#', ''); }
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-ir]'); if (!a) return;
      e.preventDefault(); history.pushState({ sw: 1 }, '', '#' + a.dataset.ir); mostrar(a.dataset.ir, true);
    });
    btn.addEventListener('click', function () {
      if (history.state && history.state.sw) history.back();
      else { history.replaceState(null, '', location.pathname + location.search); mostrar('inicio', true); }
    });
    window.addEventListener('popstate', function () { if (alVolver && alVolver()) return; mostrar(actual(), true); });
    mostrar(actual(), false);
  }

  /* App instalable (PWA): service worker solo para esta página y aviso de instalación.
     Chrome/Android ofrece «Instalar»; en iPhone/iPad se instala desde Compartir → «Agregar a inicio». */
  function instalable() {
    var caja = document.getElementById('sw-instalar'), btn = document.getElementById('sw-instalar-btn'), txt = document.getElementById('sw-instalar-txt');
    if (!caja) return;
    var app = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
    if ('serviceWorker' in navigator && window.isSecureContext) {
      navigator.serviceWorker.register('swing-sw.js', { scope: './anexo-01-swing-en-tu-celular.html' }).catch(function (e) { console.warn('Service worker no registrado:', e); });
    }
    if (app) return;
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), aviso = null;
    if (ios) { txt.innerHTML = 'En Safari toca <b>Compartir</b> <i class="bi bi-box-arrow-up" aria-hidden="true"></i> y luego <b>Agregar a inicio</b>.'; caja.hidden = false; }
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); aviso = e; btn.hidden = false; caja.hidden = false; });
    btn.addEventListener('click', function () {
      if (!aviso) return; aviso.prompt();
      aviso.userChoice.then(function () { aviso = null; btn.hidden = true; caja.hidden = true; }, function () {});
    });
    window.addEventListener('appinstalled', function () { caja.hidden = true; });
  }

  /* Botón Atrás con un modal abierto (sobre todo en celular): cierra el modal y la vista no cambia ni sube al inicio.
     Al abrir un modal se agrega una entrada al historial con la misma dirección; al cerrarlo con la X, Esc o «Terminar»
     se quita esa entrada. vistas() pregunta primero a alVolver() en cada popstate. */
  var alVolver = null;
  function modalesConHistorial() {
    if (!window.bootstrap || !window.bootstrap.Modal || alVolver) return;
    var abierto = null, ignora = false;
    alVolver = function () {
      if (ignora) { ignora = false; return true; }
      if (abierto) { var m = abierto; abierto = null; window.bootstrap.Modal.getOrCreateInstance(m).hide(); return true; }
      return false;
    };
    function dentro(m) { var c = document.getElementById('contenido'); return m && m.classList && m.classList.contains('modal') && (!c || c.contains(m)); }
    document.addEventListener('show.bs.modal', function (e) {
      var m = e.target; if (!dentro(m) || abierto) return;
      try { history.pushState({ sw: 1, swModal: m.id || 1 }, '', location.href); abierto = m; } catch (x) { /* sin historial */ }
    });
    document.addEventListener('hide.bs.modal', function (e) {
      if (!abierto || e.target !== abierto) return;
      abierto = null; ignora = true; setTimeout(function () { ignora = false; }, 1500); history.back();
    });
    if (!document.getElementById('sw-volver')) window.addEventListener('popstate', function () { alVolver(); });
  }

  /* ---------------- referencia de métodos (sección 4) ----------------
     Plegada por defecto. En celular y tableta (menos de 992 px, o celular en horizontal) cada figura es un botón que abre un modal
     a pantalla completa con un paso por figura: Anterior y Siguiente, puntos para saltar, deslizar con el dedo y flechas
     del teclado. En PC y tableta son tarjetas plegables en dos columnas (tres desde 1200 px), con «Abrir todas».
     Cada figura trae sus métodos, qué es cada argumento y un ejemplo dibujado con las mismas funciones del laboratorio. */
  var MOVIL = '(max-width: 991.98px), (orientation: landscape) and (max-height: 520px)';   /* G61: el mismo corte que la vista tipo app */
  var REF_W = 300, REF_H = 300;
  /* valores de ejemplo: caben con sus etiquetas dentro del panel de 300 × 300, por eso el rectángulo, el óvalo y el arco
     son algo más angostos que al colocarlos en el laboratorio (el óvalo, con ancho distinto del alto); el trazo libre,
     que en el laboratorio empieza vacío, trae seis puntos. La línea, el polígono y el texto usan los del laboratorio. */
  var EJEMPLO = { rect: { x: 40, y: 70, ancho: 150, alto: 100 }, redondo: { x: 40, y: 70, ancho: 150, alto: 110, arcAncho: 40, arcAlto: 40 },
    ovalo: { x: 40, y: 85, ancho: 150, alto: 110 }, arco: { x: 40, y: 60, ancho: 150, alto: 150, inicio: 30, arco: 270 },
    trazo: { pts: [[60, 170], [100, 120], [140, 160], [180, 90], [220, 140], [260, 70]] } };
  var NOTA = {
    poligono: 'Los vértices se calculan a partir del centro, el radio y el número de lados; en el código quedan en los arreglos <code>xs</code> y <code>ys</code>.',
    texto: '<code>setFont</code> cambia la letra y su tamaño antes de <code>drawString</code>.',
    trazo: 'En el modo libre, cada trazo del dedo se escribe como <code>g.drawPolyline(...)</code> y un toque sin arrastrar, como <code>g.fillOval(...)</code>.' };
  function ejemploDe(k, i) {
    var f = EJEMPLO[k] ? JSON.parse(JSON.stringify(EJEMPLO[k])) : FIG[k].nuevo();
    f.tipo = k; f.relleno = false; f.color = COLORES[i % COLORES.length].rgb.slice(); delete f.bloqueo;
    return f;
  }
  function firmaRef(d, m, tipo) {
    return '<p class="sw-ref__firma">' + (tipo ? '<span class="sw-ref__tipo">' + tipo + '</span>' : '') + '<code>g.' + m + '(' + d.args.map(function (a) {
      return '<span style="color:' + tinta(ARG[a[0]] || '#334155') + '">' + esc(a[0]) + '</span>'; }).join(', ') + ')</code></p>';
  }
  function cuerpoRef(k, i) {
    var d = FIG[k], f = ejemploDe(k, i), ll = llamada(f, 1), L = lineasFigura(f, 1);
    var s = svg('svg', { class: 'sw-ref__svg', viewBox: '-30 -18 346 330', role: 'img',
      'aria-label': 'Ejemplo en un panel de ' + REF_W + ' por ' + REF_H + ' píxeles: g.' + ll.m + '(' + ll.a.map(function (a) { return a.v; }).join(', ') + ')' });
    s.appendChild(fondoSvg(REF_W, REF_H)); s.appendChild(figSvg(f, 0, false)); s.appendChild(guiasSvg(f, REF_W, REF_H, 1.5));
    return '<div class="sw-ref__cuerpo"><div class="sw-ref__met">' +
        '<h4 class="sw-ref__sub">Métodos</h4>' + firmaRef(d, d.draw, d.fill ? 'Contorno' : '') + (d.fill ? firmaRef(d, d.fill, 'Relleno') : '') +
        '<h4 class="sw-ref__sub">Qué es cada argumento</h4><ul class="sw-ref__args">' + d.args.map(function (a) {
          return '<li><code style="color:' + tinta(ARG[a[0]] || '#334155') + '">' + esc(a[0]) + '</code>: ' + esc(a[1]) + '.</li>'; }).join('') + '</ul>' +
        (NOTA[k] ? '<p class="sw-ref__nota">' + NOTA[k] + '</p>' : '') + '</div>' +
      '<figure class="sw-ref__ej" data-f23 data-k="' + k + '" data-i="' + i + '"><figcaption class="sw-ref__ejcab"><span class="sw-ref__sub">Ejemplo en un panel de ' + REF_W + ' × ' + REF_H + '</span>' +
        modoBotones('Vista del ejemplo') + '</figcaption>' + s.outerHTML + '<div class="sw-ref__3d" hidden></div>' +
        '<pre class="sw-ref__pre"><code>' + L.slice(1, -1).map(function (l) { return esc(l.trim()); }).join('\n') + '</code></pre>' +
        '<div class="sw-llamada sw-ref__llamada">' + chipsLlamada(ll) + '</div></figure></div>';
  }
  function cabezaRef(d) {
    return '<i class="bi ' + d.icono + ' sw-ref__ico" aria-hidden="true"></i><span class="sw-ref__nom"><b>' + d.nombre + '</b><span class="sw-ref__mets"><code>' + d.draw + '</code>' + (d.fill ? '<code>' + d.fill + '</code>' : '') + '</span></span>';
  }
  function referencia() {
    var cont = document.getElementById('sw-ref'); if (!cont || cont.dataset.listo) return; cont.dataset.listo = '1';
    var K = Object.keys(FIG), mq = window.matchMedia ? window.matchMedia(MOVIL) : null, paso = 0, vistos = {}, modo = null;
    var barra = document.createElement('div'); barra.className = 'sw-ref-barra'; cont.parentNode.insertBefore(barra, cont);
    var el = null, M = null, cuerpo, mb, puntos, ant, sig, cuenta, vivo;
    /* vista 3D de los ejemplos: el último modo elegido vale para los que se abran después; el modal reutiliza un solo visor */
    var refModo = '2d', escM = null;
    function ponModoEj(fig, m) {
      if (!fig) return;
      var a3 = m === '3d' && hay3d(), c = fig.querySelector('.sw-ref__3d'), enModal = !!(el && el.contains(fig)), e = enModal ? escM : fig._esc;
      fig.querySelectorAll('.f23__modo button').forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.m === '3d') === a3 ? 'true' : 'false'); });
      fig.classList.toggle('sw-ref__ej--3d', a3); c.hidden = !a3;
      if (!a3) { if (e) e.visible = false; return; }
      var f = ejemploDe(fig.dataset.k, +fig.dataset.i), ll = llamada(f, 1);
      var desc = 'Vista 3D del ejemplo en un panel de ' + REF_W + ' por ' + REF_H + ' píxeles: g.' + ll.m + '(' + ll.a.map(function (a) { return a.v; }).join(', ') + '). Arrastra para girarla.';
      if (!e) { e = visor3d(c, { aspecto: 1, ejemplo: true, desc: desc }); if (enModal) escM = e; else fig._esc = e; }
      else if (e.envoltura.parentNode !== c) c.appendChild(e.envoltura);
      if (!e) { c.innerHTML = '<p class="m3d__sin">Tu navegador no puede dibujar la vista 3D; usa la vista 2D.</p>'; return; }
      e.visible = true; e.medir();
      llena3d(e, [f], -1, REF_W, REF_H, { guia: 0, e: 1.5, selec: false, desc: desc });
    }
    function alModoEj(ev) {
      var b = ev.target.closest && ev.target.closest('.sw-ref__ej .f23__modo button'); if (!b || b.disabled) return;
      refModo = b.dataset.m; ponModoEj(b.closest('.sw-ref__ej'), refModo);
    }
    if (window.bootstrap && window.bootstrap.Modal) {
      el = document.createElement('div'); el.className = 'modal fade sw-refm'; el.id = 'modal-ref'; el.tabIndex = -1;
      el.setAttribute('aria-labelledby', 'modal-ref-t'); el.setAttribute('aria-hidden', 'true');
      el.innerHTML = '<div class="modal-dialog modal-dialog-scrollable modal-fullscreen-md-down modal-lg"><div class="modal-content">' +
        '<div class="modal-header"><h2 class="modal-title h6" id="modal-ref-t"><i class="bi bi-list-ol" aria-hidden="true"></i> Los métodos de cada figura</h2><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div>' +
        '<div class="modal-body"><article class="sw-refm__paso"></article></div>' +
        /* pie: puntos para saltar (abajo, al alcance del pulgar) y Anterior / Siguiente */
        '<div class="modal-footer sw-refm__pie"><div class="sw-refm__pasos" role="group" aria-label="Ir a una figura">' + K.map(function (k, i) {
          return '<button type="button" class="sw-refm__dot" data-i="' + i + '" aria-label="Paso ' + (i + 1) + ' de ' + K.length + ': ' + FIG[k].nombre + '"><i class="bi ' + FIG[k].icono + '" aria-hidden="true"></i></button>'; }).join('') + '</div>' +
          '<button type="button" class="btn-lab btn-lab--sec sw-refm__ant"><i class="bi bi-chevron-left" aria-hidden="true"></i> Anterior</button>' +
          '<span class="sw-refm__cuenta" aria-hidden="true"></span><button type="button" class="btn-lab sw-refm__sig"></button>' +
          '<span class="visually-hidden sw-refm__vivo" aria-live="polite"></span></div></div></div>';
      (document.getElementById('contenido') || document.body).appendChild(el);
      M = window.bootstrap.Modal.getOrCreateInstance(el);
      cuerpo = el.querySelector('.sw-refm__paso'); mb = el.querySelector('.modal-body'); puntos = el.querySelectorAll('.sw-refm__dot');
      ant = el.querySelector('.sw-refm__ant'); sig = el.querySelector('.sw-refm__sig'); cuenta = el.querySelector('.sw-refm__cuenta'); vivo = el.querySelector('.sw-refm__vivo');
    }
    function ir(i, dir) {
      if (!M) return;
      paso = lim(i, 0, K.length - 1); vistos[paso] = 1;
      var k = K[paso], d = FIG[k], ult = paso === K.length - 1, tenia = document.activeElement === ant;
      cuerpo.setAttribute('aria-labelledby', 'sw-refm-tit');   /* G61: solo cuando ya existe su título */
      cuerpo.innerHTML = '<h3 class="sw-refm__tit" id="sw-refm-tit"><i class="bi ' + d.icono + '" aria-hidden="true"></i> ' + d.nombre + '</h3>' + cuerpoRef(k, paso);
      if (refModo === '3d') ponModoEj(cuerpo.querySelector('.sw-ref__ej'), '3d');
      cuerpo.classList.remove('sw-refm__paso--der', 'sw-refm__paso--izq');
      if (dir) { void cuerpo.offsetWidth; cuerpo.classList.add(dir > 0 ? 'sw-refm__paso--der' : 'sw-refm__paso--izq'); }
      puntos.forEach(function (b, j) { if (j === paso) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); b.classList.toggle('visto', !!vistos[j]); });
      ant.disabled = paso === 0; if (tenia && ant.disabled) sig.focus();
      sig.innerHTML = ult ? '<i class="bi bi-check2" aria-hidden="true"></i> Terminar' : 'Siguiente <i class="bi bi-chevron-right" aria-hidden="true"></i>';
      cuenta.textContent = (paso + 1) + ' de ' + K.length;
      vivo.textContent = 'Paso ' + (paso + 1) + ' de ' + K.length + ': ' + d.nombre;
      mb.scrollTop = 0;
    }
    function abrir(i) { if (!M) return; ir(i, 0); M.show(); }
    function avanza(dd) { if (paso + dd >= 0 && paso + dd < K.length) ir(paso + dd, dd); }
    if (M) {
      ant.addEventListener('click', function () { avanza(-1); });
      sig.addEventListener('click', function () { if (paso === K.length - 1) M.hide(); else avanza(1); });
      puntos.forEach(function (b) { b.addEventListener('click', function () { var j = +b.dataset.i; if (j !== paso) ir(j, j > paso ? 1 : -1); }); });
      el.addEventListener('keydown', function (e) {
        if ((e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') || e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.defaultPrevented || (e.target.closest && e.target.closest('.m3d'))) return;   /* en la vista 3D las flechas la giran */
        e.preventDefault(); avanza(e.key === 'ArrowRight' ? 1 : -1);
      });
      /* deslizar con el dedo: más de 60 px a lo ancho, sobre todo horizontal y en menos de 0.9 s */
      var x0 = null, y0 = 0, t0 = 0;
      mb.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' || (e.target.closest && e.target.closest('.m3d'))) { x0 = null; return; } x0 = e.clientX; y0 = e.clientY; t0 = Date.now(); });
      mb.addEventListener('pointerup', function (e) {
        if (x0 === null) return; var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
        if (Math.abs(dx) >= 60 && Math.abs(dx) > 1.5 * Math.abs(dy) && Date.now() - t0 < 900) avanza(dx < 0 ? 1 : -1);
      });
      mb.addEventListener('pointercancel', function () { x0 = null; });
    }
    function movil() { return !!(M && mq && mq.matches); }
    function etiquetaTodas() {
      var b = barra.querySelector('.sw-ref-todas'); if (!b) return;
      var ds = cont.querySelectorAll('details'), n = [].filter.call(ds, function (x) { return x.open; }).length, todas = ds.length > 0 && n === ds.length;
      b.innerHTML = todas ? '<i class="bi bi-arrows-collapse" aria-hidden="true"></i> Cerrar todas' : '<i class="bi bi-arrows-expand" aria-hidden="true"></i> Abrir todas';
      b.dataset.todas = todas ? '1' : ''; b.setAttribute('aria-expanded', todas ? 'true' : 'false');
    }
    function pinta() {
      var m = movil(); if (m === modo) return; modo = m;
      cont.querySelectorAll('.sw-ref__ej').forEach(function (x) { if (x._esc) { x._esc.destruye(); x._esc = null; } });
      cont.classList.toggle('sw-ref--movil', m);
      cont.innerHTML = K.map(function (k, i) {
        var d = FIG[k];
        return m ? '<button type="button" class="sw-ref__item sw-ref__btn" data-i="' + i + '" aria-haspopup="dialog">' + cabezaRef(d) + '<i class="bi bi-chevron-right sw-ref__flecha" aria-hidden="true"></i></button>'
          : '<details class="sw-ref__item" data-i="' + i + '"><summary class="sw-ref__sum">' + cabezaRef(d) + '<i class="bi bi-chevron-down sw-ref__flecha" aria-hidden="true"></i></summary>' + cuerpoRef(k, i) + '</details>';
      }).join('');
      barra.innerHTML = m ? '<p class="sw-ref-barra__txt">Toca una figura: cada una es un paso y avanzas con <b>Siguiente</b> o deslizando el dedo.</p>' +
          '<button type="button" class="btn-lab sw-ref-pasos" aria-haspopup="dialog"><i class="bi bi-collection-play" aria-hidden="true"></i> Ver paso a paso</button>'
        : '<p class="sw-ref-barra__txt">Abre una figura para ver sus métodos, qué es cada argumento y un ejemplo.</p>' +
          '<button type="button" class="btn-lab btn-lab--sec sw-ref-todas" aria-controls="sw-ref"></button>';
      etiquetaTodas();
    }
    cont.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.sw-ref__btn'); if (b && cont.contains(b)) abrir(+b.dataset.i); });
    cont.addEventListener('toggle', etiquetaTodas, true);
    /* al abrir una tarjeta, su ejemplo toma la última vista elegida */
    cont.addEventListener('toggle', function (e) { var fg = e.target.open && e.target.querySelector && e.target.querySelector('.sw-ref__ej'); if (fg && fg.classList.contains('sw-ref__ej--3d') !== (refModo === '3d')) ponModoEj(fg, refModo); }, true);
    cont.addEventListener('click', alModoEj); if (el) el.addEventListener('click', alModoEj);
    barra.addEventListener('click', function (e) {
      if (!e.target.closest) return;
      if (e.target.closest('.sw-ref-pasos')) { abrir(0); return; }
      var t = e.target.closest('.sw-ref-todas'); if (!t) return;
      var abre = !t.dataset.todas; cont.querySelectorAll('details').forEach(function (x) { x.open = abre; }); etiquetaTodas();
    });
    pinta();
    /* cambio de celular a PC (o al revés) al girar o redimensionar; resize es un respaldo: pinta() no hace nada si el modo no cambió */
    if (mq) { if (mq.addEventListener) mq.addEventListener('change', pinta); else if (mq.addListener) mq.addListener(pinta); }
    window.addEventListener('resize', pinta);
    window.SwingMovil.ref = { abrir: abrir, ir: ir, paso: function () { return paso; }, movil: movil, actualiza: pinta,
      modo3d: function () { return refModo; }, escModal: function () { return escM; } };
  }

  /* Arranque en la página del anexo */
  document.addEventListener('DOMContentLoaded', function () {
    var h = document.getElementById('sw-lab'); if (!h || h.dataset.swListo) return;
    var lab = crear(h, { ancho: 300, alto: 300 });
    lab.agregar('ovalo');
    /* G61: la referencia de métodos y los retos (en #sw-extra de la página) se mueven a sus pestañas antes de armar la referencia */
    var ex = document.getElementById('sw-extra');
    if (ex) {
      [['sw-extra-met', '.sw-met'], ['sw-extra-retos', '.sw-retos']].forEach(function (p) { var de = document.getElementById(p[0]), a = h.querySelector(p[1]); while (de && a && de.firstChild) a.appendChild(de.firstChild); });
      ex.parentNode.removeChild(ex);
    }
    instalable();
    vistas();
    referencia();
    modalesConHistorial();
  });
})();
