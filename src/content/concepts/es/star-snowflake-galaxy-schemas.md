---
title: "Esquemas en estrella, copo de nieve y constelación"
slug: "star-snowflake-galaxy-schemas"
cluster: "data-architecture"
depth: "intermediate"
definition: "Estos tres esquemas organizan los hechos medibles y las dimensiones que los describen, como cliente, producto y fecha."
readingTime: 7
lastReviewed: "2026-03-15"
---

## En qué consiste

El modelado dimensional, formalizado por Ralph Kimball, organiza los datos analíticos en torno a **tablas de hechos** (los eventos o mediciones que son importantes para el negocio) y **tablas de dimensiones** (el contexto descriptivo en el que ocurren dichos hechos). De este patrón surgen tres formas canónicas de esquema:

- **Esquema en estrella**: una tabla de hechos a la que se le añaden directamente dimensiones denormalizadas.
- **Esquema en copo de nieve**: similar al esquema en estrella, pero las dimensiones están normalizadas en varias tablas relacionadas.
- **Esquema en galaxia (o constelación de hechos)**: múltiples tablas de hechos que comparten dimensiones conformadas.

## Por qué importa

El modelado dimensional sigue siendo el patrón dominante para la capa de datos clave de cualquier lakehouse moderno, incluso cuando el almacenamiento subyacente también es un lakehouse y los consumidores incluyen modelos de lenguaje grande y agentes. Los esquemas en forma de estrella son fáciles de consultar, fáciles de enseñar y fáciles de gestionar por los optimizadores de consultas. La mayoría de las herramientas de BI asumen esta estructura.

Elegir la estructura inadecuada, generalmente con demasiados niveles de descomposición cuando sería suficiente con una estructura más simple, aumenta la complejidad de las consultas y ralentiza el trabajo de los analistas, sin aportar beneficios reales.

## Cómo funciona

- **Star**: denormalizado; ofrece la mayor velocidad en las operaciones de unión; presenta cierta redundancia en los datos dimensionales; es la opción por defecto ideal para casi todos los modelos de capa de oro.
- **Snowflake**: las dimensiones normalizadas reducen el almacenamiento y las anomalías en las actualizaciones; sacrifica la simplicidad de las consultas en aras de un ahorro de almacenamiento marginal que rara vez es relevante en los almacenes de datos columnares modernos.
- **Galaxy**: múltiples estructuras tipo Star que comparten dimensiones conformadas; representa el estado natural de un almacén de datos maduro, donde se modelan numerosos procesos empresariales.

El concepto clave es la **dimensión conformada**: una dimensión (por ejemplo, `dim_date`, `dim_customer`) que se reutiliza de manera idéntica en múltiples tablas de hechos. Son las dimensiones conformadas las que permiten que los esquemas de Galaxy sean manejables.

## Comparativa de soluciones

Se trata de un patrón de modelado, no de una elección de proveedor; sin embargo, la plataforma sobre la que construyas tu solución sí es importante.

| Aspecto | Snowflake / BigQuery (almacenes) | Databricks (lakehouse) | dbt (transformación) |
|---|---|---|---|
| **Adecuación al esquema estrella** | Excelente: el almacenamiento columnar favorece la denormalización | Excelente | Excelente: las convenciones `dim_` y `fct_` de dbt están diseñadas específicamente para esto |
| **Generación de claves sustitutas** | Funciones SQL nativas | Funciones SQL nativas | Macros de dbt (`dbt_utils.generate_surrogate_key`) |
| **Soporte para SCD** | Nativo a través de MERGE | MERGE Delta | Capturas de estado de dbt |

## Mi experiencia

> *Para la capa de oro parto de un esquema en estrella con dimensiones compartidas entre procesos de negocio. En dbt uso los prefijos `dim_` y `fct_`. Con el almacenamiento por columnas, el pequeño ahorro de espacio de un esquema en copo de nieve rara vez compensa la complejidad adicional de las consultas. A medida que modelamos más procesos, varias estrellas pasan a compartir dimensiones y surge de forma natural un esquema en galaxia.*
>
> *— Yoann*

---

## Para seguir leyendo

- [Dimensiones de cambio lento](/es/concepts/slowly-changing-dimensions)
- [Arquitectura de medallón](/es/concepts/medallion-architecture)
- [Transformación de datos con dbt, SQLMesh o Coalesce](/es/concepts/data-transformation-with-dbt)
