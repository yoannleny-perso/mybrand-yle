---
title: "Traitement par lots, en continu ou par microlots ?"
slug: "batch-vs-streaming-vs-micro-batch"
cluster: "data-engineering"
depth: "core"
definition: "Le délai acceptable pour prendre une décision aide à choisir entre un traitement en continu, par microlots ou par lots planifiés."
readingTime: "7 min"
lastReviewed: "2026-Q2"
---

## Définition

Le traitement par lots consiste à lire un ensemble défini de données — les événements d’hier, les commandes de la dernière heure — afin d’obtenir un résultat. Il s’exécute selon un calendrier prédéfini. Une méthode simple, facile à comprendre et peu coûteuse.

Le traitement en continu permet de lire un flux illimité et continu d’événements, en mettant à jour l’état du système à chaque nouvelle arrivée. La latence est exprimée en secondes ou en millisecondes. La complexité, quant à elle, se mesure en fonction de la gravité des incidents survenant à 3 heures du matin.

Le micro-traitement par lots représente une solution équilibrée et pratique. Il s’agit de petits lots générés toutes les une ou deux minutes. On y bénéficie des avantages en termes de latence du traitement en continu, tout en conservant la grande simplicité d’exploitation propre au traitement par lots. La plupart des pipelines de « traitement en continu » en environnement de production sont en réalité des micro-traitements par lots.

## Pourquoi c’est important

L’erreur la plus courante consiste à opter pour un traitement en continu pour des raisons erronées : parce que cela semble moderne, parce qu’une démonstration fournie par un fournisseur était impressionnante, ou encore parce que l’exigence était de traiter les données en temps réel, sans que personne ne précise ce que cela signifie réellement.

Un véritable traitement en continu s’avère justifié lorsqu’une latence inférieure à 30 secondes permet d’obtenir des avantages commerciaux mesurables, tels que la détection de la fraude, les enchères en temps réel, les alertes opérationnelles ou encore la personnalisation ciblée. En ce qui concerne l’analyse de données — même pour des analyses rapides — le traitement par lots de petite taille ou à intervalles courts est presque toujours la solution idéale.

La différence de coût est réelle. Un pipeline de traitement en continu coûte 3 à 10 fois plus cher à mettre en œuvre qu’un pipeline de traitement par lots équivalent. Ce coût inclut le temps de travail des ingénieurs, les coûts d’infrastructure ainsi que les dépenses liées aux incidents. Optez pour le traitement en continu uniquement lorsque l’analyse des avantages économiques le justifie, et non avant.

## Fonctionnement

Traitement par lots : l’orchestreur déclenche une tâche ; cette dernière lit les données sources dans une fenêtre de temps donnée, effectue les transformations nécessaires, écrit les résultats, puis se termine. En cas d’échec, la prochaine exécution reprend à l’endroit où l’exécution précédente s’est arrêtée ou reprend l’analyse de toute la fenêtre de temps.

Traitement en continu : il s’agit d’un processus qui fonctionne de manière persistante, qui tire les données depuis une file de messages ou un flux de modifications, conserve l’état en mémoire ou dans un stockage d’état (RocksDB, Flink State, Kafka Streams), traite chaque événement, puis transmet les résultats vers les composants suivants. En cas de panne, il est nécessaire de se rétablir à partir d’un point de contrôle et de retraiter les données depuis le dernier point de sauvegarde.

Micro-batch : un moteur de traitement en continu qui regroupe internement de petits ensembles de données — c’est le mode par défaut de Spark Structured Streaming ainsi que de Snowpipe Streaming. Du point de vue de l’utilisateur, son fonctionnement semble celui d’un traitement en continu. En réalité, il présente davantage de similitudes avec le traitement par lots.

## Comparatif des solutions

| Moteur | Mode | Idéal pour | Notes |
|---|---|---|---|
| **Apache Flink** | Flux réel | Le flux à état complexe, avec une latence inférieure à une seconde | Norme d’or en matière d’exploitation ; courbe d’apprentissage assez raide |
| **Spark Structured Streaming** | Micro-lot (un mode continu existe, mais il est rarement utilisé) | Les équipes déjà utilisant Databricks ou Spark | Nom qui évoque le streaming, mais fonctionnement en micro-lot en pratique |
| **Kafka Streams** | Flux réel | Les équipes utilisant Java/Scala, pour un flux à état léger | Il s’agit d’une bibliothèque et non d’une plateforme ; il est déployé avec l’application |
| **Apache Beam** (Dataflow sur GCP) | Les deux | Un modèle de programmation unifié pour les lots et les flux | Très performant sur GCP ; moins répandu ailleurs |
| **Snowpipe Streaming** | Micro-lot | L’ingestion centrée sur Snowflake | Utilisable uniquement avec Snowflake |
| **dbt + lot planifié** | Lot | La plupart des tâches d’analyse | Solution par défaut pour les transformations dans les entrepôts de données |

**Flink** constitue la solution idéale pour les charges de travail de traitement en continu réelles nécessitant la gestion d’état et des délais de réponse inférieurs à une seconde. Les services gérés Flink de Confluent, AWS Managed Flink et Ververica permettent tous d’assurer son fonctionnement optimal.

**Spark Structured Streaming** constitue la solution idéale pour les équipes déjà utilisant Databricks. Le qualifier de traitement en continu est un euphémisme : il s’agit en réalité d’un micro-traitement par lots exceptionnel. Pour la plupart des cas d’usage analytiques, cela suffit amplement.

**Le traitement en continu Snowpipe** constitue la solution idéale lorsque Snowflake sert de destination et que l’objectif est une ingestion à faible latence, et non un traitement avancé des flux de données.

## Mon point de vue

> *Je privilégie les lots pour l’analyse et les microlots pour l’ingestion quand les données doivent rester fraîches. Je réserve le traitement en continu aux besoins métier documentés qui exigent moins de 30 secondes de latence. Bien souvent, « en temps réel » signifie simplement « à jour à 8 h ». Quand le besoin est avéré, je pars de Flink ou de Spark Structured Streaming si l’entreprise utilise déjà Databricks. Les pipelines qui durent sont ceux dont la complexité reste proportionnée au besoin.*
>
> *— Yoann*

## Pour aller plus loin

- [Lambda, Kappa ou traitement unifié des flux ?](/fr/concepts/lambda-vs-kappa-vs-unified-streaming)
- [Capture des changements de données (CDC)](/fr/concepts/cdc-change-data-capture)
- [Idempotence et garantie de traitement unique](/fr/concepts/idempotency-exactly-once)
- [Maîtriser les coûts d’une plateforme de données](/fr/concepts/cost-optimization)

## Références

- Documentation d’Apache Flink
- Guide Spark Structured Streaming
- Aperçu du traitement en continu Snowpipe
