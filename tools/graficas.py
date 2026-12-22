"""Gráfica central de una infografía (estilo «Estadística Visual»).

Lee la especificación de infografias/spec/graficas-{asig}.json y dibuja un SVG exacto a escala,
con etiquetas KaTeX superpuestas en porcentajes (se renderizan en el generador).

Especificación de una gráfica:
{
  "titulo": "Encabezado corto de la figura",
  "nota": "Ejemplo: ...",                      # pie en cursivas (marca los datos de ejemplo)
  "x": [xmin, xmax], "y": [ymin, ymax],       # ventana en unidades del problema
  "ejes": true, "rejilla": true, "iso": false, # iso = misma escala en x y y (geometría)
  "paso": [1, 1], "marcas": true,             # separación de marcas y si se numeran
  "elementos": [ ... ]                         # en orden de dibujo
}
Elementos (todos aceptan "c": número de tarjeta 1-6 o "n" azul marino, "t" verde azulado,
"g" dorado, "m" gris; "dash": true para línea punteada; "w": grosor):
  {"f": "x**2-1", "dom": [a, b]}                 curva y = f(x)
  {"par": ["cos(t)", "sin(t)"], "t": [a, b]}      curva paramétrica
  {"seg": [[x1, y1], [x2, y2]], "flecha": true}   segmento (flecha al final opcional)
  {"pol": [[x, y], ...], "fill": true}            polígono
  {"circ": [h, k, r], "fill": true}               circunferencia
  {"elip": [h, k, a, b], "fill": true}            elipse con ejes paralelos a los de la figura
  {"area": {"f": "...", "g": "0", "dom": [a, b]}} región entre curvas (relleno tenue)
  {"vline": x0} / {"hline": y0}                   recta vertical u horizontal de lado a lado
  {"pt": [x, y], "lab": "tex", "pos": "ne"}       punto con etiqueta opcional
  {"tex": [x, y], "t": "tex", "pos": "c"}         etiqueta KaTeX
  {"ang": [vx, vy], "a": grados, "b": grados, "r": radio, "lab": "tex"}  arco de ángulo
  {"recto": [vx, vy], "a": grados, "r": lado}     marca de ángulo recto
  {"rect": [x, y, ancho, alto], "fill": true}     rectángulo (x, y = esquina inferior izquierda)
  {"lin": [[x, y], ...], "flecha": true}         línea quebrada abierta (cables, conectores)
  {"puerta": "and", "at": [x, y], "s": 1}         compuerta lógica (and, or, not, nand, nor, xor):
                                                  entradas en (x, y ± 0.4s) (NOT: (x, y)), salida en (x + 3s, y)
Otro tipo de gráfica: {"tipo": "ide", ...} es una ventana de editor con código (ver generar_infografias.py).
"""
import math, re

VW, VH = 820, 700  # caja del SVG (px); la figura escala con su contenedor
NOMBRES = {"n": "#16294F", "t": "#14838B", "g": "#D9A02B", "m": "#8A94A6", "k": "#2B3445"}
_SEGURO = {k: getattr(math, k) for k in ("sin", "cos", "tan", "sqrt", "exp", "log", "log10", "log2", "pi", "e", "atan", "asin", "acos", "floor")}
_SEGURO.update(abs=abs, min=min, max=max, sen=math.sin, ln=math.log)


def _ev(expr, **v):
    return eval(expr, {"__builtins__": {}}, {**_SEGURO, **v})


def _col(c, cols):
    if isinstance(c, int):
        return cols[c - 1] if 0 < c <= len(cols) else NOMBRES["n"]
    return NOMBRES.get(c or "n", c if str(c).startswith("#") else NOMBRES["n"])


