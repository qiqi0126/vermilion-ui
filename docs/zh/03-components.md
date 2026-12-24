# 03 · 组件手册

所有组件都位于 [`assets/kit/css/components.css`](../../assets/kit/css/components.css)，交互辅助位于 [`assets/kit/js/ui.js`](../../assets/kit/js/ui.js)。组件是 **CSS 优先** 的：用类名和语义化 HTML 组成，不绑定任何框架。React、Vue、Svelte、Astro、静态 HTML 都可以直接使用这些类名。

加载顺序：

```html
<link rel="stylesheet" href="assets/kit/css/tokens.css" />
<link rel="stylesheet" href="assets/kit/css/base.css" />
<link rel="stylesheet" href="assets/kit/css/motion.css" />
<link rel="stylesheet" href="assets/kit/css/components.css" />
```

命名空间：类名 `v-*`，变量 `--v-*`，数据钩子 `data-*`。不要覆盖宿主已有的同名类。

---

## 1. v-button

**解决**：所有行动入口；原生 `button` 的默认 padding、边框和固定高度导致的文字溢出。

### 变体与尺寸

| 类名 | 说明 |
|---|---|
| `v-button--primary` | 朱砂渐变主按钮 |
| `v-button--gold` | 鎏金奖励按钮，深色文字 |
| `v-button--secondary` | 玻璃/暖白次按钮 |
| `v-button--tonal` | 浅红底红字 |
| `v-button--ghost` | 透明描边 |
| `v-button--danger` | 深红危险操作 |
| `v-button--sm/md/lg` | 小/中/大 |
| `v-button--block` | 宽度 100% |
| `v-button--wrap` | 允许两行折行 |
| `v-button--loading` | 加载态，配合 `disabled` |
| `v-button--pressed` | 按压态（可配合 JS 或 `:active`） |

### 标记

```html
<button class="v-button v-button--primary v-button--md" type="button">
  <span class="v-button__label">立即兑换</span>
</button>

<!-- 长文案：换 wrap，不要缩字号 -->
<button class="v-button v-button--primary v-button--lg v-button--block v-button--wrap" type="button">
  <span class="v-button__label">立即领取新人专享优惠券</span>
</button>

<!-- 加载：spinner + loading 类 + disabled -->
<button class="v-button v-button--primary v-button--md v-button--loading" type="button" disabled>
  <span class="v-button__spinner"></span>
  <span class="v-button__label">正在处理</span>
</button>
```

### 无障碍

- 永远使用 `<button type="button">`；提交表单时用 `type="submit"`。
- 只有图标的按钮必须有 `aria-label`。
- loading 时设置 `disabled`，并用 `aria-busy="true"` 通知辅助技术。

### 坑

- 不要在外部写固定 `height`；需要更高用 `v-button--lg` 或增加 padding。
- 单行省略是默认；必须看全文时用 `v-button--wrap`。
- 按钮内不要再包 `div`；只用 `span`。
- 按钮和卡片同时可点时，避免嵌套点击区域；用 `stopPropagation` 或把按钮移出卡片点击区。

---

## 2. v-card

**解决**：信息容器。

### 变体

- `v-card--glass`：玻璃信息卡，适合数据/浮层信息。
- `v-card--solid`：实色卡片，适合列表/表单摘要。
- `v-card--ink`：墨色卡片，适合会员/结算/夜间节奏断点。
- `v-card--pressable`：可按压，配合 `v-card--pressed`。
- 内边距：`v-card--pad-none/sm/md/lg`。
- 圆角：`v-card--r-sm/md/lg/xl`。

### 标记

```html
<article class="v-card v-card--glass v-card--pad-md v-card--r-lg">
  <div class="v-card__sheen" aria-hidden="true"></div>
  <div class="v-card__inner">
    <div class="v-card__head">
      <div class="v-card__titles">
        <h3 class="v-card__title">本月数据</h3>
        <span class="v-card__subtitle">截至今天 18:00</span>
      </div>
      <span class="v-card__badge">LIVE</span>
    </div>
    <p>卡片内容……</p>
  </div>
</article>
```

