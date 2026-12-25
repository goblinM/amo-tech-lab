# AmoLabs

## V2 · Night Atlas（默认）

运行 `npm ci` 安装依赖，`npm run dev` 启动新版。根路径不提供选岗页，两个独立入口为 `/product/` 和 `/engineering/`。
`npm run build` 仅发布两个岗位及共用资源，排除目录页与 v5，添加 404 和 noindex 响应头，运行 `npm run preview` 预览。

后续更新时用新包完整替换 v2/，确认 v2/dist 下包含两个岗位入口，并核对 build-v2.mjs 的资源列表，再重新构建。v2/dist 是随仓库保存的站点源文件，根目录 dist 是可重新生成的发布目录。修改后重新启动 npm run dev。两个地址均公开，未设置身份验证。模板和验证工具见 [V2 说明](v2/README.md)。

## V1 · AMO Engineering Lab

原 React 项目保留在根目录。使用 `npm run dev:v1` 开发，`npm run build:v1` 构建到 dist-v1，`npm run preview:v1` 预览。默认发布不包含 V1。



- Change section order in `src/App.tsx` and section layouts in `src/components/`.
- Edit bilingual project data in `src/data/portfolio.ts` and interface text in `src/i18n.tsx`.
- Update styles in `src/styles/globals.css` and published images in `public/assets/`.
- Keep resumes and personal notes in the Git-ignored `private/` folder. Vite copies everything in `public/` into the production build.

## Cloudflare Pages deployment

Connect this repository through **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.

Use these build settings:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | `Vite` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |

No environment variables are required.

After the first deployment, open **Pages project → Custom domains → Set up a domain** and add the purchased domain. For an apex domain, move the domain's nameservers to the nameservers assigned by Cloudflare. For a subdomain, associate it in Pages first and then use the requested CNAME record.

The resume PDF files are intentionally excluded from Git and production because they contain personal contact information and the public download controls are disabled.
