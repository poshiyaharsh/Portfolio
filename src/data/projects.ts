export type ProjectStatus =
  | 'Live'
  | 'Completed'
  | 'Open Source'
  | 'In Development'
  | 'Experimental'
  | 'Academic';

export type ProjectCategory =
  | 'Artificial Intelligence'
  | 'Full Stack'
  | 'Open Source & DevTools'
  | 'Three.js & 3D'
  | 'Data Analytics'
  | 'UI/UX & Frontend'
  | 'Academic';

export type CardVariant =
  | 'featured-large'
  | 'developer-tool'
  | 'award-highlight'
  | 'wide-horizontal'
  | 'compact-supporting';

export type ProjectIconName = 'sprout' | 'terminal' | 'brain' | 'building' | 'trophy' | 'box';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectCaseStudy {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  featuredOrder: number;
  cardVariant?: CardVariant;
  iconName?: ProjectIconName;
  accentColor?: string;
  verifiedMetrics?: ProjectMetric[];
  achievement?: string;
  command?: string;
  packageLabel?: string;
  coverImage?: string;
  altText?: string;
  focalPoint?: string;
  techStack: string[];
  githubUrl: string;
  demoUrl?: string;
  npmUrl?: string;
  year: string;
  problem: string;
  solution: string;
  architecture: string;
  myContribution: string;
  outcomes: string[];
  highlights: string[];
}

