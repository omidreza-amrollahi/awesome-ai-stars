[← all groups](../README.md)

# 🏗 The Stack

> The building blocks of an LLM app. Pick one from each row as you compose your stack.

**123 repos across 8 categories**

---

## 📑 In this group

- [Models & Inference](#models-inference) (9)
- [Orchestration Frameworks](#orchestration-frameworks) (11)
- [Agent Frameworks](#agent-frameworks) (34)
- [Memory & State](#memory-state) (5)
- [Tool Use & MCP](#tool-use-mcp) (10)
- [Vector DBs & Retrieval](#vector-dbs-retrieval) (10)
- [Document Processing](#document-processing) (25)
- [Data Connectors](#data-connectors) (19)

---

## Models & Inference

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

## Orchestration Frameworks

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

#### [PrefectHQ/prefect](https://github.com/PrefectHQ/prefect)

⭐ 22.3k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> A Python workflow orchestration framework for building data and ML pipelines, with scheduling, caching, retries, and event-based automations exposed via flow/task decorators. Pairs a self-hostable server and UI with a managed Cloud option.

**Use if:** You need to schedule, retry, and observe long-running Python jobs (including agent or ML workflows) and want a mature orchestrator rather than rolling your own.

`framework` `actively-maintained` `production-ready`

🔗 [prefect.io](https://prefect.io)

<details>
<summary>Show 6 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [microsoft/promptflow](https://github.com/microsoft/promptflow) | 11.1k | Python | Microsoft's suite of dev tools for building LLM apps as DAG-style 'flows', covering prototyping, testing, batch evaluation, and deployment with VS Code and Azure integration. Comes with a CLI, Python SDK, and visual editor. |
| [SciPhi-AI/R2R](https://github.com/SciPhi-AI/R2R) | 7.8k | Python | A production-oriented RAG/retrieval system exposing agentic retrieval-augmented generation behind a RESTful API, with multimodal ingestion, hybrid search, knowledge graphs, and user/auth management. Self-hostable or used via SciPhi's hosted version. |
| [flyteorg/flyte](https://github.com/flyteorg/flyte) | 7.0k | Go | A Kubernetes-native orchestrator for ML pipelines, models, and agents written in pure Python, currently transitioning to Flyte 2 with a Devbox local experience. The open-source v2 backend is in progress; production users typically run Union.ai's managed backend. |
| [run-llama/rags](https://github.com/run-llama/rags) | 6.5k | Python | A Streamlit app from LlamaIndex that lets you describe a RAG task in natural language, configure retrieval parameters in a UI, and then chat with the resulting agent over your data. GPTs-style builder for RAG pipelines. |
| [truefoundry/cognita](https://github.com/truefoundry/cognita) | 4.4k | Python | TrueFoundry's modular RAG framework on top of LangChain/LlamaIndex aimed at moving prototypes into production with a no-code UI, Postgres metadata store, and incremental indexing. No longer maintained. |
| [SylphAI-Inc/AdalFlow](https://github.com/SylphAI-Inc/AdalFlow) | 4.1k | Python | PyTorch-style library for building and auto-optimizing LLM workflows (chatbots, RAG, agents) with model-agnostic building blocks, an open-source agents SDK, human-in-the-loop and tracing, and zero-shot/few-shot prompt optimization based on the LLM-AutoDiff research. |

</details>

## Agent Frameworks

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

#### [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

⭐ 119.7k · 🐍 Python · 📜 MIT · 🟢 Active

> A self-improving personal agent from Nous Research that creates skills from experience, persists knowledge, searches its own past conversations, and runs cross-platform (Linux/macOS/WSL/Termux) with pluggable model providers. Reachable from Telegram, Discord, Slack, WhatsApp, Signal, and email via a gateway, not just the terminal.

**Use if:** You want an always-on personal agent you can reach from any messaging app and that learns about you across sessions.

`framework` `cli` `actively-maintained` `production-ready`

🔗 [hermes-agent.nousresearch.com](https://hermes-agent.nousresearch.com)

#### [FoundationAgents/MetaGPT](https://github.com/FoundationAgents/MetaGPT)

⭐ 67.5k · 🐍 Python · 📜 MIT · 🟡 Quiet

> Multi-agent framework that simulates a software company — product manager, architect, project manager, engineers — driven by a single one-line requirement that gets expanded into specs, designs, and code. Spawned the MGX product and the AFlow paper at ICLR 2025.

`framework` `production-ready`

🔗 [atoms.dev](https://atoms.dev/)

<details>
<summary>Show 29 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [paperclipai/paperclip](https://github.com/paperclipai/paperclip) | 60.4k | TypeScript | A Node.js server and React UI that orchestrates many heterogeneous agents (Claude Code, Codex, Cursor, OpenClaw) into an org chart with goals, budgets, governance, and audit trails. Positions itself as 'the company' to OpenClaw's 'employee'. |
| [microsoft/autogen](https://github.com/microsoft/autogen) | 57.5k | Python | Microsoft's multi-agent programming framework with an AssistantAgent abstraction, MCP support, and AutoGen Studio for no-code prototyping. Now in maintenance mode; new development has moved to Microsoft Agent Framework. |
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
| [RightNow-AI/openfang](https://github.com/RightNow-AI/openfang) | 17.1k | Rust | An open-source 'Agent OS' written in Rust that compiles to a single ~32MB binary and ships seven pre-built autonomous 'Hands' (Clip, Lead, Collector, Predictor, etc.) which run on schedules to do things like build knowledge graphs, generate leads, or cut YouTube shorts without prompting. |
| [microsoft/agent-lightning](https://github.com/microsoft/agent-lightning) | 17.1k | Python | A trainer that wraps existing agents (LangChain, OpenAI Agent SDK, AutoGen, CrewAI, Microsoft Agent Framework, or raw Python) and optimizes them with reinforcement learning, prompt optimization, or supervised fine-tuning with near-zero code changes. Supports selectively training individual agents inside a multi-agent system. |
| [pydantic/pydantic-ai](https://github.com/pydantic/pydantic-ai) | 16.7k | Python | Type-safe Python agent framework from the Pydantic team, model-agnostic across nearly every provider, with first-class evals, Logfire/OTel observability, and composable 'capabilities' that bundle tools/hooks/instructions. Agents can also be defined entirely in YAML/JSON. |
| [QwenLM/Qwen-Agent](https://github.com/QwenLM/Qwen-Agent) | 16.2k | Python | Alibaba's official agent framework built around Qwen models, with function calling, MCP support, code interpreter, RAG, and a Chrome extension. Backs the Qwen Chat web product. |
| [agentscope-ai/QwenPaw](https://github.com/agentscope-ai/QwenPaw) | 16.1k | Python | A self-hostable personal AI assistant (formerly CoPaw) built on AgentScope, with built-in skills for scheduling, document processing and news digests, multi-agent collaboration, tool/file guards, and connectors for DingTalk, Feishu, WeChat, Discord, and Telegram. Memory and personalization stay on your machine. |
| [HKUDS/AutoAgent](https://github.com/HKUDS/AutoAgent) | 9.2k | Python | Zero-code agent framework from HKU that lets you create and orchestrate single agents or multi-agent workflows through natural-language dialogue, including a built-in Deep Research mode pitched as an open alternative to OpenAI's Deep Research subscription. |
| [lastmile-ai/mcp-agent](https://github.com/lastmile-ai/mcp-agent) | 8.3k | Python | Composable Python framework for building agents on top of MCP that implements the workflow patterns from Anthropic's Building Effective Agents (router, parallel, evaluator-optimizer, etc.) and can run durably on Temporal for pause/resume/recovery. |
| [langchain-ai/opengpts](https://github.com/langchain-ai/opengpts) | 6.8k | Rich Text Format | An archived LangChain reference implementation of a self-hosted alternative to OpenAI's GPTs and Assistants API, built on LangGraph with configurable LLMs, prompts, tools, and vector stores. Useful as a worked example of LangGraph-based assistants. |
| [sentient-agi/ROMA](https://github.com/sentient-agi/ROMA) | 5.0k | Python | A meta-agent framework that recursively decomposes tasks into a tree of subtasks via a plan-execute loop with four building blocks (Atomizer, Planner, Executor, Aggregator) plus an optional Verifier. Designed for parallel multi-agent solving with explicit dependency tracking. |
| [Doriandarko/maestro](https://github.com/Doriandarko/maestro) | 4.3k | Python | Script-style framework where Claude (or any LiteLLM-supported model) acts as an orchestrator that breaks an objective into sub-tasks, executes them via sub-agents, and refines the output. |
| [Agent-Field/agentfield](https://github.com/Agent-Field/agentfield) | 1.5k | Go | An open-source control plane that exposes agent functions as REST endpoints with built-in routing, async execution, human-in-the-loop pauses, cryptographic identity per agent, and immutable audit logs. SDKs in Python, Go, and TypeScript. |
| [langchain-ai/openwork](https://github.com/langchain-ai/openwork) | 1.4k | TypeScript | A desktop interface for deepagentsjs — an opinionated harness for building deep agents with filesystem access, planning, and subagent delegation. Ships with provider support for Anthropic, OpenAI, and Google models. |
| [blorm-network/ZerePy](https://github.com/blorm-network/ZerePy) | 578 | Python | Open-source Python framework for deploying X (Twitter)/Farcaster agents with onchain integrations (Solana, Ethereum, GOAT, Monad) and support for OpenAI, Anthropic, Ollama, and XAI. |
| [gensx-inc/gensx](https://github.com/gensx-inc/gensx) | 527 | TypeScript | TypeScript framework for LLM workflows that uses pure function components (think React-style composition) instead of graph DSLs, with one-click deploy to a hosted runtime, blob/SQL/vector storage, and automatic tracing. Repo is now archived. |
| [open-gitagent/gitagent](https://github.com/open-gitagent/gitagent) | 308 | TypeScript | A framework where the agent itself is a git repository — agent.yaml, SOUL.md, RULES.md, memory/, tools/, skills/, hooks/ are all version-controlled files you can fork, branch, and diff. Provides an in-process SDK (no subprocess) mirroring the Claude Agent SDK shape. |
| [cohere-ai/sandbox-conversant-lib](https://github.com/cohere-ai/sandbox-conversant-lib) | 175 | Python | An archived experimental Python framework from Cohere for building customizable conversational AI personas on top of Cohere's generation API, with chat-history management baked in. Marked by maintainers as a sandbox project frozen in 2023. |

</details>

## Memory & State

Long-term memory, conversation history, and stateful context for agents.

#### [mem0ai/mem0](https://github.com/mem0ai/mem0)

⭐ 54.2k · 🐍 Python · 📜 Apache-2.0 · 🟢 Active

> A universal long-term memory layer for AI agents that extracts, stores, and retrieves user/session memories across LLM calls; the April 2026 algorithm uses a single-pass ADD-only extraction tuned on LoCoMo, LongMemEval, and BEAM. Available as an open-source library or hosted service.

`library` `hosted-service` `production-ready` `actively-maintained`

🔗 [mem0.ai](https://mem0.ai)

#### [MemPalace/mempalace](https://github.com/MemPalace/mempalace)

⭐ 50.3k · 🐍 Python · 📜 MIT · 🟢 Active

> A local-first AI memory system that stores conversation history verbatim (no summarization) and indexes it as wings/rooms/drawers for scoped semantic search; reports 96.6% raw R@5 on LongMemEval with no LLM, no API key. ChromaDB by default with a pluggable backend interface.

**Use if:** You want a benchmarked memory layer for an agent and care about keeping the data on your own machine.

`library` `actively-maintained` `production-ready`

🔗 [mempalaceofficial.com](http://mempalaceofficial.com/)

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

## Tool Use & MCP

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

#### [andrewyng/context-hub](https://github.com/andrewyng/context-hub)

⭐ 13.1k · 🟨 JavaScript · 📜 MIT · 🟢 Active

> A CLI ('chub') that gives coding agents curated, versioned API/SDK docs as markdown, with per-agent annotations that persist across sessions and an upvote/downvote channel back to doc authors. The docs themselves live in this repo so you can audit and contribute to what your agent reads.

**Use if:** Your coding agent keeps hallucinating SDK signatures and you want it to read maintained reference docs instead.

`cli` `library` `actively-maintained`

<details>
<summary>Show 5 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [ShishirPatil/gorilla](https://github.com/ShishirPatil/gorilla) | 12.8k | Python | Berkeley's research project for training and evaluating LLMs that reliably emit correct API/function calls, plus the Berkeley Function Calling Leaderboard and tool-use benchmarks. Includes models, datasets, and eval harness. |
| [nlweb-ai/NLWeb](https://github.com/nlweb-ai/NLWeb) | 6.2k | Python | A protocol and reference implementation for adding natural-language conversational endpoints to websites that natively act as MCP servers — leveraging Schema.org markup so the same APIs serve humans and agents. Supports Qdrant, Snowflake, Milvus, Azure AI Search, Elasticsearch, Postgres, and Cloudflare AutoRAG. |
| [aipotheosis-labs/aci](https://github.com/aipotheosis-labs/aci) | 4.8k | Python | Open-source tool-calling platform that exposes 600+ third-party integrations (Google Calendar, Slack, Vercel, Supabase, Cloudflare, etc.) to agents via either direct function calls or a unified MCP server, with built-in multi-tenant OAuth and natural-language permission boundaries. |
| [google/mcp](https://github.com/google/mcp) | 4.0k | — | Index repo listing Google's official MCP servers (BigQuery, Cloud SQL, AlloyDB, Spanner, Firestore, GKE, Cloud Run, Workspace, Maps, etc.) with deployment guidance and examples for running them on Google Cloud. |
| [sisig-ai/doctor](https://github.com/sisig-ai/doctor) | 466 | Python | Self-hosted stack (FastAPI + Redis + DuckDB + crawl4ai) that crawls and indexes web sites, embeds them with OpenAI, and exposes search over the result as an MCP server so coding agents like Cursor can pull fresh docs into context. |

</details>

## Vector DBs & Retrieval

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

#### [surrealdb/surrealdb](https://github.com/surrealdb/surrealdb)

⭐ 32k · 🦀 Rust · 🟢 Active

> A multi-model database in Rust that combines document, graph, relational, time-series, geospatial and key-value with full-text, vector, and hybrid search via SurrealQL. Runs embedded, in-browser via WebAssembly, or as a distributed cluster, and exposes auth/permissions so it can double as a backend-as-a-service.

**Use if:** You want one database for an AI app's vectors, graph relationships, and operational data instead of stitching three together.

`library` `actively-maintained` `production-ready`

🔗 [surrealdb.com](https://surrealdb.com)

#### [VectifyAI/PageIndex](https://github.com/VectifyAI/PageIndex)

⭐ 25.8k · 🐍 Python · 📜 MIT · 🟢 Active

> Vectorless RAG approach that builds a hierarchical table-of-contents tree from long documents and lets the LLM reason over that index to retrieve relevant sections, instead of relying on embedding similarity. Pitched as better for professional documents where similarity search misses true relevance.

`framework` `actively-maintained`

🔗 [pageindex.ai](https://pageindex.ai)

<details>
<summary>Show 5 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [HKUDS/RAG-Anything](https://github.com/HKUDS/RAG-Anything) | 19k | Python | All-in-one multimodal RAG framework built on LightRAG that processes interleaved text, images, tables, and equations from PDFs and Office docs into a multimodal knowledge graph. |
| [neuml/txtai](https://github.com/neuml/txtai) | 12.4k | Python | All-in-one AI framework built around an embeddings database that combines vector indexes, graph networks, and SQL for semantic search, RAG, and language-model workflows. |
| [yichuan-w/LEANN](https://github.com/yichuan-w/LEANN) | 10.9k | Python | Vector index that uses graph-based selective recomputation and high-degree preserving pruning to compute embeddings on-demand instead of storing them, claiming 97% storage savings while keeping accuracy. Targets local RAG over personal data (files, emails, browser/chat history) on a laptop. |
| [Future-House/paper-qa](https://github.com/Future-House/paper-qa) | 8.4k | Python | RAG package focused on scientific PDFs, text, Office docs, and source code, with high-accuracy retrieval, citations, and an agent loop for iteratively answering questions over a paper corpus. |
| [neo4j-labs/llm-graph-builder](https://github.com/neo4j-labs/llm-graph-builder) | 4.6k | Jupyter Notebook | Neo4j Labs app that turns PDFs, web pages, YouTube videos, and other unstructured sources into a Neo4j knowledge graph using LLMs and LangChain, with Bloom visualization and a chat interface. |

</details>

## Document Processing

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
<summary>Show 20 more</summary>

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
| [jerryjliu/liteparse_samples](https://github.com/jerryjliu/liteparse_samples) | 490 | HTML | Interactive demos for LlamaIndex's LiteParse (a fast, local, model-free document parser): a side-by-side comparison against PyPDF and PyMuPDF on real government PDFs, a visual-citations demo with bounding-box overlays, and a Claude Code skill that answers questions over your docs with cited source pages. |
| [gkamradt/ChunkViz](https://github.com/gkamradt/ChunkViz) | 341 | JavaScript | An interactive web tool by Greg Kamradt that visualizes how different text-splitting strategies (character, recursive, token, etc.) chunk a piece of text. Educational utility for tuning RAG chunking. |

</details>

## Data Connectors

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
<summary>Show 14 more</summary>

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
| [brightdata/cli](https://github.com/brightdata/cli) | 162 | TypeScript | Bright Data's official CLI for scraping URLs, running Google/Bing/Yandex searches with structured JSON output, AI-powered web discovery, and 40+ platform-specific extractors (Amazon, LinkedIn, TikTok). Also installs Bright Data agent skills and registers their MCP server into Claude Code, Cursor, or Codex. |
| [kaydotai/kay](https://github.com/kaydotai/kay) | 111 | Python | A Python client for Kay.ai's hosted Context Retrieval API, originally aimed at returning company-data embeddings for RAG. The hosted service has been paused since June 2024 and the repo is effectively frozen. |
| [manjuq/LinkedIn-Job-Applicant-Scraper](https://github.com/manjuq/LinkedIn-Job-Applicant-Scraper) | 13 | Jupyter Notebook | Small Selenium notebook that logs into LinkedIn and scrapes job applicant profile fields (name, contact, current title, resume link). A demo project, not a maintained library. |

</details>

---

[← all groups](../README.md) · _last refreshed 2026-04-27_
