(() => {
  'use strict';

  const UI = window.VermilionUI;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const page = $('#page');
  const sheet = $('#sheet');
  const feedback = $('#feedback');
  const confirmButton = $('#confirm-button');
  const confirmLabel = $('[data-confirm-label]');
  const spinner = $('[data-spinner]');
  const qtyValue = $('[data-qty]');
  const qtyMinus = $('[data-qty-minus]');
  const benefitCount = $('[data-benefit-count]');

  let qty = 1;
  let confirming = false;
  let confirmTimer = 0;
  let lastFocus = null;
  let openBenefits = 0;

  const UNIT_PRICE = 28;
  const MAX_QTY = 9;
  const LANG = document.documentElement.lang.toLowerCase().startsWith('en') ? 'en' : 'zh';
  const COPY = LANG === 'en'
    ? {
        confirming: 'Redeeming…',
        confirm: 'Confirm',
        success: 'Redeemed. Added to your wallet.',
        already: 'This reward is already in your wallet.',
        claimed: 'Claimed',
        claimedToast: 'Claimed. Remember to use it.',
        dock: ' is a demo stub. Connect your router here.',
        remaining: (n) => `${n} left`
      }
    : {
        confirming: '兑换中…',
        confirm: '确认兑换',
        success: '兑换成功，已放入卡包',
        already: '该权益已在卡包中',
        claimed: '已领取',
        claimedToast: '已领取，记得使用',
        dock: '页为演示占位，接入你的路由即可',
        remaining: (n) => `${n} 张待使用`
      };

  function showToast(text, type = 'success') {
    UI.showToast(feedback, text, type);
  }

  function openSheet(event) {
    if (!sheet.hidden && !sheet.classList.contains('v-sheet--closing')) return;
    lastFocus = event && event.currentTarget instanceof HTMLElement ? event.currentTarget : null;
    UI.openSheet(sheet);
  }

  function closeSheet() {
    if (sheet.hidden || confirming) return;
    UI.closeSheet(sheet, () => {
      if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
      lastFocus = null;
    });
  }

  function updateQty(next) {
    qty = Math.max(1, Math.min(MAX_QTY, next));
    qtyValue.textContent = String(qty);
    qtyMinus.disabled = qty === 1;
    qtyMinus.classList.toggle('qty__btn--disabled', qty === 1);
    if (!confirming) confirmLabel.textContent = `${COPY.confirm} · ¥${UNIT_PRICE * qty}`;
  }

  function confirmOrder() {
    if (confirming) return;
    confirming = true;
    confirmButton.disabled = true;
    confirmButton.classList.add('v-button--loading');
    spinner.hidden = false;
    confirmLabel.textContent = COPY.confirming;

    window.clearTimeout(confirmTimer);
    confirmTimer = window.setTimeout(() => {
      confirming = false;
      confirmButton.disabled = false;
      confirmButton.classList.remove('v-button--loading');
      spinner.hidden = true;
      confirmLabel.textContent = `${COPY.confirm} · ¥${UNIT_PRICE * qty}`;
      closeSheet();
      const redeemed = $('[data-stat="redeemed"]');
      const saved = $('[data-stat="saved"]');
      if (redeemed) redeemed.textContent = String(Number(redeemed.textContent) + 1);
      if (saved) saved.textContent = String(Number(saved.textContent) + UNIT_PRICE * qty);
      showToast(COPY.success);
      updateQty(1);
    }, 420);
  }

  function claimBenefit(event) {
    const wrap = event.currentTarget;
    const tag = $('[data-benefit-tag]', wrap);
    if (!tag || tag.dataset.claimed === 'true') {
      showToast(COPY.already, 'info');
      return;
    }
    openBenefits += 1;
    tag.dataset.claimed = 'true';
    tag.textContent = COPY.claimed;
    tag.classList.remove('benefit__tag--red', 'benefit__tag--gold');
    tag.classList.add('benefit__tag--muted');
    benefitCount.textContent = COPY.remaining(Math.max(0, 2 - openBenefits));
    showToast(COPY.claimedToast);
  }

  $$('[data-open-sheet]').forEach((button) => button.addEventListener('click', openSheet));
  $$('[data-close-sheet]').forEach((button) => button.addEventListener('click', closeSheet));
  confirmButton.addEventListener('click', confirmOrder);

  $$('[data-delta]').forEach((button) => {
    button.addEventListener('click', () => updateQty(qty + Number(button.dataset.delta)));
  });

  $$('[data-chip]').forEach((chip) => {
    chip.addEventListener('click', () => {
      $$('[data-chip]').forEach((item) => {
        const active = item === chip;
        item.classList.toggle('v-chip--active', active);
        item.setAttribute('aria-selected', String(active));
      });
    });
  });

  $$('[data-benefit]').forEach((benefit) => {
    benefit.addEventListener('click', claimBenefit);
    benefit.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        claimBenefit(event);
      }
    });
  });

  $$('[data-dock]').forEach((item) => {
    item.addEventListener('click', () => showToast(`${item.dataset.dock}${COPY.dock}`, 'info'));
  });

  $('[data-replay]').addEventListener('click', () => UI.replay(page));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !sheet.hidden) closeSheet();
  });

  updateQty(1);
  benefitCount.textContent = COPY.remaining(2);
})();
