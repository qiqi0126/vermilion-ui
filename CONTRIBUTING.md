# Contributing · 贡献指南

Thank you for helping Vermilion UI become a better design-engineering skill.  
感谢你帮助 Vermilion UI 成为更好的界面设计 / 实现技能。

## Ground rules / 基本原则

- Keep the repository **generic and framework-agnostic**. Do not add vendor-exclusive APIs, platform-specific units or product names.
- Keep the kit **dependency-free**: plain CSS and native JavaScript. No build step is required to view the demos.
- Preserve the `v-*` class prefix and the `--v-*` variable namespace. Do not overwrite host design systems.
- Every guide, example and repository document must exist in **Chinese and English**.
- Put real content in every file. Do not leave unfinished markers or empty placeholders.

## Before you start / 开始之前

1. Open `assets/demo/index.html`, `assets/demo/index.en.html` and `assets/demo/components.html` in a modern browser.
2. Run `node scripts/validate.mjs` and confirm the baseline is clean.
3. For a visual change, capture before/after screenshots at 390×844 and 320px when the change is relevant.

## Making a change / 提交改动

1. **Tokens** — edit `assets/kit/css/tokens.css` only. Do not hard-code colors in component files.
2. **Components** — add a clearly separated section in `assets/kit/css/components.css`; use `v-` classes and `--v-` variables.
3. **Markup examples** — update `assets/demo/components.html` with normal, long-copy, loading and disabled states.
4. **Documentation** — update both `docs/zh/03-components.md` and `docs/en/03-components.md` when a component changes.
5. **Screenshots** — refresh `assets/demo/showcase.png` when the default demo changes.
6. **Validation** — run `node scripts/validate.mjs` and confirm `0 errors / 0 warnings`.

## Documentation pairs / 双语文档配对

| Chinese | English |
|---|---|
| `docs/zh/01-art-direction.md` | `docs/en/01-art-direction.md` |
| `docs/zh/02-design-tokens.md` | `docs/en/02-design-tokens.md` |
| `docs/zh/03-components.md` | `docs/en/03-components.md` |
| `docs/zh/04-motion.md` | `docs/en/04-motion.md` |
| `docs/zh/05-text-safety.md` | `docs/en/05-text-safety.md` |
| `docs/zh/06-page-recipes.md` | `docs/en/06-page-recipes.md` |
| `docs/zh/07-quality-gate.md` | `docs/en/07-quality-gate.md` |
| `docs/zh/08-integration-accessibility.md` | `docs/en/08-integration-accessibility.md` |
| `docs/zh/09-faq.md` | `docs/en/09-faq.md` |

When you add a file, add the matching file in the other language and update both README indexes and `SKILL.md`.

## Commit style / 提交信息

Use a short imperative subject, optionally bilingual:

```text
feat: add compact button size / 增加紧凑按钮尺寸
fix: keep wrapped label inside the pill / 修复换行按钮文字溢出
docs: expand motion performance notes / 补充动效性能说明
```

## Pull request checklist / PR 检查清单

- [ ] `node scripts/validate.mjs` passes with 0 errors / 0 warnings.
- [ ] Demo pages have no console errors.
- [ ] 320/375/430 widths checked for the affected UI.
- [ ] Long Chinese and English copy checked.
- [ ] Loading, disabled, empty and error states checked where relevant.
- [ ] Keyboard focus and `prefers-reduced-motion` checked.
- [ ] Chinese and English docs updated together.
- [ ] No temporary files, local screenshots or secrets included.

## Design review / 设计评审

A change is accepted when it improves clarity, hierarchy or robustness without turning the default look into decoration for its own sake. Removing a module or a line is a valid contribution when it makes the page stronger.

## License / 许可

By contributing, you agree that your contribution is released under the [MIT License](LICENSE).
