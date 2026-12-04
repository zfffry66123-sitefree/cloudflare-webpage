# 企业官网初始化项目

基于项目约定搭建的 Nuxt 4 + TypeScript + Tailwind CSS 项目骨架，默认面向 Cloudflare Workers，并采用静态优先的页面结构。

> 当前为初始化模板。企业名称、品牌介绍、产品、案例、联系方式、正式域名等资料均未提供；上线前请替换所有占位内容，勿将示例文案当作真实业务信息。

## 项目结构

- `app/pages/`：首页及关于、产品、解决方案、新闻、联系页面。
- `app/components/layout/`：站点头部与页脚。
- `app/assets/css/`：Tailwind CSS 与全局样式。
- `public/`：静态资源和基础 robots.txt。
- `nuxt.config.ts`：Nuxt、SEO 站点配置入口及 Cloudflare Nitro preset。
- `wrangler.jsonc`：Cloudflare Workers 配置。

## 开始使用

本次初始化没有安装依赖，也没有生成锁文件。准备好环境后，可使用 npm 安装 `package.json` 中声明的依赖，再运行：

```bash
npm run dev
```

可用脚本：`dev`、`build`、`generate`、`preview`、`typecheck`。

## 发布前待办

1. 替换所有“企业名称”和待补充内容为已确认的品牌及业务资料。
2. 在 `.env` 中设置 `NUXT_PUBLIC_SITE_URL` 为正式 HTTPS 域名；canonical 会基于此配置生成。`.env` 不应提交到 Git。
3. 按实际页面和正式域名补充并验证 sitemap、robots、Open Graph 图片及 JSON-LD。
4. 需要联系表单时，再实现 Nitro API、服务端校验、反垃圾和频率限制；本模板不会收集或发送用户信息。
5. 验证 Nuxt/Nitro 生成的 Workers 构建产物与 Cloudflare 配置后再部署。本次未执行安装、类型检查、构建或部署。

Cloudflare 普通免费服务不能保证中国大陆访问速度或稳定性；正式上线前应按目标用户网络环境进行测试。
