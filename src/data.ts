export interface NavItem {
  id: string;
  label: string;
}

export interface WhatIDoItem {
  id: string;
  title: string;
  description: string;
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
  problem?: string;
  howItWorks?: { title: string; text: string }[];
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
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const WHAT_I_DO: WhatIDoItem[] = [
  {
    id: 'web-mobile',
    title: 'Web & Mobile Development',
    description:
      'Building responsive websites and mobile apps, from interface to database.',
  },
  {
    id: 'iot-systems',
    title: 'IoT Systems',
    description:
      'Connecting sensors and embedded devices to web dashboards for real-time monitoring.',
  },
  {
    id: 'it-support',
    title: 'IT Support',
    description:
      'Troubleshooting hardware, software, and networks, and keeping IT assets documented.',
  },
];

export const PROFILE = {
  name: 'Rifki Ramdani Azis',
  initials: 'RRA',
  location: 'Bekasi, Indonesia',
  githubUsername: 'Raa210',
  about:
    'Informatics Engineering student at Universitas Paramadina (GPA 3.79/4.00), focused on web development and IoT. After completing an IT Support internship at Ridhoka Salma Sharia Hospital, I am open to new internships and project collaborations.',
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
      'Dual-verification attendance system combining RFID scanning and face recognition, paired with a Flask dashboard for live monitoring and reporting.',
    overview:
      'A student attendance system requiring both an RFID card and face verification. The server accepts a check-in or check-out only when the camera matches the card owner. A Flask dashboard backed by SQLite handles monitoring, logs, and attendance recaps.',
    problem:
      "Manual roll calls take time and are slow to recap. Card-only systems speed up check-ins, but anyone can tap in with another student's card. Adding face verification confirms the card owner is present.",
    howItWorks: [
      {
        title: 'Watch',
        text: 'The camera continuously detects and recognizes faces and logs each result.',
      },
      {
        title: 'Tap',
        text: 'A student taps an RFID card on the reader, and the ESP32 sends it to the server.',
      },
      {
        title: 'Match',
        text: 'The server checks for a matching face result within the past 30 seconds.',
      },
      {
        title: 'Record',
        text: 'Matching attempts log as IN or OUT. Unmatched attempts log as DENIED.',
      },
    ],
    highlights: [
      'Face detection using Haar Cascade and recognition using LBPH in OpenCV.',
      'Automatic rejection when no face is detected or the face does not match the card.',
      'Live status monitor with a device online/offline indicator.',
      'Searchable attendance logs with date filters.',
      'Attendance recaps, per-student records, statistics, and a list of students who have not checked out.',
    ],
    tech: ['RFID', 'ESP32', 'Raspberry Pi', 'Python', 'OpenCV', 'Flask', 'SQLite'],
    image: '/projects/iot-attendance.jpg',
    repoUrl: 'https://github.com/reykadiva/AbsenProject',
    featured: true,
  },
  {
    id: 'aftercredits',
    title: 'AfterCredits',
    description:
      "A mobile movie community app inspired by Letterboxd for discovering films via TMDB, tracking watchlists, writing reviews, and following friends' activity.",
    overview:
      'A mobile movie community app inspired by Letterboxd. It consolidates film discovery, watch tracking, reviews, and discussions in one app, using the TMDB API for movie data and Supabase for user data.',
    problem:
      'Film viewers often jump between separate apps to look up titles, maintain a watchlist, and discuss what they have seen. AfterCredits puts those tasks in one place.',
    howItWorks: [
      {
        title: 'Sign in',
        text: 'Users sign in with Google.',
      },
      {
        title: 'Personalize',
        text: 'They select favorite genres and mark films they have already watched.',
      },
      {
        title: 'Discover',
        text: 'They browse the catalog and receive recommendations.',
      },
      {
        title: 'Share',
        text: 'They rate films, publish reviews, and join discussion threads.',
      },
      {
        title: 'Connect',
        text: 'They follow other members and track recent activity in their feed.',
      },
    ],
    highlights: [
      'Film discovery backed by the TMDB API.',
      'Cloud-synced watched list and watchlist.',
      'Recommendations based on favorite genres and viewing history.',
      'Star ratings, reviews, discussion threads, likes, and comments.',
      "Following feed displaying friends' recent activity.",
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
      'A web-based math adventure game for first-grade students featuring five levels, selectable characters, and a points-and-stars reward system.',
    overview:
      "Adapted from the Grade 1 textbook Dunia Matematika (2008), published by Indonesia's Ministry of National Education, this web game turns early math practice into a five-level adventure.",
    problem:
      'Standard arithmetic drills quickly feel repetitive for first-graders. Framing exercises as levels with rewards and visual feedback keeps practice engaging.',
    howItWorks: [
      {
        title: 'Create a player',
        text: 'Students enter their name and choose a character.',
      },
      {
        title: 'Choose a level',
        text: 'They select stages along an adventure map.',
      },
      {
        title: 'Solve',
        text: 'They complete a mix of first-grade math challenges.',
      },
      {
        title: 'Earn rewards',
        text: 'Completed answers award points and stars.',
      },
    ],
    highlights: [
      'Five themed levels covering progressive math topics.',
      'Multiple-choice, story, fill-in-the-blank, comparison, and clock questions.',
      'Speed and streak bonuses.',
      'Stars, badges, and a leaderboard.',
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
      'A food-rescue mobile app connecting users with discounted surplus meals from nearby restaurants for scheduled in-app pickup.',
    role: 'UI/UX Designer & Programmer (with one co-designer)',
    overview:
      'Bumi Kita connects users with discounted surplus food from nearby restaurants to cut down on food waste. The app design covers promo discovery, ordering, pickup verification, post-order reviews, and loyalty rewards. I contributed to both UI/UX design and programming alongside a co-designer.',
    problem:
      'Restaurants regularly end the day with edible food that risks going to waste. Bumi Kita lets them list those items at reduced prices for scheduled customer pickup.',
    howItWorks: [
      {
        title: 'Discover',
        text: 'Users browse food promos on the home screen or search for nearby restaurants.',
      },
      {
        title: 'Choose',
        text: 'They open a listing to review menu items, discounted prices, and pickup hours.',
      },
      {
        title: 'Order',
        text: 'They pick a pickup slot and payment method, then complete checkout.',
      },
      {
        title: 'Pick up',
        text: 'They show the order details, pickup location, and QR code at the venue.',
      },
      {
        title: 'Review',
        text: 'After pickup, they can rate the order, attach a photo, and leave feedback.',
      },
    ],
    highlights: [
      'Home screen featuring active orders and current food promos.',
      'Restaurant search with category filters and ratings.',
      'Restaurant pages displaying discounted prices and pickup windows.',
      'Cart with pickup time and payment method selection.',
      'Payment confirmation and order summary with a pickup QR code.',
      'Order history with reorder and review actions.',
      'Loyalty points and member benefits.',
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
          'Troubleshot hardware, software, and network issues across hospital units.',
          'Installed end-user devices and monitored network performance.',
          'Operated Zoom and OBS for remote LAFKI and MUKISI accreditation sessions.',
          'Configured E-Klaim CBG-INA, improved website SEO, compiled an IT asset inventory, and drafted IT SOPs.',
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
        subtitle: 'Team of 4: Logistics, Operator, and Public Relations',
        points: [
          'Delivered a digital literacy session for 181 ninth-grade students as part of the Computers and Society course.',
          'Planned the event end to end with the team, covering permits, proposal, budget, and teaching materials.',
          "Presented the four pillars of digital literacy for social media and AI use, following official guidelines from Indonesia's Ministry of Communication and Digital Affairs (Komdigi).",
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
        role: 'Disaster Management Division',
        place: 'Paramadina Social Care',
        period: 'Oct 2024 - Oct 2025',
        points: [
          'Supported disaster fundraising campaigns, awareness content, and community outreach.',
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
          'Coordinated equipment logistics, operated technical gear, and resolved on-site issues.',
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
          'Coordinated and distributed event equipment and supplies.',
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
        period: 'Sep 2023 - Present',
        points: ['Current GPA: 3.79 / 4.00.'],
        photos: [],
      },
      {
        id: 'smait-annur',
        role: 'High School',
        place: 'SMAIT Annur',
        location: 'Bekasi',
        period: 'Feb 2019 - Jun 2023',
        points: ['Handled event documentation, publications, and promotional materials.'],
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
