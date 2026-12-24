# 05 · 文字边界：按钮永不出格

## 1. 为什么会溢出

文字跑出按钮，通常不是「文案太长」，而是下面六个原因叠加：

1. **浏览器对 `button` 的默认样式没清**：不同浏览器的 padding、边框、字体、行高不一致，不 reset 就算不准。
2. **固定高度**：`height: 44px` 配两行文字，必然溢出或裁切。
3. **flex 子项 `min-width: auto`**：文字项不肯收缩，把图标/按钮撑破。
4. **`white-space: nowrap` 却没有 `text-overflow`**：文字直接画出容器。
5. **固定宽度 + 长文案**：140px 的按钮放 12 个汉字，神仙也排不下。
6. **字体度量**：中文全角、英文长单词、系统字体、用户放大字体，都会让设计稿刚好在真实设备上溢出。

---

## 2. 按钮必须 reset

```css
.v-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  margin: 0;
  padding: 0 18px;
  min-width: 80px;
  min-height: 44px;      /* 关键：不是 height */
  max-width: 100%;
  border: 0;
  border-radius: 999px;
  background: transparent;
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: .25px;
  text-align: center;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
}
```

如果只记一件事：**`min-height` + label 的 `min-width:0` + 按钮自带 padding 归零**。

---

## 3. 三种文字策略

### A. 单行省略（默认，适合 CTA/列表按钮）

```css
.label {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

适合：`立即兑换`、`确认下单`、`保存`。  
不适合：必须让用户看全的「法律条款同意」「长产品名」。

### B. 两行折行（适合长文案/多语言）

```css
.label--wrap {
  white-space: normal;
  word-break: break-word;
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  text-align: center;
}
```

按钮同步：

```css
.v-button--wrap {
  min-height: 44px;
  padding: 10px 16px;
  border-radius: 14px;
}
```

适合：`立即领取新人专享优惠券`、`Claim the new-member welcome voucher`。  
规则：超过 8 个汉字就考虑 wrap；超过 14 个汉字考虑缩短文案，而不是继续加行。

### C. 缩短文案（最好的策略）

| 太长 | 更好 |
|---|---|
| 点击这里立即领取新人专享优惠券 | 领取新人券 |
| 确认并继续下一步操作 | 确认并继续 |
| 使用账号快速登录 | 快捷登录 |
| 查看全部会员权益详情 | 全部权益 |

**先改文案，再改样式。** 一个按钮塞 18 个字，本身就是信息设计失败。

---

## 4. 布局安全

### flex 子项

```css
.row { display: flex; align-items: center; }
.row__icon { flex-shrink: 0; }
.row__body { flex: 1; min-width: 0; }  /* 必须 */
.row__tag { flex-shrink: 0; }
```

没有 `min-width:0`，`row__body` 会按内容最小宽度撑开，把右侧标签挤出去。

### 固定宽度

- 按钮默认 `width:auto`，由 padding + 内容决定；只有 `v-button--block` 才 100%。
- 不要在按钮上写 `width: 140px` 再放长文案；要固定宽度就用 wrap 或缩短文案。
- 图标按钮用宽高相等没问题，但不要放文字。

### 价格 / 数字

```html
<div class="price">
  <span class="price__currency">¥</span>
  <span class="price__amount">28</span>
  <span class="price__unit">/ cup</span>
