---
title: "Formatos abiertos de tabla con Iceberg, Delta y Hudi"
slug: "open-table-formats"
cluster: "data-architecture"
depth: "advanced"
definition: "Iceberg, Delta Lake y Hudi usan metadatos para convertir archivos en tablas con historial de versiones y actualizaciones transaccionales."
readingTime: 12
lastReviewed: "2026-03-15"
---

## En qué consiste

Un lakehouse moderno almacena los datos físicamente en forma de archivos Parquet en almacenamiento de objetos. Por sí solo, eso no es más que una colección de archivos: sin transacciones, sin evolución de esquema, sin escrituras concurrentes y sin posibilidad de retroceder en el tiempo. Un formato de tabla abierto funciona como una capa de metadatos que convierte esa colección de archivos en una *tabla* con garantías al nivel de una base de datos.

Los tres formatos que serán importantes en 2026 son Apache Iceberg, Delta Lake y Apache Hudi. Ellos resuelven problemas similares mediante compromisos significativamente diferentes.

## Por qué importa

La elección del formato de tabla es la decisión arquitectónica más importante a la hora de construir un lakehouse. Ella determina:

- ¿Qué motores de cómputo pueden leer y escribir en tus tablas?
- ¿Hasta qué punto se vuelven costosas las operaciones de metadatos a gran escala?
- ¿Con qué facilidad podrás cambiar de proveedor en el futuro?
- ¿Es posible que el procesamiento en tiempo real y el procesamiento por lotes compartan las mismas tablas?
- ¿Cómo funcionan en la práctica la trazabilidad y la capacidad de revisar datos históricos?

Una elección errónea en este punto es recuperable, pero costosa: por lo general, se requiere una migración de 6 a 12 meses si la organización supera el punto óptimo del formato.

## Cómo funciona

Los tres formatos siguen el mismo patrón general: además de los archivos de datos en formato Parquet, mantienen archivos de metadatos que registran qué archivos de datos pertenecen a qué versión de la tabla. Los lectores consultan los metadatos; los escritores registran nuevos metadatos de forma atómica. Los mecanismos, en cambio, son diferentes.

### Apache Iceberg

Iceberg utiliza un modelo de metadatos jerárquico: un catálogo apunta al archivo de metadatos actual, el cual a su vez apunta a una lista de manifiestos, que a su vez apunta a los archivos de manifiesto, y estos a su vez a los archivos de datos. Las instantáneas tienen un papel fundamental en este esquema. La evolución del esquema es sólida y fiable. Además, se admite de forma exclusiva la evolución de las particiones: puedes modificar la particionación de una tabla sin necesidad de reescribir los datos.

El soporte para motores de cómputo es el más amplio de los tres: Spark, Trino, Flink, Snowflake, BigQuery, Redshift, Dremio, Presto, ClickHouse, y cada vez más DuckDB.

### Delta Lake

Delta utiliza un registro de transacciones (`_delta_log`): una secuencia de archivos JSON de escritura exclusiva que registra cada commit, con puntos de control periódicos en formato Parquet. Este formato surgió en Databricks y posteriormente se hizo de código abierto. Las escrituras pasan por el registro; los lectores reconstruyen el estado de la tabla a partir de la reproducción del registro.

La aplicación y evolución de los esquemas ya están muy desarrolladas. Viajar en el tiempo, en cambio, es algo sencillo. Las optimizaciones de rendimiento (ordenamiento Z, clustering líquido y vectorización de fotones en Databricks) se consideran las mejores del sector dentro del ecosistema de Databricks.

### Apache Hudi

Hudi fue desarrollado en Uber para un caso de uso específico: la ingesta incremental con actualizaciones y eliminaciones frecuentes. Soporta dos tipos de tablas: Copy-on-Write (reescribe los archivos al realizar actualizaciones) y Merge-on-Read (escribe los deltas y los fusiona en el momento de la lectura). Hudi fue el primer formato en tomar en serio los mecanismos CDC y las operaciones upsert, y sigue siendo la opción más adecuada para cargas de trabajo con mutaciones de alta frecuencia.

## Comparativa de soluciones

