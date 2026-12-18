export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  verified: boolean;
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  period: string;
  location: string;
  status: 'In Progress' | 'Completed';
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: 'Internship' | 'Experience';
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: 'Award' | 'Certification' | 'Virtual Experience' | 'Workshop';
  year: string;
  summary: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: {
    name: string;
    context: string;
    projectSlugs: string[];
  }[];
}

export const profile = {
  name: 'Harsh Poshiya',
  firstName: 'Harsh',
  lastName: 'Poshiya',
  headline: 'AI & Full Stack Developer',
  tagline: 'Building ideas into intelligent systems.',
  location: 'Ahmedabad & Junagadh, Gujarat, India',
  email: 'harshposhiya92@gmail.com',
  website: 'https://harshposhiya.tech',
  githubUsername: 'poshiyaharsh',
  npmPackage: '@harshposhiya/stackdoctor',
  availability: {
    status: 'Open to Internships, Full-Time Roles & Select Collaborations',
    internships: true,
    fullTime: true,
    freelance: true,
    collaboration: true,
  },
  bio: [
    'I am an MCA student at GLS University (2025–2027) and a Full Stack & AI Developer focused on turning complex problem statements into reliable, production-grade software.',
    'From AI agricultural decision systems (KrishiSetu AI) and published npm developer tooling (StackDoctor) to award-winning agentic AI workflows (Cybershadez 2026 Second Prize), my work spans Python, TypeScript, React, Django, and modern LLM architectures.',
  ],
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/poshiyaharsh',
      handle: 'github.com/poshiyaharsh',
      verified: true,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/harshposhiya',
      handle: 'linkedin.com/in/harshposhiya',
      verified: true,
    },
    {
      label: 'Behance',
      href: 'https://www.behance.net/harshposhiya',
      handle: 'behance.net/harshposhiya',
      verified: true,
    },
    {
      label: 'npm',
      href: 'https://www.npmjs.com/package/@harshposhiya/stackdoctor',
      handle: '@harshposhiya/stackdoctor',
      verified: true,
    },
    {
      label: 'Email',
      href: 'mailto:harshposhiya92@gmail.com',
      handle: 'harshposhiya92@gmail.com',
      verified: true,
    },
  ] satisfies SocialLink[],
};

export const education: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    field: 'Computer Applications · CGPA: 7.88 (Semesters 1 & 2)',
    institution: 'GLS University',
    period: '2025 – 2027',
    location: 'Ahmedabad, India',
    status: 'In Progress',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    field: 'Computer Applications · CGPA: 7.72 / 10.00',
    institution: 'SSSDIIT (BKNM University)',
    period: '2022 – 2025',
    location: 'Junagadh, India',
    status: 'Completed',
  },
];

