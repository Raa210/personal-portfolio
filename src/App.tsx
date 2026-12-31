import { useEffect, useState } from 'react';
import { DockNavbar } from './components/DockNavbar';
import { GitHubActivity } from './components/GitHubActivity';
import { HeroVisual } from './components/HeroVisual';
import { ContactIcon, SkillIcon } from './components/Icons';
import { MediaSlot } from './components/MediaSlot';
import { ProjectDetail } from './components/ProjectDetail';
import ShapeGrid from './components/ShapeGrid';
import {
  CONTACT_LINKS,
  EXPERIENCE_GROUPS,
  NAV_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  WHAT_I_DO,
} from './data';

function ExperiencePhotoFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="media-card relative h-full w-full overflow-hidden border bg-[#0d0d0e]">
      <img
        src={src}
        alt={alt}
        width={1200}
        height={900}
        loading="lazy"
        className="media-card-img block h-full w-full object-cover"
      />
    </div>
  );
}

function getProjectSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (!match) return null;
  const slug = decodeURIComponent(match[1]);
  return PROJECTS.some((p) => p.id === slug) ? slug : null;
}

export function App() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(() =>
    typeof window !== 'undefined' ? getProjectSlugFromPath(window.location.pathname) : null
  );
  const [activeSection, setActiveSection] = useState<string>('home');
  const [cvState, setCvState] = useState<'checking' | 'ready' | 'missing'>('checking');
  const [cvNotice, setCvNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: none)').matches) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          (entry.target as HTMLElement).dataset.inView = String(entry.isIntersecting);
        });
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    );
    const frames = document.querySelectorAll<HTMLElement>('.media-card');
    frames.forEach((frame) => observer.observe(frame));
    return () => observer.disconnect();
  }, [activeProjectId]);

  useEffect(() => {
    const onPopState = () => {
      setActiveProjectId(getProjectSlugFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openProject = (slug: string) => {
    window.history.pushState({}, '', `/projects/${slug}`);
    setActiveProjectId(slug);
  };

  const backToProjects = () => {
    window.history.pushState({}, '', '/#projects');
    setActiveProjectId(null);
    requestAnimationFrame(() => {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'auto' });
    });
  };

  useEffect(() => {
    let alive = true;
    fetch(PROFILE.cvUrl, { method: 'HEAD' })
      .then((res) => {
        if (!alive) return;
        const contentType = res.headers.get('content-type') ?? '';
        const isPdf = res.ok && !contentType.includes('text/html');
        setCvState(isPdf ? 'ready' : 'missing');
      })
      .catch(() => {
        if (alive) setCvState('missing');
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (activeProjectId) return undefined;
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return undefined;

    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.32;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveSection(sections[sections.length - 1].id);
        return;
      }
      let current = sections[0].id;
      for (const section of sections) {
        if (section.offsetTop <= marker) current = section.id;
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [activeProjectId]);

  const handleMissingCv = () => {
    setCvNotice('CV file is not uploaded yet. Add public/cv.pdf to enable download.');
  };

  const activeProject = activeProjectId
    ? PROJECTS.find((p) => p.id === activeProjectId) ?? null
    : null;

  if (activeProject) {
    return (
      <ProjectDetail
        project={activeProject}
        onBack={backToProjects}
        onSelectProject={openProject}
      />
    );
  }

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const otherProjects = PROJECTS.filter((p) => !p.featured);

  const technicalGroups = SKILL_GROUPS.filter(
    (g) => g.id !== 'soft-skills' && g.id !== 'languages-spoken'
  );
  const humanGroups = SKILL_GROUPS.filter(
    (g) => g.id === 'soft-skills' || g.id === 'languages-spoken'
  );

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#e2e8f0]">
      <div className="obsidian-noise" aria-hidden="true" />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border hairline-strong focus:bg-[#080808] focus:px-4 focus:py-2 focus:font-mono focus:text-[11px] focus:text-[#f8fafc]"
      >
        Skip to content
      </a>

      <DockNavbar activeId={activeSection} />

      <main id="main-content">
        {/* HOME (full-bleed ShapeGrid scoped exclusively to this section) */}
        <section
          id="home"
          aria-labelledby="home-title"
          className="relative overflow-hidden"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            <ShapeGrid
              shape="square"
              direction="diagonal"
              lineColor="rgba(226, 232, 240, 0.08)"
              hoverColor="#cbd5e1"
              hoverFillColor="#e2e8f0"
              fillOpacity={0.1}
              cellSize={44}
              speed={0.4}
              tiltX={0}
              tiltY={0}
              glow={0.18}
              rainbow={false}
              fade={0.95}
              clickCascade
              intro
            />
          </div>
          <div className="relative z-10 mx-auto grid min-h-0 w-[92vw] max-w-[1440px] grid-cols-1 items-center gap-8 pt-24 pb-12 sm:pb-14 lg:min-h-[72svh] lg:grid-cols-12 lg:gap-10 lg:pt-20 lg:pb-8">
          <div className="flex flex-col items-start lg:col-span-6">
            <p className="font-mono text-[11px] tracking-[0.12em] text-[#94a3b8] uppercase">
              {PROFILE.location}
            </p>
            <h1
              id="home-title"
              className="font-display text-silver-gradient mt-4 text-[clamp(3rem,6.6vw,5.75rem)] leading-[0.98] tracking-[-0.01em]"
            >
              {PROFILE.name}
            </h1>
            <p className="mt-6 max-w-[54ch] text-[15px] leading-[1.7] text-[#e2e8f0]/90 sm:text-[16px]">
              {PROFILE.about}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {cvState === 'ready' ? (
                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvFileName}
                  className="inline-flex min-h-[44px] items-center border hairline-strong px-6 text-[13px] font-medium text-[#080808] transition-opacity duration-200 hover:opacity-90 active:opacity-80"
                  style={{
                    backgroundImage:
                      'linear-gradient(135deg, #f8fafc 0%, #cbd5e1 55%, #94a3b8 100%)',
                  }}
                >
                  Download CV
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleMissingCv}
                  className="inline-flex min-h-[44px] items-center border hairline-strong bg-[#111112] px-6 text-[13px] font-medium text-[#f8fafc] transition-colors duration-200 hover:border-[#f8fafc] hover:bg-[#1a1a1d] active:bg-[#222226]"
                >
                  Download CV
                </button>
              )}
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center border hairline bg-[#080808]/60 px-6 text-[13px] font-medium text-[#e2e8f0] transition-colors duration-200 hover:border-[#e2e8f0]/40 hover:text-[#f8fafc]"
              >
                View Projects
              </a>
            </div>

            {cvState === 'missing' && (
              <p
                role="status"
                aria-live="polite"
                className="mt-3 font-mono text-[11px] text-[#94a3b8]"
              >
                {cvNotice ?? 'Placeholder: place your PDF at public/cv.pdf.'}
              </p>
            )}
          </div>

          <div className="lg:col-span-6">
            <HeroVisual />
          </div>
          </div>

          <section
            aria-labelledby="what-i-do-title"
            className="relative z-10 mx-auto w-[92vw] max-w-[1440px] border-t hairline py-12 sm:py-14"
          >
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h2
                id="what-i-do-title"
                className="font-display text-silver-gradient text-3xl leading-tight sm:text-4xl"
              >
                What I Do
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {WHAT_I_DO.map((item) => (
                <article
                  key={item.id}
                  className="border border-[#e2e8f0]/18 bg-[#0b0b0c]/85 p-5 sm:p-6"
                >
                  <h3 className="font-display text-xl leading-tight text-[#f8fafc] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.7] text-[#cbd5e1]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </section>

        <div className="mx-auto w-[92vw] max-w-[1440px]">
        {/* PROJECTS */}
        <section
          id="projects"
          aria-labelledby="projects-title"
          className="border-t hairline py-20 sm:py-24"
        >
          <div className="mb-10 flex flex-col gap-3 border-b hairline pb-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] text-[#94a3b8] uppercase">
                01 / Selected Work
              </p>
              <h2
                id="projects-title"
                className="font-display text-silver-gradient mt-2 text-4xl leading-[1.06] sm:text-5xl"
              >
                Projects
              </h2>
            </div>
            <p className="font-mono text-[11px] tracking-[0.08em] text-[#94a3b8]">
              {PROJECTS.length} projects
            </p>
          </div>

          {/* Asymmetric lead entries */}
          <div className="space-y-8 sm:space-y-10">
            {featuredProjects.map((project, index) => (
              <article
                key={project.id}
                className="media-card group grid grid-cols-1 gap-6 border border-[#e2e8f0]/20 bg-[#0b0b0c] p-5 sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-10"
              >
                <div
                  className={
                    index % 2 === 0 ? 'lg:col-span-7' : 'lg:order-2 lg:col-span-7'
                  }
                >
                  <button
                    type="button"
                    onClick={() => openProject(project.id)}
                    className="block w-full text-left"
                    aria-label={`Open ${project.title} details`}
                  >
                    <MediaSlot
                      src={project.image}
                      alt={project.title}
                      aspectClass="aspect-[16/10]"
                      label={`Project 0${index + 1}`}
                    />
                  </button>
                </div>
                <div
                  className={
                    index % 2 === 0 ? 'lg:col-span-5' : 'lg:order-1 lg:col-span-5'
                  }
                >
                  <p className="font-mono text-[11px] tracking-[0.12em] text-[#94a3b8] uppercase">
                    0{index + 1} / Featured
                  </p>
                  <h3 className="font-display mt-3 text-3xl leading-[1.1] text-[#f8fafc] sm:text-4xl">
                    <a
                      href={`/projects/${project.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        openProject(project.id);
                      }}
                      className="transition-opacity duration-200 hover:opacity-80"
                    >
                      {project.title}
                    </a>
                  </h3>
                  <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.7] text-[#e2e8f0]/88">
                    {project.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <li
                        key={t}
                        className="border hairline px-2.5 py-1 font-mono text-[11px] text-[#cbd5e1]"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={`/projects/${project.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        openProject(project.id);
                      }}
                      className="inline-flex min-h-[44px] items-center border hairline-strong px-5 text-[13px] font-medium text-[#080808] transition-opacity duration-200 hover:opacity-90"
                      style={{
                        backgroundImage:
                          'linear-gradient(135deg, #f8fafc 0%, #cbd5e1 55%, #94a3b8 100%)',
                      }}
                    >
                      View Details
                    </a>
                    {project.repoUrl && (
                      <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center border hairline-strong px-5 text-[13px] font-medium text-[#f8fafc] transition-colors duration-200 hover:bg-[#e2e8f0] hover:text-[#080808]">
                        Source Code
                      </a>
                    )}
                    {project.demoUrl && (
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center border hairline px-5 text-[13px] font-medium text-[#e2e8f0] transition-colors duration-200 hover:border-[#e2e8f0]/50 hover:text-[#f8fafc]">
                        Live Demo
                      </a>
                    )}
                    {project.previewUrl && (
                      <a href={project.previewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center border hairline px-5 text-[13px] font-medium text-[#e2e8f0] transition-colors duration-200 hover:border-[#e2e8f0]/50 hover:text-[#f8fafc]">
                        Figma Preview
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Paired secondary entries */}
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {otherProjects.map((project, idx) => (
              <article
                key={project.id}
                className="media-card group flex flex-col border border-[#e2e8f0]/20 bg-[#0b0b0c] p-5 sm:p-6"
              >
                <button type="button" onClick={() => openProject(project.id)} className="block w-full text-left" aria-label={`Open ${project.title} details`}>
                  <MediaSlot src={project.image} alt={project.title} aspectClass="aspect-[16/9]" label={`Project 0${featuredProjects.length + idx + 1}`} />
                </button>
                <div className="mt-5 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl leading-[1.15] text-[#f8fafc] sm:text-3xl">
                    <a href={`/projects/${project.id}`} onClick={(e) => { e.preventDefault(); openProject(project.id); }} className="transition-opacity duration-200 hover:opacity-80">
                      {project.title}
                    </a>
                  </h3>
                  {project.status && <span className="shrink-0 font-mono text-[11px] text-[#94a3b8]">{project.status}</span>}
                </div>
                <p className="mt-3 text-[14px] leading-[1.68] text-[#e2e8f0]/86 sm:text-[15px]">{project.description}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => <li key={t} className="border hairline px-2 py-0.5 font-mono text-[11px] text-[#cbd5e1]">{t}</li>)}
                </ul>
                <div className="mt-auto flex flex-wrap gap-3 pt-5">
                  <a href={`/projects/${project.id}`} onClick={(e) => { e.preventDefault(); openProject(project.id); }} className="inline-flex min-h-[44px] items-center border hairline-strong px-4 text-[13px] font-medium text-[#080808] transition-opacity duration-200 hover:opacity-90" style={{ backgroundImage: 'linear-gradient(135deg, #f8fafc 0%, #cbd5e1 55%, #94a3b8 100%)' }}>View Details</a>
                  {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center border hairline-strong px-4 text-[13px] font-medium text-[#f8fafc] transition-colors duration-200 hover:bg-[#e2e8f0] hover:text-[#080808]">Source Code</a>}
                  {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center border hairline px-4 text-[13px] font-medium text-[#e2e8f0] transition-colors duration-200 hover:border-[#e2e8f0]/50 hover:text-[#f8fafc]">Live Demo</a>}
                  {project.previewUrl && <a href={project.previewUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center border hairline px-4 text-[13px] font-medium text-[#e2e8f0] transition-colors duration-200 hover:border-[#e2e8f0]/50 hover:text-[#f8fafc]">Figma Preview</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* GITHUB ACTIVITY */}
        <GitHubActivity />

        {/* SKILLS */}
        <section id="skills" aria-labelledby="skills-title" className="border-t hairline py-20 sm:py-24">
          <div className="mb-10 flex flex-col gap-3 border-b hairline pb-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] text-[#94a3b8] uppercase">
                02 / Capabilities
              </p>
              <h2
                id="skills-title"
                className="font-display text-silver-gradient mt-2 text-4xl leading-[1.06] sm:text-5xl"
              >
                Skills
              </h2>
            </div>
            <p className="max-w-[38ch] text-[13px] leading-relaxed text-[#94a3b8]">
              Web, mobile, backend, embedded hardware, and IT support.
            </p>
          </div>

          <div className="divide-y hairline border-b hairline">
            {technicalGroups.map((group) => (
              <div
                key={group.id}
                className="grid grid-cols-1 gap-5 py-7 lg:grid-cols-12 lg:items-start lg:gap-8"
              >
                <div className="lg:col-span-3">
                  <h3 className="font-mono text-[11px] tracking-[0.1em] text-[#cbd5e1] uppercase">
                    {group.label}
                  </h3>
                </div>
                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-4">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="group/skill flex min-h-[48px] items-center gap-3 border hairline bg-[#0c0c0d] px-3.5 py-2.5 text-[13px] text-[#e2e8f0] transition-colors duration-200 hover:border-[#f8fafc] hover:bg-[#f8fafc] hover:text-[#080808]"
                    >
                      <SkillIcon
                        name={item.icon}
                        className="h-4 w-4 shrink-0 text-[#cbd5e1] transition-colors duration-200 group-hover/skill:text-[#080808]"
                      />
                      <span className="leading-snug">{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {humanGroups.map((group, idx) => (
              <div
                key={group.id}
                className={idx === 0 ? 'lg:col-span-8' : 'lg:col-span-4'}
              >
                <h3 className="mb-4 font-mono text-[11px] tracking-[0.1em] text-[#cbd5e1] uppercase">
                  {group.label}
                </h3>
                <ul
                  className={
                    idx === 0
                      ? 'flex flex-wrap gap-x-6 gap-y-3 border-t hairline pt-4'
                      : 'divide-y hairline border-t hairline border-b'
                  }
                >
                  {group.items.map((item) =>
                    idx === 0 ? (
                      <li
                        key={item.name}
                        className="group/skill flex items-center gap-2 border border-transparent px-2.5 py-1.5 text-[14px] text-[#e2e8f0] transition-colors duration-200 hover:border-[#f8fafc] hover:bg-[#f8fafc] hover:text-[#080808]"
                      >
                        <SkillIcon
                          name={item.icon}
                          className="h-3.5 w-3.5 shrink-0 text-[#94a3b8] transition-colors duration-200 group-hover/skill:text-[#080808]"
                        />
                        <span>{item.name}</span>
                      </li>
                    ) : (
                      <li
                        key={item.name}
                        className="group/skill flex min-h-[48px] items-center justify-between gap-4 px-2.5 py-3 text-[14px] text-[#e2e8f0] transition-colors duration-200 hover:bg-[#f8fafc] hover:text-[#080808]"
                      >
                        <span className="flex items-center gap-2.5">
                          <SkillIcon
                            name={item.icon}
                            className="h-4 w-4 shrink-0 text-[#94a3b8] transition-colors duration-200 group-hover/skill:text-[#080808]"
                          />
                          <span>{item.name}</span>
                        </span>
                        {item.note ? (
                          <span className="font-mono text-[11px] tracking-[0.06em] text-[#94a3b8] transition-colors duration-200 group-hover/skill:text-[#080808]/80">
                            {item.note}
                          </span>
                        ) : null}
                      </li>
                    )
                  )}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          id="experience"
          aria-labelledby="experience-title"
          className="border-t hairline py-20 sm:py-24"
        >
          <div className="mb-10 flex flex-col gap-3 border-b hairline pb-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] tracking-[0.12em] text-[#94a3b8] uppercase">
                03 / Background
              </p>
              <h2
                id="experience-title"
                className="font-display text-silver-gradient mt-2 text-4xl leading-[1.06] sm:text-5xl"
              >
                Experience
              </h2>
            </div>
          </div>

          <div className="space-y-16">
            {EXPERIENCE_GROUPS.map((group) => (
              <div
                key={group.id}
                className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-3">
                  <h3 className="font-mono text-[11px] tracking-[0.12em] text-[#cbd5e1] uppercase lg:sticky lg:top-24">
                    {group.label}
                  </h3>
                </div>
                <div className="divide-y hairline border-t hairline border-b lg:col-span-9">
                  {group.entries.map((entry) => (
                    <article key={entry.id} className="py-7">
                      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                        <div>
                          <h4 className="font-display text-2xl leading-[1.15] text-[#f8fafc] sm:text-[1.75rem]">
                            {entry.role}
                          </h4>
                          <p className="mt-1 text-[14px] text-[#cbd5e1]">
                            {entry.place}
                            {entry.location ? `, ${entry.location}` : ''}
                          </p>
                          {entry.subtitle && (
                            <p className="mt-1 font-mono text-[11px] text-[#94a3b8]">
                              {entry.subtitle}
                            </p>
                          )}
                        </div>
                        {entry.period && (
                          <p className="shrink-0 font-mono text-[11px] tracking-[0.06em] text-[#94a3b8]">
                            {entry.period}
                          </p>
                        )}
                      </div>

                      <ul className="mt-4 space-y-2 text-[14px] leading-[1.68] text-[#e2e8f0]/88">
                        {entry.points.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-px w-3 shrink-0 bg-[#94a3b8]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {entry.photos.length > 0 && (
                        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-stretch">
                          {entry.photos.map((photo, idx) => (
                            <div
                              key={photo.src}
                              className={
                                entry.photos.length === 1
                                  ? 'w-full sm:max-w-xl'
                                  : 'min-w-0 w-full'
                              }
                              style={
                                entry.photos.length > 1
                                  ? { flexGrow: photo.ratio, flexBasis: 0 }
                                  : undefined
                              }
                            >
                              <div
                                className="relative h-full w-full"
                                style={{ aspectRatio: String(photo.ratio) }}
                              >
                                <ExperiencePhotoFrame
                                  src={photo.src}
                                  alt={photo.alt ?? `${entry.place} photo ${idx + 1}`}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          aria-labelledby="contact-title"
          className="border-t hairline pt-20 pb-16 sm:pt-24 sm:pb-20"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.12em] text-[#94a3b8] uppercase">
                04 / Reach Out
              </p>
              <h2
                id="contact-title"
                className="font-display text-silver-gradient mt-2 text-4xl leading-[1.06] sm:text-5xl"
              >
                Contact
              </h2>
              <p className="mt-4 max-w-[38ch] text-[15px] leading-[1.7] text-[#e2e8f0]/86">
                Available for internships, web development, and IoT project collaborations.
              </p>
            </div>

            <ul className="divide-y hairline border-t hairline border-b lg:col-span-7">
              {CONTACT_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="group flex min-h-[64px] items-center justify-between gap-4 py-4 transition-colors duration-200 hover:bg-[#101012] sm:px-3"
                  >
                    <span className="flex items-center gap-3.5">
                      <ContactIcon
                        name={link.icon}
                        className="h-4 w-4 shrink-0 text-[#cbd5e1] transition-colors group-hover:text-[#f8fafc]"
                      />
                      <span className="font-display text-2xl text-[#f8fafc]">
                        {link.label}
                      </span>
                    </span>
                    <span className="truncate font-mono text-[11px] text-[#94a3b8] transition-colors group-hover:text-[#e2e8f0]">
                      {link.handle}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        </div>
      </main>

      <footer className="mx-auto flex w-[92vw] max-w-[1440px] flex-col gap-2 border-t hairline py-6 font-mono text-[11px] text-[#94a3b8] sm:flex-row sm:items-center sm:justify-between">
        <span>{PROFILE.name}</span>
        <span>{PROFILE.location}</span>
      </footer>
    </div>
  );
}

export default App;
