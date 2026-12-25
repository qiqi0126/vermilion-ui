# 朱砂鎏金高定界面工坊 · Vermilion UI

<p align="center">
  <img src="https://cdn.jsdelivr.net/gh/qiqi0126/vermilion-ui@main/assets/icon.png" alt="Vermilion UI icon" width="180" height="180">
</p>

<p align="center">
  <strong>温润宣纸、朱砂红、鎏金与玻璃质感 —— 一套把「高级感」拆成生产线的中英双语界面设计与实现技能。</strong><br>
  <strong>Warm porcelain, vermilion red, gilded gold and glass — a bilingual design-engineering skill that turns “premium” into a repeatable production line.</strong>
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-2563EB.svg"></a>
  <a href="CHANGELOG.md"><img alt="Design Skill v1.0.0" src="https://img.shields.io/badge/design%20skill-v1.0.0-7C3AED.svg"></a>
  <a href="docs/en/08-integration-accessibility.md"><img alt="Platform" src="https://img.shields.io/badge/platform-Web%20%2F%20Mobile-0078D6.svg"></a>
  <a href="assets/kit/README.md"><img alt="Runtime" src="https://img.shields.io/badge/runtime-CSS%20%2B%20Vanilla%20JS-5391FE.svg"></a>
  <a href="assets/kit/README.md"><img alt="Stack" src="https://img.shields.io/badge/stack-zero%20dependencies-512BD4.svg"></a>
  <a href="#文档索引"><img alt="Docs" src="https://img.shields.io/badge/docs-bilingual%20%E4%B8%AD%2FEN-10B981.svg"></a>
</p>

<p align="center">
  <a href="#简体中文">简体中文</a> · <a href="#english">English</a> · <a href="https://qiqi0126.github.io/vermilion-ui/">在线预览 Live Demo</a> · <a href="SKILL.md">技能入口 SKILL.md</a>
</p>

---

## 简体中文

### 项目简介

**朱砂鎏金高定界面工坊（Vermilion UI）** 是一套中英双语的**界面设计与实现技能（Design Engineering Skill）**：用朱砂红、鎏金、暖宣纸底与半透明玻璃质感，构建有秩序、有动效、有记忆点的 Web 与移动端界面。它不只是一组组件，而是一条可重复的视觉生产线：**先定审美方向，再落设计变量，用经过边界测试的组件组装，用有因果的动效制造记忆点，最后过质检门禁**。

- **技能 + 套件双形态**：`SKILL.md` 告诉智能体「为什么这样设计、按什么流程做、怎样验收」；`assets/kit/` 提供「怎样稳定实现」的零依赖 CSS 与原生 JS 套件。
- **九个组件、四份 CSS、一个辅助脚本**：按钮、卡片、胶囊、浮层、导航栏、朱砂印、骨架屏、轻提示、表单输入；`tokens.css` / `base.css` / `motion.css` / `components.css` 与可选的 `ui.js`。
- **可直接体验的演示**：中英文会员页、组件画廊、140px 最窄容器文字边界质检台，以及持续部署的在线预览。
- **九组中英双语手册**：审美方向、设计变量、组件、动效、文字安全、页面配方、质检门禁、接入与无障碍、常见问题。
- **硬合同防溢出**：按钮只用 `min-height` 不写固定高度，label 必须有 `min-width: 0`，长文案与译文走两行折行模式，并附 140px 压力测试。
- **默认双语、默认无障碍、默认零依赖**：每篇指南与示例都有中文与英文版本；支持键盘焦点、ARIA 实时区域与减弱动效；不加载远程字体、图片、构建工具或跟踪脚本。

> 版本：**1.0.0** · 许可证：**MIT** · 技术栈：**纯 CSS + 原生 JS（无构建、零运行时依赖）** · 在线预览：<https://qiqi0126.github.io/vermilion-ui/>

### 核心特性

| 能力 | 说明 |
| --- | --- |
| **视觉身份** | 温润宣纸底 `#F7F2EC`、朱砂红、鎏金、半透明玻璃与编辑感字体；约 80% 中性色、15% 朱砂、5% 鎏金，一屏一个焦点；红色负责行动，金色负责奖励。 |
| **设计变量（tokens）** | 颜色、字号、行高、间距、圆角、阴影、时长与缓动全部来自 `tokens.css`；所有组件只消费 token，不做随机配色。 |
| **九个组件** | `v-button`（六变体、三尺寸、loading / disabled、单行省略 / 两行折行）、`v-card`（玻璃 / 实色 / 墨色、标题截断、徽标）、`v-chip`（选中态、红金语气、关闭）、`v-sheet`（遮罩、安全区、进出场、滚动锁）、`v-navbar`、`v-seal`、`v-skeleton`、`v-feedback`、`v-field`。 |
| **文字安全硬合同** | 按钮只用 `min-height`；label 必须 `min-width: 0`；原生按钮 padding 清零；长文案与译文支持两行折行；附带 140px 最窄容器测试，防止中文 / 英文 / 长单词撑破布局。 |
| **有因果的动效** | 按压回弹、错峰入场、浮层进退场、骨架扫光；只动画 `transform` 与 `opacity`；完整支持 `prefers-reduced-motion` 降级。 |
| **完整状态** | 加载、空态、错误、禁用、防双击、安全区、键盘焦点与 ARIA 实时区域从一开始就写进规范，而不是事后补丁。 |
| **无障碍内建** | 语义化 `button` / `nav` / `main` / `section` 与对话框角色；可见 `:focus-visible` 焦点环；正文 4.5:1、大字 3:1 对比度目标；金色始终配深色文字。 |
| **零运行时依赖** | 纯 CSS 加一个可选的原生 JS 辅助文件 `ui.js`（`showToast` / `openSheet` / `closeSheet` / `replay`）；无需构建，可直接拷进任意项目。 |
| **框架无关** | 同一套类名与 token 可用于 React、Vue、Svelte、Astro、静态 HTML 或服务端模板；保留类名与 token 名，只替换状态绑定。 |
| **多端演示与质检台** | 中文会员页 `assets/demo/index.html`、英文会员页 `index.en.html`、组件画廊 `components.html`，含 140px 文字边界压力测试与完整浮层 / 轻提示交互。 |
| **中英双语手册** | 9 组中文 + 英文指南，覆盖从审美方向到 FAQ 的完整流程；`SKILL.md` 为双语技能入口；另有完整中文说明 `README.zh-CN.md` 与完整英文说明 `README.en.md`。 |
| **零依赖校验器与 CI** | `scripts/validate.mjs` 检查 JSON / JS 语法、HTML 结构、CSS 花括号、按钮尺寸规则、链接目标、双语文档配对与未完成占位符；GitHub Actions 与 Pages 自动运行。 |

