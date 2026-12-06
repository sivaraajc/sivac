import { PortfolioData } from '../models/portfolio.model';

/** Files live under public/assets/assets/ → served at assets/assets/… */
export const ASSETS_BASE = 'assets/assets';

export const PORTFOLIO_DATA: PortfolioData = {
  name: 'Sivaraaj C',
  fullName: 'Sivaraaj C',
  title: 'Full Stack Software Engineer',
  location: 'Chennai, India',
  email: 'csivaraaj@gmail.com',
  phone: '+91 8489017762',
  linkedin: 'https://linkedin.com/in/sivaraaj-c',
  github: 'https://github.com/sivaraajc',
  portfolio: 'https://sivac-self.vercel.app',
  cvPath: `${ASSETS_BASE}/cv/Sivaraaj%20Chandrasekaran.pdf`,
  heroAvatarImage: `${ASSETS_BASE}/images/siva-avatar.png`,
  avatarImage: `${ASSETS_BASE}/images/siva-avatar.png`,
  tagline:
    'Enterprise-grade full stack delivery with Angular, Spring Boot, and Python — from migrations and microservices to real-time, AI-powered experiences.',
  roles: [
    'Full Stack Software Engineer',
    'Angular Specialist',
    'Microservices Developer',
    'Team Mentor',
    'AI-Assisted Developer',
  ],

  identity: {
    badges: [
      'Full Stack Software Engineer',
      'Angular 18–21',
      'Spring Boot & FastAPI',
      'Microservices',
      'PostgreSQL & MongoDB',
      'Docker & Azure',
      'WebSockets & Real-Time',
      'AI-Assisted Development',
    ],
    terminalLines: [
      '> npm create enterprise-platform',
      '> Migrating Angular 8 → 19...',
      '> Bootstrapping Spring Boot microservices...',
      '> Streaming telemetry via WebSockets...',
      '> Ready.',
    ],
    codeSnippet: [
      "const engineer = {",
      "  name: 'Sivaraaj C',",
      "  stack: ['Angular', 'Spring Boot', 'FastAPI', 'PostgreSQL'],",
      "  focus: 'scalable enterprise systems',",
      "  ship(): Promise<Impact> {",
      "    return optimize(architect(build()));",
      "  }",
      "};",
    ],
    orbitTechs: [
      'Angular',
      'TypeScript',
      'Java',
      'Spring Boot',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Docker',
      'Kubernetes',
      'Azure',
      'WebSockets',
      'Microservices',
      'Git',
    ],
  },

  widgets: {
    years: 4,
    projects: 20,
    technologies: 22,
    contributions: 420,
    streak: 46,
    codingHours: 4800,
    openSource: 12,
    coffee: 1840,
  },

  nav: [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Lab', href: '#lab', id: 'lab' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ],

  about: {
    title: 'About Me',
    paragraphs: [
      `Full Stack Software Engineer with <span class="underline-accent">4 years of experience</span> building enterprise-grade applications using <span class="underline-accent">Angular (8–21)</span>, TypeScript, Java Spring Boot, and Python (FastAPI). Led Angular migrations, optimized frontends with lazy loading and OnPush change detection, and delivered solutions across ERP, oil & gas, and government platforms.`,
      `Experienced in REST APIs, microservices, WebSockets-based applications, and databases with PostgreSQL and MongoDB. Skilled in Docker, distributed systems, and Agile delivery, with experience <span class="underline-accent">mentoring a 5-member development team</span>.`,
      `I use AI-assisted development tools — including GitHub Copilot, Cursor, and Microsoft 365 Copilot — to improve productivity and accelerate end-to-end software delivery while maintaining code quality and architectural clarity.`,
    ],
  },

  stats: [
    { label: 'Years Experience', value: 4, suffix: '+' },
    { label: 'Projects Delivered', value: 20, suffix: '+' },
    { label: 'Certifications', value: 2, suffix: '' },
    { label: 'Team Members Mentored', value: 5, suffix: '' },
    { label: 'Enterprise Domains', value: 4, suffix: '+' },
  ],

  skills: [
    {
      category: 'Frontend',
      items: [
        { name: 'Angular 18–21', level: 96 },
        { name: 'TypeScript', level: 95 },
        { name: 'HTML5 / CSS3', level: 90 },
        { name: 'RxJS', level: 90 },
        { name: 'React (Basics)', level: 72 },
        { name: 'Three.js', level: 80 },
      ],
    },
    {
      category: 'Backend',
      items: [
        { name: 'Spring Boot', level: 90 },
        { name: 'Spring Security', level: 85 },
        { name: 'JPA / Hibernate', level: 84 },
        { name: 'FastAPI', level: 82 },
        { name: 'REST APIs', level: 92 },
        { name: 'WebSockets', level: 86 },
      ],
    },
    {
      category: 'Architecture',
      items: [
        { name: 'Microservices', level: 88 },
        { name: 'Event-Driven Design', level: 80 },
        { name: 'Redis', level: 82 },
        { name: 'API Design', level: 90 },
        { name: 'API Gateway', level: 78 },
      ],
    },
    {
      category: 'Database',
      items: [
        { name: 'PostgreSQL', level: 88 },
        { name: 'MongoDB', level: 82 },
        { name: 'MySQL', level: 78 },
        { name: 'SQL / PL/SQL', level: 86 },
      ],
    },
    {
      category: 'Cloud & DevOps',
      items: [
        { name: 'Microsoft Azure', level: 78 },
        { name: 'Docker', level: 82 },
        { name: 'Kubernetes', level: 74 },
        { name: 'Azure DevOps / CI/CD', level: 80 },
        { name: 'Git', level: 92 },
      ],
    },
    {
      category: 'Testing & Tools',
      items: [
        { name: 'JUnit', level: 80 },
        { name: 'Postman', level: 88 },
        { name: 'Swagger / OpenAPI', level: 86 },
      ],
    },
    {
      category: 'AI',
      items: [
        { name: 'Cursor', level: 88 },
        { name: 'GitHub Copilot', level: 86 },
        { name: 'OpenAI APIs', level: 84 },
        { name: 'Speech / Real-Time AI', level: 82 },
      ],
    },
    {
      category: 'Languages',
      items: [
        { name: 'Java', level: 90 },
        { name: 'TypeScript', level: 95 },
        { name: 'JavaScript', level: 92 },
        { name: 'Python', level: 84 },
        { name: 'SQL', level: 86 },
      ],
    },
  ],

  experience: {
    title: 'Experience',
    jobs: [
      {
        tab: 'I-Bytes',
        company: 'I-bytes Bits and Bots Pvt Ltd',
        title: 'Full Stack Software Engineer',
        date: 'Feb 2026 – Present',
        description: [
          'Design and develop Java / Spring Boot microservices and REST APIs using Swagger/OpenAPI for enterprise applications.',
          'Build end-to-end features using Angular 18 and Java Spring Boot, contributing to frontend architecture and backend development.',
          'Reduced frontend code duplication by 40% through reusable Angular components and standardized UI patterns.',
          'Develop full-stack solutions using Python (FastAPI), MongoDB, and real-time data workflows, reducing API error rates by 15%.',
          'Develop an AI-powered 3D avatar solution for the oil & gas domain using Angular and Python, integrating intelligent interactions and AI-driven capabilities.',
        ],
      },
      {
        tab: 'Oasys',
        company: 'Oasys Cybernectics Pvt Ltd',
        title: 'Software Engineer — Java Full Stack Developer',
        date: 'Aug 2023 – Apr 2025',
        description: [
          'Developed RESTful APIs and Java Spring Boot services using object-oriented design principles, integrating PostgreSQL databases with Angular applications.',
          'Designed scalable microservices architecture for enterprise backend services, improving reliability and performance under high-load conditions.',
          'Migrated legacy JSF (JavaServer Faces) applications to modern Angular frontends, enhancing UI performance and maintainability.',
          'Improved ERP application performance by 25% through PostgreSQL query optimization, indexing, and Angular change detection tuning.',
          'Delivered enterprise features through Agile/Scrum sprints, collaborating with stakeholders to meet requirements and ensure timely releases.',
        ],
      },
    ],
  },

  projects: {
    title: 'Selected Work',
    label: 'Projects',
    items: [
      {
        id: 'drilling-ai',
        title: 'Drilling AI – Oil and Gas Data Platform',
        description:
          'AI-driven drilling data visualization platform with Angular 21, Java Spring Boot microservices, and Python FastAPI for real-time telemetry and intelligent analysis. WebSocket dashboards under 100ms latency; 35% faster load via lazy loading, route preloading, and optimized state. Redis, PostgreSQL, JWT, RBAC, Docker, and API Gateway for scalable, secure services.',
        imgs: [`${ASSETS_BASE}/icons/icon-512x512.png`],
        technologies: [
          'Angular 21',
          'Spring Boot',
          'FastAPI',
          'WebSockets',
          'Redis',
          'PostgreSQL',
          'Docker',
        ],
        category: 'Enterprise',
        featured: true,
        status: 'Production',
        commits: 312,
        lighthouse: 94,
        latency: '<100ms',
        architecture: 'Microservices + WebSockets + API Gateway',
      },
      {
        id: 'wddi',
        title: 'WDDI – Oil and Gas Engineering Platform',
        description:
          'Enterprise oil and gas engineering application for domain-specific calculations and workflows. Angular 19 UI with Java Spring Boot REST APIs, reusable components, backend integrations, and PDF generation for engineering reports — delivered within a 120-day timeline.',
        imgs: [`${ASSETS_BASE}/icons/icon-384x384.png`],
        technologies: ['Angular 19', 'Spring Boot', 'REST APIs', 'PDF Generation'],
        category: 'Enterprise',
        featured: true,
        status: 'Production',
        commits: 210,
        lighthouse: 92,
        architecture: 'Angular 19 + Spring Boot REST',
      },
      {
        id: 'gov-pos',
        title: 'Government POS System – Uttar Pradesh',
        description:
          'Government POS application supporting billing, transaction processing, and receipt management across multiple outlets. Angular frontend with Java Spring Boot microservices, Swagger/OpenAPI-documented REST APIs, and Redis caching for performant backend communication.',
        imgs: [`${ASSETS_BASE}/icons/icon-192x192.png`],
        technologies: ['Angular', 'Spring Boot', 'Microservices', 'Redis', 'PostgreSQL', 'OpenAPI'],
        category: 'Enterprise',
        featured: true,
        status: 'Production',
        commits: 165,
        lighthouse: 90,
        architecture: 'Angular + Microservices + Redis',
      },
      {
        id: 'cooptex',
        title: 'Government Sale Shop – Coptex',
        description:
          'Migrated legacy JavaServer Faces (JSF) applications to modern Angular frontends and Java Spring Boot services. REST API integrations, WebSockets for real-time communication, Redis caching, and RBAC — coordinated with customers and cross-functional teams on requirements and delivery.',
        imgs: [
          `${ASSETS_BASE}/images/coptex1.png`,
          `${ASSETS_BASE}/images/coptex2.png`,
          `${ASSETS_BASE}/images/coptex3.png`,
        ],
        technologies: ['Angular', 'Spring Boot', 'JSF Migration', 'WebSockets', 'Redis', 'RBAC'],
        category: 'Enterprise',
        status: 'Production',
        commits: 540,
        lighthouse: 91,
        architecture: 'Angular + Spring Boot + WebSockets',
      },
      {
        id: 'ai-avatar',
        title: 'AI Avatar Assistant',
        description:
          'Personal project: conversational web app with interactive 3D avatar (Three.js), speech-to-text and text-to-speech, lip-sync animations, AI APIs for responses, structured error handling, and Vercel deployment.',
        imgs: [
          `${ASSETS_BASE}/images/Screenshot 2026-07-06 153116.png`,
          `${ASSETS_BASE}/images/Screenshot 2026-07-06 153123.png`,
          `${ASSETS_BASE}/images/Screenshot 2026-07-06 153132.png`,
        ],
        technologies: ['Angular', 'Three.js', 'Speech AI', 'TTS/STT', 'Vercel'],
        category: 'AI',
        link: 'https://ai-web-ten-beta.vercel.app/',
        github: 'https://github.com/sivaraajc',
        featured: true,
        status: 'Live',
        stars: 24,
        commits: 186,
        lighthouse: 96,
        latency: '<100ms',
        architecture: 'Angular + Three.js + AI Speech APIs',
      },
    ],
  },

  services: [
    {
      title: 'Angular Architecture',
      description:
        'Migrations (v8–21), lazy loading, OnPush change detection, reusable component libraries, and performance-first enterprise frontends.',
      icon: 'layout',
    },
    {
      title: 'Full-Stack Development',
      description:
        'End-to-end delivery with Angular, Spring Boot, and FastAPI — REST APIs, microservices, RBAC, and production-ready integrations.',
      icon: 'server',
    },
    {
      title: 'Real-Time Systems',
      description:
        'WebSocket dashboards, Redis caching, and low-latency data pipelines for telemetry and live operational views.',
      icon: 'zap',
    },
    {
      title: 'Performance Optimization',
      description:
        'PostgreSQL query tuning, indexing, bundle optimization, and measurable improvements to ERP and dashboard workloads.',
      icon: 'code',
    },
    {
      title: 'Team Mentorship',
      description:
        'Led and mentored a 5-member team with Agile Scrum, coding standards, and cross-functional delivery practices.',
      icon: 'users',
    },
    {
      title: 'Secure Systems',
      description:
        'JWT authentication, RBAC, Swagger/OpenAPI design, and resilient API patterns for government and enterprise environments.',
      icon: 'shield',
    },
  ],

  testimonials: [
    {
      name: 'Engineering Lead',
      role: 'Tech Lead',
      company: 'Oil & Gas Domain',
      quote:
        'Sivaraaj elevates Angular delivery with architectural clarity and a rare eye for polish. Feature velocity and code quality improved across the team.',
    },
    {
      name: 'Product Stakeholder',
      role: 'Product Manager',
      company: 'Enterprise ERP',
      quote:
        'He translates complex requirements into elegant interfaces. Communication is crisp, demos are cinematic, and releases land on time.',
    },
    {
      name: 'Peer Engineer',
      role: 'Software Developer',
      company: 'Cross-functional Squad',
      quote:
        'Mentorship that actually sticks — reusable patterns, performance habits, and a culture of craftsmanship.',
    },
    {
      name: 'Client Partner',
      role: 'Delivery Manager',
      company: 'Digital Transformation',
      quote:
        'From legacy JSF migration to modern Angular stacks, Sivaraaj brings calm execution and measurable performance wins.',
    },
  ],

  education: {
    title: 'Education',
    degree: 'B.Tech — Information Technology',
    school: 'Coimbatore Institute of Engineering and Technology',
    location: 'Coimbatore, India',
    date: '2018 – 2022',
    gpa: '2018 – 2022',
  },

  certifications: [
    'Advanced Python Training — FITA Academy, Chennai (Certificate of Excellence)',
    'TCS National Qualifier Test (TCS NQT)',
  ],

  contact: {
    pretitle: 'Ready when you are',
    title: "Let's build something exceptional",
    content:
      'Open to full-stack and senior Angular opportunities. Reach out about enterprise products, migrations, or real-time platforms — I respond quickly.',
    btn: 'Send Message',
  },
};