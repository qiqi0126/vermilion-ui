# Vermilion UI · 朱砂鎏金高定界面工坊

**中英双语 · 面向 Web 与移动端应用的高定界面设计 / 实现技能**  
**Bilingual · a design-engineering skill for premium web and mobile interfaces**

[中文完整说明](README.zh-CN.md) · [Full English guide](README.en.md) · [技能入口 / Skill entry](SKILL.md)

**在线预览 / Live demo**：<https://qiqi0126.github.io/vermilion-ui/>

![Vermilion UI 会员页演示 / membership demo](assets/demo/showcase.png)

---

## 中文

Vermilion UI 把「高级感」拆成可执行的生产线：**先定审美方向，再落设计变量，用经过边界测试的组件组装，用有因果的动效制造记忆点，最后过质检门禁**。

它包含：9 个组件、4 份 CSS、1 个零依赖交互辅助脚本、中英文会员页演示、组件与文字边界质检台、9 组中英双语手册，以及一个零依赖校验器。

- **视觉身份**：温润宣纸底 + 朱砂红 + 鎏金 + 玻璃 + 编辑感字体；红色负责行动，金色负责奖励。
- **文字安全**：按钮只用 `min-height`，label 必须 `min-width:0`，长文案支持两行折行；附带 140px 最窄容器测试。
- **动效**：按压、错峰入场、浮层进退场、骨架扫光；只动 `transform/opacity`，支持减弱动效。
- **状态齐全**：加载、空态、错误、禁用、防双击、安全区、键盘焦点、ARIA 实时区域。
- **零依赖**：纯 CSS + 原生 JS 辅助；无需构建，不加载远程资源。
- **双语**：每篇文档都有中文与英文版本。

**立即体验**：打开 [`assets/demo/index.html`](assets/demo/index.html)（中文）或 [`assets/demo/index.en.html`](assets/demo/index.en.html)（英文）；组件画廊见 [`assets/demo/components.html`](assets/demo/components.html)。

```bash
node scripts/validate.mjs
```

---

## English

Vermilion UI turns "premium" into a repeatable production line: **choose an art direction → set tokens → assemble tested components → add purposeful motion → pass the quality gate**.

It ships with nine components, four CSS files, one dependency-free interaction helper, Chinese and English membership demos, a component and text-overflow lab, nine bilingual playbooks and a zero-dependency validator.

- **Visual identity**: warm porcelain, vermilion red, gilded gold, translucent glass and editorial type. Red drives action; gold marks reward.
- **Text safety**: buttons use `min-height`, never a fixed height; labels use `min-width:0`; a two-line wrap mode handles long and translated copy. A 140px stress test is included.
- **Motion**: press feedback, staggered entrance, sheet transitions and skeleton shimmer. Only `transform` and `opacity` are animated; reduced motion is supported.
- **Complete states**: loading, empty, error, disabled, double-submit protection, safe areas, keyboard focus and ARIA live regions.
- **Zero dependencies**: plain CSS plus a small native-JS helper. No build step, no remote assets.
- **Bilingual**: every guide has a Chinese and an English version.

**Try it now**: open [`assets/demo/index.html`](assets/demo/index.html) (Chinese), [`assets/demo/index.en.html`](assets/demo/index.en.html) (English) or [`assets/demo/components.html`](assets/demo/components.html) (component gallery).

```bash
node scripts/validate.mjs
```

---

## 快速接入 / Quick start

```html
<link rel="stylesheet" href="assets/kit/css/tokens.css" />
<link rel="stylesheet" href="assets/kit/css/base.css" />
<link rel="stylesheet" href="assets/kit/css/motion.css" />
<link rel="stylesheet" href="assets/kit/css/components.css" />

<main class="v-page">
  <div class="v-container">
    <h1 class="v-title">晚上好 / Good evening</h1>
    <button class="v-button v-button--primary v-button--md" type="button">
      <span class="v-button__label">立即兑换 / Redeem now</span>
    </button>
  </div>
</main>

<script src="assets/kit/js/ui.js"></script>
```

Docs: [中文](docs/zh/01-art-direction.md) · [English](docs/en/01-art-direction.md) · [All guides](#文档与指南--documentation)

---

## 文档与指南 / Documentation

| 主题 / Topic | 中文 | English |
|---|---|---|
| 审美方向、母题、版式 / Art direction | [01](docs/zh/01-art-direction.md) | [01](docs/en/01-art-direction.md) |
| 设计变量 / Design tokens | [02](docs/zh/02-design-tokens.md) | [02](docs/en/02-design-tokens.md) |
| 组件 / Components | [03](docs/zh/03-components.md) | [03](docs/en/03-components.md) |
| 动效 / Motion | [04](docs/zh/04-motion.md) | [04](docs/en/04-motion.md) |
| 文字安全 / Text safety | [05](docs/zh/05-text-safety.md) | [05](docs/en/05-text-safety.md) |
| 页面配方 / Page recipes | [06](docs/zh/06-page-recipes.md) | [06](docs/en/06-page-recipes.md) |
| 质检门禁 / Quality gate | [07](docs/zh/07-quality-gate.md) | [07](docs/en/07-quality-gate.md) |
| 接入、无障碍、国际化 / Integration and accessibility | [08](docs/zh/08-integration-accessibility.md) | [08](docs/en/08-integration-accessibility.md) |
| 常见问题 / FAQ | [09](docs/zh/09-faq.md) | [09](docs/en/09-faq.md) |

[贡献指南 / Contributing](CONTRIBUTING.md) · [安全策略 / Security](SECURITY.md) · [行为准则 / Code of Conduct](CODE_OF_CONDUCT.md) · [MIT License](LICENSE)