### 实测验证摘要

在本地运行零依赖校验器：

```text
Scanned 57 files: 0 errors / 0 warnings
PASS · structure clean. Visual acceptance is still required.
```

- **结构校验**：57 个文件全部通过，**0 errors / 0 warnings**；覆盖 HTML 结构、CSS 花括号、JSON / JS 语法、按钮固定高度禁令、文本安全规则、内部链接目标、双语文档配对与未完成占位符。
- **演示流程**：仓库发布记录显示，演示已在 390×844 移动端视口下用无头浏览器验证浮层开关、数量变化、确认、轻提示、数据更新与动效重播（见 [CHANGELOG.md](CHANGELOG.md)）。
- **CI 与部署**：GitHub Actions 的 `Validate / 校验` 工作流与 GitHub Pages 部署在最近一次推送后均为 **success**；在线预览 <https://qiqi0126.github.io/vermilion-ui/> 可直接访问。
- **诚实边界**：校验器只证明结构与静态合同正确，**不替代人工视觉验收**；校验器自身也会提示 `Visual acceptance is still required.`。

### 系统要求 / Requirements

- **运行 / 预览演示**：现代常青浏览器——Chrome / Edge 100+、Firefox 100+、Safari 15.4+；`backdrop-filter` 作为渐进增强，不支持时自动降级
- **使用套件**：任意可输出 HTML / CSS 的项目；React、Vue、Svelte、Astro、静态 HTML 或服务端模板均可，无需构建步骤
- **运行校验器**：Node.js 20 及以上（`package.json` 的 `engines` 要求 `node >= 20`），无需 `npm install`
- **本地静态服务器（可选）**：任意静态服务器，例如 `python -m http.server 4173`
- **在智能体中使用**：支持读取 `SKILL.md` 的代理运行时；把整个仓库放入其技能目录即可
- **无需网络**：套件与演示不加载远程字体、图片或跟踪脚本；在线预览仅用于方便查看

> 套件面向现代常青浏览器；不支持 IE。没有构建步骤，也没有运行时 npm 依赖。

### 安装与启用

#### 方式 A：直接体验（无需安装）

1. 打开在线预览：<https://qiqi0126.github.io/vermilion-ui/>。
2. 或直接打开 [`assets/demo/index.html`](assets/demo/index.html)（中文会员页）、[`assets/demo/index.en.html`](assets/demo/index.en.html)（英文会员页）与 [`assets/demo/components.html`](assets/demo/components.html)（组件画廊与文字边界质检台）。
3. 也可以本地启动静态服务器：

```bash
python -m http.server 4173
# 然后打开 http://localhost:4173/assets/demo/index.html
```

#### 方式 B：把套件接入你的项目

把以下 5 个文件复制到应用中，并按顺序加载四份 CSS：

```text
assets/kit/css/tokens.css
assets/kit/css/base.css
assets/kit/css/motion.css
assets/kit/css/components.css
assets/kit/js/ui.js
```

```html
<link rel="stylesheet" href="assets/kit/css/tokens.css" />
<link rel="stylesheet" href="assets/kit/css/base.css" />
<link rel="stylesheet" href="assets/kit/css/motion.css" />
<link rel="stylesheet" href="assets/kit/css/components.css" />
<script src="assets/kit/js/ui.js"></script>
```

#### 方式 C：作为智能体技能启用

把整个仓库复制到支持 `SKILL.md` 的代理技能目录（例如本机智能体的 `skills/vermilion-ui`），技能入口为 [`SKILL.md`](SKILL.md)。它包含审美方向、工作流、文字合同、动效规则、审美门禁与交付格式，代理会在设计或实现界面时按规范执行。

#### 方式 D：从源码克隆

```bash
git clone https://github.com/qiqi0126/vermilion-ui.git
cd vermilion-ui
node scripts/validate.mjs
```

### 快速开始

最小可用页面（复制即可运行，无需构建）：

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

需要浮层与轻提示时，给元素加上约定的 `data-*` 属性并调用可选辅助 API：

```js
VermilionUI.showToast(document.querySelector('#feedback'), '保存成功', 'success');
VermilionUI.openSheet(document.querySelector('#sheet'));
VermilionUI.closeSheet(document.querySelector('#sheet'));
VermilionUI.replay(document.querySelector('#card'));
```

- 颜色、字号、圆角、阴影与动效参数统一改 `assets/kit/css/tokens.css`，不要在组件里写魔法数。
- 按钮不要覆盖 `height`，需要更紧凑时使用尺寸类 `v-button--sm` / `v-button--md` / `v-button--lg`。
- 长文案或英文译文给 label 增加两行折行模式，并在 140px 最窄容器下验证。
- 完整组件标记与页面配方见 [docs/zh/03-components.md](docs/zh/03-components.md) 与 [docs/zh/06-page-recipes.md](docs/zh/06-page-recipes.md)。

### 命令速览

本项目不是命令行工具；唯一的仓库脚本是零依赖校验器，其余都是静态入口：

