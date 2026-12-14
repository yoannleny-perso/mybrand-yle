---
title: "Componentes de una plataforma de datos moderna"
slug: "modern-data-stack"
cluster: "data-architecture"
depth: "foundational"
definition: "Una plataforma modular separa la ingesta, el almacenamiento, la transformación y los informes para poder modificar cada componente por separado."
readingTime: 7
lastReviewed: "2026-03-15"
---

## En qué consiste

El término “arquitectura de datos moderna” es una abreviatura de un patrón arquitectónico que surgió cuando los almacenes de datos en la nube se volvieron lo suficientemente económicos como para almacenar en ellos los datos en bruto. A diferencia del antiguo patrón Extract → Transform → Load (donde la transformación ocurría *antes* de que los datos llegaran al almacén), el patrón moderno es Extract → Load → Transform: los datos se cargan en bruto y se transforman dentro del almacén de datos mediante herramientas basadas en SQL.

La pila canónica consta de seis capas: ingestión, almacenamiento, transformación, capa semántica, BI/consumo y reverse-ETL/activación. Cada capa corresponde a un proveedor o herramienta distinta, que puede reemplazarse de forma independiente.

## Por qué importa

La arquitectura de datos moderna resolvió tres problemas del paradigma anterior:

1. **Cuellos de botella en ETL**: la transformación ya no requiere una plataforma ETL dedicada; el SQL en el almacén de datos es suficiente.
2. **Vinculación al proveedor**: las herramientas modulares permiten reemplazar cualquier capa por separado sin tener que reconstruir todo desde cero.
3. **Autoservicio**: los analistas pueden crear transformaciones sin necesidad de abrir solicitudes de soporte técnico.

Para el año 2026, este patrón será tan dominante que la expresión “arquitectura de datos moderna” ya no describirá a nada que sea realmente moderno. La próxima ola arquitectónica —los sistemas de datos agéntico, el machine learning nativo para lakehouse y la IA centrada en lo semántico— se desarrollará *sobre* esta arquitectura de datos, y no como un reemplazo de ella.

## Cómo funciona

Una pila típica moderna se ve así:

| Capa | Propósito | Herramientas comunes |
|---|---|---|
| **Ingestión** | Incorporar datos en bruto provenientes de fuentes al sistema de almacenamiento | Fivetran, Airbyte, Stitch, Hevo |
| **Almacenamiento / Procesamiento** | Almacenes en la nube o lakehouses | Snowflake, BigQuery, Databricks, Redshift |
| **Transformación** | Modelado y pruebas basados en SQL | dbt, SQLMesh, Coalesce |
| **Capa semántica** | Definiciones de métricas reguladas | Cube, dbt Semantic Layer, LookML |
| **BI / Consumo** | Paneles de control y análisis ad-hoc | Looker, Tableau, Power BI, Lightdash, Hex |
| **ETL inverso** | Devolver los datos del almacén a las herramientas operativas | Hightouch, Census, Workato |
| **Observabilidad** | Monitoreo de la actualidad, calidad y línea de origen de los datos | Monte Carlo, Bigeye, Soda, Acceldata |

Glue: orquestación (Airflow, Dagster, Prefect) y un catálogo (Atlan, Collibra, Unity Catalog).

## Comparativa de soluciones

Los debates más importantes sobre las tecnologías clave en 2026:

- **Ingestión** — Fivetran para fuentes SaaS a escala empresarial; Airbyte cuando es importante el coste o la posibilidad de autohospedaje.
- **Almacenamiento** — Snowflake para enfoques basados en SQL; Databricks para enfoques centrados en aprendizaje automático e IA; BigQuery para soluciones nativas de GCP.
- **Transformación** — dbt sigue siendo la opción por defecto; SQLMesh es la alternativa sólida para empresas que buscan una capa semántica más robusta.
- **Capa semántica** — Cube está ganando la batalla por la integración con tecnologías de IA; la capa semántica de dbt es la mejor opción en entornos nativos de dbt.
- **BI** — Depende más de las licencias existentes que de las capacidades técnicas; Looker para entornos regulados, Power BI por su amplitud de funcionalidades, Tableau para un enfoque orientado a los analistas, Lightdash para entornos nativos de dbt, y Hex para quienes priorizan los cuadernos de notas.

## Mi experiencia

> *Una plataforma de datos moderna se ha convertido en el punto de partida de todos los proyectos que inicio. Las decisiones estratégicas están en lo que construimos encima: las definiciones compartidas de la capa semántica, las interfaces para los agentes y la organización del trabajo. Las herramientas de base se han estandarizado en gran medida.*
>
> *— Yoann*

---

## Para seguir leyendo

- [Arquitectura de medallón](/es/concepts/medallion-architecture)
- [Componentes de una plataforma de inteligencia empresarial](/es/concepts/modern-bi-stack)
- [Transformación de datos con dbt, SQLMesh o Coalesce](/es/concepts/data-transformation-with-dbt)
