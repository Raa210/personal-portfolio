import { useEffect } from 'react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data';
import { MediaSlot } from './MediaSlot';

interface ProjectDetailProps {
  project: ProjectItem;
  onBack: () => void;
  onSelectProject: (slug: string) => void;
}

export function ProjectDetail({ project, onBack, onSelectProject }: ProjectDetailProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const prevTitle = document.title;
    document.title = `${project.title} | ${PROFILE.name}`;
    return () => {
      document.title = prevTitle;
    };
  }, [project.title]);

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#e2e8f0]">
      <div className="obsidian-noise" aria-hidden="true" />
      <a
        href="#project-detail-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border hairline-strong focus:bg-[#080808] focus:px-4 focus:py-2 focus:font-mono focus:text-[11px] focus:text-[#f8fafc]"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b hairline bg-[#080808]/90">
        <div className="mx-auto flex h-16 w-[92vw] max-w-[1440px] items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap border hairline px-4 font-mono text-[11px] tracking-[0.08em] text-[#e2e8f0] uppercase transition-colors duration-200 hover:border-[#f8fafc] hover:bg-[#f8fafc] hover:text-[#080808]"
          >
            Back to Projects
          </button>
          <span className="truncate font-mono text-[11px] tracking-[0.1em] text-[#94a3b8] uppercase">
            0{currentIndex + 1} / {project.title}
          </span>
        </div>
      </header>

      <main
        id="project-detail-main"
        className="mx-auto w-[92vw] max-w-[1440px] py-12 sm:py-16"
      >
        {/* Top title & actions */}
        <section className="grid grid-cols-1 gap-8 border-b hairline pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.12em] text-[#94a3b8] uppercase">
              Project 0{currentIndex + 1}
              {project.role ? ` / ${project.role}` : ''}
            </p>
            <h1 className="font-display text-silver-gradient mt-3 text-[clamp(2.5rem,6vw,5rem)] leading-[1.02]">
              {project.title}
            </h1>
            <p className="mt-5 max-w-[62ch] text-[15px] leading-[1.72] text-[#e2e8f0]/90 sm:text-[17px]">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center border hairline-strong px-5 text-[13px] font-medium text-[#f8fafc] transition-colors duration-200 hover:bg-[#f8fafc] hover:text-[#080808]"
              >
                Source Code
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center border hairline-strong px-5 text-[13px] font-medium text-[#080808] transition-opacity duration-200 hover:opacity-90"
                style={{
                  backgroundImage:
                    'linear-gradient(135deg, #f8fafc 0%, #cbd5e1 55%, #94a3b8 100%)',
                }}
              >
                Live Demo
              </a>
            )}
            {project.previewUrl && (
              <a
                href={project.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center border hairline px-5 text-[13px] font-medium text-[#e2e8f0] transition-colors duration-200 hover:border-[#f8fafc] hover:bg-[#f8fafc] hover:text-[#080808]"
              >
                Figma Preview
              </a>
            )}
          </div>
        </section>

        {/* Primary visual */}
        <section className="py-10 sm:py-12">
          <div className="border border-[#e2e8f0]/20 bg-[#0b0b0c] p-2 sm:p-3">
            <MediaSlot
              src={project.image}
              alt={project.title}
              aspectClass="aspect-[16/10]"
              fit="contain"
              priority
            />
          </div>
        </section>

        {/* Structured factual details */}
        <section className="grid grid-cols-1 gap-10 border-t hairline py-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <div className="border border-[#e2e8f0]/18 bg-[#0b0b0c] p-5">
              <h2 className="font-mono text-[11px] tracking-[0.12em] text-[#94a3b8] uppercase">
                Tech Stack
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li
                    key={t}
                    className="border hairline px-2.5 py-1 font-mono text-[11px] text-[#e2e8f0]"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {project.role && (
              <div className="border border-[#e2e8f0]/18 bg-[#0b0b0c] p-5">
                <h2 className="font-mono text-[11px] tracking-[0.12em] text-[#94a3b8] uppercase">
                  Role
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-[#e2e8f0]">
                  {project.role}
                </p>
              </div>
            )}

            {project.status && (
              <div className="border border-[#e2e8f0]/18 bg-[#0b0b0c] p-5">
                <h2 className="font-mono text-[11px] tracking-[0.12em] text-[#94a3b8] uppercase">
                  Status
                </h2>
                <p className="mt-2 text-[14px] text-[#e2e8f0]">{project.status}</p>
              </div>
            )}
          </div>

          <div className="space-y-8 lg:col-span-8">
            <div>
              <h2 className="font-display text-silver-gradient text-3xl leading-tight sm:text-4xl">
                Overview
              </h2>
              <p className="mt-4 max-w-[66ch] text-[15px] leading-[1.78] text-[#e2e8f0]/90">
                {project.overview ?? project.description}
              </p>
            </div>

            {project.problem && (
              <div className="border-t hairline pt-8">
                <h2 className="font-display text-silver-gradient text-3xl leading-tight sm:text-4xl">
                  The Problem
                </h2>
                <p className="mt-4 max-w-[66ch] text-[15px] leading-[1.78] text-[#e2e8f0]/90">
                  {project.problem}
                </p>
              </div>
            )}

            {project.howItWorks && project.howItWorks.length > 0 && (
              <div className="border-t hairline pt-8">
                <h2 className="font-mono text-[11px] tracking-[0.12em] text-[#cbd5e1] uppercase">
                  How It Works
                </h2>
                <ol className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.howItWorks.map((step, idx) => (
                    <li
                      key={step.title}
                      className="border border-[#e2e8f0]/18 bg-[#0b0b0c] p-5"
                    >
                      <p className="font-mono text-[11px] tracking-[0.12em] text-[#94a3b8]">
                        {String(idx + 1).padStart(2, '0')}
                      </p>
                      <h3 className="mt-2 text-[15px] font-medium text-[#f8fafc]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.68] text-[#e2e8f0]/88">
                        {step.text}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {project.highlights && project.highlights.length > 0 && (
              <div className="border-t hairline pt-8">
                <h2 className="font-mono text-[11px] tracking-[0.12em] text-[#cbd5e1] uppercase">
                  Key Features
                </h2>
                <ul className="mt-4 divide-y hairline border-t hairline border-b">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 py-4 text-[14px] leading-[1.68] text-[#e2e8f0]/90 sm:text-[15px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-px w-3 shrink-0 bg-[#94a3b8]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* Next project navigation */}
        {nextProject && nextProject.id !== project.id && (
          <section className="border-t hairline pt-10">
            <p className="font-mono text-[11px] tracking-[0.12em] text-[#94a3b8] uppercase">
              Next Project
            </p>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject.id)}
              className="group mt-3 flex w-full flex-col gap-3 border border-[#e2e8f0]/18 bg-[#0b0b0c] p-5 text-left transition-colors duration-200 hover:border-[#f8fafc] sm:flex-row sm:items-center sm:justify-between sm:p-6"
            >
              <div>
                <h3 className="font-display text-2xl text-[#f8fafc] sm:text-3xl">
                  {nextProject.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-[#94a3b8]">
                  {nextProject.tech.join(' / ')}
                </p>
              </div>
              <span className="inline-flex min-h-[44px] items-center self-start border hairline px-4 font-mono text-[11px] text-[#e2e8f0] uppercase transition-colors duration-200 group-hover:border-[#f8fafc] group-hover:bg-[#f8fafc] group-hover:text-[#080808] sm:self-auto">
                View Project
              </span>
            </button>
          </section>
        )}
      </main>

      <footer className="mx-auto flex w-[92vw] max-w-[1440px] flex-col gap-2 border-t hairline py-6 font-mono text-[11px] text-[#94a3b8] sm:flex-row sm:items-center sm:justify-between">
        <span>{PROFILE.name}</span>
        <span>{PROFILE.location}</span>
      </footer>
    </div>
  );
}
