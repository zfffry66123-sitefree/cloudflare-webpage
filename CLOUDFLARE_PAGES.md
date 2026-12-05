# Cloudflare Pages 静态生成部署

本项目使用 Nuxt SSG 生成静态 HTML，输出目录为 `.output/public`。`nuxt.config.ts` 已显式预渲染当前页面：首页、关于、产品、解决方案、新闻和联系页面，并会继续从页面链接中发现可预渲染路由。

## Cloudflare Pages 配置

在 Cloudflare 控制台进入 **Workers & Pages → Create → Pages → Connect to Git**，选择本仓库，并设置：

- 生产分支：`main`
- 根目录：仓库根目录
- 构建命令：`pnpm run generate`
- 构建输出目录：`.output/public`
- Node.js 版本：22 或更高（Nuxt 依赖要求支持的 Node 版本）
- 环境变量：`NUXT_PUBLIC_SITE_URL=https://你的正式域名`

连接 GitHub 后，推送到 `main` 会触发生产构建；其他分支可用于预览部署。首次部署后，可在 Pages 项目中绑定自定义域名。

`wrangler.jsonc` 中的 `pages_build_output_dir` 表明这是 Pages 静态站点输出目录；它不再配置 Worker 的 `main` 入口。Git 集成的构建和自动部署仍需在 Cloudflare 控制台连接仓库并完成上述设置。

## 本地验证

```bash
pnpm install --frozen-lockfile
pnpm run generate
```

检查 `.output/public` 中是否生成 `index.html` 以及 `about`、`products`、`solutions`、`news`、`contact` 页面内容。

新增动态路由（例如 `/news/[slug]`）时，必须在构建时提供具体 slug，并把它们加入 `nitro.prerender.routes`，否则对应 URL 不会自动生成静态页面。联系表单等服务端 API 也不会由纯静态输出提供，需要另行接入 Worker 或外部服务。
