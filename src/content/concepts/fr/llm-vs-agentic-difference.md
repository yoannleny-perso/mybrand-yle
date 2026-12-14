---
title: "Modèle de langage ou agent IA ?"
slug: "llm-vs-agentic-difference"
cluster: "agentic-ai"
depth: "core"
definition: "Un modèle de langage génère une réponse. Un agent s’appuie sur un modèle pour choisir une action, en observer le résultat et décider de la suite."
readingTime: "6 min"
lastReviewed: "2026-Q2"
---

## Définition

Un LLM est un modèle qui génère du texte à partir d’un texte d’entrée. Vous envoyez une consigne, et vous obtenez une réponse complète. Il s’agit d’un système sans état, fonctionnant en une seule étape, et ne possédant aucune autonomie.

Un système agentique utilise des LLM comme couche de raisonnement au sein d’un cycle qui permet d’effectuer des actions dans le monde réel. Le modèle décide de la prochaine action à entreprendre, invoque un outil, observe le résultat, puis prend à nouveau une décision. L’état du système est conservé d’une étape à l’autre. Ce système est autonome dans les limites fixées.

Cette distinction est importante, car le marketing des fournisseurs la brouille. « Équipé d’IA » peut désigner n’importe quoi, allant d’une simple appel API de complétion à un système de recherche à plusieurs agents. Les implications architecturales et opérationnelles diffèrent d’ordres de grandeur.

## Pourquoi c’est important

Une application qui exécute des actions nécessite un mode de fonctionnement différent de celui d’une application qui ne fournit qu’une seule réponse.

Les applications basées sur des LLM suivent une structure prévisible : entrée → complétion → sortie. Le budget de latence correspond à un seul appel au modèle. Le coût est égal au nombre de tokens nécessaires pour une seule consigne. Les modes de défaillance sont limités : le modèle produit une réponse incorrecte, et l’utilisateur voit alors une réponse erronée.

Les systèmes d’agents IA sont dotés d’une grande flexibilité. Un seul objectif peut entraîner de 5 à 50 appels de modèles, plusieurs invocations d’outils, des modifications dans des systèmes externes, ainsi qu’un contexte de plus en plus volumineux au fil de l’exécution. La latence s’exprime en minutes, et non en secondes. Le coût par exécution peut varier jusqu’à 100 fois d’un cas à l’autre. Parmi les modes de défaillance, on compte les accomplissements partiels, les boucles infinies, ainsi que des effets secondaires dans les systèmes en production.

Considérer les systèmes d’agents IA comme de simples applications de grands modèles de langage entraîne des catastrophes opérationnelles. Une observabilité différente, une méthode d’évaluation différente, une gestion du coût différente, ainsi que des procédures de récupération en cas de panne différentes : chaque aspect exige une conception réfléchie.

## Fonctionnement

L’application LLM minimale :

```
consigne → modèle → réponse → utilisateur
```

Le système agentique minimal :

```
objectif → [décision → appel d’outil → exécution → observation] (boucle) → état final
```

La boucle est tout. Elle permet d’introduire :

- **Coût variable et latence** par exécution
- **Accumulation d’état** au fil des étapes
- **Effets secondaires** liés à l’exécution des outils
- **Modes de défaillance multi-étapes**
- **Effets cumulatifs des décisions** — chaque décision prise à une étape influence toutes les étapes suivantes

C’est pourquoi les systèmes d’agents IA relèvent d’une question d’architecture, et non d’une question de conception de consignes. La consigne est importante, mais le cycle de traitement l’est encore davantage.

## Quand choisir chaque approche ?

Utilisez un seul appel à un LLM dans les cas suivants :
- Lorsque la tâche est bien définie — résumé, extraction, classification, questions-réponses en une seule étape
- Lorsque la latence est un facteur important et qu’une seule réponse suffit
- Lorsque la prévisibilité du coût est cruciale
- Lorsque le résultat ne nécessite pas d’interaction avec des systèmes externes

Recourrez à un système agentique dans les cas suivants :
- L’itinéraire de la tâche est variable — recherche, dépannage, coordination entre plusieurs systèmes
- La tâche nécessite la collecte de données provenant de multiples sources
- La tâche exige l’exécution de plusieurs actions dans différents systèmes
- La participation humaine est acceptable aux fins de clarification ou d’approbation

Ne les utilisez pas tous les deux — optez plutôt pour un système déterministe — dans les cas suivants :
- La structure de la tâche est entièrement connue et stable
- Le déterminisme et la traçabilité sont des exigences impératives
- Le coût lié à la variabilité des LLM dépasse celui lié à la mise en place d’une version déterministe

## Mon point de vue

> *Quand on me demande un agent, j’essaie d’abord un seul appel au modèle avec une consigne précise. Au besoin, j’ajoute quelques outils. Je ne crée une boucle que si les étapes doivent varier en cours de route. Une erreur de diagnostic se paie dans les deux sens. Un agent exige des évaluations, un suivi, des plafonds de coût et des contrôles sur les outils. Imposer tout cela à une tâche simple gaspille des ressources. À l’inverse, une seule réponse du modèle peut être dangereuse si le travail exige plusieurs vérifications successives. La décision essentielle se prend avant d’écrire le code.*
>
> *— Yoann*

## Pour aller plus loin

- [Qu’est-ce qu’un agent IA ?](/fr/concepts/what-is-an-agent-really)
- [Architectures de systèmes d’agents IA](/fr/concepts/agentic-ai-architecture-patterns)
- [Exploiter des agents IA en production](/fr/concepts/production-patterns-agentic-systems)
- [Maîtriser les coûts et la latence de l’IA](/fr/concepts/cost-latency-budgeting)

## Références

- Anthropic — *Building effective agents* (2024)
- *When should you use agents* — practitioner essays
