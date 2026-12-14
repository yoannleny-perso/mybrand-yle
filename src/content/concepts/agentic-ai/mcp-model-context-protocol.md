---
title: "MCP: Model Context Protocol"
slug: "mcp-model-context-protocol"
cluster: "agentic-ai"
depth: "core"
definition: "MCP gives AI applications a common way to discover and use tools, data sources and reusable prompts."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## What it is

MCP is an open protocol introduced by Anthropic in 2024 that defines how LLM-powered clients communicate with external systems. An MCP server exposes tools, resources, and prompts to any MCP-compliant client. The client can be Claude Desktop, an IDE plugin, an agent framework, or a custom application.

The architectural shift is integration portability. Before MCP, each agent framework had its own tool definition format. A Slack integration written for LangChain didn't work in CrewAI. A database tool written for OpenAI's function calling needed rewriting for Anthropic. MCP makes integrations independent of the client and increasingly of the model.

The same server can serve a desktop assistant, a code editor and an internal application. The client still needs to support the capabilities the server exposes.

## Why it matters

MCP changes how teams share integrations.

**Portability.** A team that builds an MCP server for its internal CRM gets that integration available to every MCP-compliant client. As the team's choice of agent framework evolves, the integration travels.

**Network effects.** Open MCP servers compound. Each new high-quality server makes the ecosystem more valuable for everyone. The catalog of available integrations grows independently of any single vendor.

**Standardization of tool definitions.** Tool descriptions, argument schemas, and resource patterns now have a shared shape. This makes tools easier to share, audit, and reason about across teams.

For organizations, the practical effect is that new integrations should default to MCP. Building a custom tool definition for one framework today creates technical debt that compounds with every framework swap or model migration.

## How it works

An MCP server exposes three things over a standardized JSON-RPC interface:

**Tools.** Functions the agent can call — `query_database`, `send_message`, `read_file`. Each has a name, description, and JSON schema for arguments. Same shape as native function-calling tool definitions.

**Resources.** Data the agent can read — files, database schemas, document metadata. Resources have URIs and content types. Clients can subscribe to changes if the server supports subscriptions.

**Prompts.** Reusable prompt templates the server provides — a chain-of-thought template, a structured output template. Less commonly used than tools and resources, but available.

For local tools, a client can start a subprocess and exchange messages over standard input and output (stdio). Remote servers use Streamable HTTP. The older HTTP + SSE transport remains relevant for compatibility.

The client is responsible for tool selection — deciding which tools to expose to the model and which to call. The server is responsible for execution — implementing the actual tool behavior, handling auth, returning results.

## Vendor comparison

| Provider / framework | MCP support |
|---|---|
| **Anthropic Claude (API, Claude.ai, Claude Desktop)** | Native MCP client |
| **Claude Code** | Native MCP client |
| **OpenAI** | Remote MCP tools in the Responses API |
| **LangChain / LangGraph** | First-class MCP integration |
| **CrewAI** | MCP support via adapters |
| **Cursor / Windsurf / IDE clients** | Native MCP support |
| **Custom clients** | MCP SDKs in Python, TypeScript, Go, others |

Examples of integrations include the following categories.

- **Developer infrastructure**: GitHub, GitLab, Linear, Sentry, PagerDuty
- **Communication**: Slack, Discord, Gmail, Microsoft 365
- **Data and analytics**: Postgres, MySQL, Snowflake, BigQuery, Databricks, dbt
- **Knowledge and content**: Notion, Confluence, Google Drive, Obsidian
- **Web and automation**: web search, browser control, Puppeteer, Playwright

## Yoann's take

*I prefer to build an MCP server when several clients need access to the same system. The team that owns the warehouse, the catalog or the ticket tracker should also own its integration. That gives every client a shared definition of each tool and gives auditors one place to check what the tool can do.*

*— Yoann*

## Related reading

- [Tool Use and Function Calling](/concepts/tool-use-function-calling)
- [Agentic AI Architecture Patterns](/concepts/agentic-ai-architecture-patterns)
- [Production Patterns for Agentic Systems](/concepts/production-patterns-agentic-systems)
- [AI Governance Frameworks](/concepts/ai-governance-frameworks)

## External references

- [Model Context Protocol](https://modelcontextprotocol.io/specification/latest/basic/transports)
- Anthropic — MCP introduction
- MCP server registry and ecosystem
