---
title: "El protocolo MCP (Model Context Protocol)"
slug: "mcp-model-context-protocol"
cluster: "agentic-ai"
depth: "core"
definition: "El protocolo MCP ofrece a las aplicaciones de IA una interfaz común para descubrir y usar herramientas, fuentes de datos e instrucciones reutilizables."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

MCP es un protocolo abierto introducido por Anthropic en 2024 que define cómo los clientes basados en LLM se comunican con sistemas externos. Un servidor MCP pone a disposición herramientas, recursos e instrucciones para cualquier cliente que cumpla con los requisitos de MCP. El cliente puede ser Claude Desktop, un plugin para IDE, un marco de trabajo de agentes o una aplicación personalizada.

El cambio arquitectónico radica en la portabilidad de las integraciones. Antes de MCP, cada framework de agentes contaba con su propio formato de definición de herramientas. Una integración con Slack desarrollada para LangChain no funcionaba en CrewAI. Una herramienta de base de datos diseñada para las llamadas a funciones de OpenAI necesitaba ser reescrita para funcionar en Anthropic. MCP hace que las integraciones sean independientes del cliente y, cada vez más, también del modelo.

El mismo servidor puede servir como asistente de escritorio, editor de código y aplicación interna. El cliente, por su parte, debe seguir siendo capaz de aprovechar las funcionalidades que ofrece el servidor.

## Por qué importa

MCP cambia la forma en que los equipos comparten integraciones.

**Portabilidad.** Un equipo que crea un servidor MCP para su CRM interno hace que esa integración esté disponible para todos los clientes compatibles con MCP. A medida que evoluciona la elección de framework de agentes por parte del equipo, la integración se adapta a esos cambios.

**Efectos de red.** Los servidores MCP abiertos se potencian mutuamente. Cada nuevo servidor de alta calidad hace que el ecosistema sea más valioso para todos. El catálogo de integraciones disponibles crece de forma independiente de cualquier proveedor en particular.

**Estandarización de las definiciones de herramientas.** Las descripciones de herramientas, los esquemas de argumentos y los patrones de recursos ahora tienen una estructura común. Esto facilita su compartición, auditoría y análisis entre los diferentes equipos.

Para las organizaciones, el efecto práctico es que las nuevas integraciones deberían usar MCP por defecto. Crear una definición de herramienta personalizada para un framework hoy en día genera deuda técnica que se acumula con cada cambio de framework o migración de modelo.

## Cómo funciona

Un servidor MCP expone tres elementos a través de una interfaz JSON-RPC estandarizada:

**Herramientas.** Funciones que el agente puede llamar: `query_database`, `send_message`, `read_file`. Cada una cuenta con un nombre, una descripción y un esquema JSON para los argumentos. Tienen la misma estructura que las definiciones nativas de herramientas para llamar a funciones.

**Recursos.** Los datos que el agente puede leer: archivos, esquemas de bases de datos y metadatos de documentos. Los recursos cuentan con URI y tipos de contenido. Los clientes pueden suscribirse a los cambios, siempre y cuando el servidor soporte las suscripciones.

**Instrucciones.** Plantillas de instrucciones reutilizables que ofrece el servidor: una plantilla de razonamiento secuencial y una plantilla de salida estructurada. Aunque se utilizan con menos frecuencia que las herramientas y recursos, están disponibles.

En el caso de las herramientas locales, un cliente puede iniciar un subproceso e intercambiar mensajes a través de la entrada y salida estándar (stdio). Los servidores remotos utilizan Streamable HTTP. El transporte HTTP + SSE, más antiguo, sigue siendo relevante para garantizar la compatibilidad.

Tú eres el responsable de elegir las herramientas: debes decidir cuáles exponer al modelo y cuáles utilizar para realizar las llamadas. El servidor, por su parte, se encarga de la ejecución: implementa el comportamiento real de las herramientas, gestiona la autenticación y devuelve los resultados.

## Comparativa de soluciones

| Proveedor / framework | Soporte MCP |
|---|---|
| **Anthropic Claude (API, Claude.ai, Claude Desktop)** | Cliente MCP nativo |
| **Claude Code** | Cliente MCP nativo |
| **OpenAI** | Herramientas MCP remotas en la API Responses |
| **LangChain / LangGraph** | Integración de primera clase con MCP |
| **CrewAI** | Soporte MCP a través de adaptadores |
| **Cursor / Windsurf / Clientes de IDE** | Soporte MCP nativo |
| **Clientes personalizados** | SDKs MCP en Python, TypeScript, Go y otros |

Algunos ejemplos de integraciones pertenecen a las siguientes categorías.

- **Infraestructura para desarrolladores**: GitHub, GitLab, Linear, Sentry, PagerDuty
- **Comunicación**: Slack, Discord, Gmail, Microsoft 365
- **Datos y análisis**: Postgres, MySQL, Snowflake, BigQuery, Databricks, dbt
- **Conocimiento y contenido**: Notion, Confluence, Google Drive, Obsidian
- **Web y automatización**: búsqueda en la web, control del navegador, Puppeteer, Playwright

## Mi experiencia

> *Prefiero crear un servidor MCP cuando varios clientes necesitan acceder al mismo sistema. El equipo responsable del almacén de datos, del catálogo o del seguimiento de incidencias debería encargarse también de la integración. Así, todos los clientes comparten la misma definición de cada herramienta y los auditores tienen un único lugar donde comprobar qué acciones permite.*
>
> *— Yoann*

## Para seguir leyendo

- [Uso de herramientas y llamadas a funciones](/es/concepts/tool-use-function-calling)
- [Patrones de arquitectura para agentes de IA](/es/concepts/agentic-ai-architecture-patterns)
- [Cómo operar agentes de IA en producción](/es/concepts/production-patterns-agentic-systems)
- [Marcos de gobernanza de la IA](/es/concepts/ai-governance-frameworks)

## Referencias

- [Especificación del protocolo MCP](https://modelcontextprotocol.io/specification/latest/basic/transports)
- Anthropic — presentación del protocolo MCP
- Registro de servidores MCP
