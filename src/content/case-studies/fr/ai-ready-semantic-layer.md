---
title: "Une couche sémantique pour l’IA"
slug: "ai-ready-semantic-layer"
client: "Quatre systèmes d’IA interrogent désormais un référentiel commun de 47 indicateurs. La direction financière et les équipes métier en ont validé les définitions."
sector: "Entreprise de taille intermédiaire"
yearStart: 2024
yearEnd: 2024
metrics:
  - {"value": "0", "label": "écart de définition en production"}
  - {"value": "47", "label": "indicateurs harmonisés"}
  - {"value": "4", "label": "systèmes d’IA connectés"}
relatedConcepts:
  - "semantic-layer"
  - "executive-metric-design"
  - "data-contracts"
  - "tool-use-function-calling"
---

## Le problème

Pendant trois semaines, l’assistant IA interne a connu un franc succès. Puis le directeur financier a remarqué que le taux de résiliation annoncé par l’assistant différait de celui présenté au conseil d’administration. L’assistant avait choisi une interprétation plausible d’une question ambiguë. Dans quatre tables, il avait trouvé trois définitions du même taux.

Le premier réflexe a été de revoir la consigne. Mais comment demander au modèle d’appliquer une définition que l’entreprise n’avait jamais arrêtée avec assez de précision ?

## L’architecture

Nous avons conçu une couche sémantique que les machines puissent interroger directement et que les équipes puissent aussi consulter.

Pour chacun des 47 indicateurs harmonisés, nous avons précisé le nom, le responsable, la formule versionnée dans le code, le niveau de détail et les filtres. Nous avons ajouté un **contrat lisible par les machines**. Il indique les conditions d’utilisation, les axes d’analyse autorisés et des exemples de calculs justes ou erronés. Les modèles de langage passent par des outils qui interrogent cette couche. Le modèle choisit *quel indicateur utiliser*. La définition, elle, est imposée par le contrat.

Quatre systèmes sont passés de l’accès direct aux tables à ce nouveau mode de consultation : l’assistant de reporting, deux copilotes internes et un service qui rédige des synthèses à intervalles réguliers. Chaque modification déclenche plusieurs centaines de questions de test. Nous comparons les réponses aux définitions validées pour détecter les régressions.

## L’organisation du travail

Chaque métier répond de ses indicateurs. La direction financière, par exemple, est responsable des indicateurs financiers. Avant de valider une modification, elle examine les différences avec la version précédente et la liste des tableaux de bord et outils d’IA concernés. Nous gérons cette couche comme une API et appliquons les règles du versionnement sémantique.

## Les résultats

Depuis le lancement, aucun écart de définition n’a été signalé en production. Les modèles sont restés les mêmes. C’est la possibilité de choisir une autre formule qui a disparu. L’assistant a retrouvé ses utilisateurs dans le trimestre qui a suivi la relance. Regagner leur confiance après un seul taux de résiliation erroné a pris plus de temps.

La couche sémantique a aussi trouvé un usage inattendu. Les nouveaux analystes s’en servent pour prendre leurs marques, car c’est le seul endroit où les définitions écrites correspondent exactement aux calculs effectués.

## Ce que je ferais autrement

J’organiserais les ateliers de définition avant d’écrire la première ligne de code et je leur consacrerais deux fois plus de temps. Le vrai chantier consistait à mettre d’accord la finance, les ventes et l’équipe produit sur 47 définitions. La couche sémantique conserve cet accord. Je suivrais aussi les versions des descriptions en langage naturel avec la même rigueur que celles du SQL. Une phrase ambiguë peut induire le modèle en erreur aussi facilement qu’une formule fausse.

## Concepts associés

- [La couche sémantique](/fr/concepts/semantic-layer)
- [Choisir les indicateurs de direction](/fr/concepts/executive-metric-design)
- [Les contrats de données](/fr/concepts/data-contracts)
- [Utilisation d’outils et appels de fonctions](/fr/concepts/tool-use-function-calling)
