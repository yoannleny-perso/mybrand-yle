---
title: "Contratos de datos"
slug: "data-contracts"
cluster: "data-engineering"
depth: "core"
definition: "Un contrato de datos especifica qué deben entregar los productores, qué significa cada campo y qué cambios deben superar controles automáticos."
readingTime: "9 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

Un contrato de datos es un acuerdo escrito y legible por máquinas entre el equipo encargado de generar los datos y los equipos que los utilizan. En él se especifican el esquema (columnas, tipos, valores nulos), la semántica (qué significa cada campo y cómo se calcula), los SLA (frescura, completitud, latencia), así como la responsabilidad (quién debe intervenir en caso de que surjan problemas).

El contrato se encuentra bajo control de versiones. Cualquier modificación al contrato se presenta como una solicitud de cambios, la cual es revisada tanto por el productor como por el consumidor. La validez del contrato se verifica, por lo general, a través de la integración continua en el repositorio del productor, y en ocasiones, en el momento de la escritura, en el almacén de datos.

Esto no es un documento de metadatos. Un diccionario de datos que nadie lee es lo opuesto a un contrato. El contrato se hace cumplir; eso es lo que lo convierte en un contrato.

## Por qué importa

Tres cosas fallan en las organizaciones de datos con un ritmo acelerado.

Primero, los productores envían un cambio de esquema sin informar a los consumidores. Una columna es renombrada de `user_id` a `customer_id`, lo que hace que tres paneles de control dejen de funcionar; el equipo de análisis se da cuenta de ello el martes por la mañana. Los sistemas de contratos detectan este problema en la integración continua del productor antes de que el cambio se aplique.

En segundo lugar, la deriva semántica ocurre de forma silenciosa. Una columna llamada `revenue` comienza a incluir reembolsos a mitad del tercer trimestre y nadie se da cuenta hasta la reunión del consejo. Los contratos hacen que la semántica sea explícita y susceptible de revisión.

En tercer lugar, desaparece la responsabilidad compartida. Cuando algo falla, el responsable de generar los datos dice “ese es un problema del equipo de análisis”, y el equipo de análisis responde “nosotros solo consumimos lo que ustedes publican”. Los contratos establecen quién es el responsable antes de que ocurra cualquier incidente.

La versión sincera: los contratos son, en realidad, tecnologías organizacionales disfrazadas de patrones de ingeniería de datos. Funcionan cuando el liderazgo los respalda, pero dejan de funcionar cuando los equipos los tratan como meras sugerencias.

## Cómo funciona

Por lo general, un contrato es un archivo YAML o JSON en el repositorio del productor, a veces generado a partir de un registro de esquemas (Avro, Protobuf, JSON Schema). Contiene el esquema, las especificaciones semánticas, los acuerdos de nivel de servicio y el responsable de su gestión.

En la integración continua, cuando el productor modifica una tabla o un evento, el proceso de compilación realiza una comparación contra el contrato anterior. Los cambios que alteran la estructura —como la eliminación de una columna, la restricción del tipo de dato o la adición de una restricción de no nulo— hacen que la compilación falle, a menos que dicho cambio haya sido aprobado explícitamente. En cambio, los cambios que no alteran la estructura (como la adición de una columna opcional) sí son aceptados.

Aplicar controles en el momento de la escritura es más complicado. Algunos equipos utilizan registros de esquema junto con flujos de datos de tipo CDC (Debezium + Schema Registry). Otros aplican dichos controles en la capa de transformación (el bloque `contract` de dbt, las verificaciones a nivel de columna de SQLMesh). La solución más eficaz consiste en validar el esquema en la fuente transaccional, es decir, en la base de datos del productor, incluso antes de que los datos salgan de allí.

## Comparativa de soluciones

No existe un proveedor único de *contrato de datos*. Esta categoría se refiere más bien a las prácticas y a los elementos que sirven como vínculo entre las herramientas.

| Enfoque | Ideal para | Ventaja | Desventaja |
|---|---|---|---|
| **Contratos de modelo dbt** | Equipos centrados en dbt | Nativo, sencillo, establece contratos en los modelos del almacén de datos | Detecta problemas más adelante en el flujo de trabajo — demasiado tarde para ciertos tipos de fallos |
| **Registros de esquemas (Confluent, Apicurio)** | Arquitecturas basadas en eventos (Kafka, Pulsar) | Aplica controles en los límites de los eventos, difícil de eludir | Genera sobrecarga operativa, requiere adopción cultural |
| **Gable.ai, Specmesh, DataContract.com** | Plataformas de contratos para proyectos nuevos | Diseñadas específicamente, independientes del lenguaje de esquemas | Es una categoría reciente, la profundidad de integración varía |
| **Verificaciones personalizadas de CI** | Equipos con sólida ingeniería de plataformas | Control total, se integra bien con la cadena de herramientas existente | Requiere inversión para implementarlas de manera eficaz |
| **Soda / Great Expectations** | Aseguramiento de calidad como práctica complementaria | Están maduros, validan los datos y no solo los esquemas | No son contratos en el sentido estricto — se acercan más a la calidad de datos |

**Los contratos de modelo de dbt** constituyen el punto de partida más práctico para los equipos centrados en el almacén de datos. Permite aplicar controles de esquema en las tablas orientadas al consumidor, mediante un único bloque de configuración por modelo. Aunque no resuelve los problemas relacionados con los contratos del lado del productor, sí aborda un problema real de forma económica.

**Los esquemas de registro** son la solución ideal para los sistemas basados en eventos. Si estás utilizando Kafka o tecnologías similares a gran escala, Confluent Schema Registry (o sus alternativas de código abierto) es, en esencia, algo indispensable. El contrato que se utiliza es el esquema, el cual se aplica en el nivel del productor.

**Plataformas de contratos diseñadas específicamente** merecen ser seguidas de cerca. Aunque aún se trata de una categoría incipiente, las mejores de ellas (en particular Gable) están logrando avances reales al cerrar la brecha entre los repositorios de aplicaciones y las plataformas de datos: realizando verificaciones de contratos dentro de la integración continua del productor, y no de la parte consumidora.

**La integración continua personalizada** es adecuada para los equipos que cuentan con la capacidad técnica necesaria. La mayoría, sin embargo, no la tiene.

**Soda y Great Expectations** no son herramientas de contrato, sino herramientas de calidad de los datos. Verifican que la información cumpla con los estándares establecidos una vez que llega al sistema. Son útiles y complementarias, pero no constituyen un sustituto.

## Mi experiencia

> *Para que un contrato funcione, la dirección debe respaldarlo, el productor debe guardarlo en su repositorio y los cambios incompatibles deben bloquear su compilación. He visto especificaciones excelentes que nadie aplicaba porque faltaban esas tres condiciones. Suelo empezar por los contratos de dbt en los datos expuestos a los usuarios. El esfuerzo inicial es mínimo. Si hay suficiente tráfico de eventos, añado un registro de esquemas. Cuando la práctica está asentada, llevo los contratos a los repositorios de los productores. Imponerlos a los equipos de aplicaciones antes de que vean su utilidad suele generar rechazo.*
>
> *— Yoann*

## Para seguir leyendo

- [Los datos como producto](/es/concepts/data-as-a-product)
- [Calidad y observabilidad de los datos](/es/concepts/data-quality-observability)
- [Evolución de esquemas y retrocompatibilidad](/es/concepts/schema-evolution-backwards-compat)
- [Data mesh y responsabilidad por área](/es/concepts/data-mesh)

## Referencias

- *Data Contracts* — Andrew Jones
- Documentación de contratos de modelos dbt
- Resumen del Confluent Schema Registry
