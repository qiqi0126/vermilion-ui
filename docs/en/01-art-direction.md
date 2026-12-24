# 01 · Art Direction and Composition

## 1. The mood in one sentence

**Warm Eastern modernism**: the warmth of porcelain, the intensity of vermilion and the value of gilded gold, organised with the material and motion language of a modern system. It is not a pile of traditional motifs, and it is not a clone of any operating system's look.

Three switchable directions:

| Direction | Keywords | Background | Red | Gold | Best for |
|---|---|---|---|---|---|
| **Vermilion Paper** (default) | warm, restrained, editorial | `#F7F2EC` | vermilion | sparing | membership, coffee, content, lifestyle |
| **Gilded Night** | private, ritual, evening | `#120D0C` | bright vermilion | ≤10% | night events, hospitality, launches |
| **Crimson Flow** | young, fast, release | warm white | saturated | sweep highlight | commerce, ticketing, product launches |

Switch directions by changing tokens, not structure. A product should pick one direction; do not ship one warm page and one cyber page.

---

## 2. First screen: readable in three seconds

A user answers three questions on the first screen:

1. **Where am I?** (brand or identity, one line)
2. **What is in it for me?** (hero, the heaviest visual element)
3. **What do I do next?** (one primary CTA)

Recommended rhythm:

```text
greeting / brand (eyebrow + heading, one or two lines)
hero card (one offer or one action, 24px radius, glow + small gold accent)
proof (three numbers, or one social-proof line)
content sections (two to four, rhythm: one large, two small)
floating dock / fixed CTA above the safe area
```

Do **not** put a carousel, announcement strip, four shortcuts and three CTAs on the first screen. That is a feature directory, not a first screen.

### Visual weight

- Hero: 40%
- Heading / greeting: 15%
- Data / proof: 15%
- Content: 25%
- Whitespace / dock: 5%

If every module weighs the same, the user does not know where to look. **Make one thing visibly larger, redder and brighter.**

---

## 3. Layout: editorial, not a pile of components

### 3.1 Grid

- Mobile canvas 375px; page gutter 20px; content width 335px.
- Common splits: `1:1`, `1.6:1`, `2:1`; avoid five equal columns.
- Card gap 10–12px; section gap 28px; heading to content 12px.
- At most two radius families per screen: large cards 18/24px, pills 999px, small controls 10/14px.

### 3.2 Asymmetry

Symmetry is safe but flat. Use one asymmetric move to create memory:

- copy on the left, a seal on the right (a vermilion seal beside the greeting);
- a 2:1 pair of cards (one product, one attitude);
- a gilded ring cropped by the hero's lower-right corner;
- a 3px gold rule to the left of a quotation.

Do it once. Two moves or more start to look "designed".

### 3.3 Whitespace

- At least 12px above a heading and 8px below it.
- Card padding 16px; hero padding 18–20px.
- Reserve `88px + safe-area` at the bottom for a floating dock.
- Delete a module before compressing whitespace. **Premium starts with the courage to leave space.**

### 3.4 Dividers

- Prefer whitespace and card boundaries; do not draw a line under everything.
- When a divider is necessary, use a 0.5px warm gradient that is strongest in the middle and fades at both ends.
- Avoid grey solid rules thicker than 1px; they look like an admin table.

---

## 4. Type: system sans plus one editorial serif

| Role | Face | Size | Weight | Use |
|---|---|---|---|---|
| Display | SF Pro Display / DIN Alternate | 29–36px | 700 | prices, metrics, hero title |
| H1 | PingFang SC / system sans | 22–25px | 700 | page title |
| H2 | PingFang SC / system sans | 17–19px | 700 | section title |
| Body | PingFang SC / system sans | 14–15px | 400–500 | body copy |
| Caption | PingFang SC / system sans | 11–12px | 400–600 | supporting copy |
| Editorial | Songti SC / Noto Serif CJK | 16–18px | 600 | quotations, brand lines |

Rules:

- CJK body line-height 1.6; headings 1.2–1.3; numbers 1.0–1.1.
- CJK heading tracking 0–0.25px; English eyebrow tracking 1–1.5px; never negative tracking on CJK.
- Numbers use `font-variant-numeric: tabular-nums`; prices align on the baseline.
- At most four type levels per screen; do not use 9/11/12/13/14px all at once.
- Use the serif only for a quotation or brand line, never for body copy.

