---
title: "Bases vectorielles et choix des représentations"
slug: "vector-stores-embedding-strategy"
cluster: "agentic-ai"
depth: "core"
definition: "Une base vectorielle retrouve les éléments dont les représentations numériques sont proches. Le modèle, le découpage des documents et les filtres influencent les résultats."
readingTime: "9 min"
lastReviewed: "2026-Q2"
---

## Définition

Un stockage vectoriel contient des représentations numériques à haute dimension de texte, d’images ou d’autres contenus, ainsi que des métadonnées. Il permet une recherche par les voisins les plus proches de manière efficace : étant donné un vecteur de requête, il restitue les K vecteurs stockés les plus proches. C’est le socle des systèmes de génération augmentée par la recherche, de la recherche sémantique, des systèmes de recommandation, ainsi que de toute application ayant besoin de trouver rapidement du contenu « similaire ».

La stratégie de représentation vectorielle concerne des questions plus larges : quel modèle de représentation vectorielle choisir, quelle approche de segmentation des données utiliser, quelles métadonnées intégrer, comment gérer la recherche hybride (base sur des représentations vectorielles + mots-clés), ainsi que comment optimiser l’ingestion et la mise à jour des données. Le stockage vectoriel n’est qu’une composante de cette stratégie ; c’est l’ensemble de la stratégie qui compte.

## Pourquoi c’est important

Le choix du stockage de représentation vectorielle suscite une attention disproportionnée dans les présentations des fournisseurs, mais beaucoup moins dans les analyses architecturales concrètes. À presque toutes les échelles, ce type de stockage relève largement du domaine des produits standardisés : Pinecone, Qdrant, Weaviate, pgvector et OpenSearch conviennent tous aux cas d’usage rencontrés par la plupart des équipes. Ce qui fait la différence n’est rarement le stockage lui-même, mais plutôt la stratégie de représentation vectorielle ainsi que le pipeline de recherche qui l’accompagne.

Qu’est-ce qui détermine réellement la qualité de la récupération des données ? Le modèle de représentation vectorielle (une variance 10 fois supérieure entre les modèles pour du contenu spécifique à un domaine), la stratégie de segmentation en blocs (une variance 5 fois plus élevée pour les documents structurés), l’utilisation du réclassement (une amélioration de la qualité de 2 à 3 fois par rapport à la simple recherche vectorielle), ainsi que l’emploi d’une méthode de récupération hybride (qui fait souvent la différence entre une solution « suffisamment bonne » et une solution de niveau professionnel).

## Fonctionnement

Les éléments les plus importants, dans un ordre approximatif selon leur impact sur la qualité.

**Modèle de représentation vectorielle.** Le modèle transforme un contenu en vecteur. Le domaine compte : un modèle généraliste entraîné sur le Web risque d’être moins performant sur des textes juridiques, médicaux ou sur du code. Testez-le sur des contenus proches des vôtres. Un vecteur plus long ne donne pas toujours de meilleurs résultats. Si le corpus est multilingue, un modèle adapté à plusieurs langues vaut l’investissement.

**Stratégie de segmentation en chunks.** Comment les documents sont divisés en chunks avant la création de leur représentation vectorielle. La segmentation naïve à taille fixe ignore la structure des documents. Des stratégies plus efficaces consistent à procéder à la segmentation aux frontières sémantiques (paragraphes, sections, phrases), à conserver les métadonnées hiérarchiques (titre → section → paragraphe), à utiliser des fenêtres superposées afin de préserver le contexte, ainsi qu’à envisager une segmentation parent-enfant où de petits chunks font référence à un contexte plus large.

**Metadata.** Chaque morceau de données contient des métadonnées : document source, section, date, auteur, droits d’accès. Ces métadonnées peuvent être filtrées au moment de la requête. C’est souvent ce qui fait la différence entre obtenir le bon morceau de données et un morceau similaire mais incorrect — par exemple, « la version de cette politique postérieure à janvier 2026, et non la version plus ancienne ».

**Recherche hybride.** Associez la similarité vectorielle à la recherche BM25 ou à la recherche par mots-clés. La recherche vectorielle naïve échoue sur les requêtes à correspondance exacte (noms de produits, codes d’erreur, ID), que la méthode BM25 parvient à traiter avec précision. La fusion des scores (RRF, somme pondérée) permet de combiner ces deux approches. Les systèmes RAG de niveau production utilisent presque toujours une méthode hybride.

**Réclassement.** Après la récupération initiale, un réclasseur à base de codeur croisé réordonne les résultats les plus pertinents en fonction de leur réelle pertinence par rapport à la requête. Cela augmente la latence, mais réduit considérablement le nombre d’erreurs. Cohere Rerank, Voyage Rerank et BGE-reranker sont les solutions les plus couramment utilisées.

