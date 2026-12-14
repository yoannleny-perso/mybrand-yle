---
title: "Arquitecturas de datos en varias regiones"
slug: "multi-region-data-architectures"
cluster: "data-architecture"
depth: "advanced"
definition: "Una arquitectura multirregional define dónde se guardan los datos, qué copias pueden circular y qué ocurre si una región deja de estar disponible."
readingTime: 9
lastReviewed: "2026-03-15"
---

## En qué consiste

Una arquitectura multi-región determina tres aspectos clave: dónde residen físicamente los datos, cómo se comunican las distintas regiones y cómo las herramientas de análisis pueden acceder a ellos. Los factores que influyen en esto suelen ser una combinación de:

- **Residencia de datos** (GDPR, Schrems II, India DPDP, China DSL): los datos personales deben permanecer dentro de una jurisdicción específica.
- **Latencia**: los sistemas operativos que atienden a usuarios en la región APAC no deben realizar consultas a un almacén de datos en EE. UU. para cada solicitud.
- **Resiliencia**: una interrupción regional no debe paralizar las operaciones del negocio.

Lo más complicado es encontrar un equilibrio entre estas limitaciones y la necesidad analítica de tener una visión *a nivel global*, abarcando todas las regiones, para la elaboración de informes.

## Por qué importa

La mayoría de las arquitecturas multi-región terminan enfrentándose a uno de tres modos de fallo:

1. **Arquitectura tipo “hub y spoke” que viola los principios de residencia**: reúne todos los datos regionales en un almacén de datos central en EE. UU. o la UE, incumpliendo así la promesa de mantenerlos en su ubicación original.
2. **Consultas federadas que no son eficaces**: mantienen los datos dentro de la región, pero las consultas interregionales son demasiado lentas como para ser útiles.
3. **Replicación de todos los datos**: copia toda la información a cada región, lo que duplica el coste de almacenamiento y genera serios problemas de consistencia.

Conviene distinguir los datos que deben quedarse en su región, los que pueden compartirse a escala mundial y los que exigen medidas de privacidad específicas. Cada categoría requiere un diseño distinto.

## Cómo funciona

Tres primitivas útiles:

- **Zonas regionales de datos**: cada región cuenta con sus propios niveles de bronce y plata; los datos en bruto y la información de identificación personal nunca salen de la región.
- **Oro protegido por la privacidad**: el nivel global de oro agrupa los datos que ya han sido anonimizados o seudonimizados en su origen.
- **Consulta federada**: en los casos en que se necesita una agregación a nivel de fila, los motores de federación realizan las consultas dentro de la región sin mover los datos.

Un patrón típico:
- Almacenamiento regional en formatos Bronze y Silver en la cuenta de nube local de cada región.
- Resultados protegidos por medidas de privacidad que se replican en una capa global de tipo Gold.
- Consultas federadas (Trino, Snowflake Iceberg, Databricks Lakehouse Federation) para atender las raras necesidades a nivel de fila que involucran varias regiones.
- El catálogo y el linaje de datos son de carácter global, incluso cuando los datos se encuentran en niveles regionales.

## Comparativa de soluciones

| Aspecto | Snowflake | Databricks | BigQuery | Confluent |
|---|---|---|---|---|
| **Replicación multi-región** | Grupos de replicación, conmutación por fallas, réplicas de solo lectura | Compartición Delta entre espacios de trabajo | Conjuntos de datos multi-región | Vinculación de clústeres, Replicator |
| **Federación** | Tablas externas, federación Iceberg | Federación de Lakehouse | BigQuery Omni (entre nubes) | Nativa (basada en eventos) |
| **Control de residencia** | Cuentas específicas por región | Espacios de trabajo específicos por región | Conjuntos de datos bloqueados por región | Clústeres específicos por región |
| **Catálogo** | Snowflake Horizon | Unity Catalog (global) | Dataplex | Stream Catalog |

**Snowflake.** Está listo para implementaciones multi-región en entornos de nube única. Los grupos de replicación con mecanismos de conmutación por fallas han sido ampliamente probados. La integración entre diferentes nubes es más complicada.

**Databricks.** Unity Catalog es realmente global: el mismo catálogo puede gestionar espacios de trabajo en múltiples regiones y nubes, lo que simplifica considerablemente la gestión de la ubicación de los datos. Lakehouse Federation te permite consultar datos que se encuentran en otros almacenes de datos sin necesidad de copiarlos.

**BigQuery.** La funcionalidad multi-región es nativa de GCP; BigQuery Omni se extiende a AWS y Azure para patrones de lectura. Es una opción sólida si la organización está liderada por GCP.

**Confluent.** Cuando la arquitectura es basada en eventos, Cluster Linking es la herramienta adecuada: replica los temas en distintas regiones y permite su consumo de forma local.

## Mi experiencia

> *En mis proyectos multirregionales, lo más difícil suele ser acordar quién responde de cada dato. Por lo general mantengo las capas de bronce y plata en cada región, comparto una capa de oro con medidas de privacidad y reservo las consultas federadas para necesidades puntuales entre regiones. Unity Catalog me ha resultado especialmente útil para ofrecer una visión común de datos que siguen distribuidos. Si alguien propone replicarlo todo, primero compruebo si se han estudiado los requisitos de residencia.*
>
> *— Yoann*

---

## Para seguir leyendo

- [Federación y virtualización de datos](/es/concepts/data-federation-virtualization)
- [Data mesh y responsabilidad por área](/es/concepts/data-mesh)
- [Optimización de costes de las plataformas de datos](/es/concepts/cost-optimization)
