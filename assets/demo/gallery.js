(() => {
  'use strict';

  const UI = window.VermilionUI;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const feedback = $('#gallery-feedback');
  const sheet = $('#gallery-sheet');
  const skeleton = $('[data-skeleton]');
  const loaded = $('[data-loaded]');
  const toggle = $('[data-toggle-skeleton]');
  const field = $('[data-gallery-field]');
  const input = field && $('input', field);
  const counter = field && $('[data-field-count]', field);
  const error = field && $('[data-field-error]', field);

  $$('[data-gallery-chip]').forEach((chip) => {
    chip.addEventListener('click', () => {
      $$('[data-gallery-chip]').forEach((item) => item.classList.toggle('v-chip--active', item === chip));
    });
  });

  if (input && counter && error) {
    input.addEventListener('focus', () => field.classList.add('v-field--focus'));
    input.addEventListener('blur', () => field.classList.remove('v-field--focus'));
    input.addEventListener('input', () => {
      const value = input.value || '';
      counter.textContent = `${value.length}/24`;
      const invalid = value.length > 12;
      error.hidden = !invalid;
      input.closest('.v-field').classList.toggle('v-field--error', invalid);
    });
  }

  if (toggle && skeleton && loaded) {
    toggle.addEventListener('click', () => {
      const showingContent = !skeleton.hidden;
      skeleton.hidden = showingContent;
      loaded.hidden = !showingContent;
      toggle.textContent = showingContent ? '显示内容 / Show content' : '重新加载 / Reload';
      toggle.setAttribute('aria-expanded', String(showingContent));
    });
  }

  $$('[data-toast-type]').forEach((button) => {
    button.addEventListener('click', () => {
      UI.showToast(feedback, button.dataset.toastText, button.dataset.toastType);
    });
  });

  $$('[data-open-sheet]').forEach((button) => {
    button.addEventListener('click', () => UI.openSheet(sheet));
  });

  $$('[data-close-sheet]').forEach((button) => {
    button.addEventListener('click', () => UI.closeSheet(sheet));
  });

  $$('[data-confirm-sheet]').forEach((button) => {
    button.addEventListener('click', () => {
      UI.closeSheet(sheet);
      UI.showToast(feedback, '动作完成 / Done', 'success');
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !sheet.hidden) UI.closeSheet(sheet);
  });
})();
