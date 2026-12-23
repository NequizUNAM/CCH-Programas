#!/usr/bin/env python3
"""Genera las páginas de infografías (carpeta oculta infografias/) desde infografias/spec/*.json.

Uso:
  npm i katex@0.16.9 lucide@0.468.0      # una vez, en cualquier carpeta
  NODE_PATH=<esa carpeta>/node_modules python3 tools/generar_infografias.py

Escribe infografias/{asig}.html (una página por materia con todas sus infografías).
Las fórmulas se pre-renderizan con KaTeX y los íconos con Lucide (SVG en línea),
así la página solo carga la hoja de KaTeX y las fuentes; html-to-image y jsPDF
se cargan al exportar. Diseño: skill «infografia-guia-visual», plantilla C, con el estilo «Estadística Visual» (v2).
"""
import html, json, math, os, re, subprocess, sys, unicodedata
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import graficas

RAIZ = Path(__file__).resolve().parent.parent
CARPETA = RAIZ / "infografias"
ASIGS = ["est1", "est2", "mat1", "mat2", "mat3", "mat4", "cib1", "cib2"]
PIE = "Consulta rápida · Programa de Estudios 2024 · CCH Plantel Oriente · Autor: Pedro Nequiz · 2026"
ICONO_MATERIA = {"Matemáticas": "drafting-compass", "Estadística": "chart-column", "Cibernética": "cpu"}
E = html.escape

# Estilo «Estadística Visual» (v2, 2026-12-21): paleta sobria de libro ilustrado, sin cambiar los specs.
# Cada color de componente del spec se traduce a su tono de la nueva paleta (el mapeo 1 a 1 se conserva).
PALETA_EV = {"#0F9D8A": "#14838B", "#F27D24": "#D9661F", "#7C4DFF": "#6B46C1", "#2E7CF6": "#2B7BBF",
             "#DC4C46": "#C0392B", "#16A34A": "#2F855A", "#C0398B": "#A8327A", "#C99A2E": "#B8860B"}
ACENTO_AREA = {"Estadística": "#14838B", "Matemáticas": "#1F5FA8", "Cibernética": "#0E7490"}
def color_ev(c): return PALETA_EV.get(c.upper(), c)

# ---------- color ----------
def _hex(c): c = c.lstrip("#"); return [int(c[i:i + 2], 16) for i in (0, 2, 4)]
def _lin(v): v /= 255; return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
def lum(c): r, g, b = (_lin(x) for x in _hex(c)); return 0.2126 * r + 0.7152 * g + 0.0722 * b
def contraste(a, b): la, lb = sorted((lum(a), lum(b)), reverse=True); return (la + 0.05) / (lb + 0.05)
def mezcla(c, d, t): return "#" + "".join(f"{round(x + (y - x) * t):02X}" for x, y in zip(_hex(c), _hex(d)))
def oscuro(c, meta=4.6):
    """Tono oscuro del color con contraste ≥ 4.5:1 sobre blanco (regla del skill)."""
    t = 0.0
    while contraste(mezcla(c, "#000000", t), "#FFFFFF") < meta and t < 1: t += 0.02
    return mezcla(c, "#000000", t)

# ---------- íconos por concepto ----------
def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    return "".join(ch for ch in s if unicodedata.category(ch) != "Mn")

