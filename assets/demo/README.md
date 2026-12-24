# Demo Pages · 演示页面

Open these files directly in a modern browser. No build step is required.  
用现代浏览器直接打开即可，无需构建。

| File | Language | Purpose |
|---|---|---|
| [`index.html`](index.html) | 中文 | Membership page with hero, cards, rewards, sheet, toast and floating dock |
| [`index.en.html`](index.en.html) | English | English mirror of the same page and interactions |
| [`components.html`](components.html) | 中英双语 | Component gallery, states and 140px text-overflow lab |
| [`showcase.png`](showcase.png) | — | Cover screenshot, 390×844 mobile viewport, 2× density |
| [`sheet.png`](sheet.png) | 中文 | Confirmation sheet with quantity and total |
| [`components.png`](components.png) | 中英双语 | Full component gallery screenshot |

## Interactions to try / 可体验的交互

- Click **立即兑换 / Redeem now** to open the sheet.
- Change quantity with − / + and confirm; the button shows a loading state, the sheet closes, a toast appears and the metrics update.
- Click a reward card to claim it; click again to see the already-claimed notice.
- Click **↻ 重播动效 / ↻ Replay motion** to replay the entrance animation.
- Press `Escape` or click the mask to close the sheet.
- In `components.html`, toggle the skeleton, trigger all three toast types and type more than 12 characters in the field.

## Verified behavior / 已验证行为

- 390×844 mobile viewport, 2× density, headless Chromium (Edge).
- Sheet open/close, quantity 1→2, confirm label `确认兑换 · ¥56`, toast, metric 12→13, sheet hidden.
- No console or page errors.

## Files / 文件

- `demo.css` — page-specific styles for the membership demo.
- `gallery.css` — styles for the component gallery and text lab.
- `demo.js` — membership page logic (vanilla JS).
- `gallery.js` — gallery logic (vanilla JS).
- `index.html` / `index.en.html` / `components.html` — markup.
