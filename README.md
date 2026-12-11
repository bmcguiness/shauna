# shauna.mcguiness.net

Author website for Shauna McGuiness. Next.js (static), Tailwind CSS, hosted on Vercel. Same setup as brian.mcguiness.net.

## Edit content

- **Books, descriptions, reviews and Amazon links:** `src/content/books.ts`. The new release shown at the top of the page is `featured`; the quotes under it are `praise`.
- **About and contact text:** `src/app/page.tsx`.
- **Short stories & poetry (anthologies):** the `anthologies` list in `src/content/books.ts`.
- **Covers:** `public/images/books/` and `public/images/anthologies/`. **Author photo:** `public/images/shauna.jpg`.
- **Colors and fonts:** `src/app/globals.css` (colors are taken from the *In Passing* cover) and `src/app/layout.tsx`.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000 (it also prints a Network address for phones on your Wi-Fi)
npm run build   # what Vercel runs
```

## Deploy

1. Import `bmcguiness/shauna` in Vercel. It detects Next.js on its own.
2. Vercel → Project → Settings → Domains: add `shauna.mcguiness.net`.
3. Squarespace DNS for `mcguiness.net`: add a **CNAME** record, host `shauna` → `cname.vercel-dns.com`.
