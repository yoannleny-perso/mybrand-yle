---
title: "Cómo ampliar un equipo internacional de datos"
slug: "global-data-ops-scaling-model"
client: "Cómo distribuir el trabajo, aclarar responsabilidades y controlar los plazos de entrega de un equipo de 40 especialistas en tres regiones."
sector: "Grupo internacional"
yearStart: 2023
yearEnd: 2025
metrics:
  - {"value": "40+", "label": "especialistas a mi cargo"}
  - {"value": "3", "label": "regiones"}
  - {"value": "4", "label": "trimestres hasta estabilizar el modelo"}
relatedConcepts:
  - "team-topologies"
  - "data-as-a-product"
  - "dataops-maturity"
---

## El problema

En dieciocho meses, el equipo pasó de doce a cuarenta personas repartidas entre Europa continental, el Reino Unido y un tercer centro regional. Todas las solicitudes seguían pasando por los mismos dos arquitectos con experiencia. A medida que crecía la plantilla, se alargaban los plazos de entrega. Los primeros en irse fueron algunos de los mejores ingenieros, quienes más sufrían las trabas del día a día.

La dirección quería saber si convenía contratar a más gente. Con esa estructura habríamos ganado capacidad durante un trimestre, pero después el coste de coordinación habría superado el beneficio.

## La arquitectura

Rediseñamos la estructura de los equipos, el reparto de funciones y la forma de medir las entregas.

**Equipos.** Formamos grupos de cinco a siete personas por área de negocio. Cada grupo se ocupa de varios productos de datos de principio a fin. Un equipo de plataforma desarrolla los servicios y herramientas comunes. Sus prioridades se deciden en función de los obstáculos que más retrasan a los demás equipos.

**Funciones.** Aclaramos el papel de los ingenieros de analítica que trabajan con Producto, el de los ingenieros de plataforma y el de un pequeño grupo de arquitectura que revisa los diseños. Los dos arquitectos por los que antes pasaba todo dejaron la ejecución en manos de los equipos y se centraron en revisar las soluciones. Fue el cambio más difícil y el que más valor aportó.

**Seguimiento.** Creamos un sistema interno para medir el tiempo de entrega y de revisión por equipo, la carga de incidencias y el cumplimiento de los acuerdos de servicio de cada producto. En la reunión mensual, cada grupo observa cómo evolucionan sus indicadores y decide qué mejorar. El objetivo es mejorar el trabajo colectivo sin evaluar a cada persona por separado.

## Cómo se organiza el trabajo

Mantuvimos tres reuniones periódicas. Cada grupo planifica la semana. Una vez al mes revisamos los datos de entrega. Una vez por trimestre comprobamos si la estructura sigue siendo la adecuada para el trabajo pendiente. Eliminamos las demás reuniones porque restaban tiempo a las mismas personas a las que queríamos ayudar.

## Los resultados

Al cabo de cuatro trimestres, el volumen de entregas por persona volvió al nivel de cuando el equipo tenía la mitad de integrantes. La carga de trabajo se equilibró entre regiones al dejar de asignar las responsabilidades según la proximidad horaria.

Los dos arquitectos dejaron de ser el cuello de botella. Uno de ellos me dijo más tarde que el sistema de revisiones le había devuelto su trabajo. La estructura resistió la salida de dos responsables de equipo. Esa fue la prueba decisiva de que la organización podía funcionar sin depender de los conocimientos de unas pocas personas.

## Qué haría de otra manera

Detallaría por escrito las responsabilidades de quien dirige cada grupo desde el principio. Dos de los primeros responsables pensaban que el ascenso solo suponía un cambio de título. En realidad, cambiaba su trabajo. Las dos conversaciones fueron bien, pero tuvieron lugar en el cuarto mes. De haberlas tenido en el primero, sus equipos se habrían ahorrado un trimestre de incertidumbre.

## Conceptos relacionados

- [Organización de equipos de datos e IA](/es/concepts/team-topologies)
- [Los datos como producto](/es/concepts/data-as-a-product)
- [Niveles de madurez de DataOps](/es/concepts/dataops-maturity)
