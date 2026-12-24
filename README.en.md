# Vermilion UI · Premium Interface Studio

**A bilingual design-engineering skill for building red-and-gold, glass-textured, motion-rich app and web interfaces.**

Chinese: [README.zh-CN.md](README.zh-CN.md)

**Live demo**: <https://qiqi0126.github.io/vermilion-ui/>

![Vermilion UI membership demo](assets/demo/showcase.png)

Vermilion UI is more than a component pack. It is a repeatable production line for visual quality: **choose an art direction → set tokens → assemble tested components → add purposeful motion → pass the quality gate**. The skill teaches an agent how to make those decisions, and the kit gives it implementation-ready CSS, markup patterns and interaction helpers.

The default visual identity is **warm porcelain + vermilion red + gilded gold + translucent glass + editorial type**. Red drives action; gold marks reward; neutrals give the interface room to breathe. The result should feel premium at first glance, detailed at second glance and memorable at third glance.

---

## Why it is different

- **A design system, not random styling.** Every color, radius, shadow, duration and spacing step comes from a token file.
- **A text-overflow contract that actually holds.** Buttons use `min-height`, never a fixed height; labels have `min-width: 0`; native button padding is reset; a dedicated wrap mode handles long and translated copy.
- **Motion with a job.** Press feedback, staggered entrance, sheet transitions and skeleton shimmer all use only `transform` and `opacity`, with reduced-motion fallbacks.
- **Nine components that cover real screens.** Button, card, chip, sheet, navbar, seal, skeleton, feedback and field.
- **States are part of the design.** Loading, empty, error, disabled, long copy and double-submit protection are specified up front.
- **Accessibility is built in.** Semantic markup, visible focus rings, contrast targets, ARIA live regions and reduced-motion support.
- **Bilingual by default.** Every guide, example and repository document exists in Chinese and English.
- **Zero runtime dependencies.** Plain CSS and a small optional JavaScript helper; no build step, no remote assets.

---

## Quick start

No installation or build is required to see the result.

1. Open [`assets/demo/index.html`](assets/demo/index.html) for the Chinese membership page.
2. Open [`assets/demo/index.en.html`](assets/demo/index.en.html) for the English version.
3. Open [`assets/demo/components.html`](assets/demo/components.html) for the component gallery and text-overflow lab.

Or serve the repository locally:

```bash
python -m http.server 4173
# then open http://localhost:4173/assets/demo/index.html
```

If you use the skill inside an agent that supports `SKILL.md` folders, copy this repository into the agent's skills directory. The skill entry point is [`SKILL.md`](SKILL.md).

---

## Use it in a project

Copy the kit into your app:

```text
assets/kit/css/tokens.css
assets/kit/css/base.css
assets/kit/css/motion.css
assets/kit/css/components.css
assets/kit/js/ui.js
```

Load the styles in this order:

```html
<link rel="stylesheet" href="assets/kit/css/tokens.css" />
<link rel="stylesheet" href="assets/kit/css/base.css" />
<link rel="stylesheet" href="assets/kit/css/motion.css" />
<link rel="stylesheet" href="assets/kit/css/components.css" />
```

Minimal markup:

```html
<main class="v-page">
  <div class="v-container">
    <h1 class="v-title">Good evening</h1>
    <button class="v-button v-button--primary v-button--md" type="button">
      <span class="v-button__label">Redeem now</span>
    </button>
  </div>
</main>
```

For a sheet and a toast, include the optional helper and provide the matching data attributes:

```html
<script src="assets/kit/js/ui.js"></script>
```

```js
VermilionUI.showToast(document.querySelector('#feedback'), 'Saved', 'success');
VermilionUI.openSheet(document.querySelector('#sheet'));
```

The same classes work in React, Vue, Svelte, Astro, static HTML or a server-rendered template. Keep the class names and token names; replace only the state wiring.

---

## The design language

| Pillar | What it means in practice |
|---|---|
| **Warm** | A porcelain background (`#F7F2EC`), warm brown shadows and no pure black surfaces. |
| **Restrained** | Roughly 80% neutral, 15% vermilion, 5% gold. One focal point per screen. |
| **Glassy** | Translucent fills, a fine light border and a top highlight. At most two glass layers. |
| **Editorial** | A serif accent for quotations, tabular numbers for prices, generous whitespace. |
| **Fluid** | Press feedback, staggered entrance and sheets that rise and settle. Motion explains cause and effect. |

The signature motif is chosen once per screen: a **vermilion seal**, a **gilded arc**, a **light ribbon** or **editorial whitespace**. Do not repeat every motif on every card.

Full art direction: [English](docs/en/01-art-direction.md) · [中文](docs/zh/01-art-direction.md)

---

