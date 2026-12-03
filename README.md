# 墨墨记忆卡（Markji）制卡指南

基于 **VitePress** 重构的专门制卡指南站点，抽取并重组了 `markji-faq` 中的“制卡与创作”模块（原 8 篇分散文档），消除重复与新旧口径冲突，按「快速开始 → 核心语法手册 → 模板与 AI 制卡 → 效率工作流 → 避坑与速查」五个层次组织。

## 本地运行

```bash
pnpm install
pnpm run docs:dev
```

## 构建静态站点

```bash
pnpm run docs:build
pnpm run docs:preview
```

构建产物位于 `docs/.vitepress/dist/`，可直接部署至 GitHub Pages、Cloudflare Pages 或 Vercel。如部署到 GitHub Pages 子路径（如 `https://<user>.github.io/<repo>/`），请在 `docs/.vitepress/config.mjs` 中添加 `base: '/<repo>/'`。
