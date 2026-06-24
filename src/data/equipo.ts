export interface Miembro {
  nombre: string;
  cargo: string;
  descripcion: string;
  foto?: string;
}

export const equipo: Miembro[] = [
  {
    nombre: "Alex García",
    cargo: "Director General & Fundador",
    descripcion: "Ingeniero en Sistemas con más de 10 años de experiencia en tecnología educativa. Apasionado por crear soluciones que transformen la forma de enseñar y aprender.",
  },
  {
    nombre: "Mariana Soto",
    cargo: "Directora de Diseño Instruccional",
    descripcion: "Pedagoga y diseñadora instruccional especializada en REA y evaluación educativa. Ha capacitado a más de 500 docentes en diseño de materiales digitales.",
  },
  {
    nombre: "Ricardo Luna",
    cargo: "Líder de Desarrollo",
    descripcion: "Full-stack developer con expertise en plataformas educativas escalables. Arquitecto de soluciones para instituciones con miles de usuarios concurrentes.",
  },
  {
    nombre: "Diana Peña",
    cargo: "Especialista en IA Educativa",
    descripcion: "Científica de datos enfocada en aplicaciones de machine learning para educación. Desarrolla asistentes inteligentes y sistemas de aprendizaje adaptativo.",
  },
];
