---
title: "Idempotencia y procesamiento exactamente una vez"
slug: "idempotency-exactly-once"
cluster: "data-engineering"
depth: "intermediate"
definition: "La idempotencia permite repetir una operación sin duplicar sus efectos. El procesamiento «exactamente una vez» garantiza que cada evento cuente una sola vez dentro de un ámbito definido."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

Idempotencia: ejecutar la misma operación dos veces produce el mismo resultado que hacerlo una sola vez. Volver a ejecutar el flujo de datos de ayer no duplica la cantidad de filas. Reproducir los eventos de la última hora no genera órdenes duplicadas.

Exactamente una vez: cada evento de entrada se refleja en el estado de salida final exactamente una vez, independientemente de los reintentos, fallos parciales o reinicios del sistema. En la práctica, esto solo es posible con la colaboración entre la fuente, el motor de procesamiento y el destino de datos; e incluso así, con algunas limitaciones.

Estas dos características son fundamentales para cualquier flujo de datos que maneje dinero, inventario o cualquier otro elemento en el que la doble contabilidad tenga consecuencias.

## Por qué importa

La mayoría de los peores incidentes con datos que he visto se deben a una suposición de idempotencia no respetada. Un flujo de datos vuelve a intentar la operación tras un problema de red e inserta las mismas 50K filas dos veces. Un consumidor de procesamiento en tiempo real se reinicia y vuelve a procesar una hora de eventos, lo que provoca que las compras se cuenten dos veces. Además, un job de relleno de datos se ejecuta mientras la producción también está en marcha, lo que genera resultados erróneos al combinar los datos.

El verdadero coste rara vez radica en un número incorrecto, sino en el registro de auditoría. Una vez que se ha contado dos veces los ingresos en una tabla publicada, es necesario localizar a cada consumidor, corregir todos los informes y explicar a la dirección cómo cambió ese número. El diseño idempotente elimina por completo este tipo de problemas.

## Cómo funciona

La idempotencia en los flujos de datos de procesamiento por lotes se refiere a escrituras deterministas:

- **Sobrescribe, no agrega al final.** La agregación diaria debe sobrescribir la partición del día anterior, en lugar de añadirle datos. La materialización `incremental` de dbt, con una clave única, gestiona esto; las inserciones directas en SQL a menudo no lo hacen.
- **Utiliza claves naturales para las operaciones upsert.** Usa `MERGE` basado en una clave de negocio única. Nunca lo hagas con la posición de la fila ni con una clave sustituta generada en el momento de la inserción.
- **Fija el rango de tiempo.** Un flujo de datos debe aceptar un parámetro de ventana explícito y procesar únicamente ese rango. Calcular “ayer” a partir de `current_date()` en tiempo de ejecución no es idempotente si se vuelve a ejecutar en momentos diferentes.

Lograr un procesamiento en tiempo real exactamente una vez es más complicado. La combinación de Kafka + Flink lo hace posible a través de:

- **Transacciones del productor.** El productor escribe los eventos y confirma los offsets de forma atómica.
- **Gestión de offsets del consumidor.** El consumidor confirma los offsets únicamente tras un procesamiento exitoso, de forma atómica junto con las escrituras de salida.
- **Transacciones del sink.** El sink admite confirmaciones en dos fases (Iceberg, Delta, JDBC con XA).

Cuando falta alguno de esos tres elementos, te encuentras en un escenario de al menos una vez. Al menos una vez + consumidores idempotentes = efectivamente una vez, y eso es exactamente lo que logran la mayoría de los sistemas en producción.

## Comparativa de soluciones

| Patrón | Implementación | Notas |
|---|---|---|
| **Upsert por lotes (almacén)** | dbt incremental + unique_key | La opción predeterminada para análisis |
| **Microlote idempotente (lakehouse)** | Spark Structured Streaming + Delta MERGE | Fiable cuando está configurado correctamente |
| **Flujo en exactamente una vez** | Kafka + Flink + destino Iceberg/Delta | Cumple con el principio de exactamente una vez mediante commit en dos fases |
| **Consumidor de eventos prácticamente en una vez** | Entrega al menos una vez + tabla de deduplicación | La opción más práctica; funciona sin necesidad de cooperación por parte de fuentes externas |
| **Idempotencia impulsada por la fuente** | CDC con LSN/ID de transacción monotónicos | Requiere que la fuente exponga la secuenciación |

**Flink + Kafka + Iceberg** es la solución *exactly-once* más eficiente disponible hoy en día. Aunque su configuración no es sencilla, las garantías que ofrece son reales.

**Efectivamente una vez mediante deduplicación** es el patrón más común en entornos de producción. Se acepta una entrega al menos una vez, se escriben los eventos con un ID único en una tabla o ventana de deduplicación, y se ignoran las repeticiones. Menos elegante, pero más universalmente aplicable.

## Mi experiencia

> *Exijo idempotencia siempre que un flujo procese dinero, cambie el estado de un cliente o alimente un indicador del consejo. Por lotes, uso modelos incrementales de dbt con una clave única y una ventana temporal explícita. En continuo, suelo conseguir un único efecto mediante la deduplicación. Reservo las garantías transaccionales de extremo a extremo, con Flink y un destino Iceberg, para los casos en que lo justifican la latencia y la normativa. Usar Kafka no garantiza por sí solo un procesamiento único si los consumidores posteriores no confirman las escrituras mediante transacciones.*
>
> *— Yoann*

## Para seguir leyendo

- [¿Lambda, Kappa o procesamiento unificado de flujos?](/es/concepts/lambda-vs-kappa-vs-unified-streaming)
- [Evolución de esquemas y retrocompatibilidad](/es/concepts/schema-evolution-backwards-compat)
- [Captura de cambios en los datos (CDC)](/es/concepts/cdc-change-data-capture)
- [Formatos abiertos de tabla con Iceberg, Delta y Hudi](/es/concepts/open-table-formats)

## Referencias

- Documentación de Apache Flink sobre ejecución exactamente una vez
- Libro blanco sobre transacciones en Kafka
- *Designing Data-Intensive Applications* — Martin Kleppmann
