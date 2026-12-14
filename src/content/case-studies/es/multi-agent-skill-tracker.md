---
title: "Seguimiento de competencias con agentes de IA"
slug: "multi-agent-skill-tracker"
client: "Varios agentes de IA mantienen al día las competencias de más de 40 consultores, proponen asignaciones e informan semanalmente a la dirección sobre las necesidades de contratación."
sector: "Consultoría empresarial"
yearStart: 2025
yearEnd: 2026
metrics:
  - {"value": "+15 %", "label": "de utilización del equipo"}
  - {"value": "−22 %", "label": "de tiempo sin proyecto"}
  - {"value": "3", "label": "regiones cubiertas"}
relatedConcepts:
  - "multi-agent-orchestration"
  - "agent-evaluation-frameworks"
  - "deterministic-guardrails"
---

## El problema

Una consultora con más de cuarenta especialistas sénior en tres regiones tenía dificultades para responder a dos preguntas básicas. ¿Qué sabe hacer cada persona hoy? ¿A quién conviene asignar el próximo proyecto?

La información estaba dispersa entre currículos, informes de cierre, hojas de asignación y la memoria de tres responsables regionales. En cuanto se anotaba, empezaba a quedarse desfasada. El proyecto se lo llevaba la persona que el responsable tenía más presente. Otra, a dos husos horarios de distancia, seguía sin proyecto. El coste visible era el tiempo sin asignación. Había otro más difícil de detectar. Las propuestas comerciales omitían capacidades que la empresa sí tenía y los planes de contratación se basaban en impresiones.

## La arquitectura

Organizamos el sistema en tres niveles, con agentes especializados y reglas deterministas que limitan sus acciones.

Los **agentes de extracción** leen documentos que la consultora ya prepara, como resúmenes de proyectos, notas de cierre y anexos de propuestas. Proponen registros del tipo «X dirigió una migración de dbt para un cliente del comercio minorista, nivel avanzado». Cada registro incluye una fuente y una puntuación de confianza. Sin una fuente, el registro no puede entrar en el grafo.

Una **capa de conciliación** integra los registros en un grafo común de competencias. Aplica reglas deterministas y una clasificación de competencias con control de versiones. Si hay dudas sobre la correspondencia entre dos registros, una persona la revisa antes de fusionarlos.

Dos **agentes de asignación y análisis de necesidades** consultan el grafo. Uno propone equipos para los proyectos entrantes y explica la selección. El responsable puede revisarla y modificarla. El otro compara las competencias disponibles con las que exigirán los próximos proyectos. Semanalmente entrega a la dirección una página con las carencias, el exceso de capacidad y las consecuencias para la contratación.

Cada acción queda registrada y se puede evaluar y deshacer. Cuando un agente se equivoca, sabemos qué registro utilizó, de qué fuente procedía y qué regla se aplicó para integrarlo.

## Cómo se organiza el trabajo

El sistema se incorporó al trabajo habitual con un responsable, un acuerdo de nivel de servicio y dos revisiones periódicas. La dirección analiza el informe semanal. Cada responsable regional dedica unos veinte minutos al mes a verificar las competencias de sus equipos en el grafo. Así se ahorra volver a rellenar hojas de cálculo.

## Los resultados

En tres trimestres, la tasa de utilización del equipo subió un 15 % y el tiempo medio sin proyecto bajó un 22 %. La mayor parte de la mejora se debió a que asignar consultores a proyectos de otras regiones se convirtió en una práctica habitual. La dirección revocó dos decisiones de contratación al comprobar que ya contaba con esas competencias en otra región. Pudo concentrarse en decidir a qué proyectos dar prioridad.

## Qué haría de otra manera

Al principio dediqué demasiado tiempo a perfeccionar la extracción y muy poco a facilitar las correcciones. Los responsables empezaron a confiar en el sistema cuando vieron que sus cambios se conservaban y se reflejaban en las recomendaciones. Esa función llegó en el quinto mes. Debería haber estado lista en el primero. Permitir que una persona corrija al agente y vea el efecto de su intervención es una parte esencial del producto.

## Conceptos relacionados

- [Orquestación de varios agentes de IA](/es/concepts/multi-agent-orchestration)
- [Evaluación de agentes de IA](/es/concepts/agent-evaluation-frameworks)
- [Controles deterministas para agentes de IA](/es/concepts/deterministic-guardrails)
