---
title: "¿Lago de datos, almacén o lakehouse?"
slug: "data-lake-vs-warehouse-vs-lakehouse"
cluster: "data-architecture"
depth: "intermediate"
definition: "Un lago almacena archivos, un almacén organiza tablas para el análisis y un lakehouse añade al lago la gestión de tablas."
readingTime: 9
lastReviewed: "2026-03-15"
---

## En qué consiste

Un **lago de datos** almacena cualquier tipo de información —estructurada, semiestructurada o no estructurada— en su forma bruta en almacenamiento de objetos económico, aplicando un **esquema** únicamente al momento de la lectura. Un **almacén de datos**, por su parte, guarda datos estructurados en un formato estrictamente controlado con **esquema** definido en el momento de la escritura, y está optimizado para análisis mediante SQL. Un **lakehouse** representa el intento arquitectónico de unir ambos enfoques: el almacenamiento económico al estilo lago de datos, junto con las garantías transaccionales, la aplicación estricta de **esquemas** y el rendimiento en SQL propio de un almacén de datos.

La diferencia no radica en el formato de archivo. Se trata de si las garantías en el momento de la escritura, la flexibilidad al leer y el rendimiento analítico pueden coexistir en una misma plataforma.

## Por qué importa

Durante 30 años, las empresas tuvieron que elegir entre la facilidad de uso de un almacén, con su rigidez y su coste, y la flexibilidad de un lago, donde a menudo era difícil obtener análisis fiables. Muchas utilizaron ambos en paralelo y asumieron el coste de integrarlos. Un lakehouse bien diseñado reúne sus ventajas. Si se diseña mal, hereda los inconvenientes de los dos.

Elegir entre las tres opciones, por lo tanto, no es una cuestión tecnológica, sino una cuestión de *modelo operativo*. La capa que tu equipo esté lo suficientemente preparado para gestionar determinará qué arquitectura será la adecuada.

## Cómo funciona

### Almacén de datos (esquema al escribir)

Los datos se cargan a través de flujos de datos ETL que garantizan una estructura definida en el momento de la escritura. El almacenamiento es de tipo propietario y columnar, optimizado para consultas analíticas. En los almacenes de datos tradicionales (Teradata, Oracle on-prem), el procesamiento está estrechamente vinculado al almacenamiento, mientras que en los almacenes de datos en la nube modernos (Snowflake, BigQuery) existe una separación entre ambos componentes. Las consultas se realizan mediante SQL. La gobernanza es sólida, y la previsibilidad del coste es buena.

### Lake (esquema al leer)

Los datos llegan en bruto al almacenamiento de objetos (S3, GCS, ADLS) en formatos abiertos: JSON, CSV, Parquet, Avro. No existe un esquema obligatorio en el momento de la escritura. El esquema se interpreta en el momento de la lectura por los motores de consulta (Presto, Trino, Athena, Spark). El almacenamiento es económico. El cómputo es flexible. La gobernanza *depende de ti*; lo cual, históricamente, significaba que era inexistente.

### Lakehouse (la convergencia)

Un lakehouse utiliza almacenamiento de objetos económico (similar a un “lago”), pero añade encima un formato de tabla transaccional abierto: Delta Lake, Apache Iceberg o Apache Hudi. Estos formatos ofrecen transacciones ACID, control estricto del esquema, funcionalidades de análisis temporal y posibilidades de indexación sobre archivos Parquet simples. Los motores de procesamiento (Spark, Trino, Snowflake, BigQuery, Dremio) pueden leer todos estos formatos. El resultado es que se obtienen las garantías propias de un almacén de datos con las ventajas económicas de un sistema basado en almacenamiento en “lago”.

El lakehouse es la opción ideal por defecto para las nuevas arquitecturas en 2026. El almacén de datos es la solución adecuada cuando la ergonomía de SQL prevalece sobre cualquier otro factor. En la mayoría de los casos, el modelo basado únicamente en lakehouse es un artefacto del cual deberías migrar, en lugar de construir sobre él.

## Comparativa de soluciones

| Aspecto | Pure Warehouse (Snowflake, BigQuery) | Pure Lake (S3 + Athena/Trino) | Lakehouse (Databricks, Snowflake-Iceberg, BigLake) |
|---|---|---|---|
| **Costo de almacenamiento** | Más alto por TB | Más bajo | Bajo (almacenamiento de objetos) |
| **Esquema** | Se aplica al escribir | Se infiere al leer | Se aplica a través del formato de tabla |
| **ACID** | Sí | Limitado | Sí (Delta, Iceberg, Hudi) |
| **Madurez en gobernanza** | Alta | Autoconstruido | Alta (Unity Catalog, Polaris) |
| **Adecuación para aprendizaje automático e IA** | Limitada (mejorando actualmente) | Buena (acceso directo a datos brutos) | Optima (plataforma única) |
| **Previsibilidad de costos** | Alta | Variable | Variable, pero transparente |
| **Mejor para** | Análisis centrado en SQL | Archivo económico de datos brutos | Organizaciones modernas conscientes de la IA |

**Snowflake.** El almacén de datos en la nube de referencia para análisis basado en SQL. El soporte reciente para Iceberg lo acerca al modelo lakehouse, pero el eje central de esta plataforma sigue siendo el almacén de datos tradicional. Cuenta con una excelente gestión de políticas, funcionalidades de retroceso en el tiempo y capacidad de clonación sin copia. A escala, es fundamental mantener un control estricto del coste.

**BigQuery.** Un almacén de datos que siempre ha funcionado en parte como un lakehouse: consultas federadas, tablas externas, y ahora también BigLake con Iceberg. La economía serverless es insuperable para cargas de trabajo ad hoc. Es la opción ideal para las organizaciones nativas de GCP.

**Databricks Lakehouse.** La implementación de lakehouse de referencia. Delta Lake, Unity Catalog, Spark, Photon y DBSQL permiten abordar casos de uso tanto en almacenes de datos como en lakehouses bajo una misma plataforma y con un único modelo de gobernanza. Es la plataforma ideal cuando las cargas de trabajo de IA y agéntico ocupan un lugar prioritario.

**Despliegues Pure-lake (S3 + Athena/Trino).** Siguen siendo adecuados para almacenamiento a largo plazo con fines de archivo o cumplimiento normativo, así como para patrones de exploración en ciencia de datos donde el consumidor es quien se encarga de la gobernanza. Rara vez constituyen la plataforma principal ideal para una organización con más de unas 25 personas, a menos que se incurra en costes de ingeniería significativos.

## Mi experiencia

> *Hoy, cuando me hablan de un lago de datos, pienso primero en un lakehouse. Un lago clásico sigue siendo útil para archivos de consulta infrecuente y algunas tareas especializadas. Para la plataforma principal suelo elegir entre un almacén centrado en SQL, como Snowflake o BigQuery, y un lakehouse unificado como Databricks. Si los planes de los próximos 18 meses incluyen aprendizaje automático y agentes de IA, prefiero el lakehouse. En caso contrario, si el equipo domina SQL mejor que Spark, elijo el almacén.*
>
> *— Yoann*

---

## Para seguir leyendo

- [Arquitectura de medallón](/es/concepts/medallion-architecture)
- [Formatos abiertos de tabla con Iceberg, Delta y Hudi](/es/concepts/open-table-formats)
- [Componentes de una plataforma de datos moderna](/es/concepts/modern-data-stack)

## Referencias

- *Lakehouse: A New Generation of Open Platforms that Unify Data Warehousing and Advanced Analytics* — Armbrust et al., CIDR 2021
- *Designing Data-Intensive Applications* — Martin Kleppmann