| 分类 | 命令 / 入口 | 作用 |
| --- | --- | --- |
| 校验 | `node scripts/validate.mjs` 或 `npm run validate` | 运行全套结构与静态合同校验（57 个文件，0 errors / 0 warnings） |
| 本地预览 | `python -m http.server 4173` | 启动本地静态服务器查看演示与组件画廊 |
| 演示 | `assets/demo/index.html` / `index.en.html` | 中文 / 英文会员页演示 |
| 演示 | `assets/demo/components.html` | 组件画廊与 140px 文字边界质检台 |
| 套件 | `assets/kit/css/*.css`、`assets/kit/js/ui.js` | 4 份 CSS + 1 个可选交互辅助脚本 |
| 技能入口 | `SKILL.md` | 供支持 `SKILL.md` 的代理加载的设计与实现规范 |
| 手册 | `docs/zh/`、`docs/en/` | 9 组中英双语指南 |
| 在线预览 | <https://qiqi0126.github.io/vermilion-ui/> | GitHub Pages 持续部署的静态导航页 |
| 自动化 | `.github/workflows/validate.yml` | push / PR 运行校验器并部署 Pages |

### 架构总览

```text
┌──────────────────────────────────────────────────────────┐
│  SKILL.md                                                │  ← 审美方向、工作流、文字合同、动效规则、审美门禁
├──────────────────────────────────────────────────────────┤
│  assets/kit/css/tokens.css                               │  ← 颜色 / 字号 / 圆角 / 间距 / 阴影 / 动效变量
│  assets/kit/css/base.css · motion.css · components.css   │  ← 基础类 / 关键帧 / 9 个组件
│  assets/kit/js/ui.js                                     │  ← 可选交互辅助：toast / sheet / replay
├──────────────────────────────────────────────────────────┤
│  assets/demo/                                            │  ← 中英会员页、组件画廊、140px 压力测试、截图
├──────────────────────────────────────────────────────────┤
│  docs/zh/（9 篇）  ⇄  docs/en/（9 篇）                    │  ← 双语操作手册
├──────────────────────────────────────────────────────────┤
│  scripts/validate.mjs  ·  .github/workflows/validate.yml │  ← 校验器与 CI / Pages
└──────────────────────────────────────────────────────────┘
```

- **`tokens.css`**：唯一的设计变量来源，改一处即可全局换肤 / 调密度 / 调动效时长。
- **`base.css`**：`.v-page`、`.v-container`、`.v-glass` 与排版工具类，定义页面留白与容器节奏。
- **`motion.css`**：关键帧、`.v-rise` / `.v-sheen` / `.v-breathe` 等动效类与 `prefers-reduced-motion` 降级。
- **`components.css`**：9 个组件的全部结构与状态样式；按钮尺寸规则与文字安全合同都固化在这里。
- **`ui.js`**：零依赖 IIFE，挂载全局 `VermilionUI`；只是静态 HTML 的可选糖，React / Vue / Svelte 中保留类名、用框架状态实现同样交互即可。
- 套件文件与加载顺序详见 [assets/kit/README.md](assets/kit/README.md)；动效配方见 [docs/zh/04-motion.md](docs/zh/04-motion.md)；接入与无障碍见 [docs/zh/08-integration-accessibility.md](docs/zh/08-integration-accessibility.md)。

### 安全与可靠性

- **纯本地、无网络请求**：套件不加载远程字体、图片、脚本或跟踪像素，不发起任何遥测或分析请求；可直接离线运行。
- **无构建供应链**：没有 npm 运行时依赖、没有打包器、没有 postinstall 脚本；复制 5 个文件即可使用，降低供应链风险。
- **文字安全合同**：按钮只用 `min-height`；label 使用 `min-width: 0`；原生按钮 padding 清零；长文案和译文必须通过两行折行模式与 140px 容器测试。
- **安全的状态反馈**：浮层打开时锁定页面滚动，关闭后恢复；轻提示通过 `textContent` 写入文本，只对内置图标常量使用固定标记；防双击与禁用态内建。
- **无障碍与动效安全**：可见焦点环、ARIA 实时区域、语义化标签、对比度目标与 `prefers-reduced-motion` 降级全部包含；安全区适配使用 `env(safe-area-inset-*)`。
- **结构门禁**：`scripts/validate.mjs` 在每次本地校验和 CI 中检查 HTML 结构、CSS 花括号、按钮尺寸规则、链接目标、双语配对与未完成占位符，当前 57 个文件 0 errors / 0 warnings。
- **边界说明**：校验器通过不代表页面在真实设备上的视觉与可用性自动合格，仍需按 [质检门禁](docs/zh/07-quality-gate.md) 完成视觉与交互验收。
- **漏洞报告**：安全模型与私密报告方式见 [SECURITY.md](SECURITY.md)。

### 目录结构

```text
vermilion-ui/
├── SKILL.md                     # 双语技能入口（审美方向、工作流、文字合同、动效规则、门禁）
├── README.md                    # 本文件（中英双语总览）
├── README.zh-CN.md              # 完整中文说明
├── README.en.md                 # 完整英文说明
├── index.html                   # GitHub Pages 静态导航页
├── LICENSE                      # MIT 许可证（附中文参考译文）
├── CHANGELOG.md                 # 更新日志（中英双语）
├── CONTRIBUTING.md              # 贡献指南（中英双语）
├── SECURITY.md                  # 安全策略（中英双语）
├── CODE_OF_CONDUCT.md           # 行为准则（中英双语）
├── package.json                 # 元数据与 validate 脚本（engines: node >= 20）
├── assets/
│   ├── icon.png                 # 512×512 品牌图标
│   ├── favicon.svg              # 站点图标
│   ├── kit/                     # 零依赖套件
│   │   ├── css/                 # tokens.css / base.css / motion.css / components.css
│   │   ├── js/ui.js             # 可选交互辅助（showToast / openSheet / closeSheet / replay）
│   │   └── README.md            # 套件文件、加载顺序与最小页面
│   └── demo/                    # 中英文会员页、组件画廊、演示资源与截图
├── docs/
│   ├── zh/                      # 9 篇中文手册
│   └── en/                      # 9 篇英文手册（结构镜像）
├── scripts/validate.mjs         # 零依赖仓库校验器
└── .github/
    ├── ISSUE_TEMPLATE/          # bug_report.yml / feature_request.yml
    ├── PULL_REQUEST_TEMPLATE.md
    └── workflows/validate.yml   # CI 校验与 Pages 部署
```

