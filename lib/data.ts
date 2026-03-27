// ============================================================
// MATRIZ DE CONCEPTUALIZACIÓN TEÓRICA Y EPISTEMOLÓGICA
// Programa: Administración de Empresas — Esumer
// Fuente: MATRIZ_AE__1_.xlsx (sin modificaciones de contenido)
// ============================================================

export const programa = {
  nombre: "Administración de Empresas",
  institucion: "Institución Universitaria Esumer",
  propositoGlobal:
    "Formar un profesional en Administración de Empresas que actué desde lo local en un ambiente global bajo un enfoque territorial, en perspectiva de aportar al propósito de generar competitividad sistémica desde el ámbito organizacional; a través de la incorporación de pensamiento y actuar prospectivo, estratégico y sistémico, la filosofía de asociatividad empresarial desde una perspectiva de integración empresarial, la innovación empresarial y el desarrollo de los procesos y funciones administrativas.",
  idealFormacion: [
    "un alto sentido de responsabilidad social, entendiendo este aspecto, como que, durante el proceso de estudio, adquiera conciencia en cuanto al alcance de su labor para contribuir al bienestar y el desarrollo de la sociedad y que ello prime cualquier interés particular.",
    "una alta significación de la conservación del medio ambiente en la empresa o el externo a ella. En este aspecto el egresado estará en capacidad de administrar proyectos que no afecten el espacio ambiental y que más bien tengan presente la protección del mismo.",
    "se comportará en todo su accionar profesional de manera ética, teniendo en cuenta y siendo leal a los valores sociales de la comunidad donde actúa y consecuente con la filosofía que la Fundación le ha proporcionado en el proceso de formación. Por su importancia, la ÉTICA es abordada en forma transversal dentro del plan de estudios.",
  ],
  resumenPerfilEgresado:
    "El egresado del programa de Administración de Empresas de Esumer es un profesional con visión estratégica y prospectiva que comprende y gestiona las organizaciones desde una perspectiva territorial y global. El egresado de Esumer está preparado para liderar procesos organizacionales orientados por objetivos con responsabilidad social, articulando dinámicas locales con tendencias globales para fortalecer la competitividad empresarial. capaces de administrar y dirigir organizaciones con un enfoque global, con capacidad de incidir en el desarrollo de la economía local. capaz de elevar las condiciones de competitividad desde un enfoque sistémico; que se articule de forma estructural con actores, planes, programas, proyectos; es decir, con las diversas dinámicas que hacen presencia en el territorio; responda a las nuevas exigencias de los mercados, dadas las condiciones cambiantes de la economía y la tecnología en el contexto de la globalización.",
};

export type AmbitoCognitivo = "Aplicar" | "Crear" | "Evaluar" | "Analizar";

export interface ResultadoAprendizaje {
  resultado: string;
  ambitoCognitivo: AmbitoCognitivo;
  asignaturas: string[];
  perfilEgreso: string;
}

