export interface NavItem {
  id: string;
  label: string;
}

export type SkillIconKey =
  | 'nextjs'
  | 'react'
  | 'laravel'
  | 'html5'
  | 'css3'
  | 'tailwind'
  | 'flutter'
  | 'nativephp'
  | 'nestjs'
  | 'mysql'
  | 'mongodb'
  | 'postgresql'
  | 'sqlite'
  | 'supabase'
  | 'firebase'
  | 'python'
  | 'cpp'
  | 'opencv'
  | 'rfid'
  | 'git'
  | 'vercel'
  | 'figma'
  | 'helpdesk'
  | 'network'
  | 'install'
  | 'inventory'
  | 'seo'
  | 'docs'
  | 'communication'
  | 'teamwork'
  | 'problem'
  | 'time'
  | 'adapt'
  | 'critical'
  | 'empathy'
  | 'lang';

export interface SkillItem {
  name: string;
  icon: SkillIconKey;
  note?: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tech: string[];
  image: string;
  repoUrl?: string;
  demoUrl?: string;
  previewUrl?: string;
  featured?: boolean;
  status?: string;
  role?: string;
  overview?: string;
  highlights?: string[];
}

export interface ExperiencePhoto {
  src: string;
  alt?: string;
  ratio: number;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  place: string;
  period?: string;
  location?: string;
  subtitle?: string;
  points: string[];
  photos: ExperiencePhoto[];
}

export interface ExperienceGroup {
  id: string;
  label: string;
  entries: ExperienceEntry[];
}

