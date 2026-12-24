# 09 · 常见问题与排障

## 1. 页面打开后样式全乱

- 检查四份 CSS 是否按 `tokens → base → motion → components` 顺序加载。
- 打开浏览器 Network，确认没有 404。
- 检查页面根节点是否有 `class="v-page"`；组件是否在 `.v-page` 内。
- 检查宿主是否把 `button` 全局重置成别的样式，覆盖了 `.v-button`。

## 2. 玻璃效果不生效

- `backdrop-filter` 在部分浏览器或低端设备不可用；这属于渐进增强。
- 确认玻璃元素背后有可见的颜色/图案，否则看不出模糊。
- 不要同时叠三层以上玻璃；性能会崩。

## 3. 按钮文字溢出 / 被裁

- 是否给按钮写了固定 `height`？改回 `min-height`。
- label 是否有 `min-width:0` 与 `overflow:hidden`？
- 长文案是否用了 `v-button--wrap`？
- 原生 `button` 的 padding 是否重置？
- 是否在按钮内放了 `div` 或块级元素？

## 4. 浮层关不掉或关掉后还能点

- 初始 `hidden` 是否设置？
- 是否通过 `VermilionUI.closeSheet` 关闭，并在 200ms 后 `hidden=true`？
- 是否有两套状态同时在控制浮层（例如 CSS class 与 React `if` 冲突）？
- 关闭后是否释放 `document.documentElement.style.overflow`？

## 5. 浮层打开时背景还能滚

- `openSheet` 会设置 `document.documentElement.style.overflow='hidden'`；如果你自己实现，记得加。
- 如果浮层内部需要滚动，在 `.v-sheet__body` 内放滚动容器，不要让整个浮层滚动。

## 6. 入场动画不播放或闪一下

- 元素是否使用了 `v-rise`？动画延迟是否通过内联 `animation-delay` 设置？
- `animation-fill-mode` 是否为 `both`？
- 是否在页面加载后过晚添加 `v-rise`？首屏内容应该默认带类。
- 系统是否开启了 `prefers-reduced-motion`？

## 7. 金底白字看起来不高级

金色配白字对比度不足。改用深色文字 `#3A2300` 或 `#6B4300`，或者把金色只作为描边/小徽章。

## 8. 页面看起来像「模板」

常见原因：

- 每个模块一样重；缺少 Hero。
- 金色和红色面积过大。
- 玻璃层太多。
- 记忆点出现超过两次。
- 所有卡片都是同一个圆角、同一种阴影。
- 没有编辑感字体或数字层级。

先删掉一个模块，再降低金色面积，再选一个母题只出现一次。

## 9. 320px 下出现横向滚动条

用浏览器 Elements 面板逐个检查超宽元素：

- 固定宽度大于容器；
- `white-space:nowrap` 的长文本；
- 负 margin；
- 绝对定位超出边界；
- `100vw` 元素。

`overflow-x:hidden` 只能遮住问题，不能解决布局。

## 10. 换品牌色后部分组件没变

- 是否只在页面里改了 `--v-red-500`，但渐变 `--v-red-grad` 仍是旧的？
- 是否有写死的十六进制值？
- 是否在组件作用域里重新定义了同名变量？

## 11. 需要暗色模式怎么办

本仓库不附带半套暗色。先定义 `[data-theme="dark"]` 的完整 token，重新校对比度、玻璃、阴影和金色，再在真实设备上验收。

## 12. 能不能只复制一个组件

可以。`components.css` 是按组件分节的，只复制对应小节即可；同时复制 `tokens.css` 与 `base.css` 中依赖的变量/基础类。不要复制整份 `components.css` 后又覆盖同名类。

## 13. 校验器报 bilingual mismatch

`docs/zh` 与 `docs/en` 的文件名必须一一对应。新增一篇中文文档时，同时新增同名英文文档，并更新 README 与 SKILL 的索引。

## 14. 校验器报 banned term

仓库不允许出现平台专属词、旧单位或历史命名。把相关表述改成通用的 Web/移动端开发术语，再重新运行 `node scripts/validate.mjs`。

## 15. 如何贡献新组件

1. 在 `assets/kit/css/components.css` 增加对应小节，类名以 `v-` 开头，变量以 `--v-` 开头。
2. 在 `assets/demo/components.html` 增加变体、长文案、禁用/加载态示例。
3. 在 `docs/zh/03-components.md` 与 `docs/en/03-components.md` 补文档。
4. 运行 `node scripts/validate.mjs`。
5. 在真实浏览器检查 320/375/430 与 `prefers-reduced-motion`。
