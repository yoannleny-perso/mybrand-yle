---
title: "Lambda, Kappa ou traitement unifié des flux ?"
slug: "lambda-vs-kappa-vs-unified-streaming"
cluster: "data-architecture"
depth: "advanced"
definition: "Ces trois architectures se distinguent par la manière de partager le code entre flux et historique et de retraiter les événements passés."
readingTime: 8
lastReviewed: "2026-03-15"
---

## Définition

L’**architecture Lambda** (Nathan Marz, 2011) repose sur deux pipelines parallèles : une *couche de traitement par lots* visant à assurer une précision historique, et une *couche de traitement en continu* permettant d’obtenir des données à faible latence. Les *utilisateurs* interrogent une *couche de service* qui fusionne les résultats issus des deux types de traitement. L’**architecture Kappa** (Jay Kreps, 2014) considère que cette approche introduit une complexité inutile : il suffit d’exécuter toutes les opérations sous forme de flux continu et de reconstituer l’historique uniquement lorsque c’est nécessaire. Le modèle de **traitement en continu unifié** (l’approche dominante en 2026) fait appel à un seul moteur capable de gérer à la fois le traitement par lots et le traitement en continu, grâce au même code et aux mêmes règles sémantiques.

## Pourquoi c’est important

Ce choix détermine la quantité de code que vous devrez maintenir en double, le niveau de complexité opérationnelle à gérer, ainsi que le degré de confiance avec lequel vous pourrez répondre à la question : *« Le tableau de bord est-il correct en ce moment ? »*

Lambda représentait une solution pragmatique, à une époque où les outils de traitement par lots et ceux de traitement en continu n’avaient absolument rien en commun. Kappa, quant à lui, était un pari audacieux : celui que se fier uniquement au traitement en continu suffirait. Le traitement en continu unifié est ce qui se produit lorsque les moteurs de traitement (Flink, Spark Structured Streaming, Beam) considèrent enfin le traitement par lots comme un cas particulier du traitement en continu — ce qui est désormais le cas.

## Fonctionnement

**Lambda :**
- La couche de traitement par lots (Spark, MapReduce par le passé) recalcule les vues à partir de zéro toutes les N heures.
- La couche de traitement en continu (Storm, Spark Streaming) maintient des vues en temps réel.
- La couche de diffusion fusionne ces données ; les requêtes gèrent les deux types de vues.
- *Coût* : deux bases de code pour une même logique.

**Kappa :**
- Un moteur de traitement en continu (Kafka + un processeur de flux).
- Rejouement des données issues des journaux pour rétablir l’état du système.
- *Coût* : il est nécessaire de conserver suffisamment de journaux afin de permettre ce rejouement ; le débogage des systèmes basés uniquement sur le traitement en continu est plus complexe.

**Traitement en continu unifié :**
- Un seul moteur, une seule base de code. Le traitement par lots représente en réalité un flux limité.
- Apache Beam, Apache Flink, Spark Structured Streaming.
- *Coût* : la maturité de ces moteurs est encore récente (les modèles utilisés en production datent d’après 2020).

## Comparatif des solutions

| Aspect | Apache Flink | Spark Structured Streaming | Apache Beam (multi-runner) | Materialize / RisingWave |
|---|---|---|---|---|
| **Idéal pour** | Flux en temps réel à faible latence et haute capacité | Traitement en lots mixtes + flux en temps réel sur le même cluster Spark | Code portable entre moteurs | SQL en temps réel sur des vues matérialisées mises à jour de manière incrémentale |
| **Profil de latence** | Inférieur à une seconde | De quelques secondes à quelques minutes | Dépend du runner | Inférieur à une seconde |
| **Gestion de l’état** | Solide (RocksDB, savepoints) | Solide (Delta + Spark) | Dépend du runner | Intégrée |
| **Marqueurs temporels / données en retard** | De premier ordre | Bon | Bon | Modèle différent (incrémental) |
| **Gestion dans le cloud** | Confluent Flink, AWS MSF, Ververica | Databricks, EMR | Google Dataflow | Materialize Cloud, RisingWave Cloud |

**Flink.** Le moteur de traitement en continu open source de référence. Il offre une gestion avancée des états, des marqueurs temporels, ainsi que des garanties d’exécution exactement une seule fois. L’acquisition du groupe Confluent par l’équipe de Flink a fait du Flink géré une option d’entreprise fiable.

**Spark Structured Streaming**. Une solution pratique pour les organisations qui utilisent déjà Spark. La latence est généralement de l’ordre de quelques secondes, et non de quelques millisecondes — ce qui est suffisant pour la plupart des cas d’usage analytiques, mais insuffisant pour des applications véritablement en temps réel.

**Apache Beam.** La solution pour la portabilité. Écrivez une seule fois votre code et exécutez-le sur Dataflow, Flink ou Spark. Très intéressant sur Google Cloud grâce à Dataflow ; son intérêt est moins évident ailleurs.

**Materialize / RisingWave.** Une catégorie distincte — le traitement en continu de SQL via des vues matérialisées mises à jour de manière incrémentale. La solution idéale lorsque le modèle de consommation nécessite un tableau de bord toujours à jour, plutôt qu’un flux d’événements sur lequel réagir.

## Mon point de vue

> *Pour le traitement en continu, je privilégie l’approche unifiée de Flink. Je choisis Spark Structured Streaming si la même plateforme Databricks traite déjà les analyses par lots. Quand je reprends une architecture Lambda, je prévois son remplacement dans le plan de modernisation. Kappa allait dans la bonne direction, mais il a fallu une décennie de plus pour que les outils mûrissent. Les moteurs unifiés permettent enfin de concrétiser cette idée.*
>
> *— Yoann*

---

## Pour aller plus loin

- [Traitement par lots, en continu ou par microlots ?](/fr/concepts/batch-vs-streaming-vs-micro-batch)
- [Idempotence et garantie de traitement unique](/fr/concepts/idempotency-exactly-once)
- [Formats de table ouverts avec Iceberg, Delta et Hudi](/fr/concepts/open-table-formats)