| Aspecto | Apache Iceberg | Delta Lake | Apache Hudi |
|---|---|---|---|
| **Origen** | Netflix (actualmente ASF) | Databricks (actualmente Linux Foundation) | Uber (ASF) |
| **Gobernanza** | Neutro con respecto al proveedor, soporte para una amplia gama de catálogos | Inicialmente liderado por Databricks; referencia de código abierto + mejoras de Databricks | ASF, pero su adopción está concentrada |
| **Soporte para motores de cómputo** | Más amplio: Spark, Trino, Flink, Snowflake, BigQuery, Redshift, Dremio, ClickHouse | Fuerte en Databricks; creciendo también en entornos externos gracias a Delta UniForm | Fuerte con Spark/Flink; menor soporte en otros motores |
| **Opciones de catálogo** | REST Catalog, Nessie, Polaris, AWS Glue, Hive | Unity Catalog, Hive Metastore, Glue | Hive Metastore, AWS Glue |
| **Evolución del esquema** | Total (agregar, eliminar, renombrar, reordenar, ampliar tipos) | Fuerte (agregar, eliminar, ampliar tipos; renombrar mediante UniForm) | Fuerte, pero con ciertas limitaciones |
| **Evolución de particiones** | Sí: su principal ventaja | No (el clustering líquido ofrece funcionalidades similares) | Limitada |
| **Viaje en el tiempo** | Sí | Sí | Sí |
| **Diseño para CDC/Upsert** | Bueno, en mejora constante | Excelente en Databricks (usando MERGE) | El mejor: diseñado específicamente para ello |
| **Unificación de procesos en tiempo real y por lotes** | Fuerte gracias a Flink y Spark | La más sólida dentro de Databricks | Fuerte: también diseñado para ello |
| **Tendencias futuras** | Estándar abierto por defecto en la industria | Alcanzando ese estatus mediante la interoperabilidad de UniForm | Especializado: ideal para cargas de trabajo con alta mutación |

**Iceberg.** Es una opción excelente cuando varios motores de consulta necesitan leer las mismas tablas. Tanto Snowflake como Databricks han prometido oficialmente brindar soporte de primera clase para Iceberg; AWS, GCP y la mayoría de los proveedores independientes ya lo ofrecen. Las opciones se han reducido: elegir Iceberg en 2026 es la decisión con menos arrepentimientos para nuevos proyectos.

**Delta Lake.** Sigue siendo la opción adecuada si estás comprometido con la plataforma Databricks: el rendimiento, las herramientas y la integración con Unity Catalog son los mejores en ese entorno. Delta UniForm (que expone las tablas Delta de forma compatible con Iceberg) reduce significativamente la preocupación por el efecto de “atadura” al sistema. Para cualquier arquitectura que no se base en Databricks en 2026, Iceberg es la elección más segura.

**Hudi.** Es una herramienta especializada, pero excepcional en lo que hace. Es la solución ideal cuando tu carga de trabajo principal consiste en la ingesta CDC de alta frecuencia, con SLA de propagación de actualizaciones que van desde milisegundos hasta minutos. Fuera de ese escenario, el soporte del ecosistema más amplio que ofrecen Iceberg o Delta suele ser la mejor opción.

## Mi experiencia

> *Para un lakehouse nuevo suelo elegir Iceberg con un catálogo REST, como Polaris o Nessie, incluso cuando Databricks es el motor de cálculo principal. Delta UniForm reduce el esfuerzo de interoperabilidad. Conservar la libertad de cambiar de catálogo o de motor justifica para mí el pequeño coste operativo adicional. Elijo Delta como formato principal cuando todo funciona en Databricks y el equipo prefiere sus herramientas nativas. Reservo Hudi para inserciones y actualizaciones muy frecuentes a gran escala.*
>
> *— Yoann*

---

## Para seguir leyendo

- [Arquitectura de medallón](/es/concepts/medallion-architecture)
- [¿Lago de datos, almacén o lakehouse?](/es/concepts/data-lake-vs-warehouse-vs-lakehouse)
- [Captura de cambios en los datos (CDC)](/es/concepts/cdc-change-data-capture)

## Referencias

- *Apache Iceberg specification* — iceberg.apache.org
- *Delta Lake whitepaper* — Armbrust et al., VLDB 2020
- *Apache Hudi documentation* — hudi.apache.org