---

## 5. Color: 80 / 15 / 5

- **80% neutrals**: porcelain background, white cards, warm grey copy, warm dividers.
- **15% vermilion**: primary CTA, selected state, key numbers, brand seal.
- **5% gold**: rewards, badges, hero highlight, gold rules.

Details:

- Do not flood the page with red; the largest red area is the hero or one primary CTA.
- Gold always pairs with dark text (`#3A2300`); never white on gold.
- Do not introduce a third saturated hue on one screen. For success, use gold or ink rather than adding green.
- Shadows use warm brown transparency, never pure black transparency.
- Use pure white only for small cards; the page base is warm porcelain.

Grayscale test: convert a screenshot to grayscale. If the hierarchy collapses, the design relies on hue instead of luminance.

---

## 6. Glass and material

The glass-card triad:

1. `background: rgba(255,255,255,.72)`
2. `border: 0.5px solid rgba(255,255,255,.72)`
3. `box-shadow: 0 14px 40px rgba(92,31,20,.10)` plus a 0.5px top highlight

Usage:

- Glass is for information that floats above the atmosphere: metric cards, sheets, navigation bars.
- At most two glass layers per screen; never card-in-card-in-glass.
- Keep `backdrop-filter` on small areas. Low-end devices may not support it; always provide a solid fallback.
- Do not put text below 12px on glass; contrast drops.

Use an ink card as a rhythm break (membership card, checkout summary), never as the entire page.

---

## 7. Signature motif: one motif, at most twice

### Vermilion seal

- Sizes 22/28/38px; radius 5–8px; an inner 0.5px gold line; rotation -8° to 8°.
- Place one only: beside the greeting, beside the brand, or as a hero corner mark.
- Use one character; do not put a long word inside.
- Do not stamp every card; it starts to look like an invoice.

### Gilded arc

- Crop a large ring at the hero's lower-right corner; 0.5–1px gold stroke; a low-opacity inner ring.
- Do not draw a full circle; the crop creates flow.
- Add one 6px gold dot as a visual landing point.

### Light ribbon

- Use only on the primary CTA or hero, as a single 2.4s diagonal sweep; never loop.
- The sweep is white at 20–30% opacity, not solid gold.

### Editorial whitespace

- A serif quotation, a 3px gold rule on the left and generous whitespace.
- Keep the quotation to two lines; no busy illustration.

---

## 8. Voice and copy

- Short, concrete, few exclamation marks. "You deserve a good cup of coffee today" beats "MEGA SALE!!!".
- Use specific numbers: "Saved ¥86" is more credible than "Huge savings".
- CTAs use verb + outcome: "Redeem now", "Confirm order", "Save to wallet"; not "Click here".
- Empty states speak like a person: "Nothing saved yet. Tap the heart when something catches your eye." Not "No data".
- Errors give a next step: "The network hiccupped. Try again." plus a retry button, not just "Failed".

---

## 9. Before / after

| Ordinary output | What this skill requires |
|---|---|
| Default blue-grey, pure white background | warm porcelain + vermilion/gold system |
| Hard-coded colors in pages | tokens, rebrandable |
| Every module has equal weight | one hero and a clear hierarchy |
| Native button left untouched | reset + min-height + text contract |
| No motion, or everything flying in | press feedback + staggered entrance + causal sheets |
| Normal state only | empty/loading/error/disabled/long copy |
| Square cards and grey rules | continuous radii, warm shadows, gold rules |
| "Signature" is a gradient | a nameable motif (seal/arc/ribbon) |
| "Should be fine" delivery | automated validation + 320/375/430 + explicit unverified list |

---

## 10. Aesthetic self-check

1. Hide all text. Does the page still have a clear primary and secondary?
2. Convert to grayscale. Is the hierarchy still there?
3. Remove gold. Does it still feel premium? If not, gold was carrying the design.
4. Remove shadows. Does it still hold up? If not, effects were hiding weak layout.
5. Keep one CTA. Is the next step still obvious?
6. Replace content with an empty state. Does it still look good?
7. Is there any element that would be better deleted? Delete it.
