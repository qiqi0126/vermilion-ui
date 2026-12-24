# 02 · Design Tokens

Source: [`assets/kit/css/tokens.css`](../../assets/kit/css/tokens.css). Every token is declared on `:root`; components inherit CSS custom properties and keep fallbacks on critical properties, so a component copied on its own still renders.

## 1. Brand reds

| Token | Value | Use |
|---|---|---|
| `--v-red-900` | `#6E0E0C` | deepest red, used sparingly |
| `--v-red-800` | `#8C1512` | deep red text/press |
| `--v-red-700` | `#A31515` | red text, icons |
| `--v-red-600` | `#C21F1A` | links, emphasis |
| `--v-red-500` | `#E23A2E` | primary vermilion |
| `--v-red-400` | `#F25745` | bright gradient stop |
| `--v-red-300` | `#FF8B78` | highlight/decoration |
| `--v-red-100` | `#FDE8E2` | tonal surface |
| `--v-red-50` | `#FFF5F1` | lightest red surface |

Primary gradient:

```css
--v-red-grad: linear-gradient(135deg, #FF6A4D 0%, #E23A2E 46%, #B01A18 100%);
```

## 2. Gilded gold

| Token | Value | Use |
|---|---|---|
| `--v-gold-700` | `#9A6410` | small text on gold |
| `--v-gold-600` | `#C98517` | gold text |
| `--v-gold-500` | `#E8A72C` | primary gold |
| `--v-gold-400` | `#F2B544` | badges, icon fills |
| `--v-gold-300` | `#FFD37A` | highlights, rules |
| `--v-gold-100` | `#FFF1D6` | light gold surface |

Gold gradient:

```css
--v-gold-grad: linear-gradient(135deg, #FFE7B0 0%, #F2B544 52%, #D9931F 100%);
```

**Gold always pairs with dark text**: `#3A2300` or `#6B4300`. White on gold does not have enough contrast.

## 3. Ink and surfaces

| Token | Value | Use |
|---|---|---|
| `--v-ink` | `#1C1512` | primary text |
| `--v-ink-2` | `#5B4B44` | secondary text |
| `--v-ink-3` | `#8C7A71` | supporting text |
| `--v-ink-4` | `#B7A79E` | placeholder/disabled |
| `--v-bg` | `#F7F2EC` | page base |
| `--v-bg-deep` | `#F0E8DF` | deeper page base |
| `--v-surface` | `#FFFFFF` | solid card |
| `--v-surface-2` | `#FFFBF7` | warm card/sheet |
| `--v-surface-3` | `#F3EAE2` | control surface |
| `--v-line` | `rgba(59,32,24,.10)` | hairline |
| `--v-line-strong` | `rgba(59,32,24,.18)` | stronger boundary |
| `--v-overlay` | `rgba(24,10,8,.46)` | mask |

## 4. Glass

| Token | Value | Use |
|---|---|---|
| `--v-glass` | `rgba(255,255,255,.72)` | card glass |
| `--v-glass-strong` | `rgba(255,255,255,.88)` | buttons/nav |
| `--v-glass-border` | `rgba(255,255,255,.72)` | glass highlight edge |
| `--v-blur` | `18px` | blur radius |
| `--v-skeleton-base` | `rgba(89,54,40,.08)` | skeleton base |
| `--v-skeleton-shine` | `rgba(255,255,255,.62)` | skeleton shimmer |

Use `backdrop-filter` only on glass cards, navigation, sheets and the dock. On devices without support, the solid background must remain readable.

## 5. Radii

| Token | Value | Use |
|---|---|---|
| `--v-r-xs` | `6px` | tags/small controls |
| `--v-r-sm` | `10px` | small cards/icon tiles |
| `--v-r-md` | `14px` | inputs/medium cards |
| `--v-r-lg` | `18px` | standard cards |
| `--v-r-xl` | `24px` | hero/sheet top |
| `--v-r-2xl` | `28px` | large sheet |
| `--v-r-pill` | `499.5px` | pills/buttons |

