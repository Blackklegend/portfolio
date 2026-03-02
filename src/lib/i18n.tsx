import { createContext, useContext, useState, type ReactNode } from 'react';

export type Language = 'en' | 'pt' | 'es';

// English translations
const en = {
  nav: {
    about: 'About',
    experience: 'Experience',
    skills: 'Skills',
    projects: 'Projects',
    contact: 'Contact',
    letsTalk: "Let's Talk",
    downloadResume: 'Download Resume',
  },
  hero: {
    title: 'Senior Backend Engineer | Node.js Specialist',
    subtitle: '5 years of experience building scalable systems, leading teams, and delivering 40% performance gains',
    yearsExp: 'Years Exp',
    sla: 'SLA',
    performance: 'Performance',
    costReduction: 'Cost Reduction',
    viewExperience: 'View Experience',
    getInTouch: 'Get in Touch',
    scroll: 'Scroll',
  },
  about: {
    title: 'ABOUT ME',
    description1: "Software Engineer with 5 years of experience, hands-on in new projects and legacy systems in production. I've built teams from scratch, made critical technical decisions, and managed projects end-to-end.",
    description2: 'Practical experience with AWS and GCP, CI/CD (GitHub Actions), Docker, Nginx, and microservices architecture. I\'ve delivered performance gains of up to 40% and maintained a 99% SLA.',
    description3: 'My strengths include architectural decision-making, technical mentoring, continuous feedback, technical backlog management, and clear communication between engineering, product, and stakeholders.',
    location: 'Joinville, Santa Catarina, Brazil',
    languages: 'Portuguese, English (C2), Spanish (C1)',
    keyAchievements: 'Key Achievements',
    atAGlance: 'At a Glance',
    yearsExperience: 'Years Experience',
    companies: 'Companies',
    languagesLabel: 'Languages',
    achievements: {
      performance: 'Performance improvement in production systems',
      sla: 'SLA maintained across microservices',
      cost: 'Infrastructure cost reduction at Findev',
    },
  },
  experience: {
    title: 'WORK EXPERIENCE',
    subtitle: 'From leading teams as a co-founder to optimizing production systems at scale, I\'ve delivered measurable results across diverse technical environments.',
    careerPath: 'Career Path',
    technologies: 'Technologies',
    positions: {
      mailou: {
        role: 'Senior Backend Engineer',
        highlights: [
          'Lead architectural decisions in production systems with complex data migrations (PostgreSQL, MySQL)',
          'Manage AWS infrastructure (EC2, S3, VPC) and Nginx servers with focus on high availability',
          'Implement CI/CD systems using GitHub Actions',
          'Built distributed queue system with Node.js/TypeScript using autoscaling and message streaming',
          'Developed RPA automations with Puppeteer, web scraping, and Windows UWP automation with 90%+ success rates',
          'Delivered up to 40% performance gain and significant error reduction',
        ],
      },
      findev: {
        role: 'Lead Developer & Co-Founder',
        highlights: [
          'Led architectural decisions reducing infrastructure costs by 60%',
          'Defined MongoDB as primary database for social platform with analytics focus',
          'Evaluated and implemented GraphQL for frontend-backend integration',
          'Established code standards, CI/CD pipelines, and quality practices',
          'Built and led development teams from scratch, increasing delivery velocity by 15%',
        ],
      },
      serbet: {
        role: 'Fullstack Developer',
        highlights: [
          'Evolved legacy systems in production (Java EE 6/8, AngularJS)',
          'Led rewriting of essential system page, eliminating 100% of visual bugs',
          'Reduced delays by 25% and decreased resource consumption',
          'Improved code quality through technical reviews and MySQL optimizations',
          'Worked with Docker and AWS for deployment and stability',
        ],
      },
      ottimizza: {
        role: 'Java Fullstack Developer',
        highlights: [
          'Developed ecosystem with 10 microservices in Java Spring',
          'Contributed to 30% performance improvements in production',
          'Maintained 99% SLA with Kafka and Heroku deployment',
          'Participated in defining architecture and best practices',
        ],
      },
    },
  },
  skills: {
    title: 'EXPERTISE',
    subtitle: 'Deep expertise in backend development, cloud infrastructure, and system architecture. Specialized in Node.js with proven experience leading teams and delivering scalable solutions.',
    categories: {
      backend: { title: 'Backend & Languages', highlight: 'Node.js Specialist' },
      apis: { title: 'APIs & Architecture', highlight: 'Microservices Expert' },
      databases: { title: 'Databases', highlight: 'Complex Migrations' },
      cloud: { title: 'Cloud & Infrastructure', highlight: 'AWS Certified Experience' },
      devops: { title: 'DevOps & Tools', highlight: 'CI/CD Pipeline Design' },
      frontend: { title: 'Frontend', highlight: 'Fullstack Capability' },
      leadership: { title: 'Leadership & Practices', highlight: 'Built Teams from Scratch' },
      performance: { title: 'Performance & Quality', highlight: '40% Performance Gains' },
    },
    stats: {
      microservices: 'Microservices Built',
      sla: 'SLA Maintained',
      performance: 'Performance Gain',
      cost: 'Cost Reduction',
    },
  },
  projects: {
    title: 'FEATURED PROJECTS',
    subtitle: 'Advanced systems showcasing architectural excellence and modern development practices. These projects demonstrate my expertise in distributed systems, microservices, and high-performance applications.',
    portfolio: 'Portfolio',
    inDevelopment: 'In Development',
    comingSoon: 'Coming Soon',
    items: {
      recipe: {
        name: 'RECIPE MANAGER',
        description: 'Full-stack recipe management platform with RESTful API and modern React frontend. Features user authentication, recipe CRUD, and search functionality.',
      },
      booking: {
        name: 'EVENT BOOKING SYSTEM',
        description: 'Scalable booking platform built on event-driven architecture for high concurrency. Implements distributed queues with autoscaling and message streaming.',
      },
      chat: {
        name: 'REAL-TIME CHAT',
        description: 'High-performance chat application leveraging Go\'s concurrency and gRPC for real-time communication. Designed for 0 downtime and horizontal scaling.',
      },
      monitor: {
        name: 'OTL MONITOR',
        description: 'Comprehensive monitoring solution for tracking system performance and health metrics. Features real-time dashboards and alerting capabilities.',
      },
    },
  },
  github: {
    title: 'GITHUB',
    openSource: 'Open Source',
    description: 'I believe in the power of open source and actively contribute to the community. Check out my repositories to see what I\'m working on.',
    viewProfile: 'View Profile',
    downloadResume: 'Download Resume',
    memberOf: 'Member of',
    stats: {
      repos: 'Public Repositories',
      contributions: 'Contributions (Last Year)',
      followers: 'Followers',
    },
  },
  contact: {
    title: "LET'S BUILD\nSOMETHING AMAZING",
    subtitle: 'Have a project in mind? Looking for a senior backend engineer to lead your team? Let\'s discuss how we can work together.',
    contactInfo: 'Contact Information',
    connect: 'Connect with me',
    quickActions: 'Quick Actions',
    sendEmail: 'Send an Email',
    connectLinkedIn: 'Connect on LinkedIn',
    viewGitHub: 'View GitHub Profile',
    labels: {
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
      linkedin: 'LinkedIn',
    },
  },
  footer: {
    title: 'Senior Backend Engineer | Node.js Specialist',
    builtWith: 'Built with',
    and: 'and',
    copyright: 'All rights reserved.',
  },
  language: {
    title: 'Language',
    en: 'English',
    pt: 'Português',
    es: 'Español',
  },
};

