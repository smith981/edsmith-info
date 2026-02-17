export const siteConfig = {
  name: 'Ed Smith',
  title: 'Software Engineer',
  tagline: 'Building robust, data-driven web applications since 2007.',
  email: 'smith981@gmail.com',
  github: 'https://github.com/smith981',
  linkedin: 'https://www.linkedin.com/in/ed-smith-82b5231/',
}

export const about = [
  "I'm a software engineer with nearly two decades of experience designing and building web applications. I specialize in object-oriented PHP and relational database systems, with deep expertise in Oracle, MySQL, MS SQL Server, and DB2.",
  'Throughout my career, I\'ve focused on writing clean, maintainable code that scales. I enjoy tackling complex data problems, optimizing query performance, and building backend systems that teams can rely on.',
  "When I'm not writing code, I'm usually exploring new technologies, contributing to open-source projects, or mentoring junior developers.",
]

export interface Skill {
  category: string
  items: string[]
}

export const skills: Skill[] = [
  {
    category: 'Languages',
    items: ['PHP', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS', 'Python', 'Bash'],
  },
  {
    category: 'Databases',
    items: ['Oracle', 'MySQL', 'MS SQL Server', 'DB2', 'PostgreSQL', 'Redis'],
  },
  {
    category: 'Frameworks & Tools',
    items: ['Laravel', 'Symfony', 'React', 'Node.js', 'Docker', 'Git', 'REST APIs', 'PHPUnit'],
  },
  {
    category: 'Practices',
    items: ['OOP', 'Design Patterns', 'TDD', 'CI/CD', 'Agile/Scrum', 'Code Review', 'Database Optimization'],
  },
]

export interface Experience {
  role: string
  company: string
  period: string
  description: string
  highlights: string[]
}

export const experience: Experience[] = [
  {
    role: 'Senior Software Engineer',
    company: 'Placeholder Corp',
    period: '2019 — Present',
    description:
      'Lead backend development for a high-traffic SaaS platform serving enterprise clients.',
    highlights: [
      'Architected a microservices migration from a monolithic PHP application',
      'Optimized Oracle database queries, reducing average response time by 40%',
      'Mentored a team of 5 junior developers through code reviews and pair programming',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Data Systems Inc.',
    period: '2014 — 2019',
    description:
      'Built and maintained internal tools and customer-facing applications using PHP and MySQL.',
    highlights: [
      'Developed a reporting engine processing 2M+ records daily across DB2 and MySQL',
      'Implemented RESTful APIs consumed by mobile and web clients',
      'Led the migration from legacy procedural code to an OOP architecture with Symfony',
    ],
  },
  {
    role: 'Junior Developer',
    company: 'WebWorks Agency',
    period: '2007 — 2014',
    description:
      'Full-stack web development for agency clients across various industries.',
    highlights: [
      'Built custom CMS solutions with PHP and MS SQL Server for 20+ client websites',
      'Introduced version control (Git) and automated deployment workflows to the team',
      'Collaborated directly with clients to gather requirements and deliver projects on time',
    ],
  },
]
