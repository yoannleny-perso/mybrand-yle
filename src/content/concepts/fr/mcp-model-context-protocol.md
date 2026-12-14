---
title: "Le protocole MCP (Model Context Protocol)"
slug: "mcp-model-context-protocol"
cluster: "agentic-ai"
depth: "core"
definition: "Le protocole MCP permet aux applications d’IA de découvrir et d’utiliser des outils, des sources de données et des consignes réutilisables via une interface commune."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## Définition

MCP est un protocole ouvert introduit par Anthropic en 2024, qui définit les modalités de communication entre les clients alimentés par des LLM et les systèmes externes. Un serveur MCP met à disposition des outils, des ressources ainsi que des consignes à tout client conforme au standard MCP. Ce dernier peut être Claude Desktop, un plugin pour un IDE, un framework d’agent ou encore une application personnalisée.

Le changement architectural majeur réside dans la portabilité des intégrations. Avant MCP, chaque framework d’agent disposait de son propre format de définition d’outil. Une intégration Slack écrite pour LangChain ne fonctionnait pas avec CrewAI. De même, un outil de base de données conçu pour les appels de fonction d’OpenAI devait être réécrit pour fonctionner avec Anthropic. MCP permet aux intégrations d’être indépendantes du client, et de plus en plus aussi indépendantes du modèle.

Le même serveur peut servir d’assistant de bureau, d’éditeur de code et d’application interne. Le client doit néanmoins prendre en charge les fonctionnalités mises à disposition par le serveur.

## Pourquoi c’est important

MCP transforme la manière dont les équipes partagent les intégrations.

**Portabilité.** Une équipe qui développe un serveur MCP pour son CRM interne rend cette intégration disponible à tous les clients conformes à MCP. Au fur et à mesure que le choix du framework d’agent de l’équipe évolue, l’intégration se transmet automatiquement.

**Effets de réseau.** Les serveurs MCP ouverts se renforcent mutuellement. Chaque nouveau serveur de haute qualité rend l’écosystème plus précieux pour tous. Le catalogue des intégrations disponibles s’élargit indépendamment de tout fournisseur particulier.

**Standardisation des définitions d’outils.** Les descriptions d’outils, les schémas d’arguments ainsi que les modèles de ressources présentent désormais une structure commune. Cela facilite leur partage, leur audit et leur compréhension au sein des différentes équipes.

Pour les organisations, l’impact concret est que les nouvelles intégrations devraient par défaut retenir le format MCP. Développer une définition d’outil personnalisée pour un framework aujourd’hui crée une dette technique qui s’accumule à chaque changement de framework ou migration de modèle.

## Fonctionnement

Un serveur MCP expose trois éléments via une interface JSON-RPC standardisée :

**Outils.** Fonctions que l’agent peut appeler — `query_database`, `send_message`, `read_file`. Chacune dispose d’un nom, d’une description ainsi que d’un schéma JSON décrivant ses arguments. Leur structure est identique à celle des définitions d’outils d’appel de fonctions natifs.

**Ressources.** Les données que l’agent peut lire — fichiers, schémas de bases de données, métadonnées de documents. Ces ressources disposent d’URIs et de types de contenu. Les clients peuvent s’abonner aux modifications si le serveur prend en charge les abonnements.

**Consignes.** Les modèles de consignes réutilisables fournis par le serveur — un modèle de raisonnement par étapes, un modèle de sortie structurée. Moins utilisés que les outils et les ressources, mais tout de même disponibles.

Pour les outils locaux, un client peut lancer un sous-processus et échanger des messages via l’entrée et la sortie standard (stdio). Les serveurs distants utilisent Streamable HTTP. Le protocole HTTP + SSE, plus ancien, reste pertinent en raison de la compatibilité.

C’est au client de choisir les outils à utiliser : il décide quels outils seront mis à disposition du modèle et quels autres seront appelés. C’est au serveur de s’occuper de l’exécution : il met en œuvre le comportement réel des outils, gère l’authentification et renvoie les résultats.

## Comparatif des solutions

| Fournisseur / framework | Support MCP |
|---|---|
| **Anthropic Claude (API, Claude.ai, Claude Desktop)** | Client MCP natif |
| **Claude Code** | Client MCP natif |
| **OpenAI** | Outils MCP à distance dans l’API Responses |
| **LangChain / LangGraph** | Intégration MCP de premier ordre |
| **CrewAI** | Support MCP via des adaptateurs |
| **Cursor / Windsurf / Clients IDE** | Support MCP natif |
| **Clients personnalisés** | SDK MCP en Python, TypeScript, Go et autres |

Les exemples d’intégrations relèvent des catégories suivantes.

- **Infrastructure pour les développeurs** : GitHub, GitLab, Linear, Sentry, PagerDuty
- **Communication** : Slack, Discord, Gmail, Microsoft 365
- **Données et analyses** : Postgres, MySQL, Snowflake, BigQuery, Databricks, dbt
- **Connaissances et contenus** : Notion, Confluence, Google Drive, Obsidian
- **Web et automatisation** : recherche sur le web, contrôle du navigateur, Puppeteer, Playwright

## Mon point de vue

> *Je privilégie un serveur MCP quand plusieurs clients doivent accéder au même système. L’équipe qui gère l’entrepôt de données, le catalogue ou le suivi des demandes devrait aussi prendre en charge l’intégration. Tous les clients partagent ainsi la même définition des outils, et les auditeurs savent où vérifier les actions autorisées.*
>
> *— Yoann*

## Pour aller plus loin

- [Utilisation d’outils et appels de fonctions](/fr/concepts/tool-use-function-calling)
- [Architectures de systèmes d’agents IA](/fr/concepts/agentic-ai-architecture-patterns)
- [Exploiter des agents IA en production](/fr/concepts/production-patterns-agentic-systems)
- [Cadres de gouvernance de l’IA](/fr/concepts/ai-governance-frameworks)

## Références

- [Spécification du protocole MCP](https://modelcontextprotocol.io/specification/latest/basic/transports)
- Anthropic — présentation du protocole MCP
- Registre des serveurs MCP
