# Security Policy · 安全策略

## Supported versions / 支持版本

| Version | Supported |
|---|---|
| 1.x | Yes / 是 |

## Reporting a vulnerability / 报告漏洞

Please use GitHub's **private vulnerability reporting** on this repository (Security → Report a vulnerability). Do not open a public issue.  
请使用本仓库 GitHub 的 **私密漏洞报告**（Security → Report a vulnerability），不要公开提交 issue。

Include:

- affected file, demo or browser version;
- a minimal reproduction;
- the impact you believe is possible;
- any suggested fix.

请包含：受影响的文件/演示/浏览器版本、最小复现、可能的影响、可选修复建议。

## What to expect / 处理预期

- Acknowledgement within 7 days.
- A status update after initial triage.
- Credit in the changelog if you want it.

- 7 天内确认收到。
- 初步判断后同步状态。
- 修复后可在 changelog 中署名。

## Scope / 范围

This repository contains front-end CSS, HTML demos and small JavaScript helpers. Relevant issues include:

- cross-site scripting through demo inputs or helper APIs;
- unsafe HTML injection in `VermilionUI.showToast` (it only accepts fixed icon markup generated internally and writes user text with `textContent`);
- dependency or link-integrity problems;
- privacy leaks in screenshots or examples.

本仓库包含前端 CSS、HTML 演示与小型 JavaScript 辅助脚本。相关风险包括：演示输入或辅助 API 导致的跨站脚本、`VermilionUI.showToast` 的不安全 HTML 注入（它只写入内部固定图标标记，用户文本使用 `textContent`）、依赖或链接完整性问题、截图或示例中的隐私泄露。

## Out of scope / 不在范围

- Vulnerabilities that require a compromised browser or extension.
- Issues in third-party sites linked from the docs.
- Visual preferences without a security impact.

- 需要已被攻破的浏览器或扩展才能触发的问题。
- 文档外链第三方站点自身的问题。
- 没有安全影响的视觉偏好。