Stick to three radius languages: large cards, pills and small controls. Do not drift between 12/13/15/17px.

## 6. Spacing

4px base, 4/8px rhythm:

| Token | Value | Typical use |
|---|---|---|
| `--v-s-1` | `4px` | icon and text |
| `--v-s-2` | `8px` | tag gaps |
| `--v-s-3` | `12px` | tight card spacing |
| `--v-s-4` | `16px` | card padding |
| `--v-s-5` | `20px` | page gutter |
| `--v-s-6` | `24px` | inner section spacing |
| `--v-s-7` | `32px` | section spacing |
| `--v-s-8` | `40px` | generous whitespace |
| `--v-gutter` | `20px` | left/right page gutter |

## 7. Type scale

| Token | Value | Use |
|---|---|---|
| `--v-text-display` | `36px` | large numbers/prices |
| `--v-text-h1` | `24px` | page title |
| `--v-text-h2` | `18px` | section title |
| `--v-text-h3` | `16px` | card title |
| `--v-text-body` | `15px` | body |
| `--v-text-sm` | `13px` | supporting body |
| `--v-text-caption` | `12px` | captions |
| `--v-text-micro` | `11px` | micro labels |

Line-height: headings 1.2–1.35; body 1.6; numbers 1.0–1.1. Do not track CJK text negatively.

## 8. Shadows

```css
--v-shadow-card: 0 14px 40px rgba(92,31,20,.10), 0 1px 0 rgba(255,255,255,.9) inset;
--v-shadow-float: 0 12px 32px rgba(60,22,14,.16);
--v-shadow-red: 0 10px 24px rgba(190,38,28,.28);
--v-shadow-gold: 0 10px 24px rgba(190,130,20,.22);
```

Rules: warm tint; at most two shadow styles per screen; never apply a shadow to every text element.

## 9. Motion

| Token | Value |
|---|---|
| `--v-ease-out` | `cubic-bezier(.16,1,.3,1)` |
| `--v-ease-in-out` | `cubic-bezier(.65,0,.35,1)` |
| `--v-ease-spring` | `cubic-bezier(.22,1.2,.36,1)` |
| `--v-dur-instant` | `120ms` |
| `--v-dur-fast` | `180ms` |
| `--v-dur-base` | `260ms` |
| `--v-dur-slow` | `420ms` |
| `--v-dur-hero` | `640ms` |

## 10. Dark mode

This repository **does not ship a half-finished dark theme**. Dark mode is not a simple variable inversion: glass, borders, shadows, gold and red all need fresh contrast checks. Do not enable dark mode until it is fully verified.

If you implement it:

1. Define a separate `[data-theme="dark"]` token block; do not overwrite the light defaults.
2. Re-check 4.5:1 for body text and 3:1 for large text.
3. Use dark translucent glass, desaturate gold and brighten red.
4. Check `backdrop-filter` and shadows on real devices.

## 11. Rebranding

Change only three things:

1. `--v-red-400/500/600/700` and `--v-red-grad`.
2. Derive `--v-red-50/100` surfaces.
3. If needed, replace `--v-gold-*` with the brand's accent color (still reserved for reward).

Check:

- White text over the darkest gradient stop is at least 4.5:1.
- Dark text over gold is at least 4.5:1.
- In grayscale, the primary CTA still outweighs secondary buttons.
- Do not make both red and gold fully saturated at once; they compete.

## 12. Mapping to an existing system

If the project already has tokens:

```css
:root {
  --v-red-500: var(--brand-primary);
  --v-red-grad: linear-gradient(135deg, var(--brand-light), var(--brand-primary));
  --v-gold-400: var(--brand-accent);
  --v-bg: var(--bg-page);
  --v-ink: var(--text-primary);
}
```

Do not overwrite the host variables; `--v-*` is a local namespace for this kit.
