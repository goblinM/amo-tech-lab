# AMO Engineering Lab

Personal portfolio built with Vite, React and TypeScript.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm ci
npm run build
```

The production output is generated in `dist/`.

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
