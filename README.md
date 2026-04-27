# the-ai-builder

> An opinionated, hand-curated reference of GitHub repositories for engineers building LLM-powered apps. Organized by where each tool sits in your stack — pick one from each row and ship.

**427 curated repos · 30 categories · last refreshed 2026-04-27**

Different from "awesome lists" of demos: every entry has a hand-written summary explaining what it actually does (not the GitHub About blurb), a freshness signal, and the most-used picks call out who they're for. The taxonomy is built around the layers of an LLM application — models, frameworks, agents, memory, retrieval, eval, observability — not around how they sound on a launch tweet.

---

## 🧭 How to use this list

Pick a row in **🏗 The Stack** — that's the layer you're shopping for. The top 5 in each category are presented as cards with a "Use if…" line; the rest are in a collapsible table at the end of each section. Freshness dots: 🟢 active (push within 3 months), 🟡 quiet (3–12 months), 🔴 dormant or archived. Stars are point-in-time as of the last refresh.

This is curated from my **personal** GitHub stars. If a tool you'd expect isn't here, it's because I haven't starred it yet, not because I think it's bad. PR / issue suggestions welcome — see [CONTRIBUTING.md](./CONTRIBUTING.md).

---

## 📑 Table of Contents

- [🏗 The Stack](#the-stack) (108)
  - [Models & Inference](#models-inference) (9)
  - [Orchestration Frameworks](#orchestration-frameworks) (9)
  - [Agent Frameworks](#agent-frameworks) (26)
  - [Memory & State](#memory-state) (4)
  - [Tool Use & MCP](#tool-use-mcp) (9)
  - [Vector DBs & Retrieval](#vector-dbs-retrieval) (9)
  - [Document Processing](#document-processing) (24)
  - [Data Connectors](#data-connectors) (18)
- [🎨 Interface](#interface) (21)
  - [Chat UIs](#chat-uis) (6)
  - [UI Components](#ui-components) (4)
  - [Voice & Speech](#voice-speech) (11)
- [🛠 Build Quality](#build-quality) (41)
  - [Evaluation](#evaluation) (17)
  - [Observability & Tracing](#observability-tracing) (8)
  - [Testing](#testing) (4)
  - [Prompt Engineering & Optimization](#prompt-engineering-optimization) (12)
- [🤖 Specialized Agents](#specialized-agents) (73)
  - [Coding Agents](#coding-agents) (29)
  - [Browser & Computer Automation](#browser-computer-automation) (14)
  - [Deep Research](#deep-research) (19)
  - [Code Understanding](#code-understanding) (11)
- [📚 Learn From Examples](#learn-from-examples) (98)
  - [Tutorials & Courses](#tutorials-courses) (53)
  - [Reference Architectures](#reference-architectures) (18)
  - [Diagrams & Architectures](#diagrams-architectures) (2)
  - [Enterprise & Cloud References](#enterprise-cloud-references) (25)
- [🔬 Adjacent Domains](#adjacent-domains) (51)
  - [Classical NLP](#classical-nlp) (9)
  - [Computer Vision](#computer-vision) (32)
  - [Time Series](#time-series) (9)
  - [AutoML](#automl) (1)
- [🚀 Full-Stack Apps](#full-stack-apps) (35)
  - [Full-Stack AI Apps](#full-stack-ai-apps) (23)
  - [Boilerplates & Starters](#boilerplates-starters) (11)
  - [Wearables & Edge Hardware](#wearables-edge-hardware) (1)

---

## 🏗 The Stack

_The building blocks of an LLM app. Pick one from each row as you compose your stack._

### Models & Inference

Run models locally, route to providers, or self-host inference. Examples: Ollama, llama.cpp, LiteLLM, vLLM.

#### [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp)

⭐ 106.9k · ➕ C++ · 📜 MIT · 🟢 Active

> The reference C/C++ implementation of LLM inference built on the ggml tensor library, providing efficient CPU/GPU/Metal execution, GGUF model format, and an OpenAI-compatible llama-server. The de facto runtime behind Ollama, LM Studio, and many local-LLM apps.

**Use if:** You need fast, dependency-light local LLM inference across CPUs, Apple Silicon, and consumer GPUs, or want to embed inference into your own app.

`library` `production-ready` `actively-maintained`

#### [deepseek-ai/DeepSeek-V3](https://github.com/deepseek-ai/DeepSeek-V3)

⭐ 103k · 🐍 Python · 📜 MIT · 🟡 Quiet

> DeepSeek-V3 is a 671B-parameter Mixture-of-Experts language model (37B activated per token) using Multi-head Latent Attention, FP8 training, and MTP, distilled from DeepSeek-R1 for reasoning.

**Use if:** You want the model weights and reference inference code for one of the strongest open MoE base/chat models, or to study its training recipe.

`library` `production-ready`

#### [vllm-project/vllm](https://github.com/vllm-project/vllm)

⭐ 78.3k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> High-throughput, memory-efficient LLM inference and serving engine featuring PagedAttention, continuous batching, prefix caching, speculative decoding, and an OpenAI-compatible API.

**Use if:** You're self-hosting open models for production serving and need throughput, multi-GPU/TP/PP, or quantization (FP8/GPTQ/AWQ) support.

`library` `production-ready` `actively-maintained`

🔗 [vllm.ai](https://vllm.ai)

#### [hiyouga/LlamaFactory](https://github.com/hiyouga/LlamaFactory)

⭐ 70.7k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Unified zero-code CLI and Web UI for fine-tuning 100+ LLMs and VLMs with PEFT, LoRA/QLoRA, RLHF, and quantization (ACL 2024). Used by Amazon, NVIDIA, and Aliyun.

`framework` `production-ready` `actively-maintained`

🔗 [llamafactory.readthedocs.io](https://llamafactory.readthedocs.io)

#### [unslothai/unsloth](https://github.com/unslothai/unsloth)

⭐ 63.1k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Unsloth Studio runs and trains 500+ open models (LLM, vision, audio, embedding) locally on Win/Linux/macOS with custom Triton kernels delivering up to 2x faster training and 70% less VRAM.

`library` `production-ready` `actively-maintained`

🔗 [unsloth.ai](https://unsloth.ai/docs)

<details>
<summary>Show 4 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [deepspeedai/DeepSpeed](https://github.com/deepspeedai/DeepSpeed) | 42.2k | Python | Microsoft's deep-learning optimization library for distributed training and inference, providing ZeRO, 3D parallelism, sequence parallelism, MoE, and offload techniques used to train models like MT-530B and BLOOM. |
| [lm-sys/FastChat](https://github.com/lm-sys/FastChat) | 39.5k | Python | An open platform for training, serving, and evaluating LLM-based chatbots, including the codebase that powers Chatbot Arena (LMSYS) and the Vicuna model release. Provides distributed multi-model serving with an OpenAI-compatible API and a web UI for side-by-side model comparison. |
| [QwenLM/Qwen3-VL](https://github.com/QwenLM/Qwen3-VL) | 19.1k | Jupyter Notebook | Qwen team's vision-language model series (dense and MoE) with native 256K context (expandable to 1M), visual agent capability for GUI control, 32-language OCR, and 3D grounding for spatial reasoning. |
| [eugeneyan/open-llms](https://github.com/eugeneyan/open-llms) | 12.7k | — | A curated list of open-weights LLMs that are licensed for commercial use (Apache-2.0, MIT, OpenRAIL-M, etc.), with release dates, parameter counts, context lengths, and try-it links. Reference list, not runnable code. |

</details>

### Orchestration Frameworks

Glue between your prompts, models, tools, and data. The 'web framework' layer of an LLM app.

#### [infiniflow/ragflow](https://github.com/infiniflow/ragflow)

⭐ 79.1k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Open-source RAG engine that fuses retrieval-augmented generation with agent capabilities, providing deep document understanding, template-based chunking, and grounded citations for enterprise data.

**Use if:** You want a batteries-included RAG/agent platform with strong PDF/DOCX parsing, citation visualization, and a workflow builder rather than wiring LangChain pieces yourself.

`framework` `production-ready` `actively-maintained`

🔗 [ragflow.io](https://ragflow.io)

#### [pathwaycom/pathway](https://github.com/pathwaycom/pathway)

⭐ 63.4k · 🐍 Python · 🟢 Active

> Python ETL framework with a Rust differential-dataflow engine that runs the same code as a batch job or streaming pipeline, with a dedicated LLM xpack for building live RAG and real-time AI pipelines on Kafka, files, and other sources.

`framework` `actively-maintained`

🔗 [pathway.com](https://pathway.com)

#### [QuivrHQ/quivr](https://github.com/QuivrHQ/quivr)

⭐ 39.1k · 🐍 Python · 🟡 Quiet

> An opinionated RAG library for embedding GenAI features into existing apps: works with any LLM (OpenAI/Anthropic/Mistral/Gemma) and any vector store, ingests common file types, and supports configurable RAG variants. Focus has shifted from the standalone 'second brain' app to the embeddable RAG core.

`framework`

🔗 [core.quivr.com](https://core.quivr.com)

#### [deepset-ai/haystack](https://github.com/deepset-ai/haystack)

⭐ 25k · MDX · 📜 Apache-2.0 · 🟢 Active

> Open-source Python framework from deepset for composing pipelines and agent workflows over retrievers, routers, memory, and LLMs. Strong focus on RAG, semantic search, and production-ready conversational systems.

`framework` `actively-maintained` `production-ready`

🔗 [haystack.deepset.ai](https://haystack.deepset.ai)

#### [microsoft/promptflow](https://github.com/microsoft/promptflow)

⭐ 11.1k · 🐍 Python · 📜 MIT · 🟢 Active

> Microsoft's suite of dev tools for building LLM apps as DAG-style 'flows', covering prototyping, testing, batch evaluation, and deployment with VS Code and Azure integration. Comes with a CLI, Python SDK, and visual editor.

`framework` `actively-maintained`

🔗 [microsoft.github.io](https://microsoft.github.io/promptflow/)

<details>
<summary>Show 4 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [SciPhi-AI/R2R](https://github.com/SciPhi-AI/R2R) | 7.8k | Python | A production-oriented RAG/retrieval system exposing agentic retrieval-augmented generation behind a RESTful API, with multimodal ingestion, hybrid search, knowledge graphs, and user/auth management. Self-hostable or used via SciPhi's hosted version. |
| [run-llama/rags](https://github.com/run-llama/rags) | 6.5k | Python | A Streamlit app from LlamaIndex that lets you describe a RAG task in natural language, configure retrieval parameters in a UI, and then chat with the resulting agent over your data. GPTs-style builder for RAG pipelines. |
| [truefoundry/cognita](https://github.com/truefoundry/cognita) | 4.4k | Python | TrueFoundry's modular RAG framework on top of LangChain/LlamaIndex aimed at moving prototypes into production with a no-code UI, Postgres metadata store, and incremental indexing. No longer maintained. |
| [SylphAI-Inc/AdalFlow](https://github.com/SylphAI-Inc/AdalFlow) | 4.1k | Python | PyTorch-style library for building and auto-optimizing LLM workflows (chatbots, RAG, agents) with model-agnostic building blocks, an open-source agents SDK, human-in-the-loop and tracing, and zero-shot/few-shot prompt optimization based on the LLM-AutoDiff research. |

</details>

### Agent Frameworks

Multi-step, tool-using agents — from simple ReAct loops to multi-agent crews. Pick based on how much structure you want.

#### [n8n-io/n8n](https://github.com/n8n-io/n8n)

⭐ 185.8k · 🔷 TypeScript · 🟢 Active

> Fair-code workflow automation platform with a visual node editor, JS/Python code nodes, 400+ integrations, and native AI agent nodes built on LangChain, runnable self-hosted or via cloud.

**Use if:** You want a visual, low-code orchestration layer with hundreds of integrations rather than wiring agents together in code.

`framework` `hosted-service` `actively-maintained` `production-ready`

🔗 [n8n.io](https://n8n.io)

#### [Significant-Gravitas/AutoGPT](https://github.com/Significant-Gravitas/AutoGPT)

⭐ 183.8k · 🐍 Python · 🟢 Active

> The original autonomous-agent project, now an opinionated platform for building, deploying, and running AI agents with a server, frontend, and block-based workflow builder. The standalone classic CLI version lives in a separate folder for legacy users.

**Use if:** You want a batteries-included, self-hostable platform for composing and running agent workflows rather than a low-level SDK.

`framework` `production-ready` `actively-maintained`

🔗 [agpt.co](https://agpt.co)

#### [langflow-ai/langflow](https://github.com/langflow-ai/langflow)

⭐ 147.4k · 🐍 Python · 📜 MIT · 🟢 Active

> Visual builder for LLM workflows and agents — drag-and-drop nodes for models, vector DBs, and tools, with each flow exportable as a Python API or MCP server. Comes with a desktop app and integrates with LangSmith/LangFuse for observability.

**Use if:** You want a low-code UI to prototype agent flows quickly and hand them off as APIs to other engineers or non-developers.

`framework` `actively-maintained` `production-ready`

🔗 [www.langflow.org](http://www.langflow.org)

#### [FoundationAgents/MetaGPT](https://github.com/FoundationAgents/MetaGPT)

⭐ 67.5k · 🐍 Python · 📜 MIT · 🟡 Quiet

> Multi-agent framework that simulates a software company — product manager, architect, project manager, engineers — driven by a single one-line requirement that gets expanded into specs, designs, and code. Spawned the MGX product and the AFlow paper at ICLR 2025.

`framework` `production-ready`

🔗 [atoms.dev](https://atoms.dev/)

#### [microsoft/autogen](https://github.com/microsoft/autogen)

⭐ 57.5k · 🐍 Python · 📜 CC-BY-4.0 · 🟢 Active

> Microsoft's multi-agent programming framework with an AssistantAgent abstraction, MCP support, and AutoGen Studio for no-code prototyping. Now in maintenance mode; new development has moved to Microsoft Agent Framework.

`framework` `archived`

🔗 [microsoft.github.io](https://microsoft.github.io/autogen/)

<details>
<summary>Show 21 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [FoundationAgents/OpenManus](https://github.com/FoundationAgents/OpenManus) | 55.9k | Python | An open implementation of the Manus general-purpose agent built by the MetaGPT team — a simple Python ReAct-style agent runnable from one command, with optional MCP tooling and an experimental multi-agent flow including a DataAnalysis agent. |
| [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI) | 50.1k | Python | A lean Python framework for building role-based multi-agent systems independent of LangChain, with two complementary primitives: collaborative 'Crews' for autonomous teams and event-driven 'Flows' for production multi-agent orchestration. Widely used for agentic workflow prototypes. |
| [agno-agi/agno](https://github.com/agno-agi/agno) | 39.7k | Python | Framework + runtime + control-plane stack for agentic software: build agents/teams/workflows, serve them as a stateless FastAPI backend, and manage them in production via the AgentOS UI. Emphasizes streaming, approval workflows, and built-in guardrails/evals. |
| [reworkd/AgentGPT](https://github.com/reworkd/AgentGPT) | 36k | TypeScript | An archived browser-based app that lets you spin up named autonomous agents which break down a goal into tasks, execute them, and learn from results. Built on the T3 stack with LangChain on the backend. |
| [simstudioai/sim](https://github.com/simstudioai/sim) | 27.9k | TypeScript | A visual canvas for building, deploying, and orchestrating agent workflows — connect agents, tools, and blocks via a ReactFlow editor with built-in vector stores and a copilot for generating nodes from natural language. Self-hostable via Docker, npm, or manual setup; also offered as a hosted SaaS at sim.ai. |
| [agentscope-ai/agentscope](https://github.com/agentscope-ai/agentscope) | 24.4k | Python | A production-oriented agent framework from Alibaba with built-in ReAct agents, tools, planning, memory, MCP/A2A support, and a message hub for multi-agent orchestration. Ships realtime voice, K8s/serverless deployment, and OpenTelemetry tracing. |
| [langchain-ai/deepagents](https://github.com/langchain-ai/deepagents) | 21.9k | Python | Opinionated LangGraph-based agent harness providing planning (`write_todos`), filesystem and shell tools, sub-agent delegation, auto-summarization, and a Claude-Code-like CLI out of the box. Provider-agnostic and MIT licensed. |
| [openai/swarm](https://github.com/openai/swarm) | 21.4k | Python | OpenAI's experimental, educational multi-agent orchestration library built around Agents and handoffs. Officially superseded by the production-ready OpenAI Agents SDK. |
| [elizaOS/eliza](https://github.com/elizaOS/eliza) | 18.3k | TypeScript | TypeScript framework for building autonomous agents with connectors for Discord/Telegram/Farcaster, model-agnostic LLM support, RAG, and a plugin ecosystem aimed at chatbots and crypto NPCs. |
| [emcie-co/parlant](https://github.com/emcie-co/parlant) | 18k | Python | Conversational-agent harness aimed at customer-facing B2C/B2B use cases that need consistent, on-brand, compliant behavior. Uses 'context engineering' to narrow the prompt to only what's relevant per turn rather than relying on giant system prompts or fragile routed graphs. |
| [agent0ai/agent-zero](https://github.com/agent0ai/agent-zero) | 17.3k | Python | General-purpose personal agent framework with persistent memory, code execution in Linux, multi-agent cooperation, and a Skills system compatible with the Claude Code/Codex SKILL.md standard. |
| [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai) | 16.7k | Python | Type-safe Python agent framework from the Pydantic team, model-agnostic across nearly every provider, with first-class evals, Logfire/OTel observability, and composable 'capabilities' that bundle tools/hooks/instructions. Agents can also be defined entirely in YAML/JSON. |
| [QwenLM/Qwen-Agent](https://github.com/QwenLM/Qwen-Agent) | 16.2k | Python | Alibaba's official agent framework built around Qwen models, with function calling, MCP support, code interpreter, RAG, and a Chrome extension. Backs the Qwen Chat web product. |
| [HKUDS/AutoAgent](https://github.com/HKUDS/AutoAgent) | 9.2k | Python | Zero-code agent framework from HKU that lets you create and orchestrate single agents or multi-agent workflows through natural-language dialogue, including a built-in Deep Research mode pitched as an open alternative to OpenAI's Deep Research subscription. |
| [lastmile-ai/mcp-agent](https://github.com/lastmile-ai/mcp-agent) | 8.3k | Python | Composable Python framework for building agents on top of MCP that implements the workflow patterns from Anthropic's Building Effective Agents (router, parallel, evaluator-optimizer, etc.) and can run durably on Temporal for pause/resume/recovery. |
| [langchain-ai/opengpts](https://github.com/langchain-ai/opengpts) | 6.8k | Rich Text Format | An archived LangChain reference implementation of a self-hosted alternative to OpenAI's GPTs and Assistants API, built on LangGraph with configurable LLMs, prompts, tools, and vector stores. Useful as a worked example of LangGraph-based assistants. |
| [sentient-agi/ROMA](https://github.com/sentient-agi/ROMA) | 5.0k | Python | A meta-agent framework that recursively decomposes tasks into a tree of subtasks via a plan-execute loop with four building blocks (Atomizer, Planner, Executor, Aggregator) plus an optional Verifier. Designed for parallel multi-agent solving with explicit dependency tracking. |
| [Doriandarko/maestro](https://github.com/Doriandarko/maestro) | 4.3k | Python | Script-style framework where Claude (or any LiteLLM-supported model) acts as an orchestrator that breaks an objective into sub-tasks, executes them via sub-agents, and refines the output. |
| [blorm-network/ZerePy](https://github.com/blorm-network/ZerePy) | 578 | Python | Open-source Python framework for deploying X (Twitter)/Farcaster agents with onchain integrations (Solana, Ethereum, GOAT, Monad) and support for OpenAI, Anthropic, Ollama, and XAI. |
| [gensx-inc/gensx](https://github.com/gensx-inc/gensx) | 527 | TypeScript | TypeScript framework for LLM workflows that uses pure function components (think React-style composition) instead of graph DSLs, with one-click deploy to a hosted runtime, blob/SQL/vector storage, and automatic tracing. Repo is now archived. |
| [cohere-ai/sandbox-conversant-lib](https://github.com/cohere-ai/sandbox-conversant-lib) | 175 | Python | An archived experimental Python framework from Cohere for building customizable conversational AI personas on top of Cohere's generation API, with chat-history management baked in. Marked by maintainers as a sandbox project frozen in 2023. |

</details>

### Memory & State

Long-term memory, conversation history, and stateful context for agents.

#### [mem0ai/mem0](https://github.com/mem0ai/mem0)

⭐ 54.2k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> A universal long-term memory layer for AI agents that extracts, stores, and retrieves user/session memories across LLM calls; the April 2026 algorithm uses a single-pass ADD-only extraction tuned on LoCoMo, LongMemEval, and BEAM. Available as an open-source library or hosted service.

`library` `hosted-service` `production-ready` `actively-maintained`

🔗 [mem0.ai](https://mem0.ai)

#### [getzep/graphiti](https://github.com/getzep/graphiti)

⭐ 25.4k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Framework for building temporal knowledge graphs that track how facts change over time, with hybrid retrieval (semantic + keyword + graph traversal) and provenance back to source episodes. Open-source engine behind Zep's agent memory product; ships with an MCP server.

`framework` `actively-maintained`

🔗 [help.getzep.com](https://help.getzep.com/graphiti)

#### [gastownhall/beads](https://github.com/gastownhall/beads)

⭐ 21.9k · 🐹 Go · 📜 MIT · 🟢 Active

> A Go CLI providing a Dolt-backed graph issue tracker that gives coding agents persistent, dependency-aware task memory with hash-based IDs to prevent merge collisions and semantic compaction of old tasks. Targets long-horizon, multi-agent/multi-branch workflows.

**Use if:** You're running Claude Code or other coding agents on long-running multi-task work and need durable, mergeable task state outside of markdown files.

`cli` `actively-maintained` `production-ready`

#### [getzep/zep](https://github.com/getzep/zep)

⭐ 4.5k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Context engineering platform that builds a temporal knowledge graph from chat history, business data, and events to give agents relationship-aware context with sub-200ms retrieval.

`library` `hosted-service` `actively-maintained`

🔗 [help.getzep.com](https://help.getzep.com)

### Tool Use & MCP

Model Context Protocol servers, tool libraries, and function-calling helpers.

#### [github/github-mcp-server](https://github.com/github/github-mcp-server)

⭐ 29.3k · 🐹 Go · 📜 MIT · 🟢 Active

> GitHub's official MCP server (Go) that exposes repo browsing, issue/PR management, Actions analysis, security findings, and team collaboration as tools to MCP-compatible AI clients. Available as a managed remote server or self-hosted local binary.

`hosted-service` `actively-maintained` `production-ready`

#### [ComposioHQ/composio](https://github.com/ComposioHQ/composio)

⭐ 27.9k · 🔷 TypeScript · 📜 MIT · 🟢 Active

> Composio SDK (Python and TypeScript) provides 1000+ pre-built tool integrations, auth, context management, and a sandboxed workbench for AI agents across OpenAI, Anthropic, LangChain, and other frameworks.

`library` `hosted-service` `actively-maintained` `production-ready`

🔗 [docs.composio.dev](https://docs.composio.dev)

#### [PrefectHQ/fastmcp](https://github.com/PrefectHQ/fastmcp)

⭐ 24.9k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> The de facto Python framework for building and consuming MCP servers and clients: declare a tool with a Python function and FastMCP generates the schema, validation, transport handling, auth, and lifecycle. FastMCP 1.0 was upstreamed into the official MCP Python SDK; v2+ is maintained here by Prefect.

**Use if:** You're building an MCP server or client in Python and want the standard, batteries-included framework rather than the lower-level SDK.

`framework` `actively-maintained` `production-ready`

🔗 [gofastmcp.com](https://gofastmcp.com)

#### [googleapis/mcp-toolbox](https://github.com/googleapis/mcp-toolbox)

⭐ 14.8k · 🐹 Go · 📜 Apache-2.0 · 🟢 Active

> Google's open-source MCP server for databases (formerly genai-toolbox) that ships prebuilt tools for schema exploration and query execution across BigQuery, Postgres, MySQL, Spanner, AlloyDB, Elasticsearch, and more, plus a framework for defining custom, secured tools (NL2SQL, semantic search) for production agents.

`framework` `actively-maintained`

🔗 [mcp-toolbox.dev](https://mcp-toolbox.dev/documentation/introduction/)

#### [ShishirPatil/gorilla](https://github.com/ShishirPatil/gorilla)

⭐ 12.8k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Berkeley's research project for training and evaluating LLMs that reliably emit correct API/function calls, plus the Berkeley Function Calling Leaderboard and tool-use benchmarks. Includes models, datasets, and eval harness.

`framework` `actively-maintained`

🔗 [gorilla.cs.berkeley.edu](https://gorilla.cs.berkeley.edu/)

<details>
<summary>Show 4 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [nlweb-ai/NLWeb](https://github.com/nlweb-ai/NLWeb) | 6.2k | Python | A protocol and reference implementation for adding natural-language conversational endpoints to websites that natively act as MCP servers — leveraging Schema.org markup so the same APIs serve humans and agents. Supports Qdrant, Snowflake, Milvus, Azure AI Search, Elasticsearch, Postgres, and Cloudflare AutoRAG. |
| [aipotheosis-labs/aci](https://github.com/aipotheosis-labs/aci) | 4.8k | Python | Open-source tool-calling platform that exposes 600+ third-party integrations (Google Calendar, Slack, Vercel, Supabase, Cloudflare, etc.) to agents via either direct function calls or a unified MCP server, with built-in multi-tenant OAuth and natural-language permission boundaries. |
| [google/mcp](https://github.com/google/mcp) | 4.0k | — | Index repo listing Google's official MCP servers (BigQuery, Cloud SQL, AlloyDB, Spanner, Firestore, GKE, Cloud Run, Workspace, Maps, etc.) with deployment guidance and examples for running them on Google Cloud. |
| [sisig-ai/doctor](https://github.com/sisig-ai/doctor) | 466 | Python | Self-hosted stack (FastAPI + Redis + DuckDB + crawl4ai) that crawls and indexes web sites, embeds them with OpenAI, and exposes search over the result as an MCP server so coding agents like Cursor can pull fresh docs into context. |

</details>

### Vector DBs & Retrieval

Stores and retrievers for RAG. Embeddings, hybrid search, re-ranking.

#### [milvus-io/milvus](https://github.com/milvus-io/milvus)

⭐ 44k · 🐹 Go · 📜 Apache-2.0 · 🟢 Active

> Distributed, K8s-native vector database written in Go and C++ with hardware-accelerated ANN search, hybrid search with metadata filtering, real-time streaming updates, and a lightweight Milvus Lite mode for local Python use.

**Use if:** You need a battle-tested vector DB that scales from a pip-installed local file to billions of vectors across a Kubernetes cluster.

`actively-maintained` `production-ready`

🔗 [milvus.io](https://milvus.io)

#### [HKUDS/LightRAG](https://github.com/HKUDS/LightRAG)

⭐ 34.4k · 🐍 Python · 📜 MIT · 🟢 Active

> EMNLP 2025 graph-based RAG system that builds an entity/relationship knowledge graph from documents and supports multiple storage backends (Neo4j, Postgres, MongoDB, OpenSearch) plus reranker integration.

`library` `production-ready` `actively-maintained`

🔗 [arxiv.org](https://arxiv.org/abs/2410.05779)

#### [microsoft/graphrag](https://github.com/microsoft/graphrag)

⭐ 32.5k · 🐍 Python · 📜 MIT · 🟢 Active

> Microsoft Research's data pipeline that extracts a knowledge graph from text and uses it as memory structure to enhance LLM retrieval and reasoning over private narrative data.

`library` `actively-maintained` `production-ready`

🔗 [microsoft.github.io](https://microsoft.github.io/graphrag/)

#### [VectifyAI/PageIndex](https://github.com/VectifyAI/PageIndex)

⭐ 25.8k · 🐍 Python · 📜 MIT · 🟢 Active

> Vectorless RAG approach that builds a hierarchical table-of-contents tree from long documents and lets the LLM reason over that index to retrieve relevant sections, instead of relying on embedding similarity. Pitched as better for professional documents where similarity search misses true relevance.

`framework` `actively-maintained`

🔗 [pageindex.ai](https://pageindex.ai)

#### [HKUDS/RAG-Anything](https://github.com/HKUDS/RAG-Anything)

⭐ 19k · 🐍 Python · 📜 MIT · 🟢 Active

> All-in-one multimodal RAG framework built on LightRAG that processes interleaved text, images, tables, and equations from PDFs and Office docs into a multimodal knowledge graph.

`library` `actively-maintained`

🔗 [arxiv.org](http://arxiv.org/abs/2510.12323)

<details>
<summary>Show 4 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [neuml/txtai](https://github.com/neuml/txtai) | 12.4k | Python | All-in-one AI framework built around an embeddings database that combines vector indexes, graph networks, and SQL for semantic search, RAG, and language-model workflows. |
| [yichuan-w/LEANN](https://github.com/yichuan-w/LEANN) | 10.9k | Python | Vector index that uses graph-based selective recomputation and high-degree preserving pruning to compute embeddings on-demand instead of storing them, claiming 97% storage savings while keeping accuracy. Targets local RAG over personal data (files, emails, browser/chat history) on a laptop. |
| [Future-House/paper-qa](https://github.com/Future-House/paper-qa) | 8.4k | Python | RAG package focused on scientific PDFs, text, Office docs, and source code, with high-accuracy retrieval, citations, and an agent loop for iteratively answering questions over a paper corpus. |
| [neo4j-labs/llm-graph-builder](https://github.com/neo4j-labs/llm-graph-builder) | 4.6k | Jupyter Notebook | Neo4j Labs app that turns PDFs, web pages, YouTube videos, and other unstructured sources into a Neo4j knowledge graph using LLMs and LangChain, with Bloom visualization and a chat interface. |

</details>

### Document Processing

Parse PDFs, scrape pages, chunk content. The 'ingest' side of RAG.

#### [microsoft/markitdown](https://github.com/microsoft/markitdown)

⭐ 117.7k · 🐍 Python · 📜 MIT · 🟢 Active

> Lightweight Python utility that converts PDF, Office, HTML, audio, images, ZIPs, EPUBs, and YouTube URLs into Markdown for LLM consumption. Trades fidelity for simplicity — meant for text-analysis pipelines, not high-fidelity human-readable conversion.

`library` `cli` `actively-maintained` `production-ready`

#### [opendatalab/MinerU](https://github.com/opendatalab/MinerU)

⭐ 61.3k · 🐍 Python · 🟢 Active

> Heavy-duty PDF/Office/image parser with a VLM+OCR dual engine, 109-language OCR, native DOCX/PPTX/XLSX support, and bundled MCP server plus integrations with LangChain, LlamaIndex, RAGFlow, and Dify. Targets agentic workflows on complex layouts including formulas, cross-page tables, and handwriting.

`framework` `cli` `actively-maintained` `production-ready`

🔗 [opendatalab.github.io](https://opendatalab.github.io/MinerU/)

#### [docling-project/docling](https://github.com/docling-project/docling)

⭐ 58.6k · 🐍 Python · 📜 MIT · 🟢 Active

> IBM-led document parser that handles PDF, DOCX, PPTX, XLSX, HTML, audio, LaTeX, and more, with advanced PDF layout understanding (tables, formulas, code, charts) and a unified DoclingDocument representation. First-class integrations with LangChain, LlamaIndex, Crew AI, Haystack, plus an MCP server.

**Use if:** You're building a RAG pipeline that needs serious PDF understanding (tables, formulas, reading order) and want LangChain/LlamaIndex integration out of the box.

`library` `cli` `actively-maintained` `production-ready`

🔗 [docling-project.github.io](https://docling-project.github.io/docling)

#### [datalab-to/marker](https://github.com/datalab-to/marker)

⭐ 34.4k · 🐍 Python · 📜 GPL-3.0 · 🟢 Active

> A high-accuracy converter from PDF, image, PPTX, DOCX, XLSX, HTML, and EPUB files to clean Markdown, JSON, chunks, or HTML, with table/equation/code formatting and optional LLM-boosted accuracy. Runs on CPU/GPU/MPS and underpins Datalab's hosted service.

`library` `production-ready` `actively-maintained`

🔗 [www.datalab.to](https://www.datalab.to)

#### [ocrmypdf/OCRmyPDF](https://github.com/ocrmypdf/OCRmyPDF)

⭐ 33.5k · 🐍 Python · 📜 MPL-2.0 · 🟢 Active

> Battle-tested CLI/library that adds a searchable Tesseract OCR text layer to scanned PDFs while preserving the original images and producing PDF/A output. Predates the LLM era but remains the standard tool for making large PDF archives searchable.

`cli` `library` `actively-maintained` `production-ready`

🔗 [ocrmypdf.readthedocs.io](http://ocrmypdf.readthedocs.io/)

<details>
<summary>Show 19 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [deepseek-ai/DeepSeek-OCR](https://github.com/deepseek-ai/DeepSeek-OCR) | 22.9k | Python | DeepSeek's research model that explores 'optical compression' — encoding document images as a small number of vision tokens for downstream LLM understanding. Officially supported in vLLM; processes PDFs at ~2500 tokens/sec on an A100. |
| [opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf) | 19.5k | Java | Java-based PDF parser (with Python/Node SDKs) that extracts Markdown, JSON with bounding boxes, HTML, and Tagged PDF, claiming #1 benchmark accuracy on 200 real-world PDFs. Has a deterministic local mode plus an AI hybrid mode for OCR, complex tables, and formulas. |
| [getomni-ai/zerox](https://github.com/getomni-ai/zerox) | 12.2k | TypeScript | Dead-simple OCR library (Node and Python) that converts each page of a document to an image and asks a vision model (OpenAI, Anthropic, Gemini, Bedrock, Vertex) for Markdown. The whole approach is a few hundred lines, useful when you want a vision-LLM OCR pipeline without a heavy framework. |
| [facebookresearch/nougat](https://github.com/facebookresearch/nougat) | 9.9k | Python | Academic-paper PDF parser that converts pages into a Mathpix-compatible markdown that preserves LaTeX math and tables. Ships a CLI and a FastAPI server, plus dataset-generation scripts using LaTeXML and pdffigures2. |
| [bytedance/Dolphin](https://github.com/bytedance/Dolphin) | 8.9k | Python | ByteDance's research-grade document image parsing model (ACL 2025) that uses a two-stage approach — layout analysis with reading order, then element-wise parsing — for digital and photographed documents. Ships with vLLM and TensorRT-LLM deployment paths. |
| [QuivrHQ/MegaParse](https://github.com/QuivrHQ/MegaParse) | 7.4k | Python | Document parser focused on lossless conversion of PDFs, Word, PowerPoint, Excel, and CSVs into LLM-friendly text, with an optional MegaParse Vision mode that uses multimodal models (GPT-4o, Claude 3.5/4) for complex layouts. Comes with a benchmark comparing it against unstructured and llama_parser. |
| [run-llama/llama_cloud_services](https://github.com/run-llama/llama_cloud_services) | 4.3k | TypeScript | Deprecated TypeScript SDK for LlamaIndex's hosted document parsing and knowledge agents service. Migrate to the new `llama-cloud` (Python) and `@llamaindex/llama-cloud` (TS) packages by May 2026. |
| [chonkie-inc/chonkie](https://github.com/chonkie-inc/chonkie) | 4.0k | Python | Focused chunking library for RAG pipelines, offering token, semantic, and SIMD-accelerated byte chunkers along with a Pipeline API and 32+ vector DB integrations. Self-hosted REST API option included. |
| [ucbepic/docetl](https://github.com/ucbepic/docetl) | 3.7k | Python | UC Berkeley research project for building agentic LLM-powered ETL pipelines over documents, with an interactive UI playground (DocWrangler) for iterative prompt development and a Python package for production runs. Aimed at complex multi-step extraction tasks. |
| [CatchTheTornado/text-extract-api](https://github.com/CatchTheTornado/text-extract-api) | 3.1k | Python | FastAPI + Celery service that converts PDFs, Office docs, and images to Markdown or structured JSON using a choice of OCR strategies (EasyOCR, llama3.2-vision, marker-pdf, MinerU) and Ollama models, with built-in PII removal and Redis caching. Designed to run fully self-hosted with no cloud dependencies. |
| [NVIDIA/NeMo-Retriever](https://github.com/NVIDIA/NeMo-Retriever) | 2.9k | Python | NVIDIA's scalable document-extraction pipeline (formerly nv-ingest) that uses NIM microservices to parse PDFs into text, tables, charts, and infographics, embed them, and store them in Milvus for RAG. Designed for Kubernetes/Helm at production scale. |
| [pikepdf/pikepdf](https://github.com/pikepdf/pikepdf) | 2.7k | Python | Python binding for qpdf that lets you read, write, repair, encrypt, and linearize PDFs at the object level. Not LLM-specific — the right tool when you need to manipulate PDFs (split/merge/extract images) before or after LLM processing. |
| [Nutlope/llama-ocr](https://github.com/Nutlope/llama-ocr) | 2.4k | TypeScript | Tiny TypeScript library that does document-to-Markdown OCR by piping images through Llama 3.2 Vision via the Together AI API. Ships with a hosted demo and a model option to choose the free 11B or paid 90B endpoint. |
| [imanoop7/Ollama-OCR](https://github.com/imanoop7/Ollama-OCR) | 2.3k | Jupyter Notebook | Python package and Streamlit app that runs OCR on images and PDFs using local Ollama vision models (LLaVA, Llama 3.2 Vision, Granite, Moondream, MiniCPM-V) with multiple output formats including Markdown, JSON, and key-value pairs. |
| [run-llama/semtools](https://github.com/run-llama/semtools) | 1.8k | Rust | Rust CLI from LlamaIndex providing `parse` (LlamaParse-backed PDF/DOCX/PPTX to markdown), local semantic `search` over file lines using model2vec multilingual embeddings, an `ask` agent over document collections, and `workspace` management for large corpora. |
| [lotus-data/lotus](https://github.com/lotus-data/lotus) | 1.6k | Python | Pandas-like API for running 'semantic operators' (sem_filter, sem_map, etc.) over structured and unstructured data using LLMs and embeddings, with query optimization claimed to give up to 1000x speedups. From Stanford research on semantic operators. |
| [emcf/thepipe](https://github.com/emcf/thepipe) | 1.5k | Python | Python package that scrapes clean markdown, multimodal media, and structured data from PDFs, URLs, Office docs, notebooks, video and audio using vision-language models for layout analysis. |
| [code-kern-ai/refinery](https://github.com/code-kern-ai/refinery) | 1.5k | Python | An open-source data-labeling and curation workbench for NLP that combines manual annotation with weak-supervision/heuristic labeling functions and active learning to scale up labeled training data. Treats training data as a versioned software artifact. |
| [gkamradt/ChunkViz](https://github.com/gkamradt/ChunkViz) | 341 | JavaScript | An interactive web tool by Greg Kamradt that visualizes how different text-splitting strategies (character, recursive, token, etc.) chunk a piece of text. Educational utility for tuning RAG chunking. |

</details>

### Data Connectors

Crawlers, scrapers, and source-specific extractors.

#### [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)

⭐ 112.6k · 🔷 TypeScript · 📜 AGPL-3.0 · 🟢 Active

> API to search, scrape, crawl, and interact with the web for AI, returning clean markdown/JSON/screenshots from JS-heavy pages with handled proxies, rate limits, and PDF/DOCX parsing.

**Use if:** You need reliable LLM-ready web data without running your own headless browser fleet, and you're OK with the hosted service or AGPL self-host.

`hosted-service` `production-ready` `actively-maintained`

🔗 [firecrawl.dev](https://firecrawl.dev)

#### [unclecode/crawl4ai](https://github.com/unclecode/crawl4ai)

⭐ 64.7k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Async Python crawler that produces clean LLM-ready Markdown with anti-bot detection, proxy escalation, Shadow DOM flattening, and deep-crawl crash recovery. The most-starred LLM-oriented web scraper, with a CLI and Docker mode.

**Use if:** You're building a RAG/agent pipeline that needs to ingest large amounts of public web content and want sane Markdown output without writing per-site parsers.

`library` `cli` `actively-maintained` `production-ready`

🔗 [crawl4ai.com](https://crawl4ai.com)

#### [scrapy/scrapy](https://github.com/scrapy/scrapy)

⭐ 61.5k · 🐍 Python · 📜 BSD-3-Clause · 🟢 Active

> The canonical Python web crawling framework — pre-LLM, but still the right choice when you need fully customizable spiders, middlewares, and pipelines for large-scale structured scraping. Maintained by Zyte.

`framework` `actively-maintained` `production-ready`

🔗 [scrapy.org](https://scrapy.org)

#### [mindsdb/mindsdb](https://github.com/mindsdb/mindsdb)

⭐ 39.1k · 🐍 Python · 🟢 Active

> SQL-compatible federated query engine that lets AI agents query 200+ structured and unstructured data sources (Postgres, MongoDB, Slack, Google Drive, files, etc.) and combines them with vectorized knowledge bases for grounded answers.

`framework` `actively-maintained` `production-ready`

🔗 [mindsdb.com](https://mindsdb.com)

#### [D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling)

⭐ 39k · 🐍 Python · 📜 BSD-3-Clause · 🟢 Active

> Adaptive Python scraping framework whose parser learns from page changes and re-locates elements when sites update, with built-in stealth fetchers that bypass Cloudflare Turnstile. Includes a Scrapy-like spider API for concurrent crawls with proxy rotation and pause/resume.

`framework` `actively-maintained`

🔗 [scrapling.readthedocs.io](https://scrapling.readthedocs.io/en/latest/)

<details>
<summary>Show 13 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [ScrapeGraphAI/Scrapegraph-ai](https://github.com/ScrapeGraphAI/Scrapegraph-ai) | 23.4k | Python | Python web-scraping library that uses LLMs and a graph pipeline to turn natural-language extraction prompts into structured data from websites or local HTML/JSON/Markdown. |
| [vanna-ai/vanna](https://github.com/vanna-ai/vanna) | 23.3k | Python | Python framework for natural-language-to-SQL using agentic RAG, with a pre-built `<vanna-chat>` web component, streaming responses, row-level security, and per-user permissions. Works across most LLMs and SQL databases. |
| [apify/crawlee](https://github.com/apify/crawlee) | 23k | TypeScript | Node.js/TypeScript web scraping and browser automation library from Apify with proxy rotation, anti-bot fingerprinting, and unified API across Puppeteer, Playwright, Cheerio, JSDOM, and raw HTTP. |
| [BuilderIO/gpt-crawler](https://github.com/BuilderIO/gpt-crawler) | 22.2k | TypeScript | Crawls a site (or a list of URLs) using Playwright and outputs a single JSON knowledge file you can upload to a custom GPT or assistant. Originally built to turn the Builder.io docs into a Q&A bot. |
| [getmaxun/maxun](https://github.com/getmaxun/maxun) | 15.5k | TypeScript | Self-hostable no-code platform for turning websites into structured APIs, with a recorder mode (record clicks, replay as a robot) and an AI mode that takes natural-language extraction instructions. Includes scrape, crawl, and search robot types plus an SDK and CLI. |
| [LonamiWebs/Telethon](https://github.com/LonamiWebs/Telethon) | 12k | Python | Pure-Python 3 asyncio MTProto client library for Telegram's API, suitable for both user accounts and bots. Repo is archived on GitHub; development moved to Codeberg. |
| [mishushakov/llm-scraper](https://github.com/mishushakov/llm-scraper) | 6.4k | TypeScript | TypeScript library on top of Playwright that extracts structured data from any webpage by passing HTML/Markdown/text/screenshots to an LLM with a Zod schema. Supports streaming and code-generation mode that emits a reusable Playwright script. |
| [joeyism/linkedin_scraper](https://github.com/joeyism/linkedin_scraper) | 4.0k | Python | Async LinkedIn scraper rewritten in v3 to use Playwright instead of Selenium, with Pydantic-typed models for profiles, companies, posts, and job listings. Requires authenticated sessions. |
| [trevorhobenshield/twitter-api-client](https://github.com/trevorhobenshield/twitter-api-client) | 1.9k | Python | An async Python client implementing X/Twitter's v1, v2, and GraphQL APIs for both authenticated automation (posting, DMs) and large-scale scraping of users, tweets, search, and Spaces audio. Login-by-cookie due to API restrictions. |
| [philschmid/clipper.js](https://github.com/philschmid/clipper.js) | 618 | TypeScript | A small Node.js CLI that fetches a web page, extracts the main content with Mozilla Readability, and converts it to Markdown using Turndown, with batch crawling support. Handy as a lightweight ingestion step for RAG. |
| [TufayelLUS/LinkedIn-Scraper](https://github.com/TufayelLUS/LinkedIn-Scraper) | 270 | Python | LinkedIn lead scraper that pulls profile and email data from company directories, distributed both as a Python script and a precompiled Windows GUI. Intended for lead generation rather than RAG ingestion. |
| [kaydotai/kay](https://github.com/kaydotai/kay) | 111 | Python | A Python client for Kay.ai's hosted Context Retrieval API, originally aimed at returning company-data embeddings for RAG. The hosted service has been paused since June 2024 and the repo is effectively frozen. |
| [manjuq/LinkedIn-Job-Applicant-Scraper](https://github.com/manjuq/LinkedIn-Job-Applicant-Scraper) | 13 | Jupyter Notebook | Small Selenium notebook that logs into LinkedIn and scrapes job applicant profile fields (name, contact, current title, resume link). A demo project, not a maintained library. |

</details>

---

## 🎨 Interface

_How users (or other agents) talk to your LLM app._

### Chat UIs

Ready-made conversational frontends you can self-host or fork.

#### [ChatGPTNextWeb/NextChat](https://github.com/ChatGPTNextWeb/NextChat)

⭐ 87.8k · 🔷 TypeScript · 📜 MIT · 🟡 Quiet

> Cross-platform (web/desktop/mobile via Tauri) lightweight ChatGPT-style client supporting Claude, DeepSeek, GPT-4, Gemini, and MCP, with one-click Vercel deploy and an enterprise edition for private hosting.

**Use if:** You want a fast, installable AI chat client across web, macOS, Windows, Linux, iOS, and Android with multi-provider support.

`actively-maintained` `production-ready`

🔗 [nextchat.club](https://nextchat.club)

#### [lobehub/lobehub](https://github.com/lobehub/lobehub)

⭐ 75.7k · 🔷 TypeScript · 🟢 Active

> Self-hostable chat UI and agent platform supporting MCP plugins, multi-model providers, knowledge bases, branching conversations, artifacts, voice, and an agent marketplace.

`framework` `production-ready` `actively-maintained`

🔗 [lobehub.com](https://lobehub.com)

#### [Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm)

⭐ 59.1k · 🟨 JavaScript · 📜 MIT · 🟢 Active

> All-in-one local-first ChatGPT-style desktop and Docker app with built-in agents, RAG, MCP support, multi-user permissions, and connectors for any major LLM/embedder/vector DB.

`framework` `production-ready` `actively-maintained`

🔗 [anythingllm.com](https://anythingllm.com)

#### [danny-avila/LibreChat](https://github.com/danny-avila/LibreChat)

⭐ 36.1k · 🔷 TypeScript · 📜 MIT · 🟢 Active

> Self-hostable enhanced ChatGPT clone supporting most major model providers (OpenAI, Anthropic, Google, AWS Bedrock, Azure, Ollama, etc.), MCP servers, code interpreter sandboxes, agent building, web search, image generation, and multi-user auth.

**Use if:** You want a fully featured, multi-provider, multi-user ChatGPT-style web app you can self-host for a team.

`actively-maintained` `production-ready`

🔗 [librechat.ai](https://librechat.ai/)

#### [Cinnamon/kotaemon](https://github.com/Cinnamon/kotaemon)

⭐ 25.3k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Open-source RAG UI for chatting with documents, with multi-user login, hybrid retrieval + reranking, in-browser PDF citations with highlights, and support for ReAct/ReWOO agents and GraphRAG indexing.

`framework` `production-ready` `actively-maintained`

🔗 [cinnamon.github.io](https://cinnamon.github.io/kotaemon/)

<details>
<summary>Show 1 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [cogentapps/chat-with-gpt](https://github.com/cogentapps/chat-with-gpt) | 2.4k | TypeScript | Self-hostable TypeScript/React ChatGPT clone with system-prompt customization, conversation search, share URLs, OpenAI Whisper speech recognition, and ElevenLabs TTS for spoken responses. |

</details>

### UI Components

Composable building blocks for chat interfaces (streaming, tool calls, citations).

#### [CopilotKit/CopilotKit](https://github.com/CopilotKit/CopilotKit)

⭐ 30.5k · 🔷 TypeScript · 📜 MIT · 🟢 Active

> React/Angular SDK for embedding agent-driven UIs into web apps, providing a chat interface, generative UI components, shared agent-UI state, and human-in-the-loop hooks built on top of the AG-UI protocol. Maintained by the team behind AG-UI.

**Use if:** You want to drop a production-grade agentic chat with generative UI and shared state into a React app instead of building it from scratch.

`framework` `actively-maintained` `production-ready`

🔗 [docs.copilotkit.ai](https://docs.copilotkit.ai)

#### [google/A2UI](https://github.com/google/A2UI)

⭐ 14.4k · 🔷 TypeScript · 📜 Apache-2.0 · 🟢 Active

> Google's open standard and libraries for agents to emit declarative JSON descriptions of UIs that client apps render with their own native component catalog (Flutter, Angular, Lit, React, etc.), keeping UI generation safe-as-data while staying framework-agnostic. Currently in v0.8 public preview.

`framework` `early` `actively-maintained`

🔗 [a2ui.org](https://a2ui.org/)

#### [ag-ui-protocol/ag-ui](https://github.com/ag-ui-protocol/ag-ui)

⭐ 13.2k · 🐍 Python · 📜 MIT · 🟢 Active

> AG-UI is an open, event-based protocol that standardizes how AI agent backends stream events (tool calls, state, generative UI) to user-facing applications, with a reference HTTP implementation and ~16 standard event types over any transport (SSE, WebSockets, webhooks).

`framework` `actively-maintained`

🔗 [ag-ui.com](https://ag-ui.com)

#### [onesine/react-tailwindcss-datepicker](https://github.com/onesine/react-tailwindcss-datepicker)

⭐ 609 · 🔷 TypeScript · 📜 MIT · 🟡 Quiet

> A React date range picker component built with Tailwind CSS 3 and dayjs, featuring theming, dark mode, single date or range selection, shortcuts, localization, and disabled-date support. Not LLM-specific, but a generic UI building block.

`library`

🔗 [react-tailwindcss-datepicker.vercel.app](https://react-tailwindcss-datepicker.vercel.app/)

### Voice & Speech

STT, TTS, and real-time voice agents.

#### [microsoft/VibeVoice](https://github.com/microsoft/VibeVoice)

⭐ 42.3k · 🐍 Python · 📜 MIT · 🟢 Active

> Microsoft's open-source frontier voice AI family covering long-form multi-speaker TTS (up to 90 min, 4 speakers), real-time streaming TTS, and a multilingual ASR model that produces structured who/when/what transcripts of 60-minute audio in one pass.

**Use if:** You want open-weight long-form TTS or multilingual structured ASR rather than calling a hosted speech API.

`library` `actively-maintained`

🔗 [microsoft.github.io](https://microsoft.github.io/VibeVoice/)

#### [cjpais/Handy](https://github.com/cjpais/Handy)

⭐ 20.6k · 🦀 Rust · 📜 MIT · 🟢 Active

> Cross-platform Tauri desktop app that hotkey-records speech and pastes a Whisper or Parakeet V3 transcription into the focused text field, fully offline with Silero VAD silence trimming.

`actively-maintained`

🔗 [handy.computer](https://handy.computer)

#### [Vaibhavs10/insanely-fast-whisper](https://github.com/Vaibhavs10/insanely-fast-whisper)

⭐ 12.7k · 📓 Jupyter Notebook · 📜 Apache-2.0 · 🟡 Quiet

> Opinionated CLI built on Hugging Face Transformers, Optimum, and Flash Attention 2 for fast Whisper transcription on NVIDIA GPUs and Mac, claiming 150 minutes of audio in under 100 seconds with Whisper Large v3.

`cli`

#### [TEN-framework/ten-framework](https://github.com/TEN-framework/ten-framework)

⭐ 10.4k · 🐍 Python · 🟢 Active

> Open-source framework for real-time multimodal conversational voice AI agents, with built-in VAD, turn detection, RTC/WebSocket transports, and ready-to-deploy agent examples.

`framework` `production-ready` `actively-maintained`

🔗 [agent.theten.ai](https://agent.theten.ai/)

#### [livekit/agents](https://github.com/livekit/agents)

⭐ 10.2k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Framework for building realtime, server-side voice/video AI agents on LiveKit, with mix-and-match STT/LLM/TTS plugins, semantic turn detection, telephony, MCP, and a built-in test framework.

`framework` `production-ready` `actively-maintained`

🔗 [docs.livekit.io](https://docs.livekit.io/agents)

<details>
<summary>Show 6 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [souzatharsis/podcastfy](https://github.com/souzatharsis/podcastfy) | 6.2k | Python | Open-source NotebookLM-style Python package that turns websites, PDFs, images, YouTube videos, or topics into multilingual conversational podcasts using Gemini, OpenAI, and ElevenLabs. |
| [google-gemini/live-api-web-console](https://github.com/google-gemini/live-api-web-console) | 2.5k | TypeScript | React-based starter app from Google Gemini for building on the Live API over WebSockets, with modules for streaming audio playback, mic/webcam/screen capture, and a unified log view. |
| [AllAboutAI-YT/talk-to-chatgpt](https://github.com/AllAboutAI-YT/talk-to-chatgpt) | 118 | Python | Minimal Python script that wires a microphone, the OpenAI ChatGPT API, and ElevenLabs TTS together to make a voice-driven ChatGPT companion. Companion code for a YouTube tutorial. |
| [mingkuan/voice-assistant-chatgpt](https://github.com/mingkuan/voice-assistant-chatgpt) | 62 | Python | Streamlit web app that turns Whisper ASR plus the ChatGPT API into a push-to-talk voice assistant supporting 97 languages, packaged with sample code from a beginner-focused book. |
| [angeligareta/hey-nova-gpt-voice-assistant](https://github.com/angeligareta/hey-nova-gpt-voice-assistant) | 20 | Python | Local Python voice assistant ("Nova") that uses Google Speech Recognition for STT, gTTS for TTS, and an unofficial ChatGPT/GPT-3 client to hold a conversation triggered by a wake word, in English or Spanish. |
| [gpaiva00/talk-to-chatGPT](https://github.com/gpaiva00/talk-to-chatGPT) | 5 | TypeScript | Tiny React + Tailwind demo app that uses `react-speech-recognition` for voice input and the browser's SpeechSynthesisUtterance to read ChatGPT replies aloud. |

</details>

---

## 🛠 Build Quality

_Tools you reach for after the prototype works but before you trust it in production._

### Evaluation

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

### Observability & Tracing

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

### Testing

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

### Prompt Engineering & Optimization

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

## 🤖 Specialized Agents

_Pre-built agents for common high-value tasks. Use as products or read the source as reference architectures._

### Coding Agents

AI pair programmers and autonomous code-edit agents.

#### [anomalyco/opencode](https://github.com/anomalyco/opencode)

⭐ 150.4k · 🔷 TypeScript · 📜 MIT · 🟢 Active

> An open-source terminal coding agent (also available as a desktop app) with two built-in modes — a full-access build agent and a read-only plan agent — switchable via Tab, plus a general subagent for complex multi-step searches.

`cli` `actively-maintained`

🔗 [opencode.ai](https://opencode.ai)

#### [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

⭐ 119.7k · 🐍 Python · 📜 MIT · 🟢 Active

> Nous Research's self-improving general-purpose agent that creates skills from experience, persists memory across sessions, and can be reached from CLI or messaging platforms (Telegram, Discord, Slack, WhatsApp). Provider-agnostic — works with Nous Portal, OpenRouter, NVIDIA NIM, OpenAI, or any custom endpoint.

`cli` `actively-maintained` `production-ready`

🔗 [hermes-agent.nousresearch.com](https://hermes-agent.nousresearch.com)

#### [anthropics/claude-code](https://github.com/anthropics/claude-code)

⭐ 118.4k · 🐚 Shell · 🟢 Active

> Anthropic's official agentic coding CLI that lives in your terminal, understands your codebase, executes routine tasks, explains code, and handles git workflows via natural language. Also runs in IDEs and as a GitHub @claude bot. Includes a plugins system.

**Use if:** You want Anthropic's first-party Claude-powered coding agent for the terminal/IDE/GitHub with active development from the model lab itself.

`cli` `actively-maintained` `production-ready`

🔗 [code.claude.com](https://code.claude.com/docs/en/overview)

#### [github/spec-kit](https://github.com/github/spec-kit)

⭐ 91.1k · 🐍 Python · 📜 MIT · 🟢 Active

> GitHub's CLI toolkit for Spec-Driven Development — install via uv and use slash/skill commands inside your coding agent (Copilot, Codex, Claude Code, Cursor, etc.) to produce executable specifications that drive implementation. Supports many agent integrations.

**Use if:** You want a structured spec-first workflow that works across whichever coding agent you use, rather than picking one tool's proprietary planning UI.

`cli` `actively-maintained`

🔗 [github.github.com](https://github.github.com/spec-kit/)

#### [openai/codex](https://github.com/openai/codex)

⭐ 78.2k · 🦀 Rust · 📜 Apache-2.0 · 🟢 Active

> OpenAI's official Codex CLI — a lightweight terminal coding agent that signs in with your ChatGPT plan (Plus/Pro/Business/Enterprise) or an API key. Companion VS Code/Cursor/Windsurf extensions and a desktop app available.

**Use if:** You're an OpenAI/ChatGPT subscriber and want a first-party terminal coding agent that uses your existing plan.

`cli` `actively-maintained` `production-ready`

<details>
<summary>Show 24 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [OpenHands/OpenHands](https://github.com/OpenHands/OpenHands) | 72.2k | Python | AI-driven software development platform offering a Python Software Agent SDK, CLI similar to Claude Code/Codex, local GUI, hosted Cloud, and self-hostable Enterprise edition. |
| [openinterpreter/open-interpreter](https://github.com/openinterpreter/open-interpreter) | 63.3k | Python | A terminal-based natural-language interface that lets LLMs write and execute Python, JavaScript, Shell, and other code locally on your machine, with explicit user approval before each run. Effectively a local, open alternative to ChatGPT Code Interpreter. |
| [AntonOsika/gpt-engineer](https://github.com/AntonOsika/gpt-engineer) | 55.2k | Python | An archived CLI that takes a natural-language software spec and has an LLM write and execute the code, iteratively asking for clarifications. The OG codegen-from-spec experimentation platform; the maintained successor is gptengineer.app/Lovable. |
| [Aider-AI/aider](https://github.com/Aider-AI/aider) | 44k | Python | A terminal-based AI pair programmer that edits code in your local Git repo, automatically commits diffs, and uses a repo map so it works on larger codebases. Works with most cloud and local LLMs (Claude, DeepSeek, GPT-4o, o1, etc.). |
| [Pythagora-io/gpt-pilot](https://github.com/Pythagora-io/gpt-pilot) | 33.8k | Python | The (now-unmaintained) core agent behind the Pythagora VS Code extension that builds full apps step by step, asking the developer for input at decision points. Repo is preserved as reference; active work happens in Pythagora's hosted product. |
| [TabbyML/tabby](https://github.com/TabbyML/tabby) | 33.5k | Rust | A self-hosted AI coding assistant offering an on-premises alternative to GitHub Copilot, with code completion, an Answer Engine for internal team Q&A grounded in connected repos/docs, and support for consumer-grade GPUs. OpenAPI interface for IDE integration. |
| [voideditor/void](https://github.com/voideditor/void) | 28.7k | TypeScript | An open-source VS Code fork pitched as a Cursor alternative — agents over your codebase, change checkpointing, BYO model, with messages sent directly to providers without data retention. Note: development is paused as the team explores other coding ideas. |
| [eyaltoledano/claude-task-master](https://github.com/eyaltoledano/claude-task-master) | 26.9k | JavaScript | A drop-in AI task-management system designed to coordinate work across coding-agent IDEs (Cursor, Windsurf, Roo, Lovable, Claude Code) via MCP. Defines main, research, and fallback model roles; expects API keys per provider. |
| [warpdotdev/Warp](https://github.com/warpdotdev/Warp) | 26.5k | — | Issues-only repo for Warp, a Rust-based agentic terminal with a built-in agent (Oz) plus orchestration of cloud coding agents (Claude Code, Codex, Gemini CLI). The terminal client itself is closed-source — only the issue tracker, themes, and workflows live in the open. |
| [BloopAI/vibe-kanban](https://github.com/BloopAI/vibe-kanban) | 25.6k | Rust | A Rust+TypeScript kanban board where each card spawns a workspace (branch + terminal + dev server) for a coding agent — Claude Code, Codex, Gemini CLI, Cursor, and 10+ others. Review diffs inline, preview the running app, and open AI-described PRs from one UI. |
| [stitionai/devika](https://github.com/stitionai/devika) | 19.5k | Python | An open-source 'Agentic Software Engineer' positioned as an alternative to Devin: takes a high-level coding task, plans steps, browses the web, writes code, and tracks progress in a UI. Marked by maintainers as early/experimental with many incomplete features. |
| [fauxpilot/fauxpilot](https://github.com/fauxpilot/fauxpilot) | 14.7k | Python | A locally hosted alternative to GitHub Copilot's server, serving SalesForce CodeGen models via NVIDIA Triton with the FasterTransformer backend. Plug-compatible with the Copilot client; aimed at on-prem code completion. |
| [TheR1D/shell_gpt](https://github.com/TheR1D/shell_gpt) | 12k | Python | A cross-platform CLI productivity tool that uses LLMs to generate shell commands, code snippets, and short docs from natural language directly in the terminal. Supports OpenAI by default and other providers via configuration. |
| [Doriandarko/claude-engineer](https://github.com/Doriandarko/claude-engineer) | 11.2k | Python | CLI and web framework that lets Claude 3.5 Sonnet generate and load its own tools at runtime, expanding its capabilities through conversation with token tracking and image analysis. |
| [The-PR-Agent/pr-agent](https://github.com/The-PR-Agent/pr-agent) | 11k | Python | Open-source AI code-review agent (originally by Qodo) that reviews and improves pull requests on GitHub, GitLab, Bitbucket, and Azure DevOps via comments, GitHub Actions, or CLI. |
| [humanlayer/humanlayer](https://github.com/humanlayer/humanlayer) | 10.6k | TypeScript | CodeLayer is an open-source IDE for orchestrating Claude Code-powered coding agents in parallel with worktrees, remote cloud workers, and battle-tested context-engineering workflows. From the team behind '12-Factor Agents' and the original 'context engineering' concept. |
| [langchain-ai/open-swe](https://github.com/langchain-ai/open-swe) | 9.7k | Python | LangChain's open-source asynchronous coding agent built on LangGraph and Deep Agents, with isolated cloud sandboxes (Modal, Daytona, Runloop, LangSmith), a curated tool set, and Slack/Linear/PR integration. Modeled on the internal coding agents at Stripe, Ramp, and Coinbase. |
| [kuafuai/DevOpsGPT](https://github.com/kuafuai/DevOpsGPT) | 6.0k | HTML | A multi-agent system that converts natural-language requirements into working software via a clarify-spec/generate-API/write-pseudocode/implement pipeline. Pitched as AI-driven software development automation; the open-source version is bare and the substantive features are in an enterprise edition. |
| [Doriandarko/o1-engineer](https://github.com/Doriandarko/o1-engineer) | 2.9k | Python | CLI tool that uses OpenAI (and Grok) APIs to generate code, edit files and folders, plan projects, and review code interactively from the terminal. |
| [Doriandarko/deepseek-engineer](https://github.com/Doriandarko/deepseek-engineer) | 2.2k | Python | A Python terminal coding assistant that uses DeepSeek's reasoning models with native function calling for read/create/edit file operations, with visible chain-of-thought and rich CLI formatting. |
| [ymichael/open-codex](https://github.com/ymichael/open-codex) | 2.2k | TypeScript | A fork of OpenAI's original Codex CLI that adds support for multiple providers (Gemini, OpenRouter, Ollama, any OpenAI-compatible endpoint) by switching from the Responses API to the Chat Completions API. Distributed as the npm package `open-codex`. |
| [ricklamers/shell-ai](https://github.com/ricklamers/shell-ai) | 1.2k | Python | A small CLI utility that turns a natural-language description into suggested shell commands, built on LangChain plus an InquirerPy interactive picker. Aimed at replacing repetitive Google searches for one-liners. |
| [shotgun-sh/shotgun](https://github.com/shotgun-sh/shotgun) | 655 | Python | A Python CLI for spec-driven development that indexes your codebase, plans a full feature, and splits it into staged PRs with file-by-file instructions for AI coding agents (Cursor, Claude Code, Codex, Antigravity). Bring-your-own-key or use Shotgun credits. |
| [langtalks/swe-agent](https://github.com/langtalks/swe-agent) | 628 | Python | An alpha-stage two-stage LangGraph SWE agent: an architect agent researches the codebase using tree-sitter and semantic search to produce an atomic-task plan, then a developer agent executes the plan with precise file edits. |

</details>

### Browser & Computer Automation

Drive a browser or full computer with an LLM.

#### [browser-use/browser-use](https://github.com/browser-use/browser-use)

⭐ 90.6k · 🐍 Python · 📜 MIT · 🟢 Active

> A Python library that lets LLM agents drive a real browser via Playwright by exposing pages as structured, accessibility-aware actions. Widely used for web automation and as the backend for many open-source web agents.

**Use if:** You want to give an LLM agent reliable, scriptable control of a Chromium browser without writing low-level Playwright glue.

`library` `production-ready` `actively-maintained`

🔗 [browser-use.com](https://browser-use.com)

#### [feder-cr/Jobs_Applier_AI_Agent_AIHawk](https://github.com/feder-cr/Jobs_Applier_AI_Agent_AIHawk)

⭐ 29.7k · 🐍 Python · 📜 AGPL-3.0 · 🔴 Archived

> AIHawk automates job applications by tailoring resumes and submitting to LinkedIn-style job boards. Third-party provider plugins were removed and the project is no longer maintained.

`archived`

#### [bytedance/UI-TARS-desktop](https://github.com/bytedance/UI-TARS-desktop)

⭐ 29.5k · 🔷 TypeScript · 📜 Apache-2.0 · 🟢 Active

> ByteDance's multimodal agent stack, shipping Agent TARS (a CLI/Web UI general-purpose GUI agent with MCP integration) and UI-TARS Desktop (a native desktop app that drives the local computer or browser via the UI-TARS vision-language model). Targets full computer-use scenarios with vision-based GUI operation.

**Use if:** You want a heavyweight, vision-based computer-use agent stack from a major lab and you're comfortable running a local VLM-driven operator.

`framework` `actively-maintained` `production-ready`

🔗 [agent-tars.com](https://agent-tars.com)

#### [microsoft/OmniParser](https://github.com/microsoft/OmniParser)

⭐ 24.7k · 📓 Jupyter Notebook · 📜 CC-BY-4.0 · 🟢 Active

> Vision-only screen parser that turns UI screenshots into structured element descriptions so LLMs (GPT-4V, Claude, etc.) can ground actions in the right region. V2 ships with a Windows VM control demo (OmniTool) supporting OpenAI, DeepSeek, Qwen, and Anthropic Computer Use.

`library` `actively-maintained`

#### [browserbase/stagehand](https://github.com/browserbase/stagehand)

⭐ 22.4k · 🔷 TypeScript · 📜 MIT · 🟢 Active

> TypeScript/Python SDK on top of Playwright for writing browser automations that mix natural-language `act`/`extract` calls with explicit Playwright code, with caching and self-healing for repeatable production workflows.

`framework` `actively-maintained`

🔗 [stagehand.dev](https://stagehand.dev)

<details>
<summary>Show 9 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern) | 21.4k | Python | Browser-automation framework that combines vision LLMs with Playwright so a swarm of agents can complete workflows on websites without hand-coded XPaths or selectors. |
| [browser-use/web-ui](https://github.com/browser-use/web-ui) | 15.9k | Python | Gradio web UI on top of the browser-use library that lets you drive an LLM browser agent with persistent sessions and your own Chrome profile, supporting OpenAI, Anthropic, Gemini, DeepSeek, Ollama, and others. |
| [trycua/cua](https://github.com/trycua/cua) | 14.6k | HTML | Open-source infrastructure for Computer-Use Agents: macOS/Linux/Windows sandboxes, SDKs, an MCP server, and benchmarks for training and evaluating agents that drive a full desktop. Includes a macOS driver that operates apps in the background without stealing focus. |
| [nanobrowser/nanobrowser](https://github.com/nanobrowser/nanobrowser) | 12.8k | TypeScript | An open-source Chrome extension that runs a multi-agent web-automation system in your own browser using your LLM API key. Pitched as a free alternative to OpenAI Operator. |
| [bytebot-ai/bytebot](https://github.com/bytebot-ai/bytebot) | 10.9k | TypeScript | A self-hosted desktop agent that runs inside a containerized Linux desktop, giving the LLM its own virtual computer with browser, file system, and apps to complete multi-step tasks via natural language. Repository is now archived. |
| [steel-dev/steel-browser](https://github.com/steel-dev/steel-browser) | 6.9k | TypeScript | An open-source browser API/sandbox for AI agents that handles sessions, pages, proxies, and stealth so you can build web-interacting agents without managing browser infrastructure. Self-hostable alternative to Browserbase-style services. |
| [lavague-ai/LaVague](https://github.com/lavague-ai/LaVague) | 6.3k | Python | A Large Action Model framework for building AI web agents that take a high-level objective and produce/execute browser actions, split between a 'World Model' for planning and an 'Action Engine' for code generation. Aimed at developers automating end-user web workflows. |
| [reworkd/tarsier](https://github.com/reworkd/tarsier) | 1.8k | Jupyter Notebook | Vision utilities from Reworkd that visually tag interactive elements on a webpage with bracketed IDs and produce an OCR-derived ASCII representation, giving text-only LLMs a useful page perception. |
| [askui/python-sdk](https://github.com/askui/python-sdk) | 529 | Python | SDK for vision-based UI automation across desktop (Windows/Mac/Linux), mobile (Android/iOS), and HMI devices — finds elements by what they look like or say rather than by selectors. Supports Anthropic, Gemini, AskUI's own models, and custom models, with MCP for extending tools. |

</details>

### Deep Research

Multi-step research agents that produce reports with citations.

#### [bytedance/deer-flow](https://github.com/bytedance/deer-flow)

⭐ 64k · 🐍 Python · 📜 MIT · 🟢 Active

> ByteDance's open-source super-agent harness (v2 is a ground-up rewrite) that orchestrates sub-agents, sandboxes, long-term memory, and extensible skills for long-horizon research, coding, and content creation tasks. Integrates LangChain/LangGraph and supports MCP.

**Use if:** You want a heavyweight long-horizon agent harness with sandboxes, sub-agents, and memory rather than building one yourself.

`framework` `actively-maintained`

🔗 [deerflow.tech](https://deerflow.tech)

#### [666ghj/BettaFish](https://github.com/666ghj/BettaFish)

⭐ 40.6k · 🐍 Python · 📜 GPL-2.0 · 🟢 Active

> A multi-agent public-opinion analysis system (Chinese-focused) that scrapes 30+ social platforms (Weibo, Xiaohongshu, Douyin, etc.) and runs five specialized agents in a 'forum' debate pattern to produce interactive HTML research reports. Built from scratch in Python without an agent framework.

`framework` `actively-maintained`

🔗 [deepwiki.com](https://deepwiki.com/666ghj/BettaFish)

#### [stanford-oval/storm](https://github.com/stanford-oval/storm)

⭐ 28.1k · 🐍 Python · 📜 MIT · 🟡 Quiet

> Stanford's research-grade LLM system that writes Wikipedia-style articles from scratch via internet search, with a Co-STORM extension for human-AI collaborative knowledge curation. Backed by NAACL and EMNLP papers and installable via `pip install knowledge-storm`.

`library`

🔗 [storm.genie.stanford.edu](http://storm.genie.stanford.edu)

#### [assafelovic/gpt-researcher](https://github.com/assafelovic/gpt-researcher)

⭐ 26.7k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Autonomous research agent that uses planner and execution sub-agents to generate questions, scrape and summarize 20+ web/local sources, and produce long-form cited markdown reports across any LLM provider. Installable as a Claude Skill.

**Use if:** You want a mature, BYO-LLM deep research agent with both web and local-document support and a frontend bundled in.

`framework` `actively-maintained` `production-ready`

🔗 [gptr.dev](https://gptr.dev)

#### [Fosowl/agenticSeek](https://github.com/Fosowl/agenticSeek)

⭐ 26.1k · 🐍 Python · 📜 GPL-3.0 · 🟢 Active

> Local Manus-alternative that runs a voice-enabled agent capable of autonomous web browsing, code writing, and multi-step task planning entirely on your hardware (no cloud APIs). Designed around local reasoning models like DeepSeek-R1.

`framework` `actively-maintained`

🔗 [agenticseek.tech](http://agenticseek.tech)

<details>
<summary>Show 14 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [dzhng/deep-research](https://github.com/dzhng/deep-research) | 18.8k | TypeScript | Minimal (<500 LoC) TypeScript deep research agent that combines Firecrawl web search with an LLM (defaults to OpenAI o3-mini) to iteratively generate queries, follow-ups, and a markdown report with configurable depth and breadth. |
| [Alibaba-NLP/DeepResearch](https://github.com/Alibaba-NLP/DeepResearch) | 18.8k | Python | Alibaba Tongyi Lab's 30.5B-parameter (3.3B activated) MoE agentic LLM tuned for long-horizon information seeking, trained with synthetic-data continual pretraining and on-policy GRPO RL. Compatible with ReAct and a heavy IterResearch inference mode. |
| [MODSetter/SurfSense](https://github.com/MODSetter/SurfSense) | 14k | Python | Self-hostable open-source NotebookLM alternative for teams: FastAPI + Next.js stack with 25+ external connectors (Drive, OneDrive, Notion, Dropbox, etc.), real-time multiplayer notebooks, AI file sorting, and exports to PDF/DOCX/HTML/LaTeX/EPUB plus podcast and video generation. |
| [zaidmukaddam/scira](https://github.com/zaidmukaddam/scira) | 11.6k | TypeScript | Open-source agentic search engine (formerly MiniPerplx) built on the Vercel AI SDK with Exa for retrieval and Upstash for rate limiting; supports 17 search modes (web, X, stocks, code, academic, reddit, GitHub, YouTube, etc.) and 'Lookouts' that schedule recurring research agents. |
| [langchain-ai/open_deep_research](https://github.com/langchain-ai/open_deep_research) | 11.3k | Python | LangChain's reference open-source deep research agent built on LangGraph, configurable across model providers, search tools, and MCP servers, ranking near the top of Deep Research Bench. |
| [langchain-ai/local-deep-researcher](https://github.com/langchain-ai/local-deep-researcher) | 9.1k | Python | LangGraph-based research assistant that runs entirely locally against Ollama or LMStudio models, iterating search-summarize-reflect cycles via DuckDuckGo/SearXNG/Tavily/Perplexity to produce a markdown summary with sources. |
| [zilliztech/deep-searcher](https://github.com/zilliztech/deep-searcher) | 7.8k | Python | Zilliz's Python deep-research agent that runs search, evaluation, and reasoning loops over private data stored in Milvus or Zilliz Cloud, with pluggable LLMs (OpenAI o3, DeepSeek, Qwen3, Claude 4, Llama 4, Grok 4) and embedding models. |
| [InternLM/MindSearch](https://github.com/InternLM/MindSearch) | 6.8k | JavaScript | Multi-agent web-search framework from InternLM that mimics Perplexity Pro / SearchGPT, with FastAPI backend supporting GPT-4, InternLM, multiple search engines, and React/Gradio/Streamlit frontends. |
| [SamuelSchmidgall/AgentLaboratory](https://github.com/SamuelSchmidgall/AgentLaboratory) | 5.5k | Python | End-to-end autonomous research workflow with specialized agents that handle literature review, experimentation, and report writing, integrating arXiv, Hugging Face, Python, and LaTeX. Also includes AgentRxiv, a framework where research agents share and build on each other's outputs. |
| [jina-ai/node-DeepResearch](https://github.com/jina-ai/node-DeepResearch) | 5.2k | TypeScript | Node.js implementation of Jina's DeepSearch loop: keep searching, reading webpages, and reasoning until an answer is found or a token budget is exhausted. Optimized for finding precise answers, not generating long reports. |
| [guy-hartstein/company-research-agent](https://github.com/guy-hartstein/company-research-agent) | 1.7k | Python | Multi-agent LangGraph + Tavily pipeline tailored to company due diligence: specialized analyzer nodes for company, industry, financial, and news data, then Gemini 2.5 Flash for synthesis and GPT-5.1 for editing the final report. Ships with a React frontend. |
| [starpig1129/DATAGEN](https://github.com/starpig1129/DATAGEN) | 1.7k | Python | Multi-agent research assistant built on LangChain/LangGraph that automates hypothesis generation, data cleaning, visualization, and report writing with a Note Taker agent for shared context. |
| [SalesforceAIResearch/enterprise-deep-research](https://github.com/SalesforceAIResearch/enterprise-deep-research) | 1.2k | Python | Salesforce's multi-agent deep research system with a master planner, four specialized search agents (general, academic, GitHub, LinkedIn), MCP-based extensible tooling, a visualization agent, and a FastAPI + React frontend with real-time streaming and human-in-the-loop steering. |
| [togethercomputer/open_deep_research](https://github.com/togethercomputer/open_deep_research) | 367 | Python | Together AI's agentic deep-research workflow that performs multi-stage planning, search, reflection, and citation-backed report writing, with optional PDF/HTML/podcast export and a Gradio webapp. |

</details>

### Code Understanding

Tools that turn a codebase into LLM-ready context.

#### [yamadashy/repomix](https://github.com/yamadashy/repomix)

⭐ 24k · 🔷 TypeScript · 📜 MIT · 🟢 Active

> CLI/web tool that packs an entire repository into a single AI-friendly XML/Markdown/text file with token counting, secret scanning, and Tree-sitter compression for feeding codebases to LLMs.

`cli` `production-ready` `actively-maintained`

🔗 [repomix.com](https://repomix.com)

#### [AsyncFuncAI/deepwiki-open](https://github.com/AsyncFuncAI/deepwiki-open)

⭐ 15.9k · 🐍 Python · 📜 MIT · 🟢 Active

> An open-source DeepWiki clone that turns any GitHub/GitLab/Bitbucket repo into an interactive AI-generated wiki with Mermaid diagrams, RAG-powered Q&A ('Ask'), and a multi-turn DeepResearch flow. Supports Gemini, OpenAI, OpenRouter, Azure, and local Ollama models.

`actively-maintained`

🔗 [asyncfunc.mintlify.app](https://asyncfunc.mintlify.app/)

#### [ahmedkhaleel2004/gitdiagram](https://github.com/ahmedkhaleel2004/gitdiagram)

⭐ 15.5k · 🔷 TypeScript · 📜 MIT · 🟢 Active

> Service that turns any GitHub repo URL into an interactive Mermaid architecture diagram by feeding the file tree and README through GPT-5-family models in a two-pass pipeline. Self-hostable on Vercel + Railway with R2 + Upstash Redis for storage and quotas.

`hosted-service` `actively-maintained`

🔗 [gitdiagram.com](https://gitdiagram.com)

#### [coderamp-labs/gitingest](https://github.com/coderamp-labs/gitingest)

⭐ 14.4k · 🐍 Python · 📜 MIT · 🟢 Active

> Replace 'hub' with 'ingest' in any GitHub URL — or use the CLI/Python package — to get a token-counted, prompt-friendly text dump of an entire repo for pasting into an LLM. Includes browser extensions and a self-hostable web service.

**Use if:** You want a frictionless way to dump any public repo into LLM context without configuring a tool locally.

`cli` `library` `actively-maintained` `production-ready`

🔗 [gitingest.com](https://gitingest.com)

#### [github/codeql](https://github.com/github/codeql)

⭐ 9.5k · CodeQL · 📜 MIT · 🟢 Active

> GitHub's open-source library of CodeQL queries and standard libraries that power Code Scanning and GitHub Advanced Security — a semantic code-querying engine for finding security vulnerabilities by treating code as data.

`library` `actively-maintained` `production-ready`

🔗 [codeql.github.com](https://codeql.github.com)

<details>
<summary>Show 6 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [mufeedvh/code2prompt](https://github.com/mufeedvh/code2prompt) | 7.3k | Rust | A fast Rust CLI (with a Python SDK and an MCP server) that ingests a codebase into a single LLM prompt with source tree, Handlebars templating, token tracking, and Git diff/log integration. Respects .gitignore and supports an interactive TUI. |
| [potpie-ai/potpie](https://github.com/potpie-ai/potpie) | 5.4k | Python | Parses a repository into a Neo4j knowledge graph of files, classes, functions, and call relationships, then runs agents grounded in that graph for spec-driven development on large codebases. Stack is FastAPI + Celery + Postgres + Redis with LiteLLM for model routing. |
| [sourcebot-dev/sourcebot](https://github.com/sourcebot-dev/sourcebot) | 3.3k | TypeScript | A self-hosted code search, code navigation, and 'Ask Sourcebot' Q&A tool over multi-repo codebases hosted anywhere. Reasoning models use built-in code search and goto-def tools to answer with inline citations and navigable snippets. |
| [mpoon/gpt-repository-loader](https://github.com/mpoon/gpt-repository-loader) | 3.0k | Python | A small CLI that walks a Git repo and concatenates files into a single LLM-friendly text dump preserving directory structure, respecting .gitignore and a custom ignore file. Useful as a building block for asking LLMs about a whole codebase. |
| [kleneway/pastemax](https://github.com/kleneway/pastemax) | 1.2k | TypeScript | A cross-platform Electron desktop app that lets you browse a repo's file tree, see token counts per file (with model context-limit warnings), and copy selected files in a clean LLM-ready format. Skips binaries and noisy files automatically. |
| [JinghaoZhao/GPT-Code-Learner](https://github.com/JinghaoZhao/GPT-Code-Learner) | 198 | Python | A small web app that lets you load a code repository and chat with GPT (or a local LLM via LocalAI) to have it explain the code interactively, using sentence-transformers for embeddings. Reference project, low traffic. |

</details>

---

## 📚 Learn From Examples

_Repos where the value is in reading the source, not running the binary._

### Tutorials & Courses

Hands-on courses and walkthroughs.

#### [codecrafters-io/build-your-own-x](https://github.com/codecrafters-io/build-your-own-x)

⭐ 497.2k · Markdown · 🟢 Active

> Massive index of 'build your own X from scratch' guides — databases, Docker, Git, programming languages, neural networks, web browsers, etc. Half a million stars; the canonical place to find learn-by-rebuilding tutorials.

`tutorial`

🔗 [codecrafters.io](https://codecrafters.io)

#### [public-apis/public-apis](https://github.com/public-apis/public-apis)

⭐ 426.9k · 🐍 Python · 📜 MIT · 🟢 Active

> Community-curated index of free public APIs across many domains (weather, finance, geo, etc.), lightly sponsored by APILayer. Useful as a source-of-truth list of integrations you might wire into an agent.

**Use if:** You're scoping which third-party APIs your agent could call and want a single browsable catalog of free options.

`tutorial` `actively-maintained`

🔗 [apilayer.com](https://APILayer.com/?utm_source=Github&utm_medium=Referral&utm_campaign=Public-apis-repo)

#### [nilbuild/developer-roadmap](https://github.com/nilbuild/developer-roadmap)

⭐ 353.7k · 🔷 TypeScript · 🟢 Active

> Fork of roadmap.sh — interactive, clickable career roadmaps for frontend, backend, DevOps, AI engineer, MLOps, and many more tracks. Useful as a 'what should I learn next' map for engineers entering the AI space.

`tutorial` `actively-maintained`

🔗 [roadmap.sh](https://roadmap.sh)

#### [donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer)

⭐ 344.8k · 🐍 Python · 🟢 Active

> Curated guide to designing large-scale systems and prepping for system-design interviews, with Anki flashcards. Pre-LLM but the canonical reference for distributed-systems primitives an AI app needs (queues, caches, sharding, etc.).

`tutorial`

#### [yangshun/tech-interview-handbook](https://github.com/yangshun/tech-interview-handbook)

⭐ 139k · 🔷 TypeScript · 📜 MIT · 🟢 Active

> Curated coding-interview prep materials by the author of Blind 75 — Grind 75 questions, behavioral guides, resume guidance, and algorithm cheatsheets. Not AI-related; included because it's a popular general engineering resource.

`tutorial` `actively-maintained`

🔗 [www.techinterviewhandbook.org](https://www.techinterviewhandbook.org)

<details>
<summary>Show 48 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [krahets/hello-algo](https://github.com/krahets/hello-algo) | 125.7k | Java | Animated, multilingual data structures and algorithms textbook with one-click runnable code in 13 languages. Not AI-specific; included as foundational CS material. |
| [ripienaar/free-for-dev](https://github.com/ripienaar/free-for-dev) | 120.9k | HTML | Maintained list of SaaS, PaaS, and IaaS offerings with persistent free tiers useful for developers and infra ops. Adjacent to AI work but commonly used to source free LLM/embedding/vector-DB tiers. |
| [microsoft/generative-ai-for-beginners](https://github.com/microsoft/generative-ai-for-beginners) | 109.9k | Jupyter Notebook | Microsoft's 21-lesson course teaching the fundamentals of building generative AI applications, covering prompt engineering, RAG, agents, and more. Translated into 50+ languages. |
| [Shubhamsaboo/awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps) | 107.7k | Python | Cookbook of 100+ hand-built, runnable LLM/RAG/agent template apps spanning starter, advanced, multi-agent, voice, MCP, and fine-tuning categories. Each template ships with a free walkthrough on Unwind AI and is provider-agnostic via config. |
| [mtdvio/every-programmer-should-know](https://github.com/mtdvio/every-programmer-should-know) | 98.8k | — | Highly-opinionated, link-based collection covering algorithms, data structures, computer-science fundamentals, falsehoods, distributed systems, and more. General programmer canon, not AI-specific. |
| [microsoft/Web-Dev-For-Beginners](https://github.com/microsoft/Web-Dev-For-Beginners) | 95.7k | JavaScript | Microsoft's 24-lesson, 12-week curriculum covering HTML, CSS, and JavaScript fundamentals through hands-on projects. General web-dev onboarding, not LLM-specific. |
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | 91.6k | Jupyter Notebook | Sebastian Raschka's official code for the book "Build a Large Language Model (From Scratch)," walking through coding, pretraining, and finetuning a GPT-like model in PyTorch step by step. |
| [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) | 85.7k | — | Curated link list of Model Context Protocol servers grouped by language, scope (cloud vs local), and OS, with companion lists of MCP clients and quickstart tutorials. |
| [dair-ai/Prompt-Engineering-Guide](https://github.com/dair-ai/Prompt-Engineering-Guide) | 73.9k | MDX | DAIR.AI's long-running guide collecting papers, lessons, notebooks, and references for prompt engineering, context engineering, RAG, and AI agents. Companion site at promptingguide.ai. |
| [openai/openai-cookbook](https://github.com/openai/openai-cookbook) | 73k | Jupyter Notebook | OpenAI's official collection of example notebooks and guides for the OpenAI API, covering embeddings, function calling, fine-tuning, evals, agents, and more. Curated reference site at cookbook.openai.com. |
| [microsoft/ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners) | 59.8k | Jupyter Notebook | Microsoft's 12-lesson Jupyter notebook course on building AI agents, covering Semantic Kernel, AutoGen, agentic RAG, and related patterns. Translated into 50+ languages. |
| [charlax/professional-programming](https://github.com/charlax/professional-programming) | 50.8k | Python | Categorized collection of articles, books, and talks for working software engineers — career growth, code review, design, debugging, databases, architecture. Includes a small 'agentic coding' section but is broadly profession-focused. |
| [GokuMohandas/Made-With-ML](https://github.com/GokuMohandas/Made-With-ML) | 47.4k | Jupyter Notebook | End-to-end course that walks through designing, developing, deploying, and iterating on a production ML application with software-engineering best practices, MLOps tooling, and CI/CD. Heavily classical-ML, partnered with Anyscale. |
| [DataExpert-io/data-engineer-handbook](https://github.com/DataExpert-io/data-engineer-handbook) | 41.1k | Jupyter Notebook | Curated index of data engineering resources — books, communities, bootcamp materials, vendor lists, and project ideas. The handbook for breaking into data engineering rather than LLM-specific content. |
| [patchy631/ai-engineering-hub](https://github.com/patchy631/ai-engineering-hub) | 34.1k | Jupyter Notebook | 93+ project-based tutorials grouped by difficulty, covering OCR with Llama, local ChatGPT clones, RAG, agents, MCP, and fine-tuning. Companion to the 'Daily Dose of DS' newsletter. |
| [GorvGoyl/Clone-Wars](https://github.com/GorvGoyl/Clone-Wars) | 34.1k | — | Index of 100+ open-source clones and alternatives of popular consumer apps (Airbnb, Instagram, Netflix, Spotify) with links to source, tech stack, and tutorials. Reference list, not LLM-related. |
| [e2b-dev/awesome-ai-agents](https://github.com/e2b-dev/awesome-ai-agents) | 27.5k | — | A curated list of AI autonomous agents — both open-source projects and closed-source companies — categorized by use case, maintained by the e2b team. Includes a separate companion list for SDKs. |
| [NirDiamant/RAG_Techniques](https://github.com/NirDiamant/RAG_Techniques) | 27k | Jupyter Notebook | Notebook tutorials walking through 20+ advanced RAG techniques (hierarchical, query rewriting, fusion, reranking, evaluation). One of the most comprehensive single-author RAG references; companion book on Amazon. |
| [systemdesign42/system-design-academy](https://github.com/systemdesign42/system-design-academy) | 24.2k | — | Index of system-design case studies, fundamentals, interview material, AI engineering notes, and software whitepapers, organized A–Z. Companion to a paid newsletter. |
| [NirDiamant/GenAI_Agents](https://github.com/NirDiamant/GenAI_Agents) | 21.6k | Jupyter Notebook | 50+ notebook tutorials and reference implementations covering generative-AI agents from simple conversational bots to complex multi-agent systems, mostly built with LangChain/LangGraph. Sister repo to RAG_Techniques. |
| [anthropics/courses](https://github.com/anthropics/courses) | 20.9k | Jupyter Notebook | Anthropic's official educational courses covering Claude API fundamentals, prompt engineering, real-world prompting, prompt evaluations, and tool use as Jupyter notebooks. |
| [humanlayer/12-factor-agents](https://github.com/humanlayer/12-factor-agents) | 19.5k | TypeScript | A written manifesto and reference content laying out 12 engineering principles for building reliable production LLM agents — covering context ownership, control flow, error handling, and small focused agents. Read for the ideas, not as runnable software. |
| [NirDiamant/agents-towards-production](https://github.com/NirDiamant/agents-towards-production) | 18.9k | Jupyter Notebook | 28 production-grade tutorials covering stateful workflows, vector memory, web search, Docker deployment, FastAPI endpoints, security guardrails, GPU scaling, and multi-agent coordination. Code-first sibling to the author's RAG_Techniques repo. |
| [stas00/ml-engineering](https://github.com/stas00/ml-engineering) | 17.8k | Python | Stas Bekman's open book of practical lessons from training BLOOM-176B, IDEFICS-80B, and RAG models — covering hardware, networking, SLURM orchestration, training, inference, and debugging at scale. Aimed at LLM/VLM training engineers. |
| [google-gemini/cookbook](https://github.com/google-gemini/cookbook) | 17.1k | Jupyter Notebook | Google's official collection of hands-on notebooks and quickstarts for the Gemini API, covering text, multimodal, tool use, grounding, and Gemini 3 features. Companion to ai.google.dev. |
| [anthropics/claude-quickstarts](https://github.com/anthropics/claude-quickstarts) | 16.3k | Python | Anthropic's collection of starter projects (customer support agent, financial data analyst, computer use demo, browser tools, autonomous coding agent) for getting started with the Claude API. |
| [DataTalksClub/mlops-zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) | 14.5k | Jupyter Notebook | DataTalks.Club's free MLOps course covering experiment tracking with MLflow, orchestration, deployment with Flask/Kinesis/Lambda, and monitoring. Classical MLOps focus rather than LLMOps, but a useful operational baseline. |
| [udlbook/udlbook](https://github.com/udlbook/udlbook) | 9.4k | Jupyter Notebook | Companion notebooks for Simon Prince's 'Understanding Deep Learning' textbook. README is empty; the value is the exercises that pair with the published book. |
| [roboflow/notebooks](https://github.com/roboflow/notebooks) | 9.3k | Jupyter Notebook | Curated collection of Colab/Kaggle notebook tutorials for SOTA computer-vision models — YOLOv11/26, SAM 2/3, RF-DETR, Florence-2, PaliGemma 2, Qwen2.5/3-VL, GLM-OCR — covering detection, segmentation, OCR, pose, and tracking workflows. |
| [aladdinpersson/Machine-Learning-Collection](https://github.com/aladdinpersson/Machine-Learning-Collection) | 8.4k | Python | PyTorch and TensorFlow code snippets accompanying a YouTube channel — implementations of classic ML algorithms, GANs, object detection nets, and architecture papers. Pre-LLM era, useful as a reference for building blocks. |
| [TheLastBen/fast-stable-diffusion](https://github.com/TheLastBen/fast-stable-diffusion) | 7.9k | Python | Collection of Colab notebooks for running ComfyUI, AUTOMATIC1111, and DreamBooth fine-tuning of Stable Diffusion / SDXL / Flux quickly on free or cheap GPUs. The README mostly points at the notebooks and an external paid trainer service. |
| [microsoft/Mastering-GitHub-Copilot-for-Paired-Programming](https://github.com/microsoft/Mastering-GitHub-Copilot-for-Paired-Programming) | 7.8k | Python | Microsoft's multi-module course teaching GitHub Copilot usage — recently updated to cover Agent Mode for autonomous code execution and multi-step planning. Lessons span Python, JavaScript, and C#. |
| [huggingface/smol-course](https://github.com/huggingface/smol-course) | 6.6k | Jupyter Notebook | Hugging Face's hands-on course on aligning small language and vision models (SmolLM3, SmolVLM2): instruction tuning, evaluation, DPO preference alignment, RL, and synthetic data. |
| [geohot/fromthetransistor](https://github.com/geohot/fromthetransistor) | 6.5k | — | George Hotz's outline for a 12-week course that builds a full computer stack from transistors through CPU, compiler, OS, and web browser. Outline only, hasn't been actively developed since 2021. |
| [udacity/deep-learning-v2-pytorch](https://github.com/udacity/deep-learning-v2-pytorch) | 5.5k | Jupyter Notebook | Notebooks from Udacity's Deep Learning Nanodegree covering CNNs, RNNs, GANs, sentiment analysis, and style transfer in PyTorch. No longer maintained (last push 2023) and pre-LLM in scope. |
| [decodingai-magazine/llm-twin-course](https://github.com/decodingai-magazine/llm-twin-course) | 4.3k | Python | Free 12-lesson course teaching how to build and deploy a production-ready LLM + RAG system end-to-end, covering data collection, feature pipelines, fine-tuning with QLoRA, and AWS SageMaker deployment. |
| [huggingface/diffusion-models-class](https://github.com/huggingface/diffusion-models-class) | 4.3k | Jupyter Notebook | Materials for Hugging Face's free Diffusion Models course: theory, the 🤗 Diffusers library, training from scratch, fine-tuning, conditional generation, and building custom pipelines. Notebook-driven across four units. |
| [decodingai-magazine/second-brain-ai-assistant-course](https://github.com/decodingai-magazine/second-brain-ai-assistant-course) | 2.7k | Jupyter Notebook | Six-module course that walks you through building an agentic RAG system over a personal Notion knowledge base, using ZenML, Opik, MongoDB, Hugging Face, and smolagents. Covers fine-tuning, evaluation, and serverless deployment. |
| [neural-maze/philoagents-course](https://github.com/neural-maze/philoagents-course) | 1.5k | Python | Six-module course that builds an AI-powered game where you can chat with historical philosophers (Plato, Aristotle, Turing) using LangGraph, Groq, MongoDB, FastAPI/WebSockets, and Opik for evaluation. |
| [togethercomputer/together-cookbook](https://github.com/togethercomputer/together-cookbook) | 1.1k | Jupyter Notebook | Together AI's cookbook of notebooks demonstrating agent workflows (serial chain, router, parallel, looping, orchestrator), open-model usage, and reasoning patterns on the Together API. |
| [lancedb/vectordb-recipes](https://github.com/lancedb/vectordb-recipes) | 944 | Jupyter Notebook | LanceDB's collection of notebooks and small apps showing RAG, multimodal search, AI agents, and recommender patterns built on top of the LanceDB vector store. |
| [microsoft/rag-time](https://github.com/microsoft/rag-time) | 862 | Jupyter Notebook | A five-week video course with companion Jupyter notebooks teaching RAG fundamentals through advanced retrieval techniques (hybrid search, binary quantization, HNSW), with episodes covering Azure AI Search-powered retrieval systems. |
| [SafeRL-Lab/agentic-web](https://github.com/SafeRL-Lab/agentic-web) | 465 | — | A curated bibliography of academic papers on the 'Agentic Web' covering agent planning, multi-agent learning, retrieval, recommendation, safety, and benchmarks. It's a research reading list, not runnable code. |
| [decodingai-magazine/enterprise-mcp-course](https://github.com/decodingai-magazine/enterprise-mcp-course) | 265 | Python | Open-source course for building an enterprise PR-reviewer assistant integrated with GitHub, Slack, and Asana via custom MCP servers and a custom MCP host (no Claude Desktop dependency). Focused on scaling MCP architectures inside an organization. |
| [iusztinpaul/designing-real-world-ai-agents-workshop](https://github.com/iusztinpaul/designing-real-world-ai-agents-workshop) | 196 | Python | Hands-on workshop (presented at AI Engineering Conference Europe) for building a multi-agent system with two MCP servers — a Gemini-grounded Deep Research Agent and a LinkedIn Writing workflow with an evaluator-optimizer loop. Includes slides and full YouTube recording. |
| [carneiroDotDev/agentic-ai-ws](https://github.com/carneiroDotDev/agentic-ai-ws) | 14 | Jupyter Notebook | A nine-part workshop using Google's Agent Development Kit (ADK) to teach agent fundamentals, custom tools, multi-agent teams, sequential/loop/parallel workflows, and Cloud Run deployment. Also includes alternative TypeScript examples using Google GenAI SDK and Vercel AI SDK. |
| [AnshuJalan/wad-workshop-resources](https://github.com/AnshuJalan/wad-workshop-resources) | 3 | — | Slides, code, and links from a 2022 workshop on building a Tezos blockchain dApp with SmartPy and React. Off-topic for LLM work; included for completeness. |
| [omidreza-amrollahi/DeepLearning.AI---Retrieval-Augmented-Generation--RAG-](https://github.com/omidreza-amrollahi/DeepLearning.AI---Retrieval-Augmented-Generation--RAG-) | 1 | — | Personal repository of notes/exercises from the DeepLearning.AI RAG short course. Empty README; effectively a notebook scratch pad. |

</details>

### Reference Architectures

Working end-to-end implementations you can adapt.

#### [pathwaycom/llm-app](https://github.com/pathwaycom/llm-app)

⭐ 59.9k · 📓 Jupyter Notebook · 📜 MIT · 🟡 Quiet

> Pathway's collection of ready-to-deploy RAG and enterprise-search templates that stay live-synced with Sharepoint, Google Drive, S3, Kafka, and Postgres, with built-in vector/hybrid indexing.

`framework` `actively-maintained`

🔗 [pathway.com](https://pathway.com/developers/templates/)

#### [virattt/ai-hedge-fund](https://github.com/virattt/ai-hedge-fund)

⭐ 57.5k · 🐍 Python · 🟢 Active

> Educational proof-of-concept hedge fund where 19 specialized agents (Buffett, Munger, Burry, Lynch, etc., plus risk and portfolio managers) collaborate to produce trading signals. Does not place real trades.

`demo` `actively-maintained`

#### [google-gemini/gemini-fullstack-langgraph-quickstart](https://github.com/google-gemini/gemini-fullstack-langgraph-quickstart)

⭐ 18.1k · 📓 Jupyter Notebook · 📜 Apache-2.0 · 🟢 Active

> End-to-end example pairing a React/Vite frontend with a LangGraph + FastAPI backend that uses Gemini 2.5 and Google Search to run an iterative research loop (generate queries, search, reflect, refine) and produce cited answers.

`demo` `actively-maintained`

🔗 [ai.google.dev](https://ai.google.dev/gemini-api/docs/google-search)

#### [lucidrains/DALLE2-pytorch](https://github.com/lucidrains/DALLE2-pytorch)

⭐ 11.3k · 🐍 Python · 📜 MIT · 🔴 Dormant

> Community PyTorch implementation of OpenAI's DALL-E 2 architecture, focused on the diffusion prior + decoder pipeline that maps CLIP text embeddings to images. Used by LAION and others as the basis for open replication efforts.

`library`

#### [microsoft/TinyTroupe](https://github.com/microsoft/TinyTroupe)

⭐ 7.4k · 📓 Jupyter Notebook · 📜 MIT · 🟢 Active

> Experimental Microsoft library for simulating personas (TinyPersons) in TinyWorld environments using GPT-4 to generate consumer behavior for ad evaluation, focus groups, and synthetic data.

`library` `early` `actively-maintained`

<details>
<summary>Show 13 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [developersdigest/llm-answer-engine](https://github.com/developersdigest/llm-answer-engine) | 5.0k | TypeScript | A reference Next.js implementation of a Perplexity-style answer engine that combines Groq + Mixtral, LangChain.js, Brave Search, and Serper to return cited answers with images, videos, and follow-up questions. Designed to be forked as a starting point. |
| [NirDiamant/Controllable-RAG-Agent](https://github.com/NirDiamant/Controllable-RAG-Agent) | 1.6k | Jupyter Notebook | Tutorial implementation of a deterministic-graph RAG agent that decomposes complex questions, anonymizes entities, plans sub-tasks, retrieves quotes, and uses Ragas for evaluation. |
| [lucidrains/video-diffusion-pytorch](https://github.com/lucidrains/video-diffusion-pytorch) | 1.4k | Python | PyTorch implementation of Jonathan Ho's Video Diffusion Models paper, with a space-time factored U-Net for text-to-video generation and a Trainer class for training on folders of GIFs. Useful as a readable reference for video DDPM architectures. |
| [transitive-bullshit/yt-semantic-search](https://github.com/transitive-bullshit/yt-semantic-search) | 537 | TypeScript | A reference Next.js app for OpenAI-powered semantic search over a YouTube playlist, built around the All-In Podcast and using Pinecone for vector storage. Useful as a small end-to-end RAG-over-transcripts example. |
| [langchain-ai/rag-research-agent-template](https://github.com/langchain-ai/rag-research-agent-template) | 304 | Python | LangGraph Studio starter template demonstrating a three-graph RAG research agent: an indexing graph, a routing retrieval graph, and a researcher subgraph that decomposes queries into parallel retrievals over Elasticsearch (or other configurable retrievers). |
| [dmarx/video-killed-the-radio-star](https://github.com/dmarx/video-killed-the-radio-star) | 217 | Jupyter Notebook | Notebook and helper library that turns an mp3 or YouTube URL into an AI music video by transcribing lyrics with Whisper and generating per-line frames with Stable Diffusion, then reordering them into a smooth animation. A reference for how to wire ASR + diffusion into a pipeline. |
| [Nachoeigu/agentic-customer-service-medical-clinic](https://github.com/Nachoeigu/agentic-customer-service-medical-clinic) | 215 | Python | Reference LangGraph + LangChain agent for a medical/dental clinic that handles WhatsApp-style queries: booking, rescheduling, checking results, and answering general questions via RAG. |
| [raminmohammadi/ai-agent-smart-assist](https://github.com/raminmohammadi/ai-agent-smart-assist) | 214 | Python | A LangChain-based smart assistant demo with a FastAPI backend and Next.js frontend that classifies text, ingests files into a FAISS vector store, and answers questions over the ingested knowledge base. It uses Gemini via Vertex AI, Sentence Transformers for embeddings, and Unstructured for document parsing. |
| [deepset-ai/haystack-demos](https://github.com/deepset-ai/haystack-demos) | 136 | Python | A collection of fully working demo applications built on deepset's Haystack framework, covering advanced RAG pipelines, agentic systems, and other compound AI use cases. Intended as runnable references rather than libraries. |
| [gotohuman/gotohuman-langgraph-lead-example](https://github.com/gotohuman/gotohuman-langgraph-lead-example) | 101 | TypeScript | An example LangGraph.js agent that drafts a sales outreach email from a lead's address and pauses for human review via gotoHuman before sending. Useful as a reference for human-in-the-loop patterns in LangGraph workflows. |
| [Beenyaa/2022-cohere-hackathon-team-turing](https://github.com/Beenyaa/2022-cohere-hackathon-team-turing) | 11 | Python | A 2022 Cohere hackathon submission implementing a customer-support and customer-chat web app served by FastAPI/uvicorn and powered by Cohere's API. Included as a small reference, not actively maintained. |
| [vinush-vigneswaran/debait](https://github.com/vinush-vigneswaran/debait) | 5 | Python | A Cohere hackathon project: a conversational agent that debates a chosen article or topic using Cohere's Generate and Classify endpoints with simple prompt engineering and history modeling. Tiny reference, not maintained. |
| [Azure-For-Everyone/sk-hotelfiltering](https://github.com/Azure-For-Everyone/sk-hotelfiltering) | 5 | JavaScript | Demo project showing how to embed Microsoft's Semantic Kernel into a React + Python hotel-booking site so users can filter hotels via natural language. |

</details>

### Diagrams & Architectures

Visual references for system design.

#### [AykutSarac/jsoncrack.com](https://github.com/AykutSarac/jsoncrack.com)

⭐ 43.9k · 🔷 TypeScript · 📜 Apache-2.0 · 🟢 Active

> Open-source visualizer that renders JSON, YAML, CSV, and XML as interactive graphs, with format conversion, JSON Schema generation, jq/JSONPath queries, and PNG/SVG export. All processing is local; ships VS Code and Chrome extensions.

`actively-maintained` `production-ready`

🔗 [jsoncrack.com](https://jsoncrack.com/)

#### [mingrammer/diagrams](https://github.com/mingrammer/diagrams)

⭐ 42.2k · 🐍 Python · 📜 MIT · 🟢 Active

> Python DSL for drawing cloud and system architecture diagrams as code, with node sets for AWS, Azure, GCP, Kubernetes, Alibaba, Oracle, on-prem, SaaS, and major frameworks. Renders via Graphviz; doesn't manage real infrastructure.

`library` `actively-maintained` `production-ready`

🔗 [diagrams.mingrammer.com](https://diagrams.mingrammer.com)

### Enterprise & Cloud References

Vendor-published reference implementations (Azure, Nvidia, etc.) — useful even if you don't use the vendor.

#### [Azure-Samples/azure-search-openai-demo](https://github.com/Azure-Samples/azure-search-openai-demo)

⭐ 7.6k · 🐍 Python · 📜 MIT · 🟢 Active

> The flagship Azure RAG demo: a ChatGPT-style frontend over your own documents using Azure OpenAI + Azure AI Search, with citations, thought-process visibility, configurable behavior in the UI, and broad document-format support. Python backend with parallel JS/.NET/Java siblings.

**Use if:** You're building enterprise RAG on Azure and want the canonical reference implementation to fork or learn from.

`demo` `actively-maintained`

🔗 [azure.microsoft.com](https://azure.microsoft.com/products/search)

#### [GoogleCloudPlatform/agent-starter-pack](https://github.com/GoogleCloudPlatform/agent-starter-pack)

⭐ 6.3k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Production templates for shipping agents to Google Cloud — pre-built ReAct, RAG, multi-agent, and Live API agents wired up with CI/CD, Vertex AI evaluation, observability, and Cloud Run/Agent Engine deployment via Terraform. Note: now superseded by the new agents-cli, with no future feature work planned here.

`framework` `actively-maintained`

🔗 [googlecloudplatform.github.io](https://googlecloudplatform.github.io/agent-starter-pack/)

#### [microsoft/BotBuilder-Samples](https://github.com/microsoft/BotBuilder-Samples)

⭐ 4.5k · 🌐 HTML · 📜 MIT · 🔴 Archived

> Microsoft's archived sample collection for the Bot Framework SDK in C#, JS/TS, and Python, covering common conversational-bot patterns. Microsoft now points new builders to the Microsoft 365 Agents SDK.

`demo` `archived`

🔗 [github.com](https://github.com/Microsoft/botframework)

#### [Azure/MachineLearningNotebooks](https://github.com/Azure/MachineLearningNotebooks)

⭐ 4.4k · 📓 Jupyter Notebook · 📜 MIT · 🔴 Dormant

> The deprecated Azure ML Python SDK v1 sample notebooks. Microsoft now points users to the v2 azureml-examples repo; these are kept around for reference only.

`tutorial`

🔗 [docs.microsoft.com](https://docs.microsoft.com/azure/machine-learning/service/)

#### [Azure-Samples/graphrag-accelerator](https://github.com/Azure-Samples/graphrag-accelerator)

⭐ 2.4k · 🐍 Python · 📜 MIT · 🔴 Archived

> An Azure deployment template that wraps Microsoft's graphrag library as a hosted API for indexing and querying knowledge-graph-augmented RAG. Repository is no longer maintained — development has moved to the upstream graphrag library.

`demo` `archived`

🔗 [github.com](https://github.com/microsoft/graphrag)

<details>
<summary>Show 20 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [Azure/azureml-examples](https://github.com/Azure/azureml-examples) | 2.0k | Jupyter Notebook | The official, community-driven Azure Machine Learning v2 examples — Python, .NET, and TypeScript SDK samples plus CLI examples, all CI-tested with GitHub Actions. The successor to the deprecated MachineLearningNotebooks repo. |
| [microsoft/sample-app-aoai-chatGPT](https://github.com/microsoft/sample-app-aoai-chatGPT) | 1.9k | Python | A simple chat web app sample showing how to integrate Azure OpenAI with Azure OpenAI On Your Data, supporting Azure AI Search, Cosmos DB Mongo vCore, Elasticsearch, Pinecone, and other backends. Deployable to Azure App Service via AZD or one-click button. |
| [NVIDIA/accelerated-computing-hub](https://github.com/NVIDIA/accelerated-computing-hub) | 1.5k | Jupyter Notebook | NVIDIA-curated collection of GPU-computing tutorials and syllabi (CUDA C++, CUDA Tile, Standard Parallelism, Accelerated Python, nvmath-python, CuPy/cuDF/CCCL) deployable to NVIDIA Brev or Google Colab via Docker Compose. |
| [Azure-Samples/openai](https://github.com/Azure-Samples/openai) | 1.3k | Jupyter Notebook | Microsoft's growing collection of Azure OpenAI and Azure AI Foundry samples, including agent-based reference solutions for customer assist, release management, and sales analysis. Companion to the OpenAI cookbook with Azure-specific specifics. |
| [Azure-Samples/chat-with-your-data-solution-accelerator](https://github.com/Azure-Samples/chat-with-your-data-solution-accelerator) | 1.2k | Python | An Azure RAG accelerator with a configurable orchestrator (Semantic Kernel, LangChain, OpenAI Functions, or Prompt Flow), document ingestion for many file types, web indexing, speech-to-text, and a deployable chat UI. Explicitly meant as a starting point, not a production drop-in. |
| [Azure/GPT-RAG](https://github.com/Azure/GPT-RAG) | 1.1k | Python | A multi-repo solution accelerator for enterprise RAG on Azure with a Zero-Trust architecture, AI agents (e.g., NL2SQL), end-to-end observability, and Bicep/PowerShell deployment templates. Designed for regulated environments where security posture matters. |
| [Azure-Samples/contoso-chat](https://github.com/Azure-Samples/contoso-chat) | 759 | Bicep | An end-to-end RAG retail copilot sample using Azure AI Foundry and Prompty — covers GPT-4 app code, evaluations, AZD CLI deployment automation, GitHub Actions for CI/CD eval and deploy, and intent mapping. A reference architecture for productionizing RAG on Azure. |
| [NVIDIA-AI-Blueprints/aiq](https://github.com/NVIDIA-AI-Blueprints/aiq) | 492 | Python | Reference deep-research agent built on NVIDIA's NeMo Agent Toolkit and LangChain Deep Agents, with an orchestration node that classifies intent and switches between shallow tool-using research and long-running multi-step deep research with citations. Includes evaluation harnesses against DeepResearch Bench leaderboards. |
| [Azure-Samples/contoso-creative-writer](https://github.com/Azure-Samples/contoso-creative-writer) | 420 | Bicep | An Azure sample demonstrating a multi-agent creative writing assistant: a research agent uses Bing Grounding via Azure AI Agent Service, a product agent does semantic search over Azure AI Search, and writer/editor agents collaborate on the article. Deployed via FastAPI + AZD. |
| [microsoft/PubSec-Info-Assistant](https://github.com/microsoft/PubSec-Info-Assistant) | 399 | Python | An end-to-end RAG agent template targeted at public-sector deployments — Azure OpenAI + Azure AI Search with secure-mode deployment, ingestion pipelines, and considerations for production adoption baked in. |
| [Azure-Samples/azure-search-power-skills](https://github.com/Azure-Samples/azure-search-power-skills) | 320 | C# | A grab-bag of custom skills (Azure Functions in C# and Python) you can plug into Azure AI Search indexers — Azure OpenAI inference, geo lookup, acronym linking, PII anonymization via Presidio, Bing entity search, and more. Use as templates or deploy as-is. |
| [MicrosoftLearning/mslearn-azure-ml](https://github.com/MicrosoftLearning/mslearn-azure-ml) | 303 | Jupyter Notebook | Hands-on lab notebooks accompanying the Microsoft Learn paths for Azure Machine Learning v2. Note: scheduled for retirement on 2026-04-30 with the entire repo to be removed. |
| [microsoft/CAIRA](https://github.com/microsoft/CAIRA) | 200 | HCL | Composable AI Reference Architectures — a Terraform-based suite of modular, infrastructure-as-code accelerators for setting up secure, observable Azure AI Foundry environments with private networking and CI/CD. Not a turnkey solution but a baseline. |
| [microsoft/AzureDataRetrievalAugmentedGenerationSamples](https://github.com/microsoft/AzureDataRetrievalAugmentedGenerationSamples) | 176 | Jupyter Notebook | A collection of RAG sample notebooks across Azure data products — PostgreSQL, Cosmos DB (Mongo vCore, NoSQL, PostgreSQL), Redis, Azure SQL, and Fabric OneLake — demonstrating native vector indexing or Azure Cognitive Search integration. |
| [MicrosoftLearning/mslearn-knowledge-mining](https://github.com/MicrosoftLearning/mslearn-knowledge-mining) | 157 | C# | Lab files for the Microsoft Learn modules on Azure AI Knowledge Mining (Azure AI Search + cognitive skills). Minimal README — lab content lives on the linked GitHub Pages site. |
| [Azure-Samples/container-apps-openai](https://github.com/Azure-Samples/container-apps-openai) | 153 | HCL | A Terraform sample deploying two Azure Container Apps that run a Chainlit-based chat UI plus a Documents Q&A app over uploaded PDFs/DOCX, using LangChain + ChromaDB and Azure OpenAI behind private endpoints with managed identity. |
| [Azure-Samples/Azure-Language-OpenAI-Conversational-Agent-Accelerator](https://github.com/Azure-Samples/Azure-Language-OpenAI-Conversational-Agent-Accelerator) | 122 | Python | An Azure agent template that combines Azure AI Language (Conversational Language Understanding + Custom Question Answering) with Azure OpenAI to add deterministic intent routing and exact-answer matching to a RAG chatbot, reducing hallucination on common queries. |
| [aws-samples/aws-agentic-document-assistant](https://github.com/aws-samples/aws-agentic-document-assistant) | 98 | Jupyter Notebook | AWS reference implementation of a ReAct-style document assistant that combines RAG (semantic search) with batch entity extraction + SQL querying for analytical questions, deployed via CDK with a Next.js + Cognito frontend on Bedrock. |
| [Azure-Samples/summarization-openai-python-promptflow](https://github.com/Azure-Samples/summarization-openai-python-promptflow) | 39 | Bicep | An Azure Container Apps sample where workers report issues by voice; Azure AI Speech transcribes, then Prompty/PromptFlow + Azure OpenAI summarize and route the text to the right department. |
| [omidreza-amrollahi/nvidia-workshop-deploy-rag-to-production](https://github.com/omidreza-amrollahi/nvidia-workshop-deploy-rag-to-production) | 1 | Jupyter Notebook | Workshop materials from NVIDIA GTC 2025 Paris on deploying a RAG system to production. The README is empty; value is in the notebooks themselves. |

</details>

---

## 🔬 Adjacent Domains

_Not strictly LLM tooling, but useful when your AI app reaches into these areas._

### Classical NLP

Pre-LLM NLP libraries — still the right tool for many narrow tasks.

#### [3b1b/manim](https://github.com/3b1b/manim)

⭐ 86.3k · 🐍 Python · 📜 MIT · 🟢 Active

> Grant Sanderson's (3Blue1Brown) Python animation engine for explanatory math videos. Not LLM-related, but the canonical programmatic-animation toolkit; the more stable community fork lives at ManimCommunity/manim.

**Use if:** You want to script precise mathematical animations the way 3Blue1Brown does (not for AI work directly).

`library` `actively-maintained`

#### [fastai/fastai](https://github.com/fastai/fastai)

⭐ 28k · 📓 Jupyter Notebook · 📜 Apache-2.0 · 🟢 Active

> High-level deep learning library on top of PyTorch that exposes layered APIs for vision, text, tabular, and recommendation tasks, designed alongside the fast.ai course and book to get usable models in a handful of lines.

`library` `actively-maintained`

🔗 [docs.fast.ai](http://docs.fast.ai)

#### [Delgan/loguru](https://github.com/Delgan/loguru)

⭐ 23.8k · 🐍 Python · 📜 MIT · 🟢 Active

> Drop-in Python logging library that replaces the stdlib's handler/formatter/filter ceremony with a single pre-configured `logger`, file rotation/retention/compression, descriptive exception traces, and structured logging. Not LLM-specific but ubiquitous in Python AI codebases.

`library` `actively-maintained` `production-ready`

🔗 [loguru.readthedocs.io](https://loguru.readthedocs.io)

#### [sebastianruder/NLP-progress](https://github.com/sebastianruder/NLP-progress)

⭐ 23k · 🐍 Python · 📜 MIT · 🔴 Dormant

> A long-running community-maintained tracker of the state-of-the-art on the most common NLP tasks (parsing, NER, MT, QA, dialogue, etc.) with datasets and leaderboards. A reference index, not runnable code.

`tutorial`

🔗 [nlpprogress.com](https://nlpprogress.com/)

#### [python/mypy](https://github.com/python/mypy)

⭐ 20.4k · 🐍 Python · 🟢 Active

> The reference static type checker for Python (PEP 484) — adds gradual typing, type inference, generics, and structural subtyping. Not LLM-related, but shows up here because some 'AI tools' lists pull it in.

`library` `actively-maintained` `production-ready`

🔗 [www.mypy-lang.org](https://www.mypy-lang.org/)

<details>
<summary>Show 4 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [unifyai/ivy](https://github.com/unifyai/ivy) | 14.2k | Python | Python library that transpiles ML code between PyTorch, TensorFlow, JAX, and NumPy via `ivy.transpile` so you can use code from any framework inside another. Currently supports PyTorch as a source and TensorFlow/JAX/NumPy as targets. |
| [sqlalchemy/alembic](https://github.com/sqlalchemy/alembic) | 4.1k | Python | Database migrations tool for SQLAlchemy that emits ALTER scripts, supports transactional DDL, and can autogenerate candidate migration scripts by comparing the live DB schema to the SQLAlchemy model. Not LLM-related; included because you'll likely need it in any Python data app. |
| [approximatelabs/sketch](https://github.com/approximatelabs/sketch) | 2.3k | Python | An LLM-powered code-writing assistant for pandas that uses 'data sketches' of dataframe content to give the model relevant context about your data without sending the raw rows. Used inline in notebooks to ask natural-language questions about a DataFrame. |
| [pemistahl/lingua-py](https://github.com/pemistahl/lingua-py) | 1.7k | Python | Python language-detection library (with Rust backend) that accurately identifies languages even from short or mixed-language text using rule-based and Naive Bayes methods, fully offline. |

</details>

### Computer Vision

Detection, segmentation, OCR, multimodal prep.

#### [hacksider/Deep-Live-Cam](https://github.com/hacksider/Deep-Live-Cam)

⭐ 92.4k · 🐍 Python · 📜 AGPL-3.0 · 🟢 Active

> Real-time face-swap and one-click video deepfake tool driven by a single source image, with a built-in NSFW content filter and modes for live webcam, face mapping across multiple subjects, and mouth-mask preservation.

**Use if:** You explicitly need a one-click realtime face-swap pipeline and are committed to using it within the project's stated ethical/legal guardrails — there is no enterprise-grade alternative in this lane.

`actively-maintained`

🔗 [deeplivecam.net](https://deeplivecam.net/)

#### [ultralytics/ultralytics](https://github.com/ultralytics/ultralytics)

⭐ 56.5k · 🐍 Python · 📜 AGPL-3.0 · 🟢 Active

> Ultralytics' YOLO library covering detection, tracking, instance segmentation, classification, and pose estimation, distributed via PyPI, conda, and Docker with extensive docs. AGPL-3.0 with a separate commercial license.

**Use if:** You need a batteries-included YOLO training/inference stack that's easy to fine-tune and deploy — and you've checked the AGPL-3.0 terms work for your distribution model.

`library` `cli` `actively-maintained` `production-ready`

🔗 [docs.ultralytics.com](https://docs.ultralytics.com)

#### [deepfakes/faceswap](https://github.com/deepfakes/faceswap)

⭐ 55.2k · 🐍 Python · 📜 GPL-3.0 · 🟢 Active

> Long-running deep-learning face-swap toolkit with extract/train/convert pipelines, multiple model architectures (Phaze-A, Villain, etc.), a GUI, and an explicit ethics manifesto. The original community deepfake project.

`actively-maintained` `production-ready`

🔗 [www.faceswap.dev](https://www.faceswap.dev)

#### [roboflow/supervision](https://github.com/roboflow/supervision)

⭐ 38.2k · 🐍 Python · 📜 MIT · 🟢 Active

> Model-agnostic Python toolkit of reusable computer-vision utilities — detection/tracking annotators, zone counters, dataset loaders/converters — that plugs into Ultralytics, Transformers, MMDetection, Inference, and other detection libraries. The glue layer most CV pipelines end up needing.

`library` `actively-maintained` `production-ready`

🔗 [supervision.roboflow.com](https://supervision.roboflow.com)

#### [facebookresearch/detectron2](https://github.com/facebookresearch/detectron2)

⭐ 34.4k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Facebook AI Research's library for object detection, segmentation, and other recognition tasks, covering Mask R-CNN, Cascade R-CNN, Panoptic, DensePose, PointRend, ViTDet, MViTv2 and more. Models can be exported to TorchScript or Caffe2 for deployment.

`library` `actively-maintained` `production-ready`

🔗 [detectron2.readthedocs.io](https://detectron2.readthedocs.io/en/latest/)

<details>
<summary>Show 27 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [junyanz/pytorch-CycleGAN-and-pix2pix](https://github.com/junyanz/pytorch-CycleGAN-and-pix2pix) | 25.1k | Python | Official PyTorch implementations of CycleGAN (unpaired) and pix2pix (paired) image-to-image translation, updated for Python 3.11 / PyTorch 2.4 with multi-GPU DDP training. Includes the original training/test pipelines and notebooks for reproducing the papers. |
| [OpenBMB/MiniCPM-o](https://github.com/OpenBMB/MiniCPM-o) | 24.4k | Python | On-device omni-modal LLM series taking image, video, text, and audio in and producing text and speech, with a 9B MiniCPM-o 4.5 model targeting Gemini 2.5 Flash quality and full-duplex live streaming via a llama.cpp-omni inference framework and WebRTC demo. |
| [danielgatis/rembg](https://github.com/danielgatis/rembg) | 22.7k | Python | CLI, Python library, and HTTP server for removing image backgrounds via ONNX runtime, with CPU, NVIDIA CUDA, and AMD ROCm backends. Supports single files, batch folders, watch mode, and streaming RGB24 input from tools like FFmpeg. |
| [Zeyi-Lin/HivisionIDPhotos](https://github.com/Zeyi-Lin/HivisionIDPhotos) | 21k | Python | Lightweight AI ID-photo generator that does CPU-only matting, face alignment, custom backgrounds, and print-layout composition, with a Gradio demo, FastAPI service, and Docker image. |
| [sczhou/CodeFormer](https://github.com/sczhou/CodeFormer) | 17.9k | Python | PyTorch implementation of the NeurIPS 2022 paper for blind face restoration via a codebook lookup transformer, with checkpoints and scripts for face enhancement, inpainting, colorization, and video upscaling. Widely used as a face-restoration backend in other UIs. |
| [zai-org/CogVideo](https://github.com/zai-org/CogVideo) | 12.7k | Python | Open-source text-to-video and image-to-video models from Zhipu AI: the original ICLR 2023 CogVideo plus the CogVideoX / CogVideoX1.5 5B family with diffusers integration, image-to-video variants, and DDIM-inversion support. |
| [qubvel-org/segmentation_models.pytorch](https://github.com/qubvel-org/segmentation_models.pytorch) | 11.5k | Python | PyTorch library providing 12 encoder-decoder semantic segmentation architectures (Unet, Unet++, Segformer, DPT, etc.) backed by 800+ pretrained convolutional and transformer encoders. Includes common segmentation losses, metrics, and ONNX/TorchScript export. |
| [Lightricks/LTX-Video](https://github.com/Lightricks/LTX-Video) | 10.1k | Python | Official repo for LTX-Video, a DiT-based text/image-to-video model that targets 50 FPS at 4K with synchronized audio in one pass. Active development is being moved to the LTX-2 repo, which the README points users at. |
| [WongKinYiu/yolov9](https://github.com/WongKinYiu/yolov9) | 9.5k | Python | Official implementation of the YOLOv9 paper (Programmable Gradient Information) with pretrained T/S/M/C/E checkpoints on MS COCO and pointers for ONNX, TensorRT, OpenVINO, TFLite, and ROS deployment. |
| [NVlabs/SPADE](https://github.com/NVlabs/SPADE) | 7.7k | Python | Reference implementation of NVIDIA's CVPR 2019 SPADE / GauGAN paper for semantic image synthesis using spatially-adaptive normalization. Marked superseded by NVIDIA's Imaginaire repo. |
| [geekyutao/Inpaint-Anything](https://github.com/geekyutao/Inpaint-Anything) | 7.6k | Jupyter Notebook | Combines Segment Anything (SAM) with inpainting models like LaMa and Stable Diffusion to remove, fill, or replace any clicked object in images, videos, and 3D scenes. Comes with a local web UI demo. |
| [timothybrooks/instruct-pix2pix](https://github.com/timothybrooks/instruct-pix2pix) | 6.9k | Python | PyTorch implementation of InstructPix2Pix, an instruction-following image editing diffusion model fine-tuned from Stable Diffusion on a 454K-example generated dataset. |
| [SkyworkAI/SkyReels-V2](https://github.com/SkyworkAI/SkyReels-V2) | 6.8k | Python | Inference code and weights for SkyReels-V2, an autoregressive diffusion-forcing video model aimed at infinite-length film generation, with 720P I2V and DF variants, video extension, and start/end frame control. |
| [zai-org/CogVLM](https://github.com/zai-org/CogVLM) | 6.7k | Python | Open-weights vision-language models CogVLM and CogAgent, with web demo, CLI, finetuning code, and an OpenAI-compatible Vision endpoint. CogAgent adds 1120×1120 GUI-grounded reasoning for screen-agent use cases. The repo notes CogVLM2 as the recommended successor. |
| [salesforce/BLIP](https://github.com/salesforce/BLIP) | 5.7k | Jupyter Notebook | Original PyTorch code for the BLIP vision-language pretraining paper (image captioning, VQA, image-text retrieval, NLVR2). The repo is officially deprecated in favor of Salesforce LAVIS. |
| [lyuwenyu/RT-DETR](https://github.com/lyuwenyu/RT-DETR) | 5.1k | Python | Official PaddlePaddle and PyTorch implementations of CVPR 2024 RT-DETR and RT-DETRv2, real-time DETR-based object detectors that match or beat YOLO at comparable speeds. Pretrained weights on COCO and Objects365 plus deployment notes for ONNX/TensorRT/OpenVINO. |
| [Deci-AI/super-gradients](https://github.com/Deci-AI/super-gradients) | 5.0k | Jupyter Notebook | Training library for production-ready vision models including the YOLO-NAS and YOLO-NAS-POSE architectures, with pretrained checkpoints and recipes for classification, detection, segmentation, and pose. Models export cleanly to TensorRT and OpenVINO. |
| [nateraw/stable-diffusion-videos](https://github.com/nateraw/stable-diffusion-videos) | 4.7k | Python | Generates videos with Stable Diffusion by interpolating through the latent space between text prompts, with optional audio-driven interpolation that syncs morphs to a beat. Ships as a pip package with example scripts and a Colab. |
| [POSTECH-CVLab/PyTorch-StudioGAN](https://github.com/POSTECH-CVLab/PyTorch-StudioGAN) | 3.5k | Python | PyTorch library benchmarking and providing reference implementations of GAN architectures (BigGAN-Deep, StyleGAN-XL, etc.) plus comparison points from auto-regressive and diffusion models for conditional/unconditional image synthesis. Ships pretrained checkpoints, configs, and a unified evaluation suite. |
| [roboflow/trackers](https://github.com/roboflow/trackers) | 3.4k | Python | Modular Apache-2.0 reimplementations of leading multi-object trackers (SORT, ByteTrack, OC-SORT) that you bolt onto any detector, plus a CLI and a benchmark harness with HOTA scores on MOT17/SportsMOT/SoccerNet/DanceTrack. |
| [eladrich/pixel2style2pixel](https://github.com/eladrich/pixel2style2pixel) | 3.3k | Jupyter Notebook | Official implementation of the CVPR 2021 pixel2style2pixel (pSp) framework, a StyleGAN encoder that maps images directly into W+ latent space for tasks like inversion, frontalization, sketch/segmap-to-face, and super-resolution. |
| [IDEA-Research/T-Rex](https://github.com/IDEA-Research/T-Rex) | 2.7k | Python | Demo and API client code for ECCV 2024 T-Rex2, an open-set object detector driven by text and visual prompts (point, box, or example image). Inference itself runs through the hosted DeepDataSpace cloud API. |
| [zai-org/CogVLM2](https://github.com/zai-org/CogVLM2) | 2.4k | Python | Next-generation CogVLM series built on Llama-3-8B, supporting 8K context, 1344×1344 image input, English/Chinese chat, an Int4 16GB-VRAM build, and a video-understanding variant (CogVLM2-Video) for clips up to a minute. |
| [Janspiry/Palette-Image-to-Image-Diffusion-Models](https://github.com/Janspiry/Palette-Image-to-Image-Diffusion-Models) | 1.8k | Python | Unofficial PyTorch reimplementation of Google's Palette image-to-image diffusion paper, with training/inference for inpainting, uncropping, and colorization on CelebA-HQ and Places2. Includes DDP, EMA, and FID/IS metrics. |
| [pix2pixzero/pix2pix-zero](https://github.com/pix2pixzero/pix2pix-zero) | 1.1k | Python | Authors' diffusers-based reimplementation of SIGGRAPH 2023 pix2pix-zero: training-free, prompt-free zero-shot image-to-image editing on top of Stable Diffusion that preserves input structure via cross-attention guidance. Includes CLI and Gradio demo. |
| [ceruleandeep/ComfyUI-LLaVA-Captioner](https://github.com/ceruleandeep/ComfyUI-LLaVA-Captioner) | 143 | Python | ComfyUI custom node that runs LLaVA (or BakLLaVA / Obsidian / ShareGPT4) locally via llama-cpp-python so you can ask natural-language questions about images — captions, tag lists, presence-of-object, etc. — without an external API. |
| [ahmedm0ssad/person-tracker-sort](https://github.com/ahmedm0ssad/person-tracker-sort) | 23 | Python | Small reference project that combines YOLOv12 person detection with the SORT tracker and draws smoothed movement trails in OpenCV. CLI flags expose tracker tuning, fade effects, and model size. |

</details>

### Time Series

Forecasting and time-series modeling.

#### [influxdata/influxdb](https://github.com/influxdata/influxdb)

⭐ 31.5k · 🦀 Rust · 📜 Apache-2.0 · 🟢 Active

> InfluxDB 3 Core is a Rust-based time-series database with a diskless architecture on object storage (S3/Azure/GCP/local), Parquet persistence, an embedded Python plugin VM, and SQL/InfluxQL/FlightSQL query support. Geared at metrics, IoT, and real-time analytics rather than LLM workloads.

`actively-maintained` `production-ready`

🔗 [influxdata.com](https://influxdata.com)

#### [timescale/timescaledb](https://github.com/timescale/timescaledb)

⭐ 22.5k · 🇨 C · 🟢 Active

> Postgres extension that adds hypertables, columnstore compression, and analytical query optimizations for time-series and real-time analytics workloads. Speaks plain PostgreSQL, so existing tooling and clients work unchanged.

`actively-maintained` `production-ready`

🔗 [www.tigerdata.com](https://www.tigerdata.com/)

#### [facebook/prophet](https://github.com/facebook/prophet)

⭐ 20.1k · 🐍 Python · 📜 MIT · 🟢 Active

> Facebook's classic forecasting tool for time series with strong seasonality and several seasons of history, using an additive model with non-linear trends, holidays, and yearly/weekly/daily components. Available in R and Python; robust to missing data and outliers.

`library` `production-ready`

🔗 [facebook.github.io](https://facebook.github.io/prophet)

#### [google-research/timesfm](https://github.com/google-research/timesfm)

⭐ 18.7k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Google Research's pretrained decoder-only foundation model for time-series forecasting, with checkpoints on Hugging Face. Latest 2.5 release uses 200M parameters, supports 16k context, includes a quantile head, and ships LoRA fine-tuning examples.

`library` `actively-maintained`

🔗 [research.google](https://research.google/blog/a-decoder-only-foundation-model-for-time-series-forecasting/)

#### [thuml/Time-Series-Library](https://github.com/thuml/Time-Series-Library)

⭐ 12.1k · 🐍 Python · 📜 MIT · 🟢 Active

> A research-focused PyTorch codebase from Tsinghua that bundles many deep time-series model implementations (TimeXer, Mamba, etc.) and unified scripts for forecasting, imputation, anomaly detection, and classification. Maintainers note new development has slowed; baselines remain valid but newer benchmarks are recommended.

`library`

<details>
<summary>Show 4 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [ourownstory/neural_prophet](https://github.com/ourownstory/neural_prophet) | 4.3k | Python | A PyTorch-based forecasting framework inspired by Facebook Prophet and AR-Net, combining neural networks with traditional decomposable time-series components. Designed for interpretability and iterative human-in-the-loop model building rather than out-of-the-box accuracy. |
| [stumpy-dev/stumpy](https://github.com/stumpy-dev/stumpy) | 4.1k | Python | A Python library for computing the matrix profile efficiently using Numba and Dask, enabling motif/anomaly discovery, pattern matching, and time-series mining at scale. NumFOCUS-affiliated with 100% test coverage. |
| [Nixtla/nixtla](https://github.com/Nixtla/nixtla) | 3.9k | Jupyter Notebook | The Python SDK for TimeGPT, Nixtla's hosted pretrained transformer for zero-shot forecasting and anomaly detection across domains. Supports fine-tuning, exogenous variables, multiple-series forecasting, prediction intervals, and Snowflake deployment. |
| [mahnoor-shahid/nilm_analyzer](https://github.com/mahnoor-shahid/nilm_analyzer) | 41 | Python | A Python package using Dask DataFrames to load and preprocess public Non-Intrusive Load Monitoring (NILM) datasets, with helpers for resampling, normalization, and threshold-based activation extraction. Aimed at energy-disaggregation research workflows. |

</details>

### AutoML

Automated model search and tuning.

#### [shankarpandala/lazypredict](https://github.com/shankarpandala/lazypredict)

⭐ 3.3k · 🐍 Python · 📜 MIT · 🟢 Active

> Helper that fits 40+ scikit-learn classifiers/regressors (and 20+ time-series forecasters including ETS, ARIMA, XGBoost, LSTM, and TimesFM) on a dataset with no tuning so you can quickly compare baselines. Includes optional MLflow tracking and GPU acceleration.

`library` `actively-maintained`

---

## 🚀 Full-Stack Apps

_Complete, runnable LLM apps — clone, configure, ship._

### Full-Stack AI Apps

End-to-end open-source apps you can deploy as-is.

#### [AUTOMATIC1111/stable-diffusion-webui](https://github.com/AUTOMATIC1111/stable-diffusion-webui)

⭐ 162.6k · 🐍 Python · 📜 AGPL-3.0 · 🟢 Active

> The de-facto Gradio web UI for Stable Diffusion: txt2img, img2img, inpainting/outpainting, upscalers, textual inversion, X/Y/Z plots, attention syntax, and a vast extension ecosystem. Self-hosted and runs on modest GPUs.

**Use if:** You want a feature-complete local Stable Diffusion playground with the largest extension and tutorial ecosystem, and you don't need a node graph (for that, pick ComfyUI).

`actively-maintained` `production-ready`

#### [langgenius/dify](https://github.com/langgenius/dify)

⭐ 139.3k · 🔷 TypeScript · 🟢 Active

> An open-source LLM app development platform combining a visual workflow builder, RAG pipeline, agent (function calling/ReAct) capabilities with 50+ built-in tools, prompt IDE, model management across hundreds of providers, observability integrations, and BaaS APIs. One of the most-starred LLMOps platforms.

**Use if:** You want a self-hostable, batteries-included low-code platform to build, iterate, and serve LLM apps end-to-end without assembling the stack yourself.

`framework` `actively-maintained` `production-ready`

🔗 [dify.ai](https://dify.ai)

#### [Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)

⭐ 110.3k · 🐍 Python · 📜 GPL-3.0 · 🟢 Active

> Node-graph GUI, API, and backend for designing and running diffusion-model pipelines (SD 1.x/2.x/SDXL and many more), with desktop apps for Windows/macOS, a Windows portable build, manual install across NVIDIA/AMD/Intel/Apple Silicon/Ascend, and a paid Comfy Cloud option.

**Use if:** You want fine-grained, reproducible diffusion workflows and are willing to think in nodes and connections — pick A1111 instead if you'd rather have buttons and tabs.

`actively-maintained` `production-ready`

🔗 [www.comfy.org](https://www.comfy.org/)

#### [abi/screenshot-to-code](https://github.com/abi/screenshot-to-code)

⭐ 72.4k · 🔷 TypeScript · 📜 MIT · 🟢 Active

> A React/Vite + FastAPI app that converts screenshots, mockups, or Figma designs into code (HTML/Tailwind, React/Tailwind, Vue, Bootstrap, Ionic, SVG). Supports Gemini 3, Claude Opus 4.5, GPT-5.x, with experimental video-to-prototype.

`demo` `actively-maintained`

🔗 [screenshottocode.com](https://screenshottocode.com)

#### [zylon-ai/private-gpt](https://github.com/zylon-ai/private-gpt)

⭐ 57.2k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> A self-hostable application for asking questions about your own documents using local LLMs and embeddings, with no data leaving your environment. Provides an OpenAI-compatible API plus a Gradio UI.

`framework` `production-ready`

🔗 [privategpt.dev](https://privategpt.dev)

<details>
<summary>Show 18 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [LAION-AI/Open-Assistant](https://github.com/LAION-AI/Open-Assistant) | 37.4k | Python | LAION's now-paused community project to build an open chat-based assistant on par with ChatGPT, including the data-collection web app, RLHF training code, and inference stack. Repo is preserved for the released datasets and models. |
| [drawdb-io/drawdb](https://github.com/drawdb-io/drawdb) | 37.1k | JavaScript | Browser-based ER diagram editor and SQL generator that lets you build database schemas, import/export SQL scripts, and generate migrations across MariaDB, Postgres, MySQL, SQL Server, and SQLite without an account. |
| [khoj-ai/khoj](https://github.com/khoj-ai/khoj) | 34.3k | Python | A self-hostable personal AI app that lets you chat with the web or your own notes, files, and tools, with custom agents, scheduled automations, and a deep-research mode. Works with online and local LLMs. |
| [invoke-ai/InvokeAI](https://github.com/invoke-ai/InvokeAI) | 27.1k | TypeScript | Self-hosted creative engine for Stable Diffusion that ships a React web UI with a unified canvas (in/out-painting, brush tools), node-based workflows, and gallery/board management. Distributed as a downloadable launcher with a commercially friendly license. |
| [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook) | 22.8k | TypeScript | Self-hostable open-source alternative to Google's NotebookLM with support for 18+ LLM providers, multi-modal sources (PDF, video, audio, web), full-text and vector search, and 1-4-speaker podcast generation. |
| [dyad-sh/dyad](https://github.com/dyad-sh/dyad) | 20.2k | TypeScript | A local, open-source AI app builder pitched as a Lovable/v0/Bolt/Replit alternative — runs on your machine, uses your own provider API keys, and ships as a downloadable Mac/Windows app. Pro features under a Functional Source License. |
| [arc53/DocsGPT](https://github.com/arc53/DocsGPT) | 17.9k | Python | An open-source private AI platform for building agents and assistants over your own documents, with a built-in agent builder, deep-research mode, multi-format document analysis, multi-model support, and API tool connectivity. Self-hostable end-to-end. |
| [VERT-sh/VERT](https://github.com/VERT-sh/VERT) | 14.7k | Svelte | Svelte/SvelteKit web app that converts files (images, audio, video, documents across 250+ formats) entirely on-device via WebAssembly using ffmpeg, ImageMagick, and Pandoc. Not AI-related, but a useful local-first conversion tool. |
| [codexu/note-gen](https://github.com/codexu/note-gen) | 11.3k | TypeScript | Cross-platform Tauri/Next.js Markdown note-taking app focused on capture-first, organize-later workflows, with built-in RAG, hybrid retrieval, MCP support, image OCR, and sync to GitHub/Gitee/GitLab/S3/WebDAV. |
| [weaviate/Verba](https://github.com/weaviate/Verba) | 7.7k | Python | End-to-end RAG chatbot app built on Weaviate that lets you import documents and query them via OpenAI/Anthropic/Cohere/Ollama/HuggingFace, with configurable chunking, retrieval, and generation strategies. Community-maintained. |
| [Nutlope/llamacoder](https://github.com/Nutlope/llamacoder) | 6.9k | TypeScript | Open-source Claude Artifacts clone that generates small React apps from a single prompt using Llama 3.1 405B on Together AI, Sandpack for the sandbox, and Next.js + Tailwind. |
| [ragapp/ragapp](https://github.com/ragapp/ragapp) | 4.4k | TypeScript | Dockerized agentic RAG app with admin UI, chat UI, and REST API built on LlamaIndex, designed to be dropped into enterprises with OpenAI, Gemini, or local Ollama models. |
| [QiuYannnn/Local-File-Organizer](https://github.com/QiuYannnn/Local-File-Organizer) | 3.2k | Python | On-device file organizer that uses Llama 3.2 3B and LLaVA v1.6 via the Nexa SDK to scan, summarize, and rename local text and image files entirely offline. |
| [weaviate/elysia](https://github.com/weaviate/elysia) | 1.9k | Python | Weaviate's beta agentic platform that runs tools through a decision-tree agent, shipping with prebuilt query and aggregate tools for Weaviate clusters and a separate frontend repo for the chat UI. |
| [DataPupOrg/DataPup](https://github.com/DataPupOrg/DataPup) | 307 | TypeScript | Cross-platform Electron database client with AI-assisted query writing powered by LangChain, currently supporting ClickHouse and PostgreSQL with MySQL and SQLite planned. |
| [tpai/summary-gpt-bot](https://github.com/tpai/summary-gpt-bot) | 234 | Python | A Telegram bot that uses OpenAI/Azure GPT models to summarize text, URLs, PDFs, and YouTube videos for the bot owner and friends. Small self-hostable utility app. |
| [metaloozee/quickvid](https://github.com/metaloozee/quickvid) | 173 | TypeScript | Next.js app that summarizes, fact-checks, and lets you chat with any YouTube video using Whisper for transcription and LangChain for orchestration. |
| [aquadash/TripPlanner](https://github.com/aquadash/TripPlanner) | 2 | Python | TourMate is a GovHack 2023 demo that generates personalized, accessibility-aware travel itineraries from free-text input by combining Australian tourism datasets with Google Maps and an LLM. |

</details>

### Boilerplates & Starters

Project scaffolds to start a new LLM app from.

#### [pocketbase/pocketbase](https://github.com/pocketbase/pocketbase)

⭐ 58k · 🐹 Go · 📜 MIT · 🟢 Active

> Single-binary Go backend bundling SQLite with realtime subscriptions, file and user management, an admin dashboard, and a REST API. Usable as a standalone app or as a Go library to build custom backends with a JS extension VM.

`framework` `actively-maintained` `production-ready`

🔗 [pocketbase.io](https://pocketbase.io)

#### [reflex-dev/reflex](https://github.com/reflex-dev/reflex)

⭐ 28.3k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Pure-Python full-stack web framework: write the frontend and backend as Python functions and reactive state, and Reflex compiles to a React app with a FastAPI backend, deployable with one command.

`framework` `actively-maintained` `production-ready`

🔗 [reflex.dev](https://reflex.dev)

#### [Avaiga/taipy](https://github.com/Avaiga/taipy)

⭐ 19.2k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Python framework that pairs a UI builder with pipeline orchestration, scenario/what-if management, scheduling, and auth so data scientists can ship data and AI web applications without a separate frontend stack.

`framework` `actively-maintained`

🔗 [www.taipy.io](https://www.taipy.io)

#### [mesop-dev/mesop](https://github.com/mesop-dev/mesop)

⭐ 6.5k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> Python UI framework from Google for quickly building internal apps and AI demos using a reactive component model written in idiomatic Python, with hot reload and strong type support. Used internally at Google.

`framework` `actively-maintained`

🔗 [mesop-dev.github.io](https://mesop-dev.github.io/mesop/)

#### [a16z-infra/companion-app](https://github.com/a16z-infra/companion-app)

⭐ 5.9k · 🔷 TypeScript · 📜 MIT · 🔴 Dormant

> A tutorial stack from a16z for building hostable AI companions you can chat with via web or SMS, with configurable personalities, vector-store memory for retrieval, and a short-term conversation queue. Designed to be cloned and customized.

`demo` `framework`

🔗 [ai-companion-stack.com](https://ai-companion-stack.com/)

<details>
<summary>Show 6 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [fmind/mlops-python-package](https://github.com/fmind/mlops-python-package) | 1.4k | Jupyter Notebook | Comprehensive MLOps Python package template with MLflow, Pandera, Pydantic, Ruff, Pytest, Mypy, Just, GitHub Actions, and Cloudpathlib for kickstarting standardized data/ML pipelines. |
| [callmesora/llmops-python-package](https://github.com/callmesora/llmops-python-package) | 895 | Python | Python project template for LLMOps with MLflow tracking/registry, Pydantic config, Loguru logging, Ruff/Mypy/Bandit, GitHub Actions CI, and Commitizen, tailored to LLM use cases. |
| [mongodb-labs/full-stack-fastapi-mongodb](https://github.com/mongodb-labs/full-stack-fastapi-mongodb) | 813 | TypeScript | Cookiecutter project generator for a FastAPI + React + MongoDB (FARM) stack with auth, magic tokens, websockets, ODMantic ODM, and Docker Compose. Experimental fork of tiangolo's full-stack-fastapi generator. |
| [kleneway/next-ai-starter](https://github.com/kleneway/next-ai-starter) | 512 | TypeScript | Next.js 14 + tRPC + Prisma + Supabase + NextAuth + Tailwind starter opinionatedly tuned for use with AI coding tools like Cursor, including agent-helper task checklists and prompt templates. |
| [astral-sh/uv-fastapi-example](https://github.com/astral-sh/uv-fastapi-example) | 170 | Python | Astral's reference example showing how to manage a FastAPI multi-file project with the uv package manager. Mirrors the structure from the official FastAPI bigger-applications tutorial. |
| [mckaywrigley/slack-customer-service-ai-agent](https://github.com/mckaywrigley/slack-customer-service-ai-agent) | 60 | TypeScript | McKay Wrigley's Next.js + Supabase + Clerk + Stripe app template used as the starting point for a Takeoff course on building a production Slack customer-service AI agent. |

</details>

### Wearables & Edge Hardware

AI on devices.

#### [BasedHardware/omi](https://github.com/BasedHardware/omi)

⭐ 12.2k · Dart · 📜 MIT · 🟢 Active

> Open-source AI necklace and companion stack: nRF/Zephyr firmware, Flutter mobile app, SwiftUI macOS app, FastAPI/Firebase backend, and SDKs (Python, Swift, React Native, MCP) for an always-on device that captures screen and conversations, transcribes in real time, and runs an AI memory/chat over them.

`actively-maintained`

🔗 [omi.me](https://omi.me)

---

## 📡 Methodology

Curated from my personal GitHub stars (483 starred across 32 lists). Each repo is fetched live via GitHub's GraphQL API (`scripts/fetch-stars.js`), its README is fetched via REST (`scripts/fetch-readmes.js`), and the categorization + summaries are written by hand using the README as source of truth — not the GitHub "About" blurb.

To refresh: `npm run refresh`. To re-categorize after adding new stars: `npm run categorize`. The full pipeline is in `scripts/`.

## 🤝 Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). The short version: this is curated from my personal stars, but PRs that fix incorrect summaries, suggest a better category, or point out a tool I should know about are welcome.

_Last refreshed: 2026-04-27_
