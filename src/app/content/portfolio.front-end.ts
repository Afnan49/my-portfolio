import { Portfolio } from './portfolio.model';
import {
  aiSkills,
  earlierJobs,
  eCommerce,
  frontEndSkills,
  icba,
  inventory,
  managentic,
  portfolioSite,
  stats,
} from './shared';

export const portfolio: Portfolio = {
  role: 'Front-End Developer',
  intro:
    'I build web interfaces with Angular, React and TypeScript, from Figma design to working screens. I care about clear, reusable components and Arabic layouts that read right to left.',
  stats,
  projects: [
    managentic,
    {
      role: 'Full-Stack Developer, 2026',
      title: 'Troofn Business Gate',
      summary:
        'A client management platform for a Saudi marketing company. The dashboard covers contracts, invoices, reports and meetings.',
      highlights: [
        'Arabic right-to-left screens built from Figma designs',
        'Radar charts for client assessments',
        'Browser notifications, automatic refresh and caching',
      ],
      tags: ['Angular', 'TypeScript', 'RxJS', 'Tailwind CSS', 'Angular Material', 'Firebase'],
      image: { src: 'images/troofn.webp', alt: 'Troofn Business Gate promotional image' },
    },
    {
      role: 'Full-Stack Developer, in development',
      title: 'Clinic Desktop App',
      summary:
        'A Windows app that lets a doctor manage patients, medical history and visits on one computer, with no internet needed.',
      highlights: [
        'Patient search and a visit timeline',
        'Works offline on one computer',
        'Light and dark modes in Arabic',
      ],
      tags: ['Angular', 'Tailwind CSS', 'TypeScript', 'Electron', 'Vitest'],
      image: {
        src: 'images/clinic.webp',
        alt: 'Clinic app home screen in Arabic, with patient names blurred',
      },
    },
    icba,
    {
      ...portfolioSite,
      image: { ...portfolioSite.image, src: 'images/portfolio-front-end.webp' },
    },
    inventory,
    eCommerce,
  ],
  jobs: [
    {
      period: 'Oct 2026 to now',
      title: 'Full-Stack Developer',
      place: 'Troofn, Saudi Arabia',
      summary: 'Building and maintaining the web dashboard the company uses to manage its clients.',
    },
    ...earlierJobs,
  ],
  skills: [
    frontEndSkills,
    { name: 'Also work with', items: ['NestJS', 'Node.js', 'REST APIs', 'PostgreSQL', 'MongoDB'] },
    {
      name: 'Testing and delivery',
      items: ['Vitest', 'Karma', 'Jasmine', 'Docker', 'GitHub Actions', 'Git'],
    },
    aiSkills,
  ],
  contactNote:
    'I am open to front-end roles with Angular or React. Email is the quickest way to reach me.',
};
