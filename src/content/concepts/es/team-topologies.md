---
title: "Organización de equipos de datos e IA"
slug: "team-topologies"
cluster: "data-engineering"
depth: "intermediate"
definition: "La organización de los equipos define quién crea la infraestructura común, quién responde de los productos de datos y cómo ayudan los especialistas a los equipos a ganar autonomía."
readingTime: "9 min"
lastReviewed: "2026-Q2"
---

## En qué consiste

La topología del equipo es la forma en que se organizan las personas alrededor del trabajo. El marco de trabajo “Team Topologies” (Skelton & Pais) define cuatro tipos de equipos —alineados con flujos, basados en plataformas, de apoyo y de subsistemas complejos—, así como los patrones de interacción entre ellos.

En el ámbito de los datos y la IA, la pregunta es: ¿quién es el dueño de la plataforma, quién es el dueño de los productos, quién es el dueño de los sistemas de agentes de IA, y cómo colaboran? Una topología inadecuada genera cuellos de botella, trabajo duplicado y un equipo de datos con el que nadie quiere trabajar. Una topología adecuada, en cambio, potencia los resultados.

## Por qué importa

A los líderes en el área de datos se les contrata o se les despide según sus resultados. Los resultados son fruto del trabajo en equipo. La estructura del equipo determina qué tipo de resultados son posibles.

Un equipo completamente centralizado formado por diez personas que atienda a una empresa de 500 empleados será un cuello de botella, sin importar el talento disponible. Un modelo completamente descentralizado sin equipo dedicado a la plataforma generará una calidad inconsistente y una infraestructura duplicada. El modelo basado en un centro de coordinación con ingenieros de análisis integrados y un pequeño equipo de plataforma es el que funciona bien para la mayoría de las organizaciones con entre 200 y 5,000 empleados.

La IA agéntico vuelve a cambiar las reglas del juego. Los sistemas de agentes de IA abarcan los ámbitos de los datos, el aprendizaje automático y la ingeniería de software. Una organización dedicada exclusivamente a los datos no puede implementarlos. Una organización dedicada únicamente al aprendizaje automático no cuenta con los datos necesarios. Los equipos que logran poner en producción sistemas de agentes de IA suelen contar con un pequeño equipo interdisciplinario que tiene una responsabilidad claramente definida.

## Cómo funciona

Cuatro topologías comunes, cada una adecuada para una etapa y escala diferentes.

**Equipo de datos centralizado (etapas 0–2):**
Un único equipo —formado por analistas, ingenieros y un líder— atiende a toda la empresa. Funciona con menos de 100 personas. La cantidad supera las 200 cuando la cola de solicitudes se alarga demasiado.

**Estructura tipo hub y spoke (etapas 2–3):**
El equipo de la plataforma central se encarga de la infraestructura (almacén de datos, orquestador, herramienta de BI y mecanismos de gobernanza). Los ingenieros de análisis integrados forman parte de los equipos por área de negocio (Ventas, Finanzas, Producto) y son responsables de los productos de datos de su área. El equipo central se ocupa de los estándares, mientras que los ingenieros integrados se encargan de la implementación. Esta es la topología más común y estable para equipos con entre 200 y 2,000 personas.

**Propiedad de dominio de tipo malla (etapas 3–4):**
Los dominios son responsables de sus productos de datos de principio a fin, incluyendo los flujos de datos y los controles de calidad. El equipo de la plataforma central se dedica únicamente a la infraestructura, la gobernanza y los estándares. Este enfoque solo funciona cuando los equipos de dominio cuentan con una verdadera capacidad de ingeniería y el apoyo de la dirección. Requiere un esfuerzo considerable para implementarlo, pero resulta extremadamente eficaz una vez en funcionamiento.

**Equipo agéntico (modelo de superposición):**
Un pequeño equipo formado por un líder técnico, un ingeniero de ML, un ingeniero de análisis, un gerente de producto y un experto en el dominio correspondiente. Funciona de manera algo independiente de la topología habitual, siendo responsable del manejo completo de un sistema agéntico específico. Es el modelo ideal para la IA agéntica en entornos de producción: las habilidades de sus miembros trascienden las fronteras tradicionales.

El equipo de la plataforma es indispensable una vez que se superan las 50 personas. Él se encarga del almacén de datos, del orquestador, de los estándares del proyecto dbt, del catálogo, de la capacidad de observabilidad, de las políticas de gobernanza y del seguimiento del coste. Sin él, cada equipo tendría que volver a crear todo desde cero.

## Comparativa de soluciones

Aquí no hay proveedores; las opciones son de tipo organizacional. Las herramientas de soporte que hacen que cada topología sea viable:

| Topología | Herramientas de implementación |
|---|---|
| Centralizada | Cualquier stack moderno |
| Hub-and-spoke | Catálogo (Atlan, Unity), proyecto dbt compartido, RBAC, capa semántica |
| Malla | Catálogo robusto, contratos, gobernanza computacional federada, Unity Catalog |
| Equipo agente | Almacén de vectores, marco de trabajo de agentes (LangGraph, AutoGen), herramienta de evaluación, seguimiento dedicado de costos |

## Mi experiencia

> *En una empresa de entre 200 y 2.000 personas, prefiero un equipo central de tres a seis especialistas que se ocupe de la plataforma, la infraestructura y las normas. Los ingenieros de analítica integrados en las áreas de negocio se responsabilizan de los productos de datos. Así los equipos pueden entregar de forma autónoma con criterios comunes. Solo avanzo hacia un data mesh cuando las áreas demuestran que pueden asumir la ingeniería, normalmente con un ingeniero experimentado y el respaldo explícito de la dirección. Para los agentes de IA formo pequeños equipos multidisciplinares que gestionan su entorno de ejecución, sus evaluaciones y su hoja de ruta. Una estructura solo existe cuando se aplica en el trabajo diario.*
>
> *— Yoann*

## Para seguir leyendo

- [Data mesh y responsabilidad por área](/es/concepts/data-mesh)
- [Los datos como producto](/es/concepts/data-as-a-product)
- [Niveles de madurez de DataOps](/es/concepts/dataops-maturity)
- [Orquestación de varios agentes de IA](/es/concepts/multi-agent-orchestration)

## Referencias

- *Team Topologies* — Skelton & Pais
- Retrospectivas del modelo de Spotify
- Estudios de caso de la organización de datos de DPG Media
