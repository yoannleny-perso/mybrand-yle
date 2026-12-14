---
title: "Cost and Latency Budgeting for AI"
slug: "cost-latency-budgeting"
cluster: "agentic-ai"
depth: "core"
definition: "A cost and latency budget sets limits on what an AI task can spend and how long a user should wait."
readingTime: "9 min"
lastReviewed: "2026-Q2"
---

## What it is

Cost and latency budgeting is the discipline of designing AI systems within explicit limits — cost per run, latency per step, total monthly budget — rather than building first and discovering the bill later. It includes model selection, context management, caching, batching, and the architectural choices that make those limits hold even under unexpected traffic.

For deterministic systems, cost and latency are predictable. For agentic systems they are not. A single goal can result in five model calls or fifty, with context that grows and tool calls that vary. Without explicit budgeting, the cost variance per run can be 100×, the tail latency can be minutes, and the monthly bill can surprise even a careful team.

## Why it matters

Cost and latency are existential for AI systems at scale. A consumer-facing AI feature whose median latency is 8 seconds will be abandoned. An internal agentic system whose monthly cost grows 2× quarter-over-quarter will be defunded.

The teams that ship sustainable AI systems treat cost and latency as design constraints from day one — not as items on a "we'll optimize later" list. Architectural decisions made early (model choice, context strategy, caching layout) compound. Decisions made late are hard to reverse.

The strategic version: per-unit AI economics determine which use cases are viable. A use case that costs $0.02 per query is broadly deployable; one that costs $2.00 per query is an executive feature. The architecture decisions are the difference.

## How it works

Cost decomposes into model calls (tokens × per-token price), tool calls (sometimes paid, often free but with latency cost), retrieval and embedding (per-call pricing or self-hosted), and infrastructure (vector stores, agent runtime, observability).

Latency decomposes into model time-to-first-token (TTFT), generation time (output tokens divided by tokens per second), tool execution latency, retrieval latency, and orchestration overhead.

I start with six design decisions.

**Model routing.** Choose the least expensive model that passes your quality checks for each step. A small model may classify incoming questions accurately while a larger one handles complex reasoning.

**Context management.** Long contexts are expensive and slow. Aggressive truncation, summarization of older steps, and structured state instead of conversational logs cut both cost and latency. The agent should not carry yesterday's tool outputs into today's reasoning.

**Caching.** Prompt prefix caching (provider-supported on most major APIs) cuts cost and latency on repeated prefixes. Semantic response caching catches near-identical queries. Both are configuration changes, not redesigns.

**Batching.** For tasks that can wait, compare the cost of a batch job with the cost of serving each request immediately. Check how long the provider can take to return a result.

**Streaming.** For user-facing systems, streaming TTFT is what users experience as latency, not total generation time. Designing for streaming changes the perceived speed even when total tokens are unchanged.

**Hard ceilings.** Maximum tokens per request, maximum iterations per agent run, maximum dollars per run. Failing closed when ceilings are hit prevents runaway loops.

## Vendor comparison

Compare models on the same tasks and check current rates before estimating monthly spend.

| Tier | Models | Use case |
|---|---|---|
| **Frontier reasoning** | Claude Opus, GPT, Gemini Pro | Hard reasoning, complex agentic decisions |
| **Strong general** | Claude Sonnet, GPT mini, Gemini Pro | Most production work |
| **Low latency** | Claude Haiku, GPT nano, Gemini Flash | Routing, classification, structured extraction |
| **Open-weights** | Llama, Qwen, Mistral | Self-hosted, regulated, cost-constrained |

To see whether routing pays off, measure the total cost of a successful run. Count retries and escalations to a larger model.

For self-hosting, include idle capacity, maintenance and engineering time. Compare the total with a managed API at both typical and peak traffic.

## Yoann's take

*My budgeting discipline starts before code is written. Every agentic system I architect has explicit per-run cost and latency budgets in its design doc, with the model routing, context strategy, and caching layout that supports those budgets. I track per-run cost from day one — not just total spend, but distributions, p99s, and runaway runs. The architectural pattern that compounds: tiered model routing inside a single agent, fast model for the loop's decisions and the strong model only for genuinely hard sub-steps. The pattern that fails: using the strongest model for every step because "it's the most capable." The cost is real and the quality difference on routing decisions is small. Cost and latency are not afterthoughts; they are the constraints that determine whether a use case is deployable. The teams who treat them that way ship systems that scale. The teams who don't end up explaining a budget overrun to the CFO.*

*— Yoann*

## Related reading

- [Production Patterns for Agentic Systems](/concepts/production-patterns-agentic-systems)
- [Cost Optimization for Data Platforms](/concepts/cost-optimization)
- [Agent Evaluation Frameworks](/concepts/agent-evaluation-frameworks)
- [Multi-Agent Orchestration](/concepts/multi-agent-orchestration)

## External references

- Anthropic — prompt caching documentation
- OpenAI — batch API documentation
- Provider pricing pages
