# 05 · Text Boundaries: Buttons That Never Overflow

## 1. Why labels escape

A label escaping its button is rarely just "the copy is too long". Usually several of these stack up:

1. **Browser defaults on `button` are not reset**: padding, border, font and line-height differ; without a reset you cannot predict the box.
2. **Fixed height**: `height: 44px` with two lines of text must clip or overflow.
3. **Flex children default to `min-width: auto`**: the text refuses to shrink and pushes the icon or button apart.
4. **`white-space: nowrap` without `text-overflow`**: text paints outside the box.
5. **Fixed width plus long copy**: a 140px button cannot hold 12 CJK characters.
6. **Font metrics**: full-width CJK, long English words, system fonts and user font scaling all make a pixel-perfect mockup overflow on a real device.

---

## 2. The button reset

```css
.v-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  margin: 0;
  padding: 0 18px;
  min-width: 80px;
  min-height: 44px;      /* the key: not height */
  max-width: 100%;
  border: 0;
  border-radius: 999px;
  background: transparent;
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: .25px;
  text-align: center;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
}
```

If you remember one thing: **`min-height` + label `min-width:0` + reset button padding to zero**.

---

## 3. Three text strategies

### A. Single-line ellipsis (default for CTAs and list actions)

```css
.label {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

Good for: "Redeem now", "Confirm order", "Save".  
Bad for: legal consent or long product names that the user must read in full.

### B. Two-line wrap (long copy and translations)

```css
.label--wrap {
  white-space: normal;
  word-break: break-word;
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  text-align: center;
}
```

Matching button:

```css
.v-button--wrap {
  min-height: 44px;
  padding: 10px 16px;
  border-radius: 14px;
}
```

Good for: "Claim the new-member welcome voucher", "立即领取新人专享优惠券".  
Rule: consider wrap beyond about eight CJK characters; beyond about fourteen, shorten the copy instead of adding a third line.

### C. Shorten the copy (the best strategy)

| Too long | Better |
|---|---|
| Click here to claim the new-member welcome voucher | Claim welcome voucher |
| Confirm and continue to the next step | Confirm and continue |
| Sign in quickly with your account | Quick sign-in |
| View all membership benefits and details | All benefits |

**Change the copy before changing the style.** An 18-character button label is already an information-design failure.

---

## 4. Layout safety

### Flex children

```css
.row { display: flex; align-items: center; }
.row__icon { flex-shrink: 0; }
.row__body { flex: 1; min-width: 0; }  /* required */
.row__tag { flex-shrink: 0; }
```

Without `min-width:0`, `row__body` expands to its content's minimum width and pushes the trailing tag outside.

### Fixed widths

- Buttons default to `width:auto`, sized by padding and content; only `v-button--block` is 100%.
- Do not set `width: 140px` and then put long copy inside; use wrap or shorten the copy.
- Icon-only buttons may use equal width and height, but contain no text.

### Price and numbers

```html
<div class="price">
  <span class="price__currency">¥</span>
  <span class="price__amount">28</span>
  <span class="price__unit">/ cup</span>
</div>
```

```css
.price { display: flex; align-items: baseline; }
.price__amount { font-variant-numeric: tabular-nums; line-height: 1; }
```

Align on the baseline and keep the amount on one line; `¥` and the unit use `flex-shrink:0`.

### Cards and lists

| Area | Strategy |
|---|---|
| Card title | at most two lines, `-webkit-line-clamp: 2` |
| List title | one-line ellipsis |
| List subtitle | one-line ellipsis or two lines |
| Tags/badges | no shrink, short words |
| Body | natural wrap, `word-break: break-word` |
| Input | no truncation; native input scrolls horizontally |

---

## 5. Test matrix

### Widths

- 320px (small phone)
- 375px (mainstream)
- 430px (large phone)
- landscape/tablet (if supported)

### Copy

| Type | Sample |
|---|---|
| Long Chinese | 立即领取新人专享优惠券 |
| Very long Chinese | 确认并继续下一步操作以完成会员权益领取 |
| Long English | Continue with your account |
| Very long English | Continue with your account to receive the welcome gift |
| Mixed | 立即 Go · 下一步 |
| Numbers | ¥12,880.00 / 12,480 people joined |
| Dynamic name | Good evening, Alexandra Montgomery |
| Emoji | Have a lovely day ☕️✨ |
| Empty | — / None / Not set |

### States

- normal / hover / pressed / loading / disabled
- two-line / single-line / ellipsis
- enlarged font
- keyboard open / sheet open / safe area

### Real devices

Use browser device emulation at 320px, then check once on a real phone. Emulator font metrics differ from real devices, especially with system font and scaling settings.

---

## 6. Automated checks

Run:

```bash
node scripts/validate.mjs
```

It checks:

- whether button variants use a fixed `height` (they should use `min-height`);
- whether button labels declare `min-width:0` / `overflow`;
- whether a `white-space:nowrap` rule lacks `text-overflow`;
- whether HTML tags close and CSS braces balance;
- whether JavaScript parses;
- whether documentation links resolve.

It cannot replace a real browser; it only blocks cheap mistakes before review.

---

## 7. Manual acceptance steps

1. Open `assets/demo/components.html` in a browser and switch to 320px.
2. Temporarily replace button labels with the long Chinese/English samples above.
3. Inspect: is text clipped, cramped, is the icon pushed away, does the button leave the viewport?
4. Repeat at 430px.
5. Set the system font size to its largest level (if supported) and repeat.
6. Screenshot, then restore the copy.
7. Check every clickable element has press feedback.
8. Check whether loading/disabled elements can still be clicked.

---

## 8. Fix table

| Symptom | Cause | Fix |
|---|---|---|
| Cramped text | Native button padding not reset | Reset padding; give 13–24px by size |
| Half-clipped text | Fixed height + line-height | Use `min-height`, line-height 1.3 |
| Text paints outside | No `overflow:hidden` | Add it to button and label |
| No single-line ellipsis | Label lacks `min-width:0` | Add `min-width:0` + ellipsis |
| Two lines show as one | `white-space:nowrap` still active | Switch wrap mode to `normal` |
| Icon squeezed away | No `flex-shrink:0` on icon | Add it |
| Trailing tag pushed out | Middle column lacks `min-width:0` | Add `flex:1; min-width:0` |
| Price wraps | Container too narrow / no baseline | `display:flex; align-items:baseline; white-space:nowrap` |
| Long English word overflows | No break rule | `overflow-wrap:anywhere` in wrap mode |
| Real device wider than emulator | Font metric differences | Leave 10–15% room or shorten copy |

---

## 9. Contrast

- Body and small text: ≥ 4.5:1.
- Large text (regular 24px+, or bold 18.66px+): ≥ 3:1.
- White on the vermilion gradient: check the darkest stop `#B01A18`, about 6.5:1, safe.
- Gold always pairs with `#3A2300`, never white.
- The light grey supporting text `#8C7A71` is about 3.5:1 on the warm background; use it for non-critical metadata only, never body copy.

## 10. One-line summary

**The button's width comes from its content, and its height comes from its content. You only control padding, type size and copy.**