class Lienzo:
    def __init__(self, g):
        self.x0, self.x1 = g["x"]; self.y0, self.y1 = g["y"]
        ml, mr, mt, mb = 58, 40, 30, 42  # márgenes para rótulos de ejes
        aw, ah = VW - ml - mr, VH - mt - mb
        sx, sy = aw / (self.x1 - self.x0), ah / (self.y1 - self.y0)
        if g.get("iso"):
            s = min(sx, sy); sx = sy = s
        self.sx, self.sy = sx, sy
        self.ox = ml + (aw - sx * (self.x1 - self.x0)) / 2
        self.oy = mb + (ah - sy * (self.y1 - self.y0)) / 2

    def X(self, x): return self.ox + (x - self.x0) * self.sx
    def Y(self, y): return VH - self.oy - (y - self.y0) * self.sy
    def P(self, x, y): return f"{self.X(x):.1f} {self.Y(y):.1f}"


def _trazo(pts, L):
    """Une puntos en trazos; corta donde la curva sale de la ventana o no existe."""
    d, abierto = [], False
    yl0, yl1 = L.y0 - (L.y1 - L.y0) * 0.5, L.y1 + (L.y1 - L.y0) * 0.5
    for x, y in pts:
        if y is None or not math.isfinite(y) or y < yl0 or y > yl1:
            abierto = False; continue
        d.append(("L" if abierto else "M") + L.P(x, y)); abierto = True
    return "".join(d)


def _muestras(f, a, b, n=480):
    res = []
    for i in range(n + 1):
        x = a + (b - a) * i / n
        try:
            y = float(_ev(f, x=x))
        except (ValueError, ZeroDivisionError, OverflowError):
            y = None
        res.append((x, y))
    return res


