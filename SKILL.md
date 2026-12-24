---
name: vermilion-ui
description: Vermilion UI（朱砂鎏金）：为 Web 与移动端应用生成红金玻璃质感的高定界面。覆盖审美方向、设计变量、9 个组件、动效、文字防溢出、无障碍与质检。Use for premium red-and-gold UI, glassmorphism, iOS-like texture, motion design, text-overflow fixes and UI polish. 中英双语 / bilingual.
---

# Vermilion UI · 朱砂鎏金高定界面

> **Language / 语言**：用用户当前使用的语言回复。The skill is bilingual; reply in the user's language. Full playbooks live in `docs/zh/` and `docs/en/`.

This is not a screenshot pack. It is a repeatable production line: **choose an art direction → set tokens → assemble tested components → add purposeful motion → pass the quality gate**.

Default identity: **warm porcelain + vermilion red + gilded gold + translucent glass + editorial type**. Red drives action, gold marks reward, neutrals give the interface room to breathe.

---

## 1. When to use

Use this skill when the user wants to:

- design or restyle a web or mobile app screen with a premium, red-and-gold, glass-textured look;
- reproduce an iOS-like sense of material, depth and fluid motion without copying proprietary assets;
- fix clipped button labels, cramped cards, inconsistent spacing, weak hierarchy or lifeless interactions;
- add loading, empty, error, disabled, double-submit protection and reduced-motion support;
- install a small, dependency-free design system and follow a QA gate.

Do not use it to invent product requirements, legal terms or payment behavior. Those belong to the product and platform teams.

---

## 2. Read the project first

Before writing code, inspect:

- existing design tokens, CSS framework, component library and dark-mode support;
- the target page's markup, state model, routing and i18n setup;
- whether `v-*` class names or `--v-*` variables already exist;
- browser support targets and whether `backdrop-filter` is acceptable as progressive enhancement.

If the project already has a design system, **map `--v-*` tokens to the existing variables instead of creating a parallel system**. Copy only the components you need.

---

## 3. Write one sentence of art direction

Before writing markup, write:

> For **<who>**, build a **<category>** interface. Primary color vermilion, gold reserved for rewards, mood **<warm / sharp / editorial / urban>**, signature motif **<seal / gilded arc / light ribbon / editorial whitespace>**.

Then answer six questions:

1. What is the one thing the user should see first?
2. What is the one primary action?
3. What are the three levels of information?
4. Where does the signature motif appear (once, not on every card)?
5. What do loading, empty and error states look like?
6. Does it hold at 320px wide with the longest Chinese and English copy?

First-screen rhythm:

```text
identity / greeting
  → hero: one offer or one action
  → proof: three numbers or one social-proof line
  → content: two to four sections, one large and two small
  → floating dock or fixed CTA above the safe area
```

At most **two competing CTAs** per screen. Gold covers no more than ~5% of the surface.

---

## 4. Tokens and components

Load styles in this order:

```html
<link rel="stylesheet" href="assets/kit/css/tokens.css" />
<link rel="stylesheet" href="assets/kit/css/base.css" />
<link rel="stylesheet" href="assets/kit/css/motion.css" />
<link rel="stylesheet" href="assets/kit/css/components.css" />
```

Optional interaction helper:

```html
<script src="assets/kit/js/ui.js"></script>
```

| Component | Purpose | Key capability |
|---|---|---|
| `v-button` | Every action | Six variants, three sizes, loading/disabled, single-line ellipsis, two-line wrap |
| `v-card` | Information container | Glass / solid / ink, two-line title clamp, badge, pressable |
| `v-chip` | Filters and tags | Selected state, red/gold tones, close control |
| `v-sheet` | Confirmation and selection | Mask, close, safe-area footer, enter/exit animation, scroll lock |
| `v-navbar` | Page header | Sticky, safe-area inset, ellipsis title, back control |
| `v-seal` | Brand memory point | Red / gold / ink, three sizes, subtle rotation |
| `v-skeleton` | Loading state | Avatar and rows, staggered shimmer |
| `v-feedback` | Light notice | Success / error / info, auto-dismiss, ARIA live region |
| `v-field` | Form input | Label, counter, error, clear, focus ring, no fixed height |