### 坑

- 不要玻璃卡套玻璃卡；最多两层。
- 墨色卡里不要用浅灰文字；用 `rgba(255,246,240,.66)`。
- 标题最多两行；需要全文时改页面结构，不要把字号压到 11px。

---

## 3. v-chip

**解决**：筛选、标签、横向滚动选项。

```html
<button class="v-chip v-chip--red v-chip--md v-chip--active" type="button" role="tab" aria-selected="true">
  <span class="v-chip__label">为你推荐</span>
</button>
```

- 语气：`v-chip--red` / `v-chip--gold`。
- 尺寸：`v-chip--sm` / `v-chip--md`。
- 选中：`v-chip--active`。
- 关闭：在按钮内加 `<span class="v-chip__close">×</span>`，并设置 `v-chip--closable` 的等价间距（或自定义）。
- 在横向滚动容器内 chip 必须 `flex-shrink: 0`（组件已设置）。
- 标签文字控制在 2–6 个字；超过 9 个汉字会省略。

---

## 4. v-sheet

**解决**：确认、选择、筛选等底部浮层。

### 标记

```html
<div class="v-sheet" id="sheet" hidden>
  <div class="v-sheet__mask" data-close-sheet></div>
  <section class="v-sheet__panel v-sheet__panel--safe" role="dialog" aria-modal="true" aria-labelledby="sheet-title">
    <div class="v-sheet__grabber" aria-hidden="true"></div>
    <header class="v-sheet__head">
      <div class="v-sheet__titles">
        <h2 class="v-sheet__title" id="sheet-title">确认兑换</h2>
        <span class="v-sheet__subtitle">朱砂会员 · 今日限定</span>
      </div>
      <button class="v-sheet__close" type="button" data-close-sheet aria-label="关闭">
        <span class="v-sheet__close-line v-sheet__close-line--a"></span>
        <span class="v-sheet__close-line v-sheet__close-line--b"></span>
      </button>
    </header>
    <div class="v-sheet__body">……</div>
    <footer class="v-sheet__footer">
      <button class="v-button v-button--primary v-button--lg v-button--block" type="button">
        <span class="v-button__label">确认兑换</span>
      </button>
    </footer>
  </section>
</div>
```

### 状态与辅助脚本

```js
const sheet = document.querySelector('#sheet');
VermilionUI.openSheet(sheet);     // 显示 + 遮罩 + 滚动锁 + 入场动画
VermilionUI.closeSheet(sheet);    // 出场动画结束后 hidden=true、释放滚动锁
```

- 初始必须 `hidden`。
- `v-sheet--open` 负责进场，`v-sheet--closing` 负责出场；由 `ui.js` 切换。
- 关闭动画 200ms；在回调里恢复焦点到触发按钮。
- 内容超过一屏时，在 `.v-sheet__body` 内放自己的滚动容器（例如 `overflow-y:auto; max-height:60vh`），不要撑破浮层。

### 坑

- 浮层关闭后必须释放 `document.documentElement.style.overflow`。
- 遮罩和关闭按钮都要能关闭；`Escape` 也要处理。
- 确认中禁止关闭，避免状态错乱；确认完成后先关闭再 toast。
- 焦点要回到触发按钮；不要留在已隐藏的浮层里。

---

## 5. v-navbar

**解决**：页面顶栏、吸顶、标题省略、安全区。

```html
<header class="v-navbar v-navbar--transparent v-navbar--ink">
  <div class="v-navbar__bar">
    <button class="v-navbar__back" type="button" aria-label="返回">
      <span class="v-navbar__chevron"></span>
    </button>
    <span class="v-navbar__title">朱砂会员</span>
  </div>
</header>
```

- `v-navbar--solid`：半透明玻璃底 + 细分隔线；`v-navbar--transparent`：透明。
- `v-navbar--light`：白色文字/图标；`v-navbar--ink`：深色文字（默认）。
- 组件是 `position: sticky; top: 0`，无需占位元素。
- 标题过长会省略；移动端建议 4–8 个汉字。

