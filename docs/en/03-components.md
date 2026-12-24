# 03 · Component Reference

All components live in [`assets/kit/css/components.css`](../../assets/kit/css/components.css); optional interaction helpers live in [`assets/kit/js/ui.js`](../../assets/kit/js/ui.js). The kit is **CSS-first**: compose classes with semantic HTML. It is not tied to a framework. React, Vue, Svelte, Astro and static HTML can use the same class names.

Load order:

```html
<link rel="stylesheet" href="assets/kit/css/tokens.css" />
<link rel="stylesheet" href="assets/kit/css/base.css" />
<link rel="stylesheet" href="assets/kit/css/motion.css" />
<link rel="stylesheet" href="assets/kit/css/components.css" />
```

Namespace: classes `v-*`, variables `--v-*`, data hooks `data-*`. Do not overwrite same-named classes in the host project.

---

## 1. v-button

**Problem it solves**: every action entry point, and label clipping caused by native button padding, borders and fixed heights.

### Variants and sizes

| Class | Meaning |
|---|---|
| `v-button--primary` | vermilion gradient primary |
| `v-button--gold` | gilded reward button with dark text |
| `v-button--secondary` | glass/warm-white secondary |
| `v-button--tonal` | light red surface, red text |
| `v-button--ghost` | transparent outlined |
| `v-button--danger` | deep red destructive action |
| `v-button--sm/md/lg` | small/medium/large |
| `v-button--block` | 100% width |
| `v-button--wrap` | allow two-line wrap |
| `v-button--loading` | loading, pair with `disabled` |
| `v-button--pressed` | pressed state (JS or `:active`) |

### Markup

```html
<button class="v-button v-button--primary v-button--md" type="button">
  <span class="v-button__label">Redeem now</span>
</button>

<!-- Long copy: use wrap instead of shrinking type -->
<button class="v-button v-button--primary v-button--lg v-button--block v-button--wrap" type="button">
  <span class="v-button__label">Claim the new-member welcome voucher</span>
</button>

<!-- Loading: spinner + loading class + disabled -->
<button class="v-button v-button--primary v-button--md v-button--loading" type="button" disabled aria-busy="true">
  <span class="v-button__spinner"></span>
  <span class="v-button__label">Working…</span>
</button>
```

### Accessibility

- Always use `<button type="button">`; use `type="submit"` inside forms.
- Icon-only buttons need an `aria-label`.
- While loading, set `disabled` and `aria-busy="true"`.

### Pitfalls

- Never set a fixed `height` externally; use `v-button--lg` or more padding.
- Single-line ellipsis is the default; use `v-button--wrap` when the full label matters.
- Use only `span` inside the button; no block elements.
- If a button sits inside a pressable card, stop the click from bubbling to the card.

---

## 2. v-card

**Problem it solves**: information containers.

### Variants

- `v-card--glass`: translucent information card for metrics and overlays.
- `v-card--solid`: solid card for lists and form summaries.
- `v-card--ink`: dark card for membership, checkout and rhythm breaks.
- `v-card--pressable`: pressable; pair with `v-card--pressed`.
- Padding: `v-card--pad-none/sm/md/lg`.
- Radius: `v-card--r-sm/md/lg/xl`.

### Markup

```html
<article class="v-card v-card--glass v-card--pad-md v-card--r-lg">
  <div class="v-card__sheen" aria-hidden="true"></div>
  <div class="v-card__inner">
    <div class="v-card__head">
      <div class="v-card__titles">
        <h3 class="v-card__title">This month</h3>
        <span class="v-card__subtitle">As of 18:00 today</span>
      </div>
      <span class="v-card__badge">LIVE</span>
    </div>
    <p>Card content…</p>
  </div>
</article>
```

### Pitfalls

- Never nest glass in glass; at most two layers.
- Do not use light grey text on ink cards; use `rgba(255,246,240,.66)`.
- Titles clamp at two lines; change the page structure if the full title must show, do not drop to 11px.

---

## 3. v-chip

**Problem it solves**: filters, tags and horizontal option rows.

```html
<button class="v-chip v-chip--red v-chip--md v-chip--active" type="button" role="tab" aria-selected="true">
  <span class="v-chip__label">For you</span>
</button>
```

- Tone: `v-chip--red` / `v-chip--gold`.
- Size: `v-chip--sm` / `v-chip--md`.
- Selected: `v-chip--active`.
- Close: add `<span class="v-chip__close">×</span>` inside the button and reserve space.
- Inside horizontal scrollers, chips need `flex-shrink: 0` (the component sets it).
- Keep labels to two to six words; very long labels ellipsize.

---

## 4. v-sheet

**Problem it solves**: confirmation, selection and filter sheets.

### Markup

```html
<div class="v-sheet" id="sheet" hidden>
  <div class="v-sheet__mask" data-close-sheet></div>
  <section class="v-sheet__panel v-sheet__panel--safe" role="dialog" aria-modal="true" aria-labelledby="sheet-title">
    <div class="v-sheet__grabber" aria-hidden="true"></div>
    <header class="v-sheet__head">
      <div class="v-sheet__titles">
        <h2 class="v-sheet__title" id="sheet-title">Confirm redemption</h2>
        <span class="v-sheet__subtitle">Seal Club · Today only</span>
      </div>
      <button class="v-sheet__close" type="button" data-close-sheet aria-label="Close">
        <span class="v-sheet__close-line v-sheet__close-line--a"></span>
        <span class="v-sheet__close-line v-sheet__close-line--b"></span>
      </button>
    </header>
    <div class="v-sheet__body">…</div>
    <footer class="v-sheet__footer">
      <button class="v-button v-button--primary v-button--lg v-button--block" type="button">
        <span class="v-button__label">Confirm</span>
      </button>
    </footer>
  </section>
</div>
```