ICONOS = [
    (r"\bmedia\b|promedio|esperanza|valor esperado", "scale"), (r"mediana", "align-center-vertical"), (r"moda\b", "trophy"),
    (r"varianza|desviacion|dispersion", "move-horizontal"), (r"rango|recorrido", "ruler"), (r"cuartil|percentil|decil|caja", "box-select"),
    (r"frecuencia acumulada|acumulad", "chart-line"), (r"frecuencia relativa|porcentaje|proporcion|%", "percent"), (r"frecuencia", "hash"),
    (r"histograma|barras", "chart-column"), (r"pastel|circular|sector", "chart-pie"), (r"poligono", "chart-spline"),
    (r"correlacion|dispersion|regresion|recta de ajuste|nube", "chart-scatter"), (r"pendiente", "trending-up"),
    (r"poblacion", "users"), (r"muestra|muestreo", "user"), (r"variable", "variable"), (r"\bdatos?\b", "database"),
    (r"probabilidad|azar|aleatori", "dices"), (r"\bdados?\b", "dice-5"), (r"moneda", "coins"), (r"espacio muestral|evento|suceso", "layout-grid"),
    (r"arbol|etapa", "list-tree"), (r"conteo|permutacion|combinacion|factorial|multiplicativ", "shuffle"), (r"condicional|independ", "git-branch"),
    (r"binomial|bernoulli|exito", "circle-check"), (r"poisson|tasa|ocurrenc", "timer"), (r"normal|campana|estandar|tipificad|\bz\b", "activity"),
    (r"intervalo|confianza|margen|error", "brackets"), (r"hipotesis|prueba|significancia|rechaz", "scale"), (r"teorema|limite central", "lightbulb"),
    (r"suma|sumatoria|serie|sigma", "sigma"), (r"raiz|radical", "square-function"), (r"potencia|exponente|exponencial|crecimiento", "trending-up"),
    (r"decrec|decaimiento|vida media|enfriamiento", "trending-down"), (r"logaritm", "spline"), (r"fraccion|division|cociente|razon", "divide"),
    (r"multiplic|producto", "x"), (r"resta|diferencia|negativ", "minus"), (r"igualdad|ecuacion|equivalen", "equal"),
    (r"desigualdad|inecuacion|mayor|menor", "chevrons-right-left"), (r"funcion|dominio|imagen|grafica", "square-function"),
    (r"parabola|cuadratic|vertice", "spline"), (r"recta|lineal|segmento", "move-diagonal"), (r"paralel", "align-horizontal-distribute-center"),
    (r"perpendicular|ortogonal", "crosshair"), (r"angulo|bisectriz|grados|radian", "triangle-right"), (r"triangul|cateto|hipotenusa|pitagoras", "triangle"),
    (r"circunferencia|circulo|\bradio\b|diametro|cuerda|tangente|arco", "circle-dot"), (r"elipse|foco|excentricidad", "orbit"), (r"hiperbola|asintota", "infinity"),
    (r"conica|cono", "cone"), (r"seno|coseno|trigonometr|periodo|amplitud|onda|senoide", "waves"), (r"poligono|hexagono|pentagono", "hexagon"),
    (r"area|superficie", "square-dashed"), (r"perimetro|contorno", "scan"), (r"volumen|caja", "box"), (r"semejan|escala|ampliacion|thales|tales", "copy"),
    (r"congruen|criterio", "badge-check"), (r"plano|cartesian|coordenada|cuadrante|\bejes?\b", "locate"), (r"punto medio|distancia", "map-pin"),
    (r"sistema|metodo", "list-ordered"), (r"matriz|determinante|tabla", "table"), (r"numero|entero|natural|racional|real|irracional", "hash"),
    (r"conjunto|venn|union|intersec", "circle-dashed"), (r"polinomio|monomio|termino|coeficiente", "superscript"), (r"factor|factoriz", "parentheses"),
    (r"binari|\bbits?\b|byte|decimal|hexadecimal|octal|\bbase\b", "binary"), (r"compuerta|and\b|or\b|not\b|xor|logic|booleana|verdad", "toggle-right"),
    (r"circuito|sumador|chip|integrado", "cpu"), (r"memoria|registro|ram", "memory-stick"), (r"algoritmo|diagrama de flujo|flujo", "workflow"),
    (r"decision|condicion|if\b|switch|seleccion", "git-branch"), (r"ciclo|bucle|while|for\b|repeti|iteraci", "repeat"),
    (r"clase|objeto|instancia|uml", "boxes"), (r"herencia|subclase|superclase|jerarquia", "network"), (r"encapsul|privad|acceso|modificador", "lock"),
    (r"polimorf|sobrecarga|sobrescrit", "shuffle"), (r"metodo|funcion|procedimiento|parametro|argumento", "braces"), (r"constructor|new\b", "hammer"),
    (r"atributo|campo|propiedad", "tag"), (r"interfaz grafica|ventana|frame|swing|jframe|panel", "app-window"), (r"boton|evento|listener|clic", "mouse-pointer-click"),
    (r"excepcion|error|try|catch", "bug"), (r"arreglo|array|vector|lista|indice", "list"), (r"cadena de caracteres|string|\btexto\b|caracter", "type"),
    (r"entrada|salida|scanner|lectura|imprim|println", "keyboard"), (r"compila|jvm|bytecode|java", "file-code"), (r"terminal|consola", "terminal"),
    (r"control|retroaliment|lazo|realimenta", "refresh-cw"), (r"sistema|cibernet|caja negra", "blocks"), (r"informacion|comunicacion|mensaje|canal|\bradio\b", "radio"),
    (r"\bred\b|internet|protocolo", "network"), (r"\bdatos?\b|\btipos?\b", "database"), (r"operador", "ampersand"), (r"constante", "pin"), (r"asignaci", "pen-tool"),
]
FALLBACK = {
    "Matemáticas": ["ruler", "pencil", "compass", "pi", "target", "puzzle", "lightbulb", "grid-3x3", "focus", "milestone"],
    "Estadística": ["chart-no-axes-column", "search", "clipboard-list", "gauge", "target", "lightbulb", "list-checks", "goal", "flag", "sliders-horizontal"],
    "Cibernética": ["code-xml", "settings", "component", "puzzle", "layers", "cog", "lightbulb", "server", "package", "route"],
}

def elegir_iconos(tarjetas, area):
    usados, res = set(), []
    for t in tarjetas:
        txt = norm(" ".join([t["concepto"], t.get("concepto", ""), t.get("visual", "")]))
        txt2 = norm(t["definicion"])
        nombre = None
        for fuente in (txt, txt2):
            for rx, ic in ICONOS:
                if ic not in usados and re.search(rx, fuente):
                    nombre = ic; break
            if nombre: break
        if not nombre:
            nombre = next(i for i in FALLBACK[area] if i not in usados)
        usados.add(nombre); res.append(nombre)
    return res

# ---------- mini visuales (SVG lineal en el color de la tarjeta) ----------
W, H = 300, 150
def _svg(body, label):
    return (f'<svg viewBox="0 0 {W} {H}" role="img" aria-label="{E(label)}" preserveAspectRatio="xMidYMid meet">'
            f'<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">{body}</g></svg>')
EJES = '<path class="ax" d="M20 130 H285 M30 140 V12"/>'
def _curva(f, x0, x1, n=60):
    pts = [(x0 + (x1 - x0) * i / n) for i in range(n + 1)]
    return " ".join(("M" if i == 0 else "L") + f"{x:.1f} {f(x):.1f}" for i, x in enumerate(pts))
