export interface Proyecto {
  id: string;
  titulo: string;
  cliente: string;
  categoria: string;
  descripcion: string;
  resultados: string[];
  imagen?: string;
}

export const proyectos: Proyecto[] = [
  {
    id: "lms-universidad",
    titulo: "Plataforma LMS Personalizada",
    cliente: "Universidad del Valle de México",
    categoria: "Desarrollo de Software",
    descripcion: "Migración y personalización de plataforma Moodle para 15,000 estudiantes con integración de IA para recomendación de contenido.",
    resultados: ["Reducción del 40% en tickets de soporte", "Aumento del 25% en retención de estudiantes", "98% de uptime en el primer año"],
  },
  {
    id: "rea-interactivos",
    titulo: "Creador de REA Interactivos",
    cliente: "Secretaría de Educación Pública",
    categoria: "Apps Educativas",
    descripcion: "Aplicación web para que docentes diseñen recursos educativos interactivos sin conocimientos técnicos.",
    resultados: ["10,000+ recursos creados en el primer semestre", "Adoptado por 200+ escuelas", "NPS de 85 entre docentes usuarios"],
  },
  {
    id: "ia-tutor",
    titulo: "Asistente Virtual de Tutoría IA",
    cliente: "Prepa en Línea",
    categoria: "Herramientas de IA",
    descripcion: "Chatbot inteligente basado en GPT que responde dudas académicas 24/7 y genera ejercicios personalizados.",
    resultados: ["80% de preguntas resueltas sin intervención humana", "Reducción del 60% en carga de tutores", "Disponibilidad 24/7"],
  },
];
