---
title: "Capture des changements de données (CDC)"
slug: "cdc-change-data-capture"
cluster: "data-engineering"
depth: "core"
definition: "La capture des changements de données (CDC) enregistre les ajouts, modifications et suppressions pour les transmettre à d’autres systèmes."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## Définition

CDC lit le journal des transactions d’une base de données source (Postgres WAL, MySQL binlog, SQL Server CT) et émet un flux contenant chaque ligne qui a été modifiée. Chaque événement comprend le type d’opération (insertion / mise à jour / suppression), les valeurs avant et après modification, un horodatage, ainsi qu’un identifiant de transaction. Les systèmes en amont de ce flux en prennent connaissance et restent ainsi en parfaite synchronisation avec la source.

Cela diffère fondamentalement du traitement par lots. Une tâche nocturne qui sélectionne tous les éléments modifiés depuis la veille manque les suppressions, peut double compter les mises à jour, et exerce une pression sur la base de données source. CDC lit le journal d’audit que la base de données écrit déjà, ce qui en fait une solution à la fois plus précise et moins gourmande en ressources.

## Pourquoi c’est important

Trois problèmes que CDC résout réellement.

**Délai de réplication.** Si un tableau de bord financier est mis à jour une fois par jour, les données peuvent avoir jusqu’à 24 heures de retard. La capture des changements (CDC) ramène ce délai à quelques secondes. Pour détecter une fraude, ajuster les stocks ou gérer les approvisionnements, ces quelques secondes peuvent faire toute la différence.

Pression sur la base de données source : l’extraction nocturne sur une base OLTP très sollicitée représente une charge supplémentaire pour le système en production. CDC lit les journaux d’audit sans avoir à scanner les tables, tâche que la base de données effectue déjà pour assurer la récupération en cas de panne.

Historique des modifications fiable : sans CDC, une ligne mise à jour trois fois en une journée apparaît comme n’ayant subi qu’une seule mise à jour au moment de l’extraction. Avec CDC, vous conservez les trois mises à jour. Cela est essentiel pour les audits, les analyses de régression et les exigences réglementaires.

## Fonctionnement

Un connecteur CDC s’abonne au flux de réplication de la base de données source — que ce soit les slots de réplication logique de Postgres, les binlogs de MySQL, les tables CDC de SQL Server, ou un équivalent géré. Ce connecteur analyse chaque événement, le normalise dans un format commun (généralement l’enveloppe Debezium), puis l’écrit sur une plateforme de traitement en continu (Kafka, Kinesis, Pub/Sub) ou directement dans la destination.

Les utilisateurs finaux lisent le flux de données et y appliquent les modifications. Le schéma le plus simple consiste en une opération d’insertion ou de mise à jour directe dans l’entrepôt de données, c’est-à-dire en une reproduction fidèle des données sources. D’autres approches plus sophistiquées incluent l’utilisation de l’event-sourcing pour enregistrer chaque modification (en conservant ainsi chaque version d’une ligne), la création de schémas SCD de type 2 à partir de ce flux de modifications, ou encore le développement de vues matérialisées en temps réel au sein de l’entrepôt de données.

Les deux principaux défis sont les captures initiales (il est nécessaire de copier les données existantes une fois avant que le flux ne prenne le relais) et l’évolution du schéma (lorsque la source ajoute une colonne, le flux doit être capable de la gérer sans rencontrer de problèmes).

## Comparatif des solutions

| Outil | Idéal pour | Force | Faiblesse |
|---|---|---|---|
| **Debezium** (logiciel libre) | Hébergement propre, plus grande fidélité des données | La plus vaste bibliothèque de connecteurs, éprouvée en conditions réelles, gratuite | Vous devez gérer Kafka Connect ; processus non trivial |
| **Fivetran** | Réplication SaaS sans intervention manuelle | Prêt à l’emploi en une heure, couverture étendue des sources y compris les solutions SaaS | Le coût, basé sur le nombre de lignes actives par mois, augmente rapidement avec le volume |
| **Airbyte** | ELT open-source avec CDC, pour des projets de taille moyenne | Approche open-source généreuse, interface utilisateur conviviale, bibliothèque de connecteurs en expansion | La fiabilité du CDC est historiquement inférieure à celle de Debezium et Fivetran |
| **Estuary Flow** | ELT axé sur le streaming avec CDC | Streaming véritable, exécution exactement une fois, faible latence | Produit plus récent, écosystème plus restreint |
| **Snowflake Openflow / Snowpipe Streaming** | Ingestion centrée sur Snowflake, basée sur le principe du push | Intégré nativement à Snowflake, pas de moteur d’orchestration distinct | Utilisable uniquement avec Snowflake |
| **AWS DMS** | Réplication centrée sur AWS | Coût faible, intégration avec les cibles AWS | Gestion opérationnelle rudimentaire, évolution des schémas complexe |

**Debezium** représente l’option la plus performante sur le plan technique, ainsi que la moins chère à grande échelle, à condition d disposer des capacités techniques nécessaires pour gérer Kafka Connect. La plupart des solutions gérées (Confluent Connect, Red Hat Streams, AWS MSK Connect) reposent en réalité sur Debezium en sous-couche.

**Fivetran** représente la solution idéale lorsque la vitesse d’obtention des résultats est plus importante que le coût par ligne. Une équipe de trois personnes capables d’installer des solutions CDC pour quinze sources en un trimestre y parviendra grâce à Fivetran. Le coût devient alors un véritable sujet de discussion dès que le volume de données atteint 100 M de lignes par mois.

**Airbyte** occupe une position intermédiaire entre ces deux solutions. Il est auto-hébergable et présente un coût inférieur à celui de Fivetran à grande échelle, mais il a historiquement été moins fiable en ce qui concerne les transferts en temps réel de données. Ses performances se sont considérablement améliorées, cependant je continue de le vérifier pour chaque source.

**Estuary Flow** représente le nouvel entrant le plus intéressant du marché. Il s’agit d’un véritable modèle de traitement en continu, offrant une sémantique « exactement une fois » ainsi qu’une faible latence. C’est le choix idéal pour les équipes ayant des exigences en temps réel strictes et qui n’utilisent pas déjà Kafka.

## Mon point de vue

> *La première année, je privilégie Fivetran pour que l’équipe puisse se concentrer sur la modélisation. Je passe à Debezium lorsque les économies couvrent le temps d’un ingénieur. Sur mes projets, ce seuil se situait souvent autour de 50 millions de lignes actives par mois pour une seule source. Pour une latence inférieure à la seconde avec un traitement exactement une fois, j’envisage Estuary ou Debezium sur Kafka avec une exploitation rigoureuse. Un connecteur qui convient à une application SaaS peut coûter beaucoup trop cher sur une base Postgres de 500 millions de lignes. Je refais donc le calcul pour chaque source.*
>
> *— Yoann*

## Pour aller plus loin

- [Lambda, Kappa ou traitement unifié des flux ?](/fr/concepts/lambda-vs-kappa-vs-unified-streaming)
- [Qualité et observabilité des données](/fr/concepts/data-quality-observability)
- [Les dimensions à évolution lente](/fr/concepts/slowly-changing-dimensions)
- [Les composantes d’une plateforme de données moderne](/fr/concepts/modern-data-stack)

## Références

- Documentation Debezium
- Catalogue des connecteurs Fivetran
- Architecture Estuary Flow
