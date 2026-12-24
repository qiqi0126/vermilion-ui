# Vermilion UI · 朱砂鎏金高定界面工坊

**一套中英双语的界面设计与实现技能：用朱砂红、鎏金与玻璃质感，构建有秩序、有动效、有记忆点的 Web 与应用界面。**

English: [README.en.md](README.en.md)

**在线预览**：<https://qiqi0126.github.io/vermilion-ui/>

![Vermilion UI 会员页演示](assets/demo/showcase.png)

Vermilion UI 不只是一组组件。它是一条可重复的视觉生产线：**先定审美方向 → 再落设计变量 → 用经过边界测试的组件组装 → 用有因果的动效制造记忆点 → 最后过质检门禁**。技能告诉代理「为什么这样设计」，套件给出「怎样稳定实现」。

默认视觉身份是 **温润宣纸底 + 朱砂红 + 鎏金 + 半透明玻璃 + 编辑感字体**。红色负责行动，金色负责奖励，中性色负责呼吸。目标不是元素多，而是**第一眼高级、第二眼有细节、第三眼记得住**。

---

## 它和普通生成的区别

- **是设计系统，不是随机配色。** 每个颜色、圆角、阴影、时长和间距都来自 token 文件。
- **文字防溢出是硬合同。** 按钮只用 `min-height`，不写固定高度；label 必须有 `min-width: 0`；原生按钮的 padding 必须清零；长文案和译文走专用换行模式。
- **动效有明确职责。** 按压反馈、错峰入场、浮层进退场、骨架扫光只使用 `transform` 与 `opacity`，并提供减弱动效降级。
- **九个组件覆盖真实页面。** 按钮、卡片、胶囊、浮层、导航栏、朱砂印、骨架屏、轻提示、表单输入。
- **状态是设计的一部分。** 加载、空态、错误、禁用、超长文案和防双击从一开始就写进规范。
- **无障碍内建。** 语义化标签、可见焦点环、对比度目标、ARIA 实时区域、减弱动效支持。
- **默认中英双语。** 每篇指南、示例和仓库文档都提供中文与英文版本。
- **零运行时依赖。** 纯 CSS 加一个可选的小型 JavaScript 辅助文件；无需构建，不加载远程资源。

---

## 立即体验

无需安装或构建：

1. 打开 [`assets/demo/index.html`](assets/demo/index.html) 查看中文会员页。
2. 打开 [`assets/demo/index.en.html`](assets/demo/index.en.html) 查看英文版。
3. 打开 [`assets/demo/components.html`](assets/demo/components.html) 查看组件画廊与文字边界质检台。

也可以本地启动一个静态服务器：

```bash
python -m http.server 4173
# 然后打开 http://localhost:4173/assets/demo/index.html
```

如果要在支持 `SKILL.md` 的代理中使用本技能，把整个仓库复制到该代理的技能目录即可。技能入口是 [`SKILL.md`](SKILL.md)。

---

## 接入项目

把套件复制到你的应用中：

```text
assets/kit/css/tokens.css
assets/kit/css/base.css
assets/kit/css/motion.css
assets/kit/css/components.css
assets/kit/js/ui.js
```

按以下顺序加载样式：

```html
<link rel="stylesheet" href="assets/kit/css/tokens.css" />
<link rel="stylesheet" href="assets/kit/css/base.css" />
<link rel="stylesheet" href="assets/kit/css/motion.css" />
<link rel="stylesheet" href="assets/kit/css/components.css" />
```

最小结构：

```html
<main class="v-page">
  <div class="v-container">
    <h1 class="v-title">晚上好</h1>
    <button class="v-button v-button--primary v-button--md" type="button">
      <span class="v-button__label">立即兑换</span>
    </button>
  </div>
</main>
```

需要浮层与轻提示时，引入可选辅助脚本，并给元素加上约定的 data 属性：

```html
<script src="assets/kit/js/ui.js"></script>
```

```js
VermilionUI.showToast(document.querySelector('#feedback'), '保存成功', 'success');
VermilionUI.openSheet(document.querySelector('#sheet'));
```

同一套类名可用于 React、Vue、Svelte、Astro、静态 HTML 或服务端模板。保留类名与 token 名称，只替换状态绑定即可。

---

## 设计语言

| 支柱 | 具体做法 |
|---|---|
| **温润** | 宣纸底 `#F7F2EC`、暖棕阴影，不用纯黑表面。 |
| **克制** | 约 80% 中性色、15% 朱砂、5% 鎏金；一屏一个焦点。 |
| **玻璃** | 半透明填充、细亮边框、顶部高光；最多两层玻璃。 |
| **编辑感** | 宋体引文、等宽数字、充足留白。 |
| **流体** | 按压回弹、错峰入场、浮层上滑；动效解释因果。 |

每屏只选一个记忆母题：**朱砂印**、**鎏金弧**、**流光丝带** 或 **编辑留白**。不要把每个母题都贴到每张卡片上。

