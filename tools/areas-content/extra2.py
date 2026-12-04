# Segunda capa de contenido: documentos para empezar + 2 preguntas más por área + bloque común "por qué nosotros"

WHY = {
"es": ("Por qué Yeara Vidal & Asociados", [
"Un abogado responsable de su caso de principio a fin, con respuesta rápida por teléfono, correo o WhatsApp.",
"Explicaciones claras de riesgos, plazos y costos antes de empezar, sin sorpresas en la factura.",
"Atención en español e inglés, con experiencia asesorando a empresas locales y a inversionistas extranjeros.",
"Trabajo coordinado con su contador, su banco y sus asesores para que todas las piezas encajen.",
]),
"en": ("Why Yeara Vidal & Asociados", [
"One lawyer responsible for your matter from start to finish, with quick answers by phone, email or WhatsApp.",
"Clear explanations of risks, timing and costs before we start, with no surprises on the invoice.",
"Service in Spanish and English, with experience advising local companies and foreign investors.",
"Work coordinated with your accountant, your bank and your advisers so every piece fits.",
]),
}
DOCS_T = {"es": "Lo que necesitamos para empezar", "en": "What we need to get started"}

EXTRA = {
# ---------- ES ----------
"banca-y-finanzas": dict(docs=[
"Documentos constitutivos y actas vigentes de la empresa.",
"Términos propuestos por el acreedor (term sheet o carta de aprobación).",
"Títulos o documentos de los bienes que servirán de garantía.",
"Estados financieros recientes y préstamos vigentes.",
"Datos de contacto del oficial de crédito o del asesor financiero.",
], faq=[
("¿Revisan contratos de préstamo que ya nos envió el banco?", "Sí. Es uno de los servicios más frecuentes: identificamos cláusulas de riesgo y proponemos cambios razonables antes de firmar."),
("¿Pueden ayudarnos a refinanciar o reestructurar una deuda?", "Sí. Analizamos los contratos vigentes y negociamos con los acreedores nuevas condiciones, plazos o garantías."),
]),
"corporativo-y-societario": dict(docs=[
"Copia de cédula o pasaporte de cada socio y del gerente.",
"Nombre comercial propuesto y actividad principal de la empresa.",
"Distribución del capital entre los socios.",
"Domicilio de la empresa en la República Dominicana.",
"En empresas existentes: estatutos, últimas actas y Registro Mercantil.",
], faq=[
("¿Pueden actuar como secretaría corporativa permanente?", "Sí. Preparamos las asambleas anuales, mantenemos los libros y le avisamos de cada vencimiento."),
("¿Ayudan a cerrar o liquidar una empresa?", "Sí. Llevamos la disolución y liquidación ordenada, incluido el cierre ante la DGII y el Registro Mercantil."),
]),
"derecho-tributario": dict(docs=[
"La notificación o requerimiento recibido de la DGII, con su fecha de recepción.",
"Declaraciones juradas de los periodos involucrados.",
"Soportes contables de las partidas cuestionadas.",
"Comunicaciones previas con la DGII.",
"Datos de contacto de su contador o firma contable.",
], faq=[
("¿Pueden ayudarnos a negociar un acuerdo de pago con la DGII?", "Sí. Evaluamos si conviene impugnar, pagar o solicitar facilidades de pago, según el caso."),
("¿Asesoran a personas físicas o solo a empresas?", "Principalmente a empresas y a sus socios, incluidos inversionistas extranjeros con bienes en el país."),
]),
"inmobiliaria-y-turismo": dict(docs=[
"Copia del certificado de título del inmueble.",
"Datos del vendedor o del arrendador.",
"Precio, forma de pago y fecha de cierre propuestos.",
"Planos, deslinde y permisos, si los tiene.",
"Para proyectos: memoria del proyecto y estructura de propiedad.",
], faq=[
("¿Revisan contratos de compra en planos de desarrolladores?", "Sí. Revisamos el contrato, los permisos y la estructura de garantías antes de que usted firme o pague."),
("¿Pueden ayudarnos a alquilar o administrar la propiedad después?", "Redactamos los contratos de alquiler y asesoramos sobre sus implicaciones legales y fiscales."),
]),
"litigios-y-conflictos": dict(docs=[
"El contrato, las facturas o los documentos que originan el conflicto.",
"Correos, mensajes y cartas intercambiados con la otra parte.",
"Cualquier acto de alguacil o notificación recibida.",
"Un resumen cronológico de los hechos.",
"Datos de la otra parte y de sus bienes, si los conoce.",
], faq=[
("¿Qué pasa si me notifican una demanda?", "Revise la fecha y contáctenos de inmediato: los plazos para comparecer y defenderse son cortos."),
("¿Pueden ejecutar una sentencia extranjera en el país?", "Sí. Tramitamos el reconocimiento (exequátur) de sentencias y laudos extranjeros para que se puedan ejecutar."),
]),
"planificacion-de-negocios": dict(docs=[
"Descripción del negocio y del mercado objetivo.",
"Documentos de la empresa matriz, si invierte una empresa extranjera.",
"Calendario previsto de inicio de operaciones.",
"Número estimado de empleados locales y extranjeros.",
"Contratos o acuerdos ya negociados con socios o distribuidores.",
], faq=[
("¿Coordinan con contadores y bancos?", "Sí. Coordinamos con su contador, su banco y otros asesores para que la apertura sea ordenada."),
("¿Pueden acompañarnos en reuniones con entidades del Estado?", "Sí. Le acompañamos en reuniones con ProDominicana, la DGII y otras entidades cuando hace falta."),
]),
"propiedad-intelectual": dict(docs=[
"La marca o el nombre que desea proteger, con su logotipo si lo tiene.",
"Productos o servicios que identificará.",
"Datos del titular (empresa o persona).",
"Registros previos en otros países, si existen.",
"Pruebas de uso, si la marca ya está en el mercado.",
], faq=[
("¿Pueden registrar mi marca en otros países?", "Sí, coordinamos registros en el exterior con corresponsales de confianza."),
("¿Qué es una oposición?", "Es la vía para objetar ante ONAPI una solicitud de marca que puede confundirse con la suya, dentro del plazo de publicación."),
("¿Puedo usar mi marca mientras se tramita el registro?", "Sí, aunque la protección plena llega con el registro. Por eso conviene hacer la búsqueda previa y solicitarlo lo antes posible."),
]),
"regulaciones-y-licencias": dict(docs=[
"Descripción de la actividad, el producto o el proyecto.",
"Documentos de la empresa y de su representante.",
"Fichas técnicas o certificados del fabricante, en productos.",
"Ubicación y planos, en proyectos de construcción u operación.",
"Licencias y permisos que ya tenga, con sus fechas de vencimiento.",
], faq=[
("¿Pueden auditar si cumplimos todos los permisos?", "Sí. Hacemos una revisión de cumplimiento y le entregamos un plan para corregir lo que falte."),
("¿Atienden empresas fuera de Santo Domingo?", "Sí. Gestionamos permisos en todo el país."),
("¿Qué pasa si opero sin un permiso vigente?", "Puede exponerse a multas, cierres temporales o retención de mercancía. Lo recomendable es regularizar cuanto antes; le ayudamos a priorizar qué tramitar primero."),
]),
# ---------- EN ----------
"banking-and-finance": dict(docs=[
"The company's incorporation documents and current resolutions.",
"The lender's proposed terms (term sheet or approval letter).",
"Titles or documents for the assets that will serve as collateral.",
"Recent financial statements and existing loans.",
"Contact details of the loan officer or financial adviser.",
], faq=[
("Do you review loan agreements the bank has already sent us?", "Yes. It is one of our most frequent services: we flag risky clauses and propose reasonable changes before you sign."),
("Can you help us refinance or restructure debt?", "Yes. We review the existing agreements and negotiate new terms, maturities or collateral with lenders."),
]),
"corporate-law": dict(docs=[
"A copy of each partner's and the manager's ID or passport.",
"Proposed company name and main business activity.",
"How the capital will be split among the partners.",
"The company's address in the Dominican Republic.",
"For existing companies: bylaws, latest minutes and Commercial Registry.",
], faq=[
("Can you act as our ongoing corporate secretary?", "Yes. We prepare annual meetings, keep the books and alert you to each deadline."),
("Do you help close or wind up a company?", "Yes. We handle orderly dissolution and liquidation, including closing with the DGII and the Commercial Registry."),
]),
"tax-law": dict(docs=[
"The DGII notice or request, with the date it was received.",
"Tax returns for the periods involved.",
"Accounting support for the items in question.",
"Previous correspondence with the DGII.",
"Contact details of your accountant or accounting firm.",
], faq=[
("Can you help us negotiate a payment plan with the DGII?", "Yes. We assess whether to challenge, pay or request a payment arrangement, depending on the case."),
("Do you advise individuals or only companies?", "Mainly companies and their owners, including foreign investors with assets in the country."),
]),
"real-estate-and-tourism": dict(docs=[
"A copy of the property's certificate of title.",
"Details of the seller or landlord.",
"Proposed price, payment terms and closing date.",
"Plans, survey and permits, if available.",
"For projects: project description and ownership structure.",
], faq=[
("Do you review developers' off-plan purchase agreements?", "Yes. We review the agreement, the permits and the payment-protection structure before you sign or pay."),
("Can you help with renting the property afterwards?", "We draft lease agreements and advise on their legal and tax implications."),
]),
"litigation-and-dispute-resolution": dict(docs=[
"The contract, invoices or documents behind the dispute.",
"Emails, messages and letters exchanged with the other side.",
"Any bailiff's notice or summons received.",
"A chronological summary of the facts.",
"Details of the other party and its assets, if known.",
], faq=[
("What if I am served with a lawsuit?", "Check the date and contact us immediately: the deadlines to appear and defend are short."),
("Can you enforce a foreign judgment in the Dominican Republic?", "Yes. We handle the recognition (exequatur) of foreign judgments and awards so they can be enforced."),
]),
"business-planning": dict(docs=[
"A description of the business and target market.",
"Parent company documents, if a foreign company is investing.",
"Planned start date of operations.",
"Estimated number of local and foreign employees.",
"Agreements already negotiated with partners or distributors.",
], faq=[
("Do you coordinate with accountants and banks?", "Yes. We coordinate with your accountant, your bank and other advisers so the launch is orderly."),
("Can you attend meetings with government agencies?", "Yes. We accompany you to meetings with ProDominicana, the DGII and other agencies when needed."),
]),
"intellectual-property": dict(docs=[
"The mark or name you want to protect, with its logo if any.",
"The products or services it will identify.",
"Owner details (company or individual).",
"Prior registrations in other countries, if any.",
"Evidence of use, if the mark is already on the market.",
], faq=[
("Can you register my trademark in other countries?", "Yes, we coordinate foreign filings with trusted correspondents."),
("What is an opposition?", "It is the way to object before ONAPI to a trademark application that could be confused with yours, within the publication period."),
("Can I use my brand while the application is pending?", "Yes, although full protection comes with registration. That is why it pays to run a clearance search and file as early as possible."),
]),
"regulatory-and-licensing": dict(docs=[
"A description of the activity, product or project.",
"Company documents and those of its legal representative.",
"Technical data sheets or manufacturer certificates, for products.",
"Location and plans, for construction or operating projects.",
"Licenses and permits you already hold, with their expiry dates.",
], faq=[
("Can you audit whether we have all required permits?", "Yes. We run a compliance review and give you a plan to fix any gaps."),
("Do you serve companies outside Santo Domingo?", "Yes. We handle permits nationwide."),
("What happens if I operate without a valid permit?", "You may face fines, temporary closures or goods being held. It is best to regularize as soon as possible; we help you prioritize what to file first."),
]),
}
