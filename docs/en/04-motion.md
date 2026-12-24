# 04 · Motion System

## 1. Principles

Motion is not decoration; it is **cause and effect**: press something and it springs back, open a sheet and it returns, new data should settle instead of jumping.

Four ground rules:

1. **Animate only `transform` and `opacity`**. Never animate `width/height/top/left/margin`.
2. **Keep it short**. Interaction feedback 120–180ms; entrance 420–640ms; over 700ms the user is waiting for decoration.
3. **Keep it interruptible**. Fast clicks or navigation must never get stuck behind an animation.
4. **Make it optional**. Under `prefers-reduced-motion: reduce`, everything degrades to static and content remains visible.

---

## 2. Parameters

| Scene | Duration | Easing | Motion |
|---|---|---|---|
| Press | 120–180ms | `cubic-bezier(.16,1,.3,1)` | `scale(.965)` |
| Card press | 180ms | same | `scale(.985)` |
| Entrance | 560–640ms | same | `translateY(14px)` + opacity |
| Sheet in | 420ms | same | `translateY(100%) → 0` (1.2% overshoot) |
| Sheet out | 180–220ms | `cubic-bezier(.65,0,.35,1)` | `0 → 100%` |
| Toast | 260ms | spring | `translateY(-8px) scale(.96) → 1` |
| Skeleton | 1.5s | ease-in-out | `translateX(-110%) → 120%` |
| Status dot | 3.6–4.8s | ease-in-out | `scale(1) → 1.06`, `opacity .55 → .95` |
| Sheen ribbon | 2.4s, once | ease-out | diagonal `translateX` |

Easing tokens:

```css
--v-ease-out: cubic-bezier(.16, 1, .3, 1);
--v-ease-in-out: cubic-bezier(.65, 0, .35, 1);
--v-ease-spring: cubic-bezier(.22, 1.2, .36, 1);
```

---

## 3. Entrance choreography

The first screen should not appear all at once; give it **order**:

```html
<header class="hello v-rise" style="animation-delay: 20ms;">…</header>
<section class="hero v-rise" style="animation-delay: 100ms;">…</section>
<section class="stats v-rise" style="animation-delay: 180ms;">…</section>
<section class="section v-rise" style="animation-delay: 260ms;">…</section>
```

Rules:

- Stagger 60–100ms; at most six items.
- The last item's start plus its duration should stay under 1.2s.
- Hero first or second; decoration must not move before content arrives.
- First-screen content must not depend on JavaScript to become visible. `v-rise` uses `both`, with a reduced-motion fallback.

Keyframes:

```css
@keyframes v-rise {
  from { opacity: 0; transform: translate3d(0, 14px, 0) scale(.985); }
  to   { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
.v-rise { animation: v-rise 640ms var(--v-ease-out) both; }
```

---

## 4. Press feedback

Every clickable element needs feedback, not just buttons:

```css
.v-chip:active { transform: scale(.96); }
.v-button:active { transform: scale(.965); opacity: .94; }
```

- Do not scale below `.94`; it starts to jitter.
- Cards scale `.985`, lighter than buttons.
- Remove press transforms when disabled or loading.
- Prefer `:active` or the `v-button--pressed` class; do not rely on hover alone, because touch screens have no hover.

---

## 5. Sheets

Enter:

```css
@keyframes v-sheet-up {
  0%   { transform: translate3d(0, 100%, 0); }
  72%  { transform: translate3d(0, -1.2%, 0); }
  100% { transform: translate3d(0, 0, 0); }
}
.v-sheet--open .v-sheet__panel {
  animation: v-sheet-up 420ms var(--v-ease-out) both;
}
```

Exit:

```css
@keyframes v-sheet-down {
  from { transform: translate3d(0, 0, 0); }
  to   { transform: translate3d(0, 100%, 0); }
}
.v-sheet--closing .v-sheet__panel {
  animation: v-sheet-down 180ms var(--v-ease-in-out) both;
}
```

Supporting rules:

- Mask fades in over 260ms and out over 180ms.
- The JS close timer is 200ms, aligned with the exit animation; do not unmount at 0ms.
- Change state first, then hide the node; otherwise there is no exit animation.
- Lock page scrolling while open and release it on close.
- Return focus to the trigger after close.

---

## 6. Skeleton and loading

```css
@keyframes v-shimmer {
  0%        { transform: translate3d(-110%, 0, 0); }
  55%, 100% { transform: translate3d(120%, 0, 0); }
}
```

- Use a pseudo-element sweep, not `background-position` (it causes repaints).
- Stagger rows by 90ms, up to eight rows.
- Match real content height; otherwise content jumps when data arrives.
- Show the skeleton only after ~800ms; earlier it flashes.

---

## 7. Toast

```css
.v-feedback {
  opacity: 0;
  transform: translate3d(-50%, -8px, 0) scale(.96);
  transition: opacity 260ms ease, transform 260ms var(--v-ease-spring);
}
.v-feedback--show {
  opacity: 1;
  transform: translate3d(-50%, 0, 0) scale(1);
}
```

- Top center, clear of the status area: `top: calc(48px + env(safe-area-inset-top))`.
- Auto-dismiss after 1800ms; 2200ms for important actions.
- Never stack multiple toasts; a new one replaces the old one and resets the timer.
- Never use a toast as the only error state; provide an in-page retry state.

---

## 8. Haptics

Haptics enhance a mobile app; they are not core feedback:

- Trigger only on actions with a result: confirm, claim, pay.
- Do not trigger on every filter change.
- Devices without haptics must degrade silently.
- Never trigger twice for one interaction.

The host app or framework provides the actual API; the kit does not depend on a platform interface.

---

## 9. Replay

Do not rebuild the page to replay motion:

```js
VermilionUI.replay(document.querySelector('#page'));
```

```css
.v-replay .v-rise,
.v-replay .v-fade,
.v-replay .v-scale-in {
  animation: none !important;
}
```

Add `.v-replay` for 90ms, then remove it. The animation restarts, the nodes are not rebuilt and state is preserved.

---

## 10. Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  .v-rise,
  .v-fade,
  .v-scale-in,
  .v-breathe,
  .v-sheen::after {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
```

Also:

- Never make animation the only condition for content to appear.
- Stop autoplay and breathing animations under reduced motion.
- Sheets may still open and close, but with a fade or instant switch.

---

## 11. Performance

- Apply `will-change` only to the hero or sheet currently moving, and remove it afterward.
- At most six elements animate at once per screen; group otherwise.
- Do not stack three `backdrop-filter` layers; fall back to solid colors on low-end devices.
- Never drive animation with `setInterval`; let CSS animations run on the compositor.
- Do not update layout in scroll handlers; throttle or use CSS.
- Do not update DOM state on every animation frame; set state once.
- Check frame rate in the browser performance panel; if it drops, reduce elements, blur and concurrent animations.

---

## 12. Common bugs

| Symptom | Cause | Fix |
|---|---|---|
| Sheet disappears immediately | Node removed before animation | Add closing class, hide after timer |
| Sheet still clickable after close | Mask hidden but node alive | Set `hidden` after animation |
| Entrance flashes then moves | First-frame style not applied | `animation-fill-mode: both` |
| Element vanishes after animation | `forwards` and `both` confused | Use `both` |
| Timer keeps running after navigation | Not cleared | Clear `setTimeout` on close/unmount/route change |
| Jank on low-end devices | Animating width/height/blur | Only transform/opacity, less backdrop-filter |
| Replay does nothing | Only data changed, class not removed | Add `.v-replay` for one frame |
| Background scrolls under sheet | Scroll not locked | Set `document.documentElement.style.overflow='hidden'` |
