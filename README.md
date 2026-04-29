# the-ai-builder

> Hand-curated reference of GitHub repos for engineers building LLM apps. Organized by where each tool sits in your stack — pick a layer, find the picks, ship.

**455 curated repos · 30 categories · last refreshed 2026-04-27**

Every entry has a hand-written summary written from the actual README (not the GitHub About blurb), a freshness signal (🟢/🟡/🔴), and the most-used picks call out who they're for. The taxonomy is built around the layers of an LLM application — models, frameworks, agents, memory, retrieval, eval, observability — not around how things sound on a launch tweet.

---

## 🧭 Pick a layer

| Group | Focus | Repos |
|-------|-------|------:|
| [🏗 The Stack](./stack) | The building blocks of an LLM app. Pick one from each row as you compose your stack. | 123 |
| [🎨 Interface](./interface) | How users (or other agents) talk to your LLM app. | 22 |
| [🛠 Build Quality](./build-quality) | Tools you reach for after the prototype works but before you trust it in production. | 41 |
| [🤖 Specialized Agents](./specialized-agents) | Pre-built agents for common high-value tasks. Use as products or read the source as reference architectures. | 82 |
| [📚 Learn From Examples](./learn) | Repos where the value is in reading the source, not running the binary. | 101 |
| [🔬 Adjacent Domains](./adjacent) | Not strictly LLM tooling, but useful when your AI app reaches into these areas. | 51 |
| [🚀 Full-Stack Apps](./fullstack) | Complete, runnable LLM apps — clone, configure, ship. | 35 |

---

## 🪧 How to use this list

Click a group above. Inside each group folder you'll find a README with cards for the top 5 picks per category (with a "Use if…" line) and a collapsible table for the long tail. Freshness dots: 🟢 active push within 3 months, 🟡 quiet 3–12 months, 🔴 dormant or archived. Stars are point-in-time as of the last refresh.

This is curated from my **personal** GitHub stars. If a tool you'd expect isn't here, it's because I haven't starred it yet, not because I think it's bad.

## 📡 How it works

The starred repos live in [`data/stars.json`](./data/stars.json) (auto-refreshed from my GitHub via GraphQL). Categorization and summaries live in [`data/taxonomy.json`](./data/taxonomy.json) — that's the file to PR against if you want to fix something. The READMEs in each group folder are regenerated from those two files; don't edit them directly.

## 🤝 Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). Three contribution paths: suggest a tool via [issue](../../issues/new?template=suggest-a-tool.md), fix a summary via [issue](../../issues/new?template=fix-a-summary.md) or PR against `data/taxonomy.json`, suggest a different category via [issue](../../issues/new?template=wrong-category.md) or PR.

_Last refreshed: 2026-04-27_
