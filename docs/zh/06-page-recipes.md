# 06 · 页面配方

五个高频页面原型。先选一个，再按顺序填内容；不要从组件库开始拼。

---

## A. 会员 / 权益页

**目标**：让用户感到被善待，并完成一次兑换或领取。

**第一屏**：

```text
顶部导航（透明）
问候 + 朱砂印
Hero：今日限定 / 会员价 / 立即兑换
数据条：本月咖啡 / 累计节省 / 连续打卡
```

**区块顺序**：

1. 为你挑选（chips + 双卡）
2. 会员权益（列表 + 待领取标签）
3. 本周灵感（宋体引文 + 金线）
4. 浮动 dock

**组件**：`v-navbar`、`v-seal`、`v-button`、`v-card`、`v-chip`、`v-sheet`、`v-feedback`。

**记忆点**：问候语旁的朱砂印，只出现一次。

**空态**：`还没有专属权益，先去逛逛今日推荐。` + 按钮「看看今日推荐」。

**加载**：Hero 与数据条用骨架；不要整页 spinner。

**坑**：权益列表的标题/元信息必须 `min-width:0`；右侧标签 `flex-shrink:0`。

参考实现：[`assets/demo/index.html`](../../assets/demo/index.html)。

---

## B. 商品详情 / 下单页

**目标**：快速理解价值，完成 SKU 选择与下单。

**第一屏**：

```text
商品大图 / 渐变艺术区
价格区：现价 + 划线价 + 会员价
标题（2 行内）+ 卖点 3 条
底部固定 CTA：加入购物车 / 立即购买
```

**区块顺序**：

1. 商品图（比例 1:1 或 4:3，`object-fit:cover`）
2. 价格与权益
3. SKU 摘要（点击打开 `v-sheet`）
4. 详情（图文/参数）
5. 推荐（2 列卡）
6. 底部安全区 CTA

**组件**：`v-card`、`v-button`、`v-sheet`、`v-feedback`、`v-field`（备注）。

**记忆点**：价格区的一根金线或金色小徽章；不要整页金。

**空态**：商品下架 → `这件商品暂时下架了` +「看看相似」。

**坑**：

- 底部 CTA 必须 `padding-bottom: env(safe-area-inset-bottom)`。
- SKU 浮层内容多，在 `.v-sheet__body` 内用 `overflow-y:auto` 并给最大高度；确认按钮固定在 footer。
- 双击下单：按钮 loading 锁 + 服务端幂等；前端只能防呆。

---

## C. 工具 / 表单页

**目标**：低摩擦完成输入，错误可恢复。

**第一屏**：

```text
标题 + 一句说明（为什么需要这些信息）
表单卡片（1–3 个字段）
主 CTA
```

**区块顺序**：

1. 说明/隐私提示（如果需要）
2. 表单字段（`v-field`）
3. 辅助选项（chips / 开关）
4. 主 CTA + 次要说明
5. 结果/成功态

**组件**：`v-field`、`v-button`、`v-card`、`v-feedback`。

**记忆点**：表单卡顶部一条 0.5px 金线，或左上角一个小印章；不要每个字段都装饰。

**空态**：未填写时 CTA 禁用；不要用 toast 提示「请填写」。

**错误**：字段级错误 + 页面级错误；错误文案说「怎么修」，不是「错了」。

**坑**：

- 键盘弹起会顶起底部 CTA；用 `scroll-padding-bottom`、`scrollIntoView`，必要时滚动到焦点。
- 输入框不要截断；标签和错误可以换行。
- 提交按钮 loading 锁，防双击；成功后给明确下一步。

---

## D. 内容 / 社区页

**目标**：让内容好读，让互动自然。

**第一屏**：

```text
栏目/品牌 eyebrow
一篇主推（大标题 + 摘要 + 作者/时间）
筛选 chips
信息流
```

**区块顺序**：

1. 主推（编辑感，宋体标题或大字号）
2. 筛选 chips
3. 信息流（左文右图 / 大图卡）
4. 浮动发布按钮（FAB）或 dock

**组件**：`v-chip`、`v-card`、`v-seal`（品牌）、`v-button`、`v-skeleton`。

**记忆点**：栏目名旁的一枚小印，或主推下方一根金线。

**空态**：`这里还很安静，来写第一条。` +「写一条」。

**坑**：

- 信息流标题 2 行、摘要 2 行；图片固定比例，避免跳动。
- 长列表分页加载；不要一次重绘全部节点。
- 点赞/收藏要乐观更新 + 失败回滚；不要等接口回来才变。

---

## E. 预约 / 服务页

**目标**：选时间、选服务、确认，三步内完成。

**第一屏**：

```text
服务名 + 时长/价格
日期横滑（7 天）
时段网格（上午/下午/晚上）
底部固定 CTA：确认预约
```

**区块顺序**：

1. 服务摘要卡
2. 日期 chips（横滑）
3. 时段网格（3–4 列，选中红底白字，禁用灰）
4. 门店/地址
5. 底部 CTA + 取消政策
6. 确认浮层

**组件**：`v-chip`、`v-card`、`v-button`、`v-sheet`、`v-feedback`。

**记忆点**：日期选中态用朱砂小圆点 + 金线，不要整块红。

**空态**：`今天约满了，看看明天？` +「看明天」。

**坑**：

- 时段按钮是网格，不是长按钮；文字 2–4 字，固定高度可以，但用 `min-height`。
- 选中态必须有非颜色提示（勾/边框/字重），照顾色弱。
- 预约确认浮层要复述时间/门店，避免误约。

---

## 通用 section 节奏

| 顺序 | 内容 | 视觉重量 |
|---|---|---|
| 1 | 身份/问候 | 轻 |
| 2 | Hero/主推 | 重 |
| 3 | 数据/信任 | 中 |
| 4 | 主内容 | 中 |
| 5 | 次内容 | 轻 |
| 6 | 行动/dock | 中 |

如果一页有 5 个以上「重」模块，说明没有主次；删到 1 个 Hero + 1 个主 CTA。

---

## 通用状态

```html
<!-- loading -->
<div class="v-skeleton" aria-hidden="true">…</div>

<!-- empty -->
<section class="empty">
  <h2>这里还很安静</h2>
  <p>来写第一条，或者先去逛逛。</p>
  <button class="v-button v-button--primary v-button--md" type="button">
    <span class="v-button__label">写一条</span>
  </button>
</section>

<!-- error -->
<section class="error">
  <h2>网络开小差了</h2>
  <p>检查一下网络，再试一次。</p>
  <button class="v-button v-button--secondary v-button--md" type="button">
    <span class="v-button__label">重新加载</span>
  </button>
</section>
```

空态/错误态也要用同一套字体、圆角、按钮；不要突然变成默认样式。

---

## 页面结构模板

```html
<header class="v-navbar v-navbar--transparent">
  <div class="v-navbar__bar"><span class="v-navbar__title">页面标题</span></div>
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

样式加载：

```html
<link rel="stylesheet" href="assets/kit/css/tokens.css" />
<link rel="stylesheet" href="assets/kit/css/base.css" />
<link rel="stylesheet" href="assets/kit/css/motion.css" />
<link rel="stylesheet" href="assets/kit/css/components.css" />
```