完整审美方向：[中文](docs/zh/01-art-direction.md) · [English](docs/en/01-art-direction.md)

---

## 组件

| 组件 | 用途 | 关键能力 |
|---|---|---|
| `v-button` | 所有行动入口 | 六种变体、三种尺寸、loading/disabled、单行省略、两行折行、可选触感桥接 |
| `v-card` | 信息容器 | 玻璃/实色/墨色、标题两行截断、徽标、可按压 |
| `v-chip` | 筛选与标签 | 选中态、红金两种语气、关闭、横向滚动不收缩 |
| `v-sheet` | 确认与选择 | 遮罩、关闭、安全区底栏、进出场动画、滚动锁 |
| `v-navbar` | 页面顶栏 | 吸顶布局、安全区、标题省略、返回 |
| `v-seal` | 品牌记忆点 | 朱砂/鎏金/墨色、三种尺寸、轻微旋转 |
| `v-skeleton` | 加载态 | 头像与多行、错峰扫光、可关闭动画 |
| `v-feedback` | 轻提示 | 成功/错误/信息、自动消失、ARIA 实时区域 |
| `v-field` | 表单输入 | 标签、计数、错误、清除、焦点环、无固定高度 |

组件参考：[中文](docs/zh/03-components.md) · [English](docs/en/03-components.md)

---

## 文档

| 主题 | 中文 | English |
|---|---|---|
| 审美方向、母题、版式 | [01](docs/zh/01-art-direction.md) | [01](docs/en/01-art-direction.md) |
| 设计变量、色板、字号、圆角、阴影 | [02](docs/zh/02-design-tokens.md) | [02](docs/en/02-design-tokens.md) |
| 组件与标记模式 | [03](docs/zh/03-components.md) | [03](docs/en/03-components.md) |
| 动效配方与性能 | [04](docs/zh/04-motion.md) | [04](docs/en/04-motion.md) |
| 文字安全与溢出测试 | [05](docs/zh/05-text-safety.md) | [05](docs/en/05-text-safety.md) |
| 页面配方与区块顺序 | [06](docs/zh/06-page-recipes.md) | [06](docs/en/06-page-recipes.md) |
| 质检门禁与完成定义 | [07](docs/zh/07-quality-gate.md) | [07](docs/en/07-quality-gate.md) |
| 接入、无障碍与国际化 | [08](docs/zh/08-integration-accessibility.md) | [08](docs/en/08-integration-accessibility.md) |
| 常见问题与排障 | [09](docs/zh/09-faq.md) | [09](docs/en/09-faq.md) |

技能指令：[SKILL.md](SKILL.md) · 套件说明：[assets/kit/README.md](assets/kit/README.md)

---

## 质量

运行零依赖校验器：

```bash
node scripts/validate.mjs
```

它会检查 JSON/JS 语法、HTML 结构、CSS 花括号、按钮尺寸规则、链接目标、双语文档配对，以及是否存在未完成占位符。全部通过时输出 `0 errors / 0 warnings`。

演示已在 390×844 移动端视口下用无头浏览器验证：浮层开关、数量变化、确认、轻提示、数据更新、动效重播。手动清单与完成定义见 [`docs/zh/07-quality-gate.md`](docs/zh/07-quality-gate.md)。

---

## 无障碍与浏览器支持

- 使用语义化 `button`、`nav`、`main`、`section` 与对话框角色。
- 可见的 `:focus-visible` 焦点环；自定义可按压块支持键盘操作。
- 对比度目标：正文 4.5:1，大字 3:1；金色始终配深色文字。
- `prefers-reduced-motion` 关闭非必要动画与悬停变换。
- 支持 `env(safe-area-inset-*)`，适配移动端刘海与底部指示条。
- 现代常青浏览器：Chrome/Edge 100+、Firefox 100+、Safari 15.4+；`backdrop-filter` 作为渐进增强。
- 套件不加载远程字体、图片或跟踪脚本。

---

## 仓库结构

```text
.
├─ SKILL.md                 # 双语技能入口
├─ README.md                # 双语落地页
├─ README.zh-CN.md          # 完整中文说明
├─ README.en.md             # 完整英文说明
├─ index.html               # 静态导航页
├─ .nojekyll                # 静态托管：不做模板处理
├─ assets/
│  ├─ kit/                  # CSS tokens、基础、动效、组件、辅助 JS
│  └─ demo/                 # 中英文演示、组件画廊、截图
├─ docs/
│  ├─ zh/                   # 中文操作手册
│  └─ en/                   # 英文操作手册
├─ scripts/validate.mjs     # 零依赖仓库校验器
└─ .github/                 # CI、issue 模板、PR 模板
```

---

## 贡献、安全与许可

- 提交 PR 前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。
- 安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。
- 社区行为准则：[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。
- 许可证：[MIT](LICENSE)。保留署名即可使用、修改与再分发套件和文档。

为相信「界面既要有用，也要好看」的团队而做。
