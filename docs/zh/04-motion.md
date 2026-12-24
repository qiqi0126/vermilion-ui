# 04 · 动效系统

## 1. 原则

动效不是装饰，是**因果**：按下去要回弹，弹出来要收回去，数据来了要接得上。

四条底线：

1. **只动 `transform` 和 `opacity`**。不动 `width/height/top/left/margin`。
2. **短**。交互反馈 120–180ms；入场 420–640ms；超过 700ms 用户是在等。
3. **可中断**。用户快速点击或返回时，动画不能锁死操作。
4. **可关闭**。`prefers-reduced-motion: reduce` 时全部退化为静态，内容仍可见。

---

## 2. 参数

| 场景 | 时长 | 缓动 | 位移/缩放 |
|---|---|---|---|
| 按压 | 120–180ms | `cubic-bezier(.16,1,.3,1)` | `scale(.965)` |
| 卡片按压 | 180ms | 同上 | `scale(.985)` |
| 入场 | 560–640ms | 同上 | `translateY(14px)` + `opacity` |
| 浮层进 | 420ms | 同上 | `translateY(100%) → 0`（带 1.2% 回弹） |
| 浮层出 | 180–220ms | `cubic-bezier(.65,0,.35,1)` | `0 → 100%` |
| 轻提示 | 260ms | 弹簧 | `translateY(-8px) scale(.96) → 1` |
| 骨架扫光 | 1.5s | `ease-in-out` | `translateX(-110%) → 120%` |
| 呼吸点 | 3.6–4.8s | `ease-in-out` | `scale(1) → 1.06`，`opacity .55 → .95` |
| 扫光丝带 | 2.4s，一次 | `ease-out` | 斜向 `translateX` |

缓动变量：

```css
--v-ease-out: cubic-bezier(.16, 1, .3, 1);
--v-ease-in-out: cubic-bezier(.65, 0, .35, 1);
--v-ease-spring: cubic-bezier(.22, 1.2, .36, 1);
```

---

## 3. 入场编排

第一屏不要同时出现，要**有先后**：

```html
<header class="hello v-rise" style="animation-delay: 20ms;">…</header>
<section class="hero v-rise" style="animation-delay: 100ms;">…</section>
<section class="stats v-rise" style="animation-delay: 180ms;">…</section>
<section class="section v-rise" style="animation-delay: 260ms;">…</section>
```

规则：

- 错峰 60–100ms；最多 6 项。
- 同一屏的动画总时长（最后一项开始 + 时长）不要超过 1.2s。
- Hero 最先或第二；不要让装饰先动、内容后到。
- 首屏内容不要依赖 JS 才可见；`v-rise` 用 `both` 填充，但要有 `prefers-reduced-motion` 兜底。

关键帧：

```css
@keyframes v-rise {
  from { opacity: 0; transform: translate3d(0, 14px, 0) scale(.985); }
  to   { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
}
.v-rise { animation: v-rise 640ms var(--v-ease-out) both; }
```

---

## 4. 按压反馈

所有可点元素都要有反馈，不只是按钮：

```html
<button class="v-chip v-chip--red" type="button">…</button>
```

```css
.v-chip:active { transform: scale(.96); }
.v-button:active { transform: scale(.965); opacity: .94; }
```

- 按压缩放不要小于 `.94`，否则像「抖」。
- 卡片按压缩放 `.985`，比按钮轻。
- 禁用/loading 时禁用按压变换。
- 优先 `:active` 或 `v-button--pressed` 类，不要依赖 hover 才显示反馈（触屏没有 hover）。

---

## 5. 浮层

进场：

```css
@keyframes v-sheet-up {
  0%   { transform: translate3d(0, 100%, 0); }
  72%  { transform: translate3d(0, -1.2%, 0); }
  100% { transform: translate3d(0, 0, 0); }
}
.v-sheet--open .v-sheet__panel {
  animation: v-sheet-up 420ms var(--v-ease-out) both;
}
```

出场：

```css
@keyframes v-sheet-down {
  from { transform: translate3d(0, 0, 0); }
  to   { transform: translate3d(0, 100%, 0); }
}
.v-sheet--closing .v-sheet__panel {
  animation: v-sheet-down 180ms var(--v-ease-in-out) both;
}
```