export const resultadosAprendizaje: ResultadoAprendizaje[] = [
  {
    resultado:
      "Planea los recursos organizacionales, aplicando principios de administración para garantizar el cumplimiento de los objetivos estratégicos de la organización",
    ambitoCognitivo: "Aplicar",
    asignaturas: [
      "Principios de Administración",
      "Competencias comunicativas y tecnológicas",
      "Cultura ambiental",
      "Investigación de operaciones",
      "Administración del talento humano",
      "Práctica en planeación estratégica",
      "Simulación empresarial",
      "Electiva",
      "Optativa",
      "Competencias ciudadanas",
      "Negocios Digitales",
      "Resolución de conflictos",
      "Liderazgo y visión estratégica",
      "Emprendimiento e innovación",
      "Formulación y evaluación de proyectos",
      "Desarrollo sostenible",
      "Competitividad y prospectiva",
    ],
    perfilEgreso:
      "Maneja el concepto de la empresa y la organización desde una perspectiva territorial. -Trabaja por objetivos de manera proactiva",
  },
  {
    resultado:
      "Diseña procesos de encadenamiento productivo y relacionamiento estructural con actores del territorio y eslabones de la cadena de valor, promoviendo la articulación interinstitucional y el desarrollo económico local.",
    ambitoCognitivo: "Crear",
    asignaturas: [
      "Competencias ciudadanas",
      "Modelos de gestión",
      "Asociatividad Empresarial",
      "Arquitectura organizacional",
      "Práctica Gestión Organizacional",
      "Productividad empresarial",
      "Investigación de operaciones",
      "Práctica gestión de la producción",
      "Simulación empresarial",
      "Principios de Administración",
      "Principios de economía",
      "Electiva",
      "Optativa",
      "Inteligencia Artificial en la gestión empresarial",
      "Emprendimiento e innovación",
      "Inteligencia de negocios",
      "Desarrollo sostenible",
      "Competitividad y prospectiva",
      "Resolución de conflictos",
      "Liderazgo y visión estratégica",
    ],
    perfilEgreso:
      "Conecta las dimensiones presentes en un territorio para buscar la competitividad empresarial desde una mirada sistémica.",
  },
  {
    resultado:
      "Desarrolla procesos de investigación e innovación orientados a incrementar la competitividad empresarial, desde un enfoque sistémico y con responsabilidad social.",
    ambitoCognitivo: "Evaluar",
    asignaturas: [
      "Investigación de operaciones",
      "Práctica en desarrollo Humano",
      "Práctica en planeación estratégica",
      "Simulación empresarial",
      "Práctica de riesgos empresariales",
      "Práctica en modelación empresarial",
      "Práctica en Tecnologías Disruptivas",
      "Inteligencia Artificial en la gestión empresarial",
      "Métodos cuantitativos",
      "Inteligencia de negocios",
      "Desarrollo sostenible",
      "Competitividad y prospectiva",
      "Resolución de conflictos",
      "Liderazgo y visión estratégica",
    ],
    perfilEgreso: "Actúa en la localidad desde un enfoque global",
  },
  {
    resultado:
      "Aplica conocimientos del desarrollo territorial para intervenir en procesos de desarrollo local, considerando las dinámicas sociopolíticas, económicas y culturales del entorno",
    ambitoCognitivo: "Analizar",
    asignaturas: [
      "Práctica en planeación estratégica",
      "Simulación empresarial",
      "Electiva",
      "Optativa",
      "Competencias ciudadanas",
      "Modelos de gestión",
      "Indicadores para la gestión",
      "Gestión del servicio",
      "Relaciones corporativas",
      "Negocios Digitales",
      "Técnicas de negociación",
      "Emprendimiento e innovación",
      "Formulación y evaluación de proyectos",
      "Desarrollo sostenible",
      "Competitividad y prospectiva",
    ],
    perfilEgreso:
      "Desarrolla procesos asociativos y de integración empresarial",
  },
  {
    resultado:
      "Elaborar modelos de gestión organizacional, seleccionando estrategias y estructuras adecuadas al contexto empresarial y al ciclo de vida de la organización.",
    ambitoCognitivo: "Crear",
    asignaturas: [
      "Simulación empresarial",
      "Práctica modelación empresarial",
      "Riesgos financieros",
      "Electiva",
      "Optativa",
      "Competencias ciudadanas",
      "Modelos de Gestión",
      "Indicadores para la gestión",
      "Inteligencia Artificial en la gestión empresarial",
      "Negocios Digitales",
      "Métodos cuantitativos",
    ],
    perfilEgreso:
      "Gerencia la organización desde un pensamiento prospectivo, estratégico y sistémico.",
  },
  {
    resultado:
      "Relaciona el marco legal vigente en contextos organizacionales, evidenciando una conducta ética e integral en la toma de decisiones",
    ambitoCognitivo: "Aplicar",
    asignaturas: [
      "Práctica en desarrollo humano",
      "Psicología organizacional",
      "Administración del talento humano",
      "Simulación empresarial",
      "Legislación comercial",
      "Administración Tributaria",
      "Auditoría y control Interno",
      "Electiva",
      "Optativa",
      "Competencias ciudadanas",
      "Inteligencia Artificial en la gestión empresarial",
      "Negocios Digitales",
      "Emprendimiento e innovación",
      "Legislación Laboral",
    ],
    perfilEgreso: "Contribuye a consolidar la alianza Universidad-Empresas-Estado.",
  },
  {
    resultado:
      "Emplea herramientas matemáticas, estadísticas, contables, lecto-escritoras y tecnológicas para el análisis, gestión y solución de problemas organizacionales.",
    ambitoCognitivo: "Analizar",
    asignaturas: [
      "Matemáticas empresariales",
      "Investigación de Operaciones",
      "Fundamentos de contabilidad",
      "Estadística",
      "Costos y presupuestos",
      "Métodos cuantitativos",
      "Matemáticas financieras",
      "Indicadores para la gestión",
      "Inteligencia Artificial en la gestión empresarial",
      "Contabilidad administrativa",
      "Analítica y herramientas de visualización de datos",
      "Práctica en Modelación empresarial",
      "Simulación empresarial",
      "Práctica en Tecnologías Disruptivas",
      "Gestión de la calidad",
      "Riesgos Financieros",
      "Administración financiera",
    ],
    perfilEgreso: "",
  },
];

