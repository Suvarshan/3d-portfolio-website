/**
 * portfolioData.ts — Single source of truth for portfolio content.
 *
 * Keeping the copy here (rather than scattered across components)
 * makes it trivial to update Suvarshan's bio, skills, or project
 * details without touching any layout/animation code.
 */

// ── Tech stack — powers the scrolling MarqueeSection ───────────
// 21 items total, split 11 / 10 across two rows (matches the
// original template's two-row marquee behaviour).
export const TECH_STACK: string[] = [
  'Angular',
  'React',
  'TypeScript',
  'Node.js',
  'Express.js',
  'GraphQL',
  'REST APIs',
  'AWS Lambda',
  'AWS AppSync',
  'Serverless',
  'Google Cloud',
  'Kubernetes',
  'Jenkins CI/CD',
  'MySQL',
  'SQL Server',
  'TypeORM',
  'Claude API',
  'GitHub Copilot',
  'Cline',
  'Jest',
  'Postman',
];

export const MARQUEE_ROW_1 = TECH_STACK.slice(0, 11);
export const MARQUEE_ROW_2 = TECH_STACK.slice(11);

// ── About section bio ───────────────────────────────────────────
export const ABOUT_TEXT =
  "With more than two and a half years of experience in full stack development, i focus on enterprise web applications, cloud architecture, and generative ai integration, i truly enjoy working with teams that aim to modernize legacy systems and ship production-grade software. Let's build something incredible together!";

// ── Services (numbered, matches original template structure) ───
export interface ServiceItem {
  number: string;
  name: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    name: 'Frontend Development',
    description:
      'Building scalable, component-driven interfaces with Angular and React, backed by strict TypeScript for long-term maintainability and performance.',
  },
  {
    number: '02',
    name: 'Backend & APIs',
    description:
      'Designing secure, high-performance RESTful and GraphQL APIs with Node.js and Express, including validation, authentication, and error handling.',
  },
  {
    number: '03',
    name: 'Cloud & DevOps',
    description:
      'Architecting serverless and event-driven systems across AWS, GCP, and Kubernetes, with Jenkins-based CI/CD pipelines for repeatable deployments.',
  },
  {
    number: '04',
    name: 'Generative AI Integration',
    description:
      'Embedding LLMs and AI-assisted tooling — Claude API, GitHub Copilot, Cline — directly into product workflows to accelerate delivery.',
  },
  {
    number: '05',
    name: 'Database Architecture',
    description:
      'Designing schemas, optimizing queries, and managing migrations across MySQL and SQL Server with TypeORM for reliable data layers.',
  },
];

// ── Projects (sticky-stacking cards) ────────────────────────────
export interface ProjectItem {
  number: string;
  category: 'Client' | 'Internal';
  name: string;
  description: string;
  stack: string[];
  gradient: string; // Card visual accent gradient (placeholder art)
  icon: string; // Emoji used in placeholder art
}

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    category: 'Client',
    name: 'RSI Waste Management System',
    description:
      'Migrated a legacy waste management and inventory platform to a fully serverless architecture using AWS AppSync and GraphQL event-driven APIs.',
    stack: ['Angular', 'TypeScript', 'AWS AppSync', 'GraphQL', 'MySQL'],
    gradient: 'linear-gradient(135deg, #18011F 0%, #B600A8 50%, #7621B0 100%)',
    icon: '♻️',
  },
  {
    number: '02',
    category: 'Internal',
    name: 'HRMS with Generative AI',
    description:
      'End-to-end Human Resource Management System integrating Generative AI APIs for intelligent employee query handling and workflow automation.',
    stack: ['React', 'Node.js', 'TypeORM', 'Claude API', 'Kubernetes'],
    gradient: 'linear-gradient(135deg, #011F1A 0%, #00B68F 50%, #217621 100%)',
    icon: '🤖',
  },
  {
    number: '03',
    category: 'Client',
    name: 'Enterprise Cloud Migration',
    description:
      'Led CI/CD pipeline automation and multi-cloud deployment strategy across AWS, GCP, and Kubernetes clusters using Jenkins.',
    stack: ['Jenkins', 'AWS', 'GCP', 'Kubernetes', 'Serverless'],
    gradient: 'linear-gradient(135deg, #1F1601 0%, #B67A00 50%, #B04321 100%)',
    icon: '☁️',
  },
];

// ── Contact / footer ─────────────────────────────────────────────
export const CONTACT_INFO = {
  email: 'suvarshanroy1@gmail.com',
  phone: '+919100500790',
  linkedin: 'https://linkedin.com/in/suvarshan-m-3a3752a27',
  location: 'Nellore, Andhra Pradesh, India',
};
