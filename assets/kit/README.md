# Vermilion UI Kit · 朱砂鎏金套件

A dependency-free, CSS-first UI kit for premium red-and-gold interfaces.  
一套零依赖、CSS 优先的高定红金界面套件。

## Files / 文件

```text
assets/kit/
├─ css/
│  ├─ tokens.css      design tokens (color, type, radius, shadow, motion)
│  ├─ base.css        .v-page, .v-container, .v-glass, utilities
│  ├─ motion.css      keyframes and .v-rise / .v-sheen / .v-breathe
│  └─ components.css  button, card, chip, sheet, navbar, seal, skeleton, feedback, field
└─ js/
   └─ ui.js           optional helpers: toast, sheet, replay
```

## Load order / 加载顺序

```html
<link rel="stylesheet" href="assets/kit/css/tokens.css" />
<link rel="stylesheet" href="assets/kit/css/base.css" />
<link rel="stylesheet" href="assets/kit/css/motion.css" />
<link rel="stylesheet" href="assets/kit/css/components.css" />
```

## Minimal page / 最小页面

```html
<main class="v-page">
  <div class="v-container">
    <span class="hello__eyebrow">VERMILION UI</span>
    <h1 class="v-title">Good evening</h1>
    <p class="v-caption">A warm, precise interface starts with one clear focal point.</p>
    <button class="v-button v-button--primary v-button--md" type="button">
      <span class="v-button__label">Redeem now</span>
    </button>
  </div>
</main>
```

## Optional interaction / 可选交互

```html
<div class="v-sheet" id="sheet" hidden>…</div>
<div class="v-feedback" id="feedback" role="status" aria-live="polite" aria-atomic="true">…</div>
<script src="assets/kit/js/ui.js"></script>
<script>
  const feedback = document.querySelector('#feedback');
  VermilionUI.showToast(feedback, 'Saved', 'success');
  VermilionUI.openSheet(document.querySelector('#sheet'));
</script>
```

`ui.js` only owns generic state: toast visibility, sheet enter/exit, scroll lock and replay. Quantity, validation, submission and data updates stay in your application.

## Design rules / 设计规则

- One hero and one primary CTA per screen.
- Roughly 80% neutrals, 15% vermilion, 5% gold.
- At most two glass layers; keep `backdrop-filter` as progressive enhancement.
- Buttons use `min-height`, never a fixed height; labels use `min-width:0`.
- Long copy uses `v-button--wrap`; do not shrink the type to fit.
- Motion animates only `transform` and `opacity`; respect `prefers-reduced-motion`.
- Gold always pairs with dark text.
- All colors come from tokens; map them to an existing design system instead of duplicating one.

## Browser support / 浏览器支持

Modern evergreen browsers: Chrome/Edge 100+, Firefox 100+, Safari 15.4+. `env(safe-area-inset-*)` is supported where the browser exposes it.

## No dark theme by default / 默认不含暗色

This kit ships a light theme only. A credible dark theme needs its own contrast, glass, shadow and gold calibration; see `docs/en/02-design-tokens.md` and `docs/zh/02-design-tokens.md`.

## More / 更多

- Demo Chinese: [`../demo/index.html`](../demo/index.html)
- Demo English: [`../demo/index.en.html`](../demo/index.en.html)
- Component gallery: [`../demo/components.html`](../demo/components.html)
- Full guides: [`../../docs/en/`](../../docs/en/) · [`../../docs/zh/`](../../docs/zh/)
