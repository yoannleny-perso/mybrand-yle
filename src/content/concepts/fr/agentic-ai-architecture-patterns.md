---
title: "Architectures de systèmes d’agents IA"
slug: "agentic-ai-architecture-patterns"
cluster: "agentic-ai"
depth: "core"
definition: "La façon dont un modèle choisit sa prochaine action dépend des liens entre les outils, la mémoire et les autres agents."
readingTime: "11 min"
lastReviewed: "2026-Q2"
---

## Définition

Il n’existe pas de méthode unique pour concevoir un système agentique. Le même objectif — « déterminer pourquoi le tableau de bord affiche des données erronées » — peut être atteint grâce à un seul agent doté de cinq outils, par un orchestrateur qui envoie des tâches à des sous-agents spécialisés, via une machine à états basée sur des graphes, ou encore par un flux de travail composé d’étapes déterministes incluant un seul appel à un LLM par nœud.

Chacun de ces modèles représente un schéma de fonctionnement spécifique. Ces schémas diffèrent quant au coût, à la latence, au degré de prévisibilité, à la facilité de débogage ainsi qu’aux limites de leurs capacités. Le choix du modèle adapté constitue la décision architecturale la plus importante dans la conception des systèmes agentiques — plus cruciale encore que le choix du modèle, du framework ou du fournisseur.

## Pourquoi c’est important

Le même problème métier, résolu avec le mauvais modèle, échoue pour des raisons prévisibles.

Pour résoudre un problème de coordination entre plusieurs domaines, l’utilisation d’un cycle à un seul agent entraîne des contextes trop longs, des exécutions coûteuses et des décisions erronées. Pour une tâche linéaire simple, recourir à un orchestrateur multi-agents fait augmenter la latence de 5 fois et le coût de 10 fois, sans aucun avantage réel. Enfin, pour un problème nécessitant réellement des décisions en temps réel, un flux de travail déterministe conduit à la création d’un pipeline fragile qui échoue face aux cas limites.

Ces modèles ne sont pas interchangeables. Savoir lequel convient à quel type de problème, c’est ce qui distingue les architectes agentiques expérimentés de ceux qui choisissent d’abord le framework.

## Les modèles d’architecture

Les cinq patterns les plus utiles en 2026, par ordre de complexité croissante.

**1. Chaînage de consignes (flux de travail déterministe avec les LLM).**
Il s’agit d’un pipeline dans lequel chaque étape correspond à un appel à un LLM présentant une structure d’entrée/sortie fixe. Aucune boucle, aucune autonomie : l’étape 1 extrait les entités, l’étape 2 les classe, et l’étape 3 génère le résultat final. Cette approche est à privilégier lorsque la structure du processus est connue et stable, car elle représente la solution la plus simple, la moins coûteuse et la plus prévisible. Elle est cependant inadaptée lorsque des décisions dynamiques doivent être prises en temps réel quant aux étapes suivantes.

**2. Affectation des requêtes.**
Un LLM classe l’entrée reçue et l’affecte à l’un des différents traitements spécialisés. « S’agit-il d’une question de facturation, d’une question technique ou d’une question générale ? » → envoi vers la consigne appropriée. C’est une solution économique, utile, et souvent la réponse idéale pour le support client et la gestion des demandes.

**3. Boucle à un agent avec des outils.**
Un LLM fonctionnant en boucle au sein d’un ensemble d’outils. Le modèle décide quel outil appeler ensuite en fonction de l’objectif à atteindre et du contexte accumulé. Ce modèle est particulièrement adapté aux tâches où le parcours est variable mais où les opérations restent dans les limites du contexte d’un seul modèle : recherche, dépannage, revue de code.

**4. Orchestrateur-travailleur (multi-agent).**
Un agent coordinateur décompose la tâche et l’attribue à des agents spécialisés. Chaque spécialiste dispose de son propre ensemble d’outils ainsi que de sa propre consigne. L’orchestrateur intègre ensuite les résultats obtenus. Ce modèle s’avère idéal lorsque les sous-tâches sont suffisamment complexes pour nécessiter un contexte dédié, lorsque les spécialistes utilisent des outils très différents, ou encore lorsque le parallélisme est essentiel. Il entraîne cependant un coût plus élevé ainsi qu’une complexité de coordination accrue.

