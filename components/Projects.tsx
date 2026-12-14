'use client';

import { useEffect } from 'react';
import { ArrowUpRight, FileCode2, Github, X } from 'lucide-react';
import { PROJECTS, type ProjectId, type ProjectItem } from '@/data/projects';
import { Crosshair } from './ArchitecturalGrid';
import ProjectPreview from './ProjectPreviews';

interface ProjectsProps {
  activeProjectId: ProjectId | null;
  onSelectProject: (id: ProjectId | null) => void;
}

export default function Projects({
  activeProjectId,
  onSelectProject,
}: ProjectsProps) {
  const activeProject: ProjectItem | null =
    PROJECTS.find((p) => p.id === activeProjectId) ?? null;

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject, onSelectProject]);

  return (
    <section id="projects" className="relative border-b border-line">
      <div className="relative mx-auto max-w-[1120px] border-x border-line">
        <Crosshair position="bottom-left" />
        <Crosshair position="bottom-right" />

        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line px-5 py-8 sm:px-10">
          <div>
            <div className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
              01 / Selected Systems
            </div>
            <h2 className="mt-2 font-display text-[clamp(26px,3.8vw,40px)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
              Engineered for{' '}
              <span className="font-medium italic text-accent-soft">real constraints.</span>
            </h2>
          </div>
          <p className="max-w-[44ch] text-[13.5px] leading-[1.6] text-muted">
            Interactive previews below run purely in SVG/DOM. Open any{' '}
            <span className="text-ink">Architecture Brief</span> for system design trade-offs.
          </p>
        </div>

        {/* Unified 2x2 Architectural Grid — Zero Card-Inside-Card Fatigue */}
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const isBottomRowDesktop = idx >= 2;
            const isRightColDesktop = idx % 2 === 1;

            return (
              <article
                key={project.id}
                className={`arch-cell flex flex-col justify-between p-5 sm:p-8 ${
                  idx < PROJECTS.length - 1 ? 'border-b border-line' : ''
                } ${isBottomRowDesktop ? 'lg:border-b-0' : ''} ${
                  !isRightColDesktop ? 'lg:border-r lg:border-line' : ''
                }`}
              >
                <div>
                  {/* Index & Domain Header */}
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] tracking-[0.1em] text-subtle uppercase tabular-nums">
                      {project.index} / {project.domain}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.06em] uppercase ${
                        project.statusTone === 'emerald'
                          ? 'border-emerald-signal/25 bg-emerald-signal/10 text-emerald-signal'
                          : 'border-accent/25 bg-accent/10 text-accent-soft'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          project.statusTone === 'emerald' ? 'bg-emerald-signal' : 'bg-accent'
                        }`}
                      />
                      {project.statusLabel}
                    </span>
                  </div>

                  {/* Interactive Lightweight Mini-Preview */}
                  <ProjectPreview id={project.id} />

                  {/* Title & Summary */}
                  <h3 className="mt-6 font-display text-[26px] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-[14px] leading-[1.68] text-muted">
                    {project.summary}
                  </p>

                  {/* 3 Tabular Engineering Metrics */}
                  <div className="mt-5 grid grid-cols-3 divide-x divide-line rounded-[8px] border border-line bg-[#08090A]/80">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="px-3 py-2.5">
                        <div className="font-mono text-[12px] font-medium text-ink tabular-nums">
                          {m.value}
                        </div>
                        <div className="mt-0.5 font-mono text-[9.5px] tracking-[0.06em] text-subtle uppercase">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stack & Actions Footer */}
                <div className="mt-6 border-t border-line pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[5px] border border-line bg-bg px-2 py-0.5 font-mono text-[10.5px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project.id)}
                      className="inline-flex h-9 items-center gap-1.5 rounded-[7px] border border-line-strong bg-white/[0.04] px-3.5 font-mono text-[11.5px] font-medium text-ink transition-colors hover:border-accent/50 hover:bg-accent/10 hover:text-accent-soft active:scale-[0.98]"
                    >
                      <FileCode2 className="h-3.5 w-3.5 text-accent" />
                      Architecture Brief
                    </button>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-[7px] bg-ink px-3.5 font-mono text-[11.5px] font-semibold text-[#08090A] transition-colors hover:bg-white active:scale-[0.98]"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 rounded-[7px] px-3 font-mono text-[11.5px] text-muted transition-colors hover:text-ink"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Architecture Brief Specification Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-modal-title"
          onClick={() => onSelectProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in max-h-[88vh] w-full max-w-[660px] overflow-y-auto rounded-[14px] border border-line-strong bg-[#0C0E12] p-6 shadow-[0_28px_90px_rgba(0,0,0,0.8)] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                <div className="font-mono text-[11px] tracking-[0.12em] text-accent uppercase">
                  {activeProject.index} · Architecture Specification
                </div>
                <h3
                  id="brief-modal-title"
                  className="mt-1.5 font-display text-[30px] font-semibold leading-tight tracking-[-0.03em] text-ink"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-1 font-mono text-[12px] text-muted">{activeProject.domain}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectProject(null)}
                aria-label="Close modal"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[7px] border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <div className="font-mono text-[10.5px] tracking-[0.12em] text-subtle uppercase">
                  Problem Context
                </div>
                <p className="mt-2 text-[14.5px] leading-[1.7] text-muted">
                  {activeProject.problem}
                </p>
              </div>

              <div>
                <div className="font-mono text-[10.5px] tracking-[0.12em] text-subtle uppercase">
                  Key Engineering Decisions
                </div>
                <ul className="mt-3 space-y-2.5">
                  {activeProject.architecture.map((bullet, i) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-[13.5px] leading-[1.65] text-ink/90"
                    >
                      <span className="mt-0.5 shrink-0 font-mono text-[11px] text-accent tabular-nums">
                        0{i + 1}
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-3 divide-x divide-line rounded-[8px] border border-line bg-surface/60">
                {activeProject.metrics.map((m) => (
                  <div key={m.label} className="px-3.5 py-3">
                    <div className="font-mono text-[13px] font-medium text-ink tabular-nums">
                      {m.value}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] tracking-[0.06em] text-subtle uppercase">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[5px] border border-line bg-bg px-2.5 py-1 font-mono text-[11px] text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
              <div className="flex flex-wrap gap-2.5">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-[7px] bg-ink px-4 font-mono text-[12px] font-semibold text-[#08090A] transition-colors hover:bg-white"
                  >
                    Open Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-[7px] border border-line bg-surface px-4 font-mono text-[12px] text-ink transition-colors hover:border-line-strong"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub Profile
                </a>
              </div>
              <button
                type="button"
                onClick={() => onSelectProject(null)}
                className="font-mono text-[11.5px] text-subtle transition-colors hover:text-ink"
              >
                Esc to close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
