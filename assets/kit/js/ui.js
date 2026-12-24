/* Vermilion UI · optional interaction helpers (0 dependencies)
   Use these for static HTML pages; in React/Vue/Svelte, model the same
   state transitions with your framework and keep the CSS class names. */
(function (global) {
  'use strict';

  var TOAST_MS = 1800;
  var SHEET_CLOSE_MS = 200;
  var REPLAY_MS = 90;

  function iconMarkup(type) {
    if (type === 'error') return '<span class="v-feedback__mark">!</span>';
    if (type === 'info') return '<span class="v-feedback__dot"></span>';
    return '<span class="v-feedback__check"></span>';
  }

  function showToast(feedback, text, type, duration) {
    if (!feedback) return;
    var textEl = feedback.querySelector('[data-toast-text]');
    var iconEl = feedback.querySelector('[data-toast-icon]');
    if (textEl) textEl.textContent = text || '';
    if (iconEl) {
      iconEl.className = 'v-feedback__icon v-feedback__icon--' + (type || 'success');
      iconEl.innerHTML = iconMarkup(type || 'success');
    }
    feedback.classList.add('v-feedback--show');
    global.clearTimeout(feedback._toastTimer);
    feedback._toastTimer = global.setTimeout(function () {
      feedback.classList.remove('v-feedback--show');
    }, Number(duration) > 0 ? Number(duration) : TOAST_MS);
  }

  function openSheet(sheet) {
    if (!sheet) return;
    if (!sheet.hidden && !sheet.classList.contains('v-sheet--closing')) return;
    global.clearTimeout(sheet._sheetTimer);
    sheet.hidden = false;
    sheet.classList.remove('v-sheet--closing');
    document.documentElement.style.overflow = 'hidden';
    global.requestAnimationFrame(function () {
      sheet.classList.add('v-sheet--open');
    });
  }

  function closeSheet(sheet, after) {
    if (!sheet || sheet.hidden) return;
    global.clearTimeout(sheet._sheetTimer);
    sheet.classList.remove('v-sheet--open');
    sheet.classList.add('v-sheet--closing');
    sheet._sheetTimer = global.setTimeout(function () {
      sheet.hidden = true;
      sheet.classList.remove('v-sheet--closing');
      document.documentElement.style.overflow = '';
      if (typeof after === 'function') after();
    }, SHEET_CLOSE_MS);
  }

  function replay(root) {
    if (!root) return;
    global.clearTimeout(root._replayTimer);
    root.classList.add('v-replay');
    root._replayTimer = global.setTimeout(function () {
      root.classList.remove('v-replay');
    }, REPLAY_MS);
  }

  var api = {
    showToast: showToast,
    openSheet: openSheet,
    closeSheet: closeSheet,
    replay: replay
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  global.VermilionUI = api;
})(typeof window !== 'undefined' ? window : globalThis);
