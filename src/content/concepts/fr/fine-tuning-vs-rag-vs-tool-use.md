---
title: "Ajustement fin, RAG ou appel d’outil ?"
slug: "fine-tuning-vs-rag-vs-tool-use"
cluster: "agentic-ai"
depth: "core"
definition: "Un modèle peut apprendre à partir d’exemples, retrouver des informations à la demande ou agir à l’aide d’un outil. Le choix dépend de la tâche."
readingTime: "9 min"
lastReviewed: "2026-Q2"
---

## Définition

Trois modèles permettant à un LLM de fonctionner efficacement pour résoudre un problème spécifique. Ils ne sont pas exclusifs les uns des autres — les systèmes en production utilisent souvent des combinaisons — mais chacun s’adapte à un type de problème particulier.

Le **fine-tuning** modifie les poids du modèle à l’aide d’exemples représentant le comportement souhaité. Le modèle apprend ainsi des schémas qu’il ne possédait pas auparavant, que ce soit en termes de style de sortie, de langage de domaine, de conformité de format ou de classification.

**RAG (retrieval-augmented generation)** ajoute du contenu pertinent au contexte du modèle à l’exécution. Le modèle n’a pas appris ce contenu ; il le lit pour chaque requête. Accès aux connaissances, questions-réponses sur des documents, réponses fondées sur des données réelles.

L’**utilisation d’outils** permet au modèle d’effectuer des actions via des appels de fonction structurés. C’est le modèle qui décide de ce qu’il convient de faire, tandis que l’outil s’occupe de l’exécution. Il s’agit notamment de requêtes de base de données, d’appels API, d’opérations sur des fichiers, ainsi que du contrôle des systèmes intermédiaires.

Le choix entre ces deux approches constitue l’une des questions architecturales les plus fréquentes en ingénierie de l’IA, et la réponse est souvent « deux sur trois » — mais savoir quels sont ces deux et dans quelles proportions relève véritablement de la compétence requise.

## Pourquoi c’est important

Un paramètre par défaut inadapté entraîne des modes de défaillance prévisibles.

L’ajustement fin quand l’approche RAG suffirait : l’équipe passe des semaines à créer des données d’entraînement, lance un processus coûteux de formation, pour finalement disposer d’un modèle qui ne connaît que le contenu d’hier. Lorsque les connaissances de base changent, un reconditionnement s’avère nécessaire. Une approche opérationnellement fragile.

Le RAG, lorsqu’il est utilisé pour le fine-tuning, ne fonctionne pas correctement : l’équipe doit récupérer indéfiniment les mêmes instructions, en payant des frais de tokenisation pour du contenu qui aurait dû être intégré directement dans le modèle. La qualité est médiocre, car l’approche de récupération des données est inadaptée.

Utilisation d’outils au lieu de RAG : l’équipe a développé un outil `search_documents` que le modèle utilise pour chaque requête, alors qu’une couche RAG bien conçue aurait permis d’obtenir de meilleurs résultats grâce à une architecture plus simple.

La version stratégique : prendre la bonne décision dès le début permet d’éviter un coût de réimplémentation considérable. La plupart des équipes se tournent par défaut vers l’une des trois approches possibles (souvent celle qu’elles ont essayée en premier) et tentent de forcer les problèmes à s’y adapter.

## Comment choisir ?

L’arbre de décision que j’utilise :

**Le modèle en sait déjà suffisamment ; le problème réside dans le style, le format ou le comportement.**
→ Le **fine-tuning** s’impose lorsque le style doit être cohérent, que le format n’est pas standard, ou que le comportement doit être fiable. Le fine-tuning est particulièrement utile pour garantir que « le JSON soit toujours généré avec cette structure précise », que « les réponses soient toujours formulées de cette manière », ou encore que « les données soient classées dans ces catégories avec cette calibration ».

**Le problème réside dans l’accès à des contenus spécifiques sur lesquels le modèle n’a pas été entraîné.**
→ **RAG**. Documents internes, informations récentes, données propres aux clients, tout ce qui évolue avec le temps. Le modèle s’appuie sur son entraînement pour lire et raisonner ; le contenu, quant à lui, est obtenu par récupération. C’est ici que se situent la plupart des cas d’usage d’IA dans les entreprises.

**Le problème exige d’agir sur le monde réel ou de récupérer des données structurées depuis des systèmes.**
→ **Utilisation d’outils**. Consultations de bases de données, appels API, opérations sur des fichiers : tout ce pour quoi la réponse dépend de l’état actuel d’un système externe. RAG ne convient pas, car la réponse ne se trouve pas dans des documents — elle se trouve dans une ligne de base de données, une réponse API, ou une action qui n’a pas encore eu lieu.

