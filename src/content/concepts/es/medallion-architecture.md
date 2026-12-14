---
title: "Arquitectura de medallón"
slug: "medallion-architecture"
cluster: "data-architecture"
depth: "intermediate"
definition: "En un lakehouse con arquitectura de medallón, tres capas separan los datos brutos, los datos validados y las métricas de negocio."
readingTime: 11
lastReviewed: "2026-03-15"
---

## En qué consiste

La arquitectura de medallón organiza un lakehouse en tres capas. En una se conservan los datos originales, en otra se comprueba su calidad y en la última se preparan para usos concretos. Los nombres bronce, plata y oro indican el grado de preparación de los datos.

Databricks popularizó el término. El principio se parece a las etapas de recepción, preparación y entrega de los almacenes tradicionales. En un lakehouse, el almacenamiento y el cálculo están separados. Los analistas que trabajan con SQL, los modelos predictivos y los agentes de IA pueden utilizar los mismos datos.

## Por qué importa

Cuando todas las tablas se parecen, cuesta saber cuáles han pasado los controles. Un equipo puede acabar elaborando un informe financiero a partir de datos en bruto o limpiando por segunda vez datos ya depurados.

Cada capa ofrece una garantía.

1. **Bronce conserva el original.** Los procesos se pueden repetir a partir de los datos recibidos.
2. **Plata garantiza la coherencia.** Se aplican los esquemas, se comprueba la calidad y se conserva el historial.
3. **Oro prepara los datos para un uso concreto.** Los nombres y los cálculos utilizan el vocabulario del negocio.

Así, basta con preguntar *en qué capa está la cifra* para saber qué controles ha pasado.

## Cómo funciona

### Bronce — conservar los datos originales

Los datos se añaden tal como llegan. Solo permito dos tipos de cambios. Los técnicos, como convertir JSON a Parquet, ahorran espacio. Los de auditoría añaden la hora de recepción, el origen y el identificador de la ejecución. El esquema puede aplicarse al leer los datos. Los registros quedan intactos.

En esta fase evito eliminar duplicados, convertir tipos o filtrar filas. Si algo falla más adelante, tendremos que reconstruir exactamente lo que envió la fuente.

### Plata — validar y unificar

Cada carga comprueba los tipos, las claves externas y las reglas de calidad. En esta capa se relacionan las fuentes, se unifican las dimensiones comunes y se conserva el historial. Aquí decidimos cómo capturar los cambios (CDC) y cómo gestionar las dimensiones de cambio lento (SCD).

Las tablas llevan nombres de entidades de negocio, como clientes, pedidos, empleados o contratos. El usuario ya no tiene que conocer el nombre técnico de la fuente, por ejemplo `salesforce_account` o `hr_employees_v2`.

### Oro — preparar los datos para cada uso

Una misma tabla de plata puede alimentar un esquema en estrella para BI, una tabla desnormalizada para aprendizaje automático, un conjunto de datos agregados para informes o una vista materializada para un panel que necesita responder con rapidez.

Procuro que las tablas de oro sean fáciles de recalcular y retirar. Si un equipo pide una vista, la creamos en esta capa. Cuando deja de usarla, podemos eliminarla sin afectar a la capa de plata.

### Orquestar el paso entre capas

Los traslados deben ser automáticos, observables e idempotentes. Es decir, repetir una ejecución con los mismos datos de entrada debe producir el mismo resultado. Para cada tabla pido un responsable, un objetivo de actualización, un contrato de calidad y trazabilidad hasta la capa de bronce. Sin esas garantías, los nombres de las capas sirven de poco.

## Comparativa de soluciones

Las plataformas se distinguen por sus formatos de almacenamiento, motores de cálculo, controles de gobernanza y formas de facturación.