### State and helper

```js
const sheet = document.querySelector('#sheet');
VermilionUI.openSheet(sheet);     // shown + mask + scroll lock + entrance
VermilionUI.closeSheet(sheet);    // exit animation, then hidden=true and scroll unlock
```

- Start with `hidden`.
- `v-sheet--open` handles entrance; `v-sheet--closing` handles exit; `ui.js` toggles them.
- The close animation lasts 200ms; restore focus to the trigger in the callback.
- If the content is taller than the screen, add an inner scroll container inside `.v-sheet__body` (for example `overflow-y:auto; max-height:60vh`); do not let the panel break the viewport.

### Pitfalls

- Always release `document.documentElement.style.overflow` after closing.
- Mask, close button and `Escape` should all close the sheet.
- Block closing while a confirmation is in progress; after success, close first and then toast.
- Return focus to the trigger; never leave it inside a hidden sheet.

---

## 5. v-navbar

**Problem it solves**: sticky page header, ellipsis title and safe-area padding.

```html
<header class="v-navbar v-navbar--transparent v-navbar--ink">
  <div class="v-navbar__bar">
    <button class="v-navbar__back" type="button" aria-label="Back">
      <span class="v-navbar__chevron"></span>
    </button>
    <span class="v-navbar__title">Seal Club</span>
  </div>
</header>
```

- `v-navbar--solid`: translucent glass base + hairline; `v-navbar--transparent`: transparent.
- `v-navbar--light`: white text/icons; `v-navbar--ink`: dark text (default).
- It uses `position: sticky; top: 0`; no placeholder element is required.
- Long titles ellipsize; keep mobile titles to one to four words.

---

## 6. v-seal

**Problem it solves**: a memorable brand mark.

```html
<span class="v-seal v-seal--md v-seal--red" style="transform: rotate(-6deg);" aria-hidden="true">
  <span class="v-seal__inner"><span class="v-seal__text">S</span></span>
</span>
```

- Sizes: `sm/md/lg` (22/28/38px).
- Tones: `red/gold/ink`.
- One per screen; use one character or a short letter.
- Do not place a red seal on a red surface; use gold or ink.

---

## 7. v-skeleton

**Problem it solves**: the loading state.

```html
<div class="v-skeleton" aria-hidden="true">
  <div class="v-skeleton__avatar"></div>
  <div class="v-skeleton__lines">
    <div class="v-skeleton__row v-skeleton__row--0" style="--v-delay: 0ms;"></div>
    <div class="v-skeleton__row v-skeleton__row--1" style="--v-delay: 90ms;"></div>
    <div class="v-skeleton__row v-skeleton__row--2" style="--v-delay: 180ms;"></div>
  </div>
</div>
```

- Match the height and spacing of real content to avoid jumps.
- Show a skeleton only after ~800ms; earlier it flashes.
- Disable animation under `prefers-reduced-motion`.
- Hide the skeleton with `hidden` after loading and mark it `aria-hidden="true"`.

---

## 8. v-feedback

**Problem it solves**: lightweight notices.

```html
<div class="v-feedback" id="feedback" role="status" aria-live="polite" aria-atomic="true">
  <div class="v-feedback__pill">
    <span class="v-feedback__icon v-feedback__icon--success" data-toast-icon>
      <span class="v-feedback__check"></span>
    </span>
    <span class="v-feedback__text" data-toast-text></span>
  </div>
</div>
```

```js
VermilionUI.showToast(document.querySelector('#feedback'), 'Saved', 'success');
```

- Types: `success` / `error` / `info`.
- Auto-dismiss after 1800ms; a new toast replaces the previous one and resets the timer.
- Do not use a toast as the only error state; include an in-page retry state for important failures.
- Keep text to two lines; use an inline notice for longer copy.

---

## 9. v-field

**Problem it solves**: form inputs.

```html
<div class="v-field">
  <div class="v-field__head">
    <label class="v-field__label" for="nickname">Nickname</label>
    <span class="v-field__count">0/24</span>
  </div>
  <div class="v-field__row">
    <input class="v-field__input" id="nickname" type="text" maxlength="24" placeholder="Up to 12 characters" />
  </div>
  <span class="v-field__error" hidden>Up to 12 characters</span>
</div>
```

- State classes: `v-field--focus`, `v-field--error`, `v-field--disabled`.
- Error text wraps; long labels ellipsize.
- The input itself does not truncate (users must see what they type), but error copy must be specific.
- When the keyboard opens, use `scrollIntoView` or `scroll-padding-bottom` to keep the field and CTA visible.

---

## 10. Interaction helper API

```js
VermilionUI.showToast(feedbackEl, text, type, duration);
VermilionUI.openSheet(sheetEl);
VermilionUI.closeSheet(sheetEl, afterCallback);
VermilionUI.replay(pageEl);
```

`ui.js` only switches generic states. Quantity, validation, submission and data updates belong in your own script or framework. `assets/demo/demo.js` is the complete reference.

---

## 11. Composition recipes

- **Membership hero**: `hero` + `v-button--gold` + `v-seal`.
- **List row**: `v-card--solid v-card--pressable` + left icon + two-line middle column + right tag; middle column needs `flex:1; min-width:0`.
- **Confirmation sheet**: `v-sheet` + `v-button--block` + `v-feedback`; lock the confirm button while working, close on success, then toast.
- **Form**: `v-field` + primary CTA + field-level error; do not rely on toast alone.
- **Loading**: `v-skeleton`; on failure switch to an in-page error state.
