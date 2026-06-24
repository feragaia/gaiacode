export interface Servicio {
  slug: string;
  titulo: string;
  subtitulo: string;
  descripcionCorta: string;
  descripcionLarga: string;
  icono: string;
  beneficios: string[];
  caracteristicas: string[];
}

export const servicios: Servicio[] = [
  {
    slug: "desarrollo-software",
    titulo: "Desarrollo de Software",
    subtitulo: "Soluciones digitales a la medida de tu institución",
    descripcionCorta:
      "Creamos plataformas educativas, sistemas de gestión y aplicaciones web personalizadas para potenciar tu institución.",
    descripcionLarga:
      "Desarrollamos software robusto y escalable utilizando tecnologías modernas. Desde plataformas de e-learning hasta sistemas administrativos, cada solución se construye pensando en las necesidades específicas de tu institución educativa. Nuestro proceso ágil garantiza entregas rápidas sin sacrificar calidad.",
    icono: "code",
    beneficios: [
      "Plataformas adaptadas a tu modelo educativo",
      "Integración con sistemas existentes (SGA, LMS)",
      "Escalabilidad para miles de usuarios simultáneos",
      "Soporte técnico continuo y actualizaciones",
    ],
    caracteristicas: [
      "Arquitectura moderna y modular",
      "API RESTful y GraphQL",
      "Autenticación y roles de usuario",
      "Panel de administración intuitivo",
    ],
  },
  {
    slug: "servidores-educativos",
    titulo: "Servidores para Plataformas Educativas",
    subtitulo: "Infraestructura confiable para tu ecosistema digital",
    descripcionCorta:
      "Implementamos y administramos servidores optimizados para plataformas educativas como Moodle, Canvas y Blackboard.",
    descripcionLarga:
      "Ofrecemos servicios completos de infraestructura en la nube y on-premise. Configuramos, monitoreamos y mantenemos servidores dedicados a plataformas educativas, garantizando alta disponibilidad, rendimiento óptimo y seguridad de datos. Incluimos respaldos automáticos y planes de recuperación ante desastres.",
    icono: "server",
    beneficios: [
      "Alta disponibilidad (99.9% uptime garantizado)",
      "Respaldos automatizados y recuperación ante desastres",
      "Optimización específica para Moodle, Canvas y Blackboard",
      "Soporte técnico 24/7",
    ],
    caracteristicas: [
      "Balanceo de carga y auto-escalado",
      "Monitoreo proactivo con alertas",
      "Seguridad perimetral y certificados SSL",
      "Migración asistida desde servidores actuales",
    ],
  },
  {
    slug: "capacitacion-rea",
    titulo: "Capacitación en Diseño de REA",
    subtitulo: "Forma a tu equipo en recursos educativos abiertos",
    descripcionCorta:
      "Talleres y cursos para que docentes y diseñadores creen recursos educativos abiertos de alta calidad.",
    descripcionLarga:
      "Impartimos capacitaciones prácticas en diseño instruccional y creación de Recursos Educativos Abiertos (REA). Nuestros talleres cubren desde los fundamentos pedagógicos hasta herramientas digitales avanzadas, incluyendo estándares de accesibilidad y licenciamiento Creative Commons. Modalidades presencial y en línea.",
    icono: "book",
    beneficios: [
      "Docentes capacitados en diseño instruccional digital",
      "Creación de materiales reutilizables y adaptables",
      "Reducción de costos en producción de contenido",
      "Certificación con valor curricular",
    ],
    caracteristicas: [
      "Talleres prácticos con proyectos reales",
      "Material didáctico y plantillas descargables",
      "Seguimiento y retroalimentación personalizada",
      "Disponible en modalidades sincrónica y asincrónica",
    ],
  },
  {
    slug: "diseno-reactivos",
    titulo: "Diseño de Reactivos tipo CENEVAL",
    subtitulo: "Evaluaciones alineadas a estándares nacionales",
    descripcionCorta:
      "Diseñamos bancos de reactivos y evaluaciones conforme a los lineamientos del CENEVAL y otros estándares.",
    descripcionLarga:
      "Especialistas en diseño de instrumentos de evaluación alineados al perfil de egreso CENEVAL y marcos curriculares nacionales. Creamos bancos de reactivos con validez estadística, incluyendo preguntas de opción múltiple, ensayo, casos prácticos y simulaciones. Realizamos pilotaje y análisis psicométrico.",
    icono: "clipboard",
    beneficios: [
      "Alineación curricular garantizada",
      "Banco de reactivos con validez estadística",
      "Reducción de sesgos en evaluación",
      "Ahorro de tiempo en diseño de exámenes",
    ],
    caracteristicas: [
      "Reactivos de opción múltiple, ensayo y caso",
      "Análisis de dificultad y discriminación",
      "Tablas de especificaciones por competencia",
      "Integración con plataformas de evaluación digital",
    ],
  },
  {
    slug: "apps-educativas",
    titulo: "Aplicaciones para REA en Línea",
    subtitulo: "Crea recursos educativos sin ser experto en tecnología",
    descripcionCorta:
      "Plataformas web y aplicaciones para que docentes diseñen recursos educativos interactivos sin programar.",
    descripcionLarga:
      "Desarrollamos aplicaciones intuitivas que permiten a cualquier educador crear recursos educativos atractivos y funcionales. Editores de contenido interactivo, generadores de infografías, creadores de presentaciones dinámicas y herramientas de gamificación. Todo desde el navegador, sin instalar software.",
    icono: "app",
    beneficios: [
      "Creación de contenido sin conocimientos técnicos",
      "Recursos interactivos que aumentan el engagement",
      "Colaboración en tiempo real entre docentes",
      "Exportación a múltiples formatos (HTML, PDF, SCORM)",
    ],
    caracteristicas: [
      "Editor visual drag-and-drop",
      "Plantillas prediseñadas personalizables",
      "Biblioteca de recursos multimedia integrada",
      "Publicación directa en LMS compatibles",
    ],
  },
  {
    slug: "herramientas-ia",
    titulo: "Herramientas de IA para el Aprendizaje",
    subtitulo: "Inteligencia artificial al servicio de la educación",
    descripcionCorta:
      "Integramos y desarrollamos herramientas de IA que potencian la enseñanza personalizada y el aprendizaje adaptativo.",
    descripcionLarga:
      "Aprovechamos el poder de la inteligencia artificial generativa y el machine learning para crear asistentes virtuales educativos, sistemas de tutoría inteligente, generación automatizada de contenido, análisis predictivo de rendimiento estudiantil y chatbots de atención. Capacitamos a docentes y estudiantes en el uso ético y efectivo de la IA.",
    icono: "robot",
    beneficios: [
      "Personalización del aprendizaje a escala",
      "Automatización de tareas administrativas docentes",
      "Retroalimentación inmediata para estudiantes",
      "Análisis de datos para toma de decisiones",
    ],
    caracteristicas: [
      "Asistentes virtuales basados en GPT y modelos open-source",
      "Generación automática de ejercicios y exámenes",
      "Sistema de recomendación de contenido",
      "Dashboard de analytics educativos",
    ],
  },
];
