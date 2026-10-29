# OrderDesk Dashboard

Internal dashboard the support team uses to look up customer orders.
Plain Node.js (18+) with a small browser front end. There are no dependencies to install.

## Run it locally

```bash
npm start          # http://localhost:3000
npm test           # runs the unit tests
npm run check:tz   # prints filter results for "Oct 28 only" in four time zones
```

## Project layout

| Path | What it does |
| --- | --- |
| `server.js` | Serves the page and `/api/orders` |
| `data/orders.json` | Sample orders; `createdAt` is always ISO-8601 UTC |
| `src/dateFilter.js` | Date range filter shared by the browser and the tests |
| `public/` | Dashboard page, script and styles |
| `test/` | Unit tests (`node:test`) |

## Contributing

1. Branch from `main`. Name it `fix/<short-description>` or `feature/<short-description>`.
2. Every bug fix needs a regression test that fails before the fix and passes after it.
3. Run `npm test` before you push. The whole suite must pass.
4. Commit messages: a short imperative summary, for example `Fix date filter for non-UTC users`.
5. Open a pull request into `main`. Link the issue (`Fixes #1`) and describe the cause and the fix in a few sentences.
6. At least one teammate reviews before merging.
