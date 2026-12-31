import type { ProjectItem } from '../data';
import { ExternalLinkIcon } from './Icons';

export function ProjectExternalLinks({ project, compact = false }: { project: ProjectItem; compact?: boolean }) {
  const spacing = compact ? 'px-4' : 'px-5';
  return (
    <>
      {project.repoUrl && (
        <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-[44px] items-center gap-2 border hairline-strong ${spacing} text-[13px] font-medium text-[#f8fafc] transition-colors duration-200 hover:bg-[#e2e8f0] hover:text-[#080808]`}>
          Source Code <ExternalLinkIcon />
        </a>
      )}
      {project.demoUrl && (
        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-[44px] items-center border hairline ${spacing} text-[13px] font-medium text-[#e2e8f0] transition-colors duration-200 hover:border-[#e2e8f0]/50 hover:text-[#f8fafc]`}>
          Live Demo
        </a>
      )}
      {project.previewUrl && (
        <a href={project.previewUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-[44px] items-center border hairline ${spacing} text-[13px] font-medium text-[#e2e8f0] transition-colors duration-200 hover:border-[#e2e8f0]/50 hover:text-[#f8fafc]`}>
          Figma Preview
        </a>
      )}
    </>
  );
}