---

## 6. v-seal

**解决**：品牌记忆点。

```html
<span class="v-seal v-seal--md v-seal--red" style="transform: rotate(-6deg);" aria-hidden="true">
  <span class="v-seal__inner"><span class="v-seal__text">朱</span></span>
</span>
```

- 尺寸：`sm/md/lg`（22/28/38px）。
- 语气：`red/gold/ink`。
- 一屏只放一个；印文用 1 个字符或短字母。
- 红底上不要放红色印章；换金色或墨色。

---

## 7. v-skeleton

**解决**：加载态。

```html
<div class="v-skeleton" aria-hidden="true">
  <div class="v-skeleton__avatar"></div>
  <div class="v-skeleton__lines">
    <div class="v-skeleton__row v-skeleton__row--0" style="--v-delay: 0ms;"></div>
    <div class="v-skeleton__row v-skeleton__row--1" style="--v-delay: 90ms;"></div>
    <div class="v-skeleton__row v-skeleton__row--2" style="--v-delay: 180ms;"></div>
  </div>
</div>
```

- 骨架与真实内容同高、同间距，避免数据到达时跳动。
- 加载超过 800ms 才显示骨架；太快会闪。
- `prefers-reduced-motion` 下动画关闭。
- 加载完成后用 `hidden` 切换，不要让屏幕阅读器读骨架；加 `aria-hidden="true"`。

---

## 8. v-feedback

**解决**：轻提示。

```html
<div class="v-feedback" id="feedback" role="status" aria-live="polite" aria-atomic="true">
  <div class="v-feedback__pill">
    <span class="v-feedback__icon v-feedback__icon--success" data-toast-icon>
      <span class="v-feedback__check"></span>
    </span>
    <span class="v-feedback__text" data-toast-text></span>
  </div>
</div>
```

```js
VermilionUI.showToast(document.querySelector('#feedback'), '保存成功', 'success');
```

- 类型：`success` / `error` / `info`。
- 自动消失 1800ms；后一条覆盖前一条并重置计时。
- 重要错误不要只用 toast；页面内要有可重试的错误态。
- 文本最多两行；长文案改用页面内提示条。

---

## 9. v-field

**解决**：表单输入。

```html
<div class="v-field">
  <div class="v-field__head">
    <label class="v-field__label" for="nickname">会员昵称</label>
    <span class="v-field__count">0/24</span>
  </div>
  <div class="v-field__row">
    <input class="v-field__input" id="nickname" type="text" maxlength="24" placeholder="最多 12 个字符" />
  </div>
  <span class="v-field__error" hidden>最多 12 个字符</span>
</div>
```

- 状态类：`v-field--focus`、`v-field--error`、`v-field--disabled`。
- 错误文案要能换行；标签过长会省略。
- 输入框不截断（让用户看全），但错误提示要具体。
- 键盘弹起时用 `scrollIntoView` 或 `scroll-padding-bottom` 保证输入框与 CTA 可见。

---

## 10. 交互辅助 API

```js
VermilionUI.showToast(feedbackEl, text, type, duration);
VermilionUI.openSheet(sheetEl);
VermilionUI.closeSheet(sheetEl, afterCallback);
VermilionUI.replay(pageEl);
```

`ui.js` 只处理通用状态切换；数量、校验、提交、数据更新等业务逻辑在自己的脚本或框架中实现。演示页 `assets/demo/demo.js` 是完整参考。

---

## 11. 组合配方

- **会员 Hero**：`hero` + `v-button--gold` + `v-seal`。
- **列表项**：`v-card--solid v-card--pressable` + 左图标 + 中间两行 + 右标签；中间列 `flex:1; min-width:0`。
- **确认浮层**：`v-sheet` + `v-button--block` + `v-feedback`；确认按钮 loading 锁，成功后关闭并 toast。
- **表单**：`v-field` + 主 CTA + 字段级错误；不要只靠 toast。
- **加载**：`v-skeleton`；失败时切换到页面内错误态。
