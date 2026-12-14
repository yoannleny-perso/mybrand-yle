---
title: "Les données comme produit"
slug: "data-as-a-product"
cluster: "data-engineering"
depth: "intermediate"
definition: "Un produit de données répond aux besoins d’un public précis. Une équipe le maintient, fixe des engagements de service et l’améliore à partir des retours des utilisateurs."
readingTime: "7 min"
lastReviewed: "2026-Q2"
---

## Définition

Gérer les données comme un produit, c’est adopter une organisation qui traite chaque actif de données — qu’il s’agisse d’une table, d’un indicateur, d’un ensemble de données ou d’un modèle — comme un produit disposant d’un propriétaire, d’un utilisateur défini, d’un contrat, d’un SLA, d’un plan d’action ainsi que d’un mécanisme de retour d’information.

On passe d’une logique où « nous déployons des pipelines » à une logique où « nous déployons des produits ». Un produit possède un nom, une version, de la documentation, un moyen de signaler les bugs, ainsi que quelqu’un dont la mission est d’en améliorer la qualité. Un pipeline n’est qu’un moyen pour atteindre un objectif. Un produit, lui, a un objectif en soi.

Cette expression provient du concept de data mesh, mais cette pratique n’est pas liée à sa structure en réseau. Les équipes centralisées peuvent — et doivent — adopter une mentalité orientée produit, sans pour autant s’engager dans une décentralisation complète des domaines.

## Pourquoi c’est important

Trois modes de défaillance que le modèle de produit permet de résoudre.

Les tables sans responsable : dans toute plateforme de données âgée de plus de trois ans, on trouve des tables dont personne n’est responsable, des tableaux de bord que personne n’entretient, ainsi que des indicateurs dont la définition reste gravée dans l’esprit de quelqu’un qui a quitté l’entreprise il y a deux ans. Le modèle de gestion du produit définit les responsabilités avant même que l’actif en question ne voie le jour.

La dépendance à l’équipe chargée des données : lorsque chaque utilisateur sollicite constamment l’équipe chargée des données, celle-ci devient un goulot d’étranglement et la qualité des données en pâtit. Les produits qui disposent de documentation, d’exemples et de garanties de qualité permettent aux utilisateurs de travailler en autonomie.

Orientation stratégique : sans une approche axée sur le produit, l’équipe chargée des données construit ce que la personne la plus insistante a demandé la semaine dernière. Avec une telle approche, on dispose d’une feuille de route, d’une hiérarchisation des priorités, ainsi que de la capacité de répondre « pas pour le moment » en s’appuyant sur des arguments solides.

## Fonctionnement

Un produit de données comprend au minimum les éléments suivants :
- Un nom et un responsable désigné
- Un contrat définissant le schéma, les spécifications sémantiques, les SLA et le niveau de fraîcheur des données
- De la documentation, y compris des exemples concrets
- Un utilisateur ou un groupe d’utilisateurs cibles bien définis
- Des vérifications de qualité mises en œuvre lors de l’intégration continue
- Un mécanisme permettant aux utilisateurs de signaler les problèmes rencontrés

Les défis les plus difficiles relèvent du domaine organisationnel. Qui en est le responsable ? Un analyste de domaine, un ingénieur en analyse de données ou un chef de produit ? Comment le travail est-il priorisé ? Grâce aux objectifs et indicateurs clés trimestriels, aux retours des utilisateurs ou à un plan stratégique ? Qui prend en charge les coûts ? L’équipe chargée de la production, l’équipe qui utilise les résultats, ou la plateforme centrale ?

Les équipes qui y parviennent disposent généralement d’une petite équipe dédiée à la plateforme, chargée de gérer l’infrastructure et les normes, ainsi que d’ingénieurs en analyse intégrée au sein des équipes métier, responsables des produits. Une centralisation excessive entraîne souvent des dynamiques propres au service client, tandis qu’une décentralisation totale conduit à des efforts redondants et à une qualité inégale.

## Comparatif des solutions

Il n’existe pas de fournisseur de *produit de données* : cette pratique concerne plutôt divers outils.

| Capacité | Outils |
|---|---|
| Catalogage et découverte | Atlan, Alation, Secoda, DataHub, Unity Catalog |
| Application des contrats | dbt model contracts, Schema Registry, Gable |
| Qualité | dbt tests + Elementary, Monte Carlo, Soda |
| Documentation | dbt docs, Atlan, Notion, solution personnalisée |
| Retours des utilisateurs | Canaux Slack, files JIRA, annotations Atlan |

Aujourd’hui, le catalogue constitue ce qui se rapproche le plus d’un « hub de produits ». **Atlan** et **Unity Catalog** sont les deux solutions que je vois le plus fréquemment servir de point d’entrée : Atlan lorsque vous souhaitez une expérience polyplateforme soignée, et Unity Catalog lorsque vous êtes engagé avec Databricks et souhaitez un seul cadre de gouvernance.

## Mon point de vue

> *J’ai vu des équipes centralisées obtenir d’excellents résultats en gérant les données comme des produits. Elles publiaient un catalogue, nommaient des responsables et définissaient des contrats et des engagements de service, sans les coûts de coordination d’une décentralisation complète. Le data mesh est une organisation possible parmi d’autres. Je commence par trois ou quatre produits de référence et je leur donne tout ce qu’exige un vrai produit. Une fois la méthode éprouvée, je l’étends à la plateforme. Vouloir transformer 200 tables en 200 produits dès le premier jour compromet une bonne idée.*
>
> *— Yoann*

## Pour aller plus loin

- [Le data mesh et la responsabilité par domaine](/fr/concepts/data-mesh)
- [Les contrats de données](/fr/concepts/data-contracts)
- [Les niveaux de maturité DataOps](/fr/concepts/dataops-maturity)
- [Organisation des équipes de données et d’IA](/fr/concepts/team-topologies)

## Références

- Zhamak Dehghani — *Data Mesh*
- Atlan blog — guides pratiques pour les produits de données
- Aperçu du produit Unity Catalog
