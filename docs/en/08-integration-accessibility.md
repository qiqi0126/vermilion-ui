# 08 · Integration, Accessibility and Internationalization

## 1. Static HTML

```html
<link rel="stylesheet" href="assets/kit/css/tokens.css" />
<link rel="stylesheet" href="assets/kit/css/base.css" />
<link rel="stylesheet" href="assets/kit/css/motion.css" />
<link rel="stylesheet" href="assets/kit/css/components.css" />
```

Use `.v-page` as the page root and `.v-container` for content. For sheets and toasts:

```html
<script src="assets/kit/js/ui.js"></script>
```

`ui.js` exposes `window.VermilionUI`: `showToast`, `openSheet`, `closeSheet`, `replay`. It does not own business state; keep business logic in your own script.

## 2. React / Vue / Svelte and other frameworks

Keep the class names and tokens; replace state wiring with the framework:

- Drive the `animation-delay` of `v-rise` from data;
- Use one `sheetOpen` state to control `hidden`, `v-sheet--open` and `v-sheet--closing`;
- Return focus to the trigger with a ref after close;
- Clear timers in `useEffect` cleanup / `onBeforeUnmount`;
- Do not duplicate CSS inside components; link the four kit stylesheets.

React sketch:

```jsx
const [open, setOpen] = useState(false);
const [closing, setClosing] = useState(false);
const triggerRef = useRef(null);

function close() {
  setClosing(true);
  window.setTimeout(() => {
    setOpen(false);
    setClosing(false);
    triggerRef.current?.focus();
  }, 200);
}

<button ref={triggerRef} type="button" onClick={() => setOpen(true)}>Redeem</button>
{open && (
  <div className={`v-sheet ${closing ? 'v-sheet--closing' : 'v-sheet--open'}`}>
    ...
  </div>
)}
```

When using Vue `v-if`/`Transition`, keep the 200ms exit time aligned with the `hidden` switch as well.

## 3. Token mapping and themes

When the host already has a design system, map `--v-*` to host variables rather than overwriting them:

```css
:root {
  --v-red-500: var(--brand-primary);
  --v-gold-400: var(--brand-accent);
  --v-bg: var(--bg-page);
  --v-ink: var(--text-primary);
}
```

Rebrand through tokens. Do not edit hex values inside `components.css`.

## 4. Accessibility baseline

### Semantics

- Use `<button>` for actions and `<a>` for links; never fake a button with a `div`.
- Images have `alt`; decorative elements use `aria-hidden="true"`.
- Use headings in order `h1` → `h2` → `h3`; do not skip levels for size.
- One `main` per page; navigation uses `nav` with `aria-label`.

### Keyboard

- Custom pressable blocks (for example a reward card) need `tabindex="0"`, `role="button"` and `Enter`/`Space` handlers.
- Visible focus: `:focus-visible` uses a 2px vermilion outline.
- When a sheet opens, focus enters it; when it closes, focus returns to the trigger.
- `Escape` closes the sheet; do not move focus to a hidden node while closing.

### Contrast

- Body text 4.5:1; large text 3:1.
- Gold always pairs with `#3A2300`; never white on gold.
- Placeholders may be light, but errors need high contrast and cannot rely only on a red border.

### Motion

- Respect `prefers-reduced-motion: reduce`.
- Never flash more than three times per second.
- Stop autoplay/breathing animations under reduced motion.

### Live feedback

- Toast root: `role="status" aria-live="polite" aria-atomic="true"`.
- Errors use `role="alert"` or focus the invalid field.
- A loading confirm button sets `disabled` and `aria-busy="true"`.

## 5. Internationalization and long copy

- Keep all copy in dictionaries, not hard-coded in components.
- Test the longest strings in Chinese, English, German and Russian.
- Buttons default to single-line ellipsis; long copy uses `v-button--wrap`; never shrink type for one language.
- Format numbers with `Intl.NumberFormat`; do not hard-code `¥` or separators.
- Format dates with `Intl.DateTimeFormat`; do not assume a layout.
- Support text zoom to 200%: no fixed heights, no clipping body copy with `overflow:hidden`.
- For RTL: add `dir="rtl"` on the root, check `margin-left/right`, icon direction and `translateX` animations; prefer logical properties (`margin-inline`, `padding-inline`).

## 6. Safe areas and mobile ergonomics

- Fixed bottom CTA/dock: `padding-bottom: calc(12px + env(safe-area-inset-bottom))`.
- Sticky top navigation: `padding-top: env(safe-area-inset-top)`.
- Keyboard open: `scroll-padding-bottom` or `scrollIntoView` keeps the field and CTA visible.
- In landscape, check that two-column cards do not become too narrow; switch to one column if needed.

## 7. Performance and browser support

- Modern evergreen browsers: Chrome/Edge 100+, Firefox 100+, Safari 15.4+.
- `backdrop-filter` is progressive enhancement; devices without it still get readable solid backgrounds.
- At most two glass layers; never apply `filter: blur()` to a whole page.
- Images use `loading="lazy"`, fixed aspect ratios and `object-fit: cover`.
- Paginate or virtualize long lists; animate only `transform/opacity`.
- Do not load remote fonts above the fold; if unavoidable, provide system fallbacks and `font-display: swap`.

## 8. Acceptance checklist

- [ ] Keyboard can complete the primary flow
- [ ] 200% text zoom does not clip
- [ ] Contrast targets met
- [ ] Content visible under `prefers-reduced-motion`
- [ ] Focus returns after a sheet closes
- [ ] No horizontal scroll at 320/375/430
- [ ] Renders without remote resources
- [ ] Console clean