**5. Machine à états basée sur des graphes.**
Le comportement de l’agent est codé sous forme de graphes représentant les états et les transitions possibles. Les nœuds liés aux LLM prennent les décisions, tandis que les nœuds déterministes gèrent la structure du système. LangGraph ainsi que les workflows de type Temporal s’inscrivent dans ce cadre. C’est le modèle idéal lorsque le système est véritablement en environnement de production : l’observabilité, la capacité de récupération déterministe, un état durable et des branches parallèles deviennent alors des éléments essentiels.

## Quel modèle choisir ?

Un arbre de décision pratique :

- La structure de la tâche est-elle fixe ? → **Chaînage de consignes**.
- S’agit-il de traiter les requêtes entrantes ? → **Affectation de routage**.
- La tâche peut-elle être intégrée dans le contexte d’un seul modèle, avec des étapes variables ? → **Boucle à un agent**.
- Les sous-tâches sont-elles volumineuses ou véritablement parallèles ? → **Orchestrateur et travailleurs**.
- Le système est-il critique pour la production et nécessite-t-il des fonctionnalités de fiabilité et d’observabilité ? → **Machine à états basée sur un graphe**.

Le piège réside dans le fait de commencer par le modèle le plus complexe. La plupart des systèmes en production devraient débuter par des chaînes de consignes ou des boucles à un seul agent, et ne passer aux modèles basés sur des orchestrateurs et des travailleurs ou sur des graphes que lorsque la version plus simple s’avère insuffisante.

## Comparatif des solutions

Chacun de ces frameworks privilégie des modèles différents.

| Framework | Force des modèles natifs | Notes |
|---|---|---|
| **LangGraph** | Machine à états basée sur des graphes | L’option la plus performante pour les modèles graphiques ; état explicite, durabilité, possibilité de rejouer les actions |
| **CrewAI** | Orchestrateur-travailleur (basé sur des rôles) | Facile à mettre en œuvre pour les systèmes multi-agents ; moins mature pour une utilisation à grande échelle |
| **AutoGen** | Conversation multi-agents | Cadre de recherche solide, bibliothèque de modèles de qualité |
| **OpenAI Agents SDK** | Agent unique + transferts de responsabilités | API claire pour les boucles d’agent unique avec délégation |
| **Anthropic / MCP-native** | Agent unique + outils via MCP | Très efficace pour les agents uniques disposant de nombreux outils |
| **Temporal + LLM** | Flux de travail durables basés sur des graphes | Inspiré des moteurs de flux de travail d’applications ; excellent pour les tâches longue durée |

Pour les nouvelles implementations prévues en 2026, ma recommandation de base est de commencer par le schéma le plus simple qui convient, et d’adopter un modèle plus complexe uniquement si les circonstances l’exigent. **LangGraph** s’impose lorsque les machines à états et la fiabilité sont vraiment essentielles. Le **OpenAI Agents SDK** ou les **agents basés sur MCP d’Anthropic** conviennent pour des workflows plus simples impliquant un seul agent, lié à un fournisseur unique. Enfin, **CrewAI / AutoGen** permettent de prototyper rapidement des solutions multi-agents avant de les mettre en production.

## Mon point de vue

> *Je pars de l’architecture la plus simple qui résout le problème. Il m’est arrivé de voir trois agents passer leur temps à débattre à grands frais d’une tâche qu’un seul aurait pu mener à bien. Je progresse par étapes, de la chaîne de consignes au routage, puis à la boucle d’un agent, à la délégation par un orchestrateur et enfin à la machine à états représentée par un graphe. Je ne passe à l’étape suivante que si la production révèle une limite concrète. Quand les règles sont connues, une fonction Python suffit. Je réserve le modèle de langage à ce qui varie.*
>
> *— Yoann*

## Pour aller plus loin

- [Qu’est-ce qu’un agent IA ?](/fr/concepts/what-is-an-agent-really)
- [Orchestrer plusieurs agents IA](/fr/concepts/multi-agent-orchestration)
- [Exploiter des agents IA en production](/fr/concepts/production-patterns-agentic-systems)
- [Utilisation d’outils et appels de fonctions](/fr/concepts/tool-use-function-calling)

## Références

- Anthropic — *Building effective agents*
- La documentation et la bibliothèque de modèles de LangGraph
- *Agentic Design Patterns* — practitioner essays
