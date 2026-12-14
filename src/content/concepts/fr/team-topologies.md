---
title: "Organisation des équipes de données et d’IA"
slug: "team-topologies"
cluster: "data-engineering"
depth: "intermediate"
definition: "L’organisation des équipes précise qui construit l’infrastructure commune, qui répond des produits de données et comment les spécialistes rendent les équipes autonomes."
readingTime: "9 min"
lastReviewed: "2026-Q2"
---

## Définition

La topologie d’équipe correspond à la manière dont les collaborateurs sont organisés pour mener à bien le travail. Le cadre des « Team Topologies » (Skelton & Pais) définit quatre types d’équipes — alignées sur un flux de travail, basées sur une plateforme, facilitatrices, ou composées de sous-systèmes complexes — ainsi que les modes d’interaction entre eux.

Dans le domaine des données et de l’IA, la question qui se pose est la suivante : qui est propriétaire de la plateforme, qui est propriétaire des produits, qui est propriétaire des systèmes d’agents IA, et comment ces différents acteurs collaborent-ils ? Une topologie inadaptée entraîne des goulots d’étranglement, une duplication des tâches, ainsi qu’une équipe chargée des données avec qui personne ne souhaite travailler. Une topologie adaptée, en revanche, permet d’obtenir des synergies.

## Pourquoi c’est important

Les dirigeants chargés des données sont recrutés ou licenciés en fonction des résultats obtenus. Ces résultats sont produits par des équipes. La structure de l’équipe détermine quel type de résultats est possible.

Une équipe entièrement centralisée composée de dix personnes au service d’une entreprise de 500 employés constituera un goulot d’étranglement, quel que soit le niveau de compétence de ses membres. Un modèle entièrement décentralisé, sans équipe dédiée à la plateforme, entraînera une qualité inégale ainsi que des infrastructures redondantes. Le modèle à structure en hub-and-spoke, comprenant des ingénieurs en analyse intégrée et une petite équipe chargée de la plateforme, est celui qui permet une croissance adaptée aux besoins de la plupart des organisations comptant entre 200 et 5 000 employés.

L’IA agentique bouleverse à nouveau les règles du jeu. Les systèmes d’agents IA englobent à la fois les données, l’apprentissage automatique et l’ingénierie logicielle. Une organisation axée exclusivement sur les données ne peut pas les mettre en production. Une organisation spécialisée uniquement dans l’apprentissage automatique ne dispose pas des données nécessaires. Les équipes qui parviennent à déployer des systèmes d’agents IA en production disposent généralement d’une petite équipe interdisciplinaire dotée d’une responsabilité clairement définie.

## Fonctionnement

Quatre topologies courantes, chacune adaptée à une étape et à une échelle différentes.

**Équipe chargée des données centralisée (étapes 0–2) :**
Une seule équipe — composée d’analystes, d’ingénieurs et d’un responsable — sert l’ensemble de l’entreprise. Elle est adaptée aux structures de moins de 100 employés. Son effectif dépasse 200 membres lorsque les files d’attente s’allongent excessivement.

**Modèle hub-and-spoke (étapes 2–3) :**
L’équipe chargée de la plateforme centrale gère l’infrastructure (entrepôt de données, outil d’orchestration, outil de BI, mécanismes de gouvernance). Les ingénieurs en analyse intégrée font partie des équipes par domaine (Ventes, Finance, Produit) et sont responsables des produits de données propres à leur domaine. L’équipe centrale s’occupe des normes, tandis que les ingénieurs intégrés se chargent de la livraison. Il s’agit de la topologie la plus courante pour les organisations comptant entre 200 et 2 000 collaborateurs.

**Responsabilité par domaine dans un data mesh (étapes 3–4) :**
Les domaines prennent en charge l’intégralité de leur produit de données, des pipelines aux exigences de qualité. L’équipe de la plateforme centrale se concentre alors uniquement sur l’infrastructure, la gouvernance et les normes. Cette approche ne fonctionne que si les équipes de domaine disposent d’une véritable capacité d’ingénierie ainsi que du soutien de dirigeants. Cette organisation demande un effort initial important, mais elle peut donner d’excellents résultats.

**Équipe agentique (modèle overlay) :**
Petite équipe composée d’un chef de projet technique, d’un ingénieur en apprentissage automatique, d’un ingénieur en analyse de données, d’un chef de produit et d’un expert métier. Elle fonctionne en quelque sorte en dehors de la topologie habituelle, étant responsable de l’ensemble d’un système agentique donné du début à la fin. C’est le modèle idéal pour l’IA agentique en environnement de production : les compétences des membres transcendent les frontières disciplinaires.

L’équipe chargée de la plateforme devient indispensable dès que le nombre d’employés dépasse 50 personnes. Elle est responsable de l’entrepôt de données, de l’orchestrateur, des normes propres aux projets dbt, du catalogue, de l’observabilité, des politiques de gouvernance ainsi que du suivi du coût. Sans elle, chaque équipe serait contrainte de réinventer les mêmes fonctionnalités.

## Comparatif des solutions

Il n’y a pas de fournisseur en la matière — les choix relèvent de l’organisation. Les outils d’accompagnement qui permettent à chaque topologie de fonctionner correctement :

| Topologie | Outils d’activation |
|---|---|
| Centralisée | N’importe quel stack moderne |
| Hub-and-spoke | Catalogue (Atlan, Unity), projet dbt partagé, RBAC, couche sémantique |
| Mesh | Catalogue robuste, contrats, gouvernance computationnelle fédérée, Unity Catalog |
| Équipe agente | Stockage vectoriel, framework d’agents (LangGraph, AutoGen), outil d’évaluation, suivi dédié des coûts |

## Mon point de vue

> *Dans une entreprise de 200 à 2 000 personnes, je privilégie une équipe centrale de trois à six spécialistes pour la plateforme, l’infrastructure et les normes. Les ingénieurs en analytique intégrés aux métiers sont responsables des produits de données. Les équipes peuvent ainsi livrer de façon autonome dans un cadre commun. Je n’évolue vers le data mesh que lorsque les métiers ont montré qu’ils pouvaient prendre en charge l’ingénierie, avec en général un ingénieur expérimenté et le soutien explicite de la direction. Pour les agents IA, je constitue de petites équipes pluridisciplinaires qui gèrent leur moteur d’exécution, leurs évaluations et leur feuille de route. Une organisation ne prend forme que dans le travail quotidien.*
>
> *— Yoann*

## Pour aller plus loin

- [Le data mesh et la responsabilité par domaine](/fr/concepts/data-mesh)
- [Les données comme produit](/fr/concepts/data-as-a-product)
- [Les niveaux de maturité DataOps](/fr/concepts/dataops-maturity)
- [Orchestrer plusieurs agents IA](/fr/concepts/multi-agent-orchestration)

## Références

- *Team Topologies* — Skelton & Pais
- Retrospectives de modèles Spotify
- Études de cas d’organisation des données chez DPG Media
