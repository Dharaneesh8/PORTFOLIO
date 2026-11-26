import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectEmblem } from './VisualScenes';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#050d21] p-6 sm:p-8 shadow-2xl text-[#00040f] dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex items-start gap-4 pr-10">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-slate-300 dark:border-cyan-500/40 bg-slate-100 dark:bg-[#0B274C]">
            <ProjectEmblem emblem={project.emblem} />
          </div>
          <div>
            <p className="text-xs font-semibold text-blue-600 dark:text-cyan-400">
              {project.category}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#00040f] dark:text-white"
            >
              {project.title}
            </h3>
            <p className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
              {project.stack.join(' · ')}
            </p>
          </div>
        </div>

        <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          {project.summary}
        </p>

        <div className="mt-5 grid grid-cols-3 gap-3 border-y border-slate-200 dark:border-slate-800 py-4">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-xs text-slate-500 dark:text-slate-400">{metric.label}</p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-[#00040f] dark:text-cyan-300 tabular-nums">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 space-y-2.5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Key Highlights
          </h4>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-cyan-400"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Close
          </button>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-cyan-500 dark:to-slate-200 text-white dark:text-[#00040f] shadow-md hover:opacity-95 transition-opacity"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>View on GitHub</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
