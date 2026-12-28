# Deebugger Studios

The public website of Deebugger Studios, built with [Astro](https://astro.build).

## Run the site on your computer

You need Node.js 22.23.4 or later.

1. Run `npm install` in the project folder.
2. Run `npm run dev`.
3. Open the address that the command shows.

To make sure that the site builds without errors, run `npm run build`.

## Publish the site

Each change to `main` publishes the site to Cloudflare through `.github/workflows/deploy.yml`. The workflow needs two GitHub Actions secrets: `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`.

The `index.html` file in the project folder is not the site. It sends visitors from the old GitHub Pages address to the new one. If the site address changes, update it there and in `src/config.ts`.

## Change the content

| To change | Edit |
|---|---|
| Reviews and payment proof | `src/data/reviews.ts` |
| Work samples | `src/data/work.ts`, with pictures in `public/assets/work` |
| Services and prices | `src/data/services.ts` |
| Site address, message links, dollar rate, form address | `src/config.ts` |
| Chat answers | `src/scripts/chat.js` |
| Other text on the page | the matching file in `src/components` |

This repository is public. Do not put passwords, API keys or private client details in it.
