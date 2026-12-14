---
title: "Federación y virtualización de datos"
slug: "data-federation-virtualization"
cluster: "data-architecture"
depth: "intermediate"
definition: "La federación permite consultar varios sistemas con una sola consulta. La virtualización los presenta mediante una interfaz común."
readingTime: "8 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

La federación de datos consiste en que un motor de consultas puede leer desde múltiples fuentes físicas —un banco de datos Postgres, un almacén de datos Snowflake, un bucket S3 con archivos Parquet, una API SaaS— y devolver un único conjunto de resultados. Los datos nunca se mueven. El motor envía los filtros a cada fuente, une los resultados parciales en memoria y devuelve una tabla unificada.

La virtualización de datos es la disciplina más amplia. Incluye la federación, pero también abarca la abstracción semántica, el caché y el control de acceso a fuentes heterogéneas. Trino, Starburst, Dremio, Denodo y las tablas externas de Snowflake se encuentran todos en algún punto de este espectro.

Esto no es lo mismo que ELT ni que la replicación. La replicación copia los datos a un destino según un horario establecido. La federación, en cambio, consulta los datos directamente en el lugar donde se encuentran en el momento de la lectura.

## Por qué importa

Tres situaciones reales hacen que la federación sea valiosa.

Lo primero son los datos regulados que no pueden salir de su origen: los registros de pacientes que deben permanecer dentro de una VPC hospitalaria, los datos de clientes de la UE que no pueden ser transferidos a un almacén de datos en EE. UU., y los datos provenientes de fusiones y adquisiciones que se encuentran en la infraestructura de una empresa adquirida que aún no controlas. La federación permite a los analistas realizar consultas sin infringir las restricciones de residencia.

El segundo aspecto es el prototipado rápido. Antes de invertir en un flujo de datos completo, permites que los analistas exploren las uniones federadas, validen que una métrica sea significativa y, posteriormente, conviertan las consultas más efectivas en flujos de datos materializados. Esto acorta el ciclo que va desde la formulación de una pregunta hasta la obtención de pruebas al respecto.

El tercero es el «long tail». Decenas de herramientas SaaS pequeñas generan datos que, aunque ocasionalmente son útiles, rara vez justifican la creación de un flujo de datos completo. La federación te permite obtener acceso de lectura con un coste operativo muy bajo.

El error consiste en considerar la federación como un sustituto de un verdadero almacén de datos. Pero no lo es. Las uniones federadas entre fuentes remotas son lentas, costosas y frágiles cuando hay alto volumen de trabajo. Cualquiera que haya intentado crear un panel de control ejecutivo basado en tres API federadas lo ha aprendido a la fuerza.

## Cómo funciona

Un motor de federación ofrece una interfaz SQL y un catálogo de conectores. Cuando llega una consulta, el motor la analiza, determina en qué fuente se encuentran las tablas correspondientes y descompone la consulta en subconsultas específicas para cada fuente. Envía hacia la fuente los predicados que esta puede procesar de forma nativa —filtros, agregaciones simples, uniones dentro de la misma fuente— y recupera únicamente las filas que necesita para combinarlas.

El rendimiento depende casi en su totalidad de la aplicación de predicados y de cuántos datos deben transmitirse por la red. Una consulta que filtre 1 mil millones de filas hasta quedarse con 10,000 dentro de Postgres antes de unirse a Snowflake será rápida. Una consulta que extraiga 1 mil millones de filas de Postgres para unirlas en memoria se bloqueará.

Las capas de caché (las reflexiones de Dremio, las vistas en caché de Starburst y Trino con caché de resultados) materializan los caminos de consulta más utilizados para acelerar las peticiones repetidas. Es aquí donde la virtualización comienza a fundirse con el concepto de lakehouse: en cierto punto, al haber copiado suficientes datos, es prácticamente lo mismo que haber creado un flujo de datos adecuado.

## Comparativa de soluciones

| Motor | Ideal para | Puntos fuertes | Puntos débiles |
|---|---|---|---|
| **Trino** (código abierto) | Federaciones autohospedadas que integran múltiples fuentes | Más de 50 conectores, una comunidad activa y sin dependencias de proveedores | Gestionarlo por cuenta propia implica un trabajo considerable |
| **Starburst** | Federaciones empresariales con controles de gobernanza y acuerdos de nivel de servicio | Basado en Trino pero gestionado por terceros, acceso basado en roles e insights de consultas | Los costos aumentan rápidamente a gran escala |
| **Dremio** | Federaciones con características de tipo Lakehouse que incluyen mecanismos de reflejo (caché) | Nativo de Iceberg, con una capa semántica integrada | Tiene una biblioteca de conectores más pequeña que Trino |
| **Denodo** | Entornos con estricta gobernanza y sectores regulados | Un catálogo de datos y un seguimiento de linaje muy desarrollados | Tiene un enfoque más orientado a entornos empresariales, es lento para implementar cambios y es costoso |
| **Tablas externas de Snowflake / Tablas Iceberg** | Federaciones estrechamente vinculadas a Snowflake | No se necesita operar un sistema adicional, ya que está gestionado por Snowflake | Están limitadas a lo que Snowflake puede leer |

**Trino** es la solución de código abierto por defecto. La mayoría de las opciones gestionadas (Starburst, AWS Athena, Google BigLake) utilizan, en realidad, Trino o Presto como base. Si cuentas con los recursos técnicos necesarios, tener Trino autogestionado en Kubernetes es una opción muy viable.

**Starburst** integra Trino con la capa operativa que la mayoría de los equipos necesitan: caché, gobernanza, enrutamiento de consultas y soporte. Es la opción ideal si deseas federación sin tener que gestionar un clúster de consultas.

**Dremio** se inclina aún más hacia el modelo lakehouse: sus reflejos (semánticos y materializados) son muy útiles para cargas de trabajo de BI. Es una excelente opción si tu caso de uso de federación se basa principalmente en Iceberg además de algunas fuentes externas.

**Denodo** es la opción tradicional para empresas grandes. Si perteneces a una empresa de la lista Fortune 500 con requisitos estrictos de gobernanza y un largo proceso de adquisición, siempre está en la lista de candidatos. De lo contrario, suele resultar demasiado complejo de utilizar.

**Las tablas externas de Snowflake y las tablas Iceberg** no son un motor de federación, pero abarcan un segmento importante de casos de uso: leer desde S3, leer Iceberg en un catálogo externo, todo sin salir de Snowflake. Para las organizaciones centradas en Snowflake, esto suele ser suficiente.

## Mi experiencia

> *Reservo la federación para necesidades concretas, como datos que deben permanecer en su región, muchas fuentes pequeñas o los primeros prototipos. Todos los equipos que he visto alimentar un panel de dirección con consultas federadas en directo han acabado reconstruyendo el flujo de datos. Empiezo por las tablas externas de Snowflake o Databricks. Considero Trino o Starburst si de verdad necesito consultar cinco fuentes o más en el momento de la lectura. Para una métrica crítica, materializo el resultado.*
>
> *— Yoann*

## Para seguir leyendo

- [Componentes de una plataforma de datos moderna](/es/concepts/modern-data-stack)
- [Formatos abiertos de tabla con Iceberg, Delta y Hudi](/es/concepts/open-table-formats)
- [Data mesh y responsabilidad por área](/es/concepts/data-mesh)
- [Arquitecturas de datos en varias regiones](/es/concepts/multi-region-data-architectures)

## Referencias

- Documentación de Trino — `trino.io/docs`
- Visión general de la arquitectura Starburst
- Documento técnico sobre reflections en Dremio
