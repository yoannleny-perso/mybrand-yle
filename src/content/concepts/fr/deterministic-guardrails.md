---
title: "Garde-fous déterministes pour les agents IA"
slug: "deterministic-guardrails"
cluster: "agentic-ai"
depth: "core"
definition: "Des contrôles inscrits dans le code limitent les actions d’un agent IA, même si le modèle propose de dépasser ses droits."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## Définition

Les garde-fous déterministes représentent les contrôles indépendants des modèles de langage qui limitent les actions qu’un agent peut effectuer. Il s’agit de code, et non de consignes. Ils sont appliqués à chaque entrée et à chaque sortie. Leur fonctionnement est binaire : si un garde-fou ne peut pas être évalué, l’action est bloquée.

La validation des entrées permet de rejeter les schémas de type injection de consigne, tandis que la validation des sorties s’assure que les réponses ne contiennent aucune information personnelle sensible. Des listes d’autorisation restreignent les appels d’outil que peut effectuer un agent en fonction de l’objectif à atteindre. Des plafonds de coût stricts empêchent le lancement de processus ayant déjà engendré un coût supérieur à X dollars. Des filtres de contenu bloquent les contenus offensants, et une validation de schéma a lieu à chaque appel d’outil.

Les garde-fous se distinguent des mécanismes de sécurité basés sur des consignes. Une consigne indiquant « ne pas partager les numéros de sécurité sociale des clients » constitue une contrainte souple. En revanche, une expression régulière permettant d’éliminer des chaînes de caractères ressemblant à des numéros de sécurité sociale des résultats générés représente une contrainte stricte. Les systèmes d’agents IA en environnement de production ont besoin des deux types de contraintes, mais seuls les mécanismes déterministes s’avèrent fiables dans des conditions adverses.

## Pourquoi c’est important

Les modèles peuvent se tromper, être manipulés ou subir des aléas. Les systèmes en production ne peuvent pas compter uniquement sur le modèle pour assurer la sécurité. L’agent peut être influencé par une consigne fournie dans le contenu qu’il a récupéré. Il peut également générer des hallucinations sous forme d’appel d’outil destructeur, accompagné d’arguments qui semblent convaincants. Enfin, il peut épuiser le budget en étant pris dans une boucle infinie.

Chacun de ces modes de défaillance dispose d’une solution déterministe qui ne dépend pas du bon fonctionnement du modèle. Les listes d’autorisation empêchent les appels d’outil inconnus. Les plafonds de budget stoppent les boucles infinies. Les filtres de sortie détectent les secrets divulgués. La sanitisation des entrées atténue les risques d’injection.

En toute honnêteté : tous les systèmes agentiques en production que j’ai audités présentaient au moins un type de mode de défaillance que des garde-fous plus efficaces auraient pu éviter. Ce sont les équipes qui parviennent à déployer des agents fiables qui considèrent les garde-fous comme une infrastructure essentielle, et non comme une solution ajoutée en dernier recours.

## Fonctionnement

Les garde-fous interviennent en quatre points au sein du cycle de l’agent.

**Garde-fous pour les données d’entrée.** Ces mécanismes s’appliquent aux données fournies par les utilisateurs ainsi qu’au contenu récupéré. Ils permettent de bloquer les tentatives d’injection de consignes, les tentatives de contournement des protections, ainsi que les requêtes nocives. Outils utilisés : Lakera Guard, Prompt Armor, NeMo Guardrails, Rebuff, ainsi que des pipelines personnalisés basés sur des expressions régulières ou des classificateurs.

**Garde-fous pour les appels d’outil.** Ces mécanismes s’exécutent avant chaque appel d’outil avant l’exécution réelle. Ils vérifient si l’outil sélectionné par le modèle figure bien dans la liste autorisée pour l’objectif en cours. De plus, ils contrôlent que les arguments fournis respectent le schéma prévu, les plages de valeurs admissibles ainsi que les règles définies. Enfin, ils autorisent ou bloquent explicitement les appels susceptibles d’avoir des conséquences néfastes (envoi d’e-mails, déploiement de code, modification de données en production).

