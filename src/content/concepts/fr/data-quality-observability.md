---
title: "Qualité et observabilité des données"
slug: "data-quality-observability"
cluster: "data-engineering"
depth: "core"
definition: "Les tests de qualité vérifient des règles connues. L’observabilité permet de détecter des changements inattendus et d’en retrouver la cause."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## Définition

La qualité des données correspond à la discipline visant à détecter les données défectueuses : des valeurs nulles là où elles ne devraient pas exister, des doublons, des écarts par rapport au schéma initial, des distributions qui semblent soudainement anormales, ou encore des violations liées à la fraîcheur des données. L’observabilité représente une approche plus large : il s’agit de connaître en tout temps l’état de votre plateforme de données, y compris les pipelines qui ont été exécutés, les résultats qu’ils ont produits, les utilisateurs qui les consultent, ainsi que l’existence éventuelle de comportements anormaux.

Ces deux pratiques se sont rapprochées. Une solution moderne de gestion de la qualité des données permet d’effectuer des vérifications planifiées (par exemple, cette colonne ne doit jamais être nulle), une détection d’anomalies (le nombre de lignes est généralement de 1 M ± 5 %, alors qu’aujourd’hui il n’est que de 200 K), ainsi que d’assurer une traçabilité des données (afin de savoir, en cas de problème, quels éléments en dépendent).

## Pourquoi c’est important

Les problèmes de qualité des données sont presque toujours détectés par l’utilisateur, et non par le producteur. Un directeur financier constate qu’un chiffre figurant dans le diaporama ne correspond pas à celui indiqué dans l’e-mail envoyé la veille. Le véritable problème n’est pas le chiffre erroné lui-même, mais plutôt le déficit de confiance qui en résulte.

Une véritable couche d’observabilité modifie les acteurs qui détectent les problèmes et le moment où ceux-ci sont identifiés. Les producteurs repèrent les anomalies avant les utilisateurs. Les pipelines échouent de manière visible, et non de façon silencieuse. Cela permet à l’entreprise d’avoir une idée claire de la fraîcheur des données, ce qui lui permet de planifier ses actions en conséquence.

En toute honnêteté, la plupart des programmes de qualité des données échouent non pas parce que les outils sont insuffisants, mais parce que personne ne s’occupe des alertes générées. Un tableau de bord Monte Carlo rempli d’indicateurs rouges que personne ne consulte est pire que l’absence totale de tableau de bord.

## Fonctionnement

Trois niveaux, grosso modo en fonction du niveau d’investissement.

Les assertions : des règles explicites — la colonne X est unique, la colonne Y n’est jamais nulle, et la table Z contient toujours entre 100 K et 500 K de lignes par jour. dbt tests, Great Expectations, Soda et Elementary permettent tous d’exprimer ce type de règles. Ce sont des solutions économiques et rapides, capables de détecter les anomalies évidentes.

Détection des anomalies : méthode statistique ou basée sur l’IA pour repérer les changements — un nombre de lignes en hausse anormale, des taux de valeurs nulles inhabituels, ou encore un décalage dans la distribution numérique. Monte Carlo, Bigeye et Anomalo se spécialisent dans ce domaine. Elles permettent de détecter ce que les mécanismes de vérification classiques ne peuvent pas identifier, mais au prix de faux positifs qui nécessitent une analyse approfondie.

Traçabilité des données et analyse de l’impact : lorsqu’une table en amont est endommagée, le système indique précisément quels tableaux de bord, modèles et utilisateurs en aval sont affectés. Cela permet de passer d’une approche basée sur des recherches approfondies à une méthode de tri efficace en cas d’incident.

La version mature intègre ces trois éléments : des rotations de gardiennage ainsi qu’un processus d’escalade bien défini. La technologie n’est pas le facteur limitant. C’est le mode de fonctionnement qui l’est.

## Comparatif des solutions

| Outil | Idéal pour | Force | Faiblesse |
|---|---|---|---|
| **dbt tests + Elementary** | Les équipes axées sur dbt, faible coût | Natif de dbt, gratuit pour les assertions ; Elementary ajoute une détection d’anomalies | Limité à ce que dbt peut détecter |
| **Great Expectations** | Les équipes utilisant beaucoup Python, assertions personnalisées | Logiciel open source, très expressif, s’intègre à la plupart des outils | Gestion opérationnelle complexe, interface utilisateur limitée |
| **Soda** | Assertions multi-source avec une configuration basée sur du code | Géré par YAML, compatible avec plusieurs sources, adapté aux équipes de gouvernance | Détection d’anomalies moins basée sur l’IA |
| **Monte Carlo** | Observabilité d’entreprise, couverture étendue | Détection d’anomalies par apprentissage automatique, suivi des traitements, workflow pour les incidents | Prix élevés, peut générer beaucoup de bruit sans ajustements |
| **Bigeye** | Observabilité axée sur les anomalies | Forte capacité de détection d’anomalies, bonne interface utilisateur | Écosystème plus restreint que celui de Monte Carlo |
| **Anomalo** | Approche par apprentissage automatique centrée sur Snowflake / Databricks | Détection sophistiquée, faible taux de faux positifs | Axé principalement sur Snowflake/Databricks |

**dbt tests + Elementary** est le point de départ que je propose à chaque équipe. Gratuit, natif, il permet de détecter 70 % des problèmes. Si vous n’avez pas encore atteint ce niveau de base, aucun outil premium ne pourra vous aider.

**Monte Carlo** représente l’option la plus répandue dans les grandes entreprises et constitue le choix de référence pour les organisations disposant de plus de 50 tables critiques gérées par des pipelines intersources. Il est justifié d’en assumer le coût lorsque celui d’un incident non détecté dépasse le montant annuel du licenciement — ce qui est le cas pour la plupart des entreprises valant plus de 1 milliard de dollars.

**Anomalo** est ma première recommandation lorsque les données sont principalement stockées dans Snowflake ou Databricks et que l’équipe privilégie un faible taux de faux positifs à une plus grande portée.

**Soda** convient parfaitement aux organisations axées sur la gouvernance qui souhaitent des assertions sous forme de code, avec un soutien de premier ordre pour plusieurs sources — en particulier dans les secteurs réglementés.

## Mon point de vue

> *Je commence par les tests dbt et Elementary. Je vérifie la fraîcheur de chaque table mise à disposition des utilisateurs, je fixe un niveau de service pour chaque ressource critique et j’organise les astreintes. Surtout, je publie le nom de la personne qui prendra en charge les incidents et les corrections pour chaque table critique. Acheter Monte Carlo avant d’avoir réparti ces responsabilités, c’est payer plus cher pour voir les mêmes alertes rouges. Une fois l’organisation en place, un outil spécialisé peut faire gagner beaucoup de temps.*
>
> *— Yoann*

## Pour aller plus loin

- [Les contrats de données](/fr/concepts/data-contracts)
- [Les niveaux de maturité DataOps](/fr/concepts/dataops-maturity)
- [Les données comme produit](/fr/concepts/data-as-a-product)
- [Détection des anomalies et prévision](/fr/concepts/anomaly-detection-forecasting)

## Références

- Documentation Monte Carlo
- Open source de base
- Documentation Great Expectations
