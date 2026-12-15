/**
 * ==========================================================================
 * VISOR DE CÓDIGO FUENTE: Alternancia Tema Oscuro / Fondo Blanco (Indentación
 * Intacta), Copiado Rápido y Pestañas Multi-Archivo (Cibernética I y II)
 * Archivo: proyecto-web/js/code-viewer.js
 * Documento Rector: 0056.5 v1.0 & README.md Sección 2
 * Autoría: Prof. Pedro Ernesto Nequiz Medina — UNAM CCH Plantel Oriente | NEQUIZ
 * ==========================================================================
 */

(function (window, document) {
  'use strict';

  /**
   * Alterna exclusivamente clases CSS en el contenedor padre .code-card
   * sin leer ni reescribir textContent/innerHTML de <code>, preservando
   * de forma inviolable white-space: pre y tab-size: 4.
   */
  function toggleCodeTheme(btn) {
    if (!btn) return;
    const card = btn.closest('.code-card');
    if (!card) return;

    const isDark = card.classList.toggle('theme-dark');
    card.classList.toggle('theme-light', !isDark);
    btn.textContent = isDark ? 'Fondo blanco' : 'Tema oscuro';
    btn.setAttribute('aria-pressed', String(!isDark));
  }

  function copyCodeBlock(btn) {
    if (!btn) return;
    const card = btn.closest('.code-card');
    if (!card) return;

    const activePane = card.querySelector('.code-file-pane:not(.d-none)') || card;
    const codeEl = activePane.querySelector('pre.code-block code') || card.querySelector('pre.code-block code');
    if (!codeEl) return;

    const rawText = codeEl.textContent || '';
    const originalLabel = btn.textContent;

    function showCopiedFeedback() {
      btn.textContent = 'Copiado ✓';
      btn.classList.add('btn-success');
      window.setTimeout(function () {
        btn.textContent = originalLabel;
        btn.classList.remove('btn-success');
      }, 1800);
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(rawText).then(showCopiedFeedback).catch(function () {
        fallbackCopyText(rawText);
        showCopiedFeedback();
      });
    } else {
      fallbackCopyText(rawText);
      showCopiedFeedback();
    }
  }

  function fallbackCopyText(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
    } catch (err) {
      // Ignorar si el navegador restringe execCommand
    }
    document.body.removeChild(textarea);
  }

  function switchCodeFileTab(tabBtn) {
    const card = tabBtn.closest('.code-card');
    const targetPaneId = tabBtn.getAttribute('data-code-target');
    if (!card || !targetPaneId) return;

    card.querySelectorAll('[data-code-target]').forEach(function (btn) {
      btn.classList.remove('active');
      btn.setAttribute('aria-selected', 'false');
    });
    tabBtn.classList.add('active');
    tabBtn.setAttribute('aria-selected', 'true');

    card.querySelectorAll('.code-file-pane').forEach(function (pane) {
      pane.classList.toggle('d-none', pane.id !== targetPaneId);
    });
  }

  function initCodeViewers() {
    document.addEventListener('click', function (ev) {
      const copyBtn = ev.target.closest('.js-copy-code');
      if (copyBtn) {
        copyCodeBlock(copyBtn);
        return;
      }
      const tabBtn = ev.target.closest('[data-code-target]');
      if (tabBtn) {
        switchCodeFileTab(tabBtn);
      }
    });
  }

  // Exponer globalmente para compatibilidad con onclick="toggleCodeTheme(this)"
  window.toggleCodeTheme = toggleCodeTheme;
  window.UnamCodeViewer = {
    toggleTheme: toggleCodeTheme,
    copyCode: copyCodeBlock,
    init: initCodeViewers
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCodeViewers);
  } else {
    initCodeViewers();
  }
})(window, document);
