# 09 · FAQ and Troubleshooting

## 1. Styles are a mess after opening the page

- Check that the four CSS files load in order: `tokens → base → motion → components`.
- Open the browser Network panel and confirm there are no 404s.
- Check that the page root has `class="v-page"` and components live inside it.
- Check whether the host has a global `button` reset that overrides `.v-button`.

## 2. Glass effect does nothing

- `backdrop-filter` is unavailable in some browsers and on low-end devices; this is progressive enhancement.
- Make sure there is visible color or imagery behind the glass, otherwise the blur is invisible.
- Do not stack more than two glass layers; performance collapses.

## 3. Button text overflows or clips

- Did you set a fixed `height`? Switch to `min-height`.
- Does the label have `min-width:0` and `overflow:hidden`?
- Does long copy use `v-button--wrap`?
- Was native `button` padding reset?
- Did you put a `div` or block element inside the button?

## 4. Sheet will not close, or is still clickable after closing

- Is `hidden` set initially?
- Are you closing through `VermilionUI.closeSheet`, which sets `hidden=true` after 200ms?
- Are two state systems fighting over the sheet (for example a CSS class and a framework `if`)?
- Is `document.documentElement.style.overflow` released after close?

## 5. Background still scrolls behind an open sheet

- `openSheet` sets `document.documentElement.style.overflow='hidden'`; do the same if you implement it yourself.
- If the sheet content must scroll, add an inner scroll container inside `.v-sheet__body`; do not scroll the whole sheet.

## 6. Entrance animation does not play, or flashes

- Does the element have `v-rise`? Is the delay set inline with `animation-delay`?
- Is `animation-fill-mode` set to `both`?
- Is `v-rise` added too late after load? First-screen content should have the class from the start.
- Is `prefers-reduced-motion` enabled in the OS?

## 7. White text on gold looks cheap

White on gold lacks contrast. Use dark text `#3A2300` or `#6B4300`, or use gold only as a rule or small badge.

## 8. The page feels like a template

Common causes:

- Every module has equal weight; there is no hero.
- Red and gold cover too much area.
- Too many glass layers.
- The signature motif appears more than twice.
- All cards share one radius and one shadow.
- No editorial type or numeric hierarchy.

First delete one module, then reduce gold, then choose one motif used once.

## 9. Horizontal scrollbar at 320px

Inspect oversized elements in the browser Elements panel:

- fixed width larger than the container;
- long `white-space:nowrap` text;
- negative margins;
- absolutely positioned elements outside the box;
- `100vw` elements.

`overflow-x:hidden` hides the symptom; it does not fix the layout.

## 10. Some components ignore a rebrand

- Did you change `--v-red-500` but leave `--v-red-grad` unchanged?
- Are there hard-coded hex values?
- Is a same-named variable redefined in a component scope?

## 11. What about dark mode

This repo does not ship a half-finished dark theme. Define a complete `[data-theme="dark"]` token block, re-check contrast, glass, shadows and gold, then test on real devices.

## 12. Can I copy a single component

Yes. `components.css` is organized by component; copy only the needed section and the token/base rules it depends on. Do not copy all of `components.css` and then override same-named classes.

## 13. The validator reports a bilingual mismatch

Files in `docs/zh` and `docs/en` must match one-to-one. When adding a Chinese document, add the same-named English document and update the README and SKILL index.

## 14. The validator reports a banned term

The repository does not allow platform-specific words, legacy units or historical names. Replace them with general web/mobile development terms and rerun `node scripts/validate.mjs`.

## 15. How to contribute a component

1. Add a section to `assets/kit/css/components.css`; class names start with `v-`, variables with `--v-`.
2. Add variants, long-copy and disabled/loading examples to `assets/demo/components.html`.
3. Document it in `docs/zh/03-components.md` and `docs/en/03-components.md`.
4. Run `node scripts/validate.mjs`.
5. Check 320/375/430 and `prefers-reduced-motion` in a real browser.