Use **one hero and one primary CTA per screen**. Use at most two card surfaces. In list rows, the middle column must be `flex: 1; min-width: 0`.

---

## 5. Text-overflow contract

This is the first priority. Native buttons and flex children are the usual culprits.

```css
.v-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  margin: 0;
  padding: 0 18px;
  min-width: 80px;
  min-height: 44px;        /* never a fixed height */
  max-width: 100%;
  border: 0;
  border-radius: 999px;
  font-size: 15px;
  line-height: 1.3;
  overflow: hidden;
}
.v-button__label {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.v-button--wrap .v-button__label {
  white-space: normal;
  word-break: break-word;
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}
```

Six rules:

1. Buttons use `min-height`, never a fixed `height`.
2. Labels use `min-width: 0`.
3. Icons use `flex-shrink: 0`; the label uses `flex: 1; min-width: 0`.
4. Primary CTAs default to single-line ellipsis; long copy uses the `v-button--wrap` class.
5. Test `立即领取新人专享优惠券`, `Continue with your account to receive the welcome gift`, `立即 Go · 下一步` and 320px width.
6. Dynamic copy (usernames, amounts, translations) must use wrap or truncation; never assume it is short.

Cards: titles clamp at two lines, list titles at one line, body text wraps naturally. Prices align on the baseline and use tabular numbers.

---

## 6. Motion

| Scene | Duration | Easing | Recipe |
|---|---|---|---|
| Press | 120–180ms | `cubic-bezier(.16,1,.3,1)` | `scale(.965)`, release springs back |
| Entrance | 560–640ms | same | `translateY(14px)` + opacity, stagger 60–80ms, max 6 items |
| Sheet in | 420ms | same | bottom slide + mask fade |
| Sheet out | 180–220ms | `cubic-bezier(.65,0,.35,1)` | slide down + fade, JS timer matches CSS |
| Skeleton | 1.5s | ease-in-out | pseudo-element sweep, 90ms stagger |
| Status dot | 3.6–4.8s | ease-in-out | subtle breathing, status marks only |

Rules:

- Animate only `transform` and `opacity`.
- One entrance sequence under 700ms; stagger at most six items.
- Do not stack three or more infinite animations.
- `prefers-reduced-motion: reduce` disables all non-essential motion; content must stay visible.
- Clear timers on close, unmount, route change or replay.
- Haptics are optional and must degrade silently; use them only for confirmation actions.
- Replay by adding `.v-replay` for one frame, not by rebuilding the page.

---

## 7. Workflow

### Step 0 · Inspect

Read tokens, target markup, state, i18n and browser support. Search for `v-` and `--v-` conflicts.

### Step 1 · Choose an art direction

Write the one-sentence direction and the six answers. Do not write markup before the direction is clear.

### Step 2 · Choose a page recipe

Pick the closest recipe in `docs/en/06-page-recipes.md` or `docs/zh/06-page-recipes.md`: membership, product detail, form, content feed or booking.

### Step 3 · Install or map the kit

- New project: copy `assets/kit/` into the project and link the CSS in order.
- Existing project: map tokens, copy only needed components, keep the existing reset and routing.
- Single component: read the matching section of `docs/*/03-components.md`; do not copy the whole kit.

### Step 4 · Assemble

- Write real copy first, including the longest strings.
- One focal point per screen; one primary CTA.
- Build empty, loading and error states before filling content.
- Use semantic HTML: `button`, `nav`, `main`, `section`, headings in order.

### Step 5 · Motion and feedback

- Entrance order: hero → data → content, stagger 60–100ms.
- Every clickable element gets hover/active feedback.
- Sheet: 420ms in / 180ms out, mask, close, focus return, scroll lock.
- Only confirmation actions get optional haptics.

