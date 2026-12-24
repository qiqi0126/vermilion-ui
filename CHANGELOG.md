# Changelog · 更新日志

All notable changes to Vermilion UI are documented here.  
Vermilion UI 的重要变更记录如下。

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).  
格式参考 Keep a Changelog，版本遵循语义化版本。

## [1.0.0] — 2026-12-24

### Added / 新增

- **Skill entry** — bilingual `SKILL.md` with art direction, workflow, text contract, motion rules, aesthetic gate and delivery format. / 双语 `SKILL.md`，包含审美方向、工作流、文字合同、动效规则、审美门禁与交付格式。
- **Design tokens** — color, type, radius, spacing, shadow and motion tokens in `assets/kit/css/tokens.css`. / 颜色、字号、圆角、间距、阴影与动效 token。
- **Base and motion** — `.v-page`, `.v-container`, `.v-glass`, utilities, keyframes and reduced-motion fallbacks. / 基础类、工具类、关键帧与减弱动效支持。
- **Nine components** — button, card, chip, sheet, navbar, seal, skeleton, feedback and field. / 九个组件：按钮、卡片、胶囊、浮层、导航栏、朱砂印、骨架屏、轻提示、表单输入。
- **Interaction helper** — optional `VermilionUI` API for toast, sheet and replay. / 可选 `VermilionUI` API：轻提示、浮层、重播。
- **Demos** — Chinese and English membership pages, component gallery, 140px text-overflow lab, cover screenshot. / 中英文会员页、组件画廊、140px 文字边界质检台、封面截图。
- **Playbooks** — nine pairs of Chinese and English guides covering art direction, tokens, components, motion, text safety, page recipes, quality gate, integration/accessibility and FAQ. / 九组中英双语手册。
- **Repository hygiene** — validator, CI workflow, issue templates, contributing guide, code of conduct, security policy and MIT license. / 校验器、CI、issue 模板、贡献指南、行为准则、安全策略与 MIT 许可。

### Quality / 质量

- Validator passes with 0 errors / 0 warnings. / 校验器 0 错误 / 0 警告。
- Demo flow exercised at 390×844: open sheet, change quantity, confirm, toast, metric update, replay motion. / 390×844 下验证浮层、数量、确认、轻提示、数据更新与动效重播。
- No runtime dependencies and no remote assets. / 无运行时依赖、无远程资源。

[1.0.0]: https://github.com/qiqi0126/vermilion-ui/releases/tag/v1.0.0
