/* Utilidades compartidas por vistas y laboratorios: KaTeX, almacenamiento de ejemplos, pasos animados. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* KaTeX: pinta todo elemento con data-tex dentro de raiz (display si data-display). */
  function tex(raiz) {
    if (!window.katex) return;
    (raiz || document).querySelectorAll('[data-tex]').forEach(function (el) {
      try { katex.render(el.getAttribute('data-tex'), el, { throwOnError: false, displayMode: el.hasAttribute('data-display') }); }
      catch (e) { el.textContent = el.getAttribute('data-tex'); }
    });
  }

  /* Ejemplos: se guardan en localStorage (README §11.1). Los ejercicios NO usan esto. */
  var PRE = 'nequiz:ej:';
  var ejemplo = {
    leer: function (id) { try { return JSON.parse(localStorage.getItem(PRE + id)); } catch (e) { return null; } },
    guardar: function (id, datos) { try { localStorage.setItem(PRE + id, JSON.stringify(datos)); } catch (e) { /* sin almacenamiento */ } },
    borrar: function (id) { try { localStorage.removeItem(PRE + id); } catch (e) { /* nada */ } }
  };

  /* Pasos: <div class="pasos"><ol><li class="paso">…</li></ol> + botones [data-paso="prev|next|play"] */
  function Pasos(raiz, opciones) {
    this.raiz = raiz; this.op = opciones || {}; this.i = -1; this.timer = null;
    /* op.ctl: contenedor de los botones fuera de la caja de pasos; op.pausar: el botón de reproducir alterna con pausa (Cib II, checklist.json, verificación 71) */
    this.ctl = this.op.ctl || raiz;
    this.items = function () { return raiz.querySelectorAll('.paso'); };
    var self = this;
    this.ctl.querySelectorAll('[data-paso]').forEach(function (b) {
      b.addEventListener('click', function () {
        var a = b.getAttribute('data-paso');
        if (a === 'prev') self.ir(self.i - 1);
        if (a === 'next') self.ir(self.i + 1);
        if (a === 'play') self.reproducir();
      });
    });
  }
  Pasos.prototype.total = function () { return this.items().length; };
  Pasos.prototype.ir = function (n) {
    var it = this.items(), t = it.length;
    n = Math.max(-1, Math.min(n, t - 1)); this.i = n;
    it.forEach(function (li, k) {
      li.classList.toggle('visible', k <= n);
      li.classList.toggle('actual', k === n);
      li.setAttribute('aria-hidden', k <= n ? 'false' : 'true');
    });
    var c = this.ctl.querySelector('.pasos__contador') || this.raiz.querySelector('.pasos__contador');
    if (c) c.textContent = n < 0 ? 'Listo para comenzar' : 'Paso ' + (n + 1) + ' de ' + t;
    var p = this.ctl.querySelector('[data-paso="prev"]'), s = this.ctl.querySelector('[data-paso="next"]');
    if (p) p.disabled = n < 0; if (s) s.disabled = n >= t - 1;
    if (this.op.alPaso) this.op.alPaso(n);
  };
  Pasos.prototype.reiniciar = function () { this.detener(); this.ir(-1); };
  Pasos.prototype.detener = function () { clearTimeout(this.timer); this.timer = null; this.icono(false); };
  Pasos.prototype.icono = function (on) {
    var b = this.ctl.querySelector('[data-paso="play"][data-ico]'); if (!b) return;
    b.innerHTML = '<i class="bi ' + (on ? 'bi-pause-fill' : 'bi-play-fill') + '" aria-hidden="true"></i>';
    b.setAttribute('aria-label', on ? 'Pausar los pasos' : 'Reproducir los pasos'); b.title = on ? 'Pausar' : 'Reproducir'; b.setAttribute('aria-pressed', on ? 'true' : 'false');
  };
  Pasos.prototype.reproducir = function () {
    var self = this, seguir = this.op.pausar;
    if (seguir && this.timer) { this.detener(); return; }
    this.detener();
    if (reduce) { this.ir(this.total() - 1); return; }
    if (!seguir || this.i >= this.total() - 1) this.ir(-1);
    this.icono(true);
    (function sig() {
      if (self.i >= self.total() - 1) { self.timer = null; self.icono(false); return; }
      self.ir(self.i + 1);
      self.timer = setTimeout(sig, self.op.pausa ? self.op.pausa(self.i) : 1600);
    })();
  };

  window.Util = { tex: tex, ejemplo: ejemplo, Pasos: Pasos, reduceMotion: reduce,
    esc: function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); } };
})();
