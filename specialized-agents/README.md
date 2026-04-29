[← all groups](../README.md)

# 🤖 Specialized Agents

> Pre-built agents for common high-value tasks. Use as products or read the source as reference architectures.

**82 repos across 4 categories**

---

## 📑 In this group

- [Coding Agents](#coding-agents) (34)
- [Browser & Computer Automation](#browser-computer-automation) (18)
- [Deep Research](#deep-research) (19)
- [Code Understanding](#code-understanding) (11)

---

## Coding Agents

AI pair programmers and autonomous code-edit agents.

#### [obra/superpowers](https://github.com/obra/superpowers)

⭐ 172.3k · 🐚 Shell · 📜 MIT · 🟢 Active

> A complete software-development methodology for coding agents built as composable skills plus seed instructions: it forces brainstorming and a written spec, an implementation plan, then subagent-driven TDD execution. Distributed via Claude Code, Codex, Cursor, OpenCode, Gemini, and Copilot CLI plugin marketplaces.

**Use if:** You want your coding agent to stop diving into code and instead negotiate a spec, plan, and TDD loop with you.

`framework` `actively-maintained` `production-ready`

#### [anomalyco/opencode](https://github.com/anomalyco/opencode)

⭐ 150.4k · 🔷 TypeScript · 📜 MIT · 🟢 Active

> An open-source terminal coding agent (also available as a desktop app) with two built-in modes — a full-access build agent and a read-only plan agent — switchable via Tab, plus a general subagent for complex multi-step searches.

`cli` `actively-maintained`

🔗 [opencode.ai](https://opencode.ai)

#### [anthropics/claude-code](https://github.com/anthropics/claude-code)

⭐ 118.4k · 🐚 Shell · 🟢 Active

> Anthropic's official agentic coding CLI that lives in your terminal, understands your codebase, executes routine tasks, explains code, and handles git workflows via natural language. Also runs in IDEs and as a GitHub @claude bot. Includes a plugins system.

**Use if:** You want Anthropic's first-party Claude-powered coding agent for the terminal/IDE/GitHub with active development from the model lab itself.

`cli` `actively-maintained` `production-ready`

🔗 [code.claude.com](https://code.claude.com/docs/en/overview)

#### [forrestchang/andrej-karpathy-skills](https://github.com/forrestchang/andrej-karpathy-skills)

⭐ 98.1k · — · 🟢 Active

> A single CLAUDE.md file encoding four principles (Think Before Coding, Simplicity First, Surgical Changes, Goal-Driven Execution) derived from Andrej Karpathy's observations on common LLM coding pitfalls. Drop-in fix for agents that overcomplicate, edit unrelated code, or hide their assumptions.

**Use if:** You want one file you can copy into any project to make Claude Code less prone to overengineering and silent assumptions.

`library` `actively-maintained` `production-ready`

#### [github/spec-kit](https://github.com/github/spec-kit)

⭐ 91.1k · 🐍 Python · 📜 MIT · 🟢 Active

> GitHub's CLI toolkit for Spec-Driven Development — install via uv and use slash/skill commands inside your coding agent (Copilot, Codex, Claude Code, Cursor, etc.) to produce executable specifications that drive implementation. Supports many agent integrations.

**Use if:** You want a structured spec-first workflow that works across whichever coding agent you use, rather than picking one tool's proprietary planning UI.

`cli` `actively-maintained`

🔗 [github.github.com](https://github.github.com/spec-kit/)

<details>
<summary>Show 29 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [openai/codex](https://github.com/openai/codex) | 78.2k | Rust | OpenAI's official Codex CLI — a lightweight terminal coding agent that signs in with your ChatGPT plan (Plus/Pro/Business/Enterprise) or an API key. Companion VS Code/Cursor/Windsurf extensions and a desktop app available. |
| [OpenHands/OpenHands](https://github.com/OpenHands/OpenHands) | 72.2k | Python | AI-driven software development platform offering a Python Software Agent SDK, CLI similar to Claude Code/Codex, local GUI, hosted Cloud, and self-hostable Enterprise edition. |
| [openinterpreter/open-interpreter](https://github.com/openinterpreter/open-interpreter) | 63.3k | Python | A terminal-based natural-language interface that lets LLMs write and execute Python, JavaScript, Shell, and other code locally on your machine, with explicit user approval before each run. Effectively a local, open alternative to ChatGPT Code Interpreter. |
| [AntonOsika/gpt-engineer](https://github.com/AntonOsika/gpt-engineer) | 55.2k | Python | An archived CLI that takes a natural-language software spec and has an LLM write and execute the code, iteratively asking for clarifications. The OG codegen-from-spec experimentation platform; the maintained successor is gptengineer.app/Lovable. |
| [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) | 46k | JavaScript | An agile AI-driven development framework with 12+ specialized agent personas (PM, Architect, Developer, UX, etc.), structured workflows, and a 'party mode' for multi-persona collaboration. Scale-adaptive: adjusts depth from bug fixes up to enterprise systems. |
| [Aider-AI/aider](https://github.com/Aider-AI/aider) | 44k | Python | A terminal-based AI pair programmer that edits code in your local Git repo, automatically commits diffs, and uses a repo map so it works on larger codebases. Works with most cloud and local LLMs (Claude, DeepSeek, GPT-4o, o1, etc.). |
| [Pythagora-io/gpt-pilot](https://github.com/Pythagora-io/gpt-pilot) | 33.8k | Python | The (now-unmaintained) core agent behind the Pythagora VS Code extension that builds full apps step by step, asking the developer for input at decision points. Repo is preserved as reference; active work happens in Pythagora's hosted product. |
| [TabbyML/tabby](https://github.com/TabbyML/tabby) | 33.5k | Rust | A self-hosted AI coding assistant offering an on-premises alternative to GitHub Copilot, with code completion, an Answer Engine for internal team Q&A grounded in connected repos/docs, and support for consumer-grade GPUs. OpenAPI interface for IDE integration. |
| [voideditor/void](https://github.com/voideditor/void) | 28.7k | TypeScript | An open-source VS Code fork pitched as a Cursor alternative — agents over your codebase, change checkpointing, BYO model, with messages sent directly to providers without data retention. Note: development is paused as the team explores other coding ideas. |
| [eyaltoledano/claude-task-master](https://github.com/eyaltoledano/claude-task-master) | 26.9k | JavaScript | A drop-in AI task-management system designed to coordinate work across coding-agent IDEs (Cursor, Windsurf, Roo, Lovable, Claude Code) via MCP. Defines main, research, and fallback model roles; expects API keys per provider. |
| [warpdotdev/Warp](https://github.com/warpdotdev/Warp) | 26.5k | — | Issues-only repo for Warp, a Rust-based agentic terminal with a built-in agent (Oz) plus orchestration of cloud coding agents (Claude Code, Codex, Gemini CLI). The terminal client itself is closed-source — only the issue tracker, themes, and workflows live in the open. |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | 25.9k | JavaScript | Vercel's official collection of skills for AI coding agents covering React/Next.js performance, web design and accessibility audits, and React Native best practices. Skills follow the agentskills.io packaging format. |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | 25.7k | Shell | 20 production-grade engineering skills (spec, plan, build, test, review, simplify, ship) for AI coding agents, exposed as 7 slash commands that map onto the development lifecycle. Plain-markdown skills work across Claude Code, Cursor, Gemini CLI, OpenCode, Copilot, Kiro, and Windsurf. |
| [BloopAI/vibe-kanban](https://github.com/BloopAI/vibe-kanban) | 25.6k | Rust | A Rust+TypeScript kanban board where each card spawns a workspace (branch + terminal + dev server) for a coding agent — Claude Code, Codex, Gemini CLI, Cursor, and 10+ others. Review diffs inline, preview the running app, and open AI-described PRs from one UI. |
| [stitionai/devika](https://github.com/stitionai/devika) | 19.5k | Python | An open-source 'Agentic Software Engineer' positioned as an alternative to Devin: takes a high-level coding task, plans steps, browses the web, writes code, and tracks progress in a UI. Marked by maintainers as early/experimental with many incomplete features. |
| [fauxpilot/fauxpilot](https://github.com/fauxpilot/fauxpilot) | 14.7k | Python | A locally hosted alternative to GitHub Copilot's server, serving SalesForce CodeGen models via NVIDIA Triton with the FasterTransformer backend. Plug-compatible with the Copilot client; aimed at on-prem code completion. |
| [TheR1D/shell_gpt](https://github.com/TheR1D/shell_gpt) | 12k | Python | A cross-platform CLI productivity tool that uses LLMs to generate shell commands, code snippets, and short docs from natural language directly in the terminal. Supports OpenAI by default and other providers via configuration. |
| [Doriandarko/claude-engineer](https://github.com/Doriandarko/claude-engineer) | 11.2k | Python | CLI and web framework that lets Claude 3.5 Sonnet generate and load its own tools at runtime, expanding its capabilities through conversation with token tracking and image analysis. |
| [The-PR-Agent/pr-agent](https://github.com/The-PR-Agent/pr-agent) | 11k | Python | Open-source AI code-review agent (originally by Qodo) that reviews and improves pull requests on GitHub, GitLab, Bitbucket, and Azure DevOps via comments, GitHub Actions, or CLI. |
| [humanlayer/humanlayer](https://github.com/humanlayer/humanlayer) | 10.6k | TypeScript | CodeLayer is an open-source IDE for orchestrating Claude Code-powered coding agents in parallel with worktrees, remote cloud workers, and battle-tested context-engineering workflows. From the team behind '12-Factor Agents' and the original 'context engineering' concept. |
| [langchain-ai/open-swe](https://github.com/langchain-ai/open-swe) | 9.7k | Python | LangChain's open-source asynchronous coding agent built on LangGraph and Deep Agents, with isolated cloud sandboxes (Modal, Daytona, Runloop, LangSmith), a curated tool set, and Slack/Linear/PR integration. Modeled on the internal coding agents at Stripe, Ramp, and Coinbase. |
| [kuafuai/DevOpsGPT](https://github.com/kuafuai/DevOpsGPT) | 6.0k | HTML | A multi-agent system that converts natural-language requirements into working software via a clarify-spec/generate-API/write-pseudocode/implement pipeline. Pitched as AI-driven software development automation; the open-source version is bare and the substantive features are in an enterprise edition. |
| [benjitaylor/agentation](https://github.com/benjitaylor/agentation) | 3.5k | TypeScript | A visual feedback toolbar that lets you click, select text, or drag-select regions on a running React app and copy structured markdown (selectors, positions, context) for an AI coding agent to grep against. |
| [Doriandarko/o1-engineer](https://github.com/Doriandarko/o1-engineer) | 2.9k | Python | CLI tool that uses OpenAI (and Grok) APIs to generate code, edit files and folders, plan projects, and review code interactively from the terminal. |
| [Doriandarko/deepseek-engineer](https://github.com/Doriandarko/deepseek-engineer) | 2.2k | Python | A Python terminal coding assistant that uses DeepSeek's reasoning models with native function calling for read/create/edit file operations, with visible chain-of-thought and rich CLI formatting. |
| [ymichael/open-codex](https://github.com/ymichael/open-codex) | 2.2k | TypeScript | A fork of OpenAI's original Codex CLI that adds support for multiple providers (Gemini, OpenRouter, Ollama, any OpenAI-compatible endpoint) by switching from the Responses API to the Chat Completions API. Distributed as the npm package `open-codex`. |
| [ricklamers/shell-ai](https://github.com/ricklamers/shell-ai) | 1.2k | Python | A small CLI utility that turns a natural-language description into suggested shell commands, built on LangChain plus an InquirerPy interactive picker. Aimed at replacing repetitive Google searches for one-liners. |
| [shotgun-sh/shotgun](https://github.com/shotgun-sh/shotgun) | 655 | Python | A Python CLI for spec-driven development that indexes your codebase, plans a full feature, and splits it into staged PRs with file-by-file instructions for AI coding agents (Cursor, Claude Code, Codex, Antigravity). Bring-your-own-key or use Shotgun credits. |
| [langtalks/swe-agent](https://github.com/langtalks/swe-agent) | 628 | Python | An alpha-stage two-stage LangGraph SWE agent: an architect agent researches the codebase using tree-sitter and semantic search to produce an atomic-task plan, then a developer agent executes the plan with precise file edits. |

</details>

## Browser & Computer Automation

Drive a browser or full computer with an LLM.

#### [puppeteer/puppeteer](https://github.com/puppeteer/puppeteer)

⭐ 94.2k · 🔷 TypeScript · 📜 Apache-2.0 · 🟢 Active

> A JavaScript library that drives Chrome or Firefox over the DevTools Protocol or WebDriver BiDi, defaulting to headless mode. Pairs with chrome-devtools-mcp, a Puppeteer-based MCP server, when you want LLM-driven control.

`library` `actively-maintained` `production-ready`

🔗 [pptr.dev](https://pptr.dev)

#### [browser-use/browser-use](https://github.com/browser-use/browser-use)

⭐ 90.6k · 🐍 Python · 📜 MIT · 🟢 Active

> A Python library that makes websites accessible to LLM agents and ships templates, examples, and an open benchmark of 100 real-world browser tasks. Open-source agent for custom tools and code-level integration; managed cloud agent with stealth, proxy rotation, captcha solving, and 1000+ integrations.

**Use if:** You want to give an LLM a browser and either self-host the loop or hand off to a managed browser fleet.

`library` `hosted-service` `actively-maintained` `production-ready`

🔗 [browser-use.com](https://browser-use.com)

#### [microsoft/playwright](https://github.com/microsoft/playwright)

⭐ 87.6k · 🔷 TypeScript · 📜 Apache-2.0 · 🟢 Active

> A cross-browser (Chromium, Firefox, WebKit) automation framework with auto-waiting locators, full browser-context isolation, and trace/video capture. Now ships first-class entry points for AI agents: a Playwright CLI for coding agents and an MCP server for LLM-driven automation.

**Use if:** You're building an AI agent that needs a battle-tested, scriptable browser substrate with strong debugging tools.

`library` `framework` `actively-maintained` `production-ready`

🔗 [playwright.dev](https://playwright.dev)

#### [SeleniumHQ/selenium](https://github.com/SeleniumHQ/selenium)

⭐ 34.1k · ☕ Java · 📜 Apache-2.0 · 🟢 Active

> The original W3C WebDriver implementation — an umbrella project of language bindings (Java, Python, Ruby, JS, .NET, Rust) and a grid for distributed browser execution. The substrate most enterprise browser automation still runs on.

`framework` `library` `actively-maintained` `production-ready`

🔗 [selenium.dev](https://selenium.dev)

#### [feder-cr/Jobs_Applier_AI_Agent_AIHawk](https://github.com/feder-cr/Jobs_Applier_AI_Agent_AIHawk)

⭐ 29.7k · 🐍 Python · 📜 AGPL-3.0 · 🔴 Archived

> AIHawk automates job applications by tailoring resumes and submitting to LinkedIn-style job boards. Third-party provider plugins were removed and the project is no longer maintained.

`archived`

<details>
<summary>Show 13 more</summary>

| Repo | ⭐ | Language | What it does |
|------|--:|----------|--------------|
| [bytedance/UI-TARS-desktop](https://github.com/bytedance/UI-TARS-desktop) | 29.5k | TypeScript | ByteDance's multimodal agent stack, shipping Agent TARS (a CLI/Web UI general-purpose GUI agent with MCP integration) and UI-TARS Desktop (a native desktop app that drives the local computer or browser via the UI-TARS vision-language model). Targets full computer-use scenarios with vision-based GUI operation. |
| [microsoft/OmniParser](https://github.com/microsoft/OmniParser) | 24.7k | Jupyter Notebook | Vision-only screen parser that turns UI screenshots into structured element descriptions so LLMs (GPT-4V, Claude, etc.) can ground actions in the right region. V2 ships with a Windows VM control demo (OmniTool) supporting OpenAI, DeepSeek, Qwen, and Anthropic Computer Use. |
| [browserbase/stagehand](https://github.com/browserbase/stagehand) | 22.4k | TypeScript | A browser-agent SDK that lets you mix natural-language steps with explicit Playwright-style code in the same script, with action preview, caching, and self-healing when sites change. Works best with an LLM key plus Browserbase credentials. |
| [Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern) | 21.4k | Python | Browser-automation framework that combines vision LLMs with Playwright so a swarm of agents can complete workflows on websites without hand-coded XPaths or selectors. |
| [browser-use/web-ui](https://github.com/browser-use/web-ui) | 15.9k | Python | Gradio web UI on top of the browser-use library that lets you drive an LLM browser agent with persistent sessions and your own Chrome profile, supporting OpenAI, Anthropic, Gemini, DeepSeek, Ollama, and others. |
| [trycua/cua](https://github.com/trycua/cua) | 14.6k | HTML | Open-source infrastructure for Computer-Use Agents: macOS/Linux/Windows sandboxes, SDKs, an MCP server, and benchmarks for training and evaluating agents that drive a full desktop. Includes a macOS driver that operates apps in the background without stealing focus. |
| [nanobrowser/nanobrowser](https://github.com/nanobrowser/nanobrowser) | 12.8k | TypeScript | An open-source Chrome extension that runs a multi-agent web-automation system in your own browser using your LLM API key. Pitched as a free alternative to OpenAI Operator. |
| [bytebot-ai/bytebot](https://github.com/bytebot-ai/bytebot) | 10.9k | TypeScript | A self-hosted desktop agent that runs inside a containerized Linux desktop, giving the LLM its own virtual computer with browser, file system, and apps to complete multi-step tasks via natural language. Repository is now archived. |
| [steel-dev/steel-browser](https://github.com/steel-dev/steel-browser) | 6.9k | TypeScript | An open-source browser API/sandbox for AI agents that handles sessions, pages, proxies, and stealth so you can build web-interacting agents without managing browser infrastructure. Self-hostable alternative to Browserbase-style services. |
| [lavague-ai/LaVague](https://github.com/lavague-ai/LaVague) | 6.3k | Python | A Large Action Model framework for building AI web agents that take a high-level objective and produce/execute browser actions, split between a 'World Model' for planning and an 'Action Engine' for code generation. Aimed at developers automating end-user web workflows. |
| [nottelabs/notte](https://github.com/nottelabs/notte) | 1.9k | Python | A web-agent framework that mixes deterministic Playwright-compatible scripting with LLM steps to cut cost and improve reliability, plus a hosted API offering stealth browser sessions, CAPTCHA solving, credential vaults, and digital personas. Open source core with paid managed infra. |
| [reworkd/tarsier](https://github.com/reworkd/tarsier) | 1.8k | Jupyter Notebook | Vision utilities from Reworkd that visually tag interactive elements on a webpage with bracketed IDs and produce an OCR-derived ASCII representation, giving text-only LLMs a useful page perception. |
| [askui/python-sdk](https://github.com/askui/python-sdk) | 529 | Python | SDK for vision-based UI automation across desktop (Windows/Mac/Linux), mobile (Android/iOS), and HMI devices — finds elements by what they look like or say rather than by selectors. Supports Anthropic, Gemini, AskUI's own models, and custom models, with MCP for extending tools. |

</details>

## Deep Research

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

## Code Understanding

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

[← all groups](../README.md) · _last refreshed 2026-04-27_
