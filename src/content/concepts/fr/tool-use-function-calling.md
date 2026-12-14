---
title: "Utilisation d’outils et appels de fonctions"
slug: "tool-use-function-calling"
cluster: "agentic-ai"
depth: "core"
definition: "Un modèle peut demander l’appel d’une fonction avec des paramètres structurés. L’application décide de l’exécuter ou non et renvoie le résultat."
readingTime: "9 min"
lastReviewed: "2026-Q2"
---

## Définition

L’utilisation d’outils est le mécanisme par lequel un LLM envoie une requête structurée à une fonction externe. Au lieu de retourner du texte libre, le modèle renvoie un objet JSON indiquant le nom de l’outil ainsi que ses arguments. Le moteur d’exécution lance l’outil et retourne le résultat. Le modèle poursuit ensuite son travail en tenant compte de ce résultat dans son contexte.

C’est ce qui transforme un générateur de texte en un outil capable d’agir réellement. Sans l’aide d’outils, un LLM ne peut que décrire ce qu’il ferait. Avec des outils, il peut le faire concrètement : interroger un entrepôt de données, appeler une API, écrire un fichier ou envoyer un message.

Les principaux fournisseurs de modèles ont adopté des schémas similaires. OpenAI les qualifie de fonctions, puis d’outils. Anthropic les considère simplement comme des outils. Google, quant à lui, les désigne soit comme des fonctions, soit comme des extensions. Mécaniquement, ils fonctionnent de la même manière : un schéma structuré décrit chaque outil, le modèle décide quand et comment les appeler, l’exécution a lieu en temps réel, puis le résultat est retourné.

## Pourquoi c’est important

L’utilisation d’outils constitue le fondement des systèmes d’agents IA. Chaque modèle architectural — agent unique, orchestrateur-travailleur, machine à états graphique — n’est en fin de compte qu’une combinaison d’appels d’outil et d’étapes de raisonnement. La qualité des outils détermine les capacités maximales de l’agent.

Cela signifie que la conception d’outils constitue la compétence la plus sous-estimée en ingénierie agentique. La plupart des échecs des agents que je diagnostique sont imputables à de mauvais outils, et non à de mauvais modèles. Des outils qui en font trop, des descriptions d’outils vagues, des résultats trop détaillés : chacun de ces éléments détériore les performances de l’agent plus que le simple remplacement d’un modèle ne le ferait.

L’aspect positif : un petit ensemble d’outils bien conçus permet de transformer un modèle médiocre en un agent performant. Investir dans la qualité des outils se révèle rentable à chaque mise à niveau de modèle, à chaque migration de framework et à chaque modification architecturale.

## Fonctionnement

Chaque outil se compose de trois éléments : un nom, une description, ainsi qu’un schéma JSON décrivant les arguments nécessaires. Le modèle reçoit tous les outils disponibles dans son contexte. Lorsqu’il décide d’en appeler un, il envoie une requête structurée. L’environnement d’exécution valide cette requête au regard du schéma, l’exécute, puis renvoie le résultat.

Les critères qui distinguent les bons outils des mauvais :

**Principe de responsabilité unique.** Un outil a une seule fonction. `query_warehouse` exécute une requête SQL, tandis que `format_results_for_user` affiche les résultats. Il ne doit pas exister d’outil qui cumulerait ces deux fonctions. Les modèles analysent plus efficacement les outils dotés d’un champ d’action restreint.

**Auto-descriptif.** La description de l’outil constitue le seul guide permettant de déterminer quand l’utiliser. Les descriptions vagues (« obtenir des données ») ne suffisent pas. Des descriptions précises (« interroger l’entrepôt de données de production à l’aide de requêtes SQL en mode lecture seule ; retourne jusqu’à 1000 lignes ») fonctionnent efficacement.

**Entrées contraintes.** Utilisez activement des enums, des plages de valeurs et des champs obligatoires. Les chaînes de caractères sans structure invitent le modèle à produire des arguments plausibles mais erronés. Des entrées à contraintes de type permettent d’éliminer toute une catégorie d’erreurs.

**Sorties compactes.** Les sorties des outils sont intégrées dans le contexte du modèle et consomment des tokens pour le reste de son exécution. Un outil qui génère 50 000 tokens en format JSON alors que 500 suffiraient représente une charge supplémentaire pour chaque décision ultérieure. Tronquez, résumez ou paginez les données au niveau de l’outil.

**Idempotent et sûr par défaut.** Les outils qui modifient l’état doivent faire l’objet de contraintes explicites. Les outils en lecture seule doivent le rester. Les outils dangereux (envoi d’e-mails, création de tickets, déploiement de code) nécessitent des étapes d’autorisation explicites au sein du cycle d’exécution de l’agent, et non seulement dans leur implémentation.

## Comparatif des solutions

| Fournisseur | Format de l’outil | Points remarquables |
|---|---|---|
| **Anthropic (Claude)** | Paramètre `tools`, schéma JSON | Raisonnement solide pour l’utilisation des outils ; appels parallèles à plusieurs outils ; prise en charge native du MCP |
| **OpenAI** | `tools` (remplace le déprécié `functions`) ; schéma JSON | Technologie mature, largement adoptée, avec un streaming performant |
| **Google (Gemini)** | Déclarations de fonctions | Testez des appels multi-étapes sur vos propres exemples |
| **Modèles open source (Llama, Qwen, Mistral)** | Spécifiques au fournisseur ou basés sur des templates | La qualité varie ; les tâches agentes complexes privilégient encore les modèles de pointe |
| **MCP (Model Context Protocol)** | Protocole standard pour les serveurs d’outils | Standard en plein essor pour des définitions d’outils portables entre modèles et frameworks |

J’ai généralement recours à **Claude** pour les workflows impliquant plusieurs outils. Afin de le comparer à GPT ou Gemini, j’exécute les mêmes requêtes avec chacun de ces modèles, afin d’évaluer le choix des outils, la validité des arguments ainsi que le nombre d’appels inutiles.

**MCP** représente l’évolution la plus significative en matière de standardisation des outils. En définissant les outils comme des serveurs MCP, on leur assure une portabilité entre Claude, ainsi que de plus en plus entre d’autres clients et différents frameworks. Les nouvelles implémentations d’outils devraient par défaut retenir le format MCP, sauf s’il existe une raison concrète de ne pas le faire.

## Mon point de vue

> *C’est à la conception des outils que je consacre le plus de temps. Chaque outil doit remplir une seule fonction, l’expliquer par des exemples, encadrer les entrées, renvoyer une réponse courte et préciser le risque associé à l’opération : lecture, écriture ou action sensible. Je traite les outils comme des produits de la plateforme, avec un responsable, des tests, des versions et une procédure de retrait. J’en prépare quelques-uns, je vérifie que l’agent sait s’en servir et j’élargis progressivement le choix. Proposer cinquante outils dès le premier jour puis reprocher au modèle de se tromper une fois sur deux, c’est souvent se tromper de diagnostic.*
>
> *— Yoann*

## Pour aller plus loin

- [Qu’est-ce qu’un agent IA ?](/fr/concepts/what-is-an-agent-really)
- [Le protocole MCP (Model Context Protocol)](/fr/concepts/mcp-model-context-protocol)
- [Architectures de systèmes d’agents IA](/fr/concepts/agentic-ai-architecture-patterns)
- [Garde-fous déterministes pour les agents IA](/fr/concepts/deterministic-guardrails)

## Références

- Anthropic — Documentation d’utilisation de l’outil
- OpenAI — Guide d’appel des fonctions
- Spécification MCP
