# Contributing

This list is **curated from my personal GitHub stars** — that's the differentiator from generic "awesome" lists. Every entry is something I starred, read, and (in most cases) tried. The categorization and one-line summaries are hand-written based on each repo's README, not the GitHub "About" blurb.

That bias is the feature. But it also means contributions look a little different here.

## What's welcome

- **Fix an incorrect summary.** If a tool's "what it does" line is wrong or misleading, open a PR editing `data/taxonomy.json` directly. Mention what you'd change in the description.
- **Suggest a better category.** Same path — edit the `category` field in `data/taxonomy.json`.
- **Suggest a tool I should know about.** Open an issue with the repo URL and 2–3 sentences on why it belongs here. If I agree and end up using or evaluating it, I'll star it and it'll show up in the next refresh.
- **Spot a stale entry.** If a tool is now archived/abandoned and the freshness dot says otherwise, open an issue — the next `npm run refresh` will fix it, but a heads-up helps.

## What's not

- **Bulk additions.** This list intentionally caps growth at "things one engineer has actually evaluated". A PR adding 50 new repos won't be merged.
- **Adding the project itself to the list.** Self-promotion PRs are closed without comment.

## How the build works

```
scripts/fetch-stars.js     → data/stars.json       (my GitHub stars, via GraphQL)
scripts/fetch-readmes.js   → data/readmes/         (cached READMEs, gitignored)
scripts/prepare-batches.js → data/batches/         (input for categorization, gitignored)
scripts/merge-categorized.js → data/taxonomy.json  (the assignments)
scripts/generate-readme.js → README.md             (the rendered list)
```

`data/taxonomy.json` is the only persisted output of the categorization step — that's the file to edit if you want to change a summary or category.

## License

MIT. See [LICENSE](./LICENSE).
