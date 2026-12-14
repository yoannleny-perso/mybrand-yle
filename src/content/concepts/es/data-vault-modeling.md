---
title: "Modelado con Data Vault"
slug: "data-vault-modeling"
cluster: "data-architecture"
depth: "intermediate"
definition: "Data Vault separa los identificadores de negocio, las relaciones entre ellos y el historial de sus atributos."
readingTime: 8
lastReviewed: "2026-03-15"
---

## En qué consiste

Data Vault es una metodología de modelado desarrollada por Dan Linstedt que descompone el almacén de datos en tres constructos primitivos: **hubs** (claves de negocio), **links** (asociaciones entre claves de negocio) y **satélites** (atributos descriptivos que pueden cambiar con el tiempo). Cada uno de estos constructos tiene una responsabilidad específica y se carga siguiendo patrones estrictos de inserción únicamente, lo que permite conservar un historial de auditoría completo.

El patrón se encuentra entre las capas de bronce en estado bruto y las capas de oro consumible; por lo general, actúa como la capa de plata en una arquitectura de medallón, dirigida a organizaciones que necesitan sus propiedades específicas.

## Por qué importa

Data Vault es la solución a dos problemas concretos:

1. **Cambio frecuente de fuentes.** Agregar un nuevo sistema de origen, dejar de utilizar uno o integrar una adquisición solo requiere incorporar nuevos satélites, no reestructurar los modelos existentes.
2. **Auditoría regulatoria.** La carga exclusiva de datos y el historial completo permiten reconstruir el estado de cualquier entidad empresarial en cualquier momento, lo cual es algo indispensable en la banca, los seguros, de la salud y en algunas áreas de la farmacéutica.

Fuera de esos contextos, Data Vault suele ser un exceso. Tiene un coste más elevado de implementación y uso que los esquemas en estrella, y la complejidad de integración que resuelve no es el problema que tienes.

## Cómo funciona

- **Hubs**: una fila por cada clave de negocio única (ID de cliente, SKU del producto). Solo se incluyen la clave, un hash, una marca de tiempo de carga y la fuente del registro. No hay atributos descriptivos.
- **Links**: relaciones muchos-a-muchos entre hubs (una venta vincula un hub de cliente con un hub de producto). Solo se permiten inserciones.
- **Satellites**: atributos descriptivos asociados a hubs o links. Solo se permiten inserciones, con columnas *effective-from* y *effective-to*. La historización de tipo 2 está integrada por defecto.

La carga es paralelizable porque, en el momento de la carga, los hubs, los enlaces y los satélites no presentan dependencias de clave foránea entre sí. El consumo, en cambio, es más complicado: Data Vault está diseñado para ingenieros, no para analistas. La mayoría de las implementaciones exponen una “capa de presentación” denormalizada (a menudo esquemas en forma de estrella) sobre Vault para realizar las consultas reales.

## Comparativa de soluciones

| Criterio | dbtvault (ahora AutomateDV) | VaultSpeed | WhereScape | Snowflake con dbt |
|---|---|---|---|---|
| **Formato** | Paquete de dbt | Automatización de Data Vault como servicio | Herramientas empresariales | Modelos de dbt a medida |
| **Uso** | Equipos que ya usan dbt | Data Vault a gran escala con poco código | Empresas que ya usan WhereScape | Equipos que prefieren programar |
| **Limitación** | Mucho código | Dependencia del proveedor | Implantación compleja | Hay que recrear algunas funciones |

**AutomateDV (anteriormente dbtvault).** La opción por defecto para los equipos que priorizan el código y ya utilizan dbt. Está maduro, está bien documentado y se emplea ampliamente en producción.

**VaultSpeed.** Una excelente solución para equipos empresariales que necesitan DV pero no quieren escribir código manualmente. Genera los patrones de carga de forma automática.

**WhereScape.** La opción empresarial tradicional: sólida si ya está en uso; rara vez es la compra adecuada en 2026.

## Mi experiencia

> *Data Vault resuelve problemas concretos en sectores regulados que integran muchas fuentes. Lo elijo cuando lo justifican las exigencias de auditoría y la frecuencia de los cambios. En otros casos prefiero un modelo dimensional en la capa de plata, con contratos precisos y, si hace falta, dimensiones de cambio lento de tipo 2. Me quedo con el modelo más sencillo que cumpla los requisitos.*
>
> *— Yoann*

---

## Para seguir leyendo

- [Esquemas en estrella, copo de nieve y constelación](/es/concepts/star-snowflake-galaxy-schemas)
- [Dimensiones de cambio lento](/es/concepts/slowly-changing-dimensions)
- [Arquitectura de medallón](/es/concepts/medallion-architecture)
