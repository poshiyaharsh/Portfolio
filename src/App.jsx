import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  FileDown,
  Github,
  GraduationCap,
  Lightbulb,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Shield,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';

const githubStatsSources = [
  'https://github-readme-stats.vercel.app/api?username=poshiyaharsh&show_icons=true&hide_border=true&theme=transparent&hide_rank=true',
  'https://github-profile-summary-cards.vercel.app/api/cards/stats?username=poshiyaharsh&theme=github',
];

const githubStreakSources = [
  'https://github-readme-streak-stats.herokuapp.com/?user=poshiyaharsh&hide_border=true&background=00000000',
  'https://streak-stats.demolab.com?user=poshiyaharsh&hide_border=true&background=00000000',
];

function ResilientImage({ sources, alt }) {
  const [sourceIndex, setSourceIndex] = useState(0);
  const [isFailed, setIsFailed] = useState(false);

  const handleError = () => {
    if (sourceIndex < sources.length - 1) {
      setSourceIndex((prev) => prev + 1);
    } else {
      setIsFailed(true);
    }
  };

  if (isFailed) {
    return (
      <div className="github-fallback" role="img" aria-label={alt}>
        Unable to load this GitHub card right now.
      </div>
    );
  }

  return <img src={sources[sourceIndex]} alt={alt} loading="lazy" onError={handleError} />;
}

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

const skillGroups = [
  {
    title: 'Programming',
    icon: <Code2 size={18} />,
    items: [
      { name: 'C#', level: 85 },
      { name: 'PHP', level: 80 },
      { name: 'JavaScript', level: 84 },
      { name: 'SQL', level: 86 },
    ],
  },
  {
    title: 'Frameworks & Concepts',
    icon: <Lightbulb size={18} />,
    items: [
      { name: 'ASP.NET MVC', level: 82 },
      { name: 'NLP', level: 76 },
      { name: 'Machine Learning', level: 79 },
      { name: 'Fullstack Development', level: 81 },
    ],
  },
  {
    title: 'Tools',
    icon: <Shield size={18} />,
    items: [
      { name: 'Git', level: 84 },
      { name: 'GitHub', level: 86 },
      { name: 'MySQL', level: 85 },
    ],
  },
];

const experience = [
  {
    company: 'Codesoft',
    role: 'Web Development Intern',
    period: 'June 2024',
    points: [
      'Worked on HTML, CSS, and JavaScript based user interfaces.',
      'Built responsive layouts and improved cross-device compatibility.',
      'Performed debugging and collaborated using Git-based workflows.',
    ],
  },
  {
    company: 'Sparks To Ideas',
    role: 'PHP Intern',
    period: 'May 2024',
    points: [
      'Built dynamic web applications using PHP and MySQL.',
      'Integrated APIs and optimized database queries for better performance.',
      'Improved reliability with structured backend logic and validation.',
    ],
  },
];

const fallbackProjects = [
  {
    name: 'Cafe Management System (Brewhub)',
    tech: 'ASP.NET + SQL Server',
    description:
      'A management suite for orders, billing, and inventory with role-based access and secure transaction handling.',
    github: 'https://github.com/poshiyaharsh',
  },
  {
    name: 'Library Management System',
    tech: 'ASP.NET + SQL Server',
    description:
      'A complete library workflow tool for issuing, returning, catalog tracking, and user activity monitoring.',
    github: 'https://github.com/poshiyaharsh',
  },
  {
    name: 'Online Examination System',
    tech: 'PHP + MySQL',
    description:
      'An online test platform featuring timed assessments, result analytics, and secure user authentication.',
    github: 'https://github.com/poshiyaharsh',
  },
];

const education = [
  {
    degree: 'MCA',
    institute: 'GLS University',
    year: '2025 - 2027',
  },
  {
    degree: 'BCA',
    institute: 'SSSDIIT',
    year: '2022 - 2025',
  },
  {
    degree: 'HSC',
    institute: 'State Board',
    year: 'Completed',
  },
  {
    degree: 'SSC',
    institute: 'State Board',
    year: 'Completed',
  },
];

const certifications = [
  'Data Analytics - Accenture Forage',
  'Data Visualization - TATA Forage',
  'Gemini Certified Student',
  '.NET Workshop',
  'Hackathon Participation',
];