def dibujar(g, cols):
    """Devuelve (svg, etiquetas) donde etiquetas = [(xp %, yp %, tex, pos, color, tamaño)]."""
    L = Lienzo(g)
    clip = f'<clipPath id="CLIPID"><rect x="{L.X(L.x0):.1f}" y="{L.Y(L.y1):.1f}" width="{L.X(L.x1) - L.X(L.x0):.1f}" height="{L.Y(L.y0) - L.Y(L.y1):.1f}"/></clipPath>'
    fondo, cuerpo, labs = [], [], []
    px, py = g.get("paso", [1, 1])
    if g.get("rejilla", g.get("ejes", True)):
        i = math.ceil(L.x0 / px)
        while i * px <= L.x1 + 1e-9:
            fondo.append(f'<line x1="{L.X(i * px):.1f}" x2="{L.X(i * px):.1f}" y1="{L.Y(L.y0):.1f}" y2="{L.Y(L.y1):.1f}" stroke="#EDF0F5"/>'); i += 1
        j = math.ceil(L.y0 / py)
        while j * py <= L.y1 + 1e-9:
            fondo.append(f'<line x1="{L.X(L.x0):.1f}" x2="{L.X(L.x1):.1f}" y1="{L.Y(j * py):.1f}" y2="{L.Y(j * py):.1f}" stroke="#EDF0F5"/>'); j += 1
    if g.get("ejes", True):
        ex = 0 if L.y0 <= 0 <= L.y1 else L.y0
        ey = 0 if L.x0 <= 0 <= L.x1 else L.x0
        fondo.append(f'<line x1="{L.X(L.x0) - 8:.1f}" x2="{L.X(L.x1) + 10:.1f}" y1="{L.Y(ex):.1f}" y2="{L.Y(ex):.1f}" stroke="#2B3445" stroke-width="2" marker-end="url(#MKID)"/>')
        if not g.get("solo_x"):
            fondo.append(f'<line x1="{L.X(ey):.1f}" x2="{L.X(ey):.1f}" y1="{L.Y(L.y0) + 8:.1f}" y2="{L.Y(L.y1) - 10:.1f}" stroke="#2B3445" stroke-width="2" marker-end="url(#MKID)"/>')
        labs.append((L.X(L.x1) + 14, L.Y(ex) - 4, g.get("nx", "x"), "ne", "#2B3445", 1))
        if not g.get("solo_x"):
            labs.append((L.X(ey) + 6, L.Y(L.y1) - 16, g.get("ny", "y"), "e", "#2B3445", 1))
        if g.get("marcas", True):
            i = math.ceil(L.x0 / px)
            while i * px <= L.x1 + 1e-9:
                v = round(i * px, 6)
                if abs(v) > 1e-9 or g.get("solo_x"):
                    fondo.append(f'<line x1="{L.X(v):.1f}" x2="{L.X(v):.1f}" y1="{L.Y(ex) - 5:.1f}" y2="{L.Y(ex) + 5:.1f}" stroke="#2B3445" stroke-width="1.5"/>')
                    labs.append((L.X(v), L.Y(ex) + 8, _num(v, g.get("fmt_x")), "s", "#5A6478", 0.8))
                i += 1
            if not g.get("solo_x"):
                j = math.ceil(L.y0 / py)
                while j * py <= L.y1 + 1e-9:
                    v = round(j * py, 6)
                    if abs(v) > 1e-9:
                        fondo.append(f'<line x1="{L.X(ey) - 5:.1f}" x2="{L.X(ey) + 5:.1f}" y1="{L.Y(v):.1f}" y2="{L.Y(v):.1f}" stroke="#2B3445" stroke-width="1.5"/>')
                        labs.append((L.X(ey) - 8, L.Y(v), _num(v, g.get("fmt_y")), "w", "#5A6478", 0.8))
                    j += 1
    for e in g.get("elementos", []):
        c = _col(e.get("c"), cols); w = e.get("w", 3.2)
        st = f'stroke="{c}" stroke-width="{w}" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (' stroke-dasharray="9 7"' if e.get("dash") else "")
        rell = f'fill="{c}" fill-opacity="{e.get("op", 0.14)}"' if e.get("fill") else 'fill="none"'
        stp = st.replace('fill="none"', rell)
        if "f" in e:
            a, b = e.get("dom", [L.x0, L.x1])
            cuerpo.append(f'<path d="{_trazo(_muestras(e["f"], a, b), L)}" {st} clip-path="url(#CLIPID)"/>')
        elif "par" in e:
            a, b = e["t"]; pts = []
            for i in range(481):
                t = a + (b - a) * i / 480
                pts.append((_ev(e["par"][0], t=t), _ev(e["par"][1], t=t)))
            d = "".join(("M" if i == 0 else "L") + L.P(x, y) for i, (x, y) in enumerate(pts))
            cuerpo.append(f'<path d="{d}" {st} clip-path="url(#CLIPID)"/>')
        elif "seg" in e:
            (x1, y1), (x2, y2) = e["seg"]
            mk = ' marker-end="url(#MKID-' + c[1:] + ')"' if e.get("flecha") else ""
            cuerpo.append(f'<line x1="{L.X(x1):.1f}" y1="{L.Y(y1):.1f}" x2="{L.X(x2):.1f}" y2="{L.Y(y2):.1f}" {st}{mk}/>')
        elif "pol" in e:
            d = "M" + "L".join(L.P(x, y) for x, y in e["pol"]) + "Z"
            cuerpo.append(f'<path d="{d}" {stp}/>')
        elif "circ" in e:
            h, k, r = e["circ"]
            cuerpo.append(f'<ellipse cx="{L.X(h):.1f}" cy="{L.Y(k):.1f}" rx="{r * L.sx:.1f}" ry="{r * L.sy:.1f}" {stp}/>')
        elif "elip" in e:
            h, k, a_, b_ = e["elip"]
            cuerpo.append(f'<ellipse cx="{L.X(h):.1f}" cy="{L.Y(k):.1f}" rx="{a_ * L.sx:.1f}" ry="{b_ * L.sy:.1f}" {stp}/>')
        elif "rect" in e:
            x, y, ww, hh = e["rect"]
            cuerpo.append(f'<rect x="{L.X(x):.1f}" y="{L.Y(y + hh):.1f}" width="{ww * L.sx:.1f}" height="{hh * L.sy:.1f}" rx="{e.get("rx", 0)}" {stp}/>')
        elif "area" in e:
            A = e["area"]; a, b = A["dom"]; n = 200
            up = [(a + (b - a) * i / n, _ev(A["f"], x=a + (b - a) * i / n)) for i in range(n + 1)]
            dn = [(a + (b - a) * i / n, _ev(A.get("g", "0"), x=a + (b - a) * i / n)) for i in range(n, -1, -1)]
            d = "M" + "L".join(L.P(x, y) for x, y in up + dn) + "Z"
            cuerpo.append(f'<path d="{d}" fill="{c}" fill-opacity="{e.get("op", 0.16)}" stroke="none" clip-path="url(#CLIPID)"/>')
        elif "vline" in e:
            x = e["vline"]
            cuerpo.append(f'<line x1="{L.X(x):.1f}" x2="{L.X(x):.1f}" y1="{L.Y(L.y0):.1f}" y2="{L.Y(L.y1):.1f}" {st}/>')
        elif "hline" in e:
            y = e["hline"]
            cuerpo.append(f'<line x1="{L.X(L.x0):.1f}" x2="{L.X(L.x1):.1f}" y1="{L.Y(y):.1f}" y2="{L.Y(y):.1f}" {st}/>')
        elif "ang" in e:
            vx, vy = e["ang"]; a, b = math.radians(e["a"]), math.radians(e["b"]); r = e.get("r", 0.6)
            n = 40; pts = [(vx + r * math.cos(a + (b - a) * i / n), vy + r * math.sin(a + (b - a) * i / n)) for i in range(n + 1)]
            d = "M" + "L".join(L.P(x, y) for x, y in pts)
            if e.get("fill"):
                d2 = "M" + L.P(vx, vy) + "L" + "L".join(L.P(x, y) for x, y in pts) + "Z"
                cuerpo.append(f'<path d="{d2}" fill="{c}" fill-opacity="0.16" stroke="none"/>')
            cuerpo.append(f'<path d="{d}" stroke="{c}" stroke-width="{e.get("w", 2.5)}" fill="none"/>')
            if e.get("lab"):
                m = (a + b) / 2; rl = r * e.get("rl", 1.55)
                labs.append((L.X(vx + rl * math.cos(m)), L.Y(vy + rl * math.sin(m)), e["lab"], "c", c, e.get("s", 1)))
        elif "lin" in e:
            d = "M" + "L".join(L.P(x, y) for x, y in e["lin"])
            mk = ' marker-end="url(#MKID-' + c[1:] + ')"' if e.get("flecha") else ""
            cuerpo.append(f'<path d="{d}" {st}{mk}/>')
        elif "puerta" in e:
            cuerpo.append(_puerta(e["puerta"], *e["at"], e.get("s", 1), c, L, e.get("w", 3)))
        elif "recto" in e:
            vx, vy = e["recto"]; a = math.radians(e.get("a", 0)); r = e.get("r", 0.35)
            u = (math.cos(a), math.sin(a)); v = (-u[1], u[0])
            p1 = (vx + r * u[0], vy + r * u[1]); p2 = (p1[0] + r * v[0], p1[1] + r * v[1]); p3 = (vx + r * v[0], vy + r * v[1])
            cuerpo.append(f'<path d="M{L.P(*p1)}L{L.P(*p2)}L{L.P(*p3)}" stroke="{c}" stroke-width="2" fill="none"/>')
        if "pt" in e:
            x, y = e["pt"]
            cuerpo.append(f'<circle cx="{L.X(x):.1f}" cy="{L.Y(y):.1f}" r="{e.get("r", 6.5)}" fill="{c if not e.get("hueco") else "#FFFFFF"}" stroke="{c}" stroke-width="2.5"/>')
            if e.get("lab"):
                labs.append((L.X(x), L.Y(y), e["lab"], e.get("pos", "ne"), c, e.get("s", 1)))
        if "tex" in e:
            x, y = e["tex"]
            labs.append((L.X(x), L.Y(y), e["t"], e.get("pos", "c"), c, e.get("s", 1)))
        elif e.get("lab") and ("seg" in e or "f" in e) and "en" in e:
            x, y = e["en"]
            labs.append((L.X(x), L.Y(y), e["lab"], e.get("pos", "c"), c, e.get("s", 1)))
    colores = {c for c in cols} | set(NOMBRES.values())
    mks = "".join(f'<marker id="MKID-{c[1:]}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="{c}"/></marker>' for c in sorted(colores))
    defs = f'<defs>{clip}<marker id="MKID" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2B3445"/></marker>{mks}</defs>'
    svg = f'<svg viewBox="0 0 {VW} {VH}" aria-hidden="true">{defs}{"".join(fondo)}{"".join(cuerpo)}</svg>'
    etiquetas = [(x / VW * 100, y / VH * 100, t, p, col, s) for x, y, t, p, col, s in labs]
    return svg, etiquetas