## Components

| Component | Purpose | Key capabilities |
|---|---|---|
| `v-button` | Every action | Six variants, three sizes, loading and disabled states, single-line ellipsis, two-line wrap, optional haptic bridge |
| `v-card` | Information container | Glass, solid and ink surfaces; two-line title clamp; badge; pressable state |
| `v-chip` | Filters and tags | Selected state, red/gold tones, close control, no shrink inside horizontal scrollers |
| `v-sheet` | Confirmation and selection | Mask, close control, safe-area footer, enter/exit animation, scroll lock |
| `v-navbar` | Page header | Sticky layout, safe-area inset, ellipsis title, back control |
| `v-seal` | Memorable brand mark | Red, gold and ink tones; three sizes; subtle rotation |
| `v-skeleton` | Loading state | Avatar and rows, staggered shimmer, optional static mode |
| `v-feedback` | Lightweight notice | Success, error and info; auto-dismiss; ARIA live region |
| `v-field` | Form input | Label, counter, error, clear action, focus ring, no fixed height |

Component reference: [English](docs/en/03-components.md) · [中文](docs/zh/03-components.md)

---

## Documentation

| Topic | English | 中文 |
|---|---|---|
| Art direction, motifs, composition | [01](docs/en/01-art-direction.md) | [01](docs/zh/01-art-direction.md) |
| Tokens, palette, type, radius, shadows | [02](docs/en/02-design-tokens.md) | [02](docs/zh/02-design-tokens.md) |
| Components and markup patterns | [03](docs/en/03-components.md) | [03](docs/zh/03-components.md) |
| Motion recipes and performance | [04](docs/en/04-motion.md) | [04](docs/zh/04-motion.md) |
| Text safety and overflow testing | [05](docs/en/05-text-safety.md) | [05](docs/zh/05-text-safety.md) |
| Page recipes and section order | [06](docs/en/06-page-recipes.md) | [06](docs/zh/06-page-recipes.md) |
| Quality gate and definition of done | [07](docs/en/07-quality-gate.md) | [07](docs/zh/07-quality-gate.md) |
| Integration, accessibility and i18n | [08](docs/en/08-integration-accessibility.md) | [08](docs/zh/08-integration-accessibility.md) |
| FAQ and troubleshooting | [09](docs/en/09-faq.md) | [09](docs/zh/09-faq.md) |

Skill instructions: [SKILL.md](SKILL.md) · Kit guide: [assets/kit/README.md](assets/kit/README.md)

---

## Quality

Run the zero-dependency validator:

```bash
node scripts/validate.mjs
```

It checks JSON/JS syntax, HTML structure, CSS brace balance, button sizing rules, link targets, bilingual document pairs and the absence of incomplete placeholders. A clean run prints `0 errors / 0 warnings`.

The demo has been exercised with a headless browser at a 390×844 mobile viewport: sheet open/close, quantity change, confirmation, toast, statistic update and replay motion. See [`docs/en/07-quality-gate.md`](docs/en/07-quality-gate.md) for the manual checklist and definition of done.

---

## Accessibility and browser support

- Semantic `button`, `nav`, `main`, `section` and `dialog`-style roles.
- Visible `:focus-visible` rings and keyboard handling for custom pressable blocks.
- Contrast targets: 4.5:1 for body text, 3:1 for large text; gold always pairs with dark text.
- `prefers-reduced-motion` disables non-essential animation and hover transforms.
- `env(safe-area-inset-*)` support for mobile notches and home indicators.
- Modern evergreen browsers: Chrome/Edge 100+, Firefox 100+, Safari 15.4+. `backdrop-filter` is treated as progressive enhancement.
- No remote fonts, images or trackers in the kit.

---

## Repository layout

```text
.
├─ SKILL.md                 # bilingual skill entry point
├─ README.md                # bilingual landing page
├─ README.zh-CN.md          # full Chinese README
├─ README.en.md             # full English README
├─ index.html               # static landing page
├─ .nojekyll                # static hosting: no template processing
├─ assets/
│  ├─ kit/                  # CSS tokens, base, motion, components, helper JS
│  └─ demo/                 # Chinese/English showcase, gallery, screenshots
├─ docs/
│  ├─ zh/                   # Chinese playbooks
│  └─ en/                   # English playbooks
├─ scripts/validate.mjs     # zero-dependency repository validator
└─ .github/                 # CI, issue templates, pull-request template
```

---

## Contributing, security and license

- Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.
- Report vulnerabilities privately as described in [SECURITY.md](SECURITY.md).
- Community expectations: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
- License: [MIT](LICENSE). You may use, modify and redistribute the kit and documentation with attribution.

Built with care for teams who believe an interface can be both useful and beautiful.
