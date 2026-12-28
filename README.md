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

## AI chat

Claude answers the questions that visitors type in the chat box. It reads the prices, the FAQ and the projects from `src/data`, so it needs no separate update. The buttons in the chat box use prepared answers, which cost nothing. If the AI does not answer, the chat box shows a prepared answer.

The chat needs an API key from the [Claude Console](https://platform.claude.com). To turn it on:

1. In the Claude Console, make a workspace for the site and give it a monthly spending limit.
2. Create an API key in that workspace.
3. Run `npx wrangler secret put ANTHROPIC_API_KEY` in the project folder, and paste the key when it asks. You need access to the Cloudflare account.

To turn the AI off, run `npx wrangler secret delete ANTHROPIC_API_KEY`.

`npm run dev` shows prepared answers only. To try the AI on your computer:

1. Put `ANTHROPIC_API_KEY=your-key` in a file named `.env`. Git ignores this file.
2. Run `npm run build`.
3. Run `npx wrangler dev`.

## Change the content

| To change | Edit |
|---|---|
| Reviews and payment proof | `src/data/reviews.ts` |
| Projects | `src/data/projects.ts`, with pictures in `public/assets/projects` |
| Services and prices | `src/data/services.ts` |
| Questions and answers | `src/data/faq.ts` |
| Prices, About and FAQ pages | the matching file in `src/pages` |
| Site address, message links, dollar rate, form address | `src/config.ts` |
| Prepared chat answers | `src/scripts/chat.js` |
| Instructions for the AI chat | `worker/prompt.ts` |
| Other text on the page | the matching file in `src/components` |

### Add a project

1. Make sure that the client agreed to show the work. Hide faces and names unless the client agreed to show them.
2. Put the pictures in `public/assets/projects`. Tall pictures are 640 x 720 and wide pictures are 960 x 600.
3. If the project has a video, upload it to YouTube as "Unlisted". "Private" videos do not play on the site.
4. In `src/data/projects.ts`, copy a block to the top of the list and change its text.
5. Run `npm run build`. It stops with a message if the service, the review name or the video link is wrong.

The build creates the project page and updates the lists. A service with no projects shows a message with a quote button, and Google does not list its page.

One block can have these optional parts:

| Part | Use |
|---|---|
| `pairs` | Before and after pictures. The card shows the first pair. |
| `pictures` | Other pictures. If there is a video, the first one is its cover. |
| `video` | A YouTube link, such as `{ youtube: "https://youtu.be/..." }`. Add `vertical: true` for Reels and Shorts. |
| `searchText` | The text under the title in Google, up to 155 characters. |
| `homeSpot` | The place of the project on the home page, from 1 to 6. To feature a new project, move the number from an old one. |
| `review` | The name of the client in `src/data/reviews.ts`. |

This repository is public. Do not put passwords, API keys or private client details in it.
