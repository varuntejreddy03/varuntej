// Clean, plain-English single source of truth aligned strictly with Varun's completed platforms + ongoing startup build.
import { shippedSites } from '@/lib/shipped';

export type CaseStudy = {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  period: string;
  status: string;
  glow: string;
  summary: string;
  desktopImage: string;
  mobileImage?: string;
  metrics: { value: string; label: string }[];
  highlights: string[];
  tags: string[];
  liveUrl?: string;
  extraLinks?: { label: string; url: string }[];
};

export const owner = {
  name: 'Varun Tej Reddy Nallavelli',
  shortName: 'Varun Tej',
  role: 'Full Stack & Mobile Software Engineer',
  location: 'Hyderabad, India',
  email: 'varuntejreddy03@gmail.com',
  phone: '+91-8374967870',
  linkedin: 'https://linkedin.com/in/nvaruntej',
  github: 'https://github.com/varuntejreddy03',
  portfolio: 'https://varuntej.in',
  education: 'B.Tech in Computer Science & Cyber Security — KMCE, Hyderabad',
  educationMeta: 'Expected May 2027 · CGPA 7.0 / 10.0',
  githubUsername: 'varuntejreddy03',
  resumePdfUrl: '/VarunTej_Reddy_Resume.pdf',
} as const;

export const sitesShipped = shippedSites.length;

export const navLinks = [
  { name: 'Work', href: '#work' },
  { name: 'Experience', href: '#experience' },
  { name: `${sitesShipped}+ Websites`, href: '#shipped' },
  { name: 'About', href: '#about' },
] as const;