def v_campana(h):
    f = lambda x: 125 - 100 * math.exp(-((x - 155) / 42) ** 2)
    som = ""
    if re.search(r"area|sombread|bandas|colas", h):
        som = '<path class="fill" d="' + _curva(f, 120, 190, 20) + ' L190 125 L120 125 Z"/>'
    return EJES.replace("V12", "V20").replace("M20 130", "M20 125") + som + f'<path d="{_curva(f, 30, 280)}"/>'
def v_hist(h):
    alt = [30, 62, 95, 78, 48, 22]
    return EJES + "".join(f'<rect class="fill" x="{45 + i * 38}" y="{130 - a}" width="38" height="{a}"/>' for i, a in enumerate(alt))
def v_barras(h):
    alt = [40, 85, 110, 70, 35]
    return EJES + "".join(f'<rect class="fill" x="{55 + i * 46}" y="{130 - a}" width="24" height="{a}" rx="3"/>' for i, a in enumerate(alt))
def v_pastel(h):
    return ('<circle cx="150" cy="75" r="60"/><path class="fill" d="M150 75 L150 15 A60 60 0 0 1 207 94 Z"/>'
            '<path d="M150 75 L93 56"/>')
def v_disp(h):
    pts = [(50, 110), (75, 100), (95, 104), (120, 86), (140, 80), (165, 70), (185, 62), (210, 55), (235, 40), (260, 34)]
    return EJES + "".join(f'<circle class="dot" cx="{x}" cy="{y}" r="5"/>' for x, y in pts) + '<path class="dash" d="M40 116 L275 28"/>'
def v_venn(h):
    if re.search(r"sin interse|disjunt|excluy", h):
        return '<circle class="fill" cx="90" cy="75" r="50"/><circle class="fill" cx="210" cy="75" r="50"/>'
    if re.search(r"b resaltado", h):
        return '<circle cx="120" cy="75" r="52"/><circle class="fill" cx="180" cy="75" r="52"/>'
    return '<circle class="fill" cx="120" cy="75" r="52"/><circle cx="180" cy="75" r="52"/>'
def v_subconj(h):
    return '<circle cx="150" cy="75" r="62"/><circle class="fill" cx="170" cy="88" r="28"/>'
def v_arbol(h):
    return ('<path d="M40 75 L130 35 M40 75 L130 115 M150 35 L250 15 M150 35 L250 55 M150 115 L250 95 M150 115 L250 135"/>'
            '<circle class="dot" cx="40" cy="75" r="6"/>' + "".join(f'<circle class="dot" cx="{x}" cy="{y}" r="6"/>' for x, y in
            [(140, 35), (140, 115), (255, 15), (255, 55), (255, 95), (255, 135)]))
def v_boxplot(h):
    return ('<path d="M30 75 H80 M220 75 H270 M30 60 V90 M270 60 V90"/><rect class="fill" x="80" y="50" width="140" height="50" rx="4"/>'
            '<path d="M140 50 V100" stroke-width="4"/>')
def v_tabla(h):
    s = '<rect x="40" y="18" width="220" height="114" rx="6"/><rect class="fill" x="40" y="18" width="220" height="24"/>'
    s += "".join(f'<path d="M40 {42 + 22.5 * i} H260"/>' for i in range(1, 4))
    s += "".join(f'<path d="M{40 + 73.3 * i:.0f} 18 V132"/>' for i in (1, 2))
    return s
def v_rejilla(h):
    m = re.search(r"(\d+)\s*[×x]\s*(\d+)", h); fil, col = (int(m.group(1)), int(m.group(2))) if m else (6, 6)
    lado = min(140 / fil, 260 / col); x0 = 150 - col * lado / 2; y0 = 75 - fil * lado / 2
    return "".join(f'<rect x="{x0 + lado * c:.1f}" y="{y0 + lado * r:.1f}" width="{lado:.1f}" height="{lado:.1f}"{" class=\"fill\"" if (r + c) % 3 == 0 else ""} stroke-width="{2 if lado < 18 else 3}"/>'
                   for r in range(fil) for c in range(col))
def v_parabola(h):
    f = lambda x: 118 - ((x - 150) / 55) ** 2 * 26
    s = EJES + f'<path d="{_curva(f, 45, 255)}"/>'
    s += '<circle class="dot" cx="150" cy="118" r="6"/>' if re.search(r"vertice|elementos|v y", h) else ""
    return s
def v_hiperbola(h):
    a = lambda s: _curva(lambda x: 75 + s * 32 * math.sqrt(max(((x - 150) / 40) ** 2 - 1, 0)), 0, 0)
    d = ""
    for lado in (1, -1):
        xs = [150 + lado * (40 + i * 3) for i in range(0, 36)]
        for sg in (1, -1):
            pts = [(x, 75 - sg * 32 * math.sqrt(((x - 150) / 40) ** 2 - 1)) for x in xs]
            d += "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in pts) + " "
    return f'<path class="dash" d="M40 125 L260 25 M40 25 L260 125"/><path d="{d}"/>'
def v_elipse(h):
    return ('<ellipse class="fill" cx="150" cy="75" rx="110" ry="55"/><circle class="dot" cx="58" cy="75" r="5"/>'
            '<circle class="dot" cx="242" cy="75" r="5"/>')
