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
  role: 'Full-Stack Developer',
  intro:
    'I build web applications from the database to the screen, mostly with Angular, NestJS and PostgreSQL. I care about clear interfaces, including Arabic ones that read right to left.',
  stats,
  projects: [
    {
      role: 'Full-Stack Developer, 2026',
      title: 'Troofn Business Gate',
      summary:
        'A platform where a Saudi marketing company and its clients manage contracts, payments, reports and meetings in one place.',
      highlights: [
        'One NestJS API for the web dashboard and the mobile app',
        'Role-based access for 9 user roles',
        'Arabic right-to-left dashboard built from Figma designs',
      ],
      tags: ['NestJS', 'PostgreSQL', 'Prisma', 'Angular', 'Socket.IO', 'Docker'],
      image: { src: 'images/troofn.webp', alt: 'Troofn Business Gate promotional image' },
    },
    {
      role: 'Full-Stack Developer, in development',
      title: 'Clinic Desktop App',
      summary:
        'A Windows app that lets a doctor manage patients, medical history and visits on one computer, with no internet needed.',
      highlights: [
        'Local server that only accepts requests from the same machine',
        'Safe file writes with an automatic backup copy',
        'Light and dark modes in Arabic',
      ],
      tags: ['Electron', 'Angular', 'NestJS', 'TypeScript', 'Vitest'],
      image: {
        src: 'images/clinic.webp',
        alt: 'Clinic app home screen in Arabic, with patient names blurred',
      },
    },
    managentic,
    icba,
    portfolioSite,
    inventory,
    {
      ...eCommerce,
      summary:
        'An online store built by a team, with a React shop and an Angular admin. I built the shop page.',
      tags: [...eCommerce.tags, 'Angular'],
    },
  ],
  jobs: [
    {
      period: 'Oct 2026 to now',
      title: 'Full-Stack Developer',
      place: 'Troofn, Saudi Arabia',
      summary: 'Building and maintaining the platform the company uses to manage its clients.',
    },
    ...earlierJobs,
  ],
  skills: [
    {
      name: 'Back end',
      items: [
        'NestJS',
        'Node.js',
        'Express.js',
        'REST APIs',
        'Socket.IO',
        'PostgreSQL',
        'Prisma',
        'MongoDB',
      ],
    },
    frontEndSkills,
    {
      name: 'Testing and delivery',
      items: ['Vitest', 'Supertest', 'Jasmine', 'Docker', 'GitHub Actions', 'Git'],
    },
    aiSkills,
  ],
  contactNote:
    'I am open to full-stack and front-end roles. Email is the quickest way to reach me.',
};