配套：

- 遮罩淡入 260ms，淡出 180ms。
- JS 关闭定时器 200ms，与出场动画对齐；不要用 0ms 直接卸载。
- 关闭时先改变量、再卸载节点；否则没有出场动画。
- 浮层打开时锁页面滚动，关闭时释放。
- 关闭后焦点回到触发按钮。

---

## 6. 骨架与加载

```css
@keyframes v-shimmer {
  0%        { transform: translate3d(-110%, 0, 0); }
  55%, 100% { transform: translate3d(120%, 0, 0); }
}
```

- 用伪元素扫光，不要动背景位置（`background-position` 会触发重绘）。
- 每行错峰 90ms，但不要超过 8 行。
- 骨架与真实内容同高；否则数据到达会跳。
- 加载超过 800ms 才显示骨架；太快会闪。

---

## 7. 轻提示

```css
.v-feedback {
  opacity: 0;
  transform: translate3d(-50%, -8px, 0) scale(.96);
  transition: opacity 260ms ease, transform 260ms var(--v-ease-spring);
}
.v-feedback--show {
  opacity: 1;
  transform: translate3d(-50%, 0, 0) scale(1);
}
```

- 顶部居中，避开状态栏；`top: calc(48px + env(safe-area-inset-top))`。
- 自动消失 1800ms；有关键操作时可 2200ms。
- 不要同时弹多个；后一条覆盖前一条，并重置定时器。
- 重要错误不要只用轻提示；页面内要有可重试的错误态。

---

## 8. 触感

触感是移动端应用的增强，不是核心反馈：

- 只在「有结果」的动作上触发：确认、领取、支付。
- 不要每次筛选切换都触发。
- 不支持触感的设备必须静默降级。
- 同一次交互不要连续触发两次。

具体的触发 API 由宿主应用或框架提供；套件不依赖任何平台接口。

---

## 9. 重播

开发或演示需要重播时，不要重建页面：

```js
VermilionUI.replay(document.querySelector('#page'));
```

```css
.v-replay .v-rise,
.v-replay .v-fade,
.v-replay .v-scale-in {
  animation: none !important;
}
```

给容器加 `.v-replay` 90ms 再移除，动画会重新开始；节点不重建，状态不丢。

---

## 10. 减弱动效

```css
@media (prefers-reduced-motion: reduce) {
  .v-rise,
  .v-fade,
  .v-scale-in,
  .v-breathe,
  .v-sheen::after {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
```

还要：

- 不要用动画作为内容出现的唯一条件。
- 自动轮播/呼吸动画在减弱动效时停止。
- 浮层仍然可以出现/消失，但用淡入淡出或直接切换。

---

## 11. 性能

- `will-change` 只给正在动的 Hero/浮层，动画结束后移除；不要全页加。
- 一屏同时动画元素 ≤ 6；超过就分组。
- `backdrop-filter` 不同时叠 3 层；低端设备降级为实色。
- 不要用 `setInterval` 驱动动画；CSS 动画交给合成层。
- 不要在 `scroll` 事件里频繁更新布局；使用节流或纯 CSS。
- 动画期间不要频繁更新 DOM 状态；一次设置到位。
- 用浏览器性能面板看帧率；掉帧就减元素、减模糊、减同时动画数。

---

## 12. 常见 bug

| 现象 | 原因 | 修法 |
|---|---|---|
| 浮层关闭直接消失 | 先卸载节点再动画 | 先加 closing 类，定时器后再隐藏 |
| 浮层关闭后还能点 | 遮罩已隐藏但节点在 | 动画结束设 `hidden` |
| 入场闪一下再动 | 首帧样式未生效 | `animation-fill-mode: both` |
| 动画结束元素消失 | `forwards` 与 `both` 用错 | 用 `both` |
| 页面退出后定时器还在跑 | 没清理 | 关闭/卸载/路由切换时清 `setTimeout` |
| 低端设备卡顿 | 动画 width/height/模糊 | 只动 transform/opacity，减少 backdrop-filter |
| 重播无效 | 只改数据没移除类 | 加 `.v-replay` 一帧再移除 |
| 浮层打开背景还能滚 | 没锁滚动 | `document.documentElement.style.overflow='hidden'` |