const testimonials = [
  {
    quote:
      'Harsh consistently brings strong logic and calm execution to every problem statement.',
    author: 'Mentor Feedback',
  },
  {
    quote:
      'A quick learner with practical implementation skills in both frontend and backend development.',
    author: 'Internship Supervisor',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

function SectionHeading({ icon, title, subtitle }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
      <p className="section-kicker">
        {icon}
        {title}
      </p>
      <h2>{subtitle}</h2>
    </motion.div>
  );
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [typedIndex, setTypedIndex] = useState(0);
  const [typingText, setTypingText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [githubProjects, setGithubProjects] = useState(fallbackProjects);
  const [showAllProjects, setShowAllProjects] = useState(false);

  const roles = useMemo(
    () => ['Aspiring Software Engineer', 'AI-Powered Product Builder'],
    []
  );

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const currentWord = roles[typedIndex % roles.length];
    const speed = isDeleting ? 48 : 95;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setTypingText(currentWord.slice(0, typingText.length + 1));
        if (typingText.length + 1 === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 900);
        }
      } else {
        setTypingText(currentWord.slice(0, typingText.length - 1));
        if (typingText.length === 0) {
          setIsDeleting(false);
          setTypedIndex((prev) => prev + 1);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [typingText, isDeleting, typedIndex, roles]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    const syncGitHubProjects = async () => {
      try {
        const response = await fetch('https://api.github.com/users/poshiyaharsh/repos?per_page=100&sort=updated');
        if (!response.ok) {
          throw new Error('Failed to fetch repos');
        }

        const repos = await response.json();
        const mappedProjects = repos
          .filter((repo) => !repo.fork && repo.name.toLowerCase() !== 'poshiyaharsh')
          .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
          .map((repo) => ({
            name: repo.name.replace(/[-_]/g, ' '),
            tech: repo.language || 'Multi-language',
            description:
              repo.description ||
              `A GitHub project by Harsh Poshiya focused on practical implementation and clean development workflows.`,
            github: repo.html_url,
          }));

        if (mappedProjects.length > 0) {
          setGithubProjects(mappedProjects);
        }
      } catch (error) {
        setGithubProjects(fallbackProjects);
      }
    };

    syncGitHubProjects();
  }, []);

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email.';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Message should be at least 10 characters long.';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateForm();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 3500);
    }
  };

  const displayedProjects = showAllProjects ? githubProjects : githubProjects.slice(0, 3);

  if (isLoading) {
    return (
      <div className="loader-screen" aria-live="polite" aria-label="Loading portfolio">
        <motion.div
          className="loader-orb"
          initial={{ scale: 0.8, opacity: 0.7 }}
          animate={{ scale: [0.8, 1.05, 0.8], opacity: [0.7, 1, 0.7] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        />
        <p>Loading Harsh's portfolio...</p>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="ambient-bg" aria-hidden="true" />

      <header className="navbar">
        <a href="#home" className="brand">
          <Sparkles size={18} />
          Harsh Poshiya
        </a>

        <nav className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setIsMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            className="icon-btn mobile"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="section hero">
          <div>
            <motion.p className="hero-kicker" variants={fadeUp} initial="hidden" animate="show">
              MCA Student | Aspiring Software Engineer 
            </motion.p>
            <motion.h1 variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.12 }}>
              Harsh Poshiya
            </motion.h1>
            <motion.p className="hero-tagline" variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.2 }}>
              "Building intelligent, scalable, and impactful solutions"
            </motion.p>
            <motion.p className="typing" variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.28 }}>
              {typingText}
              <span className="typing-cursor">|</span>
            </motion.p>
            <motion.div className="hero-cta" variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.34 }}>
              <a href="#projects" className="btn primary">
                View Projects
                <ArrowRight size={16} />
              </a>
              <a href="/Harsh-Poshiya-Resume.pdf" className="btn ghost" download>
                Download Resume
                <FileDown size={16} />
              </a>
            </motion.div>
          </div>

          <motion.div
            className="hero-card"
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
          >
            <h3>Future-Focused Developer</h3>
            <p>
              Passionate about AI, Machine Learning, Blockchain, Big Data, Cloud Computing, and Cybersecurity,
              with hands-on experience in building robust fullstack systems.
            </p>
            <div className="hero-meta">
              <span>GLS University</span>
              <span>Ahmedabad, India</span>
            </div>
          </motion.div>
        </section>

        <section id="about" className="section">
          <SectionHeading icon={<Sparkles size={16} />} title="About Me" subtitle="Turning ideas into intelligent digital systems" />
          <motion.div className="glass-card" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <p>
              I am an MCA student at GLS University with a strong foundation in coding, database management,
              and analytical problem-solving. I enjoy building scalable applications that blend performance,
              reliability, and elegant user experiences.
            </p>
            <p>
              My interests span AI-powered applications and secure system design. I am continuously exploring
              Machine Learning, NLP, Blockchain, Big Data, Cloud platforms, and modern cybersecurity practices
              to create practical and impactful solutions.
            </p>
          </motion.div>
        </section>

        <section id="skills" className="section">
          <SectionHeading icon={<Code2 size={16} />} title="Skills" subtitle="Technical capabilities and growth areas" />
          <div className="skill-grid">
            {skillGroups.map((group) => (
              <motion.article
                key={group.title}
                className="skill-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
              >
                <h3>
                  {group.icon}
                  {group.title}
                </h3>
                <div className="skill-list">
                  {group.items.map((skill) => (
                    <div key={skill.name} className="skill-item">
                      <div className="skill-head">
                        <span>{skill.name}</span>
                        <span>{skill.level}%</span>
                      </div>
                      <div className="progress-track">
                        <motion.div
                          className="progress-fill"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <SectionHeading icon={<BriefcaseBusiness size={16} />} title="Experience" subtitle="Internships and practical exposure" />
          <div className="timeline">
            {experience.map((job) => (
              <motion.article
                key={`${job.company}-${job.period}`}
                className="timeline-item"
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
              >
                <h3>{job.role}</h3>
                <p className="timeline-meta">
                  {job.company} <span>{job.period}</span>
                </p>
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <SectionHeading icon={<Github size={16} />} title="Projects" subtitle="Synced from my GitHub repositories" />
          <div className="project-grid">
            {displayedProjects.map((project) => (
              <motion.article
                key={project.name}
                className="project-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
              >
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-footer">
                  <span>{project.tech}</span>
                  <a href={project.github} target="_blank" rel="noreferrer">
                    GitHub
                    <ArrowRight size={15} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
          {githubProjects.length > 3 && (
            <div className="projects-actions">
              <button type="button" className="btn ghost" onClick={() => setShowAllProjects((prev) => !prev)}>
                {showAllProjects ? 'Show Less' : 'More Projects'}
                <ArrowRight size={15} />
              </button>
            </div>
          )}
        </section>

        <section id="education" className="section">
          <SectionHeading icon={<GraduationCap size={16} />} title="Education" subtitle="Academic background" />
          <div className="education-grid">
            {education.map((item) => (
              <motion.article
                key={`${item.degree}-${item.year}`}
                className="glass-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
              >
                <h3>{item.degree}</h3>
                <p>{item.institute}</p>
                <p className="muted">{item.year}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="certifications" className="section">
          <SectionHeading icon={<Shield size={16} />} title="Certifications" subtitle="Continuous learning and achievements" />
          <motion.div className="chip-wrap" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            {certifications.map((cert) => (
              <span key={cert} className="chip">
                {cert}
              </span>
            ))}
          </motion.div>
        </section>

        <section className="section">
          <SectionHeading icon={<Sparkles size={16} />} title="GitHub Snapshot" subtitle="Activity overview" />
          <motion.div
            className="glass-card github-box"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="github-header">
              <div>
                <h3>github.com/poshiyaharsh</h3>
                <p>Open-source activity, contribution streak, and coding consistency.</p>
              </div>
              <a href="https://github.com/poshiyaharsh" target="_blank" rel="noreferrer" className="btn ghost">
                Visit GitHub
                <ArrowRight size={15} />
              </a>
            </div>

            <div className="github-stats-grid">
              <ResilientImage sources={githubStatsSources} alt="GitHub profile statistics" />
              <ResilientImage sources={githubStreakSources} alt="GitHub contribution streak" />
            </div>
          </motion.div>
        </section>

        <section className="section">
          <SectionHeading icon={<Sparkles size={16} />} title="Testimonials" subtitle="What collaborators say" />
          <div className="project-grid">
            {testimonials.map((item) => (
              <motion.article
                key={item.quote}
                className="project-card"
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
              >
                <p>{item.quote}</p>
                <p className="muted">{item.author}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="contact" className="section">
          <SectionHeading icon={<Mail size={16} />} title="Contact" subtitle="Let us build something impactful" />
          <div className="contact-grid">
            <motion.article className="glass-card" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
              <h3>Contact Details</h3>
              <p className="contact-line">
                <Mail size={16} />
                <a href="mailto:harshposhiya92@gmail.com">harshposhiya92@gmail.com</a>
              </p>
              <p className="contact-line">
                <Linkedin size={16} />
                <a href="https://www.linkedin.com/in/harshposhiya" target="_blank" rel="noreferrer">
                  linkedin.com/in/harshposhiya
                </a>
              </p>
              <p className="contact-line contact-line-github">
                <Github size={16} />
                <a href="https://github.com/poshiyaharsh" target="_blank" rel="noreferrer">
                  github.com/poshiyaharsh
                </a>
              </p>
            </motion.article>

            <motion.form
              className="glass-card"
              onSubmit={handleSubmit}
              noValidate
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <h3>Send a message</h3>
              <label htmlFor="name">Name</label>
              <input id="name" name="name" value={formData.name} onChange={handleFormChange} placeholder="Your name" />
              {errors.name && <p className="error">{errors.name}</p>}

              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleFormChange}
                placeholder="you@example.com"
              />
              {errors.email && <p className="error">{errors.email}</p>}

              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleFormChange}
                rows="4"
                placeholder="Tell me about your idea"
              />
              {errors.message && <p className="error">{errors.message}</p>}

              <button type="submit" className="btn primary form-btn">
                Send Message
                <ArrowRight size={16} />
              </button>
              {submitted && <p className="success">Message validated successfully.</p>}
            </motion.form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Designed and developed by Harsh Poshiya.</p>
        <a href="#home">Back to top</a>
      </footer>
    </div>
  );
}

export default App;
