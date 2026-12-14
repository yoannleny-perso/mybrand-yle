---
title: "Consignes ou architecture, où intervenir ?"
slug: "prompt-engineering-vs-architecture"
cluster: "agentic-ai"
depth: "intermediate"
definition: "Une consigne guide la réponse du modèle. L’architecture détermine les informations qu’il reçoit et les actions qu’il peut entreprendre."
readingTime: "7 min"
lastReviewed: "2026-Q2"
---

## Définition

L’ingénierie des consignes consiste à faire en sorte qu’un modèle produise les résultats souhaités en structurant les entrées : messages système, définition du rôle, exemples, spécifications de format, ainsi que des outils visant à guider le processus de réflexion du modèle.

L’architecture correspond au système qui entoure le modèle : outils, mémoire, mécanismes de récupération des données, garde-fous, procédures d’évaluation et systèmes d’orchestration. Ce sont les choix effectués avant même que toute consigne ne soit rédigée qui déterminent la structure du système dans lequel ces consignes seront exécutées.

Les deux sont essentiels. En 2023, on pensait généralement que la qualité de la consigne constituait le goulot d’étranglement. En 2026, on a compris que c’était plutôt l’architecture qui joue ce rôle. Une consigne de qualité placée dans une architecture médiocre entraîne un système défaillant, tandis qu’une consigne fonctionnelle intégrée à une architecture solide permet d’obtenir un système fiable.

## Pourquoi c’est important

La plupart des équipes avec lesquelles je travaille ont investi excessivement dans les consignes et insuffisamment dans l’architecture globale. L’équipe dispose de 50 variantes de consignes soigneusement ajustées gérées en versionnement. En revanche, ils n’ont qu’une définition d’outil peu précise, aucun outil de ré-évaluation des résultats, aucune limite de mémoire par utilisateur, aucun système d’évaluation, ainsi qu’un seul tableau de bord d’observabilité.

Au-delà d’un certain seuil, le retour marginal lié aux itérations de consigne est faible. En revanche, le retour marginal des investissements en matière d’architecture — des outils améliorés, des systèmes de récupération plus performants, une mémoire optimisée, ainsi que des méthodes d’évaluation plus fiables — est important et durable.

La version stratégique consiste à faire en sorte que les améliorations architecturales survivent aux mises à jour des modèles. Les consignes, en revanche, ne le font pas toujours. Une équipe qui a reconstruit son système en s’appuyant sur des astuces liées aux consignes spécifiques à chaque modèle doit le refaire à chaque nouvelle version du modèle. Une équipe qui a investi dans des outils robustes, des systèmes de récupération d’informations et des méthodes d’évaluation peut, quant à elle, remplacer les modèles avec relativement peu de perturbations.

## Fonctionnement

Les tâches pour lesquelles les consignes sont particulièrement efficaces :
- Définir le rôle et la posture du modèle
- Spécifier le format de sortie (schéma JSON, champs structurés, modèles de citation)
- Fournir des exemples contextuels pour répondre à des exigences de style ou de formatisation précises
- Mettre en place des structures de type « chain-of-thought » pour les tâches nécessitant un raisonnement approfondi

Les tâches que les consignes ne peuvent pas accomplir efficacement :
- Compenser l’absence d’outils adaptés (le modèle peut décrire une action sans pour autant la mettre en œuvre)
- Compenser une récupération insuffisante des données (aucune consigne ne permet de retrouver des éléments qui n’ont pas été mis en évidence)
- Compenser un manque de mémoire (l’agent oublie chaque exécution)
- Assurer la sécurité face à des entrées adversariales (les consignes ont un caractère consultatif ; les garde-fous assurent plutôt le respect des règles)
- Obtenir un comportement fiable à grande échelle (les consignes présentent de la variabilité ; l’architecture, quant à elle, définit des limites claires)

Les choix architecturaux qui s’additionnent :

**Conception des outils.** Des outils spécifiques, compacts et bien documentés améliorent considérablement chaque consigne qui les utilise.

**Qualité de la récupération des données.** Un contenu mieux classé et mieux segmenté permet à chaque consigne qui l’utilise d’être plus courte et plus précise.

**Entrée/sortie structurée.** Les schémas JSON, les transferts de données typez entre les agents, ainsi que les sorties validées permettent de réduire la variance de manière plus fiable que les consignes au niveau du prompt.

**Outil d’évaluation.** Une méthode reproductible pour mesurer si les modifications améliorent ou détériorent la qualité — sans lui, l’itération des consignes n’est qu’une affaire de feeling.

## Mon point de vue

> *Je commence par l’architecture, puis je travaille les consignes. J’ai vu plusieurs équipes consacrer cinq fois plus d’efforts aux consignes qu’aux outils, à la recherche et aux évaluations. Leurs systèmes étaient fragiles, difficiles à diagnostiquer et régressaient à chaque mise à jour du modèle. Quand la liste des exceptions prend deux pages, je cherche ce que je peux confier au code. Les systèmes les plus fiables que je rencontre ont souvent des consignes très ordinaires et une infrastructure particulièrement soignée.*
>
> *— Yoann*

## Pour aller plus loin

- [Architectures de systèmes d’agents IA](/fr/concepts/agentic-ai-architecture-patterns)
- [Utilisation d’outils et appels de fonctions](/fr/concepts/tool-use-function-calling)
- [Exploiter des agents IA en production](/fr/concepts/production-patterns-agentic-systems)
- [Évaluer les agents IA](/fr/concepts/agent-evaluation-frameworks)

## Références

- Anthropic — Guide d’ingénierie des consignes
- OpenAI — Bonnes pratiques en matière d’ingénierie des consignes
- *The Prompt Report* — academic survey of prompting techniques
