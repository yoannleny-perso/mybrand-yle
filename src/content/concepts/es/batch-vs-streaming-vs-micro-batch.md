---
title: "Procesamiento por lotes, en continuo o por microlotes"
slug: "batch-vs-streaming-vs-micro-batch"
cluster: "data-engineering"
depth: "core"
definition: "El tiempo que puede esperar una decisión ayuda a elegir entre procesar cada evento, agruparlos en microlotes o usar lotes programados."
readingTime: "7 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

El procesamiento por lotes lee un conjunto limitado de datos —los eventos de ayer, los pedidos de la última hora— y genera un resultado. Se ejecuta según un horario preestablecido. Es sencillo, fácil de comprender y económico.

El procesamiento en tiempo real lee un flujo continuo e ilimitado de eventos y actualiza el estado a medida que estos llegan. La latencia se mide en segundos o milisegundos. La complejidad, por su parte, se evalúa en función de la gravedad de los incidentes a las 3 a.m.

El procesamiento por microlotes representa el punto intermedio práctico: lotes pequeños que se generan cada uno o dos minutos. Permite aprovechar la mayor parte de las ventajas en cuanto a latencia que ofrece el procesamiento en tiempo real, al mismo tiempo que mantiene la gran simplicidad operativa del procesamiento por lotes. La mayoría de los flujos de datos de tipo “procesamiento en tiempo real” que se utilizan en la práctica son, en realidad, procesamientos por microlotes.

## Por qué importa

El error más común es elegir el procesamiento en tiempo real por motivos inadecuados: porque suena moderno, porque una demostración realizada por un proveedor resultó impresionante, o porque el requisito era “en tiempo real” sin que nadie definiera con precisión qué eso significaba.

El procesamiento en tiempo real realmente tiene sentido cuando una latencia inferior a 30 segundos genera un valor empresarial medible: detección de fraudes, pujas en tiempo real, notificaciones operativas y personalización basada en rutas de uso frecuentes. En cuanto al análisis de datos —incluso en los casos de análisis rápido—, el procesamiento por lotes en intervalos cortos es casi siempre la solución adecuada.

La diferencia de coste es real. Un flujo de datos de procesamiento en tiempo real cuesta de 3 a 10 veces más en operación que un flujo de datos de procesamiento por lotes equivalente. Eso incluye el tiempo invertido por los ingenieros, la infraestructura necesaria y los costes adicionales por posibles incidencias. Elige el procesamiento en tiempo real solo cuando el análisis de viabilidad lo justifique, y no antes.

## Cómo funciona

Procesamiento por lotes: el orquestador activa un trabajo, este lee los datos de origen dentro de un intervalo de tiempo determinado, aplica las transformaciones necesarias, escribe los resultados y finaliza. En caso de fallo, la siguiente ejecución continúa desde donde se detuvo o vuelve a procesar el mismo intervalo de tiempo.

Procesamiento en tiempo real: un proceso de larga duración consume elementos desde una cola de mensajes o un flujo de cambios, mantiene el estado en memoria o en un almacén de estado (RocksDB, Flink State, Kafka Streams), procesa cada evento y emite los resultados hacia los subsistemas posteriores. En caso de fallo, es necesario restaurar desde el punto de control y reproducir los eventos a partir del último punto de guardado.

Microlote: un motor de procesamiento en tiempo real que agrupa internamente ventanas pequeñas; es la opción predeterminada de Spark Structured Streaming y de Snowpipe Streaming. Desde la perspectiva del usuario, parece tratarse de procesamiento en tiempo real. Operativamente, sin embargo, tiene más similitudes con el procesamiento por lotes.

## Comparativa de soluciones

| Motor | Modo | Ideal para | Notas |
|---|---|---|---|
| **Apache Flink** | Flujo en tiempo real real | Flujo con estado complejo, latencia de subsegundos | El estándar de oro en operaciones; curva de aprendizaje pronunciada |
| **Spark Structured Streaming** | Microlote (existe un modo continuo, poco utilizado) | Equipos que ya utilizan Databricks o Spark | "Flujo en tiempo real" en el nombre, pero en la práctica es un microlote |
| **Kafka Streams** | Flujo en tiempo real real | Equipos que usan Java/Scala, flujo con estado ligero | Es una biblioteca, no una plataforma; se despliega junto con la aplicación |
| **Apache Beam** (Dataflow en GCP) | Ambos | Modelo de programación unificado para lotes y flujos | Muy potente en GCP; menos común en otros entornos |
| **Snowpipe Streaming** | Microlote | Ingesta centrada en Snowflake | Solo funciona con Snowflake |
| **dbt + lote programado** | Lote | La mayoría de las tareas analíticas | Opción predeterminada para transformaciones en almacenes de datos |

**Flink** es la solución ideal para cargas de trabajo de procesamiento en tiempo real reales que requieren manejo de estado y SLA de subsegundos. Tanto Flink gestionado por Confluent, AWS Managed Flink como Ververica facilitan su operatividad.

**Spark Structured Streaming** es la solución ideal para los equipos que ya utilizan Databricks. Llamarlo procesamiento en tiempo real es un exceso de optimismo; en realidad se trata de un excelente procesamiento por microlotes. Para la mayoría de los casos de uso analítico, eso es suficiente.

**Procesamiento en tiempo real con Snowpipe** es la solución ideal cuando Snowflake es el destino y el objetivo es una ingesta con baja latencia, y no un procesamiento de flujos complejo.

## Mi experiencia

> *Prefiero los lotes para el análisis y los microlotes para la ingesta cuando los datos deben mantenerse al día. Reservo el procesamiento continuo para necesidades de negocio documentadas que exijan menos de 30 segundos de latencia. Muchas veces, «en tiempo real» significa «actualizado a las ocho de la mañana». Cuando la necesidad es real, parto de Flink o de Spark Structured Streaming si la empresa ya utiliza Databricks. Los flujos que perduran son los que mantienen la complejidad a la altura del problema.*
>
> *— Yoann*

## Para seguir leyendo

- [¿Lambda, Kappa o procesamiento unificado de flujos?](/es/concepts/lambda-vs-kappa-vs-unified-streaming)
- [Captura de cambios en los datos (CDC)](/es/concepts/cdc-change-data-capture)
- [Idempotencia y procesamiento exactamente una vez](/es/concepts/idempotency-exactly-once)
- [Optimización de costes de las plataformas de datos](/es/concepts/cost-optimization)

## Referencias

- Documentación de Apache Flink
- Guía de Spark Structured Streaming
- Resumen general de Snowpipe Streaming
