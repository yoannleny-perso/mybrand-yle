---
title: "Evolución de esquemas y retrocompatibilidad"
slug: "schema-evolution-backwards-compat"
cluster: "data-engineering"
depth: "intermediate"
definition: "La retrocompatibilidad permite modificar la estructura de los datos sin interrumpir las aplicaciones que ya los utilizan."
readingTime: "7 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

La evolución del esquema se refiere a la gestión de los cambios. Las tablas van incorporando más columnas. Los payloads de eventos adquieren nuevos campos. Los tipos pueden volverse más específicos o más amplios. Un `string` puede convertirse en un `enum`. Un campo puede ser renombrado. También es posible que una tabla deje de utilizarse.

La compatibilidad retroactiva implica que los consumidores desarrollados con el esquema anterior sigan funcionando con el nuevo. La compatibilidad forward significa que los productores que utilizan el nuevo esquema generan datos que los consumidores basados en el esquema antiguo pueden seguir leyendo. Una compatibilidad total, en ambas direcciones, constituye el estándar de oro para los sistemas basados en eventos.

Lo difícil no es la ingeniería en sí. Se trata de la disciplina para tratar los esquemas como contratos a largo plazo y modificarlos de manera intencionada.

## Por qué importa

La mayoría de los incidentes relacionados con los datos en entornos de producción se deben a cambios en el esquema realizados sin previo aviso: un cambio de nombre de columna, un ajuste en el tipo de dato, la adición de un campo obligatorio, etc. Tan pronto como el productor envía los datos, el consumidor deja de funcionar adecuadamente y el panel de control se pone en rojo.

La evolución del esquema también representa una limitación en la velocidad de desarrollo. Los equipos que no pueden evolucionar sus esquemas de manera segura o bien lanzan las actualizaciones con lentitud (cada cambio requiere una revisión exhaustiva) o lo hacen de forma imprudente (cada cambio implica un riesgo de que se generen problemas en los procesos posteriores). Por otro lado, aquellos que han invertido en prácticas adecuadas de evolución pueden lanzar actualizaciones diariamente sin temor alguno.

En los sistemas basados en eventos y las plataformas de procesamiento en tiempo real, la evolución del esquema es algo indispensable. Un esquema desalineado en un tema de Kafka no solo daña el panel de control, sino que también puede afectar negativamente a todos los consumidores durante horas.

## Cómo funciona

La taxonomía de compatibilidad es coherente en todos los formatos y registros.

Cambios compatibles con versiones anteriores: los consumidores existentes pueden seguir leyendo los datos nuevos:
- Añadir un campo opcional
- Establecer un valor por defecto en un campo ya existente
- Eliminar un campo que los consumidores no utilizan

Cambios compatibles con versiones anteriores: los nuevos consumidores pueden leer los datos antiguos:
- Eliminar un campo obligatorio (con valor por defecto)
- Añadir un campo obligatorio (con valor por defecto)

Cambios significativos que requieren coordinación:
- Renombrar un campo
- Cambiar el tipo de un campo de forma incompatible
- Eliminar un campo que aún se está utilizando
- Restringir más las condiciones (de permitir valores nulos a no permitirlos)

En el caso de Avro / Protobuf / JSON Schema, el registro garantiza la compatibilidad por tema. En cuanto a los almacenes de datos, los contratos de modelo de dbt y las reglas de evolución de esquema de Iceberg desempeñan un papel similar.

El patrón más eficaz para implementar cambios disruptivos es el enfoque paralelo: se introduce el nuevo campo junto al antiguo, se migran los consumidores uno a uno, se declara obsoleto el antiguo y finalmente se elimina. Aunque es más lento que un corte brusco, resulta drásticamente más seguro.

## Comparativa de soluciones

| Contexto | Herramienta | Comportamiento |
|---|---|---|
| **Basado en eventos (Kafka)** | Confluent Schema Registry, Apicurio | Hace cumplir la compatibilidad en cada esquema publicado; los productores no pueden registrar esquemas incompatibles |
| **Tablas Iceberg** | Iceberg nativo | Permite agregar columnas, eliminar columnas y renombrar columnas sin tener que reescribir los datos; se permite la ampliación de tipos |
| **Tablas Delta** | Delta nativo | Permite agregar columnas y ampliar tipos; el renombrado de columnas se realiza a través del modo de mapeo de columnas |
| **Tablas Hudi** | Hudi nativo | Soporta la evolución de esquemas, con algunas limitaciones en la eliminación de columnas |
| **Contratos de modelos dbt** | dbt | Valida el contrato durante la materialización; interrumpe el proceso de construcción ante cambios incompatibles |
| **SQLMesh** | SQLMesh | El seguimiento a nivel de columna junto con entornos virtuales permiten probar los cambios que podrían causar problemas antes de su despliegue |

**Iceberg** cuenta con la evolución de esquema más sólida entre los formatos de tabla abiertos: soporte total para agregar, eliminar, renombrar y ampliar tipos, todo ello sin necesidad de reescribir los archivos de datos subyacentes. Esta es una de las razones por las que se ha convertido en la opción predeterminada para los lakehouse.

**Delta** y **Hudi** son similares, pero existen casos especiales. El modo de mapeo de columnas de Delta es necesario para realizar cambios de nombre; Hudi, por su parte, tiene algunas restricciones en ciertas combinaciones.

En el ámbito del procesamiento en tiempo real de eventos, **Confluent Schema Registry** sigue siendo la opción práctica por defecto. Apicurio representa la alternativa de código abierto.

## Mi experiencia

> *Pido una revisión de código para cada cambio de esquema, una migración en paralelo para todo cambio incompatible y un contrato en el repositorio del productor para cada esquema expuesto. He visto registros de esquemas que los productores acababan eludiendo porque nadie hacía cumplir las reglas. La compatibilidad se comprueba durante la revisión del código. Para un lakehouse prefiero Iceberg porque su gestión de los cambios de esquema reduce el coste de los errores.*
>
> *— Yoann*

## Para seguir leyendo

- [Contratos de datos](/es/concepts/data-contracts)
- [Formatos abiertos de tabla con Iceberg, Delta y Hudi](/es/concepts/open-table-formats)
- [Niveles de madurez de DataOps](/es/concepts/dataops-maturity)
- [Idempotencia y procesamiento exactamente una vez](/es/concepts/idempotency-exactly-once)

## Referencias

- Tipos de compatibilidad del Confluent Schema Registry
- Especificación de evolución de esquemas de Apache Iceberg
- *Designing Data-Intensive Applications* — Martin Kleppmann