// Portuguese translations
const pt = {
  nav: {
    about: 'Sobre',
    experience: 'Experiência',
    skills: 'Habilidades',
    projects: 'Projetos',
    contact: 'Contato',
    letsTalk: 'Vamos Conversar',
    downloadResume: 'Baixar Currículo',
  },
  hero: {
    title: 'Engenheiro Backend Sênior | Especialista Node.js',
    subtitle: '5 anos de experiência construindo sistemas escaláveis, liderando equipes e entregando ganhos de 40% em performance',
    yearsExp: 'Anos Exp',
    sla: 'SLA',
    performance: 'Performance',
    costReduction: 'Redução de Custos',
    viewExperience: 'Ver Experiência',
    getInTouch: 'Entre em Contato',
    scroll: 'Rolar',
  },
  about: {
    title: 'SOBRE MIM',
    description1: 'Engenheiro de Software com 5 anos de experiência, atuando em projetos novos e sistemas legados em produção. Construí equipes do zero, tomei decisões técnicas críticas e gerenciei projetos de ponta a ponta.',
    description2: 'Experiência prática com AWS e GCP, CI/CD (GitHub Actions), Docker, Nginx e arquitetura de microsserviços. Entreguei ganhos de performance de até 40% e mantive 99% de SLA.',
    description3: 'Meus pontos fortes incluem tomada de decisões arquiteturais, mentoria técnica, feedback contínuo, gestão de backlog técnico e comunicação clara entre engenharia, produto e stakeholders.',
    location: 'Joinville, Santa Catarina, Brasil',
    languages: 'Português, Inglês (C2), Espanhol (C1)',
    keyAchievements: 'Principais Conquistas',
    atAGlance: 'Em Resumo',
    yearsExperience: 'Anos de Experiência',
    companies: 'Empresas',
    languagesLabel: 'Idiomas',
    achievements: {
      performance: 'Melhoria de performance em sistemas de produção',
      sla: 'SLA mantido em microsserviços',
      cost: 'Redução de custos de infraestrutura na Findev',
    },
  },
  experience: {
    title: 'EXPERIÊNCIA PROFISSIONAL',
    subtitle: 'De liderar equipes como co-fundador a otimizar sistemas de produção em escala, entreguei resultados mensuráveis em diversos ambientes técnicos.',
    careerPath: 'Trajetória de Carreira',
    technologies: 'Tecnologias',
    positions: {
      mailou: {
        role: 'Engenheiro Backend Sênior',
        highlights: [
          'Lidero decisões arquiteturais em sistemas de produção com migrações complexas de dados (PostgreSQL, MySQL)',
          'Gerencio infraestrutura AWS (EC2, S3, VPC) e servidores Nginx com foco em alta disponibilidade',
          'Implemento sistemas CI/CD usando GitHub Actions',
          'Construí sistema de fila distribuída com Node.js/TypeScript usando autoscaling e streaming de mensagens',
          'Desenvolvi automações RPA com Puppeteer, web scraping e automação Windows UWP com taxas de sucesso acima de 90%',
          'Entreguei ganhos de até 40% em performance e redução significativa de erros',
        ],
      },
      findev: {
        role: 'Lead Developer & Co-Fundador',
        highlights: [
          'Liderei decisões arquiteturais reduzindo custos de infraestrutura em 60%',
          'Defini MongoDB como banco de dados principal para plataforma social com foco em analytics',
          'Avaliei e implementei GraphQL para integração frontend-backend',
          'Estabeleci padrões de código, pipelines CI/CD e práticas de qualidade',
          'Construí e liderei equipes de desenvolvimento do zero, aumentando a velocidade de entrega em 15%',
        ],
      },
      serbet: {
        role: 'Desenvolvedor Fullstack',
        highlights: [
          'Evoluí sistemas legados em produção (Java EE 6/8, AngularJS)',
          'Liderei reescrita completa de página essencial, eliminando 100% dos bugs visuais',
          'Reduzi atrasos em 25% e diminuí o consumo de recursos',
          'Melhorei a qualidade do código através de revisões técnicas e otimizações MySQL',
          'Trabalhei com Docker e AWS para deploy e estabilidade',
        ],
      },
      ottimizza: {
        role: 'Desenvolvedor Java Fullstack',
        highlights: [
          'Desenvolvi ecossistema com 10 microsserviços em Java Spring',
          'Contribuí para melhorias de 30% em performance em produção',
          'Mantive 99% de SLA com deploy Kafka e Heroku',
          'Participei da definição de arquitetura e boas práticas',
        ],
      },
    },
  },
  skills: {
    title: 'EXPERTISE',
    subtitle: 'Profunda expertise em desenvolvimento backend, infraestrutura em nuvem e arquitetura de sistemas. Especializado em Node.js com experiência comprovada liderando equipes e entregando soluções escaláveis.',
    categories: {
      backend: { title: 'Backend & Linguagens', highlight: 'Especialista Node.js' },
      apis: { title: 'APIs & Arquitetura', highlight: 'Expert em Microsserviços' },
      databases: { title: 'Bancos de Dados', highlight: 'Migrações Complexas' },
      cloud: { title: 'Cloud & Infraestrutura', highlight: 'Experiência AWS Certificada' },
      devops: { title: 'DevOps & Ferramentas', highlight: 'Design de Pipeline CI/CD' },
      frontend: { title: 'Frontend', highlight: 'Capacidade Fullstack' },
      leadership: { title: 'Liderança & Práticas', highlight: 'Construiu Equipes do Zero' },
      performance: { title: 'Performance & Qualidade', highlight: 'Ganhos de 40% em Performance' },
    },
    stats: {
      microservices: 'Microsserviços Construídos',
      sla: 'SLA Mantido',
      performance: 'Ganho de Performance',
      cost: 'Redução de Custos',
    },
  },
  projects: {
    title: 'PROJETOS EM DESTAQUE',
    subtitle: 'Sistemas avançados demonstrando excelência arquitetural e práticas modernas de desenvolvimento. Estes projetos demonstram minha expertise em sistemas distribuídos, microsserviços e aplicações de alta performance.',
    portfolio: 'Portfólio',
    inDevelopment: 'Em Desenvolvimento',
    comingSoon: 'Em Breve',
    items: {
      recipe: {
        name: 'GERENCIADOR DE RECEITAS',
        description: 'Plataforma full-stack de gerenciamento de receitas com API RESTful e frontend React moderno. Possui autenticação de usuários, CRUD de receitas e funcionalidade de busca.',
      },
      booking: {
        name: 'SISTEMA DE RESERVAS DE EVENTOS',
        description: 'Plataforma de reservas escalável construída em arquitetura orientada a eventos para alta concorrência. Implementa filas distribuídas com autoscaling e streaming de mensagens.',
      },
      chat: {
        name: 'CHAT EM TEMPO REAL',
        description: 'Aplicação de chat de alta performance aproveitando a concorrência do Go e gRPC para comunicação em tempo real. Projetado para 0 downtime e escalabilidade horizontal.',
      },
      monitor: {
        name: 'MONITOR OTL',
        description: 'Solução abrangente de monitoramento para rastreamento de performance e métricas de saúde do sistema. Possui dashboards em tempo real e capacidades de alerta.',
      },
    },
  },
  github: {
    title: 'GITHUB',
    openSource: 'Código Aberto',
    description: 'Acredito no poder do código aberto e contribuo ativamente para a comunidade. Confira meus repositórios para ver no que estou trabalhando.',
    viewProfile: 'Ver Perfil',
    downloadResume: 'Baixar Currículo',
    memberOf: 'Membro de',
    stats: {
      repos: 'Repositórios Públicos',
      contributions: 'Contribuições (Último Ano)',
      followers: 'Seguidores',
    },
  },
  contact: {
    title: 'VAMOS CONSTRUIR\nALGO INCRÍVEL',
    subtitle: 'Tem um projeto em mente? Procurando um engenheiro backend sênior para liderar sua equipe? Vamos discutir como podemos trabalhar juntos.',
    contactInfo: 'Informações de Contato',
    connect: 'Conecte-se comigo',
    quickActions: 'Ações Rápidas',
    sendEmail: 'Enviar Email',
    connectLinkedIn: 'Conectar no LinkedIn',
    viewGitHub: 'Ver Perfil no GitHub',
    labels: {
      email: 'Email',
      phone: 'Telefone',
      location: 'Localização',
      linkedin: 'LinkedIn',
    },
  },
  footer: {
    title: 'Engenheiro Backend Sênior | Especialista Node.js',
    builtWith: 'Construído com',
    and: 'e',
    copyright: 'Todos os direitos reservados.',
  },
  language: {
    title: 'Idioma',
    en: 'English',
    pt: 'Português',
    es: 'Español',
  },
};

