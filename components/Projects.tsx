'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/projects';
import LiquidGlass from './LiquidGlass';
import ProjectPlate from './ProjectArtworks';
import { Reveal } from './MotionPrimitives';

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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject, lightbox]);

  return (
    <section id="projects" className="relative mx-auto max-w-[1040px] px-4 py-16 sm:px-8 sm:py-20">
      <div data-scroll-anchor className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-6">
        <div>
          <div className="font-mono text-[11px] tracking-[0.14em] text-[#b8c8df] uppercase">
            Selected Work · 04
          </div>
          <h2 className="mt-2 font-sans text-[clamp(28px,4.2vw,42px)] font-light tracking-[-0.03em] text-[#f4f7fc] drop-shadow-[0_2px_16px_rgba(3,5,12,0.75)]">
            Shipped Systems
          </h2>
        </div>
        <p className="max-w-[44ch] text-[14px] font-light leading-relaxed text-[#c2cfdf]">
          Click any preview to inspect fullscreen or open the full architecture notes.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {PROJECTS.map((project, idx) => (
          <Reveal key={project.id} delayMs={idx * 60}>
            <article
              id={`card-${project.id}`}
              className="solid-panel flex h-full flex-col justify-between rounded-[20px] p-5"
            >
              <div>
                <ProjectPlate
                  project={project}
                  onInspectImage={(src, caption) => setLightbox({ src, caption })}
                />

                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-[#686870] tabular-nums">
                    {project.fig} · {project.year}
                  </span>
                  <span className="rounded-full border border-white/12 bg-[#0a0a0b] px-2.5 py-0.5 font-mono text-[10px] text-white/75 uppercase">
                    {project.badge}
                  </span>
                </div>

                <h3 className="mt-2.5 font-sans text-[24px] font-normal tracking-[-0.02em] text-white">
                  {project.title}
                </h3>

                <p className="mt-2 text-[14px] font-light leading-[1.68] text-[#9a9aa2]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-[#0a0a0b] px-2 py-0.5 font-mono text-[10.5px] text-white/65"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-[#17171a] px-4 py-2 text-[12.5px] font-normal text-white transition-colors hover:border-white/35 hover:bg-[#1f1f24]"
                >
                  <Layers className="h-3.5 w-3.5 text-white/70" />
                  Architecture Notes
                </button>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[12.5px] font-medium text-[#0a0a0b] transition-opacity hover:opacity-90"
                  >
                    Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-2 py-2 font-mono text-[11.5px] text-[#9a9aa2] transition-colors hover:text-white"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Crystal Liquid Glass Architecture Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="arch-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4"
        >
          <LiquidGlass
            variant="shell"
            radius={24}
            scrollable
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-calm w-full max-w-[660px]"
            contentClassName="max-h-[88vh] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-5">
              <div>
                <div className="font-mono text-[10.5px] tracking-[0.12em] text-[#9a9aa2] uppercase">
                  {selectedProject.fig} · Architecture Specification
                </div>
                <h3
                  id="arch-modal-title"
                  className="mt-1.5 font-sans text-[28px] font-normal tracking-[-0.025em] text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-0.5 text-[13.5px] font-light text-[#9a9aa2]">
                  {selectedProject.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {selectedProject.specs.map((spec) => (
                <div
                  key={spec.key}
                  className="rounded-[12px] border border-white/10 bg-[#0a0a0b]/80 px-3.5 py-2.5"
                >
                  <div className="font-mono text-[9.5px] tracking-[0.12em] text-[#686870] uppercase">
                    {spec.key}
                  </div>
                  <div className="mt-0.5 font-mono text-[11.5px] text-white/90">{spec.value}</div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <div className="font-mono text-[10px] tracking-[0.12em] text-[#686870] uppercase">
                Problem Context
              </div>
              <p className="mt-2 text-[14.5px] font-light leading-[1.72] text-[#b4b4bc]">
                {selectedProject.problem}
              </p>
            </div>

            <div className="mt-6">
              <div className="font-mono text-[10px] tracking-[0.12em] text-[#686870] uppercase">
                Engineering Decisions
              </div>
              <ol className="mt-3 space-y-2.5">
                {selectedProject.decisions.map((decision, i) => (
                  <li
                    key={decision}
                    className="grid grid-cols-[24px_1fr] gap-2.5 text-[14px] font-light leading-[1.68] text-white/85"
                  >
                    <span className="font-mono text-[11px] text-[#686870] tabular-nums">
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
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-[12.5px] font-medium text-[#0a0a0b] transition-opacity hover:opacity-90"
                  >
                    Visit Live Site
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-[12.5px] font-light text-white transition-colors hover:bg-white/20"
                >
                  GitHub Profile
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <span className="font-mono text-[10.5px] text-[#686870]">ESC to close</span>
            </div>
          </LiquidGlass>
        </div>
      )}

      {/* Fullscreen Crisp Image Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Interface fullscreen preview"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 p-4 sm:p-8"
        >
          <LiquidGlass
            variant="shell"
            radius={20}
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-calm w-full max-w-[1120px]"
            contentClassName="p-4 sm:p-5"
          >
            <div className="mb-3 flex items-center justify-between gap-4 font-mono text-[11px] text-white/80">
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
              className="max-h-[78vh] w-full rounded-[12px] border border-white/12 bg-white object-contain"
            />
          </LiquidGlass>
        </div>
      )}
    </section>
  );
}