def v_circ(h):
    return '<circle class="fill" cx="150" cy="75" r="60"/><circle class="dot" cx="150" cy="75" r="5"/><path d="M150 75 L203 47"/>'
def v_seno(h):
    f = lambda x: 75 - 45 * math.sin((x - 30) / 250 * 2 * math.pi)
    return '<path class="ax" d="M20 75 H285 M30 140 V10"/>' + f'<path d="{_curva(f, 30, 280, 80)}"/>'
def v_log(h):
    f = lambda x: 125 - 40 * math.log((x - 25) / 15) if x > 40 else 125
    return EJES + f'<path d="{_curva(f, 41, 280)}"/>'
def v_exp(h):
    f = lambda x: max(128 - 6 * math.exp((x - 30) / 80), 12)
    return EJES + f'<path d="{_curva(f, 32, 280)}"/>'
def v_decay(h):
    f = lambda x: 30 + 95 * (1 - math.exp(-(x - 30) / 60)) if False else 125 - 95 * math.exp(-(x - 30) / 60)
    return EJES + f'<path d="{_curva(f, 32, 280)}"/>'
def v_curva(h):
    f = lambda x: 110 - 70 * math.sin((x - 30) / 250 * math.pi)
    return EJES + f'<path d="{_curva(f, 30, 280)}"/>'
def v_curva_area(h):
    f = lambda x: 110 - 70 * math.sin((x - 30) / 250 * math.pi)
    return EJES + '<path class="fill" d="' + _curva(f, 100, 200, 20) + ' L200 130 L100 130 Z"/>' + f'<path d="{_curva(f, 30, 280)}"/>'
def v_tri_rect(h):
    return '<path class="fill" d="M60 125 L240 125 L60 25 Z"/><path d="M60 110 H75 V125"/>'
def v_tri(h):
    return '<path class="fill" d="M45 125 L255 125 L170 22 Z"/>'
def v_rectas(h):
    if re.search(r"transversal", h): return '<path d="M30 105 L270 45 M30 135 L270 75"/><path d="M110 10 L180 140"/>'
    if re.search(r"paralel", h): return '<path d="M30 110 L270 50 M30 135 L270 75"/>'
    if re.search(r"perpendicular|90", h): return '<path d="M60 130 L240 20 M70 40 L230 120"/><path d="M142 72 l10 6 l-6 10" stroke-width="2"/>'
    if re.search(r"cortan|secante|theta|θ|transversal|encimad", h): return '<path d="M30 125 L270 25 M30 40 L270 115"/>'
    return EJES + '<path d="M40 120 L270 30"/><circle class="dot" cx="90" cy="100" r="6"/><circle class="dot" cx="210" cy="54" r="6"/>'
def v_recta_num(h):
    s = '<path d="M20 75 H280"/>' + "".join(f'<path d="M{30 + 30 * i} 67 V83" stroke-width="2"/>' for i in range(9))
    return s + '<circle class="dot" cx="150" cy="75" r="7"/>'
def v_plano(h):
    return '<path class="ax" d="M20 75 H280 M150 10 V140"/><rect class="fill" x="150" y="10" width="130" height="65" opacity=".5"/><circle class="dot" cx="215" cy="42" r="6"/>'
def v_and(h):
    return '<path d="M30 55 H100 M30 95 H100 M210 75 H270"/><path class="fill" d="M100 35 H160 A40 40 0 0 1 160 115 H100 Z"/>'
def v_or(h):
    return '<path d="M30 55 H112 M30 95 H112 M215 75 H270"/><path class="fill" d="M95 35 Q150 35 215 75 Q150 115 95 115 Q125 75 95 35 Z"/>'
def v_not(h):
    return '<path d="M30 75 H100 M205 75 H270"/><path class="fill" d="M100 40 L190 75 L100 110 Z"/><circle cx="197" cy="75" r="7"/>'
def v_rombo(h):
    return ('<path class="fill" d="M150 20 L210 65 L150 110 L90 65 Z"/><path d="M210 65 H270 M150 110 V140 M90 65 H30"/>')
def v_bloques(h):
    s = '<rect class="fill" x="15" y="50" width="70" height="50" rx="8"/><rect class="fill" x="115" y="50" width="70" height="50" rx="8"/><rect class="fill" x="215" y="50" width="70" height="50" rx="8"/>'
    s += '<path d="M85 75 H113 M185 75 H213"/><path d="M105 68 l8 7 l-8 7 M205 68 l8 7 l-8 7"/>'
    if re.search(r"lazo|regreso|ciclo|retro", h): s += '<path class="dash" d="M250 100 V130 H50 V100"/>'
    return s
def v_uml(h):
    if re.search(r"arbol|jerarquia|dos clases|herencia|persona", h):
        return ('<rect class="fill" x="105" y="10" width="90" height="45" rx="4"/><rect x="40" y="95" width="90" height="45" rx="4"/>'
                '<rect x="170" y="95" width="90" height="45" rx="4"/><path d="M85 95 V75 H215 V95 M150 75 V65"/><path d="M142 65 L150 55 L158 65 Z"/>')
    return '<rect x="85" y="10" width="130" height="130" rx="6"/><rect class="fill" x="85" y="10" width="130" height="36" rx="6"/><path d="M85 90 H215"/>'
