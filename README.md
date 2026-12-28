# gaminginit

The website for the gaminginit gaming community, at [gaminginit.com](https://gaminginit.com). gaminginit closed on
24 November 2026, so the site is now a single thank-you page with the server's final lifetime stats.

Plain HTML, CSS and JavaScript in `public/`. No build step, no framework, no third-party requests, and no bot: the
numbers are a saved copy in `public/data/lifetime.json`, taken from the
WARDOGS Discord bot's `GET /api/lifetime` before it was switched off (see `gaminginit-bot`'s README).

## Pages

| Page | What it is |
| ---- | ---------- |
| `/` | A thank you, and the final lifetime stats: players, hours, matches, records, regulars, busiest times and favourite maps |

Every old page (`/stats`, `/live`, `/leaderboard`, `/discord` and so on) redirects to `/` (`public/_redirects`).

## The numbers

The numbers are final: `public/data/lifetime.json` is a saved copy from the bot (to 18 November 2026) and nothing
updates it. The bot is deleted, so there is nothing to fetch. The average visit is every visit since 5 October, from
`daily.csv`. It replaced the bot's "typical stay", which counted near-empty days the same as busy ones.

## The download

`public/data/download/` is the same records as CSV files for anyone to analyse, with a ZIP of all of them. They came from
the bot's staff export (`GET /api/admin/lifetime.csv`) on 28 December 2026. `README.txt` there says what each column means.
There are no names or IDs, and at least 10 players share every row of `players.csv` (`test/download.test.js` checks both).
Discord and moderation counts were taken out. If a CSV changes, make the ZIP again.

## Try it locally

```bash
pnpm install
pnpm start   # serves public/ on http://localhost:3000
pnpm test    # Node's built-in test runner
```

`public/js/app.js` draws the page. The formatting logic is in `public/js/format.js`, which the tests cover, and the
charts are in `charts.js` and `trends.js`.

## Deploy

Every push to `main` deploys the site once the tests pass, through
[ideaSquared/shipper](https://github.com/ideaSquared/shipper) (`ship.yaml`), as the `wardogs-community-site`
Cloudflare Worker. It then checks the home page answers and rolls back if it doesn't. To deploy `main` again without a
new commit, run `ship deploy gaminginit`, or Actions → CI → Run workflow.