export interface ContactLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  external: boolean;
  icon: 'github' | 'linkedin' | 'email' | 'whatsapp';
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  name: 'Rifki Ramdani Azis',
  initials: 'RRA',
  location: 'Bekasi, Indonesia',
  githubUsername: 'Raa210',
  about:
    "Informatics Engineering student at Universitas Paramadina (GPA 3.79/4.00), focused on web development and IoT. I recently completed an IT Support internship at Ridhoka Salma Sharia Hospital, and I'm open to internships and collaborations.",
  photo: '/photo.jpg',
  cvUrl: '/cv.pdf',
  cvFileName: 'Rifki-Ramdani-Azis-CV.pdf',
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'web-mobile',
    label: 'Web & Mobile',
    items: [
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'React', icon: 'react' },
      { name: 'Laravel', icon: 'laravel' },
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Flutter', icon: 'flutter' },
      { name: 'NativePHP', icon: 'nativephp' },
    ],
  },
  {
    id: 'backend-db',
    label: 'Backend & Database',
    items: [
      { name: 'NestJS', icon: 'nestjs' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'SQLite', icon: 'sqlite' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'Firebase', icon: 'firebase' },
    ],
  },
  {
    id: 'languages-ai-iot',
    label: 'Languages, AI & IoT',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'C++', icon: 'cpp' },
      { name: 'OpenCV', icon: 'opencv' },
      { name: 'RFID', icon: 'rfid' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Figma', icon: 'figma' },
    ],
  },
  {
    id: 'it-support',
    label: 'IT Support',
    items: [
      { name: 'Helpdesk & Troubleshooting', icon: 'helpdesk' },
      { name: 'Network Monitoring', icon: 'network' },
      { name: 'Device Installation', icon: 'install' },
      { name: 'IT Asset Inventory', icon: 'inventory' },
      { name: 'SEO', icon: 'seo' },
      { name: 'Technical Documentation', icon: 'docs' },
    ],
  },
  {
    id: 'soft-skills',
    label: 'Soft Skills',
    items: [
      { name: 'Communication', icon: 'communication' },
      { name: 'Teamwork', icon: 'teamwork' },
      { name: 'Problem Solving', icon: 'problem' },
      { name: 'Time Management', icon: 'time' },
      { name: 'Adaptability', icon: 'adapt' },
      { name: 'Critical Thinking', icon: 'critical' },
      { name: 'Emotional Intelligence', icon: 'empathy' },
    ],
  },
  {
    id: 'languages-spoken',
    label: 'Languages Spoken',
    items: [
      { name: 'Indonesian', icon: 'lang', note: 'Native' },
      { name: 'English', icon: 'lang', note: 'Intermediate' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'iot-smart-attendance',
    title: 'IoT Smart Attendance System',
    description:
      'An attendance system combining RFID card scanning with face recognition, with a web dashboard for real-time monitoring, data management and reporting.',
    overview:
      'An attendance system built around dual verification: RFID card scanning paired with OpenCV-based face recognition, connected to an SQLite-backed web dashboard for real-time monitoring, data management and reporting.',
    highlights: [
      'RFID card scanning combined with face recognition for attendance capture.',
      'Web dashboard for real-time monitoring.',
      'Data management and reporting backed by SQLite.',
    ],
    tech: ['RFID', 'OpenCV', 'SQLite'],
    image: '/projects/iot-attendance.jpg',
    repoUrl: 'https://github.com/reykadiva/AbsenProject',
    featured: true,
  },
  {
    id: 'aftercredits',
    title: 'AfterCredits',
    description:
      "A mobile movie community app inspired by Letterboxd. Discover films from TMDB, keep watchlists, write reviews, join discussions and follow friends' activity.",
    overview:
      "A mobile movie community application built with Flutter and Supabase, drawing inspiration from Letterboxd. Users can browse films powered by the TMDB API, maintain personal watchlists, publish reviews, participate in discussions and follow friends' activity.",
    highlights: [
      'Film discovery integrated with the TMDB API.',
      'Personal watchlists and written movie reviews.',
      "Community discussions and following friends' activity via Supabase.",
    ],
    tech: ['Flutter', 'Supabase', 'TMDB API'],
    image: '/projects/aftercredits.jpg',
    repoUrl: 'https://github.com/Raa210/aftercredits-flutter',
    featured: true,
  },
  {
    id: 'dunia-matematika',
    title: 'Dunia Matematika',
    description:
      'A math adventure game for first-grade students with five levels, selectable characters, stars and points.',
    overview:
      'An interactive math adventure game designed for first-grade students. Built with Next.js, Tailwind CSS, Framer Motion and Zustand, it guides learners through five levels with selectable characters, star collection and point scoring.',
    highlights: [
      'Five sequential math levels tailored for first-grade students.',
      'Selectable characters for players.',
      'Star and point progression managed with Zustand.',
    ],
    tech: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Zustand'],
    image: '/projects/dunia-matematika.jpg',
    repoUrl: 'https://github.com/Raa210/math-game',
    demoUrl: 'https://math-game-itsmeraa.vercel.app/',
  },
  {
    id: 'bumi-kita',
    title: 'Bumi Kita',
    description:
      'A food-rescue mobile app that helps reduce food waste. I worked as UI/UX designer and programmer, alongside one fellow designer.',
    role: 'UI/UX designer and programmer (with one fellow designer)',
    overview:
      'A food-rescue mobile app aimed at helping reduce food waste. Designed in Figma and built with Flutter, where I contributed both UI/UX design and programming alongside one fellow designer.',
    highlights: [
      'Mobile food-rescue concept focused on reducing food waste.',
      'UI/UX flows designed in Figma (preview link available).',
      'Application development using Flutter.',
    ],
    tech: ['Flutter', 'Figma'],
    image: '/projects/bumi-kita.jpg',
    previewUrl:
      'https://www.figma.com/design/HrUwsOpqSwaZL73hPUR3JW/Bumi-Kita?node-id=2006-3711&t=LLgVYxpC91d7CKFI-1',
  },
];

export const EXPERIENCE_GROUPS: ExperienceGroup[] = [
  {
    id: 'work',
    label: 'Work',
    entries: [
      {
        id: 'ridhoka-salma',
        role: 'IT Support Intern',
        place: 'Rumah Sakit Syariah Ridhoka Salma',
        location: 'Bekasi',
        period: 'Aug - Oct 2026',
        points: [
          'Handled hardware, software and network troubleshooting across hospital units.',
          'Installed end-user devices and monitored network performance.',
          'Ran Zoom and OBS for LAFKI and MUKISI remote accreditation sessions.',
          'Configured E-Klaim CBG-INA, improved website SEO, compiled an IT asset inventory and drafted IT SOPs.',
        ],
        photos: [
          { src: '/experience/ridhoka-salma-1.jpg', alt: 'LAFKI accreditation day 1', ratio: 266 / 472 },
          { src: '/experience/ridhoka-salma-2.jpg', alt: 'E-Klaim server configuration', ratio: 354 / 472 },
          { src: '/experience/ridhoka-salma-3.jpg', alt: 'Polyclinic PC installation', ratio: 566 / 424 },
        ],
      },
    ],
  },
  {
    id: 'community-project',
    label: 'Community Project',
    entries: [
      {
        id: 'smp-al-amin',
        role: 'Digital Literacy Outreach',
        place: 'SMP Al-Amin',
        subtitle: 'Role: Logistics, Operator and Public Relations (team of 4)',
        points: [
          'Delivered a digital awareness program for 181 ninth-grade students, as part of the Computers and Society course.',
          'Planned the program from scratch as a team: permits, proposal, budget and materials.',
          'Covered the four pillars of digital literacy for social media and AI use, based on official guidance from the Ministry of Communication and Digital Affairs (Komdigi).',
        ],
        photos: [{ src: '/experience/smp-al-amin-1.jpg', alt: 'Digital literacy outreach at SMP Al-Amin', ratio: 1600 / 1067 }],
      },
    ],
  },
  {
    id: 'organization',
    label: 'Organization',
    entries: [
      {
        id: 'paramadina-social-care',
        role: 'Management Disaster Division',
        place: 'Paramadina Social Care',
        period: 'Oct 2024 - Oct 2025',
        points: [
          'Disaster fundraising, awareness content and community outreach.',
        ],
        photos: [],
      },
      {
        id: 'exmazart-2025',
        role: 'Logistics Division',
        place: 'EXMAZART 2025',
        location: 'Bekasi',
        period: 'Jul - Sep 2025',
        points: [
          'Equipment logistics, technical equipment operation and on-site problem solving.',
        ],
        photos: [
          { src: '/experience/exmazart-2025-1.jpg', alt: 'EXMAZART 2025 participants and committee', ratio: 1280 / 720 },
          { src: '/experience/exmazart-2025-2.jpg', alt: 'EXMAZART 2025 committee group photo', ratio: 1600 / 1200 },
        ],
      },
      {
        id: 'exmazart-2024',
        role: 'Logistics Division',
        place: 'EXMAZART 2024',
        location: 'Bekasi',
        period: 'Jun - Sep 2024',
        points: [
          'Event equipment and supply coordination and distribution.',
        ],
        photos: [],
      },
    ],
  },
  {
    id: 'education',
    label: 'Education',
    entries: [
      {
        id: 'paramadina',
        role: 'Informatics Engineering (Bachelor)',
        place: 'Universitas Paramadina',
        location: 'Jakarta',
        period: 'Sep 2023 - present',
        points: ['GPA 3.79/4.00.'],
        photos: [],
      },
      {
        id: 'smait-annur',
        role: 'High School',
        place: 'SMAIT Annur',
        location: 'Bekasi',
        period: 'Feb 2019 - Jun 2023',
        points: ['Event documentation, publications and promotion.'],
        photos: [],
      },
    ],
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/Raa210',
    href: 'https://github.com/Raa210',
    external: true,
    icon: 'github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/rifkiazis',
    href: 'https://www.linkedin.com/in/rifkiazis',
    external: true,
    icon: 'linkedin',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'rifkiazis2110@gmail.com',
    href: 'mailto:rifkiazis2110@gmail.com',
    external: true,
    icon: 'email',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: '+62 819-0844-7352',
    href: 'https://wa.me/6281908447352',
    external: true,
    icon: 'whatsapp',
  },
];