export const caseStudies: CaseStudy[] = [
  {
    id: 'flymeds',
    index: '01',
    title: 'FlyMeds',
    subtitle: 'Online Pharmacy Store & Fast Search Platform',
    category: 'Healthcare Web App',
    period: '2025 – 2026',
    status: 'Live Website',
    glow: 'radial-gradient(circle at 50% 0%, rgba(16, 185, 129, 0.25), transparent 70%)',
    summary:
      'An online medicine store handling over 5,200 products. People can search medicines by brand or salt name, upload prescriptions for pharmacist approval, and place orders smoothly.',
    desktopImage: '/previews/flymeds-desktop.jpg',
    mobileImage: '/previews/flymeds-mobile.jpg',
    metrics: [
      { value: '15× faster', label: 'Search speed (420ms → 28ms)' },
      { value: '82%', label: 'Lower server database load' },
      { value: '93+', label: 'Automated safety tests' },
    ],
    highlights: [
      'Built fast fuzzy search across 5,200+ medicines and 5,000+ clean web pages.',
      'Added Redis caching so the database stays fast even when many users visit at once.',
      'Protected stock numbers during busy checkouts and automated proper GST billing.',
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    liveUrl: 'https://flymeds.in',
  },
  {
    id: 'drive-shine',
    index: '02',
    title: 'Drive Shine',
    subtitle: 'Car Inspection Website & Offline Android App',
    category: 'Mobile App + Cloud Tool',
    period: '2026',
    status: 'Live Platform',
    glow: 'radial-gradient(circle at 50% 0%, rgba(239, 68, 68, 0.24), transparent 70%)',
    summary:
      'Replaced messy paper car checklists across 12 cities with a fast mobile inspection app. Field inspectors capture photos and complete 40-point checks even inside underground parking garages with zero signal.',
    desktopImage: '/previews/driveshine-desktop.jpg',
    mobileImage: '/previews/driveshine-mobile.jpg',
    metrics: [
      { value: '680+', label: 'Audits & 15,700+ car photos' },
      { value: '96%', label: 'Smaller photo uploads' },
      { value: '<1 sec', label: 'Instant 12-page PDF reports' },
    ],
    highlights: [
      'Saves full inspection progress offline on the phone and syncs automatically when signal returns.',
      'Shrinks high-res photos from ~8 MB down to ~260 KB on the phone before uploading.',
      'Creates ready-to-share 12-page PDF inspection certificates right on the device.',
    ],
    tags: ['React', 'TypeScript', 'Capacitor Android', 'Cloudflare Workers', 'Cloudflare R2', 'IndexedDB'],
    liveUrl: 'https://driveshine.co.in',
  },
  {
    id: 'waybond',
    index: '03',
    title: 'WayBond',
    subtitle: 'Social Travel App & Website (Ongoing Startup Build)',
    category: 'React Native & Backend',
    period: '2026 – Present',
    status: 'Ongoing Build',
    glow: 'radial-gradient(circle at 50% 0%, rgba(249, 115, 22, 0.25), transparent 70%)',
    summary:
      'A social travel platform we are building where friends and small groups plan trips together, vote on itineraries, chat in real time, and find trusted travel companions across mobile and web.',
    desktopImage: '/previews/waybond-desktop.jpg',
    mobileImage: '/previews/waybond-mobile.jpg',
    metrics: [
      { value: '82', label: 'Mobile screens built' },
      { value: '57', label: 'Backend API endpoints' },
      { value: '30/30', label: 'Automated tests passing' },
    ],
    highlights: [
      'Built 82 React Native screens covering home feed, search, trip planner, polls, and group chat.',
      'Created secure phone OTP logins, image uploads, and safe seat booking checks on the backend.',
      'Tested end-to-end against real PostgreSQL and Redis databases with zero failing checks.',
    ],
    tags: ['React Native (Expo)', 'Next.js', 'NestJS', 'PostgreSQL', 'Prisma', 'Redis', 'AWS S3'],
  },
  {
    id: 'client-platforms',
    index: '04',
    title: 'Nova Sitara & Ordering Platforms',
    subtitle: 'Business Portals, Admin Dashboards & Live Kitchen Orders',
    category: 'Client Web Systems · StaffArc',
    period: '2025 – 2026',
    status: 'Live Platforms',
    glow: 'radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.26), transparent 70%)',
    summary:
      'Custom web applications built for real businesses—including a bilingual corporate portal & Admin Panel (Nova Sitara) plus direct food ordering sites with live kitchen dashboards (Palavu Centre & Brent Street Pizza).',
    desktopImage: '/previews/novasitara-desktop.jpg',
    mobileImage: '/previews/novasitara-mobile.jpg',
    metrics: [
      { value: 'Live', label: 'Instant kitchen order alerts' },
      { value: '0%', label: 'Third-party app commission' },
      { value: '60+', label: 'Client sites delivered' },
    ],
    highlights: [
      'Nova Sitara: Bilingual corporate portal plus private Admin Panel to update jobs and pages easily.',
      'Palavu Centre & Brent Street Pizza: Direct online food ordering with live order boards and Razorpay payments.',
      'Story Online: Clean online clothing store built with React, Express, and PostgreSQL.',
    ],
    tags: ['React', 'Next.js', 'NestJS', 'Express', 'PostgreSQL', 'Socket.IO', 'Razorpay'],
    liveUrl: 'https://novasitara.com',
    extraLinks: [
      { label: 'Palavu Centre', url: 'https://rjmpalavucentre.com' },
      { label: 'Brent Street', url: 'https://brentstreetpizza.com.au' },
    ],
  },
];

// Kept purely as concise project names per user instruction (without large headings or claims).
export const otherExplorations: readonly string[] = [
  'MedRAG',
  'IRA Voice Agent',
  'OptiFirst POS',
  'Gmail Intelligence',
];

export const experienceTimeline = [
  {
    role: 'Full Stack Developer (Intern)',
    company: 'StaffArc',
    meta: 'Remote · Client Websites & Software',
    period: 'Feb 2026 – Present',
    icon: 'briefcase' as const,
    points: [
      'Talked directly with clients in India, the UK, the US, and Australia to design, build, and launch 60+ live websites with custom domains—always hitting launch deadlines.',
      'Built custom admin panels and business websites (Nova Sitara, Brent Street Pizza, Story Online) and solved 20+ server issues quickly.',
      'Also explored AI voice assistants and workflow tools like IRA Voice Agent.',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'NestJS', 'PostgreSQL', 'Linux VPS', 'Nginx'],
  },
  {
    role: 'Freelance Full Stack Developer',
    company: 'Independent Client Work',
    meta: 'Hyderabad, India',
    period: 'Dec 2024 – Present',
    icon: 'code' as const,
    points: [
      'Built full web and mobile apps from start to finish for small businesses and founders—handling UI design, backend APIs, databases, payments, and hosting.',
      'Shipped FlyMeds (online pharmacy), Drive Shine (offline Android inspection app), and Palavu Centre (direct restaurant ordering).',
    ],
    stack: ['Next.js', 'Node.js', 'React Native', 'Cloudflare', 'PostgreSQL', 'Redis', 'Docker'],
  },
  {
    role: 'B.Tech — Computer Science & Cyber Security',
    company: 'Keshav Memorial College of Engineering',
    meta: 'Hyderabad · CGPA 7.0 / 10.0',
    period: '2023 – May 2027',
    icon: 'graduation' as const,
    points: [
      'Studying core programming, databases, networks, and web security—using safe authentication and data protection in real apps.',
      'Built campus tools like the KMCE Cricket Portal alongside prototype experiments such as MedRAG.',
    ],
    stack: ['DSA', 'DBMS', 'Operating Systems', 'Computer Networks', 'Web Security'],
  },
] as const;

export const skillGroups = [
  {
    title: 'Languages',
    icon: 'code' as const,
    items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'SQL', 'HTML & CSS'],
  },
  {
    title: 'Web & Mobile Apps',
    icon: 'smartphone' as const,
    items: ['React Native (Expo)', 'React.js', 'Next.js', 'Capacitor Android', 'Tailwind CSS', 'IndexedDB'],
  },
  {
    title: 'Backend & APIs',
    icon: 'layers' as const,
    items: ['Node.js', 'NestJS', 'Express.js', 'FastAPI', 'Cloudflare Workers', 'REST APIs', 'WebSockets'],
  },
  {
    title: 'Databases & Cloud',
    icon: 'database' as const,
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'Cloudflare R2 & D1', 'AWS (EC2, S3)', 'Docker'],
  },
  {
    title: 'Testing & Safety',
    icon: 'shield' as const,
    items: ['Vitest', 'Jest', 'End-to-End Tests', 'Safe Logins (JWT / OTP)', 'HMAC & Password Hashing', 'GitHub Actions'],
  },
] as const;

export const testimonials = [
  {
    author: 'The Market Titans',
    role: 'Finance & Consulting Brand',
    quote:
      'Thank you Varun for your patience and understanding what I needed. The delivery was right on time. Highly recommend your work.',
  },
  {
    author: 'Aikya Spaces',
    role: 'Interior Design Studio, Bengaluru',
    quote:
      'Really impressed by your work — fast, thoughtful execution and genuine patience understanding customer requirements.',
  },
  {
    author: 'Bhargav Majji',
    role: 'Founder & CEO, SABP Technologies LLP',
    quote:
      'Clean, modern design reflecting strong brand identity and easy navigation. Special appreciation to Varun for swift execution and reliable support.',
  },
] as const;

export const liveProjectConfig = {
  name: 'WayBond — Mobile & Web App',
  status: 'active' as const,
  repository: 'waybond',
};