**Le problème réside dans une combinaison des éléments mentionnés ci-dessus.**
→ **Associer ces éléments.** C’est ce que font la plupart des systèmes en production : utiliser des outils pour gérer les actions et les données structurées, RAG pour les connaissances non structurées, ainsi que du fine-tuning pour adapter le ton du modèle et assurer la fiabilité des résultats structurés. Un agent de support client peut faire appel aux trois approches : des outils pour rechercher des tickets, RAG pour consulter la documentation des produits, et du fine-tuning pour définir le ton et la structure des réponses.

## En pratique

En 2026, le *fine-tuning* repose principalement sur des méthodes d’ajustement efficaces en termes de paramètres, basées sur LoRA, plutôt que sur un *fine-tuning* complet. Il suffit de générer entre 100 et 10 000 exemples correspondant à une entrée donnée et à sa sortie souhaitée, d’exécuter l’entraînement (géré par le fournisseur ou en hébergement autonome), afin d’obtenir une variante du modèle. Le coût varie de quelques centaines à plusieurs milliers, en fonction de la taille du modèle. La qualité du modèle dépend presque entièrement de la **qualité des données** : des données de mauvaise qualité entraînent un modèle de qualité inférieure à celle obtenue sans aucun *fine-tuning*.

**RAG** interroge un index à l’exécution, récupère les fragments pertinents, les inclut dans la consigne avec des instructions sur les sources à citer, puis le modèle fournit sa réponse. La qualité dépend bien plus de la phase de récupération des données (fragmentation, représentation vectorielle, réclassement, approches hybrides) que du modèle lui-même. Pour en savoir plus, consultez la section consacrée à RAG.

**Utilisation des outils** permet de mettre à la disposition du modèle des fonctions typées ; le modèle émet alors des appels structurés que l’environnement d’exécution traite, les résultats étant renvoyés dans le contexte du modèle. La qualité dépend de la conception des outils : champ d’application restreint, descriptions précises, entrées contraintes et sorties compactes. Pour en savoir plus, consultez la section consacrée à l’utilisation des outils.

## Comparatif des solutions

| Capacité | Où elle est implémentée |
|---|---|
| **Ajustement fin des API** | Ajustement fin par OpenAI, Anthropic via des partenaires, Cohere, Mistral, et hébergement autonome sur Hugging Face |
| **Infrastructure RAG** | Stockage vectoriel + modèles d’incorporation + frameworks de récupération (LangChain, LlamaIndex, Haystack) |
| **Utilisation d’outils / appel de fonctions** | Fonctionnalité native de toutes les principales API de modèles ; MCP pour des définitions d’outils portables |

L’ajustement fin a perdu en importance à mesure que les modèles de pointe sont devenus de plus en plus capables de suivre des instructions. Les cas où cet ajustement l’emporte sur la consigne associée à RAG se font de plus en plus rares. Il reste cependant pertinent pour : assurer la fiabilité des résultats structurés à grande échelle, imposer un ton ou un style spécifique, effectuer des classifications avec un niveau de confiance calibré, ainsi que pour le raisonnement sectoriel lorsque les exemples fournis dans le contexte ne suffisent pas.

## Mon point de vue

> *J’examine d’abord les outils, puis le RAG, enfin l’ajustement fin du modèle. Dans la plupart des projets, le modèle doit agir sur nos systèmes ou lire nos documents. Les cas qui justifient de modifier son comportement par entraînement sont plus rares que ne le laissent penser les démonstrations. Je commence par soigner les outils et la recherche, puis je mesure ce qui manque. L’ajustement fin répond rarement au problème qui reste. En production, je combine souvent un modèle de pointe, des outils pour les actions et les requêtes structurées, et le RAG pour les documents. Je garde l’ajustement fin pour certaines tâches précises de mise en forme ou de classification.*
>
> *— Yoann*

## Pour aller plus loin

- [Génération augmentée par la recherche (RAG)](/fr/concepts/rag-retrieval-augmented-generation)
- [Utilisation d’outils et appels de fonctions](/fr/concepts/tool-use-function-calling)
- [Bases vectorielles et choix des représentations](/fr/concepts/vector-stores-embedding-strategy)
- [Exploiter des agents IA en production](/fr/concepts/production-patterns-agentic-systems)

## Références

- Guide de fine-tuning d’OpenAI
- Anthropic — quand procéder au fine-tuning (essai)
- *Patterns for Building LLM-based Systems* — Eugene Yan