def v_ventana(h):
    return ('<rect x="40" y="15" width="220" height="120" rx="8"/><path d="M40 40 H260"/><circle class="dot" cx="56" cy="28" r="4"/>'
            '<rect x="60" y="58" width="120" height="18" rx="4"/><rect x="60" y="88" width="120" height="18" rx="4"/><rect class="fill" x="195" y="100" width="50" height="22" rx="6"/>')
def v_terminal(h):
    return '<rect x="40" y="20" width="220" height="110" rx="8"/><path d="M65 60 l20 15 l-20 15 M100 95 H150"/>'
def v_escala(h):
    return '<rect x="30" y="60" width="240" height="30" rx="15"/><rect class="fill" x="30" y="60" width="160" height="30" rx="15"/><path d="M30 105 V115 M270 105 V115 M150 105 V112" stroke-width="2"/>'
def v_barra_div(h):
    return "".join(f'<rect{" class=\"fill\"" if i % 2 == 0 else ""} x="{30 + i * 60}" y="55" width="60" height="40"/>' for i in range(4))
def v_dados(h):
    return ('<rect class="fill" x="45" y="35" width="80" height="80" rx="14"/><circle class="dot" cx="68" cy="58" r="6"/><circle class="dot" cx="102" cy="92" r="6"/>'
            '<circle cx="205" cy="75" r="40"/><circle cx="205" cy="75" r="28" stroke-width="2"/>')
def v_balanza(h):
    return '<path d="M150 20 V130 M100 130 H200 M60 45 H240"/><path class="fill" d="M35 90 Q60 115 85 90 Z M215 90 Q240 115 265 90 Z"/><path d="M60 45 L35 90 M60 45 L85 90 M240 45 L215 90 M240 45 L265 90" stroke-width="2"/>'
def v_escalera(h):
    return '<path class="fill" d="M30 130 H90 V100 H150 V70 H210 V40 H270 V130 Z"/>'
def v_tiempo(h):
    return '<path d="M20 75 H280"/>' + "".join(f'<circle class="dot" cx="{50 + i * 67}" cy="75" r="9"/>' for i in range(4))
def v_bits(h):
    return "".join(f'<rect{" class=\"fill\"" if i in (0, 2, 3) else ""} x="{30 + i * 60}" y="50" width="50" height="50" rx="6"/>' for i in range(4))
def v_ciclo(h):
    return ('<circle cx="150" cy="75" r="55"/>' + "".join(f'<circle class="dot" cx="{150 + 55 * math.cos(a):.1f}" cy="{75 + 55 * math.sin(a):.1f}" r="9"/>' for a in (0, math.pi / 2, math.pi, 3 * math.pi / 2)))

VISUALES = [
    (r"campana|normal|colas", v_campana), (r"histograma", v_hist), (r"pastel", v_pastel), (r"barras|grafica de barras|fdp|frecuencia relativa", v_barras),
    (r"nube de puntos|dispersion", v_disp), (r"venn", v_venn), (r"conjuntos anidados|subconjunto", v_subconj), (r"arbol de dos etapas|arbol de tipos", v_arbol),
    (r"diagrama de caja", v_boxplot), (r"casillas", v_bits), (r"rejilla|cuadricula|mapa 4", v_rejilla), (r"tabla", v_tabla),
    (r"uml|clases|arbol|jerarquia|dos clases|figura →", v_uml), (r"hiperbola", v_hiperbola), (r"elipse", v_elipse), (r"parabola", v_parabola),
    (r"circunferencia|circulo|sector", v_circ), (r"senoide|onda", v_seno), (r"logarit", v_log), (r"exponencial|curva creciente", v_exp),
    (r"curva decreciente|baja hacia", v_decay), (r"sombread|area", v_curva_area), (r"curva|grafica con|familia", v_curva), (r"triangulo rectangulo|30-60|45-45|catetos|triangulos? de cambio", v_tri_rect),
    (r"triangulo|triangulos|tres segmentos", v_tri), (r"compuerta and|74ls08|xor", v_and), (r"compuerta or", v_or), (r"compuerta not", v_not),
    (r"rombo", v_rombo), (r"bloque|bloques|flujo|cadena|lazo|→|capas|sumadores|evento|secuencia|simbolos", v_bloques),
    (r"ventana|barra con menu|encabezado", v_ventana), (r"terminal", v_terminal), (r"escala de 0", v_escala), (r"barra dividida|barras apiladas", v_barra_div),
    (r"moneda|\bdados?\b", v_dados), (r"balanza", v_balanza), (r"escalera", v_escalera), (r"linea del tiempo", v_tiempo),
    (r"bits|pesos|interruptor", v_bits), (r"ciclo|interconectados", v_ciclo),
    (r"recta con negativos|corchetes|recta con puntos|recta con pares|intervalos|recta cortada", v_recta_num),
    (r"plano|ejes|cuadrante", v_plano), (r"\brectas?\b|segmento|paralel|perpendic|90", v_rectas),
]
OMITIR = r"capsula|interconectados|circulo, barra|tres planos|que converge|media parabola|recta cortada"
def visual(hint):
    h = norm(hint)
    if re.search(OMITIR, h): return None
    for rx, fn in VISUALES:
        if re.search(rx, h): return _svg(fn(h), hint)
    return None

# ---------- piezas HTML ----------
def tam_formula(tex):
    n = len(re.sub(r"\\[a-zA-Z]+|[{}^_ ]", "x", tex))
    return 38 if n < 26 else 34 if n < 42 else 30 if n < 60 else 26

