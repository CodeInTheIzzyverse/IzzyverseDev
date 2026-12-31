import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
} from '@/features/about/types/about.types';

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'keyvanti',
    company: 'KeyvanTI',
    website: 'https://keyvanti.com/',
    role: {
      es: 'Desarrolladora de Software (Prácticas CENSA)',
      en: 'Software Developer (CENSA Internship)',
    },
    period: {
      es: 'Agosto 2026 — Presente',
      en: 'August 2026 — Present',
    },
    modality: {
      es: 'Agencia digital · Pasantía laboral',
      en: 'Digital agency · Work placement',
    },
    summary: {
      es: 'Apoyo en implementación de sitios web, tiendas online, automatizaciones y soluciones digitales a la medida para clientes reales.',
      en: 'Contributing to client websites, e-commerce storefronts, workflow automations, and custom software solutions.',
    },
    highlights: [
      {
        es: 'Automatización de procesos e integraciones usando n8n',
        en: 'Process automation and API integrations using n8n',
      },
      {
        es: 'Desarrollo y personalización en WordPress, Tiendanube y Shopify',
        en: 'Storefront and site builds in WordPress, Tiendanube, and Shopify',
      },
      {
        es: 'Desarrollo a la medida adaptado a las necesidades de cada cliente',
        en: 'Custom development tailored to each client project',
      },
    ],
    tools: ['n8n', 'WordPress', 'Tiendanube', 'Shopify', 'Custom Dev'],
    accent: 'violet',
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'udea',
    institution: 'Universidad de Antioquia',
    program: {
      es: 'Ingeniería de Sistemas',
      en: 'Systems Engineering',
    },
    period: '2023-1 — Presente',
    stage: {
      es: '9.º semestre en curso',
      en: 'Currently in 9th semester',
    },
    statusNote: {
      es: 'Disponible para prácticas laborales (semestre de industria)',
      en: 'Open to industry internships (industry semester)',
    },
    highlights: [
      {
        es: 'Arquitectura de software, diseño de sistemas y patrones de diseño',
        en: 'Software architecture, systems design, and design patterns',
      },
      {
        es: 'Desarrollo web full stack: frontend moderno, backend y bases de datos',
        en: 'Full-stack web development: modern frontend, backend, and databases',
      },
      {
        es: 'Metodologías ágiles (Scrum), cloud computing y sistemas distribuidos',
        en: 'Agile methodologies (Scrum), cloud computing, and distributed systems',
      },
    ],
    accent: 'teal',
  },
  {
    id: 'censa',
    institution: 'CENSA',
    program: {
      es: 'Técnico Laboral en Análisis y Desarrollo de Software',
      en: 'Technical Degree in Software Analysis and Development',
    },
    period: '2026-1 — Presente',
    stage: {
      es: 'Finalizando prácticas laborales por pasantía',
      en: 'Completing internship work placement',
    },
    statusNote: {
      es: 'Enfoque práctico en análisis de requisitos, APIs y entregas ágiles',
      en: 'Hands-on focus on requirements analysis, APIs, and agile delivery',
    },
    highlights: [
      {
        es: 'Ciclo completo de desarrollo: análisis, modelado, implementación y pruebas',
        en: 'Full software lifecycle: analysis, modeling, implementation, and testing',
      },
      {
        es: 'Experiencia aplicada cerrando etapa de pasantía profesional en KeyvanTI',
        en: 'Applied production practice completing internship at KeyvanTI',
      },
    ],
    accent: 'blue',
  },
];

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    id: 'udea-artificial-intelligence',
    title: 'Inteligencia Artificial para las Ingenierías y Ciencias',
    issuer: 'Universidad de Antioquia',
    instructors: 'Facultad de Ingeniería · UdeA',
    yearLabel: 'Universidad de Antioquia · 2025-1',
    pdfPath: '/certificates/udea-artificial-intelligence.pdf',
    accent: 'blue',
    note: {
      es: 'Fundamentos y aplicaciones de Inteligencia Artificial, Machine Learning y Redes Neuronales orientados a ingeniería y ciencias.',
      en: 'Foundations and applications of Artificial Intelligence, Machine Learning, and Neural Networks for engineering and sciences.',
    },
  },
  {
    id: 'udemy-react-next',
    title: 'React JS con TypeScript & Next.js — Curso Desarrollo FullStack',
    issuer: 'Udemy',
    instructors: 'Ignacio (bluuweb)',
    yearLabel: 'Udemy Certificate',
    pdfPath: '/certificates/udemy-react.pdf',
    accent: 'blue',
    note: {
      es: 'Desarrollo full stack moderno con React, TypeScript, App Router en Next.js y despliegue productivo.',
      en: 'Modern full stack development covering React, TypeScript, Next.js App Router, and production delivery.',
    },
  },
  {
    id: 'udemy-node-mongo',
    title: 'Node.js, Express, MongoDB & More: The Complete Bootcamp',
    issuer: 'Udemy',
    instructors: 'Jonas Schmedtmann',
    yearLabel: 'Udemy Certificate',
    pdfPath: '/certificates/udemy-node.pdf',
    accent: 'teal',
    note: {
      es: 'Arquitectura backend RESTful, autenticación, modelado de datos en MongoDB y buenas prácticas de seguridad.',
      en: 'RESTful backend architecture, authentication, MongoDB data modeling, and security best practices.',
    },
  },
  {
    id: 'udemy-java-university',
    title: 'Universidad Java - Cero a Experto - Actualizado',
    issuer: 'Udemy · Global Mentoring',
    instructors: 'Ing. Ubaldo Acosta, Ing. Marcela Gamiño',
    hoursLabel: '+155 hrs',
    yearLabel: 'Udemy Certificate',
    pdfPath: '/certificates/udemy-java.pdf',
    accent: 'violet',
    note: {
      es: 'Formación integral de más de 155 horas en Java, POO, patrones, bases de datos y arquitectura empresarial.',
      en: 'Comprehensive 155+ hour curriculum spanning Java fundamentals, OOP, patterns, databases, and enterprise architecture.',
    },
  },
  {
    id: 'ubicua-xr',
    title: 'Realidad Virtual y Aumentada',
    issuer: 'Ubicua',
    instructors: 'Ubicua XR Program',
    levelLabel: {
      es: '3 certificados · Niveles 1 y 2',
      en: '3 certificates · Levels 1 & 2',
    },
    yearLabel: 'Ubicua · 2026-06',
    documents: [
      {
        id: 'ubicua-vr-ar1',
        label: { es: 'Nivel 1 · Fundamentos', en: 'Level 1 · Foundations' },
        pdfPath: '/certificates/ubicua-vr-ar1.pdf',
      },
      {
        id: 'ubicua-vr-ar2-practices',
        label: { es: 'Nivel 2 · Prácticas', en: 'Level 2 · Practices' },
        pdfPath: '/certificates/ubicua-vr-ar2-practices.pdf',
      },
      {
        id: 'ubicua-vr-ar2-tech',
        label: { es: 'Nivel 2 · Tecnología', en: 'Level 2 · Technology' },
        pdfPath: '/certificates/ubicua-vr-ar2-tech.pdf',
      },
    ],
    accent: 'teal',
    note: {
      es: 'Formación completa en realidad virtual y aumentada (AR, VR, modelado 3D y prototipado interactivo) respaldada por 3 certificados oficiales de distinto nivel.',
      en: 'Comprehensive virtual and augmented reality training (AR, VR, 3D modeling, and interactive prototyping) backed by 3 official level certificates.',
    },
  },
];
