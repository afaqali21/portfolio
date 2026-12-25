# Afaq Ali — Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS. Deploys to Vercel with no extra config.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Editing content

| What | Where |
| --- | --- |
| All text, stats, experience, services, projects, case studies, reviews, contact links | `portfolio-data.json` |
| Project screenshots | `public/shots/` (referenced by `image` in the JSON) |
| CV for the "Download CV" buttons | `public/Afaq-Ali-CV.pdf` |
| Accent colour | `--accent` at the top of `src/app/globals.css` |
| Content types | `src/types.ts` |
| Favicon / social share image | `src/app/icon.svg`, `src/app/opengraph-image.tsx` |

Filter tab counts are calculated from the projects in the JSON, so adding a project updates them automatically.

## Site URL

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://yourdomain.com`) in Vercel → Project → Settings → Environment Variables.
It's used for the sitemap, robots.txt and Open Graph links. Without it, Vercel's production URL is used.