def tarjeta(t, ico_svg, tex_html, sin_visual=False):
    c = color_ev(t["color"]); cd = oscuro(c); cp = mezcla(c, "#FFFFFF", 0.9)
    partes = [f'<div class="ig-ico">{ico_svg}</div>',
              f'<h3 class="ig-ct"><span class="ig-num">{t["n"]}</span><span class="ig-cn">{E(t["concepto"])}</span></h3>']
    if "formula_latex" in t:
        partes.append(f'<div class="ig-fx" style="--fs:{tam_formula(t["formula_latex"])}px"><div class="ig-fxi">{tex_html}</div></div>')
    elif "codigo" in t:
        partes.append(f'<div class="ig-code"><div class="ig-bar" aria-hidden="true"><i></i><i></i><i></i></div><pre><code>{E(t["codigo"])}</code></pre></div>')
    if t["definicion"].strip(): partes.append(f'<p class="ig-def">{E(t["definicion"])}</p>')
    vis = visual(t["visual"]) if t.get("visual") and not sin_visual else None
    if vis: partes.append(f'<div class="ig-vis">{vis}</div>')
    clase = "ig-card" + ("" if ("formula_latex" in t or "codigo" in t) else " ig-solo")
    return (f'<article class="{clase}" style="--c:{c};--cd:{cd};--cp:{cp}">' + "".join(partes) + "</article>"), (vis is not None)

POS = {"ne", "nw", "se", "sw", "n", "s", "e", "w", "c"}
JAVA_KW = set("""abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for
 goto if implements import instanceof int interface long native new package private protected public return short static super switch synchronized
 this throw throws try void volatile while var true false null""".split())
JAVA_TOK = re.compile(r'(?P<com>//[^\n]*|/\*.*?\*/)|(?P<str>"(?:\\.|[^"\\])*"|\'(?:\\.|[^\'\\])\')|(?P<ann>@\w+)|(?P<num>\b\d+(?:\.\d+)?[fFdDlL]?\b)'
                      r'|(?P<id>[A-Za-z_]\w*)(?P<par>\s*\()?|(?P<otro>.)', re.S)

def java_html(linea):
    """Resalta una línea de Java (o pseudocódigo) con las clases ig-k, ig-y, ig-s, ig-n, ig-m, ig-a, ig-r."""
    out = []
    for m in JAVA_TOK.finditer(linea):
        k = m.lastgroup
        if m.group("com"): out.append(f'<span class="ig-r">{E(m.group("com"))}</span>')
        elif m.group("str"): out.append(f'<span class="ig-s">{E(m.group("str"))}</span>')
        elif m.group("ann"): out.append(f'<span class="ig-a">{E(m.group("ann"))}</span>')
        elif m.group("num"): out.append(f'<span class="ig-n">{E(m.group("num"))}</span>')
        elif m.group("id"):
            w = m.group("id"); par = m.group("par") or ""
            if w in JAVA_KW: out.append(f'<span class="ig-k">{w}</span>{E(par)}')
            elif par: out.append(f'<span class="ig-m">{w}</span>{E(par)}')
            elif w[0].isupper(): out.append(f'<span class="ig-y">{w}</span>')
            else: out.append(E(w))
        else: out.append(E(m.group(0)))
    return "".join(out)

def consola_html(txt):
    """Texto de consola; lo que va entre «» es lo que teclea el usuario."""
    return re.sub(r"«(.*?)»", lambda m: f'<b class="ig-in">{m.group(1)}</b>', E(txt))

def vista_html(v):
    """Ventana Swing simulada: menú opcional y filas de componentes."""
    filas = []
    for fila in v.get("filas", []):
        celdas = []
        for c in fila:
            if "label" in c: celdas.append(f'<span class="sw-l">{E(c["label"])}</span>')
            elif "campo" in c: celdas.append(f'<span class="sw-f">{E(c["campo"])}</span>')
            elif "boton" in c: celdas.append(f'<span class="sw-b">{E(c["boton"])}</span>')
            elif "check" in c: celdas.append(f'<span class="sw-c{" on" if c.get("on") else ""}"><i></i>{E(c["check"])}</span>')
            elif "radio" in c: celdas.append(f'<span class="sw-r{" on" if c.get("on") else ""}"><i></i>{E(c["radio"])}</span>')
            elif "area" in c: celdas.append(f'<span class="sw-a">{"<br>".join(E(x) for x in c["area"].split(chr(10)))}</span>')
        filas.append(f'<div class="sw-row">{"".join(celdas)}</div>')
    menu = ""
    if v.get("menu"):
        abierto = v.get("abierto", {})
        items = []
        for m in v["menu"]:
            sub = ""
            if m in abierto:
                sub = '<span class="sw-dd">' + "".join('<i class="sw-sep"></i>' if x == "---" else f'<span>{E(x)}</span>' for x in abierto[m]) + "</span>"
            items.append(f'<span class="sw-m{" on" if sub else ""}">{E(m)}{sub}</span>')
        menu = f'<div class="sw-menu">{"".join(items)}</div>'
    return (f'<div class="sw-win"><div class="sw-tit"><span>{E(v.get("titulo", ""))}</span><i></i><i></i><i></i></div>{menu}'
            f'<div class="sw-body">{"".join(filas)}</div></div>')

