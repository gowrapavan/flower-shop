# flowerstoreguntur (temporary redirect)

A one-page "We've moved" screen with a blooming-flower animation. After 4 seconds it forwards visitors to the new shop. Any path shows the same page.

`index.html` is never edited per host. `build.js` copies it to `dist/` and swaps the target URL.

| Host | Setup | Redirects to |
|------|-------|--------------|
| Netlify (`flower-shop.netlify.app`) | nothing to add | https://getflowerdaily.netlify.app/ |
| Vercel (`flower-shop.vercel.app`) | env var `REDIRECT_URL=https://getflowerdaily.vercel.app/` | https://getflowerdaily.vercel.app/ |

Vercel: Project -> Settings -> Environment Variables -> add `REDIRECT_URL`, then redeploy.

Local test: copy `.env.example` to `.env`, run `node build.js`, open `dist/index.html`.

Keep this repo until every resume and profile link points to the new address.