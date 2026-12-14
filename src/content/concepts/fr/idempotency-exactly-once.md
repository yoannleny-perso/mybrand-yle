---
title: "Idempotence et garantie de traitement unique"
slug: "idempotency-exactly-once"
cluster: "data-engineering"
depth: "intermediate"
definition: "L’idempotence permet de répéter une opération sans en multiplier les effets. Le traitement « exactement une fois » garantit que chaque événement compte une seule fois dans un périmètre défini."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## Définition

Idempotence : l’exécution deux fois de la même opération produit le même résultat que son exécution une seule fois. Relancer le pipeline d’hier ne double pas le nombre de lignes. Rejouer les événements de la dernière heure ne crée pas de commandes dupliquées.

Uniquement une fois : chaque événement d’entrée se reflète dans l’état de sortie final exactement une seule fois, quelles que soient les tentatives de réessai, les échecs partiels ou les redémarrages du système. Cela n’est possible en pratique que grâce à une collaboration entre la source, le moteur de traitement et le récepteur — et même dans ce cas, avec certaines réserves.

Ces deux propriétés constituent des éléments fondamentaux pour tout pipeline qui gère des fonds, des stocks, ou tout autre élément pour lequel un double comptage peut avoir des conséquences graves.

## Pourquoi c’est important

La plupart des pires incidents liés aux données que j’ai pu observer découlent d’une violation de l’hypothèse d’idempotence. Un pipeline tente à nouveau son exécution après un problème réseau et insère deux fois les mêmes 50 000 lignes. Un utilisateur chargé du traitement en continu est redémarré et retraite une heure d’événements, ce qui entraîne un double comptage des achats. De plus, un job de remise à jour s’exécute en même temps que le système en production, ce qui provoque des erreurs dans les résultats obtenus.

Le véritable coût n’est rarement lié à un chiffre erroné — il réside plutôt dans le suivi des opérations. Lorsque vous comptez à deux reprises les revenus dans un tableau publié, vous devez identifier chaque utilisateur, corriger chaque rapport, et expliquer à la direction comment ce chiffre a changé. Une conception idempotente élimine complètement ce type d’incident.

## Fonctionnement

L’idempotence dans les pipelines de traitement par lots concerne les écritures déterministes :

- **Écrasez plutôt que d’ajouter.** Une agrégation quotidienne doit écraser la partition de la veille, et non s’y ajouter. La matérialisation `incremental` de dbt, grâce à une clé unique, gère ce cas ; les inserts en SQL brut ne le font souvent pas.
- **Utilisez des clés naturelles pour les opérations upsert.** Préférez l’instruction `MERGE` basée sur une clé métier unique. Évitez absolument d’utiliser une position de ligne ou une clé surrogate générée au moment de l’insertion.
- **Fixez précisément la fenêtre temporelle.** Un pipeline doit accepter un paramètre de fenêtre explicite et traiter exclusivement cette fenêtre. Le calcul de « hier » à partir de `current_date()` à l’exécution n’est pas idempotent lors de réexécutions à des moments différents.

Assurer un traitement exact une seule fois dans un système de traitement en continu est plus complexe. La combinaison Kafka + Flink y parvient grâce à :

- **Gestion des transactions du producteur.** Le producteur écrit les événements et confirme les offsets de manière atomique.
- **Gestion des offsets de l’utilisateur.** L’utilisateur ne confirme les offsets qu’après un traitement réussi, de manière atomique avec l’écriture des résultats.
- **Gestion des transactions du sink.** Le sink prend en charge les confirmations en deux phases (Iceberg, Delta, JDBC avec XA).

Lorsque l’un de ces trois éléments fait défaut, on se retrouve dans un domaine à exécution au moins une fois. Une exécution au moins une fois associée à des utilisateurs idempotents permet d’obtenir une exécution effectivement une fois, ce qui est précisément ce que la plupart des systèmes en production parviennent à réaliser.

## Comparatif des solutions

| Schéma | Mise en œuvre | Remarques |
|---|---|---|
| **Batch upsert (entrepôt)** | dbt incremental + unique_key | Valeur par défaut pour l’analyse de données |
| **Micro-batch idempotent (lakehouse)** | Spark Structured Streaming + Delta MERGE | Fiable lorsqu’il est correctement configuré |
| **Streaming exactement une fois** | Kafka + Flink + puits de données Iceberg/Delta | Vraie exécution exactement une fois avec un commit en deux phases |
| **Consommateur d’événements effectivement une fois** | Livraison au moins une fois + table de déduplication | La méthode la plus pragmatique ; fonctionne sans coopération de la source |
| **Idempotence pilotée par la source** | CDC avec LSN monotonique/ID de transaction | Exige que la source expose un ordre de traitement |

**Flink + Kafka + Iceberg** constitue l’ensemble le plus fiable permettant d’assurer un traitement exact une seule fois à l’heure actuelle. La configuration n’est pas simple, mais les garanties offertes sont réelles.

**Un traitement effectif une seule fois via la déduplication** est le modèle le plus courant en environnement de production. Vous acceptez une livraison au moins une fois, vous écrivez les événements dotés d’une ID unique dans une table ou une fenêtre de déduplication, et vous ignorez les retransmissions. Moins élégant, mais plus universellement applicable.

## Mon point de vue

> *J’exige l’idempotence dès qu’un pipeline traite des montants, modifie la situation d’un client ou alimente un indicateur du conseil d’administration. Par lots, j’utilise des modèles incrémentaux dbt avec une clé unique et une fenêtre temporelle explicite. En continu, j’obtiens généralement un effet unique par déduplication. Je réserve les garanties transactionnelles de bout en bout, avec Flink et une destination Iceberg, aux cas où la latence et la réglementation le justifient. Utiliser Kafka ne suffit pas à garantir un traitement unique si les systèmes en aval ne valident pas leurs écritures dans une transaction.*
>
> *— Yoann*

## Pour aller plus loin

- [Lambda, Kappa ou traitement unifié des flux ?](/fr/concepts/lambda-vs-kappa-vs-unified-streaming)
- [Évolution des schémas et rétrocompatibilité](/fr/concepts/schema-evolution-backwards-compat)
- [Capture des changements de données (CDC)](/fr/concepts/cdc-change-data-capture)
- [Formats de table ouverts avec Iceberg, Delta et Hudi](/fr/concepts/open-table-formats)

## Références

- Documentation d’Apache Flink sur le traitement exact une seule fois
- Document technique sur les transactions Kafka
- *Designing Data-Intensive Applications* — Martin Kleppmann