def ide(it, g):
    """Ventana tipo IDE: pestaña con el archivo, código Java numerado y resaltado, y consola o ventana Swing abajo.
    "marca": {"línea": n° de tarjeta} sombrea la línea con el color de esa tarjeta y le pone su número."""
    cols = [oscuro(color_ev(t["color"]), 3.2) for t in it["tarjetas"]]
    lineas = g["codigo"].split("\n")
    marca = {int(k): v for k, v in g.get("marca", {}).items()}
    filas = []
    for i, ln in enumerate(lineas, 1):
        n = marca.get(i)
        st = f' style="--c:{cols[n - 1]}"' if n else ""
        badge = f'<b class="ig-lb">{n}</b>' if n else ""
        filas.append(f'<div class="ig-ln{" mk" if n else ""}"{st}><span class="ig-no">{i}</span><code>{java_html(ln) or " "}</code>{badge}</div>')
    con = g.get("consola"); vis = g.get("vista")
    ancho = max([len(l) for l in lineas] + [len(l) + 2 for l in (con or "").split("\n")]) + 6
    alto = len(lineas) * 1.5 + 3.4 + ((len(con.split("\n")) * 1.4 + 2.6) if con else 0) + ((len(vis.get("filas", [])) * 2.3 + 4.2) if vis else 0)
    if con and vis: alto -= min(len(con.split("\n")) * 1.4 + 2.6, len(vis.get("filas", [])) * 2.3 + 4.2)
    fs = f"font-size:min({100 / (ancho * 0.62):.3f}cqw,{100 / alto:.3f}cqh,23px)"
    abajo = ""
    if con or vis:
        partes = []
        if con: partes.append(f'<div class="ig-con"><div class="ig-cont">Consola</div><pre>{consola_html(con)}</pre></div>')
        if vis: partes.append(vista_html(vis))
        abajo = f'<div class="ig-low">{"".join(partes)}</div>'
    tabs = "".join(f'<span class="ig-tab{" on" if j == 0 else ""}">{E(a)}</span>' for j, a in enumerate([g.get("archivo", "Main.java")] + g.get("otros", [])))
    return (f'<figure class="ig-graf"><h3 class="ig-gt">{E(g["titulo"])}</h3><div class="ig-gw"><div class="ig-ide" style="{fs}">'
            f'<div class="ig-ibar"><i></i><i></i><i></i>{tabs}</div><div class="ig-ed">{"".join(filas)}</div>{abajo}</div></div>'
            + (f'<figcaption class="ig-gn">{E(g["nota"])}</figcaption>' if g.get("nota") else "") + "</figure>")

def figura(it, g, texi):
    if g.get("tipo") == "ide": return ide(it, g)
    cols = [color_ev(t["color"]) for t in it["tarjetas"]]
    svg, labs = graficas.dibujar(g, [oscuro(c, 3.2) for c in cols])
    svg = svg.replace("CLIPID", f'cl-{it["id"]}').replace("MKID", f'mk-{it["id"]}')
    # Fórmulas resaltadas: toda etiqueta con «=» (salvo código) va en recuadro de su color y a 0.85 em o más.
    def gf(t): return "=" in t and "texttt" not in t
    et = "".join(f'<span class="ig-gl ig-p-{p if p in POS else "c"}{" ig-gf" if gf(t) else ""}" style="left:{x:.2f}%;top:{y:.2f}%;color:{c};font-size:{max(s, 0.85) if gf(t) else s:g}em">{texi[t]}</span>'
                 for x, y, t, p, c, s in labs)
    return (f'<figure class="ig-graf"><h3 class="ig-gt">{E(g["titulo"])}</h3><div class="ig-gw"><div class="ig-plot">{svg}{et}</div></div>'
            + (f'<figcaption class="ig-gn">{E(g["nota"])}</figcaption>' if g.get("nota") else "") + "</figure>")

def seccion(it, iconos, tex, ico_materia, g=None, texi=None):
    nombres = elegir_iconos(it["tarjetas"], it["area"])
    cards, faltan = [], 0
    for t, nom in zip(it["tarjetas"], nombres):
        h, ok = tarjeta(t, iconos[nom], tex.get(t.get("formula_latex", ""), ""), sin_visual=g is not None)
        cards.append(h)
        if t.get("visual") and not ok and g is None: faltan += 1
    n = len(it["tarjetas"])
    pal = it["titulo"].split(" ", 1)
    tit = f'<span class="ig-ta">{E(pal[0])}</span>' + (f' <span class="ig-tb">{E(pal[1])}</span>' if len(pal) > 1 else "")
    acento = ACENTO_AREA.get(it["area"], it["color_materia"])
    sec = (f'<section class="ig" id="{it["id"]}" data-slug="{it["slug_exportacion"]}" data-titulo="{E(it["titulo"])}" '
           f'data-tema="{E(it["tema"])}" role="group" aria-label="{E(it["texto_alternativo"])}" style="--mat:{acento}">'
           f'<header class="ig-head"><div class="ig-kick"><i></i><span class="ig-mico">{ico_materia}</span>'
           f'<span class="ig-pill">{E(it["pildora"])}</span><i></i></div><h2 class="ig-title">{tit}</h2>'
           f'<p class="ig-sub"><i></i><span>{E(it["subtitulo"].upper())}</span><i></i></p></header>'
           + (f'<div class="ig-body ig-cg ig-n{n}"><div class="ig-col">{"".join(cards[:(n + 1) // 2])}</div>{figura(it, g, texi)}'
              f'<div class="ig-col">{"".join(cards[(n + 1) // 2:])}</div></div>' if g else f'<div class="ig-body ig-n{n}">{"".join(cards)}</div>') +
           f'<footer class="ig-foot">{E(PIE)}</footer></section>')
    return sec, nombres, faltan

