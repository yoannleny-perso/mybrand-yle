---
title: "Évolution des schémas et rétrocompatibilité"
slug: "schema-evolution-backwards-compat"
cluster: "data-engineering"
depth: "intermediate"
definition: "La rétrocompatibilité permet de faire évoluer la structure des données sans interrompre les applications qui les utilisent déjà."
readingTime: "7 min"
lastReviewed: "2026-Q2"
---

## Définition

L’évolution du schéma correspond à la gestion des changements. Les tables voient leur nombre de colonnes augmenter, les en-têtes d’événements s’enrichir de nouveaux champs, et les types de données se restreindre ou s’élargir. Un type `string` peut ainsi devenir un type `enum`. Un champ peut également être renommé, ou une table désactivée.

La compatibilité rétrograde signifie que les utilisateurs conçus en fonction du schéma ancien continuent de fonctionner correctement avec le nouveau schéma. La compatibilité forward signifie que les producteurs utilisant le nouveau schéma génèrent des données que les utilisateurs basés sur le schéma ancien peuvent encore lire. Une compatibilité totale, dans les deux sens, constitue la norme d’or pour les systèmes pilotés par des événements.

La partie difficile n’est pas l’ingénierie en soi. C’est plutôt la discipline requise pour considérer les schémas comme des contrats à long terme et les modifier de manière intentionnelle.

## Pourquoi c’est important

La plupart des incidents liés aux données en environnement de production trouvent leur origine dans des modifications de schéma non annoncées : un changement de nom de colonne, un resserrement de type, l’ajout d’un champ obligatoire, etc. Dès que le producteur dépose les données, l’utilisateur ne parvient plus à les traiter, ce qui fait que le tableau de bord passe en mode d’alerte.

L’évolution des schémas représente également un frein à la vitesse de développement. Les équipes qui ne parviennent pas à mettre à jour leurs schémas de manière sécurisée soit livrent leurs fonctionnalités lentement (chaque modification nécessitant une revue approfondie), soit le font de manière imprudente (chaque modification étant sujette au risque de causer des dysfonctionnements ailleurs dans le système). En revanche, les équipes ayant investi dans des pratiques d’évolution adaptées peuvent livrer des mises à jour quotidiennes sans crainte.

Dans les systèmes pilotés par des événements et les plateformes de traitement en continu, l’évolution du schéma est une exigence absolue. Un schéma non aligné au sein d’un sujet Kafka peut non seulement compromettre le fonctionnement d’un tableau de bord, mais aussi paralyser tous les utilisateurs pendant des heures.

## Fonctionnement

La taxonomie de compatibilité est cohérente entre les différents formats et registres.

Changements compatibles avec les versions antérieures — les utilisateurs existants peuvent continuer à lire les nouvelles données :
- Ajout d’un champ optionnel
- Définition d’une valeur par défaut pour un champ existant
- Suppression d’un champ que les utilisateurs n’utilisent pas

Changements compatibles avec les versions antérieures — les nouveaux utilisateurs peuvent lire les données anciennes :
- Suppression d’un champ obligatoire (avec valeur par défaut)
- Ajout d’un champ obligatoire (avec valeur par défaut)

Changements majeurs — nécessitant une coordination :
- Changement de nom d’un champ
- Modification incompatible du type d’un champ
- Suppression d’un champ encore utilisé
- Renforcement des contraintes (de nulifiable à non nulifiable)

Pour Avro / Protobuf / JSON Schema, le registre assure la compatibilité par sujet. Pour les entrepôts de données, les contrats de modèle dbt ainsi que les règles d’évolution du schéma d’Iceberg remplissent une fonction similaire.

Le modèle le plus fiable pour gérer les changements disruptifs est le modèle parallèle : introduire le nouveau champ à côté de l’ancien, migrer les utilisateurs un par un, déprécier l’ancien, puis le supprimer. Bien que plus lent qu’un changement de version brut, il offre une sécurité considérablement supérieure.

## Comparatif des solutions

| Contexte | Outil | Comportement |
|---|---|---|
| **Basé sur des événements (Kafka)** | Confluent Schema Registry, Apicurio | Assure la compatibilité de chaque schéma publié ; les producteurs échouent à enregistrer des schémas incompatibles |
| **Tables Iceberg** | Iceberg native | Ajout de colonnes, suppression de colonnes, renommage de colonnes, tout cela sans réécrire les données ; l’élargissement des types est autorisé |
| **Tables Delta** | Delta native | Ajout de colonnes, élargissement des types ; renommage des colonnes via le mode de mappage de colonnes |
| **Tables Hudi** | Hudi native | Évolution du schéma prise en charge, avec certaines restrictions concernant la suppression de colonnes |
| **Contrats de modèle dbt** | dbt | Valide le contrat lors de la matérialisation ; l’élaboration échoue en cas de modification incompatible |
| **SQLMesh** | SQLMesh | Lignage au niveau des colonnes + environnements virtuels permettent de tester les modifications risquées avant déploiement |

**Iceberg** présente la plus solide capacité d’évolution de son schéma parmi les formats de table ouverts : il prend en charge pleinement l’ajout, la suppression, le renommage ainsi que l’élargissement des types, tout cela sans avoir à réécrire les fichiers de données sous-jacents. C’est l’une des raisons pour lesquelles il est devenu le format par défaut dans les lakehouse.

**Delta** et **Hudi** sont proches, mais présentent des cas limites. Le mode de mappage de colonnes de Delta est nécessaire pour effectuer des renommages ; Hudi, quant à lui, impose certaines restrictions sur certaines combinaisons.

Pour le traitement en continu d’événements, **Confluent Schema Registry** reste la solution par défaut la plus pratique. Apicurio constitue l’alternative open source.

## Mon point de vue

> *Je demande une revue de code pour chaque modification de schéma, une migration en parallèle pour toute rupture de compatibilité et un contrat dans le dépôt du producteur pour chaque schéma exposé. J’ai vu des registres de schémas installés puis contournés parce que personne ne faisait respecter les règles. C’est au moment de la revue qu’il faut vérifier la compatibilité. Pour un lakehouse, je privilégie Iceberg parce que sa gestion de l’évolution des schémas réduit le coût des erreurs.*
>
> *— Yoann*

## Pour aller plus loin

- [Les contrats de données](/fr/concepts/data-contracts)
- [Formats de table ouverts avec Iceberg, Delta et Hudi](/fr/concepts/open-table-formats)
- [Les niveaux de maturité DataOps](/fr/concepts/dataops-maturity)
- [Idempotence et garantie de traitement unique](/fr/concepts/idempotency-exactly-once)

## Références

- Types de compatibilité du Confluent Schema Registry
- Spécification d’évolution des schémas d’Apache Iceberg
- *Designing Data-Intensive Applications* — Martin Kleppmann