export const experience: ExperienceItem[] = [
  {
    role: 'Web Development Intern',
    company: 'Codesoft',
    period: 'June 2024',
    type: 'Internship',
    highlights: [
      'Developed responsive web interfaces using HTML, CSS, and JavaScript.',
      'Improved cross-device layout compatibility and UI consistency.',
      'Collaborated and debugged features using Git-based workflows.',
    ],
  },
  {
    role: 'PHP Intern',
    company: 'Sparks To Ideas',
    period: 'May 2024',
    type: 'Internship',
    highlights: [
      'Built dynamic server-rendered web modules using PHP and MySQL.',
      'Integrated backend APIs and optimized relational database queries.',
      'Strengthened reliability through structured server-side validation.',
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    title: '2nd Place, Ideaverse — Cybershadez 2026',
    issuer: 'GLS University (National-Level Tech Fest)',
    category: 'Award',
    year: '2026',
    summary: 'Secured 2nd place at Ideaverse (Cyber Shadez), a national-level tech fest at GLS University, for the Hackathon Idea Generator Agent.',
  },
  {
    title: 'Gemini Certified University Student',
    issuer: 'Google',
    category: 'Certification',
    year: '2025',
    summary: 'Recognized for proficiency in applied generative AI workflows and Google Gemini capabilities.',
  },
  {
    title: 'Data Visualisation: Empowering Business with Effective Insights',
    issuer: 'TATA (Forage)',
    category: 'Virtual Experience',
    year: '2024',
    summary: 'Completed executive data storytelling and visual analytics simulation.',
  },
  {
    title: 'Data Analytics and Visualization Job Simulation',
    issuer: 'Accenture (Forage)',
    category: 'Virtual Experience',
    year: '2024',
    summary: 'Performed data cleaning, modeling, and insight presentation for business decision-making.',
  },
  {
    title: 'Cyber Security Job Simulation',
    issuer: 'Deloitte (Forage)',
    category: 'Virtual Experience',
    year: '2024',
    summary: 'Analyzed security logs, incident response scenarios, and threat classification.',
  },
  {
    title: 'DevOps & Cloud Fundamentals Workshop',
    issuer: 'Technical Workshop',
    category: 'Workshop',
    year: '2025',
    summary: 'Hands-on CI/CD, containerization, and deployment workflow training.',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    description: 'Core programming languages used across production and academic builds.',
    items: [
      { name: 'Python', context: 'AI/ML pipelines, Django backends, NLP & search', projectSlugs: ['krishisetu-ai', 'whatsapp-chat-analysis', 'mini-search-engine', 'aurevia-motors'] },
      { name: 'TypeScript', context: 'Type-safe full-stack apps, CLI tooling & Three.js', projectSlugs: ['stackdoctor', 'moonshine-money', 'servicegrid', 'campuschronicle', 'saas-landing-pages'] },
      { name: 'JavaScript', context: 'React SPAs, Node.js/Express services', projectSlugs: ['hackathon-idea-generator-agent', 'library-management-system'] },
      { name: 'C#', context: 'Enterprise web APIs with ASP.NET Core 8', projectSlugs: ['clutch'] },
      { name: 'PHP', context: 'Server-rendered academic & internship systems', projectSlugs: ['online-examination-system'] },
      { name: 'SQL', context: 'Relational modeling & query optimization', projectSlugs: ['stayhive', 'clutch', 'online-examination-system'] },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI, ML & Data',
    description: 'Applied machine learning, retrieval systems, and agentic workflows.',
    items: [
      { name: 'Agentic AI & RAG', context: 'Multi-provider LLM orchestration (Gemini, Groq, Ollama)', projectSlugs: ['hackathon-idea-generator-agent', 'krishisetu-ai'] },
      { name: 'Machine Learning', context: 'Crop recommendation & predictive modeling', projectSlugs: ['krishisetu-ai'] },
      { name: 'NLP & Search', context: 'Chat pattern analytics & custom inverted-index search', projectSlugs: ['whatsapp-chat-analysis', 'mini-search-engine'] },
      { name: 'Ollama', context: 'Local LLM inference & privacy-first AI workflows', projectSlugs: ['krishisetu-ai'] },
    ],
  },
  {
    id: 'fullstack',
    title: 'Frontend & Backend',
    description: 'Modern UI frameworks, REST APIs, and 3D web experiences.',
    items: [
      { name: 'React & Next.js', context: 'Interactive dashboards, SSR/SSG & PWAs', projectSlugs: ['krishisetu-ai', 'stayhive', 'campuschronicle', 'saas-landing-pages'] },
      { name: 'Django & DRF', context: 'Structured REST APIs & admin workflows', projectSlugs: ['stayhive', 'aurevia-motors'] },
      { name: 'Node.js & Express', context: 'CLI tooling, REST backends & agent servers', projectSlugs: ['stackdoctor', 'hackathon-idea-generator-agent'] },
      { name: 'ASP.NET Core 8', context: 'Role-based portals & real-time leaderboards', projectSlugs: ['clutch'] },
      { name: 'Three.js', context: 'Procedural 3D worlds & browser games', projectSlugs: ['moonshine-money'] },
    ],
  },
  {
    id: 'infra',
    title: 'Databases & DevOps',
    description: 'Data persistence, testing, containerization, and CI/CD.',
    items: [
      { name: 'PostgreSQL & Neon', context: 'Serverless Postgres & relational schemas', projectSlugs: ['krishisetu-ai', 'campuschronicle'] },
      { name: 'MongoDB & MySQL', context: 'Document persistence & relational booking systems', projectSlugs: ['hackathon-idea-generator-agent', 'stayhive'] },
      { name: 'Docker & GitHub Actions', context: 'Containerized builds, Vitest & Playwright CI', projectSlugs: ['stackdoctor', 'krishisetu-ai', 'clutch'] },
      { name: 'Git & Vercel', context: 'Version control & edge deployments', projectSlugs: ['krishisetu-ai', 'stackdoctor'] },
    ],
  },
];
