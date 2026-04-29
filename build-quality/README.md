[← all groups](../README.md)

# 🛠 Build Quality

> Tools you reach for after the prototype works but before you trust it in production.

**41 repos across 4 categories**

---

## 📑 In this group

- [Evaluation](#evaluation) (17)
- [Observability & Tracing](#observability-tracing) (8)
- [Testing](#testing) (4)
- [Prompt Engineering & Optimization](#prompt-engineering-optimization) (12)

---

## Evaluation

Benchmarks and eval frameworks — score outputs, run regression suites.

#### [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo)

⭐ 20.6k · 🔷 TypeScript · 📜 MIT · 🟢 Active

> A CLI and library for evaluating, comparing, and red-teaming prompts, RAG pipelines, and agents against many providers (OpenAI, Anthropic, Gemini, Llama, etc.) using simple declarative YAML configs. Now part of OpenAI but remains MIT-licensed and open source.

`cli` `framework` `actively-maintained`

🔗 [promptfoo.dev](https://promptfoo.dev)

#### [openai/evals](https://github.com/openai/evals)

⭐ 18.3k · 🐍 Python · 🟢 Active

> OpenAI's framework and open registry for evaluating LLMs and LLM-built systems against benchmarks; you can register your own evals or run the existing curated set. Now also configurable directly from the OpenAI dashboard.

`framework` `actively-maintained`

#### [confident-ai/deepeval](https://github.com/confident-ai/deepeval)

⭐ 15k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> A pytest-style Python framework for unit-testing LLM outputs with 14+ research-backed metrics (G-Eval, RAGAS, hallucination, faithfulness, etc.) that run locally. Targets CI/regression evaluation of RAG pipelines, agents, and chatbots.

`framework` `actively-maintained`

🔗 [deepeval.com](https://deepeval.com)

#### [vibrantlabsai/ragas](https://github.com/vibrantlabsai/ragas)

⭐ 13.7k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Python toolkit for evaluating RAG and LLM applications with both LLM-as-judge and traditional metrics, plus production-aligned synthetic test set generation. Integrates with LangChain and common observability tools.

`library` `actively-maintained`

🔗 [docs.ragas.io](https://docs.ragas.io)

#### [evidentlyai/evidently](https://github.com/evidentlyai/evidently)

⭐ 7.4k · 📓 Jupyter Notebook · 📜 Apache-2.0 · 🟢 Active

> An open-source Python library for evaluating, testing, and monitoring ML and LLM systems with 100+ built-in metrics covering data drift, classification quality, and LLM-judge-based scoring for RAG and generative tasks. Supports both offline reports and live monitoring.

`library` `actively-maintained`

🔗 [discord.gg](https://discord.gg/xZjKRaNp8b)

<details>
<summary>Show 12 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [Giskard-AI/giskard-oss](https://github.com/Giskard-AI/giskard-oss) | 5.3k | Python | Open-source Python library for evaluating and red-teaming LLM agents. The v3 rewrite splits into focused packages: `giskard-checks` (scenario API and LLM-as-judge), with a vulnerability scanner and RAG eval suite ported from v2 in progress. |
| [verazuo/jailbreak_llms](https://github.com/verazuo/jailbreak_llms) | 3.6k | Jupyter Notebook | ACM CCS 2024 dataset of 15,140 ChatGPT prompts (including 1,405 jailbreak prompts) collected from Reddit, Discord, websites, and open-source datasets between Dec 2022 and Dec 2023. |
| [truera/trulens](https://github.com/truera/trulens) | 3.3k | Python | A stack-agnostic Python library for instrumenting LLM apps and agents with feedback functions (groundedness, relevance, etc.) so you can systematically score, compare, and track app versions. Includes a local dashboard for inspecting traces and metrics. |
| [KruxAI/ragbuilder](https://github.com/KruxAI/ragbuilder) | 1.5k | Python | Toolkit that runs Bayesian hyperparameter tuning over RAG components (chunkers, retrievers, rerankers, embeddings) against a test dataset to find the best configuration for your data. |
| [langchain-ai/openevals](https://github.com/langchain-ai/openevals) | 1.0k | Python | A LangChain-maintained Python/JS package of ready-made evaluators (LLM-as-judge, exact-match, JSON, code, etc.) intended as a starting point for writing app-specific LLM evals. Pairs with agentevals for agent-trajectory grading. |
| [braintrustdata/autoevals](https://github.com/braintrustdata/autoevals) | 872 | Python | A Python/JS library from Braintrust bundling ready-made LLM-as-judge, heuristic (Levenshtein, etc.), and statistical (BLEU) evaluators for AI outputs. Many graders are adapted from OpenAI's evals project and can be used standalone or inside Braintrust. |
| [langchain-ai/auto-evaluator](https://github.com/langchain-ai/auto-evaluator) | 782 | TypeScript | An archived demo app from LangChain for auto-evaluating document Q&A pipelines: it generates QA pairs from input documents, runs them through configurable retriever/LLM chains, and grades the answers. Useful as a reference for LLM-graded RAG eval. |
| [stanford-futuredata/ARES](https://github.com/stanford-futuredata/ARES) | 707 | Python | A research framework for automatically evaluating Retrieval-Augmented Generation systems by combining synthetic query generation with fine-tuned classifiers and Prediction-Powered Inference. Scores context relevance, answer faithfulness, and answer relevance with statistical confidence and minimal human-labeled data. |
| [databricks/judges](https://github.com/databricks/judges) | 334 | Python | An archived small Python library from Databricks for building LLM-as-judge evaluators, with classifier and grader judge types and a Jury abstraction for combining multiple judges. Functionality has moved into Databricks' broader evaluation tooling. |
| [athina-ai/athina-evals](https://github.com/athina-ai/athina-evals) | 299 | Python | Athina's open-source Python SDK with 50+ preset LLM evaluators plus a custom-eval API, designed to plug into the Athina IDE for prompt experimentation and dataset comparison. Companion to a hosted observability product. |
| [asqi-engineer/asqi-engineer](https://github.com/asqi-engineer/asqi-engineer) | 57 | Python | An evaluation runner from Resaro that executes containerized AI test packages and maps results onto the ASQI (AI Solutions Quality Index) score cards, with durable workflow execution. Currently focused on chatbot testing but designed to be extended. |
| [microsoft/llm-as-judge](https://github.com/microsoft/llm-as-judge) | 24 | Python | A Microsoft sample implementation of the LLM-as-judge pattern, exposing a FastAPI backend for orchestrating multiple judges and judge assemblies with Azure deployment support. Intended as a reference architecture rather than a production library. |

</details>

## Observability & Tracing

See what your agent actually did. Spans, costs, latencies, prompts.

#### [prometheus/prometheus](https://github.com/prometheus/prometheus)

⭐ 63.8k · 🐹 Go · 📜 Apache-2.0 · 🟢 Active

> CNCF systems and service monitoring system with a multi-dimensional time-series data model, the PromQL query language, pull-based scraping, and service discovery. General observability, not LLM-specific.

`production-ready` `actively-maintained`

🔗 [prometheus.io](https://prometheus.io/)

#### [langfuse/langfuse](https://github.com/langfuse/langfuse)

⭐ 26.2k · 🔷 TypeScript · 🟢 Active

> Open-source LLM engineering platform offering tracing, prompt management with versioning, evals (LLM-as-a-judge, user feedback, manual labeling), datasets, and a playground. Self-hostable via Docker Compose, VM, or Helm, with integrations for OpenTelemetry, LangChain, OpenAI SDK, and LiteLLM.

`hosted-service` `actively-maintained` `production-ready`

🔗 [langfuse.com](https://langfuse.com/docs)

#### [mlflow/mlflow](https://github.com/mlflow/mlflow)

⭐ 25.6k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> The long-standing open-source ML lifecycle platform, now extended with first-class LLM and agent support: tracing, prompt management, evaluation, monitoring, and model/experiment registry. Used as a vendor-neutral way to instrument and govern AI apps in production.

`framework` `production-ready` `actively-maintained`

🔗 [mlflow.org](https://mlflow.org)

#### [comet-ml/opik](https://github.com/comet-ml/opik)

⭐ 19.1k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Open-source LLM observability and evaluation platform from Comet for tracing, debugging, and monitoring RAG, agent, and prompt-based applications end-to-end. Includes automated evaluations, prompt/tool optimization, and production dashboards.

`framework` `hosted-service` `actively-maintained`

🔗 [www.comet.com](https://www.comet.com/docs/opik/)

#### [tensorzero/tensorzero](https://github.com/tensorzero/tensorzero)

⭐ 11.3k · 🦀 Rust · 📜 Apache-2.0 · 🟢 Active

> Open-source LLMOps platform (Rust gateway plus Python tooling) that unifies an LLM gateway, observability storage, evals, prompt/model optimization, and A/B-test experimentation behind an OpenAI-compatible API. Sub-1ms p99 gateway overhead.

`framework` `actively-maintained`

🔗 [tensorzero.com](https://tensorzero.com)

<details>
<summary>Show 3 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [Arize-ai/phoenix](https://github.com/Arize-ai/phoenix) | 9.4k | Python | Open-source AI observability platform from Arize for OpenTelemetry-based LLM/agent tracing, dataset management, and LLM-as-judge evaluation. Self-hostable; integrates with most popular LLM frameworks. |
| [traceloop/openllmetry](https://github.com/traceloop/openllmetry) | 7.0k | Python | OpenTelemetry-based instrumentations for LLM providers and vector DBs plus a Traceloop SDK, so traces flow into your existing observability stack (Datadog, Honeycomb, New Relic, Grafana, etc.). Semantic conventions are upstreamed into OpenTelemetry. |
| [AgentOps-AI/agentops](https://github.com/AgentOps-AI/agentops) | 5.5k | Python | Python SDK and self-hostable dashboard for monitoring AI agents — session replays, LLM cost tracking, and decorators for inputs/outputs/exceptions — with first-class integrations for OpenAI Agents SDK, CrewAI, AG2 (AutoGen), LangGraph, Agno, and CamelAI. |

</details>

## Testing

LLM-aware test runners — assertion DSLs that handle non-determinism.

#### [locustio/locust](https://github.com/locustio/locust)

⭐ 27.7k · 🐍 Python · 📜 MIT · 🟢 Active

> Open-source load-testing tool where you write user scenarios in plain Python (each user runs in a gevent greenlet), with a web UI, distributed master/worker mode, and the ability to test any protocol by writing a client.

`framework` `actively-maintained` `production-ready`

#### [gitleaks/gitleaks](https://github.com/gitleaks/gitleaks)

⭐ 26.3k · 🐹 Go · 📜 MIT · 🟢 Active

> Go tool for detecting hard-coded secrets (API keys, passwords, tokens) in git history, files, or stdin, runnable as a CLI, pre-commit hook, Docker image, or GitHub Action.

`cli` `production-ready` `actively-maintained`

🔗 [gitleaks.io](https://gitleaks.io)

#### [trufflesecurity/trufflehog](https://github.com/trufflesecurity/trufflehog)

⭐ 25.9k · 🐹 Go · 📜 AGPL-3.0 · 🟢 Active

> Secrets discovery, classification, and validation tool that finds 800+ credential types across Git, chats, wikis, logs, object stores, and filesystems, then logs in to confirm whether each one is live.

`cli` `production-ready` `actively-maintained`

🔗 [trufflesecurity.com](https://trufflesecurity.com)

#### [stepci/stepci](https://github.com/stepci/stepci)

⭐ 1.8k · 🔷 TypeScript · 📜 MPL-2.0 · 🔴 Dormant

> Language-agnostic API QA framework that runs YAML/JSON/JS workflows against REST, GraphQL, gRPC, tRPC, and SOAP endpoints from a CLI suitable for local or CI use.

`cli` `framework`

🔗 [stepci.com](https://stepci.com)

## Prompt Engineering & Optimization

Programmatic prompt construction, optimization, structured outputs.

#### [danielmiessler/Fabric](https://github.com/danielmiessler/Fabric)

⭐ 41.1k · 🐹 Go · 📜 MIT · 🟢 Active

> A modular framework (Go CLI plus a large library of crowdsourced 'patterns') for piping text into reusable, task-specific AI prompts from any shell or app. Includes a REST API server and helper apps for using patterns from anywhere.

`cli` `framework` `actively-maintained`

🔗 [danielmiessler.com](https://danielmiessler.com/p/fabric-origin-story)

#### [asgeirtj/system_prompts_leaks](https://github.com/asgeirtj/system_prompts_leaks)

⭐ 39k · — · 📜 MIT · 🟢 Active

> Continuously updated archive of leaked system prompts and developer instructions from ChatGPT (GPT-5.x, Codex), Claude (Opus/Sonnet 4.6, Claude Code), Gemini, Grok, Perplexity, and many tools. A reference for how production LLM apps actually structure their prompts.

`actively-maintained`

#### [google/langextract](https://github.com/google/langextract)

⭐ 35.9k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Google's Python library for extracting structured information from unstructured text using LLMs, with precise source grounding, controlled generation via Gemini, and an HTML visualization of extractions.

`library` `production-ready` `actively-maintained`

🔗 [pypi.org](https://pypi.org/project/langextract/)

#### [stanfordnlp/dspy](https://github.com/stanfordnlp/dspy)

⭐ 34k · 🐍 Python · 📜 MIT · 🟢 Active

> Stanford NLP's framework for programming — not prompting — language models: write modular Python pipelines (classifiers, RAG, agents) and let DSPy compile and optimize their prompts and weights via algorithms like MIPRO and GEPA.

`framework` `actively-maintained` `production-ready`

🔗 [dspy.ai](https://dspy.ai)

#### [dottxt-ai/outlines](https://github.com/dottxt-ai/outlines)

⭐ 13.7k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Library for guaranteed structured generation from any LLM — pass a Python type, Pydantic model, regex, or grammar and Outlines constrains decoding to match. Works across OpenAI, Ollama, vLLM, and others with a unified `model(prompt, output_type)` API.

`library` `actively-maintained` `production-ready`

🔗 [dottxt-ai.github.io](https://dottxt-ai.github.io/outlines/)

<details>
<summary>Show 7 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [mshumer/gpt-prompt-engineer](https://github.com/mshumer/gpt-prompt-engineer) | 9.7k | Jupyter Notebook | A Colab/Jupyter notebook that, given a task description and test cases, generates many candidate prompts and ranks them in an ELO tournament using GPT-as-judge to surface the best one. Includes a classification-tasks variant. |
| [microsoft/TypeChat](https://github.com/microsoft/TypeChat) | 8.7k | TypeScript | Microsoft library that replaces prompt engineering with schema engineering: define TypeScript types for the intents your app supports, and TypeChat builds the prompt, validates the LLM's reply against the schema, and repairs non-conforming output through follow-up calls. Available for TypeScript, Python, and C#. |
| [spdustin/ChatGPT-AutoExpert](https://github.com/spdustin/ChatGPT-AutoExpert) | 6.7k | JavaScript | A set of carefully engineered Custom Instructions / prompt packs for ChatGPT (general 'Chat' and coding-focused 'Dev' variants) designed to elicit more expert-level, structured answers. Prompts only, no code. |
| [microsoft/PromptWizard](https://github.com/microsoft/PromptWizard) | 3.8k | Python | Microsoft's task-aware prompt optimization framework that has the LLM iteratively generate, critique, and refine its own prompts, in-context examples, and chain-of-thought steps. Supports optimization with or without training data. |
| [microsoft/prompty](https://github.com/microsoft/prompty) | 1.2k | TypeScript | Microsoft's `.prompty` markdown file format for LLM prompts, plus Python and TypeScript runtimes and a VS Code extension with live preview, connection management, chat mode, and trace viewer. Designed to make prompts portable, observable, and runnable from any of the three surfaces. |
| [character-ai/prompt-poet](https://github.com/character-ai/prompt-poet) | 1.1k | Python | Character.AI's low-code prompt templating library combining YAML and Jinja2 to compose prompts from named, prioritized parts with built-in truncation rules for chat history. Useful when you need structured, token-aware prompt assembly. |
| [arjunpatel7/perfect-prompt](https://github.com/arjunpatel7/perfect-prompt) | 28 | Jupyter Notebook | A small Streamlit demo that takes an image-generation prompt, classifies it into one of six art styles using Cohere, and produces stylistic variations rendered via Replicate. Hackathon-scale project. |

</details>

---

[← all groups](../README.md) · _last refreshed 2026-04-27_