### 文档索引

| 文档 | 内容 | 语言 |
| --- | --- | --- |
| [SKILL.md](SKILL.md) | 技能入口：审美方向、工作流、文字合同、动效规则、审美门禁与交付格式 | 中英双语 |
| [README.zh-CN.md](README.zh-CN.md) | 完整中文落地页：设计语言、组件、接入、质量与无障碍 | 中文 |
| [README.en.md](README.en.md) | 完整英文落地页：design language, components, integration, quality and accessibility | English |
| [docs/zh/01-art-direction.md](docs/zh/01-art-direction.md) · [English](docs/en/01-art-direction.md) | 审美方向、母题、版式与视觉决策 | 中英双语 |
| [docs/zh/02-design-tokens.md](docs/zh/02-design-tokens.md) · [English](docs/en/02-design-tokens.md) | 设计变量、色板、字号、圆角、阴影与间距 | 中英双语 |
| [docs/zh/03-components.md](docs/zh/03-components.md) · [English](docs/en/03-components.md) | 九个组件的标记模式、变体与状态 | 中英双语 |
| [docs/zh/04-motion.md](docs/zh/04-motion.md) · [English](docs/en/04-motion.md) | 动效配方、职责、性能与减弱动效 | 中英双语 |
| [docs/zh/05-text-safety.md](docs/zh/05-text-safety.md) · [English](docs/en/05-text-safety.md) | 文字安全合同与 140px 溢出测试 | 中英双语 |
| [docs/zh/06-page-recipes.md](docs/zh/06-page-recipes.md) · [English](docs/en/06-page-recipes.md) | 页面配方、区块顺序与组合模式 | 中英双语 |
| [docs/zh/07-quality-gate.md](docs/zh/07-quality-gate.md) · [English](docs/en/07-quality-gate.md) | 质检门禁、完成定义与人工验收清单 | 中英双语 |
| [docs/zh/08-integration-accessibility.md](docs/zh/08-integration-accessibility.md) · [English](docs/en/08-integration-accessibility.md) | 框架接入、无障碍、国际化与浏览器支持 | 中英双语 |
| [docs/zh/09-faq.md](docs/zh/09-faq.md) · [English](docs/en/09-faq.md) | 常见问题与排障 | 中英双语 |
| [assets/kit/README.md](assets/kit/README.md) | 套件文件、加载顺序与最小页面 | 中英双语 |
| [assets/demo/README.md](assets/demo/README.md) | 演示页面与截图说明 | 中英双语 |
| [CHANGELOG.md](CHANGELOG.md) | 版本记录与质量记录 | 中英双语 |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献流程与代码规范 | 中英双语 |
| [SECURITY.md](SECURITY.md) | 安全策略与漏洞报告 | 中英双语 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 | 中英双语 |

### 开发与测试

```bash
# 结构校验（Node.js >= 20，无需 npm install）
node scripts/validate.mjs
npm run validate

# 本地预览
python -m http.server 4173
# 打开 http://localhost:4173/assets/demo/index.html
# 打开 http://localhost:4173/assets/demo/index.en.html
# 打开 http://localhost:4173/assets/demo/components.html
```

- **校验器检查项**：JSON / JS 语法、HTML 结构、CSS 花括号、按钮尺寸规则（禁止固定高度）、文字安全规则、链接目标存在性、中英文档配对、未完成占位符与仓库结构。
- **CI**：`.github/workflows/validate.yml` 在 push / PR 时运行 `node scripts/validate.mjs`；同一工作流负责 GitHub Pages 部署（当前 `Validate / 校验` 与 `pages build and deployment` 均为 success）。
- **修改约定**：改设计变量优先改 `assets/kit/css/tokens.css`；新增组件必须同时更新组件文档（中文 + 英文）与演示画廊；提交前运行校验器并完成视觉验收。
- **版本同步**：修改版本时同步 `package.json`、`CHANGELOG.md` 与 README / Release 说明。

### 已知限制与注意事项

- **校验器不是视觉验收**：`validate.mjs` 只验证结构与静态合同，通过后仍须按质检门禁在真实浏览器和移动端视口做视觉、文案与交互验收。
- **浏览器范围**：面向现代常青浏览器（Chrome / Edge 100+、Firefox 100+、Safari 15.4+）；不支持 IE；`backdrop-filter` 在旧浏览器上会退化为无模糊背景。
- **不是即插即用的框架组件库**：套件提供 CSS 类与原生 JS 辅助，React / Vue / Svelte 等框架需要保留类名并按框架方式管理状态，不提供框架专属封装或 npm 包。
- **不含远程资源**：为了可离线与隐私，默认不加载远程字体和图片；如果项目需要品牌字体，请自行按许可引入并更新文字安全测试。
- **对比度与无障碍目标是工程目标**：已内置语义标签、焦点环、ARIA 实时区域和减弱动效，但具体产品的无障碍合规仍需结合真实内容、品牌色与目标标准（如 WCAG）单独审计。
- **没有构建与压缩管线**：文件保持可读源码形态；生产环境请按自己项目的构建流程压缩、指纹化与缓存。
- **演示只是范例**：会员页与画廊用于展示组件组合和边界测试，不代表完整业务逻辑，也不包含真实支付或后端。
- **不提供法律或品牌授权**：视觉风格与示例文案可自由改造，但请勿使用未经授权的第三方商标、字体、图片或品牌元素。

