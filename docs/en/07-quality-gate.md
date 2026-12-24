# 07 · Quality Gate

The goal is not "no visible errors". It is **not embarrassing at 320px, with long copy, slow networks, double clicks, enlarged text and reduced motion**.

---

## 1. Automated gate

```bash
node scripts/validate.mjs
```

What it checks:

| Check | Level | Meaning |
|---|---|---|
| README / doc links | FAIL | Relative links must resolve to existing files |
| JSON / JS syntax | FAIL | JS is parsed with `vm.Script`, not executed |
| HTML tag closure | FAIL | Unclosed or mismatched tags |
| CSS braces | FAIL | Imbalanced |
| Fixed button `height` | FAIL | Use `min-height` |
| `v-button__label` without `min-width:0` | FAIL | High overflow risk |
| `nowrap` without ellipsis | WARN | Text may paint outside |
| Bilingual pairing | FAIL | `docs/zh` and `docs/en` files must match one-to-one |
| Banned terms | FAIL | Platform-specific terms, units or old names must not appear |
| Unfinished placeholders | FAIL | Unfinished placeholder markers or empty links |
| Remote resources | WARN | The UI must not depend on remote fonts/images to render |
| Image links | FAIL | Relative paths must exist |

Exit code 1 = fail; 0 = structure passes (visual acceptance is still manual).

---

## 2. Manual acceptance: 12 groups

### A. Widths

- [ ] 320px: no horizontal scroll, no clipped text, no overlap
- [ ] 375px: primary visual complete
- [ ] 430px: whitespace holds, hero does not stretch
- [ ] landscape/tablet (if supported): no noodle layout

### B. Copy

- [ ] longest Chinese button (12+ characters)
- [ ] longest English button (with spaces)
- [ ] mixed Chinese/English + emoji
- [ ] dynamic username/amount/address
- [ ] empty values, `—`, "Not set"

### C. Buttons

- [ ] no cramped or clipped text, nothing outside the pill
- [ ] icon not squeezed away, text not stacked vertically
- [ ] loading/disabled not clickable, style intact
- [ ] two-line wrap button grows naturally
- [ ] primary/secondary hierarchy clear

### D. States

- [ ] loading: skeleton matches content height, no jump
- [ ] empty: one human sentence + one next step
- [ ] error: reason + retry
- [ ] disabled: visibly disabled and not clickable
- [ ] slow/offline: feedback, no blank screen

### E. Interaction

- [ ] double-clicking the primary CTA does not submit twice (loading lock + server idempotency)
- [ ] sheet: open/close/mask/close button/`Escape`
- [ ] sheet contents cannot be clicked after close
- [ ] scroll lock released after close
- [ ] keyboard does not cover the field or CTA
- [ ] back navigation preserves state and does not refetch blindly

### F. Navigation and safe areas

- [ ] sticky header does not cover content
- [ ] title not clipped; long title ellipsizes
- [ ] bottom CTA/dock not covered by the home indicator
- [ ] layout survives enlarged text

### G. Motion

- [ ] press feedback, no jitter
- [ ] staggered entrance, not everything flying at once
- [ ] sheet enter/exit complete, no flash
- [ ] only transform/opacity animated
- [ ] rapid clicks do not lock the UI
- [ ] content visible under `prefers-reduced-motion`

### H. Performance

- [ ] no blocking work on first paint
- [ ] long lists paginated/virtualized
- [ ] no `setInterval` animation
- [ ] no three stacked backdrop-filter layers
- [ ] smooth scrolling on low-end devices
- [ ] console clean

### I. Theme

- [ ] brand color changes only through tokens
- [ ] dark mode off until fully verified
- [ ] body contrast ≥ 4.5:1
- [ ] gold not harsh, red not muddy

### J. Accessibility

- [ ] buttons have readable labels (icon buttons have `aria-label`)
- [ ] selected state is not color-only (icon/border/weight)
- [ ] enlarged text does not clip
- [ ] key actions have text feedback, not only color/motion
- [ ] keyboard can operate sheets/custom pressables
- [ ] focus returns to the trigger after a sheet closes

### K. Code

- [ ] no `console.log`, test base URLs or fake data
- [ ] timers cleared on close/unmount/route change
- [ ] no unused state writes
- [ ] no preview files or `node_modules` in the artifact
- [ ] asset paths and stylesheet order correct
- [ ] no direct manipulation of hidden nodes

### L. Aesthetics

- [ ] one focal point at first glance
- [ ] hierarchy survives grayscale
- [ ] gold ≤ 5%, red ≤ 15%
- [ ] one signature motif
- [ ] no element that exists only to look premium

---

## 3. Device / environment matrix

| Environment | Must test |
|---|---|
| Browser 320px | layout, long copy, sheet |
| Browser 375px | hero, motion |
| Browser 430px | whitespace, card height |
| Real phone browser (notch) | safe area, keyboard, glass |
| Mid/low-end Android | glass fallback, frame rate |
| Slow/offline network | skeleton, error, retry |
| Enlarged system font | buttons/list not clipped |
| `prefers-reduced-motion` | motion off, content visible |

If you cannot test on a real device, write "desktop/headless browser only". Do not claim device verification.

---

## 4. Common bugs

| Symptom | Root cause | Fix |
|---|---|---|
| Blank page | JS error / 404 | Check console and Network |
| Clipped text | Fixed height / native styles | min-height + reset + label min-width |
| Horizontal scrollbar | Fixed width/negative margin | Do not hide it; find the width source |
| Sheet will not close | State not synchronized | Centralize `hidden` in `ui.js`/state machine |
| Sheet still clickable | Node not hidden | Set `hidden` after animation |
| Bottom button covered | No safe-area padding | `env(safe-area-inset-bottom)` |
| Double submit | No loading lock | Disable button + server idempotency |
| Element vanishes after animation | `forwards`/`both` misuse | Use `both` |
| Timer lives after navigation | Not cleared | Clear `setTimeout` on close/unmount/route change |
| Skeleton-to-content jump | Mismatched heights | Match skeleton height |
| Input covered by keyboard | No scroll into view | `scrollIntoView`/`scroll-padding-bottom` |
| Long list jank | Full repaint/no pagination | Pagination/virtualization/local updates |
| Brand color will not change | Hard-coded colors | Use `--v-*` everywhere |

---

## 5. Definition of Done

A UI task is done only when all of these hold:

1. `validate.mjs` reports 0 errors / 0 warnings.
2. 320/375/430 have no overflow or overlap.
3. Longest Chinese/English/mixed copy passes.
4. Loading, empty, error, disabled and working states exist.
5. Double-clicking the primary CTA does not submit twice.
6. Sheet open/close, mask, safe area, scroll lock and focus return pass.
7. Motion animates only transform/opacity; reduced motion works.
8. No `console.log`, hard-coded test data or uncleaned timers.
9. The design decision can be explained in one sentence.
10. Verified and unverified items are listed explicitly.

---

## 6. Delivery report template

```markdown
## What changed
- `index.html`: ...
- `styles/theme.css`: ...
- tokens/base/motion/components linked

## Design decision
One sentence: for <who>, a <category> interface; vermilion primary, gold reserved for reward; signature motif <motif>.

## Verified
- 320/375/430 layout
- four long-copy cases
- loading/empty/error/disabled
- sheet open/close + safe area + focus return
- `validate.mjs` 0 errors / 0 warnings

## Not verified / needs confirmation
- no real-phone test (headless browser only)
- dark mode not implemented
- backend not integrated
```

---

## 7. Final rule

**Never deliver with "should be fine".** Either it ran, or say clearly what did not. Both are better than pretending it was verified.
