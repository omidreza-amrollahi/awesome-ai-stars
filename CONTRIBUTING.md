# Contributing

This list is **curated from my personal GitHub stars** — every entry is a repo I starred, read, and in most cases tried. Categorization and summaries are hand-written based on each repo's README, not its GitHub "About" blurb. That bias is the point.

There's no build pipeline in this repo on purpose. The fetch + categorize + render code lives in a separate private repo because it isn't useful to fork — it requires my GitHub account and an LLM-assisted categorization step. What lives here is the **content**: the rendered README, plus the source-of-truth data files behind it.

That makes contributions look a little different.

## How to contribute

### 🌟 Suggest a tool I should know about

Open an [issue](../../issues/new?template=suggest-a-tool.md) with the repo URL and 2–4 sentences on what it does and why it belongs. If I agree, I'll star it on GitHub — and it'll show up the next time I refresh. If I'm not convinced, I'll explain why.

### ✏️ Fix an incorrect summary or category

Two paths, both fine:

1. **Issue** ([summary fix](../../issues/new?template=fix-a-summary.md) · [wrong category](../../issues/new?template=wrong-category.md)) — say what's wrong, suggest a replacement.
2. **PR directly against [`data/taxonomy.json`](./data/taxonomy.json)** — find the repo by its `owner/repo` key and edit the `summary` or `category` field. The next refresh will pick up your change. The README isn't editable directly (it's regenerated from `taxonomy.json` + `stars.json`).

### 🔴 Spot a stale or archived entry

Open an issue — the freshness dot will catch it on the next refresh, but a heads-up speeds things up.

## What won't be merged

- **Bulk additions.** This list intentionally caps growth at "things one engineer has actually evaluated". A PR adding 50 repos won't land.
- **Self-promotion.** PRs adding the contributor's own project are closed without comment unless it genuinely belongs (high bar — open an issue first).
- **Edits to `README.md` directly.** It's regenerated from `data/`. Edit `data/taxonomy.json` instead, or open an issue.

## What's in this repo

```
README.md                  - root index: hero + links to each group folder
stack/README.md            - 🏗 The Stack: building blocks
interface/README.md        - 🎨 Interface: chat UIs, voice, components
build-quality/README.md    - 🛠 Eval, observability, prompt engineering
specialized-agents/README.md - 🤖 Coding, browser, research agents
learn/README.md            - 📚 Tutorials + reference architectures
adjacent/README.md         - 🔬 Classical NLP, CV, time series, AutoML
fullstack/README.md        - 🚀 Runnable end-to-end LLM apps
data/stars.json            - source of truth: my starred repos with metadata
data/taxonomy.json         - categorization assignments (one entry per repo)
.github/                   - issue templates
LICENSE                    - MIT
```

The folder structure mirrors the top-level `groups` in the build pipeline's taxonomy. Per-group READMEs are regenerated from `data/taxonomy.json` whenever I refresh — don't edit them directly.

## License

MIT. See [LICENSE](./LICENSE). The list itself (README) and the `data/*.json` files are also MIT-licensed — fork and remix freely.