### 贡献与反馈

欢迎提交 Issue 与 Pull Request。提交前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md) 与 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)，保持中文和英文文档同步，并确保 `node scripts/validate.mjs` 通过；涉及视觉改动时附上修改前后的截图或视口说明。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告，不要为敏感细节开公开 Issue。

### 许可证

本项目采用 [MIT License](LICENSE) 开源（`LICENSE` 内含中文参考译文，以英文原文为准）。Copyright © 2026 qiqi0126。

### 免责声明

本项目提供 CSS 样式、少量原生 JavaScript 辅助、设计指南与示例页面，均按「原样」提供，不附带任何明示或暗示的保证。使用者应自行确认套件、配色、字体、图片、文案与页面实现是否符合自己项目的浏览器兼容、无障碍、品牌授权、隐私与法律合规要求，并对上线后的视觉效果、可访问性与业务结果负责。作者不对因使用本项目导致的界面缺陷、可访问性投诉、数据丢失、第三方权利纠纷或任何其他损失承担责任。

---

## English

### Overview

**Vermilion UI (朱砂鎏金高定界面工坊)** is a bilingual **design-engineering skill** for building premium web and mobile interfaces with vermilion red, gilded gold, warm porcelain surfaces and translucent glass. It is more than a component set: it is a repeatable visual production line — **choose an art direction → set tokens → assemble tested components → add purposeful motion → pass the quality gate**.

- **Skill + kit in one repository**: `SKILL.md` tells an agent *why* to design this way, which workflow to follow and how to accept the result; `assets/kit/` provides the dependency-free CSS and native-JS kit for *how* to implement it consistently.
- **Nine components, four CSS files, one helper**: button, card, chip, sheet, navbar, seal, skeleton, feedback and field; `tokens.css` / `base.css` / `motion.css` / `components.css` plus optional `ui.js`.
- **Demos you can open immediately**: Chinese and English membership pages, a component gallery and a 140px text-overflow lab, plus a continuously deployed live preview.
- **Nine bilingual playbooks**: art direction, design tokens, components, motion, text safety, page recipes, quality gate, integration and accessibility, and FAQ.
- **Hard text-safety contract**: buttons use `min-height` and never a fixed height; labels use `min-width: 0`; long and translated copy has a two-line wrap mode; a 140px stress test is included.
- **Bilingual, accessible and dependency-free by default**: every guide and demo has Chinese and English editions; keyboard focus, ARIA live regions and reduced motion are built in; no remote fonts, images, build tools or trackers.

> Version: **1.0.0** · License: **MIT** · Stack: **plain CSS + vanilla JS (no build, zero runtime dependencies)** · Live demo: <https://qiqi0126.github.io/vermilion-ui/>

### Key Features

| Capability | Details |
| --- | --- |
| **Visual identity** | Warm porcelain `#F7F2EC`, vermilion red, gilded gold, translucent glass and editorial type; roughly 80% neutrals, 15% vermilion and 5% gold, with one focal point per screen — red drives action, gold marks reward. |
| **Design tokens** | Colors, type scale, line heights, spacing, radii, shadows, durations and easing all live in `tokens.css`; components consume tokens only, never random colors. |
| **Nine components** | `v-button` (six variants, three sizes, loading / disabled, single-line ellipsis / two-line wrap), `v-card` (glass / solid / ink, title truncation, badge), `v-chip` (selected state, red/gold tones, dismiss), `v-sheet` (scrim, safe area, enter/exit, scroll lock), `v-navbar`, `v-seal`, `v-skeleton`, `v-feedback`, `v-field`. |
| **Hard text-safety contract** | Buttons use `min-height` only; labels use `min-width: 0`; native button padding is reset; long and translated copy supports a two-line wrap mode; a 140px narrowest-container test catches Chinese / English / long-word overflow. |
| **Purposeful motion** | Press feedback, staggered entrance, sheet transitions and skeleton shimmer; only `transform` and `opacity` are animated; full `prefers-reduced-motion` fallback. |
| **Complete states** | Loading, empty, error, disabled, double-submit protection, safe areas, keyboard focus and ARIA live regions are part of the spec from day one, not afterthoughts. |
| **Accessibility built in** | Semantic `button` / `nav` / `main` / `section` and dialog roles; visible `:focus-visible` rings; contrast targets of 4.5:1 for body text and 3:1 for large text; gold always pairs with dark text. |
| **Zero runtime dependencies** | Plain CSS plus one optional native-JS helper `ui.js` (`showToast` / `openSheet` / `closeSheet` / `replay`); no build step, copy straight into any project. |
| **Framework-agnostic** | The same class names and tokens work in React, Vue, Svelte, Astro, static HTML or server templates; keep classes and token names, replace only state bindings. |
| **Multi-surface demos and lab** | Chinese membership page `assets/demo/index.html`, English page `index.en.html`, component gallery `components.html`, with the 140px text-overflow stress test and full sheet / toast interactions. |
| **Bilingual playbooks** | Nine pairs of Chinese and English guides covering everything from art direction to FAQ; bilingual `SKILL.md`; full Chinese `README.zh-CN.md` and full English `README.en.md`. |
| **Zero-dependency validator and CI** | `scripts/validate.mjs` checks JSON / JS syntax, HTML structure, CSS braces, button-size rules, link targets, bilingual pairing and unfinished placeholders; GitHub Actions and Pages run automatically. |

### Verified Test Summary

Running the zero-dependency validator locally:

```text
Scanned 57 files: 0 errors / 0 warnings
PASS · structure clean. Visual acceptance is still required.
```

