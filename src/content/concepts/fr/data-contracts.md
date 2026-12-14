---
title: "Les contrats de données"
slug: "data-contracts"
cluster: "data-engineering"
depth: "core"
definition: "Un contrat de données précise ce que les producteurs s’engagent à livrer, le sens des champs et les modifications soumises à des contrôles automatiques."
readingTime: "9 min"
lastReviewed: "2026-Q2"
---

## Définition

Un contrat de données est un accord écrit, lisible par les machines, entre l’équipe chargée de produire les données et les équipes qui les utilisent. Il définit le schéma (colonnes, types, valeur par défaut), la sémantique (ce que représente chaque champ et la manière dont il est calculé), les SLA (fraîcheur, exhaustivité, latence), ainsi que les responsabilités (qui est chargé d’intervenir en cas de problème).

Le contrat est géré via un système de contrôle de version. Toute modification apportée au contrat se fait sous forme de demande de fusion, qui est examinée à la fois par le producteur et l’utilisateur. L’application des règles définies dans le contrat a généralement lieu lors de l’intégration continue dans le repository du producteur, et parfois au moment de l’écriture des données dans l’entrepôt de données.

Il ne s’agit pas d’un document de métadonnées. Un dictionnaire des données que personne ne lit est l’opposé d’un contrat. Un contrat est contraignant ; c’est ce qui en fait un contrat.

## Pourquoi c’est important

Trois éléments se dégradent dans les organisations travaillant avec des données en flux rapide.

Tout d’abord, les producteurs déployent une modification de schéma sans en informer les utilisateurs. Une colonne est renommée de `user_id` en `customer_id`, ce qui fait cesser de fonctionner trois tableaux de bord ; l’équipe d’analyse s’en aperçoit mardi matin. Les processus d’intégration continue mis en place par les producteurs permettent de détecter de telles anomalies avant même que la modification ne soit appliquée.

Deuxièmement, la dérive sémantique se produit en silence. Une colonne nommée `revenue` commence à inclure des remboursements au milieu du troisième trimestre, sans que personne ne s’en aperçoive avant la réunion du conseil d’administration. Les contrats permettent de rendre les spécifications sémantiques explicites et soumises à révision.

Troisièmement, la responsabilité devient floue. Lorsqu’un problème survient, le producteur affirme que « c’est le problème de l’équipe d’analyse », tandis que l’équipe d’analyse rétorque qu’« nous nous contentons d’utiliser les données que vous publiez ». Les contrats définissent pourtant la responsabilité avant même qu’un incident ne se produise.

La vérité : les contrats ne sont en réalité que des technologies organisationnelles présentées sous le faux semblant de modèles d’ingénierie des données. Ils fonctionnent lorsque la direction les soutient, mais ils échouent lorsque les équipes les considèrent comme de simples suggestions.

## Fonctionnement

Un contrat est généralement un fichier YAML ou JSON situé dans le répertoire du producteur, parfois généré à partir d’un registre de schémas (Avro, Protobuf, JSON Schema). Il contient le schéma, les spécifications sémantiques, les SLA ainsi que l’identité du responsable.

Dans l’intégration continue, lorsque le producteur modifie une table ou un événement, le processus de build effectue une comparaison différentielle par rapport au contrat précédent. Les modifications disruptives — telles qu’une colonne supprimée, un type restreint ou une nouvelle contrainte imposant une valeur non nulle — entraînent l’échec du build, à moins que cette modification n’ait été explicitement approuvée. Les modifications non disruptives (comme l’ajout d’une nouvelle colonne optionnelle), quant à elles, sont acceptées.

Assurer le respect des règles au moment de l’écriture est plus complexe. Certaines équipes utilisent des registres de schémas associés à des pipelines CDC (Debezium + Schema Registry). D’autres appliquent ces contrôles au niveau de la couche de transformation (le bloc `contract` de dbt, les vérifications au niveau des colonnes de SQLMesh). La solution la plus robuste consiste à valider le schéma au niveau de la source transactionnelle — c’est-à-dire la base de données du producteur — avant même que les données ne quittent ce dernier.

## Comparatif des solutions

