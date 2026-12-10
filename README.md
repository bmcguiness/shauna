# shauna.mcguiness.net

Author website for Shauna McGuiness. Plain static HTML/CSS, with no build step.

## Files

- `index.html`: the whole site (hero for *In Passing*, praise, books, about, contact)
- `styles.css`, `main.js`, `favicon.svg`
- `img/`: book covers and author photo
- `scripts/fetch-images.sh`: one-time download of covers and photo from the old Wix site

## Images

```bash
bash scripts/fetch-images.sh
```

Then add the **In Passing** cover as `img/in-passing.jpg` (portrait, about 600×960).
It is also used as the social share image. Until it's added, a typographic stand-in cover is shown.

## Preview locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Deploy (Vercel)

1. Import the `bmcguiness/shauna` repo in Vercel. Framework preset: **Other**, with no build command and the output directory set to the root.
2. In Vercel → Project → Settings → Domains, add `shauna.mcguiness.net`.
3. In Squarespace DNS for `mcguiness.net`, add a **CNAME** record: host `shauna` → `cname.vercel-dns.com`.

## Updating

- New book: copy one `<article class="book">` block in `index.html`, then update the cover, text and Amazon link (`https://www.amazon.com/dp/<ASIN>`).
- New review: use a short excerpt with the reviewer's name and where it was posted (Amazon or Goodreads).