- **Structural validation**: all 57 files pass with **0 errors / 0 warnings**, covering HTML structure, CSS braces, JSON / JS syntax, the fixed-height button ban, text-safety rules, internal link targets, bilingual pairing and unfinished placeholders.
- **Demo flow**: the release record states that the demo was exercised at a 390×844 mobile viewport with a headless browser — open sheet, change quantity, confirm, toast, metric update and motion replay (see [CHANGELOG.md](CHANGELOG.md)).
- **CI and deployment**: the GitHub Actions `Validate / 校验` workflow and GitHub Pages deployment both completed with **success** on the latest push; the live preview at <https://qiqi0126.github.io/vermilion-ui/> is reachable.
- **Honest boundary**: the validator proves structure and static contracts only — it does **not** replace human visual acceptance and prints `Visual acceptance is still required.` itself.

### 系统要求 / Requirements

- **Running / previewing demos**: modern evergreen browsers — Chrome / Edge 100+, Firefox 100+, Safari 15.4+; `backdrop-filter` is progressive enhancement with graceful fallback
- **Using the kit**: any project that outputs HTML / CSS — React, Vue, Svelte, Astro, static HTML or server templates; no build step required
- **Running the validator**: Node.js 20 or newer (`package.json` requires `node >= 20`), no `npm install` needed
- **Local static server (optional)**: any static server, e.g. `python -m http.server 4173`
- **Using it as an agent skill**: a runtime that reads `SKILL.md`; copy the whole repository into its skills directory
- **No network required**: the kit and demos load no remote fonts, images or trackers; the live preview is only for convenience

> The kit targets modern evergreen browsers; IE is not supported. There is no build step and there are no runtime npm dependencies.

### Installation

#### Option A — Try it directly (no install)

1. Open the live preview: <https://qiqi0126.github.io/vermilion-ui/>.
2. Or open [`assets/demo/index.html`](assets/demo/index.html) (Chinese membership page), [`assets/demo/index.en.html`](assets/demo/index.en.html) (English membership page) and [`assets/demo/components.html`](assets/demo/components.html) (component gallery and text-overflow lab) directly.
3. Or serve the repository locally:

```bash
python -m http.server 4173
# then open http://localhost:4173/assets/demo/index.html
```

#### Option B — Drop the kit into your project

Copy these five files into your app and load the four CSS files in order:

```text
assets/kit/css/tokens.css
assets/kit/css/base.css
assets/kit/css/motion.css
assets/kit/css/components.css
assets/kit/js/ui.js
```

```html
<link rel="stylesheet" href="assets/kit/css/tokens.css" />
<link rel="stylesheet" href="assets/kit/css/base.css" />
<link rel="stylesheet" href="assets/kit/css/motion.css" />
<link rel="stylesheet" href="assets/kit/css/components.css" />
<script src="assets/kit/js/ui.js"></script>
```

#### Option C — Enable it as an agent skill

Copy the whole repository into the skills directory of an agent runtime that reads `SKILL.md` (for example `skills/vermilion-ui`); the skill entry is [`SKILL.md`](SKILL.md). It covers art direction, workflow, text contract, motion rules, aesthetic gate and delivery format so the agent follows the spec when designing or implementing an interface.

#### Option D — Clone from source

```bash
git clone https://github.com/qiqi0126/vermilion-ui.git
cd vermilion-ui
node scripts/validate.mjs
```

### Quick Start

Minimal working page (copy and run, no build):

```html
<link rel="stylesheet" href="assets/kit/css/tokens.css" />
<link rel="stylesheet" href="assets/kit/css/base.css" />
<link rel="stylesheet" href="assets/kit/css/motion.css" />
<link rel="stylesheet" href="assets/kit/css/components.css" />

<main class="v-page">
  <div class="v-container">
    <h1 class="v-title">Good evening / 晚上好</h1>
    <button class="v-button v-button--primary v-button--md" type="button">
      <span class="v-button__label">Redeem now / 立即兑换</span>
    </button>
  </div>
</main>

<script src="assets/kit/js/ui.js"></script>
```

For sheets and toasts, add the documented `data-*` attributes and call the optional helper API:

```js
VermilionUI.showToast(document.querySelector('#feedback'), 'Saved', 'success');
VermilionUI.openSheet(document.querySelector('#sheet'));
VermilionUI.closeSheet(document.querySelector('#sheet'));
VermilionUI.replay(document.querySelector('#card'));
```

- Change colors, type, radii, shadows and motion in `assets/kit/css/tokens.css` — avoid magic numbers inside components.
- Never override `height` on buttons; use the size classes `v-button--sm` / `v-button--md` / `v-button--lg`.
- For long or translated copy, enable the two-line wrap mode and verify at the 140px narrowest container.
- Full component markup and page recipes are in [docs/en/03-components.md](docs/en/03-components.md) and [docs/en/06-page-recipes.md](docs/en/06-page-recipes.md).

### Command Overview

This project is not a CLI tool; the only repository script is the zero-dependency validator and everything else is a static entry:

| Category | Command / entry | Purpose |
| --- | --- | --- |
| Validate | `node scripts/validate.mjs` or `npm run validate` | Run the full structure and static-contract validation (57 files, 0 errors / 0 warnings) |
| Preview | `python -m http.server 4173` | Serve demos and the component gallery locally |
| Demo | `assets/demo/index.html` / `index.en.html` | Chinese / English membership page demo |
| Demo | `assets/demo/components.html` | Component gallery and 140px text-overflow lab |
| Kit | `assets/kit/css/*.css`, `assets/kit/js/ui.js` | Four CSS files + one optional interaction helper |
| Skill entry | `SKILL.md` | Design and implementation spec for agents that read `SKILL.md` |
| Playbooks | `docs/zh/`, `docs/en/` | Nine pairs of bilingual guides |
| Live preview | <https://qiqi0126.github.io/vermilion-ui/> | Static navigation page deployed via GitHub Pages |
| Automation | `.github/workflows/validate.yml` | Validator on push / PR and Pages deployment |