Il n’existe pas de fournisseur unique de *contrat de données*. Ce domaine concerne plutôt les bonnes pratiques ainsi que les outils permettant de relier les différents éléments.

| Approche | Idéal pour | Avantages | Inconvénients |
|---|---|---|---|
| **Contrats de modèle dbt** | Les équipes axées sur dbt | Natif, simple, définit des contrats sur les modèles de stockage | Détecte les problèmes en aval de la source — trop tard pour certaines catégories de dysfonctionnements |
| **Registres de schémas (Confluent, Apicurio)** | Les architectures pilotées par des événements (Kafka, Pulsar) | Applique des contrôles au niveau des frontières des événements, difficiles à contourner | Charge opérationnelle supplémentaire, nécessite un engagement culturel de la part des équipes |
| **Gable.ai, Specmesh, DataContract.com** | Les plateformes de contrats pour de nouveaux projets | Conçues spécifiquement, indépendantes du langage de schéma | Catégorie encore jeune, profondeur des intégrations variable |
| **Vérifications personnalisées CI** | Les équipes ayant une forte expertise en ingénierie de plateforme | Contrôle total, s’intègre parfaitement aux outils existants | Exige des investissements importants pour être bien implémentées |
| **Soda / Great Expectations** | Les assertions de qualité en tant que pratique complémentaire | Évoluées, valident les données, pas seulement les schémas | Ce ne sont pas des contrats au sens strict — plus proches de la qualité des données |

Les **contrats de modèle dbt** constituent le point de départ le plus pragmatique pour les équipes axées sur l’entrepôt de données. Ils permettent d’imposer des contraintes de schéma sur les tables destinées aux utilisateurs, grâce à un bloc de configuration par modèle. Bien qu’ils ne résolvent pas les problèmes liés aux contrats du côté du producteur, ils permettent de remédier à un problème réel à moindre coût.

**Les schémas de registre** constituent la solution idéale pour les systèmes pilotés par des événements. Si vous utilisez Kafka ou des solutions similaires à grande échelle, le Confluent Schema Registry (ou ses alternatives open source) est essentiellement indispensable. Le contrat défini par ce schéma est appliqué par le producteur.

Les **plateformes de contrats spécialement conçues** méritent une attention particulière. Il s’agit encore d’une catégorie naissante, mais les meilleures d’entre elles (en particulier Gable) font des progrès réels pour combler le fossé entre les dépôts d’applications et les plateformes de données, en effectuant les vérifications de contrats au sein de l’**intégration continue** du producteur, et non de l’**utilisateur**.

L’**intégration continue personnalisée** convient aux équipes disposant des capacités techniques nécessaires. La plupart ne les possèdent pas.

**Soda et Great Expectations** ne sont pas des outils de contractualisation — ce sont des outils de qualité des données. Ils vérifient que les données respectent les attentes une fois qu’elles sont reçues. Utiles et complémentaires, mais pas des substituts.

## Mon point de vue

> *Pour qu’un contrat serve, la direction doit le soutenir, le producteur doit le conserver dans son dépôt et toute rupture de compatibilité doit bloquer sa compilation. J’ai vu d’excellentes spécifications rester lettre morte faute de ces trois conditions. Je commence souvent avec les contrats dbt sur les données exposées aux utilisateurs. L’effort initial est faible. Si le volume d’événements le justifie, j’ajoute un registre de schémas. Une fois la pratique établie, je remonte jusqu’aux dépôts des producteurs. Imposer des contrats aux équipes applicatives avant qu’elles en voient l’intérêt crée surtout des tensions.*
>
> *— Yoann*

## Pour aller plus loin

- [Les données comme produit](/fr/concepts/data-as-a-product)
- [Qualité et observabilité des données](/fr/concepts/data-quality-observability)
- [Évolution des schémas et rétrocompatibilité](/fr/concepts/schema-evolution-backwards-compat)
- [Le data mesh et la responsabilité par domaine](/fr/concepts/data-mesh)

## Références

- *Data Contracts* — Andrew Jones
- Documentation des contrats de modèle dbt
- Aperçu du Confluent Schema Registry
