import type { Locale } from './localized-site';

export type Illustration = 'layers' | 'network' | 'branch' | 'schema' | 'flow' | 'timeline' |
  'stream' | 'bars' | 'loop' | 'check' | 'plot' | 'search';
type Step = [label: string, explanation: string];
type Example = { question: string; steps: [Step, Step, Step] };
type IllustratedExample = { kind: Illustration } & Record<Locale, Example>;

// Each example follows a single situation. The three labels correspond to
// the three selectable points in ConceptIllustration.
export const conceptExamples: Record<string, IllustratedExample> = {
  'agent-evaluation-frameworks': {
    kind: 'check',
    en: {
      question: "Did the agent actually solve the ticket?",
      steps: [
        ["Answer", "Compare the proposed refund with the expected amount."],
        ["Trace", "Check that the agent read the right order and applied the return policy."],
        ["Regression", "Save the ticket as a test and rerun it before each release."],
      ],
    },
    fr: {
      question: "L’agent a-t-il vraiment résolu la demande ?",
      steps: [
        ["Réponse", "Comparez le remboursement proposé au montant attendu."],
        ["Trace", "Vérifiez que l’agent a consulté la bonne commande et appliqué les règles de retour."],
        ["Régression", "Conservez la demande comme cas de test et rejouez-la avant chaque mise en production."],
      ],
    },
    es: {
      question: "¿Resolvió el agente la solicitud?",
      steps: [
        ["Respuesta", "Compara el reembolso propuesto con el importe esperado."],
        ["Traza", "Comprueba que el agente consultó el pedido correcto y aplicó la política de devoluciones."],
        ["Regresión", "Guarda la solicitud como caso de prueba y repítela antes de cada versión."],
      ],
    },
  },
  'agentic-ai-architecture-patterns': {
    kind: 'branch',
    en: {
      question: "Who decides the next step?",
      steps: [
        ["Workflow", "Known steps run in a fixed order, such as extracting fields from a form."],
        ["Agent", "One model chooses tools as it investigates an unexpected discrepancy."],
        ["Coordinator", "A lead agent assigns independent parts of a task to specialists."],
      ],
    },
    fr: {
      question: "Qui décide de la suite ?",
      steps: [
        ["Processus défini", "Les étapes suivent un ordre fixe, par exemple pour extraire les champs d’un formulaire."],
        ["Agent", "Un modèle choisit ses outils à mesure qu’il examine un écart inattendu."],
        ["Coordinateur", "Un agent répartit les parties indépendantes du travail entre plusieurs spécialistes."],
      ],
    },
    es: {
      question: "¿Quién decide el siguiente paso?",
      steps: [
        ["Flujo definido", "Los pasos siguen un orden fijo, por ejemplo para extraer los campos de un formulario."],
        ["Agente", "Un modelo elige herramientas a medida que investiga una discrepancia inesperada."],
        ["Coordinador", "Un agente reparte las tareas independientes entre varios especialistas."],
      ],
    },
  },
  'ai-governance-frameworks': {
    kind: 'check',
    en: {
      question: "Can this assistant go live?",
      steps: [
        ["Identify", "Record what it does, the data it can access and who owns it."],
        ["Assess", "Review the consequences of a wrong recommendation and decide who must approve it."],
        ["Monitor", "Track incidents and revisit the decision when the model or its scope changes."],
      ],
    },
    fr: {
      question: "Cet assistant peut-il être mis en service ?",
      steps: [
        ["Recenser", "Documentez sa mission, les données accessibles et la personne responsable."],
        ["Évaluer", "Examinez les conséquences d’une erreur et précisez qui doit valider les recommandations."],
        ["Suivre", "Consignez les incidents et réévaluez la décision si le modèle ou son périmètre change."],
      ],
    },
    es: {
      question: "¿Puede entrar en servicio este asistente?",
      steps: [
        ["Identificar", "Registra qué hace, a qué datos accede y quién responde por él."],
        ["Evaluar", "Estudia las consecuencias de una recomendación errónea y decide quién debe aprobarla."],
        ["Supervisar", "Registra los incidentes y revisa la decisión si cambia el modelo o su alcance."],
      ],
    },
  },
  'anomaly-detection-forecasting': {
    kind: 'plot',
    en: {
      question: "Is today’s drop unusual?",
      steps: [
        ["Forecast", "Use the pattern from comparable weekdays to estimate a likely range."],
        ["Observation", "Compare today’s sales with that range. A dip within it may be ordinary."],
        ["Investigation", "A point outside the range deserves a check for missing data or an actual business change."],
      ],
    },
    fr: {
      question: "La baisse du jour est-elle inhabituelle ?",
      steps: [
        ["Prévision", "Utilisez les mêmes jours des semaines précédentes pour estimer une fourchette probable."],
        ["Observation", "Comparez les ventes du jour à cette fourchette. Une baisse peut rester normale."],
        ["Enquête", "Un point hors de la fourchette justifie de chercher des données manquantes ou un changement réel d’activité."],
      ],
    },
    es: {
      question: "¿Es inusual la caída de hoy?",
      steps: [
        ["Previsión", "Usa los mismos días de semanas anteriores para estimar un intervalo probable."],
        ["Observación", "Compara las ventas de hoy con el intervalo. Una bajada puede ser normal."],
        ["Investigación", "Si el valor queda fuera del intervalo, comprueba si faltan datos o si la actividad realmente ha cambiado."],
      ],
    },
  },
  'batch-vs-streaming-vs-micro-batch': {
    kind: 'stream',
    en: {
      question: "When does a payment appear?",
      steps: [
        ["Batch", "A nightly run processes all payments together."],
        ["Micro-batch", "Process a small group every five minutes to refresh a dashboard."],
        ["Streaming", "Process each event as it arrives to flag a suspicious payment."],
      ],
    },
    fr: {
      question: "Quand un paiement apparaît-il ?",
      steps: [
        ["Par lots", "Un traitement nocturne regroupe les paiements de la journée."],
        ["Par microlots", "Un petit lot toutes les cinq minutes suffit pour actualiser un tableau de bord."],
        ["En continu", "Traitez chaque événement à son arrivée pour signaler un paiement suspect."],
      ],
    },
    es: {
      question: "¿Cuándo aparece un pago?",
      steps: [
        ["Por lotes", "Un proceso nocturno reúne todos los pagos del día."],
        ["Por microlotes", "Un pequeño lote cada cinco minutos actualiza el panel de control."],
        ["En continuo", "Procesa cada evento en cuanto llega para detectar pagos sospechosos."],
      ],
    },
  },
  'cdc-change-data-capture': {
    kind: 'timeline',
    en: {
      question: "What changed in the orders table?",
      steps: [
        ["Insert", "Order 42 appears in the database log as a new row."],
        ["Update", "The log records a change from pending to paid."],
        ["Delete", "A deletion event lets a replica remove the same order."],
      ],
    },
    fr: {
      question: "Qu’est-ce qui a changé dans la table des commandes ?",
      steps: [
        ["Insertion", "Le journal de la base enregistre la création de la commande 42."],
        ["Mise à jour", "Le statut passe de « en attente » à « payée »."],
        ["Suppression", "Un événement signale à la réplique qu’elle doit supprimer cette même commande."],
      ],
    },
    es: {
      question: "¿Qué cambió en la tabla de pedidos?",
      steps: [
        ["Inserción", "El registro de la base recoge la creación del pedido 42."],
        ["Actualización", "El estado pasa de «pendiente» a «pagado»."],
        ["Eliminación", "Un evento permite que la réplica elimine el mismo pedido."],
      ],
    },
  },
  'cost-latency-budgeting': {
    kind: 'bars',
    en: {
      question: "Where does a two-second budget go?",
      steps: [
        ["Search", "Finding the right documents takes 0.4 seconds in this example."],
        ["Generate", "Writing the answer takes another 1.2 seconds."],
        ["Margin", "Only 0.4 seconds remain for checks and delivery. A full retry would exceed the budget."],
      ],
    },
    fr: {
      question: "Comment répartir un budget de deux secondes ?",
      steps: [
        ["Recherche", "Dans cet exemple, retrouver les documents prend 0,4 seconde."],
        ["Génération", "La rédaction de la réponse prend 1,2 seconde de plus."],
        ["Marge", "Il reste 0,4 seconde pour vérifier et transmettre la réponse. Tout recommencer dépasserait le délai."],
      ],
    },
    es: {
      question: "¿Cómo repartir dos segundos de espera?",
      steps: [
        ["Búsqueda", "En este ejemplo, encontrar los documentos lleva 0,4 segundos."],
        ["Generación", "Redactar la respuesta lleva otros 1,2 segundos."],
        ["Margen", "Quedan 0,4 segundos para comprobar y enviar la respuesta. Repetir todo el proceso superaría el límite."],
      ],
    },
  },
  'cost-optimization': {
    kind: 'bars',
    en: {
      question: "Which part of the bill can change?",
      steps: [
        ["Queries", "Check how much data the same report scans on each refresh."],
        ["Compute", "Compare time spent processing with time spent waiting for work."],
        ["Storage", "Review old copies and retention rules before deleting anything."],
      ],
    },
    fr: {
      question: "Que peut-on réduire sur la facture ?",
      steps: [
        ["Requêtes", "Vérifiez le volume lu à chaque actualisation du même rapport."],
        ["Calcul", "Comparez le temps de traitement au temps passé en attente."],
        ["Stockage", "Vérifiez les anciennes copies et les règles de conservation avant toute suppression."],
      ],
    },
    es: {
      question: "¿Qué parte de la factura se puede reducir?",
      steps: [
        ["Consultas", "Comprueba cuántos datos lee un informe cada vez que se actualiza."],
        ["Cálculo", "Compara el tiempo de procesamiento con el tiempo de inactividad."],
        ["Almacenamiento", "Revisa las copias antiguas y los plazos de conservación antes de borrar nada."],
      ],
    },
  },
  'dashboard-design-principles': {
    kind: 'bars',
    en: {
      question: "What should a manager see first?",
      steps: [
        ["Result", "Start with the number that guides the decision, such as late deliveries."],
        ["Context", "Compare it with the target and the previous period using the same scale."],
        ["Detail", "Let the reader inspect delays by route before changing a schedule."],
      ],
    },
    fr: {
      question: "Que montrer en premier à un responsable ?",
      steps: [
        ["Résultat", "Commencez par le chiffre qui guide la décision, par exemple le nombre de retards de livraison."],
        ["Contexte", "Comparez-le à l’objectif et à la période précédente sur la même échelle."],
        ["Détail", "Permettez d’examiner les retards par trajet avant de modifier un horaire."],
      ],
    },
    es: {
      question: "¿Qué necesita ver primero un responsable?",
      steps: [
        ["Resultado", "Empieza por la cifra que guía la decisión, como el número de entregas tardías."],
        ["Contexto", "Compárala con el objetivo y el periodo anterior en la misma escala."],
        ["Detalle", "Permite consultar los retrasos por ruta antes de modificar un horario."],
      ],
    },
  },
  'data-as-a-product': {
    kind: 'loop',
    en: {
      question: "Who maintains a sales dataset?",
      steps: [
        ["Listen", "Finance needs net sales ready before the daily meeting."],
        ["Commit", "A named team agrees on the definition, delivery time and support channel."],
        ["Improve", "Track missed deadlines and refine the product with finance."],
      ],
    },
    fr: {
      question: "Qui veille sur les données de vente ?",
      steps: [
        ["Écouter", "La direction financière a besoin des ventes nettes avant la réunion du matin."],
        ["S’engager", "Une équipe définit avec elle le calcul, l’heure de livraison et le canal d’assistance."],
        ["Améliorer", "L’équipe analyse les retards et ajuste le produit avec la direction financière."],
      ],
    },
    es: {
      question: "¿Quién mantiene los datos de ventas?",
      steps: [
        ["Escuchar", "Finanzas necesita las ventas netas antes de la reunión diaria."],
        ["Acordar", "Un equipo se responsabiliza del cálculo, el horario de entrega y el canal de soporte."],
        ["Mejorar", "El equipo analiza los retrasos y ajusta el producto junto con Finanzas."],
      ],
    },
  },
  'data-contracts': {
    kind: 'check',
    en: {
      question: "Can we rename a column?",
      steps: [
        ["Proposal", "A developer renames user_id to customer_id."],
        ["Check", "A contract test finds three reports that still require user_id."],
        ["Migration", "Publish both fields until the reports switch, then retire the old one."],
      ],
    },
    fr: {
      question: "Peut-on renommer une colonne ?",
      steps: [
        ["Proposition", "Un développeur remplace user_id par customer_id."],
        ["Contrôle", "Le test du contrat repère trois rapports qui utilisent encore user_id."],
        ["Migration", "Publiez les deux champs jusqu’à la migration des rapports, puis retirez l’ancien."],
      ],
    },
    es: {
      question: "¿Se puede cambiar el nombre de una columna?",
      steps: [
        ["Propuesta", "Un desarrollador cambia user_id por customer_id."],
        ["Comprobación", "La prueba del contrato detecta tres informes que aún necesitan user_id."],
        ["Migración", "Publica ambos campos hasta que se adapten los informes y retira después el antiguo."],
      ],
    },
  },
  'data-federation-virtualization': {
    kind: 'network',
    en: {
      question: "Where does a query run?",
      steps: [
        ["Orders", "The sales database filters orders to this month."],
        ["Customers", "The CRM returns the region for each customer ID."],
        ["Shared view", "A query engine joins the results without copying both databases."],
      ],
    },
    fr: {
      question: "Où s’exécute la requête ?",
      steps: [
        ["Commandes", "La base de ventes sélectionne les commandes du mois."],
        ["Clients", "Le CRM renvoie la région associée à chaque identifiant client."],
        ["Vue commune", "Un moteur de requêtes rapproche les résultats sans copier les deux bases."],
      ],
    },
    es: {
      question: "¿Dónde se ejecuta la consulta?",
      steps: [
        ["Pedidos", "La base de ventas selecciona los pedidos de este mes."],
        ["Clientes", "El CRM devuelve la región de cada cliente según su identificador."],
        ["Vista común", "Un motor de consultas cruza los resultados sin copiar las dos bases."],
      ],
    },
  },
  'data-lake-vs-warehouse-vs-lakehouse': {
    kind: 'branch',
    en: {
      question: "Where should sales data live?",
      steps: [
        ["Lake", "Archive original receipts and logs cheaply. Readers must interpret the files."],
        ["Warehouse", "Model sales in tables so analysts can query revenue with SQL."],
        ["Lakehouse", "Manage files as tables when analysts and training jobs need the same history."],
      ],
    },
    fr: {
      question: "Où conserver les données de vente ?",
      steps: [
        ["Lac", "Archivez tickets et journaux à faible coût. Les lecteurs doivent interpréter les fichiers."],
        ["Entrepôt", "Structurez les ventes en tables pour analyser le chiffre d’affaires en SQL."],
        ["Lakehouse", "Gérez les fichiers sous forme de tables si les analystes et les modèles ont besoin du même historique."],
      ],
    },
    es: {
      question: "¿Dónde guardar las ventas?",
      steps: [
        ["Lago", "Archiva recibos y registros a bajo coste. Quien consulta los archivos debe interpretarlos."],
        ["Almacén", "Organiza las ventas en tablas para analizar los ingresos con SQL."],
        ["Lakehouse", "Gestiona los archivos como tablas cuando los analistas y los modelos necesiten el mismo historial."],
      ],
    },
  },
  'data-mesh': {
    kind: 'network',
    en: {
      question: "Who owns an order?",
      steps: [
        ["Sales", "Sales publishes orders and defines what “confirmed” means."],
        ["Logistics", "Logistics publishes shipments linked by order ID."],
        ["Platform", "Both teams use the same tools for access, quality checks and discovery."],
      ],
    },
    fr: {
      question: "Qui est responsable d’une commande ?",
      steps: [
        ["Ventes", "L’équipe publie les commandes et définit ce que signifie « confirmée »."],
        ["Logistique", "Elle publie les expéditions avec le numéro de commande correspondant."],
        ["Plateforme", "Les deux équipes partagent les outils d’accès, de contrôle qualité et de recherche."],
      ],
    },
    es: {
      question: "¿Quién responde de un pedido?",
      steps: [
        ["Ventas", "El equipo publica los pedidos y define qué significa «confirmado»."],
        ["Logística", "Publica los envíos con el identificador del pedido correspondiente."],
        ["Plataforma", "Ambos equipos comparten las herramientas de acceso, control de calidad y búsqueda."],
      ],
    },
  },
  'data-quality-observability': {
    kind: 'plot',
    en: {
      question: "Why did reported orders drop?",
      steps: [
        ["Baseline", "A typical day has a predictable range of orders."],
        ["Alert", "Today’s count falls below the usual range. Check when each source last updated."],
        ["Trace", "Follow the data upstream to find the missing feed before reporting a sales decline."],
      ],
    },
    fr: {
      question: "Pourquoi le nombre de commandes a-t-il chuté ?",
      steps: [
        ["Référence", "Le volume quotidien varie habituellement dans une fourchette connue."],
        ["Alerte", "Le total passe sous cette fourchette. Vérifiez la dernière mise à jour de chaque source."],
        ["Diagnostic", "Remontez jusqu’au flux manquant avant de conclure à une baisse des ventes."],
      ],
    },
    es: {
      question: "¿Por qué bajó el número de pedidos?",
      steps: [
        ["Referencia", "El volumen diario suele fluctuar dentro de un intervalo conocido."],
        ["Alerta", "El total de hoy cae por debajo del intervalo. Comprueba cuándo se actualizó cada fuente."],
        ["Diagnóstico", "Rastrea el origen de los datos para encontrar el flujo que falta antes de anunciar una caída de ventas."],
      ],
    },
  },
  'data-transformation-with-dbt': {
    kind: 'flow',
    en: {
      question: "How does raw data become a report?",
      steps: [
        ["Stage", "Give dates and prices consistent types and names."],
        ["Join", "Combine order lines with the product catalog."],
        ["Test", "Check that every order line appears exactly once before publishing."],
      ],
    },
    fr: {
      question: "Comment passer des données brutes au rapport ?",
      steps: [
        ["Préparer", "Harmonisez les noms et les types des dates et des prix."],
        ["Relier", "Rapprochez les lignes de commande du catalogue produit."],
        ["Tester", "Avant publication, vérifiez que chaque ligne de commande apparaît une seule fois."],
      ],
    },
    es: {
      question: "¿Cómo se pasa de datos brutos a un informe?",
      steps: [
        ["Preparar", "Unifica los nombres y tipos de las fechas y los precios."],
        ["Combinar", "Cruza las líneas de pedido con el catálogo de productos."],
        ["Probar", "Antes de publicar, comprueba que cada línea aparezca exactamente una vez."],
      ],
    },
  },
  'data-vault-modeling': {
    kind: 'schema',
    en: {
      question: "How do you preserve customer history?",
      steps: [
        ["Hub", "Keep one durable business key for customer C42."],
        ["Link", "Record the relationship between C42 and order 17."],
        ["Satellite", "Keep dated versions of the customer’s address and the source of each change."],
      ],
    },
    fr: {
      question: "Comment conserver l’historique d’un client ?",
      steps: [
        ["Hub", "Conservez une clé métier stable pour le client C42."],
        ["Lien", "Enregistrez la relation entre C42 et la commande 17."],
        ["Satellite", "Gardez les versions datées de l’adresse et la source de chaque modification."],
      ],
    },
    es: {
      question: "¿Cómo conservar el historial de un cliente?",
      steps: [
        ["Hub", "Mantén una clave de negocio estable para el cliente C42."],
        ["Enlace", "Registra la relación entre C42 y el pedido 17."],
        ["Satélite", "Guarda cada versión de la dirección con su fecha y la fuente del cambio."],
      ],
    },
  },
  'dataops-maturity': {
    kind: 'layers',
    en: {
      question: "How safely can a team release a change?",
      steps: [
        ["Manual", "One analyst runs a script and checks the output by hand."],
        ["Repeatable", "The team versions the script and runs the same tests on every change."],
        ["Monitored", "After release, alerts and a recovery plan protect downstream reports."],
      ],
    },
    fr: {
      question: "Comment sécuriser une mise en production ?",
      steps: [
        ["Manuel", "Un analyste lance un script et vérifie le résultat à la main."],
        ["Reproductible", "L’équipe versionne le script et lance les mêmes tests à chaque modification."],
        ["Supervisé", "Après la mise en production, des alertes et un plan de reprise protègent les rapports."],
      ],
    },
    es: {
      question: "¿Cómo reducir el riesgo de un cambio?",
      steps: [
        ["Manual", "Un analista ejecuta un script y comprueba el resultado a mano."],
        ["Repetible", "El equipo controla las versiones y ejecuta las mismas pruebas con cada cambio."],
        ["Supervisado", "Tras el despliegue, las alertas y un plan de recuperación protegen los informes."],
      ],
    },
  },
  'decision-intelligence': {
    kind: 'loop',
    en: {
      question: "Did a change in staffing help?",
      steps: [
        ["Signal", "The support queue grows beyond the agreed threshold."],
        ["Decision", "The duty manager moves a teammate to the busiest queue."],
        ["Feedback", "Measure waiting times in both queues before repeating the change."],
      ],
    },
    fr: {
      question: "La réaffectation a-t-elle été utile ?",
      steps: [
        ["Signal", "La file d’attente du service client dépasse le seuil convenu."],
        ["Décision", "Le responsable de permanence affecte un collègue à la file la plus chargée."],
        ["Bilan", "Mesurez l’attente dans les deux files avant de renouveler l’opération."],
      ],
    },
    es: {
      question: "¿Funcionó la reasignación de personal?",
      steps: [
        ["Señal", "La cola de atención supera el umbral acordado."],
        ["Decisión", "El responsable de turno traslada a una persona a la cola con más solicitudes."],
        ["Resultado", "Mide la espera en ambas colas antes de repetir el cambio."],
      ],
    },
  },
  'deterministic-guardrails': {
    kind: 'check',
    en: {
      question: "Can the agent approve a €120 refund?",
      steps: [
        ["Request", "A customer asks for €120. The agent proposes the refund."],
        ["Rule", "The payment tool checks a fixed automatic approval limit of €100."],
        ["Handoff", "The proposal goes to a person for review. No money moves automatically."],
      ],
    },
    fr: {
      question: "L’agent peut-il autoriser un remboursement de 120 € ?",
      steps: [
        ["Demande", "Un client réclame 120 €. L’agent propose le remboursement."],
        ["Règle", "L’outil de paiement applique un plafond automatique de 100 €."],
        ["Validation", "Une personne doit examiner la proposition. Aucun versement automatique n’a lieu."],
      ],
    },
    es: {
      question: "¿Puede el agente autorizar un reembolso de 120 €?",
      steps: [
        ["Solicitud", "Un cliente pide 120 € y el agente propone el reembolso."],
        ["Regla", "La herramienta de pago aplica un límite automático de 100 €."],
        ["Revisión", "Una persona debe revisar la propuesta. No se transfiere dinero automáticamente."],
      ],
    },
  },
  'embedded-vs-standalone-analytics': {
    kind: 'branch',
    en: {
      question: "Where should a customer see their usage?",
      steps: [
        ["Embedded", "Show a usage chart next to the plan controls inside the product."],
        ["Standalone", "Give analysts a dedicated workspace to explore several accounts."],
        ["Hybrid", "Keep everyday views in the product and link to deeper analysis when needed."],
      ],
    },
    fr: {
      question: "Où consulter sa consommation ?",
      steps: [
        ["Vue intégrée", "Affichez le graphique à côté des options de l’abonnement dans le produit."],
        ["Outil dédié", "Donnez aux analystes un espace pour comparer plusieurs comptes."],
        ["Solution hybride", "Gardez les vues courantes dans le produit avec un lien vers l’analyse détaillée."],
      ],
    },
    es: {
      question: "¿Dónde consultar el consumo?",
      steps: [
        ["Vista integrada", "Muestra el gráfico junto a las opciones del plan dentro del producto."],
        ["Herramienta aparte", "Ofrece a los analistas un entorno propio para comparar varias cuentas."],
        ["Modelo híbrido", "Mantén las vistas habituales en el producto y enlaza con el análisis detallado."],
      ],
    },
  },
  'executive-metric-design': {
    kind: 'check',
    en: {
      question: "Does this number belong on the board report?",
      steps: [
        ["Decision", "Would a change in churn alter the retention budget?"],
        ["Owner", "Name the person who can change the budget."],
        ["Trigger", "Agree on the threshold and the action before the next review."],
      ],
    },
    fr: {
      question: "Ce chiffre a-t-il sa place au conseil ?",
      steps: [
        ["Décision", "Une variation du taux d’attrition modifierait-elle le budget de fidélisation ?"],
        ["Responsable", "Identifiez la personne habilitée à modifier ce budget."],
        ["Seuil", "Convenez du seuil et de la mesure à prendre avant la prochaine réunion."],
      ],
    },
    es: {
      question: "¿Debe figurar esta cifra en el informe del consejo?",
      steps: [
        ["Decisión", "¿Un cambio en la tasa de abandono modificaría el presupuesto de fidelización?"],
        ["Responsable", "Identifica quién puede modificar ese presupuesto."],
        ["Umbral", "Acuerda el umbral y la medida que se tomará antes de la próxima reunión."],
      ],
    },
  },
  'fine-tuning-vs-rag-vs-tool-use': {
    kind: 'branch',
    en: {
      question: "What does the assistant need to learn?",
      steps: [
        ["Fine-tuning", "Examples teach a consistent tone and response format."],
        ["Retrieval", "Look up the latest return policy before quoting it."],
        ["Tool use", "Check a particular order’s status in the live system."],
      ],
    },
    fr: {
      question: "Que doit apprendre l’assistant ?",
      steps: [
        ["Ajustement fin", "Des exemples lui apprennent à respecter un ton et un format de réponse."],
        ["Recherche", "Il consulte les dernières conditions de retour avant de les citer."],
        ["Appel d’outil", "Il vérifie le statut d’une commande précise dans le système de vente."],
      ],
    },
    es: {
      question: "¿Qué necesita aprender el asistente?",
      steps: [
        ["Ajuste fino", "Los ejemplos le enseñan a mantener un tono y un formato de respuesta."],
        ["Recuperación", "Consulta la política de devoluciones vigente antes de citarla."],
        ["Herramientas", "Comprueba el estado de un pedido concreto en el sistema de ventas."],
      ],
    },
  },
  'idempotency-exactly-once': {
    kind: 'check',
    en: {
      question: "What if a payment message arrives twice?",
      steps: [
        ["First attempt", "Record payment P42 and save its unique key."],
        ["Retry", "A lost confirmation causes the sender to retry with key P42."],
        ["Result", "The receiver recognizes the key and returns the existing result. One payment is recorded."],
      ],
    },
    fr: {
      question: "Et si un message de paiement arrive deux fois ?",
      steps: [
        ["Premier envoi", "Enregistrez le paiement P42 et sa clé unique."],
        ["Nouvel essai", "La confirmation se perd. L’émetteur renvoie le message avec la même clé."],
        ["Résultat", "Le destinataire reconnaît P42 et renvoie le résultat initial. Un seul paiement est enregistré."],
      ],
    },
    es: {
      question: "¿Y si llega dos veces el mismo pago?",
      steps: [
        ["Primer envío", "Registra el pago P42 y guarda su clave única."],
        ["Reintento", "Se pierde la confirmación y el emisor vuelve a enviar el mensaje con la misma clave."],
        ["Resultado", "El receptor reconoce P42 y devuelve el resultado original. Solo queda registrado un pago."],
      ],
    },
  },
  'lambda-vs-kappa-vs-unified-streaming': {
    kind: 'branch',
    en: {
      question: "What happens after a calculation changes?",
      steps: [
        ["Lambda", "Update the live calculation and the historical batch job separately."],
        ["Kappa", "Replay retained events through the revised streaming logic."],
        ["Unified", "Run one definition over bounded history and a continuous feed."],
      ],
    },
    fr: {
      question: "Que faire quand un calcul change ?",
      steps: [
        ["Lambda", "Modifiez séparément le calcul en direct et le traitement de l’historique par lots."],
        ["Kappa", "Rejouez les événements conservés avec la nouvelle logique de traitement en continu."],
        ["Approche unifiée", "Appliquez la même définition à un historique délimité et à un flux continu."],
      ],
    },
    es: {
      question: "¿Qué pasa cuando cambia un cálculo?",
      steps: [
        ["Lambda", "Actualiza por separado el cálculo en directo y el proceso histórico por lotes."],
        ["Kappa", "Vuelve a procesar los eventos guardados con la nueva lógica del flujo."],
        ["Enfoque unificado", "Aplica una misma definición al historial acotado y al flujo continuo."],
      ],
    },
  },
  'llm-vs-agentic-difference': {
    kind: 'branch',
    en: {
      question: "What happens when a flight is delayed?",
      steps: [
        ["Language model", "Draft an explanation from the information provided."],
        ["Fixed workflow", "Run a predefined search for flights leaving later today."],
        ["Agent", "Inspect the results and decide whether to search nearby airports or ask for preferences."],
      ],
    },
    fr: {
      question: "Que faire quand un vol est retardé ?",
      steps: [
        ["Modèle de langage", "Il rédige une explication à partir des informations reçues."],
        ["Processus fixe", "Il lance une recherche prédéfinie des vols suivants de la journée."],
        ["Agent", "Il examine les résultats et décide s’il faut élargir la recherche ou demander les préférences du voyageur."],
      ],
    },
    es: {
      question: "¿Qué ocurre cuando se retrasa un vuelo?",
      steps: [
        ["Modelo de lenguaje", "Redacta una explicación con la información disponible."],
        ["Flujo fijo", "Ejecuta una búsqueda predefinida de vuelos posteriores del mismo día."],
        ["Agente", "Examina los resultados y decide si busca en aeropuertos cercanos o pregunta al viajero por sus preferencias."],
      ],
    },
  },
  'mcp-model-context-protocol': {
    kind: 'flow',
    en: {
      question: "How does a question reach a tool?",
      steps: [
        ["Host", "A user asks a desktop assistant to look up an order."],
        ["MCP client", "The client discovers the available tools and sends a request with the order ID."],
        ["MCP server", "The server checks permissions, queries the order system and returns the result."],
      ],
    },
    fr: {
      question: "Comment une question parvient-elle à un outil ?",
      steps: [
        ["Application hôte", "Une personne demande à son assistant de retrouver une commande."],
        ["Client MCP", "Le client découvre les outils disponibles et transmet le numéro de commande."],
        ["Serveur MCP", "Le serveur vérifie les droits, interroge le système de commandes et renvoie le résultat."],
      ],
    },
    es: {
      question: "¿Cómo llega una pregunta a una herramienta?",
      steps: [
        ["Aplicación anfitriona", "Una persona pide al asistente de escritorio que busque un pedido."],
        ["Cliente MCP", "El cliente identifica las herramientas disponibles y envía el número del pedido."],
        ["Servidor MCP", "El servidor comprueba los permisos, consulta el sistema de pedidos y devuelve el resultado."],
      ],
    },
  },
  'medallion-architecture': {
    kind: 'layers',
    en: {
      question: "Follow an order through the lakehouse",
      steps: [
        ["Bronze", "Two identical messages arrive for order 42. Keep both so the load can be replayed."],
        ["Silver", "Check the order ID and amount. The two messages describe a single €30 sale."],
        ["Gold", "The daily sales report adds €30 to revenue, once."],
      ],
    },
    fr: {
      question: "Le parcours d’une commande dans le lakehouse",
      steps: [
        ["Bronze", "Deux messages identiques arrivent pour la commande 42. On conserve les deux pour pouvoir rejouer le chargement."],
        ["Argent", "On vérifie le numéro et le montant. Les deux messages décrivent une seule vente de 30 €."],
        ["Or", "Le rapport du jour comptabilise une seule fois les 30 € de chiffre d’affaires."],
      ],
    },
    es: {
      question: "El recorrido de un pedido en el lakehouse",
      steps: [
        ["Bronce", "Llegan dos mensajes idénticos del pedido 42. Se conservan ambos para poder repetir la carga."],
        ["Plata", "Se verifican el número y el importe. Los dos mensajes corresponden a una sola venta de 30 €."],
        ["Oro", "El informe de ventas del día suma los 30 € una sola vez."],
      ],
    },
  },
  'memory-in-agents': {
    kind: 'layers',
    en: {
      question: "What should the assistant remember?",
      steps: [
        ["Working memory", "Keep the current question and the last tool result for this task."],
        ["Episode", "Record how a previous support request was resolved."],
        ["Long-term fact", "Save a confirmed language preference for later visits, with permission."],
      ],
    },
    fr: {
      question: "Que doit retenir l’assistant ?",
      steps: [
        ["Mémoire de travail", "Gardez la question en cours et le dernier résultat de l’outil pour cette tâche."],
        ["Épisode", "Consignez la façon dont une demande précédente a été résolue."],
        ["Fait durable", "Avec l’accord de la personne, mémorisez sa préférence de langue pour ses prochaines visites."],
      ],
    },
    es: {
      question: "¿Qué debe recordar el asistente?",
      steps: [
        ["Memoria de trabajo", "Conserva la pregunta actual y el último resultado de la herramienta para esta tarea."],
        ["Episodio", "Registra cómo se resolvió una solicitud anterior."],
        ["Dato duradero", "Con permiso, guarda la preferencia de idioma confirmada para futuras visitas."],
      ],
    },
  },
  'modern-bi-stack': {
    kind: 'layers',
    en: {
      question: "Why do two reports agree?",
      steps: [
        ["Data model", "Connect each order to a customer and a date."],
        ["Metric", "Define active customers once, including the reporting period."],
        ["Display", "A dashboard and a weekly email use the same count."],
      ],
    },
    fr: {
      question: "Pourquoi les deux rapports concordent-ils ?",
      steps: [
        ["Modèle", "Reliez chaque commande à un client et à une date."],
        ["Indicateur", "Définissez une seule fois ce qu’est un client actif et sur quelle période."],
        ["Affichage", "Le tableau de bord et le courriel hebdomadaire reprennent le même total."],
      ],
    },
    es: {
      question: "¿Por qué coinciden dos informes?",
      steps: [
        ["Modelo", "Vincula cada pedido con un cliente y una fecha."],
        ["Métrica", "Define una sola vez qué es un cliente activo y durante qué periodo."],
        ["Presentación", "El panel y el correo semanal muestran el mismo total."],
      ],
    },
  },
  'modern-data-stack': {
    kind: 'flow',
    en: {
      question: "How does a sale reach a dashboard?",
      steps: [
        ["Load", "Copy the transaction from the checkout system to cloud storage."],
        ["Transform", "Join it to product data and test the result."],
        ["Publish", "Expose a shared revenue metric to the dashboard."],
      ],
    },
    fr: {
      question: "Comment une vente arrive-t-elle au tableau de bord ?",
      steps: [
        ["Charger", "Copiez la transaction du système de caisse vers le stockage cloud."],
        ["Transformer", "Associez-la aux données produit et vérifiez le résultat."],
        ["Publier", "Mettez à disposition du tableau de bord une définition commune du chiffre d’affaires."],
      ],
    },
    es: {
      question: "¿Cómo llega una venta al panel de control?",
      steps: [
        ["Cargar", "Copia la transacción de la caja al almacenamiento en la nube."],
        ["Transformar", "Combínala con los datos de producto y verifica el resultado."],
        ["Publicar", "Ofrece al panel una definición común de los ingresos."],
      ],
    },
  },
  'multi-agent-orchestration': {
    kind: 'network',
    en: {
      question: "How do specialists share a task?",
      steps: [
        ["Research", "One agent finds the documents relevant to a support request."],
        ["Verification", "A second checks whether the customer qualifies under the policy."],
        ["Coordination", "The coordinator combines the evidence and escalates conflicting results."],
      ],
    },
    fr: {
      question: "Comment les agents se partagent-ils une tâche ?",
      steps: [
        ["Recherche", "Un agent retrouve les documents utiles à la demande d’assistance."],
        ["Vérification", "Un autre vérifie si le client remplit les conditions prévues."],
        ["Coordination", "Le coordinateur rassemble les éléments et signale toute contradiction à une personne."],
      ],
    },
    es: {
      question: "¿Cómo se reparten una tarea los agentes?",
      steps: [
        ["Búsqueda", "Un agente localiza los documentos pertinentes para una solicitud de soporte."],
        ["Verificación", "Otro comprueba si el cliente cumple las condiciones previstas."],
        ["Coordinación", "El coordinador reúne las pruebas y remite las contradicciones a una persona."],
      ],
    },
  },
  'multi-region-data-architectures': {
    kind: 'network',
    en: {
      question: "What crosses a regional boundary?",
      steps: [
        ["Region A", "Customer records stay in the region that collected them."],
        ["Region B", "The second region calculates sales using the same definition."],
        ["Global view", "Share only the approved aggregates needed for a comparison."],
      ],
    },
    fr: {
      question: "Quelles données circulent entre régions ?",
      steps: [
        ["Région A", "Les dossiers clients restent dans la région qui les a recueillis."],
        ["Région B", "La seconde région calcule les ventes selon la même définition."],
        ["Vue mondiale", "Seuls les agrégats autorisés nécessaires à la comparaison sont partagés."],
      ],
    },
    es: {
      question: "¿Qué datos pasan de una región a otra?",
      steps: [
        ["Región A", "Las fichas de clientes permanecen en la región que las recopiló."],
        ["Región B", "La segunda región calcula las ventas con la misma definición."],
        ["Vista global", "Solo se comparten los datos agregados autorizados que exige la comparación."],
      ],
    },
  },
  'oltp-vs-olap-vs-htap': {
    kind: 'branch',
    en: {
      question: "Which workload matters most?",
      steps: [
        ["OLTP", "Reserve the last seat without selling it twice."],
        ["OLAP", "Compare occupancy across every flight last quarter."],
        ["HTAP", "Update reservations and analyze current demand on the same platform."],
      ],
    },
    fr: {
      question: "Quelle charge de travail privilégier ?",
      steps: [
        ["OLTP", "Réserver le dernier siège sans le vendre deux fois."],
        ["OLAP", "Comparer les taux de remplissage de tous les vols du trimestre passé."],
        ["HTAP", "Modifier les réservations et analyser la demande en cours sur la même plateforme."],
      ],
    },
    es: {
      question: "¿Qué carga de trabajo tiene prioridad?",
      steps: [
        ["OLTP", "Reservar el último asiento sin venderlo dos veces."],
        ["OLAP", "Comparar la ocupación de todos los vuelos del trimestre pasado."],
        ["HTAP", "Actualizar reservas y analizar la demanda actual en la misma plataforma."],
      ],
    },
  },
  'open-table-formats': {
    kind: 'layers',
    en: {
      question: "What makes a collection of files a table?",
      steps: [
        ["Files", "New sales land in a set of data files."],
        ["Metadata", "A log or manifest records which files belong to each version."],
        ["Readers", "Compatible engines use that metadata to read a consistent version."],
      ],
    },
    fr: {
      question: "Comment des fichiers deviennent-ils une table ?",
      steps: [
        ["Fichiers", "Les nouvelles ventes sont enregistrées dans plusieurs fichiers."],
        ["Métadonnées", "Un journal ou un manifeste indique les fichiers de chaque version."],
        ["Lecture", "Les moteurs compatibles s’appuient sur ces métadonnées pour lire une version cohérente."],
      ],
    },
    es: {
      question: "¿Cómo se convierte un conjunto de archivos en una tabla?",
      steps: [
        ["Archivos", "Las ventas nuevas se guardan en varios archivos."],
        ["Metadatos", "Un registro o manifiesto indica qué archivos pertenecen a cada versión."],
        ["Lectura", "Los motores compatibles usan esos metadatos para leer una versión coherente."],
      ],
    },
  },
  'orchestration-frameworks': {
    kind: 'network',
    en: {
      question: "When can the daily report run?",
      steps: [
        ["Orders", "The order import finishes at 06:00."],
        ["Refunds", "The refund import fails. Retry just that task."],
        ["Report", "Only start the report when both inputs are ready for the same day."],
      ],
    },
    fr: {
      question: "Quand peut-on lancer le rapport quotidien ?",
      steps: [
        ["Commandes", "L’import des commandes se termine à 6 h."],
        ["Remboursements", "L’import des remboursements échoue. Relancez uniquement cette tâche."],
        ["Rapport", "Attendez que les deux sources soient prêtes pour la même journée."],
      ],
    },
    es: {
      question: "¿Cuándo se puede generar el informe diario?",
      steps: [
        ["Pedidos", "La importación de pedidos termina a las 6:00."],
        ["Reembolsos", "Falla la importación de reembolsos. Repite solo esa tarea."],
        ["Informe", "Genera el informe cuando ambas fuentes estén listas para el mismo día."],
      ],
    },
  },
  'production-patterns-agentic-systems': {
    kind: 'loop',
    en: {
      question: "How does an agent recover from a timeout?",
      steps: [
        ["Record", "Save the completed steps and the ID of the pending request."],
        ["Recover", "Check whether the operation succeeded before retrying it."],
        ["Learn", "Add the incident to the test suite and review the trace after the fix."],
      ],
    },
    fr: {
      question: "Comment reprendre après un dépassement de délai ?",
      steps: [
        ["Enregistrer", "Conservez les étapes terminées et l’identifiant de la requête en attente."],
        ["Reprendre", "Vérifiez si l’opération a abouti avant de la relancer."],
        ["Apprendre", "Ajoutez l’incident aux tests et examinez la trace après correction."],
      ],
    },
    es: {
      question: "¿Cómo se recupera un agente tras agotar el tiempo de espera?",
      steps: [
        ["Registrar", "Guarda los pasos completados y el identificador de la solicitud pendiente."],
        ["Recuperar", "Comprueba si la operación se completó antes de repetirla."],
        ["Aprender", "Añade el incidente a las pruebas y revisa la traza tras la corrección."],
      ],
    },
  },
  'prompt-engineering-vs-architecture': {
    kind: 'branch',
    en: {
      question: "Why is the answer wrong?",
      steps: [
        ["Wording", "If the answer is accurate but too long, specify the format."],
        ["Context", "If a policy is missing, retrieve the current document."],
        ["Control", "If an action is outside the user’s authority, enforce permission in the tool."],
      ],
    },
    fr: {
      question: "Pourquoi la réponse est-elle incorrecte ?",
      steps: [
        ["Formulation", "Si la réponse est juste mais trop longue, précisez le format."],
        ["Contexte", "S’il manque une règle, recherchez le document en vigueur."],
        ["Contrôle", "Si l’action dépasse les droits de la personne, faites appliquer les autorisations par l’outil."],
      ],
    },
    es: {
      question: "¿Por qué falla la respuesta?",
      steps: [
        ["Redacción", "Si la respuesta es correcta pero demasiado larga, especifica el formato."],
        ["Contexto", "Si falta una norma, recupera el documento vigente."],
        ["Control", "Si la acción excede los permisos del usuario, comprueba la autorización en la herramienta."],
      ],
    },
  },
  'rag-retrieval-augmented-generation': {
    kind: 'search',
    en: {
      question: "Can I return a sale item?",
      steps: [
        ["Question", "Look for the return rules that apply to discounted products."],
        ["Retrieve", "Select the relevant passage from the current policy for the shopper’s region."],
        ["Answer", "Use that passage to explain the conditions and link to the source."],
      ],
    },
    fr: {
      question: "Puis-je retourner un article soldé ?",
      steps: [
        ["Question", "Cherchez les règles de retour applicables aux articles en promotion."],
        ["Recherche", "Sélectionnez le passage pertinent dans les conditions en vigueur pour la région du client."],
        ["Réponse", "Appuyez-vous sur ce passage pour expliquer les conditions et indiquer la source."],
      ],
    },
    es: {
      question: "¿Puedo devolver un artículo rebajado?",
      steps: [
        ["Pregunta", "Busca las normas de devolución que se aplican a los productos rebajados."],
        ["Recuperación", "Selecciona el fragmento pertinente de la política vigente en la región del cliente."],
        ["Respuesta", "Usa ese fragmento para explicar las condiciones y enlazar la fuente."],
      ],
    },
  },
  'reverse-etl-activation': {
    kind: 'loop',
    en: {
      question: "How does a segment lead to action?",
      steps: [
        ["Select", "Find accounts nearing renewal that have stopped using the product."],
        ["Activate", "Send the segment to the CRM to create follow-up tasks for account managers."],
        ["Measure", "Bring outcomes back to the warehouse and compare renewal rates."],
      ],
    },
    fr: {
      question: "Comment agir sur un segment de clientèle ?",
      steps: [
        ["Sélectionner", "Identifiez les comptes proches du renouvellement qui n’utilisent plus le produit."],
        ["Activer", "Envoyez ce segment au CRM pour créer des tâches de suivi commercial."],
        ["Mesurer", "Rapatriez les résultats dans l’entrepôt et comparez les taux de renouvellement."],
      ],
    },
    es: {
      question: "¿Cómo actuar sobre un segmento de clientes?",
      steps: [
        ["Seleccionar", "Busca cuentas próximas a la renovación que hayan dejado de usar el producto."],
        ["Activar", "Envía el segmento al CRM para crear tareas de seguimiento comercial."],
        ["Medir", "Devuelve los resultados al almacén y compara las tasas de renovación."],
      ],
    },
  },
  'reverse-etl-operational-analytics': {
    kind: 'flow',
    en: {
      question: "How does a score reach the sales team?",
      steps: [
        ["Calculate", "Compute a renewal score from billing and product usage."],
        ["Match", "Map the warehouse account key to the CRM record."],
        ["Sync", "Update the score in the sales tool and record any failed writes."],
      ],
    },
    fr: {
      question: "Comment transmettre un score aux commerciaux ?",
      steps: [
        ["Calculer", "Estimez la probabilité de renouvellement à partir des factures et de l’usage du produit."],
        ["Rapprocher", "Reliez la clé du compte dans l’entrepôt à sa fiche CRM."],
        ["Synchroniser", "Mettez à jour le score dans le CRM et consignez les échecs d’écriture."],
      ],
    },
    es: {
      question: "¿Cómo llega una puntuación al equipo comercial?",
      steps: [
        ["Calcular", "Estima la probabilidad de renovación a partir de las facturas y del uso del producto."],
        ["Vincular", "Relaciona la clave de la cuenta en el almacén con su ficha en el CRM."],
        ["Sincronizar", "Actualiza la puntuación en el CRM y registra los fallos de escritura."],
      ],
    },
  },
  'schema-evolution-backwards-compat': {
    kind: 'timeline',
    en: {
      question: "How can a field change without breaking readers?",
      steps: [
        ["Add", "Publish an optional currency field alongside the existing price."],
        ["Migrate", "Update each reader and check how it handles old rows with no currency."],
        ["Retire", "Require the field only after older producers and readers have migrated."],
      ],
    },
    fr: {
      question: "Comment faire évoluer un champ sans interrompre les usages ?",
      steps: [
        ["Ajouter", "Publiez un champ facultatif pour la devise à côté du prix existant."],
        ["Migrer", "Vérifiez comment chaque application traite les anciennes lignes sans devise."],
        ["Finaliser", "Attendez la migration des producteurs et des lecteurs avant de rendre le champ obligatoire."],
      ],
    },
    es: {
      question: "¿Cómo cambiar un campo sin interrumpir el servicio?",
      steps: [
        ["Añadir", "Publica un campo opcional de moneda junto al precio actual."],
        ["Migrar", "Comprueba cómo trata cada aplicación las filas antiguas sin moneda."],
        ["Finalizar", "Exige la moneda solo cuando se hayan adaptado todos los sistemas que escriben o leen los datos."],
      ],
    },
  },
  'self-service-analytics': {
    kind: 'layers',
    en: {
      question: "Can a manager answer a new question alone?",
      steps: [
        ["Curate", "Publish a tested sales dataset with clear field descriptions."],
        ["Protect", "Limit each regional manager’s access to the right accounts."],
        ["Explore", "The manager can now break down monthly sales by channel without requesting a new report."],
      ],
    },
    fr: {
      question: "Un responsable peut-il répondre seul à une nouvelle question ?",
      steps: [
        ["Préparer", "Publiez des données de vente vérifiées et décrivez chaque champ."],
        ["Protéger", "Limitez l’accès de chaque responsable régional aux comptes de son périmètre."],
        ["Explorer", "Le responsable peut alors ventiler les ventes par canal sans demander un nouveau rapport."],
      ],
    },
    es: {
      question: "¿Puede un responsable resolver una duda por su cuenta?",
      steps: [
        ["Preparar", "Publica datos de ventas verificados y describe cada campo."],
        ["Proteger", "Limita el acceso de cada responsable regional a las cuentas de su zona."],
        ["Explorar", "El responsable ya puede desglosar las ventas por canal sin pedir otro informe."],
      ],
    },
  },
  'semantic-layer': {
    kind: 'layers',
    en: {
      question: "What counts as revenue?",
      steps: [
        ["Source", "Orders total €100. Refunds total €15."],
        ["Definition", "Finance defines net sales as orders less refunds for the same period."],
        ["Answer", "The dashboard and the AI assistant both return €85."],
      ],
    },
    fr: {
      question: "Que mesure le chiffre d’affaires net ?",
      steps: [
        ["Source", "Les commandes totalisent 100 € et les remboursements 15 €."],
        ["Définition", "La direction financière déduit des commandes les remboursements de la même période."],
        ["Réponse", "Le tableau de bord et l’assistant IA affichent tous les deux 85 €."],
      ],
    },
    es: {
      question: "¿Cómo se calculan las ventas netas?",
      steps: [
        ["Origen", "Los pedidos suman 100 € y los reembolsos, 15 €."],
        ["Definición", "Finanzas resta de los pedidos los reembolsos del mismo periodo."],
        ["Respuesta", "Tanto el panel como el asistente de IA indican 85 €."],
      ],
    },
  },
  'slowly-changing-dimensions': {
    kind: 'timeline',
    en: {
      question: "Which city gets credit for a sale?",
      steps: [
        ["January", "A customer in Paris places an order."],
        ["April", "The customer moves to Lyon. A type 2 dimension starts a new dated record."],
        ["Reporting", "The January order still belongs to Paris. April orders belong to Lyon."],
      ],
    },
    fr: {
      question: "À quelle ville attribuer une vente ?",
      steps: [
        ["Janvier", "Un client parisien passe commande."],
        ["Avril", "Il déménage à Lyon. Une dimension de type 2 crée une nouvelle version datée de sa fiche."],
        ["Bilan", "La vente de janvier reste à Paris. Les commandes d’avril sont attribuées à Lyon."],
      ],
    },
    es: {
      question: "¿A qué ciudad se asigna una venta?",
      steps: [
        ["Enero", "Un cliente de París hace un pedido."],
        ["Abril", "Se muda a Lyon. Una dimensión de tipo 2 crea una nueva versión fechada de su ficha."],
        ["Informe", "La venta de enero sigue en París. Las de abril se asignan a Lyon."],
      ],
    },
  },
  'star-snowflake-galaxy-schemas': {
    kind: 'schema',
    en: {
      question: "How do sales tables fit together?",
      steps: [
        ["Star", "A sales fact table connects directly to products and customers."],
        ["Snowflake", "Move product categories to their own table to avoid repeating details."],
        ["Galaxy", "Sales and returns share the same customer and product dimensions."],
      ],
    },
    fr: {
      question: "Comment relier les tables de vente ?",
      steps: [
        ["Étoile", "La table de faits des ventes est directement reliée aux produits et aux clients."],
        ["Flocon", "Les catégories de produits ont leur propre table pour éviter les répétitions."],
        ["Constellation", "Ventes et retours partagent les mêmes dimensions client et produit."],
      ],
    },
    es: {
      question: "¿Cómo se relacionan las tablas de ventas?",
      steps: [
        ["Estrella", "La tabla de hechos de ventas se conecta directamente con productos y clientes."],
        ["Copo de nieve", "Las categorías de producto se guardan en otra tabla para evitar repeticiones."],
        ["Constelación", "Ventas y devoluciones comparten las dimensiones de cliente y producto."],
      ],
    },
  },
  'team-topologies': {
    kind: 'network',
    en: {
      question: "Who helps a new product team ship?",
      steps: [
        ["Domain team", "Own the sales forecast and its usefulness to planners."],
        ["Enabling team", "Coach the team on evaluation until it can test forecasts independently."],
        ["Platform team", "Provide shared deployment tools that every domain can use."],
      ],
    },
    fr: {
      question: "Qui aide une nouvelle équipe à lancer son produit ?",
      steps: [
        ["Équipe métier", "Elle répond de la qualité des prévisions de ventes pour les planificateurs."],
        ["Équipe d’appui", "Elle accompagne l’équipe métier jusqu’à ce qu’elle sache évaluer seule ses prévisions."],
        ["Équipe plateforme", "Elle fournit les outils de déploiement communs à tous les métiers."],
      ],
    },
    es: {
      question: "¿Quién ayuda a un equipo a lanzar su producto?",
      steps: [
        ["Equipo de negocio", "Se responsabiliza de que la previsión de ventas sirva para planificar."],
        ["Equipo de apoyo", "Enseña al equipo a evaluar sus previsiones de forma autónoma."],
        ["Equipo de plataforma", "Ofrece herramientas de despliegue comunes para todas las áreas."],
      ],
    },
  },
  'tool-use-function-calling': {
    kind: 'flow',
    en: {
      question: "Where is order 42?",
      steps: [
        ["Select", "The model chooses the order lookup tool from its description."],
        ["Call", "The application validates the order ID and checks the user’s access."],
        ["Reply", "The tool returns “shipped”. The assistant can now report the status."],
      ],
    },
    fr: {
      question: "Où en est la commande 42 ?",
      steps: [
        ["Choisir", "Le modèle choisit l’outil de suivi à partir de sa description."],
        ["Appeler", "L’application vérifie le numéro de commande et les droits d’accès."],
        ["Répondre", "L’outil renvoie « expédiée ». L’assistant peut alors communiquer le statut."],
      ],
    },
    es: {
      question: "¿Dónde está el pedido 42?",
      steps: [
        ["Elegir", "El modelo elige la herramienta de seguimiento según su descripción."],
        ["Llamar", "La aplicación valida el número de pedido y los permisos del usuario."],
        ["Responder", "La herramienta devuelve «enviado». El asistente ya puede comunicar el estado."],
      ],
    },
  },
  'vector-stores-embedding-strategy': {
    kind: 'search',
    en: {
      question: "Why does “refund” match “money back”?",
      steps: [
        ["Encode", "Represent each passage and the search query as vectors in the same space."],
        ["Compare", "Find nearby vectors, including passages with different wording."],
        ["Filter", "Keep only documents the reader may see and check relevance before use."],
      ],
    },
    fr: {
      question: "Pourquoi « remboursement » correspond-il à « récupérer son argent » ?",
      steps: [
        ["Encoder", "Représentez chaque passage et la question par des vecteurs dans le même espace."],
        ["Comparer", "Cherchez les vecteurs proches, même quand les formulations diffèrent."],
        ["Filtrer", "Limitez les résultats aux documents autorisés et vérifiez leur pertinence."],
      ],
    },
    es: {
      question: "¿Por qué «reembolso» coincide con «recuperar el dinero»?",
      steps: [
        ["Codificar", "Representa cada fragmento y la consulta como vectores en un mismo espacio."],
        ["Comparar", "Busca vectores cercanos, incluso cuando las palabras son distintas."],
        ["Filtrar", "Conserva solo los documentos autorizados y comprueba su relevancia."],
      ],
    },
  },
  'what-is-an-agent-really': {
    kind: 'loop',
    en: {
      question: "Why is a dashboard blank?",
      steps: [
        ["Decide", "The agent chooses to inspect the most recent data load."],
        ["Act", "It checks the load log and finds a missing source file."],
        ["Observe", "The result guides its next step. It can check the source or ask someone to intervene."],
      ],
    },
    fr: {
      question: "Pourquoi le tableau de bord est-il vide ?",
      steps: [
        ["Décider", "L’agent choisit d’examiner le dernier chargement des données."],
        ["Agir", "Il consulte le journal et constate qu’un fichier source manque."],
        ["Observer", "Ce constat oriente la suite. Il peut vérifier la source ou demander une intervention."],
      ],
    },
    es: {
      question: "¿Por qué está vacío el panel?",
      steps: [
        ["Decidir", "El agente elige revisar la última carga de datos."],
        ["Actuar", "Consulta el registro y detecta que falta un archivo de origen."],
        ["Observar", "El resultado guía el siguiente paso. Puede revisar el origen o pedir que intervenga una persona."],
      ],
    },
  },
};
