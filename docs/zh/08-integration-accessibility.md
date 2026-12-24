# 08 · 接入、无障碍与国际化

## 1. 静态 HTML 接入

```html
<link rel="stylesheet" href="assets/kit/css/tokens.css" />
<link rel="stylesheet" href="assets/kit/css/base.css" />
<link rel="stylesheet" href="assets/kit/css/motion.css" />
<link rel="stylesheet" href="assets/kit/css/components.css" />
```

页面根节点使用 `.v-page`，内容放进 `.v-container`。需要浮层/轻提示时引入：

```html
<script src="assets/kit/js/ui.js"></script>
```

`ui.js` 暴露 `window.VermilionUI`：`showToast`、`openSheet`、`closeSheet`、`replay`。它不处理业务状态，业务逻辑放在自己的脚本里。

## 2. React / Vue / Svelte 等框架

保留类名与 token，把状态绑定换成框架方式：

- 数据驱动 `v-rise` 的 `animation-delay`；
- 用一个 `sheetOpen` 状态控制 `hidden`、`v-sheet--open`、`v-sheet--closing`；
- 浮层关闭后用 ref 把焦点还给触发按钮；
- 在 `onUnmount`/`onBeforeUnmount` 清理定时器；
- 不要在组件里复制 CSS，只引用 kit 的四份样式。

React 伪代码：

```jsx
const [open, setOpen] = useState(false);
const triggerRef = useRef(null);

function close() {
  setClosing(true);
  window.setTimeout(() => {
    setOpen(false);
    setClosing(false);
    triggerRef.current?.focus();
  }, 200);
}

<button ref={triggerRef} type="button" onClick={() => setOpen(true)}>兑换</button>
{open && (
  <div className={`v-sheet ${closing ? 'v-sheet--closing' : 'v-sheet--open'}`}>
    ...
  </div>
)}
```

Vue 用 `v-if`/`Transition` 时也要保证 200ms 的出场时间与 `hidden` 切换一致。

## 3. Token 映射与主题

已有设计系统时，把 `--v-*` 映射到现有变量，而不是覆盖宿主变量：

```css
:root {
  --v-red-500: var(--brand-primary);
  --v-gold-400: var(--brand-accent);
  --v-bg: var(--bg-page);
  --v-ink: var(--text-primary);
}
```

只改 token 就能换品牌色。不要直接改 `components.css` 里的十六进制色值。

## 4. 无障碍基线

### 语义

- 能点就用 `<button>`；链接用 `<a>`；不要用 `div` 假装按钮。
- 图像有 `alt`；装饰元素 `aria-hidden="true"`。
- 标题按层级使用 `h1` → `h2` → `h3`，不要为了字号跳级。
- 页面有唯一的 `main`；导航用 `nav` 并给 `aria-label`。

### 键盘

- 自定义可按压块（如权益卡）要有 `tabindex="0"`、`role="button"`，并处理 `Enter` 与 `Space`。
- 焦点可见：`:focus-visible` 使用 2px 朱砂描边。
- 浮层打开时焦点进入浮层，关闭后回到触发按钮。
- `Escape` 关闭浮层；关闭中不要移动焦点到隐藏节点。

### 对比度

- 正文 4.5:1；大字 3:1。
- 金色永远配 `#3A2300`；不要金底白字。
- 占位符可用浅灰，但错误必须高对比，不能只靠红色边框。

### 动效

- 尊重 `prefers-reduced-motion: reduce`。
- 不要用闪烁超过 3 次/秒的动画。
- 自动播放/呼吸动画在减弱动效时停止。

### 实时反馈

- 轻提示根节点：`role="status" aria-live="polite" aria-atomic="true"`。
- 错误用 `role="alert"` 或聚焦到错误字段。
- 确认按钮 loading 时设置 `disabled` 与 `aria-busy="true"`。

## 5. 国际化与长文案

- 所有文案走词典，不写死在组件里。
- 中文、英文、德文、俄文分别测试最长字符串。
- 按钮默认单行省略，长文案用 `v-button--wrap`；不要为了某种语言缩小字号。
- 数字用 `Intl.NumberFormat`；金额不要硬编码 `¥` 与千分位。
- 日期用 `Intl.DateTimeFormat`，不要假设格式。
- 允许文本放大到 200%：不要固定高度，不要 `overflow:hidden` 裁掉正文。
- 需要 RTL 时：给根节点加 `dir="rtl"`，检查 `margin-left/right`、图标方向与 `translateX` 动画；优先使用逻辑属性（`margin-inline`、`padding-inline`）。

## 6. 安全区与移动端适配

- 底部固定 CTA/Dock：`padding-bottom: calc(12px + env(safe-area-inset-bottom))`。
- 顶部吸顶导航：`padding-top: env(safe-area-inset-top)`。
- 键盘弹起：`scroll-padding-bottom` 或 `scrollIntoView`，保证输入框与 CTA 可见。
- 横屏时检查两栏卡片不要被压成极窄；必要时改为单列。

## 7. 性能与浏览器支持

- 现代常青浏览器：Chrome/Edge 100+、Firefox 100+、Safari 15.4+。
- `backdrop-filter` 是渐进增强，不支持的设备仍要有可读的实色背景。
- 玻璃层最多两层；不要整页 `filter: blur()`。
- 图片使用 `loading="lazy"`、固定宽高比、`object-fit: cover`。
- 长列表分页或虚拟化；动画只改 `transform/opacity`。
- 不在首屏加载远程字体；如必须使用，提供系统字体 fallback 和 `font-display: swap`。

## 8. 验收清单

- [ ] 键盘可完成主流程
- [ ] 200% 文本放大不裁切
- [ ] 对比度达标
- [ ] `prefers-reduced-motion` 下内容可见
- [ ] 浮层焦点回归
- [ ] 320/375/430 均无横向滚动
- [ ] 无远程资源也能渲染
- [ ] 控制台无错误
