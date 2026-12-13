export const navLinks = [
  {
    id: 1,
    name: 'Home',
    href: '#home',
  },
  {
    id: 2,
    name: 'About',
    href: '#about',
  },
  {
    id: 3,
    name: 'Skills',
    href: '#Skills',
  },
  {
    id: 4,
    name: 'Projects',
    href: '#projects',
  },
  {
    id: 5,
    name: 'Roadmap',
    href: '#work',
  },
  {
    id: 6,
    name: 'Contact',
    href: '#contact',
  },
];

export const workExperiences = [
  {
    id: 1,
    type: 'work',
    name: 'General Creative',
    pos: 'Founding Engineer · San Francisco, CA',
    duration: 'Feb 2026 - Present',
    points: [
      "Built the company's AI-enabled ads marketplace end to end, from first commit to production: React frontend, Django and Python backend, and AWS infrastructure, including the creator side of the marketplace and the AI studio creators work in.",
      'Built and manage the ads platform APIs end to end, covering campaign creation, budgets and targeting, creative delivery, and performance reporting for the brands running on the marketplace.',
      'Shipped AI agent workflows inside the product that automate manual operations work and reduced hands-on review time for internal users.',
      'Implemented Redis caching across the product with proper cache invalidation, so listing data stays current and pages load fast.',
      'Work directly with the founders, turning product goals into scoped technical roadmaps and shipping core features from 0 to 1.',
    ],
    tags: ['React', 'Django', 'Python', 'AWS', 'Redis', 'AI Agents'],
    icon: '/assets/anthum_logo.png',
  },
  {
    id: 2,
    type: 'work',
    name: 'Nuubi',
    pos: 'Software Developer Intern · Remote',
    duration: 'Oct 2025 - Jan 2026',
    points: [
      'Developed backend services and APIs with Java and Kafka for a collaborative learning platform, handling real-time messaging and notifications under low-latency constraints.',
      'Built REST and WebSocket APIs with Node.js and Socket.io for concurrent users, holding message latency under 100ms.',
      'Integrated ML text processing, summarization and moderation, into the backend workflows.',
    ],
    tags: ['Java', 'Kafka', 'Node.js', 'Socket.io', 'WebSockets'],
    icon: '/assets/nuubi_logo.png',
  },
  {
    id: 3,
    type: 'education',
    name: 'University of Cincinnati',
    pos: 'M.S., Computer Science',
    duration: 'Aug 2024 - May 2026',
    points: ['Coursework: Algorithms, Distributed Systems, Cloud Computing, Database Systems, Machine Learning.'],
    tags: [],
    icon: '/assets/UC.png',
  },
  {
    id: 4,
    type: 'work',
    name: 'Skyinfolab Software Solutions',
    pos: 'Software Engineer · India',
    duration: 'Jan 2024 - Aug 2024',
    points: [
      'Maintained backend services with Django and REST APIs, and cut API latency by about 30% through query optimization and caching.',
      'Designed data models and optimized queries in PostgreSQL and MongoDB, improving query performance by about 35%.',
      'Automated build and deployment with Docker and GitHub Actions, reducing release errors and downtime, and shipped backend features on JavaScript and AWS Lambda, which cut deployment time and improved stability.',
    ],
    tags: ['Django', 'PostgreSQL', 'MongoDB', 'Docker', 'GitHub Actions', 'AWS Lambda'],
    icon: '/assets/Skyinfo.png',
  },
  {
    id: 5,
    type: 'education',
    name: 'Backstage Pass Institute of Gaming and Technology',
    pos: "Bachelor's, Computer Science & Game Development",
    duration: '2020 - 2024',
    points: [
      'Built a programming foundation in C++, Python and software engineering alongside game development in Unity, plus web technologies and 3D modeling.',
    ],
    tags: [],
    icon: '/assets/BSPIGT.png',
  },
];

export const socialLinks = [
  {
    id: 1,
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/sainithingoudk/',
    icon: '/assets/social/linkedin.svg',
  },
  {
    id: 2,
    name: 'GitHub',
    url: 'https://github.com/NithinGoud2605',
    icon: '/assets/social/github.svg',
  },
  {
    id: 3,
    name: 'itch.io',
    url: 'https://nithingoud.itch.io/',
    icon: '/assets/social/itchio.svg',
  },
];