**Mise à jour et réindexation.** Les documents évoluent constamment. Il est nécessaire de régénérer les représentations vectorielles lorsque le contenu change ou que le modèle de représentation vectorielle est mis à jour. En concevant le système dès le départ pour permettre des mises à jour incrémentales, on évite des opérations de réindexation coûteuses par la suite.

## Comparatif des solutions

| Stockeur de vecteurs | Idéal pour | Notes |
|---|---|---|
| **Pinecone** | Une simplicité gérée et un haut débit par seconde | Solution mature, ergonomie excellente, mais à un prix élevé |
| **Qdrant** | Hébergement auto-géré, performances élevées | Logiciel open source, rapide, avec un écosystème en pleine croissance |
| **Weaviate** | Hébergement auto-géré avec des modules intégrés | Logiciel open source, permettant des recherches hybrides de manière native |
| **pgvector** | Les entreprises utilisant déjà Postgres | Très facile à mettre en œuvre ; il s’adapte mieux que ce à quoi on s’attend |
| **OpenSearch / Elasticsearch** | Recherches hybrides à grande échelle | Testés dans des conditions réelles, combinant recherche vectorielle et sémantique dans un même système |
| **Vespa** | Recherches complexes à l’échelle maximale | Origine chez Yahoo / Vespa.ai, mais nécessite des compétences avancées pour son exploitation |
| **Chroma** | Prototypage, scénarios intégrés | Facile à démarrer, mais moins mature pour un usage en production |
| **MongoDB Atlas Vector Search / Cosmos DB** | Solutions natives aux bases de données | Si vous utilisez déjà ces outils, l’intégration devient cruciale |

| Modèle d’embedding | Force |
|---|---|
| **OpenAI text-embedding-3-large** | Par défaut très performant et à grande échelle |
| **Voyage AI embed-3** | Souvent le plus performant dans les benchmarks indépendants |
| **Cohere Embed v3** | Forte compatibilité multilingue |
| **BGE-M3 (weights ouverts)** | La meilleure option avec des weights ouverts |
| **Sentence Transformers (open)** | Variantes spécialisées pour de nombreux domaines |

**Pour la plupart des équipes disposant de moins de 10 millions de représentations vectorielles**, **pgvector** sur Postgres constitue la solution idéale. Son utilisation est extrêmement simple, ses performances sont satisfaisantes, et il n’est pas nécessaire d’acquérir de nouveaux systèmes ou d’allouer des fonds supplémentaires. Le conseil de ne pas acheter de base de données vectorielle pour les phases initiales du RAG s’avère généralement judicieux.

**Pour les systèmes en production comptant plus de 10 millions de représentations vectorielles ou présentant des exigences importantes en termes de QPS**, optez pour **Pinecone** afin d’obtenir une gestion simplifiée, ou pour **Qdrant** si vous préférez une solution auto-hébergée offrant la meilleure relation performance/coût.

**Pour une recherche hybride à grande échelle**, optez pour **OpenSearch** ou **Vespa** lorsque vous avez besoin à la fois de recherche vectorielle et de recherche de texte complet au sein d’un même système.

En ce qui concerne les représentations vectorielles, **Voyage AI** est devenu mon choix privilégié pour les nouveaux projets lorsque son coût reste acceptable. **OpenAI text-embedding-3-large** représente quant à lui la solution la plus fiable pour les environnements institutionnels. Enfin, **BGE-M3** s’impose pour les cas de mise en œuvre propre ou dans des contextes réglementés.

## Mon point de vue

> *Je mesure la pertinence de la recherche avant de passer des semaines à comparer Pinecone, Qdrant et Weaviate. En dessous de 10 millions de fragments, je commence généralement par pgvector. Je travaille le découpage et le choix du modèle de représentation vectorielle, puis j’ajoute la recherche hybride et le reclassement. Je teste le tout sur des questions réelles. Je ne reviens sur le stockage que si le volume ou le nombre de requêtes par seconde le justifie. Le meilleur progrès que j’ai observé sur un RAG d’entreprise venait du découpage sémantique, des vecteurs de Voyage et du reclassement par Cohere. Nous avions gardé la même base.*
>
> *— Yoann*

## Pour aller plus loin

- [Génération augmentée par la recherche (RAG)](/fr/concepts/rag-retrieval-augmented-generation)
- [La mémoire des agents IA](/fr/concepts/memory-in-agents)
- [Ajustement fin, RAG ou appel d’outil ?](/fr/concepts/fine-tuning-vs-rag-vs-tool-use)
- [Exploiter des agents IA en production](/fr/concepts/production-patterns-agentic-systems)

## Références

- Le classement du MTEB (Massive Text Embedding Benchmark)
- La documentation de Pinecone, Qdrant et Weaviate
- La documentation relative au ré-échelonnement des résultats de Cohere et Voyage AI