export interface Teoria {
  teoria: string;
  autor: string;
  impactoNucleos?: string;
}

export interface CategoriaEpistemologica {
  categoria: string;
  fundamento?: string;
  teorias: Teoria[];
}

export const fundamentosEpistemologicos: CategoriaEpistemologica[] = [
  {
    categoria: "Status epistemológico de la Administración",
    fundamento:
      "Se reafirma el carácter científico de la administración, su complejidad, objeto y método y su incorporación entre el marco de lo económico y lo humanista.",
    teorias: [
      {
        teoria: "Status epistemológico de la Administración",
        autor: "Mario Bunge",
        impactoNucleos: "Formación Integral - Prospectiva- Investigación -Economía-",
      },
      {
        teoria: "Teoría de la Administración científica (eficiencia, tiempos, productividad)",
        autor: "Frederick Winslow Taylor",
      },
      {
        teoria: "Teoría Clásica de la Administración (estructura funciones y principios)",
        autor: "Henri Fayol",
      },
      {
        teoria: "Teoría de la Burocracia (modelos, jerarquías y autoridades)",
        autor: "Max Weber",
      },
      {
        teoria: "Teorías de las funciones de áreas y departamentos",
        autor: "Luther Gulick y Lyndall Urwick",
      },
      {
        teoria: "Teorías de la planeación básica (programación, incentivos y control)",
        autor: "Henry Gantt",
      },
      {
        teoria: "Teoría de movimientos y tiempos organizacionales",
        autor: "Frank y Lillian Gilbreth",
      },
      {
        teoria: "Teoría de la configuración y la postura estratégica",
        autor: "Henry Mintzberg",
      },
      {
        teoria: "Teoría de la cultura y la acción corporativa",
        autor: "Thomas Peters y Robert Waterman",
      },
    ],
  },
  {
    categoria: "Teorías Organizacionales",
    fundamento:
      "Pionero en el discurso y estudios del hombre como factor clave en las empresas",
    teorias: [
      {
        teoria: "Teoría de las Relaciones Humanas",
        autor: "Elton Mayo",
        impactoNucleos:
          "Formación Integral- economía, prospectiva- Investigación- Contable y financiera - Mercadeo- comercio internacional",
      },
      {
        teoria: "Teoría del Comportamiento Organizacional",
        autor: "Abraham Maslow, Douglas McGregor",
      },
      {
        teoria:
          "Teoría de Sistemas- considerando a la empresa como un sistema organizacional abierto que se conforman por subsistemas",
        autor: "Ludwig von Bertalanffy",
      },
      {
        teoria: "Teoría Contingencial- la relación continua entre la estructura y estrategia",
        autor: "Joan Woodward, Paul Lawrence, Jay Lorsch",
      },
      {
        teoria:
          "Teoría Neoclásica- Introducción de principios administrativos por objetivos y resultados",
        autor: "Peter Drucker",
      },
      {
        teoria:
          "Teoría humanista y de relaciones humanas en las organizaciones, la ponderación del factor humano como poder dentro de las empresas",
        autor: "Mary Parker Follett",
      },
    ],
  },
  {
    categoria: "Teorías Administrativas",
    teorias: [
      {
        teoria:
          "Teoría de relaciones y grupos de interés, stakeholders - impacto de decisiones y relación con actores",
        autor: "Edward Freeman y Joseph Badaraco",
      },
      {
        teoria: "Teoría de la calidad total y el enfoque de procesos con excelencia",
        autor: "W. Edwards Deming y Joseph Juran",
      },
      {
        teoria: "Teoría de la disrupción y cambios, sobre todo enfoque tecnológico",
        autor: "Clayton Christensen",
      },
      { teoria: "Teoría de la cooperación", autor: "Chester Barnard" },
      {
        teoria: "Teoría de la competitividad, la integración, la ventaja y el valor",
        autor: "Michael Porter",
      },
      {
        teoria: "Teoría de la innovación y la capacidad de adaptación",
        autor: "Gary Hamel",
      },
      {
        teoria:
          'Teoría Z, enfocada en la cultura organizacional, la lealtad y el compromiso de los empleados, adaptando prácticas gerenciales japonesas.',
        autor: "William Ouchi",
      },
    ],
  },
  {
    categoria: "Teorías de Gestión",
    teorias: [
      {
        teoria: "Teoría de la calidad total y el enfoque de procesos con excelencia",
        autor: "W. Edwards Deming y Joseph Juran",
        impactoNucleos:
          "Mercadeo- contabilidad y finanzas- prospectiva - economía- comercio internacional",
      },
      {
        teoria: "Teorías de inteligencia emocional y liderazgo efectivo",
        autor: "Daniel Goleman",
      },
      {
        teoria: "Teorías de cuadros de mando integral, la sistematización y los KPI",
        autor: "Robert Kaplan y David Norton",
      },
    ],
  },
  {
    categoria: "Teorías Emergentes",
    teorias: [
      {
        teoria:
          "Teorías de gestión de cambio para líderes, cambios paradigmáticos y rupturas organizacionales",
        autor: "Marshall Goldsmith",
        impactoNucleos:
          "Investigación, jurídica- tecnologías de la información-Formación Integral- Inglés",
      },
      {
        teoria: "Desarrollos avanzados de IA - IA especiales y modelos avanzados computacionales",
        autor: "Mustafa Suleyman y Michael Bhaskar",
        impactoNucleos:
          "Formación Integral, Matemáticas, economía, contabilidad y finanzas, prospectiva, investigación",
      },
      {
        teoria: "Teorías de IA co-inteligencia y modelos LLM para el futuro",
        autor: "Ethan Mollick",
        impactoNucleos:
          "Formación Integral, Matemáticas, economía, contabilidad y finanzas, prospectiva, investigación",
      },
      {
        teoria: "Gestión del Cambio y Liderazgo transformacional",
        autor: "John Kotter, William Bridges",
      },
    ],
  },
  {
    categoria: "Desarrollo Humano, Visión y Liderazgo Transformacional",
    teorias: [],
    fundamento: "Formación Integral",
  },
  {
    categoria: "Prospectiva y Planeación Estratégica",
    teorias: [],
    fundamento:
      "Formación Integral- Prospectiva- Tecnologías de la información- Mercadeo- Economía- contabilidad y finanzas",
  },
];
