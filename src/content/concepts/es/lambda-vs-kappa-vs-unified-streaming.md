---
title: "¿Lambda, Kappa o procesamiento unificado de flujos?"
slug: "lambda-vs-kappa-vs-unified-streaming"
cluster: "data-architecture"
depth: "advanced"
definition: "Estas tres arquitecturas difieren en cómo comparten el código entre el flujo en directo y el historial y en cómo vuelven a procesar eventos pasados."
readingTime: 8
lastReviewed: "2026-03-15"
---

## En qué consiste

La **arquitectura Lambda** (Nathan Marz, 2011) mantiene dos *flujos de datos* paralelos: una *capa de procesamiento por lotes* para garantizar precisión histórica y una *capa de velocidad* que permite obtener vistas con baja *latencia*. Los *consumidores* realizan consultas a una *capa de servicio* que fusiona los resultados de ambas. La **arquitectura Kappa** (Jay Kreps, 2014) sostiene que esta estructura añade complejidad innecesaria: basta con ejecutar todo como *procesamiento en tiempo real* y reproducir la historia cuando sea necesario. El patrón de **procesamiento en tiempo real unificado** (el enfoque dominante para 2026) utiliza un único motor que gestiona tanto el *procesamiento por lotes* como el *procesamiento en tiempo real* mediante el mismo código y con las mismas semánticas.

## Por qué importa

Esa elección determina cuánto código tendrás que mantener dos veces, cuánta complejidad operativa asumirás y con qué grado de certeza podrás responder a la pregunta: *"¿Está el panel de control correcto en este momento?"*

Lambda fue una solución pragmática cuando las herramientas de procesamiento por lotes y las herramientas de procesamiento en tiempo real no tenían nada en común. Kappa, por su parte, representó una apuesta arriesgada: la de que trabajar únicamente con procesamiento en tiempo real sería suficiente. El procesamiento en tiempo real unificado es lo que ocurre cuando los motores de procesamiento (Flink, Spark Structured Streaming, Beam) finalmente consideran al procesamiento por lotes como un caso especial del procesamiento en tiempo real, y eso es precisamente lo que ocurre ahora.

## Cómo funciona

**Lambda:**
- La capa de procesamiento por lotes (Spark, MapReduce en el pasado) vuelve a calcular las vistas desde cero cada N horas.
- La capa de procesamiento en tiempo real (Storm, Spark Streaming) mantiene las vistas actualizadas en tiempo real.
- La capa de servicio fusiona los resultados; las consultas gestionan ambos tipos de procesamiento.
- *Coste:* se requieren dos bases de código para implementar la misma lógica.

**Kappa:**
- Un motor de procesamiento en tiempo real (Kafka + un procesador de flujos).
- Reproducción desde los registros para reconstruir el estado.
- *Coste:* es necesario mantener una retención de registros suficiente para poder realizar la reproducción; depurar problemas relacionados únicamente con el procesamiento en tiempo real resulta más complicado.

**Procesamiento en tiempo real unificado:**
- Un único motor, una única base de código. El procesamiento por lotes consiste en un flujo con límites definidos.
- Apache Beam, Apache Flink, Spark Structured Streaming.
- *Coste:* La madurez de estos motores es reciente (después de 2020 para los patrones de uso en entornos de producción).

## Comparativa de soluciones

| Aspecto | Apache Flink | Spark Structured Streaming | Apache Beam (multi-runner) | Materialize / RisingWave |
|---|---|---|---|---|
| **Ideal para** | Flujo en tiempo real con baja latencia y alto ancho de banda | Procesamiento por lotes mixto + flujo en tiempo real en el mismo clúster de Spark | Código portable entre motores | SQL en tiempo real sobre vistas materializadas actualizadas de forma incremental |
| **Perfil de latencia** | Subsegundos | Segundos a minutos | Depende del runner | Subsegundos |
| **Gestión de estado** | Efectiva (RocksDB, savepoints) | Efectiva (Delta + Spark) | Depende del runner | Integrada |
| **Marcadores de agua / datos tardíos** | Lo mejor en su categoría | Buena | Buena | Modelo diferente (incremental) |
| **Gestión en la nube** | Confluent Flink, AWS MSF, Ververica | Databricks, EMR | Google Dataflow | Materialize Cloud, RisingWave Cloud |

**Flink.** El motor de procesamiento en tiempo real de código abierto por excelencia. Ofrece una gestión de estados impecable, marcas de agua y garantías de ejecución exacta una sola vez. La adquisición de Flink por parte de Confluent ha convertido a la versión gestionada de Flink en una opción empresarial muy sólida.

**Spark Structured Streaming.** Una opción práctica para organizaciones que ya utilizan Spark. La latencia suele ser de segundos, no de fracciones de segundo; esto es suficiente para la mayoría de los casos de uso analíticos, pero insuficiente para aplicaciones verdaderamente en tiempo real.

**Apache Beam.** La ventaja de la portabilidad. Escribe una sola vez y ejecuta en Dataflow, Flink o Spark. Es especialmente atractivo en Google Cloud gracias a Dataflow; en otros entornos su valor no es tan evidente.

**Materialize / RisingWave.** Una categoría distinta: procesamiento en tiempo real de SQL a través de vistas materializadas actualizadas de forma incremental. La solución ideal cuando el patrón de consumo es un *panel de control* con datos siempre actualizados, y no un flujo de eventos al que hay que reaccionar.

## Mi experiencia

> *Para el procesamiento continuo prefiero el enfoque unificado de Flink. Elijo Spark Structured Streaming cuando la misma plataforma de Databricks ya se ocupa del análisis por lotes. Si heredo una arquitectura Lambda, incluyo su sustitución en el plan de modernización. Kappa apuntaba en la dirección adecuada, pero las herramientas tardaron otra década en madurar. Los motores unificados por fin permiten llevar esa idea a la práctica.*
>
> *— Yoann*

---

## Para seguir leyendo

- [Procesamiento por lotes, en continuo o por microlotes](/es/concepts/batch-vs-streaming-vs-micro-batch)
- [Idempotencia y procesamiento exactamente una vez](/es/concepts/idempotency-exactly-once)
- [Formatos abiertos de tabla con Iceberg, Delta y Hudi](/es/concepts/open-table-formats)