def _puerta(tipo, x0, y, s, c, L, w):
    """Símbolo ANSI de una compuerta; las coordenadas van en unidades de la figura."""
    P = lambda dx, dy: L.P(x0 + dx * s, y + dy * s)
    r = 0.8 * s * L.sx
    st = f'stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"'
    body, leads = "", []
    t = tipo.lower()
    neg = t in ("nand", "nor", "not")
    base = {"nand": "and", "nor": "or"}.get(t, t)
    fin = 2.3
    if base == "and":
        body = f'<path d="M{P(0.5, 0.8)}L{P(1.5, 0.8)}A{r:.1f} {r:.1f} 0 0 1 {P(1.5, -0.8)}L{P(0.5, -0.8)}Z" fill="#FFFFFF" {st}/>'
        leads = [((0, 0.4), (0.5, 0.4)), ((0, -0.4), (0.5, -0.4))]
    elif base in ("or", "xor"):
        body = f'<path d="M{P(0.4, 0.8)}Q{P(0.8, 0)} {P(0.4, -0.8)}Q{P(1.6, -0.8)} {P(2.3, 0)}Q{P(1.6, 0.8)} {P(0.4, 0.8)}Z" fill="#FFFFFF" {st}/>'
        if base == "xor":
            body += f'<path d="M{P(0.18, 0.8)}Q{P(0.58, 0)} {P(0.18, -0.8)}" fill="none" {st}/>'
        e = 0.33 if base == "xor" else 0.55
        leads = [((0, 0.4), (e, 0.4)), ((0, -0.4), (e, -0.4))]
    elif base == "not":
        body = f'<path d="M{P(0.6, 0.7)}L{P(1.95, 0)}L{P(0.6, -0.7)}Z" fill="#FFFFFF" {st}/>'
        leads = [((0, 0), (0.6, 0))]; fin = 1.95
    if neg:
        rb = 0.14 * s * L.sx
        body += f'<circle cx="{L.X(x0 + (fin + 0.14) * s):.1f}" cy="{L.Y(y):.1f}" r="{rb:.1f}" fill="#FFFFFF" {st}/>'
        fin += 0.28
    leads.append(((fin, 0), (3, 0)))
    ls = "".join(f'<path d="M{P(*a)}L{P(*b)}" fill="none" {st}/>' for a, b in leads)
    return ls + body


def _num(v, fmt=None):
    if fmt == "pi":
        k = round(v / math.pi * 2)  # múltiplos de π/2
        if k == 0: return "0"
        num = {1: r"\frac{\pi}{2}", -1: r"-\frac{\pi}{2}", 2: r"\pi", -2: r"-\pi"}.get(k)
        if num: return num
        return (r"\frac{%d\pi}{2}" % k) if k % 2 else (r"%d\pi" % (k // 2))
    if fmt == "grados":
        return f"{v:g}^\\circ"
    return f"{v:g}".replace("-", "-")


def textos(g):
    """Todas las cadenas KaTeX de la gráfica (para pre-renderizarlas)."""
    _, labs = dibujar(g, ["#000000"] * 8)
    return {t for _, _, t, _, _, _ in labs}