</div>
```

```css
.price { display: flex; align-items: baseline; }
.price__amount { font-variant-numeric: tabular-nums; line-height: 1; }
```

`baseline` 对齐，金额不换行；`¥` 和单位 `flex-shrink:0`。

### 卡片 / 列表

| 位置 | 策略 |
|---|---|
| 卡片标题 | 最多 2 行，`-webkit-line-clamp: 2` |
| 列表标题 | 1 行省略 |
| 列表副标题 | 1 行省略或 2 行 |
| 标签/徽章 | 不收缩，短词 |
| 正文 | 自然换行，`word-break: break-word` |
| 输入框 | 不截断，横向滚动由原生 input 处理 |

---

## 5. 测试矩阵

### 宽度

- 320px（小屏手机）
- 375px（主流）
- 430px（大屏）
- 横屏/平板（如果支持）

### 文案

| 类型 | 样例 |
|---|---|
| 中文长 | 立即领取新人专享优惠券 |
| 中文超长 | 确认并继续下一步操作以完成会员权益领取 |
| 英文长 | Continue with your account |
| 英文超长 | Continue with your account to receive the welcome gift |
| 中英混排 | 立即 Go · 下一步 |
| 数字/金额 | ¥12,880.00 / 12,480 人已加入 |
| 动态用户名 | 晚上好，欧阳娜娜娜娜娜娜 |
| Emoji | 今天也要开心 ☕️✨ |
| 空/缺省 | — / 暂无 / 未设置 |

### 状态

- 正常 / hover / pressed / loading / disabled
- 两行 / 单行 / 省略
- 放大字体
- 键盘弹起 / 浮层打开 / 安全区

### 真实设备

在浏览器中把视口切到 320px，再用真实设备看一次。模拟器的字体度量和真实设备不完全一致，尤其是系统字体与缩放设置。

---

## 6. 自动检查

运行：

```bash
node scripts/validate.mjs
```

它会检查：

- 按钮变体是否使用固定 `height`（应使用 `min-height`）
- 按钮 label 是否有 `min-width:0` / `overflow`
- 是否存在固定的 `white-space:nowrap` 但没有 `text-overflow`
- HTML 标签是否闭合、CSS 花括号是否平衡
- JS 是否可解析
- 文档链接是否可达

它不能替代真实浏览器；它只是把低级错误挡在提交前。

---

## 7. 手动验收步骤

1. 浏览器打开 `assets/demo/components.html`，切 320px。
2. 把按钮文案临时替换成上面「超长中文/英文」样例。
3. 看按钮：文字是否被裁、是否贴边、图标是否被挤走、按钮是否被撑出屏幕。
4. 切 430px，重复。
5. 打开系统「字体大小」最大档（如果支持），重复。
6. 截屏；恢复文案。
7. 检查所有可点元素是否有按压反馈。
8. 检查 loading/disabled 时是否还能点。

---

## 8. 常见修法

| 现象 | 原因 | 修法 |
|---|---|---|
| 文字贴边 | 原生 button padding 未清 | reset padding，按尺寸给 13–24px |
| 文字被裁一半 | 固定 height + line-height | 改 `min-height`，line-height 1.3 |
| 文字画出按钮 | 没 `overflow:hidden` | button + label 都加 |
| 单行不省略 | label 没有 `min-width:0` | 加 `min-width:0` + ellipsis |
| 两行只显示一行 | `white-space:nowrap` 还在 | wrap 模式改 `normal` |
| 图标被挤没 | 图标没 `flex-shrink:0` | 加 `flex-shrink:0` |
| 右侧标签被挤出去 | 中间列没 `min-width:0` | 中间 `flex:1; min-width:0` |
| 价格换行 | 容器太窄 / 没 baseline | `display:flex; align-items:baseline; white-space:nowrap` |
| 英文长单词溢出 | 没有 break | wrap 模式 `overflow-wrap:anywhere` |
| 真实设备比模拟器宽 | 字体度量差异 | 留 10–15% 余量，或缩短文案 |

---

## 9. 对比度

- 正文/小字：≥ 4.5:1
- 大字（常规 24px 以上，或粗体 18.66px 以上）：≥ 3:1
- 白字压朱砂渐变：检查最深端 `#B01A18`，对比约 6.5:1，安全。
- 金底必须配 `#3A2300`，不要白字。
- 浅灰辅助字 `#8C7A71` 在暖底上约 3.5:1；只用于非关键信息，不要用于正文。

## 10. 一句话

**按钮的宽度由内容决定，按钮的高度由内容决定；你能控制的只有 padding、字号和文案。**
