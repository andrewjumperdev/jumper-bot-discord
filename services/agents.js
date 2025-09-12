const agents = [
  {
    id: 'agente-whatsapp',
    name: 'Agente WhatsApp - Agendador de Citas',
    description: 'Gestiona automáticamente conversaciones entrantes por WhatsApp y agenda llamadas.',
    functionalities: [
      'Recepción de mensajes (texto y audio)',
      'Interpretación y respuesta personalizada',
      'Agendamiento automático en Google Calendar',
      'Manejo de objeciones',
      'Confirmaciones automáticas',
      'Memoria de conversación'
    ],
    benefits: [
      'Ahorra tiempo',
      'Mayor tasa de conversión',
      'Escalabilidad',
      'Profesionalismo constante'
    ],
    cases: [
      'Equipos de ventas que necesitan agendar llamadas automáticamente',
      'Academias que quieren confirmar inscripciones por WhatsApp',
      'Startups que buscan atención 24/7 a prospectos',
      'Consultores o agencias que ofrecen seguimiento de clientes'
    ],
    example: 'Duplicaron citas agendadas y redujeron un 50% la carga de trabajo manual',
    prices: {
      pro: { price: 1900, maintenance: 200 },
      normal: { price: 1200, maintenance: 200 }
    },
    url: 'https://agents-ai.andrewcr.com',
    color: '#00BFFF'
  },
  {
    id: 'email-scrapper',
    name: 'Agente Email Scrapper',
    description: 'Extrae y organiza correos electrónicos automáticamente.',
    functionalities: [
      'Extracción automatizada',
      'Limpieza de datos',
      'Clasificación inteligente',
      'Integración directa con CRM/Excel',
      'Cumplimiento RGPD/CAN-SPAM'
    ],
    benefits: [
      'Ahorra tiempo',
      'Mejora la precisión',
      'Escalabilidad',
      'Más ventas'
    ],
    cases: [
      'Empresas con campañas de email marketing constantes',
      'Startups identificando clientes potenciales rápidamente',
      'Equipos de ventas acelerando prospección B2B',
      'Consultores que captan clientes'
    ],
    example: 'Recolectaron 5.000 correos en 2 semanas y aumentaron un 30% las conversiones',
    prices: {
      pro: { price: 4500, maintenance: 300 },
      normal: { price: 3500, maintenance: 200 }
    },
    url: 'https://agents-ai.andrewcr.com',
    color: '#8A2BE2'
  },
  {
    id: 'icebreaker',
    name: 'Agente Icebreaker',
    description: 'Automatiza la generación y envío de correos icebreaker, extrayendo información de leads para iniciar conversaciones personalizadas.',
    functionalities: [
      'Detección automática de leads',
      'Scraping de información web',
      'Limpieza y estructuración de datos',
      'Redacción inteligente de correos con IA GPT-4.1',
      'Envío automático por Gmail',
      'Registro y seguimiento de envíos'
    ],
    benefits: [
      'Ahorra tiempo',
      'Mejora la efectividad',
      'Escalabilidad',
      'Más oportunidades de conversión'
    ],
    cases: [
      'Empresas B2B que automatizan prospección inicial',
      'Startups generando leads cualificados rápidamente',
      'Equipos de ventas optimizando flujo de trabajo',
      'Agencias o consultores captando clientes'
    ],
    example: 'Enviaron mensajes personalizados a 1.000 leads en 1 semana y lograron un 45% más de respuestas',
    prices: {
      pro: { price: 4500, maintenance: 300 },
      normal: { price: 3500, maintenance: 200 }
    },
    url: 'https://agents-ai.andrewcr.com',
    color: '#FF4500'
  },
  {
    id: 'manager-shopify',
    name: 'Agente Manager E-Commerce Shopify',
    description: 'Gestiona un e-commerce, automatiza tareas en Shopify y Meta Ads, y utiliza bases de conocimientos para respuestas inteligentes.',
    functionalities: [
      'Procesa mensajes en texto y audio',
      'Convierte audios a texto',
      'Gestiona pedidos y productos en Shopify',
      'Accede a datos de Meta Ads y facturación',
      'Almacena memoria de conversaciones',
      'Genera respuestas de voz',
      'Busca información en la base vectorial'
    ],
    benefits: [
      'Automatiza atención y gestión de pedidos',
      'Reduce errores humanos',
      'Mejora eficiencia y productividad',
      'Respuestas rápidas y precisas',
      'Integración multicanal'
    ],
    cases: [
      'Responder consultas de clientes sobre productos y pedidos',
      'Generar informes de ventas y métricas publicitarias',
      'Actualizar inventarios y precios automáticamente',
      'Enviar mensajes en audio con respuestas automáticas',
      'Monitorear campañas y sugerir optimizaciones'
    ],
    example: 'E-commerce de alimentos optimizó atención con transcripción de audios y verificación de productos',
    prices: {
      normal: { price: 3000, maintenance: 450 }
    },
    url: 'https://agents-ai.andrewcr.com',
    color: '#32CD32'
  },
  {
    id: 'secretario',
    name: 'Agente Secretario',
    description: 'Workflow automatizado que recibe mensajes de WhatsApp, mantiene memoria de conversación y ejecuta acciones externas.',
    functionalities: [
      'Recepción de mensajes (audio y texto)',
      'Clasificación de mensajes',
      'Procesamiento de audio y transcripción',
      'Agente IA inteligente',
      'Memoria conversacional',
      'Gestión de Google Calendar',
      'Limpieza de texto',
      'Documentación visual con sticky notes'
    ],
    benefits: [
      'Automatización completa de WhatsApp',
      'Ahorro de tiempo y esfuerzo',
      'Contexto siempre actualizado',
      'Flexibilidad con integraciones externas',
      'Transparencia y fácil mantenimiento'
    ],
    cases: [
      'Asistente virtual para profesionales o empresas',
      'Gestión de agenda y recordatorios',
      'Soporte al cliente vía WhatsApp',
      'Automatización de procesos internos'
    ],
    example: 'Agendó reuniones automáticamente tras recibir mensajes de voz y texto',
    prices: {
      normal: { price: 2500, maintenance: 350 }
    },
    url: 'https://agents-ai.andrewcr.com',
    color: '#FFD700'
  },
  {
    id: 'google-reviews',
    name: 'Agente de Google Reviews',
    description: 'Sistema automatizado que detecta reseñas nuevas y publica respuestas personalizadas usando IA GPT-4.1.',
    functionalities: [
      'Detección de reseñas nuevas',
      'Generación automática de respuestas',
      'Manejo de tiempos para publicación',
      'Publicación directa',
      'Tono controlado según calificación',
      'Variables dinámicas para personalización',
      'Gestión de fallbacks'
    ],
    benefits: [
      'Ahorra tiempo',
      'Consistencia y profesionalismo',
      'Mejora reputación online',
      'Seguimiento de clientes insatisfechos',
      'Escalabilidad'
    ],
    cases: [
      'Empresas con muchas reseñas diarias',
      'Agencias que quieren imagen profesional online',
      'Respuestas personalizadas incluso automatizadas',
      'Integración con Slack, ClickUp o Asana'
    ],
    example: 'Respondió automáticamente reseñas positivas, negativas y sin texto manteniendo tono profesional',
    prices: {
      normal: { price: 900, maintenance: 50 }
    },
    url: 'https://agents-ai.andrewcr.com',
    color: '#1E90FF'
  },
  {
    id: 'ventas-pro',
    name: 'Agente Ventas Pro',
    description: 'Gestiona llamadas y recordatorios automáticamente para convertir oportunidades en ingresos reales.',
    functionalities: [
      'Seguimiento automático de clientes',
      'Recordatorios de llamadas',
      'Gestión de oportunidades de venta'
    ],
    benefits: [
      'Nunca pierdas un cliente por falta de seguimiento',
      'Optimiza ingresos',
      'Escalabilidad'
    ],
    cases: [
      'Equipos comerciales que quieren maximizar conversión de leads',
      'Empresas con alto volumen de seguimiento de clientes'
    ],
    example: 'Incrementó la tasa de cierre de ventas por seguimiento automático',
    prices: {
      normal: { price: 1900, maintenance: 300 }
    },
    url: 'https://agents-ai.andrewcr.com',
    color: '#FF1493'
  },
  {
    id: 'blog-seo',
    name: 'Agente Blog SEO',
    description: 'Detecta tendencias y genera artículos automáticamente para posicionar tu marca.',
    functionalities: [
      'Detección de tendencias',
      'Generación de artículos automatizada',
      'Optimización SEO'
    ],
    benefits: [
      'Destaca frente a la competencia',
      'Atrae clientes automáticamente',
      'Mejora visibilidad online'
    ],
    cases: [
      'Negocios que quieren mejorar presencia online',
      'Empresas que buscan contenido SEO constante'
    ],
    example: 'Generó artículos SEO que aumentaron tráfico orgánico un 35%',
    prices: {
      normal: { price: 1200, maintenance: 200 }
    },
    url: 'https://agents-ai.andrewcr.com',
    color: '#FF8C00'
  },
  {
    id: 'consultor-voz',
    name: 'Agente Consultor con voz',
    description: 'Organiza reuniones y recordatorios de forma automática, asegurando que cada cita genere resultados.',
    functionalities: [
      'Organización automática de reuniones',
      'Recordatorios proactivos',
      'Generación de alertas y notificaciones'
    ],
    benefits: [
      'Asegura cumplimiento de citas',
      'Optimiza resultados de negocio',
      'Ahorro de tiempo'
    ],
    cases: [
      'Profesionales y empresas que requieren gestión de citas eficiente',
      'Equipos que necesitan recordatorios automáticos'
    ],
    example: 'Mejoró la tasa de asistencia a reuniones y seguimiento de clientes',
    prices: {
      normal: { price: 1900, maintenance: 300 }
    },
    url: 'https://agents-ai.andrewcr.com',
    color: '#20B2AA'
  }
];

module.exports = agents;