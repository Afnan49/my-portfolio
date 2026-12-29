import { Job, Project, SkillGroup, Stat } from './portfolio.model';

/** Content that is the same in both versions of the site. */

export const contact = {
  name: 'Afnan Mahmoud',
  email: 'afnanmahmoud872@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/afnan-mahmoud-8a2182259/',
  gitHub: 'https://github.com/Afnan49',
};

export const stats: Stat[] = [
  { value: '3 years', label: 'of professional web development' },
  { value: '10 projects', label: 'delivered for freelance clients' },
  { value: 'About 1,000', label: 'students taught at ITI' },
];

export const managentic: Project = {
  role: 'Front-End Developer, 2025',
  title: 'Managentic',
  summary:
    'An internal system that helps fertility center staff follow a patient from registration to freezing cycles, storage and billing.',
  highlights: [
    'Patients, cycles, billing, users and roles modules',
    'Pages and actions shown by user permission',
    'Shared tables, filters and form inputs',
  ],
  tags: ['Angular', 'Signals', 'RxJS', 'PrimeNG', 'Tailwind CSS'],
  image: {
    src: 'images/managentic.webp',
    alt: 'Dashboard design for the fertility center system',
  },
};

export const icba: Project = {
  role: 'Front-End Developer, 2024',
  title: 'ICBA Website',
  summary:
    'A responsive website for the International Center for Biosaline Agriculture, an agricultural research center.',
  highlights: [
    'English and Arabic with right-to-left support',
    'Interactive events calendar',
    'Multi-level navigation for desktop and mobile',
  ],
  tags: ['JavaScript', 'HTML', 'Tailwind CSS', 'jQuery', 'FullCalendar'],
  image: { src: 'images/icba.webp', alt: 'Home page of the ICBA website' },
  link: { label: 'Visit the site', href: 'https://icba.netlify.app/' },
};

export const portfolioSite: Project = {
  role: 'Personal project, 2026',
  title: 'This Portfolio',
  summary:
    'The site you are reading. One Angular project builds two versions, one for full-stack roles and one for front-end roles.',
  highlights: [
    'Typed content files, separate from the components',
    'Responsive layout in plain CSS, with no UI library',
    'Built with the help of Claude',
  ],
  tags: ['Angular 22', 'TypeScript', 'CSS', 'Vitest'],
  image: { src: 'images/portfolio.webp', alt: 'First screen of this portfolio' },
  link: { label: 'View the code', href: 'https://github.com/Afnan49/angular-portfolio' },
};

export const inventory: Project = {
  role: 'Front-End Developer',
  title: 'Inventory Management',
  summary:
    'A dashboard that shows stock levels, inventory value and the products that are running low.',
  highlights: [
    'Stock, value and rating charts',
    'List of low-stock products',
    'Login with protected pages',
  ],
  tags: ['Angular 19', 'Signals', 'PrimeNG', 'Highcharts'],
  image: {
    src: 'images/inventory.webp',
    alt: 'Inventory dashboard with stock numbers and charts',
  },
  link: { label: 'View the code', href: 'https://github.com/Afnan49/inventory-management' },
};

export const eCommerce: Project = {
  role: 'Front-End Developer, ITI team project',
  title: 'E-Commerce Platform',
  summary: 'An online store built by a team, with a React shop. I built the shop page.',
  highlights: [
    'Product filters by price and color',
    'Cart state with Redux Toolkit',
    'Arabic and English interface',
  ],
  tags: ['React', 'Redux Toolkit'],
  image: { src: 'images/e-commerce.webp', alt: 'Shop page with price and color filters' },
  link: {
    label: 'View the code',
    href: 'https://github.com/Afnan49/Ecommerce-frontend-interface',
  },
};

export const earlierJobs: Job[] = [
  {
    period: 'Feb 2024 to Oct 2026',
    title: 'Front-End Developer',
    place: 'G-TECH, Cairo',
    summary: 'Developed an Angular HR management system with shift scheduling and calendars.',
  },
  {
    period: 'Dec 2023 to Feb 2025',
    title: 'Web Development Instructor',
    place: 'Information Technology Institute (ITI), Sohag',
    summary: 'Taught about 1,000 students through theory and hands-on sessions.',
  },
  {
    period: 'Nov 2023 to Mar 2024',
    title: 'Freelance Front-End Developer',
    place: 'Remote',
    summary: 'Delivered 10 client projects with Angular, React and JavaScript.',
  },
  {
    period: 'Jul to Dec 2023',
    title: 'Full Stack Web Development (MEARN)',
    place: 'Information Technology Institute (ITI), Sohag',
    summary: 'Training in MongoDB, Express, Angular, React and Node.js.',
  },
];

export const frontEndSkills: SkillGroup = {
  name: 'Front end',
  items: [
    'Angular',
    'React',
    'TypeScript',
    'RxJS',
    'NgRx',
    'Redux Toolkit',
    'Tailwind CSS',
    'PrimeNG',
    'RTL',
  ],
};

export const aiSkills: SkillGroup = {
  name: 'AI tools',
  items: ['Claude Code', 'Cursor', 'GitHub Copilot', 'ChatGPT'],
};