| Aspecto | Databricks | Snowflake | BigQuery |
|---|---|---|---|
| **Modelo de almacenamiento** | Delta Lake (abierto) en almacenamiento de objetos en la nube | Tablas nativas de Snowflake o tablas Apache Iceberg | Almacenamiento nativo de BigQuery o tablas Iceberg en Cloud Storage |
| **Modelo de cómputo** | Clústeres basados en Spark; almacenes SQL sin servidores; motor Photon | Almacenes virtuales con escalado automático; opciones sin servidores y dedicadas | Totalmente sin servidores; facturación por cuotas o a demanda |
| **Estrategia de precios** | Consumo de DBU + infraestructura en la nube | Consumo de créditos (cómputo) + almacenamiento | Bytes escaneados a demanda o capacidad reservada |
| **Ideal para** | Cargas de trabajo intensivas de aprendizaje automático e IA, equipos de ingeniería de datos expertos en programación | Equipos de análisis que valoran la facilidad de uso de SQL y la gestión automática | Organizaciones ya en GCP, análisis ad hoc y ML a través de Vertex |
| **Aspectos a tener en cuenta** | Sobrecarga en la gestión de clústeres; riesgo de separación entre tareas de ML y SQL si no se tiene cuidado | Costos de salida de datos y almacenamiento en capas de gran tamaño | Competencia por cuotas bajo carga concurrente; sorpresas en los precios |
| **Mi experiencia** | Plataforma principal en la mayoría de los proyectos | Se utiliza como capa de almacenamiento en arquitecturas híbridas | Se emplea en organizaciones nativas de GCP |

**Databricks.** El formato Delta Lake y Unity Catalog encajan bien con la arquitectura de medallón. Spark y Photon se ocupan de las transformaciones complejas entre bronce y plata. Los almacenes SQL sin servidor permiten consultar la capa de oro sin administrar clústeres. Con Databricks SQL y Lakehouse Federation, la plataforma también puede atender las necesidades de los equipos de BI.

**Snowflake.** Las tablas Iceberg y las tablas externas permiten implementar las tres capas en un entorno familiar para los equipos que trabajan con SQL. Las capas de plata y oro son sencillas de gestionar. Para la de bronce, cuando el volumen es muy alto, vigilo el coste del almacenamiento y el uso de tablas externas. Time Travel, la clonación sin copia y las funciones de gobernanza son especialmente útiles para el análisis.

**BigQuery.** El modelo sin servidor evita tener que administrar clústeres. BigLake e Iceberg permiten estructurar las capas, Looker facilita el acceso a las métricas de oro y Vertex AI se integra con los procesos de aprendizaje automático. Conviene diseñar bien las consultas porque las exploraciones que recorren grandes volúmenes de datos pueden resultar costosas.

## Mi experiencia

> *Suelo elegir Databricks para una arquitectura de medallón que incorpora desde el principio aprendizaje automático y agentes de IA. Prefiero Snowflake si el equipo trabaja sobre todo con SQL, pesan más la gobernanza y la facilidad de uso que el rendimiento del entrenamiento y un equipo pequeño puede ahorrar tiempo de administración. Para un equipo reducido que ya trabaja en Google Cloud, consideraría BigQuery. La arquitectura es la misma. La plataforma depende de quién va a mantenerla.*
>
> *— Yoann*

---

## Para seguir leyendo

- [¿Lago de datos, almacén o lakehouse?](/es/concepts/data-lake-vs-warehouse-vs-lakehouse)
- [Formatos abiertos de tabla con Iceberg, Delta y Hudi](/es/concepts/open-table-formats)
- [Los datos como producto](/es/concepts/data-as-a-product)

## Caso práctico

- [Arquitectura de medallón para un grupo internacional](/es/work/enterprise-medallion-stack)

## Referencias

- *Databricks: What is a Medallion Architecture* — databricks.com/glossary/medallion-architecture
- *Building the Lakehouse* — Bill Inmon y Mary Levins
- *The Data Engineering Cookbook* — Andreas Kretz