### Architecture Overview

```text
┌──────────────────────────────────────────────────────────┐
│  SKILL.md                                                │  ← art direction, workflow, text contract, motion, gate
├──────────────────────────────────────────────────────────┤
│  assets/kit/css/tokens.css                               │  ← color / type / radius / spacing / shadow / motion tokens
│  assets/kit/css/base.css · motion.css · components.css   │  ← base classes / keyframes / 9 components
│  assets/kit/js/ui.js                                     │  ← optional helpers: toast / sheet / replay
├──────────────────────────────────────────────────────────┤
│  assets/demo/                                            │  ← zh/en membership pages, gallery, 140px lab, screenshots
├──────────────────────────────────────────────────────────┤
│  docs/zh/ (9)  ⇄  docs/en/ (9)                           │  ← bilingual playbooks
├──────────────────────────────────────────────────────────┤
│  scripts/validate.mjs  ·  .github/workflows/validate.yml │  ← validator, CI and Pages
└──────────────────────────────────────────────────────────┘
```

- **`tokens.css`**: single source of design variables — change one place to re-theme, adjust density or retime motion globally.
- **`base.css`**: `.v-page`, `.v-container`, `.v-glass` and typographic utilities that set page rhythm and whitespace.
- **`motion.css`**: keyframes, `.v-rise` / `.v-sheen` / `.v-breathe` helpers and `prefers-reduced-motion` fallbacks.
- **`components.css`**: structure and state styles for all nine components; button-size rules and the text-safety contract are baked in.
- **`ui.js`**: zero-dependency IIFE exposing `VermilionUI`; optional sugar for static HTML — in React / Vue / Svelte keep the class names and model the same transitions with framework state.
- See [assets/kit/README.md](assets/kit/README.md) for kit files and load order, [docs/en/04-motion.md](docs/en/04-motion.md) for motion recipes, and [docs/en/08-integration-accessibility.md](docs/en/08-integration-accessibility.md) for integration and accessibility.

### Security & Reliability

- **Local-only, no network requests**: the kit loads no remote fonts, images, scripts or tracking pixels and sends no telemetry or analytics; it runs fully offline.
- **No build supply chain**: no runtime npm dependencies, no bundler, no postinstall scripts; copy five files and go, reducing supply-chain risk.
- **Text-safety contract**: buttons use `min-height`; labels use `min-width: 0`; native button padding is reset; long and translated copy must pass the two-line wrap mode and the 140px container test.
- **Safe state feedback**: opening a sheet locks page scroll and closing restores it; toast text is written with `textContent` while only fixed built-in icon constants use markup; double-submit protection and disabled states are built in.
- **Accessibility and motion safety**: visible focus rings, ARIA live regions, semantic landmarks, contrast targets and `prefers-reduced-motion` are included; safe areas use `env(safe-area-inset-*)`.
- **Structural gate**: `scripts/validate.mjs` runs locally and in CI, checking HTML structure, CSS braces, button-size rules, link targets, bilingual pairing and unfinished placeholders — currently 57 files with 0 errors / 0 warnings.
- **Boundary**: a passing validator does not mean the page is visually and functionally accepted on real devices; complete visual and interaction acceptance per the [quality gate](docs/en/07-quality-gate.md).
- **Vulnerability reporting**: see [SECURITY.md](SECURITY.md) for the security model and private reporting.

### Repository Layout

```text
vermilion-ui/
├── SKILL.md                     # Bilingual skill entry (art direction, workflow, text contract, motion, gate)
├── README.md                    # This file (bilingual overview)
├── README.zh-CN.md              # Full Chinese guide
├── README.en.md                 # Full English guide
├── index.html                   # GitHub Pages static navigation page
├── LICENSE                      # MIT License (with Chinese reference translation)
├── CHANGELOG.md                 # Changelog (bilingual)
├── CONTRIBUTING.md              # Contributing guide (bilingual)
├── SECURITY.md                  # Security policy (bilingual)
├── CODE_OF_CONDUCT.md           # Code of conduct (bilingual)
├── package.json                 # Metadata and validate script (engines: node >= 20)
├── assets/
│   ├── icon.png                 # 512×512 brand icon
│   ├── favicon.svg              # Site favicon
│   ├── kit/                     # Zero-dependency kit
│   │   ├── css/                 # tokens.css / base.css / motion.css / components.css
│   │   ├── js/ui.js             # Optional helpers (showToast / openSheet / closeSheet / replay)
│   │   └── README.md            # Kit files, load order and minimal page
│   └── demo/                    # zh/en membership pages, component gallery, assets and screenshots
├── docs/
│   ├── zh/                      # 9 Chinese guides
│   └── en/                      # 9 English guides (mirrored structure)
├── scripts/validate.mjs         # Zero-dependency repository validator
└── .github/
    ├── ISSUE_TEMPLATE/          # bug_report.yml / feature_request.yml
    ├── PULL_REQUEST_TEMPLATE.md
    └── workflows/validate.yml   # CI validation and Pages deployment
```

### Documentation Index