**Mettre en place des garde-fous.** Exécuter ce processus sur chaque sortie de modèle avant qu’elle ne soit renvoyée. Supprimer les données à caractère personnel, masquer les secrets, bloquer les catégories de contenu (violence, conseils illégaux). Vérifier que les citations correspondent au contenu récupéré. Valider la structure de la sortie (schéma JSON pour les données structurées).

**Garde-fous au niveau de l’exécution.** Ces mécanismes s’appliquent à l’ensemble du cycle d’exécution de l’agent : nombre maximal d’itérations, coût maximal, latence maximale. En cas de blocage apparent de l’agent, la procédure est interrompue et un signal d’alerte est envoyé.

Le pattern architectural : les garde-fous constituent un middleware. Ils interviennent entre le modèle et le monde extérieur. Ils assurent une isolation totale en cas de défaillance. De plus, ils enregistrent chaque bloc d’exécution aux fins d’audit et d’optimisation.

## Comparatif des solutions

| Outil | Niveau de contrôle | Usage privilégié |
|---|---|---|
| **Lakera Guard** | Entrées et sorties | Protection en production et détection des tentatives d’injection |
| **NeMo Guardrails** (NVIDIA) | Entrées, sorties et dialogue | Règles déclaratives et programmables en logiciel libre |
| **Prompt Armor / Lasso et outils similaires** | Entrées | Protection spécialisée contre les injections de consignes |
| **Rebuff** | Entrées | Détection des injections en logiciel libre |
| **Pydantic / instructor** | Schéma de sortie | Validation des réponses structurées |
| **Code sur mesure** | Tous les niveaux | Maîtrise complète des règles propres au métier |
| **Modération intégrée d’Anthropic ou d’OpenAI** | Filtres de contenu | Première protection contre les contenus dangereux, à compléter |

**Lakera Guard** représente une solution commerciale. Il offre une détection efficace des injections, un filtrage du contenu ainsi qu’une couche de politiques programmables. De plus, il fournit de bonnes données de telemétrie opérationnelle.

**NeMo Garde-fous** est la solution par défaut open source. Il s’appuie sur des politiques déclaratives et prend en charge les règles de flux de dialogue, tout en s’intégrant à la plupart des fournisseurs de LLM. Cependant, son utilisation exige un investissement plus important que celui des plateformes commerciales.

Le **code personnalisé** est indispensable pour les parties spécifiques à un domaine donné. Aucun fournisseur ne saura que votre outil `delete_customer_data` ne doit en aucun cas être utilisé par un agent dans un contexte commercial. C’est à vous d’écrire cette logique.

Les points d’entrée de modération intégrés aux plateformes fournisseuses (la modération d’OpenAI, les fonctionnalités d’IA constitutionnelle d’Anthropic) constituent une base utile pour le filtrage du contenu nocif, mais ils ne doivent pas être considérés comme une couche de protection complète.

## Mon point de vue

> *Je prévois quatre niveaux de contrôle dans chaque système d’agents : les entrées, les appels d’outils, les sorties et l’exécution dans son ensemble. Le code applique les règles et chaque décision est consignée. Une consigne oriente le modèle. Une liste d’autorisations limite réellement ses actions. Une seule instruction malveillante peut suffire à provoquer une action imprévue si tout repose sur le texte de la consigne. J’exige une autorisation explicite au moment de toute opération sensible, un contrôle des réponses avant leur diffusion et des plafonds stricts de coût et d’itérations. C’est à ces conditions que j’accepte de mettre mon nom sur un système.*
>
> *— Yoann*

## Pour aller plus loin

- [Utilisation d’outils et appels de fonctions](/fr/concepts/tool-use-function-calling)
- [Exploiter des agents IA en production](/fr/concepts/production-patterns-agentic-systems)
- [Cadres de gouvernance de l’IA](/fr/concepts/ai-governance-frameworks)
- [Évaluer les agents IA](/fr/concepts/agent-evaluation-frameworks)

## Références

- La documentation Lakera Guard
- NeMo Guardrails sur GitHub ainsi que ses documents
- OWASP Top 10 pour les applications basées sur des LLM
