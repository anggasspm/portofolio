'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/projects';
import ProjectPlate from './ProjectArtworks';
import { GlassReveal, LiquidGlassCard } from './MotionPrimitives';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);

  useEffect(() => {
    if (!selectedProject && !lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, lightbox]);

  return (
    <section
      id="projects"
      className="relative mx-auto max-w-[1080px] scroll-mt-24 px-4 py-20 sm:px-8 md:pl-24 lg:px-12"
    >
      <GlassReveal className="mb-12 text-center">
        <div className="font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase">
          Selected Systems · 04
        </div>
        <h2 className="glow-title mt-3 font-sans text-[clamp(30px,5vw,52px)] font-extralight tracking-[-0.035em] text-white">
          Engineered <span className="accent-gradient-text font-light">Projects</span>
        </h2>
        <p
          className="mx-auto mt-3 max-w-[52ch] text-[14.5px] font-light leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          Four production-grade systems built across Go, FastAPI Hybrid RAG, Rust WebAssembly, and
          Next.js. Click any preview to zoom or inspect full architecture notes.
        </p>
      </GlassReveal>

      {/* 2x2 Sculpted Liquid Glass Showcase Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {PROJECTS.map((project, idx) => (
          <GlassReveal key={project.id} delayMs={idx * 80} yOffset={30}>
            <LiquidGlassCard className="flex h-full flex-col justify-between rounded-[26px] p-5 sm:p-6">
              <div>
                {/* Top Preview Frame */}
                <ProjectPlate
                  project={project}
                  onInspectImage={(src, caption) => setLightbox({ src, caption })}
                />

                {/* Meta Row */}
                <div className="mt-5 flex items-center justify-between gap-3">
                  <span
                    className="font-mono text-[10.5px] tracking-[0.14em] uppercase"
                    style={{ color: 'var(--accent-1)' }}
                  >
                    {project.fig} · {project.year}
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.06em] text-white/75 uppercase">
                    {project.stamp}
                  </span>
                </div>

                {/* Title & Summary */}
                <h3 className="mt-3 font-sans text-[26px] font-light tracking-[-0.025em] text-white">
                  {project.title}
                </h3>
                <p
                  className="mt-2 text-[14px] font-light leading-[1.68]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.summary}
                </p>

                {/* Glass Stack Chips */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 font-mono text-[10.5px] text-white/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Action Row */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="glass-shimmer inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-4 py-2 text-[12.5px] font-light text-white transition-all hover:border-white/40 hover:bg-white/[0.15] active:scale-[0.96]"
                >
                  <Layers className="h-3.5 w-3.5" style={{ color: 'var(--accent-1)' }} />
                  Architecture Specs
                </button>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-shimmer inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-medium text-[#0c0607] transition-transform hover:scale-[1.03]"
                    style={{
                      background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))',
                    }}
                  >
                    Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-mono text-[11.5px] text-white/65 transition-colors hover:text-white"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </LiquidGlassCard>
          </GlassReveal>
        ))}
      </div>

      {/* Frosted Liquid Glass Architecture Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="glass-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop liquid-glass max-h-[88vh] w-full max-w-[680px] overflow-y-auto rounded-[28px] p-6 sm:p-8"
          >
            <div className="relative z-10">
              <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-5">
                <div>
                  <div
                    className="font-mono text-[10.5px] tracking-[0.14em] uppercase"
                    style={{ color: 'var(--accent-1)' }}
                  >
                    {selectedProject.fig} · Architecture Brief
                  </div>
                  <h3
                    id="glass-modal-title"
                    className="mt-1.5 font-sans text-[30px] font-light tracking-[-0.03em] text-white"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-0.5 text-[13.5px] font-light text-white/65">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close architecture modal"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.08] text-white/80 transition-colors hover:bg-white/[0.18] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Spec Matrix */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {selectedProject.specs.map((spec) => (
                  <div
                    key={spec.key}
                    className="rounded-[14px] border border-white/12 bg-white/[0.04] px-3.5 py-2.5"
                  >
                    <div className="font-mono text-[9.5px] tracking-[0.12em] text-white/45 uppercase">
                      {spec.key}
                    </div>
                    <div className="mt-0.5 font-mono text-[11.5px] text-white/90">{spec.value}</div>
                  </div>
                ))}
              </div>

              {/* Problem */}
              <div className="mt-6">
                <div className="font-mono text-[10px] tracking-[0.14em] text-white/45 uppercase">
                  Problem Context
                </div>
                <p
                  className="mt-2 text-[14.5px] font-light leading-[1.72]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {selectedProject.problem}
                </p>
              </div>

              {/* Engineering Decisions */}
              <div className="mt-6">
                <div className="font-mono text-[10px] tracking-[0.14em] text-white/45 uppercase">
                  Engineering Decisions
                </div>
                <ol className="mt-3 space-y-2.5">
                  {selectedProject.decisions.map((decision, i) => (
                    <li
                      key={decision}
                      className="grid grid-cols-[24px_1fr] gap-2.5 text-[14px] font-light leading-[1.68] text-white/85"
                    >
                      <span
                        className="font-mono text-[11px] tabular-nums"
                        style={{ color: 'var(--accent-1)' }}
                      >
                        0{i + 1}
                      </span>
                      <span>{decision}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-5">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-[12.5px] font-medium text-[#0c0607]"
                      style={{
                        background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))',
                      }}
                    >
                      Visit Live Site
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.07] px-5 py-2 text-[12.5px] font-light text-white hover:bg-white/[0.15]"
                  >
                    GitHub Profile
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
                <span className="font-mono text-[10.5px] text-white/45">ESC to close</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Interface fullscreen preview"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop liquid-glass w-full max-w-[1120px] rounded-[24px] p-4 sm:p-5"
          >
            <div className="relative z-10 mb-3 flex items-center justify-between gap-4 font-mono text-[11px] text-white/75">
              <span className="truncate">{lightbox.caption}</span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-white hover:bg-white/20"
              >
                ESC
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightbox.src}
              alt={lightbox.caption}
              className="relative z-10 max-h-[78vh] w-full rounded-[14px] border border-white/15 bg-white object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
