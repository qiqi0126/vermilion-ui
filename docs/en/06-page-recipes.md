# 06 · Page Recipes

Five common page archetypes. Pick one, then fill the content in order; do not start by assembling a component library.

---

## A. Membership / benefits page

**Goal**: make the user feel looked after and complete one redemption or claim.

**First screen**:

```text
top navigation (transparent)
greeting + vermilion seal
hero: today's offer / member price / redeem
metrics: cups this month / total saved / day streak
```

**Section order**:

1. Picked for you (chips + two cards)
2. Member rewards (list + claim tags)
3. This week's edit (serif quotation + gold rule)
4. Floating dock

**Components**: `v-navbar`, `v-seal`, `v-button`, `v-card`, `v-chip`, `v-sheet`, `v-feedback`.

**Signature**: the vermilion seal beside the greeting, used once.

**Empty state**: "No rewards yet. Browse today's picks first." + button "See today's picks".

**Loading**: skeleton for the hero and metrics; never a full-page spinner.

**Pitfalls**: reward titles and metadata need `min-width:0`; trailing tags need `flex-shrink:0`.

Reference: [`assets/demo/index.html`](../../assets/demo/index.html) and [`index.en.html`](../../assets/demo/index.en.html).

---

## B. Product detail / checkout

**Goal**: communicate value quickly and complete variant selection and purchase.

**First screen**:

```text
large product image / gradient art area
price block: current + struck-through + member price
title (max two lines) + three selling points
fixed bottom CTA: add to cart / buy now
```

**Section order**:

1. Product image (1:1 or 4:3, `object-fit:cover`)
2. Price and benefits
3. Variant summary (opens `v-sheet`)
4. Details (gallery/specs)
5. Recommendations (two-column cards)
6. Bottom CTA above the safe area

**Components**: `v-card`, `v-button`, `v-sheet`, `v-feedback`, `v-field` (notes).

**Signature**: one gold rule or a small gold badge in the price block; never gold everywhere.

**Empty state**: product removed → "This item is unavailable for now." + "See similar".

**Pitfalls**:

- The bottom CTA needs `padding-bottom: env(safe-area-inset-bottom)`.
- A long variant sheet needs an inner `overflow-y:auto` body with a max height; keep confirm in the footer.
- Double-submit: button loading lock plus server-side idempotency. The front end can only make mistakes harder, not impossible.

---

## C. Tool / form page

**Goal**: low-friction input with recoverable errors.

**First screen**:

```text
title + one line explaining why the information is needed
form card (one to three fields)
primary CTA
```

**Section order**:

1. Explanation/privacy note (if needed)
2. Fields (`v-field`)
3. Supporting options (chips/switches)
4. Primary CTA + secondary note
5. Result/success state

**Components**: `v-field`, `v-button`, `v-card`, `v-feedback`.

**Signature**: a 0.5px gold rule at the top of the form card, or one small seal in the corner; do not decorate every field.

**Empty state**: disable the CTA while the form is incomplete; do not use a toast to say "please fill this in".

**Error**: field-level error plus page-level error; error copy explains how to fix it.

**Pitfalls**:

- The keyboard can cover the bottom CTA; use `scroll-padding-bottom` and `scrollIntoView`, scrolling the field into view when needed.
- Do not truncate the input; labels and errors may wrap.
- Lock the submit button while working; give a clear next step on success.

---

## D. Content / community feed

**Goal**: make content easy to read and interaction feel natural.

**First screen**:

```text
section/brand eyebrow
one featured story (large title + summary + author/time)
filter chips
feed
```

**Section order**:

1. Featured story (editorial, serif title or large type)
2. Filter chips
3. Feed (copy left/image right, or large image cards)
4. Floating compose button (FAB) or dock

**Components**: `v-chip`, `v-card`, `v-seal` (brand), `v-button`, `v-skeleton`.

**Signature**: a small seal beside the section name, or a gold rule under the featured story.

**Empty state**: "It's quiet here. Write the first post." + "Write a post".

**Pitfalls**:

- Feed titles clamp at two lines and summaries at two lines; fix image aspect ratios to avoid jumps.
- Paginate long feeds; do not repaint every node at once.
- Likes and saves need optimistic updates with rollback on failure; do not wait for the network to change the icon.

---

## E. Booking / service page

**Goal**: choose a service and a time, then confirm in three steps.

**First screen**:

```text
service name + duration/price
horizontal date strip (seven days)
time-slot grid (morning/afternoon/evening)
fixed bottom CTA: confirm booking
```

**Section order**:

1. Service summary card
2. Date chips (horizontal)
3. Time-slot grid (three or four columns; selected = red with white text, disabled = grey)
4. Store/address
5. Bottom CTA + cancellation policy
6. Confirmation sheet

**Components**: `v-chip`, `v-card`, `v-button`, `v-sheet`, `v-feedback`.

**Signature**: selected date uses a vermilion dot plus a gold rule, not a full red block.

**Empty state**: "Today is fully booked. Try tomorrow?" + "See tomorrow".

**Pitfalls**:

- Time slots are a grid, not long buttons; keep labels to two to four characters, use `min-height` even if the height is visually fixed.
- Selected state must not rely on color alone (check icon, border or weight) for color-blind users.
- The confirmation sheet repeats the time and store to prevent mistakes.

---

## Shared section rhythm

| Order | Content | Weight |
|---|---|---|
| 1 | Identity/greeting | light |
| 2 | Hero/featured | heavy |
| 3 | Data/proof | medium |
| 4 | Primary content | medium |
| 5 | Secondary content | light |
| 6 | Action/dock | medium |

If a page has more than five heavy modules, it has no hierarchy. Cut down to one hero and one primary CTA.

---

## Shared states

```html
<!-- loading -->
<div class="v-skeleton" aria-hidden="true">…</div>

<!-- empty -->
<section class="empty">
  <h2>It's quiet here</h2>
  <p>Write the first post, or browse for a while.</p>
  <button class="v-button v-button--primary v-button--md" type="button">
    <span class="v-button__label">Write a post</span>
  </button>
</section>

<!-- error -->
<section class="error">
  <h2>The network hiccupped</h2>
  <p>Check your connection and try again.</p>
  <button class="v-button v-button--secondary v-button--md" type="button">
    <span class="v-button__label">Reload</span>
  </button>
</section>
```

Empty and error states must use the same type, radii and buttons; never fall back to browser defaults.

---

## Page shell

```html
<header class="v-navbar v-navbar--transparent">
  <div class="v-navbar__bar"><span class="v-navbar__title">Page title</span></div>
</header>
<main class="v-page">
  <div class="v-aurora"></div>
  <div class="v-container">
    <section class="hello v-rise">…</section>
    <section class="hero v-rise" style="animation-delay: 100ms;">…</section>
    <section class="v-section v-rise" style="animation-delay: 180ms;">…</section>
    <div class="v-dock-space"></div>
  </div>
  <nav class="dock">…</nav>
</main>
```

Styles:

```html
<link rel="stylesheet" href="assets/kit/css/tokens.css" />
<link rel="stylesheet" href="assets/kit/css/base.css" />
<link rel="stylesheet" href="assets/kit/css/motion.css" />
<link rel="stylesheet" href="assets/kit/css/components.css" />
```