export const projects: ProjectCaseStudy[] = [
  {
    slug: 'krishisetu-ai',
    name: 'KrishiSetu AI',
    tagline: 'Smarter Farming. Better Decisions. Brighter Tomorrow.',
    summary:
      'AI agricultural decision-support platform combining ML crop recommendations, weather intelligence, government scheme discovery, and a multilingual RAG assistant in a responsive PWA.',
    category: 'Artificial Intelligence',
    status: 'Live',
    featured: true,
    featuredOrder: 1,
    cardVariant: 'featured-large',
    iconName: 'sprout',
    accentColor: '#22C55E',
    verifiedMetrics: [
      { value: '22 Crops', label: 'ML dataset scope' },
      { value: '23 Locales', label: '3 Ready (en/hi/gu) · 20 Beta' },
    ],
    techStack: ['React', 'TypeScript', 'Django', 'Python', 'Machine Learning'],
    githubUrl: 'https://github.com/poshiyaharsh/KRISHISETU-AI',
    demoUrl: 'https://krishisetu-ai-gamma.vercel.app/',
    year: '2026',
    problem:
      'Smallholder farmers often lack unified, accessible tools that translate soil parameters, local weather, and government welfare schemes into actionable crop decisions.',
    solution:
      'Built an end-to-end decision-support PWA pairing trained ML crop models with a multilingual RAG assistant and structured scheme directory.',
    architecture:
      'Decoupled Python ML & API backend, Neon/PostgreSQL persistence, React PWA frontend, Dockerized local orchestration, and Playwright end-to-end verification.',
    myContribution:
      'Designed the system architecture, ML integration, RAG workflow, frontend interface, and Vercel/Docker deployment pipeline.',
    outcomes: [
      'Deployed live production demo on Vercel.',
      'Automated end-to-end test suite with Playwright and Gitleaks secret scanning.',
    ],
    highlights: [
      'ML-driven crop recommendation engine',
      'Multilingual interface & RAG assistant',
      'Weather intelligence & government scheme directory',
      'Responsive Progressive Web App (PWA)',
    ],
  },
  {
    slug: 'stackdoctor',
    name: 'StackDoctor',
    tagline: 'Find the cause. Fix the environment. Ship the code.',
    summary:
      'Open-source developer environment diagnostics and safe remediation CLI published on npm as @harshposhiya/stackdoctor.',
    category: 'Open Source & DevTools',
    status: 'Open Source',
    featured: true,
    featuredOrder: 2,
    cardVariant: 'developer-tool',
    iconName: 'terminal',
    accentColor: '#4F8CFF',
    packageLabel: '@harshposhiya/stackdoctor · v0.2.0',
    command: 'npx @harshposhiya/stackdoctor scan',
    techStack: ['TypeScript', 'Node.js', 'npm', 'Vitest'],
    githubUrl: 'https://github.com/poshiyaharsh/StackDoctor',
    npmUrl: 'https://www.npmjs.com/package/@harshposhiya/stackdoctor',
    year: '2026',
    problem:
      'Developers lose hours debugging broken local toolchains, mismatched runtime versions, port conflicts, and missing environment variables.',
    solution:
      'Engineered an evidence-based diagnostic CLI monorepo that inspects local environments, explains root causes clearly, and offers safe remediation steps.',
    architecture:
      'TypeScript monorepo (apps/ and packages/) with modular diagnostic rules, Vitest unit/eval suites, ESLint, and a reusable GitHub Action (action.yml).',
    myContribution:
      'Created, architected, tested, and published @harshposhiya/stackdoctor (v0.2.0, MIT license) to the npm registry.',
    outcomes: [
      'Published v0.1.0 and v0.2.0 on npm under MIT license.',
      '86 verified npm downloads in the last 30 days (Nov–Dec 2026).',
    ],
    highlights: [
      'Evidence-based local environment diagnostics',
      'Safe, non-destructive remediation workflow',
      'Monorepo architecture with Vitest test coverage',
      'Published npm CLI & GitHub Action',
    ],
  },
  {
    slug: 'hackathon-idea-generator-agent',
    name: 'Hackathon Idea Generator Agent',
    tagline: 'Cybershadez 2026 Second Prize — Agentic AI Builder.',
    summary:
      'Agentic AI web application that generates, evaluates, refines, and structures hackathon project ideas using Gemini and Groq with persistent MongoDB chat history.',
    category: 'Artificial Intelligence',
    status: 'Completed',
    featured: true,
    featuredOrder: 3,
    cardVariant: 'award-highlight',
    iconName: 'brain',
    accentColor: '#A78BFA',
    achievement: 'Cybershadez 2026 — Second Prize',
    techStack: ['Express.js', 'MongoDB', 'Gemini', 'Groq'],
    githubUrl: 'https://github.com/poshiyaharsh/Hackathon_Idea_Generator_Agent',
    year: '2026',
    problem:
      'Hackathon teams spend too much time brainstorming feasible ideas that match their stack, judging criteria, and tight 24–48 hour timelines.',
    solution:
      'Built an agentic ideation pipeline combining Gemini and Groq inference with structured evaluation, iterative refinement, and MongoDB-backed session history.',
    architecture:
      'Express.js server with modular AI service adapters (Gemini & Groq), MongoDB models for persistent chat & idea threads, and EJS server-rendered views.',
    myContribution:
      'Led core agent orchestration, multi-model integration, MongoDB persistence, and hackathon pitch delivery.',
    outcomes: [
      'Won Second Prize at Cybershadez 2026.',
      'Delivered dual-provider LLM fallback between Gemini and Groq.',
    ],
    highlights: [
      'Cybershadez 2026 Second Prize winner',
      'Dual LLM integration (Gemini & Groq)',
      'Structured idea evaluation & refinement',
      'Persistent MongoDB chat history',
    ],
  },
  {
    slug: 'stayhive',
    name: 'StayHive',
    tagline: 'Full-Stack Hotel & Booking Management Platform.',
    summary:
      'Multi-role hospitality management suite featuring room booking workflows, analytics dashboards, and structured relational database management.',
    category: 'Full Stack',
    status: 'Completed',
    featured: true,
    featuredOrder: 4,
    cardVariant: 'wide-horizontal',
    iconName: 'building',
    accentColor: '#D4A574',
    techStack: ['React', 'Django', 'MySQL'],
    githubUrl: 'https://github.com/poshiyaharsh/StayHive',
    year: '2026',
    problem:
      'Small and mid-sized properties need unified booking, guest management, and operational analytics without fragmented spreadsheets.',
    solution:
      'Developed a role-separated React + Django REST Framework platform backed by MySQL with dedicated guest, staff, and admin workflows.',
    architecture:
      'Separated frontend/ and backend/ services with DRF serializers, role-based API permissions, MySQL schema, and deployment configuration.',
    myContribution:
      'Built full-stack booking APIs, relational MySQL models, and React management dashboards.',
    outcomes: [
      'Complete multi-role booking and analytics architecture.',
      'Documented deployment workflow in DEPLOYMENT.md.',
    ],
    highlights: [
      'Multi-role access (Guest, Staff, Admin)',
      'Real-time room availability & booking engine',
      'Operational analytics dashboard',
      'Django REST Framework + MySQL backend',
    ],
  },
  {
    slug: 'clutch',
    name: 'Clutch',
    tagline: 'ASP.NET Core 8 Hackathon Management Portal.',
    summary:
      'End-to-end hackathon portal supporting event registration, team formation, project submissions, rubric-based judging, and live scoreboards.',
    category: 'Full Stack',
    status: 'Completed',
    featured: true,
    featuredOrder: 5,
    cardVariant: 'compact-supporting',
    iconName: 'trophy',
    accentColor: '#22D3EE',
    techStack: ['ASP.NET Core', 'SQL Server', 'SignalR'],
    githubUrl: 'https://github.com/poshiyaharsh/clutch',
    year: '2026',
    problem:
      'Organizing hackathons manually across forms and spreadsheets leads to team-matching friction and delayed judging scoreboards.',
    solution:
      'Engineered an ASP.NET Core 8 portal unifying participant registration, team formation, submission tracking, rubric scoring, and live leaderboards.',
    architecture:
      'Modular .NET 8 solution (Clutch.sln) with src/, tests/, and tools/, containerized via Dockerfile and docker-compose.',
    myContribution:
      'Architected the .NET 8 domain models, judging rubric workflows, role-based access, and Docker setup.',
    outcomes: [
      'Containerized full-stack ASP.NET Core 8 portal with automated tests.',
    ],
    highlights: [
      'Team formation & project submission workflows',
      'Structured judging rubric engine',
      'Live hackathon leaderboard',
      'Dockerized ASP.NET Core 8 architecture',
    ],
  },
  {
    slug: 'moonshine-money',
    name: 'Moonshine & Money',
    tagline: 'Procedural 3D World & Interactive Browser Game.',
    summary:
      'Experimental Three.js and TypeScript interactive 3D browser game exploring procedural world generation, real-time rendering, and game-loop state management.',
    category: 'Three.js & 3D',
    status: 'Experimental',
    featured: true,
    featuredOrder: 6,
    cardVariant: 'compact-supporting',
    iconName: 'box',
    accentColor: '#A3B18A',
    techStack: ['Three.js', 'TypeScript', 'Vite'],
    githubUrl: 'https://github.com/poshiyaharsh/Moonshine-Money',
    year: '2026',
    problem:
      'Exploring how far browser-based WebGL/Three.js can be pushed for procedural 3D environments with clean TypeScript architecture and unit-tested game logic.',
    solution:
      'Built a modular Three.js + TypeScript game engine with procedural terrain/world generation, interactive camera/controls, and Vitest test coverage.',
    architecture:
      'Vite 6 + TypeScript 5.8 + Three.js 0.175 with separated src/, data/, docs/, and tests/ directories.',
    myContribution:
      'Sole creator: 3D scene composition, procedural generation logic, TypeScript architecture, and Vitest suite.',
    outcomes: [
      'Demonstrates real-time WebGL/Three.js proficiency in strict TypeScript.',
    ],
    highlights: [
      'Procedural 3D world generation in Three.js',
      'Strict TypeScript game-loop architecture',
      'Automated Vitest unit tests',
    ],
  },
  {
    slug: 'whatsapp-chat-analysis',
    name: 'WhatsApp Chat Analysis',
    tagline: 'Python NLP & Interactive Conversation Analytics.',
    summary:
      'Data analytics and NLP pipeline that transforms exported chat logs into anonymized activity heatmaps, sentiment trends, and word-frequency insights.',
    category: 'Data Analytics',
    status: 'Completed',
    featured: false,
    featuredOrder: 7,
    techStack: ['Python', 'NLP', 'Pandas', 'Data Visualization'],
    githubUrl: 'https://github.com/poshiyaharsh/Whatsapp_Chat_Analysis',
    year: '2026',
    problem:
      'Raw exported chat logs are unstructured text files that hide temporal patterns, engagement metrics, and topic trends.',
    solution:
      'Created a Python parsing and NLP visualization toolkit that extracts timeline activity, top contributors, and linguistic patterns using anonymized samples.',
    architecture:
      'Python data-processing pipeline with regex log parsing, statistical aggregation, and interactive chart generation.',
    myContribution:
      'Developed the parser, NLP preprocessing, and visualization modules.',
    outcomes: [
      'Processes multi-year chat exports into clear visual insights with strict anonymization.',
    ],
    highlights: [
      'Temporal activity & engagement heatmaps',
      'NLP tokenization & frequency analysis',
      'Privacy-safe anonymized demo outputs',
    ],
  },
  {
    slug: 'saas-landing-pages',
    name: 'SaaS Landing Pages Collection',
    tagline: 'Responsive Product Design & Motion Experiments.',
    summary:
      'Curated collection of modern, responsive SaaS product landing pages built in TypeScript focusing on visual hierarchy, conversion layout, and microinteractions.',
    category: 'UI/UX & Frontend',
    status: 'Completed',
    featured: false,
    featuredOrder: 8,
    techStack: ['TypeScript', 'React', 'CSS', 'Responsive Design'],
    githubUrl: 'https://github.com/poshiyaharsh/Landing-Pages-For-SaaS-Products',
    year: '2026',
    problem:
      'Crafting high-converting SaaS landing pages requires balancing strong typography, responsive grids, and subtle motion without bloating bundle size.',
    solution:
      'Built a multi-template TypeScript showcase demonstrating distinct product aesthetics and responsive layout patterns.',
    architecture:
      'Componentized TypeScript frontend templates licensed under MIT.',
    myContribution:
      'Designed and implemented all landing page layouts and responsive breakpoints.',
    outcomes: [
      'Open-sourced under MIT license for community reuse.',
    ],
    highlights: [
      'Modern SaaS visual hierarchy & bento grids',
      'Mobile-first responsive breakpoints',
      'Clean TypeScript component structure',
    ],
  },
  {
    slug: 'mini-search-engine',
    name: 'Mini Search Engine',
    tagline: 'Custom Python Web Crawler & Inverted Index.',
    summary:
      'Lightweight search engine implemented in Python featuring a web crawler, TF-IDF/inverted-index ranking, and automated pytest suite.',
    category: 'Artificial Intelligence',
    status: 'Completed',
    featured: false,
    featuredOrder: 9,
    techStack: ['Python', 'Information Retrieval', 'Pytest', 'Web Crawling'],
    githubUrl: 'https://github.com/poshiyaharsh/Mini-Search-Engine',
    year: '2026',
    problem:
      'Understanding search engine internals requires building crawling, indexing, and relevance scoring from first principles.',
    solution:
      'Implemented a modular Python crawler (`crawler.py`) and ranking engine (`search_engine.py`) with web UI and pytest verification.',
    architecture:
      'Python web app with separated crawler, indexer, models, templates, and pytest suite.',
    myContribution:
      'Built the crawler, indexing pipeline, and test suite.',
    outcomes: [
      'Verified indexing and query ranking via pytest.',
    ],
    highlights: [
      'Custom Python web crawler',
      'Inverted index & relevance scoring',
      'Pytest automated test suite',
    ],
  },
  {
    slug: 'library-management-system',
    name: 'Library Management System',
    tagline: 'ASP.NET WebForms & SQL Server Catalog System.',
    summary:
      'Web-based library management system to manage books, students, categories, and issue/return operations with role-based access control for Admin and Student users.',
    category: 'Academic',
    status: 'Academic',
    featured: false,
    featuredOrder: 10,
    techStack: ['ASP.NET WebForms', 'C#', 'SQL Server', 'HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    githubUrl: 'https://github.com/poshiyaharsh/Library-Management-System',
    year: '2025',
    problem:
      'Manual library ledgers make tracking overdue books and inventory availability error-prone.',
    solution:
      'Built a structured catalog and issue/return workflow with secure login and Admin/Student role separation.',
    architecture:
      'ASP.NET WebForms & C# application backed by SQL Server with Bootstrap responsive UI.',
    myContribution:
      'Implemented book management, student registration, issue/return modules, and SQL Server schema.',
    outcomes: [
      'Completed as an academic engineering milestone.',
    ],
    highlights: [
      'Role-based access control (Admin & Student)',
      'Book issue, return & availability tracking',
    ],
  },
  {
    slug: 'online-examination-system',
    name: 'Online Examination System',
    tagline: 'Timed Assessment & Result Analytics Platform.',
    summary:
      'PHP and MySQL academic examination platform supporting timed tests, automated grading, and student result tracking.',
    category: 'Academic',
    status: 'Academic',
    featured: false,
    featuredOrder: 11,
    techStack: ['PHP', 'MySQL', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/poshiyaharsh/Online-Examination-System',
    year: '2025',
    problem:
      'Conducting paper-based quizzes delays grading and feedback for students and faculty.',
    solution:
      'Developed a PHP/MySQL assessment portal with timed exams and instant score calculation.',
    architecture:
      'Server-rendered PHP application backed by relational MySQL tables.',
    myContribution:
      'Built authentication, timed test runner, and automated grading logic.',
    outcomes: [
      'Delivered functional academic examination workflow.',
    ],
    highlights: [
      'Timed online assessments',
      'Automated grading & result history',
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): ProjectCaseStudy[] {
  return projects
    .filter((project) => project.featured)
    .sort((a, b) => a.featuredOrder - b.featuredOrder);
}