### Step 6 · States and resilience

- Loading: skeleton with the same height and spacing as real content.
- Empty: one human sentence plus one next step.
- Error: reason plus retry, not only a toast.
- Disabled/working: `disabled` and loading state, double-submit lock, server-side idempotency.
- Long/empty content: see section 5.
- Safe areas: bottom fixed elements use `env(safe-area-inset-bottom)`.

### Step 7 · Quality gate

Run:

```bash
node scripts/validate.mjs
```

Then review `docs/en/07-quality-gate.md` or `docs/zh/07-quality-gate.md`: 320/375/430 widths, long copy, empty/error/loading, double click, keyboard, reduced motion, contrast, console errors. If you cannot run a real browser, say so and mark the visual checks as unverified.

### Step 8 · Deliver

Report:

1. files changed, with links;
2. how to preview, including the page URL and required markup;
3. the one-sentence design decision;
4. verified and unverified items, honestly separated.

---

## 8. Aesthetic gate

Ask these twelve questions before shipping. Any "no" means revise first.

1. Is there exactly one focal point on first glance?
2. Can a user read "what is this, what is in it for me, what next" within three seconds?
3. Are there at least three clear levels of hierarchy?
4. Is gold limited to rewards and highlights, at roughly 5% of the surface?
5. Does the layout still work with all decoration removed?
6. Does it still read clearly in grayscale?
7. Are shadows warm, soft and consistently directed?
8. Is there one signature motif, used no more than twice?
9. Does every animation have a cause?
10. Do loading, empty and error states use the same visual language?
11. Does it hold at 320px with the longest copy?
12. Is there any element that exists only to look premium and would be better removed? Remove it.

---

## 9. Anti-patterns

- Purple-blue gradients with global blur and glow: expensive-looking, not premium.
- A seal on every card and a gold line on every divider: the motif becomes noise.
- Fixed button height with matching line-height: long copy will clip.
- Native button padding and borders left untouched: labels look cramped or overflow.
- Toast-only feedback with no loading lock: double submission.
- One-second entrance animations on every element: users wait for decoration.
- Normal state only, no empty/error/loading: product quality collapses in production.
- Full-state updates on every tick or direct mutation: jank and stale views.
- Custom headers that ignore safe areas or the notch.
- Sheets without focus return, scroll lock or timer cleanup.
- Copying a proprietary operating-system icon set or layout: legal risk and derivative, not distinctive.

---

## 10. Documentation map

| Topic | English | 中文 |
|---|---|---|
| Art direction, motifs, composition | `docs/en/01-art-direction.md` | `docs/zh/01-art-direction.md` |
| Tokens, palette, type, radius, shadows | `docs/en/02-design-tokens.md` | `docs/zh/02-design-tokens.md` |
| Components and markup patterns | `docs/en/03-components.md` | `docs/zh/03-components.md` |
| Motion recipes and performance | `docs/en/04-motion.md` | `docs/zh/04-motion.md` |
| Text safety and overflow testing | `docs/en/05-text-safety.md` | `docs/zh/05-text-safety.md` |
| Page recipes and section order | `docs/en/06-page-recipes.md` | `docs/zh/06-page-recipes.md` |
| Quality gate and definition of done | `docs/en/07-quality-gate.md` | `docs/zh/07-quality-gate.md` |
| Integration, accessibility and i18n | `docs/en/08-integration-accessibility.md` | `docs/zh/08-integration-accessibility.md` |
| FAQ and troubleshooting | `docs/en/09-faq.md` | `docs/zh/09-faq.md` |
| Kit installation | `assets/kit/README.md` | `assets/kit/README.md` |

**One-line summary / 一句话总结**

> Make the page feel like an object first, then like an interface. Let tokens govern the hand and the quality gate govern the claim.
>
> 先让页面像一件东西，再让它像一个界面；先用 token 管住手，再用质检管住嘴。
