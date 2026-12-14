---
title: "Captura de cambios en los datos (CDC)"
slug: "cdc-change-data-capture"
cluster: "data-engineering"
depth: "core"
definition: "La captura de cambios en los datos (CDC) registra inserciones, modificaciones y eliminaciones para transmitirlas a otros sistemas."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

CDC lee el registro de transacciones de una base de datos de origen (Postgres WAL, MySQL binlog, SQL Server CT) y emite un flujo con cada fila que cambia. Cada evento incluye el tipo de operación (insertar / actualizar / eliminar), los valores antes y después, una marca de tiempo y un ID de transacción. Los sistemas posteriores consumen ese flujo y se mantienen alineados con la fuente.

Esto es fundamentalmente diferente del procesamiento por lotes. Una tarea nocturna que selecciona todo lo modificado desde ayer no detecta las eliminaciones, puede contar las actualizaciones dos veces y genera presión en la base de datos de origen. CDC lee el registro que la base de datos ya está escribiendo, por lo que resulta tanto más preciso como menos intensivo en recursos.

## Por qué importa

Tres problemas que CDC resuelve realmente.

**Latencia de replicación.** Un panel financiero que se actualiza una vez al día puede mostrar datos de hace 24 horas. La captura de cambios (CDC) reduce el retraso a unos segundos. En la detección de fraudes, la gestión de inventarios y la cadena de suministro, esos segundos pueden marcar la diferencia entre actuar a tiempo o llegar tarde.

Presión en la base de datos de origen: la extracción nocturna en una base de datos OLTP con alto tráfico representa una carga adicional para el sistema en producción. CDC lee los registros del log sin escanear las tablas, tarea que la base de datos ya realiza por sí misma para la recuperación en caso de fallos.

Historial de cambios fiable: sin CDC, una fila que se actualiza tres veces en un día parece tener solo una actualización en el momento de la extracción. Con CDC, se conservan las tres actualizaciones. Esto es importante para fines de auditoría, análisis de regresión y cumplimiento normativo.

## Cómo funciona

Un conector CDC se suscribe al flujo de replicación de la base de datos de origen: los slots de replicación lógica de Postgres, los binlog de MySQL, las tablas CDC de SQL Server, o un equivalente gestionado. El conector analiza cada evento, lo normaliza a un formato común (típicamente el formato envelope de Debezium) y lo escribe en una plataforma de procesamiento en tiempo real (Kafka, Kinesis, Pub/Sub) o directamente en el destino.

Los consumidores aguas abajo leen el flujo de datos y aplican los cambios. El patrón más sencillo es el “upsert en el almacén de datos” —es decir, replicar el contenido de la fuente tal como está. Existen patrones más sofisticados que incluyen el uso de la técnica de event-sourcing para registrar los cambios (preservando cada versión de las filas), la creación de estructuras SCD de tipo 2 a partir del flujo de cambios, o la generación de vistas materializadas en tiempo real dentro del almacén de datos.

Los dos problemas principales son las capturas iniciales (es necesario copiar los datos existentes una vez antes de que el flujo asuma el control) y la evolución del esquema (cuando el origen agrega una columna, el flujo debe poder manejarla sin que se produzcan errores).

## Comparativa de soluciones

| Herramienta | Ideal para | Puntos fuertes | Puntos débiles |
|---|---|---|---|
| **Debezium** (código abierto) | Implementaciones propias, mayor fidelidad | La biblioteca de conectores más amplia, probada en entornos reales, gratuita | Se requiere gestionar Kafka Connect; no es sencillo de usar |
| **Fivetran** | Replicación SaaS sin intervención manual | Se configura en una hora, amplia cobertura de fuentes incluyendo SaaS | El costo, basado en filas activas mensuales, aumenta rápidamente con el volumen |
| **Airbyte** | ELT de código abierto con CDC, para escalas medianas | Enfoque generoso en el código abierto, buena interfaz de usuario, biblioteca de conectores en crecimiento | La fiabilidad del CDC ha estado históricamente por detrás de la de Debezium y Fivetran |
| **Estuary Flow** | ELT basado en streaming con CDC | Streaming real, procesamiento exactamente una vez, baja latencia | Producto más reciente, ecosistema más reducido |
| **Snowflake Openflow / Snowpipe Streaming** | Enfoque centrado en Snowflake, ingestión basada en envíos | Integrado nativamente en Snowflake, sin necesidad de un orquestador separado | Solo funciona con Snowflake |
| **AWS DMS** | Replicación centrada en AWS | Bajo costo, se integra con destinos de AWS | Operativamente rudimentario, la evolución de esquemas es complicada |

**Debezium** es la opción técnicamente más sólida y, a gran escala, también la más económica, siempre y cuando cuentes con la capacidad técnica para gestionar Kafka Connect. La mayoría de las soluciones gestionadas (Confluent Connect, Red Hat Streams, AWS MSK Connect) en realidad se basan en Debezium en su interior.

**Fivetran** es la solución ideal cuando la velocidad de obtención de valor es más importante que el coste por fila. Un equipo de tres personas que configure el CDC para quince fuentes en un trimestre podrá lograrlo con Fivetran. El coste se vuelve un tema relevante realmente a partir de 100 millones de registros mensuales.

**Airbyte** se sitúa entre los dos. Es autohospedable y tiene un coste más bajo que Fivetran a gran escala, pero históricamente ha sido menos fiable para tareas de CDC concretas. Ha mejorado de forma significativa, pero sigo verificando cada fuente por separado.

**Estuary Flow** es el nuevo competidor más interesante del mercado. Se trata de un verdadero modelo de procesamiento en tiempo real, con semántica de ejecución exacta una sola vez y una latencia muy baja. Es la opción ideal para equipos que tienen requisitos reales de tiempo real y que aún no utilizan Kafka.

## Mi experiencia

> *El primer año suelo elegir Fivetran para que el equipo pueda concentrarse en el modelado. Paso a Debezium cuando el ahorro cubre el tiempo de un ingeniero. En mis proyectos, ese umbral solía rondar los 50 millones de filas activas al mes en una sola fuente. Si necesito una latencia inferior a un segundo y procesamiento exactamente una vez, considero Estuary o una instalación bien gestionada de Debezium sobre Kafka. Un conector adecuado para una aplicación SaaS puede resultar demasiado caro en una base de Postgres de 500 millones de filas. Por eso hago el cálculo para cada fuente.*
>
> *— Yoann*

## Para seguir leyendo

- [¿Lambda, Kappa o procesamiento unificado de flujos?](/es/concepts/lambda-vs-kappa-vs-unified-streaming)
- [Calidad y observabilidad de los datos](/es/concepts/data-quality-observability)
- [Dimensiones de cambio lento](/es/concepts/slowly-changing-dimensions)
- [Componentes de una plataforma de datos moderna](/es/concepts/modern-data-stack)

## Referencias

- Documentación de Debezium
- Catálogo de conectores de Fivetran
- Arquitectura de Estuary Flow
