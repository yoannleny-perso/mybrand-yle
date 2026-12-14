---
title: "Les composantes d’une plateforme décisionnelle"
slug: "modern-bi-stack"
cluster: "bi-analytics"
depth: "core"
definition: "Une plateforme décisionnelle relie les modèles de données, les indicateurs communs et les outils d’analyse et de reporting."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## Définition

La pile moderne de BI permet de séparer les différentes responsabilités. L’entrepôt de données stocke et traite les données. La couche de transformation (dbt, SQLMesh) en modélise la structure. La couche sémantique (Cube, dbt Semantic Layer, Snowflake Semantic Views) définit les indicateurs. Enfin, l’outil de BI les affiche.

Cela contraste avec les plateformes BI monolithiques des années 2000 et 2010 — Cognos, MicroStrategy, Tableau classique, Power BI classique — qui regroupaient le stockage, la modélisation, la sémantique et la visualisation en une seule solution fournie par un seul fournisseur.

Ce démantèlement s’est produit parce que l’entrepôt de données cloud est devenu trop performant. Une fois que Snowflake et BigQuery ont pu gérer à la fois la modélisation et les calculs, les outils de BI qui disposaient de leur propre moteur ont commencé à apparaître comme un fardeau inutile.

## Pourquoi c’est important

La pile décomposée se déploye plus rapidement, est plus facile à gérer et coûte moins cher à modifier. Une équipe disposant de modèles dbt, d’une couche sémantique ainsi que de Looker peut remplacer Looker par Lightdash ou Hex sans avoir à réécrire les indicateurs. Une équipe utilisant Tableau classique, avec une logique intégrée dans des fichiers TWB, ne peut pas le faire.

Un autre changement majeur : la consommation de l’IA. Les systèmes d’agents IA ont besoin d’un outil leur permettant de demander « quel a été le chiffre d’affaires du dernier trimestre » et d’obtenir la même réponse que celle affichée par le tableau de bord. C’est précisément là qu’intervient la couche sémantique. Les architectures qui ne disposent pas de cette couche devront être réorganisées.

## Fonctionnement

Quatre couches, chacune ayant une fonction précise.

**Entrepôt de données / Lakehouse :** Snowflake, BigQuery, Databricks. Ils permettent de stocker des données et d’exécuter des requêtes.

**Transformation :** dbt ou SQLMesh. Ces outils transforment du SQL en tables modélisées au sein de l’entrepôt de données.

**Couche sémantique :** Cube, dbt Semantic Layer, Snowflake Semantic Views. Elle définit une fois pour toutes les indicateurs, les dimensions et les agrégations, puis les expose via SQL, REST, GraphQL ou MDX.

**BI / consommation :** Looker, Power BI, Tableau, Hex, Mode, Lightdash, Metabase, ThoughtSpot, ainsi que les utilisateurs d’IA — des agents et des interfaces de chat.

La couche sémantique constitue le pilier fondamental. Sans elle, chaque outil de BI met en œuvre sa propre définition du « client actif », les indicateurs deviennent instables, et les utilisateurs d’IA reçoivent des données différentes selon la source. Avec elle, les définitions sont centralisées en un seul endroit, permettant ainsi aux utilisateurs – qu’ils soient humains ou des systèmes automatisés – d’obtenir des réponses cohérentes.

## Comparatif des solutions

| Outil BI | Idéal pour | Forces | Faiblesses |
|---|---|---|---|
| **Looker** | Les entreprises, la gouvernance, les solutions intégrées | LookML, une gouvernance avancée, des récits intégrés puissants | Coût par utilisateur, temps de mise à jour plus lent |
| **Power BI** | Les organisations axées sur Microsoft | Intégration étroite avec Microsoft 365, faible coût dans les forfaits Office | Meilleur lorsqu’on a investi pleinement dans Fabric |
| **Tableau** | L’analyse exploratoire axée sur la visualisation | Des visualisations de premier ordre | Moins moderne en termes de narration sémantique et de gouvernance |
| **Hex** | Les équipes de données, une interface qui combine notebook et tableau de bord | Python + SQL + visualisation en un seul endroit, fonctionnalités d’IA puissantes | Moins adapté à une utilisation large au sein de l’entreprise |
| **Mode** | Les analystes utilisant SQL + tableaux de bord | Un flux de travail axé sur SQL, déploiement rapide | Acquis par ThoughtSpot, son avenir reste à observer |
| **Lightdash** | Outil BI open source natif de dbt | Open source, sémantique native de dbt, faible coût | Écosystème plus restreint |
| **Metabase** | Utilisation autonome, large adoption, faible coût | Open source, facile à utiliser pour les utilisateurs non techniques | Limité à l’échelle de l’entreprise |
| **ThoughtSpot** | L’analyse pilotée par la recherche | Interface de recherche, cas d’usage intégrés | Niche ; fonctionne le mieux avec une couche sémantique propre |

**Looker** reste la solution idéale pour les entreprises ayant des exigences strictes en matière de gouvernance, en particulier lorsque LookML est déjà en place et que les cas d’usage d’analyse intégrée revêtent de l’importance.

**Power BI** constitue la solution idéale lorsque l’organisation est déjà fortement intégrée à Microsoft 365 : le coût global ainsi que les capacités d’intégration en font généralement un choix avantageux. Fabric renforce encore davantage cet avantage si vous recherchez une solution tout-en-un.

**Hex et Mode** constituent la solution idéale lorsque l’**équipe chargée des données** est l’**utilisateur** principal, et que l’utilisation de Python, SQL et d’outils de visualisation au sein d’un même flux de travail s’avère plus productive que celle d’outils BI traditionnels.

**Lightdash et Metabase** constituent les solutions idéales lorsque le budget est un facteur déterminant ou lorsque vous privilégiez des solutions open source. Lightdash est particulièrement adapté aux équipes utilisant dbt qui ne souhaitent pas se soumettre aux tarifs de Looker.

## Mon point de vue

> *Pour une nouvelle plateforme, j’utilise généralement dbt pour la modélisation, Cube pour la couche sémantique si les fonctions de dbt ne suffisent pas, Lightdash ou Power BI pour la restitution et Hex pour les analyses de l’équipe. Je garde Looker lorsque l’analyse intégrée au produit est importante ou que LookML est déjà bien implanté. La décision structurante concerne la couche sémantique. Si les définitions y résident, on peut changer d’outil de BI. Si elles vivent dans les rapports, changer d’outil implique de reconstruire les calculs.*
>
> *— Yoann*

## Pour aller plus loin

- [La couche sémantique](/fr/concepts/semantic-layer)
- [Concevoir un tableau de bord](/fr/concepts/dashboard-design-principles)
- [L’analyse de données en libre-service](/fr/concepts/self-service-analytics)
- [Analyse intégrée ou outil dédié ?](/fr/concepts/embedded-vs-standalone-analytics)

## Références

- Référence LookML de Looker
- Documentation sur les modèles sémantiques de Power BI
- Aperçu du produit Cube