PAGINA = """<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Infografías · {nombre}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" crossorigin="anonymous" href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@700&family=Barlow+Semi+Condensed:wght@600;700&family=Source+Sans+3:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap">
<link rel="stylesheet" crossorigin="anonymous" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css">
<link rel="stylesheet" href="assets/ig.css">
</head>
<body style="--mat:{color}">
<a class="pg-skip" href="#pg-main">Ir a las infografías</a>
<header class="pg-head">
  <span class="pg-ico" aria-hidden="true">{ico}</span>
  <div><p class="pg-kicker">Infografías de consulta rápida</p><h1>{nombre}</h1>
  <p class="pg-count">{total} infografías · toca una para ampliarla, descargarla o compartirla</p></div>
</header>
<main id="pg-main">
{unidades}
</main>
<footer class="pg-foot">Autor: Pedro Nequiz · 2026</footer>
<div class="vw" id="vw" role="dialog" aria-modal="true" aria-labelledby="vw-t" hidden>
  <div class="vw-bar">
    <p class="vw-t" id="vw-t"></p>
    <div class="vw-acc">
      <button type="button" class="vw-b" data-acc="png">Descargar PNG</button>
      <button type="button" class="vw-b" data-acc="pdf">Descargar PDF</button>
      <button type="button" class="vw-b vw-pri" data-acc="share">Compartir</button>
      <button type="button" class="vw-x" data-acc="close" aria-label="Cerrar">×</button>
    </div>
  </div>
  <button type="button" class="vw-nav vw-prev" data-acc="prev" aria-label="Infografía anterior">‹</button>
  <div class="vw-stage"><div class="vw-fit"></div></div>
  <button type="button" class="vw-nav vw-next" data-acc="next" aria-label="Infografía siguiente">›</button>
  <p class="vw-msg" role="status" aria-live="polite"></p>
</div>
<script src="assets/ig.js"></script>
</body>
</html>
"""

def main():
    specs = {a: json.loads((CARPETA / "spec" / f"{a}.json").read_text(encoding="utf-8")) for a in ASIGS}
    grafs = {}
    for a in ASIGS:
        f = CARPETA / "spec" / f"graficas-{a}.json"
        if f.exists(): grafs.update(json.loads(f.read_text(encoding="utf-8"))["graficas"])
    texi = set()
    for g in grafs.values():
        if g.get("tipo") != "ide": texi |= graficas.textos(g)
    texs, icos = set(), set(ICONO_MATERIA.values())
    for d in specs.values():
        for it in d["infografias"]:
            icos.update(elegir_iconos(it["tarjetas"], it["area"]))
            texs.update(t["formula_latex"] for t in it["tarjetas"] if "formula_latex" in t)
    r = subprocess.run(["node", str(RAIZ / "tools" / "infografias_render.cjs")], input=json.dumps({"tex": sorted(texs), "texi": sorted(texi), "icons": sorted(icos)}),
                       capture_output=True, text=True, check=True)
    out = json.loads(r.stdout)
    if out["errores"]: sys.exit(f"Fórmulas con error: {out['errores']}")
    faltan_ico = [k for k, v in out["icons"].items() if not v]
    if faltan_ico: sys.exit(f"Íconos inexistentes: {faltan_ico}")
    resumen = {"infografias": 0, "visuales_sin_dibujo": 0, "con_grafica": 0}
    for a, d in specs.items():
        area = d["area"]; ico_m = out["icons"][ICONO_MATERIA[area]]
        unidades, actual, bloque = [], None, []
        def cerrar():
            if bloque: unidades.append(f'<section class="pg-unit" aria-labelledby="u{actual[0]}"><h2 id="u{actual[0]}">{"Unidad " + str(actual[0]) if actual[0] != "A" else "Anexos"} · {E(actual[1])}</h2><div class="pg-grid">{"".join(bloque)}</div></section>')
        for it in d["infografias"]:
            if actual != (it["unidad"], it["unidad_titulo"]):
                cerrar(); actual = (it["unidad"], it["unidad_titulo"]); bloque = []
            g = grafs.get(it["id"])
            sec, _, falt = seccion(it, out["icons"], out["tex"], ico_m, g, out["texi"])
            resumen["con_grafica"] += g is not None
            resumen["infografias"] += 1; resumen["visuales_sin_dibujo"] += falt
            bloque.append(f'<figure class="pg-item"><button type="button" class="pg-thumb" data-id="{it["id"]}" '
                          f'aria-label="Ampliar: Tema {E(it["tema"])} · {E(it["titulo"])}"><span class="pg-scale" aria-hidden="true">{sec}</span></button>'
                          f'<figcaption><span class="pg-tema">Tema {E(it["tema"])}</span> {E(it["titulo"])}</figcaption></figure>')
        cerrar()
        nombre = d["infografias"][0]["asignatura"]
        (CARPETA / f"{a}.html").write_text(PAGINA.format(nombre=E(nombre), color=ACENTO_AREA.get(area, d["color_materia"]), ico=ico_m, total=len(d["infografias"]),
                                                         unidades="\n".join(unidades)), encoding="utf-8")
    print(json.dumps(resumen, ensure_ascii=False))

if __name__ == "__main__":
    main()