// Spanish translations
const es = {
  nav: {
    about: 'Sobre Mí',
    experience: 'Experiencia',
    skills: 'Habilidades',
    projects: 'Proyectos',
    contact: 'Contacto',
    letsTalk: 'Hablemos',
    downloadResume: 'Descargar CV',
  },
  hero: {
    title: 'Ingeniero Backend Senior | Especialista Node.js',
    subtitle: '5 años de experiencia construyendo sistemas escalables, liderando equipos y entregando mejoras de 40% en rendimiento',
    yearsExp: 'Años Exp',
    sla: 'SLA',
    performance: 'Rendimiento',
    costReduction: 'Reducción de Costos',
    viewExperience: 'Ver Experiencia',
    getInTouch: 'Contactar',
    scroll: 'Desplazar',
  },
  about: {
    title: 'SOBRE MÍ',
    description1: 'Ingeniero de Software con 5 años de experiencia, trabajando en proyectos nuevos y sistemas legados en producción. He construido equipos desde cero, tomado decisiones técnicas críticas y gestionado proyectos de principio a fin.',
    description2: 'Experiencia práctica con AWS y GCP, CI/CD (GitHub Actions), Docker, Nginx y arquitectura de microservicios. He entregado mejoras de rendimiento de hasta 40% y mantenido un SLA del 99%.',
    description3: 'Mis fortalezas incluyen toma de decisiones arquitectónicas, mentoría técnica, retroalimentación continua, gestión de backlog técnico y comunicación clara entre ingeniería, producto y stakeholders.',
    location: 'Joinville, Santa Catarina, Brasil',
    languages: 'Portugués, Inglés (C2), Español (C1)',
    keyAchievements: 'Logros Clave',
    atAGlance: 'En Resumen',
    yearsExperience: 'Años de Experiencia',
    companies: 'Empresas',
    languagesLabel: 'Idiomas',
    achievements: {
      performance: 'Mejora de rendimiento en sistemas de producción',
      sla: 'SLA mantenido en microservicios',
      cost: 'Reducción de costos de infraestructura en Findev',
    },
  },
  experience: {
    title: 'EXPERIENCIA LABORAL',
    subtitle: 'Desde liderar equipos como co-fundador hasta optimizar sistemas de producción a escala, he entregado resultados medibles en diversos entornos técnicos.',
    careerPath: 'Trayectoria Profesional',
    technologies: 'Tecnologías',
    positions: {
      mailou: {
        role: 'Ingeniero Backend Senior',
        highlights: [
          'Lidero decisiones arquitectónicas en sistemas de producción con migraciones complejas de datos (PostgreSQL, MySQL)',
          'Gestiono infraestructura AWS (EC2, S3, VPC) y servidores Nginx con enfoque en alta disponibilidad',
          'Implemento sistemas CI/CD usando GitHub Actions',
          'Construí sistema de cola distribuida con Node.js/TypeScript usando autoscaling y streaming de mensajes',
          'Desarrollé automatizaciones RPA con Puppeteer, web scraping y automatización Windows UWP con tasas de éxito superiores al 90%',
          'Entregué mejoras de hasta 40% en rendimiento y reducción significativa de errores',
        ],
      },
      findev: {
        role: 'Lead Developer & Co-Fundador',
        highlights: [
          'Lideré decisiones arquitectónicas reduciendo costos de infraestructura en 60%',
          'Definí MongoDB como base de datos principal para plataforma social con enfoque en analytics',
          'Evalué e implementé GraphQL para integración frontend-backend',
          'Establecí estándares de código, pipelines CI/CD y prácticas de calidad',
          'Construí y lideré equipos de desarrollo desde cero, aumentando la velocidad de entrega en 15%',
        ],
      },
      serbet: {
        role: 'Desarrollador Fullstack',
        highlights: [
          'Evolucioné sistemas legados en producción (Java EE 6/8, AngularJS)',
          'Lideré reescritura completa de página esencial, eliminando 100% de bugs visuales',
          'Reduje retrasos en 25% y disminuí el consumo de recursos',
          'Mejoré calidad del código mediante revisiones técnicas y optimizaciones MySQL',
          'Trabajé con Docker y AWS para deployment y estabilidad',
        ],
      },
      ottimizza: {
        role: 'Desarrollador Java Fullstack',
        highlights: [
          'Desarrollé ecosistema con 10 microservicios en Java Spring',
          'Contribuí a mejoras de 30% en rendimiento en producción',
          'Mantuve 99% de SLA con deploy Kafka y Heroku',
          'Participé en la definición de arquitectura y mejores prácticas',
        ],
      },
    },
  },
  skills: {
    title: 'EXPERTISE',
    subtitle: 'Profunda experiencia en desarrollo backend, infraestructura en la nube y arquitectura de sistemas. Especializado en Node.js con experiencia comprobada liderando equipos y entregando soluciones escalables.',
    categories: {
      backend: { title: 'Backend & Lenguajes', highlight: 'Especialista Node.js' },
      apis: { title: 'APIs & Arquitectura', highlight: 'Experto en Microservicios' },
      databases: { title: 'Bases de Datos', highlight: 'Migraciones Complejas' },
      cloud: { title: 'Cloud & Infraestructura', highlight: 'Experiencia AWS Certificada' },
      devops: { title: 'DevOps & Herramientas', highlight: 'Diseño de Pipeline CI/CD' },
      frontend: { title: 'Frontend', highlight: 'Capacidad Fullstack' },
      leadership: { title: 'Liderazgo & Prácticas', highlight: 'Construyó Equipos desde Cero' },
      performance: { title: 'Rendimiento & Calidad', highlight: 'Mejoras de 40% en Rendimiento' },
    },
    stats: {
      microservices: 'Microservicios Construidos',
      sla: 'SLA Mantenido',
      performance: 'Mejora de Rendimiento',
      cost: 'Reducción de Costos',
    },
  },
  projects: {
    title: 'PROYECTOS DESTACADOS',
    subtitle: 'Sistemas avanzados que demuestran excelencia arquitectónica y prácticas modernas de desarrollo. Estos proyectos demuestran mi experiencia en sistemas distribuidos, microservicios y aplicaciones de alto rendimiento.',
    portfolio: 'Portafolio',
    inDevelopment: 'En Desarrollo',
    comingSoon: 'Próximamente',
    items: {
      recipe: {
        name: 'GESTOR DE RECETAS',
        description: 'Plataforma full-stack de gestión de recetas con API RESTful y frontend React moderno. Incluye autenticación de usuarios, CRUD de recetas y funcionalidad de búsqueda.',
      },
      booking: {
        name: 'SISTEMA DE RESERVAS DE EVENTOS',
        description: 'Plataforma de reservas escalable construida en arquitectura orientada a eventos para alta concurrencia. Implementa colas distribuidas con autoscaling y streaming de mensajes.',
      },
      chat: {
        name: 'CHAT EN TIEMPO REAL',
        description: 'Aplicación de chat de alto rendimiento aprovechando la concurrencia de Go y gRPC para comunicación en tiempo real. Diseñado para 0 downtime y escalabilidad horizontal.',
      },
      monitor: {
        name: 'MONITOR OTL',
        description: 'Solución integral de monitoreo para seguimiento de rendimiento del sistema y métricas de salud. Incluye dashboards en tiempo real y capacidades de alerta.',
      },
    },
  },
  github: {
    title: 'GITHUB',
    openSource: 'Código Abierto',
    description: 'Creo en el poder del código abierto y contribuyo activamente a la comunidad. Revisa mis repositorios para ver en qué estoy trabajando.',
    viewProfile: 'Ver Perfil',
    downloadResume: 'Descargar CV',
    memberOf: 'Miembro de',
    stats: {
      repos: 'Repositorios Públicos',
      contributions: 'Contribuciones (Último Año)',
      followers: 'Seguidores',
    },
  },
  contact: {
    title: 'CONSTRUYAMOS\nALGO INCREÍBLE',
    subtitle: '¿Tienes un proyecto en mente? ¿Buscas un ingeniero backend senior para liderar tu equipo? Discutamos cómo podemos trabajar juntos.',
    contactInfo: 'Información de Contacto',
    connect: 'Conéctate conmigo',
    quickActions: 'Acciones Rápidas',
    sendEmail: 'Enviar Email',
    connectLinkedIn: 'Conectar en LinkedIn',
    viewGitHub: 'Ver Perfil en GitHub',
    labels: {
      email: 'Email',
      phone: 'Teléfono',
      location: 'Ubicación',
      linkedin: 'LinkedIn',
    },
  },
  footer: {
    title: 'Ingeniero Backend Senior | Especialista Node.js',
    builtWith: 'Construido con',
    and: 'y',
    copyright: 'Todos los derechos reservados.',
  },
  language: {
    title: 'Idioma',
    en: 'English',
    pt: 'Português',
    es: 'Español',
  },
};

const translations = { en, pt, es };

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => any;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): any => {
    const keys = key.split('.');
    let value: any = translations[language];
    for (const k of keys) {
      if (value && typeof value === 'object') {
        value = value[k];
      } else {
        return key;
      }
    }
    return value || key;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}
