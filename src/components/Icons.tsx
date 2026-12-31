import {
  siCplusplus,
  siCss,
  siFigma,
  siFirebase,
  siFlutter,
  siGit,
  siGithub,
  siGmail,
  siHtml5,
  siLaravel,
  siMongodb,
  siMysql,
  siNestjs,
  siNextdotjs,
  siOpencv,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siVercel,
  siWhatsapp,
} from 'simple-icons';
import type { ContactLink, SkillIconKey } from '../data';

type SimpleIcon = { path: string; title: string };

const BRAND_ICONS: Partial<Record<SkillIconKey, SimpleIcon>> = {
  nextjs: siNextdotjs,
  react: siReact,
  laravel: siLaravel,
  html5: siHtml5,
  css3: siCss,
  tailwind: siTailwindcss,
  flutter: siFlutter,
  nativephp: siPhp,
  nestjs: siNestjs,
  mysql: siMysql,
  mongodb: siMongodb,
  postgresql: siPostgresql,
  sqlite: siSqlite,
  supabase: siSupabase,
  firebase: siFirebase,
  python: siPython,
  cpp: siCplusplus,
  opencv: siOpencv,
  git: siGit,
  vercel: siVercel,
  figma: siFigma,
};

// Minimal geometric strokes for non-brand domain concepts (IT support, RFID, soft skills)
const CONCEPT_PATHS: Partial<Record<SkillIconKey, string>> = {
  rfid: 'M6 9a6 6 0 0 1 0 6M9.5 6.5a10 10 0 0 1 0 11M13 4a14 14 0 0 1 0 16M16.5 9.5a2 2 0 1 1 4 0v5a2 2 0 1 1-4 0z',
  helpdesk: 'M4 13v-2a8 8 0 0 1 16 0v2M4 13a2 2 0 0 0 2 2h1v-4H6a2 2 0 0 0-2 2Zm16 0a2 2 0 0 1-2 2h-1v-4h1a2 2 0 0 1 2 2Zm-3 2v1a4 4 0 0 1-4 4h-2',
  network: 'M3 12h4l2.5-6 4 12 2.5-6H21',
  install: 'M4 6h16v10H4zM8 20h8M12 16v4M12 9v4m-2-2 2 2 2-2',
  inventory: 'M4 5h16v4H4zM4 9h16v10H4zM9 13h6',
  seo: 'M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm10 2-4.3-4.3M8 12l2-2 2 2 2.5-3',
  docs: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h4',
  communication: 'M4 5h16v11H9l-5 4V5Zm4 5h8M8 13h5',
  teamwork: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7 1a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM3.5 19a5.5 5.5 0 0 1 11 0m1.5-2.5a4 4 0 0 1 4.5 2.5',
  problem: 'M9 18h6m-5 3h4M12 3a6 6 0 0 0-3.5 10.9V15h7v-1.1A6 6 0 0 0 12 3Z',
  time: 'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18Zm0-13v4l3 2',
  adapt: 'M4 12a8 8 0 0 1 13.7-5.6L20 9m0-5v5h-5M20 12a8 8 0 0 1-13.7 5.6L4 15m0 5v-5h5',
  critical: 'M12 3v3m0 12v3M3 12h3m12 0h3M7 7l10 10M17 7 7 17',
  empathy: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z',
  lang: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9s1.3-6.3 3.8-9Z',
};

export function SkillIcon({ name, className = 'h-4 w-4' }: { name: SkillIconKey; className?: string }) {
  const brand = BRAND_ICONS[name];
  if (brand) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={className}
      >
        <path d={brand.path} />
      </svg>
    );
  }

  const d = CONCEPT_PATHS[name] ?? '';
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={d} />
    </svg>
  );
}

export function ExternalLinkIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M14 4h6v6M20 4l-9 9" />
      <path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" />
    </svg>
  );
}

// LinkedIn mark removed from simple-icons v14; keep single inline brand path
const LINKEDIN_PATH =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';

export function ContactIcon({
  name,
  className = 'h-4 w-4',
}: {
  name: ContactLink['icon'];
  className?: string;
}) {
  const path =
    name === 'github'
      ? siGithub.path
      : name === 'whatsapp'
        ? siWhatsapp.path
        : name === 'email'
          ? siGmail.path
          : LINKEDIN_PATH;

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={path} />
    </svg>
  );
}
