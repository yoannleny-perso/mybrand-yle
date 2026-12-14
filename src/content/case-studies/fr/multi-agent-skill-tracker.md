---
title: "Suivi des compétences par des agents IA"
slug: "multi-agent-skill-tracker"
client: "Plusieurs agents IA tiennent à jour les compétences de plus de 40 consultants, proposent des affectations et signalent chaque semaine à la direction les besoins de recrutement."
sector: "Conseil aux entreprises"
yearStart: 2025
yearEnd: 2026
metrics:
  - {"value": "+15 %", "label": "de taux d’affectation aux missions"}
  - {"value": "−22 %", "label": "de temps en intercontrat"}
  - {"value": "3", "label": "régions couvertes"}
relatedConcepts:
  - "multi-agent-orchestration"
  - "agent-evaluation-frameworks"
  - "deterministic-guardrails"
---

## Le problème

Un cabinet de conseil comptait plus de quarante spécialistes expérimentés dans trois régions. Il peinait pourtant à répondre à deux questions simples. Quelles compétences chacun possède-t-il aujourd’hui ? Qui mobiliser pour la prochaine mission ?

Les réponses se trouvaient dans les CV, les bilans de mission, les fichiers de planification et la mémoire de trois responsables régionaux. À peine l’information était-elle consignée qu’elle commençait à dater. Le responsable affectait à la mission la personne qui lui venait à l’esprit. À deux fuseaux horaires de là, un autre consultant restait en intercontrat. Les jours sans mission se voyaient dans les comptes. Les compétences oubliées dans les propositions commerciales et les recrutements décidés sur la foi d’anecdotes passaient plus facilement inaperçus.

## L’architecture

Nous avons réparti le travail entre trois niveaux d’agents et de contrôles aux règles explicites.

Les **agents d’extraction** lisent les documents déjà produits par le cabinet, notamment les synthèses de projet, les notes de bilan et les annexes commerciales. Ils proposent des observations comme « X a piloté une migration dbt pour un distributeur, niveau avancé ». Chaque observation est assortie d’une source et d’un score de confiance. Sans source, elle ne peut pas entrer dans le graphe.

Une **couche de rapprochement** regroupe ces observations dans un graphe de compétences commun. Elle applique des règles déterministes et un référentiel de compétences versionné. En cas de doute sur un rapprochement, une personne le vérifie avant validation.

Deux **agents d’affectation et d’analyse des besoins** interrogent le graphe. Le premier suggère des équipes pour les nouvelles missions et justifie ses choix. Le responsable peut les examiner et les modifier. Le second compare les compétences disponibles aux missions à venir. Chaque semaine, il remet à la direction une synthèse d’une page sur les compétences qui manquent, celles qui sont disponibles en excès et les conséquences pour le recrutement.

Chaque opération est enregistrée, vérifiable et réversible. En cas d’erreur, nous pouvons retrouver l’observation, sa source et la règle qui a conduit à son intégration.

## L’organisation du travail

Pour que le système dure, nous lui avons donné un responsable, un engagement de service et une place à l’ordre du jour de la direction. Celle-ci examine la synthèse chaque semaine. Une fois par mois, chaque responsable régional consacre une vingtaine de minutes à vérifier les données de ses équipes. Cette revue remplace la mise à jour des feuilles de calcul.

## Les résultats

En trois trimestres, le taux d’affectation a augmenté de 15 % et la durée moyenne des intercontrats a diminué de 22 %. L’essentiel du gain vient des missions confiées à des consultants d’autres régions, devenues courantes. La direction est revenue sur deux décisions de recrutement après avoir découvert que les compétences recherchées existaient déjà ailleurs dans le cabinet. Elle a pu se concentrer sur les missions à privilégier.

## Ce que je ferais autrement

Au début, j’ai consacré trop de temps à perfectionner l’extraction et trop peu à faciliter les corrections. Les responsables ont commencé à faire confiance au système quand ils ont vu leurs modifications persister et se répercuter dans les recommandations. J’aurais dû livrer cette fonction le premier mois. Elle n’est arrivée qu’au cinquième. Pouvoir corriger un agent et constater l’effet de la correction fait partie des fonctions essentielles du produit.

## Concepts associés

- [Orchestrer plusieurs agents IA](/fr/concepts/multi-agent-orchestration)
- [Évaluer les agents IA](/fr/concepts/agent-evaluation-frameworks)
- [Garde-fous déterministes pour les agents IA](/fr/concepts/deterministic-guardrails)
