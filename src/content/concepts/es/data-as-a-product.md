---
title: "Los datos como producto"
slug: "data-as-a-product"
cluster: "data-engineering"
depth: "intermediate"
definition: "Un producto de datos responde a las necesidades de usuarios concretos. Un equipo lo mantiene, acuerda niveles de servicio y lo mejora a partir de sus comentarios."
readingTime: "7 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

El dato como producto es un modelo operativo, no una tecnología. Trata cada activo de datos —una tabla, una métrica, un conjunto de datos, un modelo— como un producto que cuenta con un propietario, un consumidor definido, un contrato, un SLA, una hoja de ruta y un ciclo de retroalimentación.

El cambio consiste en pasar de “enviamos flujos de datos” a “enviamos productos”. Un producto tiene un nombre, una versión, documentación, una forma de reportar errores y a alguien cuya función es mejorarlo. Un flujo de datos es un medio para alcanzar un fin. Un producto, en cambio, ya tiene ese fin.

La expresión proviene del concepto de data mesh, pero esta práctica es independiente de dicho modelo. Los equipos centralizados pueden —y deberían— adoptar una mentalidad orientada al producto sin necesidad de comprometerse con una descentralización total del dominio.

## Por qué importa

Tres modos de fallo que el modelo del producto aborda.

El linaje de tablas sin dueño: en cualquier plataforma de datos con más de tres años de antigüedad, existen tablas a las que nadie se hace responsable, panel de control que nadie mantiene, y métricas cuya definición se encuentra en la mente de alguien que se fue hace dos años. El modelo de producto asigna un responsable antes incluso de que el recurso sea creado.

El antipatrón de “pedirle ayuda al equipo de datos”: cuando cada consumidor solicita apoyo al equipo de datos, este se convierte en un cuello de botella y la calidad de los resultados se ve afectada. Los productos que cuentan con documentación, ejemplos y garantías de calidad permiten que los consumidores se atiendan por sí mismos.

Dirección de inversiones: sin un enfoque basado en el producto, el equipo de datos construye lo que solicitó con más insistencia el stakeholder más influyente la semana pasada. Con un enfoque basado en el producto, en cambio, se cuenta con una hoja de ruta, una correcta priorización y la capacidad de decir “no ahora” respaldado por argumentos sólidos.

## Cómo funciona

Un producto de datos debe contener, como mínimo:
- Un nombre y un responsable
- Un contrato (esquema, semántica, SLA, actualidad de los datos)
- Documentación, incluyendo ejemplos
- Un consumidor o segmento de consumidores definido con claridad
- Afirmaciones de calidad verificadas mediante integración continua
- Una forma para que los consumidores informen sobre problemas

Las partes más difíciles son de orden organizativo. ¿Quién es el responsable? ¿Un analista de dominio, un ingeniero de análisis o un gerente de producto? ¿Cómo se prioriza el trabajo? ¿A través de objetivos y resultados trimestrales, de las necesidades expresadas por los consumidores o de una hoja de ruta estratégica? ¿Quién asume los costos? ¿El equipo que genera los datos, el equipo que los utiliza o la plataforma central?

Los equipos que tienen éxito en esto suelen contar con un pequeño equipo de plataforma encargado de la infraestructura y las normas, además de ingenieros de análisis integrados en los equipos de cada área, quienes son responsables de los productos. La centralización extrema tiende a generar dinámicas propias de un servicio de soporte técnico, mientras que la descentralización extrema suele provocar esfuerzos duplicados y una calidad inconsistente.

## Comparativa de soluciones

No existe un proveedor específico de *producto de datos*; esta práctica abarca diversas herramientas.

| Capacidad | Herramientas |
|---|---|
| Catálogo y descubrimiento | Atlan, Alation, Secoda, DataHub, Unity Catalog |
| Aplicación de contratos | Contratos de modelo dbt, Schema Registry, Gable |
| Calidad | Pruebas dbt + Elementary, Monte Carlo, Soda |
| Documentación | dbt docs, Atlan, Notion, personalizada |
| Retroalimentación de los usuarios | Canales de Slack, colas de JIRA, anotaciones de Atlan |

Hoy en día, el catálogo es lo más cercano a un “hub de productos” que existe. **Atlan** y **Unity Catalog** son los dos que más veo como la puerta de entrada: Atlan cuando se busca una experiencia integrada en múltiples plataformas, y Unity Catalog cuando se está comprometido con Databricks y se desea contar con un único plano de gobernanza.

## Mi experiencia

> *He visto a equipos centralizados obtener muy buenos resultados al gestionar los datos como productos. Publicaron catálogos, nombraron responsables y definieron contratos y acuerdos de servicio sin asumir todo el coste de coordinar una organización descentralizada. El data mesh es una de varias opciones. Empiezo con tres o cuatro productos de referencia y les doy todo lo que requiere un producto real. Cuando el método funciona, lo extiendo al resto de la plataforma. Intentar convertir 200 tablas en 200 productos el primer día puede echar a perder una buena idea.*
>
> *— Yoann*

## Para seguir leyendo

- [Data mesh y responsabilidad por área](/es/concepts/data-mesh)
- [Contratos de datos](/es/concepts/data-contracts)
- [Niveles de madurez de DataOps](/es/concepts/dataops-maturity)
- [Organización de equipos de datos e IA](/es/concepts/team-topologies)

## Referencias

- Zhamak Dehghani — *Data Mesh*
- Atlan blog — guías prácticas para el producto de datos
- Resumen del producto Unity Catalog