| Document | Contents | Language |
| --- | --- | --- |
| [SKILL.md](SKILL.md) | Skill entry: art direction, workflow, text contract, motion rules, aesthetic gate and delivery format | 中文 + English |
| [README.zh-CN.md](README.zh-CN.md) | Full Chinese guide: design language, components, integration, quality and accessibility | 中文 |
| [README.en.md](README.en.md) | Full English guide: design language, components, integration, quality and accessibility | English |
| [docs/en/01-art-direction.md](docs/en/01-art-direction.md) · [中文](docs/zh/01-art-direction.md) | Art direction, motifs, layout and visual decisions | 中文 + English |
| [docs/en/02-design-tokens.md](docs/en/02-design-tokens.md) · [中文](docs/zh/02-design-tokens.md) | Design tokens, palette, type scale, radii, shadows and spacing | 中文 + English |
| [docs/en/03-components.md](docs/en/03-components.md) · [中文](docs/zh/03-components.md) | Markup patterns, variants and states for all nine components | 中文 + English |
| [docs/en/04-motion.md](docs/en/04-motion.md) · [中文](docs/zh/04-motion.md) | Motion recipes, purpose, performance and reduced motion | 中文 + English |
| [docs/en/05-text-safety.md](docs/en/05-text-safety.md) · [中文](docs/zh/05-text-safety.md) | Text-safety contract and 140px overflow test | 中文 + English |
| [docs/en/06-page-recipes.md](docs/en/06-page-recipes.md) · [中文](docs/zh/06-page-recipes.md) | Page recipes, section order and composition patterns | 中文 + English |
| [docs/en/07-quality-gate.md](docs/en/07-quality-gate.md) · [中文](docs/zh/07-quality-gate.md) | Quality gate, definition of done and manual acceptance checklist | 中文 + English |
| [docs/en/08-integration-accessibility.md](docs/en/08-integration-accessibility.md) · [中文](docs/zh/08-integration-accessibility.md) | Framework integration, accessibility, i18n and browser support | 中文 + English |
| [docs/en/09-faq.md](docs/en/09-faq.md) · [中文](docs/zh/09-faq.md) | FAQ and troubleshooting | 中文 + English |
| [assets/kit/README.md](assets/kit/README.md) | Kit files, load order and minimal page | 中文 + English |
| [assets/demo/README.md](assets/demo/README.md) | Demo pages and screenshot notes | 中文 + English |
| [CHANGELOG.md](CHANGELOG.md) | Version history and quality record | 中文 + English |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contribution flow and code conventions | 中文 + English |
| [SECURITY.md](SECURITY.md) | Security policy and vulnerability reporting | 中文 + English |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Community code of conduct | 中文 + English |

### Development & Testing

```bash
# Structural validation (Node.js >= 20, no npm install)
node scripts/validate.mjs
npm run validate

# Local preview
python -m http.server 4173
# open http://localhost:4173/assets/demo/index.html
# open http://localhost:4173/assets/demo/index.en.html
# open http://localhost:4173/assets/demo/components.html
```

- **What the validator checks**: JSON / JS syntax, HTML structure, CSS braces, button-size rules (no fixed heights), text-safety rules, link target existence, Chinese/English doc pairing, unfinished placeholders and repository structure.
- **CI**: `.github/workflows/validate.yml` runs `node scripts/validate.mjs` on push / PR and also handles GitHub Pages deployment (both `Validate / 校验` and `pages build and deployment` are currently success).
- **Editing conventions**: change design variables in `assets/kit/css/tokens.css` first; adding a component requires updating the component docs (Chinese + English) and the demo gallery; run the validator and finish visual acceptance before submitting.
- **Version sync**: when bumping the version, update `package.json`, `CHANGELOG.md`, README and release notes together.

### Known Limitations

- **The validator is not visual acceptance**: `validate.mjs` verifies structure and static contracts only; after it passes, visual, copy and interaction acceptance must still be done in real browsers and mobile viewports per the quality gate.
- **Browser range**: modern evergreen browsers (Chrome / Edge 100+, Firefox 100+, Safari 15.4+); IE is not supported; `backdrop-filter` degrades to an unfiltered background on old browsers.
- **Not a plug-and-play framework component library**: the kit ships CSS classes and a small vanilla-JS helper; React / Vue / Svelte projects keep the class names and manage state natively — there are no framework wrappers or npm packages.
- **No remote assets**: to stay offline-friendly and private, remote fonts and images are not loaded by default; if your brand fonts are required, add them under their license and re-run text-safety tests.
- **Contrast and accessibility are engineering targets**: semantic markup, focus rings, ARIA live regions and reduced motion are included, but accessibility compliance for a real product still requires an audit against its content, brand palette and target standard (e.g. WCAG).
- **No build or minification pipeline**: files stay as readable source; minify, fingerprint and cache them in your own production build.
- **Demos are examples only**: the membership pages and gallery demonstrate component composition and boundary tests; they contain no real payment or backend logic.
- **No legal or brand clearance**: visual style and sample copy are free to adapt, but do not use third-party trademarks, fonts, images or brand elements without authorization.

### Contributing & Feedback

Issues and Pull Requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) first, keep Chinese and English documentation in sync, and make sure `node scripts/validate.mjs` passes; for visual changes include before/after screenshots or viewport notes. Report security issues privately as described in [SECURITY.md](SECURITY.md) — do not open a public issue for sensitive details.

### License

Released under the [MIT License](LICENSE) (the `LICENSE` file includes a Chinese reference translation; the English text prevails). Copyright © 2026 qiqi0126.

### Disclaimer

This project provides CSS styles, a small vanilla-JavaScript helper, design guides and sample pages, all provided “as is” without warranties of any kind. Users are responsible for confirming that the kit, palette, fonts, images, copy and page implementation meet their project's browser-compatibility, accessibility, brand-licensing, privacy and legal requirements, and for the visual, accessibility and business outcomes after launch. The authors accept no liability for interface defects, accessibility complaints, data loss, third-party rights disputes or any other loss arising from use of this project.

---

## 更多项目 · More Projects

**qiqi0126** 持续发布 DeepSeek Harness 插件、Windows 桌面自动化、Agent 技能与独立游戏。浏览全部项目与中英双语介绍：[github.com/qiqi0126](https://github.com/qiqi0126)

**qiqi0126** keeps shipping DeepSeek Harness plugins, Windows desktop automation, agent skills and indie games. Browse every project with bilingual docs at [github.com/qiqi0126](https://github.com/qiqi0126).
