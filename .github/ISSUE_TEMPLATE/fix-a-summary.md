---
name: ✏️ Fix an inaccurate summary
about: A "what it does" line is wrong or misleading
title: 'Summary fix: <owner/repo>'
labels: fix
---

**Repo:**
<!-- e.g. langflow-ai/langflow -->

**Current summary (copy from README.md):**
<!-- > Visual builder for LLM workflows… -->

**What's wrong:**
<!-- e.g. claims feature X but X was removed in v2; conflates two concepts. -->

**Suggested replacement (1–2 sentences):**
<!-- Honest, concrete, no marketing fluff. -->

---

Or, if you'd rather edit directly: open a PR against [`data/taxonomy.json`](../data/taxonomy.json) — find the repo by its `owner/repo` key and edit the `summary` field.
