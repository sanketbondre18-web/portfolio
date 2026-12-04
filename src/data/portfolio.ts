/**
 * All portfolio content lives here.
 * Anything marked PLACEHOLDER can be replaced with your real links, screenshots, or details.
 */

export const profile = {
  name: 'Sanket Bondre',
  role: 'Computer Engineering Student · PCCOE, Pune',
  tagline: 'Exploring artificial intelligence, software engineering, and practical technology.',
  portrait: '/images/face.png',
  about: [
    "I'm Sanket Bondre, a Computer Engineering student at Pimpri Chinchwad College of Engineering (PCCOE), Pune. My curiosity for how systems think and scale led me toward artificial intelligence and software engineering.",
    'I enjoy building practical, thoughtful projects—turning ideas into working software that solves real problems. My goal is to keep learning, ship meaningful products, and bridge intelligent systems with clean user experiences.',
  ],
  email: 'sanket.bondre18@gmail.com',
  github: 'https://github.com/sanketbondre18-web',
  linkedin: 'https://www.linkedin.com/in/sanketbondre18',
};

export type Project = {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  overview: string;
  highlights: string[];
  stack: string[];
  github: string | null;
  demo: string | null;
  image?: string;
};

export const projects: Project[] = [
  {
    id: 'jarvis-ai',
    number: '01',
    title: 'Jarvis AI Assistant',
    category: 'Artificial Intelligence · Assistant',
    summary:
      'A personal AI assistant project designed to streamline everyday workflows and explore intelligent task automation.',
    overview:
      'PLACEHOLDER: Add a deeper case-study overview of Jarvis AI Assistant—what inspired it, how the architecture works, and what you learned while building it.',
    highlights: [
      'PLACEHOLDER: Core capability or workflow automated by Jarvis',
      'PLACEHOLDER: Key technical challenge solved during development',
      'PLACEHOLDER: Future roadmap or next iteration planned',
    ],
    stack: ['Python', 'AI / LLM (PLACEHOLDER)'],
    github: null, // PLACEHOLDER: add GitHub repo URL
    demo: null, // PLACEHOLDER: add live demo URL if applicable
  },
  {
    id: 'music-player',
    number: '02',
    title: 'Music Player',
    category: 'Application · Audio Experience',
    summary:
      'A music player application focused on clean playback controls, responsiveness, and an intuitive listening experience.',
    overview:
      'PLACEHOLDER: Add a deeper case-study overview of the Music Player—its interface design, audio handling, and key features.',
    highlights: [
      'PLACEHOLDER: Playback, queue, or playlist management feature',
      'PLACEHOLDER: UI/UX or state management highlight',
      'PLACEHOLDER: Performance or responsiveness detail',
    ],
    stack: ['React (PLACEHOLDER)', 'Web Audio (PLACEHOLDER)'],
    github: null, // PLACEHOLDER: add GitHub repo URL
    demo: null, // PLACEHOLDER: add live demo URL if applicable
  },
  {
    id: 'beyond-marks',
    number: '03',
    title: 'Beyond Marks',
    category: 'EdTech Concept · Assessment',
    summary:
      'A student-focused academic improvement and assessment tracking concept built to look past raw grades.',
    overview:
      'PLACEHOLDER: Add a deeper case-study overview of Beyond Marks—how it helps students track growth, identify weak areas, and improve consistently.',
    highlights: [
      'PLACEHOLDER: Assessment tracking or progress visualization concept',
      'PLACEHOLDER: Student-centric feedback or goal-setting workflow',
      'PLACEHOLDER: Planned technical stack and data model',
    ],
    stack: ['Concept', 'Full-Stack (PLACEHOLDER)'],
    github: null, // PLACEHOLDER: add GitHub repo URL
    demo: null, // PLACEHOLDER: add live demo URL if applicable
  },
];

export type SkillCategory = {
  group: string;
  subtitle: string;
  items: string[];
};

export const skills: SkillCategory[] = [
  {
    group: 'Programming',
    subtitle: 'Core languages',
    items: ['Python', 'C', 'C++'],
  },
  {
    group: 'Data Science',
    subtitle: 'Analysis & computation',
    items: ['NumPy', 'Pandas'],
  },
  {
    group: 'Development',
    subtitle: 'Web & backend',
    items: ['React', 'FastAPI', 'Supabase'],
  },
  {
    group: 'Tools',
    subtitle: 'Workflow & version control',
    items: ['Git', 'GitHub'],
  },
];
